import { fetchUserPosts } from "@/actions/post-action";
import { DEFAULT_PAGE_SIZE } from "@/lib/constants";
import React from "react";
import NoPost from "./_components/no-post";
import Container from "@/components/container";
import PostListTable from "./_components/post-list-table";

interface UserPostsProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const UserPosts = async ({ searchParams }: UserPostsProps) => {
  const { page } = await searchParams;
  const { posts, totalPosts } = await fetchUserPosts({
    page: page ? +page : 1,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  if (posts.length === 0) {
    return <NoPost />;
  }

  return (
    <Container>
      <PostListTable
        posts={posts}
        totalPages={Math.ceil(totalPosts / DEFAULT_PAGE_SIZE)}
        currentPage={page ? +page : 1}
      />
    </Container>
  );
};

export default UserPosts;
