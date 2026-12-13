'use client';
import Link from 'next/link';
import type {ComponentPropsWithoutRef} from 'react';
import {base} from '../../lib/navigation';
type Props=Omit<ComponentPropsWithoutRef<'a'>,'href'>&{href:string};
// Existing URL helper includes the Pages base path; Next Link adds it itself.
export default function AdminLink({href,...props}:Props){
 const path=base&&href.startsWith(base+'/')?href.slice(base.length):href;
 return <Link {...props} href={path} prefetch={false} onNavigate={e=>{
  if(document.querySelector('[data-rza-dirty="true"]')&&!window.confirm('Ada perubahan draft yang belum disimpan. Tinggalkan halaman ini?'))e.preventDefault();
 }}/>;
}
