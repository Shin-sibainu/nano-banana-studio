import { Suspense } from "react";
import dynamic from "next/dynamic";
import { getCurrentUserWithProfile } from "@/app/actions/user";
import { Skeleton } from "@/components/ui/skeleton";

// Dynamic import for ImageGenerationClient
const ImageGenerationClient = dynamic(
  () => import("@/components/image/ImageGenerationClient").then(mod => mod.ImageGenerationClient),
  {
    loading: () => <ImageGenerationSkeleton />
  }
);

// スケルトンローダーコンポーネント
function ImageGenerationSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-96" />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-10 w-full" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>

        {/* Preview Section */}
        <Skeleton className="h-96 w-full rounded-lg" />
      </div>

      {/* History Section */}
      <div className="space-y-4">
        <Skeleton className="h-6 w-32" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="aspect-square rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

// ユーザーデータ取得コンポーネント
async function ImageGenerationWrapper() {
  const userData = await getCurrentUserWithProfile();

  return (
    <ImageGenerationClient
      initialCredits={userData?.credits?.total_credits || 0}
    />
  );
}

export default function ImageGenerationPage() {
  return (
    <Suspense fallback={<ImageGenerationSkeleton />}>
      <ImageGenerationWrapper />
    </Suspense>
  );
}