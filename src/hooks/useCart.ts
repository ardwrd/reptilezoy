'use client';
import {useEffect,useState,useCallback} from 'react';
import {normalizeCart,type CartItem} from '../lib/cart';
const key='reptilezoy-demo-cart-v1';
let fallback:CartItem[]=[];
function read():CartItem[]{
 try{
  const stored=localStorage.getItem(key);
  if(stored!==null)fallback=normalizeCart(JSON.parse(stored));
  else fallback=[];
 }catch{}
 return fallback;
}
export function useCart(){
 const [cart,setCartState]=useState<CartItem[]>([]);
 useEffect(()=>{
  const sync=()=>setCartState(read());
  sync();window.addEventListener('storage',sync);window.addEventListener('rz-cart-change',sync);
  return()=>{window.removeEventListener('storage',sync);window.removeEventListener('rz-cart-change',sync)};
 },[]);
 const setCart=useCallback((next:CartItem[]|((prev:CartItem[])=>CartItem[]))=>{
  const prev=read();
  const value=normalizeCart(typeof next==='function'?next(prev):next);
  fallback=value;
  try{localStorage.setItem(key,JSON.stringify(value))}catch{}
  setCartState(value);
  window.dispatchEvent(new Event('rz-cart-change'));
 },[]);
 return [cart,setCart] as const;
}
