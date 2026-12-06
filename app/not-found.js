import { ArrowLeft } from "@phosphor-icons/react/ssr";
import AnimatedButton from "@/components/ui/AnimatedButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-5 py-20">
      <div className="max-w-lg text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">
          404 / Not Found
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-text sm:text-5xl">
          Page not found.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          The page or project route you requested doesn&apos;t exist or may have
          moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <AnimatedButton href="/" variant="primary">
            <ArrowLeft size={16} weight="bold" />
            <span>Back Home</span>
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
