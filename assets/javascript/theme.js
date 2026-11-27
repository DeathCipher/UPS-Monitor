/* Applies the saved theme before first paint; "system" = no override. */
(function () {
  var root = document.documentElement;
  function read() { try { return localStorage.getItem("theme"); } catch (e) { return null; } }
  function apply(v) {
    if (v === "light" || v === "dark") root.setAttribute("data-theme", v);
    else root.removeAttribute("data-theme");
  }
  apply(read());
  document.addEventListener("DOMContentLoaded", function () {
    var sel = document.getElementById("theme-select");
    if (!sel) return;
    var v = read();
    sel.value = v === "light" || v === "dark" ? v : "system";
    sel.addEventListener("change", function () {
      apply(sel.value);
      try { if (sel.value === "system") localStorage.removeItem("theme"); else localStorage.setItem("theme", sel.value); } catch (e) {}
    });
  });
})();
