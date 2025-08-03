import Container from "@/components/container";
import { fetchSinglePost } from "@/actions/post-action";
import Image from "next/image";
import React from "react";
import DefaultImg from "../../../../public/article.png";
import SanitizedContent from "./components/sanitized-content";
import Comments from "./components/comments";
import { getSession } from "@/lib/session";
import Like from "./components/like";

type PageProps = {
  params: { id: string };
};

const PostDetailPage = async ({ params }: PageProps) => {
  const resolvedParams = await params;
  const session = await getSession();
  const postId = parseInt(resolvedParams.id);
  const post = await fetchSinglePost(postId);
  console.log({ post });

  if (!post) {
    return (
      <Container>
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold">Post not found</h2>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <article className="max-w-3xl mx-auto py-10 px-4 sm:px-6 overflow-hidden">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4 break-words">{post.title}</h1>

        {/* Author & date */}
        <div className="flex items-center gap-4 mb-6 text-sm text-gray-500 flex-wrap">
          <span>By {post.author?.name}</span>
          <span>•</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>

        {/* Thumbnail */}
        {post.thumbnail && (
          <div className="mb-6 relative aspect-video w-full">
            <Image
              //   src={post.thumbnail ?? DefaultImg}
              src={post.thumbnail || DefaultImg}
              alt={post.title}
              fill
              className="rounded-lg object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="overflow-hidden">
          <SanitizedContent html={post.content} />
        </div>

        {/* Tags */}
        {post?.tags && post?.tags?.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-sm"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>

      <Like postId={post.id} user={session?.user ?? {}} />
      <Comments postId={post.id} user={session?.user ?? {}} />
    </Container>
  );
};

export default PostDetailPage;
