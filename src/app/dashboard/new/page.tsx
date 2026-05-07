import { getUserGenerationSettings } from "@/lib/actions/settings";
import { CreateContentForm } from "@/components/create-content-form";

export default async function NewContentPage() {
  const settings = await getUserGenerationSettings();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-200">New content</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">Create platform-ready drafts</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Add a source, choose the formats you want, and prepare a project workspace for generated content.
        </p>
      </div>
      <CreateContentForm settings={settings} />
    </div>
  );
}
