import { Button } from "@/components/ui/button";
import { SquarePen } from "lucide-react";
import Link from "next/link";
import React from "react";

const NoPost = () => {
  return (
    <div className=" flex flex-col h-[50vh] items-center justify-center">
      <div className="flex flex-col gap-2 items-center justify-center">
        <div className="text-2xl font-bold">No Post Yet</div>
        <div className="text-sm text-gray-500">
          Create your first post to get started
        </div>
        <Button asChild>
          <Link href={"/user/posts/create"}>
            {" "}
            <SquarePen /> Write Post
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NoPost;
