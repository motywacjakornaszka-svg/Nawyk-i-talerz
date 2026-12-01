/* Pamięć aplikacji „Nawyki i Talerz”.
   localStorage ma tylko ok. 5 MB na cały adres (wszystkie aplikacje pod motywacjakornaszka-svg.github.io razem).
   Dlatego miniatury zdjęć posiłków trzymamy w IndexedDB („talerz-media”), a kopie bezpieczeństwa
   (sprzed importu, z migracji wersji 2) w archiwum IndexedDB („nawyki-archiwum”). Nic nie jest usuwane – tylko przenoszone. */
(function () {
  "use strict";
  function idb(name, store) {
    var p = null;
    function open() {
      if (!p) {
        p = new Promise(function (res, rej) {
          if (!window.indexedDB) { rej(new Error("brak IndexedDB")); return; }
          var r = indexedDB.open(name, 1);
          r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(store)) r.result.createObjectStore(store); };
          r.onsuccess = function () { res(r.result); };
          r.onerror = function () { rej(r.error || new Error("IndexedDB")); };
        });
        p.catch(function () { p = null; });
      }
      return p;
    }
    function op(mode, fn) {
      return open().then(function (db) {
        return new Promise(function (res, rej) {
          var tx = db.transaction(store, mode), rq = fn(tx.objectStore(store));
          tx.oncomplete = function () { res(rq && rq.result); };
          tx.onerror = tx.onabort = function () { rej(tx.error || new Error("IndexedDB")); };
        });
      });
    }
    return {
      get: function (k) { return op("readonly", function (s) { return s.get(k); }); },
      put: function (pairs) { return op("readwrite", function (s) { pairs.forEach(function (x) { s.put(x[1], x[0]); }); }); },
      del: function (k) { return op("readwrite", function (s) { return s.delete(k); }); },
      count: function () { return op("readonly", function (s) { return s.count(); }); },
      all: function () {
        var o = {};
        return op("readonly", function (s) {
          var c = s.openCursor();
          c.onsuccess = function () { var cur = c.result; if (cur) { o[cur.key] = cur.value; cur.continue(); } };
        }).then(function () { return o; });
      }
    };
  }
  var TZ = idb("talerz-media", "t"), AR = idb("nawyki-archiwum", "a");
  var ARCHK = "nawyki-v3-archiwum", TH = {}, OK = false, RP = null;

  function rid() { return Math.random().toString(36).slice(2, 9) + Date.now().toString(36); }
  function inl(x) { return typeof x === "string" && x.slice(0, 5) === "data:"; }
  function eachMeal(o, fn) { if (!o || typeof o !== "object") return; [o.meals, o.fav].forEach(function (L) { if (Array.isArray(L)) L.forEach(function (m) { if (m && typeof m === "object") fn(m); }); }); }
  function lsKeys(re) { var out = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k != null && re.test(k)) out.push(k); } return out; }

  /* --- miniatury posiłków --- */
  function loadThumbs() { return TZ.all().then(function (o) { Object.keys(o).forEach(function (k) { if (typeof o[k] === "string") TH[k] = o[k]; }); OK = true; return TH; }); }
  // zapis rekordu dnia/profilu: nowe miniatury idą do IndexedDB, w localStorage zostaje tylko odnośnik (tid)
  function pack(v) {
    if (!OK) return JSON.stringify(v);
    var put = [];
    eachMeal(v, function (m) {
      if (!inl(m.thumb)) return;
      if (!m.tid || TH[m.tid] !== m.thumb) { m.tid = "t" + rid(); TH[m.tid] = m.thumb; put.push([m.tid, m.thumb]); }
    });
    if (put.length) TZ.put(put).catch(function () {});
    return JSON.stringify(v, function (k, x) { return k === "thumb" && this && this.tid && inl(x) ? undefined : x; });
  }
  // uzupełnia miniatury w odczytanym rekordzie (brakujące dociąga z IndexedDB)
  function hydrate(v) {
    var miss = [];
    eachMeal(v, function (m) { if (!m.thumb && m.tid) { if (TH[m.tid]) m.thumb = TH[m.tid]; else miss.push(m); } });
    if (!miss.length) return Promise.resolve(v);
    return Promise.all(miss.map(function (m) {
      return TZ.get(m.tid).then(function (x) { if (typeof x === "string") { TH[m.tid] = x; m.thumb = x; } }).catch(function () {});
    })).then(function () { return v; });
  }
  function src(m) { return m ? (m.thumb || (m.tid && TH[m.tid]) || null) : null; }
  // przenosi miniatury zapisane jeszcze w localStorage (dni i ulubione) do IndexedDB
  function moveThumbs() {
    var byData = {}, put = [], hit = [];
    try {
      lsKeys(/^talerz:(day-|profile$)/).forEach(function (k) {
        var o; try { o = JSON.parse(localStorage.getItem(k)); } catch (e) { return; }
        var any = false;
        eachMeal(o, function (m) { if (inl(m.thumb)) { any = true; if (!byData[m.thumb]) { var t = "t" + rid(); byData[m.thumb] = t; put.push([t, m.thumb]); } } });
        if (any) hit.push(k);
      });
    } catch (e) { return Promise.resolve(0); }
    if (!put.length) return Promise.resolve(0);
    return TZ.put(put).then(function () {
      var fr = 0;
      put.forEach(function (x) { TH[x[0]] = x[1]; });
      hit.forEach(function (k) {
        try {
          var s = localStorage.getItem(k), o = JSON.parse(s); if (!o) return;
          eachMeal(o, function (m) { var t = inl(m.thumb) && byData[m.thumb]; if (t) { m.tid = t; delete m.thumb; } });
          var n = JSON.stringify(o); localStorage.setItem(k, n); fr += s.length - n.length;
        } catch (e) {}
      });
      return fr;
    });
  }
  function refTids() {
    var t = {};
    try { lsKeys(/^talerz:(day-|profile$)/).forEach(function (k) { try { eachMeal(JSON.parse(localStorage.getItem(k)), function (m) { if (m.tid) t[m.tid] = 1; }); } catch (e) {} }); } catch (e) {}
    return Object.keys(t);
  }
  // miniatury do pełnej kopii: { tid: dataURL }
  function dumpThumbs() {
    var ids = refTids(), o = {};
    if (!ids.length) return Promise.resolve(o);
    return TZ.all().then(function (all) { ids.forEach(function (k) { if (typeof all[k] === "string") o[k] = all[k]; }); return o; }).catch(function () { return o; });
  }
  // rekord z kopii zapasowej: miniatury zapisane w środku → osobno (para [tid, dataURL] do put)
  function unthumb(str, put) {
    var o; try { o = JSON.parse(str); } catch (e) { return str; }
    var any = false;
    eachMeal(o, function (m) { if (inl(m.thumb)) { var t = "t" + rid(); put.push([t, m.thumb]); m.tid = t; delete m.thumb; any = true; } });
    return any ? JSON.stringify(o) : str;
  }
  function putThumbs(pairs) { return pairs.length ? TZ.put(pairs).then(function () { pairs.forEach(function (x) { TH[x[0]] = x[1]; }); }) : Promise.resolve(); }

  /* --- archiwum kopii bezpieczeństwa --- */
  function archList() { try { return JSON.parse(localStorage.getItem(ARCHK) || "[]") || []; } catch (e) { return []; } }
  function archMark(k, on) { var l = archList().filter(function (x) { return x !== k; }); if (on) l.push(k); try { localStorage.setItem(ARCHK, JSON.stringify(l)); } catch (e) {} }
  function archive(keys) {
    var pairs = [];
    keys.forEach(function (k) { var v = localStorage.getItem(k); if (v != null) pairs.push([k, v]); });
    if (!pairs.length) return Promise.resolve(0);
    return AR.put(pairs).then(function () {
      var fr = 0;
      pairs.forEach(function (x) { if (localStorage.getItem(x[0]) === x[1]) { localStorage.removeItem(x[0]); fr += x[0].length + x[1].length; } archMark(x[0], true); });
      return fr;
    });
  }
  function archiveCopies() { try { return archive(lsKeys(/^nawyki-v2-kopia-|^nawyki-v3-przed-importem$/)); } catch (e) { return Promise.resolve(0); } }
  function stash(k, v) { return AR.put([[k, v]]).then(function () { archMark(k, true); }); }
  function fromArchive(k) { return AR.get(k); }
  function unarchive(k) { archMark(k, false); return AR.del(k).catch(function () {}); }
  function archived(k) { return archList().indexOf(k) >= 0; }

  function trimLogs() {
    var fr = 0;
    [["talerz:ai-log", 5], ["nawyki-v3-ailog", 10]].forEach(function (x) {
      try { var s = localStorage.getItem(x[0]); if (!s) return; var l = JSON.parse(s); if (!Array.isArray(l) || l.length <= x[1]) return; var n = JSON.stringify(l.slice(0, x[1])); localStorage.setItem(x[0], n); fr += s.length - n.length; } catch (e) {}
    });
    return fr;
  }
  function safe(p) { return p.catch(function () { return 0; }); }
  // zwalnia miejsce w localStorage bez utraty danych; zwraca liczbę zwolnionych znaków
  function relief(light) {
    var tot = 0;
    return safe(moveThumbs()).then(function (a) { tot += a; return safe(archiveCopies()); })
      .then(function (b) { tot += b; if (!light) tot += trimLogs(); return tot; });
  }
  function ready() {
    if (!RP) RP = loadThumbs().then(function () { return safe(moveThumbs()); }).catch(function () { return 0; });
    return RP;
  }

  /* --- co zajmuje localStorage --- */
  function usage() {
    var g = { naw: 0, tz: 0, img: 0, kop: 0, old: 0, log: 0, inne: 0, tot: 0 }, other = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i), v = localStorage.getItem(k) || "", sz = k.length + v.length;
        g.tot += sz;
        if (k === "talerz:ai-log" || k === "nawyki-v3-ailog") g.log += sz;
        else if (/^talerz:/.test(k)) {
          g.tz += sz;
          if (/^talerz:(day-|profile$)/.test(k) && v.indexOf('"data:') >= 0) { try { eachMeal(JSON.parse(v), function (m) { if (inl(m.thumb)) g.img += m.thumb.length; }); } catch (e) {} }
        }
        else if (/^nawyki-v2-kopia-|^nawyki-v3-przed-importem$/.test(k)) g.kop += sz;
        else if (k === "nawyki-v2") g.old += sz;
        else if (k === "nawyki-v3" || /^nawyki-v3-/.test(k)) g.naw += sz;
        else { g.inne += sz; other.push([k, sz]); }
      }
    } catch (e) {}
    other.sort(function (a, b) { return b[1] - a[1]; });
    g.other = other;
    return g;
  }
  function thumbCount() { return TZ.count().catch(function () { return 0; }); }

  window.PAM = {
    ready: ready, pack: pack, hydrate: hydrate, src: src, moveThumbs: moveThumbs, dumpThumbs: dumpThumbs, unthumb: unthumb, putThumbs: putThumbs,
    archive: archive, archiveCopies: archiveCopies, stash: stash, fromArchive: fromArchive, unarchive: unarchive, archived: archived,
    relief: relief, usage: usage, thumbCount: thumbCount
  };
})();
