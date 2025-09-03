import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Página No Encontrada</h2>
        <p>Lo sentimos, la página que buscas no existe o ha sido movida.</p>
        
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            Ir al Inicio
          </Link>
          <Link to="/citas" className="btn btn-secondary">
            Ver Citas
          </Link>
        </div>
        
        <div className="not-found-info">
          <h3>Páginas Disponibles:</h3>
          <ul>
            <li><Link to="/">Inicio</Link> - Página principal del sistema</li>
            <li><Link to="/citas">Citas</Link> - Lista de todas las citas médicas</li>
            <li><Link to="/cita/1">Cita #1</Link> - Ejemplo de cita individual</li>
            <li><Link to="/cita/2">Cita #2</Link> - Otro ejemplo de cita</li>
          </ul>
        </div>
        
        <div className="not-found-navigation">
          <p>Esta página demuestra el manejo de rutas no encontradas con <code>path="*"</code> en React Router.</p>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
