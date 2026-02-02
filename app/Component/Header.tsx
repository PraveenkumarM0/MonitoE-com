"use client";

import React, { useState } from "react";
import Image from "next/image";
import logo from "@/public/Frame.png";
import { Search, Menu, X } from "lucide-react";
import Link from "next/link";

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-center gap-25">

       
        <div className="flex items-center gap-10">
          <Image src={logo} alt="Monito Logo" priority className="w-28 h-auto" />

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#0F2A44]">
            <Link  href="/">Home</Link>
            <Link href="/category">Category</Link>
            <Link href="#">About</Link>
            <Link href="#">Contact</Link>
          </nav>
        </div>

       
        <div className="flex items-center gap-4">

          
          <div className="hidden lg:flex items-center bg-white rounded-full px-4 py-2 gap-2 shadow-sm">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Search something here!"
              className="outline-none text-sm w-48"
            />
          </div>

          
          <button className="hidden lg:block bg-[#0F2A44] text-white text-sm font-semibold px-5 py-2 rounded-full">
            Join the community
          </button>

         
          <div className="hidden lg:flex items-center gap-1 text-sm font-medium text-[#0F2A44]">
            <span className="w-2 h-2 bg-red-500 rounded-full" />
            VND
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-[#0F2A44]"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden bg-white shadow-lg rounded-b-2xl px-6 py-6">
          <nav className="flex flex-col gap-4 text-[#0F2A44] font-medium">
            <a href="#">Home</a>
            <a href="#">Category</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>

          <div className="mt-4 flex items-center bg-gray-100 rounded-full px-4 py-2 gap-2">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Search something here!"
              className="outline-none text-sm bg-transparent w-full"
            />
          </div>

          <button className="mt-4 w-full bg-[#0F2A44] text-white py-2 rounded-full text-sm font-semibold">
            Join the community
          </button>
        </div>
      )}
    </header>
  );
};
