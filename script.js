
const products=[
  {id:1,name:"Smart Watch",price:2999,img:"https://picsum.photos/400?1"},
  {id:2,name:"Headphones",price:1999,img:"https://picsum.photos/400?2"},
  {id:3,name:"Shoes",price:2499,img:"https://picsum.photos/400?3"},
  {id:4,name:"Backpack",price:1799,img:"https://picsum.photos/400?4"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList=document.getElementById("productList");
const cartModal=document.getElementById("cartModal");

function renderProducts(){
  productList.innerHTML="";
  products.forEach(p=>{
    productList.innerHTML+=`
    <div class="card">
      <img src="${p.img}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>`;
  });
}

function addToCart(id){
  const item=products.find(p=>p.id===id);
  const found=cart.find(c=>c.id===id);
  if(found) found.qty++;
  else cart.push({...item,qty:1});
  saveCart();
}

function saveCart(){
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCart();
}

function updateCart(){
  document.getElementById("cartCount").innerText=cart.reduce((s,c)=>s+c.qty,0);
  const list=document.getElementById("cartItems");
  let total=0; list.innerHTML="";
  cart.forEach(c=>{
    total+=c.price*c.qty;
    list.innerHTML+=`<div class="cart-item"><span>${c.name} x ${c.qty}</span><span>₹${c.price*c.qty}</span></div>`;
  });
  document.getElementById("totalPrice").innerText=total;
}

function checkout(){
  if(cart.length===0) return alert("Cart empty");
  alert("Order placed successfully 🎉");
  cart=[]; saveCart(); closeCart();
}

function closeCart(){ cartModal.style.display="none"; }

document.getElementById("cartBtn").onclick=()=>cartModal.style.display="flex";

renderProducts(); updateCart();
