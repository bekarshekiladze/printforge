import Image from "next/image";
import Link from "next/link";

export const ModelCard = () => {
  return (
    <Link
      href="single.html"
      className="group block hover:shadow-[0_5px_12px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-[3px]"
    >
      <div
        className="bg-white shadow-md hover:shadow-lg rounded-lg overflow-hidden transition-shadow"
        role="article"
      >
        <div className="relative aspect-square">
          <Image
            src="/img/placeholder.png"
            alt="Articulated Dragon"
            className="absolute inset-0 w-full h-full object-cover"
            width={300}
            height={300}
          />
        </div>
        <div className="p-4">
          <div className="mb-4">
            <h2 className="font-semibold text-gray-800 text-xl line-clamp-2 leading-tight">
              Articulated Dragon
            </h2>
          </div>
          <p className="min-h-[2.5rem] text-gray-800 text-sm line-clamp-2 leading-[1.25rem]">
            A detailed dragon model with movable joints and wings
          </p>
          <div className="mt-2">
            <span className="inline-block bg-transparent px-3 py-1 border border-gray-400 rounded-full text-gray-800 text-sm">
              Toys & Games
            </span>
          </div>
          <div className="flex items-center mt-2 text-gray-600">
            <span>&hearts; 1847</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
