import { notFound } from "next/navigation";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { PostArticle } from "../../components/PostArticle";
import { getPost } from "./getPost";

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="px-6 pt-32 pb-24 md:px-8">
        <PostArticle post={post} />
      </main>
      <Footer />
    </div>
  );
}
