(function(){var done=function(){document.documentElement.classList.add('icons-ready')};try{if(document.fonts&&document.fonts.load){document.fonts.load('24px "Material Symbols Outlined"').then(done);document.fonts.ready.then(done)}else done()}catch(e){done()}setTimeout(done,3500)})();
(function(){var d=document,q=new URLSearchParams(location.search),c=q.get('c')||'all',s=(q.get('s')||'').toLowerCase(),page=d.body.dataset.page;
function $(x){return d.querySelector(x)}
d.querySelectorAll('#site-nav a').forEach(function(a){if(page==='shop'&&!s&&a.dataset.key===c){a.classList.remove('border-transparent','text-[#f8e9ee]');a.classList.add('border-[#e4be80]','text-[#e4be80]')}});
$('#site-search-btn').onclick=function(){$('#site-search').classList.toggle('hidden');$('#site-search-input').focus()};
$('#site-menu-btn').onclick=function(){var m=$('#mobile-nav');m.classList.toggle('hidden');m.classList.toggle('flex')};
$('#site-search-input').onkeydown=function(e){if(e.key==='Enter')location.href='shop.html?s='+encodeURIComponent(this.value)};
var bag=$('#cart-drawer-trigger');
if(typeof openCartDrawer==='function'){bag.onclick=function(e){e.preventDefault();openCartDrawer()};if(location.hash==='#bag')openCartDrawer()}
if(page==='shop'){var cards=[].slice.call(d.querySelectorAll('article')),keys={pearl:'pearl edit',crystal:'crystal edit',wedding:'wedding favour',beaded:'beaded edit'},n=0,cnt={all:cards.length,pearl:0,crystal:0,wedding:0,beaded:0};
cards.forEach(function(a){var t=a.textContent.toLowerCase();for(var k in keys)if(t.indexOf(keys[k])>-1)cnt[k]++;
var ok=(c==='all'||t.indexOf(keys[c])>-1)&&(!s||t.indexOf(s)>-1);a.style.display=ok?'':'none';if(ok)n++});
var h=$('h1');h.textContent=s?'Results for "'+q.get('s')+'"':({pearl:'The Pearl Edit',crystal:'The Crystal Edit',wedding:'The Wedding Favour Edit',beaded:'The Beaded Edit'}[c]||'All Bags');
d.querySelectorAll('p').forEach(function(p){if(/^\s*Showing/.test(p.textContent))p.innerHTML='Showing <b>'+n+'</b> of <b>'+cnt.all+'</b> bags'});
var pills=[].slice.call(d.querySelectorAll('section button')).filter(function(b){return /All Pieces|Pearl Edit|Crystal Edit|Wedding Favour Edit|Beaded Edit/.test(b.textContent)&&b.querySelector('span:last-child')});
var on=pills[0]&&pills[0].className,off=pills[1]&&pills[1].className,ks=['all','pearl','crystal','wedding','beaded'];
pills.forEach(function(b,i){b.className=(ks[i]===c&&!s)?on:off;b.querySelector('span:last-child').textContent='('+cnt[ks[i]]+')';b.onclick=function(){location.href=i?'shop.html?c='+ks[i]:'shop.html'}});
var label=s?'Search results':({pearl:'The Pearl Edit',crystal:'The Crystal Edit',wedding:'The Wedding Favour Edit',beaded:'The Beaded Edit'}[c]||'All Bags');d.querySelectorAll('span').forEach(function(el){if(/^\s*Edit:/.test(el.textContent)&&el.childNodes.length)el.childNodes[0].textContent=' Edit: '+label+' '});var crumb=d.querySelector('nav[aria-label="Breadcrumb"] span:last-of-type');if(crumb)crumb.textContent=label;var sortSel=d.getElementById('sort-select');function priceOf(a){var m=a.textContent.replace(/,/g,'').match(/₹(\d+)/);return m?+m[1]:0}cards.forEach(function(a,i){a.dataset.origOrder=i});if(sortSel)sortSel.onchange=function(){var v=sortSel.value,sorted=cards.slice();if(v==='price-asc')sorted.sort(function(a,b){return priceOf(a)-priceOf(b)});else if(v==='price-desc')sorted.sort(function(a,b){return priceOf(b)-priceOf(a)});else sorted.sort(function(a,b){return a.dataset.origOrder-b.dataset.origOrder});sorted.forEach(function(a,i){a.style.order=i})};if(!n){var g=cards[0]&&cards[0].parentNode;if(g)g.insertAdjacentHTML('beforebegin','<p class="mb-6">No bags found. Try another word.</p>')}}
})();
(function(){var C=window.PEACHE,d=document,$=function(x){return d.querySelector(x)},page=d.body.dataset.page,q=new URLSearchParams(location.search);
var money=function(n){return '₹'+Number(n).toLocaleString('en-IN')};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
d.querySelectorAll('a[href*="wa.me/91"]').forEach(function(a){a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+C.wa)});
function rnd(){var a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='',r=crypto.getRandomValues(new Uint8Array(6));for(var i=0;i<6;i++)s+=a[r[i]%a.length];return 'PCH-'+s}
async function place(o){o.ref=o.ref||rnd();var r=await fetch(C.url+'/rest/v1/orders',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(o)});if(!r.ok)throw new Error(await r.text());return o.ref}
async function send(e,o){var b=e.target.querySelector('[type=submit]');if(b){b.disabled=true;b.style.opacity='.6'}
 o.ref=o.ref||rnd();try{var ref=await place(o);location.href='order-confirmation.html?ref='+ref+'&phone='+encodeURIComponent(o.phone)}
 catch(x){if(b){b.disabled=false;b.style.opacity=''}alert('Sorry, we could not save your order. Please message us on WhatsApp instead.');window.open('https://wa.me/'+C.wa+'?text='+encodeURIComponent('Hi PEACHE, I want to order.\nReference: '+o.ref+'\n'+o.items.map(function(i){return i.name+(i.qty?' x'+i.qty:'')}).join(', ')+'\nName: '+o.name+'\nPhone: '+o.phone))}}
