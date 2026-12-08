.pragma library

// Fonts the symbols come from. All of them ship with Omarchy: the logo font,
// the Nerd Font, and the Noto symbol fonts from the noto-fonts package.
var FONTS = {
  om: "omarchy",
  nf: "JetBrainsMono Nerd Font",
  sym: "Noto Sans Symbols",
  sym2: "Noto Sans Symbols 2",
  rune: "Noto Sans Runic",
  egy: "Noto Sans Egyptian Hieroglyphs",
  txt: "Noto Sans",
  math: "Noto Sans Math"
}

var MODES = ["plain", "accent", "gradient"]
var DEFAULT_GLYPH = "omarchy"
var DEFAULT_MODE = "gradient"

// Each symbol is [id, code point, font key]. Names live in i18n/en.json
// under "glyph.<id>".
var CATALOG = [
  { id: "omarchy", glyphs: [
    ["omarchy", 0xe900, "om"]
  ] },
  { id: "heraldry", glyphs: [
    ["fleur", 0xf1303, "nf"], ["crown", 0xf01a5, "nf"], ["shield", 0xf0498, "nf"],
    ["castle", 0xf011a, "nf"], ["sword", 0xf04e5, "nf"], ["swords", 0xf0787, "nf"],
    ["axe", 0xf08c8, "nf"], ["bow", 0xf1841, "nf"], ["anvil", 0xf089b, "nf"],
    ["torch", 0xf1606, "nf"], ["scroll", 0xef0d, "nf"], ["ring", 0xef0b, "nf"],
    ["knight", 0xf0858, "nf"], ["rook", 0xf085b, "nf"], ["queen", 0xf085a, "nf"],
    ["horseshoe", 0xf0a58, "nf"], ["dragon", 0xeef8, "nf"], ["unicorn", 0xf15c2, "nf"],
    ["helm", 0x2388, "sym"]
  ] },
  { id: "arcana", glyphs: [
    ["wizard-hat", 0xf1477, "nf"], ["crystal-ball", 0xf0b2f, "nf"], ["potion", 0xe231, "nf"],
    ["watching-eye", 0xf0b94, "nf"], ["yin-yang", 0xf0680, "nf"], ["skull", 0xf068c, "nf"],
    ["crossbones", 0xf0bc6, "nf"], ["coffin", 0xf0b7f, "nf"], ["gravestone", 0xf0ba2, "nf"],
    ["candle", 0xf05e2, "nf"], ["ghost", 0xf02a0, "nf"], ["bat", 0xf0b5f, "nf"],
    ["spider", 0xf11ea, "nf"], ["hourglass", 0x29d7, "math"], ["caduceus", 0x2624, "sym"],
    ["hermes-staff", 0x269a, "sym"], ["many-eyes", 0xa66e, "txt"], ["asterism", 0x2042, "txt"],
    ["floral-heart", 0x2766, "sym2"], ["florette", 0x2740, "sym2"],
    ["looped-square", 0x2318, "sym2"], ["benzene", 0x23e3, "sym"]
  ] },
  { id: "alchemy", glyphs: [ ["air", 0x1f701, "sym"], ["alch-fire", 0x1f702, "sym"],
    ["earth", 0x1f703, "sym"], ["water", 0x1f704, "sym"], ["aqua-regia", 0x1f706, "sym"],
    ["sulfur", 0x1f70d, "sym"], ["philosophers-sulfur", 0x1f70e, "sym"], ["black-sulfur", 0x1f70f, "sym"],
    ["salt", 0x1f714, "sym"], ["vitriol", 0x1f716, "sym"], ["gold", 0x1f71a, "sym"],
    ["silver", 0x1f71b, "sym"], ["crucible", 0x1f765, "sym"],
    ["retort", 0x1f76d, "sym"]
  ] },
  { id: "sky", glyphs: [
    ["moon", 0xf0f65, "nf"], ["meteor", 0xf0629, "nf"], ["shooting-star", 0xf1741, "nf"],
    ["four-point-star", 0xf0ae2, "nf"], ["orbit", 0xf0018, "nf"], ["planet", 0xe22e, "nf"],
    ["galaxy", 0xe243, "nf"], ["telescope", 0xf0b4e, "nf"], ["rocket", 0xf0463, "nf"],
    ["ufo", 0xf10c4, "nf"], ["alien", 0xf089a, "nf"],
    ["sun", 0x2609, "sym2"], ["mercury", 0x263f, "sym"], ["saturn", 0x2644, "sym"],
    ["neptune", 0x2646, "sym"], ["uranus", 0x26e2, "sym"], ["comet", 0x2604, "sym2"],
    ["chiron", 0x26b7, "sym"], ["lilith", 0x26b8, "sym"], ["ceres", 0x26b3, "sym"],
    ["pallas", 0x26b4, "sym"], ["vesta", 0x26b6, "sym"], ["node", 0x260a, "sym"],
    ["pluto", 0x2bd3, "sym2"], ["eris", 0x2bf0, "sym2"], ["sedna", 0x2bf2, "sym2"]
  ] },
  { id: "runes", glyphs: [
    ["fehu", 0x16a0, "rune"], ["ansuz", 0x16a8, "rune"], ["raido", 0x16b1, "rune"], ["gebo", 0x16b7, "rune"], ["wunjo", 0x16b9, "rune"], ["pertho", 0x16c8, "rune"], ["mannaz", 0x16d7, "rune"], ["dagaz", 0x16de, "rune"]
  ] },
  { id: "egypt", glyphs: [
    ["wedjat", 0x13080, "egy"], ["scarab", 0x131a3, "egy"], ["ankh", 0x132f9, "egy"],
    ["egy-owl", 0x13153, "egy"], ["egy-cat", 0x130e0, "egy"], ["falcon", 0x13143, "egy"], ["pyramid", 0xf1952, "nf"]
  ] },
  { id: "creatures", glyphs: [
    ["cat", 0xf011b, "nf"], ["owl", 0xf03d2, "nf"], ["crow", 0xedea, "nf"],
    ["snake", 0xf150e, "nf"], ["frog", 0xedf8, "nf"], ["otter", 0xef0a, "nf"],
    ["kiwi", 0xedff, "nf"], ["penguin", 0xf0ec0, "nf"], ["turtle", 0xf0cd7, "nf"],
    ["shark", 0xf18ba, "nf"], ["jellyfish", 0xf0f01, "nf"], ["bee", 0xf0fa1, "nf"],
    ["butterfly", 0xf1589, "nf"], ["paw", 0xf03e9, "nf"], ["dinosaur", 0xf1362, "nf"],
    ["robot", 0xf06a9, "nf"], ["ninja", 0xf0774, "nf"], ["pirate", 0xf0a08, "nf"],
    ["mask", 0xf0825, "nf"], ["drama", 0xf0d02, "nf"]
  ] },
  { id: "nature", glyphs: [
    ["fire", 0xf0238, "nf"], ["bolt", 0xf140b, "nf"], ["snowflake", 0xf0717, "nf"], ["volcano", 0xf1a83, "nf"], ["island", 0xf104f, "nf"],
    ["campfire", 0xf0edd, "nf"], ["mushroom", 0xf07df, "nf"], ["cactus", 0xf0db5, "nf"],
    ["pine", 0xf0405, "nf"], ["palm", 0xf1055, "nf"], ["clover", 0xf0816, "nf"],
    ["tulip", 0xf09f1, "nf"], ["leaf", 0xf032a, "nf"], ["feather", 0xf06d3, "nf"],
    ["diamond", 0xf01c8, "nf"], ["anchor", 0xf0031, "nf"], ["ship-wheel", 0xf0833, "nf"],
    ["compass-rose", 0xf1382, "nf"], ["lighthouse", 0xf09ff, "nf"], ["sailboat", 0xf0ec8, "nf"]
  ] },
  { id: "science", glyphs: [
    ["atom", 0xf0768, "nf"], ["dna", 0xf0684, "nf"], ["molecule", 0xf0bac, "nf"],
    ["flask", 0xf0093, "nf"], ["virus", 0xf13b6, "nf"], ["brain", 0xf09d1, "nf"],
    ["fingerprint", 0xf0237, "nf"], ["radioactive", 0xf043c, "nf"], ["biohazard", 0xf00a7, "nf"],
    ["infinity", 0xf06e4, "nf"]
  ] },
  { id: "play", glyphs: [
    ["d20", 0xf1155, "nf"], ["invader", 0xf0bc9, "nf"], ["chomper", 0xf0baf, "nf"],
    ["one-up", 0xf0bad, "nf"], ["triforce", 0xf0bd9, "nf"], ["spade", 0xf08d1, "nf"],
    ["poker-chip", 0xf0830, "nf"], ["gamepad", 0xf0297, "nf"], ["cassette", 0xf09d4, "nf"],
    ["guitar", 0xf02c4, "nf"]
  ] },
  { id: "linux", glyphs: [
    ["arch", 0xf303, "nf"], ["tux", 0xf31a, "nf"], ["hyprland", 0xf359, "nf"],
    ["neovim", 0xf36f, "nf"]
  ] }
]

