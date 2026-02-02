import Link from "next/link";

export default function BreadcrumbNav() {
  return (
    <div className="px-6 md:px-8 py-4 pt-10 text-sm text-gray-500">
      <Link href="/" className="hover:underline">
        Home
      </Link>
      <span className="mx-2">›</span>
      <Link href="/dog" className="hover:underline">
        Dog
      </Link>
      <span className="mx-2">›</span>
      <span className="text-gray-700 font-medium">Small Dog</span>
    </div>
  );
}
