(self["webpackChunk_canva_web"] = self["webpackChunk_canva_web"] || []).push([
  [94260],
  {
    /***/ 519987: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(131662);
      __web_req__(293444);
      __web_req__(891548);
      self._5f74ec40302898c5a55451c9fbd04240 =
        self._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var E = __c.E;
        var N = __c.N;
        var sb = __c.sb;
        var Wnc = function (a) {
            __c.v9b({ ...a, G: a.span });
          },
          C5 = function (a, b) {
            var c = a.u9a.get(b);
            if (c != null) return c;
            c = { value: a.iq.Wr(b) };
            a.u9a.set(b, c);
            a.m9a.set(c, b);
            return c;
          },
          D5 = function (a, b) {
            a = a.m9a.get(b);
            if (a == null) throw new Xnc("ref does not exists");
            return a;
          },
          G5 = function (a) {
            const b = (c, d) => {
              if (c == null && a != null) return a;
              if ((c === null || c === void 0 ? void 0 : c.type) !== "string")
                throw d === "toWidgetData"
                  ? new E5("string", c)
                  : new F5("string", c);
              return c.value;
            };
            return {
              Bk: (c) => ({ type: "string", value: c }),
              Xr: (c) => b(c, "toWidgetState"),
              Wr: (c) => b(c, "toWidgetData"),
              Pt: (c) => b(c, "toWidgetData"),
            };
          },
          I5 = function (a, b) {
            if (a.length === 0)
              throw new H5(
                "At least one value must be provided for literal types."
              );
            const c = new Set(a),
              d = (e, f) => {
                if (e == null) return b;
                if (
                  (e === null || e === void 0 ? void 0 : e.type) !== "string" ||
                  !c.has(e.value)
                )
                  throw f === "toWidgetData"
                    ? new E5("literal", e)
                    : new F5("literal", e);
                return e.value;
              };
            return {
              Bk: (e) => ({ type: "string", value: e }),
              Xr: (e) => d(e, "toWidgetState"),
              Wr: (e) => d(e, "toWidgetData"),
              Pt: (e) => d(e, "toWidgetData"),
            };
          },
          Znc = function () {
            const a = (b, c) => {
              if (b == null) return 1;
              if (
                (b === null || b === void 0 ? void 0 : b.type) !== "int32" ||
                !Number.isFinite(b.value) ||
                !Number.isInteger(b.value)
              )
                throw c === "toWidgetData"
                  ? new E5("integer", b)
                  : new F5("integer", b);
              return b.value;
            };
            return {
              Bk: (b) => {
                if (!Number.isFinite(b) || !Number.isInteger(b))
                  throw new Ync("integer", b);
                return { type: "int32", value: b };
              },
              Xr: (b) => a(b, "toWidgetState"),
              Wr: (b) => a(b, "toWidgetData"),
              Pt: (b) => a(b, "toWidgetData"),
            };
          },
          J5 = function (a) {
            const b = (c, d) => {
              if (c == null && a != null) return a;
              if (
                (c === null || c === void 0 ? void 0 : c.type) !== "double" ||
                !Number.isFinite(c.value)
              )
                throw d === "toWidgetData"
                  ? new E5("double", c)
                  : new F5("double", c);
              return c.value;
            };
            return {
              Bk: (c) => {
                if (!Number.isFinite(c)) throw new Ync("double", c);
                return { type: "double", value: c };
              },
              Xr: (c) => b(c, "toWidgetState"),
              Wr: (c) => b(c, "toWidgetData"),
              Pt: (c) => b(c, "toWidgetData"),
            };
          },
          K5 = function (a) {
            const b = (c, d) => {
              if (c == null && a != null) return a;
              if ((c === null || c === void 0 ? void 0 : c.type) !== "boolean")
                throw d === "toWidgetData"
                  ? new E5("boolean", c)
                  : new F5("boolean", c);
              return c.value;
            };
            return {
              Bk: (c) => ({ type: "boolean", value: c }),
              Xr: (c) => b(c, "toWidgetState"),
              Wr: (c) => b(c, "toWidgetData"),
              Pt: (c) => b(c, "toWidgetData"),
            };
          },
          $nc = function () {
            const a = (b) => {
              if ((b === null || b === void 0 ? void 0 : b.type) !== "fill")
                throw new E5("fill", b);
              return b.value;
            };
            return {
              Bk: (b) => ({ type: "fill", value: b }),
              Xr: (b) => {
                if ((b === null || b === void 0 ? void 0 : b.type) !== "fill")
                  throw new F5("fill", b);
                return b.value;
              },
              Wr: a,
              Pt: a,
            };
          },
          M5 = function (a) {
            const b = new Set();
            for (const d of Object.keys(a)) {
              const [e] = a[d];
              if (b.has(e))
                throw new H5(
                  `Duplicate serialized keys "${e}" found in record schema.`
                );
              b.add(e);
            }
            const c = (d, e) => {
              if ((e === null || e === void 0 ? void 0 : e.type) !== "dict")
                throw new E5("record", e);
              const f = {};
              for (const g of Object.keys(a)) {
                const [h, k] = a[g],
                  l = L5(
                    () => {
                      const m = e.value.get(h);
                      return k.Wr(m);
                    },
                    { keepAlive: !0 }
                  );
                Object.defineProperty(f, g, {
                  get() {
                    return l.get();
                  },
                  set(m) {
                    d !== "readonly" &&
                      ((m = k.Bk(m)),
                      m == null ? e.value.delete(h) : e.value.set(h, m));
                  },
                  enumerable: !0,
                });
              }
              return f;
            };
            return {
              Bk: (d) => {
                const e = {};
                for (const f of Object.keys(a)) {
                  const [g, h] = a[f],
                    k = h.Bk(d[f]);
                  k != null && (e[g] = k);
                }
                return { type: "dict", value: new Map(Object.entries(e)) };
              },
              Xr: (d) => {
                if ((d === null || d === void 0 ? void 0 : d.type) !== "dict")
                  throw new F5("record", d);
                const e = {};
                for (const f of Object.keys(a)) {
                  const [g, h] = a[f],
                    k = h.Xr(d.value.get(g));
                  k != null && (e[f] = k);
                }
                return e;
              },
              Wr: (d) => c("editable", d),
              Pt: (d) => c("readonly", d),
              zb: (d) => M5({ ...a, ...d }),
            };
          },
          O5 = function (a) {
            return {
              Bk: (b) => ({ type: "list", value: b.map((c) => a.Bk(c)) }),
              Xr: (b) => {
                if ((b === null || b === void 0 ? void 0 : b.type) !== "list")
                  throw new F5("list", b);
                return b.value.filter(sb).map((c) => a.Xr(c));
              },
              Wr: (b) => {
                if ((b === null || b === void 0 ? void 0 : b.type) !== "list")
                  throw new E5("list", b);
                return new aoc(b, a);
              },
              Pt: (b) => {
                if ((b === null || b === void 0 ? void 0 : b.type) !== "list")
                  throw new E5("list", b);
                return new N5(b, a);
              },
            };
          },
          P5 = function (a) {
            return {
              Bk: (b) => {
                if (b != null) return a.Bk(b);
              },
              Xr: (b) => {
                if (b != null) return a.Xr(b);
              },
              Wr: (b) => {
                if (b != null) return a.Wr(b);
              },
              Pt: (b) => {
                if (b != null) return a.Pt(b);
              },
            };
          },
          Q5 = function (a, b) {
            const c = new Set(Object.keys(a)),
              d = (e) => {
                var f;
                if ((e === null || e === void 0 ? void 0 : e.type) !== "dict")
                  throw new E5("union", e);
                const g =
                  (f = e.value.get("k")) === null || f === void 0
                    ? void 0
                    : f.value;
                f = e.value.get("v");
                if (
                  g == null ||
                  f == null ||
                  typeof g !== "string" ||
                  !c.has(g)
                )
                  throw new E5("union", e);
                return { Vaa: a[g], Waa: f };
              };
            return {
              Bk: (e) => {
                const f = b(e);
                return {
                  type: "dict",
                  value: new Map([
                    ["k", { type: "string", value: f }],
                    ["v", a[f].Bk(e)],
                  ]),
                };
              },
              Xr: (e) => {
                var f;
                if ((e === null || e === void 0 ? void 0 : e.type) !== "dict")
                  throw new F5("union", e);
                const g =
                  (f = e.value.get("k")) === null || f === void 0
                    ? void 0
                    : f.value;
                f = e.value.get("v");
                if (
                  g == null ||
                  f == null ||
                  typeof g !== "string" ||
                  !c.has(g)
                )
                  throw new F5("union", e);
                const { Vaa: h, Waa: k } = { Vaa: a[g], Waa: f };
                return h.Xr(k);
              },
              Wr: (e) => {
                const { Vaa: f, Waa: g } = d(e);
                return f.Wr(g);
              },
              Pt: (e) => {
                const { Vaa: f, Waa: g } = d(e);
                return f.Pt(g);
              },
            };
          },
          boc = function (a) {
            const b = () => a.hj.AA.get(a.bf.yk) || R5;
            return {
              SV: function () {
                return a.hj.lk
                  ? 3
                  : a.hj.Iqb === "checking" || a.hj.Pc.status === 2
                  ? 1
                  : a.hj.Pc.status === 3
                  ? 4
                  : a.hj.AC
                  ? 2
                  : 0;
              },
              Rva: function () {
                const c = a.bf,
                  { mH: d } = b();
                return !(
                  !d ||
                  !c.fields.first(
                    ({ value: e }) =>
                      e.type === "select" &&
                      !!e.options.first(({ value: f }) => f.id === d)
                  )
                );
              },
              Eob: function (c, d) {
                const { results: e } = b();
                c = e.fields.get(c);
                if (!c) return 0;
                var f;
                d = (f = c.FG.get(d)) !== null && f !== void 0 ? f : 0;
                f = c.total > 0 ? (d / c.total) * 100 : 0;
                Number.isInteger(f) || (f = parseFloat(f.toFixed(1)));
                return f;
              },
              Zob: function (c) {
                if (!a.bf.fields.first(({ value: e }) => e.id === c)) return 0;
                var { results: d } = b();
                return (d = d.fields.get(c)) ? d.total : 0;
              },
              ewa: b,
              Yub: (c) => {
                const d = new Map(a.hj.AA);
                d.set(a.bf.yk, { ...b(), ...c });
                return d;
              },
            };
          },
          foc = function (a, b, c, d, e, f) {
            function g() {
              const u = b.SV(),
                v = q();
              return (p === "poll" || !v) && u === 0;
            }
            async function h() {
              var u;
              const v = f.oh("submit_response", {
                  $o: { name: "ui.rendering.form.submit_response" },
                }),
                x = {
                  sea: m,
                  Dnb: p,
                  iy: "interacted",
                  action: "response_submitted",
                  location: "in_form",
                };
              e && Wnc({ span: v, ia: e, event: coc, props: x });
              const { results: A, Qe: B, gCa: C } = r();
              if (B != null && g()) {
                var D =
                  (u = a.bf.fields.first(({ value: P }) => {
                    var R;
                    return (
                      P.type === "select" &&
                      !(
                        (R = P.options.first(({ value: U }) => U.id === B)) ===
                          null ||
                        R === void 0 ||
                        !R.value
                      )
                    );
                  })) === null || u === void 0
                    ? void 0
                    : u.value;
                if (D) {
                  l("selected_field_found", v);
                  var I = a.hj,
                    J = A;
                  p === "poll" &&
                    C &&
                    C !== B &&
                    (J = S5({ sqa: A, Js: D.id, PK: C }));
                  J = doc({ xQa: J, Js: D.id, PK: B });
                  l("field_results_created", v);
                  T5(() => {
                    a.Qm(() => ({
                      AA: t({ Qe: B, mH: B, results: J }),
                      AC: !0,
                    }));
                  });
                  l("submission_set", v);
                  v.rV();
                  var K = await c.Itb({
                    Ht: a.bf.Ht,
                    yk: n,
                    Ipa: [
                      {
                        type: 0,
                        Js: D.id,
                        Xk: D.label.text.X.trim(),
                        Qe: B,
                        options:
                          D.type === "select"
                            ? D.options.map(({ value: P }) => ({
                                id: P.id,
                                label: P.label.text.X.trim(),
                              }))
                            : [],
                      },
                    ],
                  });
                  if (K.ok)
                    return T5(() => {
                      const P = (R) => {
                        var U, W;
                        const aa =
                          (U = K.value.result.yTa.get(D.id)) === null ||
                          U === void 0
                            ? void 0
                            : U.feedback;
                        return !!(aa === null || aa === void 0
                          ? 0
                          : (W = aa.nsa) === null || W === void 0
                          ? 0
                          : W.includes(R));
                      };
                      a.Qm(() => ({
                        AC: !1,
                        Pc: { ...a.hj.Pc, Ufa: P },
                        AA: t({ gCa: void 0 }),
                      }));
                    });
                  d === null ||
                    d === void 0 ||
                    __c.Dh(d, {
                      Yu: N("izckBA"),
                      group: eoc,
                      mI: { xy: N("mQhziQ"), onClick: h },
                    });
                  var M = S5({ sqa: J, Js: D.id, PK: B });
                  C && (M = doc({ xQa: M, Js: D.id, PK: C }));
                  T5(() => {
                    a.Qm({
                      ...I,
                      ...(C && { AA: t({ Qe: C, mH: C, results: M }) }),
                    });
                  });
                } else v.abort();
              } else v.abort();
            }
            async function k(u) {
              var v;
              const x = r(),
                A =
                  (v = a.bf.fields.first(({ value: D }) => {
                    var I;
                    return (
                      D.type === "select" &&
                      !(
                        (I = D.options.first(({ value: J }) => J.id === u)) ===
                          null ||
                        I === void 0 ||
                        !I.value
                      )
                    );
                  })) === null || v === void 0
                    ? void 0
                    : v.value;
              if (A) {
                var B = a.hj,
                  C = S5({ sqa: x.results, Js: A.id, PK: u });
                T5(() => {
                  a.Qm(() => ({
                    AA: t({ Qe: void 0, mH: void 0, results: C }),
                    jy: void 0,
                    AC: !0,
                  }));
                });
                (await c.pXb({ yk: n })).ok
                  ? T5(() => {
                      a.Qm({ AC: !1 });
                    })
                  : (d === null ||
                      d === void 0 ||
                      __c.Dh(d, {
                        Yu: N("kgHTHw"),
                        group: eoc,
                        mI: { xy: N("mQhziQ"), onClick: () => k(u) },
                      }),
                    T5(() => {
                      a.Qm(B);
                    }));
              }
            }
            function l(u, v) {
              v.addEvent(u);
              v.cd().addEvent(u);
            }
            const m = a.bf.id,
              n = a.bf.yk,
              p = a.bf.type,
              q = b.Rva,
              r = b.ewa,
              t = b.Yub;
            return {
              submit: h,
              wza: function () {
                a.Qm(() => ({ IR: 1 }));
              },
              xza: function () {
                a.Qm(() => ({ IR: 0 }));
              },
              vza: function () {
                a.Qm(() => ({ IR: 2 }));
              },
              yza: function () {
                a.Qm(() => ({ IR: 1 }));
              },
              lma: function (u) {
                const v = r(),
                  x =
                    p === "poll" &&
                    u === (v === null || v === void 0 ? void 0 : v.Qe) &&
                    u === (v === null || v === void 0 ? void 0 : v.mH);
                if (g() && x) k(u);
                else if (
                  g() &&
                  a.bf.fields.some(
                    ({ value: B }) =>
                      B.type === "select" &&
                      B.options.some(({ value: C }) => C.id === u)
                  )
                ) {
                  var A = v === null || v === void 0 ? void 0 : v.mH;
                  T5(() => {
                    const B = r();
                    a.Qm(() => ({
                      AA: t({ gCa: A, Qe: B.Qe === u ? void 0 : u }),
                    }));
                  });
                  p === "poll" && h();
                }
              },
              Iha: function (u) {
                g() &&
                  a.bf.fields.some(
                    ({ value: v }) =>
                      v.type === "select" &&
                      v.options.some(({ value: x }) => x.id === u)
                  ) &&
                  a.Qm(() => ({ IF: u }));
              },
              Jha: function (u) {
                b.SV() === 0 &&
                  a.bf.fields.some(
                    ({ value: v }) =>
                      v.type === "select" &&
                      v.options.some(({ value: x }) => x.id === u)
                  ) &&
                  a.hj.IF &&
                  a.Qm(() => ({ IF: void 0 }));
              },
              Gha: function (u) {
                const { mH: v, Qe: x } = r();
                b.SV() === 0 &&
                  a.bf.fields.some(
                    ({ value: A }) =>
                      A.type === "select" &&
                      A.options.some(({ value: B }) => B.id === u)
                  ) &&
                  x !== u &&
                  !v &&
                  a.Qm(() => ({ jy: u }));
              },
              Kha: function (u) {
                b.SV() === 0 &&
                  a.bf.fields.some(
                    ({ value: v }) =>
                      v.type === "select" &&
                      v.options.some(({ value: x }) => x.id === u)
                  ) &&
                  a.hj.jy &&
                  a.Qm(() => ({ jy: void 0 }));
              },
            };
          },
          S5 = function ({ sqa: a, Js: b, PK: c }) {
            var d;
            const e =
              (d = a.fields.get(b)) !== null && d !== void 0
                ? d
                : { id: b, FG: new Map(), total: 0 };
            var f;
            d = Math.max(
              0,
              ((f = e.FG.get(c)) !== null && f !== void 0 ? f : 0) - 1
            );
            f = new Map(e.FG);
            d > 0 ? f.set(c, d) : f.delete(c);
            return {
              fields: U5(a.fields, b, {
                id: b,
                FG: f,
                total: Math.max(0, e.total - 1),
              }),
            };
          },
          doc = function ({ xQa: a, Js: b, PK: c }) {
            var d;
            const e =
              (d = a.fields.get(b)) !== null && d !== void 0
                ? d
                : { id: b, FG: new Map(), total: 0 };
            var f;
            d = ((f = e.FG.get(c)) !== null && f !== void 0 ? f : 0) + 1;
            return {
              fields: U5(a.fields, b, {
                id: b,
                FG: U5(e.FG, c, d),
                total: e.total + 1,
              }),
            };
          },
          U5 = function (a, b, c) {
            return new Map([...a.entries(), [b, c]]);
          },
          V5 = function (a, b) {
            __c.w(b.length > 0, "zero contrast candidates received");
            const c = new Map();
            return __c.Dm(b, (d) => {
              var e;
              const f =
                (e = c.get(d)) !== null && e !== void 0 ? e : __c.Wy(d, a);
              c.set(d, f);
              return f;
            });
          },
          X5 = function (a, b) {
            return __c.Vbc(a, b) >= 20 ? a : V5(b, W5);
          },
          Y5 = function (a) {
            switch (a.type) {
              case "color":
                return a.color;
              case "gradient":
                return a.Va.Ch[0].color;
              default:
                throw new E(a);
            }
          },
          Z5 = function ({
            layout: a,
            direction: b,
            gap: c,
            padding: d,
            background: e,
            border: f,
            S: g,
            cells: h,
            ...k
          }) {
            a = a === "vertical";
            let l = [];
            const m = [],
              n = c && d,
              p = d ? 1 : 0;
            let q = 1;
            for (let r = 0; r < h.length; r++) {
              const t = h[r];
              typeof t.size === "string"
                ? l.push(t.size)
                : l.push(`${t.size}px`);
              m.push({
                ...t,
                id: t.id,
                placement: a
                  ? {
                      gridColumnStart: `${p + 1}`,
                      gridColumnEnd: `${p + 2}`,
                      gridRowStart: `${p + q}`,
                      gridRowEnd: `${p + q + 1}`,
                      padding: t.padding ? goc(t.padding) : void 0,
                      alignSelf: t.alignSelf,
                    }
                  : {
                      gridColumnStart: `${p + q}`,
                      gridColumnEnd: `${p + q + 1}`,
                      gridRowStart: `${p + 1}`,
                      gridRowEnd: `${p + 2}`,
                      padding: t.padding ? goc(t.padding) : void 0,
                      alignSelf: t.alignSelf,
                    },
              });
              q += n ? 2 : 1;
            }
            n && (l = l.join(` ${c}px `).split(" "));
            d && (l = [`${d}px`, ...l, `${d}px`]);
            return {
              ...k,
              type: "layout",
              cells: m,
              direction: b,
              fill: e,
              border: f,
              S: g,
              gridTemplateColumns: a
                ? d
                  ? [`${d}px`, "1fr", `${d}px`]
                  : ["1fr"]
                : l,
              gridTemplateRows: a
                ? l
                : d
                ? [`${d}px`, "auto", `${d}px`]
                : ["auto"],
              columnGap: n || a ? void 0 : c,
              rowGap: !n && a ? c : void 0,
            };
          },
          hoc = function ({
            padding: a,
            direction: b,
            background: c,
            S: d,
            va: e,
            border: f,
            content: g,
            ref: h,
            key: k,
            ...l
          }) {
            return {
              ...l,
              type: "layout",
              direction: b,
              gridTemplateColumns: ["1fr"],
              gridTemplateRows: ["1fr"],
              fill: c,
              S: d,
              va: e,
              border: f,
              cells: [
                {
                  id: "_",
                  content: g,
                  placement: {
                    gridColumnStart: "1",
                    gridColumnEnd: "2",
                    gridRowStart: "1",
                    gridRowEnd: "2",
                    alignSelf: "center",
                    padding: a,
                  },
                },
              ],
              key: k,
              ref: h,
            };
          },
          goc = function (a) {
            switch (a.length) {
              case 0:
                break;
              case 1:
                return a[0];
              case 2:
                return { qa: a[0], La: a[1], Ea: a[0], ra: a[1] };
              case 4:
                return { qa: a[0], La: a[1], Ea: a[2], ra: a[3] };
              default:
                throw Error(`Invalid padding value: ${a}`);
            }
          },
          $5 = function (a, b) {
            a = __c.Ni.create(__c.Ni.snapshot(a.text));
            b != null && a.setAttributes(b);
            return { type: "text", ID: 1, text: __c.Ni.snapshot(a) };
          },
          a6 = function (a) {
            switch (a) {
              case "l":
                return 1;
              case "r":
                return 2;
              default:
                throw new E(a);
            }
          },
          b6 = function (a) {
            switch (a) {
              case "l":
                return "ltr";
              case "r":
                return "rtl";
              default:
                throw new E(a);
            }
          },
          ioc = function (a) {
            if (a)
              return {
                lma: a.lma,
                Iha: a.Iha,
                Jha: a.Jha,
                Gha: a.Gha,
                Kha: a.Kha,
              };
          },
          joc = function ({ direction: a, text: b, background: c }) {
            return {
              id: "header",
              size: "auto",
              fill: c,
              padding: [20, 20, 16, 20],
              content: $5(b, { direction: b6(a) }),
            };
          },
          moc = function ({
            direction: a,
            messages: b,
            fBa: c,
            fontFamily: d,
            JBa: e,
            S: f,
            state: g,
            Xl: h,
            nl: k,
          }) {
            var l = h !== k,
              m = V5(k, W5);
            h = l ? h : m;
            m = X5("#000000", k);
            var n = X5(h, k);
            l = koc(g, g === 3 && l ? n : m, l);
            b = {
              type: "layout",
              gridTemplateRows: ["10px", "1fr", "10px"],
              gridTemplateColumns: ["10px", "1fr", "2px", "45px", "10px"],
              fill: l,
              cells: [
                {
                  id: "text",
                  placement: {
                    gridColumnStart: "2",
                    gridColumnEnd: "3",
                    gridRowStart: "2",
                    gridRowEnd: "3",
                    alignSelf: "center",
                  },
                  content: $5(c, {
                    direction: b6(a),
                    ...(g === 3 && { color: V5(h, W5) }),
                  }),
                },
                g === 3 || g === 4 || g === 5
                  ? {
                      id: "percentage",
                      placement: {
                        gridColumnStart: "4",
                        gridColumnEnd: "5",
                        gridRowStart: "2",
                        gridRowEnd: "3",
                        alignSelf: "center",
                      },
                      content: {
                        type: "text",
                        ID: 0,
                        fontFamily: d,
                        fontWeight: "bold",
                        fontSize: loc,
                        text: b.e4a(e),
                        textAlign: "end",
                        direction: b6(a),
                        color: g === 3 ? V5(h, W5) : V5(k, W5),
                      },
                    }
                  : void 0,
              ].filter(sb),
            };
            if (g !== 3 && g !== 4 && g !== 5) return b;
            c = e > 0;
            const p = e < 100;
            n = (k = (c && !p) || (!c && p)) ? 1 : 2;
            e = [c ? `${e}fr` : void 0, p ? `${100 - e}fr` : void 0].filter(sb);
            g = {
              type: "color",
              color: g === 3 ? h : m,
              va: g === 3 ? 0 : 0.8,
            };
            return k
              ? { ...b, fill: c ? g : l }
              : {
                  type: "layout",
                  direction: a6(a),
                  gridTemplateRows: ["1fr"],
                  gridTemplateColumns: e,
                  fill: l,
                  cells: [
                    {
                      id: "bar",
                      S: f,
                      fill: g,
                      placement: {
                        gridColumnStart: "1",
                        gridColumnEnd: "2",
                        gridRowStart: "1",
                        gridRowEnd: "2",
                      },
                      content: hoc({
                        direction: a6(a),
                        content: {
                          type: "text",
                          ID: 0,
                          text: "",
                          fontFamily: d,
                          fontSize: loc,
                          direction: b6(a),
                        },
                      }),
                    },
                    {
                      id: "optionTextWithPercentage",
                      placement: {
                        gridColumnStart: "1",
                        gridColumnEnd: `${n + 1}`,
                        gridRowStart: "1",
                        gridRowEnd: "2",
                      },
                      content: b,
                    },
                  ],
                };
          },
          koc = function (a, b, c) {
            switch (a) {
              case 0:
                return { type: "color", color: b, va: 0.92 };
              case 1:
              case 5:
                return { type: "color", color: b, va: 0.88 };
              case 2:
                return { type: "color", color: b, va: 0.74 };
              case 3:
                return { type: "color", color: b, va: c ? 0.5 : 0.92 };
              case 4:
                return { type: "color", color: b, va: 0.92 };
              default:
                throw new E(a);
            }
          },
          noc = function ({
            Anb: a,
            qP: b,
            Js: c,
            direction: d,
            options: e,
            Qe: f,
            IF: g,
            jy: h,
            eBa: k,
            fontFamily: l,
            W7: m,
            Xl: n,
            nl: p,
            messages: q,
            cna: r,
          }) {
            return {
              id: "field",
              size: "1fr",
              padding: [16, 20],
              alignSelf: "center",
              content: Z5({
                layout: "vertical",
                direction: a6(d),
                gap: 8,
                cells: e.map(({ value: t }) => {
                  var u = t.id === f;
                  const v = t.id === g,
                    x = t.id === h;
                  u = m ? (u ? 3 : v ? 5 : 4) : x ? 2 : v ? 1 : 0;
                  return {
                    id: t.id,
                    size: "auto",
                    alignSelf: "center",
                    content: {
                      ref: r.option,
                      key: t.id,
                      S: k,
                      Sl: () => {
                        var A;
                        return b === null || b === void 0
                          ? void 0
                          : (A = b.lma) === null || A === void 0
                          ? void 0
                          : A.call(b, t.id);
                      },
                      onMouseEnter: () => {
                        var A;
                        return b === null || b === void 0
                          ? void 0
                          : (A = b.Iha) === null || A === void 0
                          ? void 0
                          : A.call(b, t.id);
                      },
                      onMouseLeave: () => {
                        var A;
                        return b === null || b === void 0
                          ? void 0
                          : (A = b.Jha) === null || A === void 0
                          ? void 0
                          : A.call(b, t.id);
                      },
                      onMouseDown: () => {
                        var A;
                        return b === null || b === void 0
                          ? void 0
                          : (A = b.Gha) === null || A === void 0
                          ? void 0
                          : A.call(b, t.id);
                      },
                      onMouseUp: () => {
                        var A;
                        return b === null || b === void 0
                          ? void 0
                          : (A = b.Kha) === null || A === void 0
                          ? void 0
                          : A.call(b, t.id);
                      },
                      ...moc({
                        messages: q,
                        fBa: t.label,
                        direction: d,
                        fontFamily: l,
                        JBa: a.Eob(c, t.id),
                        S: k,
                        state: u,
                        Xl: n,
                        nl: p,
                      }),
                    },
                  };
                }),
              }),
            };
          },
          soc = function (a) {
            const b = a.status,
              c = a.direction,
              d = a.backgroundColor,
              e = a.fontSize,
              f = a.fontFamily,
              g = V5(d, W5);
            switch (b) {
              case 0:
                var h;
                return {
                  type: "text",
                  ID: 1,
                  text: c6(
                    (h = a.statusMessage) !== null && h !== void 0
                      ? h
                      : a.messages.Cya(),
                    c,
                    V5(d, ooc),
                    g,
                    e,
                    f
                  ),
                };
              case 1:
                return {
                  type: "text",
                  ID: 1,
                  text: c6(a.messages.loading(), c, V5(d, poc), g, e, f),
                };
              case 2:
                return {
                  type: "text",
                  ID: 1,
                  text: c6(a.messages.u8a(), c, V5(d, poc), g, e, f),
                };
              case 3:
                return {
                  type: "text",
                  ID: 1,
                  text: c6(a.messages.offline(), c, V5(d, qoc), g, e, f),
                };
              case 4:
                return {
                  type: "text",
                  ID: 1,
                  text: c6(a.messages.nFa(), c, V5(d, roc), g, e, f),
                };
              default:
                throw new E(b);
            }
          },
          toc = function ({
            direction: a,
            messages: b,
            fwb: c,
            status: d,
            Pc: e,
            backgroundColor: f,
            fontSize: g,
            fontFamily: h,
          }) {
            var k;
            e =
              e.status === 1
                ? ((k = e.data.JR) === null || k === void 0
                    ? void 0
                    : k.type) === "ANON"
                  ? b.xna()
                  : b.wna()
                : b.Cya();
            return [
              {
                id: "footer",
                size: "auto",
                padding: [0, 20, 20, 20],
                content: soc({
                  messages: b,
                  status: d,
                  statusMessage: `${e} | ${b.Wza(c)}`,
                  backgroundColor: f,
                  direction: a,
                  fontSize: g,
                  fontFamily: h,
                }),
              },
            ];
          },
          uoc = function ({
            width: a,
            height: b,
            be: c,
            color: d,
            Arb: e,
            backgroundColor: f,
          }) {
            return {
              type: "shape",
              width: a,
              height: b,
              dna: { width: 16, height: 16 },
              fb: [
                {
                  d: "M 8 16 C 12.4183 16 16 12.4183 16 8 C 16 3.5817 12.4183 0 8 0 C 3.5817 0 0 3.5817 0 8 C 0 12.4183 3.5817 16 8 16 Z",
                  stroke: { weight: c, color: d },
                  fill: { type: "color", color: d },
                },
                {
                  d: e
                    ? "M11.9541 5.09249C11.5708 4.70916 10.9493 4.70916 10.5659 5.09249L6.84653 8.8119L5.44784 7.39414C5.23981 7.18328 4.97538 7.08048 4.70513 7.09454C4.44717 7.10796 4.22126 7.22537 4.05972 7.38474C3.89817 7.54411 3.77772 7.76841 3.76081 8.02616C3.74309 8.2962 3.8423 8.562 4.05032 8.77286L6.14306 10.8941C6.35108 11.105 6.61551 11.2078 6.88577 11.1937C7.14372 11.1803 7.36963 11.0629 7.53118 10.9035L7.53918 10.8955L11.9541 6.48064C12.3374 6.09731 12.3374 5.47582 11.9541 5.09249Z"
                    : "M11.6813 5.85778C12.1063 5.43279 12.1063 4.74374 11.6813 4.31875C11.2564 3.89376 10.5673 3.89376 10.1423 4.31875L8.00005 6.46102L5.85777 4.31874C5.43279 3.89375 4.74374 3.89375 4.31874 4.31874C3.89375 4.74374 3.89375 5.43278 4.31874 5.85778L6.46101 8.00005L4.31883 10.1422C3.89384 10.5672 3.89384 11.2563 4.31883 11.6813C4.74383 12.1063 5.43288 12.1063 5.85786 11.6813L8.00005 9.53908L10.1422 11.6813C10.5672 12.1062 11.2563 12.1062 11.6813 11.6813C12.1062 11.2563 12.1062 10.5672 11.6813 10.1422L9.53908 8.00005L11.6813 5.85778Z",
                  fill: { type: "color", color: f },
                },
              ],
            };
          },
          xoc = function ({ direction: a, fBa: b, nl: c, state: d }) {
            const e = X5("#000000", c);
            return {
              type: "layout",
              gridTemplateRows: ["10px", "1fr", "10px"],
              gridTemplateColumns: ["10px", "1fr", "2px", "18px", "10px"],
              fill: voc(d, e),
              cells: [
                {
                  id: "text",
                  placement: {
                    alignSelf: "center",
                    gridColumnStart: "2",
                    gridColumnEnd: "3",
                    gridRowStart: "2",
                    gridRowEnd: "3",
                  },
                  content: (() => {
                    switch (d) {
                      case 5:
                        return $5(b, { direction: b6(a), color: "#00873d" });
                      case 6:
                        return $5(b, { direction: b6(a), color: "#c8001e" });
                      case 4:
                        return $5(b, { direction: b6(a), color: V5(c, woc) });
                      default:
                        return $5(b, { direction: b6(a) });
                    }
                  })(),
                },
                d === 5 || d === 6
                  ? {
                      id: "validation",
                      placement: {
                        gridColumnStart: "4",
                        gridColumnEnd: "5",
                        gridRowStart: "2",
                        gridRowEnd: "3",
                        alignSelf: "center",
                      },
                      content: uoc({
                        width: 18,
                        height: 18,
                        be: 1.6,
                        Arb: d === 5,
                        color: d === 5 ? "#00873d" : "#c8001e",
                        backgroundColor: "#ffffff",
                      }),
                    }
                  : void 0,
              ].filter(sb),
            };
          },
          voc = function (a, b) {
            switch (a) {
              case 0:
                return { type: "color", color: b, va: 0.92 };
              case 1:
                return { type: "color", color: b, va: 0.74 };
              case 2:
                return { type: "color", color: b, va: 0.88 };
              case 3:
                return { type: "color", color: b, va: 0.74 };
              case 4:
                return { type: "color", color: b, va: 0.9 };
              case 5:
                return { type: "color", color: "#e3fff0", va: 0 };
              case 6:
                return { type: "color", color: "#ffd9df", va: 0 };
              default:
                throw new E(a);
            }
          },
          yoc = function ({
            qP: a,
            direction: b,
            options: c,
            Pc: d,
            Qe: e,
            IF: f,
            jy: g,
            eBa: h,
            nl: k,
            W7: l,
            cna: m,
            context: n,
          }) {
            return {
              id: "field",
              size: "1fr",
              padding: [16, 20, 10, 20],
              alignSelf: "center",
              content: Z5({
                layout: "vertical",
                direction: a6(b),
                gap: 8,
                cells: c.map(({ value: p }) => {
                  var q = p.id === e;
                  const r = d.status === 1,
                    t = p.id === f,
                    u = p.id === g;
                  q =
                    r && l && n.mode !== "edit"
                      ? d.data.Ufa(p.id)
                        ? 5
                        : q
                        ? 6
                        : 4
                      : n.mode === "edit"
                      ? r && d.data.Ufa(p.id)
                        ? 5
                        : 4
                      : q
                      ? 1
                      : u
                      ? 3
                      : t
                      ? 2
                      : 0;
                  return {
                    id: p.id,
                    size: "auto",
                    alignSelf: "center",
                    content: {
                      ref: m.option,
                      key: p.id,
                      S: h,
                      Sl: () => {
                        var v;
                        return a === null || a === void 0
                          ? void 0
                          : (v = a.lma) === null || v === void 0
                          ? void 0
                          : v.call(a, p.id);
                      },
                      onMouseEnter: () => {
                        var v;
                        return a === null || a === void 0
                          ? void 0
                          : (v = a.Iha) === null || v === void 0
                          ? void 0
                          : v.call(a, p.id);
                      },
                      onMouseLeave: () => {
                        var v;
                        return a === null || a === void 0
                          ? void 0
                          : (v = a.Jha) === null || v === void 0
                          ? void 0
                          : v.call(a, p.id);
                      },
                      onMouseDown: () => {
                        var v;
                        return a === null || a === void 0
                          ? void 0
                          : (v = a.Gha) === null || v === void 0
                          ? void 0
                          : v.call(a, p.id);
                      },
                      onMouseUp: () => {
                        var v;
                        return a === null || a === void 0
                          ? void 0
                          : (v = a.Kha) === null || v === void 0
                          ? void 0
                          : v.call(a, p.id);
                      },
                      ...xoc({ direction: b, fBa: p.label, nl: k, state: q }),
                    },
                  };
                }),
              }),
            };
          },
          zoc = function ({
            direction: a,
            text: b,
            $T: c,
            aU: d,
            qP: e,
            fontSize: f,
            fontFamily: g,
            fontWeight: h,
            fontStyle: k,
          }) {
            const l = W5.includes(c),
              { h: m, s: n, la: p } = __c.Xr(c);
            var q = new __c.Pr(m, n, p < 10 ? p + 6 : p - 6);
            q = __c.Zr(q);
            var r = new __c.Pr(m, n, p < 10 ? p + 10 : p - 10);
            r = __c.Zr(r);
            return {
              id: "submit",
              size: "auto",
              padding: [0, 20],
              content: hoc({
                direction: a6(a),
                Sl: e === null || e === void 0 ? void 0 : e.submit,
                onMouseEnter: e === null || e === void 0 ? void 0 : e.wza,
                onMouseLeave: e === null || e === void 0 ? void 0 : e.xza,
                onMouseDown: e === null || e === void 0 ? void 0 : e.vza,
                onMouseUp: e === null || e === void 0 ? void 0 : e.yza,
                background: {
                  type: "color",
                  color: d === 2 ? r : d === 1 ? q : c,
                  va: (e === null || e === void 0 ? 0 : e.submit)
                    ? l
                      ? 0.1
                      : void 0
                    : 0.6,
                },
                S: 24,
                padding: 12,
                content: $5(b, {
                  direction: b6(a),
                  "font-size": f,
                  "font-family": g,
                  "font-weight": h,
                  "font-style": k,
                }),
              }),
            };
          },
          Aoc = function ({
            qP: a,
            direction: b,
            messages: c,
            xy: d,
            Xl: e,
            status: f,
            Pc: g,
            Qe: h,
            backgroundColor: k,
            W7: l,
            IR: m,
            R2: n,
            fontFamily: p,
            fontWeight: q,
            fontStyle: r,
          }) {
            if (!l || !g || !h) {
              var t;
              h = e === k ? V5(e, W5) : e;
              g =
                (g === null || g === void 0 ? void 0 : g.status) === 1
                  ? ((t = g.data.JR) === null || t === void 0
                      ? void 0
                      : t.type) === "ANON"
                    ? c.xna()
                    : c.wna()
                  : void 0;
              return [
                zoc({
                  direction: b,
                  text: d,
                  $T: h,
                  aU: m,
                  qP: a,
                  fontSize: n.label,
                  fontFamily: p,
                  fontWeight: q,
                  fontStyle: r,
                }),
                {
                  id: "quiz_status",
                  size: "auto",
                  padding: [8, 20, 10, 20],
                  content: soc({
                    status: f,
                    statusMessage: g,
                    messages: c,
                    direction: b,
                    backgroundColor: k,
                    fontSize: n.message,
                    fontFamily: p,
                  }),
                },
              ];
            }
            a = V5(k, W5);
            return [
              {
                id: "quiz_results_footer",
                size: "auto",
                padding: [20, 20, 24, 20],
                content: Z5({
                  layout: "vertical",
                  direction: a6(b),
                  cells: [
                    {
                      id: "quiz_result",
                      size: "auto",
                      content: {
                        type: "text",
                        ID: 0,
                        fontFamily: p,
                        text: g.data.Ufa(h) ? c.VPa() : c.jWa(),
                        fontSize: n.label,
                        fontWeight: "bold",
                        textAlign: "center",
                        direction: b6(b),
                        color: a,
                      },
                    },
                    {
                      id: "quiz_message",
                      size: "auto",
                      content: {
                        type: "text",
                        ID: 0,
                        fontFamily: p,
                        text: c.d4a(),
                        fontSize: n.message,
                        va: 0.2,
                        textAlign: "center",
                        direction: b6(b),
                        color: a,
                      },
                    },
                  ],
                }),
              },
            ];
          };
        __c.$v.prototype.JBa = __c.ca(15, function () {
          return __c.Vv(this, () => __c.Hv(this.operators, "%", this.value));
        });
        var Boc = class {
            constructor() {
              this.type = "layout";
            }
          },
          d6 = __webpack_require__(400770),
          Coc = d6.action,
          L5 = d6.computed,
          Doc = d6.observable,
          Eoc = d6.reaction,
          T5 = d6.runInAction;
        var N5 = class {
            static D(a) {
              __c.O(a, { ORa: L5 });
            }
            get ORa() {
              const a = [];
              for (const b of this.list.value) {
                const c = C5(this, b);
                if (c === void 0)
                  throw new Xnc(
                    "undefined value found when deserializing list."
                  );
                a.push(c);
              }
              return a;
            }
            count() {
              return this.list.value.count();
            }
            toArray() {
              return this.ORa.map(({ value: a }) => a);
            }
            first(a) {
              const b = this.list.value.first(
                a ? (c) => a(C5(this, c)) : void 0
              );
              if (b != null) return C5(this, b);
            }
            last(a) {
              const b = this.list.value.last(
                a ? (c) => a(C5(this, c)) : void 0
              );
              if (b != null) return C5(this, b);
            }
            next(a, b) {
              var c = b ? (d) => b(C5(this, d)) : void 0;
              a = D5(this, a);
              c = this.list.value.next(a, c);
              if (c != null) return C5(this, c);
            }
            previous(a, b) {
              var c = b ? (d) => b(C5(this, d)) : void 0;
              a = D5(this, a);
              c = this.list.value.previous(a, c);
              if (c != null) return C5(this, c);
            }
            map(a) {
              return this.list.value.map((b, c) => a(C5(this, b), c));
            }
            filter(a) {
              return this.list.value
                .filter((b, c) => a(C5(this, b), c))
                .map((b) => C5(this, b));
            }
            forEach(a) {
              return this.list.value.forEach((b, c) => a(C5(this, b), c));
            }
            some(a) {
              return this.list.value.some((b) => a(C5(this, b)));
            }
            constructor(a, b) {
              this.iq = b;
              this.u9a = (N5.D(this), new WeakMap());
              this.m9a = new WeakMap();
              __c.y(a.type === "list");
              this.list = a;
            }
          },
          aoc = class extends N5 {
            replace(a, b) {
              a = D5(this, a);
              b = this.list.value.replace(a, this.iq.Bk(b));
              return C5(this, b);
            }
            QF(a, b) {
              a = a != null ? D5(this, a) : void 0;
              b = this.list.value.QF(a, this.iq.Bk(b));
              return C5(this, b);
            }
            oC(a, b) {
              a = a != null ? D5(this, a) : void 0;
              return this.list.value
                .oC(
                  a,
                  b.map((c) => this.iq.Bk(c))
                )
                .map((c) => C5(this, c));
            }
            insertBefore(a, b) {
              a = a != null ? D5(this, a) : void 0;
              b = this.list.value.insertBefore(a, this.iq.Bk(b));
              return C5(this, b);
            }
            append(a) {
              a = this.list.value.append(this.iq.Bk(a));
              return C5(this, a);
            }
            prepend(a) {
              a = this.list.value.prepend(this.iq.Bk(a));
              return C5(this, a);
            }
            delete(a) {
              a = D5(this, a);
              this.list.value.delete(a);
            }
            Py(a) {
              this.list.value.Py(a ? (b) => a(C5(this, b)) : void 0);
            }
            Wp(a, b) {
              a = a == null ? void 0 : D5(this, a);
              b = D5(this, b);
              this.list.value.Wp(a, b);
            }
          };
        var H5 = class extends Error {
            constructor(a) {
              super(a);
              this.name = "SchemaError";
            }
          },
          Xnc = class extends H5 {
            constructor(a) {
              super(`ListError: ${a}`);
            }
          },
          E5 = class extends H5 {
            constructor(a, b) {
              super(`Error transforming ${b} into type ${a} of widget data`);
            }
          },
          F5 = class extends H5 {
            constructor(a, b) {
              super(`Error transforming ${b} into type ${a} of widget state`);
            }
          },
          Ync = class extends H5 {
            constructor(a, b) {
              super(`Error transforming ${b} into type ${a} of document state`);
            }
          };
        var R5 = {
            Qe: void 0,
            mH: void 0,
            gCa: void 0,
            results: { fields: new Map() },
          },
          Foc = {
            Pc: { status: 2 },
            AA: new Map(),
            IR: 0,
            IF: void 0,
            jy: void 0,
            Awa: !1,
            Iqb: "unchecked",
            AC: !1,
            lk: !1,
          };
        var Goc = M5({
            type: ["t", I5(["text2"], "text2"), "readonly"],
            text: [
              "te",
              (function () {
                const a = (b) => {
                  if (
                    (b === null || b === void 0 ? void 0 : b.type) !== "text2"
                  )
                    throw new E5("text2", b);
                  return b.value;
                };
                return {
                  Bk: (b) => ({ type: "text2", value: b }),
                  Xr: (b) => {
                    if (
                      (b === null || b === void 0 ? void 0 : b.type) !== "text2"
                    )
                      throw new F5("text2", b);
                    return b.value;
                  },
                  Wr: a,
                  Pt: a,
                };
              })(),
            ],
          }),
          e6 = Q5({ text2: Goc }, (a) => a.type),
          Hoc = M5({ id: ["i", G5("")], label: ["l", e6] }),
          Ioc = O5(Hoc),
          Joc = O5(G5("")),
          f6 = M5({
            id: ["i", G5("")],
            label: ["l", e6],
            Nsb: ["tl", I5(["c", "u"], "c")],
            required: ["rq", K5(!1)],
            S: ["c", J5(0)],
          }),
          Koc = M5({ type: ["t", I5(["r"], "r"), "readonly"] }),
          Loc = M5({ type: ["t", I5(["p"], "p"), "readonly"] }),
          Moc = M5({ type: ["t", I5(["q"], "q"), "readonly"] }),
          Noc = Q5({ r: Koc, p: Loc, q: Moc }, (a) => a.type),
          Ooc = f6.zb({
            type: ["t", I5(["select"], "select"), "readonly"],
            variant: ["v", P5(Noc)],
            options: ["o", Ioc],
            B5: ["m", P5(Znc())],
            Pba: ["co", Joc],
          }),
          Poc = M5({ type: ["t", I5(["e"], "e"), "readonly"] }),
          Qoc = M5({ type: ["t", I5(["n"], "n"), "readonly"] }),
          Roc = M5({
            type: ["t", I5(["f"], "f"), "readonly"],
            BK: ["n", Znc()],
          }),
          Soc = Q5({ e: Poc, n: Qoc, f: Roc }, (a) => a.type),
          Toc = f6.zb({
            type: ["t", I5(["text"], "text"), "readonly"],
            placeholder: ["p", G5("")],
            variant: ["v", Soc],
          }),
          Uoc = M5({ type: ["t", I5(["a"], "a"), "readonly"] }),
          Voc = M5({ type: ["t", I5(["b"], "b"), "readonly"] }),
          Woc = M5({ type: ["t", I5(["c"], "c"), "readonly"] }),
          Xoc = M5({ type: ["t", I5(["d"], "d"), "readonly"] }),
          Yoc = Q5({ a: Uoc, b: Voc, c: Woc, d: Xoc }, (a) => a.type),
          Zoc = f6.zb({
            type: ["t", I5(["number"], "number"), "readonly"],
            variant: ["v", Yoc],
            min: ["a", P5(J5())],
            max: ["b", P5(J5())],
          }),
          $oc = Q5({ select: Ooc, text: Toc, number: Zoc }, (a) => a.type),
          apc = O5($oc),
          bpc = M5({ label: ["l", e6] }),
          cpc = M5({}),
          dpc = I5(["l", "r"], "l"),
          epc = M5({
            minHeight: ["mh", J5(1)],
            minWidth: ["mw", J5(1)],
            type: ["t", I5(["poll", "quiz"], "poll"), "readonly"],
            id: ["i", G5()],
            yk: ["s", G5()],
            Ht: ["a", P5(G5())],
            direction: ["r", dpc],
            tca: ["d", G5("")],
            yt: ["pf", $nc()],
            Dt: ["sf", $nc()],
            border: [
              "b",
              (function () {
                const a = (b) => {
                  if (
                    (b === null || b === void 0 ? void 0 : b.type) !== "stroke"
                  )
                    throw new E5("stroke", b);
                  return b.value;
                };
                return {
                  Bk: (b) => ({ type: "stroke", value: b }),
                  Xr: (b) => {
                    if (
                      (b === null || b === void 0 ? void 0 : b.type) !==
                      "stroke"
                    )
                      throw new F5("stroke", b);
                    return b.value;
                  },
                  Wr: a,
                  Pt: a,
                };
              })(),
            ],
            S: ["c", J5(0)],
            GF: ["hh", K5(!1)],
            D7a: ["z", K5(!0)],
            header: ["h", P5(cpc)],
            fields: ["f", apc],
            footer: ["fo", P5(bpc)],
          }),
          fpc = Q5({ poll: epc, quiz: epc }, (a) => a.type);
        var coc = {
          Sd: "form_widget_interacted",
          $e(a) {
            return __c.Pm({
              form_id: a.sea,
              form_type: a.Dnb,
              action_group: a.iy,
              action: a.action,
              location: a.location,
              linked_design_id: a.WSb,
              toggle_value: a.vH,
              editing_context: a.gd == null ? void 0 : __c.Qm(a.gd),
              performance_context: a.wd == null ? void 0 : __c.Rm(a.wd),
            });
          },
        };
        var eoc = Symbol("UNABLE_TO_SUBMIT");
        var gpc = {
            resultsPercentage: 0,
            yourNameWillBeShared: 1,
            incorrectLabel: 2,
            responseSaved: 3,
            submitting: 4,
            loading: 5,
            numVotes: 6,
            offline: 7,
            yourNameWontBeShared: 8,
            somethingWentWrong: 9,
            correctLabel: 10,
            live: 11,
          },
          hpc = class {
            static D(a) {
              __c.O(a, { BH: Doc.ref });
            }
            async fxa(a) {
              const b = await a;
              T5(() => {
                const c = JSON.parse(b),
                  d = new Map();
                for (const e in c) d.set(e, Object.values(c[e]));
                this.BH = d;
              });
            }
            Ps(a) {
              var b;
              return (((b = this.BH) === null || b === void 0
                ? void 0
                : b.get(this.document.language || "en")) || [])[gpc[a]];
            }
            nFa() {
              return this.Ps("somethingWentWrong") || N("ElTceA");
            }
            Cya() {
              return this.Ps("live") || N("/iw6+Q");
            }
            VPa() {
              return this.Ps("correctLabel") || N("i3mNPA");
            }
            jWa() {
              return this.Ps("incorrectLabel") || N("As1GTA");
            }
            d4a() {
              return this.Ps("responseSaved") || N("xSH8Og");
            }
            Wza(a) {
              const b = this.Ps("numVotes");
              return b
                ? __c.g1(b, [a], this.document.language)
                : __c.vb("6QpLYA", [a]);
            }
            e4a(a) {
              const b = this.Ps("resultsPercentage");
              return b
                ? __c.g1(b, [a], this.document.language)
                : __c.vb("sUWUOA", [a]);
            }
            offline() {
              return this.Ps("offline") || N("nFbxIQ");
            }
            loading() {
              return this.Ps("loading") || N("2Q9Q+A");
            }
            u8a() {
              return this.Ps("submitting") || N("wutQEA");
            }
            xna() {
              return this.Ps("yourNameWontBeShared") || N("Gzs/9g");
            }
            wna() {
              return this.Ps("yourNameWillBeShared") || N("WjcAyg");
            }
            constructor(a, b) {
              this.document = a;
              this.BH = (hpc.D(this), void 0);
              this.fxa(b);
            }
          };
        var jpc = class extends hpc {
          constructor(a) {
            const b = __webpack_require__
              .me(282643)
              .then(() => __c.ipc)
              .then(({ y9: c }) => c);
            super(a, b);
          }
        };
        var kpc = class {
          static D(a) {
            __c.O(a, { border: L5 });
          }
          get border() {
            const a = this.Ny.bf;
            a.border.weight &&
              !a.border.color &&
              this.L &&
              this.L.error(
                "Form widget borders cannot have weight without a color"
              );
            return { weight: a.border.weight, color: a.border.color, r4a: a.S };
          }
          constructor(a, b) {
            this.Ny = a;
            this.L = b;
            kpc.D(this);
          }
        };
        var lpc = class {
          static D(a) {
            __c.O(a, { yt: L5, Dt: L5, Xl: L5, nl: L5 });
          }
          get yt() {
            const a = this.Ny.bf.yt.color,
              b = this.Ny.bf.yt.Va;
            if (a) return { type: "color", color: a };
            if (b.ref) return { type: "gradient", Va: b.ref };
          }
          get Dt() {
            const a = this.Ny.bf.Dt.color,
              b = this.Ny.bf.Dt.Va;
            if (a) return { type: "color", color: a };
            if (b.ref) return { type: "gradient", Va: b.ref };
          }
          get Xl() {
            if (!this.yt) return "#000000";
            switch (this.yt.type) {
              case "color":
                return this.yt.color;
              case "gradient":
                return this.yt.Va.Ch[0].color;
              default:
                throw new E(this.yt);
            }
          }
          get nl() {
            if (!this.Dt) return "#000000";
            switch (this.Dt.type) {
              case "color":
                return this.Dt.color;
              case "gradient":
                return this.Dt.Va.Ch[0].color;
              default:
                throw new E(this.Dt);
            }
          }
          constructor(a) {
            this.Ny = a;
            lpc.D(this);
          }
        };
        var W5 = ["#000000", "#ffffff"];
        var loc = 9 * __c.aV,
          woc = ["#cccccc", "#333333"],
          ooc = ["#00d200", "#00ed00"],
          poc = ["#ffae00", "#ffc654"],
          qoc = ["#545454", "#c8c8c8"],
          roc = ["#e53935", "#ef5350"],
          mpc = (14 * __c.aV) / 16,
          npc = (9 * __c.aV) / 16;
        var c6 = (a, b, c, d, e, f) =>
          __c.Ni.yb()
            .attrs({
              "font-family": f,
              "font-size": e,
              leading: void 0,
              "text-align": "center",
              direction: b6(b),
              color: c,
            })
            .mb("\u25cf ")
            .attrs({
              "font-family": f,
              "font-size": e,
              color: d,
              "font-kerning": "normal",
              "font-feature-liga": "on",
              "font-feature-clig": "on",
              "font-feature-calt": "on",
            })
            .mb(a)
            .bv()
            .build();
        var opc;
        opc = ({ Nvb: a, ijb: b }) => {
          const c = b.status !== 1 && a.status === 1;
          return (
            (a.status === 1 && b.status === 1 && a.data.Tra !== b.data.Tra) || c
          );
        };
        __c.QAa = {
          Iib: function (a, b, c, d, e, f, g, h, k) {
            g.cg("forms");
            const { Cnb: l } = d !== null && d !== void 0 ? d : {},
              m = h.Iu("ui.rendering.form"),
              n = { root: new Boc(), option: new Boc() },
              p = new jpc(b);
            return {
              bxa: Foc,
              iq: fpc,
              eAa: ({ Ny: q }) => {
                if (l && a) {
                  var r,
                    t = Eoc(
                      () => q.bf.id,
                      () => {
                        const v = q.bf.type,
                          x = l.get({ sea: q.bf.id, og: a, t2: c });
                        r === null || r === void 0 || r.unsubscribe();
                        v === "poll" &&
                          (r = x
                            .htb({ Wob: () => q.bf.yk })
                            .subscribe(({ results: A, yk: B }) => {
                              T5(() => {
                                const C = new Map(q.hj.AA);
                                var D;
                                C.set(B, {
                                  ...((D = C.get(B)) !== null && D !== void 0
                                    ? D
                                    : R5),
                                  results: A,
                                });
                                q.Qm({ AA: C });
                              });
                            }));
                        x.getSettings({ eRb: () => q.bf.Ht }).subscribe((A) => {
                          const B = q.hj.Pc;
                          let C = A;
                          if (
                            A.status === 1 &&
                            !q.bf.Ht &&
                            q.bf.type === "quiz"
                          ) {
                            var D;
                            const I =
                                (D = q.bf.fields.first()) === null ||
                                D === void 0
                                  ? void 0
                                  : D.value,
                              J =
                                (I === null || I === void 0
                                  ? void 0
                                  : I.type) === "select"
                                  ? I.Pba.toArray()
                                  : [];
                            C = {
                              status: 1,
                              data: {
                                nsa: new Map(
                                  q.bf.fields
                                    .filter(
                                      ({ value: K }) => K.type === "select"
                                    )
                                    .map(({ value: K }) => [
                                      K.id,
                                      K.Pba.toArray(),
                                    ])
                                ),
                                Ufa: (K) => J.includes(K),
                                Tra: A.data.Tra,
                                JR: A.data.JR,
                              },
                            };
                          }
                          T5(() => {
                            q.Qm({ Pc: C });
                          });
                          opc({ Nvb: C, ijb: B }) &&
                            x.Tmb({ yk: q.bf.yk, Ht: q.bf.Ht }).then(
                              Coc((I) => {
                                const J = q.bf.yk;
                                if (I.ok) {
                                  var K = new Map(q.hj.AA);
                                  if (I.value) {
                                    var M;
                                    I = I.value;
                                    var P;
                                    var R =
                                      (P =
                                        (M = q.bf.fields.first()) === null ||
                                        M === void 0
                                          ? void 0
                                          : M.value.id) !== null && P !== void 0
                                        ? P
                                        : "";
                                    M = I.Ipa.get(R);
                                    M =
                                      (M === null || M === void 0
                                        ? void 0
                                        : M.type) === 0
                                        ? M.Qe
                                        : void 0;
                                    var U;
                                    K.set(J, {
                                      ...((U = K.get(J)) !== null &&
                                      U !== void 0
                                        ? U
                                        : R5),
                                      Qe: M,
                                      mH: M,
                                    });
                                  } else
                                    K.set(J, {
                                      ...((R = K.get(J)) !== null &&
                                      R !== void 0
                                        ? R
                                        : R5),
                                      Qe: void 0,
                                      mH: void 0,
                                    });
                                  q.Qm({ AA: K, jy: void 0 });
                                }
                              })
                            );
                        });
                      },
                      { fireImmediately: !0 }
                    ),
                    u = Eoc(
                      () =>
                        (k === null || k === void 0 ? void 0 : k.status) === 2,
                      Coc((v) => {
                        q.Qm({ lk: v });
                      }),
                      { fireImmediately: !0 }
                    );
                  return () => {
                    r === null || r === void 0 || r.unsubscribe();
                    t();
                    u();
                  };
                }
              },
              render: (q, r) => {
                var t = boc(q);
                if (l && a) {
                  var u = l.get({ sea: q.bf.id, og: a, t2: c });
                  u = foc(q, t, u, e, f, m);
                }
                a: {
                  var v = q.bf,
                    x = new lpc(q),
                    A = new kpc(q);
                  switch (v.type) {
                    case "poll":
                      var B;
                      r = q.bf;
                      v = q.hj;
                      q = x.yt;
                      x = x.Dt;
                      A = A.border;
                      var C = A.r4a,
                        D = r.direction,
                        I =
                          (B = r.fields.first()) === null || B === void 0
                            ? void 0
                            : B.value;
                      if (I && I.type === "select" && q && x) {
                        B = Y5(q);
                        var J = Y5(x),
                          K = I.options.first(),
                          M =
                            K === null || K === void 0
                              ? void 0
                              : K.value.label.text;
                        K =
                          M === null || M === void 0
                            ? void 0
                            : M.gh("font-size")["font-size"];
                        var P =
                          (K === null || K === void 0
                            ? void 0
                            : K.values().next().value) || 16;
                        K =
                          (M === null || M === void 0
                            ? void 0
                            : M.gh("font-family")["font-family"].values().next()
                                .value) || r.tca;
                        var R =
                          (M === null || M === void 0
                            ? void 0
                            : M.gh("font-weight")["font-weight"].values().next()
                                .value) || __c.zf.Dc["font-weight"];
                        M =
                          (M === null || M === void 0
                            ? void 0
                            : M.gh("font-style")["font-style"].values().next()
                                .value) || __c.zf.Dc["font-style"];
                        P *= npc;
                        var U = t.Rva(),
                          W = t.ewa();
                        u = {
                          minWidth: r.minWidth,
                          minHeight: r.minHeight,
                          ...Z5({
                            layout: "vertical",
                            direction: a6(D),
                            background: x,
                            S: C,
                            border: A,
                            cells: [
                              r.GF
                                ? void 0
                                : joc({
                                    direction: D,
                                    text: I.label,
                                    background: q,
                                  }),
                              noc({
                                Anb: t,
                                qP: ioc(u),
                                options: I.options,
                                IF: v.IF,
                                jy: v.jy,
                                Qe: W.Qe,
                                eBa: I.S,
                                Xl: B,
                                nl: J,
                                fontFamily: K,
                                direction: D,
                                W7: U,
                                Js: I.id,
                                messages: p,
                                cna: n,
                              }),
                              ...toc({
                                direction: D,
                                messages: p,
                                fwb: t.Zob(I.id),
                                status: t.SV(),
                                Pc: v.Pc,
                                backgroundColor: J,
                                fontSize: P,
                                fontFamily: K,
                                fontWeight: R,
                                fontStyle: M,
                              }),
                            ].filter(sb),
                          }),
                          ref: n.root,
                        };
                      } else
                        u = {
                          ...Z5({
                            layout: "vertical",
                            direction: a6(D),
                            background: { type: "color", color: "#ffffff" },
                            cells: [],
                          }),
                          minWidth: r.minWidth,
                          minHeight: r.minHeight,
                        };
                      break a;
                    case "quiz":
                      v = q.bf;
                      q = q.hj;
                      M = x.yt;
                      x = x.Dt;
                      A = A.border;
                      C = A.r4a;
                      D = v.direction;
                      if (
                        (P =
                          (I = v.fields.first()) === null || I === void 0
                            ? void 0
                            : I.value) &&
                        P.type === "select" &&
                        M &&
                        x
                      ) {
                        I = Y5(M);
                        B = Y5(x);
                        J = t.SV();
                        K = q.Pc.status === 1 && q.Pc;
                        R = t.Rva() && K && J === 0;
                        U = P.options.first();
                        var aa =
                          U === null || U === void 0
                            ? void 0
                            : U.value.label.text;
                        U =
                          aa === null || aa === void 0
                            ? void 0
                            : aa.gh("font-size")["font-size"];
                        var fa =
                          (U === null || U === void 0
                            ? void 0
                            : U.values().next().value) || 16;
                        U =
                          (aa === null || aa === void 0
                            ? void 0
                            : aa
                                .gh("font-family")
                                ["font-family"].values()
                                .next().value) || v.tca;
                        W =
                          (aa === null || aa === void 0
                            ? void 0
                            : aa
                                .gh("font-weight")
                                ["font-weight"].values()
                                .next().value) || __c.zf.Dc["font-weight"];
                        aa =
                          (aa === null || aa === void 0
                            ? void 0
                            : aa.gh("font-style")["font-style"].values().next()
                                .value) || __c.zf.Dc["font-style"];
                        var ha = fa * mpc;
                        fa *= npc;
                        t = t.ewa();
                        var ka = v.minWidth,
                          na = v.minHeight,
                          wa = a6(D);
                        M = v.GF
                          ? void 0
                          : joc({ direction: D, text: P.label, background: M });
                        P = yoc({
                          qP: ioc(u),
                          direction: D,
                          options: P.options,
                          Pc: q.Pc,
                          IF: q.IF,
                          jy: q.jy,
                          Qe: t.Qe,
                          eBa: P.S,
                          nl: B,
                          W7: R,
                          cna: n,
                          context: r,
                        });
                        u = u
                          ? {
                              submit: u.submit,
                              wza: u.wza,
                              xza: u.xza,
                              vza: u.vza,
                              yza: u.yza,
                            }
                          : void 0;
                        u = {
                          minWidth: ka,
                          minHeight: na,
                          ...Z5({
                            layout: "vertical",
                            direction: wa,
                            background: x,
                            S: C,
                            border: A,
                            cells: [
                              M,
                              P,
                              ...Aoc({
                                qP: u,
                                direction: D,
                                messages: p,
                                xy: v.footer.label,
                                Xl: I,
                                status: J,
                                W7: R && r.mode !== "edit",
                                Pc: K ? K : void 0,
                                Qe: t.Qe,
                                backgroundColor: B,
                                IR: q.IR,
                                R2: { label: ha, message: fa },
                                fontFamily: U,
                                fontWeight: W,
                                fontStyle: aa,
                              }),
                            ].filter(sb),
                          }),
                          ref: n.root,
                        };
                      } else
                        u = {
                          ...Z5({
                            layout: "vertical",
                            direction: a6(D),
                            background: { type: "color", color: "#ffffff" },
                            cells: [],
                          }),
                          minWidth: v.minWidth,
                          minHeight: v.minHeight,
                        };
                      break a;
                    default:
                      throw new E(v.type);
                  }
                }
                return u;
              },
              cna: n,
            };
          },
        };
      }.call(self, self._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/59c43b5e017150e6.js.map
