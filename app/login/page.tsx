import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Log in | Acasa" };

export default function LoginPage() {
  return (
    <div className="shell max-w-md py-16">
      <h1 className="text-center font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
        Welcome back
      </h1>
      <div className="mt-8">
        <AuthForm mode="login" />
      </div>
    </div>
  );
}
