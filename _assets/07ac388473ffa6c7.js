(self["webpackChunk_canva_web"] = self["webpackChunk_canva_web"] || []).push([
  [8241],
  {
    /***/ 744054: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      self._5f74ec40302898c5a55451c9fbd04240 =
        self._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var H0;
        var J0;
        var w = __c.w;
        var C0, tbc, ubc, F0, vbc, wbc;
        C0 = function () {
          throw Error("ref not found");
        };
        __c.D0 = function (a) {
          return { kind: 0, oL: a };
        };
        tbc = function () {
          return { kind: 1 };
        };
        __c.E0 = function (a) {
          return { kind: 3, range: a };
        };
        ubc = function (a) {
          return { kind: 2, range: a };
        };
        F0 = function (...a) {
          return { kind: 4, values: new Set(a) };
        };
        vbc = function (a) {
          return { kind: 5, itemType: a };
        };
        wbc = function (a) {
          return { kind: 7, name: a };
        };
        __c.G0 = function (a) {
          return { kind: 10, fields: a };
        };
        H0 = __c.H0 = function (a, b, c) {
          return (d, ...e) => ({ key: d, OEa: a, fL: b, type: c(...e) });
        };
        __c.I0 = function (a) {
          const b = new Set();
          for (const d of Object.values(a)) {
            w(!b.has(d.key), "duplicate key: {}", d.key);
            var c;
            if ((c = d.OEa === 1))
              a: switch (((c = d.type), c.kind)) {
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                  c = !1;
                  break a;
                case 7:
                case 8:
                case 9:
                case 10:
                case 11:
                  c = !0;
                  break a;
                default:
                  throw new __c.E(c);
              }
            w(!c, 'settable mutable: "{}"', d.key);
            b.add(d.key);
          }
          return a;
        };
        J0 = __c.J0 = __webpack_require__(400770).computed;
        __c.xbc = Object.freeze({
          empty: !0,
          count() {
            return 0;
          },
          toArray() {
            return [];
          },
          Ck() {
            return new Map();
          },
          first() {},
          last() {},
          next() {
            C0();
          },
          previous() {
            C0();
          },
          Ae() {
            C0();
          },
          Nu() {
            C0();
          },
          has() {
            return !1;
          },
          ar() {
            return this;
          },
          map() {
            return [];
          },
          flatMap() {
            return [];
          },
          filter() {
            return [];
          },
          forEach() {},
          reduce(a, b) {
            return b;
          },
          some() {
            return !1;
          },
          every() {
            return !0;
          },
          [Symbol.iterator]() {
            return [][Symbol.iterator]();
          },
        });
        var ybc;
        ybc = Symbol.iterator;
        __c.K0 = class {
          static D(a) {
            __c.O(a, { Hl: J0, Pp: J0 });
          }
          get Hl() {
            return this.dfb().map((a) => {
              let b = this.SVa.get(a);
              b == null && ((b = `${this.Ypb++}`), this.SVa.set(a, b));
              return { id: b, ref: a };
            });
          }
          get Pp() {
            const a = new Map();
            this.Hl.forEach((b, c) => b && a.set(b.ref, c));
            return a;
          }
          Nj(a) {
            return __c.z(this.Pp.get(a), "ref not found");
          }
          get empty() {
            return !this.Hl.length;
          }
          count() {
            return this.Hl.length;
          }
          toArray() {
            return this.Hl.map((a) => a.ref);
          }
          Ck() {
            return new Map(this.map((a, b) => [b, a]));
          }
          get EO() {
            const a = this.Hl[0];
            return a && a.ref;
          }
          get GP() {
            const a = this.Hl[this.Hl.length - 1];
            return a && a.ref;
          }
          first(a) {
            if (!a) return this.EO;
            const b = this.Hl.find((c) => a(c.ref));
            return b && b.ref;
          }
          last(a) {
            if (!a) return this.GP;
            const b = this.Hl;
            for (let c = b.length - 1; c >= 0; c--) {
              const d = b[c];
              if (a(d.ref)) return d.ref;
            }
          }
          next(a, b) {
            const c = this.Hl;
            for (a = this.Nj(a) + 1; a < c.length; a++) {
              const d = c[a];
              if (!b || b(d.ref)) return d.ref;
            }
          }
          previous(a, b) {
            const c = this.Hl;
            for (a = this.Nj(a) - 1; a >= 0; a--) {
              const d = c[a];
              if (!b || b(d.ref)) return d.ref;
            }
          }
          Ae(a, b) {
            a = this.Pp.get(a);
            b = this.Pp.get(b);
            w(a != null);
            w(b != null);
            return a < b ? -1 : a > b ? 1 : 0;
          }
          Nu(a) {
            return this.Hl[this.Nj(a)].id;
          }
          has(a) {
            return this.Pp.has(a);
          }
          ar(a) {
            return new __c.AJ(this, a);
          }
          map(a) {
            return this.Hl.map(({ ref: b, id: c }) => a(b, c));
          }
          flatMap(a) {
            return this.Hl.flatMap(({ ref: b, id: c }) => a(b, c));
          }
          filter(a) {
            return this.Hl.filter((b) => a(b.ref, b.id)).map((b) => b.ref);
          }
          forEach(a) {
            this.Hl.forEach((b, c) => a(b.ref, b.id, c));
          }
          reduce(a, b) {
            return this.Hl.reduce((c, d) => a(c, d.ref, d.id), b);
          }
          some(a) {
            return this.Hl.some((b) => a(b.ref, b.id));
          }
          every(a) {
            return this.Hl.every((b) => a(b.ref, b.id));
          }
          [ybc]() {
            return this.toArray()[Symbol.iterator]();
          }
          constructor(a) {
            this.dfb = a;
            this.Ypb = (__c.K0.D(this), 0);
            this.SVa = new WeakMap();
          }
        };
        __c.zbc = Symbol.iterator;
        var Abc,
          Bbc = class {
            get value() {
              return this.box.get();
            }
            constructor(a, b) {
              this.id = a;
              this.box = b;
            }
          };
        Abc = Symbol.iterator;
        __c.L0 = class {
          static D(a) {
            __c.O(a, { Pp: J0, EO: J0, GP: J0 });
          }
          get Pp() {
            const a = new Map();
            this.cells.forEach((b, c) => a.set(b.value, c));
            return a;
          }
          Nj(a) {
            return __c.z(this.Pp.get(a), "ref not found");
          }
          get empty() {
            return !this.cells.length;
          }
          count() {
            return this.cells.length;
          }
          toArray() {
            return this.cells.map((a) => a.value);
          }
          Ck() {
            return new Map(this.map((a, b) => [b, a]));
          }
          get EO() {
            const a = this.cells[0];
            return a && a.value;
          }
          get GP() {
            const a = this.cells[this.cells.length - 1];
            return a && a.value;
          }
          first(a) {
            if (!a) return this.EO;
            const b = this.cells.find((c) => a(c.value));
            return b && b.value;
          }
          last(a) {
            if (!a) return this.GP;
            const b = this.cells;
            for (let c = b.length - 1; c >= 0; c--) {
              const d = b[c];
              if (a(d.value)) return d.value;
            }
          }
          next(a, b) {
            const c = this.cells;
            for (a = this.Nj(a) + 1; a < c.length; a++) {
              const d = c[a];
              if (d && (!b || b(d.value))) return d.value;
            }
          }
          previous(a, b) {
            const c = this.cells;
            for (a = this.Nj(a) - 1; a >= 0; a--) {
              const d = c[a];
              if (d && (!b || b(d.value))) return d.value;
            }
          }
          Ae(a, b) {
            a = this.Pp.get(a);
            b = this.Pp.get(b);
            w(a != null);
            w(b != null);
            return a < b ? -1 : a > b ? 1 : 0;
          }
          Nu(a) {
            return this.cells[this.Nj(a)].id;
          }
          has(a) {
            return this.Pp.has(a);
          }
          ar(a) {
            return new __c.AJ(this, a);
          }
          map(a) {
            return this.cells.map((b) => a(b.value, b.id));
          }
          flatMap(a) {
            return this.cells.flatMap((b) => a(b.value, b.id));
          }
          filter(a) {
            return this.cells
              .filter((b) => a(b.value, b.id))
              .map((b) => b.value);
          }
          forEach(a) {
            this.cells.forEach((b) => a(b.value, b.id));
          }
          reduce(a, b) {
            return this.cells.reduce((c, d) => a(c, d.value, d.id), b);
          }
          some(a) {
            return this.cells.some((b) => a(b.value, b.id));
          }
          every(a) {
            return this.cells.every((b) => a(b.value, b.id));
          }
          [Abc]() {
            return this.toArray()[Symbol.iterator]();
          }
          constructor(a) {
            this.cells = (__c.L0.D(this), void 0);
            this.cells = a.map((b, c) => new Bbc(String(c), b));
          }
        };
        __c.Cbc = H0(0, 0, __c.D0);
        __c.M0 = H0(0, 0, ubc);
        __c.N0 = H0(0, 0, F0);
        __c.O0 = H0(1, 0, __c.D0);
        __c.Dbc = H0(1, 0, tbc);
        __c.P0 = H0(1, 0, F0);
        __c.Q0 = H0(1, 0, __c.E0);
        __c.Ebc = H0(1, 0, vbc);
        __c.R0 = H0(1, 1, __c.D0);
        __c.S0 = H0(1, 1, tbc);
        __c.T0 = H0(1, 1, ubc);
        __c.Fbc = H0(1, 1, __c.E0);
        __c.U0 = H0(1, 1, F0);
        __c.Gbc = H0(1, 1, vbc);
        __c.V0 = H0(0, 0, wbc);
        __c.Hbc = H0(0, 0, function (a) {
          return { kind: 8, itemType: a };
        });
        __c.Ibc = H0(0, 0, __c.G0);
        __c.Jbc = H0(0, 1, wbc);
        __c.Kbc = H0(0, 1, function (a) {
          return { kind: 9, itemType: a };
        });
        __c.Lbc = __c.I0({});
      }.call(self, self._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/07ac388473ffa6c7.js.map
