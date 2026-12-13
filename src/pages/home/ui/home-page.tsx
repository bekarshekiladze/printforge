import Image from "next/image";
import Link from "next/link";

export const HomePage = () => {
  return (
    <main>
      <section className="flex md:flex-row flex-col-reverse justify-between items-center gap-8 mx-auto px-6 py-12 max-w-7xl">
        <div className="flex-1 space-y-6">
          <p className="hidden md:block text-gray-600 text-sm uppercase">
            Your go-to platform for 3D printing files
          </p>
          <h1 className="font-bold text-4xl md:text-5xl">
            Discover what&apos;s possible with 3D Printing
          </h1>
          <p className="text-gray-600 text-lg">
            Join our community of creators and explore a vast library of
            user-submitted models.
          </p>

          <div className="flex gap-4">
            <Link
              href="/3d-models"
              className="bg-white hover:bg-black px-6 py-3 border-2 border-black text-black hover:text-white transition duration-100"
            >
              Browse Models
            </Link>
          </div>
        </div>

        <Image
          alt="Hero Image"
          src={"/img/hero-image.png"}
          className="rounded-lg w-87.5 h-auto"
          width={1206}
          height={1201}
          loading="eager"
        />
      </section>
    </main>
  );
};
