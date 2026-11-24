/** Portraits d'entraînement (Unsplash, licence Unsplash). Voir public/assets/retouche/CREDITS.txt. */
export interface Portrait { id: string; label: string; author: string; source: string }

export const PORTRAITS: Portrait[] = [
  { id: 'peau-claire-texture', label: 'Peau claire, texture naturelle', author: 'Vitaly Gariev', source: 'https://unsplash.com/photos/C_y6ail9-mg' },
  { id: 'peau-mate-boucles', label: 'Peau mate, cheveux bouclés', author: 'Vitaly Gariev', source: 'https://unsplash.com/photos/Hjy45MS_s04' },
  { id: 'peau-foncee-lumiere-chaude', label: 'Peau foncée, lumière chaude', author: 'Gideon Hezekiah', source: 'https://unsplash.com/photos/6oU5SYnjfMQ' },
  { id: 'homme-peau-mate-sourire', label: 'Barbe courte, anneau au nez', author: 'Vitaly Gariev', source: 'https://unsplash.com/photos/3Tp1UKBP_v0' },
  { id: 'peau-foncee-maquillage', label: 'Peau foncée, maquillage graphique', author: 'Ben Masora', source: 'https://unsplash.com/photos/Vw1Z9vaOpUA' },
  { id: 'homme-peau-foncee-sourire', label: 'Homme, grand sourire', author: 'Melvin Ankrah', source: 'https://unsplash.com/photos/fEY925P2GlQ' },
  { id: 'peau-claire-yeux-bleus', label: 'Peau claire, yeux bleus', author: 'Vitaly Gariev', source: 'https://unsplash.com/photos/HC4CuB1bSg8' },
  { id: 'peau-foncee-beaute', label: 'Référence high-end (déjà retouchée)', author: 'Visual Creative', source: 'https://unsplash.com/photos/AyGIrKfre_0' },
]

export const portraitUrl = (id: string) => `/assets/retouche/${id}.jpg`
