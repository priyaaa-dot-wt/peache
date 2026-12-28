(function(){
var P=window.PEACHE,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var inr=function(n){return'₹'+n.toLocaleString('en-IN')};
var ld=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},sv=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var cart=ld('peache_cart',[]);
var byId=function(id){return P.products.filter(function(p){return p.id===id})[0]};
var total=function(){return cart.reduce(function(s,i){return s+i.price*i.qty},0)};
var wa=function(t){return'https://wa.me/'+P.wa+'?text='+encodeURIComponent(t)};
function save(){sv('peache_cart',cart);draw()}
function add(it){var k=[it.id,it.variant,it.finish,it.mono,it.note].join('|'),f=cart.filter(function(c){return c.key===k})[0];
 if(f)f.qty+=it.qty;else{it.key=k;cart.push(it)}save();open('dr')}
function draw(){var n=cart.reduce(function(s,i){return s+i.qty},0),b=$('.badge');b.textContent=n;b.style.display=n?'grid':'none';
 var box=$('#dr-items');if(!box)return;
 box.innerHTML=cart.length?cart.map(function(i,x){var p=byId(i.id);return'<div class="li"><img src="'+(i.img||p.img)+'" alt=""><div><h4>'+p.name+'</h4><div class="muted">'+[i.variant,i.finish,i.mono?'Initials: '+i.mono:'',i.note].filter(Boolean).join(' · ')+'</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="qty"><button data-q="'+x+'" data-d="-1" aria-label="Less">−</button><b>'+i.qty+'</b><button data-q="'+x+'" data-d="1" aria-label="More">+</button></span><b>'+inr(i.price*i.qty)+'</b></div><button class="x" style="font-size:13px;text-decoration:underline" data-rm="'+x+'">Remove</button></div></div>'}).join(''):'<p style="padding:32px 0">Your bag is empty. <a class="lnk" href="shop.html">Shop all bags</a></p>';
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
/* request order */
var rf=$('#rform');if(rf){var sm=$('#rsum');
 if(!cart.length)sm.innerHTML='<p>Your bag is empty. <a class="lnk" href="shop.html">Shop all bags</a></p>';
 else sm.innerHTML=cart.map(function(i){return'<div class="row"><span>'+byId(i.id).name+' × '+i.qty+'<br><span class="muted">'+[i.variant,i.finish,i.mono?'Initials: '+i.mono:'',i.note].filter(Boolean).join(' · ')+'</span></span><b>'+inr(i.price*i.qty)+'</b></div>'}).join('')+'<div class="row t"><span>Total</span><span>'+inr(total())+'</span></div>';
 rf.onsubmit=function(e){e.preventDefault();if(!cart.length)return;var d=new FormData(rf),o={ref:'PCH-'+Date.now().toString(36).toUpperCase().slice(-6),date:new Date().toISOString(),items:cart,total:total()};
  d.forEach(function(v,k){o[k]=v});var all=ld('peache_orders',[]);all.push(o);sv('peache_orders',all);cart=[];sv('peache_cart',cart);location.href='order-received.html?ref='+o.ref}}
function msg(o){return'Hi PEACHE, I would like to request an order.\nReference: '+o.ref+'\n\n'+o.items.map(function(i){return'• '+byId(i.id).name+' × '+i.qty+' ('+inr(i.price*i.qty)+')'+[i.variant,i.finish,i.mono?'initials '+i.mono:'',i.note].filter(Boolean).map(function(x){return'\n   '+x}).join('')}).join('\n')+'\n\nTotal: '+inr(o.total)+'\nName: '+o.name+'\nPhone: '+o.phone+'\nAddress: '+o.address+(o.event?'\nEvent date: '+o.event:'')+(o.notes?'\nNotes: '+o.notes:'')}
var rc=$('#rcv');if(rc){var ref=new URLSearchParams(location.search).get('ref'),o=ld('peache_orders',[]).filter(function(x){return x.ref===ref})[0];
 if(o){$('#rref').textContent=o.ref;$('#rwa').href=wa(msg(o))}else rc.innerHTML='<p>We could not find this request on this device. <a class="lnk" href="shop.html">Shop all bags</a></p>'}
var tf=$('#tform');if(tf)tf.onsubmit=function(e){e.preventDefault();var r=$('#tref').value.trim().toUpperCase(),o=ld('peache_orders',[]).filter(function(x){return x.ref===r})[0],out=$('#tout');
 out.innerHTML=o?'<div class="box"><h3>Request '+o.ref+'</h3><p class="muted">Sent '+new Date(o.date).toLocaleDateString('en-IN')+'</p>'+o.items.map(function(i){return'<div class="row"><span>'+byId(i.id).name+' × '+i.qty+'</span><b>'+inr(i.price*i.qty)+'</b></div>'}).join('')+'<div class="row t"><span>Total</span><span>'+inr(o.total)+'</span></div><p>We update you on WhatsApp at each step. <a class="lnk" href="'+wa('Hi PEACHE, what is the status of my order '+o.ref+'?')+'">Ask on WhatsApp</a></p></div>':'<div class="note">We could not find that reference on this device. <a class="lnk" href="'+wa('Hi PEACHE, I would like an update on my order. Reference: '+r)+'">Ask us on WhatsApp</a> and we will check for you.</div>'};
/* wedding favour form */
var ff=$('#fform');if(ff)ff.onsubmit=function(e){e.preventDefault();var d={};new FormData(ff).forEach(function(v,k){d[k]=v});
 location.href=wa('Hi PEACHE, I would like wedding favours.\nName: '+d.name+'\nPhone: '+d.phone+'\nPieces: '+d.qty+'\nEvent date: '+(d.event||'-')+'\nDetails: '+(d.notes||'-'))};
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
