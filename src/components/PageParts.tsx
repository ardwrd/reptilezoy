'use client';
import type {ReactNode} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCamera,faArrowRight} from '@fortawesome/free-solid-svg-icons';
import {faWhatsapp} from '@fortawesome/free-brands-svg-icons';
import DetailShell from './DetailShell';
import {useViewportReveal} from '../hooks/useViewportReveal';
import {url,wa} from '../lib/navigation';
export function Action({children,href=wa,variant='green',chat=false}:{children:ReactNode;href?:string;variant?:string;chat?:boolean}){return <a className={'btn '+variant} href={href}>{children}<FontAwesomeIcon icon={chat?faWhatsapp:faArrowRight}/></a>}
export function Picture({label,real=false,wide=false}:{label:string;real?:boolean;wide?:boolean}){return <div className={'photo rz-page-photo'+(wide?' wide':'')}><FontAwesomeIcon icon={faCamera}/><span>{label}</span><small>{real?'PLACE FOTO ASLI':'PLACE FOTO'}</small></div>}
export function Consult({title='Butuh bantuan?',text='Tanyakan langsung kepada admin Reptilezoy.'}:{title?:string;text?:string}){return <aside className="rz-detail-consult" data-rz-entrance><div><h2>{title}</h2><p>{text}</p></div><Action chat>Tanya Admin</Action></aside>}
export function Page({children,title,description,crumbs=[],hero=false,hideHeading=false,category,active}:{children:ReactNode;title:string;description?:string;crumbs?:{name:string;href:string}[];hero?:boolean;hideHeading?:boolean;category?:string;active?:string}){
 useViewportReveal();
 return <DetailShell category={category} active={active}><main className="wrap rz-page-main"><nav className="rz-breadcrumb" aria-label="Breadcrumb"><a href={url('/')}>Beranda</a>{crumbs.map(c=><span key={c.href}> / <a href={url(c.href)}>{c.name}</a></span>)}<span>/</span><span aria-current="page">{title}</span></nav><div className={'rz-page-heading'+(hero?' rz-page-hero':'')+(hideHeading?' rz-sr-only':'')} data-rz-entrance><h1>{title}</h1>{description&&<p>{description}</p>}</div>{children}</main></DetailShell>
}
