export default function Page2Content() {
  return (
    <div style={{ padding: '24px', height: '100vh', overflow: 'auto' }}>
      <calcite-card>
        <h2 slot="heading">Analytics Dashboard</h2>
        <div slot="subtitle">Detailed performance metrics and insights</div>
        
        <div style={{ marginTop: '20px' }}>
          <calcite-tabs>
            <calcite-tab-nav slot="title-group">
              <calcite-tab-title>Revenue</calcite-tab-title>
              <calcite-tab-title>Traffic</calcite-tab-title>
              <calcite-tab-title>Conversions</calcite-tab-title>
            </calcite-tab-nav>
            
            <calcite-tab>
              <h3>Revenue Analytics</h3>
              <p>Monthly revenue trends and forecasting data would be displayed here.</p>
              <calcite-card>
                <h4 slot="heading">Q4 Performance</h4>
                <calcite-value-list>
                  <calcite-value-list-item label="Total Revenue" value="€156,789"></calcite-value-list-item>
                  <calcite-value-list-item label="Growth Rate" value="+23.5%"></calcite-value-list-item>
                  <calcite-value-list-item label="Profit Margin" value="34.2%"></calcite-value-list-item>
                </calcite-value-list>
              </calcite-card>
            </calcite-tab>
            
            <calcite-tab>
              <h3>Traffic Analytics</h3>
              <p>Website traffic patterns and user behavior analysis.</p>
              <calcite-card>
                <h4 slot="heading">Traffic Sources</h4>
                <calcite-list>
                  <calcite-list-item label="Organic Search" description="45.2% of total traffic"></calcite-list-item>
                  <calcite-list-item label="Direct" description="28.7% of total traffic"></calcite-list-item>
                  <calcite-list-item label="Social Media" description="16.1% of total traffic"></calcite-list-item>
                  <calcite-list-item label="Email" description="10.0% of total traffic"></calcite-list-item>
                </calcite-list>
              </calcite-card>
            </calcite-tab>
            
            <calcite-tab>
              <h3>Conversion Analytics</h3>
              <p>Conversion rates and optimization opportunities.</p>
              <calcite-card>
                <h4 slot="heading">Conversion Funnel</h4>
                <calcite-value-list>
                  <calcite-value-list-item label="Visitors" value="12,456"></calcite-value-list-item>
                  <calcite-value-list-item label="Leads" value="2,891"></calcite-value-list-item>
                  <calcite-value-list-item label="Customers" value="456"></calcite-value-list-item>
                  <calcite-value-list-item label="Conversion Rate" value="3.66%"></calcite-value-list-item>
                </calcite-value-list>
              </calcite-card>
            </calcite-tab>
          </calcite-tabs>
        </div>
      </calcite-card>
    </div>
  )
}