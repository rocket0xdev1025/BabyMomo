(self["webpackChunk_canva_web"] = self["webpackChunk_canva_web"] || []).push([
  [36455],
  {
    /***/ 894240: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(905716);
      __web_req__(744054);
      self._5f74ec40302898c5a55451c9fbd04240 =
        self._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var cI = __c.cI;
        var X = __c.X;
        var N0 = __c.N0;
        var G0 = __c.G0;
        var Oa = __c.Oa;
        var H = __c.H;
        var Da = __c.Da;
        var lsc,
          msc,
          osc,
          psc,
          rsc,
          tsc,
          vsc,
          usc,
          xsc,
          Asc,
          zsc,
          Csc,
          Fsc,
          Isc,
          Msc,
          Psc,
          Ssc,
          Ksc,
          Vsc,
          Xsc,
          Ysc,
          nsc;
        lsc = function (a, b) {
          const c = a.eX;
          if (c) return __c.Cn(a, b, () => c.Zq(b));
          __c.An(a, b);
          return Promise.reject(Error());
        };
        msc = async function (a, b) {
          b = b
            .filter((c) => !a.contains(c))
            .map(async (c) => {
              const d = await lsc(a.Nk, c);
              d && (await __c.Hn(a, c, d));
            });
          await Promise.all(b);
        };
        osc = async function (a, b, c) {
          ({ Z_: b } = await a.yqa.PQb({ nB: b, version: c, RRb: !0 }));
          c = await __c.Eh(a.Gw, { method: "GET", url: __c.z(b.content).url });
          c = JSON.parse(c.body);
          c = nsc.wa(c);
          await Promise.all([__c.Um(a.fonts, c.fonts), msc(a.images, c.media)]);
          b = {
            id: b.nB,
            version: b.version,
            element: __c.Wka(__c.TE, c.element),
          };
          a.gw.set(`${b.id}:${b.version}`, b);
          return b;
        };
        psc = async function (a, b, c) {
          return a.cka(b, c);
        };
        __c.P6 = function (a) {
          return { type: 1, Component: a };
        };
        __c.Q6 = function () {
          return (a) => a;
        };
        __c.R6 = function (...a) {
          return { kind: 11, YRa: { type: void 0 }, bg: a };
        };
        __c.S6 = function () {
          return (a) => a;
        };
        __c.T6 = function (a) {
          return () => ({ ...qsc, ...a });
        };
        rsc = function (a, b) {
          return { element: __c.P6(a), exports: b };
        };
        tsc = function (a) {
          a.Xd = setTimeout(() => {
            a.B3a(new ssc());
          }, 500);
        };
        vsc = async function (a, b) {
          const c = b.requestId,
            d = b.path;
          b = b.payload;
          const e = a.hY.get(d);
          if (e) {
            a.F5.e0.send({ type: "ack", requestId: c });
            var f = setInterval(
              () => a.F5.e0.send({ type: "ack", requestId: c }),
              9e3
            );
            try {
              var g = await e(b);
              clearInterval(f);
              a.F5.e0.send({ type: "response", requestId: c, payload: g });
            } catch (k) {
              clearInterval(f);
              g = "internal_error";
              b =
                "Something went wrong on our end, if this issue persists please contact us.";
              if (k instanceof U6) {
                var h = k;
                k.code === "internal_error"
                  ? a.L.Gb(k, {
                      Ke: "Internal error in comms handler",
                      tags: new Map([
                        ["type", "request"],
                        ["path", d],
                      ]),
                    })
                  : ((g = k.code), (b = k.Xzb));
              } else
                a.LAb
                  ? a.L.Gb(k, {
                      Ke: "Unexpected error type thrown from comms handler",
                      tags: new Map([
                        ["type", "request"],
                        ["path", d],
                      ]),
                    })
                  : a.Yjb.error(k);
              g = usc(a.F5, c, g, b);
              g.ok ||
                a.L.WN(g.error, {
                  Ke: "unable to send error response",
                  tags: new Map([
                    ["type", "request"],
                    ["path", d],
                  ]),
                });
            }
            if (h != null)
              for (const k of a.amb)
                try {
                  k(h);
                } catch (l) {
                  a.L.RH(l, { Ke: "Error executing errorObserver" });
                }
          } else
            (h = usc(
              a.F5,
              c,
              "internal_error",
              `No request handler configured for path: "${d}".`
            )),
              h.ok ||
                a.L.WN(h.error, {
                  Ke: "unable to send error response",
                  tags: new Map([
                    ["type", "request"],
                    ["path", d],
                  ]),
                });
        };
        usc = function (a, b, c, d) {
          return a.e0.send({
            type: "error",
            requestId: b,
            code: c,
            message: d,
          });
        };
        xsc = function ({ src: a, srcdoc: b, sandbox: c }) {
          if (b.length !== 0 || !c.contains("allow-same-origin")) return wsc;
          a = new URL(a).origin;
          return a === "null" ? wsc : { lJa: a, $4a: a };
        };
        Asc = async function (
          a,
          b,
          c,
          { addEventListener: d, removeEventListener: e } = window
        ) {
          const f = new ysc(6e4),
            g = xsc(c),
            h = c.contentWindow;
          if (!h)
            throw new U6({
              code: "internal_error",
              message: "contentWindow is missing from iFrame",
            });
          c = ({ data: k, source: l, origin: m }) => {
            var n;
            (k === null || k === void 0
              ? 0
              : (n = k.source) === null || n === void 0
              ? 0
              : n.startsWith("react-")) ||
              (m !== g.lJa
                ? zsc(m) ||
                  b.info("received message event from an unexpected origin", {
                    extra: new Map([
                      ["expected", g.lJa],
                      ["actual", m],
                    ]),
                  })
                : l !== h
                ? l !== window &&
                  b.info("source and content window do not match", {
                    extra: new Map([
                      [
                        "data.source",
                        k === null || k === void 0 ? void 0 : k.source,
                      ],
                    ]),
                  })
                : ((l = k
                    ? k.source
                      ? k.source !== "iframe"
                        ? Da("invalid source")
                        : (0, __c.Ba)()
                      : Da("'source' is missing in MessageEvent data object")
                    : Da("missing 'data' field in MessageEvent")),
                  l.ok
                    ? (h.postMessage({ source: "parent" }, g.$4a, [a]),
                      f.resolve(void 0))
                    : b.QH(l.error, {
                        extra: new Map([
                          [
                            "data.source",
                            k === null || k === void 0 ? void 0 : k.source,
                          ],
                        ]),
                      })));
          };
          d("message", c);
          try {
            await f.promise();
          } finally {
            e("message", c);
          }
        };
        zsc = function (a) {
          return Bsc.some((b) => a.endsWith(b));
        };
        Csc = function (a, b, c, d) {
          a.handle("SET_CONFIG", async (e) => {
            if (e === void 0)
              throw new U6({
                code: "internal_error",
                message: "SET_CONFIG: request cannot be undefined.",
              });
            e = b.wa(e);
            e = await c(e);
            if (d) return d.Fa(e);
          });
        };
        Fsc = async function (a, b) {
          a = await a.Bba.request("RENDER_EDIT_PANEL", Dsc.Fa(b));
          if (!a.ok)
            throw Error(
              `Encountered an error while sending ${"RENDER_EDIT_PANEL"} request: ${
                a.error
              }`
            );
          if (a.value == null)
            throw Error("RENDER_EDIT_PANEL: Result cannot be empty");
          return Esc.wa(a.value);
        };
        Isc = function (a, b) {
          Csc(a, Gsc, (c) => b.swa(c), Hsc);
        };
        Msc = async function (a, b) {
          a = await a.Bba.request("RENDER_ELEMENT", Jsc.Fa(b));
          a = Ksc(a, "RENDER_ELEMENT");
          return Lsc.wa(a);
        };
        Psc = async function (a, b) {
          a = await a.Bba.request("SET_CAPABILITY", Nsc.Fa(b));
          a = Ksc(a, "SET_CAPABILITY");
          return Osc.wa(a);
        };
        Ssc = function (a, b) {
          Csc(a, Qsc, (c) => b.swa(c), Rsc);
        };
        Ksc = function (a, b) {
          if (!a.ok)
            throw Error(
              `Encountered an error while sending ${b} request: ${a.error}`
            );
          if (a.value == null) throw Error(`${b}: Result cannot be empty`);
          return a.value;
        };
        Vsc = async function (a, b, c) {
          const { port1: d, port2: e } = new MessageChannel(),
            f = new Tsc(d, b);
          await Asc(e, b, a, window);
          a = new Usc(f);
          c && Ssc(f, c);
          return a;
        };
        Xsc = async function (a, b, c) {
          const { port1: d, port2: e } = new MessageChannel(),
            f = new Tsc(d, b);
          await Asc(e, b, a, window);
          a = new Wsc(f);
          Isc(f, c);
          return a;
        };
        Ysc = __c.fb(() => [7, "web-2"]);
        nsc = H(() => ({
          iq: __c.Pa("schema", 1, Ysc),
          element: __c.Na("element", 2, __c.qO),
          fonts: Oa("fonts", 3, __c.xm),
          media: Oa("media", 4, __c.RR),
        }));
        __c.um.prototype.cka = __c.ca(5, async function (a, b) {
          var c = this.gw.get(`${a}:${b}`);
          if (c) return c;
          const d = `${a}:${b}`;
          if ((c = this.pending.get(d))) return c;
          a = osc(this, a, b).finally(() => this.pending.delete(d));
          this.pending.set(d, a);
          return a;
        });
        __c.zc.prototype.WN = __c.ca(3, function (a, b) {
          this.console.error(...__c.yc(this, "critical", a, b));
        });
        __c.EH.prototype.WN = __c.ca(2, function (a, b) {
          this.su.WN(a, b);
          __c.CH(this, a, "critical", b);
        });
        var Zsc = __webpack_require__(400770),
          $sc = Zsc.action,
          atc = Zsc.observable,
          btc = Zsc.reaction;
        var ctc = __webpack_require__(31968).jsx;
        var dtc = __c.S6()(() => ({
            ZLb({ WT: a, nB: b }, c) {
              return {
                data: {
                  element: {
                    WT: a,
                    nB: b,
                    type: "instance",
                    domain: "brand",
                    version: 1,
                    Oo: void 0,
                  },
                  document: {},
                },
                O: c,
              };
            },
            bMb({ WT: a, nB: b, type: c }, d) {
              return {
                data: {
                  element: {
                    WT: a,
                    nB: b,
                    type: c,
                    domain: "document",
                    version: 1,
                    Oo: void 0,
                  },
                  document: {},
                },
                O: d,
              };
            },
          })),
          etc = class {
            static D(a) {
              __c.O(a, { gw: atc.shallow, j6a: $sc });
            }
            j6a(a) {
              this.gw.set(a.version, a);
            }
            async cka(a, b) {
              var c;
              const d = await ((c = this.dN) === null || c === void 0
                ? void 0
                : psc(c, a, b));
              d && this.j6a(d);
            }
            constructor(a) {
              this.dN = a;
              this.gw = (etc.D(this), new Map());
            }
          },
          ftc = ({ data: a, $_: b }) => {
            b = b.Rmb(a.WT);
            if (!b) throw Error(`Blueprint set ${a.WT} not found`);
            const c = b.gw.get(a.nB);
            if (!c)
              throw Error(
                `Blueprint ${a.nB} not found in blueprint set ${a.nB}`
              );
            return a.type === "source"
              ? { Ka: c.elements }
              : {
                  Ka: new __c.K0(() =>
                    c.elements.map((d) => {
                      d = __c.oG.snapshot(d);
                      return __c.oG.create({ ...d, locked: !0, kh: !0 });
                    })
                  ),
                };
          },
          gtc = ({ data: a, hj: b }) => {
            const c = a.nB,
              d = a.version;
            b.gw.has(d) || b.cka(c, d);
            return {
              Ka: new __c.K0(() => {
                var e = b.gw.get(d);
                return (e === null || e === void 0 ? 0 : e.element)
                  ? ((e = e.element),
                    __c.y(e.type === "group", "Expected group element"),
                    e.Ka.filter(__c.sb).map((f) =>
                      __c.oG.create({ ...f, locked: !0, kh: !0 })
                    ))
                  : [];
              }),
            };
          },
          htc = __c.Q6()(({ Nn: { $_: a, dN: b } }) => ({
            Bsa: () => new etc(b),
            element: {
              type: 0,
              Ky: ({ element: c, local: d }) =>
                c.domain === "brand"
                  ? gtc({ data: c, hj: d })
                  : ftc({ data: c, $_: a }),
            },
            exports: {},
          }));
        var qsc = Object.freeze({
          document: Object.freeze({}),
          element: Object.freeze({}),
        });
        var itc = __c.R6(
          G0({ type: N0(1, "anchoring"), value: (0, __c.P0)(2, 1, 2, 3) }),
          G0({ type: N0(1, "boolean"), value: (0, __c.S0)(2) }),
          G0({ type: N0(1, "block_alignment"), value: (0, __c.T0)(2) }),
          G0({ type: N0(1, "non-negative-double"), value: (0, __c.T0)(2) }),
          G0({ type: N0(1, "double"), value: (0, __c.T0)(2) }),
          G0({ type: N0(1, "string"), value: (0, __c.R0)(2) }),
          G0({ type: N0(1, "richtext2"), value: (0, __c.V0)(2, "Richtext2") }),
          G0({ type: N0(1, "text_anchor"), value: (0, __c.P0)(2, 1, 2, 3) }),
          G0({ type: N0(1, "text_effects"), value: (0, __c.R0)(2) }),
          G0({ type: N0(1, "text_flow"), value: (0, __c.R0)(2) }),
          G0({ type: N0(1, "image_fill"), value: (0, __c.V0)(2, "Fill") }),
          G0({ type: N0(1, "video_fill"), value: (0, __c.V0)(2, "Fill") })
        );
        var jtc = __c.T6({
          element: __c.I0({
            WT: (0, __c.O0)(1),
            nB: (0, __c.O0)(2),
            type: (0, __c.P0)(3, "source", "instance"),
            domain: (0, __c.P0)(4, "document", "brand"),
            version: (0, __c.Q0)(5, { min: 1 }),
            Oo: (0, __c.Kbc)(6, itc),
          }),
        });
        var ktc = __c.T6({
            element: __c.I0({
              XOa: (0, __c.V0)(1, "EmbedRef"),
              lhb: (0, __c.Cbc)(35),
              config: (0, __c.R0)(29),
            }),
          }),
          ltc = __c.S6()(() => ({
            aMb(a, b) {
              return {
                data: {
                  element: {
                    XOa: { type: 4, id: a, version: 0 },
                    lhb: b,
                    config: void 0,
                  },
                  document: {},
                },
                O: { width: 1366, height: 768 },
              };
            },
          }));
        var mtc = class {};
        var U6 = class extends Error {
          constructor(a) {
            a.code = a.code;
            const b = a.message.endsWith(".") ? "" : ".";
            super(`[${a.code}]:  ${a.message}${b}`.trim());
            this.code = a.code;
            this.name = "CanvaError";
            this.Xzb = a.message;
            Object.setPrototypeOf(this, U6.prototype);
          }
        };
        var ntc = class {
          constructor(a, b, c) {
            this.handler = a;
            this.port = b;
            this.L = c;
            this.send = (d) => {
              try {
                return this.port.postMessage(d), (0, __c.Ba)();
              } catch (e) {
                return this.L.Gb(e), Da(e);
              }
            };
            this.kxb = (d) => {
              this.L.Gb(d);
            };
            this.yAa = ({ data: d }) => {
              if (d)
                try {
                  this.handler.bAb(d);
                } catch (e) {
                  this.L.Gb(e);
                }
              else
                this.L.error(
                  new U6({
                    code: "internal_error",
                    message: "missing data in 'MessageEvent'",
                  })
                );
            };
            this.port.onmessage = this.yAa;
            this.port.onmessageerror = this.kxb;
          }
        };
        var ssc = class extends Error {
            constructor() {
              super("[internal_error] Comms promise timed out.");
            }
          },
          ysc = class {
            reset(a) {
              a && (this.timeoutMs = a);
              this.setTimeout();
            }
            resolve(a) {
              clearTimeout(this.Xd);
              this.VAb(a);
            }
            reject(a) {
              clearTimeout(this.Xd);
              this.B3a(a);
            }
            promise() {
              return this.p;
            }
            setTimeout() {
              clearTimeout(this.Xd);
              this.Xd = setTimeout(() => {
                tsc(this);
              }, Math.max(this.timeoutMs - 500, 500));
            }
            constructor(a) {
              this.timeoutMs = a;
              this.p = new Promise((b, c) => {
                this.VAb = b;
                this.B3a = c;
              });
              this.setTimeout();
            }
          };
        var otc = class {
          request(a, b) {
            const c = this.e2a,
              d = new ysc(5e3),
              e = this.NAb(),
              f = (async function () {
                c.set(e, { path: a, PAb: d });
                try {
                  const g = await d.promise();
                  return (0, __c.Ba)(g);
                } catch (g) {
                  return g instanceof ssc
                    ? Da(
                        new U6({
                          code: "internal_error",
                          message: `Comms promise timed out (${a}).`,
                        })
                      )
                    : Da(g);
                } finally {
                  c.delete(e);
                }
              })();
            b = this.send(e, a, b);
            b.ok ||
              (this.L.Gb(b.error, {
                Ke: "unable to send request",
                tags: new Map([
                  ["type", "request"],
                  ["path", a],
                ]),
              }),
              d.reject(b.error));
            return f;
          }
          constructor(a, b) {
            this.send = a;
            this.L = b;
            this.NAb = __c.vm;
            this.e2a = new Map();
          }
        };
        var ptc = class {
          handle(a, b) {
            if (this.hY.has(a))
              throw new U6({
                code: "internal_error",
                message: `Handler for '${a}' is already defined.`,
              });
            this.hY.set(a, b);
          }
          constructor(a, b) {
            var c = console;
            this.F5 = a;
            this.L = b;
            this.LAb = !0;
            this.Yjb = c;
            this.hY = new Map();
            this.amb = new Set();
          }
        };
        var Tsc = class {
            constructor(a, b) {
              this.request = (c, d) => this.client.request(c, d);
              this.handle = (c, d) => this.hY.handle(c, d);
              a = new qtc(
                (c) => {
                  switch (c.type) {
                    case "ack":
                    case "error":
                    case "response":
                      var d = this.client;
                      const e = c.requestId,
                        f = c.type,
                        { path: g, PAb: h } = d.e2a.get(e) || {};
                      if (h)
                        switch (f) {
                          case "response":
                            h.resolve(c.payload);
                            break;
                          case "ack":
                            h.reset(2e4);
                            break;
                          case "error":
                            d.L.x_({
                              level: "info",
                              category: "sandbox_comms",
                              message: "Error response received",
                              data: {
                                path:
                                  g !== null && g !== void 0 ? g : "unknown",
                              },
                            });
                            h.reject(
                              new U6({ code: c.code, message: c.message })
                            );
                            break;
                          default:
                            throw new __c.E(c);
                        }
                      else
                        f !== "ack" &&
                          d.L.error(
                            "request has already been handled and resolved or was not sent from this client",
                            {
                              tags: new Map([
                                ["type", f],
                                ["requestId", `${e}`],
                              ]),
                            }
                          );
                      break;
                    case "request":
                      vsc(this.hY, c);
                      break;
                    default:
                      throw new __c.E(c);
                  }
                },
                a,
                b.cg("bus")
              );
              this.client = new otc(a.qA, b.cg("client"));
              this.hY = new ptc(a, b.cg("requestHandler"));
            }
          },
          qtc = class {
            constructor(a, b, c) {
              this.efa = a;
              this.qA = (d, e, f) =>
                this.e0.send({
                  type: "request",
                  requestId: d,
                  path: e,
                  payload: f,
                });
              this.vxb = (d) => {
                switch (d.type) {
                  case "ack":
                    this.efa({ type: "ack", requestId: d.requestId });
                    break;
                  case "error":
                    this.efa({
                      type: "error",
                      requestId: d.requestId,
                      code: d.code,
                      message: d.message,
                    });
                    break;
                  case "response":
                    this.efa({
                      type: "response",
                      requestId: d.requestId,
                      payload: d.payload,
                    });
                    break;
                  case "request":
                    this.efa({
                      type: "request",
                      requestId: d.requestId,
                      path: d.path,
                      payload: d.payload,
                    });
                    break;
                  default:
                    throw new __c.E(d);
                }
              };
              this.e0 = new ntc({ bAb: this.vxb }, b, c);
            }
          };
        var wsc = { lJa: "null", $4a: "*" };
        var Bsc =
          "canva-dev.com canva-dev.cn canva-staging.com canva-staging.cn canva.com canva.cn canva-apps.com canva-apps.cn canva-apps-dev.com canva-apps-dev.cn canva-apps-staging.com canva-apps-staging.cn".split(
            " "
          );
        var Dsc = H(() => ({ config: __c.Y(1) }));
        var Esc = H(() => ({}));
        var Gsc = H(() => ({ config: X(1) }));
        var Hsc = H(() => ({}));
        var Wsc = class {
          constructor(a) {
            this.Bba = a;
          }
        };
        var Jsc = H(() => ({ config: __c.Y(1) }));
        var V6 = H(() => ({
          type: __c.F("A?", 1, "RECOLORABLE"),
          id: X(1),
          value: X(2),
        }));
        var rtc = H(() => ({ borderRadius: cI(1), borderWidth: cI(2) }));
        var stc = H(() => ({
          type: __c.F("A?", 2, "BORDERABLE"),
          id: X(1),
          value: __c.Na(2, rtc),
        }));
        var Lsc = H(() => ({
          config: X(1),
          width: cI(2),
          height: cI(3),
          aY: Oa(4, V6),
          Wfb: Oa(5, stc),
        }));
        var Nsc = __c.eb(
          () => ({ type: [1, V6, 2, stc] }),
          () => ({})
        );
        var Osc = H(() => ({ config: X(1), width: cI(2), height: cI(3) }));
        var Qsc = H(() => ({
          config: X(1),
          width: cI(2),
          height: cI(3),
          aY: Oa(4, V6),
          Wfb: Oa(5, stc),
        }));
        var Rsc = H(() => ({}));
        var Usc = class {
          constructor(a) {
            this.Bba = a;
          }
        };
        var ttc = class {
          async ev(a, b) {
            const c = await Xsc(a, this.L, {
                swa: (e) => {
                  var f;
                  (f = this.config.lda) === null || f === void 0 || f.WIa(e, b);
                  return new Hsc();
                },
              }),
              d = btc(
                () => b.config,
                async (e) => Fsc(c, { config: e })
              );
            this.Dg.set(a, d);
            await Fsc(c, { config: b.config });
          }
          LK(a) {
            var b;
            (b = this.Dg.get(a)) === null || b === void 0 || b();
            this.Dg.delete(a);
          }
          constructor(a, b) {
            this.config = a;
            this.L = b;
            this.Dg = new Map();
          }
        };
        var utc = class {
          async ev(a, b) {
            var c;
            const d = (g) => Psc(f, new V6(g)),
              e = this.config.lda;
            e &&
              (c = {
                swa: (g) => {
                  e.WIa(g, b, d);
                  return new Rsc();
                },
              });
            const f = await Vsc(a, this.L, c);
            c = btc(
              () => b.config,
              async (g) => {
                const h = await Msc(f, { config: g });
                h.config &&
                  h.config !== g &&
                  (e === null || e === void 0 || e.WIa(h, b, d));
              }
            );
            this.Dg.set(a, c);
            a = await Msc(f, { config: b.config });
            e === null || e === void 0 || e.WIa(a, b, d);
          }
          LK(a) {
            var b;
            (b = this.Dg.get(a)) === null || b === void 0 || b();
            this.Dg.delete(a);
          }
          constructor(a, b) {
            this.config = a;
            this.L = b;
            this.Dg = new Map();
          }
        };
        var vtc = __c.Q6()(({ C0: a }) => {
          a = a.L;
          const b = new mtc(),
            c = new utc(b, a);
          return rsc(
            ({ data: { element: d }, qm: { coa: e } }) =>
              ctc(e, {
                url: d.XOa.id,
                ev: (f) => c.ev(f, d),
                LK: (f) => c.LK(f),
              }),
            { config: b, ONb: new ttc(b, a) }
          );
        });
        __c.VXa = {
          eSb: function (a) {
            function b({ id: e, iq: f }, g) {
              return d.Pqb(e, f, g());
            }
            const c = a.Qab,
              d = a.PGb;
            return {
              RU: c.RU
                ? Promise.all([
                    c.RU,
                    __webpack_require__.me(270376).then(() => __c.wtc),
                    __webpack_require__.me(309241).then(() => __c.xtc),
                    __webpack_require__.me(726606).then(() => __c.ytc),
                    __webpack_require__.me(555219).then(() => __c.ztc),
                    __webpack_require__.me(756388).then(() => __c.Atc),
                    __webpack_require__.me(516583).then(() => __c.Btc),
                    __webpack_require__.me(93698).then(() => __c.Ctc),
                    __webpack_require__.me(295247).then(() => __c.Dtc),
                  ]).then(([e, f, g, h, k, l, m, n, p]) => ({
                    wca: b(e.wca, f.Am),
                    xca: b(e.xca, g.Am),
                    yca: b(e.yca, h.Am),
                    zca: b(e.zca, k.Am),
                    Aca: b(e.Aca, l.Am),
                    Bca: b(e.Bca, m.Am),
                    Cca: b(e.Cca, n.Am),
                    Dca: b(e.Dca, p.Am),
                  }))
                : void 0,
              scene: c.scene
                ? Promise.all([
                    c.scene,
                    __webpack_require__.me(416029).then(() => __c.Etc),
                  ]).then(([e, f]) => b(e, f.Am))
                : void 0,
              sba: b(c.sba, ltc),
              Z_: b(c.Z_, dtc),
              lX: c.lX
                ? Promise.all([
                    c.lX,
                    __webpack_require__.me(870165).then(() => __c.Ftc),
                  ]).then(([e, f]) => b(e, f.Am))
                : void 0,
            };
          },
          Zqb: function (a) {
            function b({ Nn: h, sv: k, Df: l, eZ: m = "default" }) {
              const n = k.id;
              k = k.iq;
              h = d.Vqb(
                n,
                k,
                l({
                  C0: { ...f, Ua: e.Iu(`widgets.rendering.clients.${m}`) },
                  Nn: h,
                })
              );
              return { id: n, iq: k, R3a: h, eZ: m };
            }
            const c = a.Qab,
              d = a.X9,
              e = a.Xf,
              f = a.C0,
              g = a.Nn;
            return {
              Z_: b({
                Nn: { $_: g.$_, dN: g.dN },
                sv: c.Z_,
                Df: htc,
                eZ: "blueprint",
              }),
              RU: c.RU
                ? Promise.all([
                    c.RU,
                    __webpack_require__.me(270376).then(() => __c.wtc),
                    __webpack_require__.me(309241).then(() => __c.xtc),
                    __webpack_require__.me(726606).then(() => __c.ytc),
                    __webpack_require__.me(555219).then(() => __c.ztc),
                    __webpack_require__.me(756388).then(() => __c.Atc),
                    __webpack_require__.me(516583).then(() => __c.Btc),
                    __webpack_require__.me(93698).then(() => __c.Ctc),
                    __webpack_require__.me(295247).then(() => __c.Dtc),
                  ]).then(([h, k, l, m, n, p, q, r, t]) => ({
                    wca: b({ Nn: void 0, sv: h.wca, Df: k.Df }),
                    xca: b({ Nn: void 0, sv: h.xca, Df: l.Df }),
                    yca: b({ Nn: void 0, sv: h.yca, Df: m.Df }),
                    zca: b({ Nn: void 0, sv: h.zca, Df: n.Df }),
                    Aca: b({ Nn: void 0, sv: h.Aca, Df: p.Df }),
                    Bca: b({ Nn: void 0, sv: h.Bca, Df: q.Df }),
                    Cca: b({ Nn: void 0, sv: h.Cca, Df: r.Df }),
                    Dca: b({ Nn: void 0, sv: h.Dca, Df: t.Df }),
                  }))
                : void 0,
              sba: b({ Nn: void 0, sv: c.sba, Df: vtc, eZ: "codelet" }),
              form: c.form
                ? Promise.all([
                    c.form,
                    __webpack_require__.me(313335).then(() => __c.Gtc),
                  ]).then(([h, k]) =>
                    b({
                      Nn: { xva: g.xva, iJ: g.iJ },
                      sv: h,
                      Df: k.Df,
                      eZ: "form",
                    })
                  )
                : void 0,
              lX: c.lX
                ? Promise.all([
                    c.lX,
                    __webpack_require__.me(870165).then(() => __c.Ftc),
                  ]).then(([h, k]) =>
                    b({ Nn: void 0, sv: h, Df: k.Df, eZ: "navigationMenu" })
                  )
                : void 0,
              scene: c.scene
                ? Promise.all([
                    c.scene,
                    __webpack_require__.me(416029).then(() => __c.Etc),
                    g.qxa ? g.qxa() : Promise.resolve(void 0),
                  ]).then(([h, k, l]) =>
                    b({ Nn: { VXb: l }, sv: h, Df: k.Df, eZ: "scene" })
                  )
                : void 0,
            };
          },
          $qb: function (a) {
            function b(e, f) {
              f = c.Wqb(e, f());
              return { id: e, iq: f };
            }
            const c = a.UJa,
              { LSa: d = __c.ln("c79472f0", !1) } = a;
            return {
              Z_: b("w:wnJF5T87v", jtc),
              RU: a.klb
                ? Promise.all([
                    __webpack_require__.me(270376).then(() => __c.wtc),
                    __webpack_require__.me(309241).then(() => __c.xtc),
                    __webpack_require__.me(726606).then(() => __c.ytc),
                    __webpack_require__.me(555219).then(() => __c.ztc),
                    __webpack_require__.me(756388).then(() => __c.Atc),
                    __webpack_require__.me(516583).then(() => __c.Btc),
                    __webpack_require__.me(93698).then(() => __c.Ctc),
                    __webpack_require__.me(295247).then(() => __c.Dtc),
                  ]).then(([e, f, g, h, k, l, m, n]) => ({
                    wca: b("w:cm9wgGptP", e.Sk),
                    xca: b("w:yLMS4dWnl", f.Sk),
                    yca: b("w:2flp30CGQ", g.Sk),
                    zca: b("w:1Nv6K6Dtv", h.Sk),
                    Aca: b("w:5Nv6K6Dtv", k.Sk),
                    Bca: b("w:6Nv6K6Dtv", l.Sk),
                    Cca: b("w:7Nv6K6Dtv", m.Sk),
                    Dca: b("w:8Nv6K6Dtv", n.Sk),
                  }))
                : void 0,
              sba: b("w:JR4G8hDDg", ktc),
              form: d
                ? __webpack_require__
                    .me(313335)
                    .then(() => __c.Gtc)
                    .then((e) => b("widget:form", e.Sk))
                : void 0,
              lX: a.Alb
                ? __webpack_require__
                    .me(870165)
                    .then(() => __c.Ftc)
                    .then((e) => b("w:K7mQ9xR3p", e.Sk))
                : void 0,
              scene: a.Glb
                ? __webpack_require__
                    .me(416029)
                    .then(() => __c.Etc)
                    .then((e) => b("w:2pbXJMtm1", e.Sk))
                : void 0,
            };
          },
        };
      }.call(self, self._5f74ec40302898c5a55451c9fbd04240));
    },
  },
]);
//# sourceMappingURL=sourcemaps/5a1bd9331f59e556.js.map
