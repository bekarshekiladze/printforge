import { CategoriesNav } from "@/widgets/categories-nav";

export default function ModelsLayout({ children }: LayoutProps<"/3d-models">) {
  return (
    <div className="relative flex md:flex-row flex-col min-h-screen">
      <CategoriesNav />
      <main className="flex-1 md:ml-64 p-4">{children}</main>
    </div>
  );
}
