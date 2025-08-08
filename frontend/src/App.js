import 'bootstrap/dist/css/bootstrap.min.css';
import '@coreui/coreui/dist/css/coreui.min.css';
import ClienteFormulario from './components/clientes/ClienteFormulario';

function App() {
  return (
    <div className="container mt-4">
      <h3>Gestión de Clientes y Trabajos</h3>
      <ClienteFormulario />
    </div>
  );
}

export default App;