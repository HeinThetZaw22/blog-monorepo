import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import React from "react";
import { useFormStatus } from "react-dom";

type SubmitButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

const SubmitButton = ({ children, ...props }: SubmitButtonProps) => {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" {...props} aria-disabled={pending} className="w-full">
      {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : children}
    </Button>
  );
};

export default SubmitButton;
