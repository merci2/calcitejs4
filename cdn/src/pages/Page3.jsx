import CalciteShell from '../components/CalciteShell';

function Page3() {
  return (
    <CalciteShell>
      <div style={{ padding: '20px' }}>
        <h1>Aktionen Seite (Page 3)</h1>
        <p>Diese Seite wurde durch Klick auf einen der Action-Buttons erreicht (Undo, Redo oder Save).</p>
        <div style={{ marginTop: '20px' }}>
          <h3>Verfügbare Aktionen:</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
            <button style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
              Rückgängig machen
            </button>
            <button style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
              Wiederholen
            </button>
            <button style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', opacity: 0.5 }}>
              Speichern (Deaktiviert)
            </button>
          </div>
        </div>
        <p style={{ marginTop: '20px' }}>
          Nutzen Sie die Action-Bar links, um zwischen den verschiedenen Seiten zu wechseln.
        </p>
      </div>
    </CalciteShell>
  );
}

export default Page3;