
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative min-h-[650px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/75" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-6xl px-6 text-center text-white">

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
          Shorten Links. <span className="text-orange-400">Amplify</span>
          <br className="hidden sm:block" /> Your Reach.
        </h1>

        <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-300">
          Create short, powerful links and manage all your URLs in one place.
          Simplify sharing with SHRINK.
        </p>

        {/* URL Input */}
        <form className="mt-12 mx-auto flex w-full max-w-3xl flex-col sm:flex-row gap-2 rounded-lg bg-white p-2 shadow-2xl">

          <input
            type="url"
            placeholder="Paste a link to shorten it"
            className="h-14 min-w-0 flex-1 rounded-md px-5 text-base text-gray-900 outline-none placeholder:text-gray-400"
          />

          <Button
            type="submit"
            className="h-10 md:h-14 rounded-md bg-orange-500 px-10 text-base font-semibold text-white hover:bg-orange-600"
          >
            Shorten
          </Button>

        </form>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">

          <Button
            variant="outline"
            className="h-12 border-white/70 bg-transparent px-8 text-white hover:bg-white hover:text-black"
          >
            Get Started for Free
          </Button>

          <a
            href="#features"
            className="text-gray-200 transition-colors hover:text-orange-400"
          >
            Explore Features →
          </a>

        </div>
      </div>
    </section>
  );
}
