import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Empleados from "./pages/Empleados";
import Departamentos from "./pages/Departamentos";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Empleados</Link>
        {" | "}
        <Link to="/departamentos">
          Departamentos
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Empleados />} />

        <Route
          path="/departamentos"
          element={<Departamentos />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;