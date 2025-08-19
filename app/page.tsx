import { ExpandableCardDemo } from "@/components/ui/expandables-card";
import { getProduct } from "./services/product";

export default async function ExitAnimation() {
  const data = await getProduct();

  return (
    <main className="w-full max-w-xl mx-auto min-h-screen">
      <div className="flex flex-col items-center justify-center p-4">
        <ExpandableCardDemo cards={data.products} />
      </div>
    </main>
  );
}
