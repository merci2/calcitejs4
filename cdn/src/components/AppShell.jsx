import { useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function AppShell({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const shellPanelRef = useRef(null)
  const panelRef = useRef(null)
  const actionBarRef = useRef(null)

  useEffect(() => {
    const shellPanel = shellPanelRef.current
    const panel = panelRef.current
    const actionBar = actionBarRef.current
    
    if (!shellPanel || !panel || !actionBar) return

    const actions = actionBar.querySelectorAll("calcite-action")

    const handleActionClick = (event, targetPath, actionIndex) => {
      event.preventDefault()
      event.stopPropagation()
      
      // Navigation zu anderer Seite
      if (targetPath && targetPath !== location.pathname) {
        navigate(targetPath)
        return
      }
      
      // Panel toggle nur wenn auf derselben Seite geklickt wird
      actions.forEach((action, index) => {
        action.active = index === actionIndex
      })
      
      // Panel öffnen/schließen
      panel.closed = !panel.closed
      panel.heading = event.target.text
    }

    // Panel Close Event Handler (für das X-Button)
    const handlePanelClose = (event) => {
      panel.closed = true
      actions.forEach(action => action.active = false)
    }

    // Action Bar Toggle Event Handler
    const handleActionBarToggle = (event) => {
      console.log('Action Bar toggled, expanded:', actionBar.expanded)
    }

    // Event listeners für Actions
    const paths = ['/page1', '/page2', '/page3', '/page4', '/page5']
    const clickHandlers = []
    
    actions.forEach((action, index) => {
      const handler = (event) => handleActionClick(event, paths[index], index)
      action.addEventListener("click", handler)
      clickHandlers.push({ action, handler })
    })

    // Panel und Action Bar Events
    panel.addEventListener('calcitePanelClose', handlePanelClose)
    actionBar.addEventListener('calciteActionBarToggle', handleActionBarToggle)

    // Dark mode toggle
    const toggle = panel.querySelector('calcite-switch')
    const toggleHandler = (event) => {
      document.body.classList.toggle('calcite-mode-dark', event.target.checked)
    }
    
    if (toggle) {
      toggle.addEventListener('calciteSwitchChange', toggleHandler)
    }

    // Cleanup
    return () => {
      clickHandlers.forEach(({ action, handler }) => {
        action.removeEventListener("click", handler)
      })
      panel.removeEventListener('calcitePanelClose', handlePanelClose)
      actionBar.removeEventListener('calciteActionBarToggle', handleActionBarToggle)
      if (toggle) {
        toggle.removeEventListener('calciteSwitchChange', toggleHandler)
      }
    }
  }, [navigate, location.pathname])

  // Bestimme aktive Action basierend auf aktueller Route
  const getActiveIndex = () => {
    switch (location.pathname) {
      case '/page1':
      case '/':
        return 0
      case '/page2':
        return 1
      case '/page3':
        return 2
      case '/page4':
        return 3
      case '/page5':
        return 4
      default:
        return 0
    }
  }

  const activeIndex = getActiveIndex()
  const pageNames = ['Page 1', 'Page 2', 'Page 3', 'Page 4', 'Page 5']

  return (
    <calcite-shell>
      <calcite-shell-panel 
        ref={shellPanelRef}
        slot="panel-start" 
        position="start"
        display-mode="dock"
      >
        {/* Action Bar - muss expand-disabled="false" haben für den Toggle-Button */}
        <calcite-action-bar 
          ref={actionBarRef}
          slot="action-bar"
          expand-disabled="false"
        >
          <calcite-action 
            text="Page 1" 
            icon="dashboard" 
            text-enabled
            active={activeIndex === 0}
          ></calcite-action>
          <calcite-action 
            text="Page 2" 
            icon="graph-time-series" 
            text-enabled
            active={activeIndex === 1}
          ></calcite-action>
          <calcite-action 
            text="Page 3" 
            icon="map" 
            text-enabled
            active={activeIndex === 2}
          ></calcite-action>
          <calcite-action 
            text="Page 4" 
            icon="file-report" 
            text-enabled
            active={activeIndex === 3}
          ></calcite-action>
          <calcite-action 
            text="Page 5" 
            icon="gear" 
            text-enabled
            active={activeIndex === 4}
          ></calcite-action>
        </calcite-action-bar>
        
        {/* Panel - OHNE closed, damit es sichtbar ist */}
        <calcite-panel 
          ref={panelRef} 
          heading={pageNames[activeIndex]} 
          closable
        >
          <calcite-block heading="Theme" collapsible open>
            <calcite-label layout="inline">
              <calcite-switch></calcite-switch>
              Dark Mode
            </calcite-label>
          </calcite-block>
        </calcite-panel>
      </calcite-shell-panel>
      
      <calcite-panel heading="Content">
        {children}
      </calcite-panel>
    </calcite-shell>
  )
}

export default AppShell