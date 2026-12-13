import Image from "next/image";

export const ModelPage = () => {
  return (
    <div className="mx-auto px-4 py-8 max-w-6xl container">
      <article className="gap-8 grid grid-cols-1 lg:grid-cols-2">
        <figure className="relative shadow-lg rounded-lg aspect-square overflow-hidden">
          <Image
            src="/img/placeholder.png"
            alt="3D model of MODEL NAME"
            className="absolute inset-0 w-full h-full object-cover"
            width={500}
            height={500}
          />
        </figure>

        <section className="flex flex-col justify-center h-full">
          <div
            className="flex items-center mb-2 text-gray-600 text-2xl"
            role="status"
            aria-label="Likes count"
          >
            <span className="font-light" aria-label="model likes">
              &hearts; 1847
            </span>
          </div>
          <h1 className="mb-6 font-bold text-4xl">Articulated Dragon</h1>
          <span
            className="inline-block bg-transparent mb-6 px-3 py-1 border border-gray-400 rounded-full w-fit text-gray-800 text-sm"
            role="status"
            aria-label="Category"
          >
            Toys & Games
          </span>

          <div className="mb-6 max-w-none prose prose-lg">
            <p className="text-gray-700 leading-relaxed">
              A detailed dragon model with movable joints and wings
            </p>
          </div>

          <footer className="text-gray-500 text-sm">
            <time dateTime="2023-03-16">Added on 3/16/2023</time>
          </footer>
        </section>
      </article>
    </div>
  );
};
