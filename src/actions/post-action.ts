"use server";

import { print } from "graphql";
import { authFetchGraphQL, fetchGraphQL } from "@/gql/fetch-graphql";
import { DEFAULT_PAGE_SIZE } from "@/lib/constants";
import { transformTakeSkip } from "@/lib/helper";
import { Post } from "@/types/modelTypes";
import {
  CREAET_POST_MUTATION,
  DELETE_POST_MUTATION,
  GET_POST,
  GET_POSTS,
  GET_USER_POSTS,
  UPDATE_POST_MUTATION,
} from "@/gql/gql-queries";
import { uploadImage } from "./upload";

export const fetchPosts = async ({
  page,
  pageSize,
}: {
  page?: number;
  pageSize?: number;
}) => {
  const { skip, take } = transformTakeSkip(
    page ?? 1,
    pageSize ?? DEFAULT_PAGE_SIZE
  );
  const data = await fetchGraphQL<{ posts: Post[]; postsCount: number }>(
    print(GET_POSTS),
    {
      skip,
      take,
    }
  );
  return { posts: data.posts, totalPosts: data.postsCount };
};

export const fetchSinglePost = async (id: number) => {
  const data = await fetchGraphQL<{ post: Post }>(print(GET_POST), { id });
  return data.post;
};

interface UserPostsResponse {
  myPosts: Post[];
  myPostsCount: number;
}

export const fetchUserPosts = async ({
  page,
  pageSize,
}: {
  page?: number;
  pageSize?: number;
}) => {
  const { skip, take } = transformTakeSkip(
    page ?? 1,
    pageSize ?? DEFAULT_PAGE_SIZE
  );

  const data = await authFetchGraphQL<UserPostsResponse>(
    print(GET_USER_POSTS),
    {
      skip,
      take,
    }
  );

  return {
    posts: data.myPosts,
    totalPosts: data.myPostsCount,
  };
};

interface SavePostPayload {
  title: string;
  content: string;
  thumbnail?: File | null;
  published: boolean;
  tags: string[];
}

export const savePost = async (payload: SavePostPayload) => {
  //to upload in supabase
  let thumbnailUrl = "";
  if (payload.thumbnail) {
    thumbnailUrl = await uploadImage(payload.thumbnail);
  }

  try {
    //to create gql
    const data = await authFetchGraphQL<{ createPost: { id: number } }>(
      print(CREAET_POST_MUTATION),
      {
        createPostInput: {
          ...payload,
          thumbnail: thumbnailUrl,
        },
      }
    );

    if (data) return { success: "Post created successfully" };
  } catch (error) {
    console.log("[CREATE_POST]", error);
    return { error: "Error creating post" };
  }
};

interface UpdatePostPayload {
  postId: number;
  title?: string;
  content?: string;
  thumbnail?: File | null;
  published?: boolean;
  tags: string[];
}

export const updatePost = async (payload: UpdatePostPayload) => {
  try {
    // TO DO: check if thumbnail has changed
    let thumbnailUrl: string | undefined;

    // Upload a new thumbnail only if a new File is passed
    if (payload.thumbnail instanceof File) {
      thumbnailUrl = await uploadImage(payload.thumbnail);
    }

    const { thumbnail, ...restPayload } = payload;

    const data = await authFetchGraphQL<{ updatePost: { id: number } }>(
      print(UPDATE_POST_MUTATION),
      {
        updatePostInput: {
          ...restPayload,
          ...(thumbnailUrl && { thumbnail: thumbnailUrl }),
        },
      }
    );
    if (data) return { success: "Post updated successfully" };
  } catch (error) {
    console.log("[UPDATE_POST]", error);
    return { error: "Error updating post" };
  }
};

export const deletePost = async (postId: number) => {
  try {
    const data = await authFetchGraphQL<{ deletePost: boolean }>(
      print(DELETE_POST_MUTATION),
      {
        postId,
      }
    );
    if (data.deletePost) return { success: "Post deleted successfully" };
  } catch (error) {
    console.log("[DELETE_POST]", error);
    return { error: "Error deleting post" };
  }
};
