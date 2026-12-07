// Theorem-like environments in the style of the siamonline class.
//
// Usage in Markdown (kramdown needs markdown="1" to parse the inside):
//   <div class="env" data-env="Definition" data-title="Asymptotic Pseudotrajectory" markdown="1">
//   Let $(M, d)$ be a complete metric space ...
//   </div>
//
// (Display math $$...$$ needs a blank line before and after it, including before </div>.)
//
// Each environment name is numbered separately (Definition 1, Lemma 1, Remark 1, ...).
// Theorem, Lemma, Proposition, Corollary, Conjecture and Claim get an italic body;
// data-env="Proof" gets an italic "Proof." label and an end-of-proof square.
(function () {
  var theoremLike = /^(Theorem|Lemma|Proposition|Corollary|Conjecture|Claim)$/;
  var counts = {};

  document.querySelectorAll(".content [data-env]").forEach(function (el) {
    var env = el.getAttribute("data-env");
    var title = el.getAttribute("data-title");
    var label = document.createElement("span");
    label.className = "env-label";

    if (env === "Proof") {
      el.classList.add("env-proof");
      label.textContent = (title ? "Proof of " + title : "Proof") + ". ";
    } else {
      counts[env] = (counts[env] || 0) + 1;
      el.classList.add(theoremLike.test(env) ? "env-theorem" : "env-definition");
      if (!el.id) el.id = env.toLowerCase() + "-" + counts[env];

      var name = document.createElement("span");
      name.className = "env-name";
      name.textContent = env + " " + counts[env];
      label.appendChild(name);
      label.appendChild(document.createTextNode(title ? " (" + title + "). " : ". "));
    }

    var first = el.firstElementChild;
    (first && first.tagName === "P" ? first : el).prepend(label);
  });
})();

// Light/dark toggle in the running head. Starts from the system setting;
// a click sets data-theme on <html> and remembers the choice in localStorage.
(function () {
  var button = document.querySelector(".theme-toggle");
  if (!button) return;
  var root = document.documentElement;
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function current() {
    var t = root.getAttribute("data-theme");
    return t === "light" || t === "dark" ? t : (systemDark.matches ? "dark" : "light");
  }
  function render() {
    var next = current() === "dark" ? "light" : "dark";
    button.textContent = next === "dark" ? "Dark" : "Light";
    button.setAttribute("aria-label", "Switch to " + next + " mode");
  }

  button.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    render();
  });
  if (systemDark.addEventListener) systemDark.addEventListener("change", render);

  render();
  button.hidden = false;
})();
