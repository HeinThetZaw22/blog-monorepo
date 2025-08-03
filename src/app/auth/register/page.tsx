import { RegisterForm } from "@/components/auth/register-form";
import React from "react";

const RegisterPage = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className=" w-[400px] px-6 py-12 rounded-xl border bg-card text-card-foreground shadow">
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;
