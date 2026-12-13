'use client';
import {useState} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faGaugeHigh,faBox,faLayerGroup,faBoxesStacked,faCartShopping,faUsers,faHouse,faImage,faCalendarDays,faBookOpen,faFileLines,faCircleQuestion,faGear,faUserShield,faRightFromBracket,faBars,faXmark,faArrowUpRightFromSquare,faAngleDown,faUser,faPlus,faClock,faCheckCircle,faTriangleExclamation} from '@fortawesome/free-solid-svg-icons';
import {url} from '../../lib/navigation';
import AdminScreen from './AdminScreen';
import {screens,adminPath,menuPaths} from '../../lib/admin-preview';
const groups=[
 {name:'UTAMA',items:[{label:'Dashboard',icon:faGaugeHigh,active:true}]},
 {name:'OPERASIONAL',items:[{label:'Produk',icon:faBox},{label:'Kategori',icon:faLayerGroup},{label:'Riwayat Stok',icon:faBoxesStacked},{label:'Pesanan',icon:faCartShopping},{label:'Pelanggan',icon:faUsers}]},
 {name:'KONTEN WEBSITE',items:[{label:'Homepage',icon:faHouse},{label:'Pameran & Kegiatan',icon:faCalendarDays},{label:'Panduan Perawatan',icon:faBookOpen},{label:'Halaman',icon:faFileLines},{label:'FAQ',icon:faCircleQuestion},{label:'Media Library',icon:faImage}]},
 {name:'PENGATURAN',items:[{label:'Pengaturan',icon:faGear},{label:'Pengguna',icon:faUsers},{label:'Role & Permission',icon:faUserShield}]}
];
const sample=[{id:'DEMO-001',name:'Pelanggan contoh A',product:'Leopard Gecko',status:'Menunggu konfirmasi',tone:'pending'},{id:'DEMO-002',name:'Pelanggan contoh B',product:'Feeding Bowl',status:'Diproses',tone:'progress'},{id:'DEMO-003',name:'Pelanggan contoh C',product:'Tree Frog',status:'Selesai',tone:'done'}];
export default function AdminDashboard({screen=''}:{screen?:string}){
 const current=screens[screen];
 const active=current?.group||'';
 const [menu,setMenu]=useState(false),[period,setPeriod]=useState('7'),[profile,setProfile]=useState(false);
 const kpis=period==='7'?[{name:'Total Produk',value:'12',icon:faBox},{name:'Produk Tersedia',value:'8',icon:faCheckCircle},{name:'Pesanan Baru',value:'3',icon:faCartShopping},{name:'Menunggu Konfirmasi',value:'1',icon:faClock}]:[{name:'Total Produk',value:'12',icon:faBox},{name:'Produk Tersedia',value:'8',icon:faCheckCircle},{name:'Pesanan Baru',value:'6',icon:faCartShopping},{name:'Menunggu Konfirmasi',value:'2',icon:faClock}];
 return <div className="rza-shell">
 {menu&&<button type="button" className="rza-scrim" aria-label="Tutup navigasi" onClick={()=>setMenu(false)}/>}
 <aside className={'rza-sidebar'+(menu?' rza-open':'')} aria-label="Navigasi admin"><div className="rza-brand"><strong>Reptilezoy</strong><span>Admin Panel</span></div>
 <nav>{groups.map(g=><section key={g.name} className="rza-nav-group"><div className="rza-nav-label">{g.name}</div>{g.items.map(item=>{const path=menuPaths[item.label];return <a key={item.label} className={'rza-nav-item'+(active===path?' rza-active':'')} aria-current={active===path?'page':undefined} href={adminPath(path)}><FontAwesomeIcon icon={item.icon}/>{item.label}</a>})}</section>)}</nav>
 <a className="rza-nav-item rza-logout" href={url('/admin/login/')}><FontAwesomeIcon icon={faRightFromBracket}/> Keluar dari demo</a></aside>
 <div className="rza-main"><header className="rza-topbar"><div className="rza-top-left"><button type="button" className="rza-menu-toggle" aria-label={menu?'Tutup menu':'Buka menu'} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}><FontAwesomeIcon icon={menu?faXmark:faBars}/></button><span>{current?.title||'Dashboard'}</span></div><div className="rza-top-right"><a href={url('/')} className="rza-site-link"><FontAwesomeIcon icon={faArrowUpRightFromSquare}/> Lihat Website</a><div className="rza-profile-wrap"><button className="rza-profile" type="button" aria-expanded={profile} onClick={()=>setProfile(p=>!p)}><span className="rza-avatar"><FontAwesomeIcon icon={faUser}/></span><span>Admin Demo</span><FontAwesomeIcon icon={faAngleDown}/></button>{profile&&<div className="rza-profile-pop"><p>Mode presentasi</p><a href={adminPath('profil')}>Profil &amp; Keamanan</a><a href={url('/admin/login/')}>Kembali ke login</a></div>}</div></div></header>
 <main className="rza-content">{current?<AdminScreen key={screen} id={screen} screen={current}/>:<><div className="rza-heading"><div><h1>Dashboard</h1><p>Ringkasan operasional Reptilezoy.</p></div><label className="rza-period">Periode<select value={period} onChange={e=>setPeriod(e.target.value)}><option value="7">7 hari terakhir</option><option value="30">30 hari terakhir</option></select></label></div>
 <div className="rza-preview"><FontAwesomeIcon icon={faTriangleExclamation}/><span>Preview R09 tahap awal · data sintetis, navigasi demo. Fidelitas halaman tambahan belum diverifikasi.</span></div>
 <div className="rza-kpis">{kpis.map(k=><a href={adminPath(k.name.includes("Produk")?"produk":"pesanan")} key={k.name} className="rza-card rza-kpi rza-kpi-link"><div><span>{k.name}</span><strong>{k.value}</strong><small>Data demo</small></div><span className="rza-kpi-icon"><FontAwesomeIcon icon={k.icon}/></span></a>)}</div>
 <div className="rza-dashboard-grid"><section className="rza-card rza-table-card"><div className="rza-card-heading"><h2>Pesanan perlu perhatian</h2><span className="rza-muted">Contoh transaksi</span></div><div className="rza-table-scroll"><table><thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Produk</th><th>Status</th></tr></thead><tbody>{sample.slice(0,period==='7'?2:3).map(s=><tr key={s.id}><td><a href={adminPath("pesanan-detail")} className="rza-text-link">{s.id}</a></td><td>{s.name}</td><td>{s.product}</td><td><span className={'rza-status rza-'+s.tone}>{s.status}</span></td></tr>)}</tbody></table></div></section>
 <section className="rza-card"><div className="rza-card-heading"><h2>Aksi cepat</h2></div><div className="rza-quick">{[['Tambah Produk','produk-tambah'],['Buat Pesanan Manual','pesanan-tambah'],['Tambah Kegiatan','pameran-tambah'],['Tambah Panduan','panduan-tambah']].map(([t,p])=><a key={p} href={adminPath(p)}><FontAwesomeIcon icon={faPlus}/>{t}</a>)}</div></section>
 <section className="rza-card"><div className="rza-card-heading"><h2>Ringkasan stok</h2><span className="rza-muted">Data contoh</span></div><div className="rza-bars">{[['Tersedia',8],['Direservasi',2],['Terjual',2]].map(([label,n])=><div className="rza-bar" key={label}><span>{label}</span><div><i style={{width:String(Number(n)/12*100)+'%'}}/></div><strong>{n}</strong></div>)}</div></section>
 <section className="rza-card"><div className="rza-card-heading"><h2>Aktivitas terbaru</h2></div><div className="rza-activity"><FontAwesomeIcon icon={faClock}/><div><strong>Pratinjau dashboard</strong><p>Belum terhubung ke aktivitas sistem.</p></div></div></section>
 </div></>}</main></div></div>
}
