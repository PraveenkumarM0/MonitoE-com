import Image from "next/image";
import img from "@/public/Banner.png";
import mb from '@/public/mb.png'
import baner from "@/public/Category.png"
import BreadcrumbNav from "./Breadcrumb";
export const CategoryHome = () => {
  return (
    <div className=" px-2 pt-20  h-full md:px-20">
                <BreadcrumbNav/>
        
     
      <div className="relative w-full md:h-[350px] h-[100vh] rounded-2xl overflow-hidden ">
        
        <Image src={baner} alt="Banner" fill  priority className="object-cover hidden md:block"  />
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

          <h1 className="text-[26px] md:text-5xl font-bold text-white">
 One More Friend</h1>
          <h2 className="mt-1 text-[22px] md:text-[32px] font-[500] text-white">


            Thousands More Fun!
          </h2>

          <p className="mt-3 max-w-[300px] md:max-w-[400px] text-center md:text-right text-[10px]  md:text-[13px] leading-[15px]  md:leading-[20px] text-white">


            Having a pet means you have more joy, a new friend, a happy person
            who will always be with you to have fun. We have 200+ different pets
            that can meet your needs!
          </p>

          <div className="relative mt-5 md:mt-8 flex flex-row items-center gap-4 md:gap-5 z-10">

  <button className="
    flex items-center gap-2
    lg:px-6 px-3 py-2
    rounded-full
    border border-[white]
    text-[white]
    font-semibold
    text-sm
    hover:bg-[white]
    hover:text-black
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
    bg-[white]
    border border-[white]
    text-black
    text-sm
    hover:bg-[transparent]
    hover:text-[white]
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
