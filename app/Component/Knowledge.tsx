
import f1 from "@/public/Frame 7 (1).png"
import f2 from "@/public/Frame 7 (2).png"
import f3 from "@/public/Frame 7 (3).png"
import { ChevronRight } from "lucide-react";
import { PetKnowledge } from "./PetKnowledge";


const knowle = [
  {
    image: f1,
    tag: "MO231",
    title: "Pomeranian White",
    dec:""
   
  },
  {
    image: f2,
    tag: "MO231",
    title: "Pomeranian White",
    dec:""
  },
  {
    image: f3,
    tag: "MO231",
    title: "Pomeranian White",
    dec:""
  },
 
 
];

export const Knowledge = () => {
  return (
    <section className=" py-10 md:py-16">
      <div className="max-w-[100%] mx-auto px-5 md:px-20">

        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-[#00000]">Whats new?</p>
            <h2 className="text-[16px] lg:text-2xl font-bold text-[#003459]">
              Take A Look At Some Of Our Pets
            </h2>
          </div>

          <button className="
            hidden md:flex items-center gap-2
            px-5 py-2
            rounded-full
            border border-[#0F2A44]
            text-sm font-semibold text-[#0F2A44]
          ">
            View more 
              <ChevronRight size={18} />
          </button>
        </div>

        <div className="
          grid grid-cols-1
          sm:grid-cols-1
          lg:grid-cols-3
          md:gap-6 gap-3
          
        ">
          {knowle.map((pet, index) => (
            <PetKnowledge key={index} {...pet} />
          ))}
        </div>

        <div className="mt-8  flex justify-center md:hidden">
          <button className=" 
          flex items-center justify-center gap-1
          w-full
            px-6 py-2 
            rounded-full
            border border-[#0F2A44]
            text-[10px] font-semibold text-[#0F2A44]
          ">  
            View more   
             <ChevronRight size={15} /> 
          </button>
        </div>

      </div>
    </section>
  );
};
