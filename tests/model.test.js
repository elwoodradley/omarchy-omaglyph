// Run: node tests/model.test.js
const fs = require("fs")
const path = require("path")
const assert = require("assert")

const src = fs.readFileSync(path.join(__dirname, "..", "Model.js"), "utf8").replace(/^\.pragma library\s*/, "")
const M = new Function(src + "\nreturn { CATALOG, FONTS, MODES, DEFAULT_GLYPH, DEFAULT_MODE, find, groups, flat, normalizeMode, sanitizeCustom, resolve, parseGradient, sample, tomlColors }")()
const strings = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "i18n", "en.json"), "utf8"))

// Catalog: unique ids, known fonts, one code point each, and a name for everything
const ids = M.flat()
assert.strictEqual(new Set(ids).size, ids.length)
assert.ok(ids.length >= 150)
for (const group of M.CATALOG) {
  assert.ok(strings["group." + group.id], "no name for group " + group.id)
  for (const [id, cp, font] of group.glyphs) {
    assert.ok(/^[a-z0-9-]+$/.test(id), id)
    assert.ok(M.FONTS[font], "unknown font for " + id)
    assert.ok(Number.isInteger(cp) && cp > 0x20 && cp <= 0x10ffff, id)
    assert.ok(strings["glyph." + id], "no name for " + id)
    assert.strictEqual(Array.from(M.find(id).text).length, 1)
  }
}
assert.strictEqual(M.find("fleur").text, String.fromCodePoint(0xf1303))
assert.strictEqual(M.find("nope"), null)
assert.strictEqual(M.find("__proto__"), null)
assert.strictEqual(M.groups()[0].glyphs[0].id, "omarchy")

// Modes
assert.strictEqual(M.normalizeMode("ACCENT"), "accent")
assert.strictEqual(M.normalizeMode("rainbow"), M.DEFAULT_MODE)
assert.strictEqual(M.normalizeMode(undefined), M.DEFAULT_MODE)

// Custom symbols: one visible character, nothing else
assert.strictEqual(M.sanitizeCustom(" λ "), "λ")
assert.strictEqual(M.sanitizeCustom(String.fromCodePoint(0xf1303)), String.fromCodePoint(0xf1303))
assert.strictEqual(M.sanitizeCustom("☠︎"), "☠︎")
assert.strictEqual(M.sanitizeCustom("☠️"), "☠")
assert.strictEqual(M.sanitizeCustom("ab"), "a")
assert.strictEqual(M.sanitizeCustom("abc"), "")
assert.strictEqual(M.sanitizeCustom(""), "")
assert.strictEqual(M.sanitizeCustom("\n"), "")
assert.strictEqual(M.sanitizeCustom("​"), "")
assert.strictEqual(M.sanitizeCustom("‮"), "")
assert.strictEqual(M.sanitizeCustom("﻿"), "")
assert.strictEqual(M.sanitizeCustom("<img src=x>"), "")
assert.strictEqual(M.sanitizeCustom(null), "")

// Resolve: custom wins only when chosen and valid; unknown falls back to the logo
assert.strictEqual(M.resolve("custom", "λ").text, "λ")
assert.strictEqual(M.resolve("custom", "").id, M.DEFAULT_GLYPH)
assert.strictEqual(M.resolve("skull", "λ").id, "skull")
assert.strictEqual(M.resolve("missing", "").id, M.DEFAULT_GLYPH)

// Gradient from a theme's colors.toml
const chromancer = 'accent = "#ffc21a"\nhyprland_active_border = "rgba(ffc21aee) rgba(ff4fd0ee) rgba(a366ffee) rgba(19e3ffee) 45deg"\n'
assert.deepStrictEqual(M.parseGradient(chromancer), { stops: ["#ffc21a", "#ff4fd0", "#a366ff", "#19e3ff"], angle: 45 })
assert.deepStrictEqual(M.parseGradient('hyprland_active_border = "rgba(26a269ee) rgba(2ec27eee) 135deg"').angle, 135)
// One colour repeated is not a gradient: build one from the palette
const flat = 'accent = "#e65b5b"\nmagenta = "#a47493"\nblue = "#5885ae"\ncyan = "#65859a"\nhyprland_active_border = "rgba(e65b5bee) rgba(e65b5bee)"\n'
assert.deepStrictEqual(M.parseGradient(flat).stops, ["#e65b5b", "#a47493", "#5885ae", "#65859a"])
assert.deepStrictEqual(M.parseGradient("").stops, [])
assert.deepStrictEqual(M.parseGradient('hyprland_active_border = "url(javascript:1) nonsense"').stops, [])
assert.ok(M.parseGradient("x".repeat(200000)).stops.length === 0)

// Sampling along stops
assert.strictEqual(M.sample(["#000000", "#ffffff"], 0), "#000000")
assert.strictEqual(M.sample(["#000000", "#ffffff"], 1), "#ffffff")
assert.strictEqual(M.sample(["#000000", "#ffffff"], 0.5), "#808080")
assert.strictEqual(M.sample(["#ff0000", "#00ff00", "#0000ff"], 0.5), "#00ff00")
assert.strictEqual(M.sample(["#ff0000"], 0.3), "#ff0000")
assert.strictEqual(M.sample([], 0.3), "")
assert.strictEqual(M.sample(["#000000", "#ffffff"], 7), "#ffffff")

console.log("ok", ids.length, "symbols")
