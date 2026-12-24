const header = document.querySelector("#header")
const nav = document.querySelector("#nav")
const main = document.querySelector("#main")
const productsDiv = document.querySelector("#productsDiv")
const productsList = document.querySelector("#products")
const footer = document.querySelector("#footer")
const myShop = document.querySelector("#myShop")
const cartNumber = document.querySelector("#cartNumber")
const categorySelect = document.querySelector("#category")
const priceSelect = document.querySelector("#priceSelect")

let products = [];

const getProducts = async() => {
    try {
        const response = await fetch('/api/products');

        if (!response.ok) {
            throw new Error('Could not fetch products');
        }

        products = await response.json();

        render(choice1, choice2);

    } catch (error) {
        console.error('Error loading products:', error);
        productsList.textContent = 'Could not load products.';
    }
}


let cartId = "";

try {
    const saved = localStorage.getItem("cartId");
    cartId = saved || crypto.randomUUID();

    localStorage.setItem("cartId", cartId);

} catch (error) {
    console.log("Could not read or save cart ID");
}

// Drawing the products
function render(cat, order) {

  let spreadedProducts = [...products] // exact same copy

  if (order === "ascending"){
    spreadedProducts.sort((a,b) => a.price - b.price)
  }
  if (order === "descending"){
    spreadedProducts.sort((a,b) => b.price-a.price)
  }
  

  
  productsList.textContent = "";
  for (let i = 0; i < spreadedProducts.length; i++) {

    if (cat === spreadedProducts[i].category || cat === "all"
    ) {
    


    const li = document.createElement("li")
    const emojiElement = document.createElement("p")
    const namnElement = document.createElement("p")
    const prisElement = document.createElement("p")
    const buttonElement = document.createElement("button")

    emojiElement.textContent = spreadedProducts[i].emoji
    namnElement.textContent = spreadedProducts[i].name
    prisElement.textContent = spreadedProducts[i].price 
    buttonElement.textContent = "Add to cart"
    emojiElement.classList.add("emoji")
    buttonElement.classList.add("buttonAdd")

    buttonElement.addEventListener("click", async function () {
    const product = spreadedProducts[i];

    const response = await fetch('/api/cart/items', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            cartId: cartId,
            productId: product.id
        })
    });

    const result = await response.json();

    console.log(result);
});



    li.appendChild(emojiElement)
    li.appendChild(namnElement)
    li.appendChild(prisElement)
    li.appendChild(buttonElement)

    productsList.appendChild(li)

    
  }
  

  

  }
}
let choice1 = "all";
let choice2 = "default";

getProducts();

function updateCart(){
  let summa = 0;
  for (let i=0; i<cart.length;i++){
    summa = cart[i].quantity + summa
  }
  cartNumber.textContent= "(" + summa + ")"
}
updateCart();






categorySelect.addEventListener("change", function(){
  
  choice1 = categorySelect.value
console.log(choice1)

render(choice1, choice2);

 
})

priceSelect.addEventListener("change", function(){
  choice2 = priceSelect.value
  console.log(choice2)

  render(choice1, choice2)
})



//Testing sort()
/*
const array = [1,3,2,6,5]

const sorted = array.sort(((a,b) => b-a))

console.log(sorted) // sorted corectly desc
*/


//Testing includes
/*
const names = ["stefan", "sstteffann","sugic"]
const name1 = ["stefan"]
const name3 =["marco"]
const name2 = [];

console.log(names.includes(name1[0])); // true
console.log(names.includes(name3[0])); // true
console.log(!names.includes(name1[0])) // false
console.log(!names.includes(name3[0])) // true
console.log(names.includes(name2))
console.log(!names.includes(name2))
console.log(names[0]===name1[0]) // true
console.log(names[0]!==name1[0]) // false
console.log(names[0]!==name2[0])

works good!
*/