if(page==='index'){
 window.handleOrderSubmit=function(e){e.preventDefault();var i=e.target.querySelectorAll('input'),nm=$('#modal-product-name').textContent,items,total;
  if(/^Your Bag/.test(nm)){items=[].slice.call(d.querySelectorAll('#cart-items-container > div[id^=cart-item]')).map(function(r){var qe=r.querySelector('span[id^=qty-]');return{name:r.querySelector('h3').textContent.trim(),qty:qe?+qe.textContent:1}});total=typeof cartTotalAmount!=='undefined'?cartTotalAmount:0}
  else{items=[{name:nm,qty:1}];total=parseInt((($('#modal-product-price').textContent.match(/[\d,]+/)||['0'])[0]).replace(/,/g,''),10)}
  var fb=$('#m-fabric').value;items.forEach(function(x){x.options=fb});
  send(e,{name:i[0].value.trim(),phone:i[1].value.trim(),address:$('#m-city').value.trim(),note:[fb,$('#m-custom').value.trim()].filter(Boolean).join(' | '),items:items,total:total||0})};
 window.handleFavourSubmit=function(e){e.preventDefault();var f=e.target,i=f.querySelectorAll('input');
  send(e,{name:i[0].value.trim(),phone:i[1].value.trim(),event_date:i[2].value||null,note:f.querySelector('textarea').value.trim()||null,items:[{name:'Wedding favours ('+f.querySelector('select').value+')',qty:null}],total:0})}}
