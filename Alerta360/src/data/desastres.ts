import { COLORES } from '@/constants/theme';

export type TipoDesastreId = 'inundacion' | 'terremoto' | 'incendio' | 'deslizamiento';

export type NivelRiesgo = 'bajo' | 'medio' | 'alto';

export type Desastre = {
  id: TipoDesastreId;
  nombre: string;
  icono: string;
  color: string;
  resumen: string;
  antes: string[];
  durante: string[];
  despues: string[];
};

export const DESASTRES: Desastre[] = [
  {
    id: 'inundacion',
    nombre: 'Inundación',
    icono: 'water',
    color: COLORES.azul,
    resumen: 'Desbordamiento de ríos, lluvias intensas o acumulación de agua en zonas bajas.',
    antes: [
      'Identifica rutas de evacuación y zonas altas seguras cerca de tu hogar.',
      'Guarda documentos importantes en bolsas impermeables.',
    ],
    durante: [
      'Evita cruzar ríos, quebradas o calles con corriente de agua.',
      'Desconecta la energía eléctrica si el agua ingresa a la vivienda.',
    ],
    despues: [
      'No regreses a casa hasta que las autoridades confirmen que es seguro.',
      'Hierve o desinfecta el agua antes de consumirla.',
    ],
  },
  {
    id: 'terremoto',
    nombre: 'Terremoto',
    icono: 'pulse',
    color: COLORES.naranja,
    resumen: 'Movimiento sísmico repentino que puede afectar estructuras y servicios básicos.',
    antes: [
      'Asegura muebles altos y define un punto de encuentro familiar.',
      'Prepara una mochila de emergencia con agua, linterna y botiquín.',
    ],
    durante: [
      'Agáchate, cúbrete bajo una mesa firme y sujétate hasta que pase el sismo.',
      'Aléjate de ventanas, vidrios y objetos que puedan caer.',
    ],
    despues: [
      'Usa las escaleras (nunca ascensores) al evacuar.',
      'Revisa posibles fugas de gas y mantente atento a réplicas.',
    ],
  },
  {
    id: 'incendio',
    nombre: 'Incendio',
    icono: 'flame',
    color: COLORES.rojo,
    resumen: 'Fuego forestal o estructural que genera humo tóxico y rápida propagación.',
    antes: [
      'Mantén despejadas las salidas y revisa instalaciones eléctricas y de gas.',
      'Ten a la mano el número local de bomberos y un extintor vigente.',
    ],
    durante: [
      'Si hay humo, desplázate agachado cubriendo nariz y boca con un paño húmedo.',
      'Evacúa de inmediato sin volver por pertenencias.',
    ],
    despues: [
      'No ingreses al área afectada hasta recibir autorización de bomberos.',
      'Reporta focos secundarios o brasas activas.',
    ],
  },
  {
    id: 'deslizamiento',
    nombre: 'Deslizamiento',
    icono: 'warning',
    color: COLORES.naranja,
    resumen: 'Desprendimiento de tierra, rocas o lodo en laderas y taludes inestables.',
    antes: [
      'Observa grietas en el suelo, inclinación de árboles o muros abombados.',
      'Mantén limpios los canales de drenaje y cunetas.',
    ],
    durante: [
      'Evacúa rápidamente hacia un terreno estable alejado de la pendiente.',
      'Aléjate de cauces de quebradas por posibles flujos de lodo.',
    ],
    despues: [
      'Mantente fuera de la zona afectada por riesgo de nuevos desprendimientos.',
      'Informa a las autoridades sobre postes caídos o vías bloqueadas.',
    ],
  },
];
