export type Product={id:string;name:string;category:string;price:number};
export const products:Product[]=[{id:'lg',name:'Leopard Gecko',category:'Gecko',price:350000},{id:'pf',name:'Pacman Frog',category:'Kodok',price:250000},{id:'ax',name:'Axolotl Leucistic',category:'Amfibi',price:300000},{id:'aft',name:'African Fat Tail',category:'Gecko',price:500000}];
export const rupiah=(n:number)=>'Rp'+n.toLocaleString('id-ID');