if(page==='tracking'||page==='order-confirmation'){
 var ST=['Order Submitted','Under Review','Confirmed','Payment Received','Ready to Dispatch','Dispatched','Delivered'],IDX={under_review:1,confirmed:2,paid:3,ready:4,dispatched:5,delivered:6};
 function fmtDate(v){var m=String(v||'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[3]+'/'+m[2]+'/'+m[1]:String(v||'')}
function draw(o){var i=IDX[o.status]||0,can=o.status==='cancelled';
  var steps=ST.map(function(s,k){var on=!can&&k<=i,cur=!can&&k===i;return '<div class="p-3 rounded-lg text-center '+(cur?'bg-[#9b496c] text-white':on?'bg-[#f7e8ed] text-[#7a3454]':'bg-white border border-[#ecd8de] text-[#6b4a57] opacity-60')+'"><div class="text-[11px] uppercase tracking-wider font-medium">'+(k+1)+'. '+s+'</div></div>'}).join('');
  var items=(o.items||[]).map(function(x){return '<li class="py-2 border-b border-[#ecd8de]">'+esc(x.name)+(x.qty?' × '+esc(x.qty):'')+(x.options?'<br><small>'+esc(x.options)+'</small>':'')+'</li>'}).join('');
  var msg='Hi PEACHE, my order reference is '+o.ref;
  $('#t-result').innerHTML='<div class="bg-white border border-[#ecd8de] rounded-xl p-6"><p class="text-[11px] uppercase tracking-[0.2em]">Order number</p><p class="text-3xl text-[#7a3454]" style="font-family:\'Playfair Display\',serif">'+esc(o.ref)+'</p>'
  +(can?'<p class="mt-3 font-medium text-[#7a3454]">This order was cancelled. Message us if you have questions.</p>':'')
  +'<div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mt-5">'+steps+'</div>'
  +'<ul class="mt-5">'+items+'</ul>'+(o.total?'<p class="mt-3 text-right"><b>Total: '+money(o.total)+'</b></p>':'<p class="mt-3 text-sm">We will tell you the price on WhatsApp.</p>')
  +'<div class="mt-4 text-sm bg-[#f7e8ed] rounded-lg p-4">'+(o.delivery_date?'<p>Delivery date: <b>'+esc(fmtDate(o.delivery_date))+'</b></p>':'<p>We will confirm your delivery date on WhatsApp.</p>')+(o.courier?'<p>Courier: '+esc(o.courier)+(o.awb?' · Tracking number: <b>'+esc(o.awb)+'</b>':'')+'</p>':'')+'<p>Delivery: 7–20 days in India.</p></div>'
  +'<a class="inline-block mt-5 bg-[#9b496c] hover:bg-[#7a3454] text-white px-6 py-3 rounded" href="https://wa.me/'+C.wa+'?text='+encodeURIComponent(msg)+'">Message us on WhatsApp</a></div>'}
 async function look(ref,phone){var r=$('#t-result');r.innerHTML='<p>Looking...</p>';
  try{var x=await fetch(C.url+'/rest/v1/rpc/track_order',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify({p_ref:ref,p_phone:phone})}),j=await x.json();
   if(!x.ok)throw 0;if(!j.length){r.innerHTML='<p class="bg-[#f7e8ed] rounded-lg p-4">We could not find that order. Please check the order reference (PCH-…) and WhatsApp/phone number.</p>';return}draw(j[0])}
  catch(e){r.innerHTML='<p class="bg-[#f7e8ed] rounded-lg p-4">Something went wrong. Please try again, or message us on WhatsApp.</p>'}}
 var ref=q.get('ref'),ph=q.get('phone');
 if(page==='order-confirmation'&&ref&&!ph){$('#t-title').textContent=q.get('paid')?'Payment received — thank you!':'We got your order request';$('#t-sub').innerHTML='Your order reference is <b>'+esc(ref)+'</b>. Please keep it. Enter it with your WhatsApp/phone number below to see your order.';$('#t-ref').value=ref}
 if(page==='order-confirmation'&&ref&&ph){$('#t-form').style.display='none';if(q.get('paid')){$('#t-title').textContent='Payment received — thank you!';$('#t-sub').innerHTML='Your order reference is <b>'+esc(ref)+'</b>. Please keep it — you can track your order with this reference and your WhatsApp/phone number. We will message you on WhatsApp to confirm your order. Delivery in 7–20 days.'}else{$('#t-title').textContent='We got your order request';$('#t-sub').innerHTML='Your order reference is <b>'+esc(ref)+'</b>. Please keep it — you can track your order with this reference and your WhatsApp/phone number. We will message you on WhatsApp to confirm.'}}
 $('#t-form').onsubmit=function(e){e.preventDefault();look($('#t-ref').value.trim().toUpperCase(),$('#t-phone').value.trim())};
 if(ref&&ph){$('#t-ref').value=ref;$('#t-phone').value=ph;look(ref,ph)}}

/* hover colour slideshow (e.g. Crystal Cube amber -> pink -> yellow) */
document.querySelectorAll('[data-hover-slides]').forEach(function(img){
 var slides=img.getAttribute('data-hover-slides').split('|'),i=0,timer=null,orig=img.getAttribute('src');
 slides.forEach(function(src){var p=new Image();p.src=src});
 function start(){if(timer||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  timer=setInterval(function(){i=(i+1)%slides.length;img.src=slides[i]},1400)}
 function stop(){clearInterval(timer);timer=null}
 start();document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});
});
})();

/* newsletter signup -> Supabase */
(function(){var C=window.PEACHE;if(!C)return;
document.querySelectorAll('footer form').forEach(function(f){
 var i=f.querySelector('input[type=email]'),b=f.querySelector('button'),m=f.querySelector(':scope > span');
 if(!i||!b||!m)return;b.type='submit';i.required=true;i.maxLength=120;i.name='email';i.autocomplete='email';i.setAttribute('aria-label','Email address');m.setAttribute('role','status');
 f.addEventListener('submit',async function(e){e.preventDefault();
  var email=i.value.trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){m.textContent='Please enter a valid email address.';i.focus();return}
  b.disabled=true;m.textContent='Saving...';
  try{var r=await fetch(C.url+'/rest/v1/newsletter_subscribers',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({email:email})});
   if(!r.ok&&r.status!==409)throw 0;m.textContent='Thank you, you are on the list.';i.value=''}
  catch(x){m.textContent='Sorry, that did not work. Please try again.'}
  b.disabled=false})})})();
