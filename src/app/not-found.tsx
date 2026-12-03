import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-ink">
      <div className="container-x relative text-center">
        <p className="text-[100px] font-extrabold leading-none text-outline-signal sm:text-[160px]">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/60">
          The page you're looking for moved, changed, or never existed. Your trading journey can still start right
          here.
        </p>
        <Link href="/" className="btn-signal mt-8">
          Back To Home
        </Link>
      </div>
    </section>
  );
}
