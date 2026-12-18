// Simple cart saved in the browser. Checkout sends the order on WhatsApp.
(function(){
var S=window.STORE,KEY=S.key,cart={};
try{cart=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
function $(id){return document.getElementById(id)}
function rs(n){return '\u20B9'+n.toLocaleString('en-IN')}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}draw()}
function draw(){
  var ids=Object.keys(cart).filter(function(k){return cart[k]>0&&S.products[k]}),n=0,t=0,h='';
  ids.forEach(function(k){var p=S.products[k];n+=cart[k];t+=p.price*cart[k];
    h+='<div class="it"><b>'+p.name+'</b><span>'+rs(p.price*cart[k])+'</span><span class="q"><button data-d="'+k+'" aria-label="Less">\u2212</button>'+cart[k]+'<button data-i="'+k+'" aria-label="More">+</button></span><small>'+p.size+'</small></div>'});
  $('items').innerHTML=h||'<p class="empty">Your cart is empty.</p>';$('count').textContent=n;$('total').textContent=rs(t);
}
function open(o){$('drawer').classList.toggle('open',o);$('shade').classList.toggle('on',o);$('drawer').setAttribute('aria-hidden',!o)}
document.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  if(b.dataset.add){var q=b.dataset.useqty?Math.max(1,parseInt($('qty').value)||1):1;cart[b.dataset.add]=(cart[b.dataset.add]||0)+q;save();open(true)}
  if(b.dataset.i){cart[b.dataset.i]++;save()}
  if(b.dataset.d){cart[b.dataset.d]--;save()}
  if(b.dataset.q){var i=$('qty');i.value=Math.max(1,(parseInt(i.value)||1)+parseInt(b.dataset.q))}
});
$('cartBtn').onclick=function(){open(true)};$('closeCart').onclick=$('shade').onclick=function(){open(false)};
$('checkout').onclick=function(){
  var lines=[],t=0;Object.keys(cart).forEach(function(k){if(cart[k]>0&&S.products[k]){var p=S.products[k];t+=p.price*cart[k];lines.push(cart[k]+' x '+p.name+' ('+p.size+')')}});
  if(!lines.length)return;
  window.open('https://wa.me/'+S.wa+'?text='+encodeURIComponent('Hi, I want to order:\n'+lines.join('\n')+'\nTotal: '+rs(t)),'_blank');
};
['enq','news'].forEach(function(id){var f=$(id);if(f)f.addEventListener('submit',function(e){e.preventDefault();var m=$(id==='enq'?'msg':'nmsg');m.textContent='Thank you! We will get back to you soon.';f.reset()})});
draw();
})();
