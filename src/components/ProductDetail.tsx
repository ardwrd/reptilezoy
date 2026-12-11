'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCamera,faArrowRight,faBagShopping,faAngleLeft,faAngleRight,faCheck} from '@fortawesome/free-solid-svg-icons';
import {faWhatsapp} from '@fortawesome/free-brands-svg-icons';
import {productHref,rupiah,type Product} from '../lib/products';
import DetailShell,{homeCategory} from './DetailShell';
import {useCart} from '../hooks/useCart';
import {useViewportReveal} from '../hooks/useViewportReveal';
const root=(process.env.NEXT_PUBLIC_BASE_PATH||'')+'/';
const wa='https://wa.me/6282137374647';
const photos=[['Foto utama','Foto utama'],['Tampak samping','Samping'],['Tampak atas','Atas'],['Detail corak','Detail corak']];
function Placeholder({label,short=false}:{label:string;short?:boolean}){return <div className="photo"><FontAwesomeIcon icon={faCamera}/><span>{label}</span>{!short&&<small>PLACE FOTO</small>}</div>}
export default function ProductDetail({product:p,related}:{product:Product;related:Product[]}){
 useViewportReveal();
 const [cart,setCart]=useCart();
 const inCart=cart.some(item=>item.id===p.id);
 const [index,setIndex]=useState(0),[sticky,setSticky]=useState(false),[added,setAdded]=useState(false);
 const actions=useRef<HTMLDivElement>(null),touch=useRef<{x:number;y:number}|null>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const isLeopard=p.id==='lg'||p.id==='lg-albino';
 const species=isLeopard?'Eublepharis macularius':p.id.startsWith('aft')?'Hemitheconyx caudicinctus':p.id==='crested'?'Correlophus ciliatus':p.id==='ax'?'Ambystoma mexicanum':'';
 const family=isLeopard?'Leopard Gecko':p.id.startsWith('aft')?'African Fat Tail':p.name;
 const categoryLabel=p.category==='Gecko'?'Gecko':p.category;
 const waProduct=wa+'?text='+encodeURIComponent('Halo Reptilezoy, saya ingin menanyakan '+p.name+'. Mohon konfirmasi ketersediaan dan pengiriman.');
 const allHref=homeCategory(p.category);
 const move=(step:number)=>setIndex(i=>(i+step+photos.length)%photos.length);
 function add(){if(inCart)return;setCart(prev=>prev.some(item=>item.id===p.id)?prev:[...prev,p]);setAdded(true);if(timer.current!==null)clearTimeout(timer.current);timer.current=setTimeout(()=>{setAdded(false);timer.current=null},1600)}
 useEffect(()=>()=>{if(timer.current!==null)clearTimeout(timer.current)},[]);
 useEffect(()=>{const el=actions.current;if(!el||!('IntersectionObserver'in window))return;const observer=new IntersectionObserver(([entry])=>setSticky(!entry.isIntersecting&&entry.boundingClientRect.bottom<=0),{threshold:0});observer.observe(el);return()=>observer.disconnect()},[]);
 const info=[['Kategori',family],['Morph','Belum dicantumkan'],['Jenis kelamin','Belum diketahui'],['Umur','Belum dicantumkan'],['Kode produk',p.id==='lg'?'LG-001 (contoh)':'Belum dicantumkan']];
 return <DetailShell category={p.category}><main className="wrap rz-detail-main">
 <nav className="rz-breadcrumb" aria-label="Breadcrumb"><a href={root}>Beranda</a><span>/</span><a href={root+'#koleksi'}>Katalog</a><span>/</span><a href={allHref}>{categoryLabel}</a><span>/</span><span className="desktop" aria-current="page">{p.name}</span><span className="mobile" aria-current="page">Detail Produk</span></nav>
 <section className="rz-detail-grid">
 <div className="rz-detail-gallery" data-rz-entrance>
  <div className="rz-gallery-stage" role="region" aria-label="Galeri foto produk" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}} onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchCancel={()=>{touch.current=null}} onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start)return;const x=e.changedTouches[0].clientX-start.x,y=e.changedTouches[0].clientY-start.y;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y)*1.3)move(x<0?1:-1)}}>
   {photos.map(([label,short],i)=><div className={'rz-gallery-slide'+(i===index?' current':'')} key={label} aria-hidden={i!==index}><FontAwesomeIcon icon={faCamera}/><strong className="desktop">{i===0?p.name:label}</strong><span className="mobile">{short}</span><small className="desktop">PLACE FOTO</small></div>)}
   <button className="rz-gallery-arrow prev" aria-label="Foto sebelumnya" onClick={()=>move(-1)}><FontAwesomeIcon icon={faAngleLeft}/></button><button className="rz-gallery-arrow next" aria-label="Foto berikutnya" onClick={()=>move(1)}><FontAwesomeIcon icon={faAngleRight}/></button>
   <span className="rz-gallery-counter mobile" aria-live="polite">{index+1} / {photos.length}</span>
  </div>
  <div className="rz-gallery-thumbnails" aria-label="Pilih foto">{photos.map(([label,short],i)=><button key={label} type="button" aria-label={label} aria-pressed={index===i} onClick={()=>setIndex(i)} className={'rz-thumb'+(index===i?' selected':'')}><FontAwesomeIcon icon={faCamera}/><span className="desktop">{label}</span><span className="mobile">{short}</span></button>)}</div>
  <p className="rz-gallery-note">Foto aktual hewan akan ditampilkan di galeri ini.</p>
 </div>
 <div className="rz-detail-heading" data-rz-entrance><div className="rz-detail-kicker desktop"><strong>{categoryLabel} / {family}</strong><span>Detail produk</span></div><h1>{p.name}</h1>{species&&<p className="rz-scientific">{species}</p>}<div className="rz-detail-price"><strong>{rupiah(p.price)}</strong><span>Tersedia</span></div></div>
 <div className="rz-animal-info" data-rz-entrance><h2>Informasi hewan</h2><dl>{info.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
 <div className="rz-purchase-actions" ref={actions} data-rz-entrance><button type="button" className="btn green rz-add-cart" aria-disabled={inCart} onClick={add}>{inCart?(added?'Ditambahkan ke Keranjang':'Sudah di Keranjang'):'Masukkan Keranjang'}<FontAwesomeIcon icon={inCart?faCheck:faBagShopping}/></button><a className="btn rz-detail-outline" href={waProduct}>Tanya Admin via WhatsApp<FontAwesomeIcon icon={faWhatsapp}/></a><p>Konfirmasi ketersediaan dan pengiriman bersama admin.</p></div>
 </section>
 <section className="rz-detail-description"><article data-rz-entrance><h2>Tentang hewan ini</h2><p>{isLeopard?'Leopard gecko merupakan salah satu jenis gecko. Setiap individu dapat memiliki corak, warna, dan karakteristik yang berbeda. Periksa foto serta informasi sebelum memesan.':'Setiap individu dapat memiliki corak, warna, dan karakteristik yang berbeda. Periksa foto serta informasi sebelum memesan.'}</p><h3>Catatan produk</h3><p>Deskripsi, kondisi, dan riwayat perawatan mengikuti data breeder.</p></article><aside className="rz-before-order" data-rz-entrance><h2>Sebelum memesan</h2><ol>{['Periksa informasi dan foto hewan.','Tanyakan perawatan dan ketersediaan.','Konfirmasi biaya serta metode pengiriman.'].map((t,i)=><li key={t}><b>0{i+1}</b><span>{t}</span></li>)}</ol></aside></section>
 <section className="rz-related"><div className="section-top" data-rz-entrance><div><h2>Koleksi lainnya</h2><p>Temukan pilihan {categoryLabel.toLowerCase()} lain dari katalog kami.</p></div><a className="all desktop" href={allHref}>Lihat semua {categoryLabel}<FontAwesomeIcon icon={faArrowRight}/></a></div><div className="product-grid">{related.map((item,i)=><article className={'product-card rz-related-card'+(i>1?' desktop':'')} key={item.id} data-rz-entrance><Placeholder label={item.name}/><div className="meta"><span>{item.category} · Contoh</span><span className="rz-related-stock">Tersedia</span></div><h3>{item.name}</h3><div className="price">{rupiah(item.price)}</div><Link className="btn green" href={productHref(item)}>Lihat Detail<FontAwesomeIcon icon={faArrowRight}/></Link></article>)}</div><a className="btn rz-detail-outline mobile" href={allHref}>Lihat semua {categoryLabel}<FontAwesomeIcon icon={faArrowRight}/></a></section>
 <aside className="rz-detail-consult" data-rz-entrance><div><h2>Masih punya pertanyaan?</h2><p>Admin siap membantu kamu memilih hewan dan memahami proses pemesanan.</p></div><a className="btn green" href={wa}>Tanya Admin<FontAwesomeIcon icon={faWhatsapp}/></a></aside>
 </main>
 <div className={'rz-sticky-purchase'+(sticky?' visible':'')} aria-hidden={!sticky} inert={!sticky}><div><span>{p.name}</span><strong>{rupiah(p.price)}</strong></div><div className="rz-sticky-actions"><button className="btn green rz-add-cart" aria-disabled={inCart} onClick={add}>{inCart?'Sudah di Keranjang':'Masukkan Keranjang'}<FontAwesomeIcon icon={inCart?faCheck:faBagShopping}/></button><a className="btn rz-detail-outline" href={waProduct}>Chat Admin<FontAwesomeIcon icon={faWhatsapp}/></a></div></div>
 <span className="rz-sr-only" role="status">{added?p.name+' ditambahkan ke keranjang demo.':''}</span></DetailShell>
}
