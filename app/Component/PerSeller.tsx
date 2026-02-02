import sheba from "@/public/seller1.png";
import whiskas from "@/public/seller2.png";
import bakers from "@/public/seller3.png";
import felix from "@/public/seller4.png";
import goodboy from "@/public/seller5.png";
import butchers from "@/public/seller6.png";
import pedigree from "@/public/seller7.png";
import Image from "next/image";
import { ChevronRight } from "lucide-react";


export const PetSellers = () => {
  return (
    <section className="md:py-16 py-0 md:block hidden ">
      <div className="max-w-7xl mx-auto px-20">
        
        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-lg font-semibold text-[#0F2A44]">
            Proud to be part of <span className="font-bold text-[30px] text-[#003459]">Pet Sellers</span>
          </h2>

          <button
            className="
              hidden md:flex items-center gap-2
              px-5 py-2
              rounded-full
              border border-[#0F2A44]
              text-sm font-semibold text-[#0F2A44]
            "
          >
            View all our sellers 
            <ChevronRight size={18} />
          </button>
        </div>

        {/* LOGOS */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-6 items-center">
          {[
            sheba,
            whiskas,
            bakers,
            felix,
            goodboy,
            butchers,
            pedigree,
          ].map((logo, index) => (
            <div
              key={index}
              className="
                flex items-center justify-center
              "
            >
              <Image
                src={logo}
                alt="Seller logo"
                className="max-h-16 w-auto object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:hidden">
          <button
            className="
              px-6 py-2
              rounded-full
              border border-[#0F2A44]
              text-sm font-semibold text-[#0F2A44]
            "
          >
            View all our sellers 
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};
