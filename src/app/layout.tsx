import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/plus-jakarta-sans';
import '@fortawesome/fontawesome-svg-core/styles.css';
import {config} from '@fortawesome/fontawesome-svg-core';
import './globals.css';
import './tablet.css';
config.autoAddCss=false;
export const metadata:Metadata={title:'Reptilezoy — Breeder reptil & amfibi',description:'Pratinjau desain Reptilezoy R15 / Tablet R11',robots:{index:false,follow:false}};
export default function Layout({children}:{children:ReactNode}){return <html lang="id"><body>{children}</body></html>}
