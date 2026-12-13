// Pure helpers for the browser-only presentation; never use as production inventory logic.
export type DemoRow={id:string;cells:string[]};
export const initialRows=(rows:string[][]):DemoRow[]=>rows.map((cells,i)=>({id:'fixture-'+i,cells:[...cells]}));
export function filterRows(rows:DemoRow[],query:string,statusIndex:number,status:string,sortIndex:number,descending:boolean){
 const q=query.trim().toLocaleLowerCase('id');
 return rows.filter(r=>r.cells.join(' ').toLocaleLowerCase('id').includes(q)&&(!status||r.cells[statusIndex]===status)).sort((a,b)=>{
  if(sortIndex<0)return 0;
  return (a.cells[sortIndex]||'').localeCompare(b.cells[sortIndex]||'','id',{numeric:true})*(descending?-1:1);
 });
}
export const pageCount=(length:number,size:number)=>Math.max(1,Math.ceil(length/size));
export const csvCell=(value:string)=>'"'+(/^[\s]*[=+\-@\t\r]/.test(value)?"'"+value:value).replaceAll('"','""')+'"';
export const csvText=(fields:string[],rows:DemoRow[])=>[fields,...rows.map(r=>r.cells)].map(row=>row.map(csvCell).join(',')).join('\r\n');
export function validateForm(fields:string[],values:string[]){
 const errors:Record<number,string>={};
 fields.forEach((f,i)=>{
  const v=(values[i]||'').trim();
  if(i===0&&!v)errors[i]='Wajib diisi.';
  if(/^(Harga|Stok|Jumlah|Ongkir)$/.test(f)&&v&&(!/^\d+(\.\d+)?$/.test(v)||!Number.isFinite(Number(v))||Number(v)<0||(/^(Stok|Jumlah)$/.test(f)&&!Number.isInteger(Number(v)))||(f==='Jumlah'&&Number(v)<1)))errors[i]='Masukkan angka yang valid.';
  if(/URL|Link CTA/.test(f)&&v&&!/^https?:\/\/[^\s]+$/i.test(v)&&!(f==='Link CTA'&&v.startsWith('/')&&!v.startsWith('//')))errors[i]='Gunakan URL http(s) yang valid.';
  if(/Email/.test(f)&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))errors[i]='Format email belum sesuai.';
 });
 return errors;
}
