import { useState, useEffect } from 'react';

function Config({ siteName, setSiteName }) {
  const [inputName, setInputName] = useState(siteName);
  const [modoOscuro, setModoOscuro] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('modoOscuro') === 'true';
    setModoOscuro(savedMode);
  }, []);

  const guardarConfiguracion = (e) => {
    e.preventDefault();
    
    if (inputName.trim()) {
      localStorage.setItem('siteName', inputName.trim());
      setSiteName(inputName.trim());
      alert('Configuración guardada');
    }
  };

  const toggleModoOscuro = (e) => {
    const checked = e.target.checked;
    setModoOscuro(checked);
    document.body.classList.toggle('dark-mode', checked);
    localStorage.setItem('modoOscuro', checked ? 'true' : 'false');
  };

  return (
    <section>
      <h2>Configuración del Sitio</h2>
      
      <div className="config-form" style={{ maxWidth: '500px' }}>
        {/* Nombre del sitio */}
        <div style={{ marginBottom: '25px' }}>
          <label 
            htmlFor="siteName" 
            style={{ 
              display: 'block', 
              fontWeight: 'bold', 
              marginBottom: '8px',
              fontSize: '16px'
            }}
          >
            Nombre del sitio:
          </label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="text"
              id="siteName"
              placeholder="Ej. Clínica Dental"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              style={{
                flex: '1',
                padding: '10px',
                border: '1px solid #ccc',
                borderRadius: '6px',
                fontSize: '16px'
              }}
            />
            <button 
              type="button"
              onClick={guardarConfiguracion}
              style={{
                padding: '10px 20px',
                backgroundColor: '#004aad',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              Guardar
            </button>
          </div>
        </div>

        {/* Modo oscuro */}
        <div style={{ marginBottom: '30px' }}>
          <label 
            style={{ 
              display: 'block', 
              fontWeight: 'bold', 
              marginBottom: '8px',
              fontSize: '16px'
            }}
          >
            Modo oscuro:
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: modoOscuro ? '#666' : '#004aad', fontWeight: 'bold' }}>
              {modoOscuro ? 'Activado' : 'Desactivado'}
            </span>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <div style={{ position: 'relative' }}>
                <input
                  type="checkbox"
                  id="modoOscuro"
                  checked={modoOscuro}
                  onChange={toggleModoOscuro}
                  style={{ display: 'none' }}
                />
                <div
                  style={{
                    width: '50px',
                    height: '24px',
                    backgroundColor: modoOscuro ? '#004aad' : '#ccc',
                    borderRadius: '12px',
                    position: 'relative',
                    transition: 'background-color 0.3s'
                  }}
                >
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      position: 'absolute',
                      top: '2px',
                      left: modoOscuro ? '28px' : '2px',
                      transition: 'left 0.3s',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  />
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Línea separadora */}
        <hr style={{ 
          border: 'none', 
          borderTop: '1px solid #ddd', 
          margin: '25px 0' 
        }} />

        {/* Información */}
        <div>
          <h4 style={{ 
            margin: '0 0 15px 0', 
            color: '#666',
            fontSize: '16px'
          }}>
            Información
          </h4>
          <ul style={{ 
            margin: 0, 
            paddingLeft: '20px', 
            color: '#666',
            fontSize: '14px',
            lineHeight: '1.5'
          }}>
            <li>El nombre del sitio aparecerá en la barra superior</li>
            <li>El modo oscuro cambia la apariencia de toda la aplicación</li>
            <li>Los cambios se guardan automáticamente</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Config;