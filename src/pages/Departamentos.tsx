import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

const Departamentos = () => {
  const [departamentos, setDepartamentos] = useState<any[]>([]);
  const [nombre, setNombre] = useState("");
  const [ubicacion, setUbicacion] = useState("");

  useEffect(() => {
    obtenerDepartamentos();
  }, []);

  const obtenerDepartamentos = async () => {
    const { data, error } = await supabase
      .from("departamentos")
      .select("*");

    if (error) {
      console.error(error);
      return;
    }

    setDepartamentos(data || []);
  };

  const agregarDepartamento = async () => {
    if (!nombre) {
      alert("El nombre es obligatorio");
      return;
    }

    const { error } = await supabase
      .from("departamentos")
      .insert([
        {
          nombre,
          ubicacion,
        },
      ]);

    if (error) {
      console.error(error);
      return;
    }

    setNombre("");
    setUbicacion("");

    obtenerDepartamentos();
  };

  const editarDepartamento = async (id: string) => {
    const nuevoNombre = prompt(
      "Ingrese el nuevo nombre:"
    );

    if (!nuevoNombre) return;

    const { error } = await supabase
      .from("departamentos")
      .update({
        nombre: nuevoNombre,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    obtenerDepartamentos();
  };

  const eliminarDepartamento = async (
    id: string
  ) => {
    const { error } = await supabase
      .from("departamentos")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    obtenerDepartamentos();
  };

  return (
  <div className="container">
    <h1>Gestión de Departamentos</h1>

    <div className="card">
      <h2>Añadir Nuevo Departamento</h2>

      <div className="form-row">
        <input
          type="text"
          placeholder="Nombre del Departamento"
          value={nombre}
          onChange={(e) =>
            setNombre(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Ubicación (Ej: Piso 3)"
          value={ubicacion}
          onChange={(e) =>
            setUbicacion(e.target.value)
          }
        />
      </div>

      <button
        className="btn-add"
        onClick={agregarDepartamento}
      >
        Añadir Departamento
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>NOMBRE</th>
          <th>UBICACIÓN</th>
          <th>ACCIONES</th>
        </tr>
      </thead>

      <tbody>
        {departamentos.map((departamento) => (
          <tr key={departamento.id}>
            <td>{departamento.nombre}</td>

            <td>{departamento.ubicacion}</td>

            <td>
              <button
                className="btn-edit"
                onClick={() =>
                  editarDepartamento(
                    departamento.id
                  )
                }
              >
                Editar
              </button>

              <button
                className="btn-delete"
                onClick={() =>
                  eliminarDepartamento(
                    departamento.id
                  )
                }
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
};

export default Departamentos;