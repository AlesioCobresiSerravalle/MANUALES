import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">No encontramos este contenido</h1>
      <p className="mt-2 text-slate-600">
        Puede que el contenido haya cambiado de dirección o todavía no esté publicado.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link
          href="/"
          className="rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Volver al inicio
        </Link>
        <Link
          href="/#explorar-selex"
          className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Explorar SELEX
        </Link>
      </div>
    </div>
  );
}
