import CalciteShell from '../components/CalciteShell';

function Page2() {
  return (
    <CalciteShell>
      <div style={{ padding: '20px' }}>
        <h1>Layers Seite (Page 2)</h1>
        <p>Diese Seite wurde durch Klick auf den "Layers" Button erreicht.</p>
        <div style={{ marginTop: '20px' }}>
          <h3>Layer Informationen:</h3>
          <ul>
            <li>Kartenlayer 1 - Aktiv</li>
            <li>Kartenlayer 2 - Inaktiv</li>
            <li>Basiskarte - Aktiv</li>
          </ul>
        </div>
        <p>Verwenden Sie die anderen Action-Buttons, um zu verschiedenen Seiten zu navigieren.</p>
      </div>
    </CalciteShell>
  );
}

export default Page2;