import { Category, getCategories } from "@/entities/category";
import { NavLink } from "@/widgets/navbar";

export const CategoriesNav = async () => {
  const categories = await getCategories();

  return (
    <aside className="top-0 md:top-1/2 z-10 md:fixed sticky bg-white border-gray-200 border-b md:border-none w-full md:w-64 md:-translate-y-1/2">
      <div className="relative">
        <nav className="w-full md:overflow-visible overflow-x-auto scrollbar-hide">
          <ul className="flex md:flex-col md:space-x-0 md:space-y-3 md:p-0 px-4 py-3 whitespace-nowrap">
            <NavLink href="/3d-models">All</NavLink>
            {categories.map(({ name, slug }: Category) => (
              <NavLink key={slug} href={`/3d-models/categories/${slug}`}>
                {name}
              </NavLink>
            ))}
          </ul>
        </nav>
        <div className="md:hidden top-0 right-0 absolute bg-gradient-to-l from-white to-transparent w-8 h-full pointer-events-none" />
      </div>
    </aside>
  );
};
