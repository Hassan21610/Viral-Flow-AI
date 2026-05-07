import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ui } from "@clerk/ui";
import { dark, shadesOfPurple } from "@clerk/ui/themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "ViralFlow AI",
  description: "AI-ready SaaS for repurposing videos, podcasts, transcripts, and notes into platform-ready content.",
  openGraph: {
    title: "ViralFlow AI",
    description: "AI-ready SaaS for repurposing videos, podcasts, transcripts, and notes into platform-ready content.",
    siteName: "ViralFlow AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ViralFlow AI",
    description: "AI-ready SaaS for repurposing videos, podcasts, transcripts, and notes into platform-ready content.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      ui={ui}
      appearance={{
        theme: [dark, shadesOfPurple],
        variables: {
          colorBackground: "#080816",
          colorInput: "#f8fafc",
          colorInputForeground: "#0f172a",
          colorPrimary: "#d946ef",
          colorForeground: "#ffffff",
          colorMutedForeground: "#94a3b8",
          colorNeutral: "#94a3b8",
          colorDanger: "#fb7185",
          borderRadius: "1rem",
        },
        elements: {
          cardBox: "shadow-2xl w-full",
          card: "border border-white/10 bg-[#080816] text-white backdrop-blur-2xl",
          formButtonPrimary:
            "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-orange-400 hover:brightness-110",
          formFieldInput: "bg-[#f8fafc] text-slate-950 placeholder:text-slate-500",
          formFieldLabel: "text-white",
          footerActionLink: "text-fuchsia-300 hover:text-fuchsia-200",
          headerSubtitle: "text-slate-400",
          headerTitle: "text-white",
          socialButtonsBlockButton: "border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]",
          userButtonPopoverCard: "border border-white/10 bg-[#080816] text-white shadow-2xl",
          userPreviewMainIdentifier: "text-white",
          userPreviewSecondaryIdentifier: "text-slate-400",
          userButtonPopoverActionButton: "text-white hover:bg-white/[0.08]",
          userButtonPopoverActionButtonText: "text-white",
          userButtonPopoverFooter: "hidden",
          userProfileRoot: "bg-[#080816] text-white",
          navbar: "bg-[#080816] text-white",
          navbarButton: "text-slate-300 hover:bg-white/[0.08] hover:text-white",
          navbarButtonIcon: "text-slate-300",
          pageScrollBox: "bg-[#080816] text-white",
          profileSectionTitle: "text-white",
          profileSectionContent: "text-slate-300",
          profileSectionItem: "border-white/10 bg-white/[0.04]",
          profileSectionItemLabel: "text-white",
          profileSectionItemValue: "text-slate-400",
        },
      }}
      localization={{
        signIn: {
          start: {
            title: "Sign in to ViralFlow AI",
            titleCombined: "Sign in to ViralFlow AI",
            subtitle: "Welcome back. Continue to your creator dashboard.",
            subtitleCombined: "Welcome back. Continue to your creator dashboard.",
          },
        },
        signUp: {
          start: {
            title: "Create your ViralFlow AI account",
            titleCombined: "Create your ViralFlow AI account",
            subtitle: "Start turning one source into a full content week.",
            subtitleCombined: "Start turning one source into a full content week.",
          },
        },
      }}
    >
      <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
        <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
      </html>
    </ClerkProvider>
  );
}
