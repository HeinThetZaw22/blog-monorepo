"use client";

import React, { useState, useTransition, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Container from "@/components/container";
import Editor from "@/components/editor/editor";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/auth/form-error";
import { FormSuccess } from "@/components/auth/form-success";

import {
  CreatePostFormInput,
  CreatePostSchema,
  CreatePostSchemaType,
} from "@/schemas";
import { savePost } from "@/actions/post-action";
import { pendingUploads } from "@/components/editor/image-upload";
import { supabase } from "@/lib/supabase-client";

export const defaultValue = {
  type: "doc",
  content: [{ type: "paragraph", content: [] }],
};

const CreatePost = () => {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string>();
  const [success, setSuccess] = useState<string>();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const router = useRouter();

  console.log("default value", defaultValue);

  const form = useForm<CreatePostFormInput>({
    resolver: zodResolver(CreatePostSchema),
    defaultValues: {
      title: "",
      content: "",
      thumbnail: undefined,
      published: false,
      tags: "",
    },
  });

  // Listen for editor updates and set in form
  const content = form.watch("content");
  console.log("content", content);

  const onContentChange = (value: string) => {
    form.setValue("content", value);
  };

  const uploadPendingImagesAndReplace = async (html: string) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const images = doc.querySelectorAll("img");

    for (const img of images) {
      const src = img.getAttribute("src");
      const match = pendingUploads.find((f) => f.objectUrl === src);
      if (match) {
        const filePath = `posts/${Date.now()}-${match.file.name}`;
        const { error } = await supabase.storage
          .from("images")
          .upload(filePath, match.file, { upsert: true });

        if (!error) {
          const { data: publicData } = supabase.storage
            .from("images")
            .getPublicUrl(filePath);
          img.setAttribute("src", publicData.publicUrl);
        }
      }
    }

    return new XMLSerializer().serializeToString(doc);
  };
  const onSubmit = (values: CreatePostFormInput) => {
    setError(undefined);
    setSuccess(undefined);

    startTransition(async () => {
      try {
        // Replace image blobs in content HTML
        const updatedContent = await uploadPendingImagesAndReplace(
          values.content
        );

        // Format tags array
        const parsed = {
          ...values,
          content: updatedContent,
          tags: values.tags
            ? values.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean)
            : [],
        };

        console.log("parsed values", parsed);

        const result = await savePost(parsed);

        if (result?.error) {
          setError(result.error);
          toast.error("Post creation failed");
          return;
        }

        if (result?.success) {
          setSuccess(result.success);
          toast.success("Created successfully");
          setTimeout(() => router.push("/"), 2000);
        }
      } catch (e) {
        console.error(e);
        setError("Something went wrong");
        toast.error("Post creation failed");
      }
    });
  };

  // const onSubmit = (values: CreatePostFormInput) => {
  //   setError(undefined);
  //   setSuccess(undefined);

  //   const parsed = {
  //     ...values,
  //     tags: values.tags
  //       ? values.tags
  //           .split(",")
  //           .map((tag) => tag.trim())
  //           .filter(Boolean)
  //       : [],
  //   };
  //   console.log("parsed values", parsed);

  //   startTransition(async () => {
  //     try {
  //       const result = await savePost(parsed);

  //       if (result?.error) {
  //         setError(result.error);
  //         toast.error("Post creation failed");
  //         return;
  //       }

  //       if (result?.success) {
  //         setSuccess(result.success);
  //         toast.success("Created successfully");
  //         setTimeout(() => router.push("/"), 2000);
  //       }
  //     } catch (e) {
  //       setError("Something went wrong");
  //       toast.error("Post creation failed");
  //     }
  //   });
  // };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <Container>
      <Form {...form}>
        <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
          <header className="pb-4 text-center space-y-1">
            <h1 className="text-lg font-semibold">Create Post</h1>
            <p className="text-sm text-neutral-600">
              Share your ideas and thoughts
            </p>
          </header>

          <FormField
            control={form.control}
            name="thumbnail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Thumbnail</FormLabel>
                <FormControl>
                  <div>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          field.onChange(file);
                          setPreviewUrl(URL.createObjectURL(file));
                        }
                      }}
                    />
                    {previewUrl && (
                      <img
                        src={previewUrl}
                        alt="Thumbnail preview"
                        className="mt-4 h-40 rounded border object-cover"
                      />
                    )}
                  </div>
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    disabled={isPending}
                    placeholder="Your title here"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    value={field.value || ""}
                    onChange={field.onChange}
                    disabled={isPending}
                    placeholder="Comma separated (e.g. tech, react, tips)"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="content"
            render={() => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <Editor
                    initialValue={defaultValue}
                    onChange={onContentChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormError message={error} />
          <FormSuccess message={success} />

          <div className="flex justify-end">
            <Button type="submit" disabled={isPending}>
              {isPending ? "Adding..." : "Save Post"}
            </Button>
          </div>
        </form>
      </Form>
    </Container>
  );
};

export default CreatePost;
