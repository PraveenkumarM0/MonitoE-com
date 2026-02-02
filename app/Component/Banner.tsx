import Image from "next/image";
import img from "@/public/Banner.png";
import mb from '@/public/mb.png'

export const Banner = () => {
  return (
    <div className=" px-2  h-full md:px-20">
     
      <div className="relative w-full md:h-[350px] h-[100vh] rounded-2xl overflow-hidden ">
        
        <Image src={img} alt="Banner" fill  priority className="object-cover hidden md:block"  />
        <Image src={mb} alt="Banner" fill priority className="object-cover block md:hidden"  />

        <div className="
  absolute inset-0
  flex flex-col
  items-center md:items-end
  justify-start md:justify-center
  px-4 md:px-10
  pt-5 md:pt-0
  text-center md:text-right
">

          <h1 className="text-[26px] md:text-5xl font-bold text-[#0F2A44]">
One More Friend</h1>
          <h2 className="mt-1 text-[22px] md:text-[32px] font-[500] text-[#0F2A44]">


            Thousands More Fun!
          </h2>

          <p className="mt-3 max-w-[300px] md:max-w-[400px] text-center md:text-right text-[10px]  md:text-[13px] leading-[15px]  md:leading-[20px] text-black">


            Having a pet means you have more joy, a new friend, a happy person
            who will always be with you to have fun. We have 200+ different pets
            that can meet your needs!
          </p>

          <div className="relative mt-5 md:mt-8 flex flex-row items-center gap-4 md:gap-5 z-10">

  <button className="
    flex items-center gap-2
    lg:px-6 px-3 py-2
    rounded-full
    border border-[#0F2A44]
    text-[#0F2A44]
    font-semibold
    text-sm
    hover:bg-[#0F2A44]
    hover:text-white
    transition
  ">
    View Intro
    <span className="
      flex items-center justify-center
      w-6 h-6
      rounded-full
      border border-[#0F2A44]
      text-xs
    ">
      ▶
    </span>
  </button>


  <button className=" 
    lg:px-7 px-6 py-3
    rounded-full
    bg-[#0F2A44]
    text-white
    text-sm
    hover:bg-[#143b63]
    transition
  ">
    Explore Now
  </button>
          </div>
        </div>
      </div>
    </div>
  );
};
