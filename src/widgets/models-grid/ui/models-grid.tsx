import { ModelCard } from "@/entities/model/ui/model-card";

export const ModelsGrid = () => {
  return (
    <div className="mx-auto px-4 py-8 container">
      <h1 className="mb-8 font-bold text-3xl">3D Models</h1>
      <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ModelCard />
      </div>
    </div>
  );
};
