import { CommonCaseCard, QuickActionCard } from "@selex/ui";
import Link from "next/link";

import { HomeSearchHero } from "@/components/home-search-hero";
import { deriveExampleQueries } from "@/lib/example-queries";
import { fetchContenidosPorTipo, fetchSecciones } from "@/lib/payload";
import type { ContenidoPublic, SeccionPublic } from "@/lib/payload";
import { visibleQuickActions } from "@/lib/quick-actions";

export const revalidate = 30;

async function settle<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [secciones, casosOperacion, casosProblema] = await Promise.all([
    settle(fetchSecciones()),
    settle(fetchContenidosPorTipo(["tutorial", "operacion_frecuente"], 6)),
    settle(fetchContenidosPorTipo(["problema_frecuente"], 6)),
  ]);

  const seccionesData: SeccionPublic[] = secciones ?? [];
  const operacionesData: ContenidoPublic[] = casosOperacion ?? [];
  const problemasData: ContenidoPublic[] = casosProblema ?? [];
  const cmsUnavailable = secciones === null && casosOperacion === null && casosProblema === null;

  const exampleQueries = deriveExampleQueries(operacionesData);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {cmsUnavailable && (
        <div role="alert" className="mb-8 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          El contenido del Centro de Ayuda no está disponible en este momento. Podés seguir usando el buscador.
        </div>
      )}

      {/* B. Buscador principal */}
      <section className="mx-auto max-w-2xl text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">¿Qué necesitás hacer?</h1>
        <div className="mt-5 text-left">
          <HomeSearchHero exampleQueries={exampleQueries} />
        </div>
      </section>

      {/* C. Accesos rápidos */}
      <section aria-label="Accesos rápidos" className="mt-14">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleQuickActions().map((action) => (
            <QuickActionCard
              key={action.title}
              title={action.title}
              description={action.description}
              icon={action.icon}
              href={`/resultados?q=${encodeURIComponent(action.query)}`}
            />
          ))}
        </div>
      </section>

      {/* D. Casos frecuentes */}
      <section id="casos-frecuentes" className="mt-14 scroll-mt-20">
        <h2 className="text-lg font-semibold text-slate-900">Casos frecuentes</h2>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium text-slate-600">Quiero hacer algo</p>
            <div className="space-y-2">
              {operacionesData.length > 0 ? (
                operacionesData.map((contenido) => (
                  <CommonCaseCard
                    key={contenido.id}
                    kind="operacion"
                    title={contenido.titulo}
                    description={contenido.descripcion ?? undefined}
                    href={`/ayuda/${contenido.slug}`}
                  />
                ))
              ) : (
                <p className="text-sm text-slate-500">Todavía no hay casos cargados en esta categoría.</p>
              )}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-slate-600">Algo salió mal</p>
            <div className="space-y-2">
              {problemasData.length > 0 ? (
                problemasData.map((contenido) => (
                  <CommonCaseCard
                    key={contenido.id}
                    kind="problema"
                    title={contenido.titulo}
                    description={contenido.descripcion ?? undefined}
                    href={`/ayuda/${contenido.slug}`}
                  />
                ))
              ) : (
                <p className="text-sm text-slate-500">Todavía no hay casos cargados en esta categoría.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* F. Explorar SELEX — data-driven desde Seccion, sin hardcodear módulos */}
      <section id="explorar-selex" className="mt-14 scroll-mt-20">
        <h2 className="text-lg font-semibold text-slate-900">Explorar SELEX</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {seccionesData.length > 0 ? (
            seccionesData.map((seccion) => (
              <QuickActionCard
                key={seccion.id}
                title={seccion.nombre}
                description={seccion.descripcion ?? undefined}
                href={`/resultados?q=${encodeURIComponent(seccion.nombre)}`}
              />
            ))
          ) : (
            <p className="text-sm text-slate-500">
              Todavía no hay secciones cargadas. Podés revisar el{" "}
              <Link href="/resultados?q=caratular" className="underline">
                caso de ejemplo
              </Link>
              .
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
