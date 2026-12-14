import { notFound } from "next/navigation";
import { BottomSheet } from "../../../components/BottomSheet";
import { PostArticle } from "../../../components/PostArticle";
import { getPost } from "../../../news/[slug]/getPost";

/** 메인 등에서 뉴스를 클릭하면 이 라우트가 가로채서 바텀시트로 띄웁니다. */
export default async function NewsPostModal({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <BottomSheet>
      <PostArticle post={post} />
    </BottomSheet>
  );
}
