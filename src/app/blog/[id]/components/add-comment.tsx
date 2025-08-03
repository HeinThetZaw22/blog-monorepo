import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { createComment } from "@/actions/comment-action";
import { CommentSchema } from "@/schemas";
import { SessionUser } from "@/lib/session";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

interface AddCommentProps {
  postId: number;
  user: SessionUser;
}

type FormData = z.infer<typeof CommentSchema>;

const AddComment = ({ user, postId }: AddCommentProps) => {
  const queryClient = useQueryClient();
  const form = useForm<FormData>({
    resolver: zodResolver(CommentSchema),
    defaultValues: {
      content: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: FormData) => {
      try {
        const result = await createComment({
          postId,
          content: data.content,
        });
        return result;
      } catch (error) {
        console.error("Failed to add comment:", error);
        throw error;
      }
    },
    onSuccess: (data) => {
      if (data?.id) {
        form.reset();
        toast.success("Added comment successfully");
        queryClient.invalidateQueries({
          queryKey: ["GET_POST_COMMENTS", postId],
        });
      } else {
        toast.error("Failed to add comment");
      }
    },
    onError: (error: Error) => {
      console.error("Failed to add comment:", error);
      toast.error(error.message || "Failed to add comment");
    },
  });

  const onSubmit = (data: FormData) => {
    mutate(data);
  };

  return (
    <div className="space-y-2 py-4">
      <div className="flex items-center gap-2">
        <Avatar>
          <AvatarImage src={user.avatar || ""} alt="profile" />
          <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <h1>{user.name}</h1>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-2"
        >
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea placeholder="Add a comment" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={isPending}>
              {isPending ? "Adding..." : "Add Comment"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default AddComment;
