function Page1Content() {
  return (
    <div style={{ padding: '24px', height: '100vh', overflow: 'auto' }}>
      <calcite-card>
        <h2 slot="heading">Dashboard Overview</h2>
        <div slot="subtitle">Welcome to your main dashboard</div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginTop: '20px' }}>
          <calcite-card>
            <h3 slot="heading">Sales Performance</h3>
            <calcite-progress type="determinate" value="0.75" text="75% of target reached"></calcite-progress>
            <calcite-chip slot="footer-end" appearance="solid" color="green">+15%</calcite-chip>
          </calcite-card>
          
          <calcite-card>
            <h3 slot="heading">User Activity</h3>
            <calcite-progress type="determinate" value="0.60" text="60% active users"></calcite-progress>
            <calcite-chip slot="footer-end" appearance="solid" color="blue">+8%</calcite-chip>
          </calcite-card>
          
          <calcite-card>
            <h3 slot="heading">System Status</h3>
            <calcite-notice open>
              <div slot="message">All systems operational</div>
            </calcite-notice>
            <calcite-chip slot="footer-end" appearance="solid" color="green">Online</calcite-chip>
          </calcite-card>
        </div>
      </calcite-card>
    </div>
  )
}

export default Page1Content