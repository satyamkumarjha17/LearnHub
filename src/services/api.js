const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'
export async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {credentials:'include',headers:{'Content-Type':'application/json',...(options.headers||{})},...options})
  const payload = await response.json().catch(()=>({message:'The server returned an invalid response.'}))
  if (!response.ok) { const error = new Error(payload.message || 'Request failed.'); error.status=response.status;error.details=payload.errors;throw error }
  return payload
}
