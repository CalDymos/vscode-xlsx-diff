(function () {
  "use strict";
  const ye = (e, t) => e === t,
    Se = Symbol("solid-track"),
    F = { equals: ye };
  let ne = ae;
  const N = 1,
    X = 2,
    se = { owned: null, cleanups: null, context: null, owner: null };
  var b = null;
  let Y = null,
    ve = null,
    p = null,
    _ = null,
    L = null,
    z = 0;
  function q(e, t) {
    const n = p,
      s = b,
      i = e.length === 0,
      r = t === void 0 ? s : t,
      o = i
        ? se
        : {
            owned: null,
            cleanups: null,
            context: r ? r.context : null,
            owner: r,
          },
      l = i ? e : () => e(() => I(() => G(o)));
    ((b = o), (p = null));
    try {
      return j(l, !0);
    } finally {
      ((p = n), (b = s));
    }
  }
  function ie(e, t) {
    t = t ? Object.assign({}, F, t) : F;
    const n = {
        value: e,
        observers: null,
        observerSlots: null,
        comparator: t.equals || void 0,
      },
      s = (i) => (typeof i == "function" && (i = i(n.value)), oe(n, i));
    return [re.bind(n), s];
  }
  function U(e, t, n) {
    const s = Z(e, t, !1, N);
    V(s);
  }
  function $e(e, t, n) {
    ne = xe;
    const s = Z(e, t, !1, N);
    ((s.user = !0), L ? L.push(s) : V(s));
  }
  function P(e, t, n) {
    n = n ? Object.assign({}, F, n) : F;
    const s = Z(e, t, !0, 0);
    return (
      (s.observers = null),
      (s.observerSlots = null),
      (s.comparator = n.equals || void 0),
      V(s),
      re.bind(s)
    );
  }
  function I(e) {
    if (p === null) return e();
    const t = p;
    p = null;
    try {
      return e();
    } finally {
      p = t;
    }
  }
  function Ce(e) {
    $e(() => I(e));
  }
  function le(e) {
    return (
      b === null ||
        (b.cleanups === null ? (b.cleanups = [e]) : b.cleanups.push(e)),
      e
    );
  }
  function re() {
    if (this.sources && this.state)
      if (this.state === N) V(this);
      else {
        const e = _;
        ((_ = null), j(() => K(this), !1), (_ = e));
      }
    if (p) {
      const e = this.observers ? this.observers.length : 0;
      (p.sources
        ? (p.sources.push(this), p.sourceSlots.push(e))
        : ((p.sources = [this]), (p.sourceSlots = [e])),
        this.observers
          ? (this.observers.push(p),
            this.observerSlots.push(p.sources.length - 1))
          : ((this.observers = [p]),
            (this.observerSlots = [p.sources.length - 1])));
    }
    return this.value;
  }
  function oe(e, t, n) {
    let s = e.value;
    return (
      (!e.comparator || !e.comparator(s, t)) &&
        ((e.value = t),
        e.observers &&
          e.observers.length &&
          j(() => {
            for (let i = 0; i < e.observers.length; i += 1) {
              const r = e.observers[i],
                o = Y && Y.running;
              (o && Y.disposed.has(r),
                (o ? !r.tState : !r.state) &&
                  (r.pure ? _.push(r) : L.push(r), r.observers && ue(r)),
                o || (r.state = N));
            }
            if (_.length > 1e6) throw ((_ = []), new Error());
          }, !1)),
      t
    );
  }
  function V(e) {
    if (!e.fn) return;
    G(e);
    const t = z;
    Ae(e, e.value, t);
  }
  function Ae(e, t, n) {
    let s;
    const i = b,
      r = p;
    p = b = e;
    try {
      s = e.fn(t);
    } catch (o) {
      return (
        e.pure &&
          ((e.state = N), e.owned && e.owned.forEach(G), (e.owned = null)),
        (e.updatedAt = n + 1),
        ce(o)
      );
    } finally {
      ((p = r), (b = i));
    }
    (!e.updatedAt || e.updatedAt <= n) &&
      (e.updatedAt != null && "observers" in e ? oe(e, s) : (e.value = s),
      (e.updatedAt = n));
  }
  function Z(e, t, n, s = N, i) {
    const r = {
      fn: e,
      state: s,
      updatedAt: null,
      owned: null,
      sources: null,
      sourceSlots: null,
      cleanups: null,
      value: t,
      owner: b,
      context: b ? b.context : null,
      pure: n,
    };
    return (
      b === null || (b !== se && (b.owned ? b.owned.push(r) : (b.owned = [r]))),
      r
    );
  }
  function H(e) {
    if (e.state === 0) return;
    if (e.state === X) return K(e);
    if (e.suspense && I(e.suspense.inFallback))
      return e.suspense.effects.push(e);
    const t = [e];
    for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < z);)
      e.state && t.push(e);
    for (let n = t.length - 1; n >= 0; n--)
      if (((e = t[n]), e.state === N)) V(e);
      else if (e.state === X) {
        const s = _;
        ((_ = null), j(() => K(e, t[0]), !1), (_ = s));
      }
  }
  function j(e, t) {
    if (_) return e();
    let n = !1;
    (t || (_ = []), L ? (n = !0) : (L = []), z++);
    try {
      const s = e();
      return (Ee(n), s);
    } catch (s) {
      (n || (L = null), (_ = null), ce(s));
    }
  }
  function Ee(e) {
    if ((_ && (ae(_), (_ = null)), e)) return;
    const t = L;
    ((L = null), t.length && j(() => ne(t), !1));
  }
  function ae(e) {
    for (let t = 0; t < e.length; t++) H(e[t]);
  }
  function xe(e) {
    let t,
      n = 0;
    for (t = 0; t < e.length; t++) {
      const s = e[t];
      s.user ? (e[n++] = s) : H(s);
    }
    for (t = 0; t < n; t++) H(e[t]);
  }
  function K(e, t) {
    e.state = 0;
    for (let n = 0; n < e.sources.length; n += 1) {
      const s = e.sources[n];
      if (s.sources) {
        const i = s.state;
        i === N
          ? s !== t && (!s.updatedAt || s.updatedAt < z) && H(s)
          : i === X && K(s, t);
      }
    }
  }
  function ue(e) {
    for (let t = 0; t < e.observers.length; t += 1) {
      const n = e.observers[t];
      n.state ||
        ((n.state = X), n.pure ? _.push(n) : L.push(n), n.observers && ue(n));
    }
  }
  function G(e) {
    let t;
    if (e.sources)
      for (; e.sources.length;) {
        const n = e.sources.pop(),
          s = e.sourceSlots.pop(),
          i = n.observers;
        if (i && i.length) {
          const r = i.pop(),
            o = n.observerSlots.pop();
          s < i.length &&
            ((r.sourceSlots[o] = s), (i[s] = r), (n.observerSlots[s] = o));
        }
      }
    if (e.tOwned) {
      for (t = e.tOwned.length - 1; t >= 0; t--) G(e.tOwned[t]);
      delete e.tOwned;
    }
    if (e.owned) {
      for (t = e.owned.length - 1; t >= 0; t--) G(e.owned[t]);
      e.owned = null;
    }
    if (e.cleanups) {
      for (t = e.cleanups.length - 1; t >= 0; t--) e.cleanups[t]();
      e.cleanups = null;
    }
    e.state = 0;
  }
  function Me(e) {
    return e instanceof Error
      ? e
      : new Error(typeof e == "string" ? e : "Unknown error", { cause: e });
  }
  function ce(e, t = b) {
    throw Me(e);
  }
  const Te = Symbol("fallback");
  function fe(e) {
    for (let t = 0; t < e.length; t++) e[t]();
  }
  function Le(e, t, n = {}) {
    let s = [],
      i = [],
      r = [],
      o = 0,
      l = t.length > 1 ? [] : null;
    return (
      le(() => fe(r)),
      () => {
        let c = e() || [],
          g = c.length,
          h,
          a;
        return (
          c[Se],
          I(() => {
            let f, E, T, R, O, x, C, A, S;
            if (g === 0)
              (o !== 0 &&
                (fe(r), (r = []), (s = []), (i = []), (o = 0), l && (l = [])),
                n.fallback &&
                  ((s = [Te]),
                  (i[0] = q((te) => ((r[0] = te), n.fallback()))),
                  (o = 1)));
            else if (o === 0) {
              for (i = new Array(g), a = 0; a < g; a++)
                ((s[a] = c[a]), (i[a] = q(y)));
              o = g;
            } else {
              for (
                T = new Array(g),
                  R = new Array(g),
                  l && (O = new Array(g)),
                  x = 0,
                  C = Math.min(o, g);
                x < C && s[x] === c[x];
                x++
              );
              for (
                C = o - 1, A = g - 1;
                C >= x && A >= x && s[C] === c[A];
                C--, A--
              )
                ((T[A] = i[C]), (R[A] = r[C]), l && (O[A] = l[C]));
              for (f = new Map(), E = new Array(A + 1), a = A; a >= x; a--)
                ((S = c[a]),
                  (h = f.get(S)),
                  (E[a] = h === void 0 ? -1 : h),
                  f.set(S, a));
              for (h = x; h <= C; h++)
                ((S = s[h]),
                  (a = f.get(S)),
                  a !== void 0 && a !== -1
                    ? ((T[a] = i[h]),
                      (R[a] = r[h]),
                      l && (O[a] = l[h]),
                      (a = E[a]),
                      f.set(S, a))
                    : r[h]());
              for (a = x; a < g; a++)
                a in T
                  ? ((i[a] = T[a]),
                    (r[a] = R[a]),
                    l && ((l[a] = O[a]), l[a](a)))
                  : (i[a] = q(y));
              ((i = i.slice(0, (o = g))), (s = c.slice(0)));
            }
            return i;
          })
        );
        function y(f) {
          if (((r[a] = f), l)) {
            const [E, T] = ie(a);
            return ((l[a] = T), t(c[a], E));
          }
          return t(c[a]);
        }
      }
    );
  }
  function $(e, t) {
    return I(() => e(t || {}));
  }
  const Ne = (e) => `Stale read from <${e}>.`;
  function de(e) {
    const t = "fallback" in e && { fallback: () => e.fallback };
    return P(Le(() => e.each, e.children, t || void 0));
  }
  function M(e) {
    const t = e.keyed,
      n = P(() => e.when, void 0, void 0),
      s = t ? n : P(n, void 0, { equals: (i, r) => !i == !r });
    return P(
      () => {
        const i = s();
        if (i) {
          const r = e.children;
          return typeof r == "function" && r.length > 0
            ? I(() =>
                r(
                  t
                    ? i
                    : () => {
                        if (!I(s)) throw Ne("Show");
                        return n();
                      },
                ),
              )
            : r;
        }
        return e.fallback;
      },
      void 0,
      void 0,
    );
  }
  const W = (e) => P(() => e());
  function ke(e, t, n) {
    let s = n.length,
      i = t.length,
      r = s,
      o = 0,
      l = 0,
      c = t[i - 1].nextSibling,
      g = null;
    for (; o < i || l < r;) {
      if (t[o] === n[l]) {
        (o++, l++);
        continue;
      }
      for (; t[i - 1] === n[r - 1];) (i--, r--);
      if (i === o) {
        const h = r < s ? (l ? n[l - 1].nextSibling : n[r - l]) : c;
        for (; l < r;) e.insertBefore(n[l++], h);
      } else if (r === l)
        for (; o < i;) ((!g || !g.has(t[o])) && t[o].remove(), o++);
      else if (t[o] === n[r - 1] && n[l] === t[i - 1]) {
        const h = t[--i].nextSibling;
        (e.insertBefore(n[l++], t[o++].nextSibling),
          e.insertBefore(n[--r], h),
          (t[i] = n[r]));
      } else {
        if (!g) {
          g = new Map();
          let a = l;
          for (; a < r;) g.set(n[a], a++);
        }
        const h = g.get(t[o]);
        if (h != null)
          if (l < h && h < r) {
            let a = o,
              y = 1,
              f;
            for (
              ;
              ++a < i && a < r && !((f = g.get(t[a])) == null || f !== h + y);
            )
              y++;
            if (y > h - l) {
              const E = t[o];
              for (; l < h;) e.insertBefore(n[l++], E);
            } else e.replaceChild(n[l++], t[o++]);
          } else o++;
        else t[o++].remove();
      }
    }
  }
  const ge = "_$DX_DELEGATE";
  function Ie(e, t, n, s = {}) {
    let i;
    return (
      q((r) => {
        ((i = r),
          t === document ? e() : u(t, e(), t.firstChild ? null : void 0, n));
      }, s.owner),
      () => {
        (i(), (t.textContent = ""));
      }
    );
  }
  function k(e, t, n, s) {
    let i;
    const r = () => {
        const l = document.createElement("template");
        return ((l.innerHTML = e), l.content.firstChild);
      },
      o = () => (i || (i = r())).cloneNode(!0);
    return ((o.cloneNode = o), o);
  }
  function Re(e, t = window.document) {
    const n = t[ge] || (t[ge] = new Set());
    for (let s = 0, i = e.length; s < i; s++) {
      const r = e[s];
      n.has(r) || (n.add(r), t.addEventListener(r, Be));
    }
  }
  function he(e, t, n) {
    n == null ? e.removeAttribute(t) : e.setAttribute(t, n);
  }
  function Oe(e, t) {
    t == null ? e.removeAttribute("class") : (e.className = t);
  }
  function u(e, t, n, s) {
    if ((n !== void 0 && !s && (s = []), typeof t != "function"))
      return Q(e, t, s, n);
    U((i) => Q(e, t(), i, n), s);
  }
  function Be(e) {
    let t = e.target;
    const n = `$$${e.type}`,
      s = e.target,
      i = e.currentTarget,
      r = (c) =>
        Object.defineProperty(e, "target", { configurable: !0, value: c }),
      o = () => {
        const c = t[n];
        if (c && !t.disabled) {
          const g = t[`${n}Data`];
          if ((g !== void 0 ? c.call(t, g, e) : c.call(t, e), e.cancelBubble))
            return;
        }
        return (
          t.host &&
            typeof t.host != "string" &&
            !t.host._$host &&
            t.contains(e.target) &&
            r(t.host),
          !0
        );
      },
      l = () => {
        for (; o() && (t = t._$host || t.parentNode || t.host););
      };
    if (
      (Object.defineProperty(e, "currentTarget", {
        configurable: !0,
        get() {
          return t || document;
        },
      }),
      e.composedPath)
    ) {
      const c = e.composedPath();
      r(c[0]);
      for (let g = 0; g < c.length - 2 && ((t = c[g]), !!o()); g++) {
        if (t._$host) {
          ((t = t._$host), l());
          break;
        }
        if (t.parentNode === i) break;
      }
    } else l();
    r(s);
  }
  function Q(e, t, n, s, i) {
    for (; typeof n == "function";) n = n();
    if (t === n) return n;
    const r = typeof t,
      o = s !== void 0;
    if (
      ((e = (o && n[0] && n[0].parentNode) || e),
      r === "string" || r === "number")
    ) {
      if (r === "number" && ((t = t.toString()), t === n)) return n;
      if (o) {
        let l = n[0];
        (l && l.nodeType === 3
          ? l.data !== t && (l.data = t)
          : (l = document.createTextNode(t)),
          (n = B(e, n, s, l)));
      } else
        n !== "" && typeof n == "string"
          ? (n = e.firstChild.data = t)
          : (n = e.textContent = t);
    } else if (t == null || r === "boolean") n = B(e, n, s);
    else {
      if (r === "function")
        return (
          U(() => {
            let l = t();
            for (; typeof l == "function";) l = l();
            n = Q(e, l, n, s);
          }),
          () => n
        );
      if (Array.isArray(t)) {
        const l = [],
          c = n && Array.isArray(n);
        if (ee(l, t, n, i)) return (U(() => (n = Q(e, l, n, s, !0))), () => n);
        if (l.length === 0) {
          if (((n = B(e, n, s)), o)) return n;
        } else
          c
            ? n.length === 0
              ? pe(e, l, s)
              : ke(e, n, l)
            : (n && B(e), pe(e, l));
        n = l;
      } else if (t.nodeType) {
        if (Array.isArray(n)) {
          if (o) return (n = B(e, n, s, t));
          B(e, n, null, t);
        } else
          n == null || n === "" || !e.firstChild
            ? e.appendChild(t)
            : e.replaceChild(t, e.firstChild);
        n = t;
      }
    }
    return n;
  }
  function ee(e, t, n, s) {
    let i = !1;
    for (let r = 0, o = t.length; r < o; r++) {
      let l = t[r],
        c = n && n[e.length],
        g;
      if (!(l == null || l === !0 || l === !1))
        if ((g = typeof l) == "object" && l.nodeType) e.push(l);
        else if (Array.isArray(l)) i = ee(e, l, c) || i;
        else if (g === "function")
          if (s) {
            for (; typeof l == "function";) l = l();
            i =
              ee(e, Array.isArray(l) ? l : [l], Array.isArray(c) ? c : [c]) ||
              i;
          } else (e.push(l), (i = !0));
        else {
          const h = String(l);
          c && c.nodeType === 3 && c.data === h
            ? e.push(c)
            : e.push(document.createTextNode(h));
        }
    }
    return i;
  }
  function pe(e, t, n = null) {
    for (let s = 0, i = t.length; s < i; s++) e.insertBefore(t[s], n);
  }
  function B(e, t, n, s) {
    if (n === void 0) return (e.textContent = "");
    const i = s || document.createTextNode("");
    if (t.length) {
      let r = !1;
      for (let o = t.length - 1; o >= 0; o--) {
        const l = t[o];
        if (i !== l) {
          const c = l.parentNode === e;
          !r && !o
            ? c
              ? e.replaceChild(i, l)
              : e.insertBefore(i, n)
            : c && l.remove();
        } else r = !0;
      }
    } else e.insertBefore(i, n);
    return [i];
  }
  const De = {
    en: {
      mergePanel: {
        loading: "Loading XLSX merge...",
        reload: "Reload",
        provider: "Provider",
        source: "Source",
        modified: "Modified",
        base: "Base",
        ours: "Ours",
        theirs: "Theirs",
        result: "Result",
        statusReady: "Ready",
        statusError: "Unavailable",
        unavailable: "Unavailable",
        failedToLoad: "Failed to load workbook data.",
        readOnly: "Read-only",
        size: "Size",
        sheets: "Sheets",
        cells: "Cells",
        noDetails: "No additional details are available for this source.",
      },
    },
  };
  function J(e) {
    return !!e && typeof e == "object";
  }
  function Ue() {
    return { type: "ready" };
  }
  function Pe(e) {
    if (!J(e) || e.view !== "merge" || typeof e.type != "string") return !1;
    switch (e.type) {
      case "session:status":
        return (
          J(e.status) &&
          (e.status.kind === "loading" || e.status.kind === "error") &&
          typeof e.status.message == "string"
        );
      case "session:init":
      case "session:update":
        return J(e.payload) && J(e.options);
      case "session:patch":
        return Array.isArray(e.patches);
      default:
        return !1;
    }
  }
  function Ve() {
    const e = globalThis.acquireVsCodeApi;
    return typeof e == "function" ? e() : { postMessage: () => {} };
  }
  function je(e) {
    return e.filter(Boolean).join(" ");
  }
  function Ge() {
    return {
      merge: { title: null, provider: null, sourceLabel: null, roles: [] },
    };
  }
  function Fe() {
    return { panel: { statusMessage: null } };
  }
  function Xe(e) {
    return {
      merge: {
        title: e.title,
        provider: e.provider,
        sourceLabel: e.sourceLabel,
        roles: e.roles,
      },
    };
  }
  function ze(e, t) {
    switch (t.kind) {
      case "document:merge":
        return {
          ...e,
          document: {
            merge: {
              ...e.document.merge,
              ...(t.title !== void 0 ? { title: t.title } : null),
              ...(t.provider !== void 0 ? { provider: t.provider } : null),
              ...(t.sourceLabel !== void 0
                ? { sourceLabel: t.sourceLabel }
                : null),
              ...(t.roles !== void 0 ? { roles: t.roles } : null),
            },
          },
        };
      case "ui:panel":
        return {
          ...e,
          ui: {
            panel: {
              statusMessage:
                t.statusMessage !== void 0
                  ? t.statusMessage
                  : e.ui.panel.statusMessage,
            },
          },
        };
    }
  }
  function qe() {
    return {
      initialized: !1,
      mode: "idle",
      document: Ge(),
      ui: Fe(),
      renderCount: 0,
    };
  }
  function He(e, t) {
    switch (t.type) {
      case "session:status":
        return {
          ...e,
          initialized: !0,
          mode: t.status.kind === "error" ? "error" : "loading",
          ui: { panel: { statusMessage: t.status.message } },
          renderCount: e.renderCount + 1,
        };
      case "session:init":
      case "session:update":
        return {
          initialized: !0,
          mode: "ready",
          document: Xe(t.payload),
          ui: { panel: { statusMessage: null } },
          renderCount: e.renderCount + 1,
        };
      case "session:patch":
        return {
          ...t.patches.reduce((s, i) => ze(s, i), e),
          initialized: !0,
          mode: "ready",
          renderCount: e.renderCount + 1,
        };
    }
  }
  var Ke = k('<section class="merge-state merge-state--loading">'),
    We = k('<section class="merge-state merge-state--error">'),
    Qe = k("<main class=merge-grid>"),
    Je = k(
      "<div class=merge-shell><header class=merge-toolbar><div class=merge-toolbar__meta><div class=merge-toolbar__title></div><div class=merge-toolbar__subtitle><span>: </span><span>: </span></div></div><button class=merge-button type=button>",
    ),
    Ye = k("<div class=merge-card__message>"),
    D = k("<div class=merge-card__fact><dt></dt><dd>"),
    Ze = k("<div class=merge-card__empty>"),
    et = k(
      "<article class=merge-card><div class=merge-card__header><div><div class=merge-card__title></div><div class=merge-card__filename></div></div><span></span></div><div class=merge-card__path></div><dl class=merge-card__facts><div class=merge-card__fact><dt></dt><dd>",
    );
  const me = Ve(),
    be = De.en.mergePanel;
  function tt() {
    const e = globalThis.__XLSX_MERGE_STRINGS__;
    return e && typeof e == "object" ? { ...be, ...e } : be;
  }
  const w = tt();
  function nt() {
    const [e, t] = ie(qe());
    return (
      Ce(() => {
        const n = (s) => {
          if (!Pe(s.data)) return;
          const i = s.data;
          t((r) => He(r, i));
        };
        (globalThis.addEventListener("message", n),
          me.postMessage(Ue()),
          le(() => {
            globalThis.removeEventListener("message", n);
          }));
      }),
      (() => {
        var n = Je(),
          s = n.firstChild,
          i = s.firstChild,
          r = i.firstChild,
          o = r.nextSibling,
          l = o.firstChild,
          c = l.firstChild,
          g = l.nextSibling,
          h = g.firstChild,
          a = i.nextSibling;
        return (
          u(r, () => e().document.merge.title ?? w.loading),
          u(l, () => w.provider, c),
          u(l, () => e().document.merge.provider ?? "-", null),
          u(g, () => w.source, h),
          u(g, () => e().document.merge.sourceLabel ?? "-", null),
          (a.$$click = () => me.postMessage({ type: "reload" })),
          u(a, () => w.reload),
          u(
            n,
            $(M, {
              get when() {
                return e().mode === "loading";
              },
              get children() {
                var y = Ke();
                return (u(y, () => e().ui.panel.statusMessage ?? w.loading), y);
              },
            }),
            null,
          ),
          u(
            n,
            $(M, {
              get when() {
                return e().mode === "error";
              },
              get children() {
                var y = We();
                return (
                  u(y, () => e().ui.panel.statusMessage ?? w.failedToLoad),
                  y
                );
              },
            }),
            null,
          ),
          u(
            n,
            $(M, {
              get when() {
                return e().mode === "ready";
              },
              get children() {
                var y = Qe();
                return (
                  u(
                    y,
                    $(de, {
                      get each() {
                        return e().document.merge.roles;
                      },
                      children: (f) =>
                        (() => {
                          var E = et(),
                            T = E.firstChild,
                            R = T.firstChild,
                            O = R.firstChild,
                            x = O.nextSibling,
                            C = R.nextSibling,
                            A = T.nextSibling,
                            S = A.nextSibling,
                            te = S.firstChild,
                            _e = te.firstChild,
                            st = _e.nextSibling;
                          return (
                            u(O, () => f.label),
                            u(x, () => f.fileName),
                            u(
                              C,
                              (() => {
                                var d = W(() => f.status === "ready");
                                return () =>
                                  d() ? w.statusReady : w.statusError;
                              })(),
                            ),
                            u(A, () => f.filePath),
                            u(
                              E,
                              $(M, {
                                get when() {
                                  return f.statusMessage;
                                },
                                get children() {
                                  var d = Ye();
                                  return (u(d, () => f.statusMessage), d);
                                },
                              }),
                              S,
                            ),
                            u(_e, () => w.readOnly),
                            u(
                              st,
                              (() => {
                                var d = W(() => !!f.isReadonly);
                                return () => (d() ? w.readOnly : "-");
                              })(),
                            ),
                            u(
                              S,
                              $(M, {
                                get when() {
                                  return f.sizeLabel;
                                },
                                get children() {
                                  var d = D(),
                                    m = d.firstChild,
                                    v = m.nextSibling;
                                  return (
                                    u(m, () => w.size),
                                    u(v, () => f.sizeLabel),
                                    d
                                  );
                                },
                              }),
                              null,
                            ),
                            u(
                              S,
                              $(M, {
                                get when() {
                                  return f.modifiedTimeLabel;
                                },
                                get children() {
                                  var d = D(),
                                    m = d.firstChild,
                                    v = m.nextSibling;
                                  return (
                                    u(m, () => w.modified),
                                    u(v, () => f.modifiedTimeLabel),
                                    d
                                  );
                                },
                              }),
                              null,
                            ),
                            u(
                              S,
                              $(M, {
                                get when() {
                                  return f.sheetCount !== null;
                                },
                                get children() {
                                  var d = D(),
                                    m = d.firstChild,
                                    v = m.nextSibling;
                                  return (
                                    u(m, () => w.sheets),
                                    u(v, () => f.sheetCount),
                                    d
                                  );
                                },
                              }),
                              null,
                            ),
                            u(
                              S,
                              $(M, {
                                get when() {
                                  return f.cellCount !== null;
                                },
                                get children() {
                                  var d = D(),
                                    m = d.firstChild,
                                    v = m.nextSibling;
                                  return (
                                    u(m, () => w.cells),
                                    u(v, () => f.cellCount),
                                    d
                                  );
                                },
                              }),
                              null,
                            ),
                            u(
                              S,
                              $(M, {
                                get when() {
                                  return (
                                    W(() => !!f.detailLabel)() && f.detailValue
                                  );
                                },
                                get children() {
                                  var d = D(),
                                    m = d.firstChild,
                                    v = m.nextSibling;
                                  return (
                                    u(m, () => f.detailLabel),
                                    u(v, () => f.detailValue),
                                    d
                                  );
                                },
                              }),
                              null,
                            ),
                            u(
                              S,
                              $(de, {
                                get each() {
                                  return f.detailFacts;
                                },
                                children: (d) =>
                                  (() => {
                                    var m = D(),
                                      v = m.firstChild,
                                      we = v.nextSibling;
                                    return (
                                      u(v, () => d.label),
                                      u(we, () => d.value),
                                      U(() => he(we, "title", d.titleValue)),
                                      m
                                    );
                                  })(),
                              }),
                              null,
                            ),
                            u(
                              E,
                              $(M, {
                                get when() {
                                  return (
                                    W(() => f.detailFacts.length === 0)() &&
                                    !(f.detailLabel && f.detailValue)
                                  );
                                },
                                get children() {
                                  var d = Ze();
                                  return (u(d, () => w.noDetails), d);
                                },
                              }),
                              null,
                            ),
                            U(
                              (d) => {
                                var m = je([
                                    "merge-badge",
                                    f.status === "ready"
                                      ? "merge-badge--ready"
                                      : "merge-badge--error",
                                  ]),
                                  v = f.filePath;
                                return (
                                  m !== d.e && Oe(C, (d.e = m)),
                                  v !== d.t && he(A, "title", (d.t = v)),
                                  d
                                );
                              },
                              { e: void 0, t: void 0 },
                            ),
                            E
                          );
                        })(),
                    }),
                  ),
                  y
                );
              },
            }),
            null,
          ),
          n
        );
      })()
    );
  }
  (Ie(() => $(nt, {}), document.getElementById("app")), Re(["click"]));
})();
