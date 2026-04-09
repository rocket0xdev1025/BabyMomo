(self["webpackChunk_canva_web"] = self["webpackChunk_canva_web"] || []).push([
  [41990],
  {
    /***/ 796909: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(131662);
      self._5f74ec40302898c5a55451c9fbd04240 =
        self._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var E = __c.E;
        var y = __c.y;
        var vrc = function (a, b) {
            var c = __c.Io(b);
            a = a.Hc.Wba(b);
            b = c.pa;
            const d = c.br;
            c = c.br;
            try {
              a.Hd(b, d, c, !0, !1);
            } finally {
              a.destroy();
            }
          },
          xrc = function (a, b, c, d) {
            c = new wrc(c, d);
            y(a.count() === 1, "Only single widget root element is supported");
            a = a.first();
            y(
              a != null && a.type === "layout",
              `Unexpected widget root found: ${
                a === null || a === void 0 ? void 0 : a.type
              }`
            );
            c.jna(a, b);
          },
          zrc = function (a) {
            return {
              ...__c.IR,
              ...L6,
              top: 0,
              left: 0,
              width: a.width,
              height: a.height,
              viewBox: {
                top: 0,
                left: 0,
                width: a.dna.width,
                height: a.dna.height,
              },
              fb: a.fb.map(yrc),
            };
          },
          Arc = function (a) {
            switch (a.ID) {
              case 0:
                var b = __c.Ni.yb().attrs({
                  "font-size": a.fontSize,
                  leading: a.lineHeight ? a.lineHeight * 1e3 : void 0,
                  "text-align": a.textAlign || "start",
                  "font-weight": a.fontWeight,
                  "font-family": a.fontFamily,
                  "font-kerning": "normal",
                  "font-feature-liga": "on",
                  "font-feature-clig": "on",
                  "font-feature-calt": "on",
                  direction: a.direction,
                });
                a.color && b.Ie("color", a.color);
                b = b
                  .mb(a.text.endsWith("\n") ? a.text : `${a.text}\n`)
                  .build();
                var c;
                return {
                  ...__c.tG,
                  ...M6,
                  ...L6,
                  va: (c = a.va) !== null && c !== void 0 ? c : 0,
                  text: b,
                  pf: 2,
                };
              case 1:
                return (
                  (b = a.text), { ...__c.tG, ...M6, ...L6, text: b, pf: 2 }
                );
              default:
                throw new E(a);
            }
          },
          Frc = function ({ content: a, fill: b, border: c, S: d }) {
            b = { ...__c.Uyb, fill: Brc(b), border: Crc(c), S: Drc(d) };
            switch (a.type) {
              case "shape":
                return { ...b, element: zrc(a) };
              case "text":
                return { ...b, element: Arc(a) };
              case "layout":
                return { ...b, element: Erc(a) };
              default:
                throw new E(a);
            }
          },
          Erc = function ({
            cells: a,
            border: b,
            fill: c,
            S: d,
            gridTemplateColumns: e,
            gridTemplateRows: f,
            columnGap: g,
            rowGap: h,
          }) {
            return {
              ...__c.Vyb,
              ...M6,
              ...L6,
              M: M6.width,
              U: M6.height,
              fill: Brc(c),
              border: Crc(b),
              direction: 1,
              S: Drc(d),
              cells: new Map(a.map((k) => [k.id, Frc(k)])),
              behavior: {
                rules: [
                  {
                    bh: void 0,
                    grid: {
                      gridTemplateColumns: e,
                      gridTemplateRows: f,
                      columnGap: g !== null && g !== void 0 ? g : 0,
                      rowGap: h !== null && h !== void 0 ? h : 0,
                      sh: Grc(a),
                    },
                  },
                ],
              },
              Ic: void 0,
            };
          },
          Grc = function (a) {
            return new Map(a.map((b) => [b.id, Hrc(b)]));
          },
          Hrc = function (a) {
            const b = a.placement.padding;
            return {
              ...__c.LCa,
              ...a.placement,
              alignSelf: "center",
              padding: {
                ...__c.GR,
                ...(b != null ? (typeof b === "number" ? { all: b } : b) : {}),
              },
            };
          },
          Crc = function (a) {
            var b;
            const c =
              (b = a === null || a === void 0 ? void 0 : a.color) !== null &&
              b !== void 0
                ? b
                : "#000000";
            var d;
            return {
              ...__c.Cw,
              all: a
                ? {
                    ...__c.vR,
                    weight: (d = a.weight) !== null && d !== void 0 ? d : 1,
                    color: c,
                    Be: !0,
                  }
                : void 0,
            };
          },
          Drc = function (a) {
            return {
              ...__c.FR,
              ...(a != null ? (typeof a === "number" ? { all: a } : a) : {}),
            };
          },
          yrc = function (a) {
            return {
              ...__c.JR,
              ...a,
              fill: Brc(a.fill),
              stroke: Irc(a.stroke),
            };
          },
          Irc = function (a) {
            return a ? { ...__c.vR, color: a.color, weight: a.weight } : void 0;
          },
          Brc = function (a) {
            var b;
            const c = {
              ...__c.fD,
              va:
                (b = a === null || a === void 0 ? void 0 : a.va) !== null &&
                b !== void 0
                  ? b
                  : 0,
            };
            switch (a === null || a === void 0 ? void 0 : a.type) {
              case "color":
                return { ...c, color: a.color };
              case "gradient":
                return { ...c, Va: a.Va };
              case void 0:
                return c;
              default:
                throw new E(a);
            }
          },
          Prc = function (a, b) {
            const c = new Map(b.cells.map((e) => [e.id, e]));
            Jrc(
              a.cells,
              c,
              (e, f) => {
                let g = !1;
                Krc(e.element, f.content, () => {
                  a.cells.delete(f.id);
                  a.cells.set(f.id, Frc(f));
                  g = !0;
                });
                g ||
                  (Lrc(e.fill, f.fill), Mrc(e.border, f.border), Nrc(e.S, f.S));
              },
              (e) => Frc(e)
            );
            Orc(a.behavior, b, c);
            Lrc(a.fill, b.fill);
            Nrc(a.S, b.S);
            Mrc(a.border, b.border);
            var d;
            a.va = (d = b.va) !== null && d !== void 0 ? d : 0;
          },
          Orc = function (a, b, c) {
            Qrc(
              a.rules,
              [b],
              (d) => {
                Rrc(d.grid.gridTemplateColumns, b.gridTemplateColumns) ||
                  (d.grid.gridTemplateColumns = b.gridTemplateColumns);
                Rrc(d.grid.gridTemplateRows, b.gridTemplateRows) ||
                  (d.grid.gridTemplateRows = b.gridTemplateRows);
                var e;
                d.grid.columnGap =
                  (e = b.columnGap) !== null && e !== void 0 ? e : 0;
                var f;
                d.grid.rowGap = (f = b.rowGap) !== null && f !== void 0 ? f : 0;
                Jrc(
                  d.grid.sh,
                  c,
                  (g, h) => {
                    const k = h.placement.padding,
                      l = h.placement.gridColumnEnd,
                      m = h.placement.gridRowStart,
                      n = h.placement.gridRowEnd,
                      p = h.placement.alignSelf;
                    g.gridColumnStart = h.placement.gridColumnStart;
                    g.gridColumnEnd = l;
                    g.gridRowStart = m;
                    g.gridRowEnd = n;
                    typeof k === "number" && g.padding.all !== k
                      ? (g.padding.all = k)
                      : typeof k !== "number" &&
                        ((g.padding.qa =
                          k === null || k === void 0 ? void 0 : k.qa),
                        (g.padding.Ea =
                          k === null || k === void 0 ? void 0 : k.Ea),
                        (g.padding.ra =
                          k === null || k === void 0 ? void 0 : k.ra),
                        (g.padding.La =
                          k === null || k === void 0 ? void 0 : k.La));
                    g.alignSelf = p;
                  },
                  (g) => Hrc(g)
                );
              },
              (d) => {
                var e, f;
                return {
                  bh: void 0,
                  grid: {
                    gridTemplateColumns: b.gridTemplateColumns,
                    gridTemplateRows: b.gridTemplateRows,
                    columnGap:
                      (e = b.columnGap) !== null && e !== void 0 ? e : 0,
                    rowGap: (f = b.rowGap) !== null && f !== void 0 ? f : 0,
                    sh: Grc(d.cells),
                  },
                };
              }
            );
          },
          Src = function (a, b) {
            Qrc(
              a.fb,
              b.fb,
              (e, f) => {
                e.d = f.d;
                Lrc(e.fill, f.fill);
                e.stroke.ref && f.stroke
                  ? ((e = e.stroke.ref),
                    (f = f.stroke),
                    (e.color = f.color),
                    (e.weight = f.weight))
                  : e.stroke.set(Irc(f.stroke));
              },
              (e) => yrc(e)
            );
            const { viewBox: c, width: d } = zrc(b);
            a.width = d;
            __c.Io(a.viewBox).equals(__c.Io(c)) || (a.viewBox = c);
          },
          Krc = function (a, b, c) {
            switch (b.type) {
              case "shape":
                a.type === "shape" ? Src(a, b) : c();
                break;
              case "text":
                (a.type === "text" &&
                  __c.Ni.domain.Rb(__c.Ni.snapshot(a.text), Arc(b).text)) ||
                  c();
                break;
              case "layout":
                a.type === "layout" ? Prc(a, b) : c();
                break;
              default:
                throw new E(b);
            }
          },
          Jrc = function (a, b, c, d) {
            const e = new Set(a.keys());
            for (const [f, g] of b)
              (b = a.get(f)) ? (e.delete(f), c(b, g)) : a.set(f, d(g));
            e.forEach((f) => a.delete(f));
          },
          Qrc = function (a, b, c, d) {
            const e = a.toArray();
            for (let f = 0; f < Math.max(e.length, b.length); f++)
              if (f < e.length && f < b.length) c(e[f], b[f]);
              else if (f < e.length && f >= b.length) a.delete(e[f]);
              else if (f >= e.length && f < b.length) {
                const g = d(b[f]);
                a.append(g);
              }
          },
          Lrc = function (a, b) {
            switch (b === null || b === void 0 ? void 0 : b.type) {
              case "color":
                a.color = b.color;
                a.Va.set(void 0);
                var c;
                a.va = (c = b.va) !== null && c !== void 0 ? c : 0;
                break;
              case "gradient":
                if (a.Va.ref && __c.Rcb.domain.Rb(a.Va.ref, b.Va)) break;
                a.color = void 0;
                a.Va.set(b.Va);
                var d;
                a.va = (d = b.va) !== null && d !== void 0 ? d : 0;
                break;
              default:
                (a.color = void 0), a.Va.set(void 0);
            }
          },
          Nrc = function (a, b) {
            b = Drc(b);
            a.all = b.all;
            a.mB = b.mB;
            a.kB = b.kB;
            a.lB = b.lB;
            a.jB = b.jB;
          },
          Mrc = function (a, b) {
            b = Crc(b).all;
            var c;
            if ((c = b))
              (c = a.all.ref),
                (c = !(c && b
                  ? __c.Dw.domain.Rb(__c.Dw.snapshot(c), b)
                  : !c && !b));
            c && a.all.set(b);
          },
          Rrc = function (a, b) {
            return a.length === b.length && a.every((c) => b.includes(c));
          },
          Urc = function (a, b, c, d) {
            let e = a.K3a.get(b);
            if (e) return e;
            e = {
              Ny: new Trc(c.iq, b, d, c.bxa),
              cNa: void 0,
              xYa: void 0,
              x_a: __c.rW.mode,
            };
            a.K3a.set(b, e);
            return e;
          },
          Wrc = function (a, b, c, d, e) {
            var f, g;
            e = Urc(a, c, b, e);
            const h = e.Ny,
              k = e.xYa,
              l = e.cNa,
              m = e.x_a;
            c = __c.BQ.snapshot(c);
            const n =
              ((f = (g = a.NA).jwa) === null || f === void 0
                ? void 0
                : f.call(g, d)) || __c.rW;
            (h.hj === k && Vrc.structural(c, l) && n.mode === m) ||
              ((e.cNa = c),
              (e.xYa = h.hj),
              (e.x_a = n.mode),
              (b = b.render(h, n)),
              a.qvb.update(d, b),
              xrc(
                d,
                b,
                (p, q) => a.xS.txa.set(p, q),
                (p, q, r) => a.xS.refs.set(p, { ref: q, key: r })
              ));
          },
          Zrc = function (a, b) {
            const c = [],
              d = () => c.forEach((e) => e());
            c.push(a.kwb());
            c.push(
              Xrc(
                () => {
                  a: {
                    var e = new Yrc();
                    for (const f of b)
                      if ((e.AS(f), e.fva)) {
                        e = e.fva;
                        break a;
                      }
                    e = void 0;
                  }
                  return e && (a.ac.isLoaded(e) || a.rya.has(e));
                },
                (e) => {
                  if (e) {
                    for (const f of b) y(f.type === "layout"), vrc(a.il, f);
                    d();
                  }
                }
              )
            );
            return d;
          },
          $rc = function (a, b) {
            return {
              Ky: ({ ke: c }) => {
                var d;
                const { Ny: e } = Urc(a.renderer, c, b, a.TW),
                  f = __c.uub.create([]),
                  g = [];
                g.push(Zrc(a.knb, f));
                g.push(
                  Xrc(
                    () => {
                      var k, l;
                      return [
                        (k = (l = a.NA).jwa) === null || k === void 0
                          ? void 0
                          : k.call(l, f),
                        __c.BQ.snapshot(c),
                        e.hj,
                      ];
                    },
                    () => {
                      Wrc(a.renderer, b, c, f, a.TW);
                    },
                    { fireImmediately: !0, equals: Vrc.structural }
                  )
                );
                const h =
                  (d = b.eAa) === null || d === void 0
                    ? void 0
                    : d.call(b, { Ny: e });
                h && g.push(h);
                return {
                  Ka: f,
                  Jm: () => {
                    g.forEach((k) => k());
                  },
                };
              },
            };
          },
          N6 = __webpack_require__(400770),
          Vrc = N6.comparer,
          asc = N6.computed,
          O6 = N6.observable,
          Xrc = N6.reaction,
          bsc = N6.runInAction;
        var csc = class {
          static D(a) {
            __c.O(a, { Yxb: O6.ref, Dob: O6.ref });
          }
          constructor() {
            this.jwa = (csc.D(this), void 0);
          }
        };
        var dsc = class {
            constructor() {
              this.sources = new WeakMap();
            }
          },
          Trc = class {
            static D(a) {
              __c.O(a, { bf: asc });
            }
            get yYa() {
              var a = this.TW,
                b = this.ke,
                c = this.bxa;
              let d = a.sources.get(b);
              d || ((d = O6.box(c)), a.sources.set(b, d));
              return d;
            }
            get hj() {
              return this.yYa.get();
            }
            get bf() {
              return this.iq.Pt({ type: "dict", value: this.ke });
            }
            Qm(a) {
              this.yYa.set(
                a instanceof Function
                  ? { ...this.hj, ...a() }
                  : { ...this.hj, ...a }
              );
            }
            constructor(a, b, c, d) {
              this.iq = a;
              this.ke = b;
              this.TW = c;
              this.bxa = d;
              Trc.D(this);
            }
          };
        var wrc = class {
          V9(a, b) {
            this.y3a(a, b);
            b.ref && this.GCa(a, b.ref, b.key);
          }
          NZ(a, b) {
            b.ref && this.GCa(a.text, b.ref, b.key);
          }
          NJa(a, b) {
            switch (b.content.type) {
              case "shape":
                y(a.element.type === "shape");
                this.V9(a.element, b.content);
                break;
              case "text":
                y(a.element.type === "text");
                this.NZ(a.element, b.content);
                break;
              case "layout":
                y(a.element.type === "layout");
                this.jna(a.element, b.content);
                break;
              default:
                throw new E(b.content);
            }
          }
          jna(a, b) {
            this.y3a(a, b);
            b.ref && this.GCa(a, b.ref, b.key);
            for (const [c, d] of a.cells)
              (a = b.cells.find((e) => e.id === c)),
                y(!!d && !!a),
                this.NJa(d, a);
          }
          constructor(a, b) {
            this.y3a = a;
            this.GCa = b;
          }
        };
        var L6 = { locked: !0, tl: __c.Syb, kh: !0 },
          M6 = { top: 0, left: 0, width: 1, height: 1 };
        var esc = class {
          constructor(a) {
            this.il = a;
            this.update = (b, c) => {
              Qrc(
                b,
                [c],
                (d, e) => {
                  switch (d.type) {
                    case "layout":
                      Prc(d, e);
                      break;
                    default:
                      throw Error(`Not supported element type: ${d.type}`);
                  }
                },
                (d) => {
                  a: switch (d.type) {
                    case "layout":
                      d = {
                        ...Erc(d),
                        ...L6,
                        width: d.minWidth,
                        height: d.minHeight,
                        M: d.minWidth,
                        U: d.minHeight,
                      };
                      break a;
                    default:
                      throw new E(d.type);
                  }
                  return d;
                }
              );
              for (const d of b)
                y(d.type === "layout"),
                  (d.width = c.minWidth),
                  (d.height = c.minHeight),
                  (d.M = c.minWidth),
                  (d.U = c.minHeight),
                  c.direction && (d.direction = c.direction),
                  vrc(this.il, d);
            };
          }
        };
        var fsc = class {
          constructor(a, b, c) {
            this.qvb = a;
            this.xS = b;
            this.NA = c;
            this.K3a = new WeakMap();
          }
        };
        var gsc = class {
            static D(a) {
              __c.O(a, { rya: O6.shallow });
            }
            constructor(a, b) {
              this.ac = a;
              this.il = b;
              this.rya = (gsc.D(this), new Set());
              this.qva = new Set();
              this.kwb = () => {
                this.nea ||
                  (this.nea = __c.Vma(this.ac).subscribe((d) => {
                    bsc(() => {
                      this.rya.add(d.id);
                    });
                  }));
                const c = Symbol();
                this.qva.add(c);
                return () => {
                  this.qva.delete(c);
                  this.qva.size <= 0 &&
                    this.nea &&
                    (this.nea.unsubscribe(), (this.nea = void 0));
                };
              };
            }
          },
          Yrc = class extends __c.Mn {
            AS(a, b) {
              this.fva || super.AS(a, b);
            }
            NZ(a) {
              this.fva =
                (a = a.text
                  .gh("font-family")
                  ["font-family"].values()
                  .next().value) && __c.ym(a).id;
            }
          };
        var hsc = !1,
          isc = class {
            register(a, b) {
              this.ow.has(a) ||
                (this.ow.set(a, b),
                this.Sca || hsc || (__c.CQ.set(a, $rc(this, b)), (hsc = !0)));
            }
            get(a) {
              return this.ow.get(a);
            }
            constructor(a, b, c, d, e, f = __c.ln("f576b13d", !1)) {
              this.renderer = a;
              this.TW = b;
              this.NA = c;
              this.ac = d;
              this.il = e;
              this.Sca = f;
              this.ow = new Map();
              this.knb = new gsc(this.ac, this.il);
            }
          };
        var jsc = class {
            constructor() {
              this.txa = new __c.Dy();
              this.refs = new __c.Dy();
            }
          },
          ksc = class {
            getContext(a) {
              return this.xS.refs.get(a);
            }
            PO(a) {
              return this.xS.txa.get(a);
            }
            constructor(a, b, c) {
              this.xS = a;
              this.TW = b;
              this.renderer = c;
            }
          };
        __c.AQa = {
          drb: function (a) {
            const b = new csc(),
              c = new jsc(),
              d = new fsc(new esc(a.il), c, b),
              e = new dsc();
            a = new isc(d, e, b, a.ac, a.il, a.Sca);
            return { NA: b, b0b: new ksc(c, e, d), X9: a, xS: c };
          },
        };
      }.call(self, self._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/446305351b6ab0d7.js.map
