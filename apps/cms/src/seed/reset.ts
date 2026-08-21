/**
 * Borra únicamente los registros marcados con `demo: true` por el seed
 * (pnpm seed). No toca contenido editorial real. Útil para recrear el
 * vertical slice desde cero: `pnpm seed:reset && pnpm seed`.
 */
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../payload.config'

const DEMO_COLLECTIONS = [
  'relaciones',
  'hotspots',
  'simulaciones',
  'contenidos',
  'pantallas',
  'secciones',
] as const

async function run() {
  const payload = await getPayload({ config })

  for (const collection of DEMO_COLLECTIONS) {
    const { docs } = await payload.find({
      collection,
      where: { demo: { equals: true } },
      limit: 1000,
      depth: 0,
    })
    for (const doc of docs) {
      await payload.delete({ collection, id: doc.id })
    }
    console.log(`  - ${collection}: ${docs.length} registro(s) demo eliminado(s)`)
  }

  console.log('\n✓ Reset completo.\n')
  process.exit(0)
}

run().catch((err) => {
  console.error('Reset falló:', err)
  process.exit(1)
})
