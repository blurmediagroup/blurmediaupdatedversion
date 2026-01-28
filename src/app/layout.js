import { Inter } from 'next/font/google'
import './globals.css'


const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

import { Navbar } from '@/components/navbar'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: "Blur Media Group",
  description: "UGC Content Creation Agency",
  openGraph: {
    title: "Blur Media Group",
    description: "UGC Content Creation Agency",
    url: "https://blurmediagroup.com",
    siteName: "Blur Media Group",
    images: [
      {
        url: "https://blurmediagroup.com/logo.png", // <-- Replace with your actual image URL
        width: 1200,
        height: 630,
        alt: "Blur Media Group Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blur Media Group",
    description: "UGC Content Creation Agency",
    images: ["https://blurmediagroup.com/logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <body className="flex flex-col min-h-screen  w-full" >
        <div className='w-full flex justify-center items-center'>

         <Navbar/>
        </div>
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  )
}
