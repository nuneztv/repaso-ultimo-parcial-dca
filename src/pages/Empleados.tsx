import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

const Empleados = () => {
  const [empleados, setEmpleados] = useState<any[]>([]);
  const [departamentos, setDepartamentos] = useState<any[]>([]);

  const [nombre, setNombre] = useState("");
  const [puesto, setPuesto] = useState("");
  const [salario, setSalario] = useState("");
  const [departamentoId, setDepartamentoId] = useState("");

  useEffect(() => {
    obtenerEmpleados();
    obtenerDepartamentos();
  }, []);

  const obtenerEmpleados = async () => {
    const { data, error } = await supabase
      .from("empleados")
      .select("*");

    if (error) {
      console.error(error);
      return;
    }

    setEmpleados(data || []);
  };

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

  const agregarEmpleado = async () => {
    if (
      !nombre ||
      !puesto ||
      !salario ||
      !departamentoId
    ) {
      alert("Completa todos los campos");
      return;
    }

    const { error } = await supabase
      .from("empleados")
      .insert([
        {
          nombre,
          puesto,
          salario: Number(salario),
          departamento_id: departamentoId,
        },
      ]);

    if (error) {
      console.error(error);
      return;
    }

    setNombre("");
    setPuesto("");
    setSalario("");
    setDepartamentoId("");

    obtenerEmpleados();
  };

  const editarEmpleado = async (id: string) => {
    const nuevoNombre = prompt(
      "Ingrese el nuevo nombre"
    );

    if (!nuevoNombre) return;

    const { error } = await supabase
      .from("empleados")
      .update({
        nombre: nuevoNombre,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    obtenerEmpleados();
  };

  const eliminarEmpleado = async (
    id: string
  ) => {
    const { error } = await supabase
      .from("empleados")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    obtenerEmpleados();
  };

  return (
    <div className="container">
      <h1>Gestión de Empleados</h1>

      <div className="card">
        <h2>Añadir Nuevo Empleado</h2>

        <div className="form-row">
          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Puesto"
            value={puesto}
            onChange={(e) =>
              setPuesto(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Salario"
            value={salario}
            onChange={(e) =>
              setSalario(e.target.value)
            }
          />

          <select
            value={departamentoId}
            onChange={(e) =>
              setDepartamentoId(
                e.target.value
              )
            }
          >
            <option value="">
              Seleccionar Departamento
            </option>

            {departamentos.map(
              (departamento) => (
                <option
                  key={departamento.id}
                  value={departamento.id}
                >
                  {departamento.nombre}
                </option>
              )
            )}
          </select>
        </div>

        <button
          className="btn-add"
          onClick={agregarEmpleado}
        >
          Añadir Empleado
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>NOMBRE</th>
            <th>PUESTO</th>
            <th>SALARIO</th>
            <th>DEPARTAMENTO</th>
            <th>ACCIONES</th>
          </tr>
        </thead>

        <tbody>
          {empleados.map((empleado) => (
            <tr key={empleado.id}>
              <td>{empleado.nombre}</td>

              <td>{empleado.puesto}</td>

              <td>
                ${empleado.salario}
              </td>

              <td>
                {
                  departamentos.find(
                    (d) =>
                      d.id ===
                      empleado.departamento_id
                  )?.nombre
                }
              </td>

              <td>
                <button
                  className="btn-edit"
                  onClick={() =>
                    editarEmpleado(
                      empleado.id
                    )
                  }
                >
                  Editar
                </button>

                <button
                  className="btn-delete"
                  onClick={() =>
                    eliminarEmpleado(
                      empleado.id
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

export default Empleados;