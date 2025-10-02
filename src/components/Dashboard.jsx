import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import Citas from './Citas';
import Pacientes from './Pacientes';
import Config from './Config';

// Registrar componentes de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function Dashboard({ setIsAuthenticated }) {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [siteName, setSiteName] = useState('🦷 Clínica Dental');
  const [citas, setCitas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Cargar configuración
    const savedName = localStorage.getItem('siteName');
    if (savedName) {
      setSiteName(savedName);
    }

    const savedMode = localStorage.getItem('modoOscuro');
    if (savedMode === 'true') {
      document.body.classList.add('dark-mode');
    }

    // Cargar citas
    const savedCitas = localStorage.getItem('citas');
    if (savedCitas) {
      setCitas(JSON.parse(savedCitas));
    }
  }, []);

  // Función para eliminar paciente
  const handleEliminarPaciente = (id) => {
    const nuevasCitas = citas.filter(cita => cita.id !== id);
    setCitas(nuevasCitas);
    localStorage.setItem('citas', JSON.stringify(nuevasCitas));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    alert('Sesión cerrada.');
    navigate('/');
  };

  const chartCitasData = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep'],
    datasets: [{
      label: 'Citas mensuales',
      data: [12, 19, 14, 17, 22, 25, 20, 18, 23],
      backgroundColor: '#004aad'
    }]
  };

  const chartIngresosData = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep'],
    datasets: [{
      label: 'Ingresos ($)',
      data: [400, 600, 550, 700, 800, 750, 900, 850, 950],
      borderColor: '#004aad',
      backgroundColor: 'rgba(0,74,173,0.1)',
      fill: true
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2.5,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          font: {
            size: 14
          },
          padding: 15
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          font: {
            size: 12
          }
        }
      },
      x: {
        ticks: {
          font: {
            size: 12
          }
        }
      }
    }
  };

  return (
    <>
      <header className="topbar">
        <h1>{siteName}</h1>
        <button onClick={handleLogout} className="logout">Cerrar sesión</button>
      </header>

      <div className="container">
        <nav className="sidebar">
          <ul>
            <li 
              className={activeSection === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveSection('dashboard')}
            >
              📊 Dashboard
            </li>
            <li 
              className={activeSection === 'citas' ? 'active' : ''}
              onClick={() => setActiveSection('citas')}
            >
              📅 Citas
            </li>
            <li 
              className={activeSection === 'pacientes' ? 'active' : ''}
              onClick={() => setActiveSection('pacientes')}
            >
              👥 Pacientes
            </li>
            <li 
              className={activeSection === 'config' ? 'active' : ''}
              onClick={() => setActiveSection('config')}
            >
              ⚙️ Configuración
            </li>
          </ul>
        </nav>

        <main className="main">
          {activeSection === 'dashboard' && (
            <section>
              <h2>Resumen General</h2>
              <div className="chart-container">
                <Bar data={chartCitasData} options={chartOptions} />
              </div>
              <div className="chart-container">
                <Line data={chartIngresosData} options={chartOptions} />
              </div>
            </section>
          )}

          {activeSection === 'citas' && (
            <Citas citas={citas} setCitas={setCitas} />
          )}

          {activeSection === 'pacientes' && (
            <Pacientes 
              citas={citas} 
              onEliminarPaciente={handleEliminarPaciente} 
            />
          )}

          {activeSection === 'config' && (
            <Config siteName={siteName} setSiteName={setSiteName} />
          )}
        </main>
      </div>
    </>
  );
}

export default Dashboard;