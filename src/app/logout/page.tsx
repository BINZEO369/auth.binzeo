import type { Metadata } from "next";
import LogoutAction from "@/components/public/LogoutAction";

export const metadata: Metadata = {
  title: "Sign out | BINZEO",
  description: "End your BINZEO account session.",
  robots: { index: false, follow: false },
};

export default function LogoutPage() {
  return (
    <main className="relative flex-1 overflow-hidden bg-[#f7f7f5]">
      <div className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
          BINZEO account
        </p>
        <h1 className="text-5xl font-semibold tracking-[-0.06em] text-black sm:text-7xl">
          Sign out
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-black/60 sm:text-lg">
          Choose the button below to end your current session. Opening this page alone does not
          sign you out.
        </p>
        <LogoutAction />
      </div>
    </main>
  );
}
