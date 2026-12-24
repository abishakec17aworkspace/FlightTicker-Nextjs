
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090909] px-5 py-12">
      <AuthForm mode="login" />
    </main>
  );
}
