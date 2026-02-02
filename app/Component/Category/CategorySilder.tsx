export default function CategorySidebar() {
    const COLORS = [
  { name: "Red", hex: "#FF564F" },
  { name: "Apricot", hex: "#FFB672" },
  { name: "Black", hex: "#242B33" },
  { name: "Black & White", hex: "#E5E5E5" },
  { name: "Silver", hex: "#CECECE" },
  { name: "Tan", hex: "#F4D29C" },
];

  return (
    <div className="space-y-8 px-20 pt-10" >
      <h3 className="text-xl  font-bold text-[#003459] mb-4">Filter</h3>
      
      {/* Gender */}
      <div>
        <h4 className="font-bold text-[#003459] mb-3">Gender</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-[#003459]" />
            <span className="text-sm">Male</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-[#003459]" />
            <span className="text-sm">Female</span>
          </label>
        </div>
      </div>

      {/* Color */}
      <div>
        <h4 className="font-bold text-[#003459] mb-3">Color</h4>
        <div className="space-y-2">
          {COLORS.map((color) => (
            <label key={color.name} className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-[#003459]" />
              <div 
                className="w-4 h-4 rounded-full border border-gray-200" 
                style={{ background: color.hex }}
              ></div>
              <span className="text-sm">{color.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="font-bold text-[#003459] mb-3">Price</h4>
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Min" 
              className="w-full border-b border-[#E2E8F0] py-2 text-sm outline-none focus:border-[#003459]" 
            />
          </div>
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Max" 
              className="w-full border-b border-[#E2E8F0] py-2 text-sm outline-none focus:border-[#003459]" 
            />
          </div>
        </div>
      </div>

      {/* Breed */}
      <div>
        <h4 className="font-bold text-[#003459] mb-3">Breed</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-[#003459]" />
            <span className="text-sm">Small</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-[#003459]" />
            <span className="text-sm">Medium</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-[#003459]" />
            <span className="text-sm">Large</span>
          </label>
        </div>
      </div>
    </div>
  );
};

  ;

