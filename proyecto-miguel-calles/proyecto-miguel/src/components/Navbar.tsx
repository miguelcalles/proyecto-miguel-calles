import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>{" | "}
      <Link to="/questions">Preguntas</Link>{" | "}
      <Link to="/questions/new">Nueva pregunta</Link>{" | "}
      <Link to="/tests">Tests</Link>{" | "}
      <Link to="/login">Login</Link>
    </nav>
  )
}

export default Navbar
