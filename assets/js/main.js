(function () {
  "use strict";

  var S = window.SITE || {};
  var PROJECTS = (window.PROJECTS || [])
    .filter(function (p) { return p.visible !== false; })
    .sort(function (a, b) { return (a.order == null ? 99 : a.order) - (b.order == null ? 99 : b.order); });

  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  /* Small helper for building elements safely */
  function h(tag, props) {
    var e = document.createElement(tag);
    var kids = Array.prototype.slice.call(arguments, 2);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "class") e.className = v;
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    (function add(list) {
      list.forEach(function (kid) {
        if (kid == null || kid === false) return;
        if (Array.isArray(kid)) add(kid);
        else e.append(kid.nodeType ? kid : document.createTextNode(kid));
      });
    })(kids);
    return e;
  }

  var hasChart = function (spec) {
    return spec && spec.labels && spec.labels.length && spec.datasets &&
      spec.datasets.some(function (d) { return d.data && d.data.length; });
  };

  /* ---------- Charts ---------- */
  var COLORS = ["#0F2342", "#B7791F", "#5B7BA8"];
  if (window.Chart) {
    Chart.defaults.font.family = '"Poppins", system-ui, sans-serif';
    Chart.defaults.color = "#374151";
  }
  var live = [];

  function fmt(spec, v) {
    var n = Number(v).toLocaleString("en-US");
    return spec.format === "usd" ? "$" + n : n;
  }

  function drawChart(canvas, spec) {
    if (!window.Chart || !hasChart(spec)) return;
    var line = spec.type === "line";
    var horiz = !!spec.horizontal;
    var valueAxis = horiz ? "x" : "y";
    var scales = {};
    scales[valueAxis] = {
      beginAtZero: true,
      grid: { color: "#e6e1d6" },
      ticks: { callback: function (v) { return fmt(spec, v); } }
    };
    scales[horiz ? "y" : "x"] = { grid: { display: false } };

    var chart = new Chart(canvas, {
      type: spec.type || "bar",
      data: {
        labels: spec.labels,
        datasets: spec.datasets.map(function (d, i) {
          var c = COLORS[i % COLORS.length];
          return {
            label: d.label,
            data: d.data,
            backgroundColor: line ? "transparent" : c,
            borderColor: c,
            borderWidth: line ? 3 : 0,
            pointRadius: line ? 4 : 0,
            pointBackgroundColor: c,
            tension: 0.25
          };
        })
      },
      options: {
        indexAxis: horiz ? "y" : "x",
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: spec.datasets.length > 1, position: "bottom" },
          tooltip: {
            callbacks: {
              label: function (c) { return c.dataset.label + ": " + fmt(spec, c.parsed[valueAxis]); }
            }
          }
        },
        scales: scales
      }
    });
    live.push(chart);
  }

  function chartSummary(spec) {
    var d = spec.datasets[0];
    return spec.title + ": " + spec.labels.map(function (l, i) {
      return l + " " + fmt(spec, d.data[i]);
    }).join(", ");
  }

  function destroyCharts() {
    live.forEach(function (c) { c.destroy(); });
    live = [];
  }

  /* ---------- Page content ---------- */
  function renderBasics() {
    document.title = S.name + " | " + (S.headline ? S.headline.split("|")[0].trim() : "Data Analyst");
    $("#brand").textContent = S.name;
    $("#hero-name").textContent = S.name;
    $("#hero-headline").textContent = S.headline;
    $("#hero-pitch").textContent = S.pitch;
    $("#open-to").textContent = S.openTo || "";
    $("#footer-text").textContent = "© " + new Date().getFullYear() + " " + S.name + ", Lagos, Nigeria";

    var mail = $("#mail");
    mail.textContent = S.emailLabel || "Send an email";
    mail.href = "mailto:" + S.email;
    $("#mail-addr").textContent = S.email;

    var about = $("#about-text");
    (S.bio || []).forEach(function (t) { about.append(h("p", null, t)); });

    /* Photo: shown only if the image file exists */
    var fig = $("#portrait");
    var grid = $("#about-grid");
    if (S.photo) {
      var img = h("img", {
        src: S.photo, alt: S.photoAlt || "", width: "240", height: "300",
        onerror: function () { fig.remove(); grid.classList.remove("has-photo"); }
      });
      fig.append(img);
      grid.classList.add("has-photo");
    } else {
      fig.remove();
    }

    var proc = $("#process");
    (S.process || []).forEach(function (p) {
      proc.append(h("li", null, h("strong", null, p.step), h("span", null, p.text)));
    });

    var sk = $("#skills-list");
    (S.skills || []).forEach(function (s) {
      sk.append(h("div", { class: "skill" },
        h("dt", null, s.name, s.status ? h("span", { class: "tag" }, s.status) : null),
        h("dd", null, s.detail)));
    });

    var certs = $("#certs-list");
    (S.certifications || []).forEach(function (c) {
      certs.append(h("li", null,
        h("b", null, c.title),
        h("span", null, [c.issuer, c.date].filter(Boolean).join(", ")),
        c.link ? h("a", { href: c.link, target: "_blank", rel: "noopener" }, "Verify credential") : null));
    });

    var links = $("#contact-links");
    [["LinkedIn", S.linkedin], ["GitHub", S.github]].forEach(function (l) {
      if (l[1]) links.append(h("li", null, h("a", { class: "btn btn-ghost", href: l[1], target: "_blank", rel: "noopener" }, l[0])));
    });
    if (S.cv) {
      $("#cv-hero").href = S.cv;
      $("#cv-footer").href = S.cv;
      checkCv();
    } else {
      hideCv();
    }
  }

  /* Hide the CV buttons when the file has not been added (works when the site is online) */
  function checkCv() {
    if (location.protocol.indexOf("http") !== 0) return;
    fetch(S.cv, { method: "HEAD" }).then(function (r) {
      if (!r.ok) hideCv();
    }).catch(hideCv);
  }
  function hideCv() {
    ["#cv-hero", "#cv-panel"].forEach(function (s) {
      var n = $(s);
      if (n) n.remove();
    });
  }

  function renderProjects() {
    var box = $("#projects-list");
    if (!PROJECTS.length) { $("#projects").hidden = true; return; }
    PROJECTS.forEach(function (p) {
      box.append(h("article", { class: "project-row" + (p.featured ? " featured" : "") },
        p.cover ? h("img", { class: "cover", src: p.cover.src, alt: p.cover.alt }) : null,
        h("div", null,
          p.featured ? h("span", { class: "tag" }, "Featured project") : null,
          h("h3", null, p.title),
          h("p", { class: "tools" }, (p.tools || []).join(", "))),
        h("div", null,
          h("p", { class: "insight" }, p.headline),
          h("button", { class: "btn btn-dark", type: "button", onclick: function () { openProject(p); } }, "View more"))));
    });
  }

  function renderHeroChart() {
    var p = PROJECTS.filter(function (x) { return x.hero && (!S.heroProject || x.id === S.heroProject); })[0];
    if (!p) return;
    var spec = p.questions && p.questions[p.hero.question] && p.questions[p.hero.question].charts &&
      p.questions[p.hero.question].charts[p.hero.chart];
    if (!hasChart(spec)) return;
    var canvas = h("canvas", { role: "img", "aria-label": chartSummary(spec) });
    $("#hero-chart-slot").append(h("figure", { class: "hero-chart" },
      h("figcaption", null, p.hero.caption || spec.title),
      h("div", { class: "chart-box" }, canvas),
      h("button", { class: "btn btn-dark", type: "button", onclick: function () { openProject(p); } }, "Read the full analysis")));
    drawChart(canvas, spec);
  }

  /* ---------- Project dialog ---------- */
  var dlg = $("#project-dialog");

  function sec(title, kids, wide) {
    return h("section", { class: "m-sec" + (wide ? " wide" : "") }, h("h3", null, title), kids);
  }

  function openProject(p) {
    destroyCharts();
    var pending = [];
    var body = h("div", { class: "modal-body" });

    if (p.overview) body.append(sec("Overview", h("p", null, p.overview)));
    if (p.dataset) body.append(sec("Dataset", h("p", null, p.dataset)));
    if (p.method && p.method.length) {
      body.append(sec("Method", h("ol", null, p.method.map(function (m) { return h("li", null, m); }))));
    }

    var findings = h("section", { class: "m-sec wide" }, h("h3", null, "Questions and findings"));
    (p.questions || []).forEach(function (q) {
      var block = h("div", { class: "qa" },
        h("h4", null, q.q),
        h("p", null, q.finding),
        q.takeaway ? h("p", { class: "takeaway" }, h("strong", null, "Takeaway: "), q.takeaway) : null);
      (q.charts || []).forEach(function (spec) {
        if (!hasChart(spec)) return;
        var canvas = h("canvas", { role: "img", "aria-label": chartSummary(spec) });
        block.append(h("figure", { class: "chart-fig" },
          h("figcaption", null, spec.title),
          h("div", { class: "chart-box" }, canvas)));
        pending.push([canvas, spec]);
      });
      findings.append(block);
    });
    body.append(findings);

    if (p.recommendations && p.recommendations.length) {
      body.append(sec("Recommendations", h("ul", null, p.recommendations.map(function (r) { return h("li", null, r); }))));
    }
    if (p.limitations && p.limitations.length) {
      body.append(sec("Limitations", h("ul", null, p.limitations.map(function (r) { return h("li", null, r); }))));
    }

    if (p.screenshots && p.screenshots.length) {
      var shots = h("div", { class: "shots" });
      p.screenshots.forEach(function (s) {
        var f = h("figure", { style: "margin:0" });
        f.append(h("img", {
          src: s.src, alt: s.alt || "", loading: "lazy",
          onerror: function () {
            f.remove();
            if (!shots.children.length && shots.parentNode) shots.parentNode.remove();
          }
        }));
        shots.append(f);
      });
      body.append(sec("Screenshots", shots, true));
    }

    var L = p.links || {};
    var linkItems = [["View the Google Sheet", L.sheet], ["Dataset source", L.dataset],
                     ["View on GitHub", L.github], ["View the Power BI report", L.powerbi]]
      .filter(function (x) { return x[1]; })
      .map(function (x) {
        return h("li", null, h("a", { class: "btn btn-dark", href: x[1], target: "_blank", rel: "noopener" }, x[0]));
      });
    if (linkItems.length) body.append(sec("Links", h("ul", { class: "m-links" }, linkItems)));

    dlg.replaceChildren(
      h("div", { class: "modal-head" },
        h("div", null, h("h2", { id: "modal-title" }, p.title), h("p", null, (p.tools || []).join(", "))),
        h("button", { class: "btn btn-ghost close-btn", type: "button", onclick: function () { dlg.close(); } }, "Close")),
      body);

    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    pending.forEach(function (x) { drawChart(x[0], x[1]); });

    try { history.replaceState(null, "", "#" + p.id); } catch (e) { /* ignore */ }
  }

  dlg.addEventListener("close", function () {
    destroyCharts();
    dlg.replaceChildren();
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
    renderHeroChartIfNeeded();
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  /* destroyCharts() also clears the hero chart, so redraw it after the dialog closes */
  function renderHeroChartIfNeeded() {
    var slot = $("#hero-chart-slot");
    slot.replaceChildren();
    renderHeroChart();
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = $(".menu-btn");
  var nav = $("#nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Start ---------- */
  renderBasics();
  renderProjects();
  renderHeroChart();

  var hash = location.hash.slice(1);
  if (hash) {
    var match = PROJECTS.filter(function (p) { return p.id === hash; })[0];
    if (match) openProject(match);
  }
})();
