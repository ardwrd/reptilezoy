'use client';
import {useEffect,useRef,useState,useId,type ReactNode} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCheckCircle,faXmark} from '@fortawesome/free-solid-svg-icons';
export const motionExitMs=180;
type Dismiss=(action?:()=>void)=>void;
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export function MotionDialog({title,children,close,drawer=false}:{title:string;children:(dismiss:Dismiss)=>ReactNode;close:()=>void;drawer?:boolean}){
 const ref=useRef<HTMLDialogElement>(null),pending=useRef<(()=>void)|null>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const [closing,setClosing]=useState(false);
 const titleId=useId();
 useEffect(()=>{const el=ref.current;const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
  if(el&&!el.open)el.showModal();
  return()=>{if(timer.current)clearTimeout(timer.current);pending.current=null;if(el?.open)el.close();if(previous?.isConnected)previous.focus({preventScroll:true})};
 },[]);
 function finish(){if(timer.current){clearTimeout(timer.current);timer.current=null}const fn=pending.current;pending.current=null;fn?.()}
 function dismiss(action=close){if(pending.current)return;if(reduced()){action();return}pending.current=action;setClosing(true);timer.current=setTimeout(finish,motionExitMs+60)}
 return <dialog ref={ref} className={'rza-dialog'+(drawer?' rza-drawer':'')+(closing?' is-closing':'')} aria-labelledby={titleId}
  onAnimationEnd={e=>{if(e.target===e.currentTarget&&closing&&e.animationName.startsWith('rza-exit'))finish()}}
  onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{if(e.target===e.currentTarget)dismiss()}}>
  <div className="rza-dialog-inner" inert={closing}><div className="rza-card-heading"><h2 id={titleId}>{title}</h2><button className="rza-icon-action" type="button" aria-label="Tutup dialog" onClick={()=>dismiss()}><FontAwesomeIcon icon={faXmark}/></button></div>{children(dismiss)}</div>
 </dialog>;
}
export function MotionToast({message,dismiss}:{message:string;dismiss:()=>void}){
 const [shown,setShown]=useState(message);
 const [closing,setClosing]=useState(false);
 useEffect(()=>{if(message){setShown(message);setClosing(false);return}if(!shown)return;
  if(reduced()){setShown('');return}
  setClosing(true);const t=setTimeout(()=>{setShown('');setClosing(false)},motionExitMs+30);return()=>clearTimeout(t);
 },[message,shown]);
 if(!shown)return null;
 return <div key={shown} className={'rza-toast'+(closing?' is-closing':'')} role="status" aria-hidden={closing} inert={closing}>
  <FontAwesomeIcon className="rza-toast-check" icon={faCheckCircle}/><span>{shown}</span><button type="button" aria-label="Tutup notifikasi" onClick={dismiss}><FontAwesomeIcon icon={faXmark}/></button>
 </div>
}
