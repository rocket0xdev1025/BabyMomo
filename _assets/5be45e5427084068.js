(self["webpackChunk_canva_web"] = self["webpackChunk_canva_web"] || []).push([
  [75067],
  {
    /***/ 711112: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(635048);
      __web_req__(744054);
      self._5f74ec40302898c5a55451c9fbd04240 =
        self._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var z = __c.z;
        var O = __c.O;
        var Oc = __c.Oc;
        var E = __c.E;
        var w = __c.w;
        var ae = __c.ae;
        var Oxc = function (a, b, c) {
            return new Nxc(a, b, c);
          },
          Pxc = function (a) {
            var b = { document: void 0, element: void 0 };
            const c = new Map();
            for (const d in b) a[d].HN.forEach((e, f) => c.set(f, e));
            return {
              HN: c,
              decode: (d) => {
                const e = new Map(),
                  f = {};
                for (const g in d) {
                  const h = a[g].decode(d[g]);
                  h.oDa.forEach((k, l) => e.set(l, k));
                  f[g] = h.data;
                }
                return { oDa: e, data: f };
              },
              encode: (d) => ae(b, (e, f) => a[f].encode(d[f])),
            };
          },
          Qxc = function (a) {
            return () => a;
          },
          Rxc = function (a) {
            return a();
          },
          Sxc = function (a, b, c) {
            return new G7([a], b, c);
          },
          H7 = function (a, b, c, d) {
            return new G7([a, b], c, d);
          },
          I7 = function (a, b, c, d) {
            return new Txc(a, b, c, d);
          },
          Uxc = function (a, b) {
            return b(a);
          },
          J7 = function (a, b) {
            return a === b || b.map((c) => a.yxa(Vxc(c)));
          },
          Xxc = function (a, b) {
            return a.Dza(b).map((c) => new Wxc(c, (d) => d.props[b]));
          },
          Vxc = function (a) {
            w(a instanceof Yxc);
            return a;
          },
          K7 = function (a) {
            const b = new WeakMap();
            return function (c) {
              let d = b.get(c);
              d == null && ((d = a.call(this, c)), b.set(c, d));
              return d;
            };
          },
          ayc = function (a, b) {
            if (a === b) return !0;
            switch (typeof a) {
              case "string":
              case "number":
              case "boolean":
              case "undefined":
                return !1;
              case "object":
                if (typeof b !== "object" || a.kind !== b.kind) return !1;
                switch (a.kind) {
                  case "array":
                    return b.kind === "array" && Zxc(a.items, b.items);
                  case "set":
                    var c;
                    if ((c = b.kind === "set"))
                      (a = a.items),
                        (b = b.items),
                        (c =
                          a === b
                            ? !0
                            : a.size !== b.size
                            ? !1
                            : Zxc([...a], [...b]));
                    return c;
                  case "map":
                    if ((c = b.kind === "map"))
                      (a = a.items),
                        (b = b.items),
                        (c =
                          a === b
                            ? !0
                            : a.size !== b.size
                            ? !1
                            : Zxc(
                                [...a.keys(), ...a.values()],
                                [...b.keys(), ...b.values()]
                              ));
                    return c;
                  case "record":
                    return b.kind === "record" && $xc(a.fields, b.fields);
                  case "instance":
                    return b.kind === "instance" && a.instance === b.instance;
                  default:
                    throw new E(a);
                }
              default:
                throw new E(a);
            }
          },
          Zxc = function (a, b) {
            if (a === b) return !0;
            if (a.length !== b.length) return !1;
            for (let c = 0; c < a.length; c++) if (!ayc(a[c], b[c])) return !1;
            return !0;
          },
          $xc = function (a, b) {
            if (a === b) return !0;
            const c = Object.keys(a),
              d = Object.keys(b),
              e = new Set([...c, ...d]);
            if (c.length !== e.size || d.length !== e.size) return !1;
            for (const f of e) if (!ayc(a[f], b[f])) return !1;
            return !0;
          },
          L7 = function (a) {
            return typeof a === "string" ? JSON.stringify(a) : String(a);
          },
          cyc = function (a, b) {
            return a.map((c) => b.map((d) => byc[0](c, d)));
          },
          eyc = function (a, b, c) {
            return b.map((d) => dyc[a](d, c));
          },
          fyc = function (a, b) {
            return new M7(new N7(new Map(b), a.vars), a.d3);
          },
          hyc = function (a, b, c) {
            for (const [e, f] of c.d3) {
              var d = f.params.map(([g, h]) => [g, a.types.evaluate(h)]);
              d = gyc(b, d, (g) => O7(a, g, f.body));
              b = new M7(b.vars, b.d3.define(e, d));
            }
            return O7(a, b, c.body);
          },
          O7 = function (a, b, c) {
            switch (c.kind) {
              case 1:
                return iyc(c.value);
              case 2:
                const f = c.args.map((q) => O7(a, b, q));
                c = c.name;
                return typeof c === "string"
                  ? b.d3.resolve(c).map((q) => jyc(q, f))
                  : kyc[c].map((q) => lyc(q, f));
              case 3:
                const g = c.args.map((q) =>
                  q.kind !== 13
                    ? new myc(O7(a, b, q))
                    : new nyc(O7(a, b, q.ySb))
                );
                c = c.name;
                switch (c) {
                  case 0:
                  case 1:
                    var d = g.map((q) =>
                      q.iva(
                        (r) => r.type,
                        (r) => r.type.CP()
                      )
                    );
                    return P7.union(...d)
                      .map(oyc[c])
                      .map((q) => pyc(q, g));
                  default:
                    return qyc[c].map((q) => pyc(q, g));
                }
              case 4:
                d = c.name;
                var e = c.param;
                const h = c.body,
                  k = O7(a, b, c.tU);
                c = k.type.CP();
                const l = gyc(b, [[e, c]], (q) => O7(a, q, h));
                return eyc(d, c, l.resultType).map((q) => ryc(q, k, l));
              case 5:
                const m = c.entries.map(([q, r]) => [O7(a, b, q), O7(a, b, r)]);
                c = P7.union(...m.map(([q]) => q.type));
                d = P7.union(...m.map(([, q]) => q.type));
                if (!J7(c, P7.primitive))
                  throw Error(`key type is not a primitive: ${c}`);
                return cyc(c, d).map((q) => syc(q, m));
              case 6:
                const n = ae(c.fields, (q) => O7(a, b, q));
                c = ae(n, (q) => q.type);
                return (0, tyc[0])(c).map((q) => uyc(q, n));
              case 7:
                d = a.types.resolve(c.name);
                if (!d)
                  throw Error(`cannot instantiate unknown type: ${c.name}`);
                const p = O7(a, b, { kind: 6, fields: c.args });
                return d.Jvb.map((q) => lyc(q, [p], { Ko: !0 }));
              case 8:
                return (d = O7(a, b, c.base)), vyc(d, c.TWb);
              case 9:
                return wyc(b, c.name);
              case 10:
                return (
                  (d = Oc(c.defs, (q) => O7(a, b, q))), xyc(a, b, d, c.body)
                );
              case 11:
                return (
                  (d = O7(a, b, c.test).as(P7.Jh)),
                  (e = O7(a, b, c.NLb)),
                  (c = O7(a, b, c.alternate)),
                  yyc(d, e, c)
                );
              case 12:
                return O7(a, b, c.body).computed();
              default:
                throw new E(c);
            }
          },
          iyc = function (a) {
            switch (typeof a) {
              case "string":
                return Q7(P7.string, a);
              case "number":
                return Q7(P7.number, a);
              case "boolean":
                return Q7(P7.Jh, a);
              case "undefined":
                return Q7(P7.undefined, a);
              default:
                throw new E(a);
            }
          },
          vyc = function (a, b) {
            return a.map((c) =>
              Xxc(c, b).map(({ type: d, get: e }) =>
                lyc(new G7([c], d, e), [a])
              )
            );
          },
          wyc = function (a, b) {
            return a.vars.resolve(b).map((c) => R7.of(c, (d) => d.resolve(b)));
          },
          xyc = function (a, b, c, d) {
            const e = Oc(c, (g) => g.type),
              f = Oc(c, (g) => g.evaluate);
            return zyc(O7(a, fyc(b, e), d), (g) => {
              const h = Oc(f, (k) => k(g));
              return new N7(new Map(h), g);
            });
          },
          yyc = function (a, b, c) {
            return b.map((d, e) =>
              c.map((f, g) => {
                f = P7.union(d, f);
                return R7.of(f, (h) => {
                  const k = a(h),
                    l = e(h),
                    m = g(h);
                  return () => (k() ? l() : m());
                });
              })
            );
          },
          S7 = function (a) {
            return (b) => b(a);
          },
          jyc = function ({ Wia: a, resultType: b, evaluate: c }, d) {
            if (d.length !== a.length)
              throw Error(
                `expected ${a.length} arguments, but got ${d.length}`
              );
            const e = Ayc(a, (f, g) => d[g].as(f));
            return R7.of(b, (f) => {
              const g = e.map(S7(f));
              return c(f)(...g);
            });
          },
          lyc = function ({ Wia: a, resultType: b, apply: c }, d, e) {
            if (d.length !== a.length)
              throw Error(
                `expected ${a.length} arguments, but got ${d.length}`
              );
            const f = Ayc(a, (g, h) => d[h].as(g));
            return R7.of(b, (g) => {
              g = f.map(S7(g));
              return Byc(
                (e === null || e === void 0 ? 0 : e.Ko) ? Cyc(c) : c,
                g
              );
            });
          },
          pyc = function ({ Vyb: a, resultType: b, apply: c }, d) {
            let e;
            const f = d.map((g) =>
              g.uqa(
                (h) => h.as(a),
                (h) => h.as(e !== null && e !== void 0 ? e : (e = P7.tU(a)))
              )
            );
            return new R7(b, (g) => {
              const h = S7(g),
                k = f.map((l) => l.uqa(h, h));
              return () => {
                const l = [];
                k.forEach((m) => {
                  m.iva(
                    (n) => l.push(n()),
                    (n) => l.push(...n())
                  );
                });
                return c(l);
              };
            });
          },
          ryc = function (
            { itemType: a, rfb: b, resultType: c, reduce: d },
            e,
            f
          ) {
            const g = f.as([a], b),
              h = e.as(P7.tU(a));
            return new R7(c, (k) => {
              const l = h(k),
                m = g(k),
                n = Cyc((p) => {
                  p = p.map(Qxc);
                  return [p, p.map(m)];
                });
              return () => {
                const [p, q] = n(l());
                return d(p, q);
              };
            });
          },
          syc = function (
            { keyType: a, valueType: b, resultType: c, apply: d },
            e
          ) {
            const f = e.map(([g, h]) => [g.as(a), h.as(b)]);
            return new R7(c, (g) => {
              const h = f.map(([k, l]) => [k(g), l(g)]);
              return () => d(h.map(([k, l]) => [k(), l()]));
            });
          },
          uyc = function ({ Zeb: a, resultType: b, apply: c }, d) {
            const e = Object.keys(a).filter((g) => !d.hasOwnProperty(g));
            if (e.length) throw Error(`too few arguments (missing ${e})`);
            const f = Dyc(a, (g, h) => d[h].as(g));
            return new R7(b, (g) => {
              const h = ae(f, S7(g));
              return () => {
                var k = ae(h, Rxc);
                return c(k);
              };
            });
          },
          Q7 = function (a, b) {
            const c = Qxc(b);
            return new R7(a, () => c);
          },
          zyc = function (a, b) {
            const c = a.evaluate;
            return new R7(a.type, (d) => c(b(d)));
          },
          gyc = function (a, b, c) {
            const d = b.map((f) => f[0]),
              e = b.map((f) => f[1]);
            return Uxc(e, (f) =>
              c(fyc(a, new Map(b))).map(
                (g, h) =>
                  new Eyc(f, g, (k) => (...l) => {
                    const m = new Map(d.map((n, p) => [n, l[p]]));
                    return h(new N7(new Map(m), k));
                  })
              )
            );
          },
          Byc = function (a, b) {
            switch (b.length) {
              case 0:
                return a;
              case 1:
                const [c] = b;
                return () => a(c());
              case 2:
                const [d, e] = b;
                return () => a(d(), e());
              default:
                return () => {
                  var f = b.map(Rxc);
                  return a(...f);
                };
            }
          },
          Cyc = function (a) {
            let b;
            return (...c) => {
              if (
                b &&
                b.cab.length === c.length &&
                b.cab.every((e, f) => T7.ah(e, c[f]))
              )
                return b.v;
              const d = a(...c);
              b = { cab: c, v: d };
              return d;
            };
          },
          Dyc = function (a, b) {
            return ae(a, b);
          },
          Ayc = function (a, b) {
            return a.map(b);
          },
          Gyc = function (a, b, c) {
            return new Fyc(a, b, c);
          },
          Hyc = function (a, b) {
            return [...a].map(b)[Symbol.iterator]();
          },
          U7 = function (a, b, c, d) {
            if (d == null) throw a.error(b.xJ(c), "not found");
            return d;
          },
          Vyc = function (a) {
            function b(r) {
              return m[r.kind](r);
            }
            const c = a.types,
              d = a.values;
            class e {
              static of(r, t, u, v, x, A) {
                return new e(r, u, v, Iyc(x, Jyc(t)), Kyc(A, Jyc(t)));
              }
              map(r) {
                return r(this);
              }
              validate(r) {
                return r
                  ? new e(
                      this.dataType,
                      this.z9,
                      this.O8,
                      Lyc(this.decode, r),
                      Iyc(this.encode, r)
                    )
                  : this;
              }
              constructor(r, t, u, v, x) {
                this.dataType = r;
                this.z9 = t;
                this.O8 = u;
                this.decode = v;
                this.encode = x;
              }
            }
            const f = e.of(
                { kind: 0 },
                "string",
                c.string,
                (r) => r,
                (r, t, u) => u.value,
                (r, t, u) => ({ type: "string", value: u })
              ),
              g = e.of(
                { kind: 1 },
                "boolean",
                c.Jh,
                (r) => r,
                (r, t, u) => u.value,
                (r, t, u) => ({ type: "boolean", value: u })
              ),
              h = e
                .of(
                  { kind: 2 },
                  "double",
                  c.number,
                  (r) => r,
                  (r, t, u) => u.value,
                  (r, t, u) => ({ type: "double", value: u })
                )
                .validate((r, t, u) => {
                  if (!Number.isFinite(u))
                    throw r.error(t, `number is not finite: ${u}`);
                }),
              k = e
                .of(
                  { kind: 3 },
                  "int32",
                  c.number,
                  (r) => r,
                  (r, t, u) => u.value,
                  (r, t, u) => ({ type: "int32", value: u })
                )
                .validate((r, t, u) => {
                  if (!Number.isInteger(u) || u < -2147483648 || u > 2147483647)
                    throw r.error(t, `number is not an int32: ${u}`);
                }),
              l = {
                FontRef: e.of(
                  { kind: 7, name: "FontRef" },
                  "ref",
                  c.instance("FontRef"),
                  (r) => d.instance("FontRef", r),
                  V7(0),
                  (r, t, u) => ({ type: "ref", value: u })
                ),
                MediaRef: e.of(
                  { kind: 7, name: "MediaRef" },
                  "ref",
                  c.instance("MediaRef"),
                  (r) => d.instance("MediaRef", r),
                  V7(1),
                  (r, t, u) => ({ type: "ref", value: u })
                ),
                VideoRef: e.of(
                  { kind: 7, name: "VideoRef" },
                  "ref",
                  c.instance("VideoRef"),
                  (r) => d.instance("VideoRef", r),
                  V7(2),
                  (r, t, u) => ({ type: "ref", value: u })
                ),
                AudioRef: e.of(
                  { kind: 7, name: "AudioRef" },
                  "ref",
                  c.instance("AudioRef"),
                  (r) => d.instance("AudioRef", r),
                  V7(3),
                  (r, t, u) => ({ type: "ref", value: u })
                ),
                EmbedRef: e.of(
                  { kind: 7, name: "EmbedRef" },
                  "ref",
                  c.instance("EmbedRef"),
                  (r) => d.instance("EmbedRef", r),
                  V7(4),
                  (r, t, u) => ({ type: "ref", value: u })
                ),
                Fill: e.of(
                  { kind: 7, name: "Fill" },
                  "fill",
                  c.instance("Fill"),
                  (r) => d.instance("Fill", r),
                  (r, t, u) => u.value,
                  (r, t, u) => ({ type: "fill", value: u })
                ),
                Stroke: e.of(
                  { kind: 7, name: "Stroke" },
                  "stroke",
                  c.instance("Stroke"),
                  (r) => d.instance("Stroke", r),
                  (r, t, u) => u.value,
                  (r, t, u) => ({ type: "stroke", value: u })
                ),
                Richtext2: e.of(
                  { kind: 7, name: "Richtext2" },
                  "text2",
                  c.instance("Richtext2"),
                  (r) => d.instance("Richtext2", r),
                  (r, t, u) => u.value,
                  (r, t, u) => ({ type: "text2", value: u })
                ),
              },
              m = {
                [0]: (r) => f.validate(Myc(r.oL)),
                [1]: () => g,
                [2]: (r) => h.validate(Nyc(r.range)),
                [3]: (r) => k.validate(Nyc(r.range)),
                [4]: (r) =>
                  e
                    .of(
                      { kind: 4, values: r.values },
                      Oyc,
                      c.primitive,
                      (t) => t,
                      (t, u, v) => v.value,
                      (t, u, v) => {
                        a: switch (typeof v) {
                          case "string":
                            t = { type: "string", value: v };
                            break a;
                          case "boolean":
                            t = { type: "boolean", value: v };
                            break a;
                          case "number":
                            t = { type: "int32", value: v };
                            break a;
                          default:
                            throw new E(v);
                        }
                        return t;
                      }
                    )
                    .validate(Pyc(r.values)),
                [5]: (r) => {
                  const {
                    dataType: t,
                    z9: u,
                    O8: v,
                    decode: x,
                    encode: A,
                  } = b(r.itemType);
                  return e.of(
                    { kind: 5, itemType: t },
                    "list",
                    c.array(u),
                    (B) => d.array(B.map(v)),
                    (B, C, D) =>
                      D.value.toArray().map((I, J) => x(B, C.IO(J), I)),
                    (B, C, D) => ({
                      type: "list",
                      value: D.map((I, J) => A(B, C.IO(J), I)),
                    })
                  );
                },
                [6]: (r) => {
                  const {
                    dataType: t,
                    z9: u,
                    O8: v,
                    decode: x,
                    encode: A,
                  } = b(r.itemType);
                  return e.of(
                    { kind: 6, itemType: t },
                    "dict",
                    c.map(c.string, u),
                    (B) => d.map(Oc(B, v)),
                    (B, C, D) => Oc(D.value.Ck(), (I, J) => x(B, C.S2(J), I)),
                    (B, C, D) => ({
                      type: "dict",
                      value: Oc(D, (I, J) => A(B, C.S2(J), I)),
                    })
                  );
                },
                [7]: (r) => l[r.name],
                [8]: (r) => {
                  const { dataType: t, decode: u, encode: v } = b(r.itemType);
                  return e.of(
                    { kind: 8, itemType: t },
                    "list",
                    c.undefined,
                    () => {},
                    (x, A, B) =>
                      Oxc(
                        B.value,
                        (C) => v(x, A.IO("*"), C),
                        Qyc(u, x, A.IO("*"))
                      ),
                    (x, A, B) => ({
                      type: "list",
                      value: B.map((C, D) => v(x, A.IO(D), C)),
                    })
                  );
                },
                [9]: (r) => {
                  const { dataType: t, decode: u, encode: v } = b(r.itemType);
                  return e.of(
                    { kind: 9, itemType: t },
                    "dict",
                    c.undefined,
                    () => {},
                    (x, A, B) =>
                      Gyc(
                        B.value,
                        (C) => v(x, A.S2("*"), C),
                        Qyc(u, x, A.IO("*"))
                      ),
                    (x, A, B) => ({
                      type: "dict",
                      value: Oc(B, (C, D) => v(x, A.S2(D), C)),
                    })
                  );
                },
                [10]: (r) => {
                  const { decode: t, encode: u } = p.EYa(r.fields);
                  return e.of(
                    { kind: 10, fields: r.fields },
                    "dict",
                    c.undefined,
                    () => {},
                    t,
                    u
                  );
                },
                [11]: (r) => {
                  function t(I, J, K, M) {
                    K = K.get(M);
                    if (K == null)
                      throw I.error(
                        J,
                        `unknown case for discriminator value: ${M}`
                      );
                    return K;
                  }
                  const u = r.YRa;
                  r = r.bg;
                  var v = Object.keys(u);
                  w(v.length >= 1, "missing discriminator props");
                  w(v.length <= 1, "too many discriminator props: {}", v);
                  const x = v[0];
                  w(r.length >= 1, "discriminated union has no cases");
                  v = new Map();
                  for (const I of r) {
                    const J = I.fields[x].type.values,
                      K = b(I);
                    for (const M of J)
                      w(
                        !v.has(M),
                        "discriminator values are not unique across cases: {}",
                        M
                      ),
                        v.set(M, K);
                  }
                  const { decode: A, encode: B } = b({
                      kind: 4,
                      values: new Set(v.keys()),
                    }),
                    C = Oc(v, (I) => I.decode),
                    D = Oc(v, (I) => I.encode);
                  return e.of(
                    { kind: 11, YRa: u, bg: r },
                    "dict",
                    c.undefined,
                    () => {},
                    (I, J, K) => {
                      var M = U7(I, J, "k", K.value.get("k"));
                      K = U7(I, J, "v", K.value.get("v"));
                      Ryc(I, J, "dict", K);
                      M = A(I, J, M);
                      return t(I, J, C, M)(I, J, K);
                    },
                    (I, J, K) => {
                      const M = K[x],
                        P = t(I, J, D, M);
                      return {
                        type: "dict",
                        value: new Map([
                          ["k", B(I, J, M)],
                          ["v", P(I, J, K)],
                        ]),
                      };
                    }
                  );
                },
              },
              n = Symbol("$impl");
            class p {
              static EYa(r) {
                r = ae(r, (v) => q.of(v));
                const t = ae(r, (v) => v.PEb()),
                  u = Object.entries(r);
                return {
                  HN: new Map(u.map(([, v]) => v.KEb())),
                  QEb: (v) => {
                    const x = v[n];
                    return new Map(u.map(([, A]) => A.REb(x)));
                  },
                  decode: (v, x, A) => {
                    const B = Object.create(null, t);
                    Object.defineProperty(B, n, {
                      enumerable: !1,
                      writable: !1,
                      value: new p(v, x, A.value),
                    });
                    return B;
                  },
                  encode: (v, x, A) => {
                    const B = u.map(([C, D]) => D.encode(v, x, A[C]));
                    return { type: "dict", value: new Map(B.filter(__c.sb)) };
                  },
                };
              }
              VUa(r, t) {
                const u = U7(this.e, this.p, t, this.data.get(t));
                return Syc(this.vTa, r.decode, this.e, this.p.xJ(t), u);
              }
              PUa(r, t) {
                const u = this.data.get(t);
                if (u != null)
                  return Syc(this.vTa, r.decode, this.e, this.p.xJ(t), u);
              }
              zCb(r, t, u) {
                this.data.set(t, r.encode(this.e, this.p.xJ(t), u));
              }
              vCb(r, t, u) {
                u != null
                  ? this.data.set(t, r.encode(this.e, this.p.xJ(t), u))
                  : this.data.delete(t);
              }
              constructor(r, t, u) {
                this.e = r;
                this.p = t;
                this.data = u;
                this.vTa = new WeakMap();
              }
            }
            class q {
              static of(r) {
                return new q(r, b(r.type));
              }
              KEb() {
                const r = this.key,
                  t = this.Bb,
                  u = this.type;
                switch (t.fL) {
                  case 0:
                    return [r, u.z9];
                  case 1:
                    return [r, c.optional(u.z9)];
                  default:
                    throw new E(t.fL);
                }
              }
              REb(r) {
                const t = this.key,
                  u = this.Bb,
                  v = this.type;
                switch (u.fL) {
                  case 0:
                    return [t, () => v.O8(r.VUa(v, t))];
                  case 1:
                    return [
                      t,
                      () => {
                        const x = r.PUa(v, t);
                        return x != null ? v.O8(x) : void 0;
                      },
                    ];
                  default:
                    throw new E(u.fL);
                }
              }
              PEb() {
                const r = this.key,
                  t = this.Bb,
                  u = this.type;
                let v;
                switch (t.fL) {
                  case 0:
                    v = {
                      enumerable: !0,
                      get() {
                        return this[n].VUa(u, r);
                      },
                      set(x) {
                        this[n].zCb(u, r, x);
                      },
                    };
                    break;
                  case 1:
                    v = {
                      enumerable: !0,
                      get() {
                        return this[n].PUa(u, r);
                      },
                      set(x) {
                        this[n].vCb(u, r, x);
                      },
                    };
                    break;
                  default:
                    throw new E(t.fL);
                }
                switch (t.OEa) {
                  case 0:
                    v.set = void 0;
                    break;
                  case 1:
                    break;
                  default:
                    throw new E(t.OEa);
                }
                return v;
              }
              encode(r, t, u) {
                const v = this.key,
                  x = this.Bb,
                  A = this.type;
                switch (x.fL) {
                  case 0:
                    return [v, A.encode(r, t.xJ(v), U7(r, t, v, u))];
                  case 1:
                    return u != null ? [v, A.encode(r, t.xJ(v), u)] : void 0;
                  default:
                    throw new E(x.fL);
                }
              }
              constructor(r, t) {
                this.Bb = r;
                this.type = t;
                r = r.key;
                w(r > 0 && Number.isInteger(r));
                if (r <= 52)
                  r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"[
                    r - 1
                  ];
                else {
                  for (t = ""; r > 0; )
                    r--,
                      (t =
                        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"[
                          r % 52
                        ] + t),
                      (r = Math.floor(r / 52));
                  r = t;
                }
                this.key = r;
              }
            }
            return (r, t) => {
              const u = new Tyc(r),
                v = new Uyc(),
                { HN: x, QEb: A, decode: B, encode: C } = p.EYa(t);
              return {
                HN: x,
                decode: (D) => {
                  D = B(u, v, { type: "dict", value: D });
                  return { oDa: A(D), data: D };
                },
                encode: (D) => C(u, v, D).value,
              };
            };
          },
          Qyc = function (a, b, c) {
            const d = new WeakMap();
            return (e) => Syc(d, a, b, c, e);
          },
          Syc = function (a, b, c, d, e) {
            let f = a.get(e);
            f == null && ((f = b(c, d, e)), a.set(e, f));
            return f;
          },
          Iyc = function (a, b) {
            return (c, d, e) => {
              b(c, d, e);
              return a(c, d, e);
            };
          },
          Lyc = function (a, b) {
            return (c, d, e) => {
              e = a(c, d, e);
              b(c, d, e);
              return e;
            };
          },
          Kyc = function (a, b) {
            var c = Wyc();
            return (d, e, f) => {
              f = a(d, e, f);
              b(d, e, f);
              c(d, e, f);
              return f;
            };
          },
          Ryc = function (a, b, c, d) {
            if (d.type !== c)
              throw a.error(b, `type error: expected ${c}, was ${d.type}`);
          },
          Jyc = function (a) {
            return typeof a === "string"
              ? (b, c, d) => Ryc(b, c, a, d)
              : (b, c, d) => {
                  if (!a.has(d.type))
                    throw b.error(
                      c,
                      `type error: expected one of ${[...a].join(
                        " or "
                      )}, was ${d.type}`
                    );
                };
          },
          Wyc = function () {
            return (a, b, c) => {
              if (typeof c.value !== Xyc[c.type])
                throw a.error(
                  b,
                  `type error: expected ${c.type}, was ${typeof c.value}`
                );
            };
          },
          Pyc = function (a) {
            return (b, c, d) => {
              if (!a.has(d))
                throw b.error(
                  c,
                  `expected one of ${[...a].join(" or ")}, was ${d}`
                );
            };
          },
          Nyc = function (a) {
            if (a) {
              var b = a.min,
                c = a.max;
              w(b == null || c == null || b <= c);
              return (d, e, f) => {
                if (b != null && f < b)
                  throw d.error(e, `value below min ${b}: ${f}`);
                if (c != null && f > c)
                  throw d.error(e, `value above max ${b}: ${f}`);
              };
            }
          },
          Myc = function (a) {
            if (a)
              return (b, c, d) => {
                if (!a.test(d))
                  throw b.error(c, `value does not match regex ${a}: '${d}'`);
              };
          },
          V7 = function (a) {
            return (b, c, d) => {
              if (d.value.type !== a)
                throw b.error(
                  c,
                  `expected ${Yyc[a]} resource type, got ${Yyc[d.value.type]}`
                );
              return { ...d.value, type: a };
            };
          },
          azc = function () {
            return new Zyc({})
              .add((a, b) => ({
                FontRef: new a(
                  "FontRef",
                  { id: b.string, version: b.number },
                  (c) => ({ type: 0, id: c.id, version: c.version })
                ),
              }))
              .add((a, b) => ({
                MediaRef: new a(
                  "MediaRef",
                  { id: b.string, version: b.number },
                  (c) => ({ type: 1, id: c.id, version: c.version })
                ),
              }))
              .add((a, b) => ({
                VideoRef: new a("VideoRef", { id: b.string }, (c) => ({
                  type: 2,
                  id: c.id,
                  version: 0,
                })),
              }))
              .add((a, b) => ({
                AudioRef: new a("AudioRef", { id: b.string }, (c) => ({
                  type: 3,
                  id: c.id,
                  version: 0,
                })),
              }))
              .add((a, b) => ({
                EmbedRef: new a("EmbedRef", { id: b.string }, (c) => ({
                  type: 4,
                  id: c.id,
                  version: 0,
                })),
              }))
              .add((a, b) => ({
                Fill: new a("Fill", { color: b.string }, (c) =>
                  __c.tM.create({ ...__c.fD, color: c.color })
                ),
              }))
              .add((a, b) => ({
                Stroke: new a(
                  "Stroke",
                  {
                    color: b.string,
                    weight: b.number,
                    Rc: b.array(b.number),
                    Be: b.Jh,
                  },
                  (c) =>
                    __c.Dw.create({
                      ...__c.vR,
                      color: c.color,
                      weight: c.weight,
                      Rc: c.Rc.items,
                      Be: c.Be,
                    })
                ),
              }))
              .add((a, b) => ({
                Richtext2: new a(
                  "Richtext2",
                  {
                    Gnb: b.array(
                      b.Mc({ mb: b.string, attrs: b.map(b.string, b.string) })
                    ),
                  },
                  (c) => {
                    c = c.Gnb;
                    const d = __c.Ni.yb();
                    c.items.forEach((e) => {
                      const f = e.fields.mb;
                      d.attrs(__c.Bf(e.fields.attrs.items));
                      d.mb(f);
                    });
                    return __c.Ni.create(d.build());
                  }
                ),
              }))
              .add((a, b) => ({
                Path: new a(
                  "Path",
                  {
                    d: b.string,
                    fill: b.instance("Fill"),
                    stroke: b.union(b.instance("Stroke"), b.undefined),
                  },
                  (c) => {
                    const d = c.stroke,
                      e = c.fill;
                    c = __c.mQ.create({ ...__c.JR, d: c.d, fill: __c.fD });
                    Object.defineProperties(c, {
                      fill: { value: e.instance },
                      stroke: { value: $yc(d) },
                    });
                    return c;
                  }
                ),
              }))
              .add((a, b) => ({
                RectElement: new a(
                  "RectElement",
                  {
                    top: b.number,
                    left: b.number,
                    width: b.number,
                    height: b.number,
                    rotation: b.union(b.number, b.undefined),
                    fill: b.instance("Fill"),
                    S: b.union(b.array(b.number), b.undefined),
                    stroke: b.union(b.instance("Stroke"), b.undefined),
                  },
                  (c) => {
                    var d;
                    const e = c.stroke;
                    var f, g;
                    const h = __c.Oy.create({
                      ...__c.eD,
                      top: c.top,
                      left: c.left,
                      width: c.width,
                      height: c.height,
                      rotation:
                        (f = c.rotation) !== null && f !== void 0
                          ? f
                          : __c.eD.rotation,
                      fill: __c.fD,
                      S:
                        (g =
                          (d = c.S) === null || d === void 0
                            ? void 0
                            : d.items) !== null && g !== void 0
                          ? g
                          : __c.eD.S,
                    });
                    Object.defineProperties(h, {
                      fill: { value: c.fill.instance },
                      stroke: { value: $yc(e) },
                    });
                    return h;
                  }
                ),
              }))
              .add((a, b) => ({
                ShapeElement: new a(
                  "ShapeElement",
                  {
                    top: b.number,
                    left: b.number,
                    width: b.number,
                    height: b.number,
                    rotation: b.union(b.number, b.undefined),
                    va: b.union(b.number, b.undefined),
                    viewBox: b.Mc({
                      top: b.number,
                      left: b.number,
                      width: b.number,
                      height: b.number,
                    }),
                    fb: b.array(b.instance("Path")),
                  },
                  (c) => {
                    var d, e;
                    const f = __c.Py.create({
                      ...__c.IR,
                      top: c.top,
                      left: c.left,
                      width: c.width,
                      height: c.height,
                      rotation:
                        (d = c.rotation) !== null && d !== void 0
                          ? d
                          : __c.IR.rotation,
                      va: (e = c.va) !== null && e !== void 0 ? e : __c.IR.va,
                      fb: [],
                      viewBox: c.viewBox.fields,
                    });
                    Object.defineProperties(f, {
                      fb: {
                        value: new __c.L0(
                          c.fb.items.map((g) => W7(() => g.instance))
                        ),
                      },
                    });
                    return f;
                  }
                ),
              }));
          },
          $yc = function (a) {
            return (
              a && {
                ref: a.instance,
                set() {
                  throw Error(
                    "Replacing of stroke on a model unit is not yet supported"
                  );
                },
              }
            );
          },
          czc = function (a, b, c) {
            const d = __c.xh(b);
            __c.y(d.type !== "body", "Unexpected body context.");
            switch (d.type) {
              case "fixed-page":
                return { page: a.Tk.FUa(d), O: new bzc(b), Hf: c };
              case "concatenated-fixed-page":
                return { page: a.Tk.vUa(d), O: new bzc(b), Hf: c };
              case "responsive-page":
                return { page: a.Tk.WUa(d), O: new bzc(b), Hf: c };
              default:
                throw new E(d);
            }
          },
          dzc = function (a, b, c) {
            return ae(b, (d) => (...e) => {
              const {
                data: f,
                O: { width: g, height: h },
              } = d(...e);
              e = c.element.encode(f.element);
              const k = c.document.encode(f.document);
              return {
                Ic: { ...__c.Ryb, app: { id: a, version: 1 } },
                BNb: k,
                ke: e,
                Mh: { width: g, height: h },
              };
            });
          },
          fzc = function (a, b) {
            return class extends ezc {
              componentDidCatch(c) {
                a.error(c);
                this.setState({ hasError: !0 });
              }
              render() {
                return this.state.hasError
                  ? X7(__c.Ys, {
                      background: "criticalLow",
                      width: "full",
                      height: "full",
                      padding: "0.25u",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      role: "alert",
                      children: X7(__c.Vs, {
                        size: "xsmall",
                        alignment: "center",
                        children: __c.N("Q6XSow"),
                      }),
                    })
                  : X7(b, { ...this.props });
              }
              constructor(...c) {
                super(...c);
                this.state = { hasError: !1 };
              }
            };
          },
          mzc = function (a, b, c, d, e) {
            const f = (k) => ({ document: gzc(a, k), element: k.G.ke }),
              g = (k) => {
                let l = d.get(k);
                l == null && ((l = e ? e() : void 0), d.set(k, l));
                return l;
              },
              h = Pxc(b);
            switch (c.type) {
              case 0:
                const k = c.Ky;
                return typeof k === "object"
                  ? ((b = a.hZ.types),
                    (b = b.tU(
                      b.union(
                        b.instance("RectElement"),
                        b.instance("ShapeElement")
                      )
                    )),
                    hzc(
                      a,
                      f,
                      h,
                      b,
                      k,
                      (n) => new __c.K0(() => n().map((p) => p.instance))
                    ))
                  : {
                      type: 0,
                      Ky: (n, p) => {
                        const { document: q, element: r } = h.decode(f(n)).data;
                        p = czc(a.Pab, n, p);
                        return k({ document: q, element: r, local: g(n) }, p);
                      },
                    };
              case 1:
                const l = c.Component,
                  m = new izc();
                return {
                  type: 1,
                  aUb: (n) => {
                    if ((n = m.get(n)) && n.size !== 0)
                      return Array.from(n)
                        .map((p) => p.Jva())
                        .reduce(
                          (p, q) => ({
                            width: Math.max(p.width, q.width),
                            height: Math.max(p.height, q.height),
                          }),
                          { width: -Infinity, height: -Infinity }
                        );
                  },
                  mAb: (n, p) => {
                    m.add(n, p);
                    return () => m.remove(n, p);
                  },
                  Component: fzc(
                    a.L,
                    jzc(({ model: n, Hf: p, mOa: q }) => {
                      q = kzc(a.qm, q);
                      const [r] = lzc(() => {
                        const { document: t, element: u } = h.decode(f(n)).data,
                          v = g(n);
                        return { document: t, element: u, local: v };
                      });
                      p = czc(a.Pab, n, p);
                      return X7(l, { data: r, qm: q, Bi: p });
                    })
                  ),
                };
              default:
                throw new E(c);
            }
          },
          gzc = function (a, b) {
            a = a.nb.co.first(
              (d) =>
                d.app.id === b.G.Ic.app.id &&
                d.app.version === b.G.Ic.app.version
            );
            var c;
            return (c = a === null || a === void 0 ? void 0 : a.data) !==
              null && c !== void 0
              ? c
              : __c.BQ.create(new Map());
          },
          hzc = function (a, b, c, d, e, f) {
            const g = a.usa(a.hZ, c, d).compile(e);
            return { type: 0, Ky: (h) => ({ Ka: f(g(b(h))) }) };
          },
          ozc = function (a) {
            return { HN: a.HN, decode: nzc(a.decode), encode: a.encode };
          },
          nzc = function (a) {
            const b = new WeakMap();
            return (c) => {
              let d = b.get(c);
              d || ((d = a(c)), b.set(c, d));
              return d;
            };
          },
          Nxc = class {
            static D(a) {
              O(a, { q5: __c.J0 });
            }
            get q5() {
              const a = new Map();
              this.base.forEach((b) => a.set(this.Tf(b), b));
              return a;
            }
            ht(a) {
              return z(this.q5.get(a));
            }
            cX(a) {
              return a != null ? this.Tf(a) : void 0;
            }
            get empty() {
              return this.base.empty;
            }
            count() {
              return this.base.count();
            }
            toArray() {
              return this.base.toArray().map(this.Tf);
            }
            Ck() {
              return Oc(this.base.Ck(), this.Tf);
            }
            [__c.zbc]() {
              return this.toArray()[Symbol.iterator]();
            }
            first(a) {
              return this.cX(this.base.first(a && ((b) => a(this.Tf(b)))));
            }
            last(a) {
              return this.cX(this.base.last(a && ((b) => a(this.Tf(b)))));
            }
            next(a, b) {
              return this.cX(
                this.base.next(this.ht(a), b && ((c) => b(this.Tf(c))))
              );
            }
            previous(a, b) {
              return this.cX(
                this.base.previous(this.ht(a), b && ((c) => b(this.Tf(c))))
              );
            }
            Ae(a, b) {
              return this.base.Ae(this.ht(a), this.ht(b));
            }
            Nu(a) {
              return this.base.Nu(this.ht(a));
            }
            has(a) {
              return this.base.has(this.ht(a));
            }
            set(a, b) {
              return this.Tf(this.base.set(a, this.lG(b)));
            }
            replace(a, b) {
              return this.Tf(this.base.replace(this.ht(a), this.lG(b)));
            }
            append(a) {
              return this.Tf(this.base.append(this.lG(a)));
            }
            prepend(a) {
              return this.Tf(this.base.prepend(this.lG(a)));
            }
            QF(a, b) {
              return this.Tf(this.base.QF(a && this.ht(a), this.lG(b)));
            }
            insertBefore(a, b) {
              return this.Tf(
                this.base.insertBefore(a && this.ht(a), this.lG(b))
              );
            }
            oC(a, b) {
              return this.base.oC(a && this.ht(a), b.map(this.lG)).map(this.Tf);
            }
            delete(a) {
              this.base.delete(this.ht(a));
            }
            Py(a) {
              this.base.Py(a && ((b) => a(this.Tf(b))));
            }
            Wp(a, b) {
              this.base.Wp(a && this.ht(a), this.ht(b));
            }
            ar(a) {
              return new __c.AJ(this, a);
            }
            map(a) {
              return this.base.map((b, c) => a(this.Tf(b), c));
            }
            flatMap(a) {
              return this.base.flatMap((b, c) => a(this.Tf(b), c));
            }
            filter(a) {
              return this.base.filter((b, c) => a(this.Tf(b), c)).map(this.Tf);
            }
            forEach(a) {
              this.base.forEach((b, c) => a(this.Tf(b), c));
            }
            reduce(a, b) {
              return this.base.reduce((c, d) => a(c, this.Tf(d)), b);
            }
            some(a) {
              return this.base.some((b) => a(this.Tf(b)));
            }
            every(a) {
              return this.base.every((b) => a(this.Tf(b)));
            }
            constructor(a, b, c) {
              this.base = a;
              this.lG = b;
              this.Tf = c;
              Nxc.D(this);
            }
          },
          pzc = __webpack_require__(400770),
          qzc = pzc.comparer,
          W7 = pzc.computed,
          rzc = pzc.observable;
        var Y7 = __webpack_require__(206928).iB;
        var X7 = __webpack_require__(31968).jsx;
        var szc = __webpack_require__(845212),
          jzc = szc.memo,
          ezc = szc.PureComponent,
          lzc = szc.useState;
        var G7 = class {
            static of(a, b, c) {
              return new G7(a, b, c);
            }
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              this.Wia = a;
              this.resultType = b;
              this.apply = c;
            }
          },
          uzc = class {
            map(a) {
              return a(this);
            }
            constructor(a, b) {
              var c = tzc;
              this.Zeb = a;
              this.resultType = b;
              this.apply = c;
            }
          },
          Z7 = class {
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              this.Vyb = a;
              this.resultType = b;
              this.apply = c;
            }
          },
          wzc = class {
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              var d = vzc;
              this.keyType = a;
              this.valueType = b;
              this.resultType = c;
              this.apply = d;
            }
          },
          Txc = class {
            map(a) {
              return a(this);
            }
            constructor(a, b, c, d) {
              this.itemType = a;
              this.rfb = b;
              this.resultType = c;
              this.reduce = d;
            }
          };
        var Wxc = class {
          map(a) {
            return a(this);
          }
          constructor(a, b) {
            this.type = a;
            this.get = b;
          }
        };
        var xzc = class {},
          myc = class extends xzc {
            uqa(a) {
              return new myc(a(this.value));
            }
            iva(a) {
              return a(this.value);
            }
            constructor(a) {
              super();
              this.value = this.value = a;
            }
          },
          nyc = class extends xzc {
            uqa(a, b) {
              return new nyc(b(this.value));
            }
            iva(a, b) {
              return b(this.value);
            }
            constructor(a) {
              super();
              this.value = this.value = a;
            }
          };
        var Yxc = class {
            map(a) {
              return a(this);
            }
          },
          $7 = class extends Yxc {
            yxa(a) {
              return this === a || a.mFa((b) => this.v4(b));
            }
            CP() {
              throw Error(`${this} is not iterable`);
            }
            Dza(a) {
              var b;
              const c =
                (b = this.propTypes) !== null && b !== void 0
                  ? b
                  : (this.propTypes = this.bha());
              if (!c) throw Error(`${this} is not navigable"`);
              if (!c.hasOwnProperty(a))
                throw Error(`${this} has no navigable property "${a}"`);
              return c[a];
            }
            bha() {
              throw Error(`${this} is not navigable`);
            }
            rva(a) {
              a(this);
            }
            mFa(a) {
              return a(this);
            }
            constructor() {
              super();
              this.kind = "simple";
              this.propTypes = void 0;
            }
          },
          a8 = class extends $7 {
            v4(a) {
              return a instanceof a8 && this.name === a.name;
            }
            toString() {
              return this.name;
            }
            constructor(a) {
              super();
              this.name = a;
            }
          },
          yzc = class extends $7 {
            v4(a) {
              return a instanceof yzc && this.PE === a.PE;
            }
            toString() {
              return this.PE.name;
            }
            constructor(a) {
              super();
              this.PE = a;
            }
          },
          zzc = class extends $7 {
            v4(a) {
              return (
                a instanceof zzc && this.PE === a.PE && J7(this.arg, a.arg)
              );
            }
            toString() {
              return `${this.PE}<${this.arg}>`;
            }
            constructor(a, b) {
              super();
              this.PE = a;
              this.arg = b;
            }
          },
          Azc = class extends zzc {
            CP() {
              return this.arg;
            }
            bha() {
              const a = this.arg;
              return {
                size: P7.number,
                empty: P7.Jh,
                get first() {
                  return P7.optional(a);
                },
              };
            }
            constructor(a) {
              super("array", a);
            }
          },
          Bzc = class extends zzc {
            CP() {
              return this.arg;
            }
            bha() {
              const a = this.arg;
              return {
                size: P7.number,
                empty: P7.Jh,
                get first() {
                  return P7.optional(a);
                },
              };
            }
            constructor(a) {
              super("set", a);
            }
          },
          Czc = class extends $7 {
            v4(a) {
              return (
                a instanceof Czc &&
                J7(this.key, a.key) &&
                J7(this.value, a.value)
              );
            }
            toString() {
              return `map<${this.key}, ${this.value}>`;
            }
            constructor(a, b) {
              super();
              this.key = a;
              this.value = b;
            }
          },
          Dzc = class extends $7 {
            v4(a) {
              return a instanceof Dzc
                ? Object.entries(a.fields).every(
                    ([b, c]) =>
                      this.fields.hasOwnProperty(b) && J7(this.fields[b], c)
                  )
                : !1;
            }
            bha() {
              return this.fields;
            }
            toString() {
              const a = Object.entries(this.fields);
              return a.length
                ? `{ ${a.map(([b, c]) => `${b}: ${c}`).join(", ")} }`
                : "{}";
            }
            constructor(a) {
              super();
              this.fields = a;
            }
          },
          b8 = class extends Yxc {
            yxa(a) {
              return this === a || this.bg.every((b) => b.yxa(a));
            }
            CP() {
              return P7.union(...this.bg.map((a) => a.CP()));
            }
            Dza(a) {
              return P7.union(...this.bg.map((b) => b.Dza(a)));
            }
            rva(a) {
              this.bg.forEach((b) => b.rva(a));
            }
            mFa(a) {
              return this.bg.some((b) => b.mFa(a));
            }
            toString() {
              return this.bg.length
                ? this.bg.map((a) => a.toString()).join(" | ")
                : "never";
            }
            constructor(a) {
              super();
              this.bg = a;
              this.kind = "disjunction";
              w(a.length !== 1);
            }
          },
          Ezc = new b8([]),
          Fzc = new a8("string"),
          Gzc = new a8("number"),
          Hzc = new a8("boolean"),
          Izc = new a8("undefined"),
          Jzc = new b8([Fzc, Gzc, Hzc]),
          Kzc = class {
            get never() {
              return Ezc;
            }
            get string() {
              return Fzc;
            }
            get number() {
              return Gzc;
            }
            get Jh() {
              return Hzc;
            }
            get undefined() {
              return Izc;
            }
            get primitive() {
              return Jzc;
            }
            optional(a) {
              return P7.union(a, P7.undefined);
            }
            array(a) {
              return new Azc(a);
            }
            set(a) {
              return new Bzc(a);
            }
            tU(a) {
              return new b8([new Azc(a), new Bzc(a)]);
            }
            map(a, b) {
              return new Czc(a, b);
            }
            Mc(a) {
              return new Dzc({ ...a });
            }
            union(...a) {
              if (a.length === 0) return Ezc;
              if (a.length === 1) return a[0];
              const b = new Set();
              for (const d of a) Vxc(d).rva((e) => b.add(e));
              a = [...b];
              if (a.length === 0) return Ezc;
              if (a.length === 1) return a[0];
              if (a.length === 2) {
                const [d, e] = a;
                return J7(d, e) ? e : J7(e, d) ? d : new b8(a);
              }
              const c = new Set();
              for (const d of a)
                [...c].some((e) => J7(d, e)) ||
                  (c.forEach((e) => J7(e, d) && c.delete(e)), c.add(d));
              return c.size === 1 ? [...c][0] : new b8([...c]);
            }
            constructor() {
              this.optional = K7(this.optional);
              this.array = K7(this.array);
              this.set = K7(this.set);
              this.tU = K7(this.tU);
            }
          },
          Lzc = class extends Kzc {
            instance(a) {
              return new yzc(a);
            }
          },
          P7 = new Lzc(),
          Mzc = class extends Kzc {
            instance(a) {
              return new yzc(z(this.classes[a]));
            }
            constructor(a) {
              super();
              this.classes = a;
            }
          };
        var Nzc,
          Ozc,
          c8 = Symbol("value"),
          Pzc = class {
            get props() {
              var a;
              return (a = this.jeb) !== null && a !== void 0
                ? a
                : (this.jeb = this.Spa());
            }
          },
          Qzc = class {
            get size() {
              return this[c8].length;
            }
            get empty() {
              return this[c8].length === 0;
            }
            get first() {
              return this[c8][0];
            }
            constructor(a) {
              this[c8] = a;
            }
          };
        Nzc = Symbol.iterator;
        var Rzc = class extends Pzc {
            Spa() {
              return new Qzc(this.items);
            }
            map(a) {
              return this.items.map(a);
            }
            [Nzc]() {
              return this.items[Symbol.iterator]();
            }
            toString() {
              return this.items.length
                ? `[${Array.from(this.items, L7).join(", ")}]`
                : "[]";
            }
            constructor(a) {
              super();
              this.kind = "array";
              this.items = [...a];
            }
          },
          Szc = class {
            get size() {
              return this[c8].size;
            }
            get empty() {
              return this[c8].size === 0;
            }
            get first() {
              return this[c8][Symbol.iterator]().next().value;
            }
            constructor(a) {
              this[c8] = a;
            }
          };
        Ozc = Symbol.iterator;
        var Tzc = class extends Pzc {
            Spa() {
              return new Szc(this.items);
            }
            map(a) {
              return Array.from(this.items, a);
            }
            [Ozc]() {
              return this.items[Symbol.iterator]();
            }
            toString() {
              return this.items.size
                ? `Set [${Array.from(this.items, L7).join(", ")}]`
                : "Set []";
            }
            constructor(a) {
              super();
              this.kind = "set";
              this.items = new Set(a);
            }
          },
          Uzc = class {
            toString() {
              return this.items.size
                ? `Map {${Array.from(
                    this.items,
                    ([a, b]) => `[${L7(a)}]: ${L7(b)}`
                  ).join(", ")}}`
                : "Map {}";
            }
            constructor(a) {
              this.items = a;
              this.kind = "map";
            }
          },
          Vzc = class extends Pzc {
            Spa() {
              return this.fields;
            }
            toString() {
              const a = Object.entries(this.fields);
              return a.length
                ? `{ ${[...a].map(([b, c]) => `${b}: ${L7(c)}`).join(", ")} }`
                : "{}";
            }
            constructor(a) {
              super();
              this.fields = a;
              this.kind = "record";
            }
          },
          Wzc = class {
            toString() {
              return `[instance ${this.PE.name}]`;
            }
            constructor(a, b) {
              this.PE = a;
              this.instance = b;
              this.kind = "instance";
            }
          },
          Xzc = class {
            array(a) {
              return new Rzc(a);
            }
            arrayOf(...a) {
              return new Rzc(a);
            }
            set(a) {
              return new Tzc(a);
            }
            map(a) {
              return new Uzc(new Map(a));
            }
            Mc(a) {
              return new Vzc({ ...a });
            }
          },
          Yzc = class extends Xzc {
            instance(a, b) {
              return new Wzc(a, b);
            }
            stringify(a) {
              return L7(a);
            }
            constructor() {
              super();
              this.ah = ayc;
            }
          },
          T7 = new Yzc(),
          Zzc = class extends Xzc {
            instance(a, b) {
              a = z(this.classes[a]);
              return new Wzc(a, b);
            }
            constructor(a) {
              super();
              this.classes = a;
            }
          };
        var kyc = {
            [0]: Sxc(P7.number, P7.number, (a) => -a),
            [1]: Sxc(P7.string, P7.number, (a) => a.length),
            [2]: Sxc(P7.Jh, P7.Jh, (a) => !a),
            [3]: H7(P7.number, P7.number, P7.number, (a, b) => a + b),
            [4]: H7(P7.number, P7.number, P7.number, (a, b) => a - b),
            [5]: H7(P7.number, P7.number, P7.number, (a, b) => a * b),
            [6]: H7(P7.number, P7.number, P7.number, (a, b) => a / b),
            [7]: H7(P7.number, P7.number, P7.number, (a, b) => a % b),
            [8]: H7(P7.string, P7.string, P7.string, (a, b) => a + b),
            [9]: H7(P7.number, P7.number, P7.Jh, (a, b) => a === b),
            [10]: H7(P7.number, P7.number, P7.Jh, (a, b) => a !== b),
            [11]: H7(P7.number, P7.number, P7.Jh, (a, b) => a < b),
            [12]: H7(P7.number, P7.number, P7.Jh, (a, b) => a <= b),
            [13]: H7(P7.number, P7.number, P7.Jh, (a, b) => a > b),
            [14]: H7(P7.number, P7.number, P7.Jh, (a, b) => a >= b),
            [15]: H7(P7.Jh, P7.Jh, P7.Jh, (a, b) => a && b),
            [16]: H7(P7.Jh, P7.Jh, P7.Jh, (a, b) => a || b),
          },
          qyc = {
            [2]: new Z7(P7.number, P7.number, (a) =>
              a.reduce((b, c) => b + c, 0)
            ),
            [3]: new Z7(P7.number, P7.number, (a) =>
              a.reduce((b, c) => b * c, 1)
            ),
            [4]: new Z7(P7.number, P7.number, (a) => Math.max(...a)),
            [5]: new Z7(P7.number, P7.number, (a) => Math.min(...a)),
            [6]: new Z7(P7.string, P7.string, (a) => a.join("")),
          },
          $zc = (a) => T7.array(a),
          aAc = (a) => T7.set(a),
          oyc = {
            [0]: (a) => new Z7(a, P7.array(a), $zc),
            [1]: (a) => new Z7(a, P7.set(a), aAc),
          },
          vzc = (a) => T7.map(a),
          byc = { [0]: (a, b) => new wzc(a, b, P7.map(a, b)) },
          tzc = (a) => T7.Mc(a),
          tyc = { [0]: (a) => new uzc(a, P7.Mc(a)) },
          bAc = (a, b) => T7.array(b.map((c) => c())),
          cAc = (a, b) => T7.array(b.flatMap((c) => c().items)),
          dAc = (a, b) => T7.array(a.filter((c, d) => b[d]()).map((c) => c())),
          eAc = (a, b) => b.some((c) => c()),
          fAc = (a, b) => b.every((c) => c()),
          gAc = (a, b) => {
            var c;
            return (c = a.find((d, e) => b[e]())) === null || c === void 0
              ? void 0
              : c();
          },
          dyc = {
            [0]: (a, b) => b.map((c) => I7(a, c, P7.array(c), bAc)),
            [1]: (a, b) =>
              b.CP().map((c) => I7(a, P7.array(c), P7.array(c), cAc)),
            [2]: (a) => I7(a, P7.Jh, P7.array(a), dAc),
            [3]: (a) => I7(a, P7.Jh, P7.Jh, eAc),
            [4]: (a) => I7(a, P7.Jh, P7.Jh, fAc),
            [5]: (a) => I7(a, P7.Jh, P7.optional(a), gAc),
          };
        var N7 = class {
          define(a, b) {
            return new N7(new Map([[a, b]]), this);
          }
          resolve(a) {
            const b = this.defs.get(a);
            if (b) return b;
            if (this.parent) return this.parent.resolve(a);
            throw Error(`undefined symbol: "${a}"`);
          }
          constructor(a, b) {
            this.defs = a;
            this.parent = b;
          }
        };
        var iAc = (a, b, c) => {
            const d = M7.create(b.HN),
              e = new hAc(a);
            return {
              compile: (f) => {
                const g = hyc(e, d, f).as(c);
                return (h) => {
                  h = new N7(new Map(b.decode(h).oDa));
                  return g(h);
                };
              },
            };
          },
          M7 = class {
            static create(a) {
              return new M7(new N7(new Map(a)), new N7(new Map()));
            }
            constructor(a = new N7(new Map()), b = new N7(new Map())) {
              this.vars = a;
              this.d3 = b;
            }
          },
          hAc = class {
            constructor(a) {
              this.types = a;
            }
          },
          R7 = class {
            static of(a, b) {
              return new R7(a, b);
            }
            as(a) {
              if (!J7(this.type, a))
                throw Error(
                  `type ${this.type} does not match expected type: ${a}`
                );
              return this.evaluate;
            }
            computed() {
              const a = this.evaluate;
              return new R7(this.type, (b) => {
                const c = W7(a(b), { equals: T7.ah });
                return () => c.get();
              });
            }
            map(a) {
              return a(this.type, this.evaluate);
            }
            constructor(a, b) {
              this.type = a;
              this.evaluate = b;
            }
          },
          Eyc = class {
            as(a, b) {
              const c = this.Wia,
                d = this.resultType;
              if (a.length < c.length)
                throw Error(
                  `Target signature provides too few arguments. Expected ${c.length} or more, got ${a.length}.`
                );
              for (let e = 0; e < c.length; e++)
                if (!J7(a[e], c[e]))
                  throw Error(
                    `Types of parameter ${e} are incompatible.  Type ${a[e]} is not assignable to parameter type: ${c[e]}`
                  );
              if (!J7(d, b))
                throw Error(
                  `return type ${d} is not assignable to expected type: ${b}`
                );
              return this.evaluate;
            }
            map(a) {
              return a(this);
            }
            constructor(a, b, c) {
              this.Wia = a;
              this.resultType = b;
              this.evaluate = c;
            }
          };
        var Zyc = class {
            add(a) {
              a = a(jAc, this.types);
              return new Zyc({ ...this.classes, ...a });
            }
            resolve(a) {
              return this.classes[a];
            }
            evaluate(a) {
              const b = this.types;
              switch (a.kind) {
                case 0:
                  switch (a.name) {
                    case "string":
                      return b.string;
                    case "number":
                      return b.number;
                    case "boolean":
                      return b.Jh;
                    case "undefined":
                      return b.undefined;
                    default:
                      throw new E(a);
                  }
                case 1:
                  return b.instance(a.name);
                case 4:
                  switch (a.name) {
                    case "array":
                      return b.array(this.evaluate(a.jNa));
                    case "set":
                      return b.set(this.evaluate(a.jNa));
                    default:
                      throw new E(a);
                  }
                case 5:
                  switch (a.name) {
                    case "map":
                      const c = this.evaluate(a.jNa);
                      a = this.evaluate(a.oKb);
                      if (!J7(c, b.primitive))
                        throw Error(`key type is not a primitive: ${c}`);
                      return b.map(c, a);
                    default:
                      throw new E(a);
                  }
                case 3:
                  return b.union(...a.args.map((c) => this.evaluate(c)));
                case 2:
                  return b.Mc(ae(a.args, (c) => this.evaluate(c)));
                default:
                  throw new E(a);
              }
            }
            constructor(a) {
              this.classes = a;
              this.types = new Mzc(this.classes);
              this.values = new Zzc(this.classes);
            }
          },
          jAc = class {
            constructor(a, b, c) {
              this.name = a;
              this.create = c;
              this.Jvb = new G7([P7.Mc(b)], P7.instance(this), (d) =>
                T7.instance(this, c(d.fields))
              );
            }
          };
        var kAc;
        kAc = Symbol.iterator;
        var Fyc = class {
          static D(a) {
            O(a, { q5: W7 });
          }
          get q5() {
            const a = new Map();
            this.base.forEach((b) => a.set(this.Tf(b), b));
            return a;
          }
          ht(a) {
            return z(this.q5.get(a));
          }
          cX(a) {
            return a != null ? this.Tf(a) : void 0;
          }
          get size() {
            return this.base.size;
          }
          get(a) {
            a = this.base.get(a);
            return this.cX(a);
          }
          has(a) {
            return this.base.has(a);
          }
          forEach(a) {
            this.base.forEach((b, c) => a(this.Tf(b), c));
          }
          map(a) {
            return this.base.map((b, c) => a(this.Tf(b), c));
          }
          set(a, b) {
            return this.Tf(this.base.set(a, this.lG(b)));
          }
          every(a) {
            return this.base.every((b, c) => a(this.Tf(b), c));
          }
          delete(a) {
            this.base.delete(a);
          }
          entries() {
            return Hyc(this.base.entries(), ([a, b]) => [a, this.Tf(b)]);
          }
          keys() {
            return this.base.keys();
          }
          values() {
            return Hyc(this.base.values(), this.Tf);
          }
          [kAc]() {
            return this.Ck()[Symbol.iterator]();
          }
          Ck() {
            return Oc(this.base.Ck(), this.Tf);
          }
          constructor(a, b, c) {
            this.base = a;
            this.lG = b;
            this.Tf = c;
            Fyc.D(this);
          }
        };
        var d8 = class {
            xJ(a) {
              return new lAc(this, a);
            }
            S2(a) {
              return new mAc(this, a);
            }
            IO(a) {
              return new nAc(this, a);
            }
            toString() {
              var a;
              return (a = this.s) !== null && a !== void 0
                ? a
                : (this.s = this.r5());
            }
          },
          Uyc = class extends d8 {
            xJ(a) {
              return new oAc(a);
            }
            S2() {
              throw Error();
            }
            IO() {
              throw Error();
            }
            r5() {
              return "(global)";
            }
          },
          oAc = class extends d8 {
            r5() {
              return this.name;
            }
            constructor(a) {
              super();
              this.name = a;
            }
          },
          lAc = class extends d8 {
            r5() {
              return `${this.parent}.${this.name}`;
            }
            constructor(a, b) {
              super();
              this.parent = a;
              this.name = b;
            }
          },
          mAc = class extends d8 {
            r5() {
              return `${this.parent}["${this.key}"]`;
            }
            constructor(a, b) {
              super();
              this.parent = a;
              this.key = b;
            }
          },
          nAc = class extends d8 {
            r5() {
              return `${this.parent}[${this.index}]`;
            }
            constructor(a, b) {
              super();
              this.parent = a;
              this.index = b;
            }
          },
          Tyc = class {
            error(a, b) {
              return Error(
                `widget '${this.RGb}': schema error on key '${a}': ${b}`
              );
            }
            constructor(a) {
              this.RGb = a;
            }
          },
          Xyc = {
            string: "string",
            boolean: "boolean",
            double: "number",
            int32: "number",
            list: "object",
            dict: "object",
            ref: "object",
            fill: "object",
            stroke: "object",
            text2: "object",
          },
          Oyc = new Set(["string", "boolean", "int32"]),
          Yyc = {
            [0]: "font",
            [1]: "media",
            [2]: "video",
            [3]: "audio",
            [4]: "embed",
          };
        var qAc = class {
            constructor(a, b) {
              this.hka = a;
              w(
                b.ie === "fixed",
                "Responsive documents are not supported in widget rendering."
              );
              this.nb = __c.Ch(b);
              this.Tk = new pAc(this.hka, this.nb);
            }
          },
          bzc = class {
            get width() {
              var a;
              return this.container.type === "controlled-item"
                ? ((a = this.container.G.Mh) === null || a === void 0
                    ? void 0
                    : a.width) || 0
                : this.container.G.M;
            }
            get height() {
              var a;
              return this.container.type === "controlled-item"
                ? ((a = this.container.G.Mh) === null || a === void 0
                    ? void 0
                    : a.height) || 0
                : this.container.G.U;
            }
            constructor(a) {
              this.container = a;
            }
          },
          rAc = class {
            getIndex() {
              return this.FJ(this.page);
            }
            get id() {
              return this.page.G.id;
            }
            get title() {
              return this.page.G.title;
            }
            get anchor() {
              return this.page.G.anchor;
            }
            get Erb() {
              return this.page.G.Ef;
            }
            constructor(a, b) {
              this.page = a;
              this.FJ = b;
            }
          },
          sAc = class extends rAc {
            constructor(a, b, c) {
              super(a, b);
              this.page = a;
              this.container = c;
              this.type = "fixed";
            }
          },
          tAc = class extends rAc {
            constructor(a, b, c) {
              super(a, b);
              this.page = a;
              this.container = c;
              this.type = "concatenated-fixed";
            }
          },
          uAc = class extends rAc {
            constructor(a, b, c) {
              super(a, b);
              this.page = a;
              this.container = c;
              this.type = "responsive";
            }
          },
          vAc = class {
            get id() {
              var a;
              return (a = this.hka) === null || a === void 0 ? void 0 : a.id;
            }
            get extension() {
              var a;
              return (a = this.hka) === null || a === void 0
                ? void 0
                : a.extension;
            }
            get language() {
              return this.nb.G.language;
            }
            constructor(a, b) {
              this.hka = a;
              this.nb = b;
            }
          },
          pAc = class extends vAc {
            static D(a) {
              O(a, {
                Z: W7({ equals: qzc.shallow }),
                y_a: W7({ equals: qzc.shallow }),
              });
            }
            get Z() {
              return this.nb.G.Z.map((a) => this.Hob(this.nb.fe(a)));
            }
            get y_a() {
              return this.nb.G.Z.toArray();
            }
            constructor(a, b) {
              super(a, b);
              this.Vq = a;
              this.nb = b;
              this.type = (pAc.D(this), "fixed");
              this.FUa = Y7((c) => new sAc(c, this.FJ, this));
              this.vUa = Y7((c) => new tAc(c, this.FJ, this));
              this.WUa = Y7((c) => new uAc(c, this.FJ, this));
              this.Hob = Y7((c) => {
                switch (c.type) {
                  case "fixed-page":
                    return this.FUa(c);
                  case "concatenated-fixed-page":
                    return this.vUa(c);
                  case "responsive-page":
                    return this.WUa(c);
                  default:
                    throw new E(c);
                }
              });
              this.FJ = Y7((c) => {
                c = this.nb.G.Z.has(c.G) ? c.G : void 0;
                return c != null ? this.y_a.indexOf(c) : -1;
              });
            }
          };
        var wAc = class {
          Pqb(a, b, c) {
            const d = z(this.vDa.s7.get(a));
            w(d.element === b.element);
            w(!this.kQa.has(a));
            b = dzc(a, c, b);
            this.kQa.set(a, b);
            return b;
          }
          constructor(a) {
            this.vDa = a;
            this.kQa = new Map();
          }
        };
        var xAc = new Set(),
          yAc = { Ky: () => ({ Ka: __c.xbc }) },
          zAc = class {
            static D(a) {
              O(a, { Yja: rzc.shallow });
            }
            Vqb(a, b, { element: c, exports: d, Bsa: e }) {
              var f = z(this.vDa.s7.get(a));
              w(f.element === b.element);
              w(!this.Yja.has(a));
              f = new WeakMap();
              b = { element: mzc(this, b, c, f, e), exports: d, TW: f };
              this.Yja.set(a, b);
              xAc.has(a) || (__c.CQ.set(a, yAc), xAc.add(a));
              return { element: b.element, exports: b.exports };
            }
            LTa(a) {
              var b;
              return (b = this.Yja.get(a)) === null || b === void 0
                ? void 0
                : b.element;
            }
            constructor(a, b, c, d, e, f, g) {
              this.nb = a;
              this.vDa = b;
              this.hZ = c;
              this.usa = d;
              this.L = e;
              this.Pab = f;
              this.qm = g;
              this.Yja = (zAc.D(this), new Map());
            }
          },
          kzc = (a, b) => ({
            ...a,
            coa: (c) => X7(a.coa, { ...c, ngb: b || !1 }),
          }),
          izc = class {
            add(a, b) {
              let c = this.instances.get(a);
              c || ((c = new Set()), this.instances.set(a, c));
              c.add(b);
            }
            get(a) {
              return this.instances.get(a);
            }
            remove(a, b) {
              const c = this.instances.get(a);
              c && (c.delete(b), c.size === 0 && this.instances.delete(a));
            }
            constructor() {
              this.instances = new WeakMap();
            }
          };
        var AAc = class {
          static D(a) {
            O(a, { s7: rzc.shallow });
          }
          Wqb(a, b) {
            w(!this.s7.has(a));
            b = {
              document: ozc(this.gQa(a, b.document)),
              element: ozc(this.gQa(a, b.element)),
            };
            this.s7.set(a, b);
            return b;
          }
          constructor(a) {
            this.gQa = a;
            this.s7 = (AAc.D(this), new Map());
          }
        };
        __c.UXa = {
          fSb: function (a) {
            return { PGb: new wAc(a) };
          },
          brb: function (a) {
            var b = a.TJa;
            const c = a.SGb,
              d = a.Lsa,
              e = a.hZ,
              f = a.L,
              g = a.nb;
            a = new qAc(a.Vq, g);
            b = new zAc(g, b, e, d, f, a, c);
            return { X9: b, SH: b };
          },
          crb: function () {
            var a = { Xo: azc(), usa: iAc };
            const { Xo: b, usa: c } = a;
            a = new AAc(Vyc(b));
            return { UJa: a, TJa: a, Lsa: c, hZ: b };
          },
        };
      }.call(self, self._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/5be45e5427084068.js.map
