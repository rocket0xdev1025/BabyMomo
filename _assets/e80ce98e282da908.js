(self["webpackChunk_canva_web"] = self["webpackChunk_canva_web"] || []).push([
  [5936],
  {
    /***/ 623741: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      self._5f74ec40302898c5a55451c9fbd04240 =
        self._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var fB = __c.fB;
        var qc = __c.qc;
        var O = __c.O;
        var Io = __c.Io;
        var Br = __c.Br;
        var N = __c.N;
        var jo = __c.jo;
        var z = __c.z;
        var E = __c.E;
        var g6 = function (a, b) {
            switch (b.reference.type) {
              case 0:
                const c = a.rU(b.reference.Ai);
                a = a.lY(b.reference.Mi);
                return c != null && a != null;
              case 1:
                return a.rU(b.reference.Ai) != null;
              case 2:
                return a.lY(b.reference.Mi) != null;
              case 3:
                return !1;
              default:
                throw new E(b.reference);
            }
          },
          ppc = function (a, b, c) {
            switch (c.type) {
              case "invalid":
                return !1;
              case "canonical":
                if (c.ba.length > 0) return !1;
                a = a.JG(c.k0.slice(1).trim());
                return a.result !== "success"
                  ? !1
                  : __c.rw(new __c.uw(), a.TI).filter((d) => {
                      switch (d.type) {
                        case 0:
                          return g6(b, d);
                        case 1:
                          return g6(b, d.start) && g6(b, d.end);
                        default:
                          throw new E(d);
                      }
                    }).length > 0;
              default:
                throw new E(c);
            }
          },
          qpc = function (a, b, c, d) {
            const e = [];
            for (const k of c)
              for (const l of d) {
                c = k.oa;
                var f = l.column,
                  g = a.layout.cells.get(c, f);
                if (
                  !g ||
                  (k.boundary === "start" ? g.span.cc === c : g.span.kd === c)
                )
                  if (
                    ((c = b.get(`${f.id}:${c.id}`)),
                    (c =
                      k.boundary === "start"
                        ? c === null || c === void 0
                          ? void 0
                          : c.qa
                        : c === null || c === void 0
                        ? void 0
                        : c.Ea))
                  ) {
                    g = e[e.length - 1];
                    f = (f = a.layout.cols.next(f))
                      ? { column: f, boundary: "start" }
                      : { column: z(a.layout.cols.last()), boundary: "end" };
                    var h;
                    if ((h = g))
                      (h = g.Eua),
                        (h =
                          h.column === l.column && h.boundary === l.boundary);
                    h &&
                      ((h = g.s4a),
                      (h = h.oa === k.oa && h.boundary === k.boundary));
                    h &&
                    g.color === c.color &&
                    g.weight === c.weight &&
                    g.Wc === c.Wc &&
                    g.Wc === 0
                      ? (g.Eua = f)
                      : e.push({
                          s4a: k,
                          zDb: l,
                          Eua: f,
                          color: c.color,
                          weight: c.weight,
                          Wc: c.Wc,
                        });
                  }
              }
            return e;
          },
          rpc = function (a, b, c, d, e) {
            const f = [];
            for (const l of d)
              for (const m of c) {
                var g = m.oa,
                  h = l.column;
                d = a.layout.cells.get(g, h);
                if (
                  !d ||
                  (l.boundary === "start" ? d.span.Xb === h : d.span.Sc === h)
                )
                  if (
                    ((d = b.get(`${h.id}:${g.id}`)),
                    (d =
                      l.boundary === "start"
                        ? d === null || d === void 0
                          ? void 0
                          : d.ra
                        : d === null || d === void 0
                        ? void 0
                        : d.La) &&
                      (l.boundary !== "start" || e(g, h) !== 1))
                  ) {
                    h = f[f.length - 1];
                    g = (g = a.layout.rows.next(g))
                      ? { oa: g, boundary: "start" }
                      : { oa: z(a.layout.rows.last()), boundary: "end" };
                    var k;
                    if ((k = h))
                      (k = h.$Oa),
                        (k =
                          k.column === l.column && k.boundary === l.boundary);
                    k &&
                      ((k = h.Iua),
                      (k = k.oa === m.oa && k.boundary === m.boundary));
                    k &&
                    h.color === d.color &&
                    h.weight === d.weight &&
                    h.Wc === d.Wc &&
                    h.Wc === 0
                      ? (h.Iua = g)
                      : f.push({
                          $Oa: l,
                          KDb: m,
                          Iua: g,
                          color: d.color,
                          weight: d.weight,
                          Wc: d.Wc,
                        });
                  }
              }
            return f;
          },
          spc = function (a, b, c, d, e) {
            const f = a.a7a.uib(c, b.layout.rows.last(), b.layout.cols.last());
            a = (q, r) => {
              const t = f.get(q) || 0,
                u = f.get(r) || 0;
              return t <= u ? q : r;
            };
            const g = new Map();
            if (d.length === 0 || e.length === 0) return g;
            var h = [],
              k = b.layout.cols.previous(e[0].column);
            k && h.push({ column: k, boundary: "start" });
            h.push(...e);
            (e = b.layout.cols.next(e[e.length - 1].column)) &&
              h.push({ column: e, boundary: "start" });
            e = [];
            (k = b.layout.rows.previous(d[0].oa)) &&
              e.push({ oa: k, boundary: "start" });
            e.push(...d);
            (d = b.layout.rows.next(d[d.length - 1].oa)) &&
              e.push({ oa: d, boundary: "start" });
            for (const q of h) {
              h = (d = q.boundary === "start" ? q.column : void 0)
                ? b.layout.cols.previous(d)
                : b.layout.cols.last();
              for (const r of e) {
                var l = r.boundary === "start" ? r.oa : void 0;
                k = l ? b.layout.rows.previous(l) : b.layout.rows.last();
                var m = d && l && c.get(`${d.id}:${l.id}`),
                  n = d && k && c.get(`${d.id}:${k.id}`);
                l = h && l && c.get(`${h.id}:${l.id}`);
                var p = h && k && c.get(`${h.id}:${k.id}`);
                k =
                  q.boundary === "end"
                    ? l === null || l === void 0
                      ? void 0
                      : l.La
                    : m === null || m === void 0
                    ? void 0
                    : m.ra;
                m =
                  r.boundary === "end"
                    ? n === null || n === void 0
                      ? void 0
                      : n.Ea
                    : m === null || m === void 0
                    ? void 0
                    : m.qa;
                n =
                  q.boundary === "end"
                    ? p === null || p === void 0
                      ? void 0
                      : p.La
                    : n === null || n === void 0
                    ? void 0
                    : n.ra;
                l =
                  r.boundary === "end"
                    ? p === null || p === void 0
                      ? void 0
                      : p.Ea
                    : l === null || l === void 0
                    ? void 0
                    : l.qa;
                p = __c.Iwa({ qa: n, Ea: k, ra: l, La: m }, a);
                let t;
                switch (p) {
                  case "blockStart":
                    t = n;
                    break;
                  case "blockEnd":
                    t = k;
                    break;
                  case "inlineStart":
                    t = l;
                    break;
                  case "inlineEnd":
                    t = m;
                    break;
                  default:
                    t = void 0;
                }
                const { height: u, width: v } =
                  (t === null || t === void 0 ? void 0 : t.Wc) === 1
                    ? { height: t.weight, width: t.weight }
                    : {
                        height: Math.max(
                          (l === null || l === void 0 ? void 0 : l.weight) || 0,
                          (m === null || m === void 0 ? void 0 : m.weight) || 0
                        ),
                        width: Math.max(
                          (n === null || n === void 0 ? void 0 : n.weight) || 0,
                          (k === null || k === void 0 ? void 0 : k.weight) || 0
                        ),
                      };
                g.set(h6(q, r), __c.Gt(p, u / 2, v / 2));
              }
            }
            return g;
          },
          tpc = function (a, b, c, d, e, f) {
            if (d.length === 0 || e.length === 0) return [];
            const g = qpc(b, c, d, e);
            f = rpc(b, c, d, e, f);
            const h = spc(a, b, c, d, e),
              k = a.Oob(b),
              l = a.fob(b),
              m = b.direction === "rtl";
            a = g
              .map((n) => {
                var p,
                  q,
                  r = n.zDb,
                  t = n.Eua,
                  u = n.s4a;
                const v = n.color,
                  x = n.weight;
                n = n.Wc;
                const A = m ? -1 : 1,
                  B =
                    (p = h.get(h6(r, u))) === null || p === void 0
                      ? void 0
                      : p.La;
                p =
                  (q = h.get(h6(t, u))) === null || q === void 0
                    ? void 0
                    : q.ra;
                if (B != null && p != null) {
                  q = z(k.get(u.oa));
                  var C = z(l.get(r.column));
                  r = z(l.get(t.column));
                  u = u.boundary === "start" ? q.start : q.end;
                  q = C.start;
                  t = t.boundary === "start" ? r.start : r.end;
                  return {
                    color: v,
                    weight: x,
                    Wc: n,
                    p1: new jo(q + B * A, u),
                    p2: new jo(t + p * A, u),
                    ...__c.Lt((t - q) * A, n * x, B),
                  };
                }
              })
              .filter(__c.sb);
            return [
              ...f
                .map((n) => {
                  var p,
                    q,
                    r = n.$Oa,
                    t = n.KDb,
                    u = n.Iua;
                  const v = n.color,
                    x = n.weight;
                  n = n.Wc;
                  const A =
                    (p = h.get(h6(r, t))) === null || p === void 0
                      ? void 0
                      : p.Ea;
                  p =
                    (q = h.get(h6(r, u))) === null || q === void 0
                      ? void 0
                      : q.qa;
                  if (A != null && p != null) {
                    q = z(l.get(r.column));
                    var B = z(k.get(t.oa));
                    t = z(k.get(u.oa));
                    r = r.boundary === "start" ? q.start : q.end;
                    q = B.start;
                    u = u.boundary === "start" ? t.start : t.end;
                    return {
                      color: v,
                      weight: x,
                      Wc: n,
                      p1: new jo(r, q + A),
                      p2: new jo(r, u + p),
                      ...__c.Lt(u - q, n * x, A),
                    };
                  }
                })
                .filter(__c.sb),
              ...a,
            ];
          },
          upc = function (a) {
            const b = [];
            a = a.filter((c) => c.weight !== 0 && c.color != null);
            a = __c.im(a, (c) => c.weight);
            a = Array.from(a.entries()).sort(([c], [d]) => c - d);
            for (const [c, d] of a) {
              a = __c.im(d, (e) => `${e.Qk}_${e.Rk}`);
              for (const [, e] of a) {
                const { Rk: f, Qk: g } = e[0];
                a = __c.im(e, (h) => h.color);
                for (const [h, k] of a)
                  b.push({ weight: c, color: h, lines: k, Qk: g, Rk: f });
              }
            }
            return b;
          },
          vpc = function (a, b, c, d) {
            var e = __c.gTb;
            const f = b.get().flatMap((k) =>
                a.layout.rows.last() === k
                  ? [
                      { oa: k, boundary: "start" },
                      { oa: k, boundary: "end" },
                    ]
                  : [{ oa: k, boundary: "start" }]
              ),
              g = c.get().flatMap((k) =>
                a.layout.cols.last() === k
                  ? [
                      { column: k, boundary: "start" },
                      { column: k, boundary: "end" },
                    ]
                  : [{ column: k, boundary: "start" }]
              ),
              h = new Map();
            for (const k of b.get())
              for (const l of c.get())
                (b = l && k ? e.a7a.UAb(a, l, k) : void 0),
                  b && h.set(`${l.id}:${k.id}`, b);
            c = tpc(e, a, h, f, g, d);
            return upc(c);
          },
          wpc = function (a) {
            switch (a) {
              case 2:
                return N("ibdecg");
              case 7:
                return N("446quA");
              case 5:
                return N("j1fbqg");
              case 1:
                return N("O5i4AQ");
              case 6:
                return N("C0VHsg");
              case 4:
                return N("9ND0kg");
              case -1:
                return N("RWqnLA");
              case 9:
                return N("nQR/7w");
              case -2:
                return N("P23rtA");
              case 3:
                return N("+IXmVg");
              default:
                throw new E(a);
            }
          },
          i6 = function () {
            const [a] = (0, __c.mb)(() => Br());
            return a;
          },
          xpc = function (a, b, c) {
            const d = [a];
            for (; a != null && a !== b; ) (a = c.next(a)) && d.push(a);
            return d;
          },
          ypc = function (a) {
            const b =
                a.direction === "rtl"
                  ? -(0, __c.jTb)(a) / 2
                  : -(0, __c.hTb)(a) / 2,
              c = -(0, __c.iTb)(a) / 2,
              d = a.width + (0, __c.hTb)(a) / 2 + (0, __c.jTb)(a) / 2;
            a = a.height + (0, __c.iTb)(a) / 2 + (0, __c.kTb)(a) / 2;
            return Io({
              top: 0,
              left: 0,
              width: d,
              height: a,
              rotation: 0,
            }).translate(b, c);
          },
          zpc = function (a) {
            return (b) => ({ type: "react", node: (0, __c.L)(a, { ...b }) });
          },
          Apc = function (a) {
            const { h: b, s: c, la: d } = __c.Xr(a),
              e = __c.Yr(__c.Vr(new __c.Pr(b, c * 0.59, d * 0.69))),
              f = __c.Yr(__c.Vr(new __c.Pr(b, c * 0.68, d * 0.84)));
            return { Sgb: a, Tgb: e, Ugb: f };
          },
          Cpc = function (a) {
            var b;
            const c = a.rA;
            var d = a.content;
            const e = a.context;
            a = a.Xp;
            __c.y(
              (d === null || d === void 0
                ? void 0
                : (b = d.Bg) === null || b === void 0
                ? void 0
                : b.type) === "formula"
            );
            b = d.bj;
            const f = { type: "dom", render: (h) => (h.innerText = "") };
            switch (b.type) {
              case 9:
                d = f;
                break;
              case 6:
                var g;
                d =
                  (g = c.Doa) === null || g === void 0
                    ? void 0
                    : g.call(c, {
                        content: __c.ieb.U0({ ...__c.Wyb, value: b.value }),
                        context: e,
                        Xp: a,
                      });
                break;
              case 1:
              case 3:
              case 4:
              case 2:
              case 7:
              case 8:
                d = Bpc(c, e, d.$A, d.bj.type);
                break;
              case 0:
                d = {
                  type: "react",
                  node: j6(__c.YS, {
                    label: wpc(b.error),
                    children: j6(__c.Ys, {
                      width: "full",
                      display: "flex",
                      justifyContent: "center",
                      children: j6(__c.A3b, { tone: "critical" }),
                    }),
                  }),
                };
                break;
              default:
                throw new E(b);
            }
            return d !== null && d !== void 0 ? d : f;
          },
          Bpc = function (a, b, c, d) {
            var e;
            return (e = a.Goa) === null || e === void 0
              ? void 0
              : e.call(a, { context: b, value: c, valueType: d });
          },
          Gpc = function (a) {
            const b = a.rA,
              c = a.Bf,
              d = a.uEb,
              e = a.Wa;
            b.Goa = (f) => __c.LNa({ ...f, Wa: e });
            b.GLa = (f) => Cpc({ ...f, rA: b });
            b.FLa = (f) => Dpc({ ...f });
            b.Doa = zpc(Epc({ Bf: c, VS: void 0 }));
            b.ILa = Fpc(d, e);
            b.JLa = zpc((f) => j6(k6, { ...f, Wa: e }));
          },
          Hpc = function ({
            label: a,
            Za: b,
            width: c,
            height: d,
            scale: e,
            kPa: f,
          }) {
            return j6("div", {
              style: { width: c, height: d, transform: `scale(${e})` },
              className: "bx74uQ",
              children: l6(__c.Vs, {
                className: m6("ivlMMQ", n6(f)),
                size: "small",
                alignment: "center",
                children: [b && j6(b, { size: "small" }), a],
              }),
            });
          },
          n6 = function (a) {
            return {
              _2BX0vg: a === "primary-default",
              JfW_Cg: a === "primary-low",
              isMgNg: a === "primary-active",
              xwWDeQ: a === "secondary-default",
              w0EyUQ: a === "secondary-low",
              _8p5AIA: a === "secondary-active",
            };
          },
          Jpc = function ({
            Ld: a,
            HVa: b,
            scale: c,
            Kp: d,
            onMouseDown: e,
            onTouchStart: f,
            Lp: g,
            Uab: h,
            DQa: k,
          }) {
            const l = o6(() => {
                const q = d === null || d === void 0 ? void 0 : d.get();
                if (q != null && q.length !== 0) return new __c.Ow(q);
              }, [d]),
              m = g(1),
              n = g(c),
              p = { ssE9Tg: !a, OkifGQ: a };
            return j6(__c.Ws, {
              Mq: "light",
              light: "light",
              ts: "light",
              dark: "light",
              children: (q) =>
                j6("div", {
                  className: m6("ze9QCQ", p, q.className),
                  style: { width: n, height: n },
                  children: j6("div", {
                    style: { width: m, height: m, transform: `scale(${c})` },
                    className: m6("N7J3UA", p),
                    onMouseDown: e,
                    onTouchStart: f,
                    ref: l === null || l === void 0 ? void 0 : l.Rm,
                    children: j6(__c.bT, {
                      className: m6("m8CFdg", p, {
                        G6wL4w: h,
                        W_E0wA: b,
                        _52RFdg: k === "move",
                      }),
                      ariaLabel: N("ruWN9A"),
                      children: j6(Ipc, { size: "tiny" }),
                    }),
                  }),
                }),
            });
          },
          Lpc = function () {
            const a = new Kpc(),
              b = new __c.ES(),
              c = p6((f) => {
                const {
                    scale: g = 1,
                    DVa: h,
                    size: k = "small",
                    Uab: l = !0,
                  } = f,
                  m = q6((n) => a.Lp({ scale: n, size: k, qza: h }), [k, h]);
                return j6(Jpc, {
                  ...f,
                  scale: h ? Math.max(g, h) : g,
                  Ld: f.sheet.direction === "rtl",
                  HVa: f.selection != null && a.nsb(f.sheet, f.selection),
                  Lp: m,
                  Uab: l,
                  DQa: f.DQa,
                  onMouseDown: f.onMouseDown,
                  onTouchStart: f.onTouchStart,
                });
              }),
              d = p6((f) => {
                const {
                    scale: g = 1,
                    DVa: h,
                    size: k = "small",
                    sheet: l,
                    selection: m,
                    BBb: n,
                  } = f,
                  p = q6((v) => a.Lp({ scale: v, size: k, qza: h }), [k, h]),
                  q = h ? Math.max(g, h) : g,
                  r = q6((v) => m != null && a.DDa(m).has(v), [m]),
                  t = q6((v) => m != null && a.Opb(l, m).has(v), [l, m]),
                  u = q6(
                    (v) => {
                      const x =
                        n != null &&
                        l.layout.cols.Ae(v, n.Xb) >= 0 &&
                        l.layout.cols.Ae(v, n.Sc) <= 0;
                      return r(v)
                        ? x
                          ? "secondary-active"
                          : "primary-active"
                        : t(v)
                        ? x
                          ? "secondary-low"
                          : "primary-low"
                        : x
                        ? "secondary-default"
                        : "primary-default";
                    },
                    [l, n, t, r]
                  );
                return j6(r6, { ...f, Ad: g, Wd: q, Lp: p, zF: u, vG: b });
              }),
              e = p6((f) => {
                const {
                    scale: g = 1,
                    DVa: h,
                    size: k = "small",
                    sheet: l,
                    selection: m,
                    BBb: n,
                  } = f,
                  p = q6((v) => a.Lp({ scale: v, size: k, qza: h }), [k, h]),
                  q = h ? Math.max(g, h) : g,
                  r = q6((v) => m != null && a.FDa(m).has(v), [m]),
                  t = q6((v) => m != null && a.Ppb(l, m).has(v), [l, m]),
                  u = q6(
                    (v) => {
                      const x =
                        n != null &&
                        l.layout.rows.Ae(v, n.cc) >= 0 &&
                        l.layout.rows.Ae(v, n.kd) <= 0;
                      return r(v)
                        ? x
                          ? "secondary-active"
                          : "primary-active"
                        : t(v)
                        ? x
                          ? "secondary-low"
                          : "primary-low"
                        : x
                        ? "secondary-default"
                        : "primary-default";
                    },
                    [l, n, t, r]
                  );
                return j6(s6, { ...f, Ad: q, Wd: g, Lp: p, zF: u, vG: b });
              });
            return { xbb: c, wbb: d, ybb: e };
          },
          Npc = function (a) {
            const b = a.xq,
              c = () => null;
            return __c.Lr((d) => j6(Mpc, { ...d, xq: b, $h: c }));
          },
          Opc = function ({ sheet: a, ea: b, range: c, od: d }) {
            t6(
              () =>
                u6(() => {
                  if (d.current != null) {
                    var e,
                      f =
                        (e = b === null || b === void 0 ? void 0 : b.get()) !==
                          null && e !== void 0
                          ? e
                          : 1,
                      g = a.direction === "rtl";
                    e = c && a.layout.rows.has(c.cc);
                    g =
                      c && a.layout.cols.has(c.Xb)
                        ? a.ra(c.Xb) * f * (g ? 1 : -1)
                        : 0;
                    e = e ? -a.qa(c.cc) * f : 0;
                    d.current.style.transform = `translate(${g}px, ${e}px)`;
                    d.current.style.width = `${a.width * f}px`;
                    d.current.style.height = `${a.height * f}px`;
                  }
                }),
              [a, c, d, b]
            );
          },
          Rpc = function ({ onScroll: a }) {
            const b = new Ppc(a);
            return {
              pD: b,
              noa: p6((c) =>
                j6(Qpc, { sheet: c.sheet, pD: b, children: c.children })
              ),
            };
          },
          Upc = function (a) {
            const b = a.xq,
              c = a.Ge,
              d = a.c7a,
              e = ({ children: k }) => k,
              { pD: f, noa: g } = Rpc({ onScroll: a.onScroll });
            class h extends Spc {
              get LM() {
                const k = this.props.ga.Sy;
                switch (k) {
                  case "screen":
                    return g;
                  case "print":
                    return e;
                  default:
                    throw new E(k);
                }
              }
              componentDidMount() {
                d.N6a(this.props.item, {
                  Vb: this.props.Vb,
                  ga: this.props.ga,
                });
              }
              componentWillUnmount() {
                d.ahb(this.props.item, {
                  Vb: this.props.Vb,
                  ga: this.props.ga,
                });
              }
              render() {
                d.N6a(this.props.item, {
                  Vb: this.props.Vb,
                  ga: this.props.ga,
                });
                return j6(Tpc, {
                  ...this.props,
                  ea: this.ea,
                  xq: b,
                  LM: this.LM,
                  $h: this.$h,
                  c7a: d,
                  pD: f,
                });
              }
              constructor(...k) {
                super(...k);
                this.ea = v6(() => {
                  const l = this.props.item;
                  var m = this.props.ga,
                    n = m.Sy;
                  m = m.zoom;
                  switch (n) {
                    case "screen":
                      return m;
                    case "print":
                      n = d.Tob(l);
                      if (!n) return 1;
                      ({ width: n } = new __c.bu(l, n.Vb, { zoom: m }));
                      return n / l.config.width;
                    default:
                      throw new E(n);
                  }
                });
                this.$h = p6((l) =>
                  j6("div", {
                    className: "wKvivQ",
                    children: j6(__c.TNa, { ...this.props, ...l, Ge: c }),
                  })
                );
              }
            }
            return { wdb: h, pD: f };
          },
          Vpc = function (a, b) {
            if (
              b != null &&
              b.Xb != null &&
              b.cc != null &&
              b.Sc != null &&
              b.kd != null
            ) {
              var c = a.ra(b.Xb),
                d = a.qa(b.cc),
                e = a.ra(b.Sc) + b.Sc.width - c;
              a = a.qa(b.kd) + b.kd.height - d;
              return Io({ top: d, left: c, width: e, height: a });
            }
          },
          Xpc = function (a) {
            const b = a.xq,
              c = () => null;
            return (d) => j6(Wpc, { ...d, xq: b, $h: c });
          },
          aqc = function (a) {
            const b = { transform: "translate(-1000px, -1000px) scale(0)" },
              c = { xOa: b, lw: b, Na: {}, pB: {} },
              d = w6(
                () => a.zA.style || c,
                (h) => {
                  var k;
                  Object.assign(a.Yaa.style, h.xOa);
                  Object.assign(a.tN.style, h.lw);
                  Object.assign(a.EE.style, h.Na);
                  Object.assign(a.KE.style, h.pB);
                  h =
                    h === null || h === void 0
                      ? void 0
                      : (k = h.Na) === null || k === void 0
                      ? void 0
                      : k.textDecoration;
                  a.EE.classList.toggle("OQx3PQ", h === "underline");
                  a.EE.classList.toggle("_99ezUA", h === "line-through");
                  a.EE.classList.toggle(
                    "kppAqQ",
                    h === "underline line-through"
                  );
                },
                { fireImmediately: !0, equals: Ypc }
              ),
              e = w6(
                () => a.Zxa,
                (h) => {
                  a.EE.classList.toggle("_84KvRA", !h);
                  a.Yaa.classList.toggle("_84KvRA", !h);
                  a.tN.classList.toggle("TL_RLA", !h);
                },
                { fireImmediately: !0 }
              ),
              f = w6(
                () => a.renderer,
                (h) => {
                  a.Mba &&
                  (h === null || h === void 0 ? void 0 : h.type) !== "react"
                    ? ((a.Mba = void 0), a.J6.remove())
                    : (a.KE.innerHTML = "");
                  switch (h === null || h === void 0 ? void 0 : h.type) {
                    case "react":
                      a.Mba = Zpc(h.node, a.J6);
                      a.KE.appendChild(a.J6);
                      break;
                    case "dom":
                      h.render(a.KE);
                      break;
                    case void 0:
                      break;
                    default:
                      throw new E(h);
                  }
                  a.mAa();
                },
                { fireImmediately: !0 }
              ),
              g = $pc
                ? w6(
                    () => a.zwa,
                    (h) => {
                      a.EE.classList.toggle("qxD1GA", h);
                    },
                    { fireImmediately: !0 }
                  )
                : void 0;
            return () => {
              d();
              e();
              f();
              g === null || g === void 0 || g();
            };
          },
          Ypc = function (a, b) {
            return JSON.stringify(a) === JSON.stringify(b);
          },
          cqc = function (a) {
            const b = a.sA,
              c = a.wk,
              d = a.YD,
              e = a.lab,
              f = a.hz,
              g = new bqc(c),
              h = (k, l) => (f ? ppc(f, k, l) : !1);
            return (k) =>
              j6(x6, {
                ...k,
                wP: h,
                YD: d,
                wk: c,
                sA: b,
                wxa: g,
                lab: e === null || e === void 0 ? void 0 : e.get(),
              });
          },
          h6 = (a, b) =>
            `${a.column.id}-${a.boundary}:${b.oa.id}-${b.boundary}`,
          Epc =
            ({ Bf: a, VS: b }) =>
            (c) =>
              (0, __c.L)(__c.mTb, { ...c, Bf: a, VS: b }),
          dqc = __webpack_require__(31968),
          eqc = dqc.Fragment,
          j6 = dqc.jsx,
          l6 = dqc.jsxs;
        var fqc = __webpack_require__,
          gqc = fqc(208463),
          m6 = fqc.n_x(gqc)();
        var p6 = __webpack_require__(813494).observer;
        var y6 = __webpack_require__(845212),
          z6 = y6.Component,
          Spc = y6.PureComponent,
          q6 = y6.useCallback,
          t6 = y6.useEffect,
          hqc = y6.useLayoutEffect,
          o6 = y6.useMemo,
          A6 = y6.useRef;
        var B6 = __webpack_require__(400770),
          C6 = B6.action,
          u6 = B6.autorun,
          iqc = B6.comparer,
          v6 = B6.computed,
          jqc = B6.createAtom,
          D6 = B6.observable,
          w6 = B6.reaction,
          kqc = B6.untracked;
        var lqc = __webpack_require__(206928),
          mqc = lqc.Aj,
          E6 = lqc.iB,
          nqc = lqc.uP;
        var F6 = __webpack_require__(277049)._;
        var G6 = __webpack_require__(269018)._;
        var oqc = __webpack_require__(13851).A;
        var Zpc = __webpack_require__(921885).createPortal;
        var pqc = class {
            static D(a) {
              O(a, { viewBox: D6.ref });
            }
            constructor() {
              this.viewBox =
                (pqc.D(this), Io({ top: 0, left: 0, height: 0, width: 0 }));
              this.ECb = (a) => {
                this.viewBox.equals(a) || (this.viewBox = a);
              };
            }
          },
          qqc = p6((a) => {
            var b,
              c,
              d = a.sheet.direction === "rtl";
            d = { H2wykw: !d, UweldA: d };
            const e = A6(new pqc()),
              f = C6(() => {
                if (a.ena) {
                  var h = a.ena.current;
                  h &&
                    e.current.ECb(
                      Io({
                        top: h.scrollTop,
                        left: h.scrollLeft,
                        height: h.clientHeight,
                        width: h.clientWidth,
                      })
                    );
                }
              });
            t6(() => {
              var h, k;
              f();
              (h = a.ena.current) === null ||
                h === void 0 ||
                h.addEventListener("scroll", f);
              (k = window) === null ||
                k === void 0 ||
                k.addEventListener("resize", f);
              return () => {
                var l, m;
                (l = a.ena.current) === null ||
                  l === void 0 ||
                  l.removeEventListener("scroll", f);
                (m = window) === null ||
                  m === void 0 ||
                  m.removeEventListener("resize", f);
              };
            }, [a.ena, f]);
            const g = o6(() => ({ get: () => e.current.viewBox }), []);
            return l6("div", {
              className: m6("nMvVqA", d),
              children: [
                l6("div", {
                  ref: a.od,
                  className: "_0YOFPg",
                  children: [
                    j6(a.xq, { ...a, viewport: g }),
                    j6("div", {
                      className: m6("Gdl7fQ", d),
                      children:
                        (c = a.$Ka) === null || c === void 0
                          ? void 0
                          : (b = c.get()) === null || b === void 0
                          ? void 0
                          : b.map((h, k) => j6(h, {}, k)),
                    }),
                  ],
                }),
                a.xRb === "visible" &&
                  l6(eqc, {
                    children: [
                      j6("div", {
                        className: m6("_32sKQw", d),
                        children: j6(a.tdb, { ...a }),
                      }),
                      j6("div", {
                        className: m6("xdIsTQ", d),
                        children: j6(a.xdb, { ...a }),
                      }),
                      j6("div", {
                        className: m6("rsTRSA", d),
                        children: j6(a.vdb, { ...a }),
                      }),
                    ],
                  }),
              ],
            });
          }),
          rqc = p6((a) => {
            a = a.content;
            __c.w(a.type === "text2" || a.type === "text3");
            switch (a.type) {
              case "text2":
                return a.value.X;
              case "text3":
                return __c.Pu.snapshot(a.value).cells.X();
              default:
                throw new E(a);
            }
          });
        var sqc = 1 / 13.334,
          Dpc = __c.eB((a, b) => {
            var c = a.context;
            const d = a.value,
              e = a.onChange;
            __c.y(a.valueType === 3);
            const { fontSize: f, color: g } = __c.df(__c.Cf, c.attrs);
            c = __c.Cs.cga;
            a = document.createElement("label");
            a.className = m6("s5Xvtg", { _0YWo_Q: c });
            c = document.createElement("div");
            c.className = "nOL94A";
            c.style.setProperty("--V8rdkw", `${Math.round(18 * f * sqc)}px`);
            const { Sgb: h, Tgb: k, Ugb: l } = Apc(g);
            c.style.setProperty("--6kHV0A", h);
            c.style.setProperty("--dhlyXQ", k);
            c.style.setProperty("--pMrTCg", l);
            const m = document.createElement("input");
            m.className = "p8DDOg";
            m.type = "checkbox";
            m.checked = d;
            m.addEventListener(
              "change",
              C6((r) => {
                r.target &&
                  (e === null || e === void 0 || e(d, r.target.checked));
              })
            );
            const n = document.createElement("span");
            n.className = m6("l_S_Ng", d === !0 && "iGjddQ");
            n.ariaHidden = "true";
            const p = document.createElementNS(
              "http://www.w3.org/2000/svg",
              "svg"
            );
            p.setAttribute("class", "_8CNofA");
            p.setAttribute("viewBox", "0 0 10 8");
            p.setAttribute("fill", "none");
            p.setAttribute("xmlns", "http://www.w3.org/2000/svg");
            const q = document.createElementNS(
              "http://www.w3.org/2000/svg",
              "path"
            );
            q.setAttribute("d", "M0.750977 4.5L3.25098 7L9.25098 1");
            q.setAttribute("stroke", "white");
            q.setAttribute("stroke-width", "2");
            q.setAttribute("stroke-linecap", "round");
            q.setAttribute("stroke-linejoin", "round");
            p.appendChild(q);
            n.appendChild(p);
            c.appendChild(m);
            c.appendChild(n);
            a.appendChild(c);
            b.appendChild(a);
          });
        var Fpc = (a, b) =>
            __c.eB((c, d) => {
              const e = c.content;
              c = c.context;
              if (e.value.isEmpty) for (; d.lastChild; ) d.lastChild.remove();
              else
                ({ Cg: c } = __c.df(__c.Cf, c.attrs)),
                  c === "wrap" &&
                    ((d = d.appendChild(document.createElement("div"))),
                    (d.className = "dt4Dlg")),
                  a.render({
                    container: d,
                    text: e.value,
                    ma: void 0,
                    writingMode: 1,
                    Uc: "start",
                    Ee: tqc(e, c),
                    Wa: b,
                  });
            }),
          tqc = E6(
            (a, b) => {
              if (b === "wrap") return [];
              a = a.value.X.split("\n").map((c) => c.length + 1);
              a.pop();
              return a;
            },
            { equals: iqc.structural }
          );
        var uqc, vqc, wqc, k6;
        new ((uqc = class extends F6 {
          constructor() {
            super(k6);
            vqc();
          }
        }),
        (() => {
          class a extends (wqc = z6) {
            static D(b) {
              O(b, { Cg: v6 });
            }
            get Cg() {
              return __c.df(__c.Cf, this.props.context.attrs).Cg;
            }
            render() {
              var b = this.props.content;
              const c = this.props.context;
              if (b.value.isEmpty) return null;
              b = j6(this.props.$h, {
                content: b,
                oa: c.container.oa,
                col: c.container.column,
                Cg: this.Cg,
              });
              return this.Cg === "wrap"
                ? j6("div", { className: "dt4Dlg", children: b })
                : b;
            }
            constructor(...b) {
              super(...b);
              a.D(this);
            }
          }
          ({
            c: [k6, vqc],
          } = G6(a, [], [qc], wqc));
        })(),
        uqc)();
        var Kpc = class {
          Lp({ size: a, scale: b, qza: c }) {
            b = c ? Math.max(c, b) : b;
            return a === "large" ? __c.CW * b : __c.s2b * b;
          }
          constructor() {
            this.nsb = E6((a, b) => {
              var c, d;
              b = b.get();
              return (
                b != null &&
                a.layout.rows.count() ===
                  (((c = b.rows) === null || c === void 0 ? void 0 : c.size) ||
                    0) &&
                a.layout.cols.count() ===
                  (((d = b.columns) === null || d === void 0
                    ? void 0
                    : d.size) || 0)
              );
            });
            this.DDa = mqc(
              (a) => {
                var b;
                return new Set(
                  ((b = a.get()) === null || b === void 0
                    ? void 0
                    : b.columns) || []
                );
              },
              { equals: __c.$l }
            );
            this.FDa = mqc(
              (a) => {
                var b;
                return new Set(
                  ((b = a.get()) === null || b === void 0 ? void 0 : b.rows) ||
                    []
                );
              },
              { equals: __c.$l }
            );
            this.Opb = E6(
              (a, b) => {
                var { cells: c } = b.get() || {};
                if (!c) return new Set();
                if (this.FDa(b).size > 0) return new Set(a.layout.cols);
                b = this.DDa(b);
                const d = new Set();
                for (const e of c) {
                  c = a.layout.cells.get(e.oa, e.column);
                  for (const f of xpc(
                    c ? c.span.Xb : e.column,
                    c ? c.span.Sc : e.column,
                    a.layout.cols
                  ))
                    (b.size === 0 || b.has(f)) && d.add(f);
                }
                return d;
              },
              { equals: __c.$l }
            );
            this.Ppb = E6(
              (a, b) => {
                var { cells: c } = b.get() || {};
                if (!c) return new Set();
                if (this.DDa(b).size > 0) return new Set(a.layout.rows);
                b = this.FDa(b);
                const d = new Set();
                for (const e of c) {
                  c = a.layout.cells.get(e.oa, e.column);
                  for (const f of xpc(
                    c ? c.span.cc : e.oa,
                    c ? c.span.kd : e.oa,
                    a.layout.rows
                  ))
                    (b.size === 0 || b.has(f)) && d.add(f);
                }
                return d;
              },
              { equals: __c.$l }
            );
          }
        };
        var xqc,
          yqc,
          zqc,
          Aqc,
          Bqc,
          Cqc,
          Dqc = parseInt("4px", 10) || 4,
          Eqc = parseInt("0.5px", 10) || 0.5,
          Fqc = parseInt("1px", 10) || 1,
          Gqc = parseInt("0.5px", 10) || 0.5,
          Hqc = parseInt("0.5px", 10) || 0.5,
          Iqc = parseInt("1px", 10) || 1,
          Jqc = parseInt("0.5px", 10) || 0.5,
          r6;
        new ((xqc = class extends F6 {
          constructor() {
            super(r6);
            zqc();
          }
        }),
        (() => {
          class a extends (Aqc = z6) {
            static D(b) {
              O(b, { Ld: v6, er: v6, j8: v6 });
            }
            get Ld() {
              return this.props.sheet.direction === "rtl";
            }
            get er() {
              var b;
              const c =
                (b = this.props.Kp) === null || b === void 0 ? void 0 : b.get();
              if (c != null && c.length !== 0) return new __c.Ow(c);
            }
            get j8() {
              var b, c, d;
              return (c = (d = this.props).Sva) === null || c === void 0
                ? void 0
                : (b = c.call(d)) === null || b === void 0
                ? void 0
                : b.get();
            }
            render() {
              return j6(__c.Ws, {
                Mq: "light",
                light: "light",
                ts: "light",
                dark: "light",
                children: this.xhb,
              });
            }
            constructor(...b) {
              super(...b);
              this.onMouseMove =
                (r6.D(this),
                C6((c) => {
                  const { onMouseMove: d, sheet: e, Ad: f = 1 } = this.props;
                  d === null || d === void 0 || d(c, e, "column", f);
                }));
              this.onMouseLeave = C6((c) => {
                var d, e;
                (d = (e = this.props).onMouseLeave) === null ||
                  d === void 0 ||
                  d.call(e, c);
              });
              this.onMouseDown = C6((c) => {
                var d, e;
                (d = (e = this.props).onMouseDown) === null ||
                  d === void 0 ||
                  d.call(e, c);
              });
              this.onTouchStart = C6((c) => {
                var d, e;
                (d = (e = this.props).onTouchStart) === null ||
                  d === void 0 ||
                  d.call(e, c);
              });
              this.I3a = (c, d, e) => {
                const {
                    sheet: f,
                    Lp: g,
                    zF: h,
                    HRb: k,
                    Ad: l = 1,
                    Wd: m = 1,
                  } = this.props,
                  n = { jNbTIg: !this.Ld, gtA7Dw: this.Ld },
                  p = (e === null || e === void 0 ? 0 : e.sticky)
                    ? this.Ld
                      ? { right: 0 }
                      : { left: 0 }
                    : void 0;
                var q;
                const r = (e === null || e === void 0 ? 0 : e.sticky)
                  ? (q = this.j8) !== null && q !== void 0
                    ? q
                    : p
                  : void 0;
                let t = -1;
                return l6("div", {
                  style: r,
                  className: m6("Vt2_4w", n, {
                    Tn3nUw: e === null || e === void 0 ? void 0 : e.sticky,
                  }),
                  onMouseMove: this.onMouseMove,
                  onMouseLeave: this.onMouseLeave,
                  children: [
                    f.layout.cols.map((u) => {
                      var v;
                      t++;
                      if (
                        !(
                          (c && f.layout.cols.Ae(u, c) < 0) ||
                          (d && f.layout.cols.Ae(u, d) > 0)
                        )
                      )
                        return j6(
                          Kqc,
                          {
                            col: u,
                            label: __c.gr(t),
                            Za:
                              k === null || k === void 0
                                ? void 0
                                : (v = k.get()) === null || v === void 0
                                ? void 0
                                : v.get(u),
                            Lp: g,
                            zF: h,
                            Ad: l,
                            Wd: m,
                          },
                          u.id
                        );
                    }),
                    (e === null || e === void 0 ? void 0 : e.sticky) &&
                      j6("div", {
                        style: { width: Dqc * l },
                        className: m6("HBvlug", "ru3tFQ", n),
                      }),
                  ],
                });
              };
              this.xhb = (c) => {
                var d;
                const e = this.props.sheet,
                  f = e.view.freeze.JE
                    ? e.layout.Kd.get(e.view.freeze.JE)
                    : void 0,
                  g = { jNbTIg: !this.Ld, gtA7Dw: this.Ld };
                return l6("div", {
                  ref: (d = this.er) === null || d === void 0 ? void 0 : d.Rm,
                  onMouseDown: this.onMouseDown,
                  onTouchStart: this.onTouchStart,
                  className: m6("xhBZaw", g, c.className),
                  children: [
                    f && this.I3a(void 0, f, { sticky: !0 }),
                    this.I3a(f ? e.cols.next(f) : void 0),
                  ],
                });
              };
            }
          }
          ({
            c: [r6, zqc],
          } = G6(a, [], [qc], Aqc));
        })(),
        xqc)();
        var s6;
        new ((yqc = class extends F6 {
          constructor() {
            super(s6);
            Bqc();
          }
        }),
        (() => {
          class a extends (Cqc = z6) {
            static D(b) {
              O(b, { Ld: v6, er: v6, j8: v6 });
            }
            get Ld() {
              return this.props.sheet.direction === "rtl";
            }
            get er() {
              var b;
              const c =
                (b = this.props.Kp) === null || b === void 0 ? void 0 : b.get();
              if (c != null && c.length !== 0) return new __c.Ow(c);
            }
            get j8() {
              var b, c, d;
              return (c = (d = this.props).Sva) === null || c === void 0
                ? void 0
                : (b = c.call(d)) === null || b === void 0
                ? void 0
                : b.get();
            }
            render() {
              return j6(__c.Ws, {
                Mq: "light",
                light: "light",
                ts: "light",
                dark: "light",
                children: this.mBb,
              });
            }
            constructor(...b) {
              super(...b);
              this.onMouseMove =
                (s6.D(this),
                C6((c) => {
                  const { onMouseMove: d, sheet: e, Wd: f = 1 } = this.props;
                  d === null || d === void 0 || d(c, e, "row", f);
                }));
              this.onMouseLeave = C6((c) => {
                var d, e;
                (d = (e = this.props).onMouseLeave) === null ||
                  d === void 0 ||
                  d.call(e, c);
              });
              this.onMouseDown = C6((c) => {
                var d, e;
                (d = (e = this.props).onMouseDown) === null ||
                  d === void 0 ||
                  d.call(e, c);
              });
              this.onTouchStart = C6((c) => {
                var d, e;
                (d = (e = this.props).onTouchStart) === null ||
                  d === void 0 ||
                  d.call(e, c);
              });
              this.O3a = (c, d, e) => {
                const {
                    sheet: f,
                    Lp: g,
                    zF: h,
                    Ad: k = 1,
                    Wd: l = 1,
                  } = this.props,
                  m = { jNbTIg: !this.Ld, gtA7Dw: this.Ld };
                var n = (e === null || e === void 0 ? 0 : e.sticky)
                    ? { top: 0 }
                    : void 0,
                  p;
                const q = (e === null || e === void 0 ? 0 : e.sticky)
                  ? (p = this.j8) !== null && p !== void 0
                    ? p
                    : n
                  : void 0;
                let r = -1,
                  t = 0;
                n = f.rows.map((u) => {
                  r++;
                  if (
                    !((c && f.rows.Ae(u, c) < 0) || (d && f.rows.Ae(u, d) > 0))
                  )
                    return (
                      (t += u.height),
                      j6(
                        Lqc,
                        {
                          oa: u,
                          label: `${r + 1}`,
                          zF: h,
                          Lp: g,
                          Ad: k,
                          Wd: l,
                          start: f.qa(u),
                        },
                        u.id
                      )
                    );
                });
                return l6("div", {
                  style: { height: t * l, width: g(k), ...q },
                  className: m6("_93roJg", m, {
                    Tn3nUw: e === null || e === void 0 ? void 0 : e.sticky,
                  }),
                  onMouseMove: this.onMouseMove,
                  onMouseLeave: this.onMouseLeave,
                  children: [
                    n,
                    (e === null || e === void 0 ? void 0 : e.sticky) &&
                      j6("div", {
                        style: { height: Dqc * l },
                        className: m6("HBvlug", "koz2Hg"),
                      }),
                  ],
                });
              };
              this.mBb = (c) => {
                var d;
                const e = this.props.sheet,
                  f = e.view.freeze.bR
                    ? e.layout.Ud.get(e.view.freeze.bR)
                    : void 0,
                  g = { jNbTIg: !this.Ld, gtA7Dw: this.Ld };
                return l6("div", {
                  ref: (d = this.er) === null || d === void 0 ? void 0 : d.Rm,
                  onMouseDown: this.onMouseDown,
                  onTouchStart: this.onTouchStart,
                  className: m6("An9VeA", g, c.className),
                  children: [
                    f && this.O3a(void 0, f, { sticky: !0 }),
                    this.O3a(f ? e.rows.next(f) : void 0),
                  ],
                });
              };
            }
          }
          ({
            c: [s6, Bqc],
          } = G6(a, [], [qc], Cqc));
        })(),
        yqc)();
        var Kqc = p6((a) => {
            const b = a.label,
              c = a.Za,
              d = a.col,
              e = a.zF,
              f = a.Lp,
              g = a.Ad;
            a = a.Wd;
            const h = f(a),
              k = nqc(() => e(d));
            return j6("div", {
              className: m6("_83Rssw", "d2uLIA", n6(k)),
              style: {
                width: d.width * g,
                height: h,
                borderInlineWidth: `${Eqc * g}px`,
                borderBlockStartWidth: `${Fqc * g}px`,
                borderBlockEndWidth: `${Gqc * g}px`,
              },
              children: j6(Hpc, {
                label: b,
                Za: c,
                width: d.width,
                height: f(1),
                scale: a,
                kPa: k,
              }),
            });
          }),
          Lqc = p6((a) => {
            const b = a.label,
              c = a.oa,
              d = a.Lp,
              e = a.zF,
              f = a.Ad,
              g = a.Wd,
              h = d(f),
              k = nqc(() => e(c));
            return j6("div", {
              className: m6("_83Rssw", "JhBzyw", n6(k)),
              style: {
                width: h,
                height: c.height * g,
                borderBlockWidth: `${Hqc * g}px`,
                borderInlineStartWidth: `${Iqc * g}px`,
                borderInlineEndWidth: `${Jqc * g}px`,
                transform: `translateY(${a.start * g}px)`,
              },
              children: j6(Hpc, {
                label: b,
                width: d(1),
                height: c.height,
                scale: f,
                kPa: k,
              }),
            });
          });
        var Mqc =
          '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><circle stroke="currentColor" cx="6" cy="6" r="5.5"/></svg>';
        var Nqc =
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle stroke="currentColor" cx="12" cy="12" r="9.25" stroke-width="1.5"/></svg>';
        var Ipc = __c.SS({ cp: Mqc, medium: Nqc });
        var Oqc, Pqc, Qqc, Mpc;
        new ((Oqc = class extends F6 {
          constructor() {
            super(Mpc);
            Pqc();
          }
        }),
        (() => {
          class a extends (Qqc = z6) {
            static D(b) {
              O(b, { xe: v6.struct });
            }
            render() {
              const b = this.props.element;
              return j6(this.props.xq, {
                sheet: b.G.config,
                container: b,
                Eaa: "visible",
                Kp: this.props.Kp,
                Ft: this.props.Ft,
                Gu: this.props.Gu,
                Hu: this.props.Hu,
                ea: this.props.ea,
                xe: this.xe,
                $h: this.props.$h,
                cI: void 0,
              });
            }
            get xe() {
              return __c.or(this.props.element.G.Qa, this.props.af);
            }
            constructor(...b) {
              super(...b);
              a.D(this);
            }
          }
          ({
            c: [Mpc, Pqc],
          } = G6(a, [], [qc], Qqc));
        })(),
        Oqc)();
        var Rqc = class {
          constructor() {
            this.Tka = new WeakMap();
            this.Tob = (a) => this.Tka.get(a);
            this.N6a = (a, b) => {
              this.Tka.set(a, b);
            };
            this.ahb = (a, b) => {
              const c = this.Tka.get(a);
              c && c.ga === b.ga && c.Vb === b.Vb && this.Tka.delete(a);
            };
          }
        };
        var Sqc = parseInt("4px", 10) || 4,
          Tqc = p6(({ sheet: a, ea: b, range: c, Aw: d, Bw: e }) => {
            if (c != null && (d || e)) {
              var f;
              b =
                (f = b === null || b === void 0 ? void 0 : b.get()) !== null &&
                f !== void 0
                  ? f
                  : 1;
              f = a.direction === "rtl";
              var g = { ZJ0G6w: !f, dOI_jA: f };
              if (d && e)
                return (
                  (d = a.qa(c.kd) + c.kd.height),
                  (a = a.ra(c.Sc) + c.Sc.width),
                  j6("div", {
                    style: { top: d * b, width: a * b, height: Sqc * b },
                    className: m6("aX8dhQ", "VGcLng"),
                  })
                );
              if (d)
                return (
                  (c = a.ra(c.Sc) + c.Sc.width),
                  j6("div", {
                    style: {
                      width: Sqc * b,
                      height: a.height * b,
                      ...(f ? { right: c * b } : { left: c * b }),
                    },
                    className: m6("aX8dhQ", "gl1RPg", g),
                  })
                );
              if (e)
                return (
                  (c = a.qa(c.kd) + c.kd.height),
                  j6("div", {
                    style: { top: c * b, width: a.width * b, height: Sqc * b },
                    className: m6("aX8dhQ", "VGcLng"),
                  })
                );
            }
          });
        var H6 = ({ sheet: a, range: b, ea: c, children: d }) => {
            const e = i6();
            Opc({ sheet: a, ea: c, range: b, od: e });
            return j6("div", {
              ref: e,
              className: m6(
                "nstn2A",
                a.direction === "rtl" ? "NgnL2Q" : "f8jAGQ"
              ),
              children: d,
            });
          },
          Uqc = ({ sheet: a, range: b, ea: c, children: d }) => {
            const e = i6();
            Opc({ sheet: a, ea: c, range: b, od: e });
            a = a.direction === "rtl" ? "NgnL2Q" : "f8jAGQ";
            return j6("div", {
              className: m6("nstn2A", a, "_9sodyg"),
              children: j6("div", {
                ref: e,
                className: m6("nstn2A", a),
                children: d,
              }),
            });
          };
        var Qpc = p6(({ sheet: a, children: b, pD: c }) => {
            const d = q6(
                (f) => {
                  c.CEa(a, f);
                },
                [c, a]
              ),
              e = q6(
                (f) => {
                  f != null ? c.rD.set(a, f) : c.rD.delete(a);
                },
                [c, a]
              );
            return j6(__c.YXb, {
              direction: a.config.direction === "rtl" ? "rtl" : "ltr",
              onScroll: d,
              tv: e,
              children: b,
            });
          }),
          Ppc = class {
            CEa(a, b) {
              this.onScroll && this.onScroll(a);
              this.t7.set(a, b);
            }
            constructor(a) {
              this.onScroll = a;
              this.rD = new WeakMap();
              this.t7 = D6.map(new Map(), { deep: !1 });
              this.scrollTo = C6((b, c) => {
                b = this.rD.get(b);
                b === null ||
                  b === void 0 ||
                  b.scrollTo({ left: Math.floor(c) });
              });
            }
          };
        var Tpc = p6((a) => {
          const b = a.item,
            c = a.Kp,
            d = a.Ft,
            e = a.fg,
            f = a.measureRef,
            g = a.ea,
            h = a.LWa,
            k = a.Vb,
            l = a.Gu,
            m = a.Hu,
            n = a.xq,
            p = a.LM,
            q = a.$h,
            r = a.af,
            t = a.pD;
          a = o6(() => __c.or(b.Qa, r), [b, r]);
          const u = o6(
              () =>
                p6(({ sheet: B, range: C, Aw: D, Bw: I }) =>
                  j6(H6, {
                    sheet: B,
                    range: C,
                    ea: g,
                    children: j6(Tqc, {
                      sheet: B,
                      ea: g,
                      range: C,
                      Aw: D,
                      Bw: I,
                    }),
                  })
                ),
              [g]
            ),
            v = ypc(b.config),
            x = g.get(),
            A = Math.min(v.width * x, k.width);
          t6(
            () =>
              u6(() => {
                var B = b.config.view.freeze.JE
                  ? b.config.layout.Kd.get(b.config.view.freeze.JE)
                  : void 0;
                if (B != null)
                  if (b.config.ra(B) + B.width > A) {
                    if ((B = t.rD.get(b))) B.style.overflowX = "hidden";
                  } else if ((B = t.rD.get(b))) B.style.overflowX = "scroll";
              }),
            [b, k.width, t, x, A]
          );
          return j6("div", {
            ref: f,
            className: "E8r86A",
            style: { width: A },
            children: j6(p, {
              sheet: b,
              children: j6("div", {
                ref: h,
                className: "cXTiJA",
                style: { width: v.width * x, height: v.height * x },
                children: j6("div", {
                  className: "W1ir5A",
                  children: j6(n, {
                    container: e.dj(b),
                    sheet: b.config,
                    Eaa: "visible",
                    Kp: c,
                    Ft: d,
                    ea: g,
                    Gu: l,
                    Hu: m,
                    xe: a,
                    $h: q,
                    cI: u,
                  }),
                }),
              }),
            }),
          });
        });
        var Vqc = p6(({ page: a, range: b, fD: c }) => {
          const d = Vpc(a.sheet, b);
          return j6("div", {
            className: "Gi9pfA",
            children: a.elements.map((e, f) =>
              d == null ? c(e, f) : __c.Go(Io(e)).Qp(d) && c(e, f)
            ),
          });
        });
        var Wqc = new __c.ES(),
          Xqc = (a) => __c.CW * a,
          Yqc = () => "primary-default",
          Wpc = p6(
            ({
              container: a,
              Kp: b,
              Ft: c,
              Gu: d,
              Hu: e,
              s3: f,
              ea: g,
              viewport: h,
              ZCb: k,
              xq: l,
              $h: m,
              fD: n,
              Wja: p,
              wJb: q,
              fIb: r,
              eIb: t,
            }) => {
              const u = a.page,
                v = o6(
                  () =>
                    p6(({ sheet: x, range: A, Aw: B, Bw: C }) =>
                      l6(eqc, {
                        children: [
                          j6(H6, {
                            sheet: u.sheet,
                            range: A,
                            ea: g,
                            children: j6(Tqc, {
                              sheet: x,
                              ea: g,
                              range: A,
                              Aw: B,
                              Bw: C,
                            }),
                          }),
                          l6(Uqc, {
                            sheet: u.sheet,
                            range: A,
                            ea: g,
                            children: [
                              q && j6(q, {}),
                              n && j6(Vqc, { page: u, fD: n, range: A }),
                              t && j6(t, {}),
                              p && p(),
                            ],
                          }),
                          r &&
                            A &&
                            j6(H6, {
                              sheet: u.sheet,
                              range: A,
                              ea: g,
                              children: j6(r, { range: A }),
                            }),
                        ],
                      })
                    ),
                  [u, g, q, n, t, p, r]
                );
              return k
                ? j6(Zqc, {
                    container: a,
                    viewport: h,
                    ea: g,
                    Kp: b,
                    Ft: c,
                    Gu: d,
                    Hu: e,
                    xq: l,
                    $h: m,
                    cI: v,
                  })
                : j6(l, {
                    sheet: u.sheet,
                    container: a,
                    Eaa: "hidden",
                    Kp: b,
                    Ft: c,
                    Gu: d,
                    Hu: e,
                    s3: f,
                    ea: g,
                    viewport: h,
                    $h: m,
                    cI: v,
                  });
            }
          ),
          Zqc = p6((a) => {
            const b = a.container,
              c = a.ea,
              d = a.viewport,
              e = a.Kp,
              f = a.Ft,
              g = a.Gu,
              h = a.Hu,
              k = a.xq,
              l = a.$h;
            a = a.cI;
            const m = b.page,
              n = m.sheet.direction === "rtl",
              p = A6(null),
              q = A6(null),
              r = A6(null);
            t6(() => {
              const B = I6({
                sheet: m.sheet,
                yla: !0,
                zla: !0,
                ea: c,
                viewport: d,
              });
              return w6(
                () => (B === null || B === void 0 ? void 0 : B.get()),
                (C) => {
                  const D = p.current;
                  if (C && D) {
                    var I = m.sheet.direction === "rtl",
                      J;
                    D.style.position =
                      (J = C.position) !== null && J !== void 0 ? J : "sticky";
                    var K;
                    D.style.top =
                      (K = C.top) !== null && K !== void 0 ? K : "0px";
                    var M, P;
                    I
                      ? (D.style.right =
                          (M = C.right) !== null && M !== void 0 ? M : "0px")
                      : (D.style.left =
                          (P = C.left) !== null && P !== void 0 ? P : "0px");
                    var R;
                    D.style.transform =
                      (R = C.transform) !== null && R !== void 0 ? R : "";
                  }
                }
              );
            }, [m.sheet, c, d]);
            t6(() => {
              const B = I6({
                sheet: m.sheet,
                yla: !1,
                zla: !0,
                ea: c,
                viewport: d,
              });
              return w6(
                () => (B === null || B === void 0 ? void 0 : B.get()),
                (C) => {
                  const D = r.current;
                  if (C && D) {
                    var I;
                    D.style.position =
                      (I = C.position) !== null && I !== void 0 ? I : "sticky";
                    var J;
                    D.style.top =
                      (J = C.top) !== null && J !== void 0 ? J : "0px";
                    var K;
                    D.style.transform =
                      (K = C.transform) !== null && K !== void 0 ? K : "";
                  }
                }
              );
            }, [m.sheet, c, d]);
            t6(() => {
              const B = I6({
                sheet: m.sheet,
                yla: !0,
                zla: !1,
                ea: c,
                viewport: d,
              });
              return w6(
                () => (B === null || B === void 0 ? void 0 : B.get()),
                (C) => {
                  const D = q.current;
                  if (C && D) {
                    var I = m.sheet.direction === "rtl",
                      J;
                    D.style.position =
                      (J = C.position) !== null && J !== void 0 ? J : "sticky";
                    var K, M;
                    I
                      ? (D.style.right =
                          (K = C.right) !== null && K !== void 0 ? K : "0px")
                      : (D.style.left =
                          (M = C.left) !== null && M !== void 0 ? M : "0px");
                    var P;
                    D.style.transform =
                      (P = C.transform) !== null && P !== void 0 ? P : "";
                  }
                }
              );
            }, [m.sheet, c, d]);
            const t = q6(
                (B, C, D) =>
                  I6({ sheet: B, yla: C, zla: D, ea: c, viewport: d }),
                [c, d]
              ),
              u = o6(
                () => (t ? () => t(m.sheet, !0, !1) : void 0),
                [t, m.sheet]
              ),
              v = o6(
                () => (t ? () => t(m.sheet, !1, !0) : void 0),
                [t, m.sheet]
              );
            var x;
            const A =
              (x = c === null || c === void 0 ? void 0 : c.get()) !== null &&
              x !== void 0
                ? x
                : 1;
            return l6("div", {
              className: m6("OsKKIQ", "cbOp6Q"),
              children: [
                j6("div", {
                  className: "VDFv_A",
                  children: j6(k, {
                    sheet: m.sheet,
                    container: b,
                    Eaa: "hidden",
                    Kp: e,
                    Ft: f,
                    Gu: g,
                    Hu: h,
                    s3: t,
                    ea: c,
                    viewport: d,
                    $h: l,
                    cI: a,
                  }),
                }),
                j6("div", {
                  ref: p,
                  className: "_688KWg",
                  children: j6(Jpc, { Ld: n, HVa: !1, Lp: Xqc, scale: A }),
                }),
                j6("div", {
                  ref: r,
                  className: "m0cT1w",
                  children: j6(r6, {
                    sheet: m.sheet,
                    Ad: A,
                    Wd: A,
                    Lp: Xqc,
                    zF: Yqc,
                    vG: Wqc,
                    Sva: u,
                  }),
                }),
                j6("div", {
                  ref: q,
                  className: "zm537g",
                  children: j6(s6, {
                    sheet: m.sheet,
                    Ad: A,
                    Wd: A,
                    Lp: Xqc,
                    zF: Yqc,
                    vG: Wqc,
                    Sva: v,
                  }),
                }),
              ],
            });
          }),
          I6 = ({ sheet: a, yla: b, zla: c, ea: d, viewport: e }) =>
            v6(() => {
              var f = e === null || e === void 0 ? void 0 : __c.Vo(e.get()),
                g;
              const h =
                (g = d === null || d === void 0 ? void 0 : d.get()) !== null &&
                g !== void 0
                  ? g
                  : 1;
              if (!f) return {};
              g = {};
              f = new jo(f.left, f.top);
              const k = a.direction === "rtl";
              g.position = "relative";
              c && (g.top = "0px");
              b && (k ? (g.right = "0px") : (g.left = "0px"));
              g.transform = `translate(${b ? f.x * h : 0}px, ${
                c ? f.y * h : 0
              }px)`;
              return g;
            });
        var bqc = class {
          constructor(a) {
            this.wk = a;
            this.Lgb = __c.QU;
            this.wob = E6((b, c, d, e) => {
              d = d.get();
              const f = new WeakMap();
              for (let t = 0; t < d.length; t++) {
                var g = d[t],
                  h = this.oob(b, c, g);
                if (h) {
                  switch (h) {
                    case "start":
                    case "justify":
                      var k = d[t + 1];
                      if (k == null || !fB(b, c, k)) continue;
                      break;
                    case "center":
                      k = d[t + 1];
                      if (k == null || !fB(b, c, k)) continue;
                      k = d[t - 1];
                      if (k == null || !fB(b, c, k)) continue;
                      break;
                    case "end":
                      k = d[t - 1];
                      if (k == null || !fB(b, c, k)) continue;
                      break;
                    default:
                      throw new E(h);
                  }
                  if ((k = e(c, g))) {
                    var l = k.width + (h === "center" ? 0 : this.Lgb);
                    if (!(g.width > l)) {
                      switch (h) {
                        case "start":
                        case "justify":
                          h = b.ra(g);
                          k = h + l;
                          break;
                        case "center":
                          k = b.ra(g) + g.width / 2;
                          h = k - l / 2;
                          k += l / 2;
                          break;
                        case "end":
                          k = b.ra(g) + g.width;
                          h = k - l;
                          break;
                        default:
                          throw new E(h);
                      }
                      for (l = d.indexOf(g); l >= 0; l--) {
                        var m = d[l],
                          n = l - 1 < 0 || fB(b, c, d[l - 1]),
                          p;
                        if ((p = m === g || fB(b, c, m))) {
                          p = h;
                          var q = k,
                            r = b.ra(m);
                          p = p < r && r < q;
                        }
                        if (p && n) f.set(m, 1);
                        else break;
                      }
                      for (g = d.indexOf(g) + 1; g < d.length; g++) {
                        l = d[g];
                        if ((m = fB(b, c, l)))
                          (m = h), (n = k), (p = b.ra(l)), (m = m < p && p < n);
                        if (m) f.set(l, 1);
                        else break;
                      }
                    }
                  }
                }
              }
              return f;
            });
            this.oob = (b, c, d) => {
              var e, f;
              const g = b.layout.cells.get(c, d);
              if (
                g &&
                (g.ref.content.ref || g.ref.Aa.ref) &&
                g.span.cc === g.span.kd &&
                g.span.Xb === g.span.Sc
              ) {
                var h = this.wk.Gm(b, c, d);
                b = this.wk.Lva(
                  b,
                  c,
                  d,
                  __c.Df({ Cg: void 0, textAlign: void 0 })
                );
                var { Cg: k, textAlign: l } = __c.df(__c.Cf, b);
                if (k === "overflow")
                  return __c.yNa(
                    l,
                    (e = g.ref.content.ref) === null || e === void 0
                      ? void 0
                      : e.type,
                    (f = g.ref.Aa.ref) === null || f === void 0
                      ? void 0
                      : f.type,
                    h ? () => h.bj.type : void 0
                  );
              }
            };
          }
        };
        var $qc = p6(function (a) {
          const b = a.sheet;
          var c = a.Fh;
          const d = a.AGb,
            e = a.ea,
            f = a.wxa,
            g = a.dob;
          a = a.overflow;
          const h = i6();
          hqc(
            () =>
              u6(() => {
                const p = z(h.current);
                var q;
                const r =
                  (q = e === null || e === void 0 ? void 0 : e.get()) !==
                    null && q !== void 0
                    ? q
                    : 1;
                q = b.height;
                p.style.width = `${b.width * r}px`;
                p.style.height = `${q * r}px`;
              }),
            [h, e, b]
          );
          const k = q6((p) => f.wob(b, p, d, g), [f, b, d, g]);
          var l = q6(
            (p, q) => {
              var r, t;
              return (t =
                (r = k(p)) === null || r === void 0 ? void 0 : r.get(q)) !==
                null && t !== void 0
                ? t
                : 0;
            },
            [k]
          );
          c = vpc(b, c, d, l);
          l = b.width;
          const m = b.height,
            n = b.direction === "rtl";
          return j6("svg", {
            ref: h,
            role: "presentation",
            className: m6("c6a1eQ", {
              H_CtIQ: !n,
              _8_56PQ: n,
              _3NnFzw: a === "visible",
              JMH1ng: a === "hidden",
            }),
            viewBox: `0 0 ${l} ${m}`,
            strokeLinecap: "butt",
            strokeLinejoin: "miter",
            children: c.map(({ lines: p, color: q, weight: r, Qk: t, Rk: u }) =>
              j6(
                "path",
                {
                  stroke: q,
                  strokeDasharray: t,
                  strokeDashoffset: u,
                  strokeWidth: r,
                  d: p
                    .map(
                      ({ p1: v, p2: x }) => `M ${v.x} ${v.y} L ${x.x} ${x.y}`
                    )
                    .join(" "),
                },
                `${q}-${r}-${t}-${u}`
              )
            ),
          });
        });
        var arc;
        arc = Symbol.iterator;
        var brc = class {
          get size() {
            return this.ila;
          }
          get([a, b]) {
            return (a = this.cG.get(a)) ? a.get(b) : void 0;
          }
          has([a, b]) {
            a = this.cG.get(a);
            return a == null ? !1 : a.has(b);
          }
          set([a, b], c) {
            let d = this.cG.get(a);
            d == null && ((d = new Map()), this.cG.set(a, d));
            d.set(b, c);
            this.ila++;
            return this;
          }
          clear() {
            this.cG.clear();
            this.ila = 0;
          }
          delete([a, b]) {
            const c = this.cG.get(a);
            if (c == null || !c.delete(b)) return !1;
            this.ila--;
            c.size === 0 && this.cG.delete(a);
            return !0;
          }
          forEach(a) {
            for (const [b, c] of this.cG) for (const [d, e] of c) a([b, d], e);
          }
          *[arc]() {
            for (const [a, b] of this.cG)
              for (const [c, d] of b) yield [[a, c], d];
          }
          constructor() {
            this.ila = 0;
            this.cG = new Map();
          }
        };
        var crc,
          drc,
          erc,
          frc,
          grc,
          hrc,
          irc,
          $pc = __c.ln("285688d5", !1),
          jrc,
          krc = class extends z6 {
            render() {
              const { Bea: a, ...b } = this.props,
                c = this.props.sheet;
              return l6("div", {
                ref: this.f7a,
                className: m6(
                  "ZTz_iA",
                  c.direction === "ltr" ? "TA4X7w" : "WvuqMw"
                ),
                children: [
                  (a === null || a === void 0 ? void 0 : a.HNa) &&
                    j6(J6, {
                      ...b,
                      sheet: c,
                      range: a.HNa.range,
                      Aw: !0,
                      Bw: !0,
                      className: "_0C8M3w",
                    }),
                  (a === null || a === void 0 ? void 0 : a.uab) &&
                    j6(J6, {
                      ...b,
                      sheet: c,
                      range: a.uab.range,
                      Aw: !1,
                      Bw: !0,
                      className: "_7n44yg",
                    }),
                  (a === null || a === void 0 ? void 0 : a.KVa) &&
                    j6(J6, {
                      ...b,
                      sheet: c,
                      range: a.KVa.range,
                      Aw: !0,
                      Bw: !1,
                      className: "fF5r6w",
                    }),
                  (a === null || a === void 0 ? void 0 : a.o$a) &&
                    j6(J6, {
                      ...b,
                      sheet: c,
                      range: a.o$a.range,
                      Aw: !1,
                      Bw: !1,
                      className: "llILYw",
                    }),
                ],
              });
            }
            componentDidMount() {
              const a = u6(() => {
                var b = this.props,
                  c = b.ea;
                b = b.sheet;
                const d = this.f7a.current;
                d &&
                  ((c = c ? c.get() : 1),
                  (d.style.width = `${b.width * c}px`),
                  (d.style.height = `${b.height * c}px`));
              });
              __c.gc(this, [a]);
            }
            constructor(...a) {
              super(...a);
              this.f7a = Br();
            }
          };
        ({
          c: [jrc, erc],
        } = G6(krc, [], [qc], z6));
        erc();
        var J6;
        new ((crc = class extends F6 {
          constructor() {
            super(J6);
            frc();
          }
        }),
        (() => {
          class a extends (grc = z6) {
            static D(b) {
              O(b, { VEa: v6, bounds: v6 });
            }
            get VEa() {
              const b = this.props.viewport,
                c = this.props.Aw,
                d = this.props.Bw;
              return b == null || (!c && !d)
                ? b
                : v6(() => {
                    const e = __c.Vo(b.get());
                    return Io({
                      top: d ? 0 : e.top,
                      left: c ? 0 : e.left,
                      width: e.width,
                      height: e.height,
                    });
                  });
            }
            render() {
              const b = this.props.wP,
                c = this.props.sheet,
                d = this.props.container,
                e = this.props.range,
                f = this.props.cI,
                g = this.props.Aw,
                h = this.props.Bw;
              return l6("div", {
                ref: this.wBa,
                className: m6("i0YQww", this.props.className),
                children: [
                  j6("div", {
                    ref: this.P1a,
                    className: "vUKoKg",
                    children: j6("div", {
                      ref: this.Q1a,
                      children: j6(K6, {
                        wP: b,
                        sheet: c,
                        container: d,
                        bounds: e,
                        Kp: this.props.Kp,
                        Ft: this.props.Ft,
                        YD: this.props.YD,
                        $h: this.props.$h,
                        R0: this.props.R0,
                        ea: this.props.ea,
                        Fh: this.Fh,
                        R9: this.R9,
                        BU: this.BU,
                      }),
                    }),
                  }),
                  j6(this.ooa, {}),
                  f && j6(f, { sheet: c, range: e, Aw: g, Bw: h }),
                ],
              });
            }
            componentDidMount() {
              const b = u6(() => {
                  var h = this.props,
                    k = h.ea,
                    l = h.sheet,
                    m = this.wBa.current;
                  const n = this.P1a.current;
                  h = this.Q1a.current;
                  var p = this.bounds,
                    q = p.Xb,
                    r = p.Sc;
                  const t = p.cc;
                  p = p.kd;
                  k = k ? k.get() : 1;
                  r = r && q ? l.ra(r) + r.width - l.ra(q) : l.width;
                  p = p && t ? l.qa(p) + p.height - l.qa(t) : l.height;
                  m &&
                    ((m.style.width = `${r * k}px`),
                    (m.style.height = `${p * k}px`));
                  n &&
                    ((n.style.width = `${r * k}px`),
                    (n.style.height = `${p * k}px`));
                  m = l.direction === "rtl";
                  q = q ? l.ra(q) * k * (m ? 1 : -1) : 0;
                  l = t ? -l.qa(t) * k : 0;
                  h && (h.style.transform = `translate(${q}px, ${l}px)`);
                }),
                c = this.props.sheet;
              var d = this.props.s3;
              const e = this.props.Aw,
                f = this.props.Bw,
                g =
                  e || f
                    ? d === null || d === void 0
                      ? void 0
                      : d(c, e, f)
                    : void 0;
              d = u6(() => {
                const h = this.wBa.current;
                if (h != null) {
                  var k = e || f ? "sticky" : "relative",
                    l = f ? "0px" : "unset",
                    m = e ? "0px" : "unset",
                    n = e ? "0px" : "unset",
                    p = c.direction === "rtl";
                  if (g == null)
                    (h.style.position = k),
                      (h.style.top = l),
                      (h.style.left = p ? "unset" : m),
                      (h.style.right = p ? n : "unset");
                  else {
                    const x = g.get();
                    var q;
                    h.style.position =
                      (q = x.position) !== null && q !== void 0 ? q : k;
                    var r;
                    h.style.top = (r = x.top) !== null && r !== void 0 ? r : l;
                    var t;
                    h.style.left = p
                      ? "unset"
                      : (t = x.left) !== null && t !== void 0
                      ? t
                      : m;
                    var u;
                    h.style.right = p
                      ? (u = x.right) !== null && u !== void 0
                        ? u
                        : n
                      : "unset";
                    var v;
                    h.style.transform =
                      (v = x.transform) !== null && v !== void 0 ? v : "unset";
                  }
                }
              });
              __c.gc(this, [b, d]);
            }
            get bounds() {
              const b = this.props.sheet;
              var c = this.props.range;
              if (b.layout.cols.empty || b.layout.rows.empty)
                return { Xb: void 0, Sc: void 0, cc: void 0, kd: void 0 };
              const d = c.Xb,
                e = c.Sc,
                f = c.cc;
              c = c.kd;
              const g = b.layout.cols.first(),
                h = b.layout.rows.first(),
                k = b.layout.cols.last(),
                l = b.layout.rows.last();
              return {
                Xb: d ? (b.layout.cols.has(d) ? d : void 0) : g,
                Sc: e ? (b.layout.cols.has(e) ? e : void 0) : k,
                cc: f ? (b.layout.rows.has(f) ? f : void 0) : h,
                kd: c ? (b.layout.rows.has(c) ? c : void 0) : l,
              };
            }
            constructor(...b) {
              super(...b);
              this.wBa = (J6.D(this), Br());
              this.P1a = Br();
              this.Q1a = Br();
              this.BU = new lrc();
              this.BGb = v6(
                () =>
                  [...this.Fh.get().keys()].sort((c, d) =>
                    this.props.sheet.layout.rows.Ae(c, d)
                  ),
                { equals: __c.am() }
              );
              this.zGb = v6(
                () =>
                  [...this.R9.get().keys()].sort((c, d) =>
                    this.props.sheet.layout.cols.Ae(c, d)
                  ),
                { equals: __c.am() }
              );
              this.ooa = p6(() =>
                j6(this.props.sdb, {
                  Fh: this.BGb,
                  AGb: this.zGb,
                  dob: this.BU.Jva,
                  range: this.props.range,
                })
              );
              this.Fh = v6(
                () => {
                  var c;
                  const d = this.props.sheet;
                  var e = this.props.ea,
                    f =
                      (c = this.VEa) === null || c === void 0
                        ? void 0
                        : c.get();
                  if (f && (f.height <= 0 || f.width <= 0)) return new Map();
                  c = this.bounds;
                  e = e.get();
                  var g = 50 * e;
                  const h = f ? f.pa.y - g : c.cc ? d.qa(c.cc) : 0;
                  f = f ? f.br.y + g : c.kd ? d.qa(c.kd) + c.kd.height : 0;
                  g = new Map();
                  for (
                    let k = c.cc;
                    k != null && c.kd != null && d.layout.rows.Ae(k, c.kd) <= 0;
                    k = d.layout.rows.next(k)
                  ) {
                    const l = d.qa(k);
                    if (!(l + k.height < h)) {
                      if (l > f) break;
                      g.set(k, l * e);
                    }
                  }
                  return g;
                },
                { equals: iqc.shallow }
              );
              this.R9 = v6(
                () => {
                  var c;
                  const d = this.props.sheet;
                  var e = this.props.ea,
                    f =
                      (c = this.VEa) === null || c === void 0
                        ? void 0
                        : c.get();
                  if (f && (f.height <= 0 || f.width <= 0)) return new Map();
                  c = this.bounds;
                  e = e.get();
                  var g = 50 * e;
                  const h = f ? f.pa.x - g : c.Xb ? d.ra(c.Xb) : 0;
                  f = f ? f.br.x + g : c.Sc ? d.ra(c.Sc) + c.Sc.width : 0;
                  g = new Map();
                  for (
                    let k = c.Xb;
                    k != null && c.Sc != null && d.layout.cols.Ae(k, c.Sc) <= 0;
                    k = d.layout.cols.next(k)
                  ) {
                    const l = d.ra(k);
                    if (!(l + k.width < h)) {
                      if (l > f) break;
                      g.set(k, l * e);
                    }
                  }
                  return g;
                },
                { equals: iqc.shallow }
              );
            }
          }
          ({
            c: [J6, frc],
          } = G6(a, [], [qc], grc));
        })(),
        crc)();
        var lrc = class {
            constructor() {
              this.cells = new brc();
              this.FCa = (a, b, c) => {
                let d = this.cells.get([a, b]);
                d == null &&
                  ((d = D6.box(void 0, { deep: !1 })),
                  this.cells.set([a, b], d));
                d.set(c);
                return () => {
                  const e = this.cells.get([a, b]);
                  e === d && (e.set(void 0), this.cells.delete([a, b]));
                };
              };
              this.Jva = (a, b) => {
                var c;
                let d = this.cells.get([a, b]);
                d == null &&
                  ((d = D6.box(void 0, { deep: !1 })),
                  this.cells.set([a, b], d));
                return (c = d.get()) === null || c === void 0 ? void 0 : c.MPa;
              };
            }
          },
          K6;
        new ((drc = class extends F6 {
          constructor() {
            super(K6);
            hrc();
          }
        }),
        (() => {
          class a extends (irc = z6) {
            static D(b) {
              O(b, { xM: D6.shallow, er: v6, kNa: C6, cca: C6.bound });
            }
            get er() {
              var b;
              const c =
                (b = this.props.Kp) === null || b === void 0 ? void 0 : b.get();
              if (c != null && c.length !== 0) return new __c.Ow(c);
            }
            render() {
              var b, c, d;
              return l6("div", {
                onMouseDown:
                  (b = this.props.Ft) === null || b === void 0
                    ? void 0
                    : b.onMouseDown,
                onTouchStart:
                  (c = this.props.Ft) === null || c === void 0
                    ? void 0
                    : c.onTouchStart,
                ref: oqc(
                  this.od,
                  (d = this.er) === null || d === void 0 ? void 0 : d.Rm
                ),
                children: [
                  j6("div", { ref: this.pra, className: "_5YlOqQ" }),
                  j6("div", { ref: this.rra, className: "_XCmKw" }),
                  this.xM.map((e) => e.pzb),
                ],
              });
            }
            componentDidMount() {
              const b = w6(
                  () => [
                    this.props.sheet,
                    this.props.R9.get(),
                    this.props.Fh.get(),
                  ],
                  ([e, f, g], h) => {
                    [h] = h || [];
                    e !== h && this.bhb();
                    this.kNa(f, g);
                  },
                  { fireImmediately: !0 }
                ),
                c = u6(() => {
                  var e = this.props,
                    f = e.ea;
                  e = e.sheet;
                  const g = this.od.current;
                  g &&
                    ((f = f ? f.get() : 1),
                    (g.style.width = `${e.width * f}px`),
                    (g.style.height = `${e.height * f}px`));
                }),
                d = this.xM.map((e) => aqc(e));
              __c.gc(this, [c, b, ...d]);
            }
            bhb() {
              const b = z(this.pra.current),
                c = z(this.rra.current);
              b.innerHTML = "";
              c.innerHTML = "";
              this.AJa.length = 0;
              this.xM.length = 0;
            }
            kNa(b, c) {
              const d = z(this.pra.current),
                e = z(this.rra.current),
                f = [],
                g = new Map();
              for (const h of this.AJa)
                c.has(h.oa) ? g.set(h.oa, h) : f.push(h);
              for (const [h, k] of c)
                (c = g.get(h) || f.pop()),
                  c ||
                    ((c = new mrc(this.cca, h)),
                    d.appendChild(c.Zaa),
                    e.appendChild(c.aba),
                    this.AJa.push(c)),
                  c.update(k, h, b);
              for (const h of f) h.hide();
            }
            cca(b, c) {
              const d = this.props.R0,
                e = this.props.sheet,
                f = this.props.container,
                g = this.props.BU;
              b = new nrc(
                this.props.wP,
                this.props.YD,
                this.props.$h,
                d(b, c),
                e,
                b,
                c,
                f,
                g.FCa,
                this.Uea,
                this.Tea
              );
              __c.gc(this, aqc(b));
              this.xM.push(b);
              return b;
            }
            constructor(...b) {
              super(...b);
              this.od = (K6.D(this), Br());
              this.pra = Br();
              this.rra = Br();
              this.AJa = [];
              this.xM = [];
              this.Uea = E6((c) => {
                const d = this.props.Fh.get();
                return c === "first"
                  ? d.keys().next().value
                  : [...d.keys()].pop();
              });
              this.Tea = E6((c) => {
                const d = this.props.R9.get();
                return c === "first"
                  ? d.keys().next().value
                  : [...d.keys()].pop();
              });
            }
          }
          ({
            c: [K6, hrc],
          } = G6(a, [], [qc], irc));
        })(),
        drc)();
        var mrc = class {
            static D(a) {
              O(a, { update: C6 });
            }
            update(a, b, c) {
              [this.Zaa, this.aba].forEach((d) => {
                d.style.transform = `translateY(${a}px)`;
                d.classList.add("FPpqvg");
              });
              this.oa = b;
              for (const [d] of c)
                (c = this.xM.get(d)),
                  c ||
                    ((c = this.cca(d, b)),
                    this.xM.set(d, c),
                    this.Zaa.appendChild(c.Yaa),
                    this.aba.appendChild(c.tN)),
                  c.update(b);
            }
            hide() {
              [this.Zaa, this.aba].forEach((a) => {
                a.style.transform = "translate(-1000px, -1000px) scale(0)";
              });
            }
            constructor(a, b) {
              this.cca = a;
              this.oa = b;
              this.Zaa = (mrc.D(this), document.createElement("div"));
              this.aba = document.createElement("div");
              this.xM = new Map();
            }
          },
          nrc = class {
            static D(a) {
              O(a, {
                Mba: D6.ref,
                oa: D6.ref,
                zwa: v6,
                update: C6,
                lu: v6,
                attrs: v6.struct,
                Zxa: v6,
                lw: v6,
                renderer: v6,
                MPa: v6.struct,
              });
            }
            get zwa() {
              if (!$pc) return !1;
              const a = this.lu;
              return a == null ||
                a.content.ref == null ||
                a.content.ref.type !== "formula"
                ? !1
                : this.wP(this.sheet, a.content.ref.value);
            }
            update(a) {
              a !== this.oa &&
                ((this.oa = a),
                (this.zA.oa = a),
                this.Rta && this.Rta(),
                (this.Rta = this.FCa(this.oa, this.col, this)));
            }
            get pzb() {
              return this.Mba;
            }
            get lu() {
              const a = this.sheet.layout.cells.get(this.oa, this.col);
              return a ? a.ref : void 0;
            }
            get attrs() {
              const a = this.zA.attrs;
              return {
                Cg: a === null || a === void 0 ? void 0 : a.Cg,
                textAlign: a === null || a === void 0 ? void 0 : a.textAlign,
                direction: a === null || a === void 0 ? void 0 : a.direction,
                link: a === null || a === void 0 ? void 0 : a.link,
                fontSize: a === null || a === void 0 ? void 0 : a.fontSize,
                color: a === null || a === void 0 ? void 0 : a.color,
              };
            }
            get Zxa() {
              var a = this.zA.span;
              if (!a) return !1;
              if (a.cc === a.kd && a.Xb === a.Sc) return !0;
              var b = this.Uea("first");
              const c = this.Uea("last"),
                d = this.Tea("first"),
                e = this.Tea("last");
              if (!(b && c && d && e)) return !1;
              b =
                this.sheet.layout.rows.Ae(a.cc, b) >= 0 &&
                this.sheet.layout.rows.Ae(a.cc, c) <= 0
                  ? a.cc
                  : b;
              a =
                this.sheet.layout.cols.Ae(a.Xb, d) >= 0 &&
                this.sheet.layout.cols.Ae(a.Xb, e) <= 0
                  ? a.Xb
                  : d;
              return b === this.oa && a === this.col;
            }
            get lw() {
              const a = this.sheet,
                b = this.oa,
                c = this.col;
              if (!this.container)
                return { type: void 0, sheet: a, oa: b, column: c };
              switch (this.container.type) {
                case "fixed-page":
                  return this.container.JO(c, b);
                case "sheet-item":
                  return this.container.JO(c, b);
                case "sheet-element":
                  return this.container.JO(c, b);
                default:
                  throw new E(this.container);
              }
            }
            get renderer() {
              const a = this.lu;
              if (a && this.Zxa && (a.content.ref || a.Aa.ref))
                return this.YD({
                  context: { container: this.lw, attrs: this.attrs },
                  Xp: this.mAa,
                  $h: this.$h,
                });
            }
            get MPa() {
              this.NPa.reportObserved();
              var a = kqc(() => this.renderer);
              if (
                a &&
                ((a = a.type === "react" ? this.J6 : this.KE),
                a.childNodes.length !== 0 &&
                  ((a = a.childNodes[0]), a instanceof HTMLElement))
              )
                return { width: a.clientWidth, height: a.clientHeight };
            }
            constructor(a, b, c, d, e, f, g, h, k, l, m) {
              var n, p, q, r, t, u;
              this.wP = a;
              this.YD = b;
              this.zA = d;
              this.sheet = e;
              this.col = f;
              this.container = h;
              this.FCa = k;
              this.Uea = l;
              this.Tea = m;
              this.Yaa = (nrc.D(this), document.createElement("div"));
              this.tN = document.createElement("div");
              this.EE = document.createElement("div");
              this.KE = document.createElement("div");
              this.J6 = document.createElement("div");
              this.NPa = jqc("content size atom");
              this.mAa = C6(() => this.NPa.reportChanged());
              this.oa = g;
              this.Yaa.className = "_2JFriw";
              this.tN.className = "imy9ug";
              this.EE.className = m6("pDMp7w", {
                _0yZ6Qg:
                  ((p = this.lu) === null || p === void 0
                    ? void 0
                    : (n = p.content.ref) === null || n === void 0
                    ? void 0
                    : n.type) !== "text3",
                qhF5uA:
                  ((r = this.lu) === null || r === void 0
                    ? void 0
                    : (q = r.content.ref) === null || q === void 0
                    ? void 0
                    : q.type) !== "text3" &&
                  ((u = this.lu) === null || u === void 0
                    ? void 0
                    : (t = u.content.ref) === null || t === void 0
                    ? void 0
                    : t.type) !== "text2",
                qxD1GA: this.zwa,
              });
              this.KE.className = "_30B9pw";
              this.EE.appendChild(this.KE);
              this.tN.appendChild(this.EE);
              this.J6.className = "G7zH2w";
              this.Rta = k(this.oa, this.col, this);
              this.$h = (v) => j6(c, { ...v, Xp: this.mAa });
            }
          };
        var orc, prc, qrc, x6;
        new ((orc = class extends F6 {
          constructor() {
            super(x6);
            prc();
          }
        }),
        (() => {
          class a extends (qrc = z6) {
            static D(b) {
              O(b, { Bea: v6 });
            }
            render() {
              const {
                wP: b,
                sheet: c,
                container: d,
                Kp: e,
                Ft: f,
                s3: g,
                YD: h,
                xe: k,
                $h: l,
                viewport: m,
                cI: n,
                lab: p = !1,
              } = this.props;
              if (!c.layout.cols.empty && !c.layout.rows.empty)
                return j6("div", {
                  className: m6(
                    "SNkrHw",
                    c.direction === "ltr" ? "TA4X7w" : "WvuqMw",
                    { RaA0Nw: p }
                  ),
                  ...k,
                  children: j6(jrc, {
                    wP: b,
                    YD: h,
                    $h: l,
                    sdb: this.ooa,
                    R0: this.R0,
                    sheet: c,
                    container: d,
                    Kp: e,
                    Ft: f,
                    s3: g,
                    ea: this.ea,
                    viewport: m,
                    cI: n,
                    Bea: this.Bea,
                  }),
                });
            }
            get Bea() {
              var b = this.props.sheet;
              const c = {},
                d = b.view.freeze.bR
                  ? b.layout.Ud.get(b.view.freeze.bR)
                  : void 0,
                e = b.view.freeze.JE
                  ? b.layout.Kd.get(b.view.freeze.JE)
                  : void 0,
                f = b.layout.rows.first(),
                g = b.layout.rows.last(),
                h = b.layout.cols.first(),
                k = b.layout.cols.last();
              if (f != null && g != null && h != null && k != null) {
                var l = e ? b.layout.cols.next(e) : h;
                b = d ? b.layout.rows.next(d) : f;
                d && e && (c.HNa = { range: { Xb: h, cc: f, Sc: e, kd: d } });
                d && l && (c.uab = { range: { Xb: l, cc: f, Sc: k, kd: d } });
                e && b && (c.KVa = { range: { Xb: h, cc: b, Sc: e, kd: g } });
                b && l && (c.o$a = { range: { Xb: l, cc: b, Sc: k, kd: g } });
                return c;
              }
            }
            get ea() {
              return this.props.ea ? this.props.ea : v6(() => 1);
            }
            constructor(...b) {
              super(...b);
              this.ooa =
                (x6.D(this),
                p6((c) => {
                  const {
                    sheet: d,
                    wxa: e,
                    ea: f,
                    Eaa: g = "hidden",
                  } = this.props;
                  return j6(H6, {
                    sheet: d,
                    range: c.range,
                    ea: f,
                    children: j6($qc, {
                      ...c,
                      sheet: d,
                      ea: this.ea,
                      wxa: e,
                      overflow: g,
                    }),
                  });
                }));
              this.R0 = (c, d) =>
                new __c.RNa(
                  this.props.wk,
                  this.props.sA,
                  this.props.sheet,
                  c,
                  d,
                  this.ea,
                  this.Gu,
                  this.Hu
                );
              this.Gu = (c, d) => {
                var e, f;
                return (e = (f = this.props).Gu) === null || e === void 0
                  ? void 0
                  : e.call(f, this.props.sheet, c, d);
              };
              this.Hu = (c, d) => {
                var e, f;
                return (e = (f = this.props).Hu) === null || e === void 0
                  ? void 0
                  : e.call(f, this.props.sheet, c, d);
              };
            }
          }
          ({
            c: [x6, prc],
          } = G6(a, [], [qc], qrc));
        })(),
        orc)();
        __c.YNa = {
          Xqb: function (a) {
            const b = a.Du,
              c = a.Ed,
              d = a.zd,
              e = a.Pm,
              f = a.wk,
              g = a.sA,
              h = a.f_;
            Gpc({ rA: a.rA, Bf: a.Bf, uEb: a.$Q, Wa: a.Wa });
            const k = cqc({ YD: h, wk: f, sA: g, hz: void 0 });
            b.Koa = Xpc({ xq: k });
            c.poa = Npc({ xq: k });
            ({ wdb: a } = Upc({ xq: k, Ge: e(), c7a: new Rqc() }));
            d.up.Joa = a;
            const { xbb: l, ybb: m, wbb: n } = Lpc();
            return {
              sLa: p6((p) =>
                j6(qqc, {
                  ...p,
                  container: void 0,
                  xq: k,
                  vdb: l,
                  xdb: m,
                  tdb: n,
                  $h: rqc,
                })
              ),
            };
          },
        };
      }.call(self, self._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/e80ce98e282da908.js.map
