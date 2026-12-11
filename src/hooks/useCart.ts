'use client';
import {useEffect,useState,useCallback} from 'react';
import type {Product} from '../lib/products';
const key='reptilezoy-demo-cart-v1';
function read():Product[]{try{const raw:unknown=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(raw)?raw.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&typeof p.price==='number'):[]}catch{return []}}
export function useCart(){
 const [cart,setCartState]=useState<Product[]>([]);
 useEffect(()=>{const sync=()=>setCartState(read());sync();window.addEventListener('storage',sync);window.addEventListener('rz-cart-change',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('rz-cart-change',sync)}},[]);
 const setCart=useCallback((next:Product[]|((prev:Product[])=>Product[]))=>{const value=typeof next==='function'?next(read()):next;try{localStorage.setItem(key,JSON.stringify(value));setCartState(value);window.dispatchEvent(new Event('rz-cart-change'))}catch{setCartState(value)}},[]);
 return [cart,setCart] as const;
}
