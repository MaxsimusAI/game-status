(function () {
  "use strict";

  var data = window.DASHBOARD_DATA;
  if (!data) return;

  // The page is also shown as a pinned claude.ai artifact (2026-12-16): links always point to the public site.
  var PUBLIC_URL = "https://maxsimusai.github.io/game-status/";

  var STATUS_META = {
    todo: {
      label: "Не сделано",
      cls: "is-todo",
      icon:
        '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>'
    },
    progress: {
      label: "В работе",
      cls: "is-progress",
      icon:
        '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="currentColor"/></svg>'
    },
    wait: {
      label: "Ждём",
      cls: "is-wait",
      icon:
        '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.2" stroke="currentColor" stroke-width="1.8"/><path d="M8 5.2V8l1.9 1.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
    },
    off: {
      label: "Не делаем",
      cls: "is-off",
      icon:
        '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 8h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    done: {
      label: "Сделано",
      cls: "is-done",
      icon:
        '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4l3.1 3.1 6.5-6.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    }
  };

  var SECTION_ICONS = {
    globe:
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="3.5" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h14M10 3c1.9 2 2.9 4.4 2.9 7s-1 5-2.9 7c-1.9-2-2.9-4.4-2.9-7s1-5 2.9-7z" stroke="currentColor" stroke-width="1.5"/></svg>',
    handshake:
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 11l2.5 2.5a2.1 2.1 0 003 0l3.8-3.8a2 2 0 000-2.8l-1.7-1.7a2 2 0 00-2.8 0L10 7 8.2 5.2a2 2 0 00-2.8 0L3.7 6.9a2 2 0 000 2.8L7 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    card:
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 8.5h15M6 12.5h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    phone:
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="5.5" y="2.5" width="9" height="15" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8.8 14.6h2.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    megaphone:
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 8.2v3.6a1 1 0 001 1h1.8l6.2 3.2V4L6.3 7.2H4.5a1 1 0 00-1 1z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 7.5a3.5 3.5 0 010 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M6.5 13l1 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    server:
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3" y="3.5" width="14" height="5.2" rx="1.6" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="11.3" width="14" height="5.2" rx="1.6" stroke="currentColor" stroke-width="1.6"/><rect x="5.4" y="5.3" width="1.8" height="1.8" fill="currentColor"/><rect x="5.4" y="13.1" width="1.8" height="1.8" fill="currentColor"/></svg>'
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeCell(val) {
    if (!val) {
      return {
        history: [],
        status: "na",
        date: null,
        dateLabel: null,
        note: null,
        tone: null
      };
    }
    if (typeof val === "string") {
      return {
        history: [],
        status: val,
        date: null,
        dateLabel: null,
        note: null,
        tone: null
      };
    }
    return {
      status: val.status || "todo",
      date: val.date || null,
      dateLabel: val.dateLabel || (val.date ? formatDay(val.date) : null),
      note: val.note || null,
      tone: val.tone || null,
      history: Array.isArray(val.history) ? val.history : []
    };
  }

  var MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  function formatDay(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return String(iso || "");
    return parseInt(p[2], 10) + " " + MONTHS[parseInt(p[1], 10) - 1];
  }
  function formatDayYear(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return String(iso || "");
    return formatDay(iso) + " " + p[0];
  }

  function parseIsoDateUtc(iso) {
    var parts = String(iso || "").split("-");
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
    return Date.UTC(y, m - 1, d);
  }

  function pluralDays(n) {
    var abs = Math.abs(n) % 100;
    var last = abs % 10;
    if (abs >= 11 && abs <= 19) return n + " дней";
    if (last === 1) return n + " день";
    if (last >= 2 && last <= 4) return n + " дня";
    return n + " дней";
  }

  function daysFromStart(targetIso) {
    var startUtc = parseIsoDateUtc(data.startDate);
    var endUtc = parseIsoDateUtc(targetIso);
    if (startUtc === null || endUtc === null) return null;
    return Math.max(0, Math.round((endUtc - startUtc) / 86400000));
  }

  function elapsedDaysSinceStart() {
    var startUtc = parseIsoDateUtc(data.startDate);
    if (startUtc === null) return 0;
    var now = new Date();
    var todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.round((todayUtc - startUtc) / 86400000));
  }

  function formatCellSubLine(cellObj) {
    if (!cellObj) return "";
    if (cellObj.dateLabel) {
      var diff = cellObj.date ? daysFromStart(cellObj.date) : null;
      var dl = diff === null
        ? cellObj.dateLabel
        : cellObj.dateLabel + " (" + pluralDays(diff) + ")";
      return cellObj.note ? dl + " · " + cellObj.note : dl;
    }
    if (cellObj.note) {
      return cellObj.note;
    }
    return "";
  }

  function computeStats() {
    var total = 0;
    var done = 0;
    var progress = 0;
    var wait = 0;
    var todo = 0;
    var byCol = {};

    for (var c = 0; c < data.columns.length; c++) {
      byCol[data.columns[c].id] = { total: 0, done: 0, progress: 0, wait: 0, todo: 0 };
    }

    for (var i = 0; i < data.sections.length; i++) {
      var rows = data.sections[i].rows;
      for (var j = 0; j < rows.length; j++) {
        var cells = rows[j].cells || {};
        for (var k = 0; k < data.columns.length; k++) {
          var colId = data.columns[k].id;
          var st = normalizeCell(cells[colId]).status;
          if (st === "na" || st === "off") continue;
          total++;
          byCol[colId].total++;
          if (st === "done") {
            done++;
            byCol[colId].done++;
          } else if (st === "progress") {
            progress++;
            byCol[colId].progress++;
          } else if (st === "wait") {
            wait++;
            byCol[colId].wait++;
          } else {
            todo++;
            byCol[colId].todo++;
          }
        }
      }
    }

    return {
      total: total,
      done: done,
      progress: progress,
      wait: wait,
      todo: todo,
      byCol: byCol
    };
  }

  function renderCell(rawCell, rowId, colId) {
    var cell = normalizeCell(rawCell);
    var inner = renderBadge(cell);
    if (!cell.history.length) return inner;
    return (
      '<button type="button" class="cell-btn" data-row="' + escapeHtml(rowId) + '" data-col="' + escapeHtml(colId) +
      '" title="История">' + inner + '<span class="hist-mark" aria-hidden="true">' + HIST_ICON + "</span></button>"
    );
  }

  var HIST_ICON =
    '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.6" stroke="currentColor" stroke-width="1.6"/><path d="M8 5v3.2l2.1 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  function renderBadge(cell) {
    if (!cell.status || cell.status === "na") {
      return '<span class="na-dash" aria-label="Не применяется">—</span>';
    }
    var meta = STATUS_META[cell.status] || STATUS_META.todo;
    var toneCls = cell.tone ? " tone-" + escapeHtml(cell.tone) : "";
    var subLine = formatCellSubLine(cell);

    if (subLine) {
      return (
        '<span class="status-badge ' +
        meta.cls +
        toneCls +
        ' has-sub">' +
        '<span class="badge-main-row">' +
        '<span class="badge-check" aria-hidden="true">' +
        meta.icon +
        "</span>" +
        "<span>" +
        escapeHtml(meta.label) +
        "</span>" +
        "</span>" +
        '<span class="badge-sub-line">' +
        escapeHtml(subLine) +
        "</span>" +
        "</span>"
      );
    }

    return (
      '<span class="status-badge ' +
      meta.cls +
      toneCls +
      '">' +
      '<span class="badge-check" aria-hidden="true">' +
      meta.icon +
      "</span>" +
      "<span>" +
      escapeHtml(meta.label) +
      "</span>" +
      "</span>"
    );
  }

  function renderPage() {
    document.getElementById("page-title").textContent = data.title;
    document.getElementById("page-subtitle").textContent = data.subtitle;
    document.getElementById("header-updated").textContent =
      "Обновлено: " + (/^\d{4}-\d{2}-\d{2}$/.test(data.updatedAt) ? formatDayYear(data.updatedAt) : data.updatedAt);

    var launchTitleEl = document.getElementById("launch-title");
    var launchElapsedEl = document.getElementById("launch-elapsed");
    if (launchTitleEl && data.startTitle) {
      launchTitleEl.textContent = data.startTitle;
    }
    if (launchElapsedEl && data.startDate) {
      launchElapsedEl.textContent =
        "Прошло со старта проекта: " + pluralDays(elapsedDaysSinceStart());
    }

    var stats = computeStats();
    var pct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

    document.getElementById("kpi-overall").textContent =
      stats.done + " из " + stats.total;
    document.getElementById("kpi-pct").textContent = pct + "%";
    document.getElementById("progress-fill").style.width = pct + "%";
    document.getElementById("kpi-done").textContent = String(stats.done);
    document.getElementById("kpi-progress").textContent = String(stats.progress);
    document.getElementById("kpi-wait").textContent = String(stats.wait);
    document.getElementById("kpi-todo").textContent = String(stats.todo);

    var colCount = data.columns.length + 1;

    var colGroupHtml = '<col class="col-task">';
    var theadColsHtml =
      '<th scope="col" class="th-task">' +
      '<div class="th-task-label">Задача</div>' +
      '<div class="th-task-sub">Раздел и пункт сверки</div>' +
      "</th>";

    for (var c = 0; c < data.columns.length; c++) {
      var col = data.columns[c];
      var colStat = stats.byCol[col.id];
      var cntCls = colStat.done > 0 ? "th-proj-count has-done" : "th-proj-count";
      colGroupHtml += '<col class="col-proj">';
      theadColsHtml +=
        '<th scope="col" class="th-proj ' +
        escapeHtml(col.cls) +
        '">' +
        '<div class="th-proj-inner">' +
        '<div class="th-proj-title-row">' +
        '<span class="proj-sq ' +
        escapeHtml(col.cls) +
        '"></span>' +
        '<span class="th-proj-title">' +
        escapeHtml(col.title) +
        "</span>" +
        "</div>" +
        '<span class="' +
        cntCls +
        '">Готово: ' +
        colStat.done +
        " из " +
        colStat.total +
        "</span>" +
        "</div>" +
        "</th>";
    }

    var tbodyHtml = "";
    for (var i = 0; i < data.sections.length; i++) {
      var sec = data.sections[i];
      var secDone = 0;
      var secTotal = 0;

      for (var r = 0; r < sec.rows.length; r++) {
        var rc = sec.rows[r].cells || {};
        for (var m = 0; m < data.columns.length; m++) {
          var st = normalizeCell(rc[data.columns[m].id]).status;
          if (st !== "na" && st !== "off") {
            secTotal++;
            if (st === "done") secDone++;
          }
        }
      }

      var secIcon = SECTION_ICONS[sec.icon] || "";
      tbodyHtml +=
        '<tr class="group-row">' +
        '<td colspan="' +
        colCount +
        '">' +
        '<div class="group-bar">' +
        '<div class="group-left">' +
        '<span class="group-badge">' +
        escapeHtml(sec.number) +
        "</span>" +
        '<span class="group-icon">' +
        secIcon +
        "</span>" +
        '<span class="group-title">' +
        escapeHtml(sec.title) +
        "</span>" +
        "</div>" +
        '<span class="group-counter">Готово: ' +
        secDone +
        " из " +
        secTotal +
        "</span>" +
        "</div>" +
        "</td>" +
        "</tr>";

      for (var j = 0; j < sec.rows.length; j++) {
        var row = sec.rows[j];
        var cellsHtml = "";
        for (var p = 0; p < data.columns.length; p++) {
          var pid = data.columns[p].id;
          cellsHtml +=
            '<td class="td-cell">' +
            renderCell((row.cells || {})[pid], row.id, pid) +
            "</td>";
        }

        tbodyHtml +=
          '<tr class="data-row">' +
          '<td class="td-task">' +
          (rowHasHistory(row)
            ? '<button type="button" class="task-title task-btn" data-row="' + escapeHtml(row.id) + '">' + escapeHtml(row.title) + "</button>"
            : '<div class="task-title">' + escapeHtml(row.title) + "</div>") +
          "</td>" +
          cellsHtml +
          "</tr>";
      }
    }

    document.getElementById("table-container").innerHTML =
      '<div class="table-card">' +
      '<div class="table-scroll">' +
      '<table class="status-table" aria-label="Таблица готовности по проектам">' +
      "<colgroup>" +
      colGroupHtml +
      "</colgroup>" +
      "<thead><tr>" +
      theadColsHtml +
      "</tr></thead>" +
      "<tbody>" +
      tbodyHtml +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>";
  }

  function findRow(rowId) {
    for (var i = 0; i < data.sections.length; i++) {
      var rows = data.sections[i].rows;
      for (var j = 0; j < rows.length; j++) if (rows[j].id === rowId) return rows[j];
    }
    return null;
  }

  function rowHasHistory(row) {
    for (var k = 0; k < data.columns.length; k++) {
      if (normalizeCell((row.cells || {})[data.columns[k].id]).history.length) return true;
    }
    return false;
  }

  function historyListHtml(items) {
    var sorted = items.slice().sort(function (a, b) {
      return a.d < b.d ? 1 : a.d > b.d ? -1 : b.i - a.i;
    });
    var html = '<ol class="hist-list">';
    for (var i = 0; i < sorted.length; i++) {
      var it = sorted[i];
      html +=
        '<li><span class="hist-date">' + escapeHtml(formatDayYear(it.d)) + "</span>" +
        '<span class="hist-text">' + (it.where ? '<span class="hist-where">' + escapeHtml(it.where) + "</span>" : "") +
        escapeHtml(it.t) + "</span></li>";
    }
    return html + "</ol>";
  }

  function collect(row, colFilter, withWhere) {
    var out = [];
    var n = 0;
    for (var k = 0; k < data.columns.length; k++) {
      var col = data.columns[k];
      if (colFilter && col.id !== colFilter) continue;
      var h = normalizeCell((row.cells || {})[col.id]).history;
      for (var m = 0; m < h.length; m++) {
        out.push({ d: h[m][0], t: h[m][1], i: n++, where: withWhere ? withWhere(row, col) : "" });
      }
    }
    return out;
  }

  function openModal(title, sub, bodyHtml) {
    var m = document.getElementById("hist-modal");
    document.getElementById("hist-title").textContent = title;
    document.getElementById("hist-sub").textContent = sub || "";
    document.getElementById("hist-body").innerHTML = bodyHtml;
    m.hidden = false;
    document.getElementById("hist-close").focus();
  }

  function closeModal() {
    document.getElementById("hist-modal").hidden = true;
  }

  function showCellHistory(rowId, colId) {
    var row = findRow(rowId);
    if (!row) return;
    var col = null;
    for (var k = 0; k < data.columns.length; k++) if (data.columns[k].id === colId) col = data.columns[k];
    var cell = normalizeCell((row.cells || {})[colId]);
    var meta = STATUS_META[cell.status];
    var sub = (col ? col.title : "") + (meta ? " · сейчас: " + meta.label + (formatCellSubLine(cell) ? " — " + formatCellSubLine(cell) : "") : "");
    openModal(row.title, sub, historyListHtml(collect(row, colId)));
  }

  function showRowHistory(rowId) {
    var row = findRow(rowId);
    if (!row) return;
    openModal(row.title, "Все версии игры", historyListHtml(collect(row, null, function (r, c) { return c.title + ": "; })));
  }

  function showAllHistory() {
    var items = [];
    for (var i = 0; i < data.sections.length; i++) {
      var rows = data.sections[i].rows;
      for (var j = 0; j < rows.length; j++) {
        items = items.concat(collect(rows[j], null, function (r, c) { return r.title + " · " + c.title + ": "; }));
      }
    }
    for (var q = 0; q < items.length; q++) items[q].i = q;
    openModal("Вся история", "Что сделано и когда, новое сверху", historyListHtml(items));
  }

  function renderQuestions() {
    var el = document.getElementById("questions");
    var list = data.questions || [];
    if (!el || !list.length) return;
    var n = 0;
    for (var i = 0; i < list.length; i++) n += (list[i].items || []).length;
    var html = '<div class="qa-head"><span class="qa-title">' + escapeHtml(data.questionsTitle || "Вопросы") + '</span><span class="qa-meta">' +
      n + " " + (n % 10 === 1 && n % 100 !== 11 ? "вопрос" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "вопроса" : "вопросов") + " · от " + escapeHtml(formatDayYear(data.questionsAsked || data.updatedAt)) + '</span></div><div class="qa-grid">';
    for (var j = 0; j < list.length; j++) {
      var q = list[j];
      html += '<div class="qa-card"><div class="qa-card-title">' + escapeHtml(q.title) + '</div><ul>';
      for (var k = 0; k < (q.items || []).length; k++) html += "<li>" + escapeHtml(q.items[k]) + "</li>";
      html += "</ul></div>";
    }
    el.innerHTML = html + "</div>";
    el.hidden = false;
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2400);
  }

  function buildSummaryText() {
    var stats = computeStats();
    var lines = [];
    lines.push("📊 " + data.title + " (" + data.updatedAt + ")");
    if (data.startTitle && data.startDate) {
      lines.push(
        data.startTitle +
          " · Прошло со старта проекта: " +
          pluralDays(elapsedDaysSinceStart())
      );
    }
    lines.push("Готово: " + stats.done + " из " + stats.total);
    lines.push("");

    for (var c = 0; c < data.columns.length; c++) {
      var col = data.columns[c];
      var cs = stats.byCol[col.id];
      lines.push("▪ " + col.title + " (" + cs.done + " из " + cs.total + "):");
      for (var i = 0; i < data.sections.length; i++) {
        var sec = data.sections[i];
        for (var j = 0; j < sec.rows.length; j++) {
          var row = sec.rows[j];
          var cell = normalizeCell((row.cells || {})[col.id]);
          if (cell.status === "na") continue;
          var icon =
            cell.status === "done"
              ? "✅"
              : cell.status === "progress"
                ? "🔄"
                : cell.status === "wait"
                  ? "⏳"
                  : cell.status === "off"
                    ? "➖"
                    : "⬜";
          var lbl = (STATUS_META[cell.status] || STATUS_META.todo).label;
          var sub = formatCellSubLine(cell);
          lines.push(
            "  " +
              icon +
              " " +
              sec.title +
              " — " +
              row.title +
              ": " +
              lbl +
              (sub ? " (" + sub + ")" : "")
          );
        }
      }
      lines.push("");
    }
    lines.push("Ссылка: " + PUBLIC_URL);
    return lines.join("\n");
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(okMsg);
        },
        function () {
          fallbackCopy(text, okMsg);
        }
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch (e) {
      showToast("Не удалось скопировать");
    }
    document.body.removeChild(ta);
  }

  function bindEvents() {
    document
      .getElementById("btn-copy-link")
      .addEventListener("click", function () {
        copyText(PUBLIC_URL, "Ссылка скопирована");
      });

    document
      .getElementById("btn-copy-summary")
      .addEventListener("click", function () {
        copyText(buildSummaryText(), "Сводка скопирована для чата");
      });

    document.getElementById("table-container").addEventListener("click", function (e) {
      var cellBtn = e.target.closest(".cell-btn");
      if (cellBtn) {
        showCellHistory(cellBtn.getAttribute("data-row"), cellBtn.getAttribute("data-col"));
        return;
      }
      var taskBtn = e.target.closest(".task-btn");
      if (taskBtn) showRowHistory(taskBtn.getAttribute("data-row"));
    });
    document.getElementById("btn-history").addEventListener("click", showAllHistory);
    document.getElementById("hist-close").addEventListener("click", closeModal);
    document.getElementById("hist-modal").addEventListener("click", function (e) {
      if (e.target.id === "hist-modal") closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

    var themeBtn = document.getElementById("btn-theme");
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      document.getElementById("theme-label").textContent =
        next === "dark" ? "Светлая тема" : "Тёмная тема";
    });
  }

  renderPage();
  renderQuestions();
  bindEvents();
})();
