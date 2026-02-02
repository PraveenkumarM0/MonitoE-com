import Image from "next/image";
import img from "@/public/Dog banner.png";
import mb from '@/public/mb.png'
import imag from "@/public/fontisto_paw.png"

export const AdoptionBanner = () => {
  return (
    <div className="px-5 h-full md:px-20  md:block hidden">
     
      <div className="relative w-full h-[350px] rounded-2xl overflow-hidden ">
        
        <Image src={img} alt="Banner" fill priority className="object-cover hidden md:block"  />
        <Image src={mb} alt="Banner" fill priority className="object-cover block md:hidden"  />

        <div className="absolute inset-0 flex flex-col justify-center items-start px-15">


<h1 className="flex items-center gap-3 text-[48px] font-extrabold leading-[1.1] tracking-tight text-[#0F2A44]">
  Adoption
  <Image
    src={imag}
    alt="paw"
    width={42}
    height={42}
    className="object-contain"
  />
</h1>

          <h2 className="mt-4 text-[28px] font-bold leading-[1.25] text-[#0F2A44]">
  We need help. so do they.
</h2>


          <p className="mt-4 max-w-[400px] text-start text-[13px] leading-[20px] text-black">
           Adopt a pet and give it a home, it will be love you back unconditionally.
          </p>

          <div className=" relative mt-8 flex items-center gap-5">
            <button
              className=" 
    px-7 py-3
    rounded-full
    bg-[#0F2A44]
    text-white
    text-sm
    hover:bg-[#143b63]
    transition
  "
            >
              Explore Now
            </button>
            <button
              className="
    flex items-center gap-2
    px-6 py-2
    rounded-full
    border border-[#0F2A44]
    text-[#0F2A44]
    font-semibold
    text-sm
    hover:bg-[#0F2A44]
    hover:text-white
    transition
  "
            >
              View Intro
              <span
                className="
      flex items-center justify-center
      w-6 h-6
      rounded-full
      border border-[#0F2A44]
      text-xs
    "
              >
                ▶
              </span>
            </button>

          
          </div>
        </div>
      </div>
    </div>
  );
};
