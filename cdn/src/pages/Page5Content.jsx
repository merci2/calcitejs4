export default function Page5Content() {
  return (
    <div style={{ padding: '24px', height: '100vh', overflow: 'auto' }}>
      <calcite-card>
        <h2 slot="heading">Application Settings</h2>
        <div slot="subtitle">Configure your application preferences and account settings</div>
        
        <div style={{ marginTop: '20px' }}>
          <calcite-tabs>
            <calcite-tab-nav slot="title-group">
              <calcite-tab-title>General</calcite-tab-title>
              <calcite-tab-title>Notifications</calcite-tab-title>
              <calcite-tab-title>Security</calcite-tab-title>
            </calcite-tab-nav>
            
            <calcite-tab>
              <h3>General Settings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
                <calcite-label>
                  Language
                  <calcite-select>
                    <calcite-option selected>Deutsch</calcite-option>
                    <calcite-option>English</calcite-option>
                    <calcite-option>Français</calcite-option>
                    <calcite-option>Español</calcite-option>
                  </calcite-select>
                </calcite-label>
                
                <calcite-label>
                  Time Zone
                  <calcite-select>
                    <calcite-option selected>Europe/Berlin (CET)</calcite-option>
                    <calcite-option>Europe/London (GMT)</calcite-option>
                    <calcite-option>America/New_York (EST)</calcite-option>
                  </calcite-select>
                </calcite-label>
                
                <calcite-label>
                  Theme
                  <calcite-segmented-control>
                    <calcite-segmented-control-item value="light" checked>Light</calcite-segmented-control-item>
                    <calcite-segmented-control-item value="dark">Dark</calcite-segmented-control-item>
                    <calcite-segmented-control-item value="auto">Auto</calcite-segmented-control-item>
                  </calcite-segmented-control>
                </calcite-label>
              </div>
            </calcite-tab>
            
            <calcite-tab>
              <h3>Notification Settings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <calcite-label layout="inline">
                  <calcite-checkbox checked></calcite-checkbox>
                  Email notifications for new reports
                </calcite-label>
                <calcite-label layout="inline">
                  <calcite-checkbox checked></calcite-checkbox>
                  SMS alerts for system issues
                </calcite-label>
                <calcite-label layout="inline">
                  <calcite-checkbox></calcite-checkbox>
                  Weekly summary emails
                </calcite-label>
                <calcite-label layout="inline">
                  <calcite-checkbox></calcite-checkbox>
                  Marketing communications
                </calcite-label>
                <calcite-label layout="inline">
                  <calcite-checkbox checked></calcite-checkbox>
                  Security alerts
                </calcite-label>
              </div>
            </calcite-tab>
            
            <calcite-tab>
              <h3>Security Settings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
                <calcite-card>
                  <h4 slot="heading">Password</h4>
                  <calcite-button width="full" appearance="outline">Change Password</calcite-button>
                </calcite-card>
                
                <calcite-card>
                  <h4 slot="heading">Two-Factor Authentication</h4>
                  <calcite-label layout="inline">
                    <calcite-checkbox></calcite-checkbox>
                    Enable 2FA
                  </calcite-label>
                  <calcite-button width="full" appearance="outline" style={{ marginTop: '8px' }}>
                    Configure 2FA
                  </calcite-button>
                </calcite-card>
                
                <calcite-card>
                  <h4 slot="heading">Session Management</h4>
                  <calcite-button width="full" appearance="outline" color="red">
                    Sign Out All Devices
                  </calcite-button>
                </calcite-card>
              </div>
            </calcite-tab>
          </calcite-tabs>
        </div>
      </calcite-card>
    </div>
  )
}