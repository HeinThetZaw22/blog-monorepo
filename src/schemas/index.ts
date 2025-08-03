import * as z from "zod";

export const RegisterSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^A-Za-z0-9]/, {
      message: "Password must contain at least one special character",
    }),
});

export type RegisterSchemaType = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;

export const CommentSchema = z.object({
  content: z.string().trim().min(1, { message: "Comment cannot be empty" }),
});

export type CommentSchemaType = z.infer<typeof CommentSchema>;

export const CreatePostSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  content: z.string().min(1, { message: "Content is required" }),
  thumbnail: z
    .instanceof(File)
    .optional()
    .refine((file) => file === undefined || file.size > 0, {
      message: "Thumbnail file must not be empty",
    }),
  tags: z.string().optional(),
  published: z.boolean(),
});

export type CreatePostSchemaType = z.infer<typeof CreatePostSchema>;
export type CreatePostFormInput = z.input<typeof CreatePostSchema>;

export const UpdatePostSchema = CreatePostSchema.partial().extend({
  postId: z.number().min(1, { message: "Post ID is required" }),
});

export type UpdatePostSchemaType = z.infer<typeof UpdatePostSchema>;
export type UpdatePostFormInput = z.input<typeof UpdatePostSchema>;
