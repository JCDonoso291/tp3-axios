import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(false);

  async function obtenerUsuarios() {
    setCargando(true);

    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUsuarios(res.data);
    } catch (err) {
      console.log(err);
      setError(true);
    }

    setCargando(false);
  }

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", background: "#f4f4f4", minHeight: "100vh" }}>

      {/* Cabecera */}
      <div style={{
        background: "#8b0000",
        color: "white",
        padding: "20px",
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold"
      }}>
        Lista de Usuarios
      </div>

      {/* Manejo de Error */}
      {error && (
        <div style={{
          background: "red",
          color: "white",
          padding: "10px",
          margin: "20px",
          textAlign: "center"
        }}>
          Ocurrió un error al cargar los datos
        </div>
      )}

      {/* Cargando */}
      {cargando ? (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          Cargando usuarios...
        </div>
      ) : (

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          padding: "20px"
        }}>
          
          {usuarios.map((user) => (
            <div key={user.id} style={{
              width: "250px",
              background: "white",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              overflow: "hidden"
            }}>

              {/* Imagen de Robohash x Id */}
              <img 
                src={`https://robohash.org/${user.id}.png?set=set1`}
                alt={user.name}
                style={{ width: "100%" }}
              />

              {/* Datos */}
              <div style={{ padding: "15px", fontSize: "14px" }}>
                <h3 style={{ margin: "0 0 10px 0" }}>{user.name}</h3>
                <p><strong>Usuario:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Tel:</strong> {user.phone}</p>
                <p><strong>Ciudad:</strong> {user.address.city}</p>
                <p><strong>Empresa:</strong> {user.company.name}</p>
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default App;