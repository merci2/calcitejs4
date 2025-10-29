import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('page1');
  const [calciteLoaded, setCalciteLoaded] = useState(false);
  const panelRef = useRef(null);
  const shellPanelRef = useRef(null);

  useEffect(() => {
    // Warte bis Calcite Components geladen sind
    const checkCalcite = () => {
      if (window.customElements && window.customElements.get('calcite-shell')) {
        setCalciteLoaded(true);
      } else {
        setTimeout(checkCalcite, 100);
      }
    };
    checkCalcite();
  }, []);

  useEffect(() => {
    if (!calciteLoaded) return;

    const panel = panelRef.current;
    const shellPanel = shellPanelRef.current;

    // Event listener für Panel schließen
    const handlePanelClose = () => {
      const actions = shellPanel?.querySelectorAll('calcite-action');
      actions?.forEach(action => (action.active = false));
      if (shellPanel) shellPanel.collapsed = true;
    };

    // Event listener für Action clicks
    const handleActionClick = (event) => {
      const clickedAction = event.target;
      const text = clickedAction.getAttribute('text');
      const actions = shellPanel?.querySelectorAll('calcite-action');
      
      console.log('Button clicked:', text);
      
      // Deaktiviere alle Actions
      actions?.forEach(action => (action.active = false));
      
      if (panel && shellPanel) {
        // Toggle Panel und Shell Panel
        clickedAction.active = panel.closed;
        shellPanel.collapsed = !shellPanel.collapsed;
        panel.closed = !panel.closed;
        panel.heading = text;
      }
      
      // Navigation
      switch (text) {
        case 'Add':
          setCurrentPage('page1');
          break;
        case 'Layers':
          setCurrentPage('page2');
          break;
        case 'Undo':
        case 'Redo':
        case 'Save':
          setCurrentPage('page3');
          break;
        default:
          break;
      }
    };

    // Event Listeners hinzufügen
    if (panel) {
      panel.addEventListener('calcitePanelClose', handlePanelClose);
    }

    const actions = shellPanel?.querySelectorAll('calcite-action');
    actions?.forEach(action => {
      action.addEventListener('click', handleActionClick);
    });

    // Cleanup
    return () => {
      if (panel) {
        panel.removeEventListener('calcitePanelClose', handlePanelClose);
      }
      actions?.forEach(action => {
        action.removeEventListener('click', handleActionClick);
      });
    };
  }, [calciteLoaded]);

  const renderContent = () => {
    switch (currentPage) {
      case 'page1':
        return (
          <div style={{ padding: '20px' }}>
            <h1>Willkommen zur Startseite (Page 1)</h1>
            <p>Dies ist die erste Seite der Anwendung. Verwenden Sie die Action-Buttons im linken Panel, um zu verschiedenen Seiten zu navigieren.</p>
            <ul>
              <li><strong>Add Button:</strong> Führt zur Startseite (aktuelle Seite)</li>
              <li><strong>Layers Button:</strong> Führt zu Page 2</li>
              <li><strong>Undo/Redo/Save Buttons:</strong> Führen zu Page 3</li>
            </ul>
            <p><strong>Aktuelle Seite:</strong> {currentPage}</p>
          </div>
        );
      case 'page2':
        return (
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
            <p><strong>Aktuelle Seite:</strong> {currentPage}</p>
          </div>
        );
      case 'page3':
        return (
          <div style={{ padding: '20px' }}>
            <h1>Aktionen Seite (Page 3)</h1>
            <p>Diese Seite wurde durch Klick auf einen der Action-Buttons erreicht.</p>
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
            <p><strong>Aktuelle Seite:</strong> {currentPage}</p>
          </div>
        );
      default:
        return <div>Seite nicht gefunden</div>;
    }
  };

  if (!calciteLoaded) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Lade Calcite Components...</h2>
        <p>Bitte warten Sie, während die UI-Komponenten geladen werden.</p>
        <p>Debug: customElements = {window.customElements ? 'verfügbar' : 'nicht verfügbar'}</p>
      </div>
    );
  }

  return (
    <calcite-shell>
      <calcite-shell-panel 
        slot="panel-start" 
        position="start" 
        id="shell-panel-start"
        ref={shellPanelRef}
      >
        <calcite-action-bar slot="action-bar">
          <calcite-action-group>
            <calcite-action text="Add" icon="plus" text-enabled></calcite-action>
            <calcite-action active text="Layers" indicator icon="layers" text-enabled></calcite-action>
          </calcite-action-group>
          <calcite-action-group>
            <calcite-action text="Undo" icon="undo" text-enabled></calcite-action>
            <calcite-action text="Redo" indicator icon="redo" text-enabled></calcite-action>
            <calcite-action text="Save" disabled icon="save" text-enabled></calcite-action>
          </calcite-action-group>
          <calcite-action-group slot="bottom-actions">
            <calcite-action text="Tips" icon="question" text-enabled></calcite-action>
            <calcite-action text="Settings" indicator icon="gear" text-enabled></calcite-action>
          </calcite-action-group>
        </calcite-action-bar>
        <calcite-panel 
          heading="Layers" 
          id="panel-start" 
          closable
          ref={panelRef}
        >
          <calcite-block 
            collapsible 
            heading="Symbology" 
            description="Select type, color, and transparency"
            icon-start="map-pin"
          >
            <calcite-notice open>
              <div slot="message">The viewers are going to love this</div>
            </calcite-notice>
          </calcite-block>
        </calcite-panel>
      </calcite-shell-panel>
      <calcite-panel heading="Content">
        {renderContent()}
      </calcite-panel>
    </calcite-shell>
  );
}

export default App;
