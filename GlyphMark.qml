import QtQuick
import QtQuick.Shapes
import "Model.js" as Model

// One symbol, drawn as a vector outline so its ink fills `size` on the
// longest side, in one of three colourings: a flat colour, the theme accent,
// or a gradient running across it.
// The symbol text is always chosen from the plugin's own catalog or passed
// through Model.sanitizeCustom.
Item {
  id: root

  property string text: ""
  property string fontFamily: ""
  property real size: 16
  property string mode: "plain"   // "plain" | "accent" | "gradient"
  property color plainColor: "white"
  property color accentColor: "white"
  property var stops: []
  property real angle: 45

  readonly property bool gradient: mode === "gradient" && stops && stops.length >= 2
  readonly property color flatColor: mode === "plain" ? plainColor : accentColor

  // The outline is laid out once at a fixed size and scaled to fit.
  readonly property int drawSize: 64
  readonly property rect ink: probe.boundingRect
  readonly property real fit: ink.width > 0 && ink.height > 0 ? size / Math.max(ink.width, ink.height) : 1

  // The gradient runs corner to corner across the ink at `angle`.
  readonly property real radians: angle * Math.PI / 180
  readonly property real reach: (Math.abs(ink.width * Math.cos(radians)) + Math.abs(ink.height * Math.sin(radians))) / 2
  readonly property real midX: ink.x + ink.width / 2
  readonly property real midY: ink.y + ink.height / 2

  width: ink.width * fit
  height: ink.height * fit

  function at(t) {
    var c = Model.sample(root.stops, t)
    return c === "" ? root.accentColor : c
  }

  LinearGradient {
    id: sweep
    x1: root.midX - Math.cos(root.radians) * root.reach
    y1: root.midY - Math.sin(root.radians) * root.reach
    x2: root.midX + Math.cos(root.radians) * root.reach
    y2: root.midY + Math.sin(root.radians) * root.reach
    GradientStop { position: 0.0; color: root.at(0.0) }
    GradientStop { position: 0.167; color: root.at(0.167) }
    GradientStop { position: 0.333; color: root.at(0.333) }
    GradientStop { position: 0.5; color: root.at(0.5) }
    GradientStop { position: 0.667; color: root.at(0.667) }
    GradientStop { position: 0.833; color: root.at(0.833) }
    GradientStop { position: 1.0; color: root.at(1.0) }
  }

  // Measured on an unscaled copy, so fitting the drawn one doesn't feed back.
  Shape {
    id: probe
    visible: false
    ShapePath {
      strokeColor: "transparent"
      fillColor: "black"
      PathText { x: 0; y: 0; font.family: root.fontFamily; font.pixelSize: root.drawSize; text: root.text }
    }
  }

  Shape {
    id: shape
    x: -root.ink.x * root.fit
    y: -root.ink.y * root.fit
    scale: root.fit
    transformOrigin: Item.TopLeft
    preferredRendererType: Shape.CurveRenderer

    ShapePath {
      strokeColor: "transparent"
      strokeWidth: 0
      fillColor: root.flatColor
      fillGradient: root.gradient ? sweep : null

      PathText {
        x: 0
        y: 0
        font.family: root.fontFamily
        font.pixelSize: root.drawSize
        text: root.text
      }
    }
  }
}
