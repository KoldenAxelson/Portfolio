/* David Raup's coiling model, drawn on a canvas. A shell is a tube that only
   grows at its mouth: a circle swept around an axis while it widens by W each
   turn, sits D of the way out from the axis (inner edge over outer edge), and
   drops by T times its distance from the axis. The tube is meshed into quads,
   sorted back to front and shaded by hand, which is plenty for ten thousand
   quads redrawn only when something changes. The cube map is an SVG next to it.
   Presets live on the buttons in layouts/shortcodes/shells/grow.html. */
window.ShGrow = (function () {
  var TOTAL_GROWTH = 400;
  var MAX_TURNS = 8;
  var STEPS_PER_TURN = 56;
  var MIN_STEPS = 28;
  var STEPS_AROUND = 22;
  var BAND_EVERY = 7;
  var LIGHT = normalize([-0.45, -0.55, 0.7]);
  var W_LOG_MAX = 6;
  var D_MAX = 0.95;
  var T_MAX = 6;

  function normalize(v) {
    var length = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / length, v[1] / length, v[2] / length];
  }

  function turnsFor(widening) {
    return Math.min(MAX_TURNS, Math.log(TOTAL_GROWTH) / Math.log(widening));
  }

  function buildRings(widening, distance, drop) {
    var tubeRadius = 1;
    var axisDistance = tubeRadius * (1 + distance) / (1 - distance);
    var turns = turnsFor(widening);
    var steps = Math.max(MIN_STEPS, Math.round(turns * STEPS_PER_TURN));
    var rings = [];
    for (var i = 0; i <= steps; i++) {
      var theta = -2 * Math.PI * turns * (1 - i / steps);
      var scale = Math.pow(widening, theta / (2 * Math.PI));
      var ring = [];
      for (var j = 0; j < STEPS_AROUND; j++) {
        var phi = 2 * Math.PI * j / STEPS_AROUND;
        var reach = (axisDistance + tubeRadius * Math.cos(phi)) * scale;
        ring.push([reach * Math.cos(theta), reach * Math.sin(theta), (-drop * axisDistance + tubeRadius * Math.sin(phi)) * scale]);
      }
      rings.push(ring);
    }
    return rings;
  }

  function rotate(point, yaw, pitch) {
    var x = point[0] * Math.cos(yaw) - point[1] * Math.sin(yaw);
    var y = point[0] * Math.sin(yaw) + point[1] * Math.cos(yaw);
    var z = point[2];
    return [x, y * Math.cos(pitch) - z * Math.sin(pitch), y * Math.sin(pitch) + z * Math.cos(pitch)];
  }

  function faceNormal(a, b, c) {
    var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    var v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    return normalize([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]);
  }

  function shellColor(light, isBand) {
    var lightness = 26 + 58 * light - (isBand ? 9 : 0);
    return "hsl(34 42% " + lightness.toFixed(1) + "%)";
  }

  function describe(widening, distance, drop, presetName) {
    var turns = turnsFor(widening);
    var parts = [];
    parts.push(turns < 1 ? "A tube that widens so fast it never finishes one turn" : "A tube that grows " + formatWidening(widening) + " wider every turn, over about " + turns.toFixed(1) + " turns");
    parts.push(distance < 0.05 ? "coils tight against the axis" : distance < 0.4 ? "coils close to the axis" : "coils far from the axis with a gap in the middle");
    parts.push(drop < 0.1 ? "stays flat" : drop < 1.5 ? "drops a little each turn" : "drops into a tall spire");
    var sentence = parts[0] + ", " + parts[1] + " and " + parts[2];
    return presetName ? sentence + ": a " + presetName + "." : sentence + ".";
  }

  function formatWidening(widening) {
    if (widening >= 1000) return "×" + Math.round(widening).toLocaleString("en-US");
    if (widening >= 10) return "×" + Math.round(widening);
    return "×" + widening.toFixed(widening < 2 ? 2 : 1).replace(/\.0$/, "");
  }

  function init(root) {
    if (!root || root.getAttribute("data-sh-ready")) return;
    root.setAttribute("data-sh-ready", "1");

    var canvas = root.querySelector("#sh-canvas");
    var context = canvas.getContext("2d");
    var cube = root.querySelector("#sh-cube");
    var wInput = root.querySelector("#sh-w");
    var dInput = root.querySelector("#sh-d");
    var tInput = root.querySelector("#sh-t");
    var out = root.querySelector("#sh-out");
    var presets = Array.prototype.slice.call(root.querySelectorAll("#sh-presets button"));
    var yaw = 0.6;
    var pitch = 1.2;
    var rings = null;
    var presetName = "snail";

    function params() {
      return { w: Math.pow(10, Number(wInput.value)), d: Number(dInput.value), t: Number(tInput.value) };
    }

    function draw() {
      var ratio = window.devicePixelRatio || 1;
      var width = canvas.clientWidth;
      var height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * ratio)) { canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio); }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      var turned = rings.map(function (ring) { return ring.map(function (point) { return rotate(point, yaw, pitch); }); });
      var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      turned.forEach(function (ring) {
        ring.forEach(function (p) { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); });
      });
      var fit = 0.86 * Math.min(width / (maxX - minX || 1), height / (maxY - minY || 1));
      var offsetX = width / 2 - fit * (minX + maxX) / 2;
      var offsetY = height / 2 - fit * (minY + maxY) / 2;

      var quads = [];
      for (var i = 0; i < turned.length - 1; i++) {
        for (var j = 0; j < STEPS_AROUND; j++) {
          var next = (j + 1) % STEPS_AROUND;
          var corners = [turned[i][j], turned[i + 1][j], turned[i + 1][next], turned[i][next]];
          var normal = faceNormal(corners[0], corners[1], corners[3]);
          var lambert = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
          var depth = (corners[0][2] + corners[1][2] + corners[2][2] + corners[3][2]) / 4;
          quads.push({ corners: corners, depth: depth, light: Math.max(0.08, Math.abs(lambert)) * (lambert < 0 ? 0.55 : 1), isBand: i % BAND_EVERY === 0 });
        }
      }
      quads.sort(function (a, b) { return a.depth - b.depth; });
      quads.forEach(function (quad) {
        context.beginPath();
        quad.corners.forEach(function (p, k) {
          var x = offsetX + fit * p[0];
          var y = offsetY + fit * p[1];
          if (k === 0) context.moveTo(x, y); else context.lineTo(x, y);
        });
        context.closePath();
        context.fillStyle = shellColor(quad.light, quad.isBand);
        context.fill();
        context.strokeStyle = context.fillStyle;
        context.lineWidth = 0.6;
        context.stroke();
      });
    }

    function cubePoint(w, d, t) {
      var x = Math.log10(w) / W_LOG_MAX;
      var y = d / D_MAX;
      var z = t / T_MAX;
      return [30 + 90 * x + 30 * y, 120 - 30 * y - 90 * z];
    }

    function drawCube(current) {
      var corners = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]].map(function (c) {
        return cubePoint(Math.pow(10, c[0] * W_LOG_MAX), c[1] * D_MAX, c[2] * T_MAX);
      });
      var edges = [[0, 1], [0, 2], [1, 3], [2, 3], [4, 5], [4, 6], [5, 7], [6, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
      var svg = edges.map(function (e) {
        return '<line class="sh-edge" x1="' + corners[e[0]][0] + '" y1="' + corners[e[0]][1] + '" x2="' + corners[e[1]][0] + '" y2="' + corners[e[1]][1] + '"/>';
      }).join("");
      svg += '<text class="sh-axis" x="58" y="142">widening</text><text class="sh-axis" x="2" y="76">drop</text><text class="sh-axis" x="40" y="88">from axis</text>';
      presets.forEach(function (button) {
        var p = cubePoint(Number(button.getAttribute("data-w")), Number(button.getAttribute("data-d")), Number(button.getAttribute("data-t")));
        svg += '<circle class="sh-dot" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3"><title>' + button.textContent + '</title></circle>';
      });
      var now = cubePoint(current.w, current.d, current.t);
      svg += '<circle class="sh-now" cx="' + now[0].toFixed(1) + '" cy="' + now[1].toFixed(1) + '" r="4.5"/>';
      cube.innerHTML = svg;
    }

    function update() {
      var p = params();
      rings = buildRings(p.w, p.d, p.t);
      root.querySelector("#sh-w-out").textContent = formatWidening(p.w);
      root.querySelector("#sh-d-out").textContent = p.d.toFixed(2);
      root.querySelector("#sh-t-out").textContent = p.t.toFixed(1);
      out.textContent = describe(p.w, p.d, p.t, presetName);
      drawCube(p);
      draw();
    }

    presets.forEach(function (button) {
      button.addEventListener("click", function () {
        wInput.value = Math.log10(Number(button.getAttribute("data-w")));
        dInput.value = button.getAttribute("data-d");
        tInput.value = button.getAttribute("data-t");
        presets.forEach(function (other) { other.setAttribute("aria-pressed", String(other === button)); });
        presetName = button.getAttribute("data-name");
        update();
      });
    });
    [wInput, dInput, tInput].forEach(function (input) {
      input.addEventListener("input", function () {
        presets.forEach(function (other) { other.setAttribute("aria-pressed", "false"); });
        presetName = null;
        update();
      });
    });

    var dragStart = null;
    canvas.addEventListener("pointerdown", function (event) {
      dragStart = { x: event.clientX, y: event.clientY, yaw: yaw, pitch: pitch };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", function (event) {
      if (!dragStart) return;
      yaw = dragStart.yaw + (event.clientX - dragStart.x) * 0.01;
      pitch = Math.max(0, Math.min(Math.PI, dragStart.pitch - (event.clientY - dragStart.y) * 0.01));
      draw();
    });
    canvas.addEventListener("pointerup", function () { dragStart = null; });
    canvas.addEventListener("pointercancel", function () { dragStart = null; });
    canvas.addEventListener("keydown", function (event) {
      var turnBy = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] }[event.key];
      if (!turnBy) return;
      event.preventDefault();
      yaw += turnBy[0];
      pitch = Math.max(0, Math.min(Math.PI, pitch - turnBy[1]));
      draw();
    });
    window.addEventListener("resize", function () { if (canvas.isConnected) draw(); });

    update();
  }

  return { init: init };
})();
