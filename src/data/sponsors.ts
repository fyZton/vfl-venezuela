import { SponsorItem } from '../types/vfl';

export const SPONSORS: SponsorItem[] = [
  {
    id: 'goliiive',
    name: 'GOLIIIVE',
    category: 'Boletería Oficial',
    description: 'Plataforma digital autorizada para la compra de entradas de todas las jornadas VFL.',
    url: 'https://www.goliiive.com/liga-de-freestyle-venezuela',
    tier: 'principal',
  },
  {
    id: 'jagi-caps',
    name: 'JAGI CAPS',
    category: 'Streetwear & Punto Físico',
    description: 'Indumentaria urbana oficial y sucursales habilitadas para venta física de boletos.',
    tier: 'principal',
  },
  {
    id: 'get-down',
    name: 'GET DOWN PRODUCCIONES',
    category: 'Producción de Eventos',
    description: 'Aliado de producción escénica, logística y sonido en vivo de la gira nacional.',
    tier: 'aliado',
  },
  {
    id: 'prestige-films',
    name: 'PRESTIGE MARKETING FILMS',
    category: 'Audiovisual & Broadcast',
    description: 'Realización audiovisual, cámaras en vivo y contenido oficial de la temporada.',
    tier: 'aliado',
  },
];

export const FORMAT_ROUNDS = [
  {
    code: '01',
    name: 'Easy / Hard Mode',
    desc: 'Estímulos de palabras cada 10 y 5 segundos para medir reflejos y vocabulario.',
  },
  {
    code: '02',
    name: 'Temáticas & Personajes',
    desc: 'Rondas conceptuales que premian coherencia, narrativa y creatividad sobre el beat.',
  },
  {
    code: '03',
    name: 'Minutos Libres',
    desc: 'Ida y vuelta de sangre pura con ataque y respuesta directa frente al rival.',
  },
  {
    code: '04',
    name: 'Deluxe 4x4',
    desc: 'Cierre de alta tensión a capela y sobre instrumental decisiva para el veredicto.',
  },
];
