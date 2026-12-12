import { productSlugs } from '../gloss/catalogue.js'

export const projects = [
  {
    id: 'detail',
    name: 'DetailLab',
    path: '/demos/detail-lab',
    type: 'Automobilių priežiūra',
    summary:
      'Nuo rankinio plovimo iki lako korekcijos. Paslaugos, darbų eiga ir orientacinės kainos.',
  },
  {
    id: 'gloss',
    name: 'Gloss Hair',
    path: '/demos/gloss-hair',
    type: 'Elektroninė prekyba',
    summary:
      'Plaukų priežiūros katalogas su paieška, kategorijomis ir atskiru kiekvienos priemonės puslapiu.',
  },
]

export function resolveRoute(input) {
  const path = '/' + input.replace(/^\/+|\/+$/g, '')
  if (path === '/') return { id: 'home', title: 'PIESHIU.LT' }
  if (path === '/atlikti-darbai') return { id: 'work', title: 'Atlikti darbai' }
  const project = projects.find((p) => p.path === path)
  if (project) return { id: project.id, title: project.name }
  const slug = path.match(/^\/demos\/gloss-hair\/preke\/([a-z0-9-]+)$/)?.[1]
  if (productSlugs.includes(slug))
    return { id: 'product', slug, title: 'Gloss Hair' }
  return { id: 'missing', title: 'Puslapis nerastas' }
}
