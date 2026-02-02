import { PetCard } from "./PetCard";
import p1 from "@/public/image 1.png";
import p2 from "@/public/image 2.png";
import p3 from "@/public/image 3.png";
import p4 from "@/public/image 4.png";
import p5 from "@/public/image 5.png";
import p6 from "@/public/image 6.png";
import p7 from "@/public/image 7.png";
import p8 from "@/public/image 8.png";
import { ChevronRight } from "lucide-react";


const pets = [
  {
    image: p1,
    code: "MO231",
    name: "Pomeranian White",
    gender: "Male",
    age: "02 months",
    price: "6.900.000",
  },
  {
    image: p2,
    code: "MO502",
    name: "Poodle Tiny Yellow",
    gender: "Female",
    age: "02 months",
    price: "3.900.000",
  },
  {
    image: p3,
    code: "MO102",
    name: "Poodle Tiny Sepia",
    gender: "Male",
    age: "02 months",
    price: "4.000.000",
  },
  {
    image: p4,
    code: "MO512",
    name: "Alaskan Malamute Grey",
    gender: "Male",
    age: "02 months",
    price: "8.900.000",
  },
  {
    image: p5,
    code: "MO231",
    name: "Pembroke Corgi Cream",
    gender: "Male",
    age: "02 months",
    price: "7.900.000",
  },
  {
    image: p6,
    code: "MO502",
    name: "Pembroke Corgi Tricolor",
    gender: "Female",
    age: "02 months",
    price: "9.000.000",
  },
  {
    image: p7,
    code: "MO231",
    name: "Pomeranian White",
    gender: "Female",
    age: "02 months",
    price: "6.500.000",
  },
  {
    image: p8,
    code: "MO512",
    name: "Poodle Tiny Dairy Cow",
    gender: "Male",
    age: "02 months",
    price: "5.600.000",
  },
];

export const PetsSection = () => {
  return (
    <section className=" py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-20">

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
          grid grid-cols-2
          sm:grid-cols-2
          lg:grid-cols-4
          md:gap-6 gap-3
          
        ">
          {pets.map((pet, index) => (
            <PetCard key={index} {...pet} />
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
