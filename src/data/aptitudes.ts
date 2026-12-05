const APTITUDES_POR_NIVEL: Record<string, string[]> = {
	Escolar:    ["Fuerza / Resistencia", "Fuerza Explosiva", "Velocidad"],
	Base:       ["Agilidad", "Flexibilidad", "Fuerza / Resistencia", "Fuerza Explosiva", "Resistencia", "Velocidad"],
	Intermedio: ["Agilidad", "Flexibilidad", "Fuerza / Resistencia", "Fuerza Explosiva", "Resistencia", "Velocidad"],
	Avanzado:   ["Agilidad", "Flexibilidad", "Fuerza / Resistencia", "Fuerza Explosiva", "Resistencia", "Velocidad"],
};

export const getAptitudesPorNivel = (nivel: string): string[] =>
	APTITUDES_POR_NIVEL[nivel] ?? APTITUDES_POR_NIVEL.Base;

const APTITUD_DISPLAY_MAP: Record<string, string> = {
	"Calidad del Patrones de Movimiento": "Calidad de Movimiento",
};

export const normalizeAptitudName = (nombre: string): string =>
	APTITUD_DISPLAY_MAP[nombre] ?? nombre;
