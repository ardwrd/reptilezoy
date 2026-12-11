'use client';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faBagShopping} from '@fortawesome/free-solid-svg-icons';
export default function CartButton({count,onClick}:{count:number;onClick:()=>void}){
 return <button type="button" className="icon-button rz-cart-button" aria-label={'Keranjang ('+count+' produk unik)'} onClick={onClick}>
 <FontAwesomeIcon icon={faBagShopping}/>
 {count>0&&<span className="rz-cart-badge" key={count} aria-hidden="true">{count>99?'99+':count}</span>}
 </button>
}
