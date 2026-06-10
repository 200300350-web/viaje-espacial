import { useState, useEffect, useMemo } from 'react';

function App() {
  // --- ESTADOS (La memoria de la nave) ---
  const [combustible, setCombustible] = useState(100);
  const [enVuelo, setEnVuelo] = useState(false);
  const [destinos, setDestinos] = useState([
    { id: 1, nombre: 'Nebulosa de Vainilla', distancia: 300 },
    { id: 2, nombre: 'Cinturón de Cacao', distancia: 150 }
  ]);
  const [nuevoDestino, setNuevoDestino] = useState('');
  const [nuevaDistancia, setNuevaDistancia] = useState('');

  // --- EFECTO 1: Montaje y Desmontaje ---
  useEffect(() => {
    // Esto se ejecuta SOLO UNA VEZ cuando el componente "nace" (se monta en pantalla)
    console.log("🌌 Sistemas de Kann Journey en línea. ¡Bienvenido a bordo!");

    // La función de retorno se ejecuta cuando el componente "muere" (se desmonta)
    return () => {
      console.log("🔌 Sistemas apagados. Fin del servicio.");
    };
  }, []); // El array vacío significa: "Solo en el montaje inicial"

  // --- EFECTO 2: Actualización (Consumo de combustible) ---
  useEffect(() => {
    let motor;

    if (enVuelo && combustible > 0) {
      // Si estamos en vuelo, consumimos 2% de combustible cada segundo
      motor = setInterval(() => {
        setCombustible((nivelAnterior) => {
          const nuevoNivel = nivelAnterior - 2;
          // Si el combustible llega a 0 o menos, detenemos el intervalo y el vuelo
          if (nuevoNivel <= 0) {
            clearInterval(motor);
            setEnVuelo(false);
            return 0;
          }
          return nuevoNivel;
        });
      }, 1000);
    }

    // Limpieza crítica: Detener el intervalo para que no consuma memoria a lo loco
    return () => clearInterval(motor);
  }, [enVuelo, combustible]); // Se ejecuta cuando cambia enVuelo o combustible; usamos un updater funcional para combustible

  // --- OPTIMIZACIÓN: useMemo ---
  // Solo recalcula la distancia total si agregamos o quitamos destinos del itinerario.
  const distanciaTotal = useMemo(() => {
    console.log("Cálculo de hiperespacio actualizado...");
    return destinos.reduce((total, destino) => total + Number(destino.distancia), 0);
  }, [destinos]);

  // --- MANEJADORES ---
  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!nuevoDestino.trim() || !nuevaDistancia) return;

    const destinoAgregado = {
      id: Date.now(),
      nombre: nuevoDestino,
      distancia: Number(nuevaDistancia)
    };

    setDestinos([...destinos, destinoAgregado]);
    setNuevoDestino('');
    setNuevaDistancia('');
  };

  const recargarCombustible = () => setCombustible(100);

  return (
    <div style={styles.dashboard}>
      <header style={styles.header}>
        <h1 style={styles.titulo}>🛸 Kann Journey: Galactic Tour</h1>
        <p style={styles.estado}>
          Estado del motor: {enVuelo ? '🟢 En Velocidad Warp' : '🔴 En Órbita de Espera'}
        </p>
      </header>

      <div style={styles.panelControl}>
        <div style={styles.medidor}>
          <h2>Nivel de Plasma</h2>
          <div style={styles.barraFondo}>
            <div style={{ ...styles.barraNivel, width: `${combustible}%`, backgroundColor: combustible > 20 ? '#38a169' : '#e53e3e' }}>
              {combustible}%
            </div>
          </div>
          <div style={styles.botonesAccion}>
            <button 
              onClick={() => setEnVuelo(!enVuelo)} 
              disabled={combustible === 0}
              style={{...styles.btn, backgroundColor: enVuelo ? '#e53e3e' : '#3182ce'}}
            >
              {enVuelo ? 'Detener Nave' : 'Iniciar Vuelo'}
            </button>
            <button onClick={recargarCombustible} style={{...styles.btn, backgroundColor: '#4a5568'}}>
              Recargar Plasma
            </button>
          </div>
        </div>

        <div style={styles.medidor}>
          <h2>Computadora de Navegación</h2>
          <p>Distancia Total del Itinerario:</p>
          <p style={styles.distanciaGlow}>{distanciaTotal} Años Luz</p>
        </div>
      </div>

      <div style={styles.itinerario}>
        <h2>📍 Bitácora de Destinos Gastronómicos</h2>
        <form onSubmit={manejarEnvio} style={styles.formulario}>
          <input 
            type="text" 
            placeholder="Planeta a visitar..." 
            value={nuevoDestino}
            onChange={(e) => setNuevoDestino(e.target.value)}
            style={styles.input}
          />
          <input 
            type="number" 
            placeholder="Años Luz" 
            value={nuevaDistancia}
            onChange={(e) => setNuevaDistancia(e.target.value)}
            style={styles.inputCorto}
          />
          <button type="submit" style={styles.btnAgregar}>Trazar Ruta</button>
        </form>

        <ul style={styles.lista}>
          {destinos.map(destino => (
            <li key={destino.id} style={styles.item}>
              <span>🪐 {destino.nombre}</span>
              <span style={styles.badge}>{destino.distancia} AL</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  dashboard: { backgroundColor: '#1a202c', color: '#e2e8f0', minHeight: '100vh', padding: '40px', fontFamily: 'monospace' },
  header: { textAlign: 'center', marginBottom: '40px', borderBottom: '2px solid #2d3748', paddingBottom: '20px' },
  titulo: { color: '#63b3ed', fontSize: '2.5rem', margin: 0 },
  estado: { fontSize: '1.2rem', marginTop: '10px' },
  panelControl: { display: 'flex', gap: '20px', marginBottom: '40px' },
  medidor: { flex: 1, backgroundColor: '#2d3748', padding: '20px', borderRadius: '12px', border: '1px solid #4a5568' },
  barraFondo: { backgroundColor: '#1a202c', height: '30px', borderRadius: '15px', overflow: 'hidden', margin: '20px 0' },
  barraNivel: { height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', transition: 'width 1s linear' },
  botonesAccion: { display: 'flex', gap: '10px' },
  btn: { flex: 1, padding: '12px', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold', cursor: 'pointer' },
  distanciaGlow: { fontSize: '3rem', color: '#f6ad55', textShadow: '0 0 10px #f6ad55', margin: '10px 0', textAlign: 'center' },
  itinerario: { backgroundColor: '#2d3748', padding: '20px', borderRadius: '12px', border: '1px solid #4a5568' },
  formulario: { display: 'flex', gap: '10px', marginBottom: '20px' },
  input: { flex: 2, padding: '10px', borderRadius: '6px', border: 'none', backgroundColor: '#1a202c', color: 'white' },
  inputCorto: { flex: 1, padding: '10px', borderRadius: '6px', border: 'none', backgroundColor: '#1a202c', color: 'white' },
  btnAgregar: { padding: '10px 20px', backgroundColor: '#805ad5', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  lista: { listStyle: 'none', padding: 0 },
  item: { display: 'flex', justifyContent: 'space-between', padding: '15px', backgroundColor: '#1a202c', marginBottom: '10px', borderRadius: '8px', borderLeft: '4px solid #63b3ed' },
  badge: { backgroundColor: '#4a5568', padding: '4px 8px', borderRadius: '4px', fontSize: '0.9rem' }
};

export default App;