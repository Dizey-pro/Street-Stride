const products = [
  {id:1,name:"Air Runner High OG",category:"Sneakers",colour:"Shadow / Orange",price:180,image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=85",badge:"NEW"},
  {id:2,name:"Cloud Slide",category:"Sneakers",colour:"Bone",price:70,image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=85",badge:"NEW"},
  {id:3,name:"District World Tour Hoodie",category:"Apparel",colour:"Black",price:110,image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85",badge:"NEW"},
  {id:4,name:"Runner 9060",category:"Sneakers",colour:"Black / Grey",price:150,image:"https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=700&q=85",badge:"NEW"},
  {id:5,name:"Core Essentials Hoodie",category:"Apparel",colour:"Stone",price:90,image:"https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=700&q=85",badge:"NEW"},
  {id:6,name:"Club Cap",category:"Accessories",colour:"Black",price:28,image:"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=85",badge:"NEW"},
  {id:7,name:"Everyday Graphic Tee",category:"Apparel",colour:"White",price:35,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",badge:"DROP"},
  {id:8,name:"Street Court Low",category:"Sneakers",colour:"White / Black",price:125,image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=85",badge:"DROP"},
  {id:9,name:"District Utility Bag",category:"Accessories",colour:"Black",price:42,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",badge:"DROP"}
];

const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");
const toast = document.getElementById("toast");
let activeFilter = "All";
let cart = JSON.parse(localStorage.getItem("sd-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("sd-wishlist") || "[]");
let toastTimer;

function money(n){ return "$" + Number(n).toFixed(2); }
function showToast(message){
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>toast.classList.remove("show"),2200);
}
function saveState(){
  localStorage.setItem("sd-cart",JSON.stringify(cart));
  localStorage.setItem("sd-wishlist",JSON.stringify(wishlist));
  updateCounts();
}
function renderProducts(){
  const query = (document.getElementById("searchInput").value || "").trim().toLowerCase();
  const filtered = products.filter(p => (activeFilter==="All" || p.category===activeFilter) &&
    (!query || `${p.name} ${p.category} ${p.colour}`.toLowerCase().includes(query)));
  document.getElementById("resultCount").textContent = `${filtered.length} PRODUCTS`;
  if(!filtered.length){grid.innerHTML='<p class="no-results">No products found. Try another search.</p>';return;}
  grid.innerHTML = filtered.map(p=>`
    <article class="product-card">
      <div class="product-image" data-view="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-badge">${p.badge}</span>
        <button class="wish-btn ${wishlist.includes(p.id)?"selected":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3><p>${p.colour}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-mini" data-add="${p.id}">ADD +</button></div>
      </div>
    </article>`).join("");
}
function updateCounts(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("wishCount").textContent=wishlist.length;
  document.getElementById("drawerCount").textContent=`(${count})`;
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.qty++;else cart.push({id,qty:1});
  saveState();renderCart();showToast("Added to your bag");
}
function renderCart(){
  const wrap=document.getElementById("cartItems");
  if(!cart.length){wrap.innerHTML='<p class="empty-cart">Your bag is currently empty.</p>';document.getElementById("cartSubtotal").textContent=money(0);return;}
  wrap.innerHTML=cart.map(item=>{
    const p=products.find(x=>x.id===item.id);
    if(!p)return "";
    return `<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)} · ${p.colour}</small><div class="qty-controls"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove item">×</button></div>`;
  }).join("");
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  document.getElementById("cartSubtotal").textContent=money(total);
}
function openCart(){cartDrawer.classList.add("open");backdrop.classList.add("open");cartDrawer.setAttribute("aria-hidden","false");}
function closeCart(){cartDrawer.classList.remove("open");backdrop.classList.remove("open");cartDrawer.setAttribute("aria-hidden","true");}
function setFilter(filter){
  activeFilter=filter;
  document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));
  renderProducts();
}
grid.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");
  const wish=e.target.closest("[data-wish]");
  const view=e.target.closest("[data-view]");
  if(add){addToCart(Number(add.dataset.add));return;}
  if(wish){
    const id=Number(wish.dataset.wish);
    wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];
    saveState();renderProducts();showToast(wishlist.includes(id)?"Saved to wishlist":"Removed from wishlist");return;
  }
  if(view){const p=products.find(x=>x.id===Number(view.dataset.view));showToast(`${p.name} · ${money(p.price)} — demo product preview`);}
});
document.querySelectorAll(".filter-chip").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{setFilter(b.dataset.category);document.getElementById("new-arrivals").scrollIntoView({behavior:"smooth"});}));
document.querySelectorAll("[data-filter-link]").forEach(a=>a.addEventListener("click",()=>setFilter(a.dataset.filterLink)));
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
backdrop.addEventListener("click",closeCart);
document.getElementById("cartItems").addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
  if(qty){const id=Number(qty.dataset.qty),item=cart.find(x=>x.id===id);item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);}
  if(remove)cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));
  saveState();renderCart();
});
document.getElementById("checkoutBtn").addEventListener("click",()=>showToast("Demo checkout: connect a payment provider before accepting orders."));
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchPanel").classList.toggle("open");document.getElementById("searchInput").focus();});
document.getElementById("searchSubmit").addEventListener("click",()=>{activeFilter="All";document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderProducts();document.getElementById("new-arrivals").scrollIntoView({behavior:"smooth"});});
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchSubmit").click();});
document.getElementById("wishlistToggle").addEventListener("click",()=>{activeFilter="All";renderProducts();showToast(`${wishlist.length} saved item(s) in your wishlist`);document.getElementById("new-arrivals").scrollIntoView({behavior:"smooth"});});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",nav.classList.contains("open"));});
document.getElementById("mainNav").addEventListener("click",e=>{if(e.target.closest("a")){document.getElementById("mainNav").classList.remove("open");document.getElementById("menuToggle").setAttribute("aria-expanded","false");}});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();const email=document.getElementById("newsletterEmail").value.trim();document.getElementById("newsletterMessage").textContent=`Thanks — ${email} has been added to this demo signup.`;e.target.reset();});
renderProducts();renderCart();updateCounts();
