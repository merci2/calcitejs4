import { useState } from 'react';
import { CalciteShell, CalciteShellPanel, CalciteActionBar, CalciteAction } from '@esri/calcite-components-react';
import Panel1 from './pages/panel1/Panel1';
import Panel2 from './pages/panel2/Panel2';
import Panel3 from './pages/panel3/Panel3';
import Panel4 from './pages/panel4/Panel4';
import Panel5 from './pages/panel5/Panel5';
import './App.css';

function App() {
  const [openPanel, setOpenPanel] = useState(null);

  const handleActionClick = (panelId) => {
    setOpenPanel(openPanel === panelId ? null : panelId);
  };

  const handlePanelClose = () => {
    setOpenPanel(null);
  };

  return (
    <CalciteShell>
      <CalciteShellPanel slot="panel-start" position="start" widthScale="m">
        <CalciteActionBar slot="action-bar">
          <CalciteAction
            text="Type 1"
            icon="layer"
            active={openPanel === 'panel1'}
            onClick={() => handleActionClick('panel1')}
          />
          <CalciteAction
            text="Type 2"
            icon="list"
            active={openPanel === 'panel2'}
            onClick={() => handleActionClick('panel2')}
          />
          <CalciteAction
            text="Type 3"
            icon="heart-medical"
            active={openPanel === 'panel3'}
            onClick={() => handleActionClick('panel3')}
          />
          <CalciteAction
            text="Type 4"
            icon="book"
            active={openPanel === 'panel4'}
            onClick={() => handleActionClick('panel4')}
          />
          <CalciteAction
            text="Type 5"
            icon="dollar"
            active={openPanel === 'panel5'}
            onClick={() => handleActionClick('panel5')}
          />
        </CalciteActionBar>

        <Panel1 isOpen={openPanel === 'panel1'} onClose={handlePanelClose} />
        <Panel2 isOpen={openPanel === 'panel2'} onClose={handlePanelClose} />
        <Panel3 isOpen={openPanel === 'panel3'} onClose={handlePanelClose} />
        <Panel4 isOpen={openPanel === 'panel4'} onClose={handlePanelClose} />
        <Panel5 isOpen={openPanel === 'panel5'} onClose={handlePanelClose} />
      </CalciteShellPanel>

      <div className="content-area">
        <h1>Segmented Control Panel</h1>
        <p>Wählen Sie ein Panel aus der Action Bar auf der linken Seite.</p>
      </div>
    </CalciteShell>
  );
}

export default App;