'use client';
import {useLayoutEffect} from 'react';

const selector=[
 '[data-rz-entrance]',
 '.rz-home-entrance .opening>.hero',
 '.rz-home-entrance .species>.species-card',
 '.rz-home-entrance .opening>.mobile-categories',
 '.rz-home-entrance .opening>.consult',
 '.rz-home-entrance .products>.section-top',
 '.rz-home-entrance .products>.product-toolbar',
 '.rz-home-entrance .product-grid>.product-card:not(.rz-product-skeleton)',
 '.rz-home-entrance .products>.outline',
 '.rz-home-entrance .edu-head>*',
 '.rz-home-entrance .edu-grid>.photo',
 '.rz-home-entrance .edu-list>a',
 '.rz-home-entrance .order-box>h2',
 '.rz-home-entrance .order-box>p',
 '.rz-home-entrance .steps>article',
 '.rz-home-entrance .order-box>.btn',
 '.rz-home-entrance .about-copy',
 '.rz-home-entrance .about-top>.photo',
 '.rz-home-entrance .about-bottom>.photo',
 '.rz-home-entrance .about>.outline',
 '.rz-home-entrance .events-head>*',
 '.rz-home-entrance .events-grid>.photo',
 '.rz-home-entrance .event-caption',
 'footer .footer-grid>div',
 'footer .copyright',
].join(',');

export function useViewportReveal(){
 useLayoutEffect(()=>{
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const stagger=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rz-motion-stagger'))||85;
  const registered=new WeakSet<HTMLElement>();
  const pending=new Set<HTMLElement>();
  const groups=new Map<Element,number>();
  const settle=(el:HTMLElement)=>{el.dataset.rzReveal='settled';el.style.removeProperty('--rz-enter-delay')};
  const reveal=(el:HTMLElement,delay:number,animate=true)=>{
   if(!pending.delete(el))return;
   observer.unobserve(el);
   el.style.setProperty('--rz-enter-delay',delay+'ms');
   el.dataset.rzReveal=animate?'revealed':'skip';
  };
  const observer=new IntersectionObserver(entries=>{
   groups.clear();
   const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);
   for(const e of visible){
    const el=e.target as HTMLElement;
    const group=el.parentElement||el;
    const i=groups.get(group)||0;
    groups.set(group,i+1);
    reveal(el,Math.min(i,3)*stagger);
   }
  },{rootMargin:'0px 0px 16px 0px',threshold:0});
  const register=()=>{
   const initial:HTMLElement[]=[];
   document.querySelectorAll<HTMLElement>(selector).forEach(el=>{
    if(registered.has(el))return;
    registered.add(el);
    const r=el.getBoundingClientRect();
    if(r.height>0&&r.bottom<=0){el.dataset.rzReveal='skip';return;}
    pending.add(el);
    if(r.height>0&&r.top<window.innerHeight&&r.bottom>0)initial.push(el);
    else{el.dataset.rzReveal='pending';observer.observe(el);}
   });
   initial.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top||a.getBoundingClientRect().left-b.getBoundingClientRect().left);
   initial.forEach((el,i)=>reveal(el,Math.min(i,4)*stagger));
   for(const el of pending)if(!el.isConnected){pending.delete(el);observer.unobserve(el);}
  };
  register();
  const root=document.querySelector('.rz-home-entrance,.rz-detail-main,.rz-page-main');
  const mutations=new MutationObserver(register);
  if(root)mutations.observe(root,{childList:true,subtree:true});
  const onFocus=(event:FocusEvent)=>{
   const target=event.target;
   if(!(target instanceof HTMLElement))return;
   const el=target.closest<HTMLElement>('[data-rz-reveal="pending"],[data-rz-reveal="revealed"]');
   if(el){if(pending.has(el))reveal(el,0,false);else settle(el)}
  };
  const onEnd=(event:AnimationEvent)=>{if(event.animationName==='rz-soft-reveal'&&event.target instanceof HTMLElement&&event.target.dataset.rzReveal==='revealed')settle(event.target)};
  document.addEventListener('animationend',onEnd);
  document.addEventListener('focusin',onFocus);
  return ()=>{
   observer.disconnect();mutations.disconnect();document.removeEventListener('focusin',onFocus);document.removeEventListener('animationend',onEnd);
   document.querySelectorAll<HTMLElement>('[data-rz-reveal]').forEach(el=>{delete el.dataset.rzReveal;el.style.removeProperty('--rz-enter-delay')});
  };
 },[]);
}
