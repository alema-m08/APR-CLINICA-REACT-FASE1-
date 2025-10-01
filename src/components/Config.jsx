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
      <div className="config-form">
        <form onSubmit={guardarConfiguracion}>
          <label htmlFor="siteName">Nombre del sitio:</label>
          <input
            type="text"
            id="siteName"
            placeholder="Ej. Clínica Dental"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
          />
          <button type="submit">Guardar</button>
        </form>

        <div className="modo-oscuro-toggle">
          <label htmlFor="modoOscuro">Modo oscuro:</label>
          <input
            type="checkbox"
            id="modoOscuro"
            checked={modoOscuro}
            onChange={toggleModoOscuro}
          />
        </div>
      </div>
    </section>
  );
}

export default Config;