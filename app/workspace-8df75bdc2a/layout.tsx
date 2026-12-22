import type { Metadata } from 'next';
export const metadata:Metadata={title:'Private Admin | Foreigners.pl',robots:{index:false,follow:false},referrer:'no-referrer'};
export default function AdminLayout({children}:{children:React.ReactNode}) {return <div className="min-h-screen bg-[#f4f6f9] text-[#0b1f33]">{children}</div>;}
