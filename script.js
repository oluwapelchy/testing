const products={
gloss:{name:"Reedah’s Lip Gloss",price:3000,desc:"High shine. Non-sticky. Long lasting. The perfect gloss for every mood.",image:"product-holding.jpg",gloss:true},
oil:{name:"Lip Oil",price:2000,desc:"A nourishing everyday lip oil for soft-looking, glossy lips.",gloss:false},
scrub:{name:"Lip Scrub",price:1500,desc:"A gentle lip-care essential for a smoother, softer-looking pout.",gloss:false},
liner:{name:"Lip Liner",price:1500,desc:"Define and shape your lips for an effortless everyday look.",gloss:false,range:true},
balm:{name:"Lip Balm",price:1000,desc:"Simple daily lip care to keep your lips feeling comfortable and cared for.",gloss:false}
};
let cart=[], current=null, selectedShade="Nude", selectedQty=1;
const money=n=>n.toLocaleString("en-NG");
const count=document.getElementById("bagCount");
function updateCount(){count.textContent=cart.reduce((s,x)=>s+x.qty,0)}
function openProduct(id){current=products[id];selectedShade="Nude";selectedQty=1;let p=current;
document.getElementById("productContent").innerHTML=`<div class="detail"><div class="detail-photo">${p.image?`<img src="${p.image}" alt="${p.name}">`:`<div style="height:100%;display:grid;place-items:center;font:28px 'Playfair Display';color:#7b3047">${p.name}</div>`}</div><div class="detail-copy"><span class="eyebrow">${p.gloss?"BESTSELLER":"REEDAH’S LIP CARE"}</span><h2>${p.name}</h2><p>${p.desc}</p><div class="price">₦${p.range?"1,500–₦2,000":money(p.price)}</div>${p.gloss?`<p><b>Shade</b></p><div class="shade-grid">${["Clear","Nude","Brown","Pink","Berry"].map((s,i)=>`<button class="shade" onclick="selectShade('${s}')"><i style="--c:${["#f7f4f1","#c98773","#70422e","#e66d91","#922b4d"][i]}"></i>${s}</button>`).join("")}</div>`:""}${p.range?`<label>Price<select id="linerPrice"><option value="1500">₦1,500</option><option value="2000">₦2,000</option></select></label>`:""}<div class="qty"><button onclick="changeQty(-1)">−</button><b id="detailQty">1</b><button onclick="changeQty(1)">+</button></div><button class="primary full" onclick="addCurrent()">Add to Bag — ${p.range?"Choose Price":"₦"+money(p.price)}</button></div></div>`;
document.getElementById("productDrawer").classList.add("show")}
function selectShade(s){selectedShade=s;document.querySelectorAll(".shade").forEach(x=>x.style.outline=x.textContent.includes(s)?"2px solid #e72f81":"none")}
function changeQty(d){selectedQty=Math.max(1,selectedQty+d);document.getElementById("detailQty").textContent=selectedQty}
function addCurrent(){let price=current.range?+document.getElementById("linerPrice").value:current.price;let name=current.gloss?`${current.name} — ${selectedShade}`:current.name;cart.push({name,price,qty:selectedQty});updateCount();closeProduct();toast("Added to your bag ✨")}
function openCart(){renderCart();document.getElementById("cartDrawer").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("show")}
function closeProduct(){document.getElementById("productDrawer").classList.remove("show")}
function renderCart(){let el=document.getElementById("cartItems");if(!cart.length){el.innerHTML="<p class='muted'>Your bag is empty.</p>";document.getElementById("cartTotal").textContent="0";return}el.innerHTML=cart.map((x,i)=>`<div class="cart-line"><span>${x.qty} × ${x.name}</span><b>₦${money(x.price*x.qty)}</b></div>`).join("");document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0))}
function openCheckout(){if(!cart.length){toast("Your bag is empty.");return}closeCart();renderCheckout();document.getElementById("checkoutDrawer").classList.add("show")}
function closeCheckout(){document.getElementById("checkoutDrawer").classList.remove("show")}
function renderCheckout(){let total=cart.reduce((s,x)=>s+x.price*x.qty,0);document.getElementById("checkoutSummary").innerHTML=cart.map(x=>`<div><span>${x.qty} × ${x.name}</span><b>₦${money(x.price*x.qty)}</b></div>`).join("")+`<div class="summary-total"><span>Order Total</span><b>₦${money(total)}</b></div>`}
function toast(t){let x=document.createElement("div");x.textContent=t;x.style.cssText="position:fixed;right:20px;bottom:20px;background:#421523;color:#fff;padding:14px 20px;border-radius:7px;z-index:99;font:12px DM Sans";document.body.appendChild(x);setTimeout(()=>x.remove(),1700)}
document.getElementById("bagButton").onclick=openCart;
document.getElementById("method").onchange=e=>document.getElementById("addressWrap").style.display=e.target.value==="Delivery"?"block":"none";
document.getElementById("checkoutForm").onsubmit=e=>{e.preventDefault();if(!cart.length)return;let name=document.getElementById("customerName").value,phone=document.getElementById("customerPhone").value,method=document.getElementById("method").value,address=document.getElementById("address").value||"N/A",time=document.getElementById("deliveryTime").value,payment=document.getElementById("payment").value,total=cart.reduce((s,x)=>s+x.price*x.qty,0);let items=cart.map(x=>`• ${x.qty} × ${x.name} — ₦${money(x.price*x.qty)}`).join("\n");let msg=`Hello Reedah’s Emporium! ✨\n\nNEW ORDER\n\nCustomer: ${name}\nPhone: ${phone}\n\n${items}\n\nTotal: ₦${money(total)}\nOrder method: ${method}\nAddress: ${address}\nPreferred time: ${time}\nPayment: ${payment}\n\nPlease confirm my order. Thank you!`;window.open("https://wa.me/2348121757186?text="+encodeURIComponent(msg),"_blank")};
document.getElementById("mobileToggle").onclick=()=>{let n=document.getElementById("nav");n.style.display=n.style.display==="flex"?"none":"flex";n.style.position="absolute";n.style.top="78px";n.style.left="0";n.style.right="0";n.style.padding="20px";n.style.margin="0";n.style.background="#fff";n.style.flexDirection="column"};
