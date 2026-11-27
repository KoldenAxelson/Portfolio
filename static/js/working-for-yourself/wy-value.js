/* The desirability-plus-scarcity quadrant from the value-theory video. Two
   sliders place a dot; the corner it lands in names the kind of thing it is.
   The preset buttons only move the sliders. Nothing stored. */
window.WyValue = (function () {
  var MIDPOINT = 5;
  var VERDICTS = {
    value: { text: "Wanted, and hard to get elsewhere: value. This corner is where the money is.", isGood: true },
    commodity: { text: "Wanted, and everywhere: a commodity. You can sell it, but only on price.", isGood: false },
    "who-cares": { text: "Rare, and nobody wants it: the who-cares corner. Scarcity alone sells nothing.", isGood: false },
    pollution: { text: "Unwanted and everywhere: pollution. Easy to make, and nobody pays for it.", isGood: false }
  };

  function quadrantOf(desire, scarcity) {
    var isWanted = desire > MIDPOINT;
    var isScarce = scarcity > MIDPOINT;
    if (isWanted) return isScarce ? "value" : "commodity";
    return isScarce ? "who-cares" : "pollution";
  }

  function init(root) {
    if (!root || root.getAttribute("data-wy-ready")) return;
    root.setAttribute("data-wy-ready", "1");

    var byId = function (id) { return root.querySelector("#wy-va-" + id); };
    var desireInput = byId("d");
    var scarcityInput = byId("s");
    var dot = byId("dot");
    var out = byId("out");
    var presets = root.querySelectorAll("#wy-va-presets button");
    var cells = root.querySelectorAll(".wy-va-cell");

    function render() {
      var desire = Number(desireInput.value);
      var scarcity = Number(scarcityInput.value);
      byId("dlab").textContent = desire;
      byId("slab").textContent = scarcity;
      dot.style.left = (desire * 10) + "%";
      dot.style.top = (100 - scarcity * 10) + "%";
      var quadrant = quadrantOf(desire, scarcity);
      cells.forEach(function (cell) { cell.classList.toggle("is-on", cell.getAttribute("data-q") === quadrant); });
      out.textContent = VERDICTS[quadrant].text;
      out.classList.toggle("is-good", VERDICTS[quadrant].isGood);
      out.classList.toggle("is-bad", !VERDICTS[quadrant].isGood);
    }

    function clearPresets() {
      presets.forEach(function (button) { button.setAttribute("aria-pressed", "false"); });
    }

    presets.forEach(function (button) {
      button.addEventListener("click", function () {
        desireInput.value = button.getAttribute("data-d");
        scarcityInput.value = button.getAttribute("data-s");
        clearPresets();
        button.setAttribute("aria-pressed", "true");
        render();
      });
    });
    [desireInput, scarcityInput].forEach(function (input) {
      input.addEventListener("input", function () { clearPresets(); render(); });
    });
    render();
  }

  return { init: init };
})();
