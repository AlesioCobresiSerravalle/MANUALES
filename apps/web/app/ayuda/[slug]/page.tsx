import {
  AdvancedInfo,
  Breadcrumb,
  NextActions,
  QuickAnswer,
  RichText,
  SourceReference,
  TutorialHeader,
  TutorialStep,
  VerificationBlock,
  type RelatedActionProps,
} from "@selex/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { fetchContenidoBySlug, PayloadFetchError } from "@/lib/payload";
import type { RelacionPublic } from "@/lib/payload";

interface ContenidoPageProps {
  params: Promise<{ slug: string }>;
}

const RELATION_LABELS: Record<string, string> = {
  pertenece_a: "Pertenece a",
  requiere: "Requisito previo",
  relacionado: "Relacionado",
  alternativa: "Alternativa",
  concepto_asociado: "Concepto",
  problema_relacionado: "Problema relacionado",
  siguiente_accion: "Siguiente paso",
};

export async function generateMetadata({ params }: ContenidoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const contenido = await fetchContenidoBySlug(slug).catch(() => null);
  if (!contenido) return { title: "SELEX Ayuda" };
  return {
    title: `${contenido.titulo} — SELEX Ayuda`,
    description: contenido.descripcion ?? undefined,
  };
}

export default async function ContenidoPage({ params }: ContenidoPageProps) {
  const { slug } = await params;

  let contenido;
  try {
    contenido = await fetchContenidoBySlug(slug);
  } catch (error) {
    if (error instanceof PayloadFetchError) {
      return (
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            No pudimos cargar este contenido en este momento. Probá de nuevo en unos minutos.
          </div>
        </div>
      );
    }
    throw error;
  }

  if (!contenido) notFound();

  const seccion = typeof contenido.seccion === "object" ? contenido.seccion : null;
  const pantalla = typeof contenido.pantalla === "object" ? contenido.pantalla : null;

  const breadcrumbItems = [
    { label: "Explorar SELEX", href: "/#explorar-selex" },
    seccion ? { label: seccion.nombre, href: `/resultados?q=${encodeURIComponent(seccion.nombre)}` } : null,
    { label: pantalla?.nombre ?? contenido.titulo },
  ].filter((item): item is { label: string; href?: string } => Boolean(item));

  const relacionesSalientes = (contenido.relacionesSalientes?.docs ?? []) as RelacionPublic[];
  const nextActions: RelatedActionProps[] = relacionesSalientes
    .map((relacion): RelatedActionProps | null => {
      if (relacion.estado !== "activa" || typeof relacion.destino !== "object") return null;
      const destino = relacion.destino;
      return {
        label: relacion.etiqueta || destino.titulo,
        href: `/ayuda/${destino.slug}`,
        description: RELATION_LABELS[relacion.tipo],
      };
    })
    .filter((action): action is RelatedActionProps => action !== null);

  const tienePasos = Boolean(contenido.pasos && contenido.pasos.length > 0);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumb items={breadcrumbItems} />

      <div className="mt-4">
        <TutorialHeader
          titulo={contenido.titulo}
          seccion={seccion?.nombre}
          dificultad={contenido.nivelDificultad}
        />
      </div>

      {contenido.respuestaRapida && (
        <div className="mt-6">
          <QuickAnswer rutaResumida={contenido.rutaResumida} advertencia={contenido.advertenciaCritica}>
            <RichText value={contenido.respuestaRapida} />
          </QuickAnswer>
          {tienePasos && (
            <a href="#procedimiento" className="mt-3 inline-block text-sm font-medium text-blue-700 hover:underline">
              Ver pasos ↓
            </a>
          )}
        </div>
      )}

      {tienePasos && (
        <section id="procedimiento" className="mt-10 scroll-mt-20">
          <h2 className="text-lg font-semibold text-slate-900">Procedimiento</h2>

          {contenido.requisitos && contenido.requisitos.length > 0 && (
            <div className="mt-3 rounded-md bg-slate-100 px-3.5 py-3 text-sm text-slate-700">
              <p className="font-medium text-slate-800">Antes de empezar</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {contenido.requisitos.map((requisito, index) => (
                  <li key={index}>{requisito}</li>
                ))}
              </ul>
            </div>
          )}

          <ol className="mt-4">
            {contenido.pasos!.map((paso, index) => {
              const captura = typeof paso.captura === "object" && paso.captura ? paso.captura : null;
              return (
                <TutorialStep
                  key={paso.id ?? index}
                  index={index + 1}
                  titulo={paso.titulo}
                  instruccion={paso.instruccion}
                  advertencia={paso.advertencia}
                  capturaUrl={captura?.url ?? undefined}
                  capturaAlt={captura?.alt ?? undefined}
                />
              );
            })}
          </ol>
        </section>
      )}

      <div className="mt-6">
        <VerificationBlock
          resultadoEsperado={contenido.resultadoEsperado}
          comprobaciones={contenido.comprobaciones}
        />
      </div>

      {contenido.erroresFrecuentes && contenido.erroresFrecuentes.length > 0 && (
        <section className="mt-6" aria-label="¿No ocurrió?">
          <h2 className="text-sm font-semibold text-slate-900">¿No ocurrió?</h2>
          <ul className="mt-2 space-y-2">
            {contenido.erroresFrecuentes.map((error, index) => (
              <li key={error.id ?? index} className="rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm">
                <p className="font-medium text-slate-800">{error.sintoma}</p>
                <p className="text-slate-600">{error.solucion}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8">
        <AdvancedInfo
          sections={[
            { label: "Condiciones", items: contenido.condiciones ?? [] },
            { label: "Permisos", items: contenido.permisos ?? [] },
            { label: "Estados relacionados", items: contenido.estados ?? [] },
            { label: "Excepciones", items: contenido.excepciones ?? [] },
            { label: "Consecuencias", items: contenido.consecuencias ?? [] },
          ]}
        />
      </div>

      {contenido.explicacion && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold text-slate-900">En más detalle</h2>
          <div className="mt-2 text-sm leading-relaxed text-slate-700">
            <RichText value={contenido.explicacion} />
          </div>
        </section>
      )}

      <div className="mt-10 border-t border-slate-100 pt-8">
        <NextActions actions={nextActions} />
      </div>

      <div className="mt-8">
        <SourceReference
          manual={contenido.fuenteManual}
          seccionManual={contenido.seccionManual}
          versionSelex={contenido.versionSelex}
        />
      </div>
    </article>
  );
}
