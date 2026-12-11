'use client';
import {useEffect,useState,useCallback} from 'react';
import type {Product} from '../lib/products';

const key='reptilezoy-demo-cart-v1';
let fallback:Product[]=[];
export function uniqueCart(items:Product[]):Product[]{
 const seen=new Set<string>();
 return items.filter(p=>{
  if(!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.price!=='number'||seen.has(p.id))return false;
  seen.add(p.id);return true;
 });
}
function read():Product[]{
 try{
  const raw:unknown=JSON.parse(localStorage.getItem(key)||'[]');
  fallback=Array.isArray(raw)?uniqueCart(raw):[];
  // Repair older carts containing the same animal more than once.
  if(Array.isArray(raw)&&raw.length!==fallback.length)localStorage.setItem(key,JSON.stringify(fallback));
 }catch{}
 return fallback;
}
export function useCart(){
 const [cart,setCartState]=useState<Product[]>([]);
 useEffect(()=>{
  const sync=()=>setCartState(read());
  sync();window.addEventListener('storage',sync);window.addEventListener('rz-cart-change',sync);
  return()=>{window.removeEventListener('storage',sync);window.removeEventListener('rz-cart-change',sync)};
 },[]);
 const setCart=useCallback((next:Product[]|((prev:Product[])=>Product[]))=>{
  const prev=read();
  const value=uniqueCart(typeof next==='function'?next(prev):next);
  fallback=value;
  try{localStorage.setItem(key,JSON.stringify(value))}catch{}
  setCartState(value);
  window.dispatchEvent(new Event('rz-cart-change'));
 },[]);
 return [cart,setCart] as const;
}
