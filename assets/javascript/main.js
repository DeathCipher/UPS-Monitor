(function () {
  // Windows-only notice for other platforms
  var note = document.getElementById("platform-note");
  if (note && !/Windows/i.test(navigator.userAgent)) note.hidden = false;

  // Copy SHA-256
  var btn = document.getElementById("copy-hash");
  var hash = document.getElementById("sha");
  var status = document.getElementById("copy-status");
  if (!btn || !hash) return;
  function say(msg) { if (status) status.textContent = msg; }
  function selectHash() {
    var r = document.createRange(); r.selectNodeContents(hash);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  btn.addEventListener("click", function () {
    var text = hash.textContent.trim();
    var fail = function () { selectHash(); say("Copy failed. The checksum is selected; press Ctrl+C."); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { say("Checksum copied."); }, fail);
    } else { fail(); }
  });
})();
