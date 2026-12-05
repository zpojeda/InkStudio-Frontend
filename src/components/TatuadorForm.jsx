import React,{useState} from 'react';
const inicial={nombre:'',especialidad:'',experiencia:'',imagen:'/images/studio.jpg'};
export default function TatuadorForm({tatuador,guardar,cerrar}){
  const [datos,setDatos]=useState(tatuador||inicial);
  const [error,setError]=useState('');const [ocupado,setOcupado]=useState(false);
  const cambio=e=>setDatos({...datos,[e.target.name]:e.target.value});
  async function enviar(e){e.preventDefault();setError('');setOcupado(true);try{const {nombre,especialidad,experiencia,imagen}=datos;if(!nombre.trim()||!especialidad.trim()||!imagen.trim())throw new Error('Completa los campos obligatorios.');await guardar({nombre:nombre.trim(),especialidad:especialidad.trim(),experiencia:Number(experiencia),imagen:imagen.trim()});cerrar()}catch(e){setError(e.message)}finally{setOcupado(false)}}
  return <div className="overlay"><section className="modal" role="dialog" aria-modal="true" aria-label="Formulario de tatuador"><div className="sectionhead"><h2>{tatuador?'Editar tatuador':'Nuevo tatuador'}</h2><button className="ghost" onClick={cerrar}>Cerrar ×</button></div><form className="formgrid" onSubmit={enviar}><label>Nombre<input required name="nombre" value={datos.nombre} onChange={cambio}/></label><label>Especialidad<input required name="especialidad" value={datos.especialidad} onChange={cambio}/></label><label>Experiencia (años)<input required type="number" min="0" step="1" name="experiencia" value={datos.experiencia} onChange={cambio}/></label><label>Ruta de imagen<input required name="imagen" value={datos.imagen} onChange={cambio}/></label>{error&&<p className="error wide">{error}</p>}<button className="primary wide" disabled={ocupado}>{ocupado?'Guardando…':'Guardar tatuador'}</button></form></section></div>;
}
