"use client";

import { SessionUser } from "@/lib/session";
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPostLikeData, likePost, unlikePost } from "@/actions/like-action";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import Provider from "@/app/provider";

interface LikeProps {
  postId: number;
  user: SessionUser;
}

const Like = ({ postId, user }: LikeProps) => {
  return (
    <Provider>
      <LikeContent postId={postId} user={user} />
    </Provider>
  );
};

const LikeContent = ({ postId, user }: LikeProps) => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["POST_LIKES", postId],
    queryFn: () => getPostLikeData(postId),
  });

  console.log("data", data);

  const likeMutation = useMutation({
    mutationFn: () => likePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["POST_LIKES", postId] });
    },
  });

  const unlikeMutation = useMutation({
    mutationFn: () => unlikePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["POST_LIKES", postId] });
    },
  });

  const handleLikeClick = () => {
    if (data?.userLikePost) {
      unlikeMutation.mutate();
    } else {
      likeMutation.mutate();
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className=" max-w-3xl mx-auto flex items-center gap-2">
      {user.id && (
        <button
          onClick={handleLikeClick}
          disabled={likeMutation.isPending || unlikeMutation.isPending}
          className={cn(
            "focus:outline-none cursor-pointer transform transition-all duration-200",
            "hover:scale-110 active:scale-90",
            (likeMutation.isPending || unlikeMutation.isPending) &&
              "animate-pulse"
          )}
        >
          {data?.userLikePost ? (
            <Heart
              color="#C00F27"
              className="w-6 h-6 fill-red-500 text-red-500 transition-colors duration-200"
            />
          ) : (
            <Heart className="w-6 h-6 text-gray-500 hover:text-red-500 transition-colors duration-200" />
          )}
        </button>
      )}
      <span>{data?.likeCount}</span>
    </div>
  );
};

export default Like;
