-- 10: job closeout (since 0.11.0). When the team marks a project as Completed, the client portal
-- shows the finished work: final photos, an "I approve the finished work" sign-off, the balance with an
-- optional payment link, and a popup that asks how the experience was and offers the business's own
-- Google review link to EVERY client (no review gating: Google forbids sending only happy clients).
-- Low ratings also reach the owner privately so they can call and fix it.

-- ---------- company settings: where to send reviews and payments ----------
alter table settings add column if not exists google_review_url text not null default '';
alter table settings add column if not exists pay_link text not null default '';
alter table settings add column if not exists pay_note text not null default '';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'settings_closeout_links_chk') then
    alter table settings add constraint settings_closeout_links_chk check (
      (google_review_url = '' or google_review_url ~ '^https://[^[:space:]]+$')
      and (pay_link = '' or pay_link ~ '^https://[^[:space:]]+$')
      and length(google_review_url) <= 500 and length(pay_link) <= 500 and length(pay_note) <= 500);
  end if;
end $$;

-- ---------- project: completion, client sign-off and private rating ----------
alter table projects add column if not exists completed_at timestamptz;
alter table projects add column if not exists signoff_by text;
alter table projects add column if not exists signoff_at timestamptz;
alter table projects add column if not exists rating smallint;
alter table projects add column if not exists rating_note text;
alter table projects add column if not exists rated_at timestamptz;
alter table projects add column if not exists google_clicked_at timestamptz;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'projects_rating_chk') then
    alter table projects add constraint projects_rating_chk check (rating is null or rating between 1 and 5);
  end if;
end $$;
-- contractors read projects only through crew_projects() (09), which lists its columns, so none of these reach them.

-- completed_at follows the status: set when it becomes Completed, cleared if the team reopens it
create or replace function private.projects_completed_at() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'done' and (tg_op = 'INSERT' or old.status is distinct from 'done') then
    new.completed_at := coalesce(new.completed_at, now());
  elsif new.status <> 'done' then
    new.completed_at := null;
  end if;
  return new;
end $$;
drop trigger if exists projects_completed_at on public.projects;
create trigger projects_completed_at before insert or update of status on public.projects
  for each row execute function private.projects_completed_at();
update projects set completed_at = coalesce(completed_at, end_date::timestamptz, created_at) where status = 'done' and completed_at is null;

-- ---------- client RPCs (no login, only the private link) ----------
create or replace function public.client_signoff(tok text, who text)
returns void language plpgsql security definer set search_path = public as $$
declare n text := left(trim(coalesce(who, '')), 80);
begin
  if n = '' then raise exception 'name needed'; end if;
  update projects set signoff_by = n, signoff_at = now()
   where client_token = tok and status = 'done' and signoff_at is null;
  if not found then raise exception 'invalid'; end if;
end $$;

