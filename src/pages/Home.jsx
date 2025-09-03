import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <h1>Bienvenido al Sistema de Citas Médicas</h1>
      <p>Gestiona tus citas médicas de manera fácil y eficiente</p>
      
      <div className="home-actions">
        <Link to="/citas" className="btn btn-primary">
          Ver Todas las Citas
        </Link>
        <Link to="/cita/nueva" className="btn btn-secondary">
          Crear Nueva Cita
        </Link>
      </div>
      
      <div className="home-info">
        <h2>Características del Sistema</h2>
        <ul>
          <li>Visualiza todas tus citas médicas</li>
          <li>Accede a detalles específicos de cada cita</li>
          <li>Navegación intuitiva entre diferentes vistas</li>
          <li>Manejo de parámetros dinámicos en las URLs</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
