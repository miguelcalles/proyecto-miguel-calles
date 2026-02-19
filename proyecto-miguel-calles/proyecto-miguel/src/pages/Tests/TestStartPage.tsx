import { useNavigate } from "react-router-dom"

function InicioTestPagina() {
  const navigate = useNavigate()

  return (
    <>
      <h1>Inicio Test</h1>
      <button onClick={() => navigate("/tests/run")}>Empezar</button>
    </>
  )
}

export default InicioTestPagina
