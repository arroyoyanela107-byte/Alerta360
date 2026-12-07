import type { NivelRiesgo, TipoDesastreId } from './desastres';

export type CategoriaZona = 'riesgo' | 'segura';

export type ZonaMapa = {
  id: string;
  nombre: string;
  categoria: CategoriaZona;
  tipoDesastre?: TipoDesastreId;
  nivel: NivelRiesgo;
  descripcion: string;
  lat: number;
  lng: number;
};

/**
 * Zonas iniciales de referencia para pruebas (se completarán con puntos verificados en el Sprint 3).
 */
export const ZONAS_BASE: ZonaMapa[] = [
  {
    id: 'zona-segura-1',
    nombre: 'Punto de Encuentro Central',
    categoria: 'segura',
    nivel: 'bajo',
    descripcion: 'Área abierta habilitada para resguardo ciudadano y atención básica.',
    lat: 0.3517,
    lng: -78.1223,
  },
  {
    id: 'zona-riesgo-1',
    nombre: 'Ribera Vulnerable Norte',
    categoria: 'riesgo',
    tipoDesastre: 'inundacion',
    nivel: 'alto',
    descripcion: 'Zona propensa a crecidas en temporada de lluvias intensas.',
    lat: 0.3562,
    lng: -78.1185,
  },
];

/**
 * Calcula la distancia en kilómetros entre dos coordenadas usando la fórmula de Haversine.
 */
export function distanciaKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const rad = (grados: number) => (grados * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
