"use client";

import React, { useState } from "react";
import { Post } from "@/types/modelTypes";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Edit, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { deletePost } from "@/actions/post-action";
import toast from "react-hot-toast";

interface PostListTableProps {
  posts: Post[];
  totalPages: number;
  currentPage: number;
}

const PostListTable = ({ posts }: PostListTableProps) => {
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const router = useRouter();

  const handleDelete = async (postId: number) => {
    if (!postId) return;

    try {
      const result = await deletePost(postId);
      if (result?.success) {
        toast.success(result.success);
        router.refresh();
      } else {
        toast.error(result?.error || "Something went wrong");
      }
    } catch (error) {
      toast.error("Failed to delete post");
    }
  };

  return (
    <div className="rounded-xl border my-10 shadow-sm p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Comments</TableHead>
            <TableHead>Likes</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center text-muted-foreground"
              >
                No posts found.
              </TableCell>
            </TableRow>
          ) : (
            posts.map((post) => (
              <TableRow key={post.id}>
                <TableCell>{post.title}</TableCell>
                <TableCell>
                  {post.published ? (
                    <span className="text-green-600">Published</span>
                  ) : (
                    <span className="text-yellow-600">Draft</span>
                  )}
                </TableCell>
                <TableCell>{post._count?.comments ?? 0}</TableCell>
                <TableCell>{post._count?.likes ?? 0}</TableCell>
                <TableCell>
                  {new Date(post.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className=" text-gray-500 gap-2 flex items-center">
                  <span
                    onClick={() => router.push(`/user/posts/update/${post.id}`)}
                    className=" cursor-pointer"
                  >
                    <Edit size={20} />
                  </span>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <span
                        className="cursor-pointer"
                        onClick={() => setSelectedPostId(post.id)}
                      >
                        <Trash size={20} />
                      </span>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Are you sure you want to delete this post?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => {
                            if (selectedPostId !== null) {
                              handleDelete(selectedPostId);
                              setSelectedPostId(null);
                            }
                          }}
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default PostListTable;
