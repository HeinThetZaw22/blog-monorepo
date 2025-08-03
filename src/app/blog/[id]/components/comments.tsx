"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchPostComments } from "@/actions/comment-action";
import { DEFAULT_PAGE_SIZE } from "@/lib/constants";
import Provider from "@/app/provider";
import CommentCard from "./comment-card";
import { User } from "@/types/modelTypes";
import { SessionUser } from "@/lib/session";
import AddComment from "./add-comment";

const Comments = ({ postId, user }: { postId: number; user: SessionUser }) => {
  const [page, setPage] = useState(1);

  return (
    <Provider>
      <CommentsContent postId={postId} page={page} user={user} />
    </Provider>
  );
};

const CommentsContent = ({
  postId,
  page,
  user,
}: {
  postId: number;
  page: number;
  user: SessionUser;
}) => {
  const { data, isLoading } = useQuery({
    queryKey: ["GET_POST_COMMENTS", postId, page],
    queryFn: () =>
      fetchPostComments({ postId, page, pageSize: DEFAULT_PAGE_SIZE }),
  });

  return (
    <section className=" max-w-3xl mx-auto">
      <h1 className=" text-lg font-semibold">
        Comments ({data?.totalComments})
      </h1>
      {user.id && <AddComment postId={postId} user={user} />}
      <div className="  divide-y">
        {isLoading
          ? "Loading..."
          : data?.comments.map((comment) => (
              <CommentCard key={comment.id} comment={comment} />
            ))}
      </div>
    </section>
  );
};

export default Comments;
