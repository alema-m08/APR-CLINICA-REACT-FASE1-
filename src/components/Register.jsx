import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert('Completa todos los campos');
      return;
    }

    localStorage.setItem('user', JSON.stringify({ 
      email: email.trim(), 
      pass: password.trim() 
    }));
    
    alert('Registro exitoso. Ahora puedes iniciar sesión.');
    navigate('/');
  };

  return (
    <div className="form-container">
      <h2>🦷 Registro</h2>
      <form onSubmit={handleRegister}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Registrar</button>
      </form>
      <p>
        ¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link>
      </p>
    </div>
  );
}

export default Register;