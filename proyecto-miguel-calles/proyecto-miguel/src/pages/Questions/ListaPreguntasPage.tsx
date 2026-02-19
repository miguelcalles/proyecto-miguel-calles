import { mockPreguntas } from '../../mocks/preguntas'

function ListaPreguntasPage() {

  return (
    <>
      <h1>Lista de preguntas: </h1>

      {mockPreguntas.map((p) => (
        <ul>
          <li key={p.id}>Pregunta {p.id}
            <br></br>Enunciado: {p.enunciado}
            <br></br>Categoría: {p.categoriaNombre}  
            <br></br>Tipo: {p.tipo}</li>
        </ul>
      ))}
    </>
  )
}

export default ListaPreguntasPage

