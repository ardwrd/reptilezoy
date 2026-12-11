import Catalog from '../../../components/Catalog';
import {categories,slug} from '../../../lib/navigation';
import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return categories.map(c=>({slug:slug(c[1])}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const p=await params;const c=categories.find(c=>slug(c[1])===p.slug);if(!c)notFound();return <Catalog initialCategory={c[1]}/>}
