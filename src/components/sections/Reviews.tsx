import Reveal from "@/components/Reveal";
import ReviewsCarousel from "@/components/ReviewsCarousel";

export default function Reviews() {
  return (
    <section id="reviews" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-ink py-24 lg:py-32">
      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-signal">
              <span className="h-px w-8 bg-brand-600" />
              What Traders Say
              <span className="h-px w-8 bg-brand-600" />
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              What Traders Say About Syntek AI
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="chip-card relative mx-auto mt-14 max-w-4xl overflow-hidden px-6 py-12 sm:px-14 sm:py-16">
            <div className="pcb-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <ReviewsCarousel />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
