import Reveal from "@/components/Reveal";
import ReviewsCarousel from "@/components/ReviewsCarousel";

export default function Reviews() {
  return (
    <section id="reviews" className="relative scroll-mt-20 overflow-hidden bg-mist py-24 text-brand-950 lg:py-32">
      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What Traders Say
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
              What Traders Say About Syntek AI
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14">
            <ReviewsCarousel />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
