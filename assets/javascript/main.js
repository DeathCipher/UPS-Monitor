(function () {
  var btn = document.getElementById("copy-hash");
  var hash = document.getElementById("sha");
  if (!btn || !hash) return;
  btn.addEventListener("click", function () {
    var text = hash.textContent.trim();
    function done() { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1600); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    } else {
      var r = document.createRange(); r.selectNodeContents(hash);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand("copy"); done(); } catch (e) {}
    }
  });
})();
