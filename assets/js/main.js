(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var A={shoulder:['Shoulders',[['Seam hangs past my shoulder, with a dent in the sleeve','h','Too big in the shoulders. This is the hardest and most expensive area to alter; usually choose a smaller size.'],['Sleeve pulls and the seam sits inside my shoulder','h','Too narrow. Shoulders can rarely be let out, so a larger size is the answer.'],['Seam ends neatly where my shoulder ends','e','A good fit. Shoulders are right, so everything else can be tailored.']]],
collar:['Collar',[['A gap between jacket collar and shirt collar at the back','m','A skilled tailor can often lower or adjust the collar. Worth asking about.'],['Bunching or a roll of fabric below the collar','m','Often fixable by shortening the collar or adjusting the back seam.'],['It rests smoothly against my shirt collar','e','Perfect. Nothing to change.']]],
chest:['Chest',[['An X-shaped pull around the button when closed','m','Slightly tight. A tailor can let out a little seam allowance, if there is enough.'],['Loose folds when buttoned','e','A tailor can take the chest and sides in quite easily.'],['Lies flat when buttoned','e','A good fit.']]],
sleeve:['Sleeves',[['Covers my shirt cuff completely','e','An easy fix: shorten the sleeve to show about 1 cm of shirt cuff. Working buttonholes make it harder.'],['Shows too much shirt cuff','m','Can be lengthened only if there is extra fabric inside the sleeve.'],['Shows about a centimetre of shirt cuff','e','Just right.']]],
waist:['Waist',[['Boxy, with no shape at the waist','e','An easy and popular alteration: take in the waist for a cleaner line.'],['Pulls or creases across the back','m','Can sometimes be let out a little, depending on the seam allowance.'],['A gentle shape that follows my body','e','A good fit.']]],
length:['Jacket length',[['It does not cover my seat','h','Too short. Length cannot be added; choose a longer cut or size.'],['It reaches well past my seat','m','Shortening is possible but changes the proportions and pocket position. Ask your tailor first.'],['It covers my seat neatly','e','Spot on.']]]};
var LV={e:'Easy alteration',m:'Ask your tailor',h:'Hard to alter'},notes={};
function area(k){all('#ft-a button').forEach(function(b){b.classList.toggle('on',b.dataset.a===k);});all('.tl-pin .pt').forEach(function(p){p.classList.toggle('on',p.getAttribute('data-a')===k);});
 var a=A[k];$('ft-s').innerHTML='<p>'+a[0]+': what do you see?</p>'+a[1].map(function(s,i){return '<button type="button" data-i="'+i+'"'+(notes[k]&&notes[k][0]===i?' class="on"':'')+'>'+s[0]+'</button>';}).join('');$('ft-v').innerHTML='';
 all('#ft-s button').forEach(function(b){b.addEventListener('click',function(){var s=a[1][+b.dataset.i];all('#ft-s button').forEach(function(x){x.classList.toggle('on',x===b);});$('ft-v').innerHTML='<b class="'+s[1]+'">'+LV[s[1]]+'</b><p>'+s[2]+'</p>';
  if(b.dataset.i==='2')delete notes[k];else notes[k]=[+b.dataset.i,s[1],a[0]+': '+s[2]];plan();});});}
function plan(){var ks=Object.keys(notes);all('.tl-pin .pt').forEach(function(p){p.classList.toggle('flag',!!notes[p.getAttribute('data-a')]);});
 $('ft-p').innerHTML=ks.length?ks.map(function(k){return '<li><b>'+LV[notes[k][1]]+'.</b> '+notes[k][2]+'</li>';}).join('')+(ks.some(function(k){return notes[k][1]==='h';})?'<li><b>Overall.</b> At least one area is hard to alter. Consider a different size before paying for other alterations.</li>':''):'<li class="tl-empty">Nothing noted yet. Every area that fits well is a good sign.</li>';}
if($('ft-a')){all('#ft-a button').forEach(function(b){b.addEventListener('click',function(){area(b.dataset.a);});});all('.tl-pin .pt').forEach(function(p){p.addEventListener('click',function(){area(p.getAttribute('data-a'));});});area('shoulder');}
var BR=[['No break','The hem skims the top of the shoe for a sharp, modern line. Best with slim trousers.',-1.5],['Slight break','A single soft dimple at the front. The safest, most versatile choice.',0],['Medium break','A clear fold over the shoe. Classic and comfortable with most suits.',1],['Full break','A deep fold that covers more of the shoe. Suits wider, traditional trousers.',2]],SH={loafer:-.5,oxford:0,boot:1,sneaker:-.5},b=1,s='oxford';
function br(){var i=+$('br-i').value,c=$('br-c').checked,r=BR[b],len=i+r[2]+SH[s]-2,y=222+b*8;$('br-iv').textContent=i+' cm';$('br-n').textContent=r[0]+(c?' with cuffs':'');$('br-d').textContent=r[1]+(c?' Cuffs add weight and suit wider legs and heavier cloth.':'');
 $('br-t').setAttribute('d','M60 0h100l'+(6+b)+' '+y+'H'+(54-b)+'z');$('br-f').setAttribute('d','M'+(54-b)+' '+y+'h'+(112+b*2)+'l-'+(2+b*2)+' '+(4+b*5)+'H'+(56+b)+'z');$('br-f').setAttribute('opacity',b?1:0);
 $('br-cf').setAttribute('y',y-16);$('br-cf').setAttribute('opacity',c?1:0);$('br-sh').setAttribute('d',s==='boot'?'M44 200c0-6 10-8 30-8h60c16 0 20 6 22 24l10 40c4 10 0 16-10 16H40c-6 0-6-6-2-12z':s==='sneaker'?'M40 258c0-14 20-22 70-22 40 0 74 8 78 24v16H40z':s==='loafer'?'M40 266c0-10 18-16 70-16 40 0 72 4 76 18v8H40z':'M40 262c0-12 18-20 70-20 40 0 72 6 76 22v12H40z');
 $('br-l').textContent='about '+len.toFixed(1).replace('.0','')+' cm';$('br-o').textContent=b>=2||c?'20 to 22 cm, a fuller leg':'17 to 19 cm, a tapered leg';}
if($('br-i')){$('br-i').addEventListener('input',br);$('br-c').addEventListener('change',br);[['br-b','b'],['br-s','s']].forEach(function(q){all('#'+q[0]+' button').forEach(function(x){x.addEventListener('click',function(){if(q[1]==='b')b=+x.dataset.b;else s=x.dataset.s;all('#'+q[0]+' button').forEach(function(y){y.classList.toggle('on',y===x);});br();});});});br();}
})();
