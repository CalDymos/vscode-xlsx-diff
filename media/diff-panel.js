(function () {
  "use strict";
  const ri = (e, t) => e === t,
    li = Symbol("solid-track"),
    Kn = { equals: ri };
  let rr = cr;
  const Ct = 1,
    An = 2,
    lr = { owned: null, cleanups: null, context: null, owner: null };
  var Se = null;
  let xo = null,
    ii = null,
    Ne = null,
    Te = null,
    ht = null,
    Wn = 0;
  function Fn(e, t) {
    const n = Ne,
      r = Se,
      l = e.length === 0,
      s = t === void 0 ? r : t,
      a = l
        ? lr
        : {
            owned: null,
            cleanups: null,
            context: s ? s.context : null,
            owner: s,
          },
      c = l ? e : () => e(() => lt(() => ln(a)));
    ((Se = a), (Ne = null));
    try {
      return jt(c, !0);
    } finally {
      ((Ne = n), (Se = r));
    }
  }
  function z(e, t) {
    t = t ? Object.assign({}, Kn, t) : Kn;
    const n = {
        value: e,
        observers: null,
        observerSlots: null,
        comparator: t.equals || void 0,
      },
      r = (l) => (typeof l == "function" && (l = l(n.value)), ur(n, l));
    return [sr.bind(n), r];
  }
  function U(e, t, n) {
    const r = ko(e, t, !1, Ct);
    rn(r);
  }
  function we(e, t, n) {
    rr = ai;
    const r = ko(e, t, !1, Ct);
    ((r.user = !0), ht ? ht.push(r) : rn(r));
  }
  function S(e, t, n) {
    n = n ? Object.assign({}, Kn, n) : Kn;
    const r = ko(e, t, !0, 0);
    return (
      (r.observers = null),
      (r.observerSlots = null),
      (r.comparator = n.equals || void 0),
      rn(r),
      sr.bind(r)
    );
  }
  function si(e) {
    return jt(e, !1);
  }
  function lt(e) {
    if (Ne === null) return e();
    const t = Ne;
    Ne = null;
    try {
      return e();
    } finally {
      Ne = t;
    }
  }
  function ir(e) {
    we(() => lt(e));
  }
  function Hn(e) {
    return (
      Se === null ||
        (Se.cleanups === null ? (Se.cleanups = [e]) : Se.cleanups.push(e)),
      e
    );
  }
  function sr() {
    if (this.sources && this.state)
      if (this.state === Ct) rn(this);
      else {
        const e = Te;
        ((Te = null), jt(() => Bn(this), !1), (Te = e));
      }
    if (Ne) {
      const e = this.observers ? this.observers.length : 0;
      (Ne.sources
        ? (Ne.sources.push(this), Ne.sourceSlots.push(e))
        : ((Ne.sources = [this]), (Ne.sourceSlots = [e])),
        this.observers
          ? (this.observers.push(Ne),
            this.observerSlots.push(Ne.sources.length - 1))
          : ((this.observers = [Ne]),
            (this.observerSlots = [Ne.sources.length - 1])));
    }
    return this.value;
  }
  function ur(e, t, n) {
    let r = e.value;
    return (
      (!e.comparator || !e.comparator(r, t)) &&
        ((e.value = t),
        e.observers &&
          e.observers.length &&
          jt(() => {
            for (let l = 0; l < e.observers.length; l += 1) {
              const s = e.observers[l],
                a = xo && xo.running;
              (a && xo.disposed.has(s),
                (a ? !s.tState : !s.state) &&
                  (s.pure ? Te.push(s) : ht.push(s), s.observers && ar(s)),
                a || (s.state = Ct));
            }
            if (Te.length > 1e6) throw ((Te = []), new Error());
          }, !1)),
      t
    );
  }
  function rn(e) {
    if (!e.fn) return;
    ln(e);
    const t = Wn;
    ui(e, e.value, t);
  }
  function ui(e, t, n) {
    let r;
    const l = Se,
      s = Ne;
    Ne = Se = e;
    try {
      r = e.fn(t);
    } catch (a) {
      return (
        e.pure &&
          ((e.state = Ct), e.owned && e.owned.forEach(ln), (e.owned = null)),
        (e.updatedAt = n + 1),
        fr(a)
      );
    } finally {
      ((Ne = s), (Se = l));
    }
    (!e.updatedAt || e.updatedAt <= n) &&
      (e.updatedAt != null && "observers" in e ? ur(e, r) : (e.value = r),
      (e.updatedAt = n));
  }
  function ko(e, t, n, r = Ct, l) {
    const s = {
      fn: e,
      state: r,
      updatedAt: null,
      owned: null,
      sources: null,
      sourceSlots: null,
      cleanups: null,
      value: t,
      owner: Se,
      context: Se ? Se.context : null,
      pure: n,
    };
    return (
      Se === null ||
        (Se !== lr && (Se.owned ? Se.owned.push(s) : (Se.owned = [s]))),
      s
    );
  }
  function jn(e) {
    if (e.state === 0) return;
    if (e.state === An) return Bn(e);
    if (e.suspense && lt(e.suspense.inFallback))
      return e.suspense.effects.push(e);
    const t = [e];
    for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < Wn);)
      e.state && t.push(e);
    for (let n = t.length - 1; n >= 0; n--)
      if (((e = t[n]), e.state === Ct)) rn(e);
      else if (e.state === An) {
        const r = Te;
        ((Te = null), jt(() => Bn(e, t[0]), !1), (Te = r));
      }
  }
  function jt(e, t) {
    if (Te) return e();
    let n = !1;
    (t || (Te = []), ht ? (n = !0) : (ht = []), Wn++);
    try {
      const r = e();
      return (ci(n), r);
    } catch (r) {
      (n || (ht = null), (Te = null), fr(r));
    }
  }
  function ci(e) {
    if ((Te && (cr(Te), (Te = null)), e)) return;
    const t = ht;
    ((ht = null), t.length && jt(() => rr(t), !1));
  }
  function cr(e) {
    for (let t = 0; t < e.length; t++) jn(e[t]);
  }
  function ai(e) {
    let t,
      n = 0;
    for (t = 0; t < e.length; t++) {
      const r = e[t];
      r.user ? (e[n++] = r) : jn(r);
    }
    for (t = 0; t < n; t++) jn(e[t]);
  }
  function Bn(e, t) {
    e.state = 0;
    for (let n = 0; n < e.sources.length; n += 1) {
      const r = e.sources[n];
      if (r.sources) {
        const l = r.state;
        l === Ct
          ? r !== t && (!r.updatedAt || r.updatedAt < Wn) && jn(r)
          : l === An && Bn(r, t);
      }
    }
  }
  function ar(e) {
    for (let t = 0; t < e.observers.length; t += 1) {
      const n = e.observers[t];
      n.state ||
        ((n.state = An),
        n.pure ? Te.push(n) : ht.push(n),
        n.observers && ar(n));
    }
  }
  function ln(e) {
    let t;
    if (e.sources)
      for (; e.sources.length;) {
        const n = e.sources.pop(),
          r = e.sourceSlots.pop(),
          l = n.observers;
        if (l && l.length) {
          const s = l.pop(),
            a = n.observerSlots.pop();
          r < l.length &&
            ((s.sourceSlots[a] = r), (l[r] = s), (n.observerSlots[r] = a));
        }
      }
    if (e.tOwned) {
      for (t = e.tOwned.length - 1; t >= 0; t--) ln(e.tOwned[t]);
      delete e.tOwned;
    }
    if (e.owned) {
      for (t = e.owned.length - 1; t >= 0; t--) ln(e.owned[t]);
      e.owned = null;
    }
    if (e.cleanups) {
      for (t = e.cleanups.length - 1; t >= 0; t--) e.cleanups[t]();
      e.cleanups = null;
    }
    e.state = 0;
  }
  function fi(e) {
    return e instanceof Error
      ? e
      : new Error(typeof e == "string" ? e : "Unknown error", { cause: e });
  }
  function fr(e, t = Se) {
    throw fi(e);
  }
  const di = Symbol("fallback");
  function dr(e) {
    for (let t = 0; t < e.length; t++) e[t]();
  }
  function mi(e, t, n = {}) {
    let r = [],
      l = [],
      s = [],
      a = 0,
      c = t.length > 1 ? [] : null;
    return (
      Hn(() => dr(s)),
      () => {
        let h = e() || [],
          g = h.length,
          b,
          v;
        return (
          h[li],
          lt(() => {
            let re, I, G, K, Z, k, M, j, te;
            if (g === 0)
              (a !== 0 &&
                (dr(s), (s = []), (r = []), (l = []), (a = 0), c && (c = [])),
                n.fallback &&
                  ((r = [di]),
                  (l[0] = Fn((ce) => ((s[0] = ce), n.fallback()))),
                  (a = 1)));
            else if (a === 0) {
              for (l = new Array(g), v = 0; v < g; v++)
                ((r[v] = h[v]), (l[v] = Fn(y)));
              a = g;
            } else {
              for (
                G = new Array(g),
                  K = new Array(g),
                  c && (Z = new Array(g)),
                  k = 0,
                  M = Math.min(a, g);
                k < M && r[k] === h[k];
                k++
              );
              for (
                M = a - 1, j = g - 1;
                M >= k && j >= k && r[M] === h[j];
                M--, j--
              )
                ((G[j] = l[M]), (K[j] = s[M]), c && (Z[j] = c[M]));
              for (re = new Map(), I = new Array(j + 1), v = j; v >= k; v--)
                ((te = h[v]),
                  (b = re.get(te)),
                  (I[v] = b === void 0 ? -1 : b),
                  re.set(te, v));
              for (b = k; b <= M; b++)
                ((te = r[b]),
                  (v = re.get(te)),
                  v !== void 0 && v !== -1
                    ? ((G[v] = l[b]),
                      (K[v] = s[b]),
                      c && (Z[v] = c[b]),
                      (v = I[v]),
                      re.set(te, v))
                    : s[b]());
              for (v = k; v < g; v++)
                v in G
                  ? ((l[v] = G[v]),
                    (s[v] = K[v]),
                    c && ((c[v] = Z[v]), c[v](v)))
                  : (l[v] = Fn(y));
              ((l = l.slice(0, (a = g))), (r = h.slice(0)));
            }
            return l;
          })
        );
        function y(re) {
          if (((s[v] = re), c)) {
            const [I, G] = z(v);
            return ((c[v] = G), t(h[v], I));
          }
          return t(h[v]);
        }
      }
    );
  }
  function P(e, t) {
    return lt(() => e(t || {}));
  }
  const hi = (e) => `Stale read from <${e}>.`;
  function je(e) {
    const t = "fallback" in e && { fallback: () => e.fallback };
    return S(mi(() => e.each, e.children, t || void 0));
  }
  function ue(e) {
    const t = e.keyed,
      n = S(() => e.when, void 0, void 0),
      r = t ? n : S(n, void 0, { equals: (l, s) => !l == !s });
    return S(
      () => {
        const l = r();
        if (l) {
          const s = e.children;
          return typeof s == "function" && s.length > 0
            ? lt(() =>
                s(
                  t
                    ? l
                    : () => {
                        if (!lt(r)) throw hi("Show");
                        return n();
                      },
                ),
              )
            : s;
        }
        return e.fallback;
      },
      void 0,
      void 0,
    );
  }
  const Nt = (e) => S(() => e());
  function bi(e, t, n) {
    let r = n.length,
      l = t.length,
      s = r,
      a = 0,
      c = 0,
      h = t[l - 1].nextSibling,
      g = null;
    for (; a < l || c < s;) {
      if (t[a] === n[c]) {
        (a++, c++);
        continue;
      }
      for (; t[l - 1] === n[s - 1];) (l--, s--);
      if (l === a) {
        const b = s < r ? (c ? n[c - 1].nextSibling : n[s - c]) : h;
        for (; c < s;) e.insertBefore(n[c++], b);
      } else if (s === c)
        for (; a < l;) ((!g || !g.has(t[a])) && t[a].remove(), a++);
      else if (t[a] === n[s - 1] && n[c] === t[l - 1]) {
        const b = t[--l].nextSibling;
        (e.insertBefore(n[c++], t[a++].nextSibling),
          e.insertBefore(n[--s], b),
          (t[l] = n[s]));
      } else {
        if (!g) {
          g = new Map();
          let v = c;
          for (; v < s;) g.set(n[v], v++);
        }
        const b = g.get(t[a]);
        if (b != null)
          if (c < b && b < s) {
            let v = a,
              y = 1,
              re;
            for (
              ;
              ++v < l && v < s && !((re = g.get(t[v])) == null || re !== b + y);
            )
              y++;
            if (y > b - c) {
              const I = t[a];
              for (; c < b;) e.insertBefore(n[c++], I);
            } else e.replaceChild(n[c++], t[a++]);
          } else a++;
        else t[a++].remove();
      }
    }
  }
  const mr = "_$DX_DELEGATE";
  function gi(e, t, n, r = {}) {
    let l;
    return (
      Fn((s) => {
        ((l = s),
          t === document ? e() : p(t, e(), t.firstChild ? null : void 0, n));
      }, r.owner),
      () => {
        (l(), (t.textContent = ""));
      }
    );
  }
  function Y(e, t, n, r) {
    let l;
    const s = () => {
        const c = document.createElement("template");
        return ((c.innerHTML = e), c.content.firstChild);
      },
      a = () => (l || (l = s())).cloneNode(!0);
    return ((a.cloneNode = a), a);
  }
  function hr(e, t = window.document) {
    const n = t[mr] || (t[mr] = new Set());
    for (let r = 0, l = e.length; r < l; r++) {
      const s = e[r];
      n.has(s) || (n.add(s), t.addEventListener(s, wi));
    }
  }
  function L(e, t, n) {
    n == null ? e.removeAttribute(t) : e.setAttribute(t, n);
  }
  function ae(e, t) {
    t == null ? e.removeAttribute("class") : (e.className = t);
  }
  function zn(e, t, n) {
    if (!t) return n ? L(e, "style") : t;
    const r = e.style;
    if (typeof t == "string") return (r.cssText = t);
    (typeof n == "string" && (r.cssText = n = void 0),
      n || (n = {}),
      t || (t = {}));
    let l, s;
    for (s in n) (t[s] == null && r.removeProperty(s), delete n[s]);
    for (s in t) ((l = t[s]), l !== n[s] && (r.setProperty(s, l), (n[s] = l)));
    return n;
  }
  function be(e, t, n) {
    n != null ? e.style.setProperty(t, n) : e.style.removeProperty(t);
  }
  function We(e, t, n) {
    return lt(() => e(t, n));
  }
  function p(e, t, n, r) {
    if ((n !== void 0 && !r && (r = []), typeof t != "function"))
      return Un(e, t, r, n);
    U((l) => Un(e, t(), l, n), r);
  }
  function wi(e) {
    let t = e.target;
    const n = `$$${e.type}`,
      r = e.target,
      l = e.currentTarget,
      s = (h) =>
        Object.defineProperty(e, "target", { configurable: !0, value: h }),
      a = () => {
        const h = t[n];
        if (h && !t.disabled) {
          const g = t[`${n}Data`];
          if ((g !== void 0 ? h.call(t, g, e) : h.call(t, e), e.cancelBubble))
            return;
        }
        return (
          t.host &&
            typeof t.host != "string" &&
            !t.host._$host &&
            t.contains(e.target) &&
            s(t.host),
          !0
        );
      },
      c = () => {
        for (; a() && (t = t._$host || t.parentNode || t.host););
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
      const h = e.composedPath();
      s(h[0]);
      for (let g = 0; g < h.length - 2 && ((t = h[g]), !!a()); g++) {
        if (t._$host) {
          ((t = t._$host), c());
          break;
        }
        if (t.parentNode === l) break;
      }
    } else c();
    s(r);
  }
  function Un(e, t, n, r, l) {
    for (; typeof n == "function";) n = n();
    if (t === n) return n;
    const s = typeof t,
      a = r !== void 0;
    if (
      ((e = (a && n[0] && n[0].parentNode) || e),
      s === "string" || s === "number")
    ) {
      if (s === "number" && ((t = t.toString()), t === n)) return n;
      if (a) {
        let c = n[0];
        (c && c.nodeType === 3
          ? c.data !== t && (c.data = t)
          : (c = document.createTextNode(t)),
          (n = Bt(e, n, r, c)));
      } else
        n !== "" && typeof n == "string"
          ? (n = e.firstChild.data = t)
          : (n = e.textContent = t);
    } else if (t == null || s === "boolean") n = Bt(e, n, r);
    else {
      if (s === "function")
        return (
          U(() => {
            let c = t();
            for (; typeof c == "function";) c = c();
            n = Un(e, c, n, r);
          }),
          () => n
        );
      if (Array.isArray(t)) {
        const c = [],
          h = n && Array.isArray(n);
        if (Do(c, t, n, l)) return (U(() => (n = Un(e, c, n, r, !0))), () => n);
        if (c.length === 0) {
          if (((n = Bt(e, n, r)), a)) return n;
        } else
          h
            ? n.length === 0
              ? br(e, c, r)
              : bi(e, n, c)
            : (n && Bt(e), br(e, c));
        n = c;
      } else if (t.nodeType) {
        if (Array.isArray(n)) {
          if (a) return (n = Bt(e, n, r, t));
          Bt(e, n, null, t);
        } else
          n == null || n === "" || !e.firstChild
            ? e.appendChild(t)
            : e.replaceChild(t, e.firstChild);
        n = t;
      }
    }
    return n;
  }
  function Do(e, t, n, r) {
    let l = !1;
    for (let s = 0, a = t.length; s < a; s++) {
      let c = t[s],
        h = n && n[e.length],
        g;
      if (!(c == null || c === !0 || c === !1))
        if ((g = typeof c) == "object" && c.nodeType) e.push(c);
        else if (Array.isArray(c)) l = Do(e, c, h) || l;
        else if (g === "function")
          if (r) {
            for (; typeof c == "function";) c = c();
            l =
              Do(e, Array.isArray(c) ? c : [c], Array.isArray(h) ? h : [h]) ||
              l;
          } else (e.push(c), (l = !0));
        else {
          const b = String(c);
          h && h.nodeType === 3 && h.data === b
            ? e.push(h)
            : e.push(document.createTextNode(b));
        }
    }
    return l;
  }
  function br(e, t, n = null) {
    for (let r = 0, l = t.length; r < l; r++) e.insertBefore(t[r], n);
  }
  function Bt(e, t, n, r) {
    if (n === void 0) return (e.textContent = "");
    const l = r || document.createTextNode("");
    if (t.length) {
      let s = !1;
      for (let a = t.length - 1; a >= 0; a--) {
        const c = t[a];
        if (l !== c) {
          const h = c.parentNode === e;
          !s && !a
            ? h
              ? e.replaceChild(l, c)
              : e.insertBefore(l, n)
            : h && c.remove();
        } else s = !0;
      }
    } else e.insertBefore(l, n);
    return [l];
  }
  const gr = 200;
  function wr(e, t) {
    return `${e}:${t}`;
  }
  function vi(e, t = void 0) {
    return t
      ? e.replace(/\{(\w+)\}/g, (n, r) =>
          Object.prototype.hasOwnProperty.call(t, r) ? String(t[r]) : n,
        )
      : e;
  }
  const Ci = {
      en: {
        diffPanel: {
          close: "Close",
          sameRows: "Same Rows",
          sheets: "Sheets",
          moreSheets: "More",
          workbookStructure: "Workbook Structure",
          structure: "Structure",
          sheetAdded: "Sheet Added",
          sheetRemoved: "Sheet Removed",
          sheetRenamed: "Sheet Renamed",
          mergedRanges: "Merged Ranges",
          freezePanes: "Freeze Panes",
          sheetVisibility: "Visibility",
          sheetOrder: "Sheet Order",
          rows: "Rows",
          filter: "Filter",
          visibleRows: "Visible Rows",
          acceptLeft: "Accept Left",
          acceptRight: "Accept Right",
          undo: "Undo",
          redo: "Redo",
          none: "-",
          modified: "Modified",
          noRows: "No rows are available in this sheet.",
        },
      },
    },
    zt = 120,
    vr = 40,
    Cr = 1024,
    Ut = 7,
    Ni = "0123456789";
  function pi(e, t) {
    const n = Math.max(1, Math.floor(t));
    return Math.trunc(((256 * e + Math.trunc(128 / n)) / 256) * n);
  }
  function Ri(
    e,
    {
      maximumDigitWidth: t = Ut,
      fallbackPixelWidth: n = zt,
      minPixelWidth: r = vr,
      maxPixelWidth: l = Cr,
    } = {},
  ) {
    const s = e == null ? n : pi(e, t);
    return Math.max(r, Math.min(l, Math.round(s)));
  }
  function yi({
    columnWidths: e,
    totalColumnCount: t = e.length,
    maximumDigitWidth: n = Ut,
    fallbackPixelWidth: r = zt,
    minPixelWidth: l = vr,
    maxPixelWidth: s = Cr,
  }) {
    const a = e.map((y) =>
        Ri(y, {
          maximumDigitWidth: n,
          fallbackPixelWidth: r,
          minPixelWidth: l,
          maxPixelWidth: s,
        }),
      ),
      c = [0];
    for (const y of a) c.push(c[c.length - 1] + y);
    const h = a.length,
      g = c[h] ?? 0,
      b = Math.max(t, h),
      v = g + Math.max(0, b - h) * r;
    return {
      pixelWidths: a,
      prefixOffsets: c,
      actualColumnCount: h,
      totalColumnCount: b,
      fallbackPixelWidth: r,
      actualColumnsWidth: g,
      totalWidth: v,
    };
  }
  function $o(e, t) {
    const n = Math.max(0, Math.min(t, e.totalColumnCount));
    return n <= e.actualColumnCount
      ? (e.prefixOffsets[n] ?? e.actualColumnsWidth)
      : e.actualColumnsWidth + (n - e.actualColumnCount) * e.fallbackPixelWidth;
  }
  function Si(e, t) {
    return $o(e, t - 1);
  }
  function sn(e, t) {
    return t < 1 || t > e.totalColumnCount
      ? e.fallbackPixelWidth
      : t <= e.actualColumnCount
        ? (e.pixelWidths[t - 1] ?? e.fallbackPixelWidth)
        : e.fallbackPixelWidth;
  }
  function Nr(e, t) {
    if (e.totalColumnCount <= 0) return 0;
    const n = Math.max(0, Math.min(t, Math.max(0, e.totalWidth - 1)));
    if (n >= e.actualColumnsWidth)
      return Math.min(
        e.totalColumnCount - 1,
        e.actualColumnCount +
          Math.floor((n - e.actualColumnsWidth) / e.fallbackPixelWidth),
      );
    let r = 0,
      l = e.actualColumnCount;
    for (; r < l;) {
      const s = Math.floor((r + l + 1) / 2);
      (e.prefixOffsets[s] ?? e.actualColumnsWidth) <= n ? (r = s) : (l = s - 1);
    }
    return Math.min(e.totalColumnCount - 1, r);
  }
  function xi(e, t, n, r) {
    if (e.totalColumnCount <= 0)
      return {
        startIndex: 0,
        endIndex: 0,
        leadingSpacerWidth: 0,
        trailingSpacerWidth: 0,
      };
    const l = Math.max(0, t),
      s = Math.max(n, sn(e, Math.min(e.totalColumnCount, 1))),
      a = Nr(e, l),
      c = Nr(e, Math.max(l, l + s - 1)),
      h = Math.max(0, a - r),
      g = Math.min(e.totalColumnCount, c + r + 1);
    return {
      startIndex: h,
      endIndex: g,
      leadingSpacerWidth: $o(e, h),
      trailingSpacerWidth: Math.max(0, e.totalWidth - $o(e, g)),
    };
  }
  function ki(e) {
    const t = globalThis;
    if (!t.window) return null;
    const n = e ?? t.document?.body ?? t.document?.documentElement ?? null;
    if (!n) return null;
    const r = t.window.getComputedStyle(n);
    return r.font || `${r.fontWeight} ${r.fontSize} ${r.fontFamily}`;
  }
  let Gt;
  function Di() {
    if (Gt !== void 0) return Gt;
    const e = globalThis;
    return e.document
      ? ((Gt = e.document.createElement("canvas").getContext("2d")), Gt)
      : ((Gt = null), Gt);
  }
  function $i(e) {
    const t = Di();
    if (!t || !e) return Ut;
    t.font = e;
    let n = 0;
    for (const r of Ni) n = Math.max(n, t.measureText(r).width);
    return Math.max(1, Math.ceil(n)) || Ut;
  }
  const Mi = 320,
    _i = 2,
    Ti = 8;
  function Ei(e) {
    const t = String(Math.max(e, 1)).length;
    return Math.max(56, t * 9 + 29);
  }
  function Ii(e) {
    return e * 2 + Mi * 2 + _i;
  }
  function Pi({
    totalRowCount: e,
    rowHeight: t,
    availableViewportHeight: n,
    includeHorizontalScrollbar: r,
  }) {
    if (e <= 0 || t <= 0 || n <= 0) return 0;
    const l = e * t + 0;
    return Math.min(l, n);
  }
  function Vi({
    isFilteredView: e,
    totalRowCount: t,
    rowHeight: n,
    availableViewportHeight: r,
    includeHorizontalScrollbar: l,
  }) {
    return e ? t * n + 0 <= r : !1;
  }
  function pr({ lockedRowCount: e, rowHeight: t, availableViewportHeight: n }) {
    if (e <= 0 || t <= 0 || n <= 0) return 0;
    const r = e * t,
      l = Math.max(t, Math.min(Ti * t, Math.floor(n * 0.4)));
    return Math.min(r, l);
  }
  const Oi = 14;
  function Li(e) {
    return !0;
  }
  function Ki(e) {
    return e
      ? e.blocksOverflow === !0 || e.value.length > 0 || !!e.formula
      : !1;
  }
  function Ai({
    value: e,
    alignment: t,
    baseColumnWidth: n,
    visibleColumnNumbers: r,
    visibleColumnIndex: l,
    getColumnWidth: s,
    getTrailingCellState: a,
  }) {
    const c = Math.max(n - Oi, 0);
    if (!e || !Li()) return { contentWidthPx: c, spillsIntoNextCells: !1 };
    if (!Number.isInteger(l) || l < 0 || l >= r.length)
      return { contentWidthPx: c, spillsIntoNextCells: !1 };
    let h = c,
      g = !1;
    for (let b = l + 1; b < r.length; b += 1) {
      const v = r[b],
        y = r[b - 1];
      if (v === void 0 || y === void 0 || v !== y + 1 || Ki(a(v))) break;
      ((h += s(v)), (g = !0));
    }
    return { contentWidthPx: h, spillsIntoNextCells: g };
  }
  function Wi(e, t) {
    if (e === t)
      return { before: e, changed: "", after: "", hasDifference: !1 };
    const n = Math.min(e.length, t.length);
    let r = 0;
    for (; r < n && e.charCodeAt(r) === t.charCodeAt(r);) r += 1;
    let l = 0;
    const s = Math.min(e.length - r, t.length - r);
    for (
      ;
      l < s &&
      e.charCodeAt(e.length - l - 1) === t.charCodeAt(t.length - l - 1);
    )
      l += 1;
    return {
      before: e.slice(0, r),
      changed: e.slice(r, e.length - l),
      after: l > 0 ? e.slice(e.length - l) : "",
      hasDifference: !0,
    };
  }
  function Fi(e) {
    return Number.isFinite(e) ? Math.max(1, Math.floor(e)) : 1;
  }
  function Hi(e) {
    const t = e.findIndex((n) => n.isActive);
    return t >= 0 ? t : 0;
  }
  function Gn(e) {
    return Number.isFinite(e) ? Math.max(0, e) : 0;
  }
  function Rr(e, t, n) {
    return e.length === 0
      ? 0
      : e.reduce((l, s) => l + Gn(t(s)), 0) + n * Math.max(0, e.length - 1);
  }
  function yr(e, t) {
    if (e.length === 0)
      return {
        activeTab: null,
        activeTabVisibleIndex: -1,
        hasOverflow: !1,
        overflowTabs: [],
        visibleTabs: [],
      };
    const n = Fi(t),
      r = Hi(e),
      l = e[r] ?? null;
    if (e.length <= n)
      return {
        activeTab: l,
        activeTabVisibleIndex: r,
        hasOverflow: !1,
        overflowTabs: [],
        visibleTabs: [...e],
      };
    let s = Math.max(0, r - Math.floor((n - 1) / 2));
    const a = e.length - n;
    s = Math.min(s, a);
    const c = s + n,
      h = e.slice(s, c),
      g = [...e.slice(0, s), ...e.slice(c)];
    return {
      activeTab: l,
      activeTabVisibleIndex: r - s,
      hasOverflow: !0,
      overflowTabs: g,
      visibleTabs: h,
    };
  }
  function ji(
    e,
    {
      containerWidth: t,
      getTabWidth: n,
      itemGap: r = 0,
      overflowTriggerWidth: l,
    },
  ) {
    if (e.length === 0) return 0;
    const s = Gn(t),
      a = Gn(l),
      c = Gn(r);
    if (s === 0) return 1;
    if (Rr(e, n, c) <= s) return e.length;
    const g = Math.max(0, s - a - c);
    for (let b = e.length - 1; b >= 1; b -= 1) {
      const v = yr(e, b);
      if (Rr(v.visibleTabs, n, c) <= g) return b;
    }
    return 1;
  }
  function qn(e) {
    return !!e && typeof e == "object";
  }
  function Bi() {
    return { type: "ready" };
  }
  function zi(e) {
    if (!qn(e) || e.view !== "diff" || typeof e.type != "string") return !1;
    switch (e.type) {
      case "session:save":
        return (
          Number.isSafeInteger(e.requestId) &&
          typeof e.phase == "string" &&
          ["prepare", "refreshing", "idle", "failed", "refreshFailed"].includes(
            e.phase,
          ) &&
          (e.message === void 0 || typeof e.message == "string")
        );
      case "session:status":
        return (
          qn(e.status) &&
          (e.status.kind === "loading" || e.status.kind === "error") &&
          typeof e.status.message == "string"
        );
      case "session:init":
      case "session:update":
        return qn(e.payload) && qn(e.options);
      case "session:patch":
        return Array.isArray(e.patches);
      default:
        return !1;
    }
  }
  var Ui = Y("<input type=text>");
  function Gi(e) {
    let t;
    return (
      ir(() => {
        const n = t;
        n && (n.focus({ preventScroll: !0 }), n.select(), (n.scrollLeft = 0));
      }),
      (() => {
        var n = Ui();
        return (
          (n.$$keydown = (r) => {
            r.key === "Enter" || r.key === "Tab"
              ? (r.preventDefault(), e.onCommit())
              : r.key === "Escape" && (r.preventDefault(), e.onCancel());
          }),
          (n.$$dblclick = (r) => r.stopPropagation()),
          (n.$$click = (r) => r.stopPropagation()),
          (n.$$input = (r) => e.onUpdateDraft(r.currentTarget.value)),
          n.addEventListener("blur", () => {
            setTimeout(() => e.onCommit(), 0);
          }),
          We((r) => {
            t = r;
          }, n),
          U(
            (r) => {
              var l = e.class,
                s = e.dataRole;
              return (
                l !== r.e && ae(n, (r.e = l)),
                s !== r.t && L(n, "data-role", (r.t = s)),
                r
              );
            },
            { e: void 0, t: void 0 },
          ),
          U(() => (n.value = e.value)),
          n
        );
      })()
    );
  }
  hr(["input", "click", "dblclick", "keydown"]);
  function qi() {
    const e = globalThis.acquireVsCodeApi;
    return typeof e == "function" ? e() : { postMessage: () => {} };
  }
  function he(e) {
    return e.filter(Boolean).join(" ");
  }
  function Xi(e) {
    return e instanceof HTMLElement
      ? !!(
          e instanceof HTMLInputElement ||
          e instanceof HTMLTextAreaElement ||
          e.isContentEditable ||
          e.closest(
            'input, textarea, [contenteditable="true"], [contenteditable=""]',
          )
        )
      : !1;
  }
  function Sr(e) {
    return Math.ceil(e?.getBoundingClientRect().width ?? 0);
  }
  function Yi(e) {
    if (globalThis.navigator?.userAgent?.includes("jsdom")) return e;
    try {
      return $i(ki(document.body));
    } catch {
      return e;
    }
  }
  function Qi(e, { itemSelector: t, maxWidth: n }) {
    if (!e) return {};
    const r = {};
    for (const l of e.querySelectorAll(t)) {
      const s = l.dataset.sheetKey;
      s && (r[s] = Math.min(n, Sr(l)));
    }
    return r;
  }
  function Zi() {
    return {
      comparison: {
        title: null,
        leftFile: null,
        rightFile: null,
        definedNamesChanged: !1,
        definedNameChanges: [],
        sheets: [],
        activeSheet: null,
        debugStats: null,
      },
    };
  }
  function Ji() {
    return {
      navigation: { activeSheetKey: null },
      pendingEdits: { clearRequested: !1, replacePendingState: null },
      panel: { statusMessage: null },
    };
  }
  function xr(e, t = null) {
    return e
      ? {
          ...(t?.key === e.key ? t : {}),
          ...e,
          columns: e.columns ?? t?.columns ?? [],
          rows: e.rows ?? t?.rows ?? [],
          cells: e.cells ?? t?.cells ?? {},
          loadedRows: e.loadedRows ?? t?.loadedRows ?? [],
          loadedColumnRange:
            e.loadedColumnRange ?? t?.loadedColumnRange ?? null,
        }
      : null;
  }
  function es(e) {
    return !!(
      e &&
      e.kind !== void 0 &&
      e.label !== void 0 &&
      e.diffRowCount !== void 0 &&
      e.diffCellCount !== void 0 &&
      e.mergedRangesChanged !== void 0 &&
      e.freezePaneChanged !== void 0 &&
      e.visibilityChanged !== void 0 &&
      e.sheetOrderChanged !== void 0
    );
  }
  function kr(e) {
    return e.diffRowCount > 0 || e.diffCellCount > 0;
  }
  function ts(e) {
    return kr(e)
      ? e.kind === "added"
        ? "added"
        : e.kind === "removed"
          ? "removed"
          : "modified"
      : "equal";
  }
  function ns(e, t) {
    if (!es(t)) return e;
    let n = !1;
    const r = e.map((l) =>
      l.key !== t.key
        ? l
        : ((n = !0),
          {
            ...l,
            kind: t.kind,
            label: t.label,
            diffRowCount: t.diffRowCount,
            diffCellCount: t.diffCellCount,
            mergedRangesChanged: t.mergedRangesChanged,
            freezePaneChanged: t.freezePaneChanged,
            visibilityChanged: t.visibilityChanged,
            sheetOrderChanged: t.sheetOrderChanged,
            hasDiff: kr(t),
            diffTone: ts(t),
          }),
    );
    return n ? r : e;
  }
  function os(e) {
    return {
      comparison: {
        ...(e.sourceRevision === void 0
          ? {}
          : { sourceRevision: e.sourceRevision }),
        title: e.title,
        leftFile: e.leftFile,
        rightFile: e.rightFile,
        definedNamesChanged: e.definedNamesChanged,
        definedNameChanges: e.definedNameChanges ?? [],
        sheets: e.sheets,
        activeSheet: xr(e.activeSheet),
        debugStats: e.debugStats ?? null,
      },
    };
  }
  function rs(e, t) {
    return {
      navigation: { activeSheetKey: e.activeSheet?.key ?? null },
      pendingEdits: {
        clearRequested: t.clearPendingEdits,
        replacePendingState: t.replacePendingState ?? null,
      },
      panel: { statusMessage: null },
    };
  }
  function ls(e, t) {
    switch (t.kind) {
      case "document:comparison":
        return {
          ...e,
          document: {
            comparison: {
              ...e.document.comparison,
              ...(t.sourceRevision !== void 0
                ? { sourceRevision: t.sourceRevision }
                : null),
              ...(t.title !== void 0 ? { title: t.title } : null),
              ...(t.leftFile !== void 0 ? { leftFile: t.leftFile } : null),
              ...(t.rightFile !== void 0 ? { rightFile: t.rightFile } : null),
              ...(t.definedNamesChanged !== void 0
                ? { definedNamesChanged: t.definedNamesChanged }
                : null),
              ...(t.definedNameChanges !== void 0
                ? { definedNameChanges: t.definedNameChanges }
                : null),
              ...(t.sheets !== void 0 ? { sheets: t.sheets } : null),
              ...(t.debugStats !== void 0
                ? { debugStats: t.debugStats }
                : null),
            },
          },
        };
      case "document:activeSheet":
        return {
          ...e,
          document: {
            comparison: {
              ...e.document.comparison,
              sheets: ns(e.document.comparison.sheets, t.activeSheet),
              activeSheet: xr(t.activeSheet, e.document.comparison.activeSheet),
            },
          },
        };
      case "ui:navigation":
        return {
          ...e,
          ui: {
            ...e.ui,
            navigation: {
              activeSheetKey:
                t.activeSheetKey !== void 0
                  ? t.activeSheetKey
                  : e.ui.navigation.activeSheetKey,
            },
          },
        };
      case "ui:pendingEdits":
        return {
          ...e,
          ui: {
            ...e.ui,
            pendingEdits: {
              clearRequested:
                t.clearPendingEdits ?? e.ui.pendingEdits.clearRequested,
              replacePendingState:
                t.replacePendingState !== void 0
                  ? t.replacePendingState
                  : e.ui.pendingEdits.replacePendingState,
            },
          },
        };
      case "ui:panel":
        return {
          ...e,
          ui: {
            ...e.ui,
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
  function is() {
    return {
      initialized: !1,
      mode: "idle",
      document: Zi(),
      ui: Ji(),
      renderCount: 0,
      pendingEditsRevision: 0,
    };
  }
  function ss(e, t) {
    switch (t.type) {
      case "session:save":
        return e;
      case "session:status":
        return {
          ...e,
          mode: t.status.kind,
          ui: { ...e.ui, panel: { statusMessage: t.status.message } },
        };
      case "session:init":
      case "session:update":
        return {
          initialized: !0,
          mode: "ready",
          document: os(t.payload),
          ui: rs(t.payload, t.options),
          renderCount: e.renderCount + 1,
          pendingEditsRevision: e.pendingEditsRevision + 1,
        };
      case "session:patch":
        return {
          ...t.patches.reduce(ls, e),
          initialized: !0,
          mode: "ready",
          renderCount: e.renderCount + 1,
          pendingEditsRevision:
            e.pendingEditsRevision +
            (t.patches.some((r) => r.kind === "ui:pendingEdits") ? 1 : 0),
        };
    }
  }
  function Xn(e, t, n) {
    return e.cells[wr(t, n)] ?? null;
  }
  function it(e, t, n, r) {
    return `${e}:${r}:${t}:${n}`;
  }
  function Qe(e, t, n) {
    return `${e}:${n}:${t}`;
  }
  function pt(e, t, n) {
    return `${e}:${n}:${t}`;
  }
  function Rt(e, t, n) {
    return `${e}:${n}:${t}`;
  }
  function yt(e, t, n) {
    return `${e}:${n}:${t}`;
  }
  function us(e, t) {
    return t === "left"
      ? (e?.leftRowNumber ?? null)
      : (e?.rightRowNumber ?? null);
  }
  function Ze(e, t, n, r, l) {
    const s = e.columns[r - 1];
    return {
      rowNumber: n,
      columnNumber: r,
      sourceRowNumber: us(t, l),
      sourceColumnNumber:
        l === "left"
          ? (s?.leftColumnNumber ?? null)
          : (s?.rightColumnNumber ?? null),
    };
  }
  function Dr(e, t) {
    switch (t) {
      case "all":
        return e;
      case "same":
        return e.filter((n) => !n.hasDiff);
      default:
        return e.filter((n) => n.hasDiff);
    }
  }
  function cs({ allRows: e, filteredRows: t, lockedRowCount: n }) {
    const r = Math.max(0, Math.trunc(n));
    if (r <= 0) return { lockedRows: [], bodyRows: [...t] };
    const l = e.filter((a) => a.rowNumber <= r);
    if (l.length === 0) return { lockedRows: [], bodyRows: [...t] };
    const s = new Set(l.map((a) => a.rowNumber));
    return { lockedRows: l, bodyRows: t.filter((a) => !s.has(a.rowNumber)) };
  }
  function $r(...e) {
    return e.length === 0
      ? []
      : [...new Set(e.flat().filter((t) => t >= 1))].sort((t, n) => t - n);
  }
  function as(e, t, n) {
    if (t <= 0) return 0;
    const r = e + n;
    return r < 0 ? t - 1 : r >= t ? 0 : r;
  }
  function Mr(e, t, n) {
    const r = Math.max(t - n, 0);
    return Math.max(0, Math.min(e, r));
  }
  function fs({
    columnLayout: e,
    columnNumber: t,
    scrollLeft: n,
    viewportWidth: r,
  }) {
    const l = Si(e, t),
      s = sn(e, t),
      a = l + s,
      c = Math.max(0, n),
      h = c + Math.max(0, r);
    return l < c || s > r ? l : a > h ? Math.max(0, a - r) : c;
  }
  function ds(e) {
    return e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)
      ? e.deltaY
      : Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : 0;
  }
  function ms(e, t, n, r) {
    return {
      selectedCell: Ze(e, t, t.rowNumber, n.columnNumber, r),
      activeDiffIndex: n.diffIndex,
    };
  }
  function hs({
    activeSheetKey: e,
    side: t,
    sideEditable: n,
    pendingEdits: r,
    selection: l,
    cell: s,
  }) {
    if (!e || !n || l.sourceRowNumber === null || l.sourceColumnNumber === null)
      return null;
    const a = r[it(e, l.rowNumber, l.columnNumber, t)],
      c = t === "left" ? (s?.leftValue ?? "") : (s?.rightValue ?? "");
    return {
      editingCell: {
        sheetKey: e,
        rowNumber: l.rowNumber,
        columnNumber: l.columnNumber,
        sourceRowNumber: l.sourceRowNumber,
        sourceColumnNumber: l.sourceColumnNumber,
        side: t,
        value: a?.value ?? c,
        modelValue: c,
      },
      selectedCell: l,
    };
  }
  function Mo(e, t) {
    const n = it(t.sheetKey, t.rowNumber, t.columnNumber, t.side);
    if (t.value === t.modelValue) {
      if (!Object.hasOwn(e, n)) return e;
      const r = { ...e };
      return (delete r[n], r);
    }
    return {
      ...e,
      [n]: {
        sheetKey: t.sheetKey,
        side: t.side,
        rowNumber: t.rowNumber,
        columnNumber: t.columnNumber,
        sourceRowNumber: t.sourceRowNumber,
        sourceColumnNumber: t.sourceColumnNumber,
        value: t.value,
      },
    };
  }
  function bs({
    pendingEdits: e,
    sheetKey: t,
    rowNumber: n,
    columnNumber: r,
    targetSide: l,
    targetSourceRowNumber: s,
    targetSourceColumnNumber: a,
    sourceValue: c,
    targetModelValue: h,
    force: g = !1,
  }) {
    return g && c === h
      ? {
          ...e,
          [it(t, n, r, l)]: {
            sheetKey: t,
            rowNumber: n,
            columnNumber: r,
            side: l,
            sourceRowNumber: s,
            sourceColumnNumber: a,
            value: c,
          },
        }
      : Mo(e, {
          sheetKey: t,
          rowNumber: n,
          columnNumber: r,
          sourceRowNumber: s,
          sourceColumnNumber: a,
          side: l,
          value: c,
          modelValue: h,
        });
  }
  function Yn(e, t) {
    switch (t.kind) {
      case "cell":
        return e.diffCells.filter(
          (n) =>
            n.rowNumber === t.rowNumber && n.columnNumber === t.columnNumber,
        );
      case "row":
        return e.diffCells.filter((n) => n.rowNumber === t.rowNumber);
      case "rows":
        return e.diffCells.filter(
          (n) => n.rowNumber >= t.startRow && n.rowNumber <= t.endRow,
        );
      case "column":
        return e.diffCells.filter((n) => n.columnNumber === t.columnNumber);
      default:
        return e.diffCells;
    }
  }
  function _o(e, t) {
    const n = Yn(e, t);
    if (n.length === 0) return null;
    const r = [...new Set(n.map((b) => b.rowNumber))].sort((b, v) => b - v),
      l = Math.min(...n.map((b) => b.columnNumber)),
      s = Math.max(...n.map((b) => b.columnNumber)),
      a = new Set(e.loadedRows),
      c = e.loadedColumnRange,
      h = r.every((b) => a.has(b)),
      g = !!c && l >= c.startColumn && s <= c.endColumn;
    return h && g ? null : { rowNumbers: r, startColumn: l, endColumn: s };
  }
  function To({
    pendingEdits: e,
    pendingRowDeletes: t = {},
    pendingRowInserts: n = {},
    pendingColumnDeletes: r = {},
    pendingColumnInserts: l = {},
    renderedEdits: s = e,
    sheet: a,
    scope: c,
    sourceSide: h,
    canAcceptTarget: g,
    canDeleteTargetRow: b,
    canInsertTargetRow: v,
    canDeleteTargetColumn: y,
    canInsertTargetColumn: re,
  }) {
    const I = h === "left" ? "right" : "left";
    let G = e,
      K = t,
      Z = n,
      k = r,
      M = l,
      j = 0,
      te = 0;
    const ce = new Set(),
      Ce = new Set(),
      F = new Set(),
      le = new Set(),
      ve = ($) =>
        Object.fromEntries(
          Object.entries(G).filter(
            ([, Fe]) =>
              !(Fe.sheetKey === a.key && Fe.side === I && Fe.rowNumber === $),
          ),
        ),
      fe = ($) =>
        Object.fromEntries(
          Object.entries(G).filter(
            ([, Fe]) =>
              !(
                Fe.sheetKey === a.key &&
                Fe.side === I &&
                Fe.columnNumber === $
              ),
          ),
        );
    for (const $ of Yn(a, c)) {
      const Fe = a.rows[$.rowNumber - 1] ?? null,
        gt = a.columns[$.columnNumber - 1] ?? null,
        Lt =
          h === "left"
            ? (Fe?.leftRowNumber ?? null)
            : (Fe?.rightRowNumber ?? null),
        Kt =
          h === "left"
            ? (gt?.leftColumnNumber ?? null)
            : (gt?.rightColumnNumber ?? null),
        qe =
          I === "left"
            ? (Fe?.leftRowNumber ?? null)
            : (Fe?.rightRowNumber ?? null),
        Ie =
          I === "left"
            ? (gt?.leftColumnNumber ?? null)
            : (gt?.rightColumnNumber ?? null);
      if (
        !ce.has($.rowNumber) &&
        Lt === null &&
        qe !== null &&
        (!b || b(I, qe))
      ) {
        ce.add($.rowNumber);
        const xe = Qe(a.key, $.rowNumber, I),
          Be = K[xe];
        ((G = ve($.rowNumber)),
          Z[pt(a.key, $.rowNumber, I)] &&
            ((Z = { ...Z }), delete Z[pt(a.key, $.rowNumber, I)]),
          Be ||
            (K = {
              ...K,
              [xe]: {
                sheetKey: a.key,
                side: I,
                rowNumber: $.rowNumber,
                sourceRowNumber: qe,
              },
            }),
          (j += 1));
        continue;
      }
      if (ce.has($.rowNumber)) continue;
      if (
        !F.has($.columnNumber) &&
        Kt === null &&
        Ie !== null &&
        (!y || y(I, Ie))
      ) {
        F.add($.columnNumber);
        const xe = Rt(a.key, $.columnNumber, I),
          Be = k[xe];
        ((G = fe($.columnNumber)),
          M[yt(a.key, $.columnNumber, I)] &&
            ((M = { ...M }), delete M[yt(a.key, $.columnNumber, I)]),
          Be ||
            (k = {
              ...k,
              [xe]: {
                sheetKey: a.key,
                side: I,
                columnNumber: $.columnNumber,
                sourceColumnNumber: Ie,
              },
            }),
          (j += 1));
        continue;
      }
      if (F.has($.columnNumber)) continue;
      if (
        !Ce.has($.rowNumber) &&
        Lt !== null &&
        qe === null &&
        (!v || v(I, $.rowNumber))
      ) {
        const Be = Yn(a, { kind: "row", rowNumber: $.rowNumber })
          .map((se) => {
            const de = a.columns[se.columnNumber - 1] ?? null,
              _e =
                I === "left"
                  ? (de?.leftColumnNumber ?? null)
                  : (de?.rightColumnNumber ?? null),
              et = Xn(a, se.rowNumber, se.columnNumber),
              Ve = St(
                s,
                K,
                Z,
                k,
                M,
                a.key,
                se.rowNumber,
                se.columnNumber,
                et,
                h,
              );
            return {
              columnNumber: se.columnNumber,
              sourceColumnNumber: _e !== null && g(I, Lt, _e) ? _e : null,
              value: Ve,
            };
          })
          .filter(
            (se) => se.sourceColumnNumber !== null || se.value.length > 0,
          );
        if (Be.some((se) => se.sourceColumnNumber !== null)) {
          (Ce.add($.rowNumber),
            (G = ve($.rowNumber)),
            K[Qe(a.key, $.rowNumber, I)] &&
              ((K = { ...K }), delete K[Qe(a.key, $.rowNumber, I)]),
            (Z = {
              ...Z,
              [pt(a.key, $.rowNumber, I)]: {
                sheetKey: a.key,
                side: I,
                rowNumber: $.rowNumber,
                sourceRowNumber: Lt,
                cells: Be,
              },
            }),
            (j += 1));
          continue;
        }
      }
      if (Ce.has($.rowNumber)) continue;
      if (
        !le.has($.columnNumber) &&
        Kt !== null &&
        Ie === null &&
        (!re || re(I, $.columnNumber))
      ) {
        const Be = Yn(a, { kind: "column", columnNumber: $.columnNumber })
          .map((se) => {
            const de = a.rows[se.rowNumber - 1] ?? null,
              _e =
                I === "left"
                  ? (de?.leftRowNumber ?? null)
                  : (de?.rightRowNumber ?? null),
              et = Xn(a, se.rowNumber, se.columnNumber),
              Ve = St(
                s,
                K,
                Z,
                k,
                M,
                a.key,
                se.rowNumber,
                se.columnNumber,
                et,
                h,
              );
            return {
              rowNumber: se.rowNumber,
              sourceRowNumber: _e !== null && g(I, _e, Kt) ? _e : null,
              value: Ve,
            };
          })
          .filter((se) => se.sourceRowNumber !== null || se.value.length > 0);
        if (Be.some((se) => se.sourceRowNumber !== null)) {
          (le.add($.columnNumber),
            (G = fe($.columnNumber)),
            k[Rt(a.key, $.columnNumber, I)] &&
              ((k = { ...k }), delete k[Rt(a.key, $.columnNumber, I)]),
            (M = {
              ...M,
              [yt(a.key, $.columnNumber, I)]: {
                sheetKey: a.key,
                side: I,
                columnNumber: $.columnNumber,
                sourceColumnNumber: Kt,
                cells: Be,
              },
            }),
            (j += 1));
          continue;
        }
      }
      if (le.has($.columnNumber)) continue;
      if (qe === null || Ie === null || !g(I, qe, Ie)) {
        te += 1;
        continue;
      }
      const wt = Xn(a, $.rowNumber, $.columnNumber),
        pe = St(s, K, Z, k, M, a.key, $.rowNumber, $.columnNumber, wt, h),
        Pe = I === "left" ? (wt?.leftValue ?? "") : (wt?.rightValue ?? ""),
        ut = bs({
          pendingEdits: G,
          sheetKey: a.key,
          rowNumber: $.rowNumber,
          columnNumber: $.columnNumber,
          targetSide: I,
          targetSourceRowNumber: qe,
          targetSourceColumnNumber: Ie,
          sourceValue: pe,
          targetModelValue: Pe,
          force: wt?.leftValueKind !== wt?.rightValueKind,
        });
      ut !== G ? ((j += 1), (G = ut)) : pe === Pe ? (te += 1) : (j += 1);
    }
    return {
      pendingEdits: G,
      pendingRowDeletes: K,
      pendingRowInserts: Z,
      pendingColumnDeletes: k,
      pendingColumnInserts: M,
      acceptedCount: j,
      skippedCount: te,
    };
  }
  function gs(e, t, n) {
    return t
      ? n === "cancel"
        ? { pendingEdits: e, editingCell: null }
        : { pendingEdits: Mo(e, t), editingCell: null }
      : { pendingEdits: e, editingCell: null };
  }
  function St(e, t, n, r, l, s, a, c, h, g) {
    if (t[Qe(s, a, g)] || r[Rt(s, c, g)]) return "";
    const b = e[it(s, a, c, g)];
    if (b) return b.value;
    const v = n[pt(s, a, g)];
    if (v) return v.cells.find((re) => re.columnNumber === c)?.value ?? "";
    const y = l[yt(s, c, g)];
    return y
      ? (y.cells.find((re) => re.rowNumber === a)?.value ?? "")
      : g === "left"
        ? (h?.leftValue ?? "")
        : (h?.rightValue ?? "");
  }
  function ws(e, t) {
    if (e.key !== t.sheetKey) return null;
    const n =
      e.rows.find((s) =>
        t.sourceRowNumber === null
          ? s.rowNumber === t.rowNumber
          : t.side === "left"
            ? s.leftRowNumber === t.sourceRowNumber
            : s.rightRowNumber === t.sourceRowNumber,
      ) ?? null;
    if (!n) return t.value === "" ? "" : null;
    const r =
      e.columns.find((s) =>
        t.sourceColumnNumber === null
          ? s.columnNumber === t.columnNumber
          : t.side === "left"
            ? s.leftColumnNumber === t.sourceColumnNumber
            : s.rightColumnNumber === t.sourceColumnNumber,
      ) ?? null;
    if (!r) return t.value === "" ? "" : null;
    const l = Xn(e, n.rowNumber, r.columnNumber);
    return St(
      {},
      {},
      {},
      {},
      {},
      e.key,
      n.rowNumber,
      r.columnNumber,
      l,
      t.side,
    );
  }
  function _r(e, t) {
    if (!t || Object.keys(e).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(e))
      ws(t, l) === l.value && ((n ??= { ...e }), delete n[r]);
    return n ?? e;
  }
  function vs(e, t) {
    return (
      e.sheetKey === t.sheetKey &&
      e.side === t.side &&
      e.rowNumber === t.rowNumber &&
      e.columnNumber === t.columnNumber &&
      e.sourceRowNumber === t.sourceRowNumber &&
      e.sourceColumnNumber === t.sourceColumnNumber &&
      e.value === t.value
    );
  }
  function Cs(e, t) {
    if (e.key !== t.sheetKey) return null;
    const n = e.rows.find((r) =>
      t.sourceRowNumber === null
        ? r.rowNumber === t.rowNumber
        : t.side === "left"
          ? r.leftRowNumber === t.sourceRowNumber
          : r.rightRowNumber === t.sourceRowNumber,
    );
    return n
      ? t.side === "left"
        ? n.leftRowNumber === null || n.rightRowNumber !== null
        : n.rightRowNumber === null || n.leftRowNumber !== null
      : !0;
  }
  function Ns(e, t) {
    if (Object.keys(e).length === 0 || Object.keys(t).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(t)) {
      const s = e[r];
      !s || !vs(s, l) || ((n ??= { ...e }), delete n[r]);
    }
    return n ?? e;
  }
  function ps(e, t) {
    return (
      e.sheetKey === t.sheetKey &&
      e.side === t.side &&
      e.rowNumber === t.rowNumber &&
      e.sourceRowNumber === t.sourceRowNumber
    );
  }
  function Rs(e, t) {
    return (
      e.sheetKey === t.sheetKey &&
      e.side === t.side &&
      e.rowNumber === t.rowNumber &&
      e.sourceRowNumber === t.sourceRowNumber &&
      e.cells.length === t.cells.length &&
      e.cells.every((n, r) => {
        const l = t.cells[r];
        return (
          !!l &&
          n.columnNumber === l.columnNumber &&
          n.sourceColumnNumber === l.sourceColumnNumber &&
          n.value === l.value
        );
      })
    );
  }
  function ys(e, t) {
    return (
      e.sheetKey === t.sheetKey &&
      e.side === t.side &&
      e.columnNumber === t.columnNumber &&
      e.sourceColumnNumber === t.sourceColumnNumber
    );
  }
  function Ss(e, t) {
    return (
      e.sheetKey === t.sheetKey &&
      e.side === t.side &&
      e.columnNumber === t.columnNumber &&
      e.sourceColumnNumber === t.sourceColumnNumber &&
      e.cells.length === t.cells.length &&
      e.cells.every((n, r) => {
        const l = t.cells[r];
        return (
          !!l &&
          n.rowNumber === l.rowNumber &&
          n.sourceRowNumber === l.sourceRowNumber &&
          n.value === l.value
        );
      })
    );
  }
  function Tr(e, t) {
    if (!t || Object.keys(e).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(e))
      Cs(t, l) === !0 && ((n ??= { ...e }), delete n[r]);
    return n ?? e;
  }
  function xs(e, t) {
    if (e.key !== t.sheetKey) return null;
    const n = e.rows.find((r) =>
      t.side === "left"
        ? r.rightRowNumber === t.sourceRowNumber
        : r.leftRowNumber === t.sourceRowNumber,
    );
    return n
      ? t.side === "left"
        ? n.leftRowNumber !== null
        : n.rightRowNumber !== null
      : !1;
  }
  function ks(e, t) {
    if (e.key !== t.sheetKey) return null;
    const n = e.columns.find((r) =>
      t.sourceColumnNumber === null
        ? r.columnNumber === t.columnNumber
        : t.side === "left"
          ? r.leftColumnNumber === t.sourceColumnNumber
          : r.rightColumnNumber === t.sourceColumnNumber,
    );
    return n
      ? t.side === "left"
        ? n.leftColumnNumber === null || n.rightColumnNumber !== null
        : n.rightColumnNumber === null || n.leftColumnNumber !== null
      : !0;
  }
  function Ds(e, t) {
    if (e.key !== t.sheetKey) return null;
    const n = e.columns.find((r) =>
      t.side === "left"
        ? r.rightColumnNumber === t.sourceColumnNumber
        : r.leftColumnNumber === t.sourceColumnNumber,
    );
    return n
      ? t.side === "left"
        ? n.leftColumnNumber !== null
        : n.rightColumnNumber !== null
      : !1;
  }
  function Er(e, t) {
    if (!t || Object.keys(e).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(e))
      xs(t, l) === !0 && ((n ??= { ...e }), delete n[r]);
    return n ?? e;
  }
  function Ir(e, t) {
    if (!t || Object.keys(e).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(e))
      ks(t, l) === !0 && ((n ??= { ...e }), delete n[r]);
    return n ?? e;
  }
  function Pr(e, t) {
    if (!t || Object.keys(e).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(e))
      Ds(t, l) === !0 && ((n ??= { ...e }), delete n[r]);
    return n ?? e;
  }
  function $s(e, t) {
    if (Object.keys(e).length === 0 || Object.keys(t).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(t)) {
      const s = e[r];
      !s || !ps(s, l) || ((n ??= { ...e }), delete n[r]);
    }
    return n ?? e;
  }
  function Ms(e, t) {
    if (Object.keys(e).length === 0 || Object.keys(t).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(t)) {
      const s = e[r];
      !s || !Rs(s, l) || ((n ??= { ...e }), delete n[r]);
    }
    return n ?? e;
  }
  function _s(e, t) {
    if (Object.keys(e).length === 0 || Object.keys(t).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(t)) {
      const s = e[r];
      !s || !ys(s, l) || ((n ??= { ...e }), delete n[r]);
    }
    return n ?? e;
  }
  function Ts(e, t) {
    if (Object.keys(e).length === 0 || Object.keys(t).length === 0) return e;
    let n = null;
    for (const [r, l] of Object.entries(t)) {
      const s = e[r];
      !s || !Ss(s, l) || ((n ??= { ...e }), delete n[r]);
    }
    return n ?? e;
  }
  function Es(e, t = {}, n = {}, r = {}, l = {}) {
    const s = Object.values(e)
        .filter(
          (b) => b.sourceRowNumber !== null && b.sourceColumnNumber !== null,
        )
        .map((b) => ({
          sheetKey: b.sheetKey,
          side: b.side,
          rowNumber: b.sourceRowNumber,
          columnNumber: b.sourceColumnNumber,
          value: b.value,
        })),
      a = Object.values(t)
        .filter((b) => b.sourceRowNumber !== null)
        .map((b) => ({
          sheetKey: b.sheetKey,
          side: b.side,
          rowNumber: b.sourceRowNumber,
        })),
      c = Object.values(n)
        .filter((b) => b.sourceRowNumber !== null)
        .map((b) => ({
          sheetKey: b.sheetKey,
          side: b.side,
          alignedRowNumber: b.rowNumber,
          sourceRowNumber: b.sourceRowNumber,
          cells: b.cells
            .filter((v) => v.sourceColumnNumber !== null)
            .map((v) => ({
              columnNumber: v.sourceColumnNumber,
              value: v.value,
            })),
        }))
        .filter((b) => b.cells.length > 0),
      h = Object.values(r)
        .filter((b) => b.sourceColumnNumber !== null)
        .map((b) => ({
          sheetKey: b.sheetKey,
          side: b.side,
          columnNumber: b.sourceColumnNumber,
        })),
      g = Object.values(l)
        .filter((b) => b.sourceColumnNumber !== null)
        .map((b) => ({
          sheetKey: b.sheetKey,
          side: b.side,
          alignedColumnNumber: b.columnNumber,
          sourceColumnNumber: b.sourceColumnNumber,
          cells: b.cells
            .filter((v) => v.sourceRowNumber !== null)
            .map((v) => ({ rowNumber: v.sourceRowNumber, value: v.value })),
        }))
        .filter((b) => b.cells.length > 0);
    return s.length === 0 &&
      a.length === 0 &&
      c.length === 0 &&
      h.length === 0 &&
      g.length === 0
      ? null
      : {
          type: "saveEdits",
          edits: s,
          ...(a.length > 0 ? { rowDeletes: a } : {}),
          ...(c.length > 0 ? { rowInserts: c } : {}),
          ...(h.length > 0 ? { columnDeletes: h } : {}),
          ...(g.length > 0 ? { columnInserts: g } : {}),
        };
  }
  function Eo(e) {
    return it(e.sheetKey, e.rowNumber, e.columnNumber, e.side);
  }
  function Io(e) {
    return Qe(e.sheetKey, e.rowNumber, e.side);
  }
  function Po(e) {
    return pt(e.sheetKey, e.rowNumber, e.side);
  }
  function Vo(e) {
    return Rt(e.sheetKey, e.columnNumber, e.side);
  }
  function Oo(e) {
    return yt(e.sheetKey, e.columnNumber, e.side);
  }
  function Is({
    beforeEdits: e,
    afterEdits: t,
    beforeRowDeletes: n = {},
    afterRowDeletes: r = {},
    beforeRowInserts: l = {},
    afterRowInserts: s = {},
    beforeColumnDeletes: a = {},
    afterColumnDeletes: c = {},
    beforeColumnInserts: h = {},
    afterColumnInserts: g = {},
    getModelValue: b,
    getRowDeleteModelValue: v = () => !1,
    getRowInsertModelValue: y = () => !1,
    getColumnDeleteModelValue: re = () => !1,
    getColumnInsertModelValue: I = () => !1,
  }) {
    const G = [...new Set([...Object.keys(e), ...Object.keys(t)])].sort(),
      K = [];
    for (const te of G) {
      const ce = e[te],
        Ce = t[te],
        F = Ce ?? ce;
      if (!F) continue;
      const le = b(F),
        ve = ce?.value ?? le,
        fe = Ce?.value ?? le;
      ve !== fe &&
        K.push({
          kind: "cell",
          sheetKey: F.sheetKey,
          side: F.side,
          rowNumber: F.rowNumber,
          columnNumber: F.columnNumber,
          sourceRowNumber: F.sourceRowNumber,
          sourceColumnNumber: F.sourceColumnNumber,
          modelValue: le,
          beforeValue: ve,
          afterValue: fe,
        });
    }
    const Z = [...new Set([...Object.keys(n), ...Object.keys(r)])].sort();
    for (const te of Z) {
      const ce = n[te],
        Ce = r[te],
        F = Ce ?? ce;
      if (!F) continue;
      const le = v(F),
        ve = ce ? !0 : le,
        fe = Ce ? !0 : le;
      ve !== fe &&
        K.push({
          kind: "rowDelete",
          sheetKey: F.sheetKey,
          side: F.side,
          rowNumber: F.rowNumber,
          sourceRowNumber: F.sourceRowNumber,
          modelValue: le,
          beforeValue: ve,
          afterValue: fe,
        });
    }
    const k = [...new Set([...Object.keys(l), ...Object.keys(s)])].sort();
    for (const te of k) {
      const ce = l[te],
        Ce = s[te],
        F = Ce ?? ce;
      if (!F) continue;
      const le = y(F),
        ve = ce ? !0 : le,
        fe = Ce ? !0 : le;
      ve !== fe &&
        K.push({
          kind: "rowInsert",
          sheetKey: F.sheetKey,
          side: F.side,
          rowNumber: F.rowNumber,
          sourceRowNumber: F.sourceRowNumber,
          cells: F.cells.map(($) => ({ ...$ })),
          modelValue: le,
          beforeValue: ve,
          afterValue: fe,
        });
    }
    const M = [...new Set([...Object.keys(a), ...Object.keys(c)])].sort();
    for (const te of M) {
      const ce = a[te],
        Ce = c[te],
        F = Ce ?? ce;
      if (!F) continue;
      const le = re(F),
        ve = ce ? !0 : le,
        fe = Ce ? !0 : le;
      ve !== fe &&
        K.push({
          kind: "columnDelete",
          sheetKey: F.sheetKey,
          side: F.side,
          columnNumber: F.columnNumber,
          sourceColumnNumber: F.sourceColumnNumber,
          modelValue: le,
          beforeValue: ve,
          afterValue: fe,
        });
    }
    const j = [...new Set([...Object.keys(h), ...Object.keys(g)])].sort();
    for (const te of j) {
      const ce = h[te],
        Ce = g[te],
        F = Ce ?? ce;
      if (!F) continue;
      const le = I(F),
        ve = ce ? !0 : le,
        fe = Ce ? !0 : le;
      ve !== fe &&
        K.push({
          kind: "columnInsert",
          sheetKey: F.sheetKey,
          side: F.side,
          columnNumber: F.columnNumber,
          sourceColumnNumber: F.sourceColumnNumber,
          cells: F.cells.map(($) => ({ ...$ })),
          modelValue: le,
          beforeValue: ve,
          afterValue: fe,
        });
    }
    return K.length > 0 ? { changes: K } : null;
  }
  function Vr(e, t = {}, n = {}, r = {}, l = {}, s, a) {
    const c = { ...e },
      h = { ...t },
      g = { ...n },
      b = { ...r },
      v = { ...l };
    for (const y of s.changes) {
      if (y.kind === "rowDelete") {
        const G = a === "undo" ? y.beforeValue : y.afterValue,
          K = Io(y);
        if (G === y.modelValue) {
          delete h[K];
          continue;
        }
        h[K] = {
          sheetKey: y.sheetKey,
          side: y.side,
          rowNumber: y.rowNumber,
          sourceRowNumber: y.sourceRowNumber,
        };
        continue;
      }
      if (y.kind === "rowInsert") {
        const G = a === "undo" ? y.beforeValue : y.afterValue,
          K = Po(y);
        if (G === y.modelValue) {
          delete g[K];
          continue;
        }
        g[K] = {
          sheetKey: y.sheetKey,
          side: y.side,
          rowNumber: y.rowNumber,
          sourceRowNumber: y.sourceRowNumber,
          cells: y.cells.map((Z) => ({ ...Z })),
        };
        continue;
      }
      if (y.kind === "columnDelete") {
        const G = a === "undo" ? y.beforeValue : y.afterValue,
          K = Vo(y);
        if (G === y.modelValue) {
          delete b[K];
          continue;
        }
        b[K] = {
          sheetKey: y.sheetKey,
          side: y.side,
          columnNumber: y.columnNumber,
          sourceColumnNumber: y.sourceColumnNumber,
        };
        continue;
      }
      if (y.kind === "columnInsert") {
        const G = a === "undo" ? y.beforeValue : y.afterValue,
          K = Oo(y);
        if (G === y.modelValue) {
          delete v[K];
          continue;
        }
        v[K] = {
          sheetKey: y.sheetKey,
          side: y.side,
          columnNumber: y.columnNumber,
          sourceColumnNumber: y.sourceColumnNumber,
          cells: y.cells.map((Z) => ({ ...Z })),
        };
        continue;
      }
      const re = a === "undo" ? y.beforeValue : y.afterValue,
        I = Eo(y);
      if (re === y.modelValue) {
        delete c[I];
        continue;
      }
      c[I] = {
        sheetKey: y.sheetKey,
        side: y.side,
        rowNumber: y.rowNumber,
        columnNumber: y.columnNumber,
        sourceRowNumber: y.sourceRowNumber,
        sourceColumnNumber: y.sourceColumnNumber,
        value: re,
      };
    }
    return {
      pendingEdits: c,
      pendingRowDeletes: h,
      pendingRowInserts: g,
      pendingColumnDeletes: b,
      pendingColumnInserts: v,
    };
  }
  function Ps(e, t, n, r = [], l = [], s = [], a = []) {
    const c = new Map(n.map((k) => [Eo(k), k.value])),
      h = new Map(r.map((k) => [Io(k), !0])),
      g = new Map(l.map((k) => [Po(k), !0])),
      b = new Map(s.map((k) => [Vo(k), !0])),
      v = new Map(a.map((k) => [Oo(k), !0])),
      y = (k) => {
        const M = Eo(k),
          j = c.get(M);
        return j !== void 0 ? j : (c.set(M, k.modelValue), k.modelValue);
      },
      re = (k) => {
        const M = Io(k),
          j = h.get(M);
        return j !== void 0 ? j : (h.set(M, k.modelValue), k.modelValue);
      },
      I = (k) => {
        const M = Po(k),
          j = g.get(M);
        return j !== void 0 ? j : (g.set(M, k.modelValue), k.modelValue);
      },
      G = (k) => {
        const M = Vo(k),
          j = b.get(M);
        return j !== void 0 ? j : (b.set(M, k.modelValue), k.modelValue);
      },
      K = (k) => {
        const M = Oo(k),
          j = v.get(M);
        return j !== void 0 ? j : (v.set(M, k.modelValue), k.modelValue);
      },
      Z = (k) => ({
        changes: k.changes.map((M) =>
          M.kind === "rowDelete"
            ? { ...M, modelValue: re(M) }
            : M.kind === "rowInsert"
              ? { ...M, modelValue: I(M) }
              : M.kind === "columnDelete"
                ? { ...M, modelValue: G(M) }
                : M.kind === "columnInsert"
                  ? { ...M, modelValue: K(M) }
                  : { ...M, modelValue: y(M) },
        ),
      });
    return { undoStack: e.map(Z), redoStack: t.map(Z) };
  }
  function xt(e, t) {
    return e.localeCompare(t);
  }
  function Je(e, t) {
    return e - t;
  }
  function kt(e, t) {
    return Je(e ?? -1, t ?? -1);
  }
  function un(e, t) {
    return e === t ? 0 : e === "left" ? -1 : 1;
  }
  function Vs(e, t) {
    return e.sheetKey !== t.sheetKey
      ? xt(e.sheetKey, t.sheetKey)
      : e.side !== t.side
        ? un(e.side, t.side)
        : e.rowNumber !== t.rowNumber
          ? Je(e.rowNumber, t.rowNumber)
          : e.columnNumber !== t.columnNumber
            ? Je(e.columnNumber, t.columnNumber)
            : e.sourceRowNumber !== t.sourceRowNumber
              ? kt(e.sourceRowNumber, t.sourceRowNumber)
              : e.sourceColumnNumber !== t.sourceColumnNumber
                ? kt(e.sourceColumnNumber, t.sourceColumnNumber)
                : xt(e.value, t.value);
  }
  function Os(e, t) {
    return e.sheetKey !== t.sheetKey
      ? xt(e.sheetKey, t.sheetKey)
      : e.side !== t.side
        ? un(e.side, t.side)
        : e.rowNumber !== t.rowNumber
          ? Je(e.rowNumber, t.rowNumber)
          : kt(e.sourceRowNumber, t.sourceRowNumber);
  }
  function Qn(e, t) {
    return e.columnNumber !== t.columnNumber
      ? Je(e.columnNumber, t.columnNumber)
      : e.sourceColumnNumber !== t.sourceColumnNumber
        ? kt(e.sourceColumnNumber, t.sourceColumnNumber)
        : xt(e.value, t.value);
  }
  function Ls(e, t) {
    if (e.sheetKey !== t.sheetKey) return xt(e.sheetKey, t.sheetKey);
    if (e.side !== t.side) return un(e.side, t.side);
    if (e.rowNumber !== t.rowNumber) return Je(e.rowNumber, t.rowNumber);
    if (e.sourceRowNumber !== t.sourceRowNumber)
      return kt(e.sourceRowNumber, t.sourceRowNumber);
    const n = [...e.cells].sort(Qn),
      r = [...t.cells].sort(Qn);
    if (n.length !== r.length) return Je(n.length, r.length);
    for (let l = 0; l < n.length; l += 1) {
      const s = n[l],
        a = r[l],
        c = Qn(s, a);
      if (c !== 0) return c;
    }
    return 0;
  }
  function Ks(e, t) {
    return e.sheetKey !== t.sheetKey
      ? xt(e.sheetKey, t.sheetKey)
      : e.side !== t.side
        ? un(e.side, t.side)
        : e.columnNumber !== t.columnNumber
          ? Je(e.columnNumber, t.columnNumber)
          : kt(e.sourceColumnNumber, t.sourceColumnNumber);
  }
  function Zn(e, t) {
    return e.rowNumber !== t.rowNumber
      ? Je(e.rowNumber, t.rowNumber)
      : e.sourceRowNumber !== t.sourceRowNumber
        ? kt(e.sourceRowNumber, t.sourceRowNumber)
        : xt(e.value, t.value);
  }
  function As(e, t) {
    if (e.sheetKey !== t.sheetKey) return xt(e.sheetKey, t.sheetKey);
    if (e.side !== t.side) return un(e.side, t.side);
    if (e.columnNumber !== t.columnNumber)
      return Je(e.columnNumber, t.columnNumber);
    if (e.sourceColumnNumber !== t.sourceColumnNumber)
      return kt(e.sourceColumnNumber, t.sourceColumnNumber);
    const n = [...e.cells].sort(Zn),
      r = [...t.cells].sort(Zn);
    if (n.length !== r.length) return Je(n.length, r.length);
    for (let l = 0; l < n.length; l += 1) {
      const s = n[l],
        a = r[l],
        c = Zn(s, a);
      if (c !== 0) return c;
    }
    return 0;
  }
  function Ws(e) {
    return { ...e, cells: e.cells.map((t) => ({ ...t })).sort(Qn) };
  }
  function Fs(e) {
    return { ...e, cells: e.cells.map((t) => ({ ...t })).sort(Zn) };
  }
  function Hs() {
    return {
      edits: [],
      rowDeletes: [],
      rowInserts: [],
      columnDeletes: [],
      columnInserts: [],
    };
  }
  function Jn(e) {
    return {
      edits: [...(e?.edits ?? [])].map((t) => ({ ...t })).sort(Vs),
      rowDeletes: [...(e?.rowDeletes ?? [])].map((t) => ({ ...t })).sort(Os),
      rowInserts: [...(e?.rowInserts ?? [])].map(Ws).sort(Ls),
      columnDeletes: [...(e?.columnDeletes ?? [])]
        .map((t) => ({ ...t }))
        .sort(Ks),
      columnInserts: [...(e?.columnInserts ?? [])].map(Fs).sort(As),
    };
  }
  function Or(e) {
    return JSON.stringify(Jn(e));
  }
  var js = Y("<span aria-hidden=true>"),
    Bs = Y("<span class=diff-selectionValue__diff>"),
    eo = Y("<span>"),
    zs = Y('<span class="codicon codicon-lock diff-paneMeta__lock">'),
    Us = Y(
      "<div class=diff-paneMeta><div class=diff-paneMeta__name><span class=diff-paneMeta__nameText></span></div><div class=diff-paneMeta__meta><div class=diff-paneMeta__path></div><div class=diff-paneMeta__facts><span>",
    ),
    Gs = Y("<div class=diff-emptyState><div class=diff-emptyState__message>"),
    to = Y("<div class=diff-columnSpacer aria-hidden=true>"),
    qs = Y(
      '<div class="diff-paneHeader diff-pane"><div class="diff-indexCell diff-indexCell--header">#</div><div class=diff-columnsViewport><div class=diff-columnsTrack>',
    ),
    Xs = Y(
      "<div data-role=diff-column-header><span class=diff-headerLabel><span class=diff-headerText><span>",
    ),
    Ys = Y("<span class=diff-headerDescription>"),
    Qs = Y(
      '<div class="diff-sideRow diff-pane"><div data-role=diff-row-header><span class=diff-indexLabel><span></span></span></div><div class=diff-rowCellsViewport><div class=diff-rowCellsTrack>',
    ),
    Zs = Y("<button data-role=diff-cell type=button>"),
    Js = Y("<span class=diff-cell__text>"),
    eu = Y(
      "<div class=diff-pairRow style=height:27px><div class=diff-divider>",
    ),
    Lr = Y(
      '<button type=button class="diff-button diff-selectionPreviewPane__action"><span aria-hidden=true>',
    ),
    tu = Y(
      '<div><div style="flex:1 1 auto;min-width:0"></div><div class=diff-selectionPreviewPane__actions>',
    ),
    nu = Y(
      "<div><div><div class=diff-scrollbarSpacer></div><div><div style=height:1px></div></div></div><div class=diff-divider></div><div><div class=diff-scrollbarSpacer></div><div><div style=height:1px>",
    ),
    ou = Y(
      '<div class=diff-debugStats data-role=diff-debug-stats tabindex=0><span class="codicon codicon-pulse diff-debugStats__icon"aria-hidden=true></span><span class=diff-debugStats__value></span><div class=diff-debugStats__popover role=tooltip>',
    ),
    ru = Y("<div class=diff-bottomDock><div><div class=diff-divider>"),
    lu = Y(
      "<div class=diff-cellTooltip data-role=diff-cell-tooltip role=tooltip>",
    ),
    iu = Y("<div class=diff-sheetTabs__overflowMenu role=menu>"),
    su = Y(
      '<div class=diff-sheetTabs__overflow><button aria-haspopup=menu type=button><span class="codicon codicon-more diff-sheetTab__icon"aria-hidden=true></span><span class=diff-sheetTabs__overflowCount aria-hidden=true>',
    ),
    uu = Y("<span role=status>"),
    cu = Y(
      '<div class=diff-shell><header class=diff-toolbarBar><div class=diff-toolbarGroup><div class=diff-chipGroup></div></div><div class="diff-toolbarGroup diff-toolbarGroup--actions"><div class=diff-actionGroup><button type=button class="diff-button diff-button--icon"data-role=diff-prev-button><span class="codicon codicon-arrow-up diff-controlIcon"aria-hidden=true></span></button><button type=button class="diff-button diff-button--icon"data-role=diff-next-button><span class="codicon codicon-arrow-down diff-controlIcon"aria-hidden=true></span></button><button type=button class="diff-button diff-button--icon"data-role=diff-swap-button><span class="codicon codicon-arrow-swap diff-controlIcon"aria-hidden=true></span></button><button type=button class="diff-button diff-button--icon"data-role=diff-reload-button><span class="codicon codicon-refresh diff-controlIcon"aria-hidden=true></span></button><button type=button data-role=diff-view-lock-button><span aria-hidden=true></span></button><button type=button class="diff-button diff-button--icon"data-role=diff-undo-button><span class="codicon codicon-redo diff-controlIcon diff-controlIcon--flip"aria-hidden=true></span></button><button type=button class="diff-button diff-button--icon"data-role=diff-redo-button><span class="codicon codicon-redo diff-controlIcon"aria-hidden=true></span></button><button type=button data-role=diff-save-button><span aria-hidden=true></span></button></div></div></header><section class=diff-gridSection><div class=diff-comparisonViewport><div class=diff-comparisonViewport__content><div class=diff-paneMetaRow><div class=diff-pane></div><div class=diff-divider></div><div class=diff-pane></div></div></div></div></section><nav class="diff-sheetTabs diff-sheetTabs--bottom"><div class=diff-sheetTabs__viewport><div class=diff-sheetTabs__content><div class=diff-sheetTabs__list></div></div></div><div class=diff-sheetTabs__measure aria-hidden=true></div></nav><footer class=diff-statusBar><span></span><span></span><span></span><span></span><span></span><span></span><span>',
    ),
    au = Y(
      "<div class=diff-errorState><div class=diff-errorState__message></div><button type=button class=diff-button>",
    ),
    fu = Y("<div class=diff-loading>"),
    du = Y("<button type=button><span aria-hidden=true></span><span>"),
    mu = Y("<div class=diff-debugStats__line>"),
    hu = Y(
      "<div class=diff-gridLockedViewport data-role=diff-locked-rows-viewport><div class=diff-gridLockedViewportInner><div class=diff-gridBackdrop aria-hidden=true><div></div><div class=diff-gridBackdrop__divider></div><div></div></div><div class=diff-visibleRows>",
    ),
    bu = Y(
      "<div class=diff-gridShell><div class=diff-gridHeaderRow><div class=diff-divider></div></div><div class=diff-gridViewport style=overflow-x:hidden><div class=diff-gridViewportInner><div class=diff-gridBackdrop aria-hidden=true><div></div><div class=diff-gridBackdrop__divider></div><div></div></div><div class=diff-visibleRows>",
    ),
    Kr = Y(
      "<button class=diff-contextMenu__item role=menuitem type=button><span aria-hidden=true></span><span>",
    ),
    gu = Y("<div class=diff-contextMenu role=menu>"),
    wu = Y("<div class=diff-cellTooltip__line>"),
    vu = Y("<button type=button><span class=diff-sheetTab__label>"),
    Cu = Y(
      "<button class=diff-sheetTabs__overflowItem role=menuitem type=button><span class=diff-sheetTabs__overflowLabel>",
    ),
    Nu = Y(
      "<button data-role=diff-sheet-tab-measure tabindex=-1 type=button><span class=diff-sheetTab__label>",
    );
  const st = qi(),
    pu = globalThis.__XLSX_DIFF_DEBUG__ === !0,
    ge = Ci.en.diffPanel,
    Ru = 1,
    yu = 120,
    Su = 160,
    xu = 32,
    $e = 27,
    no = 8,
    ku = 800,
    Du = gr,
    $u = gr,
    Mu = 24,
    Ar = 4;
  function _u(e) {
    return Object.fromEntries(
      e.map((t) => [
        it(t.sheetKey, t.rowNumber, t.columnNumber, t.side),
        { ...t },
      ]),
    );
  }
  function Tu(e) {
    return Object.fromEntries(
      e.map((t) => [Qe(t.sheetKey, t.rowNumber, t.side), { ...t }]),
    );
  }
  function Eu(e) {
    return Object.fromEntries(
      e.map((t) => [
        pt(t.sheetKey, t.rowNumber, t.side),
        { ...t, cells: t.cells.map((n) => ({ ...n })) },
      ]),
    );
  }
  function Iu(e) {
    return Object.fromEntries(
      e.map((t) => [Rt(t.sheetKey, t.columnNumber, t.side), { ...t }]),
    );
  }
  function Pu(e) {
    return Object.fromEntries(
      e.map((t) => [
        yt(t.sheetKey, t.columnNumber, t.side),
        { ...t, cells: t.cells.map((n) => ({ ...n })) },
      ]),
    );
  }
  function Vu() {
    const e = globalThis.__XLSX_DIFF_STRINGS__;
    return {
      acceptLeft: e?.acceptLeft ?? ge.acceptLeft,
      acceptRight: e?.acceptRight ?? ge.acceptRight,
      copyToLeft: e?.copyToLeft ?? "Copy to Left",
      copyToRight: e?.copyToRight ?? "Copy to Right",
      all: e?.all ?? "All",
      close: e?.close ?? ge.close,
      currentDiff: e?.currentDiff ?? "Current Diff",
      definedNames: e?.definedNames ?? "Defined Names",
      definedNameStatus: e?.definedNameStatus ?? "Change",
      definedNameName: e?.definedNameName ?? "Name",
      definedNameScope: e?.definedNameScope ?? "Scope",
      definedNameWorkbook: e?.definedNameWorkbook ?? "Workbook",
      definedNameLeft: e?.definedNameLeft ?? "Left",
      definedNameRight: e?.definedNameRight ?? "Right",
      definedNameAdded: e?.definedNameAdded ?? "Added",
      definedNameRemoved: e?.definedNameRemoved ?? "Removed",
      definedNameVisible: e?.definedNameVisible ?? "Visible",
      definedNameHidden: e?.definedNameHidden ?? "Hidden",
      diffCells: e?.diffCells ?? "Diff Cells",
      diffRows: e?.diffRows ?? "Diff Rows",
      diffs: e?.diffs ?? "Diffs",
      emptyValue: e?.emptyValue ?? "(empty)",
      filter: e?.filter ?? ge.filter,
      freezePanes: e?.freezePanes ?? ge.freezePanes,
      lockRows: e?.lockRows ?? "Lock Rows",
      loading: e?.loading ?? "Loading diff...",
      mergedRanges: e?.mergedRanges ?? ge.mergedRanges,
      modified: e?.modified ?? ge.modified,
      moreSheets: e?.moreSheets ?? ge.moreSheets,
      nextDiff: e?.nextDiff ?? "Next Diff",
      noRows: e?.noRows ?? ge.noRows,
      noSheet: e?.noSheet ?? "No sheet selected.",
      none: e?.none ?? "None",
      prevDiff: e?.prevDiff ?? "Prev Diff",
      readOnly: e?.readOnly ?? "Read-only",
      reload: e?.reload ?? "Reload",
      rows: e?.rows ?? ge.rows,
      sameRows: e?.sameRows ?? ge.sameRows,
      sheetAdded: e?.sheetAdded ?? ge.sheetAdded,
      sheetOrder: e?.sheetOrder ?? ge.sheetOrder,
      sheetRemoved: e?.sheetRemoved ?? ge.sheetRemoved,
      sheetRenamed: e?.sheetRenamed ?? ge.sheetRenamed,
      sheetVisibility: e?.sheetVisibility ?? ge.sheetVisibility,
      sheets: e?.sheets ?? ge.sheets,
      same: e?.same ?? "Same",
      save: e?.save ?? "Save",
      selected: e?.selected ?? "Selected",
      size: e?.size ?? "Size",
      useLeftColumn: e?.useLeftColumn ?? "Use Left Column",
      useLeftRow: e?.useLeftRow ?? "Use Left Row",
      useLeftSheet: e?.useLeftSheet ?? "Use Left Sheet",
      useLeftValue: e?.useLeftValue ?? "Use Left Value ({value})",
      useRightColumn: e?.useRightColumn ?? "Use Right Column",
      useRightRow: e?.useRightRow ?? "Use Right Row",
      useRightSheet: e?.useRightSheet ?? "Use Right Sheet",
      useRightValue: e?.useRightValue ?? "Use Right Value ({value})",
      structure: e?.structure ?? ge.structure,
      swap: e?.swap ?? "Swap",
      unlockRows: e?.unlockRows ?? "Unlock Rows",
      undo: e?.undo ?? ge.undo,
      redo: e?.redo ?? ge.redo,
      visibleRows: e?.visibleRows ?? ge.visibleRows,
      viewDetails: e?.viewDetails ?? "View Details",
      workbookStructure: e?.workbookStructure ?? ge.workbookStructure,
    };
  }
  function Ou(e) {
    switch (e.status) {
      case "modified":
        return "diff-cell--modified";
      case "added":
        return "diff-cell--added";
      case "removed":
        return "diff-cell--removed";
      default:
        return e.leftPresent || e.rightPresent ? "" : "diff-cell--ghost";
    }
  }
  function Lu(e) {
    switch (e.diffTone) {
      case "modified":
        return "diff-indexCell--modified";
      case "added":
        return "diff-indexCell--added";
      case "removed":
        return "diff-indexCell--removed";
      default:
        return "";
    }
  }
  function Lo(e, t) {
    return t ? "pending" : !e || e === "equal" ? null : e;
  }
  function Ku(e) {
    return e.hasDiff ? e.diffTone : null;
  }
  function qt(e) {
    return e >= 1e3 ? `${(e / 1e3).toFixed(2)}s` : `${e}ms`;
  }
  function Ee(e) {
    return new Intl.NumberFormat().format(e);
  }
  function Ko(e, t) {
    const n = () => t().sheetKeys.has(e.key);
    return { hasPending: n, markerTone: () => Lo(Ku(e), n()) };
  }
  function bt(e, t, n) {
    return e ? (e.cells[wr(t, n)] ?? null) : null;
  }
  function Wr(e) {
    return e?.rightRowNumber !== null ? "right" : "left";
  }
  function Fr(e, t = null) {
    return (e?.status ?? t) === "removed" ? "left" : "right";
  }
  function Au(e, t, n) {
    if (!e || !t) return ge.none;
    const r = e.columns[t.columnNumber - 1],
      l = n === "left" ? (r?.leftLabel ?? "") : (r?.rightLabel ?? "");
    return !l || t.sourceRowNumber === null
      ? ge.none
      : `${l}${t.sourceRowNumber}`;
  }
  function Wu(e, t, n, r) {
    const l = t === null || !e ? [] : [`${e}${t}`];
    return (
      n && l.push(n),
      r && l.push(`fx ${r}`),
      l.join(`
`)
    );
  }
  function Fu(e) {
    const t = e.text
        .split(
          `
`,
        )
        .filter((K) => K.length > 0),
      n = t.reduce((K, Z) => Math.max(K, Z.length), 0),
      r = Math.min(320, Math.max(180, n * 7 + 24)),
      l = Math.max(44, t.length * 16 + 22),
      s = window.innerWidth,
      a = window.innerHeight,
      c = 12,
      h = 8,
      g = 10,
      b = e.clientX + h,
      v = e.clientX - h - r,
      y = e.clientY + g,
      re = e.clientY - g - l,
      I = b + r + c <= s ? b : v >= c ? v : Math.max(c, Math.min(b, s - r - c)),
      G =
        y + l + c <= a ? y : re >= c ? re : Math.max(c, Math.min(y, a - l - c));
    return { left: `${I}px`, top: `${G}px` };
  }
  function Hu(e, t, n, r, l, s) {
    const a = {
      sheetKeys: new Set(),
      rowsBySide: { left: new Set(), right: new Set() },
      columnsBySide: { left: new Set(), right: new Set() },
    };
    for (const c of Object.values(t))
      (a.sheetKeys.add(c.sheetKey),
        !(!e || c.sheetKey !== e) &&
          (a.rowsBySide[c.side].add(c.rowNumber),
          a.columnsBySide[c.side].add(c.columnNumber)));
    for (const c of Object.values(n))
      (a.sheetKeys.add(c.sheetKey),
        !(!e || c.sheetKey !== e) && a.rowsBySide[c.side].add(c.rowNumber));
    for (const c of Object.values(r))
      if ((a.sheetKeys.add(c.sheetKey), !(!e || c.sheetKey !== e))) {
        a.rowsBySide[c.side].add(c.rowNumber);
        for (const h of c.cells) a.columnsBySide[c.side].add(h.columnNumber);
      }
    for (const c of Object.values(l))
      (a.sheetKeys.add(c.sheetKey),
        !(!e || c.sheetKey !== e) &&
          a.columnsBySide[c.side].add(c.columnNumber));
    for (const c of Object.values(s))
      (a.sheetKeys.add(c.sheetKey),
        !(!e || c.sheetKey !== e) &&
          a.columnsBySide[c.side].add(c.columnNumber));
    return a;
  }
  function Hr(e, t, n) {
    return !!(
      (n[Qe(e, t.rowNumber, "left")] &&
        t.leftRowNumber !== null &&
        t.rightRowNumber === null) ||
      (n[Qe(e, t.rowNumber, "right")] &&
        t.rightRowNumber !== null &&
        t.leftRowNumber === null)
    );
  }
  function jr(e, t, n, r, l, s, a, c, h) {
    if (!e || !t) return { value: "" };
    const g = bt(e, t.rowNumber, t.columnNumber);
    return n?.sheetKey === e.key &&
      n.side === h &&
      n.rowNumber === t.rowNumber &&
      n.columnNumber === t.columnNumber
      ? { value: n.value }
      : { value: St(r, l, s, a, c, e.key, t.rowNumber, t.columnNumber, g, h) };
  }
  function ju(e) {
    return e.altKey || e.ctrlKey || e.metaKey
      ? !1
      : e.key === "Backspace" ||
          e.key === "Delete" ||
          e.code === "Backspace" ||
          e.code === "Delete";
  }
  function Bu(e, t) {
    const n = e.length > 0 ? e : t;
    return n.length > 32 ? `${n.slice(0, 31)}...` : n;
  }
  function Br(e, t) {
    return `${t.label} · ${t.diffCellCount} ${e.diffCells} · ${t.diffRowCount} ${e.diffRows}`;
  }
  function zu(e, t, n) {
    return ji(e, {
      containerWidth: t,
      getTabWidth: (r) => n[r.key] ?? yu,
      itemGap: Ru,
      overflowTriggerWidth: xu,
    });
  }
  function cn(e) {
    const t = () => (e.tone && e.tone !== "equal" ? e.tone : null);
    return P(ue, {
      get when() {
        return t();
      },
      children: (n) =>
        (() => {
          var r = js();
          return (
            U(() =>
              ae(
                r,
                he(["diff-diffMarker", `diff-diffMarker--${n()}`, e.class]),
              ),
            ),
            r
          );
        })(),
    });
  }
  function Uu(e) {
    const t = S(() => Wi(e.value, e.otherValue));
    return (() => {
      var n = eo();
      return (
        p(
          n,
          P(ue, {
            get when() {
              return e.value.length > 0;
            },
            get fallback() {
              return (() => {
                var r = eo();
                return (
                  p(r, () => e.emptyValueLabel),
                  U(() =>
                    ae(
                      r,
                      he([
                        "diff-selectionValue__empty",
                        e.otherValue.length > 0 && "diff-selectionValue__diff",
                      ]),
                    ),
                  ),
                  r
                );
              })();
            },
            get children() {
              return [
                Nt(() => t().before),
                P(ue, {
                  get when() {
                    return t().changed.length > 0;
                  },
                  get children() {
                    var r = Bs();
                    return (p(r, () => t().changed), r);
                  },
                }),
                Nt(() => t().after),
              ];
            },
          }),
        ),
        U(() => ae(n, e.class)),
        n
      );
    })();
  }
  function zr(e) {
    return (() => {
      var t = Us(),
        n = t.firstChild,
        r = n.firstChild,
        l = n.nextSibling,
        s = l.firstChild,
        a = s.nextSibling,
        c = a.firstChild;
      return (
        p(r, () => e.file?.title ?? e.strings.none),
        p(
          n,
          P(ue, {
            get when() {
              return e.file?.isReadonly;
            },
            get children() {
              var h = zs();
              return (
                U(
                  (g) => {
                    var b = e.strings.readOnly,
                      v = e.strings.readOnly;
                    return (
                      b !== g.e && L(h, "title", (g.e = b)),
                      v !== g.t && L(h, "aria-label", (g.t = v)),
                      g
                    );
                  },
                  { e: void 0, t: void 0 },
                ),
                h
              );
            },
          }),
          null,
        ),
        p(s, () => e.file?.path ?? e.strings.none),
        p(c, () => `${e.strings.size}: ${e.file?.sizeLabel ?? e.strings.none}`),
        p(
          a,
          P(ue, {
            get when() {
              return e.file?.modifiedLabel;
            },
            children: (h) =>
              (() => {
                var g = eo();
                return (p(g, () => `${e.strings.modified}: ${h()}`), g);
              })(),
          }),
          null,
        ),
        p(
          a,
          P(je, {
            get each() {
              return e.file?.detailFacts ?? [];
            },
            children: (h) =>
              (() => {
                var g = eo();
                return (
                  p(g, () => `${h.label}: ${h.value}`),
                  U(() => L(g, "title", h.title ?? h.value)),
                  g
                );
              })(),
          }),
          null,
        ),
        U(
          (h) => {
            var g = e.file?.path ?? e.strings.none,
              b = e.file?.path ?? e.strings.none;
            return (
              g !== h.e && L(n, "title", (h.e = g)),
              b !== h.t && L(s, "title", (h.t = b)),
              h
            );
          },
          { e: void 0, t: void 0 },
        ),
        t
      );
    })();
  }
  function Ur(e) {
    return (() => {
      var t = Gs(),
        n = t.firstChild;
      return (p(n, () => e.message), t);
    })();
  }
  function Gu(e) {
    return P(Gi, {
      class: "diff-cell__input",
      get value() {
        return e.edit.value;
      },
      get onUpdateDraft() {
        return e.onUpdateDraft;
      },
      get onCommit() {
        return e.onCommit;
      },
      get onCancel() {
        return e.onCancel;
      },
    });
  }
  function Gr(e, t, n, r, l, s) {
    return !(
      (n === "left" ? e.leftFile : e.rightFile)?.isReadonly ||
      !(n === "left" ? t.leftName : t.rightName) ||
      r === null ||
      l === null ||
      (s === "added" && n === "left") ||
      (s === "removed" && n === "right")
    );
  }
  function Ao(e, t, n, r, l) {
    return (n === "left" ? e.leftFile : e.rightFile)?.isReadonly ||
      !(n === "left" ? t.leftName : t.rightName)
      ? !1
      : r > 0 && l > 0;
  }
  function oo(e) {
    return e === "left" ? "right" : "left";
  }
  function qr(e, t) {
    if (e.columnCount <= 0 || e.rowCount <= 0) return null;
    if (t === "diffs") {
      const s = e.diffCells[0];
      if (s) {
        const a = e.rows.find((g) => g.rowNumber === s.rowNumber) ?? null,
          c = bt(e, s.rowNumber, s.columnNumber),
          h = Fr(c, s.status);
        return { selection: Ze(e, a, s.rowNumber, s.columnNumber, h), side: h };
      }
    }
    const n = Dr(e.rows, t),
      r = n.find((s) => s.rowNumber === 1) ?? n[0] ?? e.rows[0] ?? null;
    if (!r) return null;
    const l = Wr(r);
    return { selection: Ze(e, r, r.rowNumber, 1, l), side: l };
  }
  function Xr(e, t, n) {
    if (e.length === 0) return [];
    const r = Math.min(Du, e.length),
      l = Math.max(0, t - Mu),
      s = Math.min(l, Math.max(0, e.length - r)),
      a = Math.min(e.length, Math.max(n, s + r)),
      c = Math.max(0, a - r),
      h = Math.min(e.length, c + r);
    return e.slice(c, h).map((g) => g.rowNumber);
  }
  function qu(e, t, n) {
    if (e <= 0) return null;
    const r = Math.min($u, e),
      l = Math.max(0, t - Ar),
      s = Math.min(l, Math.max(0, e - r)),
      a = Math.max(1, n - t),
      c = Math.min(e, Math.max(n + Ar, s + Math.max(r, a))),
      h = s + 1,
      g = Math.max(h, c);
    return { startColumn: h, endColumn: g };
  }
  function Xu(e, t, n, r) {
    if (t.length === 0 || e.columnCount <= 0) return !0;
    const l = e.loadedColumnRange;
    if (!l || n < l.startColumn || r > l.endColumn) return !1;
    const s = new Set(e.loadedRows);
    return t.every((a) => s.has(a));
  }
  // Native elements, textContent and the existing reactive render effect:
  // workbook formulas and defined-name strings must never be treated as HTML.
  function renderDefinedNamesPanel(changes, strings) {
    const details = document.createElement("details");
    details.className = "diff-definedNames";
    details.dataset.role = "diff-defined-names";
    details.open = true;

    const summary = document.createElement("summary");
    const title = document.createElement("span");
    title.textContent = strings.definedNames;
    const count = document.createElement("span");
    count.className = "diff-definedNames__count";
    summary.append(title, count);

    const scroll = document.createElement("div");
    scroll.className = "diff-definedNames__scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", strings.definedNames);
    const table = document.createElement("table");
    table.setAttribute("aria-label", strings.definedNames);
    const head = table.createTHead().insertRow();
    for (const label of [
      strings.definedNameStatus,
      strings.definedNameName,
      strings.definedNameScope,
      strings.definedNameLeft,
      strings.definedNameRight,
    ]) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = label;
      head.append(cell);
    }
    const body = table.createTBody();
    scroll.append(table);
    details.append(summary, scroll);

    const labels = {
      added: strings.definedNameAdded,
      removed: strings.definedNameRemoved,
      modified: strings.modified,
    };
    function sideCell(row, entry, tone) {
      const cell = row.insertCell();
      if (!entry) {
        cell.className = "diff-definedNames__missing";
        cell.textContent = strings.none;
        return;
      }
      if (tone) cell.classList.add(`diff-definedNames__value--${tone}`);
      const value = document.createElement("code");
      value.textContent = entry.value || strings.emptyValue;
      const visibility = document.createElement("span");
      visibility.className = "diff-definedNames__visibility";
      visibility.textContent = entry.hidden
        ? strings.definedNameHidden
        : strings.definedNameVisible;
      cell.append(value, visibility);
    }
    U(() => {
      const items = changes();
      count.textContent = String(items.length);
      const fragment = document.createDocumentFragment();
      for (const item of items) {
        const row = document.createElement("tr");
        row.dataset.kind = item.kind;
        const status = row.insertCell();
        status.className = `diff-definedNames__status diff-definedNames__status--${item.kind}`;
        status.textContent = labels[item.kind] ?? item.kind;
        row.insertCell().textContent = item.name;
        row.insertCell().textContent =
          item.scope ?? strings.definedNameWorkbook;
        sideCell(row, item.left, item.kind === "added" ? null : "removed");
        sideCell(row, item.right, item.kind === "removed" ? null : "added");
        fragment.append(row);
      }
      body.replaceChildren(fragment);
    });
    return details;
  }

  function Yu() {
    let e,
      t,
      n,
      r,
      l,
      s,
      a,
      c,
      h,
      g,
      b,
      v,
      y,
      re,
      I = 0,
      G = 0,
      K = 0,
      Z = {},
      k = {},
      M = {},
      j = {},
      te = {},
      ce = !1,
      Ce = null,
      F = null,
      le = null,
      ve = 0,
      fe = null;
    const [$, Fe] = z(is()),
      [gt, Lt] = z("all"),
      [Kt, qe] = z(0),
      [Ie, wt] = z(!1),
      [pe, Pe] = z(null),
      [ut, xe] = z("right"),
      [Be, se] = z(null),
      [de, _e] = z(null),
      [et, Ve] = z({}),
      [an, fn] = z({}),
      [Dt, tt] = z({}),
      [dn, mn] = z({}),
      [$t, nt] = z({}),
      [hn, bn] = z({}),
      [Mt, ot] = z({}),
      [gn, wn] = z({}),
      [_t, rt] = z({}),
      [vn, Cn] = z({}),
      [Nn, Xt] = z(!1),
      [ro, Qr] = z("idle"),
      [Zr, Qu] = z(null);
    let Jr = 0;
    const Xe = () =>
        Nn() ||
        ro() === "prepare" ||
        ro() === "refreshing" ||
        ro() === "refreshFailed",
      [Wo, pn] = z([]),
      [Fo, Rn] = z([]),
      [Zu, lo] = z({}),
      [Ho, ct] = z(0),
      [jo, Yt] = z(0),
      [Ju, ec] = z(480),
      [Bo, tc] = z(480),
      [el, nc] = z(480),
      [yn, zo] = z(0),
      [At, oc] = z(0),
      [rc, lc] = z(0),
      [ic, sc] = z(Ut),
      [uc, cc] = z(0),
      [ac, fc] = z({}),
      [io, so] = z(!1),
      [Uo, Oe] = z(null),
      [dc, Go] = z(null),
      [uo, co] = z(null),
      x = Vu(),
      X = () => $().document.comparison,
      definedNameChanges = S(() => X().definedNameChanges),
      O = () => X().activeSheet,
      tl = S(() => new Map((O()?.rows ?? []).map((o) => [o.rowNumber, o]))),
      nl = S(
        () =>
          uo()
            ?.text.split(
              `
`,
            )
            .filter((o) => o.length > 0) ?? [],
      ),
      mc = S(() => {
        const o = uo();
        if (o) return Fu(o);
      }),
      Wt = S(() => {
        const o = de();
        return o ? Mo(et(), o) : et();
      }),
      Qt = S(() => Dt()),
      Zt = S(() => $t()),
      Jt = S(() => Mt()),
      en = S(() => _t()),
      ze = S(() => ({ ...an(), ...Wt() })),
      vt = S(() => ({ ...dn(), ...Qt() })),
      Tt = S(() => ({ ...hn(), ...Zt() })),
      Et = S(() => ({ ...gn(), ...Jt() })),
      It = S(() => ({ ...vn(), ...en() })),
      ao = () => {
        ve && (window.clearTimeout(ve), (ve = 0));
      },
      Re = () => {
        (ao(), (fe = null), co(null));
      },
      ol = (o, i, u, f) => {
        if (!i) {
          Re();
          return;
        }
        const d = { key: o, text: i, clientX: u, clientY: f };
        if (uo()?.key === o) {
          (ao(), (fe = null), co(d));
          return;
        }
        if (fe?.key === o) {
          fe = d;
          return;
        }
        (ao(),
          (fe = d),
          co(null),
          (ve = window.setTimeout(() => {
            ((ve = 0), !(!fe || fe.key !== o) && (co(fe), (fe = null)));
          }, ku)));
      },
      hc = () => {
        const o = a?.clientWidth ?? c?.clientWidth ?? 0;
        oc(o);
      },
      bc = () => {
        const o = e?.clientHeight ?? 0,
          i = t?.offsetHeight ?? 0,
          u = n?.offsetHeight ?? $e,
          f = l?.offsetHeight ?? 0,
          d = o - i - u - f;
        return d > 0 ? d : 480;
      },
      Ke = () => {
        hc();
        const o = bc(),
          i = pr({
            lockedRowCount: at().length,
            rowHeight: $e,
            availableViewportHeight: o,
          }),
          u = Math.max(0, o - i);
        (ec(o),
          nc(u),
          tc(s?.clientHeight ?? u),
          lc(s ? Math.max(0, s.offsetWidth - s.clientWidth) : 0));
      },
      qo = () => {
        K && (cancelAnimationFrame(K), (K = 0));
      },
      fo = () => {
        (qo(),
          (K = requestAnimationFrame(() => {
            ((K = 0), kn() && Ke());
          })));
      },
      rl = () => {
        sc(Yi(Ut));
      },
      mo = () => {
        cc(Sr(b));
      },
      ho = () => {
        fc(
          Qi(y, {
            itemSelector: '[data-role="diff-sheet-tab-measure"]',
            maxWidth: Su,
          }),
        );
      };
    ir(() => {
      const o = (d) => {
          const C = d.data;
          if (zi(C)) {
            if (C.type === "session:save") {
              if (C.requestId < Jr) return;
              ((Jr = C.requestId),
                C.phase === "prepare" && Jo(C.requestId),
                Qr(C.phase),
                Qu(C.message ?? null),
                C.phase === "failed"
                  ? si(() => {
                      (Ve({ ...an(), ...et() }),
                        tt({ ...dn(), ...Dt() }),
                        nt({ ...hn(), ...$t() }),
                        ot({ ...gn(), ...Mt() }),
                        rt({ ...vn(), ..._t() }),
                        fn({}),
                        mn({}),
                        bn({}),
                        wn({}),
                        Cn({}),
                        Xt(!1));
                    })
                  : C.phase === "idle" && Xt(!1));
              return;
            }
            Fe((w) => ss(w, C));
          }
        },
        i = () => {
          (Re(), Ke(), rl(), mo(), ho());
        },
        u = (d) => {
          const C = d.key.toLowerCase(),
            w = d.ctrlKey || d.metaKey;
          if (Ie() && (d.key === "Escape" || d.code === "Escape")) {
            (d.preventDefault(), wt(!1));
            return;
          }
          if (w && C === "s") {
            (d.preventDefault(), Jo());
            return;
          }
          if (
            d.target instanceof Element &&
            d.target.closest(".diff-definedNames")
          )
            return;
          if (!Xi(d.target)) {
            if (!d.altKey && w) {
              if (C === "z" && !d.shiftKey) {
                yl() && (d.preventDefault(), _l());
                return;
              }
              if (
                (C === "z" && d.shiftKey) ||
                (C === "y" && d.ctrlKey && !d.metaKey && !d.shiftKey)
              ) {
                Sl() && (d.preventDefault(), Tl());
                return;
              }
            }
            ju(d) && (d.preventDefault(), jc());
          }
        };
      (window.addEventListener("message", o),
        window.addEventListener("resize", i),
        document.addEventListener("keydown", u),
        st.postMessage(Bi()),
        Ke(),
        rl(),
        mo(),
        ho());
      const f =
        typeof ResizeObserver > "u"
          ? null
          : new ResizeObserver(() => {
              (Ke(), mo(), ho());
            });
      (f?.observe(document.body),
        s && f?.observe(s),
        a && f?.observe(a),
        c && f?.observe(c),
        b && f?.observe(b),
        Hn(() => {
          (I && cancelAnimationFrame(I),
            G && cancelAnimationFrame(G),
            ao(),
            qo(),
            window.removeEventListener("message", o),
            window.removeEventListener("resize", i),
            document.removeEventListener("keydown", u),
            f?.disconnect());
        }));
    });
    const ll = S(() => {
        const o = O();
        return o ? o.rows.filter((i) => !Hr(o.key, i, vt())) : [];
      }),
      il = S(() => {
        const o = O();
        return o
          ? Math.max(
              0,
              Math.min(
                Math.trunc(Zu()[o.key] ?? 0),
                Math.max(o.rowCount - 1, 0),
              ),
            )
          : 0;
      }),
      gc = S(() => Dr(ll(), gt())),
      sl = S(() =>
        cs({ allRows: ll(), filteredRows: gc(), lockedRowCount: il() }),
      ),
      at = S(() => sl().lockedRows),
      Sn = S(() => sl().bodyRows),
      bo = S(() => [...at(), ...Sn()]),
      xn = S(() => Sn().length),
      go = S(() => Math.max(0, Math.floor(jo() / $e) - no)),
      wc = S(() => Math.ceil(Math.max(Bo(), $e) / $e) + no * 2),
      ul = S(() => Math.min(xn(), go() + wc())),
      cl = S(() => Sn().slice(go(), ul())),
      vc = S(() => go() * $e),
      al = S(() => xn() * $e),
      Xo = S(() =>
        pr({
          lockedRowCount: at().length,
          rowHeight: $e,
          availableViewportHeight: Ju(),
        }),
      ),
      fl = S(() => at().length),
      wo = S(() => Math.max(0, Math.floor(Ho() / $e) - no)),
      Cc = S(() => Math.ceil(Math.max(Xo(), $e) / $e) + no * 2),
      dl = S(() => Math.min(fl(), wo() + Cc())),
      ml = S(() => at().slice(wo(), dl())),
      Nc = S(() => wo() * $e),
      hl = S(() => fl() * $e),
      kn = S(() => bo().length > 0 && (O()?.columnCount ?? 0) > 0);
    (we(() => {
      (O()?.key, Re());
    }),
      we(() => {
        (de() || Uo()) && Re();
      }),
      we(() => {
        if (!kn()) {
          (qo(),
            (s = void 0),
            (n = void 0),
            (r = void 0),
            (a = void 0),
            (c = void 0),
            (h = void 0),
            (g = void 0));
          return;
        }
        (queueMicrotask(() => {
          kn() && Ke();
        }),
          fo());
      }),
      we(() => {
        (at().length,
          queueMicrotask(() => {
            kn() && Ke();
          }),
          fo());
      }));
    const Dn = S(() => {
        const o = O();
        return o
          ? yi({
              columnWidths: o.columns.map((i) => i.columnWidth),
              maximumDigitWidth: ic(),
              fallbackPixelWidth: zt,
            })
          : null;
      }),
      Ae = S(() => {
        const o = O(),
          i = Dn();
        if (!o || !i)
          return {
            columns: [],
            startIndex: 0,
            endIndex: 0,
            leadingSpacerWidth: 0,
            trailingSpacerWidth: 0,
            totalWidth: 0,
          };
        const u = xi(i, yn(), At(), 2);
        return {
          columns: o.columns.slice(u.startIndex, u.endIndex),
          startIndex: u.startIndex,
          endIndex: u.endIndex,
          leadingSpacerWidth: u.leadingSpacerWidth,
          trailingSpacerWidth: u.trailingSpacerWidth,
          totalWidth: i.totalWidth,
        };
      }),
      pc = S(() => Ae().columns.map((o) => o.columnNumber)),
      tn = S(() => Ae().totalWidth),
      $n = S(() => tn() > At() + 1),
      bl = S(() => xn() === 0 && at().length > 0),
      Yo = S(() =>
        Vi({
          isFilteredView: gt() !== "all",
          totalRowCount: xn(),
          rowHeight: $e,
          availableViewportHeight: el(),
          includeHorizontalScrollbar: !1,
        }),
      ),
      gl = S(() =>
        Pi({
          totalRowCount: xn(),
          rowHeight: $e,
          availableViewportHeight: el(),
          includeHorizontalScrollbar: !1,
        }),
      ),
      nn = S(() => (bl() ? "locked-only" : Yo() ? "compact" : "fill")),
      wl = S(() => nn() !== "fill" && $n()),
      Rc = S(() => (bl() ? 0 : Yo() ? gl() : Math.max(al(), Bo()))),
      vl = S(() => ({
        width: `${tn()}px`,
        transform: `translateX(-${yn()}px)`,
      })),
      Qo = S(() => {
        const o = X().debugStats,
          i = O();
        if (!pu || !o || !i) return null;
        const u = $r(
            ml().map((w) => w.rowNumber),
            cl().map((w) => w.rowNumber),
          ),
          f = Ae().columns,
          d = i.loadedColumnRange,
          C = o.sheetStatsByKey?.[i.key] ?? null;
        return {
          ...o,
          activeSheetLabel: i.label,
          activeSheetStats: C,
          renderedRowCount: u.length,
          renderedColumnCount: f.length,
          visibleRowRange: u.length > 0 ? `${u[0]}-${u[u.length - 1]}` : "none",
          visibleColumnRange:
            f.length > 0
              ? `${f[0].leftLabel}-${f[f.length - 1].leftLabel}`
              : "none",
          loadedRowCount: i.loadedRows.length,
          loadedColumnRange: d ? `${d.startColumn}-${d.endColumn}` : "none",
          sheetRowCount: i.rowCount,
          sheetColumnCount: i.columnCount,
        };
      }),
      yc = S(() => {
        const o = Qo();
        return o
          ? o.activeSheetStats
            ? `Sheet ${qt(o.activeSheetStats.loadDurationMs)} · ${Ee(o.activeSheetStats.leftCellCount + o.activeSheetStats.rightCellCount)} cells · ${o.renderedRowCount}r ${o.renderedColumnCount}c`
            : `${qt(o.loadDurationMs)} · ${Ee(o.leftCellCount + o.rightCellCount)} cells · ${o.renderedRowCount}r ${o.renderedColumnCount}c`
          : "";
      }),
      Sc = S(() => {
        const o = Qo();
        if (!o) return [];
        const i = o.activeSheetStats;
        return [
          { text: `Path: ${o.diffPath}`, indent: 0 },
          ...(o.fallbackReason
            ? [{ text: `Fallback: ${o.fallbackReason}`, indent: 0 }]
            : []),
          ...(i
            ? [
                {
                  text: `Active sheet profile: ${o.activeSheetLabel}`,
                  indent: 0,
                },
                { text: `Sheet total: ${qt(i.loadDurationMs)}`, indent: 0 },
                ...i.timings.map((u) => ({
                  text: `${u.label}: ${qt(u.durationMs)}`,
                  indent: u.indent ?? 0,
                })),
                {
                  text: `Sheet cells: left ${Ee(i.leftCellCount)}, right ${Ee(i.rightCellCount)}`,
                  indent: 0,
                },
                {
                  text: `Sheet diffs: ${Ee(i.diffRowCount)} rows, ${Ee(i.diffCellCount)} cells`,
                  indent: 0,
                },
                {
                  text: `Sheet size: ${Ee(i.rowCount)} rows, ${Ee(i.columnCount)} columns`,
                  indent: 0,
                },
              ]
            : [{ text: `Active sheet: ${o.activeSheetLabel}`, indent: 0 }]),
          { text: `Workbook total: ${qt(o.loadDurationMs)}`, indent: 0 },
          ...o.timings.map((u) => ({
            text: `${u.label}: ${qt(u.durationMs)}`,
            indent: u.indent ?? 0,
          })),
          {
            text: `Generated cells: left ${Ee(o.leftCellCount)}, right ${Ee(o.rightCellCount)}`,
            indent: 0,
          },
          { text: `Sheets: ${Ee(o.sheetCount)}`, indent: 0 },
          {
            text: `Workbook size: ${Ee(o.totalRowCount)} rows, ${Ee(o.totalColumnCount)} columns`,
            indent: 0,
          },
          ...(i
            ? []
            : [
                {
                  text: `Active sheet size: ${Ee(o.sheetRowCount)} rows, ${Ee(o.sheetColumnCount)} columns`,
                  indent: 0,
                },
              ]),
          { text: `Loaded rows: ${Ee(o.loadedRowCount)}`, indent: 0 },
          { text: `Loaded columns: ${o.loadedColumnRange}`, indent: 0 },
          { text: `Visible rows: ${o.visibleRowRange}`, indent: 0 },
          { text: `Visible columns: ${o.visibleColumnRange}`, indent: 0 },
          {
            text: `Rendered: ${o.renderedRowCount} rows, ${o.renderedColumnCount} columns`,
            indent: 0,
          },
        ];
      });
    we(() => {
      const o = tn(),
        i = At();
      zo((u) => Mr(u, o, i));
    });
    let Cl = null,
      Nl = -1,
      pl = null;
    (we(() => {
      const o = $(),
        i = O()?.key ?? null;
      if (i !== Cl) {
        ((Cl = i),
          (le = null),
          qe(0),
          wt(!1),
          _e(null),
          Oe(null),
          se(null),
          Lt("all"));
        const u = O();
        if (u && u.rowCount > 0 && u.columnCount > 0) {
          const f = qr(u, "all");
          (Pe(f?.selection ?? null), f && xe(f.side));
        } else Pe(null);
        (zo(0),
          ct(0),
          Yt(0),
          s && (s.scrollTop = 0),
          r && (r.scrollTop = 0),
          queueMicrotask(() => {
            (Ke(),
              mo(),
              ho(),
              ct(0),
              Yt(0),
              s && (s.scrollTop = 0),
              r && (r.scrollTop = 0),
              h && (h.scrollLeft = 0),
              g && (g.scrollLeft = 0));
          }));
      }
      if (!o.ui.pendingEdits.clearRequested) {
        const u = Jn(o.ui.pendingEdits.replacePendingState ?? Hs()),
          f = Or(u);
        f !== Ce &&
          ((Ce = f),
          (ce = !1),
          (Z = {}),
          (k = {}),
          (M = {}),
          (j = {}),
          (te = {}),
          Xt(!1),
          Co(),
          fn({}),
          mn({}),
          bn({}),
          wn({}),
          Cn({}),
          Ve(_u(u.edits)),
          tt(Tu(u.rowDeletes)),
          nt(Eu(u.rowInserts)),
          ot(Iu(u.columnDeletes)),
          rt(Pu(u.columnInserts)));
      }
      if (o.ui.pendingEdits.clearRequested && o.pendingEditsRevision !== Nl) {
        Nl = o.pendingEditsRevision;
        const u = an(),
          f = dn(),
          d = hn(),
          C = gn(),
          w = vn(),
          R = Object.keys(Z).length > 0 ? Z : { ...u },
          N = Object.keys(k).length > 0 ? k : { ...f },
          T = Object.keys(M).length > 0 ? M : { ...d },
          A = Object.keys(j).length > 0 ? j : { ...C },
          D = Object.keys(te).length > 0 ? te : { ...w },
          H = Object.values(R).map((ne) => ({ ...ne })),
          _ = Object.values(N).map((ne) => ({ ...ne })),
          J = Object.values(T).map((ne) => ({
            ...ne,
            cells: ne.cells.map((dt) => ({ ...dt })),
          })),
          Le = Object.values(A).map((ne) => ({ ...ne })),
          me = Object.values(D).map((ne) => ({
            ...ne,
            cells: ne.cells.map((dt) => ({ ...dt })),
          })),
          He = ce,
          ke = _r(u, O()),
          ft = Tr(f, O()),
          Ye = Er(d, O()),
          on = Ir(C, O()),
          Pt = Pr(w, O());
        if ((Xt(!1), He)) {
          const ne = Ps(Wo(), Fo(), H, _, J, Le, me);
          (pn(ne.undoStack), Rn(ne.redoStack));
        } else Co();
        (fn(ke),
          mn(ft),
          bn(Ye),
          wn(on),
          Cn(Pt),
          Ve((ne) => (Object.keys(R).length > 0 ? Ns(ne, R) : {})),
          tt((ne) => (Object.keys(N).length > 0 ? $s(ne, N) : {})),
          nt((ne) => (Object.keys(T).length > 0 ? Ms(ne, T) : {})),
          ot((ne) => (Object.keys(A).length > 0 ? _s(ne, A) : {})),
          rt((ne) => (Object.keys(D).length > 0 ? Ts(ne, D) : {})),
          (ce =
            Object.keys(ke).length > 0 ||
            Object.keys(ft).length > 0 ||
            Object.keys(Ye).length > 0 ||
            Object.keys(on).length > 0 ||
            Object.keys(Pt).length > 0),
          ce || ((Z = {}), (k = {}), (M = {}), (j = {}), (te = {})));
      }
    }),
      we(() => {
        const o = Yo();
        pl !== o &&
          ((pl = o),
          queueMicrotask(() => {
            kn() && Ke();
          }),
          fo());
      }),
      we(() => {
        (Ie(),
          queueMicrotask(() => {
            O() && Ke();
          }),
          fo());
      }),
      we(() => {
        const o = O();
        if (!o) {
          le = null;
          return;
        }
        const i = $r(Xr(Sn(), go(), ul()), Xr(at(), wo(), dl())),
          u = qu(o.columnCount, Ae().startIndex, Ae().endIndex);
        if (!u) {
          le = null;
          return;
        }
        if (Xu(o, i, u.startColumn, u.endColumn)) {
          le = null;
          return;
        }
        const f = [
          $().pendingEditsRevision,
          o.key,
          u.startColumn,
          u.endColumn,
          i.join(","),
        ].join(":");
        f !== le &&
          ((le = f),
          st.postMessage({
            type: "requestActiveSheetData",
            sheetKey: o.key,
            rowNumbers: i,
            startColumn: u.startColumn,
            endColumn: u.endColumn,
          }));
      }),
      we(() => {
        $().mode === "error" && Xt(!1);
      }),
      we(() => {
        const o = Jn({
            edits: Object.values(ze()),
            rowDeletes: Object.values(vt()),
            rowInserts: Object.values(Tt()),
            columnDeletes: Object.values(Et()),
            columnInserts: Object.values(It()),
          }),
          i = Or(o);
        i !== F &&
          ((F = i),
          st.postMessage({
            type: "pendingStateChanged",
            sourceRevision: $().document.comparison.sourceRevision,
            pendingState: o,
          }));
      }),
      we(() => {
        const o = O();
        ($().renderCount,
          fn((i) => _r(i, o)),
          mn((i) => Tr(i, o)),
          bn((i) => Er(i, o)),
          wn((i) => Ir(i, o)),
          Cn((i) => Pr(i, o)));
      }),
      we(() => {
        const o = bo(),
          i = O(),
          u = pe(),
          f = ut();
        if (!i || o.length === 0 || i.columnCount === 0) {
          u && Pe(null);
          return;
        }
        if (!u || !o.some((w) => w.rowNumber === u.rowNumber)) {
          const w = o[0] ?? null;
          if (!w) return;
          const R = Wr(w);
          (Pe(Ze(i, w, w.rowNumber, 1, R)), xe(R));
          return;
        }
        const d = o.find((w) => w.rowNumber === u.rowNumber) ?? null;
        if (!d) return;
        if (u.columnNumber > i.columnCount) {
          Pe(Ze(i, d, u.rowNumber, i.columnCount, f));
          return;
        }
        const C = Ze(i, d, u.rowNumber, u.columnNumber, f);
        (C.sourceRowNumber !== u.sourceRowNumber ||
          C.sourceColumnNumber !== u.sourceColumnNumber) &&
          Pe(C);
      }),
      we(() => {
        const o = Math.max(0, al() - Bo());
        jo() > o && Yt(o);
      }),
      we(() => {
        const o = Math.max(0, hl() - Xo());
        Ho() > o && ct(o);
      }),
      we(() => {
        const o = yn();
        (h && h.scrollLeft !== o && (h.scrollLeft = o),
          g && g.scrollLeft !== o && (g.scrollLeft = o));
      }),
      we(() => {
        const o = jo();
        s && s.scrollTop !== o && (s.scrollTop = o);
      }),
      we(() => {
        const o = Ho();
        r && r.scrollTop !== o && (r.scrollTop = o);
      }));
    const xc = (o) => {
        const i = Dn();
        !i ||
          At() <= 0 ||
          po(
            fs({
              columnLayout: i,
              columnNumber: o,
              scrollLeft: yn(),
              viewportWidth: At(),
            }),
          );
      },
      kc = (o) => {
        const i = at().findIndex((d) => d.rowNumber === o);
        if (i >= 0) {
          const d = i * $e;
          (r?.scrollTo({ top: d, behavior: "auto" }), ct(d));
          return;
        }
        if (!s) return;
        const u = Sn().findIndex((d) => d.rowNumber === o);
        if (u < 0) return;
        const f = u * $e;
        (s.scrollTo({ top: f, behavior: "auto" }), Yt(f));
      };
    (we(() => {
      const o = O()?.key ?? null,
        i = At(),
        u = pe();
      !o ||
        i <= 0 ||
        !u ||
        lt(() => {
          xc(u.columnNumber);
        });
    }),
      we(() => {
        if (!io()) return;
        const o = (u) => {
            const f = u.target;
            f instanceof Node && (v?.contains(f) || so(!1));
          },
          i = (u) => {
            u.key === "Escape" && so(!1);
          };
        (document.addEventListener("pointerdown", o),
          document.addEventListener("keydown", i),
          Hn(() => {
            (document.removeEventListener("pointerdown", o),
              document.removeEventListener("keydown", i));
          }));
      }),
      we(() => {
        if (!Uo()) return;
        const o = (u) => {
            const f = u.target;
            (f instanceof Node && re?.contains(f)) || Oe(null);
          },
          i = (u) => {
            u.key === "Escape" && Oe(null);
          };
        (document.addEventListener("pointerdown", o),
          document.addEventListener("keydown", i),
          Hn(() => {
            (document.removeEventListener("pointerdown", o),
              document.removeEventListener("keydown", i));
          }));
      }));
    const vo = S(() => yr(X().sheets, zu(X().sheets, uc(), ac()))),
      Mn = S(() => Hu(O()?.key ?? null, ze(), vt(), Tt(), Et(), It())),
      Rl = S(
        () =>
          Object.keys(Wt()).length > 0 ||
          Object.keys(Qt()).length > 0 ||
          Object.keys(Zt()).length > 0 ||
          Object.keys(Jt()).length > 0 ||
          Object.keys(en()).length > 0,
      ),
      yl = S(() => Wo().length > 0 && !Xe()),
      Sl = S(() => Fo().length > 0 && !Xe()),
      xl = S(() => (O()?.diffCells.length ?? 0) > 0),
      _n = S(() => il() > 0),
      kl = S(() => (_n() ? x.unlockRows : x.lockRows)),
      Dc = S(() => {
        if (_n()) return !0;
        const o = O(),
          i = pe();
        return !!(o && i && i.rowNumber > 1);
      }),
      $c = S(() => pe()?.columnNumber ?? null),
      Mc = S(() => Au(O(), pe(), ut())),
      Dl = S(() => jr(O(), pe(), de(), ze(), vt(), Tt(), Et(), It(), "left")),
      $l = S(() => jr(O(), pe(), de(), ze(), vt(), Tt(), Et(), It(), "right")),
      _c = S(() => {
        const o = O();
        return !o || o.diffCells.length === 0
          ? x.none
          : `${Math.min(Kt() + 1, o.diffCells.length)}/${o.diffCells.length}`;
      }),
      Tc = S(() => {
        switch (gt()) {
          case "diffs":
            return x.diffs;
          case "same":
            return x.same;
          default:
            return x.all;
        }
      }),
      Ml = S(() => Ei(O()?.rowCount ?? 0)),
      Ec = S(() => ({
        "--diff-header-height": O()?.columns.some(
          (o) => o.leftDescription || o.rightDescription,
        )
          ? "74px"
          : `${$e}px`,
        "--diff-row-header-width": `${Ml()}px`,
        "--diff-viewport-scrollbar-width": `${rc()}px`,
        "--diff-comparison-min-width": `${Ii(Ml())}px`,
      })),
      Ic = () => {
        const o = O();
        if (!o) return;
        if ((Re(), de() && Ue("commit"), Oe(null), _n())) {
          (lo((u) => {
            if (!Object.hasOwn(u, o.key)) return u;
            const f = { ...u };
            return (delete f[o.key], f);
          }),
            ct(0),
            r && (r.scrollTop = 0));
          return;
        }
        const i = Math.max(0, (pe()?.rowNumber ?? 1) - 1);
        i <= 0 ||
          (lo((u) => ({ ...u, [o.key]: i })), ct(0), r && (r.scrollTop = 0));
      };
    function Co() {
      (pn([]), Rn([]));
    }
    const Pc = (o) => {
        const i = it(o.sheetKey, o.rowNumber, o.columnNumber, o.side),
          u = an()[i]?.value;
        if (u !== void 0) return u;
        const f = O();
        if (!f || f.key !== o.sheetKey) return "";
        const d = bt(f, o.rowNumber, o.columnNumber);
        return St(
          {},
          {},
          {},
          {},
          {},
          f.key,
          o.rowNumber,
          o.columnNumber,
          d,
          o.side,
        );
      },
      Vc = (o) => {
        if (dn()[Qe(o.sheetKey, o.rowNumber, o.side)]) return !0;
        const u = O();
        return !u || u.key !== o.sheetKey
          ? !1
          : Hr(
              u.key,
              {
                rowNumber: o.rowNumber,
                leftRowNumber: o.side === "left" ? o.sourceRowNumber : null,
                rightRowNumber: o.side === "right" ? o.sourceRowNumber : null,
              },
              { [Qe(o.sheetKey, o.rowNumber, o.side)]: o },
            );
      },
      Oc = (o) => {
        if (hn()[pt(o.sheetKey, o.rowNumber, o.side)]) return !0;
        const u = O();
        if (!u || u.key !== o.sheetKey) return !1;
        const f = u.rows.find((d) =>
          o.side === "left"
            ? d.rightRowNumber === o.sourceRowNumber
            : d.leftRowNumber === o.sourceRowNumber,
        );
        return f
          ? o.side === "left"
            ? f.leftRowNumber !== null
            : f.rightRowNumber !== null
          : !1;
      },
      Lc = (o) => {
        if (gn()[Rt(o.sheetKey, o.columnNumber, o.side)]) return !0;
        const u = O();
        if (!u || u.key !== o.sheetKey) return !1;
        const f = u.columns.find((d) =>
          o.side === "left"
            ? d.rightColumnNumber === o.sourceColumnNumber
            : d.leftColumnNumber === o.sourceColumnNumber,
        );
        return f
          ? o.side === "left"
            ? f.leftColumnNumber === null || f.rightColumnNumber !== null
            : f.rightColumnNumber === null || f.leftColumnNumber !== null
          : !0;
      },
      Kc = (o) => {
        if (vn()[yt(o.sheetKey, o.columnNumber, o.side)]) return !0;
        const u = O();
        if (!u || u.key !== o.sheetKey) return !1;
        const f = u.columns.find((d) =>
          o.side === "left"
            ? d.rightColumnNumber === o.sourceColumnNumber
            : d.leftColumnNumber === o.sourceColumnNumber,
        );
        return f
          ? o.side === "left"
            ? f.leftColumnNumber !== null
            : f.rightColumnNumber !== null
          : !1;
      },
      No = (
        o,
        i,
        u,
        f,
        d,
        C = et(),
        w = Dt(),
        R = $t(),
        N = Mt(),
        T = _t(),
      ) => {
        if (Xe()) return !1;
        const A = Is({
          beforeEdits: C,
          afterEdits: o,
          beforeRowDeletes: w,
          afterRowDeletes: i,
          beforeRowInserts: R,
          afterRowInserts: u,
          beforeColumnDeletes: N,
          afterColumnDeletes: f,
          beforeColumnInserts: T,
          afterColumnInserts: d,
          getModelValue: Pc,
          getRowDeleteModelValue: Vc,
          getRowInsertModelValue: Oc,
          getColumnDeleteModelValue: Lc,
          getColumnInsertModelValue: Kc,
        });
        return A
          ? (pn((D) => [...D, A]),
            Rn([]),
            Ve(o),
            tt(i),
            nt(u),
            ot(f),
            rt(d),
            !0)
          : (Ve(o), tt(i), nt(u), ot(f), rt(d), !1);
      },
      _l = () => {
        if (Xe()) return;
        const o = Wo(),
          i = o.at(-1);
        if (!i) return;
        (_e(null), pn(o.slice(0, -1)));
        const u = Vr(et(), Dt(), $t(), Mt(), _t(), i, "undo");
        (Ve(u.pendingEdits),
          tt(u.pendingRowDeletes),
          nt(u.pendingRowInserts),
          ot(u.pendingColumnDeletes),
          rt(u.pendingColumnInserts),
          Rn((f) => [...f, i]));
      },
      Tl = () => {
        if (Xe()) return;
        const o = Fo(),
          i = o.at(-1);
        if (!i) return;
        (_e(null), Rn(o.slice(0, -1)));
        const u = Vr(et(), Dt(), $t(), Mt(), _t(), i, "redo");
        (Ve(u.pendingEdits),
          tt(u.pendingRowDeletes),
          nt(u.pendingRowInserts),
          ot(u.pendingColumnDeletes),
          rt(u.pendingColumnInserts),
          pn((f) => [...f, i]));
      },
      El = (o) => {
        de() && Ue("commit");
        const i = O();
        if (!i || i.diffCells.length === 0) return;
        const u = as(Kt(), i.diffCells.length, o),
          f = i.diffCells[u],
          d = tl().get(f.rowNumber) ?? null,
          C = bt(i, f.rowNumber, f.columnNumber),
          w = Fr(C, f.status);
        (qe(u),
          Pe(Ze(i, d, f.rowNumber, f.columnNumber, w)),
          xe(w),
          kc(f.rowNumber));
      },
      po = (o) => {
        zo(Mr(o, tn(), At()));
      },
      Ac = (o) => {
        const i = ds(o);
        i !== 0 && (o.preventDefault(), po(yn() + i));
      },
      Wc = (o, i, u) => {
        (Re(), de() && Ue("commit"));
        const f = O();
        if (!f) return;
        se(null);
        const d = ms(f, o, i, u);
        (Pe(d.selectedCell),
          xe(u),
          d.activeDiffIndex !== null && qe(d.activeDiffIndex));
      },
      Il = (o, i, u, f) => {
        Re();
        const d = O();
        if (d) {
          if ((de() && Ue("commit"), se(null), !u)) {
            (Pe(Ze(d, o, o.rowNumber, i, f)), xe(f));
            return;
          }
          Wc(o, u, f);
        }
      },
      Pl = (o, i, u) => {
        (Re(), de() && Ue("commit"));
        const f = O();
        if (!f || f.columnCount <= 0) return null;
        const d = Be(),
          C = u
            ? (d?.anchorRowNumber ?? pe()?.rowNumber ?? o.rowNumber)
            : o.rowNumber,
          w = {
            anchorRowNumber: C,
            startRowNumber: Math.min(C, o.rowNumber),
            endRowNumber: Math.max(C, o.rowNumber),
          };
        (se(w), xe(i));
        const R = Math.min(
          Math.max(pe()?.columnNumber ?? 1, 1),
          Math.max(f.columnCount, 1),
        );
        return (Pe(Ze(f, o, o.rowNumber, R, i)), Oe(null), w);
      },
      Ro = (o) => {
        const i = Be();
        return !!(i && o >= i.startRowNumber && o <= i.endRowNumber);
      },
      Fc = (o) =>
        o.startRowNumber === o.endRowNumber
          ? { kind: "row", rowNumber: o.startRowNumber }
          : {
              kind: "rows",
              startRow: o.startRowNumber,
              endRow: o.endRowNumber,
            },
      Ue = (o) => {
        const i = gs(et(), de(), o);
        (o === "commit"
          ? No(i.pendingEdits, Dt(), $t(), Mt(), _t())
          : Ve(i.pendingEdits),
          _e(i.editingCell));
      },
      Zo = (o) => {
        st.postMessage({
          type: "savePrepared",
          sourceRevision: $().document.comparison.sourceRevision,
          requestId: o,
          pendingState: Jn({
            edits: Object.values(ze()),
            rowDeletes: Object.values(vt()),
            rowInserts: Object.values(Tt()),
            columnDeletes: Object.values(Et()),
            columnInserts: Object.values(It()),
          }),
        });
      },
      Jo = (o) => {
        if ((Re(), Go(null), Xe())) {
          o !== void 0 && Zo(o);
          return;
        }
        de() && Ue("commit");
        const i = Wt(),
          u = Qt(),
          f = Zt(),
          d = Jt(),
          C = en();
        _e(null);
        const w = Es(i, u, f, d, C);
        if (!w) {
          (Ve(i), tt(u), nt(f), ot(d), rt(C), o !== void 0 && Zo(o));
          return;
        }
        ((Z = Object.fromEntries(
          Object.entries({ ...an(), ...i }).map(([R, N]) => [R, { ...N }]),
        )),
          (k = Object.fromEntries(
            Object.entries({ ...dn(), ...u }).map(([R, N]) => [R, { ...N }]),
          )),
          (M = Object.fromEntries(
            Object.entries({ ...hn(), ...f }).map(([R, N]) => [
              R,
              { ...N, cells: N.cells.map((T) => ({ ...T })) },
            ]),
          )),
          (j = Object.fromEntries(
            Object.entries({ ...gn(), ...d }).map(([R, N]) => [R, { ...N }]),
          )),
          (te = Object.fromEntries(
            Object.entries({ ...vn(), ...C }).map(([R, N]) => [
              R,
              { ...N, cells: N.cells.map((T) => ({ ...T })) },
            ]),
          )),
          (ce = !0),
          Ve({}),
          tt({}),
          nt({}),
          ot({}),
          rt({}),
          Xt(!0),
          fn((R) => ({ ...R, ...i })),
          mn((R) => ({ ...R, ...u })),
          bn((R) => ({ ...R, ...f })),
          wn((R) => ({ ...R, ...d })),
          Cn((R) => ({ ...R, ...C })),
          o !== void 0 ? Zo(o) : (Qr("prepare"), st.postMessage(w)));
      },
      Hc = (o, i, u, f) => {
        if (Xe()) return;
        (Re(), de() && Ue("commit"));
        const d = O();
        if (!d) return;
        const C = Ze(d, o, o.rowNumber, i, f),
          w = u?.status ?? "equal";
        if (!Gr(X(), d, f, C.sourceRowNumber, C.sourceColumnNumber, w)) return;
        const R = hs({
          activeSheetKey: d.key,
          side: f,
          sideEditable: !0,
          pendingEdits: ze(),
          selection: C,
          cell: u,
        });
        R && (_e(R.editingCell), Pe(R.selectedCell), xe(f));
      },
      Vl = (o, i, u, f, d) =>
        St(ze(), vt(), Tt(), Et(), It(), o, i.rowNumber, u, f, d),
      Ol = (o, i, u, f, d) => {
        if (
          vt()[Qe(o, i, d)] ||
          Tt()[pt(o, i, d)] ||
          Et()[Rt(o, u, d)] ||
          It()[yt(o, u, d)]
        )
          return null;
        const C = it(o, i, u, d);
        return ze()[C]
          ? null
          : d === "left"
            ? (f?.leftFormula ?? null)
            : (f?.rightFormula ?? null);
      },
      jc = () => {
        const o = O(),
          i = pe();
        if (!o || !i || de()) return;
        const u = bt(o, i.rowNumber, i.columnNumber),
          f = u?.status ?? "equal",
          d = ut();
        if (!Gr(X(), o, d, i.sourceRowNumber, i.sourceColumnNumber, f)) return;
        const C = d === "left" ? (u?.leftValue ?? "") : (u?.rightValue ?? ""),
          w = it(o.key, i.rowNumber, i.columnNumber, d),
          R = Wt(),
          N = { ...R };
        (C === ""
          ? delete N[w]
          : (N[w] = {
              sheetKey: o.key,
              side: d,
              rowNumber: i.rowNumber,
              columnNumber: i.columnNumber,
              sourceRowNumber: i.sourceRowNumber,
              sourceColumnNumber: i.sourceColumnNumber,
              value: "",
            }),
          No(N, Dt(), $t(), Mt(), _t(), R, Dt(), $t(), Mt(), _t()));
      },
      Ll = (o) => {
        const i = O(),
          u = pe();
        if (!i || !u) return null;
        const f = tl().get(u.rowNumber) ?? null;
        if (!f) return null;
        const d = bt(i, u.rowNumber, u.columnNumber),
          C = oo(o),
          w = Ze(i, f, u.rowNumber, u.columnNumber, C);
        return Tn(o, {
          kind: "cell",
          rowNumber: u.rowNumber,
          columnNumber: u.columnNumber,
        })
          ? { sheet: i, row: f, cell: d, targetSide: C, targetSelection: w }
          : null;
      },
      er = (o) => Ll(o) !== null,
      Bc = (o, i) => {
        switch (i.kind) {
          case "cell":
            return o.diffCells.filter(
              (u) =>
                u.rowNumber === i.rowNumber &&
                u.columnNumber === i.columnNumber,
            );
          case "row":
            return o.diffCells.filter((u) => u.rowNumber === i.rowNumber);
          case "rows":
            return o.diffCells.filter(
              (u) => u.rowNumber >= i.startRow && u.rowNumber <= i.endRow,
            );
          case "column":
            return o.diffCells.filter((u) => u.columnNumber === i.columnNumber);
          default:
            return o.diffCells;
        }
      },
      Tn = (o, i) => {
        const u = O();
        if (!u || Bc(u, i).length === 0) return !1;
        const f = oo(o),
          d = f === "left" ? X().leftFile : X().rightFile,
          C = f === "left" ? u.leftName : u.rightName;
        return d?.isReadonly || !C
          ? !1
          : _o(u, i)
            ? !0
            : To({
                pendingEdits: Wt(),
                pendingRowDeletes: Qt(),
                pendingRowInserts: Zt(),
                pendingColumnDeletes: Jt(),
                pendingColumnInserts: en(),
                renderedEdits: ze(),
                sheet: u,
                scope: i,
                sourceSide: o,
                canAcceptTarget: (R, N, T) => Ao(X(), u, R, N, T),
                canDeleteTargetRow: (R, N) => {
                  const T = R === "left" ? X().leftFile : X().rightFile,
                    A = R === "left" ? u.leftName : u.rightName;
                  return !T?.isReadonly && !!A && N > 0;
                },
                canInsertTargetRow: (R) => {
                  const N = R === "left" ? X().leftFile : X().rightFile,
                    T = R === "left" ? u.leftName : u.rightName;
                  return !N?.isReadonly && !!T;
                },
                canDeleteTargetColumn: (R, N) => {
                  const T = R === "left" ? X().leftFile : X().rightFile,
                    A = R === "left" ? u.leftName : u.rightName;
                  return !T?.isReadonly && !!A && N > 0;
                },
                canInsertTargetColumn: (R) => {
                  const N = R === "left" ? X().leftFile : X().rightFile,
                    T = R === "left" ? u.leftName : u.rightName;
                  return !N?.isReadonly && !!T;
                },
              }).acceptedCount > 0;
      },
      zc = (o, i) => {
        const u = O();
        if (!u || i.kind !== "cell")
          return o === "left" ? x.acceptLeft : x.acceptRight;
        const f = bt(u, i.rowNumber, i.columnNumber),
          d = St(
            ze(),
            vt(),
            Tt(),
            Et(),
            It(),
            u.key,
            i.rowNumber,
            i.columnNumber,
            f,
            o,
          );
        return vi(o === "left" ? x.useLeftValue : x.useRightValue, {
          value: Bu(d, x.emptyValue),
        });
      },
      tr = (o, i) => {
        switch (i.kind) {
          case "cell":
            return zc(o, i);
          case "row":
            return o === "left" ? x.useLeftRow : x.useRightRow;
          case "rows":
            return o === "left" ? x.useLeftRow : x.useRightRow;
          case "column":
            return o === "left" ? x.useLeftColumn : x.useRightColumn;
          default:
            return o === "left" ? x.useLeftSheet : x.useRightSheet;
        }
      },
      Uc = (o) => (o.sourceSide ? [oo(o.sourceSide)] : ["left", "right"]),
      nr = (o, i, u) => {
        if (Xe()) return;
        Re();
        const f = O();
        if (!f) return;
        const d = _o(f, i);
        if (d && u) {
          (Go({ sheetKey: f.key, sourceSide: o, scope: i }),
            st.postMessage({
              type: "requestActiveSheetData",
              sheetKey: f.key,
              rowNumbers: d.rowNumbers,
              startColumn: d.startColumn,
              endColumn: d.endColumn,
            }));
          return;
        }
        const C = Wt(),
          w = Qt(),
          R = Zt(),
          N = Jt(),
          T = en();
        (_e(null), Oe(null));
        const A = To({
          pendingEdits: C,
          pendingRowDeletes: w,
          pendingRowInserts: R,
          pendingColumnDeletes: N,
          pendingColumnInserts: T,
          renderedEdits: ze(),
          sheet: f,
          scope: i,
          sourceSide: o,
          canAcceptTarget: (D, H, _) => Ao(X(), f, D, H, _),
          canDeleteTargetRow: (D, H) => {
            const _ = D === "left" ? X().leftFile : X().rightFile,
              J = D === "left" ? f.leftName : f.rightName;
            return !_?.isReadonly && !!J && H > 0;
          },
          canInsertTargetRow: (D) => {
            const H = D === "left" ? X().leftFile : X().rightFile,
              _ = D === "left" ? f.leftName : f.rightName;
            return !H?.isReadonly && !!_;
          },
          canDeleteTargetColumn: (D, H) => {
            const _ = D === "left" ? X().leftFile : X().rightFile,
              J = D === "left" ? f.leftName : f.rightName;
            return !_?.isReadonly && !!J && H > 0;
          },
          canInsertTargetColumn: (D) => {
            const H = D === "left" ? X().leftFile : X().rightFile,
              _ = D === "left" ? f.leftName : f.rightName;
            return !H?.isReadonly && !!_;
          },
        });
        (No(
          A.pendingEdits,
          A.pendingRowDeletes,
          A.pendingRowInserts,
          A.pendingColumnDeletes,
          A.pendingColumnInserts,
          C,
          w,
          R,
          N,
          T,
        ),
          xe(oo(o)));
      };
    we(() => {
      const o = dc(),
        i = O();
      !o ||
        !i ||
        i.key !== o.sheetKey ||
        _o(i, o.scope) ||
        (Go(null), lt(() => nr(o.sourceSide, o.scope, !1)));
    });
    const Gc = (o) => {
        Re();
        const i = Wt(),
          u = Qt(),
          f = Zt(),
          d = Jt(),
          C = en();
        (_e(null), Oe(null));
        const w = Ll(o);
        if (!w) {
          (Ve(i), tt(u), nt(f), ot(d), rt(C));
          return;
        }
        const R = pe();
        if (!R) {
          (Ve(i), tt(u), nt(f), ot(d), rt(C));
          return;
        }
        const N = To({
          pendingEdits: i,
          pendingRowDeletes: u,
          pendingRowInserts: f,
          pendingColumnDeletes: d,
          pendingColumnInserts: C,
          renderedEdits: ze(),
          sheet: w.sheet,
          scope: {
            kind: "cell",
            rowNumber: w.row.rowNumber,
            columnNumber: R.columnNumber,
          },
          sourceSide: o,
          canAcceptTarget: (T, A, D) => Ao(X(), w.sheet, T, A, D),
          canDeleteTargetRow: (T, A) => {
            const D = T === "left" ? X().leftFile : X().rightFile,
              H = T === "left" ? w.sheet.leftName : w.sheet.rightName;
            return !D?.isReadonly && !!H && A > 0;
          },
          canInsertTargetRow: (T) => {
            const A = T === "left" ? X().leftFile : X().rightFile,
              D = T === "left" ? w.sheet.leftName : w.sheet.rightName;
            return !A?.isReadonly && !!D;
          },
          canDeleteTargetColumn: (T, A) => {
            const D = T === "left" ? X().leftFile : X().rightFile,
              H = T === "left" ? w.sheet.leftName : w.sheet.rightName;
            return !D?.isReadonly && !!H && A > 0;
          },
          canInsertTargetColumn: (T) => {
            const A = T === "left" ? X().leftFile : X().rightFile,
              D = T === "left" ? w.sheet.leftName : w.sheet.rightName;
            return !A?.isReadonly && !!D;
          },
        });
        (No(
          N.pendingEdits,
          N.pendingRowDeletes,
          N.pendingRowInserts,
          N.pendingColumnDeletes,
          N.pendingColumnInserts,
          i,
          u,
          f,
          d,
          C,
        ),
          Pe(w.targetSelection),
          xe(w.targetSide));
      },
      or = (o, i, u) => {
        if (
          (Re(),
          o.preventDefault(),
          o.stopPropagation(),
          !Tn("left", i) && !Tn("right", i))
        ) {
          Oe(null);
          return;
        }
        Oe({ x: o.clientX, y: o.clientY, scope: i, sourceSide: u });
      },
      qc = (o, i, u, f, d) => {
        if (
          (Re(),
          o.preventDefault(),
          o.stopPropagation(),
          Il(i, u, f, d),
          !er("left") && !er("right"))
        ) {
          Oe(null);
          return;
        }
        Oe({
          x: o.clientX,
          y: o.clientY,
          scope: { kind: "cell", rowNumber: i.rowNumber, columnNumber: u },
          sourceSide: d,
        });
      },
      Xc = (o) => {
        (Re(),
          de() && Ue("commit"),
          Oe(null),
          se(null),
          Lt(o),
          ct(0),
          Yt(0),
          s && (s.scrollTop = 0),
          r && (r.scrollTop = 0));
        const i = O();
        if (!i) return;
        const u = qr(i, o);
        (Pe(u?.selection ?? null), u && xe(u.side), o === "diffs" && qe(0));
      },
      Kl = (o) => {
        Xe() ||
          (de() && Ue("commit"),
          Oe(null),
          st.postMessage({ type: "setSheet", sheetKey: o }));
      },
      Yc = () => {
        Xe() ||
          (de() && Ue("commit"),
          Co(),
          (Z = {}),
          (k = {}),
          (M = {}),
          (j = {}),
          (te = {}),
          (ce = !1),
          lo({}),
          ct(0),
          Oe(null),
          st.postMessage({ type: "swap" }));
      },
      Qc = () => {
        (ro() !== "refreshFailed" && Xe()) ||
          (de() && Ue("commit"),
          Co(),
          (Z = {}),
          (k = {}),
          (M = {}),
          (j = {}),
          (te = {}),
          (ce = !1),
          lo({}),
          ct(0),
          Oe(null),
          st.postMessage({ type: "reload" }));
      },
      Al = (o) =>
        (() => {
          var i = qs(),
            u = i.firstChild,
            f = u.nextSibling,
            d = f.firstChild;
          return (
            We((C) => {
              o === "left" ? (a = C) : (c = C);
            }, f),
            p(
              d,
              P(ue, {
                get when() {
                  return Ae().leadingSpacerWidth > 0;
                },
                get children() {
                  var C = to();
                  return (
                    U((w) => be(C, "width", `${Ae().leadingSpacerWidth}px`)),
                    C
                  );
                },
              }),
              null,
            ),
            p(
              d,
              P(je, {
                get each() {
                  return Ae().columns;
                },
                children: (C) => {
                  const w = C.columnNumber,
                    R = () => {
                      const H = Dn();
                      return H ? sn(H, w) : zt;
                    },
                    N = () => C.diffTone,
                    T = () => Mn().columnsBySide[o].has(w),
                    A = () => Lo(N(), T()),
                    D = o === "left" ? C.leftLabel : C.rightLabel;
                  return (() => {
                    var H = Xs(),
                      _ = H.firstChild,
                      J = _.firstChild,
                      Le = J.firstChild;
                    return (
                      (H.$$contextmenu = (me) =>
                        or(me, { kind: "column", columnNumber: w }, o)),
                      L(H, "data-side", o),
                      L(H, "data-column-number", w),
                      p(
                        _,
                        P(cn, {
                          get tone() {
                            return A();
                          },
                        }),
                        J,
                      ),
                      p(Le, () => D || String(w)),
                      p(
                        J,
                        P(ue, {
                          get when() {
                            return o === "left"
                              ? C.leftDescription
                              : C.rightDescription;
                          },
                          children: (me) =>
                            P(je, {
                              get each() {
                                return me().split(`
`);
                              },
                              children: (He) =>
                                (() => {
                                  var ke = Ys();
                                  return (
                                    p(ke, He),
                                    U(() => L(ke, "title", me())),
                                    ke
                                  );
                                })(),
                            }),
                        }),
                        null,
                      ),
                      U(
                        (me) => {
                          var He = he([
                              "diff-headerCell",
                              !T() && N() && N() !== "equal"
                                ? `diff-headerCell--${N()}`
                                : void 0,
                              T() && "diff-headerCell--pending",
                              $c() === w && "diff-headerCell--active",
                            ]),
                            ke = `${R()}px`,
                            ft = `${R()}px`,
                            Ye = `${R()}px`;
                          return (
                            He !== me.e && ae(H, (me.e = He)),
                            ke !== me.t && be(H, "width", (me.t = ke)),
                            ft !== me.a && be(H, "flex-basis", (me.a = ft)),
                            Ye !== me.o &&
                              be(H, "--diff-column-width", (me.o = Ye)),
                            me
                          );
                        },
                        { e: void 0, t: void 0, a: void 0, o: void 0 },
                      ),
                      H
                    );
                  })();
                },
              }),
              null,
            ),
            p(
              d,
              P(ue, {
                get when() {
                  return Ae().trailingSpacerWidth > 0;
                },
                get children() {
                  var C = to();
                  return (
                    U((w) => be(C, "width", `${Ae().trailingSpacerWidth}px`)),
                    C
                  );
                },
              }),
              null,
            ),
            U((C) => zn(d, vl(), C)),
            i
          );
        })(),
      Wl = (o, i) => {
        const u = O();
        if (!u) return null;
        const f = Lu(o),
          d = () => Mn().rowsBySide[i].has(o.rowNumber),
          C = () => Lo(o.diffTone, d()),
          w = i === "left" ? o.leftRowNumber : o.rightRowNumber;
        return (() => {
          var R = Qs(),
            N = R.firstChild,
            T = N.firstChild,
            A = T.firstChild,
            D = N.nextSibling,
            H = D.firstChild;
          return (
            (N.$$contextmenu = (_) => {
              const J = Ro(o.rowNumber) ? Be() : Pl(o, i, _.shiftKey);
              J && (Ro(o.rowNumber) && xe(i), or(_, Fc(J), i));
            }),
            (N.$$click = (_) => {
              Pl(o, i, _.shiftKey);
            }),
            (N.$$pointerdown = (_) => {
              _.button === 0 && _.preventDefault();
            }),
            L(N, "data-side", i),
            p(
              T,
              P(cn, {
                get tone() {
                  return C();
                },
              }),
              A,
            ),
            p(A, w ?? ""),
            p(
              H,
              P(ue, {
                get when() {
                  return Ae().leadingSpacerWidth > 0;
                },
                get children() {
                  var _ = to();
                  return (
                    U((J) => be(_, "width", `${Ae().leadingSpacerWidth}px`)),
                    _
                  );
                },
              }),
              null,
            ),
            p(
              H,
              P(je, {
                get each() {
                  return Ae().columns;
                },
                children: (_) => {
                  const J = () => bt(u, o.rowNumber, _.columnNumber),
                    Le = () => {
                      const oe = Dn();
                      return oe ? sn(oe, _.columnNumber) : zt;
                    },
                    me = () => {
                      const oe = J();
                      return oe ? Ou(oe) : "";
                    },
                    He = () =>
                      pe()?.rowNumber === o.rowNumber &&
                      pe()?.columnNumber === _.columnNumber,
                    ke = () => He() && ut() === i,
                    ft = () => He() && ut() !== i,
                    Ye = () =>
                      de()?.rowNumber === o.rowNumber &&
                      de()?.columnNumber === _.columnNumber &&
                      de()?.side === i,
                    on = it(u.key, o.rowNumber, _.columnNumber, i),
                    Pt = () => {
                      const oe = J();
                      return Vl(u.key, o, _.columnNumber, oe, i);
                    },
                    ne = () => {
                      const oe = pc();
                      return Ai({
                        value: Pt(),
                        alignment: null,
                        baseColumnWidth: Le(),
                        visibleColumnNumbers: oe,
                        visibleColumnIndex: oe.indexOf(_.columnNumber),
                        getColumnWidth: (B) => {
                          const Me = Dn();
                          return Me ? sn(Me, B) : zt;
                        },
                        getTrailingCellState: (B) => {
                          const Me = bt(u, o.rowNumber, B);
                          return {
                            value: Vl(u.key, o, B, Me, i),
                            formula: Ol(u.key, o.rowNumber, B, Me, i),
                          };
                        },
                      });
                    },
                    dt = () => !Ye() && ne().spillsIntoNextCells,
                    En = () => `${i}:${o.rowNumber}:${_.columnNumber}`,
                    yo = () => {
                      const oe = J(),
                        B = i === "left" ? o.leftRowNumber : o.rightRowNumber,
                        Me =
                          i === "left"
                            ? (_.leftLabel ?? "")
                            : (_.rightLabel ?? ""),
                        Ft = Ol(u.key, o.rowNumber, _.columnNumber, oe, i);
                      return Wu(Me, B, Pt(), Ft);
                    };
                  return (() => {
                    var oe = Zs();
                    return (
                      (oe.$$dblclick = () => {
                        (Re(), Hc(o, _.columnNumber, J(), i));
                      }),
                      (oe.$$contextmenu = (B) => {
                        (Re(), qc(B, o, _.columnNumber, J(), i));
                      }),
                      (oe.$$click = () => {
                        (Re(), Oe(null), Il(o, _.columnNumber, J(), i));
                      }),
                      (oe.$$pointerdown = (B) => {
                        (Re(), B.button === 0 && B.preventDefault());
                      }),
                      oe.addEventListener("mouseleave", () => {
                        Re();
                      }),
                      (oe.$$mousemove = (B) => {
                        ol(En(), yo(), B.clientX, B.clientY);
                      }),
                      oe.addEventListener("mouseenter", (B) => {
                        ol(En(), yo(), B.clientX, B.clientY);
                      }),
                      L(oe, "data-side", i),
                      p(
                        oe,
                        P(ue, {
                          get when() {
                            return Ye();
                          },
                          get fallback() {
                            return (() => {
                              var B = Js();
                              return (p(B, Pt), B);
                            })();
                          },
                          get children() {
                            return P(Gu, {
                              get edit() {
                                return de();
                              },
                              onUpdateDraft: (B) =>
                                _e((Me) => Me && { ...Me, value: B }),
                              onCommit: () => Ue("commit"),
                              onCancel: () => Ue("cancel"),
                            });
                          },
                        }),
                      ),
                      U(
                        (B) => {
                          var Me = he([
                              "diff-cell",
                              me(),
                              ke() && "diff-cell--active",
                              ft() && "diff-cell--peer-selected",
                              !!ze()[on] && "diff-cell--pending",
                              dt() && "diff-cell--overflow-spill",
                              Ye() && "diff-cell--editing",
                            ]),
                            Ft = `${Le()}px`,
                            In = `${Le()}px`,
                            Pn = `${Le()}px`,
                            Vn = dt() ? `${ne().contentWidthPx}px` : void 0,
                            On = o.rowNumber,
                            So = _.columnNumber;
                          return (
                            Me !== B.e && ae(oe, (B.e = Me)),
                            Ft !== B.t && be(oe, "width", (B.t = Ft)),
                            In !== B.a && be(oe, "flex-basis", (B.a = In)),
                            Pn !== B.o &&
                              be(oe, "--diff-column-width", (B.o = Pn)),
                            Vn !== B.i &&
                              be(
                                oe,
                                "--diff-cell-display-max-width",
                                (B.i = Vn),
                              ),
                            On !== B.n && L(oe, "data-row-number", (B.n = On)),
                            So !== B.s &&
                              L(oe, "data-column-number", (B.s = So)),
                            B
                          );
                        },
                        {
                          e: void 0,
                          t: void 0,
                          a: void 0,
                          o: void 0,
                          i: void 0,
                          n: void 0,
                          s: void 0,
                        },
                      ),
                      oe
                    );
                  })();
                },
              }),
              null,
            ),
            p(
              H,
              P(ue, {
                get when() {
                  return Ae().trailingSpacerWidth > 0;
                },
                get children() {
                  var _ = to();
                  return (
                    U((J) => be(_, "width", `${Ae().trailingSpacerWidth}px`)),
                    _
                  );
                },
              }),
              null,
            ),
            U(
              (_) => {
                var J = he([
                    "diff-indexCell",
                    !d() && f,
                    d() && "diff-indexCell--pending",
                    (pe()?.rowNumber === o.rowNumber || Ro(o.rowNumber)) &&
                      "diff-indexCell--selected",
                    Ro(o.rowNumber) && "diff-indexCell--rowRangeSelected",
                  ]),
                  Le = o.rowNumber,
                  me = vl();
                return (
                  J !== _.e && ae(N, (_.e = J)),
                  Le !== _.t && L(N, "data-row-number", (_.t = Le)),
                  (_.a = zn(H, me, _.a)),
                  _
                );
              },
              { e: void 0, t: void 0, a: void 0 },
            ),
            R
          );
        })();
      },
      Fl = (o) =>
        (() => {
          var i = eu(),
            u = i.firstChild;
          return (
            p(i, () => Wl(o, "left"), u),
            p(i, () => Wl(o, "right"), null),
            U(() => L(i, "data-row-number", o.rowNumber)),
            i
          );
        })(),
      Hl = (o) => {
        const i = () => (o === "left" ? Dl() : $l()),
          u = () => (o === "left" ? $l() : Dl());
        return (() => {
          var f = tu(),
            d = f.firstChild,
            C = d.nextSibling;
          return (
            p(
              d,
              P(Uu, {
                get value() {
                  return i().value;
                },
                get otherValue() {
                  return u().value;
                },
                class: "diff-selectionPreviewPane__value",
                get emptyValueLabel() {
                  return x.emptyValue;
                },
              }),
            ),
            p(
              C,
              P(ue, {
                get when() {
                  return er(o);
                },
                get children() {
                  var w = Lr(),
                    R = w.firstChild;
                  return (
                    (w.$$click = () => Gc(o)),
                    U(
                      (N) => {
                        var T = o === "left" ? x.acceptLeft : x.acceptRight,
                          A = o === "left" ? x.acceptLeft : x.acceptRight,
                          D = he([
                            "codicon",
                            o === "left"
                              ? "codicon-arrow-right"
                              : "codicon-arrow-left",
                          ]);
                        return (
                          T !== N.e && L(w, "aria-label", (N.e = T)),
                          A !== N.t && L(w, "title", (N.t = A)),
                          D !== N.a && ae(R, (N.a = D)),
                          N
                        );
                      },
                      { e: void 0, t: void 0, a: void 0 },
                    ),
                    w
                  );
                },
              }),
              null,
            ),
            p(
              C,
              P(ue, {
                get when() {
                  return Nt(() => !!pe())() && ut() === o;
                },
                get children() {
                  var w = Lr(),
                    R = w.firstChild;
                  return (
                    (w.$$click = () => wt((N) => !N)),
                    U(
                      (N) => {
                        var T = Ie() ? x.close : x.viewDetails,
                          A = Ie(),
                          D = Ie() ? x.close : x.viewDetails,
                          H = he([
                            "codicon",
                            Ie()
                              ? "codicon-screen-normal"
                              : "codicon-screen-full",
                          ]);
                        return (
                          T !== N.e && L(w, "aria-label", (N.e = T)),
                          A !== N.t && L(w, "aria-expanded", (N.t = A)),
                          D !== N.a && L(w, "title", (N.a = D)),
                          H !== N.o && ae(R, (N.o = H)),
                          N
                        );
                      },
                      { e: void 0, t: void 0, a: void 0, o: void 0 },
                    ),
                    w
                  );
                },
              }),
              null,
            ),
            U(
              (w) => {
                var R = he([
                    "diff-selectionPreviewPane",
                    "diff-pane",
                    ut() === o && "diff-selectionPreviewPane--active",
                    Ie() && "diff-selectionPreviewPane--expanded",
                  ]),
                  N = i().value || x.emptyValue;
                return (
                  R !== w.e && ae(f, (w.e = R)),
                  N !== w.t && L(f, "title", (w.t = N)),
                  w
                );
              },
              { e: void 0, t: void 0 },
            ),
            f
          );
        })();
      },
      jl = (o) =>
        (() => {
          var i = nu(),
            u = i.firstChild,
            f = u.firstChild,
            d = f.nextSibling,
            C = d.firstChild,
            w = u.nextSibling,
            R = w.nextSibling,
            N = R.firstChild,
            T = N.nextSibling,
            A = T.firstChild;
          return (
            d.addEventListener("scroll", (D) => po(D.currentTarget.scrollLeft)),
            We((D) => {
              h = D;
            }, d),
            T.addEventListener("scroll", (D) => po(D.currentTarget.scrollLeft)),
            We((D) => {
              g = D;
            }, T),
            U(
              (D) => {
                var H = he([
                    "diff-gridScrollbarRow",
                    o === "overlay"
                      ? "diff-gridScrollbarRow--overlay"
                      : "diff-gridScrollbarRow--docked",
                  ]),
                  _ = he([
                    "diff-scrollbarRow",
                    "diff-pane",
                    !$n() && "diff-scrollbarRow--inactive",
                  ]),
                  J = he([
                    "diff-scrollbar",
                    !$n() && "diff-scrollbar--inactive",
                  ]),
                  Le = `${tn()}px`,
                  me = he([
                    "diff-scrollbarRow",
                    "diff-pane",
                    !$n() && "diff-scrollbarRow--inactive",
                  ]),
                  He = he([
                    "diff-scrollbar",
                    !$n() && "diff-scrollbar--inactive",
                  ]),
                  ke = `${tn()}px`;
                return (
                  H !== D.e && ae(i, (D.e = H)),
                  _ !== D.t && ae(u, (D.t = _)),
                  J !== D.a && ae(d, (D.a = J)),
                  Le !== D.o && be(C, "width", (D.o = Le)),
                  me !== D.i && ae(R, (D.i = me)),
                  He !== D.n && ae(T, (D.n = He)),
                  ke !== D.s && be(A, "width", (D.s = ke)),
                  D
                );
              },
              {
                e: void 0,
                t: void 0,
                a: void 0,
                o: void 0,
                i: void 0,
                n: void 0,
                s: void 0,
              },
            ),
            i
          );
        })(),
      Bl = () => {
        const o = $();
        return (o.mode === "error", o.ui.panel.statusMessage ?? x.loading);
      };
    return P(ue, {
      get when() {
        return $().mode === "ready";
      },
      get fallback() {
        return Nt(() => $().mode === "error")()
          ? (() => {
              var o = au(),
                i = o.firstChild,
                u = i.nextSibling;
              return (
                p(i, Bl),
                (u.$$click = () => st.postMessage({ type: "reload" })),
                p(u, () => x.reload),
                o
              );
            })()
          : (() => {
              var o = fu();
              return (p(o, Bl), o);
            })();
      },
      get children() {
        var o = cu(),
          i = o.firstChild,
          u = i.firstChild,
          f = u.firstChild,
          d = u.nextSibling,
          C = d.firstChild,
          w = C.firstChild,
          R = w.nextSibling,
          N = R.nextSibling,
          T = N.nextSibling,
          A = T.nextSibling,
          D = A.firstChild,
          H = A.nextSibling,
          _ = H.nextSibling,
          J = _.nextSibling,
          Le = J.firstChild,
          me = i.nextSibling,
          He = me.firstChild,
          ke = He.firstChild,
          ft = ke.firstChild,
          Ye = ft.firstChild,
          on = Ye.nextSibling,
          Pt = on.nextSibling,
          ne = me.nextSibling,
          dt = ne.firstChild,
          En = dt.firstChild,
          yo = En.firstChild,
          oe = dt.nextSibling,
          B = ne.nextSibling,
          Me = B.firstChild,
          Ft = Me.nextSibling,
          In = Ft.nextSibling,
          Pn = In.nextSibling,
          Vn = Pn.nextSibling,
          On = Vn.nextSibling,
          So = On.nextSibling;
        return (
          p(
            f,
            P(je, {
              each: ["all", "diffs", "same"],
              children: (m) =>
                (() => {
                  var W = du(),
                    V = W.firstChild,
                    ee = V.nextSibling;
                  return (
                    (W.$$click = () => Xc(m)),
                    p(ee, () =>
                      m === "all" ? x.all : m === "diffs" ? x.diffs : x.same,
                    ),
                    U(
                      (E) => {
                        var Q = he([
                            "diff-chip",
                            gt() === m && "diff-chip--active",
                          ]),
                          ie = he([
                            "codicon",
                            m === "all"
                              ? "codicon-list-flat"
                              : m === "diffs"
                                ? "codicon-diff-multiple"
                                : "codicon-check-all",
                            "diff-controlIcon",
                          ]);
                        return (
                          Q !== E.e && ae(W, (E.e = Q)),
                          ie !== E.t && ae(V, (E.t = ie)),
                          E
                        );
                      },
                      { e: void 0, t: void 0 },
                    ),
                    W
                  );
                })(),
            }),
          ),
          p(
            i,
            P(ue, {
              get when() {
                return Qo();
              },
              get children() {
                var m = ou(),
                  W = m.firstChild,
                  V = W.nextSibling,
                  ee = V.nextSibling;
                return (
                  p(V, yc),
                  p(
                    ee,
                    P(je, {
                      get each() {
                        return Sc();
                      },
                      children: (E) =>
                        (() => {
                          var Q = mu();
                          return (
                            p(Q, () => E.text),
                            U((ie) =>
                              be(Q, "padding-left", `${E.indent * 16}px`),
                            ),
                            Q
                          );
                        })(),
                    }),
                  ),
                  m
                );
              },
            }),
            d,
          ),
          p(
            o,
            P(ue, {
              get when() {
                return definedNameChanges().length > 0;
              },
              get children() {
                return renderDefinedNamesPanel(definedNameChanges, x);
              },
            }),
            me,
          ),
          (w.$$click = () => El(-1)),
          (R.$$click = () => El(1)),
          (N.$$click = Yc),
          (T.$$click = Qc),
          (A.$$click = Ic),
          (H.$$click = _l),
          (_.$$click = Tl),
          (J.$$click = () => Jo()),
          We((m) => {
            ((e = m), Ke());
          }, ke),
          We((m) => {
            ((t = m), Ke());
          }, ft),
          p(
            Ye,
            P(zr, {
              get file() {
                return X().leftFile;
              },
              strings: x,
            }),
          ),
          p(
            Pt,
            P(zr, {
              get file() {
                return X().rightFile;
              },
              strings: x,
            }),
          ),
          p(
            ke,
            P(ue, {
              get when() {
                return O();
              },
              get fallback() {
                return P(Ur, {
                  get message() {
                    return x.noSheet;
                  },
                });
              },
              children: (m) =>
                P(ue, {
                  get when() {
                    return Nt(() => bo().length > 0)() && m().columnCount > 0;
                  },
                  get fallback() {
                    return P(Ur, {
                      get message() {
                        return x.noRows;
                      },
                    });
                  },
                  get children() {
                    var W = bu(),
                      V = W.firstChild,
                      ee = V.firstChild,
                      E = V.nextSibling,
                      Q = E.firstChild,
                      ie = Q.firstChild,
                      ye = ie.nextSibling;
                    return (
                      W.addEventListener("wheel", Ac),
                      We((q) => {
                        ((n = q), Ke());
                      }, V),
                      p(V, () => Al("left"), ee),
                      p(V, () => Al("right"), null),
                      p(
                        W,
                        P(ue, {
                          get when() {
                            return at().length > 0;
                          },
                          get children() {
                            var q = hu(),
                              Ge = q.firstChild,
                              Ht = Ge.firstChild,
                              Vt = Ht.nextSibling;
                            return (
                              q.addEventListener("scroll", (De) => {
                                const mt = De.currentTarget.scrollTop;
                                (G && cancelAnimationFrame(G),
                                  (G = requestAnimationFrame(() => {
                                    ((G = 0), ct(mt));
                                  })));
                              }),
                              We((De) => {
                                ((r = De), Ke());
                              }, q),
                              p(
                                Vt,
                                P(je, {
                                  get each() {
                                    return ml();
                                  },
                                  children: (De) => Fl(De),
                                }),
                              ),
                              U(
                                (De) => {
                                  var mt = `${Xo()}px`,
                                    Ot = `${hl()}px`,
                                    Ln = `translateY(${Nc()}px)`;
                                  return (
                                    mt !== De.e && be(q, "height", (De.e = mt)),
                                    Ot !== De.t &&
                                      be(Ge, "height", (De.t = Ot)),
                                    Ln !== De.a &&
                                      be(Vt, "transform", (De.a = Ln)),
                                    De
                                  );
                                },
                                { e: void 0, t: void 0, a: void 0 },
                              ),
                              q
                            );
                          },
                        }),
                        E,
                      ),
                      E.addEventListener("scroll", (q) => {
                        const Ge = q.currentTarget.scrollTop;
                        (I && cancelAnimationFrame(I),
                          (I = requestAnimationFrame(() => {
                            ((I = 0), Yt(Ge));
                          })));
                      }),
                      We((q) => {
                        ((s = q), Ke());
                      }, E),
                      p(
                        ye,
                        P(je, {
                          get each() {
                            return cl();
                          },
                          children: (q) => Fl(q),
                        }),
                      ),
                      p(
                        W,
                        P(ue, {
                          get when() {
                            return !wl();
                          },
                          get children() {
                            return jl("overlay");
                          },
                        }),
                        null,
                      ),
                      U(
                        (q) => {
                          var Ge = nn(),
                            Ht = nn() !== "fill" ? "0 0 auto" : "",
                            Vt = nn() !== "fill" ? "0 0 auto" : "",
                            De =
                              nn() === "locked-only"
                                ? "0px"
                                : nn() === "compact"
                                  ? `${gl()}px`
                                  : "",
                            mt = `${Rc()}px`,
                            Ot = `translateY(${vc()}px)`;
                          return (
                            Ge !== q.e && L(W, "data-layout-mode", (q.e = Ge)),
                            Ht !== q.t && be(W, "flex", (q.t = Ht)),
                            Vt !== q.a && be(E, "flex", (q.a = Vt)),
                            De !== q.o && be(E, "height", (q.o = De)),
                            mt !== q.i && be(Q, "height", (q.i = mt)),
                            Ot !== q.n && be(ye, "transform", (q.n = Ot)),
                            q
                          );
                        },
                        {
                          e: void 0,
                          t: void 0,
                          a: void 0,
                          o: void 0,
                          i: void 0,
                          n: void 0,
                        },
                      ),
                      W
                    );
                  },
                }),
            }),
            null,
          ),
          p(
            ke,
            P(ue, {
              get when() {
                return O();
              },
              get children() {
                var m = ru(),
                  W = m.firstChild,
                  V = W.firstChild;
                return (
                  p(
                    m,
                    P(ue, {
                      get when() {
                        return wl();
                      },
                      get children() {
                        return jl("docked");
                      },
                    }),
                    W,
                  ),
                  We((ee) => {
                    ((l = ee), Ke());
                  }, W),
                  p(W, () => Hl("left"), V),
                  p(W, () => Hl("right"), null),
                  U(() =>
                    ae(
                      W,
                      he([
                        "diff-selectionPreviewRow",
                        Ie() && "diff-selectionPreviewRow--expanded",
                      ]),
                    ),
                  ),
                  m
                );
              },
            }),
            null,
          ),
          p(
            o,
            P(ue, {
              get when() {
                return Uo();
              },
              children: (m) =>
                (() => {
                  var W = gu();
                  return (
                    We((V) => {
                      re = V;
                    }, W),
                    p(
                      W,
                      P(ue, {
                        get when() {
                          return (
                            Nt(() => !!m().sourceSide)() &&
                            Tn(m().sourceSide, m().scope)
                          );
                        },
                        get children() {
                          var V = Kr(),
                            ee = V.firstChild,
                            E = ee.nextSibling;
                          return (
                            (V.$$click = () =>
                              nr(m().sourceSide, m().scope, !0)),
                            p(
                              E,
                              (() => {
                                var Q = Nt(() => m().sourceSide === "left");
                                return () =>
                                  Q() ? x.copyToRight : x.copyToLeft;
                              })(),
                            ),
                            U(
                              (Q) => {
                                var ie =
                                    m().sourceSide === "left"
                                      ? x.copyToRight
                                      : x.copyToLeft,
                                  ye = he([
                                    "codicon",
                                    m().sourceSide === "left"
                                      ? "codicon-arrow-right"
                                      : "codicon-arrow-left",
                                    "diff-controlIcon",
                                  ]);
                                return (
                                  ie !== Q.e && L(V, "aria-label", (Q.e = ie)),
                                  ye !== Q.t && ae(ee, (Q.t = ye)),
                                  Q
                                );
                              },
                              { e: void 0, t: void 0 },
                            ),
                            V
                          );
                        },
                      }),
                      null,
                    ),
                    p(
                      W,
                      P(je, {
                        get each() {
                          return Uc(m());
                        },
                        children: (V) =>
                          P(ue, {
                            get when() {
                              return Tn(V, m().scope);
                            },
                            get children() {
                              var ee = Kr(),
                                E = ee.firstChild,
                                Q = E.nextSibling;
                              return (
                                (ee.$$click = () => nr(V, m().scope, !0)),
                                p(Q, () => tr(V, m().scope)),
                                U(
                                  (ie) => {
                                    var ye = tr(V, m().scope),
                                      q = tr(V, m().scope),
                                      Ge = he([
                                        "codicon",
                                        V === "left"
                                          ? "codicon-arrow-right"
                                          : "codicon-arrow-left",
                                        "diff-controlIcon",
                                      ]);
                                    return (
                                      ye !== ie.e &&
                                        L(ee, "aria-label", (ie.e = ye)),
                                      q !== ie.t && L(ee, "title", (ie.t = q)),
                                      Ge !== ie.a && ae(E, (ie.a = Ge)),
                                      ie
                                    );
                                  },
                                  { e: void 0, t: void 0, a: void 0 },
                                ),
                                ee
                              );
                            },
                          }),
                      }),
                      null,
                    ),
                    U(
                      (V) => {
                        var ee = `${m().x}px`,
                          E = `${m().y}px`;
                        return (
                          ee !== V.e && be(W, "left", (V.e = ee)),
                          E !== V.t && be(W, "top", (V.t = E)),
                          V
                        );
                      },
                      { e: void 0, t: void 0 },
                    ),
                    W
                  );
                })(),
            }),
            ne,
          ),
          p(
            o,
            P(ue, {
              get when() {
                return Nt(() => !!uo())() && nl().length > 0;
              },
              get children() {
                var m = lu();
                return (
                  p(
                    m,
                    P(je, {
                      get each() {
                        return nl();
                      },
                      children: (W, V) =>
                        (() => {
                          var ee = wu();
                          return (
                            p(ee, W),
                            U(() =>
                              ee.classList.toggle(
                                "diff-cellTooltip__line--summary",
                                V() === 0,
                              ),
                            ),
                            ee
                          );
                        })(),
                    }),
                  ),
                  U((W) => zn(m, mc(), W)),
                  m
                );
              },
            }),
            ne,
          ),
          We((m) => {
            b = m;
          }, dt),
          p(
            yo,
            P(je, {
              get each() {
                return vo().visibleTabs;
              },
              children: (m) => {
                const W = Ko(m, Mn);
                return (() => {
                  var V = vu(),
                    ee = V.firstChild;
                  return (
                    (V.$$contextmenu = (E) => {
                      m.isActive && or(E, { kind: "sheet" }, null);
                    }),
                    (V.$$click = () => Kl(m.key)),
                    p(
                      V,
                      P(cn, {
                        get tone() {
                          return W.markerTone();
                        },
                        class: "diff-sheetTab__marker",
                      }),
                      ee,
                    ),
                    p(ee, () => m.label),
                    U(
                      (E) => {
                        var Q = he([
                            "diff-sheetTab",
                            m.isActive && "diff-sheetTab--active",
                            W.hasPending() && "diff-sheetTab--pending",
                          ]),
                          ie = Br(x, m);
                        return (
                          Q !== E.e && ae(V, (E.e = Q)),
                          ie !== E.t && L(V, "title", (E.t = ie)),
                          E
                        );
                      },
                      { e: void 0, t: void 0 },
                    ),
                    V
                  );
                })();
              },
            }),
          ),
          p(
            En,
            P(ue, {
              get when() {
                return vo().hasOverflow;
              },
              get children() {
                var m = su(),
                  W = m.firstChild,
                  V = W.firstChild,
                  ee = V.nextSibling;
                return (
                  We((E) => {
                    v = E;
                  }, m),
                  (W.$$click = () => so((E) => !E)),
                  p(ee, () => vo().overflowTabs.length),
                  p(
                    m,
                    P(ue, {
                      get when() {
                        return io();
                      },
                      get children() {
                        var E = iu();
                        return (
                          p(
                            E,
                            P(je, {
                              get each() {
                                return vo().overflowTabs;
                              },
                              children: (Q) => {
                                const ie = Ko(Q, Mn);
                                return (() => {
                                  var ye = Cu(),
                                    q = ye.firstChild;
                                  return (
                                    (ye.$$click = () => {
                                      (so(!1), Kl(Q.key));
                                    }),
                                    p(
                                      ye,
                                      P(cn, {
                                        get tone() {
                                          return ie.markerTone();
                                        },
                                        class: "diff-sheetTab__marker",
                                      }),
                                      q,
                                    ),
                                    p(q, () => Q.label),
                                    U(() => L(ye, "title", Br(x, Q))),
                                    ye
                                  );
                                })();
                              },
                            }),
                          ),
                          E
                        );
                      },
                    }),
                    null,
                  ),
                  U(
                    (E) => {
                      var Q = x.moreSheets,
                        ie = io(),
                        ye = he([
                          "diff-sheetTab",
                          "diff-sheetTab--overflowTrigger",
                          io() && "diff-sheetTab--overflowActive",
                        ]),
                        q = x.moreSheets;
                      return (
                        Q !== E.e && L(W, "aria-label", (E.e = Q)),
                        ie !== E.t && L(W, "aria-expanded", (E.t = ie)),
                        ye !== E.a && ae(W, (E.a = ye)),
                        q !== E.o && L(W, "title", (E.o = q)),
                        E
                      );
                    },
                    { e: void 0, t: void 0, a: void 0, o: void 0 },
                  ),
                  m
                );
              },
            }),
            null,
          ),
          We((m) => {
            y = m;
          }, oe),
          p(
            oe,
            P(je, {
              get each() {
                return X().sheets;
              },
              children: (m) => {
                const W = Ko(m, Mn);
                return (() => {
                  var V = Nu(),
                    ee = V.firstChild;
                  return (
                    p(
                      V,
                      P(cn, {
                        get tone() {
                          return W.markerTone();
                        },
                        class: "diff-sheetTab__marker",
                      }),
                      ee,
                    ),
                    p(ee, () => m.label),
                    U(
                      (E) => {
                        var Q = he([
                            "diff-sheetTab",
                            "diff-sheetTabs__measureTab",
                            m.isActive && "diff-sheetTab--active",
                            W.hasPending() && "diff-sheetTab--pending",
                          ]),
                          ie = m.key;
                        return (
                          Q !== E.e && ae(V, (E.e = Q)),
                          ie !== E.t && L(V, "data-sheet-key", (E.t = ie)),
                          E
                        );
                      },
                      { e: void 0, t: void 0 },
                    ),
                    V
                  );
                })();
              },
            }),
          ),
          p(
            B,
            P(ue, {
              get when() {
                return Zr();
              },
              get children() {
                var m = uu();
                return (p(m, Zr), m);
              },
            }),
            Me,
          ),
          p(Me, () => `${x.sheets} ${O()?.label ?? x.none}`),
          p(Ft, () => `${x.rows} ${O()?.rowCount ?? 0}`),
          p(In, () => `${x.filter} ${Tc()}`),
          p(Pn, () => `${x.diffRows} ${O()?.diffRowCount ?? 0}`),
          p(Vn, () => `${x.visibleRows} ${bo().length}`),
          p(On, () => `${x.currentDiff} ${_c()}`),
          p(So, () => `${x.selected} ${Mc()}`),
          U(
            (m) => {
              var W = Ec(),
                V = x.prevDiff,
                ee = x.prevDiff,
                E = !xl(),
                Q = x.nextDiff,
                ie = x.nextDiff,
                ye = !xl(),
                q = x.swap,
                Ge = x.swap,
                Ht = x.reload,
                Vt = x.reload,
                De = he([
                  "diff-button",
                  "diff-button--icon",
                  _n() && "diff-button--active",
                ]),
                mt = kl(),
                Ot = kl(),
                Ln = !Dc(),
                zl = he([
                  "codicon",
                  _n() ? "codicon-lock" : "codicon-unlock",
                  "diff-controlIcon",
                ]),
                Ul = x.undo,
                Gl = x.undo,
                ql = !yl(),
                Xl = x.redo,
                Yl = x.redo,
                Ql = !Sl(),
                Zl = he([
                  "diff-button",
                  "diff-button--icon",
                  (Rl() || Nn()) && "diff-button--active",
                  Nn() && "diff-button--loading",
                ]),
                Jl = x.save,
                ei = x.save,
                ti = !Rl() || Xe(),
                ni = he([
                  "codicon",
                  Nn() ? "codicon-loading" : "codicon-save",
                  "diff-controlIcon",
                  Nn() && "diff-controlIcon--spin",
                ]),
                oi = x.sheets;
              return (
                (m.e = zn(o, W, m.e)),
                V !== m.t && L(w, "aria-label", (m.t = V)),
                ee !== m.a && L(w, "title", (m.a = ee)),
                E !== m.o && (w.disabled = m.o = E),
                Q !== m.i && L(R, "aria-label", (m.i = Q)),
                ie !== m.n && L(R, "title", (m.n = ie)),
                ye !== m.s && (R.disabled = m.s = ye),
                q !== m.h && L(N, "aria-label", (m.h = q)),
                Ge !== m.r && L(N, "title", (m.r = Ge)),
                Ht !== m.d && L(T, "aria-label", (m.d = Ht)),
                Vt !== m.l && L(T, "title", (m.l = Vt)),
                De !== m.u && ae(A, (m.u = De)),
                mt !== m.c && L(A, "aria-label", (m.c = mt)),
                Ot !== m.w && L(A, "title", (m.w = Ot)),
                Ln !== m.m && (A.disabled = m.m = Ln),
                zl !== m.f && ae(D, (m.f = zl)),
                Ul !== m.y && L(H, "aria-label", (m.y = Ul)),
                Gl !== m.g && L(H, "title", (m.g = Gl)),
                ql !== m.p && (H.disabled = m.p = ql),
                Xl !== m.b && L(_, "aria-label", (m.b = Xl)),
                Yl !== m.T && L(_, "title", (m.T = Yl)),
                Ql !== m.A && (_.disabled = m.A = Ql),
                Zl !== m.O && ae(J, (m.O = Zl)),
                Jl !== m.I && L(J, "aria-label", (m.I = Jl)),
                ei !== m.S && L(J, "title", (m.S = ei)),
                ti !== m.W && (J.disabled = m.W = ti),
                ni !== m.C && ae(Le, (m.C = ni)),
                oi !== m.B && L(ne, "aria-label", (m.B = oi)),
                m
              );
            },
            {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0,
              i: void 0,
              n: void 0,
              s: void 0,
              h: void 0,
              r: void 0,
              d: void 0,
              l: void 0,
              u: void 0,
              c: void 0,
              w: void 0,
              m: void 0,
              f: void 0,
              y: void 0,
              g: void 0,
              p: void 0,
              b: void 0,
              T: void 0,
              A: void 0,
              O: void 0,
              I: void 0,
              S: void 0,
              W: void 0,
              C: void 0,
              B: void 0,
            },
          ),
          o
        );
      },
    });
  }
  const Yr = document.getElementById("app");
  (Yr && gi(() => P(Yu, {}), Yr),
    hr(["contextmenu", "pointerdown", "click", "mousemove", "dblclick"]));
})();
