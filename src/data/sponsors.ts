import { SponsorItem } from '../types/vfl';
import { VFL_CHANNEL_METRICS } from './jornadas';

export const SPONSORS: SponsorItem[] = [
  {
    id: 'goliiive',
    name: 'GOLIIIVE',
    category: 'Boletería Digital Oficial',
    description: 'Venta online autorizada de entradas (Pago Móvil, tarjeta y divisas).',
    url: 'https://www.goliiive.com/liga-de-freestyle-venezuela',
    group: 'comercial',
  },
  {
    id: 'jagi-caps',
    name: 'JAGI CAPS',
    category: 'Streetwear & Puntos Físicos',
    description: 'Indumentaria oficial y boletería presencial en sucursales de Caracas y sedes de gira.',
    group: 'comercial',
  },
  {
    id: 'get-down',
    name: 'GET DOWN PRODUCCIONES',
    category: 'Producción y Sonido en Vivo',
    description: 'Montaje escénico, logística y sonido profesional de la gira nacional.',
    group: 'produccion',
  },
  {
    id: 'prestige-films',
    name: 'PRESTIGE MARKETING FILMS',
    category: 'Broadcast y Realización',
    description: 'Cámaras en vivo, dirección audiovisual y contenido oficial de la temporada.',
    group: 'produccion',
  },
];

export const FORMAT_ROUNDS = [
  {
    num: '01',
    name: 'Easy / Hard Mode',
    desc: 'Palabras aleatorias cada 10 y 5 segundos para medir reflejos, métricas y vocabulario.',
  },
  {
    num: '02',
    name: 'Temáticas y Personajes',
    desc: 'Rondas conceptuales que premian coherencia, narrativa y creatividad sobre el beat.',
  },
  {
    num: '03',
    name: 'Minutos Libres',
    desc: 'Sangre pura de ida y vuelta con ataque y respuesta directa frente al rival.',
  },
  {
    num: '04',
    name: 'Deluxe 4x4',
    desc: 'Cierre a capela y sobre instrumental decisiva para definir el veredicto del jurado.',
  },
];

export const SPONSOR_KPIS = [
  { value: VFL_CHANNEL_METRICS.totalViewsLabel, label: 'Vistas acumuladas en YouTube' },
  { value: `${VFL_CHANNEL_METRICS.subscribersLabel}+`, label: 'Suscriptores orgánicos' },
  { value: '436K+', label: 'Récord en una batalla T2' },
  { value: '4 Jornadas', label: 'Disputadas en Temporada 2' },
];

export const SPONSOR_INVENTORY = [
  'Main Sponsor de la Temporada 2 (presencia en tarima, streaming y portada)',
  'Naming de la Tabla Oficial ("Clasificación presentada por...")',
  'Premio MVP de la Jornada (mención en vivo + redes + web)',
  'Activaciones de marca y stands en recintos presenciales',
];
