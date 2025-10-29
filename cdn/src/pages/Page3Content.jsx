export default function Page3Content() {
  return (
    <div style={{ padding: '24px', height: '100vh', overflow: 'auto' }}>
      <calcite-card>
        <h2 slot="heading">Interactive Maps</h2>
        <div slot="subtitle">Geographic data visualization and mapping tools</div>
        
        <div style={{ marginTop: '20px', height: '500px', backgroundColor: '#f8f9fa', border: '2px dashed #dee2e6', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
          <div style={{ textAlign: 'center', color: '#6c757d' }}>
            <calcite-icon icon="map" scale="l"></calcite-icon>
            <h3>Map Container</h3>
            <p>Here would be your interactive map component</p>
            <calcite-button appearance="outline">Load Map</calcite-button>
          </div>
        </div>
        
        <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          <calcite-card>
            <h4 slot="heading">Location Data</h4>
            <calcite-list>
              <calcite-list-item label="Berlin" description="52.5200° N, 13.4050° E"></calcite-list-item>
              <calcite-list-item label="Munich" description="48.1351° N, 11.5820° E"></calcite-list-item>
              <calcite-list-item label="Hamburg" description="53.5511° N, 9.9937° E"></calcite-list-item>
            </calcite-list>
          </calcite-card>
          
          <calcite-card>
            <h4 slot="heading">Map Controls</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <calcite-button width="full" appearance="outline">Zoom to Extent</calcite-button>
              <calcite-button width="full" appearance="outline">Measure Distance</calcite-button>
              <calcite-button width="full" appearance="outline">Add Marker</calcite-button>
            </div>
          </calcite-card>
        </div>
      </calcite-card>
    </div>
  )
}