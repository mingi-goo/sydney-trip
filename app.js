/* 여행 안내 앱 — 화면 동작. 콘텐츠는 data.js에 있습니다. */
(function () {
  "use strict";

  var T = self.TRIP;

  // Optional date notes. The access key is never stored by the app.
  (function () {
    var count = 0, last = 0, panel;
    function clear() {
      count = 0;
      if (panel) { panel.remove(); panel = null; }
    }
    window.addEventListener("pagehide", clear);
    document.addEventListener("visibilitychange", function () { if (document.hidden) clear(); });
    document.addEventListener("click", function (e) {
      if (!e.target.closest("#tab-schedule .page-title")) { count = 0; return; }
      var t = Date.now();
      count = t - last < 750 ? count + 1 : 1;
      last = t;
      if (count < 5 || panel) return;
      count = 0;
      var d = panel = document.createElement("dialog");
      d.style.cssText = "width:min(88vw,420px);max-height:78dvh;overflow:auto;padding:20px;border:0;border-radius:16px;color:#152835;background:white;line-height:1.65";
      d.innerHTML = '<button type="button" style="float:right;padding:6px 10px;color:#225">닫기</button><strong>개인 메모</strong><form autocomplete="off" style="margin:20px 0"><input type="password" aria-label="열쇠" placeholder="열쇠 입력" autocomplete="off" style="font-size:16px;width:72%;padding:8px"><button style="padding:9px">열기</button><div role="status"></div></form>';
      document.body.appendChild(d);
      d.addEventListener("close",function(){if(panel===d)clear();});
      d.firstChild.onclick=clear;
      d.showModal();
      d.querySelector("form").onsubmit = async function (ev) {
        ev.preventDefault();
        var input=d.querySelector("input"), value=input.value.trim();
        input.value="";
        try {
          if (!/^[a-f0-9]{32}$/i.test(value)) throw Error();
          var bytes = Uint8Array.from(atob("2KsHXmFP+sKOLZWJ8dxtXuo56qDykkkYU4KyFa63jOjLc5uvvHauOslTnY1ZqFgfKCe/d8e25jNJJWveNj8wZpqVCJCVhqop4EhOlIpfqNoG+zblPWdnLQQil9sR95qbLZwDnPV6tAPZoVFMocq0h5hBPaoy0XLxFH2xVGTwVFaAlDTuggOsPprRNu/AGnQ9JXxDPuLbhwoRnI7RWq4Mdd7PirLJcYqP8dzqTZBDQ821uyBjXqZwb6xd+ceQEeQLWjn2xFIj++0XUPfvKio0gHrLSly21VW38kLAcjmW5BL/PBmh5AFW4wWP4YCKALLcblXkmsIkiNjDyU9aC1yfnbo6XRS5IMhksU3KNuVS2U8IHKXtRuIrU4EZdup6GPtQ8g/8w4iSqtmnRL6ZvidQ/mF3GH0VUK146X8ZaF0he4tqMvJzH9Bum6S+wo5QTmAAfKLHzKksHO1EyAlU7XTGIyTLfKkDNDdC9gVxgV+ZMn1TEMsCLV225JrMRPJSDeaoHwK+ojW8yY/bHN47mSOG9yfeb0eq3dKd8+0PmFcXfVVAjQ522JOWBqL2SsXv6oooARME4VwNk+e2Grhqe09j9VDM/161+0pa3NGmvJPD/UQbtAkgcvDCsfdvBI+nwuXgX4WH23npybKgHxz8oGnWDr99UNsKa9My1YcsNhZAXqofI8IzLqmnW3L1d4tk5BRX+1uoXxczAuu7pyIelOe5dvuvadcgGuJ2c+3Mk2+h3XSXDXC8QacTwf6BT7rWIJ+xuX04Z3cORWMZHMseIq8K4D1+iAHbaHX7OlvMawFduAlageGPyUs6mqXCTsX8uNad8X34rRijV5UIlcc/Qan/Q9Rv4LBuvzOuxdPZSJsMekDeMQNXrFEQXAxcvXeGAo7XaL5q073Tkw3qqWaRi9Qpb48lUZLLIlVFx6bWxuwlicjlitBkZbWT+aI8KDGyEc1aVegV+B/ylCoaUg+6oDOcDWKXYRaOyVHyc1uruf/b2TeFT2NBb1pLbxgVcLcd/NCu+IJygYTnKUwUXUKK36Fn+LzJslsJmCSUqEUUeNWUBtLkFqcAuYx4LtRq8roRHgpDMAsNifsRTfiZv/ZLD+Pb0AQrZ3wqYBj2z+PK1s84rL3K9dxau0isdwsEq0KkWWPmCD+T5IkAlQZUt3e4HHkzBzUWj0DuZ0hw0bb/wt2vxlT8F61Y/WHfulV9Qa2lNjkxVWrs6rhYjde4x7Q/GQBV7j9H6ynn9/4hpMxEcVjxc7JPktrkkSHwjf6VlpBYVhFV+1t20rZgWXrop5CjBY6CzJSzNGR55MPWWS5hqQHmu54Zk+vIp2s6trQlF7yWOTuKSyakZ7DfZ/NvnAicEhZY0gsdr7sgQqUbr0YoA4SlqyOW6vsuAMTyEtQRK0HaTZzbEyKYoFyOSsaUjdyh4q9JRz3RhydBOLxaIDR0yE+KaTwDLy2ChaUtDT/b+IK8Fsv9FdtBsCuHwR4fk90="),function(c){return c.charCodeAt(0);});
          var key = await crypto.subtle.importKey("raw", Uint8Array.from(value.match(/../g),function(x){return parseInt(x,16);}), "AES-GCM", false, ["decrypt"]);
          var raw = await crypto.subtle.decrypt({name:"AES-GCM",iv:bytes.slice(0,12)},key,bytes.slice(12));
          if(panel!==d || !d.querySelector("form")) return;
          var rows=JSON.parse(new TextDecoder().decode(raw));
          d.querySelector("form").remove();
          rows.forEach(function(row){
            var section=document.createElement("details");
            section.style.cssText="margin-top:16px;padding:12px 0;border-top:1px solid #ddd";
            section.innerHTML="<summary style='cursor:pointer;font-weight:600'>"+esc(row[0])+"</summary><p style='margin:12px 0'>"+esc(row[1])+"</p>";
            if(row[3]){var a=document.createElement("a");a.href=row[3];a.textContent=row[2];a.target="_blank";a.rel="noopener noreferrer";section.appendChild(a);}
            d.appendChild(section);
          });
        } catch(err) { if(d.querySelector("[role=status]"))d.querySelector("[role=status]").textContent="열쇠를 확인해 주세요."; }
      };
    });
  })();

  var HOUR = 3600 * 1000;
  var TZ_OFFSET = { LOCAL: T.tz.offset, KST: 9 }; // 현지(data.js의 tz.offset), 한국 UTC+9
  var LOCAL_LABEL = T.tz.label + " 시간";
  var KST_DIFF = T.tz.offset - 9; // 현지가 한국보다 몇 시간 빠른지
  var WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  var TBD = "미정";

  // ───────── 공통 도구 ─────────
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isTbd(s) { return !s || String(s).trim() === TBD; }
  function txt(s) { return isTbd(s) ? '<span class="tbd">' + TBD + "</span>" : esc(s); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // "2026-10-23" + "16:05" (tz 기준) → 절대 시각(ms)
  function toMs(date, time, tz) {
    var d = date.split("-").map(Number);
    var t = time.split(":").map(Number);
    return Date.UTC(d[0], d[1] - 1, d[2], t[0], t[1]) - TZ_OFFSET[tz || "LOCAL"] * HOUR;
  }
  // 절대 시각 → 현지 시간 기준 날짜·시각 조각
  function china(ms) {
    var d = new Date(ms + TZ_OFFSET.LOCAL * HOUR);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes() };
  }
  function dayKey(ms) { var c = china(ms); return c.y * 10000 + c.m * 100 + c.d; }
  function hm(ms) { var c = china(ms); return pad(c.h) + ":" + pad(c.mi); }
  function dateLabel(date) {
    var p = date.split("-").map(Number);
    var w = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
    return p[1] + "월 " + p[2] + "일 (" + WEEK[w] + ")";
  }

  // ───────── 테스트용 ?now=2026-10-24T14:00 (현지 시간) ─────────
  var previewMs = (function () {
    var m = /[?&]now=([^&#]+)/.exec(location.search);
    if (!m) return null;
    var v = decodeURIComponent(m[1]).replace(" ", "T");
    var p = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{1,2}):(\d{2}))?/.exec(v);
    if (!p) return null;
    return toMs(p[1] + "-" + p[2] + "-" + p[3], (p[4] || "0") + ":" + (p[5] || "00"));
  })();
  function now() { return previewMs != null ? previewMs : Date.now(); }

  // ───────── 장소 ─────────
  var placeById = {};
  T.places.forEach(function (p) { placeById[p.id] = p; });
  // unlock: "2026-10-23 16:05" (현지 시간)이 있는 장소는 그 시각부터 보여요.
  function unlocked(p) {
    if (!p || !p.unlock) return !!p;
    var u = p.unlock.split(/[ T]/);
    return now() >= toMs(u[0], u[1]);
  }
  function placeIds(item) {
    var p = item.place;
    var ids = Array.isArray(p) ? p : p ? [p] : [];
    return ids.filter(function (id) { return unlocked(placeById[id]); });
  }

  // ───────── 일정 펼치기 ─────────
  // 각 일정에 start(시작), until(이때까지 '지금'), dayIndex를 붙입니다.
  // plans(A안·B안)가 있는 날은 '지금' 화면용으로 두 안을 시각순으로 합칩니다. 일정 화면은 renderPlans가 나눠 그립니다.
  function mergePlans(day) {
    var times = [];
    day.plans.forEach(function (p) {
      p.items.forEach(function (it) { if (times.indexOf(it.time) < 0) times.push(it.time); });
    });
    return times.sort().map(function (tm) {
      var on = [], gathers = [], ids = [];
      day.plans.forEach(function (p) {
        var cur = p.items.filter(function (it) { return it.time <= tm; }).pop();
        if (!cur) return;
        on.push({ label: p.label, title: cur.title });
        if (cur.gather && cur.time === tm) gathers.push(p.label + " " + cur.gather);
        [].concat(cur.place || []).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
      });
      var same = on.every(function (x) { return x.title === on[0].title; });
      return {
        time: tm,
        title: same ? on[0].title : on.map(function (x) { return x.label + " " + x.title; }).join("\n"),
        place: ids,
        gather: gathers.join(" / ")
      };
    });
  }
  var flat = [];
  T.days.forEach(function (day, di) {
    if (day.plans) day.items = mergePlans(day);
    day.items.forEach(function (it) {
      flat.push({
        item: it,
        day: day,
        dayIndex: di,
        start: it.time ? toMs(day.date, it.time, it.tz) : null,
        end: it.end ? toMs(day.date, it.end, it.tz) : null
      });
    });
  });
  flat.forEach(function (e, i) {
    if (e.start == null) return;
    if (e.end != null) { e.until = e.end; return; }
    var nextTimed = null;
    for (var j = i + 1; j < flat.length; j++) if (flat[j].start != null) { nextTimed = flat[j]; break; }
    var dayEnd = toMs(e.day.date, T.dayEnd || "23:00");
    if (nextTimed && nextTimed.dayIndex === e.dayIndex) e.until = nextTimed.start;
    else if (nextTimed) e.until = Math.min(dayEnd, nextTimed.start);
    else e.until = e.start; // 여행 마지막 일정(도착)
  });
  // 시각 없는 일정(예: 귀가 전)은 바로 앞 일정과 함께 지나갑니다.
  flat.forEach(function (e, i) {
    if (e.start != null) return;
    for (var j = i - 1; j >= 0; j--) if (flat[j].start != null) { e.until = flat[j].until; break; }
    if (e.until == null) e.until = Infinity;
  });
  var timed = flat.filter(function (e) { return e.start != null; });
  var tripStart = timed[0].start;
  var tripEnd = timed[timed.length - 1].start;

  function timeText(e) {
    var it = e.item;
    if (!it.time) return esc(it.timeLabel || "");
    var s = esc(it.time) + (it.end ? " ~ " + esc(it.end) : "");
    return it.tz === "KST" ? s + " (한국 시간)" : s;
  }
  function relDay(ms, ref) {
    var diff = Math.round((toMs(fromKey(dayKey(ms)), "00:00") - toMs(fromKey(dayKey(ref)), "00:00")) / (24 * HOUR));
    return diff === 0 ? "오늘" : diff === 1 ? "내일" : diff === 2 ? "모레" : dateLabel(fromKey(dayKey(ms)));
  }
  function fromKey(k) { return Math.floor(k / 10000) + "-" + pad(Math.floor(k / 100) % 100) + "-" + pad(k % 100); }

  // 지금 상태 계산
  function status(t) {
    if (t < tripStart) return { mode: "before" };
    if (t >= tripEnd) return { mode: "after" };
    var idx = -1;
    for (var i = 0; i < flat.length; i++) if (flat[i].start != null && flat[i].start <= t) idx = i;
    var cur = flat[idx];
    var res = { mode: "during", dayIndex: cur.dayIndex };
    if (t < cur.until) {
      res.current = cur;
      res.next = flat[idx + 1] || null;
    } else {
      var nextTimed = null;
      for (var j = idx + 1; j < flat.length; j++) if (flat[j].start != null) { nextTimed = flat[j]; break; }
      if (nextTimed && nextTimed.dayIndex === cur.dayIndex) {
        res.moving = true;
        res.next = nextTimed;
      } else {
        res.rest = true;
        res.endedDay = cur.dayIndex;
        res.next = nextTimed;
        if (nextTimed && dayKey(t) === dayKey(nextTimed.start)) res.dayIndex = nextTimed.dayIndex;
      }
    }
    res.gather = null;
    for (var k = 0; k < flat.length; k++) {
      if (flat[k].item.gather && flat[k].start > t) { res.gather = flat[k]; break; }
    }
    return res;
  }

  // ───────── 가족여행 십계명 ─────────
  // open이면 펼친 채로, 아니면 제목만 보이고 누르면 펼쳐집니다.
  function rulesBox(open) {
    var R = T.rules;
    if (!R || !R.items || !R.items.length) return "";
    return (
      '<details class="card rules"' + (open ? " open" : "") + ">" +
      "<summary>" + esc(R.title) + "</summary>" +
      '<ol class="rules-list">' + R.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" +
      "</details>"
    );
  }

  // ───────── 날씨 ─────────
  // 인터넷이 되면 Open-Meteo(무료, 키 없음)에서 예보를 받아 휴대폰에 저장해 두고,
  // 안 되면 마지막 저장본이나 data.js의 평년 기온을 보여 줍니다.
  var W = T.weather;
  var WX_KEY = (T.storageKey || "trip") + "-weather";
  var WX_FRESH = 30 * 60 * 1000; // 30분마다 새로 받기
  var WX_RETRY = 5 * 60 * 1000;  // 실패하면 5분 뒤 다시 시도
  var wx = null, wxLastTry = 0;
  try { wx = JSON.parse(localStorage.getItem(WX_KEY) || "null"); } catch (e) { wx = null; }

  function wxDesc(code) {
    if (code === 0) return ["☀️", "맑음"];
    if (code === 1) return ["🌤️", "맑음"];
    if (code === 2) return ["⛅", "구름 조금"];
    if (code === 3) return ["☁️", "흐림"];
    if (code === 45 || code === 48) return ["🌫️", "안개"];
    if (code >= 51 && code <= 57) return ["🌦️", "이슬비"];
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return ["🌧️", "비"];
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ["🌨️", "눈"];
    if (code >= 95) return ["⛈️", "천둥번개"];
    return ["🌡️", ""];
  }
  function deg(x) { return Math.round(x) + "°"; }

  function loadWeather() {
    if (!W || !window.fetch) return;
    var t = Date.now();
    if (wx && t - wx.at < WX_FRESH) return;
    if (t - wxLastTry < WX_RETRY) return;
    wxLastTry = t;
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + W.lat + "&longitude=" + W.lon +
      "&current=temperature_2m,weather_code" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
      "&timezone=" + encodeURIComponent(W.timezone) + "&forecast_days=16";
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("weather " + r.status);
      return r.json();
    }).then(function (j) {
      if (!j || !j.daily) return;
      wx = { at: Date.now(), current: j.current || null, daily: j.daily };
      try { localStorage.setItem(WX_KEY, JSON.stringify(wx)); } catch (e) {}
      if (current === "now") renderNow();
    }).catch(function () {});
  }

  // 여행 전: 여행 3일 예보 / 여행 중: 지금 기온 + 오늘·내일 예보
  function weatherCard(t, mode) {
    if (!W) return "";
    var d = wx && wx.daily;
    var keys = mode === "before"
      ? T.days.map(function (x) { return x.date; })
      : [fromKey(dayKey(t)), fromKey(dayKey(t + 24 * HOUR))];
    var rows = "";
    if (d) keys.forEach(function (k) {
      var i = d.time.indexOf(k);
      if (i < 0) return;
      var w = wxDesc(d.weather_code[i]);
      var rain = d.precipitation_probability_max ? d.precipitation_probability_max[i] : null;
      rows +=
        '<li class="wx-row">' +
        '<span class="wx-day">' + relDay(toMs(k, "12:00"), t) + "</span>" +
        '<span class="wx-sky"><span aria-hidden="true">' + w[0] + "</span> " + esc(w[1]) + "</span>" +
        '<span class="wx-temp">' + deg(d.temperature_2m_max[i]) + ' <span class="muted">/ ' + deg(d.temperature_2m_min[i]) + "</span>" +
        (rain != null && rain >= 30 ? '<span class="wx-rain">비 올 확률 ' + rain + "%</span>" : "") +
        "</span></li>";
    });
    var cur = "";
    if (wx && wx.current && previewMs == null && Date.now() - wx.at < 3 * HOUR) {
      var cw = wxDesc(wx.current.weather_code);
      cur = '<p class="wx-now"><span aria-hidden="true">' + cw[0] + "</span> 지금 " + esc(T.city) + " " + deg(wx.current.temperature_2m) +
        ' <span class="wx-now-sky">' + esc(cw[1]) + "</span></p>";
    }
    var when = wx ? '<p class="wx-meta">예보 ' + relDay(wx.at, Date.now()) + " " + hm(wx.at) + " 기준 (" + LOCAL_LABEL + ")</p>" : "";
    return (
      '<section class="card wx"><p class="eyebrow">' + esc(T.city) + ' 날씨</p>' +
      cur +
      (rows ? '<ul class="wx-list">' + rows + "</ul>" + when : "") +
      '<p class="wx-normal' + (rows ? "" : " solo") + '">' + esc(W.season) + ' 평소: ' + esc(W.normal) + "</p>" +
      (W.note ? '<p class="wx-meta">' + esc(W.note) + "</p>" : "") +
      "</section>"
    );
  }

  // ───────── 위치 안내 (data.js의 about) ─────────
  function mapCard() {
    var A = T.about;
    if (!A) return "";
    return (
      '<section class="card map-card"><p class="eyebrow">' + esc(A.title) + "</p>" +
      (A.image ? '<img class="map-img" src="' + esc(A.image) + '" width="440" height="691" alt="' + esc(A.alt || A.title) + '">' : "") +
      '<p class="map-note">' + esc(A.body) + "</p>" +
      "</section>"
    );
  }

  // ───────── 동네 한눈에 (data.js의 areas) ─────────
  function areasCard() {
    var A = T.areas;
    if (!A) return "";
    return (
      '<section class="card map-card"><p class="eyebrow">' + esc(A.title) + "</p>" +
      (A.intro ? '<p class="map-note" style="margin:4px 0 12px">' + esc(A.intro) + "</p>" : "") +
      '<img class="map-img" src="' + esc(A.image) + '" width="400" height="524" alt="' + esc(A.title) + ' 지도">' +
      '<ol class="area-list">' + A.items.map(function (x) {
        return '<li><span class="area-n' + (x.stay ? " stay" : "") + '">' + esc(x.n) + '</span><div><p class="area-name">' + esc(x.name) + '</p><p class="area-desc">' + esc(x.desc) + "</p></div></li>";
      }).join("") + "</ol>" +
      "</section>"
    );
  }

  // ───────── 지금 화면 알림 (data.js의 nowNotices) ─────────
  function noticeCards(t) {
    return (T.nowNotices || []).map(function (n) {
      var f = n.from.split(/[ T]/), e = n.to.split(/[ T]/);
      if (t < toMs(f[0], f[1], n.fromTz) || t >= toMs(e[0], e[1], n.toTz)) return "";
      var p = n.place && placeById[n.place];
      var html =
        '<section class="card now-card">' +
        '<p class="eyebrow accent">알림</p>' +
        '<h1 class="now-title">' + esc(n.title) + "</h1>" +
        (n.body ? '<p class="place-desc">' + esc(n.body) + "</p>" : "");
      if (p && p.menu && p.menu.length) {
        var label = esc(p.menuTitle || "메뉴");
        html +=
          '<div class="fold open">' +
          '<button type="button" class="fold-btn" data-fold aria-expanded="true">' +
          '<span class="fold-open">' + label + " 펼치기 (" + p.menu.length + "개) ▾</span>" +
          '<span class="fold-close">' + label + " 접기 ▴</span></button>" +
          '<div class="fold-body">' + menuList(p.menu) + "</div></div>" +
          '<div class="btn-row"><button type="button" class="btn" data-goplace="' + esc(p.id) + '">장소 보기</button></div>';
      }
      return html + "</section>";
    }).join("");
  }

  // ───────── 지금 탭 ─────────
  function renderNow() {
    var t = now();
    var s = status(t);
    var c = china(t);
    var korea = (c.h - KST_DIFF + 24) % 24;
    var head =
      '<div class="now-head"><div>' +
      '<p class="now-date">' + c.m + "월 " + c.d + "일 (" + WEEK[c.w] + ")" +
      (s.mode === "during" ? " · " + esc(T.days[s.dayIndex].label) : "") + "</p>" +
      '<p class="now-clock">' + esc(T.tz.label) + ' ' + pad(c.h) + ":" + pad(c.mi) + " · 한국 " + pad(korea) + ":" + pad(c.mi) + "</p>" +
      '</div><p class="trip-badge"><span class="flag" aria-hidden="true"></span>' + esc(T.title) + '</p>' +
      "</div>";
    var html = head + noticeCards(t) + rulesBox(s.mode === "before");

    if (s.mode === "before") {
      var dep = T.departure;
      var days = Math.round((toMs(dep.date, "00:00") - toMs(fromKey(dayKey(t)), "00:00")) / (24 * HOUR));
      var dday = days <= 0 ? "오늘 출발해요" : days === 1 ? "내일 출발해요" : "출발까지 " + days + "일";
      html +=
        '<section class="card now-card">' +
        '<p class="eyebrow accent">' + esc(T.title) + "</p>" +
        '<p class="dday">' + dday + "</p>" +
        '<dl class="kv">' +
        "<dt>출발</dt><dd>" + dateLabel(dep.date) + " " + esc(dep.time) + (dep.tz === "KST" ? " (한국 시간)" : "") + "</dd>" +
        "<dt>장소</dt><dd>" + txt(dep.place) + " · " + txt(dep.flight) + "</dd>" +
        (dep.arrive ? "<dt>" + esc(T.city) + " 도착 예정</dt><dd>" + dateLabel(dep.arriveDate || dep.date) + " " + esc(dep.arrive) + " (" + LOCAL_LABEL + ")" +
          '<span class="kv-sub">한국 시간으로는 ' + pad((+dep.arrive.split(":")[0] - KST_DIFF + 24) % 24) + ":" + esc(dep.arrive.split(":")[1]) + "</span></dd>" : "") +
        "<dt>공항 집합</dt><dd>" + txt(dep.meetTime) + " · " + txt(dep.meetPlace) + "</dd>" +
        (T.returnFlight
          ? "<dt>돌아오는 편</dt><dd>" + dateLabel(T.returnFlight.date) + " " + esc(T.returnFlight.time) + " (" + LOCAL_LABEL + ") · " + txt(T.returnFlight.flight) +
            '<span class="kv-sub">' + txt(T.returnFlight.meet) + "</span></dd>"
          : "") +
        "</dl></section>" +
        '<div class="btn-row"><button class="btn primary" type="button" data-tab="schedule">확정 일정</button><button class="btn" type="button" data-tab="bookings">예약 보기</button></div>' +
        weatherCard(t, "before");
    } else if (s.mode === "after") {
      html +=
        '<section class="card now-card farewell">' +
        '<p class="eyebrow accent">여행이 끝났어요</p>' +
        T.farewell.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") +
        "</section>";
    } else {
      if (s.current) {
        var ids = placeIds(s.current.item);
        html +=
          '<section class="card now-card">' +
          '<p class="eyebrow accent">지금</p>' +
          '<h1 class="now-title">' + esc(s.current.item.title) + "</h1>" +
          '<p class="now-time">' + timeText(s.current) + "</p>" +
          (ids.length ? '<div class="btn-row"><button type="button" class="btn primary" data-goplace="' + esc(ids.join(",")) + '">장소 보기</button></div>' : "") +
          "</section>";
      } else if (s.moving) {
        html +=
          '<section class="card now-card"><p class="eyebrow accent">지금</p>' +
          '<h1 class="now-title">다음 장소로 이동 중이에요</h1></section>';
      } else {
        html +=
          '<section class="card now-card"><p class="eyebrow accent">지금</p>' +
          '<h1 class="now-title">숙소에서 쉬는 시간이에요</h1>' +
          (dayKey(t) === dayKey(T.days[s.endedDay] ? toMs(T.days[s.endedDay].date, "12:00") : 0) ? '<p class="now-time muted">오늘 일정이 모두 끝났어요</p>' : "") +
          "</section>";
      }
      if (s.next) {
        var nx = s.next;
        var when = nx.start != null ? relDay(nx.start, t) + " " + timeText(nx) : timeText(nx);
        html +=
          '<section class="card"><p class="eyebrow">다음</p>' +
          '<p class="next-title">' + esc(nx.item.title) + "</p>" +
          '<p class="next-time">' + when + "</p></section>";
      }
      if (s.gather) {
        html +=
          '<section class="card"><p class="eyebrow">다음 집합</p>' +
          '<p class="gather-time">' + relDay(s.gather.start, t) + " " + timeText(s.gather) + "</p>" +
          '<p class="gather-place">' + txt(s.gather.item.gather) + "</p></section>";
      }
      html += weatherCard(t, "during");
    }
    $("#tab-now").innerHTML = html;
    if (s.mode !== "after") loadWeather();
  }

  // ───────── 일정 탭 ─────────
  function renderBookings() {
    var html = '<h1 class="page-title">예약</h1>';
    (T.bookings || []).forEach(function (group) {
      html += '<h2 class="section-title">' + esc(group.title) + ' · ' + group.rows.length + '</h2><section class="card">';
      group.rows.forEach(function (row) {
        var linked = row[4] && unlocked(placeById[row[4]]);
        html += (linked ? '<button type="button" class="booking-row" data-goplace="' + esc(row[4]) + '">' : '<div class="booking-row">') +
          '<time>' + esc(row[0]) + '<small>' + esc(row[1]) + '</small></time>' +
          '<span><b>' + esc(row[2]) + '</b><small>' + esc(row[3]) + '</small></span>' +
          (linked ? '<i aria-hidden="true">›</i></button>' : '</div>');
      });
      html += '</section>';
    });
    $("#tab-bookings").innerHTML = html;
  }

  // 하루를 세로로 반 나눠 A안·B안을 나란히 보여줍니다.
  function renderPlans(day, t) {
    return '<div class="plans">' + day.plans.map(function (p) {
      return '<section class="plan"><h3 class="plan-head"><b>' + esc(p.label) + "</b>" + esc(p.name) + '</h3><ul class="plan-slots">' +
        p.items.map(function (it, i) {
          var ids = placeIds(it);
          var next = p.items[i + 1];
          var start = toMs(day.date, it.time);
          var until = toMs(day.date, it.end || (next ? next.time : T.dayEnd || "23:00"));
          var cls = "plan-slot" + (t >= until ? " past" : t >= start ? " current" : "");
          var inner = '<span class="slot-time">' + esc(it.time) + "</span>" +
            '<span class="plan-title">' + esc(it.title) + "</span>";
          return "<li>" + (ids.length
            ? '<button type="button" class="' + cls + '" data-goplace="' + esc(ids.join(",")) + '">' + inner + "</button>"
            : '<div class="' + cls + '">' + inner + "</div>") + "</li>";
        }).join("") + "</ul></section>";
    }).join("") + "</div>";
  }

  function renderSchedule() {
    var t = now();
    var s = status(t);
    var curEntry = s.mode === "during" ? s.current : null;
    var html = '<h1 class="page-title" style="cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none">확정 일정</h1>';
    T.days.forEach(function (day, di) {
      html +=
        '<section class="day" id="day-' + di + '">' +
        '<div class="day-head"><h2>' + esc(day.label) + "</h2><span>" + dateLabel(day.date) + "</span></div>" +
        (day.note ? '<p class="day-note">' + esc(day.note) + "</p>" : "");
      if (day.plans) { html += renderPlans(day, t) + "</section>"; return; }
      html += '<ul class="slots">';
      flat.forEach(function (e, i) {
        if (e.dayIndex !== di) return;
        var it = e.item;
        var ids = placeIds(it);
        var cls = "slot";
        if (e === curEntry) cls += " current";
        else if (s.mode === "after" || (s.mode === "during" && e.until <= t)) cls += " past";
        var time = it.time
          ? esc(it.time) + (it.end ? "<small>~ " + esc(it.end) + "</small>" : "") + (it.tz === "KST" ? "<small>한국 시간</small>" : "")
          : "<small>" + esc(it.timeLabel || "") + "</small>";
        var tags = (e === curEntry ? '<span class="tag">지금</span> ' : "") + (it.gather ? '<span class="tag plain">집합</span>' : "");
        var shorts = ids.map(function (id) { return placeById[id].short; }).filter(function (x) { return !isTbd(x); });
        var pic = null;
        ids.some(function (id) { var pl = placeById[id]; if (!isTbd(pl.image)) { pic = pl; return true; } return false; });
        var inner =
          '<span class="slot-time">' + time + "</span>" +
          '<span class="slot-title">' + (tags ? tags + "<br>" : "") + esc(it.title) +
          shorts.map(function (x) { return '<span class="slot-desc">' + esc(x) + "</span>"; }).join("") +
          "</span>" +
          '<span class="slot-go" aria-hidden="true">' + (ids.length ? "›" : "") + "</span>" +
          (pic ? '<img class="slot-photo" src="' + esc(pic.image) + '" alt="' + esc(pic.name) + '" loading="lazy" onerror="this.remove()">' : "");
        html += ids.length
          ? '<li><button type="button" class="' + cls + '" id="slot-' + i + '" data-goplace="' + esc(ids.join(",")) + '">' + inner + "</button></li>"
          : '<li><div class="' + cls + '" id="slot-' + i + '">' + inner + "</div></li>";
      });
      html += "</ul></section>";
    });
    $("#tab-schedule").innerHTML = html;
  }

  // ───────── 장소 탭 ─────────
  function photo(src, alt, credit) {
    if (isTbd(src)) return "";
    var img = '<img class="photo" src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" onerror="this.parentNode.remove()">';
    return '<figure class="photo-wrap">' + img + (credit ? '<figcaption class="photo-credit">' + esc(credit) + "</figcaption>" : "") + "</figure>";
  }
  function mapsUrl(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }
  function renderPlaces() {
    var html = '<h1 class="page-title">장소</h1>' + mapCard() + areasCard();
    T.places.forEach(function (p) {
      if (!unlocked(p) || p.archived) return;
      var hasEn = !isTbd(p.en);
      html +=
        '<article class="card place" id="place-' + esc(p.id) + '">' +
        '<span class="tag plain">' + esc(p.type) + "</span>" +
        '<h2 class="place-name">' + esc(p.name) + "</h2>" +
        (hasEn ? '<p class="place-zh" lang="en">' + esc(p.en) + "</p>" : "") +
        photo(p.image, p.name, p.credit) +
        '<p class="place-desc">' + txt(p.desc) + "</p>";
      if (p.menu) {
        if (!p.menu.length) html += '<p class="menu-title">' + esc(p.menuTitle || "추천 메뉴") + "</p>";
        if (p.menu.length) {
          var label = esc(p.menuTitle || "추천 메뉴");
          html +=
            '<div class="fold">' +
            '<button type="button" class="fold-btn" data-fold aria-expanded="false">' +
            '<span class="fold-open">' + label + " 펼치기 (" + p.menu.length + "개) ▾</span>" +
            '<span class="fold-close">' + label + " 접기 ▴</span></button>" +
            '<div class="fold-body">' + menuList(p.menu) +
            '<button type="button" class="fold-btn fold-bottom" data-fold aria-expanded="true">' +
            '<span class="fold-close">' + label + " 접기 ▴</span></button>" +
            "</div></div>";
        } else {
          html += '<p class="tbd">' + esc(p.menuNote || TBD) + "</p>";
        }
      }
      if (hasEn) {
        html +=
          '<div class="btn-row">' +
          '<a class="btn primary" href="' + esc(mapsUrl(p.en)) + '" target="_blank" rel="noopener">구글 지도</a>' +
          '<button type="button" class="btn" data-big="' + esc(p.en) + '" data-sub="' + esc(p.name) + '">크게 보기</button>' +
          "</div>";
      }
      html += "</article>";
    });
    $("#tab-places").innerHTML = html;
  }

  // 메뉴 목록: 누르면 영어 이름이 크게 뜹니다.
  function menuList(items) {
    return '<ul class="menu">' + items.map(function (m) {
      var ko = isTbd(m.ko) ? "" : m.ko;
      return (
        '<li><button type="button" class="menu-item" data-big="' + esc(m.en) + '" data-sub="' + esc(ko) + '">' +
        '<span class="zh" lang="en">' + esc(m.en) + "</span>" +
        (ko ? '<span class="name">' + esc(ko) + "</span>" : "") +
        (m.desc ? '<span class="ko">' + txt(m.desc) + "</span>" : "") +
        photo(m.image, ko || m.en, m.credit) +
        "</button></li>"
      );
    }).join("") + "</ul>";
  }

  // ───────── 더보기 탭 ─────────
  function renderMore() {
    var html = '<h1 class="page-title">더보기</h1>';
    html += rulesBox(true);

    html += '<h2 class="section-title" style="margin-top:0">식당에서 쓰는 영어</h2><p class="muted" style="margin-bottom:12px">누르면 크게 보여요</p>';
    T.phrases.forEach(function (ph) {
      if (isTbd(ph.en)) {
        html += '<div class="card phrase"><p class="ko tbd">' + TBD + "</p></div>";
        return;
      }
      html +=
        '<button type="button" class="card phrase" data-big="' + esc(ph.en) + '" data-sub="' + esc(ph.ko) + '">' +
        '<p class="ko">' + esc(ph.ko) + "</p>" +
        '<p class="say" lang="en">' + esc(ph.en) + "</p>" +
        "</button>";
    });

    html += '<h2 class="section-title">준비물</h2><section class="card"><ul class="plain-list">' +
      T.checklist.map(function (x) { return "<li>" + txt(x) + "</li>"; }).join("") + "</ul></section>";

    html += '<h2 class="section-title">알아둘 점</h2><section class="card"><ul class="plain-list">' +
      T.tips.map(function (x) { return "<li>" + txt(x) + "</li>"; }).join("") + "</ul></section>";

    if (T.settlement && T.settlement.length) {
      html += '<h2 class="section-title">정산 (민기가 먼저 낸 것)</h2><section class="card"><ul class="plain-list">' +
        T.settlement.map(function (x) { return "<li>" + txt(x) + "</li>"; }).join("") + "</ul></section>";
    }

    if (T.airportGuide && T.airportGuide.length) {
      html += '<h2 class="section-title">공항 안내</h2>';
      T.airportGuide.forEach(function (g) {
        html += '<section class="card guide"><p class="guide-title">' + esc(g.title) + '</p><ul class="plain-list">' +
          g.items.map(function (x) { return "<li>" + txt(x) + "</li>"; }).join("") + "</ul></section>";
      });
    }

    html += '<h2 class="section-title">' + esc(T.storiesTitle || "이야기") + '</h2>';
    if (T.stories && T.stories.length) {
      html += '<p class="muted" style="margin-bottom:12px">제목을 누르면 펼쳐져요</p>';
      T.stories.forEach(function (st) {
        html += '<details class="card story"><summary>' + esc(st.title) + "</summary><p>" + esc(st.body) + "</p></details>";
      });
    } else {
      html += '<p class="note-box">준비 중이에요</p>';
    }
    $("#tab-more").innerHTML = html;
  }

  // ───────── 길 잃었을 때 ─────────
  function helpBox(h) {
    return (
      '<h3 class="section-title" style="margin-top:22px">중국 분께 도움 요청</h3>' +
      '<p class="lost-guide">' + esc(h.guide) + "</p>" +
      '<div class="addr">' +
      '<p class="addr-help" lang="zh-CN">' + esc(h.zh) + "</p>" +
      '<p class="addr-wechat">WeChat: ' + esc(h.wechat) + "</p>" +
      '<p class="addr-taxi-ko">' + esc(h.ko) + "</p>" +
      "</div>" +
      '<button type="button" class="btn primary" data-big="' + esc(h.zh) + '" data-sub="' + esc(h.ko) + '">이 글 크게 보기</button>'
    );
  }
  function renderLost() {
    var L = T.lost;
    $("#lost").innerHTML =
      '<div class="lost-inner">' +
      '<div class="lost-top"><h2>길 잃었을 때</h2><button type="button" class="btn" data-close>닫기</button></div>' +
      '<p class="lost-guide">' + esc(L.guide) + "</p>" +
      '<div class="addr">' +
      '<p class="addr-label">숙소 가는 역 · 우버·택시 기사에게 보여 주세요</p>' +
      '<p class="addr-text" lang="en">' + L.addressLines.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</p>" +
      '<p class="addr-taxi" lang="en">' + esc(L.taxi) + "</p>" +
      '<button type="button" class="btn primary" style="margin-top:12px" data-big="' + esc(L.addressLines.join(", ")) + '" data-sub="' + esc(L.taxiKo) + '">크게 보기</button>' +
      '<p class="addr-taxi-ko">' + esc(L.taxiKo) + "</p>" +
      "</div>" +
      (L.help ? helpBox(L.help) : "") +
      '<h3 class="section-title" style="margin-top:22px">비상 연락처</h3>' +
      L.contacts.map(function (ct) {
        return '<a class="tel" href="tel:' + esc(ct.tel) + '"><span class="tel-label">' + esc(ct.label) + '</span><span class="tel-num">' + esc(ct.number) + "</span></a>";
      }).join("") +
      "</div>";
  }

  // ───────── 겹쳐 뜨는 화면 (뒤로가기로 닫힘) ─────────
  var openOverlay = null;
  function showOverlay(el) {
    if (openOverlay) hideOverlay();
    openOverlay = el;
    el.hidden = false;
    el.scrollTop = 0;
    document.body.classList.add("locked");
    try { history.pushState({ overlay: true }, ""); } catch (e) {}
  }
  function hideOverlay() {
    if (!openOverlay) return;
    openOverlay.hidden = true;
    openOverlay = null;
    document.body.classList.remove("locked");
  }
  function closeOverlay() {
    if (history.state && history.state.overlay) history.back();
    else hideOverlay();
  }
  window.addEventListener("popstate", hideOverlay);

  function showBig(zh, sub) {
    var el = $("#big");
    $("#big-text").textContent = zh;
    $("#big-sub").textContent = sub || "";
    showOverlay(el);
    fitBig();
  }
  // 글자가 화면을 넘지 않는 가장 큰 크기로 맞춥니다.
  function fitBig() {
    var stage = $(".big-stage");
    var p = $("#big-text");
    var lo = 24, hi = 220;
    while (lo < hi) {
      var mid = Math.ceil((lo + hi) / 2);
      p.style.fontSize = mid + "px";
      if (p.scrollHeight <= stage.clientHeight && p.scrollWidth <= stage.clientWidth) lo = mid;
      else hi = mid - 1;
    }
    p.style.fontSize = lo + "px";
  }
  window.addEventListener("resize", function () { if (openOverlay === $("#big")) fitBig(); });

  // ───────── 탭 ─────────
  var current = "now";
  function showTab(name, opts) {
    current = name;
    ["now", "schedule", "bookings", "places", "more"].forEach(function (n) {
      $("#tab-" + n).hidden = n !== name;
      var b = $('.tabbar [data-tab="' + n + '"]');
      if (n === name) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    if (name === "now") renderNow();
    if (name === "schedule") renderSchedule();
    if (name === "bookings") renderBookings();
    if (!opts || !opts.keepScroll) window.scrollTo(0, 0);
    if (name === "schedule") {
      var cur = $("#tab-schedule .slot.current") || $("#day-" + (status(now()).dayIndex || 0));
      if (cur && status(now()).mode === "during") cur.scrollIntoView({ block: "center" });
    }
  }

  function goPlace(ids) {
    showTab("places", { keepScroll: true });
    var first = null;
    ids.split(",").forEach(function (id) {
      var el = document.getElementById("place-" + id);
      if (!el) return;
      if (!first) first = el;
      el.classList.add("flash");
      setTimeout(function () { el.classList.remove("flash"); }, 2500);
    });
    if (first) first.scrollIntoView({ block: "start" });
  }

  // 메뉴 접기/펼치기. 아래쪽 '접기'를 누르면 위쪽 버튼이 보이도록 화면을 올립니다.
  function toggleFold(btn) {
    var box = btn.closest(".fold");
    var open = !box.classList.contains("open");
    box.classList.toggle("open", open);
    var top = box.querySelector(".fold-btn");
    top.setAttribute("aria-expanded", open ? "true" : "false");
    if (!open && btn !== top) {
      var r = top.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) top.scrollIntoView({ block: "center" });
    }
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-tab],[data-goplace],[data-big],[data-close],[data-fold],#lost-btn");
    if (!el) return;
    if (el.hasAttribute("data-fold")) return toggleFold(el);
    if (el.id === "lost-btn") return showOverlay($("#lost"));
    if (el.hasAttribute("data-close")) return closeOverlay();
    if (el.hasAttribute("data-tab")) return showTab(el.getAttribute("data-tab"));
    if (el.hasAttribute("data-goplace")) return goPlace(el.getAttribute("data-goplace"));
    if (el.hasAttribute("data-big")) return showBig(el.getAttribute("data-big"), el.getAttribute("data-sub"));
  });

  // ───────── 시작 ─────────
  if (previewMs != null) {
    var pv = china(previewMs);
    var bar = $("#preview");
    bar.textContent = "미리보기: " + pv.m + "월 " + pv.d + "일 " + pad(pv.h) + ":" + pad(pv.mi) + " (" + LOCAL_LABEL + ")";
    bar.hidden = false;
  }
  renderPlaces();
  renderMore();
  renderLost();
  showTab("now");

  // 시간이 흐르면 '지금'과 '일정'을 다시 그립니다.
  var placesKey = "";
  function refresh() {
    var k = T.places.filter(unlocked).length + "";
    if (k !== placesKey) { placesKey = k; renderPlaces(); }
    if (current === "now") renderNow();
    if (current === "schedule" && status(now()).mode !== "before") renderSchedule();
  }
  if (previewMs == null) setInterval(refresh, 30 * 1000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) refresh(); });

  // ───────── 오프라인 (서비스 워커) ─────────
  if ("serviceWorker" in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    var reloading = false;
    function reloadOnce() {
      if (reloading) return;
      reloading = true;
      location.reload();
    }
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (hadController) reloadOnce();
      hadController = true;
    });
    navigator.serviceWorker.addEventListener("message", function (ev) {
      if (ev.data && ev.data.type === "content-updated" && !openOverlay) reloadOnce();
    });
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
        // data.js에 적힌 사진도 오프라인용으로 저장합니다.
        var imgs = [];
        T.places.forEach(function (p) {
          if (!isTbd(p.image)) imgs.push(p.image);
          (p.menu || []).forEach(function (m) { if (!isTbd(m.image)) imgs.push(m.image); });
        });
        if (imgs.length) {
          navigator.serviceWorker.ready.then(function (r) {
            if (r.active) r.active.postMessage({ type: "cache-images", urls: imgs });
          });
        }
        reg.update().catch(function () {});
      }).catch(function () {});
    });
  }
})();
