export type Post = {
  id: number;
  title: string;
  content: string;
  slug: string;
  thumbnail: string | null;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;

  authorId: number;
  author: User;
  tags?: Tag[];

  _count: {
    likes: number;
    comments: number;
  };
};

export type User = {
  id: number;
  name: string;
  email: string;
  bio?: string | null;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Tag = {
  id: number;
  name: string;
};

export type CommentModel = {
  id: number;
  content: string;
  createdAt: Date;
  updatedAt?: Date;

  post?: Post;
  author: User;
};
