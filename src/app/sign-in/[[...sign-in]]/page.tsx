import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { BackgroundGlow } from "@/components/background-glow";
import { Logo } from "@/components/logo";

export default function SignInPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] px-6 py-10 text-white lg:px-8">
      <BackgroundGlow />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[1fr_460px] lg:items-center">
          <section className="hidden lg:block">
            <Logo />
            <p className="mt-12 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
              Welcome back
            </p>
            <h1 className="mt-5 max-w-xl text-5xl font-bold tracking-tight text-white">
              Pick up where your content pipeline left off.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">
              Sign in to access saved projects, draft history, scheduled posts, and your creator dashboard.
            </p>
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
              <p className="text-sm font-semibold text-white">Your dashboard stays protected</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Clerk handles authentication while ViralFlow AI keeps the product workspace focused.
              </p>
            </div>
          </section>

          <section className="mx-auto w-full max-w-[460px]">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <Logo />
              <Link className="text-sm font-semibold text-slate-300 hover:text-white" href="/">
                Home
              </Link>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-4 shadow-2xl backdrop-blur-2xl">
              <div className="mb-5 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] p-4">
                <p className="text-sm font-semibold text-cyan-100">Continue to dashboard</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Sign in to manage your projects and generated drafts.
                </p>
              </div>
              <SignIn
                routing="path"
                path="/sign-in"
                signUpUrl="/sign-up"
                fallbackRedirectUrl="/dashboard"
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
