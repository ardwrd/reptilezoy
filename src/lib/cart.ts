import type {Product} from './products';

export type CartItem=Product & {quantity:number};
export function normalizeCart(raw:unknown):CartItem[]{
 if(!Array.isArray(raw))return [];
 const byId=new Map<string,CartItem>();
 for(const p of raw){
  if(!p||typeof p.id!=='string'||typeof p.name!=='string'||typeof p.price!=='number'||!Number.isFinite(p.price))continue;
  const quantity=Number.isSafeInteger(p.quantity)&&p.quantity>0?p.quantity:1;
  const existing=byId.get(p.id);
  if(existing)existing.quantity+=quantity;
  else byId.set(p.id,{...p,quantity});
 }
 return Array.from(byId.values());
}
export function addCartItem(items:CartItem[],p:Product):CartItem[]{
 return items.some(item=>item.id===p.id)
  ?items.map(item=>item.id===p.id?{...item,quantity:item.quantity+1}:item)
  :[...items,{...p,quantity:1}];
}
export function changeCartQuantity(items:CartItem[],id:string,delta:number):CartItem[]{
 return items.map(item=>item.id===id?{...item,quantity:Math.max(1,item.quantity+delta)}:item);
}
export const cartTotal=(items:CartItem[])=>items.reduce((sum,p)=>sum+p.price*p.quantity,0);
export const cartQuantity=(items:CartItem[])=>items.reduce((sum,p)=>sum+p.quantity,0);
