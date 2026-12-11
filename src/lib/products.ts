export type Product={id:string;name:string;category:string;price:number};
export const rupiah=(n:number)=>'Rp'+n.toLocaleString('id-ID');
export async function loadProducts(signal?:AbortSignal):Promise<Product[]>{
 const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
 const response=await fetch(base+'/data/products.json',{signal});
 if(!response.ok)throw new Error('Unable to load products');
 const data:unknown=await response.json();
 if(!Array.isArray(data)||!data.every(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&typeof p.category==='string'&&typeof p.price==='number'))throw new Error('Invalid product data');
 return data as Product[];
}

export const productSlug=(p:Product)=>p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const productHref=(p:Product)=>'/produk/'+productSlug(p)+'/';
