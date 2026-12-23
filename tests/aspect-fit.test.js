const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")

const source = fs.readFileSync(path.join(__dirname, "..", "Model.js"), "utf8")
const sandbox = {}
vm.runInNewContext(source, sandbox)

// Ultrawide 21:9 physical monitor (820x340 mm) that also advertises a 4K 16:9 mode.
const ultrawideModes = [
  "3840x2160@60.00Hz",
  "3440x1440@49.99Hz",
  "3440x1440@30.00Hz",
  "2560x1080@60.00Hz",
  "1920x1080@60.00Hz",
  "1280x720@60.00Hz"
]

const best = sandbox.bestFitMode(ultrawideModes, 820, 340)
assert.ok(best)
assert.equal(best.size, "3440x1440")
assert.equal(best.aspect, "21:9")
assert.equal(best.matchesPhysical, true)
assert.equal(best.mode, "3440x1440@49.99")

const aspects = sandbox.aspectModeOptions(ultrawideModes, 820, 340)
assert.equal(aspects.length, 2)
assert.equal(aspects[0].aspect, "21:9")
assert.equal(aspects[1].aspect, "16:9")
assert.equal(aspects[1].size, "3840x2160")
assert.equal(aspects[1].matchesPhysical, false)

// resolutionOptions should center on the physically matching 21:9 native ratio.
const resOpts = sandbox.resolutionOptions(ultrawideModes, 3440, 1440, 820, 340)
assert.ok(resOpts.includes("3440x1440"))
assert.ok(resOpts.includes("2560x1080"))
assert.equal(resOpts.includes("3840x2160"), false)

// Aspect ratio labels.
assert.equal(sandbox.aspectLabel(5120, 1440), "32:9")
assert.equal(sandbox.aspectLabel(3440, 1440), "21:9")
assert.equal(sandbox.aspectLabel(1920, 1080), "16:9")
assert.equal(sandbox.aspectLabel(1920, 1200), "16:10")
assert.equal(sandbox.aspectLabel(1024, 768), "4:3")

// Interactive monitor position canvas: snapDisplay & dropDisplay & formatLayoutPositions.
const dual = [
  { name: "eDP-1", x: 0, y: 0, w: 1536, h: 864 },
  { name: "HDMI-A-1", x: 1536, y: 0, w: 2150, h: 900 }
]

// Dragging HDMI-A-1 to the left of eDP-1 produces un-normalized ghost at x=-2150
// and normalized layout with HDMI-A-1 at (0,0) and eDP-1 at (2150,0).
const snappedLeft = sandbox.snapDisplay(dual, "HDMI-A-1", -2100, 10, 40)
assert.ok(snappedLeft)
assert.equal(snappedLeft.placed.x, -2150)
assert.equal(snappedLeft.placed.y, 0)
assert.deepEqual(
  Array.from(snappedLeft.normalized, (r) => [r.name, r.x, r.y]),
  [["eDP-1", 2150, 0], ["HDMI-A-1", 0, 0]]
)

// Dragging HDMI-A-1 above eDP-1 snaps cleanly onto the top edge without overlap.
const snappedAbove = sandbox.snapDisplay(dual, "HDMI-A-1", -300, -880, 40)
assert.ok(snappedAbove)
assert.equal(snappedAbove.placed.y, -900)
const normAbove = snappedAbove.normalized
const edpAbove = normAbove.find((r) => r.name === "eDP-1")
const hdmiAbove = normAbove.find((r) => r.name === "HDMI-A-1")
assert.equal(hdmiAbove.y, 0)
assert.equal(edpAbove.y, 900)
assert.equal(sandbox.overlaps(edpAbove, hdmiAbove), false)

// Formatting layout positions for the canvas footer readout.
assert.equal(sandbox.formatLayoutPositions(dual), "eDP-1 0,0 · HDMI-A-1 1536,0")

console.log("All monitor EDID aspect-fit & position canvas tests passed.")
