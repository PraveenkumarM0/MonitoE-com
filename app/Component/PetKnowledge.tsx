import Image from "next/image";

interface PetKnowledge {
  image: any;
  tag: string;
  title: string;
  dec: string;
 
}

export const PetKnowledge = ({
  image,
  tag,
  title,
  dec,
  
}: PetKnowledge) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-3 hover:shadow-md transition">
      
      <div className="relative w-full h-[220px] aspect-square rounded-lg overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      <div className="mt-3 space-y-1">
        <p className="text-[12px] font-semibold text-[#0F2A44]">
          {tag} 
        </p>
        <h2 className=""> {title}</h2>

        <p className="text-xs text-[#667479]">
       {dec}
        </p>

        
      </div>
    </div>
  );
};
