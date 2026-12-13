'use client';
import {useState,type FormEvent} from 'react';
import AdminLink from './AdminLink';
import {useRouter} from 'next/navigation';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faEye,faEyeSlash,faAngleLeft} from '@fortawesome/free-solid-svg-icons';
import {url} from '../../lib/navigation';
type Mode='login'|'forgot'|'reset';
export default function AdminAuth({mode}:{mode:Mode}){
 const [visible,setVisible]=useState(false),[confirmVisible,setConfirmVisible]=useState(false),[message,setMessage]=useState(''),[password,setPassword]=useState(''),[confirmation,setConfirmation]=useState('');
 const router=useRouter();
 const title=mode==='login'?'Login':mode==='forgot'?'Lupa Kata Sandi':'Reset Kata Sandi';
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(mode==='login'){router.push('/admin/');return;}if(mode==='reset'&&password!==confirmation){setMessage('Konfirmasi kata sandi belum sesuai.');return;}setPassword('');setConfirmation('');setMessage(mode==='forgot'?'Simulasi permintaan berhasil. Tidak ada email yang dikirim.':'Simulasi selesai. Tidak ada kata sandi yang diubah.');}
 return <div className="rza-auth"><section className="rza-auth-card" aria-labelledby="rza-auth-title">
 <div className="rza-brand"><strong>Reptilezoy</strong><span>Admin Panel</span></div>
 <h1 id="rza-auth-title">{title}</h1><p>{mode==='login'?'Masuk ke panel pengelolaan Reptilezoy.':mode==='forgot'?'Masukkan email akun untuk meminta tautan reset.':'Buat kata sandi baru untuk akun Anda.'}</p>
 <form onSubmit={submit} className="rza-form">
 {mode!=='reset'&&<label className="rza-field">Email<input type="email" name="email" placeholder="nama@example.com" required autoComplete="off"/></label>}
 {mode!=='forgot'&&<label className="rza-field">{mode==='reset'?'Kata sandi baru':'Kata sandi'}<span className="rza-password"><input type={visible?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Masukkan kata sandi" required autoComplete="new-password"/><button type="button" className="rza-eye" aria-label={visible?'Sembunyikan kata sandi':'Tampilkan kata sandi'} aria-pressed={visible} onClick={()=>setVisible(v=>!v)}><FontAwesomeIcon key={String(visible)} className="rza-motion-icon" icon={visible?faEyeSlash:faEye}/></button></span></label>}
 {mode==='reset'&&<label className="rza-field">Konfirmasi kata sandi<span className="rza-password"><input type={confirmVisible?'text':'password'} value={confirmation} onChange={e=>setConfirmation(e.target.value)} placeholder="Ulangi kata sandi" required autoComplete="new-password"/><button type="button" className="rza-eye" aria-label={confirmVisible?'Sembunyikan konfirmasi':'Tampilkan konfirmasi'} aria-pressed={confirmVisible} onClick={()=>setConfirmVisible(v=>!v)}><FontAwesomeIcon key={String(confirmVisible)} className="rza-motion-icon" icon={confirmVisible?faEyeSlash:faEye}/></button></span></label>}
 {mode==='login'&&<div className="rza-auth-options"><label><input type="checkbox"/> Ingat saya</label><AdminLink href={url('/admin/forgot-password/')}>Lupa kata sandi?</AdminLink></div>}
 {message&&<p key={message} className="rza-message" role="status">{message}</p>}
 <button className="rza-button rza-primary" type="submit">{mode==='login'?'Masuk':mode==='forgot'?'Kirim tautan reset':'Reset kata sandi'}</button>
 </form>
 {mode==='login'?<AdminLink className="rza-back" href={url('/admin/')}>Buka dashboard demo tanpa login</AdminLink>:<AdminLink className="rza-back" href={url('/admin/login/')}><FontAwesomeIcon icon={faAngleLeft}/> Kembali ke login</AdminLink>}
 {mode==='forgot'&&<AdminLink className="rza-back" href={url('/admin/reset-password/')}>Pratinjau halaman reset</AdminLink>}
 <p className="rza-demo-note">Preview UI — gunakan data contoh saja. Tidak terhubung ke autentikasi atau database.</p>
 </section><div className="rza-auth-copy">© 2026 Reptilezoy. All rights reserved.</div></div>
}
