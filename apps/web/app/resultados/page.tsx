import { QuickAnswer, RichText } from "@selex/ui";
import Link from "next/link";

import { fetchContenidoBySlug } from "@/lib/payload";
import { search, SearchUnavailableError } from "@/lib/search";

export const metadata = {
  title: "Resultados de búsqueda — SELEX Ayuda",
};

interface ResultadosPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function ResultadosPage({ searchParams }: ResultadosPageProps) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  if (!query) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="text-xl font-semibold text-slate-900">Resultados de búsqueda</h1>
        <p className="mt-2 text-slate-600">Escribí qué necesitás hacer en el buscador de arriba.</p>
      </div>
    );
  }

  let unavailable = false;
  let hits: Awaited<ReturnType<typeof search>>["hits"] = [];

  try {
    const result = await search(query, 8);
    hits = result.hits;
  } catch (error) {
    unavailable = error instanceof SearchUnavailableError;
  }

  const [topHit, ...alternativeHits] = hits;
  const topContenido = topHit ? await fetchContenidoBySlug(topHit.slug).catch(() => null) : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm text-slate-500">Resultados para</p>
      <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">“{query}”</h1>

      {unavailable && (
        <div role="alert" className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          El buscador no está disponible en este momento. Probá de nuevo en unos minutos.
        </div>
      )}

      {!unavailable && hits.length === 0 && (
        <div className="mt-8">
          <p className="text-slate-600">No encontramos una respuesta exacta para “{query}”.</p>
          <p className="mt-4 text-sm text-slate-500">Explorar:</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Link href="/#explorar-selex" className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50">
              Explorar SELEX
            </Link>
            <Link href="/#casos-frecuentes" className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50">
              Casos frecuentes
            </Link>
          </div>
        </div>
      )}

      {topHit && (
        <div className="mt-8 space-y-8">
          <section>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Resultado más probable</p>
            <Link
              href={`/ayuda/${topHit.slug}`}
              className="block rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <p className="text-lg font-semibold text-slate-900">{topHit.titulo}</p>
              {topHit.seccion && <p className="text-sm text-slate-500">{topHit.seccion}</p>}
            </Link>

            {topContenido?.respuestaRapida && (
              <div className="mt-3">
                <QuickAnswer rutaResumida={topContenido.rutaResumida} advertencia={topContenido.advertenciaCritica}>
                  <RichText value={topContenido.respuestaRapida} />
                </QuickAnswer>
                <Link
                  href={`/ayuda/${topHit.slug}`}
                  className="mt-3 inline-block text-sm font-medium text-blue-700 hover:underline"
                >
                  Ver pasos →
                </Link>
              </div>
            )}
          </section>

          {alternativeHits.length > 0 && (
            <section>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Otros resultados</p>
              <ul className="space-y-2">
                {alternativeHits.map((hit) => (
                  <li key={hit.id}>
                    <Link
                      href={`/ayuda/${hit.slug}`}
                      className="block rounded-md border border-slate-200 bg-white px-4 py-3 text-sm transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <span className="font-medium text-slate-900">{hit.titulo}</span>
                      {hit.seccion && <span className="ml-2 text-slate-500">{hit.seccion}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
