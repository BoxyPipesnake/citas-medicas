import { Link } from 'react-router-dom';

function Citas() {
  // Datos de ejemplo para las citas
  const citas = [
    {
      id: 1,
      paciente: "María González",
      doctor: "Dr. Carlos Rodríguez",
      especialidad: "Cardiología",
      fecha: "2024-01-15",
      hora: "10:00",
      estado: "Confirmada"
    },
    {
      id: 2,
      paciente: "Juan Pérez",
      doctor: "Dra. Ana Martínez",
      especialidad: "Dermatología",
      fecha: "2024-01-16",
      hora: "14:30",
      estado: "Pendiente"
    },
    {
      id: 3,
      paciente: "Laura Sánchez",
      doctor: "Dr. Miguel López",
      especialidad: "Oftalmología",
      fecha: "2024-01-17",
      hora: "09:15",
      estado: "Confirmada"
    },
    {
      id: 4,
      paciente: "Roberto Torres",
      doctor: "Dra. Carmen Vega",
      especialidad: "Ortopedia",
      fecha: "2024-01-18",
      hora: "16:00",
      estado: "Cancelada"
    }
  ];

  return (
    <div className="citas">
      <h1>Lista de Citas Médicas</h1>
      
      <div className="citas-header">
        <Link to="/" className="btn btn-back">
          ← Volver al Inicio
        </Link>
        <Link to="/cita/nueva" className="btn btn-primary">
          + Nueva Cita
        </Link>
      </div>

      <div className="citas-grid">
        {citas.map(cita => (
          <div key={cita.id} className="cita-card">
            <div className="cita-header">
              <h3>{cita.paciente}</h3>
              <span className={`estado estado-${cita.estado.toLowerCase()}`}>
                {cita.estado}
              </span>
            </div>
            
            <div className="cita-info">
              <p><strong>Doctor:</strong> {cita.doctor}</p>
              <p><strong>Especialidad:</strong> {cita.especialidad}</p>
              <p><strong>Fecha:</strong> {cita.fecha}</p>
              <p><strong>Hora:</strong> {cita.hora}</p>
            </div>
            
            <div className="cita-actions">
              <Link to={`/cita/${cita.id}`} className="btn btn-secondary">
                Ver Detalles
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {citas.length === 0 && (
        <div className="no-citas">
          <p>No hay citas programadas</p>
          <Link to="/cita/nueva" className="btn btn-primary">
            Programar Primera Cita
          </Link>
        </div>
      )}
    </div>
  );
}

export default Citas;
