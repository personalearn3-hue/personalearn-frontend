import { useRef, useState } from "react";
import { Building2, Check, ImagePlus } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";

const PLANS = [
  { id: "starter", name: "Starter", price: "₦0", per: "free", blurb: "Up to 50 students, 2 teachers.", highlight: false },
  { id: "school", name: "School", price: "₦120k", per: "/term", blurb: "Up to 500 students, unlimited teachers, analytics.", highlight: true },
  { id: "district", name: "District", price: "Custom", per: "", blurb: "Multi-school, SSO, dedicated support.", highlight: false },
] as const;

export function SchoolOnboarding() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [logo, setLogo] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [plan, setPlan] = useState<string>("school");
  const [saved, setSaved] = useState(false);

  function onPickLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setLogo(URL.createObjectURL(file));
  }

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto">
      <PageHeader title="School onboarding" subtitle="Set up your institution profile and subscription." />

      <div className="space-y-6">
        {/* Institution */}
        <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Institution</h2>
          <div className="flex items-center gap-5">
            <button
              onClick={() => fileRef.current?.click()}
              className="h-20 w-20 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:border-orange-300 overflow-hidden shrink-0"
              aria-label="Upload logo"
            >
              {logo ? (
                <img src={logo} alt="" className="h-full w-full object-cover" />
              ) : (
                <ImagePlus className="h-6 w-6" />
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={onPickLogo} className="hidden" />
            <div className="flex-1">
              <label className="block text-xs text-gray-500 mb-1">Institution name</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Lagos Grammar School"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-500/20 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Subscription plan */}
        <section>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Subscription plan</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {PLANS.map((p) => {
              const active = plan === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setPlan(p.id)}
                  className={`text-left rounded-2xl border p-5 transition-all ${
                    active
                      ? "border-orange-400 ring-2 ring-orange-100 dark:ring-orange-500/20 bg-white dark:bg-gray-900"
                      : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-orange-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-gray-900 dark:text-white">{p.name}</p>
                    {p.highlight && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-orange-600 to-pink-600 text-white">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {p.price}
                    <span className="text-xs font-normal text-gray-500"> {p.per}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-2">{p.blurb}</p>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex justify-end">
          <button
            onClick={save}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 text-white text-sm font-medium hover:shadow-md"
          >
            {saved ? (
              <>
                <Check className="h-4 w-4" /> Saved
              </>
            ) : (
              "Save & continue"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
