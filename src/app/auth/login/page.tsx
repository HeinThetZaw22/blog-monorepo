import { LoginForm } from "@/components/auth/login-form";

const LoginPage = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className=" w-[400px] px-6 py-12 rounded-xl border bg-card text-card-foreground shadow">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
