import { useNavigate, useLocation } from 'react-router-dom'

function SharedActionBar() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigation = (path) => {
    navigate(path)
  }

  return (
    <calcite-action-bar slot="action-bar" expand-disabled="false">
      <calcite-action-group>
        <calcite-action 
          text="Page 1" 
          icon="dashboard"
          active={location.pathname === '/' || location.pathname === '/page1'}
          onClick={() => handleNavigation('/page1')}
        ></calcite-action>
        <calcite-action 
          text="Page 2" 
          icon="graph-time-series"
          active={location.pathname === '/page2'}
          onClick={() => handleNavigation('/page2')}
        ></calcite-action>
        <calcite-action 
          text="Page 3" 
          icon="map"
          active={location.pathname === '/page3'}
          onClick={() => handleNavigation('/page3')}
        ></calcite-action>
        <calcite-action 
          text="Page 4" 
          icon="file-report"
          active={location.pathname === '/page4'}
          onClick={() => handleNavigation('/page4')}
        ></calcite-action>
        <calcite-action 
          text="Page 5" 
          icon="gear"
          active={location.pathname === '/page5'}
          onClick={() => handleNavigation('/page5')}
        ></calcite-action>
      </calcite-action-group>
    </calcite-action-bar>
  )
}

export default SharedActionBar