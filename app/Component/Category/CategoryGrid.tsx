import Image from "next/image";

import p1 from "@/public/image 1.png";
import p2 from "@/public/image 2.png";
import p3 from "@/public/image 3.png";
import p4 from "@/public/image 4.png";
import p5 from "@/public/image 5.png";
import p6 from "@/public/image 6.png";
import p7 from "@/public/image 7.png";
import p8 from "@/public/image 8.png";

export default function CategoryGrid() {
  return (
    <section className="flex-1">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">
          Small Dog <span className="text-gray-500 text-sm">52 puppies</span>
        </h2>

        <select className="border rounded px-3 py-1 text-sm">
          <option>Sort by: Popular</option>
          <option>Price: Low to High</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map((item) => (
          <div key={item} className="border rounded-xl p-3">
            <Image
              src={p1}
              alt="Dog"
              className="rounded-lg"
            />
            <h4 className="mt-2 font-semibold text-sm">
              MO502 – Poodle Tiny Yellow
            </h4>
            <p className="text-xs text-gray-500">
              Gene: Female · Age: 02 months
            </p>
            <p className="mt-1 font-bold text-sm">3.900.000 VND</p>
          </div>
        ))}
      </div>
    </section>
  );
}
