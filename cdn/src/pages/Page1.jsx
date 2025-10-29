import CalciteShell from '../components/CalciteShell';

function Page1() {
  return (
    <CalciteShell>
      <div style={{ padding: '20px' }}>
        <h1>Willkommen zur Startseite (Page 1)</h1>
        <p>Dies ist die erste Seite der Anwendung. Verwenden Sie die Action-Buttons im linken Panel, um zu verschiedenen Seiten zu navigieren.</p>
        <ul>
          <li><strong>Add Button:</strong> Führt zur Startseite (aktuelle Seite)</li>
          <li><strong>Layers Button:</strong> Führt zu Page 2</li>
          <li><strong>Undo/Redo/Save Buttons:</strong> Führen zu Page 3</li>
        </ul>
      </div>
    </CalciteShell>
  );
}

export default Page1;