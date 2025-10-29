export default function Page4Content() {
  return (
    <div style={{ padding: '24px', height: '100vh', overflow: 'auto' }}>
      <calcite-card>
        <h2 slot="heading">Reports & Documentation</h2>
        <div slot="subtitle">Generate and manage your business reports</div>
        
        <div style={{ marginTop: '20px' }}>
          <calcite-accordion>
            <calcite-accordion-item heading="Monthly Reports" expanded>
              <calcite-list>
                <calcite-list-item label="October 2025 Report" description="Sales and performance metrics">
                  <calcite-button slot="actions-end" appearance="transparent" icon-start="download">Download</calcite-button>
                </calcite-list-item>
                <calcite-list-item label="September 2025 Report" description="Sales and performance metrics">
                  <calcite-button slot="actions-end" appearance="transparent" icon-start="download">Download</calcite-button>
                </calcite-list-item>
                <calcite-list-item label="August 2025 Report" description="Sales and performance metrics">
                  <calcite-button slot="actions-end" appearance="transparent" icon-start="download">Download</calcite-button>
                </calcite-list-item>
              </calcite-list>
            </calcite-accordion-item>
            
            <calcite-accordion-item heading="Quarterly Reports">
              <calcite-list>
                <calcite-list-item label="Q3 2025 Report" description="Comprehensive quarterly analysis">
                  <calcite-button slot="actions-end" appearance="transparent" icon-start="download">Download</calcite-button>
                </calcite-list-item>
                <calcite-list-item label="Q2 2025 Report" description="Comprehensive quarterly analysis">
                  <calcite-button slot="actions-end" appearance="transparent" icon-start="download">Download</calcite-button>
                </calcite-list-item>
              </calcite-list>
            </calcite-accordion-item>
            
            <calcite-accordion-item heading="Custom Reports">
              <div style={{ padding: '16px' }}>
                <calcite-label>
                  Report Name
                  <calcite-input placeholder="Enter report name"></calcite-input>
                </calcite-label>
                <calcite-label>
                  Date Range
                  <calcite-input-date-picker></calcite-input-date-picker>
                </calcite-label>
                <calcite-button width="full" appearance="solid" style={{ marginTop: '16px' }}>
                  Generate Custom Report
                </calcite-button>
              </div>
            </calcite-accordion-item>
          </calcite-accordion>
        </div>
        
        <div style={{ marginTop: '24px' }}>
          <calcite-card>
            <h3 slot="heading">Report Statistics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '16px' }}>
              <calcite-value-list>
                <calcite-value-list-item label="Total Reports" value="247"></calcite-value-list-item>
                <calcite-value-list-item label="This Month" value="23"></calcite-value-list-item>
                <calcite-value-list-item label="Downloads" value="1,456"></calcite-value-list-item>
              </calcite-value-list>
            </div>
          </calcite-card>
        </div>
      </calcite-card>
    </div>
  )
}