"use client";

import { loginAction } from "@/actions/auth-action";
import React, { useTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SubmitButton from "./submit-button";
import { FormError } from "./form-error";
import { FormSuccess } from "./form-success";
import { Input } from "../ui/input";
import { LoginSchema } from "@/schemas";
import type { LoginSchemaType } from "@/schemas";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { BACKEND_URL } from "@/lib/constants";
import { Button } from "../ui/button";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";

export const LoginForm = () => {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | undefined>();
  const [success, setSuccess] = useState<string | undefined>();
  const router = useRouter();

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginSchemaType) => {
    setError(undefined);
    setSuccess(undefined);

    startTransition(async () => {
      try {
        const result = await loginAction(values);

        if (!result) {
          setError("Something went wrong");
          return;
        }

        if (result.error) {
          setError(result.error);
        }

        if (result.success) {
          setSuccess(result.success);
          toast.success("Login successfully");
          setTimeout(() => {
            router.push("/");
          }, 2000);
        }
      } catch (error) {
        setError("Something went wrong");
        toast.error("Login failed");
      }
    });
  };

  return (
    <Form {...form}>
      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <div className=" space-y-4">
          <header className=" pb-4 text-center">
            <h1 className=" text-lg font-semibold">Welcome Back</h1>
            <p className=" text-sm text-neutral-600">Login to your account</p>
          </header>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    disabled={isPending}
                    type="email"
                    placeholder="hein@example.com"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    disabled={isPending}
                    type="password"
                    placeholder="****"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormError message={error} />
        <FormSuccess message={success} />
        <div className=" space-y-2">
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Loading..." : "Login"}
          </Button>
          <a href={`${BACKEND_URL}/auth/google/login`}>
            <Button type="button" className="w-full" variant={"outline"}>
              <FcGoogle className=" h-5 w-5" />
              Sign in with Google
            </Button>
          </a>
        </div>

        <Link href={"/auth/register"}>
          <p className="text-sm text-center text-muted-foreground">
            You don't have an account?{" "}
            <span className=" underline">Register</span>
          </p>
        </Link>
      </form>
    </Form>
  );
};
