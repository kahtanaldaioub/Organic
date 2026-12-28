import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

export default function NotFound({
  title = "Page not found",
  description = "That page doesn't exist or may have moved. Let's get you back to the marketplace.",
}) {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-50 px-6 py-16">
      <div className="max-w-lg text-center">
        <SearchX aria-hidden="true" className="mx-auto h-16 w-16 text-green-700" />
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-green-700">
          Error 404
        </p>
        <h1 className="mt-2 text-4xl font-extrabold text-gray-800">
          {title}
        </h1>
        <p className="mt-4 text-gray-600">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Go home
          </Link>
          <Link
            to="/products"
            className="rounded-xl border border-green-700 px-5 py-3 font-semibold text-green-800 transition hover:bg-green-50"
          >
            Browse products
          </Link>
        </div>
      </div>
    </section>
  );
}
