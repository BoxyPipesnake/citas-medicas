import { useParams, Link, useNavigate } from 'react-router-dom';

function CitaDetalle() {
  const { id } = useParams(); // Hook para obtener parámetros dinámicos de la URL
  const navigate = useNavigate();

  // Datos de ejemplo para las citas (en un proyecto real esto vendría de una API)
  const citas = {
    1: {
      id: 1,
      paciente: "María González",
      doctor: "Dr. Carlos Rodríguez",
      especialidad: "Cardiología",
      fecha: "2024-01-15",
      hora: "10:00",
      estado: "Confirmada",
      consultorio: "A-101",
      notas: "Paciente con antecedentes de hipertensión. Revisión de medicación.",
      telefono: "+34 600 123 456",
      email: "maria.gonzalez@email.com"
    },
    2: {
      id: 2,
      paciente: "Juan Pérez",
      doctor: "Dra. Ana Martínez",
      especialidad: "Dermatología",
      fecha: "2024-01-16",
      hora: "14:30",
      estado: "Pendiente",
      consultorio: "B-203",
      notas: "Revisión de lunar sospechoso en brazo derecho.",
      telefono: "+34 600 234 567",
      email: "juan.perez@email.com"
    },
    3: {
      id: 3,
      paciente: "Laura Sánchez",
      doctor: "Dr. Miguel López",
      especialidad: "Oftalmología",
      fecha: "2024-01-17",
      hora: "09:15",
      estado: "Confirmada",
      consultorio: "C-305",
      notas: "Control anual de miopía. Posible cambio de graduación.",
      telefono: "+34 600 345 678",
      email: "laura.sanchez@email.com"
    },
    4: {
      id: 4,
      paciente: "Roberto Torres",
      doctor: "Dra. Carmen Vega",
      especialidad: "Ortopedia",
      fecha: "2024-01-18",
      hora: "16:00",
      estado: "Cancelada",
      consultorio: "D-407",
      notas: "Dolor en rodilla derecha. Evaluación de lesión deportiva.",
      telefono: "+34 600 456 789",
      email: "roberto.torres@email.com"
    }
  };

  const cita = citas[id];

  // Si no se encuentra la cita, mostrar mensaje de error
  if (!cita) {
    return (
      <div className="cita-detalle error">
        <h1>Cita No Encontrada</h1>
        <p>La cita con ID {id} no existe en el sistema.</p>
        <div className="actions">
          <Link to="/citas" className="btn btn-primary">
            Volver a la Lista
          </Link>
          <Link to="/" className="btn btn-secondary">
            Ir al Inicio
          </Link>
        </div>
      </div>
    );
  }

  const handleEditar = () => {
    // En un proyecto real, aquí se navegaría a un formulario de edición
    alert(`Editando cita ${id}`);
  };

  const handleCancelar = () => {
    if (window.confirm('¿Estás seguro de que quieres cancelar esta cita?')) {
      alert(`Cita ${id} cancelada`);
      navigate('/citas');
    }
  };

  return (
    <div className="cita-detalle">
      <div className="cita-header">
        <Link to="/citas" className="btn btn-back">
          ← Volver a la Lista
        </Link>
        <h1>Detalle de Cita #{id}</h1>
      </div>

      <div className="cita-content">
        <div className="cita-info-card">
          <div className="cita-status">
            <h2>{cita.paciente}</h2>
            <span className={`estado estado-${cita.estado.toLowerCase()}`}>
              {cita.estado}
            </span>
          </div>

          <div className="cita-details">
            <div className="detail-row">
              <span className="label">Doctor:</span>
              <span className="value">{cita.doctor}</span>
            </div>
            <div className="detail-row">
              <span className="label">Especialidad:</span>
              <span className="value">{cita.especialidad}</span>
            </div>
            <div className="detail-row">
              <span className="label">Fecha:</span>
              <span className="value">{cita.fecha}</span>
            </div>
            <div className="detail-row">
              <span className="label">Hora:</span>
              <span className="value">{cita.hora}</span>
            </div>
            <div className="detail-row">
              <span className="label">Consultorio:</span>
              <span className="value">{cita.consultorio}</span>
            </div>
          </div>

          <div className="cita-contact">
            <h3>Información de Contacto</h3>
            <div className="detail-row">
              <span className="label">Teléfono:</span>
              <span className="value">{cita.telefono}</span>
            </div>
            <div className="detail-row">
              <span className="label">Email:</span>
              <span className="value">{cita.email}</span>
            </div>
          </div>

          <div className="cita-notes">
            <h3>Notas Médicas</h3>
            <p>{cita.notas}</p>
          </div>
        </div>

        <div className="cita-actions">
          <button onClick={handleEditar} className="btn btn-primary">
            Editar Cita
          </button>
          <button onClick={handleCancelar} className="btn btn-danger">
            Cancelar Cita
          </button>
          <Link to="/citas" className="btn btn-secondary">
            Ver Todas las Citas
          </Link>
        </div>
      </div>

      <div className="cita-navigation">
        <p>Parámetro dinámico de la URL: <code>id = {id}</code></p>
        <p>Esta página demuestra el uso de <code>useParams()</code> para obtener el ID de la cita desde la URL.</p>
      </div>
    </div>
  );
}

export default CitaDetalle;