var _index = null
function index() {
  if (_index) return _index
  _index = Object.create(null)
  for (var g = 0; g < CATALOG.length; g++) {
    var list = CATALOG[g].glyphs
    for (var i = 0; i < list.length; i++) {
      _index[list[i][0]] = {
        id: list[i][0], group: CATALOG[g].id,
        text: String.fromCodePoint(list[i][1]), font: FONTS[list[i][2]]
      }
    }
  }
  return _index
}

function find(id) {
  var key = String(id || "")
  var table = index()
  return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : null
}

function groups() {
  var out = []
  for (var g = 0; g < CATALOG.length; g++) {
    var items = []
    for (var i = 0; i < CATALOG[g].glyphs.length; i++) items.push(find(CATALOG[g].glyphs[i][0]))
    out.push({ id: CATALOG[g].id, glyphs: items })
  }
  return out
}

// Symbols in reading order, for keyboard navigation.
function flat() {
  var out = []
  for (var g = 0; g < CATALOG.length; g++)
    for (var i = 0; i < CATALOG[g].glyphs.length; i++) out.push(CATALOG[g].glyphs[i][0])
  return out
}

function normalizeMode(value) {
  var mode = String(value || "").toLowerCase()
  return MODES.indexOf(mode) >= 0 ? mode : DEFAULT_MODE
}

