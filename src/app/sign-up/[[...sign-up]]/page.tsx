import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { BackgroundGlow } from "@/components/background-glow";
import { Logo } from "@/components/logo";

export default function SignUpPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] px-6 py-10 text-white lg:px-8">
      <BackgroundGlow />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[1fr_460px] lg:items-center">
          <section className="hidden lg:block">
            <Logo />
            <p className="mt-12 text-sm font-semibold uppercase tracking-[0.24em] text-fuchsia-200">
              Creator workspace
            </p>
            <h1 className="mt-5 max-w-xl text-5xl font-bold tracking-tight text-white">
              Create your content repurposing command center.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">
              Sign up to protect your dashboard, save project drafts, and build a repeatable workflow for every platform.
            </p>
            <div className="mt-8 grid max-w-lg gap-3 sm:grid-cols-3">
              {["Protected dashboard", "Saved drafts", "Platform outputs"].map((item) => (
                <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm font-medium text-slate-200" key={item}>
                  {item}
                </div>
              ))}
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
              <div className="mb-5 rounded-2xl border border-fuchsia-300/15 bg-fuchsia-300/[0.06] p-4">
                <p className="text-sm font-semibold text-fuchsia-100">Start free</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Create your ViralFlow AI account and continue to the dashboard.
                </p>
              </div>
              <SignUp
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
                fallbackRedirectUrl="/dashboard"
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
