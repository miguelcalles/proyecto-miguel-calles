export type PreguntaType = 'VF' | 'UNICA' | 'MULTIPLE' | null

export type PreguntaListItem = {
  id: number
  enunciado: string
  tipo: PreguntaType
  categoriaNombre: string
}

export type PreguntaListItemForm = {
  enunciado: string
  tipo: PreguntaType
  categoriaNombre: string
}

export const mockPreguntas: PreguntaListItem[] = [
  { id: 1, enunciado: 'Spring Boot es un framework de Java.', tipo: 'VF', categoriaNombre: 'Spring' },
  { id: 2, enunciado: '¿Qué puerto usa HTTP por defecto?', tipo: 'UNICA', categoriaNombre: 'Redes' },
  { id: 3, enunciado: 'Selecciona tipos de bases de datos NoSQL.', tipo: 'MULTIPLE', categoriaNombre: 'Bases de datos' },
]
