import type { ReactNode } from "react";
import { Network } from "lucide-react";

export function AuthShell({ children }: { children: ReactNode }) {
  return <main className="grid min-h-screen lg:grid-cols-[48%_52%]">
    <aside className="hidden flex-col justify-between bg-[#31081F] p-12 text-white lg:flex xl:p-16">
      <div className="flex items-center gap-3 text-xl font-semibold"><Network aria-hidden="true" size={32} />HarEvent Internal</div>
      <div className="space-y-6"><p className="text-sm uppercase tracking-widest text-[#DCE0D9]">Internal management software</p><h1 className="text-4xl font-bold leading-tight xl:text-5xl">Manage referrals. Track commissions.</h1><p className="max-w-md leading-relaxed text-[#DCE0D9]">A centralized workspace for authorized HarEvent employees to manage influencer records, vendor attribution, income and payouts.</p></div>
      <p className="text-sm text-[#DCE0D9]">© {new Date().getFullYear()} HarEvent Internal</p>
    </aside>
    <section className="flex min-w-0 items-center justify-center bg-[#DCE0D9] p-5 sm:p-10">
      <div className="w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-lg sm:p-10">
        <p className="mb-6 flex items-center gap-2 font-semibold text-[#31081F] lg:hidden"><Network aria-hidden="true" />HarEvent Internal</p>
        {children}
      </div>
    </section>
  </main>;
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} role="alert" className="mt-1 text-sm text-[#6B0F1A]">{message}</p> : null;
}
