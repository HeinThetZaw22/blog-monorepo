"use client";

import { CommentModel } from "@/types/modelTypes";
import React from "react";

const CommentCard = ({ comment }: { comment: CommentModel }) => {
  return (
    <div className=" p-4 mb-4 bg-white">
      <div className="flex items-center gap-3 mb-2">
        {/* User avatar if available */}
        {comment.author?.avatar && (
          <img
            src={comment.author.avatar}
            alt={comment.author.name}
            className="w-8 h-8 rounded-full object-cover"
          />
        )}
        <span className="font-semibold text-gray-800">
          {comment.author?.name || "Anonymous"}
        </span>
        <span className="text-xs text-gray-500 ml-2">
          {comment.createdAt
            ? new Date(comment.createdAt).toLocaleDateString()
            : ""}
        </span>
      </div>
      <div className="text-gray-600 text-sm whitespace-pre-line">
        {comment.content}
      </div>
    </div>
  );
};

export default CommentCard;
