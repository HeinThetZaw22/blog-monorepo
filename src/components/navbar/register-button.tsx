import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

const RegisterButton = () => {
  return (
    <Link href={"/auth/register"}>
      <Button className={cn(" cursor-pointer")}>Register</Button>
    </Link>
  );
};

export default RegisterButton;
