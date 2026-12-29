/* Shared bag drawer for home/shop — same peache_cart as product/checkout pages */
(function(){
var NAMES={merlot:'Merlot',onyx:'Onyx',ivy:'Ivy',selene:'Selene',viola:'Viola',solitaire:'Solitaire','crystal-cube':'The Crystal Cube','pearl-curve':'The Pearl Curve'};
var SHIP=199,inr=function(n){return'₹'+n.toLocaleString('en-IN')};
var cart=[];try{cart=JSON.parse(localStorage.getItem('peache_cart'))||[]}catch(e){}
var css='.pcd-ov{position:fixed;inset:0;background:rgba(107,74,87,.35);z-index:90;display:none}.pcd-ov.on{display:block}'
+'.pcd{position:fixed;top:0;right:0;bottom:0;width:min(440px,100%);background:#FDF8F9;z-index:95;transform:translateX(100%);transition:.3s;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(122,52,84,.25);font-family:"DM Sans",sans-serif;color:#6B4A57}'
+'.pcd.on{transform:none}.pcd header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border-bottom:1px solid #ECD8DE}'
+'.pcd h3{font-family:"Playfair Display",serif;color:#7A3454;font-size:22px;margin:0}.pcd .x{background:none;border:0;font-size:22px;cursor:pointer;color:#7A3454}'
+'.pcd .it{overflow:auto;flex:1;padding:8px 24px}.pcd .li{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid #ECD8DE}'
+'.pcd .li img{width:72px;height:72px;object-fit:contain;background:#F7E8ED;border-radius:10px}.pcd .li h4{margin:0 0 4px;color:#7A3454;font-family:"Playfair Display",serif}'
+'.pcd .muted{font-size:13px}.pcd .qty{display:inline-flex;gap:10px;align-items:center;border:1px solid #ECD8DE;border-radius:999px;padding:2px 10px}'
+'.pcd .qty button{background:none;border:0;cursor:pointer;font-size:16px;color:#9B496C}.pcd .rm{background:none;border:0;font-size:13px;text-decoration:underline;cursor:pointer;color:#9B496C;padding:0}'
+'.pcd footer{padding:20px 24px;border-top:1px solid #ECD8DE;display:grid;gap:10px;background:#F7E8ED}.pcd .row{display:flex;justify-content:space-between}'
+'.pcd .btn{display:block;text-align:center;background:#9B496C;color:#fff;padding:14px;border-radius:999px;text-decoration:none;font-weight:600;letter-spacing:.08em;text-transform:uppercase;font-size:13px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var ov=document.createElement('div');ov.className='pcd-ov';
var dr=document.createElement('aside');dr.className='pcd';dr.setAttribute('aria-label','Your bag');
dr.innerHTML='<header><h3>Your bag</h3><button class="x" data-pcd-close aria-label="Close">×</button></header><div class="it"></div><footer></footer>';
document.body.appendChild(ov);document.body.appendChild(dr);
function save(){try{localStorage.setItem('peache_cart',JSON.stringify(cart))}catch(e){}draw()}
function draw(){
 var n=cart.reduce(function(s,i){return s+i.qty},0),c=document.getElementById('cart-counter');
 if(c){c.textContent=n;c.style.display=n?'flex':'none'}
 var box=dr.querySelector('.it'),ft=dr.querySelector('footer');
 box.innerHTML=cart.length?cart.map(function(i,x){
  return '<div class="li"><img src="'+(i.img||'')+'" alt=""><div style="flex:1"><h4>'+(NAMES[i.id]||i.id)+'</h4><div class="muted">'+[i.variant,i.finish,i.mono?'Gift note: '+i.mono:'',i.note].filter(Boolean).join(' · ')+'</div>'
  +'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="qty"><button data-pcd-q="'+x+'" data-d="-1" aria-label="Less">−</button><b>'+i.qty+'</b><button data-pcd-q="'+x+'" data-d="1" aria-label="More">+</button></span><b>'+inr(i.price*i.qty)+'</b></div>'
  +'<button class="rm" data-pcd-rm="'+x+'">Remove</button></div></div>'}).join('')
 :'<p style="padding:32px 0">Your bag is empty. <a href="shop.html" style="color:#9B496C">Shop all bags</a></p>';
 if(cart.length){var sub=cart.reduce(function(s,i){return s+i.price*i.qty},0);
  ft.innerHTML='<div class="row"><span>Subtotal</span><span>'+inr(sub)+'</span></div><div class="row"><span>Shipping (flat, across India)</span><span>'+inr(SHIP)+'</span></div><div class="row" style="font-weight:700;color:#7A3454"><span>Total</span><span>'+inr(sub+SHIP)+'</span></div>'
  +'<p class="muted" style="margin:0">Pay securely online, or request a custom order (all bags) or a Wedding Favour bulk order. Delivery 7–20 days.</p><a class="btn" href="request-order.html">Checkout</a>';
 }else ft.innerHTML='';
}
function open(){try{cart=JSON.parse(localStorage.getItem('peache_cart'))||[]}catch(e){}draw();dr.classList.add('on');ov.classList.add('on')}
function close(){dr.classList.remove('on');ov.classList.remove('on')}
var trig=document.getElementById('cart-drawer-trigger');
if(trig)trig.addEventListener('click',function(e){e.preventDefault();open()});
ov.addEventListener('click',close);
dr.addEventListener('click',function(e){var t=e.target.closest('[data-pcd-close],[data-pcd-q],[data-pcd-rm]');if(!t)return;
 if(t.hasAttribute('data-pcd-close'))close();
 else if(t.dataset.pcdQ!==undefined){var i=cart[+t.dataset.pcdQ];i.qty+=+t.dataset.d;if(i.qty<1)cart.splice(+t.dataset.pcdQ,1);save()}
 else if(t.dataset.pcdRm!==undefined){cart.splice(+t.dataset.pcdRm,1);save()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
if(location.hash==='#bag')open();
draw();
})();
