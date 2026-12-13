import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './admin.css';
import './admin-motion.css';
export const metadata:Metadata={title:'Reptilezoy — Admin Panel (Preview)',robots:{index:false,follow:false}};
export default function AdminLayout({children}:{children:ReactNode}){return <div className="rz-admin">{children}</div>}
