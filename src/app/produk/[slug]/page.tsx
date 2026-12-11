import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import data from '../../../../public/data/products.json';
import {productSlug,type Product} from '../../../lib/products';
import ProductDetail from '../../../components/ProductDetail';
const products:Product[]=data;
export const dynamicParams=false;
export function generateStaticParams(){return products.map(p=>({slug:productSlug(p)}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=products.find(p=>productSlug(p)===slug);return {title:p?p.name+' | Reptilezoy':'Produk | Reptilezoy'}}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const product=products.find(p=>productSlug(p)===slug);if(!product)notFound();
 const relatedOrder=['lg-albino','aft','crested','aft-oreo','lg'];
 const related=products.filter(p=>p.category===product.category&&p.id!==product.id).sort((a,b)=>relatedOrder.indexOf(a.id)-relatedOrder.indexOf(b.id)).slice(0,4);
 return <ProductDetail key={product.id} product={product} related={related}/>;
}
