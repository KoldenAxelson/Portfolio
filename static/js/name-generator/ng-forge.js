/* A letter-level Markov chain name generator. It counts which letter follows
   each run of `order` letters across the chosen lists, then builds names by
   repeatedly picking a next letter in proportion to those counts. Every pick is
   kept, so a generated name can show how it was built. The lists arrive as JSON
   in #ng-data (layouts/shortcodes/name-generator/forge.html). Nothing stored. */
window.NgForge = (function () {
  var START = "^";
  var END = "$";
  var NAMES_PER_BATCH = 12;
  var MAX_ATTEMPTS = 4000;
  var MIN_LETTERS = 3;
  var MAX_LETTERS = 14;
  var ALTERNATIVES_SHOWN = 4;

  function normalize(name) {
    return name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z' -]/g, "").trim();
  }

  function splitOwnNames(text) {
    return text.split(/[\n,;]+/).map(normalize).filter(function (name) { return name.length > 0; });
  }

  function buildModel(names, order) {
    var model = new Map();
    names.forEach(function (name) {
      var padded = START.repeat(order) + name + END;
      for (var i = order; i < padded.length; i++) {
        var context = padded.slice(i - order, i);
        var counts = model.get(context) || new Map();
        counts.set(padded[i], (counts.get(padded[i]) || 0) + 1);
        model.set(context, counts);
      }
    });
    return model;
  }

  function pickWeighted(counts) {
    var total = 0;
    counts.forEach(function (count) { total += count; });
    var roll = Math.random() * total;
    var chosen = null;
    counts.forEach(function (count, letter) {
      if (chosen !== null) return;
      roll -= count;
      if (roll < 0) chosen = letter;
    });
    return { letter: chosen, count: counts.get(chosen), total: total };
  }

  function generateOne(model, order) {
    var context = START.repeat(order);
    var name = "";
    var steps = [];
    while (name.length <= MAX_LETTERS) {
      var counts = model.get(context);
      if (!counts) return null;
      var pick = pickWeighted(counts);
      steps.push({ context: context, letter: pick.letter, count: pick.count, total: pick.total, counts: counts });
      if (pick.letter === END) return { name: name, steps: steps };
      name += pick.letter;
      context = (context + pick.letter).slice(-order);
    }
    return null;
  }

  function titleCase(name) {
    return name.replace(/(^|[ '-])([a-z])/g, function (match, gap, letter) { return gap + letter.toUpperCase(); });
  }

  function showLetter(letter) {
    if (letter === END) return "end";
    if (letter === " ") return "space";
    return letter;
  }

  function showContext(context) {
    var letters = context.replace(/\^/g, "");
    return letters ? "“" + letters + "”" : "the start";
  }

  function percent(count, total) {
    return Math.round(count / total * 100) + "%";
  }

  function describeStep(step) {
    var others = [];
    step.counts.forEach(function (count, letter) {
      if (letter !== step.letter) others.push({ letter: letter, count: count });
    });
    others.sort(function (a, b) { return b.count - a.count; });
    var shown = others.slice(0, ALTERNATIVES_SHOWN).map(function (other) {
      return showLetter(other.letter) + " " + percent(other.count, step.total);
    });
    var line = "After " + showContext(step.context) + ": " + showLetter(step.letter) + " (" + step.count + " of " + step.total + ", " + percent(step.count, step.total) + ")";
    if (shown.length === 0) return line + ", the only letter ever seen there.";
    return line + "; the others were " + shown.join(", ") + (others.length > ALTERNATIVES_SHOWN ? " and " + (others.length - ALTERNATIVES_SHOWN) + " more" : "") + ".";
  }

  function init(root) {
    if (!root || root.getAttribute("data-ng-ready")) return;
    root.setAttribute("data-ng-ready", "1");

    var corpora = JSON.parse(root.querySelector("#ng-data").textContent);
    var listButtons = root.querySelectorAll("#ng-lists button");
    var orderButtons = root.querySelectorAll("#ng-order button");
    var ownInput = root.querySelector("#ng-own");
    var newOnlyInput = root.querySelector("#ng-new");
    var namesOut = root.querySelector("#ng-names");
    var whyOut = root.querySelector("#ng-why");

    function selectedOrder() {
      var pressed = root.querySelector("#ng-order button[aria-pressed='true']");
      return Number(pressed.getAttribute("data-order"));
    }

    function selectedNames() {
      var names = [];
      listButtons.forEach(function (button) {
        if (button.getAttribute("aria-pressed") !== "true") return;
        var corpus = corpora.find(function (each) { return each.key === button.getAttribute("data-key"); });
        if (corpus) names = names.concat(corpus.names.map(normalize));
      });
      return names.concat(splitOwnNames(ownInput.value));
    }

    function explain(result) {
      whyOut.classList.add("is-good");
      whyOut.textContent = "";
      var heading = document.createElement("p");
      heading.className = "ng-why-head";
      heading.textContent = titleCase(result.name) + ", one letter at a time:";
      var list = document.createElement("ol");
      list.className = "ng-why-steps";
      result.steps.forEach(function (step) {
        var item = document.createElement("li");
        item.textContent = describeStep(step);
        list.appendChild(item);
      });
      whyOut.appendChild(heading);
      whyOut.appendChild(list);
    }

    function generate() {
      var order = selectedOrder();
      var sourceNames = selectedNames();
      namesOut.textContent = "";
      whyOut.classList.remove("is-good", "is-bad");
      if (sourceNames.length === 0) {
        whyOut.classList.add("is-bad");
        whyOut.textContent = "Pick a list or type a few names first.";
        return;
      }
      var known = new Set(sourceNames);
      var model = buildModel(sourceNames, order);
      var results = [];
      var seen = new Set();
      for (var attempt = 0; attempt < MAX_ATTEMPTS && results.length < NAMES_PER_BATCH; attempt++) {
        var result = generateOne(model, order);
        if (!result || result.name.length < MIN_LETTERS || seen.has(result.name)) continue;
        if (newOnlyInput.checked && known.has(result.name)) continue;
        seen.add(result.name);
        results.push(result);
      }
      results.forEach(function (result) {
        var item = document.createElement("li");
        var button = document.createElement("button");
        button.type = "button";
        button.className = "ng-name";
        button.textContent = titleCase(result.name);
        button.addEventListener("click", function () { explain(result); });
        item.appendChild(button);
        namesOut.appendChild(item);
      });
      if (results.length < NAMES_PER_BATCH) {
        whyOut.classList.add("is-bad");
        whyOut.textContent = "Only " + results.length + " new name" + (results.length === 1 ? "" : "s") + " turned up. With " + order + " letters of memory and " + sourceNames.length + " names to learn from, the chain mostly retraces names it already knows. Drop the memory or add a list.";
        return;
      }
      whyOut.textContent = "Learned from " + sourceNames.length + " names with " + order + " letter" + (order === 1 ? "" : "s") + " of memory. Pick a name to see how the chain built it, letter by letter.";
    }

    function pressOnly(buttons, chosen) {
      buttons.forEach(function (button) { button.setAttribute("aria-pressed", String(button === chosen)); });
    }

    listButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var isPressed = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", String(!isPressed));
        generate();
      });
    });
    orderButtons.forEach(function (button) {
      button.addEventListener("click", function () { pressOnly(orderButtons, button); generate(); });
    });
    newOnlyInput.addEventListener("change", generate);
    ownInput.addEventListener("change", generate);
    root.querySelector("#ng-go").addEventListener("click", generate);
    generate();
  }

  return { init: init };
})();
