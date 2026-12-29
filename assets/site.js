(function(){
var P=window.PEACHE,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var inr=function(n){return'₹'+n.toLocaleString('en-IN')};
var ld=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},sv=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var cart=ld('peache_cart',[]);
var byId=function(id){return P.products.filter(function(p){return p.id===id})[0]};
var SHIP=199;var subtotal=function(){return cart.reduce(function(s,i){return s+i.price*i.qty},0)};var total=function(){return cart.length?subtotal()+SHIP:0};
var wa=function(t){return'https://wa.me/'+P.wa+'?text='+encodeURIComponent(t)};
function save(){sv('peache_cart',cart);draw()}
function add(it){var k=[it.id,it.variant,it.finish,it.mono,it.note].join('|'),f=cart.filter(function(c){return c.key===k})[0];
 if(f)f.qty+=it.qty;else{it.key=k;cart.push(it)}save();open('dr')}
function draw(){var n=cart.reduce(function(s,i){return s+i.qty},0),b=$('.badge');b.textContent=n;b.style.display=n?'grid':'none';
 var box=$('#dr-items');if(!box)return;
 box.innerHTML=cart.length?cart.map(function(i,x){var p=byId(i.id);return'<div class="li"><img src="'+(i.img||p.img)+'" alt=""><div><h4>'+p.name+'</h4><div class="muted">'+[i.variant,i.finish,i.mono?'Gift note: '+i.mono:'',i.note].filter(Boolean).join(' · ')+'</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="qty"><button data-q="'+x+'" data-d="-1" aria-label="Less">−</button><b>'+i.qty+'</b><button data-q="'+x+'" data-d="1" aria-label="More">+</button></span><b>'+inr(i.price*i.qty)+'</b></div><button class="x" style="font-size:13px;text-decoration:underline" data-rm="'+x+'">Remove</button></div></div>'}).join(''):'<p style="padding:32px 0">Your bag is empty. <a class="lnk" href="shop.html">Shop all bags</a></p>';
 $('#dr-total').textContent=inr(total());$('#dr-go').style.display=cart.length?'':'none'}
function open(w){$('#'+w).classList.add('on');if(w==='dr')$('#ov').classList.add('on');if(w==='sr')setTimeout(function(){$('#sq').focus()},50)}
function closeAll(){$$('.dr,.sr,.ov').forEach(function(e){e.classList.remove('on')})}
document.addEventListener('click',function(e){var t=e.target.closest('[data-open],[data-close],[data-q],[data-rm],[data-add],.burger');if(!t)return;
 if(t.dataset.open){e.preventDefault();closeAll();open(t.dataset.open)}
 else if(t.dataset.close!==undefined)closeAll();
 else if(t.dataset.q){var i=cart[t.dataset.q];i.qty+=+t.dataset.d;if(i.qty<1)cart.splice(t.dataset.q,1);save()}
 else if(t.dataset.rm){cart.splice(t.dataset.rm,1);save()}
 else if(t.dataset.add){var p=byId(t.dataset.add);add({id:p.id,price:p.price,qty:1,variant:'',finish:'',mono:'',note:'',img:p.img})}
 else if(t.classList.contains('burger'))$('.nav').classList.toggle('open')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
var sq=$('#sq');if(sq)sq.addEventListener('input',function(){var q=sq.value.toLowerCase().trim(),r=$('#sres');
 var m=q?P.products.filter(function(p){return(p.name+' '+p.edit+' '+p.blurb+' '+(p.keywords||'')).toLowerCase().indexOf(q)>-1}):[];
 r.innerHTML=q&&!m.length?'<p>No bags found. Try "pearl" or "crystal".</p>':m.map(function(p){return'<a href="'+p.id+'.html"><img src="'+p.img+'" alt=""><span><b>'+p.name+'</b><br><span class="muted">'+inr(p.price)+'</span></span></a>'}).join('')});
draw();
/* shop filters */
var g=$('[data-shop]');if(g){var cards=$$('.card',g),ps=$('#price'),so=$('#sort'),ct=$('#count');
 function run(){var r=ps.value.split('-'),lo=+r[0],hi=+r[1],n=0;
  cards.sort(function(a,b){var x=+a.dataset.price,y=+b.dataset.price;return so.value==='lo'?x-y:so.value==='hi'?y-x:+a.dataset.o-+b.dataset.o}).forEach(function(c){g.appendChild(c);var p=+c.dataset.price,ok=p>=lo&&p<hi;c.style.display=ok?'':'none';if(ok)n++});
  ct.textContent=n+(n===1?' bag':' bags')}
 ps.onchange=so.onchange=run;run()}
/* product page */
var pf=$('#pform');if(pf){var p=byId(pf.dataset.id),qv=1,mono=$('#mono'),mi=$('#minit');
 function pr(){var f=$('input[name=finish]:checked'),u=p.price+(mono&&mono.checked?P.monoPrice:0)+(f&&f.dataset.delta?+f.dataset.delta:0);$('#pbtn').textContent='Add to bag · '+inr(u*qv);var pp=$('#pprice');if(pp)pp.textContent=inr(u);return u}
 function vimg(){var c=$('input[name=colour]:checked'),f=$('input[name=finish]:checked');
  if(c){var wf=f&&+f.dataset.delta>0;return{src:wf?c.dataset.imgFabric:c.dataset.imgPlain,alt:wf?c.dataset.altFabric:c.dataset.altPlain}}
  if(f&&f.dataset.img)return{src:f.dataset.img,alt:f.dataset.alt};return null}
 function syncImg(){var v=vimg();if(!v)return;var m=$('#mainimg');m.src=v.src;if(v.alt)m.alt=v.alt;
  $$('[data-img]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.img===v.src)})}
 $$('input[name=finish]').forEach(function(r){r.onchange=function(){pr();syncImg()}});
 $$('input[name=colour]').forEach(function(r){r.onchange=syncImg});
 $$('[data-pq]').forEach(function(b){b.onclick=function(){qv=Math.max(1,qv+ +b.dataset.pq);$('#qv').textContent=qv;pr()}});
 if(mono)mono.onchange=function(){mi.parentNode.style.display=mono.checked?'':'none';pr()};
 pf.onsubmit=function(e){e.preventDefault();var f=$('input[name=finish]:checked'),c=$('input[name=colour]:checked'),v=vimg();add({id:p.id,price:pr(),qty:qv,variant:c?'Colour: '+c.value:'',finish:f?f.value:'',mono:mono&&mono.checked?mi.value.toUpperCase().slice(0,3):'',note:$('#pnote').value.trim(),img:v?v.src:p.img})};
 $$('[data-img]').forEach(function(b){b.onclick=function(){var m=$('#mainimg');m.classList.add('swap');setTimeout(function(){m.src=b.dataset.img;m.onload=function(){m.classList.remove('swap')};setTimeout(function(){m.classList.remove('swap')},350)},160);if(b.dataset.alt)$('#mainimg').alt=b.dataset.alt;$$('[data-img]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});pr()}
/* checkout: pay now (Razorpay) or request order (custom / bulk) */
var rf=$('#rform');if(rf){var sm=$('#rsum'),payBtn=$('#paybtn'),reqBtn=$('#reqbtn'),payMsg=$('#paymsg');
 if(!cart.length){sm.innerHTML='<p>Your bag is empty. <a class="lnk" href="shop.html">Shop all bags</a></p>';if(payBtn)payBtn.disabled=true;if(reqBtn)reqBtn.disabled=true}
 else{sm.innerHTML=cart.map(function(i){return'<div class="row"><span>'+byId(i.id).name+' × '+i.qty+'<br><span class="muted">'+[i.variant,i.finish,i.mono?'Gift note: '+i.mono:'',i.note].filter(Boolean).join(' · ')+'</span></span><b>'+inr(i.price*i.qty)+'</b></div>'}).join('')+'<div class="row"><span>Subtotal</span><span>'+inr(subtotal())+'</span></div><div class="row"><span>Shipping (flat, across India)</span><span>'+inr(SHIP)+'</span></div><div class="row t"><span>Total</span><span>'+inr(total())+'</span></div>';
  if(payBtn)payBtn.textContent='Pay now · '+inr(total())}
 function formData(){var d={};new FormData(rf).forEach(function(v,k){d[k]=String(v).trim()});return d}
 function valid(){if(!cart.length)return false;if(!rf.reportValidity())return false;return true}
 function itemsPayload(){return cart.map(function(i){return{id:i.id,qty:i.qty,finish:i.finish||'',variant:i.variant||''}})}
 function setBusy(b,t){if(payBtn){payBtn.disabled=b;if(t)payBtn.textContent=t}if(reqBtn)reqBtn.disabled=b}
 rf.onsubmit=async function(e){e.preventDefault();if(!valid())return;var d=formData();
  if(typeof Razorpay==='undefined'){payMsg.textContent='Payment could not load. Please check your connection, or use Request order / WhatsApp.';return}
  setBusy(true,'Starting payment…');payMsg.textContent='';
  try{
   var r=await fetch('/api/create-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:itemsPayload(),customer:d})});
   var j=await r.json().catch(function(){return{}});
   if(!r.ok)throw new Error(j.error||'Could not start payment.');
   var rz=new Razorpay({key:j.keyId,amount:j.amount,currency:j.currency,order_id:j.orderId,
    name:'PEACHE',description:'Handcrafted beaded handbags',theme:{color:'#9B496C'},
    prefill:{name:d.name,contact:d.phone,email:d.email||''},
    modal:{ondismiss:function(){setBusy(false,'Pay now · '+inr(total()));payMsg.textContent='Payment cancelled — your bag is saved. You can try again, or request the order instead.'}},
    handler:async function(resp){setBusy(true,'Confirming payment…');
     try{
      var vr=await fetch('/api/verify-payment',{method:'POST',headers:{'Content-Type':'application/json'},
       body:JSON.stringify({razorpay_order_id:resp.razorpay_order_id,razorpay_payment_id:resp.razorpay_payment_id,razorpay_signature:resp.razorpay_signature,
        order:{name:d.name,phone:d.phone,email:d.email,address:d.address,event:d.event||null,notes:d.notes,items:itemsPayload()}})});
      var vj=await vr.json().catch(function(){return{}});
      if(!vr.ok||!vj.ok)throw new Error(vj.error||'Payment verification failed.');
      cart=[];sv('peache_cart',cart);
      location.href='order-confirmation.html?ref='+encodeURIComponent(vj.ref)+'&phone='+encodeURIComponent(d.phone)+'&paid=1';
     }catch(x){setBusy(false,'Pay now · '+inr(total()));
      payMsg.innerHTML='Your payment went through but we could not confirm it here. Please message us on <a class="lnk" href="'+wa('Hi PEACHE, I just paid online. Payment ID: '+resp.razorpay_payment_id)+'" target="_blank" rel="noopener">WhatsApp</a> with payment ID '+resp.razorpay_payment_id+' and we will confirm your order.'}}});
   rz.on('payment.failed',function(){setBusy(false,'Pay now · '+inr(total()));payMsg.textContent='Payment failed — no money was taken. Please try again, or use Request order instead.'});
   rz.open();
  }catch(x){setBusy(false,'Pay now · '+inr(total()));payMsg.textContent=x.message||'Could not start payment. Please try again or message us on WhatsApp.'}};
 if(reqBtn)reqBtn.onclick=async function(){if(!valid())return;var d=formData();
  setBusy(true);payMsg.textContent='Sending your request…';
  var ref='PCH-'+Date.now().toString(36).toUpperCase().slice(-6);
  var o={ref:ref,name:d.name,phone:d.phone,email:d.email||null,address:d.address,event_date:d.event||null,
   note:[d.notes,'Custom / Wedding Favour bulk request via website'].filter(Boolean).join('\n'),
   items:cart.map(function(i){return{name:byId(i.id).name,qty:i.qty,price:i.price,options:[i.variant,i.finish,i.mono?'Gift note: '+i.mono:'',i.note].filter(Boolean).join(' · ')}}),
   total:total()};
  try{
   var r=await fetch(P.url+'/rest/v1/orders',{method:'POST',headers:{apikey:P.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(o)});
   if(!r.ok)throw new Error('save failed');
  }catch(x){/* fall through to WhatsApp handoff below */}
  var local={ref:ref,date:new Date().toISOString(),items:cart,total:total(),name:d.name,phone:d.phone,address:d.address,event:d.event,notes:d.notes};
  var all=ld('peache_orders',[]);all.push(local);sv('peache_orders',all);cart=[];sv('peache_cart',cart);
  location.href='order-received.html?ref='+ref}}
function msg(o){return'Hi PEACHE, I would like to request an order.\nReference: '+o.ref+'\n\n'+o.items.map(function(i){return'• '+byId(i.id).name+' × '+i.qty+' ('+inr(i.price*i.qty)+')'+[i.variant,i.finish,i.mono?'gift note '+i.mono:'',i.note].filter(Boolean).map(function(x){return'\n   '+x}).join('')}).join('\n')+'\n\nSubtotal: '+inr(o.total-SHIP)+'\nShipping: '+inr(SHIP)+'\nTotal: '+inr(o.total)+'\nName: '+o.name+'\nPhone: '+o.phone+'\nAddress: '+o.address+(o.event?'\nEvent date: '+o.event:'')+(o.notes?'\nNotes: '+o.notes:'')}
var rc=$('#rcv');if(rc){var ref=new URLSearchParams(location.search).get('ref'),o=ld('peache_orders',[]).filter(function(x){return x.ref===ref})[0];
 if(o){$('#rref').textContent=o.ref;$('#rwa').href=wa(msg(o))}else if(ref){$('#rref').textContent=ref;$('#rwa').href=wa('Hi PEACHE, I just sent an order request. Reference: '+ref)}else rc.innerHTML='<p>We could not find this request on this device. <a class="lnk" href="shop.html">Shop all bags</a></p>'}
var tf=$('#tform');if(tf)tf.onsubmit=async function(e){e.preventDefault();var r=$('#tref').value.trim().toUpperCase(),ph=($('#tphone')?$('#tphone').value:'').trim(),out=$('#tout');
 var LAB={under_review:'Under review',confirmed:'Confirmed – payment pending',paid:'Payment received',ready:'Ready to dispatch',dispatched:'Dispatched',delivered:'Delivered',cancelled:'Cancelled'};
 var esc2=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
 out.innerHTML='<p class="muted">Looking…</p>';
 try{var x=await fetch(P.url+'/rest/v1/rpc/track_order',{method:'POST',headers:{apikey:P.key,'Content-Type':'application/json'},body:JSON.stringify({p_ref:r,p_phone:ph})}),j=await x.json();
  if(x.ok&&j&&j.length){var o=j[0];
   out.innerHTML='<div class="box"><h3>Order '+esc2(o.ref)+'</h3><p class="muted">'+esc2(LAB[o.status]||o.status||'Order placed')+'</p>'+(o.items||[]).map(function(i){return'<div class="row"><span>'+esc2(i.name)+(i.qty?' × '+esc2(i.qty):'')+(i.options?'<br><small>'+esc2(i.options)+'</small>':'')+'</span>'+(i.price?'<b>'+inr(i.price*(i.qty||1))+'</b>':'')+'</div>'}).join('')+(o.total?'<div class="row t"><span>Total</span><span>'+inr(o.total)+'</span></div>':'')+'<p>We update you on WhatsApp at each step. <a class="lnk" href="'+wa('Hi PEACHE, what is the status of my order '+o.ref+'?')+'">Ask on WhatsApp</a></p></div>';return}
 }catch(err){}
 var digits=function(s){return String(s||'').replace(/\D/g,'').slice(-10)};
 var o2=ld('peache_orders',[]).filter(function(x){return x.ref===r&&digits(x.phone)===digits(ph)})[0];
 out.innerHTML=o2?'<div class="box"><h3>Request '+o2.ref+'</h3><p class="muted">Sent '+new Date(o2.date).toLocaleDateString('en-IN')+'</p>'+o2.items.map(function(i){return'<div class="row"><span>'+byId(i.id).name+' × '+i.qty+'</span><b>'+inr(i.price*i.qty)+'</b></div>'}).join('')+'<div class="row t"><span>Total</span><span>'+inr(o2.total)+'</span></div><p>We update you on WhatsApp at each step. <a class="lnk" href="'+wa('Hi PEACHE, what is the status of my order '+o2.ref+'?')+'">Ask on WhatsApp</a></p></div>':'<div class="note">We could not find that order. Please check your reference (PCH-…) and WhatsApp/phone number, or <a class="lnk" href="'+wa('Hi PEACHE, I would like an update on my order. Reference: '+r)+'">ask us on WhatsApp</a> with your reference and name.</div>'};
/* wedding favour form */
var ff=$('#fform');if(ff)ff.onsubmit=async function(e){e.preventDefault();var d={};new FormData(ff).forEach(function(v,k){d[k]=String(v).trim()});
 var ref='PCH-'+Date.now().toString(36).toUpperCase().slice(-6);
 try{await fetch(P.url+'/rest/v1/orders',{method:'POST',headers:{apikey:P.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({ref:ref,name:d.name,phone:d.phone,event_date:d.event||null,note:[d.notes,'Wedding Favour bulk request via website'].filter(Boolean).join('\n'),items:[{name:'Wedding favours',qty:+d.qty||null}],total:0})})}catch(err){}
 location.href=wa('Hi PEACHE, I would like wedding favours.\nReference: '+ref+'\nName: '+d.name+'\nPhone: '+d.phone+'\nPieces: '+d.qty+'\nEvent date: '+(d.event||'-')+'\nDetails: '+(d.notes||'-'))};

/* checkout copy (pay online / request custom) */
(function(){var dr=$('#dr-go');if(dr)dr.textContent='Checkout';
 $$('.dr footer .muted').forEach(function(p){p.textContent='Pay securely online, or request a custom order (all bags) or a Wedding Favour bulk order. Flat shipping ₹199 across India · Delivery 7–20 days.'});
 $$('.note,.info div').forEach(function(el){
  if(/You do not pay until you get our payment link/.test(el.textContent))
   el.innerHTML='<b>Made to order.</b> Pay securely online at checkout, or request a custom design/colour (available for all bags) and we reply on WhatsApp.';
  if(/₹0 now/.test(el.textContent))el.innerHTML='<b>Secure payment</b>UPI, cards & netbanking';
  if(/Pay after we confirm/.test(el.textContent)&&el.children.length<2)el.textContent='Secure online payment';});
 var pf2=$('#pform');
 if(pf2&&(pf2.dataset.id==='crystal-cube'||pf2.dataset.id==='pearl-curve')){
  var bulk=document.createElement('p');bulk.className='muted';bulk.style.marginTop='12px';
  bulk.innerHTML='Ordering in bulk for a wedding? <a class="lnk" href="request-order.html">Request a bulk order</a> or <a class="lnk" href="'+wa('Hi PEACHE, I would like a bulk wedding favour order.')+'" target="_blank" rel="noopener">ask on WhatsApp</a> — single pieces can be paid for directly at checkout.';
  pf2.appendChild(bulk)}
})();
$$('.yr').forEach(function(e){e.textContent=new Date().getFullYear()});

/* hover colour slideshow (e.g. Crystal Cube amber -> pink -> yellow) */
$$('[data-hover-slides]').forEach(function(img){
 var slides=img.getAttribute('data-hover-slides').split('|'),i=0,timer=null,orig=img.getAttribute('src');
 slides.forEach(function(src){var p=new Image();p.src=src});
 function start(){if(timer||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  timer=setInterval(function(){i=(i+1)%slides.length;img.src=slides[i]},1400)}
 function stop(){clearInterval(timer);timer=null}
 start();document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});
});
})();
