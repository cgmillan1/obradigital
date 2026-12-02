/* Obra Digital dashboard demos: shared helpers. Sample data only. */
(function(){
var L='en';try{var s=localStorage.getItem('obraLang');if(s==='es'||s==='en')L=s;else if(/^es\b/i.test(navigator.language||''))L='es'}catch(e){}
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var K=window.KIT={lang:L,rm:RM,
 setLang:function(l){K.lang=l;document.documentElement.lang=l;try{localStorage.setItem('obraLang',l)}catch(e){}
  document.querySelectorAll('[data-setlang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setlang===l)});K.onlang&&K.onlang()},
 tx:function(en,es){return K.lang==='es'?es:en},
 money:function(n,dec){return '$'+Number(n).toLocaleString('en-US',{maximumFractionDigits:dec||0,minimumFractionDigits:dec||0})},
 count:function(el,to,fmt,dur){var from=+(el.dataset.v||0);el.dataset.v=to;if(RM){el.textContent=fmt(to);return}
  var t0=performance.now(),d=dur||700;(function f(t){var p=Math.min(1,(t-t0)/d);p=1-Math.pow(1-p,3);el.textContent=fmt(from+(to-from)*p);if(p<1)requestAnimationFrame(f)})(t0)},
 intro:function(){var o=document.getElementById('intro');if(!o)return;if(RM){o.remove();return}
  setTimeout(function(){o.classList.add('out');setTimeout(function(){o.remove()},700)},1350)},
 tabs:function(sel,cb){var bs=document.querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-selected',x===b)});cb(b.dataset.p)})})},
 // area/line chart: series [{vals,cls}], labels
 line:function(svg,series,labels,opt){opt=opt||{};var W=600,H=220,P=24,max=opt.max||Math.max.apply(null,series.reduce(function(a,s){return a.concat(s.vals)},[]))*1.15;
  var x=function(i){return P+i*(W-2*P)/(labels.length-1)},y=function(v){return H-P-v/max*(H-2*P)};
  var h='';for(var g=0;g<4;g++){var gy=P+g*(H-2*P)/3;h+='<line class="grid" x1="'+P+'" x2="'+(W-P)+'" y1="'+gy+'" y2="'+gy+'"/>'}
  series.forEach(function(s){var d=s.vals.map(function(v,i){return (i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)}).join(' ');
   if(s.area)h+='<path class="'+s.cls+'-a" d="'+d+' L'+x(s.vals.length-1)+' '+(H-P)+' L'+x(0)+' '+(H-P)+'Z"/>';
   h+='<path class="'+s.cls+' ln" d="'+d+'" pathLength="1"/>'});
  labels.forEach(function(l,i){h+='<text class="xl" x="'+x(i)+'" y="'+(H-4)+'" text-anchor="middle">'+l+'</text>'});
  labels.forEach(function(l,i){h+='<rect class="hit" x="'+(x(i)-(W-2*P)/(labels.length-1)/2)+'" y="0" width="'+(W-2*P)/(labels.length-1)+'" height="'+H+'" data-i="'+i+'"/>'});
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.innerHTML=h;
  var tip=svg.parentNode.querySelector('.tip');svg.querySelectorAll('.hit').forEach(function(r){r.addEventListener('mouseenter',show);r.addEventListener('focus',show);r.setAttribute('tabindex','0');
   function show(){var i=+r.dataset.i;if(!tip)return;tip.innerHTML='<b>'+labels[i]+'</b>'+series.map(function(s){return '<span class="'+s.cls+'-k">'+s.name+' '+(opt.fmt||K.money)(s.vals[i])+'</span>'}).join('');
    tip.style.left=(x(i)/W*100)+'%';tip.style.top=(y(Math.max.apply(null,series.map(function(s){return s.vals[i]})))/H*100)+'%';tip.classList.add('on')}});
  svg.addEventListener('mouseleave',function(){tip&&tip.classList.remove('on')})}
};
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('[data-setlang]').forEach(function(b){b.addEventListener('click',function(){K.setLang(b.dataset.setlang)})});K.setLang(K.lang);K.intro()});
})();