create or replace function public.client_rate(tok text, stars int, note text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if stars is null or stars < 1 or stars > 5 then raise exception 'invalid rating'; end if;
  update projects set rating = stars, rating_note = nullif(left(trim(coalesce(note, '')), 1000), ''), rated_at = now()
   where client_token = tok and status = 'done'
     and (rated_at is null or rated_at < now() - interval '1 minute');   -- one change per minute is plenty
  if not found then raise exception 'invalid'; end if;
end $$;

create or replace function public.client_review_click(tok text)
returns void language plpgsql security definer set search_path = public as $$
begin
  update projects set google_clicked_at = coalesce(google_clicked_at, now())
   where client_token = tok and status = 'done';
end $$;

revoke all on function public.client_signoff(text, text) from public;
revoke all on function public.client_rate(text, int, text) from public;
revoke all on function public.client_review_click(text) from public;
grant execute on function public.client_signoff(text, text) to anon, authenticated;
grant execute on function public.client_rate(text, int, text) to anon, authenticated;
grant execute on function public.client_review_click(text) to anon, authenticated;

-- ---------- push to admins and managers ----------
create or replace function private.trg_closeout() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.signoff_at is not null and old.signoff_at is null then
    perform private.notify(private.staff_ids(), 'signoff', new.id,
      'Trabajo aprobado por el cliente', coalesce(nullif(new.title,''),'Proyecto') || ' · ' || coalesce(new.signoff_by,''),
      'Client approved the finished work', coalesce(nullif(new.title,''),'Project') || ' · ' || coalesce(new.signoff_by,''));
  end if;
  if new.rating is not null and new.rating is distinct from old.rating then
    perform private.notify(private.staff_ids(), 'rating', new.id,
      case when new.rating <= 3 then 'Calificación baja: llama al cliente' else 'Nueva calificación' end,
      repeat('★', new.rating) || ' · ' || coalesce(nullif(new.title,''),'Proyecto') || coalesce(' · ' || left(new.rating_note, 100), ''),
      case when new.rating <= 3 then 'Low rating: call the client' else 'New rating' end,
      repeat('★', new.rating) || ' · ' || coalesce(nullif(new.title,''),'Project') || coalesce(' · ' || left(new.rating_note, 100), ''));
  end if;
  return new;
end $$;
drop trigger if exists notify_closeout on public.projects;
create trigger notify_closeout after update of signoff_at, rating on public.projects
  for each row execute function private.trg_closeout();

-- ---------- the client portal gets the closeout fields ----------
create or replace function client_project(tok text)
returns json language plpgsql security definer set search_path = public as $$
declare p projects; r json;
begin
  select * into p from projects where client_token = tok;
  if p.id is null then return null; end if;
  select json_build_object(
    'project', json_build_object('id', p.id, 'client_name', p.client_name, 'title', p.title, 'details', p.details, 'service', p.service,
       'address', p.address, 'start_date', p.start_date, 'end_date', p.end_date,
       'status', p.status, 'tax_rate', p.tax_rate,
       'completed_at', p.completed_at, 'signoff_by', p.signoff_by, 'signoff_at', p.signoff_at,
       'rating', p.rating, 'rated_at', p.rated_at),
    'contact', (select json_build_object('company', s.company, 'name', s.contact_name, 'phone', s.phone, 'email', s.email,
                'legal_name', s.legal_name, 'license_no', s.license_no, 'address', s.address,
                'google_review_url', s.google_review_url, 'pay_link', s.pay_link, 'pay_note', s.pay_note)
                from settings s where s.owner = p.owner),
    'items', coalesce((select json_agg(i order by i.sort, i.description) from (select id, kind, description, qty, price, sort from items where project_id = p.id) i), '[]'),
    'materials', coalesce((select json_agg(m order by m.sort, m.name) from (select id, name, qty, unit, purchased, purchased_on, sort from materials where project_id = p.id) m), '[]'),
    'steps', coalesce((select json_agg(s order by s.sort, s.due_date) from (select id, title, done, due_date, sort from steps where project_id = p.id) s), '[]'),
    'updates', coalesce((select json_agg(u order by u.created_at desc) from (select id, body, photos, created_at from updates where project_id = p.id) u), '[]'),
    'photos', coalesce((select json_agg(x order by x.taken_at desc) from (select id, path, caption, kind, taken_at from photos where project_id = p.id and shared) x), '[]'),
    'payments', coalesce((select json_agg(x order by x.paid_on) from (select id, paid_on, note, amount from payments where project_id = p.id) x), '[]'),
    'milestones', coalesce((select json_agg(x order by x.sort) from (select id, label, amount, sort from milestones where project_id = p.id) x), '[]'),
    'change_orders', coalesce((select json_agg(x order by x.created_at desc) from (select id, title, details, kind, amount, status, decided_by, decided_at, created_at from change_orders where project_id = p.id and status <> 'draft') x), '[]'),
    'comments', coalesce((select json_agg(x order by x.created_at) from (select id, author, name, body, created_at from comments where project_id = p.id) x), '[]'),
    'documents', coalesce((select json_agg(x order by x.created_at desc) from (select id, kind, lang, snapshot, total, status, signed_by, signed_on, file, created_at from documents where project_id = p.id and status in ('sent','signed')) x), '[]')
  ) into r;
  return r;
end $$;
revoke all on function client_project(text) from public;
grant execute on function client_project(text) to anon, authenticated;
