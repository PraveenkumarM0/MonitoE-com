import Image, { StaticImageData } from "next/image";

export interface ProductCardProps {
  image: StaticImageData;
  name: string;
  product: string;
  price: string;
  free: string;
  size?: string; // ✅ optional
}

export const ProductCard = ({
  image,
  name,
  product,
  size,
  price,
  free,
}: ProductCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-3 hover:shadow-md transition ">
      
  
      <div className="relative w-full aspect-square rounded-lg overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

  
      <div className="mt-3 space-y-1">
        <h3 className="md:text-md text-[12px] font-semibold text-[#0F2A44]">
           {name}
        </h3>

        <p className="text-xs text-[#667479]">
          Product: {product} &nbsp; • &nbsp; Size: {size}
        </p>

        <p className="text-sm font-bold text-[#0F2A44]">
          {price} VND
        </p>

          {free && (
        <div
          className="
            flex items-center gap-2
            bg-[#FCEED5]
            text-[#0F2A44]
            text-xs font-semibold
            px-3 py-1.5
            rounded-full
            w-full
            
          "
        >
          <span className="text-sm">🎁</span>
          {free}
        </div>
      )}
      </div>
    </div>
  );
};
