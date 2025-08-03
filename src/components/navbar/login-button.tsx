import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

const LoginButton = () => {
  return (
    <Link href={"/auth/login"}>
      <Button variant={"outline"} className={cn(" cursor-pointer")}>
        Login
      </Button>
    </Link>
  );
};

export default LoginButton;
