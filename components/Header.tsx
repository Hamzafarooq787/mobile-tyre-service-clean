"use client";


import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../config/site";

export default function Header() {


  return (
    <header className="w-full bg-black/90 backdrop-blur-md text-white fixed top-0 left-0 right-0 z-50 border-b border-white/10">
  <div className="max-w-7xl mx-auto px-4 py-5 md:py-6">
    
    {/* Desktop Layout */}
    <div className="hidden md:grid grid-cols-3 items-center">
      
      {/* Left: Logo */}
      <Link href="/" className="flex items-center">
        <Image
          unoptimized src="/brand-compact.webp"
          alt="Meli's Mobile Tyre"
          width={180}
          height={71}
          className="h-12 w-auto"
          priority
        />
      </Link>

      {/* Center: Navigation */}
      <nav className="flex justify-center gap-10 text-base font-medium">
        <Link href="/" className="text-[#7CFC00] hover:text-[#7CFC00]/80 transition-colors">Home</Link>
        <Link href="/services" className="hover:text-[#7CFC00] transition-colors">Services</Link>
        <Link href="/about" className="hover:text-[#7CFC00] transition-colors">About Us</Link>
        <Link href="/contact" className="hover:text-[#7CFC00] transition-colors">Contact</Link>
      </nav>

     
    </div>

    {/* Mobile Layout */}
    <div className="flex md:hidden items-center justify-between">

      {/* Logo */}
      <Link href="/" className="flex items-center">
        <Image
          unoptimized src="/brand-compact.webp"
          alt="Meli's Mobile Tyre"
          width={160}
          height={63}
          className="h-10 w-auto"
          priority
        />
      </Link>

      {/* Mobile buttons */}
      <div className="flex items-center gap-4">
        

        <details className="relative">
          <summary aria-label="Toggle menu" className="list-none cursor-pointer px-3 py-2 rounded-md border border-white/30">☰</summary>
          <nav aria-label="Mobile navigation" className="absolute right-0 mt-2 grid gap-2 min-w-48 rounded-lg bg-black p-3">
            <a className="p-2" href="/">Home</a>
            <a className="p-2" href="/services">Services</a>
            <a className="p-2" href="/about">About Us</a>
            <a className="p-2" href="/contact">Contact</a>
            <a className="p-2" href={siteConfig.links.whatsappLink}>WhatsApp Us</a>
          </nav>
        </details>
      </div>
    </div>
  </div>
</header>


  );
}
