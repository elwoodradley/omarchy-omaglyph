import QtQuick
import qs.Commons
import qs.Commons as Commons
import qs.Ui
import "Model.js" as Model

// The picker card: how the symbol is coloured, the symbols themselves in
// groups, and a field for pasting one of your own. Hovering previews on the
// bar; clicking keeps it.
PanelKeyCatcher {
  id: root

  property var strings: null
  property string glyphId: ""
  property string custom: ""
  property string mode: "plain"
  property var stops: []
  property real angle: 45
  property string saveError: ""
  property real maxListHeight: Style.space(380)

  readonly property color fg: Commons.Color.popups.text
  readonly property var groups: Model.groups()
  readonly property var order: Model.flat()
  readonly property int columns: Math.max(1, Math.floor(width / Style.space(34)))
  readonly property int cell: Math.floor(width / columns)
  readonly property real chromeHeight: implicitHeight - flick.height

  property string hovered: ""
  property int cursor: -1
  property bool customError: false
  property var cells: ({})

  signal previewed(string glyph, string custom, string mode)
  signal previewCleared()
  signal picked(string glyph)
  signal customPicked(string text)
  signal modePicked(string mode)

  function t(key) { return strings ? strings.t(key) : key }

  readonly property string pointedId: hovered !== "" ? hovered : (cursor >= 0 ? order[cursor] : "")
  readonly property string status: saveError !== "" ? saveError
    : pointedId !== "" ? t("glyph." + pointedId)
    : glyphId === "custom" && custom !== "" ? t("picker.customInUse")
    : t("glyph." + (Model.find(glyphId) ? glyphId : Model.DEFAULT_GLYPH))

  function point(id) {
    if (id === "") previewCleared()
    else previewed(id, "", "")
  }

  function moveCursor(dx, dy) {
    var start = cursor >= 0 ? cursor : Math.max(0, order.indexOf(glyphId))
    var next = cursor < 0 ? start : start + dx + dy * columns
    cursor = Math.max(0, Math.min(order.length - 1, next))
    hovered = ""
    point(order[cursor])
    var item = cells[order[cursor]]
    if (!item) return
    var top = item.mapToItem(flick.contentItem, 0, 0).y
    if (top < flick.contentY) flick.contentY = Math.max(0, top - cell)
    else if (top + cell > flick.contentY + flick.height)
      flick.contentY = Math.min(flick.contentHeight - flick.height, top + cell * 2 - flick.height)
  }

  function submitCustom() {
    var text = Model.sanitizeCustom(field.text)
    customError = text === ""
    if (text === "") return
    customPicked(text)
    field.text = ""
    root.forceActiveFocus()
  }

  implicitHeight: column.implicitHeight
  blocked: field.activeFocus

  onMoveRequested: function(dx, dy) { moveCursor(dx, dy) }
  onActivateRequested: if (cursor >= 0) picked(order[cursor])
  onTabRequested: function(direction) {
    var i = Model.MODES.indexOf(mode)
    modePicked(Model.MODES[(i + direction + Model.MODES.length) % Model.MODES.length])
  }

  Column {
    id: column
    width: parent.width
    spacing: Style.space(10)

    ButtonGroup {
      focusable: false
      foreground: root.fg
      value: root.mode
      options: [
        { value: "plain", label: root.t("mode.plain") },
        { value: "accent", label: root.t("mode.accent") },
        { value: "gradient", label: root.t("mode.gradient") }
      ]
      onChanged: function(value) { root.modePicked(value) }
      onHovered: function(index, isHovered) {
        if (isHovered) root.previewed("", "", Model.MODES[index])
        else root.previewCleared()
      }
    }

    Flickable {
      id: flick
      width: parent.width
      height: Math.min(list.implicitHeight, root.maxListHeight)
      contentWidth: width
      contentHeight: list.implicitHeight
      clip: true
      boundsBehavior: Flickable.StopAtBounds

      Column {
        id: list
        width: flick.width
        spacing: Style.space(8)

        Repeater {
          model: root.groups

          delegate: Column {
            id: section
            required property var modelData
            width: list.width
            spacing: Style.space(2)

            PanelSectionHeader {
              foreground: root.fg
              text: root.t("group." + section.modelData.id)
            }

            Flow {
              width: parent.width

              Repeater {
                model: section.modelData.glyphs

                delegate: Rectangle {
                  id: tile
                  required property var modelData
                  readonly property bool chosen: root.glyphId === modelData.id
                  readonly property bool pointed: root.pointedId === modelData.id
                  width: root.cell
                  height: root.cell
                  radius: Style.cornerRadius
                  color: chosen ? Style.selectedFillFor(root.fg, Commons.Color.accent)
                    : pointed ? Style.hoverFillFor(root.fg, Commons.Color.accent) : "transparent"
                  border.width: chosen ? 1 : 0
                  border.color: Style.selectedBorderFor(root.fg, Commons.Color.accent)

                  Component.onCompleted: root.cells[modelData.id] = tile

                  GlyphMark {
                    anchors.centerIn: parent
                    text: tile.modelData.text
                    fontFamily: tile.modelData.font
                    size: Style.space(18)
                    mode: tile.chosen || tile.pointed ? root.mode : "plain"
                    plainColor: root.fg
                    accentColor: Commons.Color.accent
                    stops: root.stops
                    angle: root.angle
                  }

                  MouseArea {
                    anchors.fill: parent
                    hoverEnabled: true
                    cursorShape: Qt.PointingHandCursor
                    onEntered: { root.cursor = -1; root.hovered = tile.modelData.id; root.point(tile.modelData.id) }
                    onExited: if (root.hovered === tile.modelData.id) { root.hovered = ""; root.point("") }
                    onClicked: root.picked(tile.modelData.id)
                  }
                }
              }
            }
          }
        }
      }
    }

    Row {
      width: parent.width
      spacing: Style.space(8)

      TextField {
        id: field
        width: parent.width - useButton.width - parent.spacing
        foreground: root.fg
        maximumLength: 8
        placeholderText: root.t("picker.customHint")
        onTextEdited: {
          root.customError = false
          var text = Model.sanitizeCustom(field.text)
          if (text !== "") root.previewed("custom", text, "")
          else root.previewCleared()
        }
        onAccepted: root.submitCustom()
      }

      Button {
        id: useButton
        text: root.t("picker.use")
        foreground: root.fg
        bordered: true
        onClicked: root.submitCustom()
      }
    }

    Text {
      textFormat: Text.PlainText
      width: parent.width
      text: root.customError ? root.t("picker.customInvalid") : root.status
      color: root.customError || root.saveError !== "" ? Commons.Color.urgent : root.fg
      opacity: root.customError || root.saveError !== "" ? 1 : 0.7
      font.family: Style.font.family
      font.pixelSize: Style.font.bodySmall
      elide: Text.ElideRight
    }
  }
}
