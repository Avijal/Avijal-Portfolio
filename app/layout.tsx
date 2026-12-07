import type { Metadata } from 'next';
import { portfolio as p } from '@/data/portfolio';
import './globals.css';
const site=process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {title:`${p.name} | AI/ML Portfolio`,description:p.pitch,...(site?{metadataBase:new URL(site)}:{}),openGraph:{title:p.name,description:p.tagline,images:[p.og],type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
