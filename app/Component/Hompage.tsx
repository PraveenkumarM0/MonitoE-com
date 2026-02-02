
import Image from "next/image";
import bg from "../../public/Herro Banner.png";
import mg from '@/public/Herro Banner (1).png'
import { Header } from "./Header";

export const Hompage = () => {
  return (
    <section className="relative max-w min-h-screen overflow-hidden">
      
      <Image
        src={bg}
        alt="HomeBanner"
        fill
        priority
        className="object-cover hidden md:block "
      />
      <Image
        src={mg}
        alt="HomeBanner"
        fill
        priority
        className="object-cover block  md:hidden"
      />

     
      {/* <Header /> */}

    
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-30 pt-25 md:pt-38">
        <h1 className=" text-[30px] lg:text-5xl  font-[800] text-[#0F2A44] ">
          One More Friend
        </h1>

        <h2 className=" md:mt-2 text-[20px] lg:text-4xl lg:mt-5 font-[750] text-[#0F2A44]">
          Thousands More Fun!
        </h2>

        <p className="mt-1 md:mt-5 max-w-md font-[400] text-[#000] text-[11px] md:text-[15px] ">
          Having a pet means you have more joy, a new friend, a happy person
          who will always be with you to have fun. We have 200+ different pets
          that can meet your needs!
        </p>

      </div>
      
      <div className=" relative mt-5 lg:mt-8 flex items-center px-2  md:px-29 gap-3 md:gap-5">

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


    </section>
  );
};
