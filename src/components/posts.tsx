import { Post } from "@/types/modelTypes";
import React from "react";
import Container from "./container";
import PostCard from "./post-card";
import Pagination from "./pagination";

interface PostsProps {
  posts: Post[];
  totalPages: number;
  currentPage: number;
}

const Posts = ({ posts, totalPages, currentPage }: PostsProps) => {
  console.log("post", posts);
  return (
    <Container>
      <div className=" py-10">
        <h1 className=" text-2xl font-medium underline text-center">
          Latest Posts
        </h1>
        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} variant="shadow" />
          ))}
        </div>
        <div className=" pt-5">
          <Pagination totalPages={totalPages} currentPage={currentPage} />
        </div>
      </div>
    </Container>
  );
};

export default Posts;
