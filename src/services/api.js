const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
async function solicitar(ruta, opciones = {}) {
  const respuesta = await fetch(`${BASE}${ruta}`, { ...opciones, headers: {'Content-Type':'application/json', ...opciones.headers} });
  if (!respuesta.ok) {
    const error = await respuesta.json().catch(() => ({}));
    throw new Error(error.mensaje || error.message || `Error HTTP ${respuesta.status}`);
  }
  return respuesta.status === 204 ? null : respuesta.json();
}
export const obtenerTatuadores = () => solicitar('/tatuadores');
export const obtenerCitas = () => solicitar('/citas');
export const obtenerCita = id => solicitar(`/citas/${id}`);
export const crearCita = datos => solicitar('/citas', {method:'POST',body:JSON.stringify(datos)});
export const actualizarCita = (id, datos) => solicitar(`/citas/${id}`, {method:'PUT',body:JSON.stringify(datos)});
export const eliminarCita = id => solicitar(`/citas/${id}`, {method:'DELETE'});
export const crearTatuador = datos => solicitar('/tatuadores', {method:'POST',body:JSON.stringify(datos)});
export const actualizarTatuador = (id, datos) => solicitar(`/tatuadores/${id}`, {method:'PUT',body:JSON.stringify(datos)});
export const eliminarTatuador = id => solicitar(`/tatuadores/${id}`, {method:'DELETE'});
