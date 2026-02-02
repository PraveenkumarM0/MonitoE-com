import { Facebook, Twitter, Instagram } from "lucide-react";
import Image from "next/image";
import logo from "@/public/Frame.png"

export default function Footer() {
  return (
    <footer className="bg-[#FFF1D8] px-6 md:px-20 py-14 rounded-3xl">
      
      {/* CTA BAR */}
      <div className="bg-[#0F2A44] rounded-2xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white font-semibold text-sm md:text-base">
          Register Now So You Don’t Miss Our Programs
        </p>

        <div className="w-full max-w-[520px] bg-white border border-[#99A2A5] rounded-xl flex items-center gap-2 px-2 py-1">
  
  <input
    type="email"
    placeholder="Enter your Email"
    className="
      flex-1
      px-6
      py-2
      text-sm
      outline-none
      bg-transparent
      placeholder:text-gray-400
      border border-[#99A2A5]
      rounded-2xl 
      
    "
  />

  <button
    className="
      bg-[#0F2A44]
      text-white
      px-6
      py-3
      rounded-lg
      text-sm
      font-medium
      hover:bg-[#143b63]
      transition
    "
  >
    Subscribe Now
  </button>
</div>
</div>

      {/* NAV LINKS */}
      <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#0F2A44]">
        <div className="flex gap-6">
          <a href="#">Home</a>
          <a href="#">Category</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex gap-4">
          <Facebook size={18} />
          <Twitter size={18} />
          <Instagram size={18} />
        </div>
      </div>


      <div className="my-6 border-t border-[#e5d8bd]" />

      
      <div className="flex flex-col md:flex-row items-center justify-between text-xs text-[#0F2A44] gap-4">
        <p>© 2022 Monito. All rights reserved.</p>

        <Image
  src={logo}
  alt="Monito Logo"
  width={120}
  height={40}
  priority
  className="object-contain"
/>


        <div className="flex gap-4">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
