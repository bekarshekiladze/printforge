import { ModelSearch } from "@/features/model-search";
import { ModelsGrid } from "@/widgets/models-grid";

export const ModelsPage = () => {
  return (
    <div>
      <ModelSearch />
      <ModelsGrid />
    </div>
  );
};
