'use client';
import {useEffect,useRef,useState} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faAngleLeft,faAngleRight,faCamera,faPause,faPlay} from '@fortawesome/free-solid-svg-icons';

// Presentation placeholders; replace these with the client's actual photo assets.
type Slide={id:string;label:string;mobile:string;src?:string};
const slides:Slide[]=[
 {id:'gecko',label:'Gecko',mobile:'Foto Gecko'},
 {id:'leopard',label:'Leopard Gecko',mobile:'Foto Leopard Gecko'},
 {id:'fat-tail',label:'African Fat Tail',mobile:'Foto African Fat Tail'}
];
export default function FeaturedCarousel(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[hover,setHover]=useState(false),[focus,setFocus]=useState(false),[reduced,setReduced]=useState(true);
 const touch=useRef<{x:number;y:number}|null>(null);
 useEffect(()=>{const mq=window.matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setReduced(mq.matches);sync();mq.addEventListener('change',sync);return()=>mq.removeEventListener('change',sync)},[]);
 useEffect(()=>{if(paused||hover||focus||reduced||slides.length<2)return;const t=window.setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%slides.length)},6000);return()=>window.clearInterval(t)},[index,paused,hover,focus,reduced]);
 const move=(step:number)=>setIndex(i=>(i+step+slides.length)%slides.length);
 return <section className="rz-featured-carousel" aria-label="Galeri Gecko" aria-roledescription="carousel"
 onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
 onFocusCapture={()=>setFocus(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}}
 onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setPaused(true);move(e.key==='ArrowLeft'?-1:1)}}}
 onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
 onTouchCancel={()=>{touch.current=null}}
 onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start)return;const x=e.changedTouches[0].clientX-start.x,y=e.changedTouches[0].clientY-start.y;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.3){setPaused(true);move(x<0?1:-1)}}}>
 <div className="photo rz-featured-photo" aria-live={paused||reduced?'polite':'off'}>
 {slides.map((s,i)=><div key={s.id} className={'rz-carousel-slide'+(i===index?' is-current':'')} aria-hidden={i!==index} aria-label={`${i+1} dari ${slides.length}: ${s.label}`}>
 {s.src?<img src={(process.env.NEXT_PUBLIC_BASE_PATH||'')+s.src} alt={s.label}/>:<><FontAwesomeIcon icon={faCamera}/><span className="desktop">{s.label}</span><span className="mobile">{s.mobile}</span><small>PLACE FOTO</small></>}
 </div>)}
 </div>
 <button className="rz-slide-arrow rz-slide-prev" type="button" aria-label="Foto sebelumnya" onClick={()=>{setPaused(true);move(-1)}}><FontAwesomeIcon icon={faAngleLeft}/></button>
 <button className="rz-slide-arrow rz-slide-next" type="button" aria-label="Foto berikutnya" onClick={()=>{setPaused(true);move(1)}}><FontAwesomeIcon icon={faAngleRight}/></button>
 {!reduced&&<button type="button" className={'rz-slide-toggle'+(paused?' is-paused':'')} aria-label={paused?'Putar slideshow':'Jeda slideshow'} onClick={()=>setPaused(v=>!v)}><FontAwesomeIcon icon={paused?faPlay:faPause}/></button>}
 </section>
}
