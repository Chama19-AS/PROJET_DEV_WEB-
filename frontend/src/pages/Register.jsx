
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/authService';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    dob: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');

  const styles = {
    page: {
      minHeight: '80vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px 20px',
      backgroundColor: '#FFF7ED',
    },
    card: {
      width: '100%',
      maxWidth: '500px',
      padding: '35px',
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
      
    },
    title: {
      color: '#312E81',
      textAlign: 'center',
      marginBottom: '10px',
    },
    subtitle: {
      color: '#6B7280',
      textAlign: 'center',
      marginBottom: '25px',
    },
    field: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      marginBottom: '18px',
    },
    input: {
      padding: '12px',
      border: '1px solid #E5E7EB',
      borderRadius: '8px',
      fontSize: '15px',
    },
    button: {
      width: '100%',
      padding: '14px',
      backgroundColor: '#7C3AED',
      color: '#FFFFFF',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      
      cursor: 'pointer',
    },
    error: {
      color: '#DC2626',
      marginBottom: '15px',
    },
    footer: {
      textAlign: 'center',
      marginTop: '20px',
      color: '#6B7280',
    },
  };

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    try {
      const userData = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        password: formData.password,
        ...(formData.dob ? { dob: formData.dob } : {}),
      };

      await register(userData);
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Erreur lors de l’inscription.');
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Rejoignez Eventify !</h1>

        <p style={styles.subtitle}>
          Découvrez des événements et vivez de nouvelles expériences.
        </p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          {[
            { name: 'first_name', label: 'Prénom', type: 'text' },
            { name: 'last_name', label: 'Nom', type: 'text' },
            { name: 'email', label: 'Adresse e-mail', type: 'email' },
            { name: 'dob', label: 'Date de naissance', type: 'date' },
            { name: 'password', label: 'Mot de passe', type: 'password' },
            { name: 'confirmPassword', label: 'Confirmer le mot de passe', type: 'password' },
          ].map((field) => (
            <div key={field.name} style={styles.field}>
              <label htmlFor={field.name}>{field.label}</label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={formData[field.name]}
                onChange={handleChange}
                style={styles.input}
                required={field.name !== 'dob'}
              />
            </div>
          ))}

          <button type="submit" style={styles.button}>
            Créer mon compte
          </button>
        </form>

        <p style={styles.footer}>
          Vous avez déjà un compte ?{' '}
          <Link to="/login">Connectez-vous</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
