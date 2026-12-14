'use client';
import {useEffect,useRef,useState} from 'react';
import AdminLink from './AdminLink';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faGaugeHigh,faBox,faLayerGroup,faBoxesStacked,faUsers,faHouse,faImage,faCalendarDays,faBookOpen,faFileLines,faCircleQuestion,faGear,faUserShield,faRightFromBracket,faBars,faXmark,faArrowUpRightFromSquare,faAngleDown,faUser,faPlus,faClock,faCheckCircle,faTriangleExclamation} from '@fortawesome/free-solid-svg-icons';
import {url} from '../../lib/navigation';
import AdminScreen from './AdminScreen';
import {screens,adminPath,menuPaths} from '../../lib/admin-preview';
const groups=[
 {name:'UTAMA',items:[{label:'Dashboard',icon:faGaugeHigh,active:true}]},
 {name:'OPERASIONAL',items:[{label:'Produk',icon:faBox},{label:'Kategori',icon:faLayerGroup},{label:'Riwayat Stok',icon:faBoxesStacked},{label:'Pelanggan',icon:faUsers}]},
 {name:'KONTEN WEBSITE',items:[{label:'Homepage',icon:faHouse},{label:'Pameran & Kegiatan',icon:faCalendarDays},{label:'Panduan Perawatan',icon:faBookOpen},{label:'Halaman',icon:faFileLines},{label:'FAQ',icon:faCircleQuestion},{label:'Media Library',icon:faImage}]},
 {name:'PENGATURAN',items:[{label:'Pengaturan',icon:faGear},{label:'Pengguna',icon:faUsers},{label:'Role & Permission',icon:faUserShield}]}
];
export default function AdminDashboard({screen=''}:{screen?:string}){
 const current=screens[screen];
 const active=current?.group||'';
 const [menu,setMenu]=useState(false),[profile,setProfile]=useState(false);
 const profileRef=useRef<HTMLDivElement>(null);
 const profileButton=useRef<HTMLButtonElement>(null);
 const menuButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{setMenu(false);setProfile(false)},[screen]);
 useEffect(()=>{if(!profile&&!menu)return;
  function key(e:KeyboardEvent){if(e.key==='Escape'){if(profile){setProfile(false);profileButton.current?.focus()}else if(menu){setMenu(false);menuButton.current?.focus()}}}
  function outside(e:PointerEvent){if(profile&&e.target instanceof Node&&!profileRef.current?.contains(e.target))setProfile(false)}
  document.addEventListener('keydown',key);document.addEventListener('pointerdown',outside);
  return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside)}
 },[profile,menu]);
 const products=screens.produk.data;
 const count=(status:string)=>products.filter(row=>row[4]===status).length;
 const stockSummary=[['Tersedia',count('Tersedia')],['Direservasi',count('Direservasi')],['Terjual',count('Terjual')]] as const;
 const kpis=[{name:'Total Produk',value:products.length,icon:faBox,path:'produk'},{name:'Produk Tersedia',value:count('Tersedia'),icon:faCheckCircle,path:'produk'},{name:'Produk Direservasi',value:count('Direservasi'),icon:faClock,path:'produk'},{name:'Produk Terjual',value:count('Terjual'),icon:faBoxesStacked,path:'produk'}];
 const attention=products.filter(row=>row[4]!=='Tersedia'||Number(row[3])<=1);
 return <div className="rza-shell">
 <button type="button" className={'rza-scrim'+(menu?' is-visible':'')} aria-label="Tutup navigasi" aria-hidden={!menu} tabIndex={menu?0:-1} onClick={()=>{setMenu(false);menuButton.current?.focus()}}/>
 <aside className={'rza-sidebar'+(menu?' rza-open':'')} id="rza-sidebar" aria-label="Navigasi admin"><div className="rza-brand"><strong>Reptilezoy</strong><span>Admin Panel</span></div>
 <nav>{groups.map(g=><section key={g.name} className="rza-nav-group"><div className="rza-nav-label">{g.name}</div>{g.items.map(item=>{const path=menuPaths[item.label];return <AdminLink key={item.label} className={'rza-nav-item'+(active===path?' rza-active':'')} aria-current={active===path?'page':undefined} href={adminPath(path)} onClick={()=>setMenu(false)}><FontAwesomeIcon icon={item.icon}/>{item.label}</AdminLink>})}</section>)}</nav>
 <AdminLink className="rza-nav-item rza-logout" href={url('/admin/login/')}><FontAwesomeIcon icon={faRightFromBracket}/> Keluar dari demo</AdminLink></aside>
 <div className="rza-main"><header className="rza-topbar"><div className="rza-top-left"><button type="button" ref={menuButton} className="rza-menu-toggle" aria-controls="rza-sidebar" aria-label={menu?'Tutup menu':'Buka menu'} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}><FontAwesomeIcon icon={menu?faXmark:faBars}/></button><span>{current?.title||'Dashboard'}</span></div><div className="rza-top-right"><a href={url('/')} className="rza-site-link"><FontAwesomeIcon icon={faArrowUpRightFromSquare}/> Lihat Website</a><div className="rza-profile-wrap" ref={profileRef}><button ref={profileButton} className="rza-profile" type="button" aria-expanded={profile} onClick={()=>setProfile(p=>!p)}><span className="rza-avatar"><FontAwesomeIcon icon={faUser}/></span><span>Admin Demo</span><FontAwesomeIcon icon={faAngleDown} className="rza-chevron"/></button><div className={'rza-profile-pop'+(profile?' is-visible':'')} inert={!profile} aria-hidden={!profile}><p>Mode presentasi</p><AdminLink href={adminPath('profil')}>Profil &amp; Keamanan</AdminLink><AdminLink href={url('/admin/login/')}>Kembali ke login</AdminLink></div></div></div></header>
 <main className="rza-content rza-motion-page" key={screen||'dashboard'}>{current?<AdminScreen key={screen} id={screen} screen={current}/>:<><div className="rza-heading"><div><h1>Dashboard</h1><p>Ringkasan operasional Reptilezoy.</p></div><AdminLink className="rza-secondary" href={adminPath('produk')}><FontAwesomeIcon icon={faBox}/> Kelola produk</AdminLink></div>
 <div className="rza-preview"><FontAwesomeIcon icon={faTriangleExclamation}/><span>Preview R09 tahap awal · data sintetis, navigasi demo. Fidelitas halaman tambahan belum diverifikasi.</span></div>
 <div className="rza-kpis">{kpis.map(k=><AdminLink href={adminPath(k.path)} key={k.name} className="rza-card rza-kpi rza-kpi-link"><div><span>{k.name}</span><strong key={k.value} className="rza-motion-number">{k.value}</strong><small>Data demo</small></div><span className="rza-kpi-icon"><FontAwesomeIcon icon={k.icon}/></span></AdminLink>)}</div>
 <div className="rza-dashboard-grid"><section className="rza-card rza-table-card"><div className="rza-card-heading"><h2>Produk perlu perhatian</h2><AdminLink href={adminPath('produk')} className="rza-text-link">Lihat semua</AdminLink></div><div className="rza-table-scroll"><table><thead><tr><th>Produk</th><th>Kategori</th><th>Stok</th><th>Status</th></tr></thead><tbody>{attention.map((row,i)=><tr key={i}><td><AdminLink href={adminPath('produk')} className="rza-text-link">{row[0]}</AdminLink></td><td>{row[1]}</td><td>{row[3]}</td><td><span className={'rza-status '+(row[4]==='Tersedia'?'rza-progress':'rza-pending')}>{row[4]}</span></td></tr>)}</tbody></table></div>{!attention.length&&<div className="rza-empty"><strong>Semua produk dalam kondisi normal</strong></div>}</section>
 <section className="rza-card"><div className="rza-card-heading"><h2>Aksi cepat</h2></div><div className="rza-quick">{[['Tambah Produk','produk-tambah'],['Kelola Kategori','kategori-editor'],['Tambah Kegiatan','pameran-tambah'],['Tambah Panduan','panduan-tambah']].map(([t,p])=><AdminLink key={p} href={adminPath(p)}><FontAwesomeIcon icon={faPlus}/>{t}</AdminLink>)}</div></section>
 <section className="rza-card"><div className="rza-card-heading"><h2>Ringkasan status produk</h2><span className="rza-muted">Data contoh</span></div><div className="rza-bars">{stockSummary.map(([label,n])=><div className="rza-bar" key={label}><span>{label}</span><div><i style={{width:String(n/Math.max(products.length,1)*100)+'%'}}/></div><strong>{n}</strong></div>)}</div></section>
 <section className="rza-card"><div className="rza-card-heading"><h2>Aktivitas terbaru</h2></div><div className="rza-activity"><FontAwesomeIcon icon={faClock}/><div><strong>Pratinjau dashboard</strong><p>Belum terhubung ke aktivitas sistem.</p></div></div></section>
 </div></>}</main></div></div>
}
