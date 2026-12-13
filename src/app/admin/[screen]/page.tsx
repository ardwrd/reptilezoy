import AdminDashboard from '../../../components/admin/AdminDashboard';
import {screens} from '../../../lib/admin-preview';
import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(screens).map(screen=>({screen}));}
export default async function Page({params}:{params:Promise<{screen:string}>}){const {screen}=await params;if(!screens[screen])notFound();return <AdminDashboard screen={screen}/>;}
