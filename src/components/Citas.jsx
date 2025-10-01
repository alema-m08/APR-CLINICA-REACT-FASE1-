import { useState, useEffect, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import esLocale from '@fullcalendar/core/locales/es';

function Citas({ citas, setCitas }) {
  const [nombrePaciente, setNombrePaciente] = useState('');
  const [fechaHora, setFechaHora] = useState('');
  const [tratamiento, setTratamiento] = useState('');
  const [filtro, setFiltro] = useState('');
  const calendarRef = useRef(null);

  useEffect(() => {
    // Guardar citas en localStorage cada vez que cambien
    localStorage.setItem('citas', JSON.stringify(citas));
  }, [citas]);

  const agregarCita = (e) => {
    e.preventDefault();

    if (!nombrePaciente.trim() || !fechaHora || !tratamiento.trim()) {
      alert('Completa todos los campos');
      return;
    }

    const nuevaCita = {
      id: Date.now().toString(),
      title: `${tratamiento} - ${nombrePaciente}`,
      start: fechaHora,
      paciente: nombrePaciente.trim(),
      tratamiento: tratamiento.trim()
    };

    setCitas([...citas, nuevaCita]);
    
    // Limpiar formulario
    setNombrePaciente('');
    setFechaHora('');
    setTratamiento('');
  };

  const handleEventClick = (clickInfo) => {
    if (window.confirm('¿Eliminar esta cita?')) {
      setCitas(citas.filter(c => c.id !== clickInfo.event.id));
    }
  };

  const citasFiltradas = filtro 
    ? citas.filter(c => c.paciente.toLowerCase().includes(filtro.toLowerCase()))
    : citas;

  return (
    <section>
      <h2>Calendario de Citas</h2>
      
      <form className="cita-form" onSubmit={agregarCita}>
        <input
          type="text"
          placeholder="Nombre del paciente"
          value={nombrePaciente}
          onChange={(e) => setNombrePaciente(e.target.value)}
        />
        <input
          type="datetime-local"
          value={fechaHora}
          onChange={(e) => setFechaHora(e.target.value)}
        />
        <input
          type="text"
          placeholder="Tratamiento"
          value={tratamiento}
          onChange={(e) => setTratamiento(e.target.value)}
        />
        <button type="submit">Agregar Cita</button>
      </form>

      <input
        type="text"
        id="filtroPaciente"
        placeholder="Buscar por paciente"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />

      <div id="calendar">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          locale={esLocale}
          initialDate="2025-09-01"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          events={citasFiltradas}
          eventClick={handleEventClick}
          height="auto"
        />
      </div>
    </section>
  );
}

export default Citas;