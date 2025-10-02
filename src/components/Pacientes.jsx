function Pacientes({ citas, onEliminarPaciente }) {
  const doctores = [
    "Dr. López", "Dra. Martínez", "Dr. Rivera", "Dra. Gómez", "Dr. Torres",
    "Dra. Ramírez", "Dr. Hernández", "Dra. Castillo", "Dr. Morales", "Dra. Cruz"
  ];

  const handleEliminar = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este paciente?')) {
      onEliminarPaciente(id);
    }
  };

  return (
    <section>
      <h2>Lista de Pacientes</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Paciente</th>
              <th>Doctor</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Tratamiento</th>
              <th>Precio ($)</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita, index) => {
              const fechaObj = new Date(cita.start);
              const fecha = fechaObj.toLocaleDateString('es-SV');
              const hora = fechaObj.toLocaleTimeString('es-SV', { 
                hour: '2-digit', 
                minute: '2-digit' 
              });
              const precio = Math.floor(Math.random() * 100) + 50;
              const doctor = doctores[index % doctores.length];

              return (
                <tr key={cita.id}>
                  <td>{cita.paciente}</td>
                  <td>{doctor}</td>
                  <td>{fecha}</td>
                  <td>{hora}</td>
                  <td>{cita.tratamiento}</td>
                  <td>${precio}</td>
                  <td>
                    <button 
                      className="btn-eliminar"
                      onClick={() => handleEliminar(cita.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {citas.length === 0 && (
          <p style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
            No hay citas registradas
          </p>
        )}
      </div>
    </section>
  );
}

export default Pacientes;