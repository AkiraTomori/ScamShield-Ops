import { LogoMark } from "../../../components/Logo";
import { vi } from "../../../copy/vi";
import { LoginForm } from "../../../features/auth/LoginForm";
import { safeNextPath } from "../../../server/ops-guards";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-b from-primary-subtle to-page px-4 py-8">
      <div className="flex w-full max-w-sm animate-fade-up flex-col gap-5 rounded-card border border-border bg-bg p-6 shadow-lg motion-reduce:animate-none sm:p-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <LogoMark className="size-12" />
          <p className="font-bold text-text-muted">{vi.ops.productName}</p>
          <h1 className="text-xl font-bold">{vi.ops.login.heading}</h1>
        </div>
        <LoginForm next={safeNextPath(next)} />
        <p className="text-center text-sm text-text-muted">{vi.ops.login.accountHint}</p>
      </div>
    </main>
  );
}
