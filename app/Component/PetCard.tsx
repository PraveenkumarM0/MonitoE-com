import Image from "next/image";

interface PetCardProps {
  image: any;
  code: string;
  name: string;
  gender: string;
  age: string;
  price: string;
}

export const PetCard = ({
  image,
  code,
  name,
  gender,
  age,
  price,
}: PetCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-3 hover:shadow-md transition">
      
      {/* Image */}
      <div className="relative w-full aspect-square rounded-lg overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="text-[12px] font-semibold text-[#0F2A44]">
          {code} - {name}
        </h3>

        <p className="text-xs text-[#667479]">
          Gene: {gender} &nbsp; • &nbsp; Age: {age}
        </p>

        <p className="text-sm font-bold text-[#0F2A44]">
          {price} VND
        </p>
      </div>
    </div>
  );
};
