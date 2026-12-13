import { CategoriesNav } from "@/widgets/categories-nav";

export default function ModelsLayout({ children }: LayoutProps<"/3d-models">) {
  return (
    <div className="relative flex md:flex-row flex-col min-h-screen">
      <CategoriesNav />
      {children}
    </div>
  );
}
