import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function CalciteShell({ children }) {
  const panelRef = useRef(null);
  const shellPanelRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const panel = panelRef.current;
    const shellPanel = shellPanelRef.current;
    const actions = shellPanel?.querySelectorAll('calcite-action');

    // Event listener für Panel schließen
    const handlePanelClose = () => {
      actions?.forEach(action => (action.active = false));
      if (shellPanel) shellPanel.collapsed = true;
    };

    // Event listener für Action clicks
    const handleActionClick = (event) => {
      const clickedAction = event.target;
      actions?.forEach(action => (action.active = false));
      
      if (panel && shellPanel) {
        clickedAction.active = panel.closed;
        shellPanel.collapsed = !shellPanel.collapsed;
        panel.closed = !panel.closed;
        panel.heading = clickedAction.text;

        // Navigation basierend auf dem geklickten Action
        switch (clickedAction.text) {
          case 'Add':
            navigate('/');
            break;
          case 'Layers':
            navigate('/page2');
            break;
          case 'Undo':
          case 'Redo':
          case 'Save':
            navigate('/page3');
            break;
          default:
            break;
        }
      }
    };

    if (panel) {
      panel.addEventListener('calcitePanelClose', handlePanelClose);
    }

    actions?.forEach(action => {
      action.addEventListener('click', handleActionClick);
    });

    return () => {
      if (panel) {
        panel.removeEventListener('calcitePanelClose', handlePanelClose);
      }
      actions?.forEach(action => {
        action.removeEventListener('click', handleActionClick);
      });
    };
  }, [navigate]);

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
        {children}
      </calcite-panel>
    </calcite-shell>
  );
}

export default CalciteShell;