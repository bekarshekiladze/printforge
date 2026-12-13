import { ModelSearch } from "@/features/model-search";
import { ModelsGrid } from "@/widgets/models-grid";

export const ModelsCategoriesPage = () => {
  return (
    <main className="flex-1 md:ml-64 p-4">
      <ModelSearch />
      <ModelsGrid />
    </main>
  );
};
