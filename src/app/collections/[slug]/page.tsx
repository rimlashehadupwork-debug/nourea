import { Suspense } from "react";
import CollectionView from "@/components/CollectionView";

export default function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="min-h-[70vh] bg-[#F7F2EC]" />}
    >
      <CollectionRoute params={params} />
    </Suspense>
  );
}

async function CollectionRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CollectionView slug={slug} />;
}