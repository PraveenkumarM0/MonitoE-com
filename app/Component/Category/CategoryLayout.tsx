
import CategoryGrid from "./CategoryGrid";
import CategorySidebar from "./CategorySilder";

export default function CategoryLayout() {
  return (
    <div className="px-6 md:px-20 py-10">
      <div className="flex flex-col md:flex-row gap-10">
        {/* LEFT */}
        <CategorySidebar />

        {/* RIGHT */}
        <CategoryGrid />
      </div>
    </div>
  );
}
