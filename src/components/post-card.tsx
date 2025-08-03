"use client";

import { Post } from "@/types/modelTypes";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import DefaultImg from "../../public/article.png";
import hljs from "highlight.js";
import "highlight.js/styles/atom-one-dark.css";

interface PostCardProps {
  post: Post;
  variant?: "border" | "shadow" | "outline";
}

const PostCard = ({ post, variant = "border" }: PostCardProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      hljs.highlightAll();
    }
  }, []);

  const baseClasses = "p-6 transition duration-300 hover:scale-[1.02]";

  const variants = {
    border: "border border-gray-300 hover:border-black",
    shadow: "shadow hover:shadow-lg",
    outline: "outline outline-1 outline-gray-400 hover:outline-black",
  };

  return (
    <Link href={`/blog/${post.id}`} className="block">
      <div
        className={`${baseClasses} ${variants[variant]} rounded-sm bg-white`}
      >
        {post.thumbnail && (
          <div className="mb-4 relative aspect-video overflow-hidden">
            <Image
              src={post.thumbnail || DefaultImg}
              alt={post.title}
              fill
              className="w-full object-cover grayscale hover:grayscale-0 transition"
            />
          </div>
        )}
        <h2 className="text-xl line-clamp-2 font-bold mb-2 text-black">
          {post.title}
        </h2>
        <div
          ref={contentRef}
          className="prose prose-sm max-w-none text-gray-700 overflow-hidden content-clamp"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </Link>
  );
};

export default PostCard;
