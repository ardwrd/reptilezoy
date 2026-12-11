export const base=(process.env.NEXT_PUBLIC_BASE_PATH||'');
export const url=(path:string)=>base+path;
export const wa='https://wa.me/6282137374647';
export const categories=[['Gecko','Gecko'],['Kodok','Kodok'],['Salamander / Newt','Amfibi'],['Ular','Ular'],['Arthropoda & Serangga','Arthropoda'],['Hewan Lainnya','Hewan Lainnya'],['Perlengkapan','Perlengkapan']];
export const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const categoryPath=(c:string)=>'/kategori/'+slug(c)+'/';
export const categoryLabel=(c:string)=>categories.find(x=>x[1]===c)?.[0]||c;
