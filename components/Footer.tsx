"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b0d10] text-gray-400 pt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                unoptimized src="/brand-small.avif"
                alt="Meli's Mobile Tyre"
                width={160}
                height={63}
                className="h-10 w-auto"
              />
            </Link>

            <p className="mt-4 text-sm leading-relaxed">
              Professional mobile tyre fitting service providing fast,
              on-site assistance across England.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#7CFC00]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7CFC00]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#7CFC00]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#7CFC00]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services (ALL linked to Services page) */}
          <div>
            <h2 className="text-white font-semibold mb-4">Our Services</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/mobile-tyre-fitting" className="hover:text-[#7CFC00]">
                  Mobile Tyre Fitting
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7CFC00]">
                  Emergency Tyre Call-Out
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7CFC00]">
                  24/7 Roadside Assistance
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#7CFC00]">
                  Same-Day Tyre Replacement
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info (ALL linked to Contact page) */}
          <div>
            <h2 className="text-white font-semibold mb-4">Contact Information</h2>

            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={16} />
                <Link
                  href="/contact"
                  className="hover:text-[#7CFC00]"
                >
                  {siteConfig.phone}
                </Link>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={16} />
                <Link
                  href="/contact"
                  className="hover:text-[#7CFC00]"
                >
                  {siteConfig.links.email}
                </Link>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={16} />
                <Link
                  href="/contact"
                  className="hover:text-[#7CFC00]"
                >
                  {siteConfig.address}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-white/10" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <div>
            Design & Develop by{" "}
            <a
              href="https://linkedo.co.uk/"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="underline underline-offset-2 text-[#7CFC00] hover:text-[#6DD600] transition-colors duration-300"
            >
              Linkedo
            </a>
          </div>
          <div>
            <Link href="/privacy-policy" className="hover:text-[#7CFC00]">
              Privacy Policy
            </Link>{" · "}
            <Link href="/terms-and-conditions" className="hover:text-[#7CFC00]">
              Terms &amp; Conditions
            </Link>{" · "}
            © 2026 Meli's Mobile Tyre Fitting. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
