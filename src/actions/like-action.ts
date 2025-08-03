import { authFetchGraphQL } from "@/gql/fetch-graphql";
import { print } from "graphql";
import {
  LIKE_POST_MUTATION,
  POST_LIKES,
  UNLIKE_POST_MUTATION,
} from "@/gql/gql-queries";

interface PostLikeDataResponse {
  postLikeCount: number;
  userLikePost: boolean;
}

export async function getPostLikeData(postId: number) {
  const data = await authFetchGraphQL<PostLikeDataResponse>(print(POST_LIKES), {
    postId,
  });

  return {
    likeCount: data.postLikeCount,
    userLikePost: data.userLikePost,
  };
}

export async function likePost(postId: number) {
  const data = await authFetchGraphQL<{ likePost: boolean }>(
    print(LIKE_POST_MUTATION),
    {
      postId,
    }
  );

  return data.likePost;
}

export async function unlikePost(postId: number) {
  const data = await authFetchGraphQL<{ unlikePost: boolean }>(
    print(UNLIKE_POST_MUTATION),
    {
      postId,
    }
  );
  return data.unlikePost;
}
