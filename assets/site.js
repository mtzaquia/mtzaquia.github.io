/* site.js — shared helpers: Swift syntax highlighter for pre>code blocks */
(function () {
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|\b(struct|enum|protocol|extension|func|var|let|case|return|await|async|throws|throw|try|guard|else|if|in|import|some|any|do|catch|public|private|final|class|static|where|associatedtype|typealias|switch|while|nonisolated)\b|(\.(?:allow|reroute|drop|root|nearestBranch|topmostAncestor|high|critical|normal|fade|home|wallet|saved|active|continue|restart|get|post|put|patch|delete|shared|iso8601)\b)|\b([A-Z][A-Za-z0-9]*)\b/g;
  document.querySelectorAll("pre code").forEach(el => {
    const src = el.textContent;
    let out = "", last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? "tok-cm" : m[2] ? "tok-str" : m[3] ? "tok-kw" : m[4] ? "tok-prop" : "tok-type";
      out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
      last = m.index + m[0].length;
    }
    out += esc(src.slice(last));
    el.innerHTML = out;
  });
})();

/* Mark the section being read. Fragment links also work without scripts. */
(() => {
  const toc = document.querySelector(".toc");
  if (!toc) return;
  const links = [...toc.querySelectorAll("a")];
  const heads = links.map(a => document.getElementById(a.hash.slice(1)));
  if (!heads.length) return;
  let active;
  function mark() {
    const current = heads.filter(h => h.getBoundingClientRect().top <= innerHeight / 3).length;
    const link = links[Math.max(0, current - 1)];
    if (active === link) return;
    if (active) active.removeAttribute("aria-current");
    link.setAttribute("aria-current", "location");
    active = link;

    // On short screens, scroll only the contents list. Keep keyboard focus in view.
    if (toc.scrollHeight <= toc.clientHeight || toc.matches(":focus-within")) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < toc.scrollTop) toc.scrollTop = top;
    else if (bottom > toc.scrollTop + toc.clientHeight) toc.scrollTop = bottom - toc.clientHeight;
  }
  addEventListener("scroll", mark, { passive:true });
  addEventListener("resize", mark);
  mark();
})();
