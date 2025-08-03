import { fetchPosts } from "@/actions/post-action";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar/navbar";
import Posts from "@/components/posts";
import { DEFAULT_PAGE_SIZE } from "@/lib/constants";
import { getSession } from "@/lib/session";

export default async function Home({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const { page } = await searchParams;

  const { posts, totalPosts } = await fetchPosts({
    page: page ? +page : undefined,
  });
  const session = await getSession();
  console.log({ session });
  return (
    <main>
      {/* <Navbar /> */}
      <Hero />
      <Posts
        posts={posts}
        totalPages={Math.ceil(totalPosts / DEFAULT_PAGE_SIZE)}
        currentPage={page ? +page : 1}
      />
    </main>
  );
}