// A custom symbol is one visible character the user pasted: a single code
// point, optionally followed by a variation selector. Anything else (spaces,
// control or formatting characters, longer text) is refused.
function sanitizeCustom(value) {
  var points = Array.from(String(value || "").trim())
  if (points.length === 0 || points.length > 2) return ""
  var cp = points[0].codePointAt(0)
  if (cp <= 0x20 || (cp >= 0x7f && cp <= 0xa0)) return ""
  if (cp >= 0xd800 && cp <= 0xdfff) return ""
  if ((cp >= 0x200b && cp <= 0x200f) || (cp >= 0x2028 && cp <= 0x202f) || (cp >= 0x2060 && cp <= 0x206f)) return ""
  if (cp === 0xfeff || (cp & 0xfffe) === 0xfffe) return ""
  if (points.length === 2) {
    var vs = points[1].codePointAt(0)
    if (vs !== 0xfe0e) return points[0]   // keep text presentation only; emoji stay monochrome-free
    return points[0] + points[1]
  }
  return points[0]
}

// What the bar draws for a pair of settings. A custom symbol wins when the
// chosen id is "custom"; an unknown id falls back to the Omarchy logo.
function resolve(glyphId, custom) {
  if (String(glyphId || "") === "custom") {
    var text = sanitizeCustom(custom)
    if (text !== "") return { id: "custom", group: "custom", text: text, font: FONTS.nf }
  }
  return find(glyphId) || find(DEFAULT_GLYPH)
}

function hex2(n) {
  var s = Math.max(0, Math.min(255, Math.round(n))).toString(16)
  return s.length < 2 ? "0" + s : s
}

function parseHex(value) {
  var m = String(value || "").match(/^#?([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?$/)
  if (!m) return null
  var n = parseInt(m[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function tomlColors(raw) {
  var out = {}
  var lines = String(raw || "").substring(0, 65536).split("\n")
  for (var i = 0; i < lines.length; i++) {
    var m = lines[i].match(/^\s*([A-Za-z0-9_]+)\s*=\s*["'](#[0-9A-Fa-f]{6})["']/)
    if (m) out[m[1]] = m[2].toLowerCase()
  }
  return out
}

// The gradient for a theme, read from its colors.toml. A theme's own active
// window border gradient is used when it has at least two different colours;
// otherwise one is built from its palette.
function parseGradient(raw) {
  var text = String(raw || "").substring(0, 65536)
  var line = text.match(/^\s*hyprland_active_border\s*=\s*["']([^"'\n]{1,400})["']/m)
  var stops = []
  var angle = 45
  if (line) {
    var re = /rgba?\(\s*([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?\s*\)|(-?\d{1,3})deg/g
    var m
    while ((m = re.exec(line[1])) !== null && stops.length < 8) {
      if (m[1]) stops.push("#" + m[1].toLowerCase())
      else angle = ((parseInt(m[2], 10) % 360) + 360) % 360
    }
  }
  if (distinct(stops) < 2) {
    var c = tomlColors(text)
    var picks = [c.accent || c.color4, c.magenta || c.color5, c.blue || c.color4, c.cyan || c.color6]
    stops = []
    for (var i = 0; i < picks.length; i++) if (picks[i] && stops.indexOf(picks[i]) < 0) stops.push(picks[i])
    angle = 45
  }
  return { stops: stops, angle: angle }
}

function distinct(list) {
  var seen = {}
  var n = 0
  for (var i = 0; i < list.length; i++) if (!seen[list[i]]) { seen[list[i]] = true; n++ }
  return n
}

// Colour at position t (0..1) along evenly spaced stops.
function sample(stops, t) {
  if (!stops || stops.length === 0) return ""
  if (stops.length === 1) return stops[0]
  var p = Math.max(0, Math.min(1, t)) * (stops.length - 1)
  var i = Math.min(stops.length - 2, Math.floor(p))
  var a = parseHex(stops[i])
  var b = parseHex(stops[i + 1])
  if (!a || !b) return stops[i]
  var f = p - i
  return "#" + hex2(a[0] + (b[0] - a[0]) * f) + hex2(a[1] + (b[1] - a[1]) * f) + hex2(a[2] + (b[2] - a[2]) * f)
}
