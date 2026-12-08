import QtQuick
import Quickshell.Io
import qs.Commons
import qs.Commons as Commons
import qs.Ui
import "Model.js" as Model

// The Omarchy menu button with a symbol and colouring of your choice.
// Left-click: Omarchy menu. Right-click: terminal. Middle-click: the picker.
Panel {
  id: root
  moduleName: "io.github.elwoodradley.omaglyph"
  ipcTarget: "omaglyph"

  Commons.Translations { id: strings; directory: Qt.resolvedUrl("i18n") }

  readonly property string glyphId: String(setting("glyph", Model.DEFAULT_GLYPH))
  readonly property string custom: Model.sanitizeCustom(setting("custom", ""))
  readonly property string mode: Model.normalizeMode(setting("mode", Model.DEFAULT_MODE))

  // What the picker is pointing at, shown on the bar until it is chosen or left.
  property var preview: null
  readonly property var shown: Model.resolve(preview ? preview.glyph : glyphId, preview ? preview.custom : custom)
  readonly property string shownMode: preview && preview.mode ? preview.mode : mode

  property var themeGradient: ({ stops: [], angle: 45 })
  readonly property var stops: themeGradient.stops.length >= 2
    ? themeGradient.stops : [String(Commons.Color.accent), String(Commons.Color.foreground)]
  property string saveError: ""

  implicitWidth: button.implicitWidth
  implicitHeight: button.implicitHeight

  onOpenedChanged: if (!opened) preview = null

  function save(values) {
    var next = Object.assign({}, settings, values)
    if (JSON.stringify(next) === JSON.stringify(settings)) { saveError = ""; return }
    var api = bar ? bar.shell : null
    if (api && typeof api.updateEntryInline === "function" && api.updateEntryInline(moduleName, next)) saveError = ""
    else saveError = strings.t("picker.saveFailed")
  }

  // The gradient is the theme's own active window border, read from its
  // colors.toml. The shell swaps themes in place, so re-read when its colours move.
  FileView {
    id: themeFile
    path: Commons.Color.currentThemePath + "/colors.toml"
    watchChanges: true
    printErrors: false
    onLoaded: root.themeGradient = Model.parseGradient(text())
    onLoadFailed: root.themeGradient = Model.parseGradient("")
    onFileChanged: reload()
  }
  Timer { id: themeReload; interval: 250; onTriggered: themeFile.reload() }
  Connections {
    target: Commons.Color
    function onAccentChanged() { themeReload.restart() }
    function onBackgroundChanged() { themeReload.restart() }
    function onForegroundChanged() { themeReload.restart() }
  }

  readonly property bool gradientShown: shownMode === "gradient"

  // The stock button draws the symbol, so plain and accent look and sit
  // exactly like every other bar icon. For a gradient it draws nothing and
  // the same symbol is painted over it.
  BarIconButton {
    id: button
    anchors.fill: parent
    bar: root.bar
    text: root.shown.text
    fontFamily: root.shown.font
    foreground: root.gradientShown ? "transparent"
      : root.shownMode === "accent" ? Commons.Color.accent : root.barForeground
    onPressed: function(b) {
      if (!root.bar) return
      if (b === Qt.MiddleButton) { root.toggle(); return }
      if (root.opened) root.close()
      if (b === Qt.RightButton) root.bar.run("xdg-terminal-exec")
      else root.bar.run("omarchy-shell shell toggle omarchy.menu '{\"menu\":\"root\"}'")
    }
  }

  GlyphMark {
    visible: root.gradientShown
    anchors.centerIn: button
    scale: button.pressScale
    text: root.shown.text
    fontFamily: root.shown.font
    size: Style.bar.iconSize
    mode: "gradient"
    accentColor: Commons.Color.accent
    stops: root.stops
    angle: root.themeGradient.angle
  }

  KeyboardPanel {
    id: panel
    anchorItem: button
    owner: root
    bar: root.bar
    open: root.opened
    focusTarget: picker
    contentWidth: fittedContentWidth(Style.space(432))
    contentHeight: fittedContentHeight(picker.implicitHeight, Style.space(620))

    Picker {
      id: picker
      anchors.left: parent.left
      anchors.right: parent.right
      strings: strings
      glyphId: root.glyphId
      custom: root.custom
      mode: root.mode
      stops: root.stops
      angle: root.themeGradient.angle
      saveError: root.saveError
      maxListHeight: panel.availableCardHeight > 0
        ? Math.max(Style.space(140), Math.min(Style.space(380), panel.availableCardHeight - panel.verticalContentInset - chromeHeight))
        : Style.space(380)

      onCloseRequested: root.close()
      onPreviewed: function(glyph, custom, mode) {
        root.preview = { glyph: glyph || root.glyphId, custom: custom || root.custom, mode: mode }
      }
      onPreviewCleared: root.preview = null
      onPicked: function(glyph) { root.preview = null; root.save({ glyph: glyph }) }
      onCustomPicked: function(text) { root.preview = null; root.save({ glyph: "custom", custom: text }) }
      onModePicked: function(mode) { root.preview = null; root.save({ mode: mode }) }
    }
  }
}
