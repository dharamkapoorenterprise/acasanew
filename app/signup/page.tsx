import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Sign up | Acasa" };

export default function SignupPage() {
  return (
    <div className="shell max-w-md py-16">
      <h1 className="text-center font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
        Join Acasa
      </h1>
      <p className="mt-2 text-center text-sm text-muted">
        One account, whichever side of the deal you are on.
      </p>
      <div className="mt-8">
        <AuthForm mode="signup" />
      </div>
    </div>
  );
}
