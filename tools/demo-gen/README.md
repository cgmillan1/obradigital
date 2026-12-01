# Obra Digital demo generator

Builds a concept demo for one prospect: `<slug>/site.html` (their new website, English and Spanish),
`<slug>/index.html` (the presentation page Cristian sends, with the job app mockup and "what we'd fix")
and `<slug>/og.jpg` (the link preview image).

```
python3 tools/demo-gen/gen.py /tmp/lead-<slug>.json
```

Run it from the repo root. Needs Python 3 and Pillow (`pip install pillow --break-system-packages`).
Keep the lead JSON in `/tmp`, never commit it: this repo is public and only the finished demo goes in.

## The lead file

Copy `example-lead.json` and change every value. All keys are required unless marked optional.
Pairs like `["English", "Español"]` are always English first.

Top level

| key | what |
|---|---|
| slug | lowercase letters, digits and dashes, from the business name (`tj-contractors`). Also the demo URL and the tracking name. |
| name, short | business name as they write it; short version for the logo wordmark |
| owner | first name if the business publishes it, else "" |
| domain | their current site domain, or "" if they have none |
| phone, phone_digits | as shown, and digits only; "" if none |
| email | public business email, or "" |
| logo | https URL of their real logo (from their site), or "" to use the wordmark |
| accent, accent_ink, kick_color | brand color, darker version for text, light version for the kicker line. Take them from their logo or site. |
| stock | optional, true when you had to use sample photos (shows a "Sample photos" note) |

`site` (their new website): title, kick, h1 (3 short lines as pairs), lead, cta, cta_short, badges (3 to 4 pairs),
marquee (5 to 8 services in caps), hero and hero_alt, about_h, about_p, facts (3 items: value EN, value ES,
label EN, label ES), about_img, about_alt, gal_h, gallery (4 items: image URL, title EN, subtitle EN, title ES,
subtitle ES), proc_h, steps (5 items: title EN, title ES, text EN, text ES), quote_list (3 to 4 pairs), q1,
cards (3 items like steps), cities (6 to 8 cities they serve), foot, area, review (optional: [quote, "Name, source"],
only a real public review copied word for word, short).

`wrap` (the presentation page): og_desc, intro, app_h, app_p, kpis (3 strings), jobs (4 example jobs:
[name, city, stage, spent, budget]), exp_h, expenses (3 pairs), client, now (pair), stages (5 items of
["d" done | "c" current | "f" future, text]), thumbs (3 image URLs), pay (pair), feat (3 pairs),
fix_h, fix_sub (say which site you checked and the date), fixes (3 to 4 pairs: the problem you SAW on
their site, and why it costs them jobs), more (4 pairs), credit (one line: made from their public site,
photos and logo belong to them).

## Rules

- Use their real photos and logo from their own website, Google or Facebook page whenever possible.
  Only use Unsplash sample photos when they have none, and then set `stock: true`.
- Every "fix" must be something you actually saw on their site (with the date in `fix_sub`). Never invent
  reviews, years in business, licenses, awards or numbers about them. Example jobs in `wrap.jobs` are
  clearly sample data.
- No em dashes anywhere.
- Check the result at phone width (390 px) before you call it done.
