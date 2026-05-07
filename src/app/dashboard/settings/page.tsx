import { getUserGenerationSettings } from "@/lib/actions/settings";
import { GenerationSettingsForm } from "@/components/generation-settings-form";
import { GlassCard, GradientCard, GradientCardInner } from "@/components/ui/card";

export default async function SettingsPage() {
  const settings = await getUserGenerationSettings();
  const isUsingLocalDefaults = settings.id === "local-default-generation-settings";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-200">Settings</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">Workspace settings</h1>
        <p className="mt-3 max-w-2xl text-slate-300">Polish your brand voice, publishing preferences, and integration placeholders.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <GradientCard>
          <GradientCardInner className="p-6">
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-violet-400 via-fuchsia-400 to-orange-300 text-xl font-black text-[#050510]">
              VF
            </div>
            <h2 className="mt-5 text-2xl font-black text-white">Creator Studio</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Primary workspace for ViralFlow AI demos and creator content runs.</p>
            <div className="mt-6 space-y-3">
              {[
                "Plan: Creator",
                `Tone: ${settings.tone}`,
                `Default length: ${settings.output_length}`,
              ].map((item) => (
                <p className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm font-semibold text-slate-300" key={item}>
                  {item}
                </p>
              ))}
            </div>
          </GradientCardInner>
        </GradientCard>

        <div className="space-y-6">
          {isUsingLocalDefaults ? (
            <GlassCard className="border-amber-300/20 bg-amber-300/10 p-5">
              <p className="text-sm font-bold text-amber-100">Supabase settings table is not created yet.</p>
              <p className="mt-2 text-sm leading-6 text-amber-50/80">
                ViralFlow AI is using default generation settings for now. Run the user_generation_settings SQL in Supabase to save custom brand voice settings.
              </p>
            </GlassCard>
          ) : null}

          <GlassCard className="p-6">
            <GenerationSettingsForm settings={settings} />
          </GlassCard>

          <div className="grid gap-6 lg:grid-cols-2">
            <GlassCard className="p-6">
              <h2 className="text-xl font-black text-white">API integrations</h2>
              <div className="mt-5 space-y-3">
                {["YouTube transcript", "OpenAI model", "File upload storage"].map((item) => (
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={item}>
                    <span className="text-sm font-semibold text-slate-200">{item}</span>
                    <span className="rounded-full bg-amber-300/10 px-3 py-1 text-xs font-bold text-amber-100">Soon</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h2 className="text-xl font-black text-white">Buffer connection</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">Placeholder for scheduling integration and connected social channels.</p>
              <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-sm font-semibold text-cyan-100">
                Not connected
              </div>
            </GlassCard>
          </div>

          <GlassCard className="p-6">
            <h2 className="text-xl font-black text-white">Theme settings</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {["Violet Pulse", "Cyan Focus", "Amber Launch"].map((theme) => (
                <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={theme}>
                  <div className="h-10 rounded-xl bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300" />
                  <p className="mt-3 text-sm font-bold text-white">{theme}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
