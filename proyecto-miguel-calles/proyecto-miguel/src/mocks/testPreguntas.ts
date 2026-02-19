export type TestPreguntaBase = {
  id: number
  enunciado: string
  categoriaNombre: string
}

export type TestPreguntaVF = TestPreguntaBase & {
  tipo: 'VF'
  correcta: boolean
}

export type TestQuestionUnica = TestPreguntaBase & {
  tipo: 'UNICA'
  opciones: string[]
  correctaIndex: number
}

export type TestPreguntaMultiple = TestPreguntaBase & {
  tipo: 'MULTIPLE'
  opciones: string[]
  correctasIndex: number[]
}

export type TestPregunta = TestPreguntaVF | TestQuestionUnica | TestPreguntaMultiple

export const mockTestQuestions: TestPregunta[] = [
  {
    id: 101,
    tipo: 'VF',
    enunciado: 'Una clave primaria puede repetirse en una tabla.',
    categoriaNombre: 'Bases de datos',
    correcta: false,
  },
  {
    id: 102,
    tipo: 'UNICA',
    enunciado: '¿Qué significa JVM?',
    categoriaNombre: 'Java',
    opciones: ['Java Virtual Machine', 'Java Visual Mode', 'Just Vector Memory', 'Joint Virtual Method'],
    correctaIndex: 0,
  },
  {
    id: 103,
    tipo: 'MULTIPLE',
    enunciado: '¿Cuáles son colecciones en Java?',
    categoriaNombre: 'Java',
    opciones: ['ArrayList', 'HashMap', 'String', 'LocalDate'],
    correctasIndex: [0, 1],
  },
]
