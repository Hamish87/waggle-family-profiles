import Image from "next/image";
import Link from "next/link";

export function LandingHero() {
  return (
    <section className="grid gap-10 lg:grid-cols-2 items-center">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Image src="/icon.svg" alt="Waggle icon" width={40} height={40} className="rounded-md shadow-sm" />
          <span className="text-sm font-semibold text-primary">Waggle · AI Family OS</span>
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-balance">Run your family like your favorite product team.</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Centralize chores, rewards, meals, and memories in one place. Waggle keeps parents and kids aligned with automation, reminders, and a touch of magic.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/tasks"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
          >
            View Tasks Demo
          </Link>
          <Link
            href="#"
            className="inline-flex items-center justify-center rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Explore product vision
          </Link>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            No setup — UI only
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Supabase ready when you are
          </span>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/5 via-background to-secondary/20 p-6 shadow-lg">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(255,226,163,0.25),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(125,211,252,0.2),transparent_25%)]" />
        <div className="relative flex flex-col gap-6">
          <div className="flex items-center justify-between rounded-xl border bg-card/90 px-4 py-3 shadow-sm">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Today&apos;s focus</p>
              <p className="text-base font-semibold">Automated task triage</p>
            </div>
            <span className="rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-semibold">UI only</span>
          </div>
          <Image
            src="/waggle-logo.jpeg"
            alt="Waggle preview"
            width={900}
            height={640}
            className="rounded-xl border shadow-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}

