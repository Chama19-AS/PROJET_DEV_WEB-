const API_URL = 'http://localhost:3000';

// le token dit au serveur qui est connecté
function getHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

async function request(url, options = {}) {
  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: getHeaders(),
  });

  // Et la le serveur renvoie juste un code en cas d'erreur pas de JSON
  if (!response.ok) {
    throw new Error(`Erreur ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function registerToEvent(eventId) {
  return request(`/events/${eventId}/registrations`, { method: 'POST' });
}

export function getMyRegistrations() {
  return request('/registrations/me');
}

export function cancelRegistration(id) {
  return request(`/registrations/${id}`, { method: 'DELETE' });
}

// partie admin
export function getAllRegistrations() {
  return request('/admin/registrations');
}

export function getEventParticipants(eventId) {
  return request(`/admin/events/${eventId}/participants`);
}