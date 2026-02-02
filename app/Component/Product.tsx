
import p1 from "@/public/p1.png";
import p2 from "@/public/p2.png";
import p3 from "@/public/p3.png";
import p4 from "@/public/p4.png";
import p5 from "@/public/p5.png";
import p6 from "@/public/p6.png";
import p7 from "@/public/p7.png";
import p8 from "@/public/p8.png";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "./ProductCard";








const products = [
  {
    image: p1,
    name: "Reflex Plus Adult Cat Food Salmon",
    product: "Dog Food",
    size: "385gm",
    price: "140.000",
    free:"Free Toy & Free Shaker"
  },
  {
    image: p2,
    name: "Reflex Plus Adult Cat Food Salmon",
    product: "Cat Food",
    size: "1.5kg",
    price: "165.000",
    free:"Free Toy & Free Shaker"
  },
  {
    image: p3,
    name: "Cat scratching ball toy kitten sisal rope ball",
    product: "Toy",
    // size: "1.5kg",
    price: "1.100.000",
    free: "Free Cat Food"
  },
  {
    image: p4,
   name: "Cute Pet Cat Warm Nest",
    product: "Toy",
    // size: "1.5kg",
    price: "165.000",
    free:"Free Cat Food"
  },
  {
    image: p5,
    name: "NaturVet Dogs - Omega-Gold Plus Salmon Oil",
    product: "Cat Food",
    size: "1.5kg",
    price: "165.000",
    free:"Free Toy & Free Shaker"
  },
  {
    image: p6,
    name: "Costumes Fashion Pet Clother Cowboy Rider",
    product: "Cat Food",
    size: "1.5kg",
    price: "165.000",
    free:"Free Toy & Free Shaker"
  },
  {
    image: p7,
    name: "Costumes Chicken Drumsti ck Headband",
    product: "Cat Food",
    size: "1.5kg",
    price: "165.000",
    free: "Free Cat Food"
  },
  {
    image: p8,
    name: "Plush Pet Toy",
    product: "Toy",
    // size: "1.5kg",
    price: "165.000",
    free:"Free Toy & Free Shaker"
  },
];

export const Product = () => {
  return (
    <section className=" py-16 md:block hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-20 md:block hidden" >

        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-[#667479]">Hard to choose right products for your pets?</p>
            <h2 className="text-2xl font-bold text-[#0F2A44]">
              Our Products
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
          gap-6
        ">
          {products.map((product, index) => (
           <ProductCard key={index} {...product} />
          ))}
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <button className="
            px-6 py-2
            rounded-full
            border border-[#0F2A44]
            text-sm font-semibold text-[#0F2A44]
          ">
            View more 
              <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};
