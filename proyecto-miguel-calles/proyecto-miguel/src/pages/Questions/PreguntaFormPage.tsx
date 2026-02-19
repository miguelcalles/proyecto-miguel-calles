import { useState, type FormEvent } from "react"
import type { PreguntaListItem, PreguntaListItemForm, PreguntaType } from "../../mocks/preguntas"
import axios from "axios"

function PreguntaFormPage() {

  const BASE_URL = ''
  const [preguntas, setPreguntas] = useState<PreguntaListItem[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<PreguntaListItemForm>({
    categoriaNombre: '',
    enunciado: '',
    tipo: null
    })

  const createPregunta = async (datos: PreguntaListItemForm) => {
    if (formData.enunciado.trim() === '' || formData.categoriaNombre.trim() === '') {
      alert('Asegurate de rellenar todos los campos!')
      return
    }
    setError(null)
    setLoading(true)
    try {
    const response = await axios.post<PreguntaListItem>(BASE_URL, datos)
    setPreguntas([...preguntas, response.data])
    } catch (error) {
    console.error(error)
    setError('No se ha podido crear la pregunta')
    } finally {
    setLoading(false)
    }
  }

 const handleSubmit = (e: FormEvent) => {
  e.preventDefault()
  if (!formData.tipo) {
  setError('Debes seleccionar un tipo de pregunta')
  return
  }
  createPregunta(formData)
}

  return (
  <>
    {loading ? <h2>Carganado...</h2> : null}
    {error ? <h3>{error}</h3> : null}
    <h1>Crear nueva pregunta:</h1>
    <div>
      <form onSubmit={handleSubmit}>
        <input
        placeholder="Enunciado..."
        value={formData.enunciado}
        onChange={e => setFormData({...formData, enunciado: e.target.value})}
        />
        <br></br>
        <input
        placeholder="Categoría..."
        value={formData.categoriaNombre}
        onChange={e => setFormData({...formData, categoriaNombre: e.target.value})}
        />
        <br></br>
       <select
          value={formData.tipo ?? ''}
          onChange={(e) => {
            const v = e.target.value
            setFormData({ ...formData, tipo: v === '' ? null : (v as PreguntaType) })
          }}
        >
          <option value="">Selecciona tipo</option>
          <option value="VF">VERDADERO/FALSO</option>
          <option value="UNICA">Única</option>
          <option value="MULTIPLE">Múltiple</option>
        </select>
        <br></br>
        <button>Crear pregunta</button>
       
      </form>
    </div>
  </>
  )
}

export default PreguntaFormPage
