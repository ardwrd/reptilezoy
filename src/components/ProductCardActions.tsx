'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faBagShopping,faCheck} from '@fortawesome/free-solid-svg-icons';
import {productHref,type Product} from '../lib/products';
export default function ProductCardActions({product,onAdd}:{product:Product;onAdd:(product:Product)=>void}){
 const [added,setAdded]=useState(false);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current!==null)clearTimeout(timer.current)},[]);
 function add(){onAdd(product);setAdded(true);if(timer.current!==null)clearTimeout(timer.current);timer.current=setTimeout(()=>{setAdded(false);timer.current=null},1100)}
 return <div className="rz-card-actions"><Link className="btn green rz-card-detail" href={productHref(product)}>Lihat Detail</Link><button type="button" className="btn rz-card-add" aria-label={'Masukkan '+product.name+' ke keranjang'} title="Masukkan Keranjang" data-added={added} onClick={add}><FontAwesomeIcon icon={added?faCheck:faBagShopping}/></button><span className="rz-sr-only" role="status">{added?product.name+' ditambahkan ke keranjang.':''}</span></div>
}
