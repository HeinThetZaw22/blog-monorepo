import gql from "graphql-tag";

export const GET_POSTS = gql`
  # graphql server fill from variables
  # name after query is just a label, it is useful for apollo client cache
  query getAllPosts($skip: Int, $take: Int) {
    posts(skip: $skip, take: $take) {
      id
      title
      thumbnail
      content
      slug
      createdAt
    }
    postsCount
  }
`;

export const GET_POST = gql`
  query getSinglePost($id: Int!) {
    post(id: $id) {
      id
      title
      thumbnail
      content
      slug
      createdAt
      author {
        id
        name
        email
      }
      tags {
        id
        name
      }
    }
  }
`;

export const GET_USER_POSTS = gql`
  query getUserPosts($skip: Int, $take: Int) {
    myPosts(skip: $skip, take: $take) {
      id
      title
      content
      slug
      published
      thumbnail
      createdAt
      updatedAt
      _count {
        comments
        likes
      }
    }
    myPostsCount
  }
`;

export const CREATE_USER_MUTATION = gql`
  mutation createUser($createUserInput: CreateUserInput!) {
    createUser(createUserInput: $createUserInput) {
      id
      name
      email
    }
  }
`;

export const LOGIN_USER_MUTATION = gql`
  mutation signIn($signInInput: SignInInput!) {
    signIn(signInInput: $signInInput) {
      accessToken
      id
      name
      email
      avatar
    }
  }
`;

export const GET_POST_COMMENTS = gql`
  query getPostComments($postId: Int!, $take: Int, $skip: Int) {
    getPostComments(postId: $postId, take: $take, skip: $skip) {
      id
      content
      createdAt
      author {
        name
        avatar
      }
    }
    getPostCommentCount(postId: $postId)
  }
`;

export const CREATE_COMMENT = gql`
  mutation createComment($createCommentInput: CreateCommentInput!) {
    createComment(createCommentInput: $createCommentInput) {
      id
    }
  }
`;

export const POST_LIKES = gql`
  query postLikeData($postId: Int!) {
    postLikeCount(postId: $postId)
    userLikePost(postId: $postId)
  }
`;

export const LIKE_POST_MUTATION = gql`
  mutation likePost($postId: Int!) {
    likePost(postId: $postId)
  }
`;

export const UNLIKE_POST_MUTATION = gql`
  mutation unlikePost($postId: Int!) {
    unlikePost(postId: $postId)
  }
`;

export const CREAET_POST_MUTATION = gql`
  mutation createPost($createPostInput: CreatePostInput!) {
    createPost(createPostInput: $createPostInput) {
      id
    }
  }
`;

export const UPDATE_POST_MUTATION = gql`
  mutation updatePost($updatePostInput: UpdatePostInput!) {
    updatePost(updatePostInput: $updatePostInput) {
      id
    }
  }
`;

export const DELETE_POST_MUTATION = gql`
  mutation deletePost($postId: Int!) {
    deletePost(postId: $postId)
  }
`;
