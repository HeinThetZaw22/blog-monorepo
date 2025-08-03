import { authFetchGraphQL, fetchGraphQL } from "@/gql/fetch-graphql";
import { CREATE_COMMENT, GET_POST_COMMENTS } from "@/gql/gql-queries";
import { transformTakeSkip } from "@/lib/helper";
import { CommentModel } from "@/types/modelTypes";
import { print } from "graphql";

export const fetchPostComments = async ({
  postId,
  page,
  pageSize,
}: {
  postId: number;
  page: number;
  pageSize: number;
}) => {
  const { skip, take } = transformTakeSkip(page, pageSize);
  const data = await fetchGraphQL<{
    getPostComments: CommentModel[];
    getPostCommentCount: number;
  }>(print(GET_POST_COMMENTS), {
    postId,
    take,
    skip,
  });

  return {
    comments: data.getPostComments,
    totalComments: data.getPostCommentCount,
  };
};

interface CreateCommentResponse {
  createComment: {
    id: number;
  };
}

export const createComment = async ({
  postId,
  content,
}: {
  postId: number;
  content: string;
}) => {
  const data = await authFetchGraphQL<CreateCommentResponse>(
    print(CREATE_COMMENT),
    {
      createCommentInput: {
        postId,
        content,
      },
    }
  );
  return data.createComment;
};
