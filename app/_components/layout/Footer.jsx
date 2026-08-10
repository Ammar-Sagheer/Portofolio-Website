import { siteConfig } from "@/app/_lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-sm text-ink-400 sm:flex-row sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.name}. Built with Next.js, GSAP &amp; Framer Motion.
        </p>
        <div className="flex gap-6">
          <a href={siteConfig.github} className="transition-colors hover:text-ink-50">
            GitHub
          </a>
          <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-ink-50">
            Email
          </a>
          <a href="#top" className="transition-colors hover:text-ink-50">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
