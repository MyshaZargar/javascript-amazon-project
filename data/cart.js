import {validDeliveryOption} from './deliveryOptions.js';

export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));
  
  if(!cart){
    cart = [{
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 2,
    deliveryOptionId : '1'
    },
    {
      productId: "3ebe75dc-64d2-4137-8860-1f5a963e534b",
      quantity: 3,
      deliveryOptionId: '2'
    }];
  }
}

function saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart (productId) {
  //checks if the item is already present in the cart
  let matchingItem;
  cart.forEach(item => {
    if(productId === item.productId){
      matchingItem = item;
    } 
  });
  let selectQuantity = document.querySelector(`.js-quantity-selector-${productId}`);
  // if the item is present, its quanity will be incremented else it will be added with quanity 1
  if (matchingItem){
    matchingItem.quantity += Number(selectQuantity?.value || 1);//to avoid putting dom elements into jasmine test
  } else {
    cart.push({
      productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
  }
  saveToStorage();
}

export function removeFromCart(productId){
    const newCart = [];
    cart.forEach(cartItem => {
        if (cartItem.productId !== productId){
            newCart.push(cartItem);
        }
    })
    cart = newCart;
    
    saveToStorage();
}

export function updateQuantity(productId, newQuantity){
  let matchingItem;
  cart.forEach(item => {
    if(productId === item.productId){
      matchingItem = item;
    }
  });
  matchingItem.quantity = newQuantity;
  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId){
  let matchingItem;

  cart.forEach(item => {
    if(item.productId === productId) {
      matchingItem = item;
    }
  });

  if(!matchingItem){
    return;
  }
  
  if(!validDeliveryOption(deliveryOptionId)){
    return;
  }

  matchingItem.deliveryOptionId = deliveryOptionId;
  saveToStorage();
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();
  xhr.addEventListener('load', () => {
    console.log(xhr.response);
    fun();
  });
  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
};