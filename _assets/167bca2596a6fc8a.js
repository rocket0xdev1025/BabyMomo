(self["webpackChunk_canva_web"] = self["webpackChunk_canva_web"] || []).push([
  [66905],
  {
    /***/ 975058: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      self._5f74ec40302898c5a55451c9fbd04240 =
        self._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var BAc = function (a) {
            return e8(function (b) {
              return f8("div", {
                className: "gcYy_A",
                children: f8(__c.DB, {
                  s2: "both",
                  children: ({ width: c, height: d }) =>
                    f8(a.yi, {
                      fill: b.fill,
                      Kb: c,
                      tc: d,
                      Yd: void 0,
                      animation: void 0,
                      zD: !1,
                      ea: void 0,
                      ga: void 0,
                    }),
                }),
              });
            });
          },
          CAc = function (a) {
            a.OM && (a.OM(), (a.OM = null));
            const b = a.props.Bkb;
            b.forEach((c) => {
              window.addEventListener(c, a.WLa);
            });
            a.OM = () => {
              b.forEach((c) => {
                window.removeEventListener(c, a.WLa);
              });
            };
          },
          JAc = function (a) {
            const b = DAc((d) => {
                const e = EAc(() => {
                  a.Gs.y_(d.url);
                }, [d.url]);
                var f;
                return f8(__c.Xu, {
                  url: d.url,
                  store: a.ww,
                  Xo: a.Gs,
                  cz: a.cz,
                  Ma: a.Ma,
                  SQ: a.Hf > 10,
                  ym: (f = d.ym) !== null && f !== void 0 ? f : !1,
                  tg: e,
                  ev: d.ev,
                  LK: d.LK,
                });
              }),
              c = DAc(function (d) {
                const [{ store: e, Ba: f }] = FAc(() => {
                  const g = new GAc(),
                    h = new HAc(g);
                  return { store: g, Ba: h };
                });
                return f8(IAc, {
                  b6: f.reset,
                  children: f8(__c.XOb, {
                    frb: f,
                    grb: e,
                    pXa: a.ww.contains(d.url),
                    children: ({ ym: g }) => f8(b, { ...d, ym: g }),
                  }),
                });
              });
            return DAc((d) => {
              var e;
              return d.ngb &&
                ((e = a.Ma) === null || e === void 0 ? void 0 : e.status) !== 2
                ? f8(c, { ...d })
                : f8(b, { ...d });
            });
          },
          LAc = function (a) {
            const b = a.Ra;
            return e8(function (c) {
              var d = c.ova,
                e = c.fontWeight;
              const f = c.Cqa,
                g = c.Cc,
                h = c.Rpa,
                k = c.ariaInvalid,
                l = c.className,
                m = c.disabled,
                n = c.id,
                p = c.name,
                q = c.onBlur,
                r = c.onFocus,
                t = c.onChange,
                u = c.placeholder,
                v = c.p2a,
                x = c.type,
                A = c.value;
              var B = c.Fi;
              c = c.borderRadius;
              var C;
              if ((C = d))
                (d = __c.ym(d)), __c.Um(b, [d], { $s: !0 }), (C = __c.Vm(b, d));
              e = {
                color: B,
                borderRadius: c,
                fontFamily: C,
                fontWeight: e && __c.Gm(e),
              };
              return f8("div", {
                className: "BHOPhg",
                children: f8("input", {
                  "aria-describedby": g,
                  "aria-errormessage": h,
                  "aria-invalid": k,
                  className: KAc(l, ["_6Yde8g", v && "sR0SUA"]),
                  disabled: m,
                  id: n,
                  name: p,
                  onBlur: q,
                  onFocus: r,
                  onChange: t,
                  placeholder: u,
                  type: x,
                  value: A,
                  style: {
                    ...e,
                    "--srRiKA": v,
                    "--oiOG3Q": f === null || f === void 0 ? void 0 : f.default,
                    "--oGOcXA": f === null || f === void 0 ? void 0 : f.HF,
                    "--UBd2ow": f === null || f === void 0 ? void 0 : f.focus,
                  },
                }),
              });
            });
          },
          MAc = function () {
            return () => f8(__c.pT, { mediaType: "embed", failed: !1 });
          },
          NAc = function (a) {
            return e8(function (b) {
              return f8("div", {
                className: "oUJNhQ",
                children: f8(a.Ge, {
                  text: b.text,
                  animation: void 0,
                  Uc: "middle",
                  ma: void 0,
                  Wa: void 0,
                  Ee: [],
                  writingMode: 1,
                }),
              });
            });
          },
          OAc = function (a) {
            const b = a.Ra;
            return e8(function (c) {
              var d = c.ova,
                e = c.fontWeight;
              const f = c.Cqa,
                g = c.Cc,
                h = c.Rpa,
                k = c.ariaInvalid,
                l = c.className,
                m = c.disabled,
                n = c.id,
                p = c.name,
                q = c.onBlur,
                r = c.onFocus,
                t = c.onChange,
                u = c.placeholder,
                v = c.p2a,
                x = c.rows,
                A = c.value;
              var B = c.Fi;
              c = c.borderRadius;
              var C;
              if ((C = d))
                (d = __c.ym(d)), __c.Um(b, [d], { $s: !0 }), (C = __c.Vm(b, d));
              e = {
                color: B,
                borderRadius: c,
                fontFamily: C,
                fontWeight: e && __c.Gm(e),
              };
              return f8("div", {
                className: "BHOPhg",
                children: f8("textarea", {
                  "aria-describedby": g,
                  "aria-errormessage": h,
                  "aria-invalid": k,
                  className: KAc(l, ["_6Yde8g", v && "sR0SUA"]),
                  disabled: m,
                  id: n,
                  name: p,
                  onBlur: q,
                  onFocus: r,
                  onChange: t,
                  placeholder: u,
                  rows: x,
                  style: {
                    ...e,
                    "--srRiKA": v,
                    "--oiOG3Q": f === null || f === void 0 ? void 0 : f.default,
                    "--oGOcXA": f === null || f === void 0 ? void 0 : f.HF,
                    "--UBd2ow": f === null || f === void 0 ? void 0 : f.focus,
                  },
                  value: A,
                }),
              });
            });
          },
          f8 = __webpack_require__(31968).jsx;
        var g8 = __webpack_require__(845212),
          PAc = g8.Component,
          e8 = g8.memo,
          EAc = g8.useCallback,
          FAc = g8.useState;
        var QAc = __webpack_require__(400770),
          RAc = QAc.action,
          SAc = QAc.observable;
        var DAc = __webpack_require__(813494).observer;
        var TAc = __webpack_require__,
          UAc = TAc(208463),
          KAc = TAc.n_x(UAc)();
        var VAc = class extends PAc {
          render() {
            const {
              children: a,
              component: b = "div",
              Yzb: c,
              hia: d,
            } = this.props;
            let e = {};
            d &&
              (e = c.reduce((f, g) => {
                f[g] = this.aeb;
                return f;
              }, {}));
            return f8(b, { className: "_kI3Pw", ...e, children: a });
          }
          componentDidMount() {
            this.props.hia && CAc(this);
          }
          componentDidUpdate() {
            this.props.hia && CAc(this);
          }
          componentWillUnmount() {
            this.OM && (this.OM(), (this.OM = null));
          }
          constructor(...a) {
            super(...a);
            this.$oa = this.OM = null;
            this.aeb = (b) => {
              this.$oa = b.nativeEvent;
            };
            this.WLa = (b) => {
              const c = this.props.hia,
                d = this.$oa === b;
              c && !d && c(b);
              this.$oa = null;
            };
          }
        };
        var IAc = (a) =>
          f8(VAc, {
            Yzb: ["onMouseDown", "onTouchStart"],
            Bkb: ["mousedown", "touchstart"],
            hia: a.b6,
            children: a.children,
          });
        var GAc = class {
            static D(a) {
              __c.O(a, { ym: SAc.ref });
            }
            constructor() {
              this.ym = (GAc.D(this), !0);
            }
          },
          HAc = class {
            static D(a) {
              __c.O(a, {
                onDoubleClick: RAc.bound,
                onTouchEnd: RAc.bound,
                reset: RAc.bound,
              });
            }
            onDoubleClick() {
              this.store.ym = !1;
            }
            onTouchEnd(a) {
              a.touches.length > 0 ||
                (this.NR
                  ? (window.clearTimeout(this.NR),
                    (this.NR = void 0),
                    (this.store.ym = !1))
                  : (this.NR = window.setTimeout(
                      () => (this.NR = void 0),
                      300
                    )));
            }
            reset() {
              this.store.ym = !0;
            }
            mU() {
              this.NR && window.clearTimeout(this.NR);
            }
            constructor(a) {
              this.store = a;
              this.NR = (HAc.D(this), void 0);
            }
          };
        __c.WE = {};
        __c.WE.hMb = JAc;
        __c.WE.jMb = MAc;
        __c.WE.arb = function (a) {
          const b = JAc({
              Hf: a.Hf,
              cz: (h, k) =>
                a.L.error(h, {
                  Ke: "widget: ",
                  extra: new Map(Object.entries(k)),
                }),
              ww: a.ww,
              Gs: a.Gs,
              Ma: a.Ma,
            }),
            c = MAc(),
            d = NAc({ Ge: a.Ge }),
            e = BAc({ yi: a.Bf }),
            f = LAc({ Ra: a.Ra }),
            g = OAc({ Ra: a.Ra });
          return { coa: b, yIb: c, xi: d, ZH: e, q$: f, voa: g };
        };
      }.call(self, self._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/167bca2596a6fc8a.js.map
