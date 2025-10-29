function SharedPanel() {
  const handleThemeToggle = (event) => {
    const isDark = event.target.checked
    document.body.classList.toggle('calcite-mode-dark', isDark)
  }

  return (
    <calcite-shell-panel slot="panel-start" width-scale="s" displayMode="float">
      <calcite-panel heading="Settings">
        <calcite-block heading="Theme" open>
          <calcite-label layout="inline">
            <calcite-switch onCalciteSwitchChange={handleThemeToggle}></calcite-switch>
            Dark Mode
          </calcite-label>
        </calcite-block>
      </calcite-panel>
    </calcite-shell-panel>
  )
}

export default SharedPanel