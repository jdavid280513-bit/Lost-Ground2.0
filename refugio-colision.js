/* Lost Ground 2.0 — colisión del cobertizo (refugio nivel 1).
   Los niveles 2 y 3 ya tienen colisión en supervivencia.js; el nivel 1 no tenía ninguna y se podía traspasar.
   Se engancha al bucle del juego sin tocar controles ni mecánicas. Aislado: si falla, el juego sigue. */
(function () {
  'use strict';
  var R = 0.35; // radio del jugador
  // Rectángulos locales del cobertizo [xmin, xmax, zmin, zmax]: pared trasera y 4 postes
  var WALLS1 = [[-1.5, 1.5, -1.51, -1.39], [-1.475, -1.325, -1.475, -1.325], [1.325, 1.475, -1.475, -1.325], [-1.475, -1.325, 1.325, 1.475], [1.325, 1.475, 1.325, 1.475]];
  var list = [], scan = 0, failed = 0, inner = window.LGtick2;
  function isSh(o) {
    var c = o.isGroup && o.children[0], g = c && c.geometry, p = g && g.parameters;
    return !!(p && g.type === 'BoxGeometry' && p.width === 3 && p.height === 0.3);
  }
  function fix() {
    var LG = window.LG; if (!LG || failed > 5) return;
    if (scan-- <= 0) { scan = 60; list = LG.scene.children.filter(isSh); }
    var P = LG.P;
    for (var i = 0; i < list.length; i++) {
      var g = list[i]; if ((g.userData.tier || 1) >= 2) continue;
      var dx = P.x - g.position.x, dz = P.z - g.position.z; if (dx * dx + dz * dz > 16) continue;
      var th = g.rotation.y, c = Math.cos(th), s = Math.sin(th), lx = dx * c - dz * s, lz = dx * s + dz * c, moved = false;
      for (var j = 0; j < WALLS1.length; j++) {
        var r = WALLS1[j];
        if (lx > r[0] - R && lx < r[1] + R && lz > r[2] - R && lz < r[3] + R) {
          var a = lx - (r[0] - R), b = (r[1] + R) - lx, d1 = lz - (r[2] - R), d2 = (r[3] + R) - lz, m = Math.min(a, b, d1, d2);
          if (m === a) lx = r[0] - R; else if (m === b) lx = r[1] + R; else if (m === d1) lz = r[2] - R; else lz = r[3] + R;
          moved = true;
        }
      }
      if (moved) { P.x = g.position.x + lx * c + lz * s; P.z = g.position.z - lx * s + lz * c; }
    }
  }
  function wrapped(dt, run) {
    if (inner) inner(dt, run);
    if (run) { try { fix(); } catch (e) { failed++; } }
  }
  try { Object.defineProperty(window, 'LGtick2', { configurable: true, get: function () { return wrapped; }, set: function (f) { inner = f; } }); } catch (e) { }
})();
