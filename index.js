import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ nombre:"", email:"", telefono:"", mensaje:"" });

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const sendWhatsApp = (e) => {
    e.preventDefault();
    const msg = `Hola, soy ${form.nombre}%0AEmail: ${form.email}%0ATeléfono: ${form.telefono}%0AMensaje: ${form.mensaje}`;
    window.open(`https://wa.me/34652091484?text=${msg}`);
  };

  return (
    <div style={{fontFamily:"Arial"}}>

      <section style={{height:"100vh", color:"white", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center",
      backgroundImage:"url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6')", backgroundSize:"cover"}}>

        <img src="/logo.png" style={{height:100}} />
        <h1>Ortiz.Madera</h1>
        <p>Ebanistería en Madrid - Armarios, cocinas y muebles a medida</p>

      </section>

      <section style={{padding:40}}>
        <h2>Solicitar presupuesto</h2>
        <form onSubmit={sendWhatsApp}>
          <input name="nombre" placeholder="Nombre" onChange={handleChange} required /><br/>
          <input name="email" placeholder="Email" onChange={handleChange} required /><br/>
          <input name="telefono" placeholder="Teléfono" onChange={handleChange} /><br/>
          <textarea name="mensaje" placeholder="Mensaje" onChange={handleChange}></textarea><br/>
          <button type="submit">Enviar por WhatsApp</button>
        </form>
      </section>

    </div>
  );
}
