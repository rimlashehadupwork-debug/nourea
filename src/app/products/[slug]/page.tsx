import { Suspense } from "react";
import ProductView from "@/components/ProductView";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="min-h-[70vh] bg-[#F7F2EC]" />}
    >
      <ProductRoute params={params} />
    </Suspense>
  );
}

async function ProductRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductView slug={slug} />;
}