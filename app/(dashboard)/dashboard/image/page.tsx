import { getCurrentUserWithProfile } from "@/app/actions/user";
import { ImageGenerationClient } from "@/components/image/ImageGenerationClient";

export default async function ImageGenerationPage() {
  // サーバーサイドでユーザーデータを取得
  const userData = await getCurrentUserWithProfile();

  return (
    <ImageGenerationClient
      initialCredits={userData?.credits?.total_credits || 0}
    />
  );
}