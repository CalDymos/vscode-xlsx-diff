var XlsxEditorPanelBootstrap = (function (qn) {
  "use strict";
  const Ua = (e, t) => e === t,
    qa = Symbol("solid-track"),
    jn = { equals: Ua };
  let cl = gl;
  const _t = 1,
    Xn = 2,
    dl = { owned: null, cleanups: null, context: null, owner: null };
  var $e = null;
  let sr = null,
    ja = null,
    Re = null,
    Ae = null,
    gt = null,
    Yn = 0;
  function Qn(e, t) {
    const n = Re,
      o = $e,
      l = e.length === 0,
      i = t === void 0 ? o : t,
      u = l
        ? dl
        : {
            owned: null,
            cleanups: null,
            context: i ? i.context : null,
            owner: i,
          },
      c = l ? e : () => e(() => St(() => Cn(u)));
    (($e = u), (Re = null));
    try {
      return vn(c, !0);
    } finally {
      ((Re = n), ($e = o));
    }
  }
  function J(e, t) {
    t = t ? Object.assign({}, jn, t) : jn;
    const n = {
        value: e,
        observers: null,
        observerSlots: null,
        comparator: t.equals || void 0,
      },
      o = (l) => (typeof l == "function" && (l = l(n.value)), hl(n, l));
    return [fl.bind(n), o];
  }
  function F(e, t, n) {
    const o = ur(e, t, !1, _t);
    bn(o);
  }
  function Se(e, t, n) {
    cl = Qa;
    const o = ur(e, t, !1, _t);
    ((o.user = !0), gt ? gt.push(o) : bn(o));
  }
  function P(e, t, n) {
    n = n ? Object.assign({}, jn, n) : jn;
    const o = ur(e, t, !0, 0);
    return (
      (o.observers = null),
      (o.observerSlots = null),
      (o.comparator = n.equals || void 0),
      bn(o),
      fl.bind(o)
    );
  }
  function St(e) {
    if (Re === null) return e();
    const t = Re;
    Re = null;
    try {
      return e();
    } finally {
      Re = t;
    }
  }
  function ml(e) {
    Se(() => St(e));
  }
  function wn(e) {
    return (
      $e === null ||
        ($e.cleanups === null ? ($e.cleanups = [e]) : $e.cleanups.push(e)),
      e
    );
  }
  function fl() {
    if (this.sources && this.state)
      if (this.state === _t) bn(this);
      else {
        const e = Ae;
        ((Ae = null), vn(() => Jn(this), !1), (Ae = e));
      }
    if (Re) {
      const e = this.observers ? this.observers.length : 0;
      (Re.sources
        ? (Re.sources.push(this), Re.sourceSlots.push(e))
        : ((Re.sources = [this]), (Re.sourceSlots = [e])),
        this.observers
          ? (this.observers.push(Re),
            this.observerSlots.push(Re.sources.length - 1))
          : ((this.observers = [Re]),
            (this.observerSlots = [Re.sources.length - 1])));
    }
    return this.value;
  }
  function hl(e, t, n) {
    let o = e.value;
    return (
      (!e.comparator || !e.comparator(o, t)) &&
        ((e.value = t),
        e.observers &&
          e.observers.length &&
          vn(() => {
            for (let l = 0; l < e.observers.length; l += 1) {
              const i = e.observers[l],
                u = sr && sr.running;
              (u && sr.disposed.has(i),
                (u ? !i.tState : !i.state) &&
                  (i.pure ? Ae.push(i) : gt.push(i), i.observers && wl(i)),
                u || (i.state = _t));
            }
            if (Ae.length > 1e6) throw ((Ae = []), new Error());
          }, !1)),
      t
    );
  }
  function bn(e) {
    if (!e.fn) return;
    Cn(e);
    const t = Yn;
    Xa(e, e.value, t);
  }
  function Xa(e, t, n) {
    let o;
    const l = $e,
      i = Re;
    Re = $e = e;
    try {
      o = e.fn(t);
    } catch (u) {
      return (
        e.pure &&
          ((e.state = _t), e.owned && e.owned.forEach(Cn), (e.owned = null)),
        (e.updatedAt = n + 1),
        bl(u)
      );
    } finally {
      ((Re = i), ($e = l));
    }
    (!e.updatedAt || e.updatedAt <= n) &&
      (e.updatedAt != null && "observers" in e ? hl(e, o) : (e.value = o),
      (e.updatedAt = n));
  }
  function ur(e, t, n, o = _t, l) {
    const i = {
      fn: e,
      state: o,
      updatedAt: null,
      owned: null,
      sources: null,
      sourceSlots: null,
      cleanups: null,
      value: t,
      owner: $e,
      context: $e ? $e.context : null,
      pure: n,
    };
    return (
      $e === null ||
        ($e !== dl && ($e.owned ? $e.owned.push(i) : ($e.owned = [i]))),
      i
    );
  }
  function Zn(e) {
    if (e.state === 0) return;
    if (e.state === Xn) return Jn(e);
    if (e.suspense && St(e.suspense.inFallback))
      return e.suspense.effects.push(e);
    const t = [e];
    for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < Yn);)
      e.state && t.push(e);
    for (let n = t.length - 1; n >= 0; n--)
      if (((e = t[n]), e.state === _t)) bn(e);
      else if (e.state === Xn) {
        const o = Ae;
        ((Ae = null), vn(() => Jn(e, t[0]), !1), (Ae = o));
      }
  }
  function vn(e, t) {
    if (Ae) return e();
    let n = !1;
    (t || (Ae = []), gt ? (n = !0) : (gt = []), Yn++);
    try {
      const o = e();
      return (Ya(n), o);
    } catch (o) {
      (n || (gt = null), (Ae = null), bl(o));
    }
  }
  function Ya(e) {
    if ((Ae && (gl(Ae), (Ae = null)), e)) return;
    const t = gt;
    ((gt = null), t.length && vn(() => cl(t), !1));
  }
  function gl(e) {
    for (let t = 0; t < e.length; t++) Zn(e[t]);
  }
  function Qa(e) {
    let t,
      n = 0;
    for (t = 0; t < e.length; t++) {
      const o = e[t];
      o.user ? (e[n++] = o) : Zn(o);
    }
    for (t = 0; t < n; t++) Zn(e[t]);
  }
  function Jn(e, t) {
    e.state = 0;
    for (let n = 0; n < e.sources.length; n += 1) {
      const o = e.sources[n];
      if (o.sources) {
        const l = o.state;
        l === _t
          ? o !== t && (!o.updatedAt || o.updatedAt < Yn) && Zn(o)
          : l === Xn && Jn(o, t);
      }
    }
  }
  function wl(e) {
    for (let t = 0; t < e.observers.length; t += 1) {
      const n = e.observers[t];
      n.state ||
        ((n.state = Xn),
        n.pure ? Ae.push(n) : gt.push(n),
        n.observers && wl(n));
    }
  }
  function Cn(e) {
    let t;
    if (e.sources)
      for (; e.sources.length;) {
        const n = e.sources.pop(),
          o = e.sourceSlots.pop(),
          l = n.observers;
        if (l && l.length) {
          const i = l.pop(),
            u = n.observerSlots.pop();
          o < l.length &&
            ((i.sourceSlots[u] = o), (l[o] = i), (n.observerSlots[o] = u));
        }
      }
    if (e.tOwned) {
      for (t = e.tOwned.length - 1; t >= 0; t--) Cn(e.tOwned[t]);
      delete e.tOwned;
    }
    if (e.owned) {
      for (t = e.owned.length - 1; t >= 0; t--) Cn(e.owned[t]);
      e.owned = null;
    }
    if (e.cleanups) {
      for (t = e.cleanups.length - 1; t >= 0; t--) e.cleanups[t]();
      e.cleanups = null;
    }
    e.state = 0;
  }
  function Za(e) {
    return e instanceof Error
      ? e
      : new Error(typeof e == "string" ? e : "Unknown error", { cause: e });
  }
  function bl(e, t = $e) {
    throw Za(e);
  }
  const Ja = Symbol("fallback");
  function vl(e) {
    for (let t = 0; t < e.length; t++) e[t]();
  }
  function es(e, t, n = {}) {
    let o = [],
      l = [],
      i = [],
      u = 0,
      c = t.length > 1 ? [] : null;
    return (
      wn(() => vl(i)),
      () => {
        let w = e() || [],
          f = w.length,
          d,
          g;
        return (
          w[qa],
          St(() => {
            let T, D, M, L, A, X, q, ne, fe;
            if (f === 0)
              (u !== 0 &&
                (vl(i), (i = []), (o = []), (l = []), (u = 0), c && (c = [])),
                n.fallback &&
                  ((o = [Ja]),
                  (l[0] = Qn((O) => ((i[0] = O), n.fallback()))),
                  (u = 1)));
            else if (u === 0) {
              for (l = new Array(f), g = 0; g < f; g++)
                ((o[g] = w[g]), (l[g] = Qn(y)));
              u = f;
            } else {
              for (
                M = new Array(f),
                  L = new Array(f),
                  c && (A = new Array(f)),
                  X = 0,
                  q = Math.min(u, f);
                X < q && o[X] === w[X];
                X++
              );
              for (
                q = u - 1, ne = f - 1;
                q >= X && ne >= X && o[q] === w[ne];
                q--, ne--
              )
                ((M[ne] = l[q]), (L[ne] = i[q]), c && (A[ne] = c[q]));
              for (T = new Map(), D = new Array(ne + 1), g = ne; g >= X; g--)
                ((fe = w[g]),
                  (d = T.get(fe)),
                  (D[g] = d === void 0 ? -1 : d),
                  T.set(fe, g));
              for (d = X; d <= q; d++)
                ((fe = o[d]),
                  (g = T.get(fe)),
                  g !== void 0 && g !== -1
                    ? ((M[g] = l[d]),
                      (L[g] = i[d]),
                      c && (A[g] = c[d]),
                      (g = D[g]),
                      T.set(fe, g))
                    : i[d]());
              for (g = X; g < f; g++)
                g in M
                  ? ((l[g] = M[g]),
                    (i[g] = L[g]),
                    c && ((c[g] = A[g]), c[g](g)))
                  : (l[g] = Qn(y));
              ((l = l.slice(0, (u = f))), (o = w.slice(0)));
            }
            return l;
          })
        );
        function y(T) {
          if (((i[g] = T), c)) {
            const [D, M] = J(g);
            return ((c[g] = M), t(w[g], D));
          }
          return t(w[g]);
        }
      }
    );
  }
  function x(e, t) {
    return St(() => e(t || {}));
  }
  const ts = (e) => `Stale read from <${e}>.`;
  function ze(e) {
    const t = "fallback" in e && { fallback: () => e.fallback };
    return P(es(() => e.each, e.children, t || void 0));
  }
  function K(e) {
    const t = e.keyed,
      n = P(() => e.when, void 0, void 0),
      o = t ? n : P(n, void 0, { equals: (l, i) => !l == !i });
    return P(
      () => {
        const l = o();
        if (l) {
          const i = e.children;
          return typeof i == "function" && i.length > 0
            ? St(() =>
                i(
                  t
                    ? l
                    : () => {
                        if (!St(o)) throw ts("Show");
                        return n();
                      },
                ),
              )
            : i;
        }
        return e.fallback;
      },
      void 0,
      void 0,
    );
  }
  const Fe = (e) => P(() => e());
  function ns(e, t, n) {
    let o = n.length,
      l = t.length,
      i = o,
      u = 0,
      c = 0,
      w = t[l - 1].nextSibling,
      f = null;
    for (; u < l || c < i;) {
      if (t[u] === n[c]) {
        (u++, c++);
        continue;
      }
      for (; t[l - 1] === n[i - 1];) (l--, i--);
      if (l === u) {
        const d = i < o ? (c ? n[c - 1].nextSibling : n[i - c]) : w;
        for (; c < i;) e.insertBefore(n[c++], d);
      } else if (i === c)
        for (; u < l;) ((!f || !f.has(t[u])) && t[u].remove(), u++);
      else if (t[u] === n[i - 1] && n[c] === t[l - 1]) {
        const d = t[--l].nextSibling;
        (e.insertBefore(n[c++], t[u++].nextSibling),
          e.insertBefore(n[--i], d),
          (t[l] = n[i]));
      } else {
        if (!f) {
          f = new Map();
          let g = c;
          for (; g < i;) f.set(n[g], g++);
        }
        const d = f.get(t[u]);
        if (d != null)
          if (c < d && d < i) {
            let g = u,
              y = 1,
              T;
            for (
              ;
              ++g < l && g < i && !((T = f.get(t[g])) == null || T !== d + y);
            )
              y++;
            if (y > d - c) {
              const D = t[u];
              for (; c < d;) e.insertBefore(n[c++], D);
            } else e.replaceChild(n[c++], t[u++]);
          } else u++;
        else t[u++].remove();
      }
    }
  }
  const Cl = "_$DX_DELEGATE";
  function os(e, t, n, o = {}) {
    let l;
    return (
      Qn((i) => {
        ((l = i),
          t === document ? e() : v(t, e(), t.firstChild ? null : void 0, n));
      }, o.owner),
      () => {
        (l(), (t.textContent = ""));
      }
    );
  }
  function H(e, t, n, o) {
    let l;
    const i = () => {
        const c = document.createElement("template");
        return ((c.innerHTML = e), c.content.firstChild);
      },
      u = () => (l || (l = i())).cloneNode(!0);
    return ((u.cloneNode = u), u);
  }
  function cr(e, t = window.document) {
    const n = t[Cl] || (t[Cl] = new Set());
    for (let o = 0, l = e.length; o < l; o++) {
      const i = e[o];
      n.has(i) || (n.add(i), t.addEventListener(i, rs));
    }
  }
  function U(e, t, n) {
    n == null ? e.removeAttribute(t) : e.setAttribute(t, n);
  }
  function Rt(e, t) {
    t == null ? e.removeAttribute("class") : (e.className = t);
  }
  function pl(e, t, n, o) {
    Array.isArray(n)
      ? ((e[`$$${t}`] = n[0]), (e[`$$${t}Data`] = n[1]))
      : (e[`$$${t}`] = n);
  }
  function en(e, t, n) {
    if (!t) return n ? U(e, "style") : t;
    const o = e.style;
    if (typeof t == "string") return (o.cssText = t);
    (typeof n == "string" && (o.cssText = n = void 0),
      n || (n = {}),
      t || (t = {}));
    let l, i;
    for (i in n) (t[i] == null && o.removeProperty(i), delete n[i]);
    for (i in t) ((l = t[i]), l !== n[i] && (o.setProperty(i, l), (n[i] = l)));
    return n;
  }
  function se(e, t, n) {
    n != null ? e.style.setProperty(t, n) : e.style.removeProperty(t);
  }
  function Et(e, t, n) {
    return St(() => e(t, n));
  }
  function v(e, t, n, o) {
    if ((n !== void 0 && !o && (o = []), typeof t != "function"))
      return eo(e, t, o, n);
    F((l) => eo(e, t(), l, n), o);
  }
  function rs(e) {
    let t = e.target;
    const n = `$$${e.type}`,
      o = e.target,
      l = e.currentTarget,
      i = (w) =>
        Object.defineProperty(e, "target", { configurable: !0, value: w }),
      u = () => {
        const w = t[n];
        if (w && !t.disabled) {
          const f = t[`${n}Data`];
          if ((f !== void 0 ? w.call(t, f, e) : w.call(t, e), e.cancelBubble))
            return;
        }
        return (
          t.host &&
            typeof t.host != "string" &&
            !t.host._$host &&
            t.contains(e.target) &&
            i(t.host),
          !0
        );
      },
      c = () => {
        for (; u() && (t = t._$host || t.parentNode || t.host););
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
      const w = e.composedPath();
      i(w[0]);
      for (let f = 0; f < w.length - 2 && ((t = w[f]), !!u()); f++) {
        if (t._$host) {
          ((t = t._$host), c());
          break;
        }
        if (t.parentNode === l) break;
      }
    } else c();
    i(o);
  }
  function eo(e, t, n, o, l) {
    for (; typeof n == "function";) n = n();
    if (t === n) return n;
    const i = typeof t,
      u = o !== void 0;
    if (
      ((e = (u && n[0] && n[0].parentNode) || e),
      i === "string" || i === "number")
    ) {
      if (i === "number" && ((t = t.toString()), t === n)) return n;
      if (u) {
        let c = n[0];
        (c && c.nodeType === 3
          ? c.data !== t && (c.data = t)
          : (c = document.createTextNode(t)),
          (n = tn(e, n, o, c)));
      } else
        n !== "" && typeof n == "string"
          ? (n = e.firstChild.data = t)
          : (n = e.textContent = t);
    } else if (t == null || i === "boolean") n = tn(e, n, o);
    else {
      if (i === "function")
        return (
          F(() => {
            let c = t();
            for (; typeof c == "function";) c = c();
            n = eo(e, c, n, o);
          }),
          () => n
        );
      if (Array.isArray(t)) {
        const c = [],
          w = n && Array.isArray(n);
        if (dr(c, t, n, l)) return (F(() => (n = eo(e, c, n, o, !0))), () => n);
        if (c.length === 0) {
          if (((n = tn(e, n, o)), u)) return n;
        } else
          w
            ? n.length === 0
              ? yl(e, c, o)
              : ns(e, n, c)
            : (n && tn(e), yl(e, c));
        n = c;
      } else if (t.nodeType) {
        if (Array.isArray(n)) {
          if (u) return (n = tn(e, n, o, t));
          tn(e, n, null, t);
        } else
          n == null || n === "" || !e.firstChild
            ? e.appendChild(t)
            : e.replaceChild(t, e.firstChild);
        n = t;
      }
    }
    return n;
  }
  function dr(e, t, n, o) {
    let l = !1;
    for (let i = 0, u = t.length; i < u; i++) {
      let c = t[i],
        w = n && n[e.length],
        f;
      if (!(c == null || c === !0 || c === !1))
        if ((f = typeof c) == "object" && c.nodeType) e.push(c);
        else if (Array.isArray(c)) l = dr(e, c, w) || l;
        else if (f === "function")
          if (o) {
            for (; typeof c == "function";) c = c();
            l =
              dr(e, Array.isArray(c) ? c : [c], Array.isArray(w) ? w : [w]) ||
              l;
          } else (e.push(c), (l = !0));
        else {
          const d = String(c);
          w && w.nodeType === 3 && w.data === d
            ? e.push(w)
            : e.push(document.createTextNode(d));
        }
    }
    return l;
  }
  function yl(e, t, n = null) {
    for (let o = 0, l = t.length; o < l; o++) e.insertBefore(t[o], n);
  }
  function tn(e, t, n, o) {
    if (n === void 0) return (e.textContent = "");
    const l = o || document.createTextNode("");
    if (t.length) {
      let i = !1;
      for (let u = t.length - 1; u >= 0; u--) {
        const c = t[u];
        if (l !== c) {
          const w = c.parentNode === e;
          !i && !u
            ? w
              ? e.replaceChild(l, c)
              : e.insertBefore(l, n)
            : w && c.remove();
        } else i = !0;
      }
    } else e.insertBefore(l, n);
    return [l];
  }
  const ls =
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="200px" width="200px" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M11 2h2v5h8v3h-8v4h5v3h-5v5h-2v-5H6v-3h5v-4H3V7h8z"></path></svg>',
    is =
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M4 22H2V2h2v20zM22 7H6v3h16V7zm-6 7H6v3h10v-3z"></path></svg>',
    as =
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M20 2h2v20h-2V2zM2 10h16V7H2v3zm6 7h10v-3H8v3z"></path></svg>',
    ss =
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="200px" width="200px" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M22 22H2v-2h20v2zM10 2H7v16h3V2zm7 6h-3v10h3V8z"></path></svg>',
    us =
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="200px" width="200px" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M22 11h-5V6h-3v5h-4V3H7v8H1.84v2H7v8h3v-8h4v5h3v-5h5z"></path></svg>',
    cs =
      '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="200px" width="200px" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M22 2v2H2V2h20zM7 22h3V6H7v16zm7-6h3V6h-3v10z"></path></svg>';
  function Ke(e, t) {
    return `${e}:${t}`;
  }
  function Bt(e) {
    let t = e,
      n = "";
    for (; t > 0;) {
      const o = (t - 1) % 26;
      ((n = String.fromCharCode(65 + o) + n), (t = Math.floor((t - 1) / 26)));
    }
    return n;
  }
  function We(e, t) {
    return `${Bt(t)}${e}`;
  }
  const ds = 20,
    mr = 120,
    fr = 40,
    hr = 1024,
    Kt = 7,
    ms = "0123456789";
  function xl(e, t) {
    const n = Math.max(1, Math.floor(t));
    return Math.trunc(((256 * e + Math.trunc(128 / n)) / 256) * n);
  }
  function _l(e, t) {
    const n = Math.max(1, Math.floor(t)),
      o = Math.max(1, Math.round(e));
    return Math.round((o / n - Math.trunc(128 / n) / 256) * 256) / 256;
  }
  function fs(e, t) {
    return xl(_l(e, t), t);
  }
  function hs(
    e,
    {
      maximumDigitWidth: t = Kt,
      fallbackPixelWidth: n = mr,
      minPixelWidth: o = fr,
      maxPixelWidth: l = hr,
    } = {},
  ) {
    const i = e == null ? n : xl(e, t);
    return Math.max(o, Math.min(l, Math.round(i)));
  }
  function gs({
    columnWidths: e,
    totalColumnCount: t = e.length,
    maximumDigitWidth: n = Kt,
    fallbackPixelWidth: o = mr,
    minPixelWidth: l = fr,
    maxPixelWidth: i = hr,
  }) {
    const u = e.map((y) =>
        hs(y, {
          maximumDigitWidth: n,
          fallbackPixelWidth: o,
          minPixelWidth: l,
          maxPixelWidth: i,
        }),
      ),
      c = [0];
    for (const y of u) c.push(c[c.length - 1] + y);
    const w = u.length,
      f = c[w] ?? 0,
      d = Math.max(t, w),
      g = f + Math.max(0, d - w) * o;
    return {
      pixelWidths: u,
      prefixOffsets: c,
      actualColumnCount: w,
      totalColumnCount: d,
      fallbackPixelWidth: o,
      actualColumnsWidth: f,
      totalWidth: g,
    };
  }
  function ws(e, t) {
    const n = Math.max(t, e.actualColumnCount);
    return n === e.totalColumnCount
      ? e
      : {
          ...e,
          totalColumnCount: n,
          totalWidth:
            e.actualColumnsWidth +
            Math.max(0, n - e.actualColumnCount) * e.fallbackPixelWidth,
        };
  }
  function to(e, t) {
    const n = Math.max(0, Math.min(t, e.totalColumnCount));
    return n <= e.actualColumnCount
      ? (e.prefixOffsets[n] ?? e.actualColumnsWidth)
      : e.actualColumnsWidth + (n - e.actualColumnCount) * e.fallbackPixelWidth;
  }
  function bs(e, t) {
    return to(e, t - 1);
  }
  function vs(e, t) {
    return t < 1 || t > e.totalColumnCount
      ? e.fallbackPixelWidth
      : t <= e.actualColumnCount
        ? (e.pixelWidths[t - 1] ?? e.fallbackPixelWidth)
        : e.fallbackPixelWidth;
  }
  function Sl(e, t) {
    if (e.totalColumnCount <= 0) return 0;
    const n = Math.max(0, Math.min(t, Math.max(0, e.totalWidth - 1)));
    if (n >= e.actualColumnsWidth)
      return Math.min(
        e.totalColumnCount - 1,
        e.actualColumnCount +
          Math.floor((n - e.actualColumnsWidth) / e.fallbackPixelWidth),
      );
    let o = 0,
      l = e.actualColumnCount;
    for (; o < l;) {
      const i = Math.floor((o + l + 1) / 2);
      (e.prefixOffsets[i] ?? e.actualColumnsWidth) <= n ? (o = i) : (l = i - 1);
    }
    return Math.min(e.totalColumnCount - 1, o);
  }
  function Cs(e) {
    const t = globalThis;
    if (!t.window) return null;
    const n = e ?? t.document?.body ?? t.document?.documentElement ?? null;
    if (!n) return null;
    const o = t.window.getComputedStyle(n);
    return o.font || `${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
  }
  let nn;
  function ps() {
    if (nn !== void 0) return nn;
    const e = globalThis;
    return e.document
      ? ((nn = e.document.createElement("canvas").getContext("2d")), nn)
      : ((nn = null), nn);
  }
  function ys(e) {
    const t = ps();
    if (!t || !e) return Kt;
    t.font = e;
    let n = 0;
    for (const o of ms) n = Math.max(n, t.measureText(o).width);
    return Math.max(1, Math.ceil(n)) || Kt;
  }
  const Rl = 16,
    pn = 28,
    gr = 14,
    wr = 512;
  function El(e) {
    return Math.round((e / Rl) * pn);
  }
  function Nl(e) {
    const t = Math.max(1, Math.round(e));
    return Math.round((t / pn) * Rl * 100) / 100;
  }
  function xs(e) {
    return El(Nl(e));
  }
  function _s(
    e,
    {
      fallbackPixelHeight: t = pn,
      minPixelHeight: n = gr,
      maxPixelHeight: o = wr,
    } = {},
  ) {
    const l = e == null ? t : El(e);
    return Math.max(n, Math.min(o, Math.round(l)));
  }
  function Ss({
    rowHeights: e,
    totalRowCount: t,
    fallbackPixelHeight: n = pn,
    minPixelHeight: o = gr,
    maxPixelHeight: l = wr,
  }) {
    const i = Object.entries(e ?? {})
        .map(([d, g]) => ({
          rowNumber: Number(d),
          pixelHeight: _s(g, {
            fallbackPixelHeight: n,
            minPixelHeight: o,
            maxPixelHeight: l,
          }),
        }))
        .filter(({ rowNumber: d }) => Number.isInteger(d) && d >= 1 && d <= t)
        .sort((d, g) => d.rowNumber - g.rowNumber),
      u = Object.fromEntries(
        i.map(({ rowNumber: d, pixelHeight: g }) => [String(d), g]),
      ),
      c = i.map(({ rowNumber: d }) => d),
      w = [];
    let f = 0;
    for (const { pixelHeight: d } of i) ((f += d - n), w.push(f));
    return {
      overriddenPixelHeights: u,
      overriddenRowNumbers: c,
      prefixAdjustments: w,
      totalRowCount: t,
      fallbackPixelHeight: n,
      totalHeight: t * n + f,
    };
  }
  function Rs(e, t) {
    const n = Math.max(t, e.totalRowCount);
    return n === e.totalRowCount
      ? e
      : {
          ...e,
          totalRowCount: n,
          totalHeight:
            n * e.fallbackPixelHeight +
            (e.prefixAdjustments[e.prefixAdjustments.length - 1] ?? 0),
        };
  }
  function Es(e, t) {
    let n = 0,
      o = e.overriddenRowNumbers.length - 1,
      l = -1;
    for (; n <= o;) {
      const i = Math.floor((n + o) / 2);
      e.overriddenRowNumbers[i] <= t ? ((l = i), (n = i + 1)) : (o = i - 1);
    }
    return l;
  }
  function Gt(e, t) {
    const n = Math.max(0, Math.min(t, e.totalRowCount)),
      o = n * e.fallbackPixelHeight,
      l = Es(e, n);
    return l < 0 ? o : o + (e.prefixAdjustments[l] ?? 0);
  }
  function Ns(e, t) {
    return Gt(e, t - 1);
  }
  function $l(e, t) {
    return t < 1 || t > e.totalRowCount
      ? e.fallbackPixelHeight
      : (e.overriddenPixelHeights[String(t)] ?? e.fallbackPixelHeight);
  }
  function Ml(e, t) {
    if (e.totalRowCount <= 0) return 0;
    const n = Math.max(0, Math.min(t, Math.max(0, e.totalHeight - 1)));
    let o = 0,
      l = e.totalRowCount - 1;
    for (; o < l;) {
      const i = Math.floor((o + l) / 2);
      Gt(e, i + 1) <= n ? (o = i + 1) : (l = i);
    }
    return o;
  }
  function $s(e, t, n, o) {
    if (e.totalRowCount <= 0)
      return {
        startIndex: 0,
        endIndex: 0,
        leadingSpacerHeight: 0,
        trailingSpacerHeight: 0,
      };
    const l = Math.max(0, t),
      i = Math.max(n, $l(e, Math.min(e.totalRowCount, 1))),
      u = Ml(e, l),
      c = Ml(e, Math.max(l, l + i - 1)),
      w = Math.max(0, u - o),
      f = Math.min(e.totalRowCount, c + o + 1);
    return {
      startIndex: w,
      endIndex: f,
      leadingSpacerHeight: Gt(e, w),
      trailingSpacerHeight: Math.max(0, e.totalHeight - Gt(e, f)),
    };
  }
  const Ms = pn,
    kl = mr,
    Nt = 28,
    ks = 8,
    br = 8,
    Ts = 3,
    Ls = 4,
    Ps = 2,
    Hs = 4,
    Ds = 3;
  function vr(e, t, n) {
    return Math.min(Math.max(e, t), n);
  }
  function As(e) {
    const t = String(Math.max(e, 1)).length;
    return Math.max(56, t * 9 + 24);
  }
  function Ws({ columnCount: e, columnWidths: t, maximumDigitWidth: n = Kt }) {
    return gs({
      columnWidths: (t ?? []).slice(0, e),
      totalColumnCount: e,
      maximumDigitWidth: n,
      fallbackPixelWidth: kl,
    });
  }
  function Tl({ rowCount: e, rowHeights: t }) {
    return Ss({ rowHeights: t, totalRowCount: e, fallbackPixelHeight: Ms });
  }
  function Is(e, t) {
    return ws(e, t);
  }
  function Cr(e, t) {
    return Rs(e, t);
  }
  function yn(e, t) {
    return bs(e, t);
  }
  function $t(e, t) {
    return vs(e, t);
  }
  function pr(e, t) {
    return to(e, t);
  }
  function Ll(e, t) {
    return Ns(e, t);
  }
  function no(e, t) {
    return $l(e, t);
  }
  function oo(e, t) {
    return Gt(e, t);
  }
  function yr(e, t, n = Nt) {
    const o = Math.max(0, e - n);
    if (o <= 0) return 1;
    let l = 0,
      i = 0;
    for (; l < o;) ((i += 1), (l += no(t, i)));
    return Math.max(1, i);
  }
  function Pl({ viewportWidth: e, rowHeaderWidth: t, columnLayout: n }) {
    const o = Math.max(0, e - t);
    if (o <= 0) return 1;
    let l = 0,
      i = 0;
    for (; l < o;) ((i += 1), (l += $t(n, i)));
    return Math.max(1, i);
  }
  function Vs({
    headerHeight: e = Nt,
    rowCount: t,
    columnCount: n,
    rowHeaderLabelCount: o = t,
    viewportHeight: l,
    viewportWidth: i,
    rowLayout: u,
    columnLayout: c,
  }) {
    const w = Math.max(t, yr(l, u, e)) + br,
      f = As(Math.max(w, o));
    return {
      rowCount: w,
      columnCount:
        Math.max(
          n,
          Pl({ viewportWidth: i, rowHeaderWidth: f, columnLayout: c }),
        ) + Ts,
      rowHeaderWidth: f,
    };
  }
  function zs({ rowCount: e, columnCount: t, freezePane: n }) {
    return {
      rowCount: Math.max(0, Math.min(n?.rowCount ?? 0, Math.max(e - 1, 0))),
      columnCount: Math.max(
        0,
        Math.min(n?.columnCount ?? 0, Math.max(t - 1, 0)),
      ),
    };
  }
  function Fs({
    headerHeight: e = Nt,
    frozenRowCount: t,
    frozenColumnCount: n,
    viewportHeight: o,
    viewportWidth: l,
    rowHeaderWidth: i,
    rowLayout: u,
    columnLayout: c,
  }) {
    const w = Math.max(0, o - e);
    let f = 0,
      d = 0;
    for (; f < t && d < w;) ((f += 1), (d += no(u, f)));
    const g = Math.max(0, l - i);
    let y = 0,
      T = 0;
    for (; y < n && T < g;) ((y += 1), (T += $t(c, y)));
    return { rowCount: Math.min(t, f), columnCount: Math.min(n, y) };
  }
  function Os({
    headerHeight: e = Nt,
    rowLayout: t,
    totalRows: n,
    frozenRowCount: o,
    scrollTop: l,
    viewportHeight: i,
    overscan: u,
  }) {
    if (Math.max(0, n - o) <= 0)
      return {
        rowNumbers: [],
        startRowNumber: o + 1,
        endRowNumber: o,
        topSpacerHeight: 0,
        bottomSpacerHeight: 0,
      };
    const w = oo(t, o),
      f = Math.max(0, i - e - w),
      d = u ?? vr(Math.ceil(yr(f + e, t, e) / Hs), Ls, ds),
      g = $s(t, w + l, f, d),
      y = Math.max(o, g.startIndex),
      T = Math.max(y, g.endIndex),
      D = Array.from({ length: Math.max(0, T - y) }, (L, A) => y + A + 1),
      M = Math.max(0, t.totalHeight - w);
    return {
      rowNumbers: D,
      startRowNumber: D[0] ?? o + 1,
      endRowNumber: D[D.length - 1] ?? o,
      topSpacerHeight: Math.max(0, Gt(t, y) - w),
      bottomSpacerHeight: Math.max(0, M - Math.max(0, Gt(t, T) - w)),
    };
  }
  function Bs({
    columnLayout: e,
    frozenColumnCount: t,
    scrollLeft: n,
    viewportWidth: o,
    rowHeaderWidth: l,
    overscan: i,
  }) {
    if (Math.max(0, e.totalColumnCount - t) <= 0)
      return {
        columnNumbers: [],
        startColumnNumber: t + 1,
        endColumnNumber: t,
        leadingSpacerWidth: 0,
        trailingSpacerWidth: 0,
      };
    const c = pr(e, t),
      w = l + c,
      f = Math.max(kl, o - w),
      d =
        i ??
        vr(
          Math.ceil(
            Pl({ viewportWidth: f, rowHeaderWidth: 0, columnLayout: e }) / Ds,
          ),
          Ps,
          ks,
        ),
      g = Math.max(t, Sl(e, c + n)),
      y = Math.max(t, Sl(e, c + Math.max(n, n + f - 1))),
      T = Math.max(t, g - d),
      D = Math.min(e.totalColumnCount, y + d + 1),
      M = Array.from({ length: Math.max(0, D - T) }, (L, A) => T + A + 1);
    return {
      columnNumbers: M,
      startColumnNumber: M[0] ?? t + 1,
      endColumnNumber: M[M.length - 1] ?? t,
      leadingSpacerWidth: Math.max(0, to(e, T) - c),
      trailingSpacerWidth: Math.max(0, e.totalWidth - to(e, D) - c),
    };
  }
  function Ks({
    headerHeight: e = Nt,
    rowCount: t,
    rowLayout: n,
    columnLayout: o,
    rowHeaderWidth: l,
  }) {
    return { width: l + o.totalWidth, height: e + Cr(n, t).totalHeight };
  }
  function Gs({
    headerHeight: e = Nt,
    rowNumber: t,
    columnNumber: n,
    scrollTop: o = 0,
    scrollLeft: l = 0,
    frozenRowCount: i,
    frozenColumnCount: u,
    viewportHeight: c,
    viewportWidth: w,
    rowHeaderWidth: f,
    rowLayout: d,
    columnLayout: g,
    horizontalRevealWidthPx: y,
  }) {
    const T = e + oo(d, i),
      D = oo(d, i),
      M = pr(g, u),
      L = f + M,
      A = Math.max(0, c - T),
      X = Math.max(0, w - L),
      q = Ll(d, t),
      ne = no(d, t),
      fe = q + ne,
      O = D + Math.max(0, o),
      ae = O + A,
      W = yn(g, n),
      Y = Math.max($t(g, n), y ?? 0),
      G = W + Y,
      j = M + Math.max(0, l),
      Pe = j + X;
    return {
      top:
        t <= i
          ? null
          : ne > A
            ? q < O || fe > ae
              ? Math.max(0, q - D)
              : null
            : q < O
              ? Math.max(0, q - D)
              : fe > ae
                ? Math.max(0, fe - D - A)
                : null,
      left:
        n <= u
          ? null
          : Y > X
            ? W < j || G > Pe
              ? Math.max(0, W - M)
              : null
            : W < j
              ? Math.max(0, W - M)
              : G > Pe
                ? Math.max(0, G - M - X)
                : null,
    };
  }
  function Hl(e, t) {
    return vr(e, 0, Math.max(t, 0));
  }
  function Us(e) {
    return Number.isFinite(e) ? Math.max(1, Math.floor(e)) : 1;
  }
  function qs(e) {
    const t = e.findIndex((n) => n.isActive);
    return t >= 0 ? t : 0;
  }
  function ro(e) {
    return Number.isFinite(e) ? Math.max(0, e) : 0;
  }
  function Dl(e, t, n) {
    return e.length === 0
      ? 0
      : e.reduce((l, i) => l + ro(t(i)), 0) + n * Math.max(0, e.length - 1);
  }
  function Al(e, t) {
    if (e.length === 0)
      return {
        activeTab: null,
        activeTabVisibleIndex: -1,
        hasOverflow: !1,
        overflowTabs: [],
        visibleTabs: [],
      };
    const n = Us(t),
      o = qs(e),
      l = e[o] ?? null;
    if (e.length <= n)
      return {
        activeTab: l,
        activeTabVisibleIndex: o,
        hasOverflow: !1,
        overflowTabs: [],
        visibleTabs: [...e],
      };
    let i = Math.max(0, o - Math.floor((n - 1) / 2));
    const u = e.length - n;
    i = Math.min(i, u);
    const c = i + n,
      w = e.slice(i, c),
      f = [...e.slice(0, i), ...e.slice(c)];
    return {
      activeTab: l,
      activeTabVisibleIndex: o - i,
      hasOverflow: !0,
      overflowTabs: f,
      visibleTabs: w,
    };
  }
  function js(
    e,
    {
      containerWidth: t,
      getTabWidth: n,
      itemGap: o = 0,
      overflowTriggerWidth: l,
    },
  ) {
    if (e.length === 0) return 0;
    const i = ro(t),
      u = ro(l),
      c = ro(o);
    if (i === 0) return 1;
    if (Dl(e, n, c) <= i) return e.length;
    const f = Math.max(0, i - u - c);
    for (let d = e.length - 1; d >= 1; d -= 1) {
      const g = Al(e, d);
      if (Dl(g.visibleTabs, n, c) <= f) return d;
    }
    return 1;
  }
  function xr(e, t) {
    return !e || !t
      ? null
      : {
          startRow: Math.min(e.rowNumber, t.rowNumber),
          endRow: Math.max(e.rowNumber, t.rowNumber),
          startColumn: Math.min(e.columnNumber, t.columnNumber),
          endColumn: Math.max(e.columnNumber, t.columnNumber),
        };
  }
  function Wl(e) {
    return !!(e && (e.startRow !== e.endRow || e.startColumn !== e.endColumn));
  }
  function xn(e, t, n) {
    return !!(
      e &&
      t >= e.startRow &&
      t <= e.endRow &&
      n >= e.startColumn &&
      n <= e.endColumn
    );
  }
  function Xs(e, t) {
    return !Number.isInteger(e) || !Number.isInteger(t) || e < 1 || t < 1
      ? null
      : { startRow: e, endRow: e, startColumn: 1, endColumn: t };
  }
  function Ys(e, t, n) {
    return !Number.isInteger(e) ||
      !Number.isInteger(t) ||
      !Number.isInteger(n) ||
      e < 1 ||
      t < 1 ||
      n < 1
      ? null
      : {
          startRow: Math.min(e, t),
          endRow: Math.max(e, t),
          startColumn: 1,
          endColumn: n,
        };
  }
  function Qs(e, t) {
    return !Number.isInteger(e) || !Number.isInteger(t) || e < 1 || t < 1
      ? null
      : { startRow: 1, endRow: t, startColumn: e, endColumn: e };
  }
  function Zs(e, t, n) {
    return !Number.isInteger(e) ||
      !Number.isInteger(t) ||
      !Number.isInteger(n) ||
      e < 1 ||
      t < 1 ||
      n < 1
      ? null
      : {
          startRow: 1,
          endRow: n,
          startColumn: Math.min(e, t),
          endColumn: Math.max(e, t),
        };
  }
  function Il(e, t, n) {
    return Math.max(t, Math.min(e, n));
  }
  function Vl(e, t) {
    return (
      t.startRow < e.startRow ||
      t.endRow > e.endRow ||
      t.startColumn < e.startColumn ||
      t.endColumn > e.endColumn
    );
  }
  function zl(e) {
    return e.endRow - e.startRow + 1;
  }
  function Fl(e) {
    return e.endColumn - e.startColumn + 1;
  }
  function Js(e) {
    return e !== "";
  }
  function Ol(e, t) {
    return ((e % t) + t) % t;
  }
  function eu(e) {
    const t = e.trim();
    if (!t || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(t))
      return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
  }
  function tu(e, t) {
    return Math.abs(e - t) <= 1e-9 * Math.max(1, Math.abs(e), Math.abs(t));
  }
  function Bl(e) {
    if (e.length < 2) return null;
    const t = e.map((l) => eu(l));
    if (t.some((l) => l === null)) return null;
    const n = t,
      o = n[1] - n[0];
    for (let l = 2; l < n.length; l += 1) {
      const i = n[l - 1],
        u = n[l];
      if (!tu(u - i, o)) return null;
    }
    return { firstValue: n[0], step: o };
  }
  function Kl(e) {
    if (Object.is(e, -0)) return "0";
    const t = Number(e.toPrecision(15));
    return Object.is(t, -0) ? "0" : String(t);
  }
  function nu(e, t) {
    const n = [];
    for (let o = e.startRow; o <= e.endRow; o += 1) {
      const l = [];
      for (let i = e.startColumn; i <= e.endColumn; i += 1) l.push(t(o, i));
      n.push(l);
    }
    return n;
  }
  function ou(e, t) {
    const n = zl(e),
      o = Fl(e);
    return (l, i) => t[Ol(l - e.startRow, n)]?.[Ol(i - e.startColumn, o)] ?? "";
  }
  function ru(e, t, n) {
    const o = zl(e),
      l = Fl(e),
      i = t.startRow < e.startRow || t.endRow > e.endRow,
      u = t.startColumn < e.startColumn || t.endColumn > e.endColumn;
    if (o === 1 && l >= 2 && u) {
      const c = Bl(n[0] ?? []);
      return c
        ? (w, f) => Kl(c.firstValue + (f - e.startColumn) * c.step)
        : null;
    }
    if (l === 1 && o >= 2 && i) {
      const c = Bl(n.map((w) => w[0] ?? ""));
      return c ? (w, f) => Kl(c.firstValue + (w - e.startRow) * c.step) : null;
    }
    return null;
  }
  function lu(e, t, n) {
    const o = Il(t.rowNumber, n.minRow, n.maxRow),
      l = Il(t.columnNumber, n.minColumn, n.maxColumn),
      i = {
        startRow: Math.min(e.startRow, o),
        endRow: Math.max(e.endRow, o),
        startColumn: Math.min(e.startColumn, l),
        endColumn: Math.max(e.endColumn, l),
      };
    return Vl(e, i) ? i : null;
  }
  function Gl(e, t, n, o) {
    let l = e - 1;
    for (let i = e; i <= n && Js(o(i, t)); i += 1) l = i;
    return l;
  }
  function iu({ sourceRange: e, bounds: t, getCellValue: n }) {
    const o = e.endRow + 1;
    if (o > t.maxRow) return null;
    const l = e.startColumn > t.minColumn ? e.startColumn - 1 : null,
      i = e.endColumn < t.maxColumn ? e.endColumn + 1 : null,
      u = l === null ? null : Gl(o, l, t.maxRow, n),
      c = i === null ? null : Gl(o, i, t.maxRow, n);
    let w = e.endRow;
    return (
      u !== null && (w = Math.max(w, u)),
      c !== null && (w = Math.max(w, c)),
      w > e.endRow
        ? {
            startRow: e.startRow,
            endRow: w,
            startColumn: e.startColumn,
            endColumn: e.endColumn,
          }
        : t.maxRow > e.endRow
          ? {
              startRow: e.startRow,
              endRow: t.maxRow,
              startColumn: e.startColumn,
              endColumn: e.endColumn,
            }
          : null
    );
  }
  function Ul(e, t, n, o) {
    return !!(t && xn(t, n, o) && !xn(e, n, o));
  }
  function au({
    sheetKey: e,
    sourceRange: t,
    previewRange: n,
    getCellValue: o,
    getModelValue: l,
    canEditCell: i,
  }) {
    if (!n || !Vl(t, n)) return [];
    const u = nu(t, o),
      c = ru(t, n, u),
      w = ou(t, u),
      f = c ?? w,
      d = [];
    for (let g = n.startRow; g <= n.endRow; g += 1)
      for (let y = n.startColumn; y <= n.endColumn; y += 1) {
        if (!Ul(t, n, g, y) || !i(g, y)) continue;
        const T = o(g, y),
          D = f(g, y);
        T !== D &&
          d.push({
            sheetKey: e,
            rowNumber: g,
            columnNumber: y,
            modelValue: l(g, y),
            beforeValue: T,
            afterValue: D,
          });
      }
    return d;
  }
  function ql(e) {
    return `${e.sheetKey}:${e.rowNumber}:${e.columnNumber}`;
  }
  function jl(e, t = []) {
    const n = new Map(t.map((l) => [ql(l), l])),
      o = [];
    for (const l of e) {
      const i = ql(l);
      (n.get(i)?.value !== l.value && o.push(l), n.delete(i));
    }
    return (o.push(...n.values()), o);
  }
  function _r(e, t) {
    return (
      (e.hasPendingWorkbookEdits ?? t) ||
      jl(e.pendingEdits, e.savedPendingEdits).length > 0
    );
  }
  const su = new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" });
  function Xl(e) {
    return e.length > 0;
  }
  function Sr(e, t, n = 1, o = e.columnCount) {
    for (let l = n; l <= o; l += 1) if (Xl(e.getCellValue(t, l))) return !0;
    return !1;
  }
  function Rr(e, t, n = 1, o = e.rowCount) {
    for (let l = n; l <= o; l += 1) if (Xl(e.getCellValue(l, t))) return !0;
    return !1;
  }
  function Yl(e, t, n = 1, o = e.columnCount) {
    if (t < 1 || t > e.rowCount || !Sr(e, t, n, o)) return null;
    let l = t,
      i = t;
    for (; l > 1 && Sr(e, l - 1, n, o);) l -= 1;
    for (; i < e.rowCount && Sr(e, i + 1, n, o);) i += 1;
    return { startRow: l, endRow: i };
  }
  function Ql(e, t, n = 1, o = e.rowCount) {
    if (t < 1 || t > e.columnCount || !Rr(e, t, n, o)) return null;
    let l = t,
      i = t;
    for (; l > 1 && Rr(e, l - 1, n, o);) l -= 1;
    for (; i < e.columnCount && Rr(e, i + 1, n, o);) i += 1;
    return { startColumn: l, endColumn: i };
  }
  function uu(e) {
    return Array.from(
      { length: Math.max(0, e.endColumn - e.startColumn + 1) },
      (t, n) => e.startColumn + n,
    );
  }
  function Zl(e) {
    return Array.from(
      { length: Math.max(0, e.endRow - e.startRow) },
      (t, n) => e.startRow + n + 1,
    );
  }
  function Er(e, t) {
    return !e && !t ? 0 : e ? (t ? su.compare(e, t) : -1) : 1;
  }
  function cu(e) {
    return [...new Set(e)].sort(Er);
  }
  function du(e, t, n) {
    return uu(t.range).every((o) => {
      const l = t.includedValuesByColumn[String(o)];
      return l ? l.includes(e.getCellValue(n, o)) : !0;
    });
  }
  function mu(e, t, n, o) {
    const l = e.getCellValue(t, o.columnNumber),
      i = e.getCellValue(n, o.columnNumber),
      u = Er(l, i);
    return u !== 0 ? (o.direction === "asc" ? u : -u) : t - n;
  }
  function lo(e, t) {
    if (!t) return null;
    const n = Math.max(1, Math.min(t.startRow, e.rowCount)),
      o = Math.max(1, Math.min(t.endRow, e.rowCount)),
      l = Math.max(1, Math.min(t.startColumn, e.columnCount)),
      i = Math.max(1, Math.min(t.endColumn, e.columnCount));
    return n >= o || l > i
      ? null
      : { startRow: n, endRow: o, startColumn: l, endColumn: i };
  }
  function Jl(e, t) {
    if (!t) return null;
    const n = lo(e, t);
    return (
      n ||
      (t.startRow === t.endRow
        ? lo(e, {
            startRow: t.startRow,
            endRow: e.rowCount,
            startColumn: t.startColumn,
            endColumn: t.endColumn,
          })
        : null)
    );
  }
  function fu(e, t) {
    if (!t) return null;
    const n = Yl(e, t.rowNumber);
    if (!n) return null;
    const o = Ql(e, t.columnNumber, n.startRow, n.endRow);
    if (!o) return null;
    const l = Yl(e, t.rowNumber, o.startColumn, o.endColumn);
    if (!l) return null;
    const i = Ql(e, t.columnNumber, l.startRow, l.endRow);
    return i
      ? lo(e, {
          startRow: l.startRow,
          endRow: l.endRow,
          startColumn: i.startColumn,
          endColumn: i.endColumn,
        })
      : null;
  }
  function hu(e, t) {
    const n = Jl(e, t);
    return n ? { range: n, sort: null, includedValuesByColumn: {} } : null;
  }
  function gu(e) {
    return e
      ? {
          range: { ...e.range },
          sort: e.sort ? { ...e.sort } : null,
          includedValuesByColumn: {},
        }
      : null;
  }
  function wu(e) {
    return e
      ? { range: { ...e.range }, sort: e.sort ? { ...e.sort } : null }
      : null;
  }
  function bu(e, t, n) {
    return t ? null : hu(e, n);
  }
  function Nr(e, t, n) {
    return e
      ? t === e.range.startRow &&
          n >= e.range.startColumn &&
          n <= e.range.endColumn
      : !1;
  }
  function vu(e, t, n) {
    if (n < t.range.startColumn || n > t.range.endColumn) return [];
    const o = new Map();
    for (const l of Zl(t.range)) {
      const i = e.getCellValue(l, n);
      o.set(i, (o.get(i) ?? 0) + 1);
    }
    return [...o.entries()]
      .sort(([l], [i]) => Er(l, i))
      .map(([l, i]) => ({ value: l, count: i }));
  }
  function ei(e, t) {
    if (!t)
      return {
        visibleRows: Array.from({ length: e.rowCount }, (i, u) => u + 1),
        hiddenRows: [],
      };
    const n = Array.from(
        { length: Math.max(0, t.range.startRow - 1) },
        (i, u) => u + 1,
      ),
      o = Zl(t.range),
      l = o.filter((i) => du(e, t, i));
    (t.sort && l.sort((i, u) => mu(e, i, u, t.sort)),
      n.push(t.range.startRow, ...l));
    for (let i = t.range.endRow + 1; i <= e.rowCount; i += 1) n.push(i);
    return { visibleRows: n, hiddenRows: o.filter((i) => !l.includes(i)) };
  }
  function ti(e, t, n) {
    const o = { ...e.includedValuesByColumn };
    return (
      n ? (o[String(t)] = cu(n)) : delete o[String(t)],
      { ...e, includedValuesByColumn: o }
    );
  }
  function Cu(e, t, n) {
    return n
      ? { ...e, sort: { columnNumber: t, direction: n } }
      : e.sort?.columnNumber !== t
        ? e
        : { ...e, sort: null };
  }
  function pu(e, t) {
    const n = ti(e, t, null);
    return n.sort?.columnNumber === t ? { ...n, sort: null } : n;
  }
  function yu(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function ni(e, t, { global: n = !1 } = {}) {
    const o = t.isRegexp ? e.trim() : yu(e.trim()),
      l = t.wholeWord ? `\\b(?:${o})\\b` : o,
      i = `${n ? "g" : ""}${t.matchCase ? "" : "i"}`;
    return new RegExp(l, i);
  }
  function xu(e, t) {
    return e === "selection" && t ? "selection" : "sheet";
  }
  function _u(e, t) {
    const n = new Map(
      Object.values(e.cells).map((o) => [
        o.key,
        {
          rowNumber: o.rowNumber,
          columnNumber: o.columnNumber,
          value: o.displayValue,
          formula: o.formula ?? null,
          match: {
            sheetKey: e.key,
            rowNumber: o.rowNumber,
            columnNumber: o.columnNumber,
          },
        },
      ]),
    );
    for (const o of t ?? [])
      n.set(Ke(o.rowNumber, o.columnNumber), {
        rowNumber: o.rowNumber,
        columnNumber: o.columnNumber,
        value: o.value,
        formula: null,
        match: {
          sheetKey: e.key,
          rowNumber: o.rowNumber,
          columnNumber: o.columnNumber,
        },
      });
    return [...n.values()];
  }
  function oi(e, t) {
    return e.rowNumber !== t.rowNumber
      ? e.rowNumber - t.rowNumber
      : e.columnNumber - t.columnNumber;
  }
  function Su(e, t, n, o) {
    return t &&
      t.rowNumber >= 1 &&
      t.rowNumber <= e.rowCount &&
      t.columnNumber >= 1 &&
      t.columnNumber <= e.columnCount &&
      (n !== "selection" || xn(o ?? null, t.rowNumber, t.columnNumber))
      ? { rowNumber: t.rowNumber, columnNumber: t.columnNumber }
      : n === "selection" && o
        ? { rowNumber: o.startRow, columnNumber: o.startColumn - 1 }
        : { rowNumber: 1, columnNumber: 0 };
  }
  function ri(e, t, n, o = {}) {
    const l = t.trim();
    if (!l) return null;
    const i = ni(l, n),
      u = xu(o.scope, !!o.selectionRange),
      c = o.includeFormulaMatches !== !1,
      w = [],
      f = [];
    for (const g of _u(e, o.pendingEdits))
      if (
        !(
          u === "selection" &&
          !xn(o.selectionRange ?? null, g.rowNumber, g.columnNumber)
        ) &&
        !(o.editableOnly && g.formula)
      ) {
        if (i.test(g.value)) {
          w.push(g);
          continue;
        }
        c && i.test(g.formula ?? "") && f.push(g);
      }
    const d = w.length > 0 ? w : f;
    return d.length === 0
      ? null
      : (d.sort((g, y) => oi(g, y)), { effectiveScope: u, matches: d });
  }
  function li(e, t, n, o, l, i = {}) {
    const u = ri(e, n, l, i);
    if (!u) return null;
    const { effectiveScope: c, matches: w } = u,
      f = Su(e, t, c, i.selectionRange);
    return w.find((d) => oi(d, f) > 0)?.match ?? w[0].match;
  }
  function Ru(e, t, n, o, l) {
    return e.replace(ni(t, o, { global: l === "all" }), n);
  }
  function ii(e, t, n, o, l) {
    const i = Ru(e.value, t, n, o, l);
    return i === e.value
      ? null
      : {
          rowNumber: e.rowNumber,
          columnNumber: e.columnNumber,
          beforeValue: e.value,
          afterValue: i,
        };
  }
  function Eu(e, t, n) {
    const o = new Map(
      t.map((l) => [Ke(l.rowNumber, l.columnNumber), { ...l }]),
    );
    for (const l of n) {
      const i = Ke(l.rowNumber, l.columnNumber),
        u = e.cells[i]?.displayValue ?? "";
      if (l.afterValue === u) {
        o.delete(i);
        continue;
      }
      o.set(i, {
        rowNumber: l.rowNumber,
        columnNumber: l.columnNumber,
        value: l.afterValue,
      });
    }
    return [...o.values()];
  }
  function Nu(
    e,
    t,
    {
      query: n,
      replacement: o,
      options: l,
      scope: i,
      selectionRange: u,
      pendingEdits: c,
      mode: w,
    },
  ) {
    try {
      const f = ri(e, n, l, {
        pendingEdits: c,
        scope: i,
        selectionRange: u,
        includeFormulaMatches: !1,
        editableOnly: !0,
      });
      if (!f) return { status: "no-match" };
      if (w === "all") {
        const M = f.matches
          .map((L) => ii(L, n, o, l, "all"))
          .filter((L) => !!L);
        return M.length === 0
          ? { status: "no-change" }
          : {
              status: "replaced",
              changes: M,
              replacedCellCount: M.length,
              match: f.matches[0].match,
            };
      }
      const d =
          t &&
          f.matches.find(
            (M) =>
              M.rowNumber === t.rowNumber && M.columnNumber === t.columnNumber,
          ),
        g =
          d?.match ??
          li(e, t, n, "next", l, {
            pendingEdits: c,
            scope: i,
            selectionRange: u,
            includeFormulaMatches: !1,
            editableOnly: !0,
          }),
        y =
          d ??
          f.matches.find(
            (M) =>
              M.match.sheetKey === g?.sheetKey &&
              M.rowNumber === g?.rowNumber &&
              M.columnNumber === g?.columnNumber,
          );
      if (!y) return { status: "no-match" };
      const T = ii(y, n, o, l, "single");
      if (!T) return { status: "no-change", match: y.match };
      const D = li(
        e,
        { rowNumber: y.rowNumber, columnNumber: y.columnNumber },
        n,
        "next",
        l,
        {
          pendingEdits: Eu(e, c ?? [], [T]),
          scope: i,
          selectionRange: u,
          includeFormulaMatches: !1,
          editableOnly: !0,
        },
      );
      return {
        status: "replaced",
        changes: [T],
        replacedCellCount: 1,
        match: y.match,
        nextMatch: D,
      };
    } catch {
      return { status: "invalid-pattern" };
    }
  }
  function io(e) {
    return !!e && typeof e == "object";
  }
  function $u() {
    return { type: "ready" };
  }
  function Mu(e) {
    if (!io(e) || e.view !== "editor" || typeof e.type != "string") return !1;
    switch (e.type) {
      case "session:status":
        return (
          io(e.status) &&
          (e.status.kind === "loading" || e.status.kind === "error") &&
          typeof e.status.message == "string"
        );
      case "session:init":
      case "session:update":
        return io(e.payload) && io(e.options);
      case "session:patch":
        return Array.isArray(e.patches);
      default:
        return !1;
    }
  }
  function ku() {
    const e = globalThis.acquireVsCodeApi;
    return typeof e == "function" ? e() : { postMessage: () => {} };
  }
  function $r(e) {
    return e.filter(Boolean).join(" ");
  }
  function Ut(e) {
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
  function ai(e, t) {
    const n = Object.keys(e),
      o = Object.keys(t);
    return n.length !== o.length ? !1 : n.every((l) => e[l] === t[l]);
  }
  function Mr(e) {
    return Math.ceil(e?.getBoundingClientRect().width ?? 0);
  }
  function Tu(e) {
    if (globalThis.navigator?.userAgent?.includes("jsdom")) return e;
    try {
      return ys(Cs(document.body));
    } catch {
      return e;
    }
  }
  function si(e, { itemSelector: t, maxWidth: n }) {
    if (!e) return {};
    const o = {};
    for (const l of e.querySelectorAll(t)) {
      const i = l.dataset.sheetKey;
      i && (o[i] = Math.min(n, Mr(l)));
    }
    return o;
  }
  function Lu(e) {
    return {
      isReadOnly: !e.canEdit,
      canRequestSave: e.canEdit && e.hasPendingEdits,
      canUndo: e.canEdit && e.canUndoStructuralEdits,
      canRedo: e.canEdit && e.canRedoStructuralEdits,
    };
  }
  function Pu(e, t, n, o = {}) {
    const l = e.trim();
    if (l.length === 0) return null;
    const i =
      o.scope === "selection" && o.selectionRange ? "selection" : "sheet";
    return {
      type: "search",
      query: l,
      direction: t,
      options: n,
      scope: i,
      ...(i === "selection" ? { selectionRange: o.selectionRange } : {}),
    };
  }
  function Hu(e) {
    const t = e.trim();
    return t.length === 0 ? null : { type: "gotoCell", reference: t };
  }
  function Du(e) {
    return { type: "setSheet", sheetKey: e };
  }
  function Au({ canEdit: e, sheetCount: t }) {
    return { canAddSheet: e, canRenameSheet: e, canDeleteSheet: e && t > 1 };
  }
  function Wu() {
    return { type: "addSheet" };
  }
  function Iu(e) {
    return { type: "renameSheet", sheetKey: e };
  }
  function Vu(e) {
    return { type: "deleteSheet", sheetKey: e };
  }
  const zu = 480,
    Fu = 960;
  function kr(e) {
    return Array.from({ length: Math.max(0, e) }, (t, n) => n + 1);
  }
  function Mt(e, t) {
    if (e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
    return !0;
  }
  function Ou({
    sourceRowCount: e,
    visibleRows: t,
    hiddenRows: n,
    totalDisplayRowCount: o,
  }) {
    const l = [...t];
    let i = e + 1;
    for (; l.length < o;) (l.push(i), (i += 1));
    return {
      kind: "filtered",
      actualRowNumbers: l,
      actualToDisplayRowNumbers: Object.fromEntries(
        l.map((u, c) => [String(u), c + 1]),
      ),
      hiddenActualRowNumbers: [...n],
    };
  }
  function Bu(e) {
    return {
      kind: "dense",
      totalActualRowCount: e,
      hiddenActualRowNumbers: [],
    };
  }
  function ui(e, t) {
    const n = Object.fromEntries(
      Object.entries(t ?? {}).flatMap(([o, l]) => {
        const i = e[o];
        return Number.isInteger(i) ? [[String(i), l]] : [];
      }),
    );
    return Object.keys(n).length > 0 ? n : void 0;
  }
  function Ku(e, t) {
    return e.kind === "dense"
      ? t >= 1 && t <= e.totalActualRowCount
        ? t
        : null
      : (e.actualRowNumbers[t - 1] ?? null);
  }
  function ci(e, t) {
    return t.map((n) => Ku(e, n)).filter((n) => n !== null);
  }
  function Gu(e, t) {
    return (
      e.actualColumnCount === t.actualColumnCount &&
      e.totalColumnCount === t.totalColumnCount &&
      e.actualColumnsWidth === t.actualColumnsWidth &&
      e.totalWidth === t.totalWidth &&
      e.fallbackPixelWidth === t.fallbackPixelWidth &&
      Mt(e.pixelWidths, t.pixelWidths)
    );
  }
  function Uu(e, t) {
    return e.kind !== t.kind
      ? !1
      : e.kind === "dense" && t.kind === "dense"
        ? e.totalActualRowCount === t.totalActualRowCount
        : e.kind !== "filtered" || t.kind !== "filtered"
          ? !1
          : Mt(e.actualRowNumbers, t.actualRowNumbers) &&
            Mt(e.hiddenActualRowNumbers, t.hiddenActualRowNumbers);
  }
  function qu(e, t) {
    return (
      e.totalRowCount === t.totalRowCount &&
      e.totalHeight === t.totalHeight &&
      e.fallbackPixelHeight === t.fallbackPixelHeight &&
      Mt(e.overriddenRowNumbers, t.overriddenRowNumbers) &&
      e.overriddenRowNumbers.every(
        (n) =>
          e.overriddenPixelHeights[String(n)] ===
          t.overriddenPixelHeights[String(n)],
      )
    );
  }
  function di(e = {}) {
    return {
      scrollTop: Math.max(0, e.scrollTop ?? 0),
      scrollLeft: Math.max(0, e.scrollLeft ?? 0),
      viewportHeight: Math.max(0, e.viewportHeight ?? zu),
      viewportWidth: Math.max(0, e.viewportWidth ?? Fu),
    };
  }
  function ju(e, t) {
    return {
      scrollTop: Math.max(0, t.scrollTop ?? e.scrollTop),
      scrollLeft: Math.max(0, t.scrollLeft ?? e.scrollLeft),
      viewportHeight: Math.max(0, t.viewportHeight ?? e.viewportHeight),
      viewportWidth: Math.max(0, t.viewportWidth ?? e.viewportWidth),
    };
  }
  function Xu(e, t) {
    const n = di(t),
      o = e.headerHeight ?? Nt,
      l = e.visibleRows,
      i = e.hiddenRows ?? [],
      u = l !== void 0 || i.length > 0,
      c = Tl({
        rowCount: u ? (l?.length ?? e.rowCount) : e.rowCount,
        rowHeights:
          u && l
            ? ui(
                Object.fromEntries(l.map((ne, fe) => [String(ne), fe + 1])),
                e.rowHeights,
              )
            : e.rowHeights,
      }),
      w = Ws({
        columnCount: e.columnCount,
        columnWidths: e.columnWidths,
        maximumDigitWidth: e.maximumDigitWidth,
      }),
      f = Vs({
        headerHeight: o,
        rowCount: u ? (l?.length ?? e.rowCount) : e.rowCount,
        columnCount: e.columnCount,
        rowHeaderLabelCount:
          e.rowHeaderLabelCount ?? Math.max(e.rowCount + br, 1),
        viewportHeight: n.viewportHeight,
        viewportWidth: n.viewportWidth,
        rowLayout: c,
        columnLayout: w,
      }),
      d = u
        ? Ou({
            sourceRowCount: e.rowCount,
            visibleRows: l ?? kr(e.rowCount),
            hiddenRows: i,
            totalDisplayRowCount: f.rowCount,
          })
        : null,
      g = d ?? Bu(f.rowCount),
      y = Cr(
        d
          ? Tl({
              rowCount: d.actualRowNumbers.length,
              rowHeights: ui(d.actualToDisplayRowNumbers, e.rowHeights),
            })
          : c,
        f.rowCount,
      ),
      T = Is(w, f.columnCount),
      D = zs({
        rowCount:
          g.kind === "filtered"
            ? Math.min(g.actualRowNumbers.length, e.rowCount)
            : e.rowCount,
        columnCount: e.columnCount,
        freezePane: e.freezePane,
      }),
      M = Fs({
        headerHeight: o,
        frozenRowCount: D.rowCount,
        frozenColumnCount: D.columnCount,
        viewportHeight: n.viewportHeight,
        viewportWidth: n.viewportWidth,
        rowHeaderWidth: f.rowHeaderWidth,
        rowLayout: y,
        columnLayout: w,
      }),
      L = Ks({
        headerHeight: o,
        rowCount: f.rowCount,
        rowLayout: y,
        columnLayout: T,
        rowHeaderWidth: f.rowHeaderWidth,
      }),
      A = {
        ...n,
        scrollTop: Hl(n.scrollTop, Math.max(0, L.height - n.viewportHeight)),
        scrollLeft: Hl(n.scrollLeft, Math.max(0, L.width - n.viewportWidth)),
      },
      X = Os({
        headerHeight: o,
        rowLayout: y,
        totalRows: f.rowCount,
        frozenRowCount: D.rowCount,
        scrollTop: A.scrollTop,
        viewportHeight: A.viewportHeight,
      }),
      q = Bs({
        columnLayout: T,
        frozenColumnCount: D.columnCount,
        scrollLeft: A.scrollLeft,
        viewportWidth: A.viewportWidth,
        rowHeaderWidth: f.rowHeaderWidth,
      });
    return {
      viewport: A,
      headerHeight: o,
      rowLayout: y,
      columnLayout: T,
      rowState: g,
      rowHeaderWidth: f.rowHeaderWidth,
      contentWidth: L.width,
      contentHeight: L.height,
      stickyTopHeight: o + oo(y, D.rowCount),
      stickyLeftWidth: f.rowHeaderWidth + pr(T, D.columnCount),
      frozenRowCount: D.rowCount,
      frozenColumnCount: D.columnCount,
      visibleFrozenRowCount: M.rowCount,
      visibleFrozenColumnCount: M.columnCount,
      displayRowCount: f.rowCount,
      displayColumnCount: f.columnCount,
      window: {
        rowNumbers: ci(g, X.rowNumbers),
        columnNumbers: q.columnNumbers,
        frozenRowNumbers: ci(g, kr(M.rowCount)),
        frozenColumnNumbers: kr(M.columnCount),
        topSpacerHeight: X.topSpacerHeight,
        bottomSpacerHeight: X.bottomSpacerHeight,
        leadingSpacerWidth: q.leadingSpacerWidth,
        trailingSpacerWidth: q.trailingSpacerWidth,
      },
    };
  }
  function Yu(e, t) {
    return (
      e.headerHeight === t.headerHeight &&
      e.rowHeaderWidth === t.rowHeaderWidth &&
      e.contentWidth === t.contentWidth &&
      e.contentHeight === t.contentHeight &&
      e.stickyTopHeight === t.stickyTopHeight &&
      e.stickyLeftWidth === t.stickyLeftWidth &&
      e.frozenRowCount === t.frozenRowCount &&
      e.frozenColumnCount === t.frozenColumnCount &&
      e.visibleFrozenRowCount === t.visibleFrozenRowCount &&
      e.visibleFrozenColumnCount === t.visibleFrozenColumnCount &&
      e.displayRowCount === t.displayRowCount &&
      e.displayColumnCount === t.displayColumnCount &&
      e.viewport.viewportHeight === t.viewport.viewportHeight &&
      e.viewport.viewportWidth === t.viewport.viewportWidth &&
      Uu(e.rowState, t.rowState) &&
      qu(e.rowLayout, t.rowLayout) &&
      Gu(e.columnLayout, t.columnLayout) &&
      Mt(e.window.rowNumbers, t.window.rowNumbers) &&
      Mt(e.window.columnNumbers, t.window.columnNumbers) &&
      Mt(e.window.frozenRowNumbers, t.window.frozenRowNumbers) &&
      Mt(e.window.frozenColumnNumbers, t.window.frozenColumnNumbers) &&
      e.window.topSpacerHeight === t.window.topSpacerHeight &&
      e.window.bottomSpacerHeight === t.window.bottomSpacerHeight &&
      e.window.leadingSpacerWidth === t.window.leadingSpacerWidth &&
      e.window.trailingSpacerWidth === t.window.trailingSpacerWidth
    );
  }
  function Qu(e, t) {
    return e && Yu(e, t) ? e : t;
  }
  function ao(e, t) {
    return e.rowState.kind === "dense"
      ? t >= 1 && t <= e.rowState.totalActualRowCount
        ? t
        : null
      : (e.rowState.actualToDisplayRowNumbers[String(t)] ?? null);
  }
  function Zu(e) {
    return e.rowState.kind === "dense"
      ? e.rowState.totalActualRowCount
      : (e.rowState.actualRowNumbers[e.rowState.actualRowNumbers.length - 1] ??
          1);
  }
  function so(e, t) {
    const n = ao(e, t);
    return n === null ? null : Ll(e.rowLayout, n);
  }
  function uo(e, t) {
    const n = ao(e, t);
    return n === null ? null : no(e.rowLayout, n);
  }
  function Ju(e, t) {
    return !!(e && t >= e.startColumn && t <= e.endColumn);
  }
  function ec(e, t) {
    return !!(e && t >= e.startRow && t <= e.endRow);
  }
  function tc({
    metrics: e,
    columnLabels: t,
    selectedRowNumber: n,
    selectedColumnNumber: o,
    selectionRange: l,
    pendingRowNumbers: i,
    pendingColumnNumbers: u,
  }) {
    const c = (f, d) => ({
        key: `${d ? "frozen" : "scroll"}:column:${f}`,
        columnNumber: f,
        label: t[f - 1] ?? Bt(f),
        left: e.rowHeaderWidth + yn(e.columnLayout, f),
        width: $t(e.columnLayout, f),
        isFrozen: d,
        isActive: Ju(l, f) || o === f,
        isPending: u?.has(f) ?? !1,
      }),
      w = (f, d) => ({
        key: `${d ? "frozen" : "scroll"}:row:${f}`,
        rowNumber: f,
        top: e.headerHeight + (so(e, f) ?? 0),
        height: uo(e, f) ?? 0,
        isFrozen: d,
        isActive: ec(l, f) || n === f,
        isPending: i?.has(f) ?? !1,
      });
    return {
      headerHeight: e.headerHeight,
      rowHeaderWidth: e.rowHeaderWidth,
      frozenColumnHeaders: e.window.frozenColumnNumbers.map((f) => c(f, !0)),
      scrollableColumnHeaders: e.window.columnNumbers.map((f) => c(f, !1)),
      frozenRowHeaders: e.window.frozenRowNumbers.map((f) => w(f, !0)),
      scrollableRowHeaders: e.window.rowNumbers.map((f) => w(f, !1)),
    };
  }
  function co(e, t) {
    return {
      rowNumber: Math.max(1, Math.trunc(e)),
      columnNumber: Math.max(1, Math.trunc(t ?? 1)),
    };
  }
  function mo(e, t) {
    return {
      rowNumber: Math.max(1, Math.trunc(t ?? 1)),
      columnNumber: Math.max(1, Math.trunc(e)),
    };
  }
  const nc = 14;
  function oc(e) {
    return e
      ? e.wrapText || e.shrinkToFit
        ? !1
        : e.horizontal === void 0 ||
          e.horizontal === "general" ||
          e.horizontal === "left"
      : !0;
  }
  function rc(e) {
    return e
      ? e.blocksOverflow === !0 || e.value.length > 0 || !!e.formula
      : !1;
  }
  function lc({
    value: e,
    alignment: t,
    baseColumnWidth: n,
    visibleColumnNumbers: o,
    visibleColumnIndex: l,
    getColumnWidth: i,
    getTrailingCellState: u,
  }) {
    const c = Math.max(n - nc, 0);
    if (!e || !oc(t)) return { contentWidthPx: c, spillsIntoNextCells: !1 };
    if (!Number.isInteger(l) || l < 0 || l >= o.length)
      return { contentWidthPx: c, spillsIntoNextCells: !1 };
    let w = c,
      f = !1;
    for (let d = l + 1; d < o.length; d += 1) {
      const g = o[d],
        y = o[d - 1];
      if (g === void 0 || y === void 0 || g !== y + 1 || rc(u(g))) break;
      ((w += i(g)), (f = !0));
    }
    return { contentWidthPx: w, spillsIntoNextCells: f };
  }
  const ic = [
    "horizontal",
    "vertical",
    "textRotation",
    "wrapText",
    "shrinkToFit",
    "indent",
    "relativeIndent",
    "justifyLastLine",
    "readingOrder",
  ];
  function ac(...e) {
    const t = {},
      n = t;
    for (const o of e)
      if (o)
        for (const l of ic) {
          const i = o[l];
          i !== void 0 && (n[l] = i);
        }
    return Object.keys(t).length > 0 ? t : null;
  }
  function mi(e) {
    switch (e?.horizontal) {
      case "center":
      case "centerContinuous":
        return "center";
      case "right":
        return "right";
      default:
        return "left";
    }
  }
  function sc(e) {
    switch (mi(e)) {
      case "center":
        return "center";
      case "right":
        return "flex-end";
      default:
        return "flex-start";
    }
  }
  function uc(e) {
    return mi(e);
  }
  function cc(e) {
    return {
      justifyContent: sc(e),
      alignItems:
        e?.vertical === "center"
          ? "center"
          : e?.vertical === "bottom"
            ? "flex-end"
            : "flex-start",
      textAlign: uc(e),
      height: "100%",
      maxHeight: "100%",
    };
  }
  function dc(e) {
    switch (e?.horizontal) {
      case "left":
        return "left";
      case "center":
      case "centerContinuous":
        return "center";
      case "right":
        return "right";
      default:
        return;
    }
  }
  function mc(e) {
    switch (e?.vertical) {
      case "top":
        return "top";
      case "center":
        return "center";
      case "bottom":
        return "bottom";
      default:
        return;
    }
  }
  function fc(e) {
    const t = cc(e);
    return {
      "justify-content": t.justifyContent,
      "align-items": t.alignItems,
      "text-align": t.textAlign,
      height: t.height,
      "max-height": t.maxHeight,
    };
  }
  function hc(e) {
    return !!(e && (e.startRow !== e.endRow || e.startColumn !== e.endColumn));
  }
  function fi(e, t, n) {
    const o = Ke(t, n);
    return ac(
      e.columnAlignments?.[String(n)] ?? null,
      e.rowAlignments?.[String(t)] ?? null,
      e.cellAlignments?.[o] ?? null,
    );
  }
  function gc({ activeSheet: e, selection: t }) {
    if (!e || !t) return {};
    const n = fi(e, t.rowNumber, t.columnNumber),
      o = dc(n),
      l = mc(n);
    return { ...(o ? { horizontal: o } : {}), ...(l ? { vertical: l } : {}) };
  }
  function wc({ activeSheet: e, selection: t, selectionRange: n }) {
    if (!e || !t) return null;
    if (!hc(n))
      return {
        target: "cell",
        selection: {
          startRow: t.rowNumber,
          endRow: t.rowNumber,
          startColumn: t.columnNumber,
          endColumn: t.columnNumber,
        },
      };
    const o = n.startColumn === 1 && n.endColumn === e.columnCount,
      l = n.startRow === 1 && n.endRow === e.rowCount;
    return o !== l
      ? { target: o ? "row" : "column", selection: n }
      : { target: "range", selection: n };
  }
  const bc = 6,
    vc = 13 * 1.25;
  function Cc(e, t) {
    return (
      e.key === t.key &&
      e.rowNumber === t.rowNumber &&
      e.columnNumber === t.columnNumber &&
      e.top === t.top &&
      e.left === t.left &&
      e.width === t.width &&
      e.height === t.height &&
      e.displayValue === t.displayValue &&
      e.formula === t.formula &&
      e.comment?.text === t.comment?.text &&
      e.comment?.author === t.comment?.author &&
      e.alignment === t.alignment &&
      e.contentMaxHeightPx === t.contentMaxHeightPx &&
      e.visibleLineCount === t.visibleLineCount &&
      e.spillsIntoNextCells === t.spillsIntoNextCells &&
      e.displayMaxWidthPx === t.displayMaxWidthPx &&
      e.isPending === t.isPending &&
      e.isSelected === t.isSelected &&
      e.isFilterHeader === t.isFilterHeader &&
      e.isColumnFilterActive === t.isColumnFilterActive &&
      e.layer === t.layer
    );
  }
  function fo(e, t) {
    if (!e || e.length === 0) return [...t];
    if (t.length === 0) return [];
    const n = new Map(e.map((l) => [l.key, l])),
      o = t.map((l) => {
        const i = n.get(l.key);
        return i && Cc(i, l) ? i : l;
      });
    return e.length === o.length && o.every((l, i) => l === e[i]) ? e : o;
  }
  function hi(e, t, n, o) {
    return o.find(
      (l) => l.sheetKey === e && l.rowNumber === t && l.columnNumber === n,
    )?.value;
  }
  function pc(e) {
    const t = Math.max(18, e - bc);
    return {
      contentMaxHeightPx: t,
      visibleLineCount: Math.max(1, Math.floor(t / vc)),
    };
  }
  function yc(e, t) {
    if (e.length === 0) return [...t];
    const n = new Set(),
      o = [];
    for (const l of [...e, ...t]) n.has(l) || (n.add(l), o.push(l));
    return o;
  }
  function ho({
    layer: e,
    rowNumber: t,
    columnNumber: n,
    visibleColumnNumbers: o,
    visibleColumnIndex: l,
    metrics: i,
    activeSheet: u,
    pendingEdits: c,
    pendingMarkerKeys: w,
    selection: f,
    filterState: d,
  }) {
    const g = u.cells[Ke(t, n)],
      y = hi(u.key, t, n, c),
      T = y ?? g?.displayValue ?? "",
      D = y !== void 0 ? null : (g?.formula ?? null),
      M = g?.comment ?? null,
      L = fi(u, t, n),
      A = $t(i.columnLayout, n),
      X = uo(i, t) ?? i.rowLayout.fallbackPixelHeight,
      q = Nr(d, t, n),
      ne =
        !!d?.includedValuesByColumn[String(n)] || d?.sort?.columnNumber === n,
      fe = lc({
        value: T,
        alignment: L,
        baseColumnWidth: A,
        visibleColumnNumbers: o,
        visibleColumnIndex: l,
        getColumnWidth: (W) => $t(i.columnLayout, W),
        getTrailingCellState: (W) => {
          const Y = u.cells[Ke(t, W)],
            G = hi(u.key, t, W, c);
          return {
            value: G ?? Y?.displayValue ?? "",
            formula: G !== void 0 ? null : (Y?.formula ?? null),
            blocksOverflow: Nr(d, t, W),
          };
        },
      }),
      { contentMaxHeightPx: O, visibleLineCount: ae } = pc(X);
    return {
      key: `${e}:${t}:${n}`,
      rowNumber: t,
      columnNumber: n,
      top: i.headerHeight + (so(i, t) ?? 0),
      left: i.rowHeaderWidth + yn(i.columnLayout, n),
      width: A,
      height: X,
      displayValue: T,
      formula: D,
      comment: M,
      alignment: L,
      contentMaxHeightPx: O,
      visibleLineCount: ae,
      spillsIntoNextCells: fe.spillsIntoNextCells,
      displayMaxWidthPx: fe.spillsIntoNextCells ? fe.contentWidthPx : null,
      isPending: w ? w.has(Ke(t, n)) : y !== void 0,
      isSelected: f?.rowNumber === t && f?.columnNumber === n,
      isFilterHeader: q,
      isColumnFilterActive: ne,
      layer: e,
    };
  }
  function xc({
    metrics: e,
    activeSheet: t,
    pendingEdits: n,
    pendingMarkerKeys: o,
    selection: l,
    filterState: i,
  }) {
    const u = [],
      c = [],
      w = [],
      f = [],
      d = yc(e.window.frozenColumnNumbers, e.window.columnNumbers);
    for (const g of e.window.rowNumbers) {
      for (let y = 0; y < e.window.columnNumbers.length; y += 1) {
        const T = e.window.columnNumbers[y];
        T !== void 0 &&
          u.push(
            ho({
              layer: "body",
              rowNumber: g,
              columnNumber: T,
              visibleColumnNumbers: e.window.columnNumbers,
              visibleColumnIndex: y,
              metrics: e,
              activeSheet: t,
              pendingEdits: n,
              pendingMarkerKeys: o,
              selection: l,
              filterState: i ?? null,
            }),
          );
      }
      for (let y = 0; y < e.window.frozenColumnNumbers.length; y += 1) {
        const T = e.window.frozenColumnNumbers[y];
        T !== void 0 &&
          w.push(
            ho({
              layer: "left",
              rowNumber: g,
              columnNumber: T,
              visibleColumnNumbers: d,
              visibleColumnIndex: y,
              metrics: e,
              activeSheet: t,
              pendingEdits: n,
              pendingMarkerKeys: o,
              selection: l,
              filterState: i ?? null,
            }),
          );
      }
    }
    for (const g of e.window.frozenRowNumbers) {
      for (let y = 0; y < e.window.columnNumbers.length; y += 1) {
        const T = e.window.columnNumbers[y];
        T !== void 0 &&
          c.push(
            ho({
              layer: "top",
              rowNumber: g,
              columnNumber: T,
              visibleColumnNumbers: e.window.columnNumbers,
              visibleColumnIndex: y,
              metrics: e,
              activeSheet: t,
              pendingEdits: n,
              pendingMarkerKeys: o,
              selection: l,
              filterState: i ?? null,
            }),
          );
      }
      for (let y = 0; y < e.window.frozenColumnNumbers.length; y += 1) {
        const T = e.window.frozenColumnNumbers[y];
        T !== void 0 &&
          f.push(
            ho({
              layer: "corner",
              rowNumber: g,
              columnNumber: T,
              visibleColumnNumbers: d,
              visibleColumnIndex: y,
              metrics: e,
              activeSheet: t,
              pendingEdits: n,
              pendingMarkerKeys: o,
              selection: l,
              filterState: i ?? null,
            }),
          );
      }
    }
    return { body: u, top: c, left: w, corner: f };
  }
  function _c(e, t) {
    if (!e) return t;
    const n = fo(e.body, t.body),
      o = fo(e.top, t.top),
      l = fo(e.left, t.left),
      i = fo(e.corner, t.corner);
    return n === e.body && o === e.top && l === e.left && i === e.corner
      ? e
      : { body: n, top: o, left: l, corner: i };
  }
  function Sc(e, t) {
    return Number.isInteger(e) && Number.isInteger(t) && e >= 1 && t >= 1;
  }
  function qt(e, t, n, o) {
    return (
      e.find(
        (l) => l.sheetKey === t && l.rowNumber === n && l.columnNumber === o,
      )?.value ?? null
    );
  }
  function Tr({
    activeSheet: e,
    rowNumber: t,
    columnNumber: n,
    canEdit: o,
    pendingEdits: l,
  }) {
    if (!o || !Sc(t, n)) return null;
    const i = Ke(t, n),
      u = e.cells[i];
    if (u?.formula) return null;
    const c = u?.displayValue ?? "",
      w = qt(l, e.key, t, n) ?? c;
    return {
      sheetKey: e.key,
      rowNumber: t,
      columnNumber: n,
      modelValue: c,
      draftValue: w,
    };
  }
  function Rc({ editingCell: e, sheetKey: t, rowNumber: n, columnNumber: o }) {
    return !!(
      e &&
      t === e.sheetKey &&
      e.rowNumber === n &&
      e.columnNumber === o
    );
  }
  function Ec({
    activeSheetKey: e,
    selection: t,
    editingCell: n,
    pendingEdits: o,
  }) {
    if (!t) return "";
    if (
      n &&
      e === n.sheetKey &&
      n.rowNumber === t.rowNumber &&
      n.columnNumber === t.columnNumber
    )
      return n.draftValue;
    if (e) {
      const l = qt(o, e, t.rowNumber, t.columnNumber);
      if (l !== null) return l;
    }
    return t.value;
  }
  function Nc() {
    return {
      workbook: {
        title: null,
        sheets: [],
        activeSheet: null,
        canEdit: !1,
        hasPendingEdits: !1,
        canUndoStructuralEdits: !1,
        canRedoStructuralEdits: !1,
      },
    };
  }
  function $c() {
    return {
      selection: null,
      editingDrafts: {
        pendingEdits: [],
        clearRequested: !1,
        preservePendingHistory: !1,
        resetPendingHistory: !1,
      },
      viewport: { reuseActiveSheetData: !1, useModelSelection: !1 },
      panel: { silent: !1, statusMessage: null, perfTraceId: null },
    };
  }
  function Mc(e) {
    return {
      workbook: {
        title: e.title,
        sheets: e.sheets,
        activeSheet: e.activeSheet,
        ...(e.format ? { format: e.format } : {}),
        canEdit: e.canEdit,
        hasPendingEdits: e.hasPendingEdits,
        canUndoStructuralEdits: e.canUndoStructuralEdits,
        canRedoStructuralEdits: e.canRedoStructuralEdits,
      },
    };
  }
  function kc(e, t, n, o) {
    return {
      selection: o || n.useModelSelection ? t.selection : e.ui.selection,
      editingDrafts: {
        pendingEdits:
          n.replacePendingEdits ??
          (n.clearPendingEdits ? [] : e.ui.editingDrafts.pendingEdits),
        savedPendingEdits: n.savedPendingEdits,
        hasPendingWorkbookEdits: n.hasPendingWorkbookEdits,
        clearRequested: n.clearPendingEdits,
        preservePendingHistory: n.preservePendingHistory,
        resetPendingHistory: n.resetPendingHistory,
      },
      viewport: {
        reuseActiveSheetData: n.reuseActiveSheetData,
        useModelSelection: n.useModelSelection,
      },
      panel: {
        silent: n.silent,
        statusMessage: null,
        perfTraceId: n.perfTraceId,
      },
    };
  }
  function Lr(e, t, n) {
    if (!n) return t ? { ...t } : e ? { ...e } : void 0;
    const o = { ...(e ?? {}) };
    for (const l of n) {
      if (t && Object.hasOwn(t, l)) {
        const i = t[l];
        if (i) {
          o[l] = i;
          continue;
        }
      }
      delete o[l];
    }
    return o;
  }
  function Tc(e, t) {
    const n = { ...e, ...t };
    return (
      (t.cellAlignmentDirtyKeys !== void 0 || t.cellAlignments !== void 0) &&
        (n.cellAlignments = Lr(
          e.cellAlignments,
          t.cellAlignments,
          t.cellAlignmentDirtyKeys,
        )),
      (t.rowAlignmentDirtyKeys !== void 0 || t.rowAlignments !== void 0) &&
        (n.rowAlignments = Lr(
          e.rowAlignments,
          t.rowAlignments,
          t.rowAlignmentDirtyKeys,
        )),
      (t.columnAlignmentDirtyKeys !== void 0 ||
        t.columnAlignments !== void 0) &&
        (n.columnAlignments = Lr(
          e.columnAlignments,
          t.columnAlignments,
          t.columnAlignmentDirtyKeys,
        )),
      n
    );
  }
  function Lc(e, t) {
    switch (t.kind) {
      case "document:workbook":
        return {
          ...e,
          document: {
            workbook: {
              ...e.document.workbook,
              ...(t.title !== void 0 ? { title: t.title } : null),
              ...(t.sheets !== void 0 ? { sheets: t.sheets } : null),
              ...(t.format ? { format: t.format } : null),
              ...(t.canEdit !== void 0 ? { canEdit: t.canEdit } : null),
              ...(t.hasPendingEdits !== void 0
                ? { hasPendingEdits: t.hasPendingEdits }
                : null),
              ...(t.canUndoStructuralEdits !== void 0
                ? { canUndoStructuralEdits: t.canUndoStructuralEdits }
                : null),
              ...(t.canRedoStructuralEdits !== void 0
                ? { canRedoStructuralEdits: t.canRedoStructuralEdits }
                : null),
            },
          },
        };
      case "document:activeSheet":
        return {
          ...e,
          document: {
            workbook: {
              ...e.document.workbook,
              activeSheet:
                t.activeSheet &&
                e.document.workbook.activeSheet &&
                e.document.workbook.activeSheet.key === t.activeSheet.key
                  ? Tc(e.document.workbook.activeSheet, t.activeSheet)
                  : t.activeSheet,
            },
          },
        };
      case "ui:selection":
        return { ...e, ui: { ...e.ui, selection: t.selection } };
      case "ui:editingDrafts":
        return {
          ...e,
          ui: {
            ...e.ui,
            editingDrafts: {
              pendingEdits:
                t.pendingEdits ??
                (t.clearPendingEdits ? [] : e.ui.editingDrafts.pendingEdits),
              savedPendingEdits:
                t.savedPendingEdits ??
                (t.clearPendingEdits
                  ? []
                  : e.ui.editingDrafts.savedPendingEdits),
              hasPendingWorkbookEdits:
                t.hasPendingWorkbookEdits ??
                e.ui.editingDrafts.hasPendingWorkbookEdits,
              clearRequested:
                t.clearPendingEdits ?? e.ui.editingDrafts.clearRequested,
              preservePendingHistory:
                t.preservePendingHistory ??
                e.ui.editingDrafts.preservePendingHistory,
              resetPendingHistory:
                t.resetPendingHistory ?? e.ui.editingDrafts.resetPendingHistory,
            },
          },
        };
      case "ui:viewport":
        return {
          ...e,
          ui: {
            ...e.ui,
            viewport: {
              reuseActiveSheetData:
                t.reuseActiveSheetData ?? e.ui.viewport.reuseActiveSheetData,
              useModelSelection:
                t.useModelSelection ?? e.ui.viewport.useModelSelection,
            },
          },
        };
      case "ui:panel":
        return {
          ...e,
          ui: {
            ...e.ui,
            panel: {
              silent: t.silent ?? e.ui.panel.silent,
              statusMessage:
                t.statusMessage !== void 0
                  ? t.statusMessage
                  : e.ui.panel.statusMessage,
              perfTraceId:
                t.perfTraceId !== void 0
                  ? t.perfTraceId
                  : e.ui.panel.perfTraceId,
            },
          },
        };
    }
  }
  function Pc() {
    return {
      initialized: !1,
      mode: "idle",
      document: Nc(),
      ui: $c(),
      renderCount: 0,
    };
  }
  function Hc(e, t) {
    switch (t.type) {
      case "session:status":
        return {
          ...e,
          mode: t.status.kind,
          ui: {
            ...e.ui,
            panel: { ...e.ui.panel, statusMessage: t.status.message },
          },
        };
      case "session:init":
      case "session:update":
        return {
          initialized: !0,
          mode: "ready",
          document: Mc(t.payload),
          ui: kc(e, t.payload, t.options, t.type === "session:init"),
          renderCount: e.renderCount + 1,
        };
      case "session:patch":
        return {
          ...t.patches.reduce(Lc, e),
          initialized: !0,
          mode: "ready",
          renderCount: e.renderCount + 1,
        };
    }
  }
  function gi(e, t, n) {
    return e.find((o) => o >= t && o <= n) ?? null;
  }
  function wi(e, t, n) {
    for (let o = e.length - 1; o >= 0; o -= 1) {
      const l = e[o];
      if (l !== void 0 && l >= t && l <= n) return l;
    }
    return null;
  }
  function bi(e, t, n) {
    if (!e || t.length === 0 || n.length === 0) return null;
    const o = gi(t, e.startRow, e.endRow),
      l = wi(t, e.startRow, e.endRow),
      i = gi(n, e.startColumn, e.endColumn),
      u = wi(n, e.startColumn, e.endColumn);
    return o === null || l === null || i === null || u === null
      ? null
      : { startRow: o, endRow: l, startColumn: i, endColumn: u };
  }
  function vi(e) {
    return Wl(e) ? e : null;
  }
  function Ci(e, t) {
    return t ?? xr(e, e);
  }
  function pi(e) {
    return { focusCell: e, anchorCell: e, selectionRange: null };
  }
  function Dc({ anchorCell: e, focusCell: t }) {
    const n = e ?? t;
    return { focusCell: t, anchorCell: n, selectionRange: vi(xr(n, t)) };
  }
  function Ac({ anchorCell: e, previewCell: t }) {
    const n = e ?? t;
    return { focusCell: n, anchorCell: n, selectionRange: vi(xr(n, t)) };
  }
  function Pr({ anchorCell: e, focusCell: t, columnCount: n, extend: o }) {
    const l = o ? (e ?? t) : t;
    return {
      focusCell: t,
      anchorCell: l,
      selectionRange: o ? Ys(l.rowNumber, t.rowNumber, n) : Xs(t.rowNumber, n),
    };
  }
  function Hr({ anchorCell: e, focusCell: t, rowCount: n, extend: o }) {
    const l = o ? (e ?? t) : t;
    return {
      focusCell: t,
      anchorCell: l,
      selectionRange: o
        ? Zs(l.columnNumber, t.columnNumber, n)
        : Qs(t.columnNumber, n),
    };
  }
  function Wc(e) {
    return e
      ? {
          startRow: e.rowNumber,
          endRow: e.rowNumber,
          startColumn: e.columnNumber,
          endColumn: e.columnNumber,
        }
      : null;
  }
  function yi(e, t) {
    return e.headerHeight + (so(e, t) ?? 0);
  }
  function xi(e, t) {
    return e.rowHeaderWidth + yn(e.columnLayout, t);
  }
  function Dr(e, t) {
    return t === "top" || t === "corner"
      ? e.window.frozenRowNumbers
      : e.window.rowNumbers;
  }
  function Ar(e, t) {
    return t === "left" || t === "corner"
      ? e.window.frozenColumnNumbers
      : e.window.columnNumbers;
  }
  function Ic(e, t) {
    if (!t) return null;
    const n = e.window.frozenRowNumbers.includes(t.rowNumber),
      o = e.window.frozenColumnNumbers.includes(t.columnNumber),
      l = n || e.window.rowNumbers.includes(t.rowNumber),
      i = o || e.window.columnNumbers.includes(t.columnNumber);
    return !l || !i
      ? null
      : n && o
        ? "corner"
        : n
          ? "top"
          : o
            ? "left"
            : "body";
  }
  function go(e, t, n) {
    const o = bi(t, Dr(e, n), Ar(e, n));
    if (!o) return null;
    const l = yi(e, o.startRow),
      i = yi(e, o.endRow),
      u = xi(e, o.startColumn),
      c = xi(e, o.endColumn) + $t(e.columnLayout, o.endColumn),
      w = i + (uo(e, o.endRow) ?? 0);
    return { top: l, left: u, width: c - u, height: w - l };
  }
  function Vc(e, t, n) {
    const o = bi(t, Dr(e, n), Ar(e, n));
    if (!t || !o) return null;
    const l = go(e, t, n);
    return l
      ? {
          ...l,
          showTopBorder: o.startRow === t.startRow,
          showRightBorder: o.endColumn === t.endColumn,
          showBottomBorder: o.endRow === t.endRow,
          showLeftBorder: o.startColumn === t.startColumn,
        }
      : null;
  }
  function zc(e, t, n) {
    return !t || Ic(e, t) !== n ? null : go(e, Wc(t), n);
  }
  function _i(e) {
    return e[e.length - 1] ?? null;
  }
  function Fc(e, t, n) {
    const o = Ar(e, n),
      l = o[0] ?? null,
      i = _i(o);
    return t === null || l === null || i === null
      ? null
      : go(e, { startRow: t, endRow: t, startColumn: l, endColumn: i }, n);
  }
  function Oc(e, t, n) {
    const o = Dr(e, n),
      l = o[0] ?? null,
      i = _i(o);
    return t === null || l === null || i === null
      ? null
      : go(e, { startRow: l, endRow: i, startColumn: t, endColumn: t }, n);
  }
  function wo() {
    return {
      activeRowRect: null,
      activeColumnRect: null,
      rangeRect: null,
      primaryRect: null,
    };
  }
  function Bc({
    metrics: e,
    selection: t,
    selectionRangeOverride: n,
    forcePrimaryRect: o = !1,
  }) {
    const l = Ci(t, n),
      i = o || !Wl(l),
      u = t?.rowNumber ?? null,
      c = t?.columnNumber ?? null,
      w = (f) => ({
        activeRowRect: Fc(e, u, f),
        activeColumnRect: Oc(e, c, f),
        rangeRect: Vc(e, l, f),
        primaryRect: i ? zc(e, t, f) : null,
      });
    return t
      ? { body: w("body"), top: w("top"), left: w("left"), corner: w("corner") }
      : { body: wo(), top: wo(), left: wo(), corner: wo() };
  }
  function Kc({ activeSheet: e, rowNumber: t, columnNumber: n }) {
    if (!Number.isInteger(t) || !Number.isInteger(n) || t < 1 || n < 1)
      return null;
    const o = Ke(t, n),
      l = e.cells[o];
    return {
      key: o,
      rowNumber: t,
      columnNumber: n,
      address: We(t, n),
      value: l?.displayValue ?? "",
      formula: l?.formula ?? null,
      isPresent: !!l,
    };
  }
  function Gc(e) {
    return {
      headerHeight: e.columns.some((t) =>
        t.includes(`
`),
      )
        ? 74
        : Nt,
      rowCount: e.rowCount,
      columnCount: e.columnCount,
      rowHeaderLabelCount: e.rowCount,
      rowHeights: e.rowHeights,
      columnWidths: e.columnWidths,
      freezePane: e.freezePane,
    };
  }
  function Uc(e) {
    return {
      scrollTop: e.scrollTop,
      scrollLeft: e.scrollLeft,
      viewportHeight: e.clientHeight,
      viewportWidth: e.clientWidth,
    };
  }
  function qc(e, t, n, o, l = {}) {
    const i = ao(t, n);
    if (i === null) return !1;
    const u = Gs({
        headerHeight: t.headerHeight,
        rowNumber: i,
        columnNumber: o,
        scrollTop: e.scrollTop,
        scrollLeft: e.scrollLeft,
        frozenRowCount: t.frozenRowCount,
        frozenColumnCount: t.frozenColumnCount,
        viewportHeight: t.viewport.viewportHeight,
        viewportWidth: t.viewport.viewportWidth,
        rowHeaderWidth: t.rowHeaderWidth,
        rowLayout: t.rowLayout,
        columnLayout: t.columnLayout,
        horizontalRevealWidthPx: l.horizontalRevealWidthPx,
      }),
      c = u.top ?? e.scrollTop,
      w = u.left ?? e.scrollLeft;
    return c === e.scrollTop && w === e.scrollLeft
      ? !1
      : (e.scrollTo({ top: c, left: w }), !0);
  }
  function _n(e, t, n) {
    return Math.max(t, Math.min(n, e));
  }
  function Si(e) {
    switch (e) {
      case "ArrowUp":
        return { rowDelta: -1, columnDelta: 0 };
      case "ArrowDown":
        return { rowDelta: 1, columnDelta: 0 };
      case "ArrowLeft":
        return { rowDelta: 0, columnDelta: -1 };
      case "ArrowRight":
        return { rowDelta: 0, columnDelta: 1 };
      case "Tab":
        return { rowDelta: 0, columnDelta: 1 };
      case "Enter":
        return { rowDelta: 1, columnDelta: 0 };
      default:
        return null;
    }
  }
  function jc(e) {
    return e === "Backspace" || e === "Delete";
  }
  function Xc(e) {
    switch (e) {
      case "PageUp":
        return -1;
      case "PageDown":
        return 1;
      default:
        return null;
    }
  }
  function Yc({
    activeSheet: e,
    selection: t,
    delta: n,
    visibleRowNumbers: o,
  }) {
    if (e.rowCount < 1 || e.columnCount < 1) return null;
    const l =
        n.rowDelta !== 0 && o && o.length > 0
          ? Ri({
              visibleRowNumbers: o,
              currentRowNumber: t?.rowNumber ?? o[0] ?? 1,
              rowDelta: n.rowDelta,
            })
          : _n((t?.rowNumber ?? 1) + n.rowDelta, 1, e.rowCount),
      i = _n((t?.columnNumber ?? 1) + n.columnDelta, 1, e.columnCount);
    return { rowNumber: l, columnNumber: i };
  }
  function Qc({
    activeSheet: e,
    selection: t,
    direction: n,
    visibleRowCount: o,
    visibleRowNumbers: l,
  }) {
    if (e.rowCount < 1 || e.columnCount < 1) return null;
    const i = Math.max(1, o - 1);
    return {
      rowNumber:
        l && l.length > 0
          ? Ri({
              visibleRowNumbers: l,
              currentRowNumber: t?.rowNumber ?? l[0] ?? 1,
              rowDelta: n * i,
            })
          : _n((t?.rowNumber ?? 1) + n * i, 1, e.rowCount),
      columnNumber: _n(t?.columnNumber ?? 1, 1, e.columnCount),
    };
  }
  function Ri({ visibleRowNumbers: e, currentRowNumber: t, rowDelta: n }) {
    if (e.length === 0) return t;
    const o = e.indexOf(t),
      l = e.findIndex((c) => c >= t),
      i = o >= 0 ? o : l >= 0 ? l : e.length - 1,
      u = _n(i + n, 0, e.length - 1);
    return e[u] ?? t;
  }
  function Ei(e) {
    return !!(e && (e.columnCount > 0 || e.rowCount > 0));
  }
  function Zc(e) {
    return e
      ? {
          rowCount: Math.max(Math.trunc(e.rowNumber) - 1, 0),
          columnCount: Math.max(Math.trunc(e.columnNumber) - 1, 0),
        }
      : null;
  }
  function bo(e, t) {
    return e.length > 0 ? e : t;
  }
  function Ni(e) {
    return e.rowCount <= 0 || e.columnCount <= 0
      ? null
      : {
          startRow: 1,
          endRow: e.rowCount,
          startColumn: 1,
          endColumn: e.columnCount,
        };
  }
  function on(e) {
    return e?.dataMode === "window" ? "window" : "full";
  }
  function jt(e) {
    return e ? (e.loadedRange ?? Ni(e)) : null;
  }
  function vo(e, t) {
    return t
      ? e
        ? e.startRow <= t.startRow &&
          e.endRow >= t.endRow &&
          e.startColumn <= t.startColumn &&
          e.endColumn >= t.endColumn
        : !1
      : !0;
  }
  function Jc(e, t, n, { rowThreshold: o = 0, columnThreshold: l = 0 } = {}) {
    if (!e || !t || !n) return !1;
    const i = Math.max(0, o),
      u = Math.max(0, l),
      c = e.startRow > 1,
      w = e.endRow < n.rowCount,
      f = e.startColumn > 1,
      d = e.endColumn < n.columnCount;
    return (
      (c && t.startRow - e.startRow <= i) ||
      (w && e.endRow - t.endRow <= i) ||
      (f && t.startColumn - e.startColumn <= u) ||
      (d && e.endColumn - t.endColumn <= u)
    );
  }
  function $i(e, t) {
    const n = Math.max(0, t?.rowCount ?? 0),
      o = Math.max(0, t?.columnCount ?? 0);
    return n <= 0 || o <= 0
      ? null
      : {
          startRow: Math.max(1, Math.min(e.startRow, n)),
          endRow: Math.max(1, Math.min(e.endRow, n)),
          startColumn: Math.max(1, Math.min(e.startColumn, o)),
          endColumn: Math.max(1, Math.min(e.endColumn, o)),
        };
  }
  function Co(e, t) {
    const n = bo(e.window.rowNumbers, e.window.frozenRowNumbers),
      o = bo(e.window.columnNumbers, e.window.frozenColumnNumbers);
    return n.length === 0 || o.length === 0
      ? null
      : $i(
          {
            startRow: Math.min(...n),
            endRow: Math.max(...n),
            startColumn: Math.min(...o),
            endColumn: Math.max(...o),
          },
          t,
        );
  }
  function ed(e, t, n = {}) {
    const o = Co(e, t);
    if (!o) return null;
    const l = Math.max(1, n.rowBufferMultiplier ?? 1),
      i = Math.max(1, n.columnBufferMultiplier ?? 1),
      u = Math.max(1, n.startRowBufferMultiplier ?? l),
      c = Math.max(1, n.endRowBufferMultiplier ?? l),
      w = Math.max(1, n.startColumnBufferMultiplier ?? i),
      f = Math.max(1, n.endColumnBufferMultiplier ?? i),
      d = bo(e.window.rowNumbers, e.window.frozenRowNumbers),
      g = bo(e.window.columnNumbers, e.window.frozenColumnNumbers),
      y = Math.max(1, d.length),
      T = Math.max(1, g.length);
    return $i(
      {
        startRow: o.startRow - y * u,
        endRow: o.endRow + y * c,
        startColumn: o.startColumn - T * w,
        endColumn: o.endColumn + T * f,
      },
      t,
    );
  }
  function Mi(e, t, n) {
    return `${e}:${t}:${n}`;
  }
  function td(e, t, n) {
    const o = new Map(
        n.map((u) => [Mi(u.sheetKey, u.rowNumber, u.columnNumber), u.value]),
      ),
      l = (u) => {
        const c = Mi(u.sheetKey, u.rowNumber, u.columnNumber),
          w = o.get(c);
        return w !== void 0 ? w : (o.set(c, u.modelValue), u.modelValue);
      },
      i = (u) => ({
        changes: u.changes.map((c) => ({ ...c, modelValue: l(c) })),
      });
    return { undoStack: e.map(i), redoStack: t.map(i) };
  }
  function nd({
    session: e,
    setSession: t,
    hasWorkbookPendingEdits: n,
    canUndoShellEdits: o,
    canRedoShellEdits: l,
    postMessage: i,
    clearFilterUi: u,
  }) {
    const [c, w] = J([]),
      [f, d] = J([]);
    let g = null,
      y = [],
      T = null;
    const D = (O) => {
        g !== O &&
          ((g = O), i({ type: "pendingEditStateChanged", hasPendingEdits: O }));
      },
      M = (O) => {
        const ae = [...O];
        (t((W) => ({
          ...W,
          ui: {
            ...W.ui,
            editingDrafts: { ...W.ui.editingDrafts, pendingEdits: ae },
          },
        })),
          D(_r(e().ui.editingDrafts, n())),
          i({ type: "setPendingEdits", edits: ae }));
      },
      L = () =>
        new Map(
          e().ui.editingDrafts.pendingEdits.map((O) => [
            `${O.sheetKey}:${O.rowNumber}:${O.columnNumber}`,
            { ...O },
          ]),
        ),
      A = (O, ae) => {
        const W = L();
        for (const Y of O.changes) {
          const G = ae === "undo" ? Y.beforeValue : Y.afterValue,
            j = `${Y.sheetKey}:${Y.rowNumber}:${Y.columnNumber}`;
          if (G === Y.modelValue) {
            W.delete(j);
            continue;
          }
          W.set(j, {
            sheetKey: Y.sheetKey,
            rowNumber: Y.rowNumber,
            columnNumber: Y.columnNumber,
            value: G,
          });
        }
        M(Array.from(W.values()));
      };
    return {
      pendingUndoHistory: c,
      pendingRedoHistory: f,
      applyPendingEditChanges: (O, ae = {}) => {
        const W = O.filter((G) => G.beforeValue !== G.afterValue);
        if (W.length === 0) return !1;
        (ae.recordHistory ?? !0) &&
          (w((G) => [...G, { changes: W.map((j) => ({ ...j })) }]), d([]));
        const Y = L();
        for (const G of W) {
          const j = `${G.sheetKey}:${G.rowNumber}:${G.columnNumber}`;
          if (G.afterValue === G.modelValue) {
            Y.delete(j);
            continue;
          }
          Y.set(j, {
            sheetKey: G.sheetKey,
            rowNumber: G.rowNumber,
            columnNumber: G.columnNumber,
            value: G.afterValue,
          });
        }
        return (M(Array.from(Y.values())), !0);
      },
      syncFromSessionDrafts: () => {
        const O = e().ui.editingDrafts,
          ae = O.pendingEdits
            .map(
              (G) =>
                `${G.sheetKey}:${G.rowNumber}:${G.columnNumber}:${G.value}`,
            )
            .join("|"),
          W = JSON.stringify([O.savedPendingEdits, O.hasPendingWorkbookEdits]),
          Y = `${O.clearRequested ? 1 : 0}:${O.preservePendingHistory ? 1 : 0}:${O.resetPendingHistory ? 1 : 0}:${ae}:${W}`;
        if (Y !== T) {
          if (O.clearRequested) {
            if ((u(), O.preservePendingHistory)) {
              const G = td(c(), f(), y);
              (w(G.undoStack), d(G.redoStack));
            } else (w([]), d([]));
            g = null;
          } else
            O.resetPendingHistory
              ? (w([]), d([]), (g = null))
              : O.pendingEdits.length === 0 && (g = null);
          ((y = O.pendingEdits.map((G) => ({ ...G }))), (T = Y), D(_r(O, n())));
        }
      },
      undoPendingEdits: () => {
        const O = c(),
          ae = O.at(-1);
        if (!ae) {
          o() && i({ type: "undoSheetEdit" });
          return;
        }
        (w(O.slice(0, -1)), A(ae, "undo"), d((W) => [...W, ae]));
      },
      redoPendingEdits: () => {
        const O = f(),
          ae = O.at(-1);
        if (!ae) {
          l() && i({ type: "redoSheetEdit" });
          return;
        }
        (d(O.slice(0, -1)), A(ae, "redo"), w((W) => [...W, ae]));
      },
    };
  }
  function ki(e, t) {
    return e.replace(/\{([a-zA-Z0-9_]+)\}/g, (n, o) => t[o] ?? "");
  }
  function od({
    strings: e,
    activeSheetView: t,
    selectionRange: n,
    workbookCanEdit: o,
  }) {
    const [l, i] = J({}),
      [u, c] = J(null),
      [w, f] = J(!1),
      [d, g] = J(null),
      [y, T] = J("find"),
      [D, M] = J(""),
      [L, A] = J(""),
      [X, q] = J(""),
      [ne, fe] = J(!1),
      [O, ae] = J({ isRegexp: !1, matchCase: !1, wholeWord: !1 }),
      [W, Y] = J(null),
      G = P(() => {
        const le = n();
        return le
          ? `${We(le.startRow, le.startColumn)}:${We(le.endRow, le.endColumn)}`
          : e.searchScopeWholeSheet;
      }),
      j = P(() => D().trim().length > 0),
      Pe = P(() => !!t() && o() && j()),
      ke = P(() => {
        const le = W();
        return le
          ? `search-strip__feedback search-strip__feedback--${le.tone}`
          : "search-strip__feedback";
      });
    return {
      sheetFilterStates: l,
      setSheetFilterStates: i,
      filterMenu: u,
      setFilterMenu: c,
      searchOpen: w,
      setSearchOpen: f,
      searchPanelPosition: d,
      setSearchPanelPosition: g,
      searchMode: y,
      setSearchMode: T,
      searchQuery: D,
      setSearchQuery: M,
      replaceQuery: L,
      setReplaceQuery: A,
      gotoReference: X,
      setGotoReference: q,
      isEditingGotoReference: ne,
      setIsEditingGotoReference: fe,
      searchOptions: O,
      setSearchOptions: ae,
      searchFeedback: W,
      setSearchFeedback: Y,
      searchScopeSummary: G,
      canRunSearch: j,
      canRunReplace: Pe,
      searchFeedbackClass: ke,
      createSearchFeedback: (le) => {
        switch (le.status) {
          case "invalid-pattern":
            return {
              status: "invalid-pattern",
              tone: "error",
              message: le.message ?? e.invalidSearchPattern,
            };
          case "no-match":
            return {
              status: "no-match",
              tone: "warn",
              message: le.message ?? e.noSearchMatches,
            };
          case "matched": {
            const nt = le.match
                ? We(le.match.rowNumber, le.match.columnNumber)
                : "",
              Je =
                typeof le.matchIndex == "number" &&
                typeof le.matchCount == "number"
                  ? ki(e.searchMatchSummary, {
                      index: String(le.matchIndex),
                      count: String(le.matchCount),
                    })
                  : "";
            return {
              status: "matched",
              tone: "success",
              message: [
                ki(
                  le.scope === "selection"
                    ? e.searchMatchFoundInSelection
                    : e.searchMatchFound,
                  { address: nt, range: G() },
                ),
                Je,
              ]
                .filter(Boolean)
                .join(" "),
            };
          }
        }
      },
    };
  }
  function Ti(e) {
    return !!e && typeof e == "object";
  }
  function rd(e) {
    return (
      Ti(e) &&
      e.type === "searchResult" &&
      (e.status === "matched" ||
        e.status === "no-match" ||
        e.status === "invalid-pattern") &&
      (e.scope === "sheet" || e.scope === "selection")
    );
  }
  function ld({
    activeSheetView: e,
    setSession: t,
    setIsSaving: n,
    handleSearchResult: o,
    reportPerf: l,
    postMessage: i,
  }) {
    let u = null,
      c = 1;
    const w = new Map(),
      f = (M, L, A) =>
        M ? (on(M) === "full" ? !0 : L === "window" && vo(jt(M), A)) : !1,
      d = (M, L) => {
        const A = e();
        if (!A || f(A, M, L)) return;
        const X = `${A.key}:${M}:${JSON.stringify(L)}`;
        X !== u &&
          ((u = X),
          i({
            type: "requestActiveSheetData",
            sheetKey: A.key,
            mode: M,
            ...(L ? { range: L } : {}),
          }));
      };
    return {
      postMessage: i,
      requestActiveSheetData: d,
      ensureActiveSheetData: (M, L = null) => {
        const A = e();
        if (!A) return Promise.resolve(!1);
        if (f(A, M, L)) return Promise.resolve(!0);
        d(M, L);
        const X = c;
        return (
          (c += 1),
          new Promise((q) => {
            w.set(X, { sheetKey: A.key, mode: M, range: L, resolve: q });
          })
        );
      },
      reconcileActiveSheetDataRequests: () => {
        const M = e();
        (jt(M), on(M), (u = null));
        for (const [L, A] of w) {
          if (!M || A.sheetKey !== M.key) {
            (A.resolve(!1), w.delete(L));
            continue;
          }
          f(M, A.mode, A.range) && (A.resolve(!0), w.delete(L));
        }
      },
      disposePendingActiveSheetDataRequests: () => {
        for (const M of w.values()) M.resolve(!1);
        w.clear();
      },
      handleWindowMessage: (M) => {
        const L = performance.now(),
          A = M.data,
          X = Ti(A) && typeof A.type == "string" ? A.type : null,
          q = Mu(A) ? A : null;
        if (q) {
          ((q.type !== "session:status" || q.status.kind === "error") && n(!1),
            t((fe) => Hc(fe, q)));
          const ne = Number((performance.now() - L).toFixed(2));
          l &&
            ne >= 8 &&
            l("sessionMessage", {
              durationMs: ne,
              payloadType: X,
              normalizedType: q.type,
              patchCount: q.type === "session:patch" ? q.patches.length : 0,
            });
          return;
        }
        rd(A) && o(A);
      },
    };
  }
  var id = H("<input type=text>");
  function ad(e) {
    let t;
    return (
      ml(() => {
        const n = t;
        n && (n.focus({ preventScroll: !0 }), n.select(), (n.scrollLeft = 0));
      }),
      (() => {
        var n = id();
        return (
          (n.$$keydown = (o) => {
            o.key === "Enter" || o.key === "Tab"
              ? (o.preventDefault(), e.onCommit())
              : o.key === "Escape" && (o.preventDefault(), e.onCancel());
          }),
          (n.$$dblclick = (o) => o.stopPropagation()),
          (n.$$click = (o) => o.stopPropagation()),
          (n.$$input = (o) => e.onUpdateDraft(o.currentTarget.value)),
          n.addEventListener("blur", () => {
            setTimeout(() => e.onCommit(), 0);
          }),
          Et((o) => {
            t = o;
          }, n),
          F(
            (o) => {
              var l = e.class,
                i = e.dataRole;
              return (
                l !== o.e && Rt(n, (o.e = l)),
                i !== o.t && U(n, "data-role", (o.t = i)),
                o
              );
            },
            { e: void 0, t: void 0 },
          ),
          F(() => (n.value = e.value)),
          n
        );
      })()
    );
  }
  cr(["input", "click", "dblclick", "keydown"]);
  var sd = H("<span class=grid__cell-value>"),
    ud = H("<span class=cell__formula>fx"),
    cd = H("<span class=toolbar__toggle-icon aria-hidden>"),
    dd = H("<div aria-hidden>"),
    md = H(
      '<div class="editor-grid__item editor-grid__item--corner"style="transform:translate(0px, 0px);display:flex;align-items:center;justify-content:center;color:var(--vscode-descriptionForeground);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em"><span aria-hidden>#',
    ),
    fd = H("<span class=grid__column-label--multiline>"),
    hd = H(
      "<span aria-hidden class=grid__column-resize-handle data-role=grid-column-resize-handle>",
    ),
    gd = H(
      '<div class="editor-grid__item editor-grid__item--header"data-role=grid-column-header><div><span class=grid__column-label>',
    ),
    Li = H("<span>"),
    wd = H(
      "<span aria-hidden class=grid__row-resize-handle data-role=grid-row-resize-handle>",
    ),
    bd = H(
      '<div class="editor-grid__item editor-grid__item--row-header"data-role=grid-row-header><div><span class=grid__row-label><span>',
    ),
    vd = H(
      "<span aria-hidden class=editor-grid__fill-handle data-role=grid-fill-handle style=width:8px;height:8px>",
    ),
    Cd = H("<span aria-hidden=true>"),
    pd = H(
      "<span aria-hidden=true class=grid__cell-commentMarker data-role=grid-cell-comment-marker>",
    ),
    yd = H(
      '<button class=grid__cell-filterButton data-role=filter-trigger type=button><span class="codicon codicon-chevron-down"aria-hidden>',
    ),
    xd = H('<div class="editor-grid__item grid__cell"data-role=grid-cell>'),
    _d = H("<span class=grid__cell-content style=pointer-events:none>"),
    Sd = H("<label class=filter-menu__option><input type=checkbox><span>"),
    Rd = H("<div class=filter-menu__divider>"),
    Ed = H("<div class=filter-menu__optionList>"),
    Nd = H(
      '<div class=filter-menu data-role=filter-menu><div class=filter-menu__sorts><button class=filter-menu__sortButton type=button><span class="codicon codicon-arrow-up"aria-hidden></span><span></span></button><button class=filter-menu__sortButton type=button><span class="codicon codicon-arrow-down"aria-hidden></span><span></span></button></div><div class=filter-menu__search><span class="codicon codicon-search filter-menu__searchIcon"aria-hidden></span><input class=filter-menu__searchInput type=text></div><div class=filter-menu__values></div><div class=filter-menu__footer><button class=filter-menu__clearButton type=button>',
    ),
    $d = H("<div class=filter-menu__empty>"),
    Md = H(
      "<label class=filter-menu__option><input type=checkbox><span class=filter-menu__optionLabel></span><span class=filter-menu__optionCount>",
    );
  function kd(e, t) {
    return {
      width: `${e.width}px`,
      height: `${e.height}px`,
      transform: `translate(${e.left}px, ${e.top}px)`,
      ...(t
        ? {
            "--selection-overlay-border-top": t.showTopBorder ? "2px" : "0px",
            "--selection-overlay-border-right": t.showRightBorder
              ? "2px"
              : "0px",
            "--selection-overlay-border-bottom": t.showBottomBorder
              ? "2px"
              : "0px",
            "--selection-overlay-border-left": t.showLeftBorder ? "2px" : "0px",
          }
        : {}),
    };
  }
  function Pi(e, t, n) {
    const o = [e];
    return (
      t && o.push(t),
      n && o.push(`fx ${n}`),
      o.join(`
`)
    );
  }
  function Td(e, t, n, o, l) {
    const i = Pi(e, t, n).split(`
`);
    return (
      o?.text &&
        (i.push(`${l.commentTooltipLabel}: ${o.text}`),
        o.author && i.push(`${l.commentAuthorLabel}: ${o.author}`)),
      i.join(`
`)
    );
  }
  function Hi(e, t) {
    return e || t;
  }
  function Ld(e) {
    return x(ad, {
      class: "grid__cell-input",
      dataRole: "grid-cell-input",
      get value() {
        return e.edit.draftValue;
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
  function Pd(e) {
    return e.value
      ? (() => {
          var t = sd();
          return (v(t, () => e.value), t);
        })()
      : null;
  }
  function Hd(e) {
    return e.formula ? ud() : null;
  }
  function rn(e) {
    return (() => {
      var t = cd();
      return (F(() => (t.innerHTML = e.svg)), t);
    })();
  }
  function po(e) {
    const t = (n, o, l) =>
      (() => {
        var i = dd();
        return (
          Rt(i, o),
          F((u) =>
            en(
              i,
              kd(
                { ...n, left: n.left - e.offsetLeft, top: n.top - e.offsetTop },
                l,
              ),
              u,
            ),
          ),
          i
        );
      })();
    return [
      x(K, {
        get when() {
          return e.overlay.activeRowRect;
        },
        children: (n) =>
          t(
            n(),
            "editor-grid__selection-overlay editor-grid__selection-overlay--active-row",
          ),
      }),
      x(K, {
        get when() {
          return e.overlay.activeColumnRect;
        },
        children: (n) =>
          t(
            n(),
            "editor-grid__selection-overlay editor-grid__selection-overlay--active-column",
          ),
      }),
      x(K, {
        get when() {
          return e.overlay.rangeRect;
        },
        children: (n) =>
          t(
            n(),
            "editor-grid__selection-overlay editor-grid__selection-overlay--range",
            n(),
          ),
      }),
      x(K, {
        get when() {
          return e.overlay.primaryRect;
        },
        children: (n) =>
          t(
            n(),
            `editor-grid__selection-overlay editor-grid__selection-overlay--primary${e.isSearchFocused ? " editor-grid__selection-overlay--search-focus" : ""}`,
          ),
      }),
    ];
  }
  function Dd(e) {
    return (() => {
      var t = md();
      return (
        F(
          (n) => {
            var o = `${e.rowHeaderWidth}px`,
              l = `${e.headerHeight}px`;
            return (
              o !== n.e && se(t, "width", (n.e = o)),
              l !== n.t && se(t, "height", (n.t = l)),
              n
            );
          },
          { e: void 0, t: void 0 },
        ),
        t
      );
    })();
  }
  function Di(e) {
    return (() => {
      var t = gd(),
        n = t.firstChild,
        o = n.firstChild;
      return (
        (t.$$contextmenu = (l) => {
          (l.preventDefault(),
            e.onOpenContextMenu(e.columnNumber, l.clientX, l.clientY));
        }),
        (t.$$pointerdown = (l) => {
          l.button === 0 &&
            (l.preventDefault(),
            e.onPointerSelectStart(l.pointerId, { extend: l.shiftKey }));
        }),
        v(
          o,
          x(K, {
            get when() {
              return e.isPending;
            },
            get children() {
              return x(Sn, {});
            },
          }),
          null,
        ),
        v(
          o,
          x(K, {
            get when() {
              return e.label.includes(`
`);
            },
            get fallback() {
              return (() => {
                var l = Li();
                return (v(l, () => e.label), l);
              })();
            },
            get children() {
              var l = fd();
              return (
                v(
                  l,
                  x(ze, {
                    get each() {
                      return e.label.split(`
`);
                    },
                    children: (i, u) => [
                      x(K, {
                        get when() {
                          return u() > 0;
                        },
                        children: `
`,
                      }),
                      (() => {
                        var c = Li();
                        return (
                          v(c, i),
                          F(() =>
                            Rt(
                              c,
                              u() === 0 ? void 0 : "grid__column-description",
                            ),
                          ),
                          c
                        );
                      })(),
                    ],
                  }),
                ),
                F(() => U(l, "title", e.label)),
                l
              );
            },
          }),
          null,
        ),
        v(
          n,
          x(K, {
            get when() {
              return e.canResize;
            },
            get children() {
              var l = hd();
              return (
                (l.$$pointerdown = (i) => {
                  i.button === 0 &&
                    (i.preventDefault(),
                    i.stopPropagation(),
                    e.onPointerResizeStart(
                      i.pointerId,
                      e.columnNumber,
                      e.width,
                      i.clientX,
                    ));
                }),
                F(
                  (i) => {
                    var u = !!e.isResizing,
                      c = e.columnNumber;
                    return (
                      u !== i.e && l.classList.toggle("is-active", (i.e = u)),
                      c !== i.t && U(l, "data-column-number", (i.t = c)),
                      i
                    );
                  },
                  { e: void 0, t: void 0 },
                ),
                l
              );
            },
          }),
          null,
        ),
        F(
          (l) => {
            var i = e.columnNumber,
              u = `${e.width}px`,
              c = `${e.height}px`,
              w = `translate(${e.left}px, 0px)`,
              f = e.isActive
                ? "color-mix(in srgb, var(--vscode-editorInfo-foreground, #3794ff) 10%, var(--vscode-editor-background) 90%)"
                : void 0,
              d = $r(["grid__column", e.isPending && "grid__column--pending"]);
            return (
              i !== l.e && U(t, "data-column-number", (l.e = i)),
              u !== l.t && se(t, "width", (l.t = u)),
              c !== l.a && se(t, "height", (l.a = c)),
              w !== l.o && se(t, "transform", (l.o = w)),
              f !== l.i && se(t, "background", (l.i = f)),
              d !== l.n && Rt(n, (l.n = d)),
              l
            );
          },
          { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0 },
        ),
        t
      );
    })();
  }
  function Ai(e) {
    return (() => {
      var t = bd(),
        n = t.firstChild,
        o = n.firstChild,
        l = o.firstChild;
      return (
        (t.$$contextmenu = (i) => {
          (i.preventDefault(),
            e.onOpenContextMenu(e.rowNumber, i.clientX, i.clientY));
        }),
        (t.$$pointerdown = (i) => {
          i.button === 0 &&
            (i.preventDefault(),
            e.onPointerSelectStart(i.pointerId, { extend: i.shiftKey }));
        }),
        v(
          o,
          x(K, {
            get when() {
              return e.isPending;
            },
            get children() {
              return x(Sn, {});
            },
          }),
          l,
        ),
        v(l, () => e.rowNumber),
        v(
          n,
          x(K, {
            get when() {
              return e.canResize;
            },
            get children() {
              var i = wd();
              return (
                (i.$$pointerdown = (u) => {
                  u.button === 0 &&
                    (u.preventDefault(),
                    u.stopPropagation(),
                    e.onPointerResizeStart(
                      u.pointerId,
                      e.rowNumber,
                      e.height,
                      u.clientY,
                    ));
                }),
                F(
                  (u) => {
                    var c = !!e.isResizing,
                      w = e.rowNumber;
                    return (
                      c !== u.e && i.classList.toggle("is-active", (u.e = c)),
                      w !== u.t && U(i, "data-row-number", (u.t = w)),
                      u
                    );
                  },
                  { e: void 0, t: void 0 },
                ),
                i
              );
            },
          }),
          null,
        ),
        F(
          (i) => {
            var u = e.rowNumber,
              c = `${e.rowHeaderWidth}px`,
              w = `${e.height}px`,
              f = `translate(0px, ${e.top}px)`,
              d = e.isActive
                ? "color-mix(in srgb, var(--vscode-editorInfo-foreground, #3794ff) 10%, var(--vscode-editor-background) 90%)"
                : void 0,
              g = $r([
                "grid__row-number",
                e.isPending && "grid__row-number--pending",
              ]);
            return (
              u !== i.e && U(t, "data-row-number", (i.e = u)),
              c !== i.t && se(t, "width", (i.t = c)),
              w !== i.a && se(t, "height", (i.a = w)),
              f !== i.o && se(t, "transform", (i.o = f)),
              d !== i.i && se(t, "background", (i.i = d)),
              g !== i.n && Rt(n, (i.n = g)),
              i
            );
          },
          { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0, n: void 0 },
        ),
        t
      );
    })();
  }
  function yo(e) {
    return (() => {
      var t = vd();
      return (
        (t.$$click = (n) => {
          (n.preventDefault(), n.stopPropagation());
        }),
        (t.$$pointerdown = (n) => {
          n.button === 0 &&
            (n.preventDefault(),
            n.stopPropagation(),
            e.onPointerDown(n.pointerId));
        }),
        F(
          (n) => {
            var o = !!e.isActive,
              l = e.layout.rowNumber,
              i = e.layout.columnNumber,
              u = `translate(${e.layout.left}px, ${e.layout.top}px)`;
            return (
              o !== n.e && t.classList.toggle("is-active", (n.e = o)),
              l !== n.t && U(t, "data-row-number", (n.t = l)),
              i !== n.a && U(t, "data-column-number", (n.a = i)),
              u !== n.o && se(t, "transform", (n.o = u)),
              n
            );
          },
          { e: void 0, t: void 0, a: void 0, o: void 0 },
        ),
        t
      );
    })();
  }
  function Sn(e) {
    return (() => {
      var t = Cd();
      return (
        F(() =>
          Rt(t, $r(["diff-marker", "diff-marker--pending", e.extraClass])),
        ),
        t
      );
    })();
  }
  function xo(e) {
    const t = () =>
        Rc({
          editingCell: e.editingCell,
          sheetKey: e.sheetKey,
          rowNumber: e.item.rowNumber,
          columnNumber: e.item.columnNumber,
        }),
      n = () =>
        !!(
          e.fillSourceRange &&
          Ul(
            e.fillSourceRange,
            e.fillPreviewRange,
            e.item.rowNumber,
            e.item.columnNumber,
          )
        ),
      o = () => e.item.spillsIntoNextCells && !t(),
      l = () =>
        `${e.sheetKey ?? "sheet:none"}:${e.item.rowNumber}:${e.item.columnNumber}`,
      i = (f) =>
        f instanceof Element &&
        !!f.closest('[data-role="grid-cell-comment-marker"]'),
      u = () =>
        Pi(
          We(e.item.rowNumber, e.item.columnNumber),
          e.item.displayValue,
          e.item.formula,
        ),
      c = () =>
        e.item.comment?.text
          ? Td(
              We(e.item.rowNumber, e.item.columnNumber),
              e.item.displayValue,
              e.item.formula,
              e.item.comment,
              e.strings,
            )
          : null,
      w = () => ({
        width: `${e.item.width}px`,
        height: `${e.item.height}px`,
        "min-width": `${e.item.width}px`,
        "max-width": `${e.item.width}px`,
        transform: `translate(${e.item.left - e.offsetLeft}px, ${e.item.top - e.offsetTop}px)`,
        "--grid-column-max-width": `${e.item.width}px`,
        "--grid-cell-content-max-height": `${e.item.contentMaxHeightPx}px`,
        "--grid-cell-line-clamp": String(e.item.visibleLineCount),
        "--grid-cell-display-max-width":
          o() && e.item.displayMaxWidthPx !== null
            ? `${e.item.displayMaxWidthPx}px`
            : void 0,
        background: e.item.isSelected
          ? "color-mix(in srgb, var(--vscode-editorInfo-foreground, #3794ff) 12%, var(--vscode-editor-background) 88%)"
          : void 0,
      });
    return (() => {
      var f = xd();
      return (
        (f.$$contextmenu = (d) => {
          Ut(d.target) ||
            (e.onHideGridTooltip(),
            d.preventDefault(),
            e.onOpenContextMenu(
              e.item.rowNumber,
              e.item.columnNumber,
              d.clientX,
              d.clientY,
            ));
        }),
        (f.$$dblclick = (d) => {
          (e.onHideGridTooltip(),
            d.preventDefault(),
            e.onStartEdit(e.item.rowNumber, e.item.columnNumber));
        }),
        (f.$$pointerdown = (d) => {
          d.button !== 0 ||
            Ut(d.target) ||
            (e.onHideGridTooltip(),
            d.preventDefault(),
            e.onPointerSelectStart(
              e.item.rowNumber,
              e.item.columnNumber,
              d.pointerId,
              { extend: d.shiftKey },
            ));
        }),
        f.addEventListener("mouseleave", () => {
          e.onHideGridTooltip();
        }),
        (f.$$mousemove = (d) => {
          t() ||
            Ut(d.target) ||
            i(d.target) ||
            e.onShowGridTooltip({
              key: l(),
              text: u(),
              clientX: d.clientX,
              clientY: d.clientY,
            });
        }),
        f.addEventListener("mouseenter", (d) => {
          t() ||
            Ut(d.target) ||
            i(d.target) ||
            e.onShowGridTooltip({
              key: l(),
              text: u(),
              clientX: d.clientX,
              clientY: d.clientY,
            });
        }),
        v(
          f,
          x(K, {
            get when() {
              return e.item.comment;
            },
            get children() {
              var d = pd();
              return (
                (d.$$contextmenu = () => {
                  e.onHideGridTooltip();
                }),
                d.addEventListener("mouseleave", () => {
                  e.onHideGridTooltip();
                }),
                (d.$$mousemove = (g) => {
                  const y = c();
                  y &&
                    e.onShowGridTooltip({
                      key: `${l()}:comment`,
                      text: y,
                      clientX: g.clientX,
                      clientY: g.clientY,
                      immediate: !0,
                    });
                }),
                d.addEventListener("mouseenter", (g) => {
                  const y = c();
                  y &&
                    e.onShowGridTooltip({
                      key: `${l()}:comment`,
                      text: y,
                      clientX: g.clientX,
                      clientY: g.clientY,
                      immediate: !0,
                    });
                }),
                (d.$$pointerdown = () => {
                  e.onHideGridTooltip();
                }),
                d
              );
            },
          }),
          null,
        ),
        v(
          f,
          x(K, {
            get when() {
              return Fe(() => !!t())() ? e.editingCell : null;
            },
            get fallback() {
              return (() => {
                var d = _d();
                return (
                  v(
                    d,
                    x(Pd, {
                      get value() {
                        return e.item.displayValue;
                      },
                    }),
                  ),
                  F((g) => en(d, { ...fc(e.item.alignment) }, g)),
                  d
                );
              })();
            },
            children: (d) =>
              x(Ld, {
                get edit() {
                  return d();
                },
                get onUpdateDraft() {
                  return e.onUpdateDraft;
                },
                get onCommit() {
                  return e.onCommitEdit;
                },
                get onCancel() {
                  return e.onCancelEdit;
                },
              }),
          }),
          null,
        ),
        v(
          f,
          x(Hd, {
            get formula() {
              return e.item.formula;
            },
          }),
          null,
        ),
        v(
          f,
          x(K, {
            get when() {
              return e.item.isFilterHeader;
            },
            get children() {
              var d = yd();
              return (
                (d.$$click = (g) => {
                  (g.preventDefault(),
                    g.stopPropagation(),
                    e.onOpenFilterMenu(
                      e.item.rowNumber,
                      e.item.columnNumber,
                      g.currentTarget,
                    ));
                }),
                (d.$$pointerdown = (g) => {
                  (g.preventDefault(), g.stopPropagation());
                }),
                F(
                  (g) => {
                    var y = !!e.item.isColumnFilterActive,
                      T = !!e.isFilterMenuOpen;
                    return (
                      y !== g.e && d.classList.toggle("is-active", (g.e = y)),
                      T !== g.t && d.classList.toggle("is-open", (g.t = T)),
                      g
                    );
                  },
                  { e: void 0, t: void 0 },
                ),
                d
              );
            },
          }),
          null,
        ),
        F(
          (d) => {
            var g = !!e.item.isFilterHeader,
              y = !!e.item.isPending,
              T = !!n(),
              D = !!t(),
              M = !!o(),
              L = We(e.item.rowNumber, e.item.columnNumber),
              A = e.item.rowNumber,
              X = e.item.columnNumber,
              q = w();
            return (
              g !== d.e &&
                f.classList.toggle("grid__cell--filter-header", (d.e = g)),
              y !== d.t && f.classList.toggle("grid__cell--pending", (d.t = y)),
              T !== d.a &&
                f.classList.toggle("grid__cell--fill-preview", (d.a = T)),
              D !== d.o && f.classList.toggle("grid__cell--editing", (d.o = D)),
              M !== d.i &&
                f.classList.toggle("grid__cell--overflow-spill", (d.i = M)),
              L !== d.n && U(f, "data-cell-address", (d.n = L)),
              A !== d.s && U(f, "data-row-number", (d.s = A)),
              X !== d.h && U(f, "data-column-number", (d.h = X)),
              (d.r = en(f, q, d.r)),
              d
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
          },
        ),
        f
      );
    })();
  }
  function Ad(e) {
    const [t, n] = J("");
    Se(() => {
      (e.menu?.sheetKey, e.menu?.columnNumber, n(""));
    });
    const o = P(
        () =>
          !!(e.menu && e.filterState) &&
          e.menu.columnNumber >= e.filterState.range.startColumn &&
          e.menu.columnNumber <= e.filterState.range.endColumn,
      ),
      l = P(() => e.options.map((d) => d.value)),
      i = P(() => {
        const d = e.menu,
          g = e.filterState;
        return !d || !g
          ? []
          : (g.includedValuesByColumn[String(d.columnNumber)] ?? l());
      }),
      u = P(() => new Set(i())),
      c = P(() => {
        const d = t().trim().toLowerCase();
        return d
          ? e.options.filter((g) =>
              Hi(g.value, e.strings.filterBlankValue).toLowerCase().includes(d),
            )
          : e.options;
      }),
      w = P(() => e.options.length > 0 && i().length === e.options.length),
      f = P(() => {
        const d = e.menu,
          g = e.filterState;
        return !d || !g
          ? !1
          : !!g.includedValuesByColumn[String(d.columnNumber)] ||
              g.sort?.columnNumber === d.columnNumber;
      });
    return x(K, {
      get when() {
        return Fe(() => !!(o() && e.menu))() && e.filterState;
      },
      get children() {
        var d = Nd(),
          g = d.firstChild,
          y = g.firstChild,
          T = y.firstChild,
          D = T.nextSibling,
          M = y.nextSibling,
          L = M.firstChild,
          A = L.nextSibling,
          X = g.nextSibling,
          q = X.firstChild,
          ne = q.nextSibling,
          fe = X.nextSibling,
          O = fe.nextSibling,
          ae = O.firstChild;
        return (
          (y.$$click = () => e.onSort(e.menu.columnNumber, "asc")),
          v(D, () => e.strings.sortAscending),
          (M.$$click = () => e.onSort(e.menu.columnNumber, "desc")),
          v(A, () => e.strings.sortDescending),
          (ne.$$input = (W) => n(W.currentTarget.value)),
          v(
            fe,
            x(K, {
              get when() {
                return e.options.length > 0;
              },
              get fallback() {
                return (() => {
                  var W = $d();
                  return (v(W, () => e.strings.filterNoValues), W);
                })();
              },
              get children() {
                return [
                  (() => {
                    var W = Sd(),
                      Y = W.firstChild,
                      G = Y.nextSibling;
                    return (
                      Y.addEventListener("change", (j) =>
                        e.onSetIncludedValues(
                          e.menu.columnNumber,
                          j.currentTarget.checked ? null : [],
                        ),
                      ),
                      v(G, () => e.strings.filterSelectAll),
                      F(() => (Y.checked = w())),
                      W
                    );
                  })(),
                  Rd(),
                  (() => {
                    var W = Ed();
                    return (
                      v(
                        W,
                        x(ze, {
                          get each() {
                            return c();
                          },
                          children: (Y) => {
                            const G = () =>
                                Hi(Y.value, e.strings.filterBlankValue),
                              j = () => u().has(Y.value);
                            return (() => {
                              var Pe = Md(),
                                ke = Pe.firstChild,
                                je = ke.nextSibling,
                                le = je.nextSibling;
                              return (
                                ke.addEventListener("change", (nt) => {
                                  const Je = new Set(i());
                                  nt.currentTarget.checked
                                    ? Je.add(Y.value)
                                    : Je.delete(Y.value);
                                  const ot = l().filter((En) => Je.has(En));
                                  e.onSetIncludedValues(
                                    e.menu.columnNumber,
                                    ot.length === l().length ? null : ot,
                                  );
                                }),
                                v(je, G),
                                v(le, () => Y.count),
                                F(() => (ke.checked = j())),
                                Pe
                              );
                            })();
                          },
                        }),
                      ),
                      W
                    );
                  })(),
                ];
              },
            }),
          ),
          (ae.$$click = () => e.onClearColumn(e.menu.columnNumber)),
          v(ae, () => e.strings.filterClearColumn),
          F(
            (W) => {
              var Y = `${e.menu.left}px`,
                G = `${e.menu.top}px`,
                j =
                  e.filterState.sort?.columnNumber === e.menu.columnNumber &&
                  e.filterState.sort.direction === "asc",
                Pe =
                  e.filterState.sort?.columnNumber === e.menu.columnNumber &&
                  e.filterState.sort.direction === "desc",
                ke = e.strings.filterSearchPlaceholder,
                je = !f();
              return (
                Y !== W.e && se(d, "left", (W.e = Y)),
                G !== W.t && se(d, "top", (W.t = G)),
                j !== W.a && y.classList.toggle("is-active", (W.a = j)),
                Pe !== W.o && M.classList.toggle("is-active", (W.o = Pe)),
                ke !== W.i && U(ne, "placeholder", (W.i = ke)),
                je !== W.n && (ae.disabled = W.n = je),
                W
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
          F(() => (ne.value = t())),
          d
        );
      },
    });
  }
  cr(["pointerdown", "contextmenu", "click", "mousemove", "dblclick", "input"]);
  var Wd = H('<span class="badge badge--warn"data-role=read-only-badge>'),
    Id = H(
      '<div class="search-strip__row search-strip__row--replace"><div class=search-strip__input-wrap><span class="search-strip__input-icon codicon codicon-replace"></span><input class=search-strip__input data-role=replace-input></div><div class=search-strip__replace-actions><button class=toolbar__button data-role=replace-button type=button><span class="codicon codicon-replace"></span></button><button class=toolbar__button data-role=replace-all-button type=button><span class="codicon codicon-replace-all">',
    ),
    Vd = H(
      '<div class=search-strip-shell data-role=search-strip><div class=search-strip><div class=search-strip__header><div class=search-strip__tabs><button class=search-strip__tab type=button></button><button class=search-strip__tab type=button><span></span></button></div><div class=search-strip__header-tools><button class="toolbar__button search-strip__close-button"data-role=search-close type=button><span class="codicon codicon-close"></span></button></div></div><form class="search-strip__row search-strip__row--primary"data-role=search-form><div class=search-strip__input-wrap><span class="search-strip__input-icon codicon codicon-search"></span><input class=search-strip__input data-role=search-input><div class=search-strip__input-tools><button class=search-strip__icon-toggle type=button><span class="codicon codicon-symbol-namespace"></span></button><button class=search-strip__icon-toggle type=button><span class="codicon codicon-case-sensitive"></span></button><button class=search-strip__icon-toggle type=button><span class="codicon codicon-whole-word"></span></button></div></div><div class=search-strip__actions><button class=toolbar__button data-role=search-prev type=button><span class="codicon codicon-arrow-up"></span></button><button class=toolbar__button data-role=search-next type=submit><span class="codicon codicon-arrow-down"></span></button></div></form><div class="search-strip__row search-strip__row--meta"><div class=search-strip__scope-summary><span class=search-strip__scope-summary-label></span><span class=search-strip__scope-summary-value>',
    ),
    zd = H(
      "<div class=grid__cell-tooltip data-role=grid-cell-tooltip role=tooltip>",
    ),
    Fd = H("<div class=editor-source-notice role=status>"),
    Od = H(
      "<div class=tabs__overflowMenu data-role=sheet-tab-overflow role=menu>",
    ),
    Bd = H(
      '<div class=tabs__overflow data-role=sheet-tab-overflow><button aria-haspopup=menu class="tab tab--overflowTrigger"type=button><span class="codicon codicon-more tab__icon"aria-hidden></span><span class=tabs__overflowCount aria-hidden>',
    ),
    Kd = H(
      '<div class="app app--editor"><div class="toolbar toolbar--editor"><div class="toolbar__group toolbar__group--grow"><label class="toolbar__field toolbar__field--address"><span class=toolbar__field-label>#</span><input class=toolbar__input data-role=goto-input type=text></label><label class="toolbar__field toolbar__field--cell-value"><span class=toolbar__field-label>T</span><input class=toolbar__input data-role=selected-cell-value></label></div><div class=toolbar__group><button class="toolbar__button toolbar__button--icon"data-role=filter-toggle type=button><span class="toolbar__button-icon codicon codicon-filter"></span></button><button class="toolbar__button toolbar__button--icon"data-role=search-toggle type=button><span class="toolbar__button-icon codicon codicon-search"></span></button><button class="toolbar__button toolbar__button--icon"data-role=undo-button type=button><span class="toolbar__button-icon toolbar__button-icon--flip codicon codicon-redo"></span></button><button class="toolbar__button toolbar__button--icon"data-role=redo-button type=button><span class="toolbar__button-icon codicon codicon-redo"></span></button><div class=toolbar__segmented role=group aria-label="Horizontal alignment"><button class=toolbar__toggle data-role=align-left type=button></button><button class=toolbar__toggle data-role=align-center type=button></button><button class=toolbar__toggle data-role=align-right type=button></button></div><div class=toolbar__segmented role=group aria-label="Vertical alignment"><button class=toolbar__toggle data-role=align-top type=button></button><button class=toolbar__toggle data-role=align-middle type=button></button><button class=toolbar__toggle data-role=align-bottom type=button></button></div><button class="toolbar__button toolbar__button--icon"data-role=reload-button type=button><span class="toolbar__button-icon codicon codicon-refresh"></span></button><button class="toolbar__button toolbar__button--icon"data-role=view-lock-button type=button><span></span></button><button class="toolbar__button toolbar__button--icon"data-role=save-button type=button><span class="toolbar__button-icon codicon"></span></button></div></div><div class="panes panes--single"><div class="pane pane--editor"></div></div><div class=footer><div class=tabs><div class=tabs__viewport><div class=tabs__content><div class=tabs__list></div></div></div><div aria-hidden=true class=tabs__measure>',
    ),
    Gd = H(
      "<div class=toolbar__debug-popover data-role=debug-render-popover role=tooltip>",
    ),
    Ud = H(
      "<div class=toolbar__debug-statsShell data-role=debug-render-stats-shell><div class=toolbar__debug-stats data-role=debug-render-stats tabindex=0><span class=toolbar__debug-statsValue>",
    ),
    qd = H("<div class=toolbar__debug-popoverLine>"),
    jd = H("<div>"),
    Xd = H(
      "<div class=comment-editor-modal__message data-role=comment-editor-blocked-message>",
    ),
    Yd = H(
      '<div class=comment-editor-modal data-role=comment-editor-modal><div class=comment-editor-modal__dialog role=dialog aria-modal=true aria-labelledby=comment-editor-title aria-describedby=comment-editor-description><div class=comment-editor-modal__header><div class=comment-editor-modal__titleBlock><h2 class=comment-editor-modal__title id=comment-editor-title></h2><div class=comment-editor-modal__address data-role=comment-editor-address></div></div><button class="toolbar__button comment-editor-modal__close"data-role=comment-editor-close type=button><span class="codicon codicon-close"></span></button></div><p class=comment-editor-modal__description id=comment-editor-description></p><textarea class=comment-editor-modal__textarea data-role=comment-editor-input rows=10></textarea><div class=comment-editor-modal__actions><button class=toolbar__button data-role=comment-editor-cancel type=button></button><button class=toolbar__button data-role=comment-editor-submit type=button>',
    ),
    Qd = H("<div class=grid__cell-tooltipLine>"),
    Wi = H("<div class=empty-shell><div class=empty-shell__message>"),
    Zd = H(
      '<div class="pane__table editor-grid-shell"data-role=editor-grid-shell><div class=editor-grid__viewport data-role=editor-grid-viewport><div class=editor-grid__canvas><div class="editor-grid__layer editor-grid__layer--body"></div><div class="editor-grid__overlay editor-grid__overlay--top"data-role=editor-grid-top-overlay><div class="editor-grid__track editor-grid__track--x"></div></div><div class="editor-grid__overlay editor-grid__overlay--left"data-role=editor-grid-left-overlay><div class="editor-grid__track editor-grid__track--y"></div></div><div class="editor-grid__overlay editor-grid__overlay--corner"data-role=editor-grid-corner-overlay><div class=editor-grid__track>',
    ),
    Jd = H(
      "<button class=tab data-role=sheet-tab type=button><span class=tab__label>",
    ),
    em = H(
      '<button class="context-menu__item tabs__overflowItem"role=menuitem type=button><span class=tabs__overflowLabel>',
    ),
    tm = H(
      '<button class="tab tabs__measureTab"data-role=sheet-tab-measure tabindex=-1 type=button><span class=tab__label>',
    ),
    nm = H(
      '<div class=context-menu data-role=sheet-context-menu><button class=context-menu__item data-role=sheet-context-add type=button><span class="context-menu__icon codicon codicon-add"></span><span></span></button><button class=context-menu__item data-role=sheet-context-rename type=button><span class="context-menu__icon codicon codicon-edit"></span><span></span></button><button class="context-menu__item context-menu__item--danger"data-role=sheet-context-delete type=button><span class="context-menu__icon codicon codicon-trash"></span><span>',
    ),
    om = H(
      '<button class=context-menu__item data-role=cell-context-find type=button><span class="context-menu__icon codicon codicon-search"></span><span class=context-menu__label></span><span class=context-menu__shortcut data-role=cell-context-find-shortcut>Ctrl/Cmd+F',
    ),
    rm = H(
      '<button class=context-menu__item data-role=cell-context-replace type=button><span class="context-menu__icon codicon codicon-replace"></span><span class=context-menu__label></span><span class=context-menu__shortcut data-role=cell-context-replace-shortcut>Ctrl/Cmd+H',
    ),
    _o = H("<div class=context-menu__separator aria-hidden=true>"),
    lm = H(
      '<button class=context-menu__item data-role=cell-context-filter type=button><span class="context-menu__icon codicon codicon-filter"></span><span class=context-menu__label>',
    ),
    im = H(
      '<button class=context-menu__item data-role=cell-context-edit-comment type=button><span class="context-menu__icon codicon codicon-comment"></span><span class=context-menu__label>',
    ),
    am = H(
      '<button class="context-menu__item context-menu__item--danger"data-role=cell-context-delete-comment type=button><span class="context-menu__icon codicon codicon-trash"></span><span class=context-menu__label>',
    ),
    sm = H(
      '<button class=context-menu__item data-role=cell-context-insert-row-above type=button><span class="context-menu__icon codicon codicon-add"></span><span class=context-menu__label>',
    ),
    um = H(
      '<button class=context-menu__item data-role=cell-context-insert-row-below type=button><span class="context-menu__icon codicon codicon-add"></span><span class=context-menu__label>',
    ),
    cm = H(
      '<button class="context-menu__item context-menu__item--danger"data-role=cell-context-delete-row type=button><span class="context-menu__icon codicon codicon-trash"></span><span class=context-menu__label>',
    ),
    dm = H(
      '<button class=context-menu__item data-role=cell-context-insert-column-left type=button><span class="context-menu__icon codicon codicon-add"></span><span class=context-menu__label>',
    ),
    mm = H(
      '<button class=context-menu__item data-role=cell-context-insert-column-right type=button><span class="context-menu__icon codicon codicon-add"></span><span class=context-menu__label>',
    ),
    fm = H(
      '<button class="context-menu__item context-menu__item--danger"data-role=cell-context-delete-column type=button><span class="context-menu__icon codicon codicon-trash"></span><span class=context-menu__label>',
    ),
    hm = H(
      '<button class=context-menu__item data-role=row-context-height type=button><span class="context-menu__icon codicon codicon-symbol-number"></span><span>',
    ),
    gm = H(
      '<button class=context-menu__item data-role=row-context-insert-above type=button><span class="context-menu__icon codicon codicon-add"></span><span>',
    ),
    wm = H(
      '<button class=context-menu__item data-role=row-context-insert-below type=button><span class="context-menu__icon codicon codicon-add"></span><span>',
    ),
    bm = H(
      '<button class="context-menu__item context-menu__item--danger"data-role=row-context-delete type=button><span class="context-menu__icon codicon codicon-trash"></span><span>',
    ),
    vm = H(
      '<button class=context-menu__item data-role=column-context-width type=button><span class="context-menu__icon codicon codicon-symbol-number"></span><span>',
    ),
    Cm = H(
      '<button class=context-menu__item data-role=column-context-insert-left type=button><span class="context-menu__icon codicon codicon-add"></span><span>',
    ),
    pm = H(
      '<button class=context-menu__item data-role=column-context-insert-right type=button><span class="context-menu__icon codicon codicon-add"></span><span>',
    ),
    ym = H(
      '<button class="context-menu__item context-menu__item--danger"data-role=column-context-delete type=button><span class="context-menu__icon codicon codicon-trash"></span><span>',
    ),
    xm = H("<div class=context-menu>");
  const Ii = globalThis.__XLSX_EDITOR_DEBUG__ === !0;
  function Vi(e) {
    return e ? `${e.sheetKey}:${e.rowNumber}:${e.columnNumber}` : null;
  }
  function zi(e, t, n) {
    return e ? (!t || !n ? !0 : Vi(e) !== Vi(t)) : !1;
  }
  const Fi = 8 / 2,
    _m = 400,
    Sm = 1,
    Rm = 120,
    Oi = 144,
    Em = 32,
    Nm = 800;
  function $m(e) {
    if (!(e instanceof Element)) return !1;
    if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement)
      return !e.readOnly && !e.disabled;
    if (e instanceof HTMLElement && e.isContentEditable) return !0;
    const t = e.closest(
      'input, textarea, [contenteditable="true"], [contenteditable=""]',
    );
    return t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement
      ? !t.readOnly && !t.disabled
      : t instanceof HTMLElement
        ? t.isContentEditable
        : !1;
  }
  function Mm(e) {
    return e instanceof Element
      ? !!e.closest(
          'button, input, textarea, select, a, [role="button"], [role="tab"], .search-strip__input-wrap',
        )
      : !1;
  }
  function So(e) {
    const t = Number(e);
    return Number.isInteger(t) && t >= 1 ? t : null;
  }
  function Ro(e) {
    switch (e.kind) {
      case "cell":
        return `cell:${e.rowNumber}:${e.columnNumber}`;
      case "row":
        return `row:${e.rowNumber}`;
      case "column":
        return `column:${e.columnNumber}`;
    }
  }
  function Wr(e) {
    if (!(e instanceof Element)) return null;
    const t = e.closest('[data-role="grid-cell"]');
    if (t instanceof HTMLElement) {
      const l = So(t.dataset.rowNumber),
        i = So(t.dataset.columnNumber);
      if (l !== null && i !== null)
        return { kind: "cell", rowNumber: l, columnNumber: i };
    }
    const n = e.closest('[data-role="grid-row-header"]');
    if (n instanceof HTMLElement) {
      const l = So(n.dataset.rowNumber);
      if (l !== null) return { kind: "row", rowNumber: l };
    }
    const o = e.closest('[data-role="grid-column-header"]');
    if (o instanceof HTMLElement) {
      const l = So(o.dataset.columnNumber);
      if (l !== null) return { kind: "column", columnNumber: l };
    }
    return null;
  }
  function km(e, t) {
    return e === t
      ? !0
      : !e || !t
        ? e === t
        : e.startRow === t.startRow &&
          e.endRow === t.endRow &&
          e.startColumn === t.startColumn &&
          e.endColumn === t.endColumn;
  }
  function Ir(e) {
    return !!(e && (e.startRow !== e.endRow || e.startColumn !== e.endColumn));
  }
  function Bi(e) {
    return `${We(e.startRow, e.startColumn)}:${We(e.endRow, e.endColumn)}`;
  }
  function wt(e) {
    return e
      ? `${We(e.startRow, e.startColumn)}:${We(e.endRow, e.endColumn)}`
      : "none";
  }
  function Ki(e) {
    return e.length === 0 ? "none" : `${e[0]}-${e[e.length - 1]}`;
  }
  function Gi(e) {
    return e.length === 0 ? "none" : `${Bt(e[0])}-${Bt(e[e.length - 1])}`;
  }
  function Tm(e) {
    const t = e.replace(/\s+/g, " ").trim();
    return t ? (t.length > 36 ? `"${t.slice(0, 33)}..."` : `"${t}"`) : '""';
  }
  function Lm(e) {
    return e
      ? `rows ${e.rowCount}, cols ${e.columnCount}, top-left ${e.topLeftCell}, pane ${e.activePane ?? "none"}`
      : "none";
  }
  function Ui() {
    const e = document.querySelector('[data-role="search-input"]');
    e && (e.focus(), e.select());
  }
  function Pm() {
    const e = document.querySelector('[data-role="replace-input"]');
    e && (e.focus(), e.select());
  }
  function Hm() {
    const e = document.querySelector('[data-role="goto-input"]');
    e && (e.focus(), e.select());
  }
  function Dm() {
    const e = document.activeElement;
    if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement) {
      e.blur();
      return;
    }
    e instanceof HTMLElement && e.isContentEditable && e.blur();
  }
  function qi(e) {
    return Math.round(e * 256) / 256;
  }
  function ji(e) {
    return Math.round(e * 100) / 100;
  }
  function Vr(e) {
    return !e || e.displayRowCount < 1 || e.displayColumnCount < 1
      ? null
      : {
          minRow: 1,
          maxRow: Zu(e),
          minColumn: 1,
          maxColumn: e.displayColumnCount,
        };
  }
  function Am(e, t) {
    if (!t) return null;
    const n = e.window.frozenRowNumbers.includes(t.rowNumber),
      o = e.window.frozenColumnNumbers.includes(t.columnNumber),
      l = n || e.window.rowNumbers.includes(t.rowNumber),
      i = o || e.window.columnNumbers.includes(t.columnNumber);
    return !l || !i
      ? null
      : n && o
        ? "corner"
        : n
          ? "top"
          : o
            ? "left"
            : "body";
  }
  function Rn(e, { appElement: t, panelElement: n } = {}) {
    if (!t || !n) return e;
    const o = 12,
      l = Math.max(o, t.clientWidth - n.offsetWidth - o),
      i = Math.max(o, t.clientHeight - n.offsetHeight - o);
    return {
      left: Math.max(o, Math.min(e.left, l)),
      top: Math.max(o, Math.min(e.top, i)),
    };
  }
  function Eo(e, t) {
    return e.replace(/\{(\w+)\}/g, (n, o) => t[o] ?? "");
  }
  function Wm(e, t, n) {
    return t <= 0
      ? e.length
      : js(e, {
          containerWidth: t,
          getTabWidth: (o) => n[o.key] ?? Rm,
          itemGap: Sm,
          overflowTriggerWidth: Em,
        });
  }
  function Im(e, t) {
    const n = [];
    for (let o = e.startRow; o <= e.endRow; o += 1) {
      const l = [];
      for (let i = e.startColumn; i <= e.endColumn; i += 1) l.push(t(o, i));
      n.push(l.join("	"));
    }
    return n.join(`
`);
  }
  function Vm(e) {
    return e.reduce((t, n) => Math.max(t, n.length), 0);
  }
  function zm(e, t) {
    if (!Ir(t)) return e;
    const n = t.endRow - t.startRow + 1,
      o = t.endColumn - t.startColumn + 1,
      l = Vm(e);
    if (e.length === 1 && l === 1) {
      const i = e[0]?.[0] ?? "";
      return Array.from({ length: n }, () =>
        Array.from({ length: o }, () => i),
      );
    }
    return e.length === n && l === o
      ? Array.from({ length: n }, (i, u) =>
          Array.from({ length: o }, (c, w) => e[u]?.[w] ?? ""),
        )
      : e;
  }
  function Fm(e) {
    const t = e.replaceAll("\r", "").split(`
`);
    return (
      t.length > 0 && t[t.length - 1] === "" && t.pop(),
      t.map((n) => n.split("	"))
    );
  }
  function Om() {
    const e = globalThis.__XLSX_EDITOR_STRINGS__;
    return {
      search: e?.search ?? "Search",
      searchFind: e?.searchFind ?? "Find",
      searchReplace: e?.searchReplace ?? "Replace",
      searchReplaceComingSoon: e?.searchReplaceComingSoon ?? "Coming soon",
      filterSelection: e?.filterSelection ?? "Filter Selection",
      clearFilterRange: e?.clearFilterRange ?? "Clear Filter",
      searchScopeLabel: e?.searchScopeLabel ?? "Search scope:",
      searchScopeSelection: e?.searchScopeSelection ?? "Selected range",
      searchScopeSelectionDisabled:
        e?.searchScopeSelectionDisabled ?? "Select multiple cells to enable",
      searchScopeWholeSheet: e?.searchScopeWholeSheet ?? "Whole sheet",
      searchClose: e?.searchClose ?? "Close",
      loading: e?.loading ?? "Loading editor...",
      reload: e?.reload ?? "Reload",
      save: e?.save ?? "Save",
      readOnly: e?.readOnly ?? "Read-only",
      lockView: e?.lockView ?? "Lock View",
      unlockView: e?.unlockView ?? "Unlock View",
      moreSheets: e?.moreSheets ?? "More",
      addSheet: e?.addSheet ?? "Add Sheet",
      deleteSheet: e?.deleteSheet ?? "Delete Sheet",
      renameSheet: e?.renameSheet ?? "Rename Sheet",
      insertRowAbove: e?.insertRowAbove ?? "Insert Row Above",
      insertRowBelow: e?.insertRowBelow ?? "Insert Row Below",
      deleteRow: e?.deleteRow ?? "Delete Row",
      setRowHeight: e?.setRowHeight ?? "Set Row Height",
      insertColumnLeft: e?.insertColumnLeft ?? "Insert Column Left",
      insertColumnRight: e?.insertColumnRight ?? "Insert Column Right",
      deleteColumn: e?.deleteColumn ?? "Delete Column",
      editComment: e?.editComment ?? "Edit Comment",
      deleteComment: e?.deleteComment ?? "Delete Comment",
      commentPrompt:
        e?.commentPrompt ??
        "Enter a worksheet comment. Leave it empty to remove the comment.",
      commentPromptTitle: e?.commentPromptTitle ?? "Edit Comment",
      commentBlockedByPendingEdits:
        e?.commentBlockedByPendingEdits ??
        "Save or discard pending edits before changing worksheet comments.",
      commentTooltipLabel: e?.commentTooltipLabel ?? "Note",
      commentAuthorLabel: e?.commentAuthorLabel ?? "Author",
      setColumnWidth: e?.setColumnWidth ?? "Set Column Width",
      undo: e?.undo ?? "Undo",
      redo: e?.redo ?? "Redo",
      searchPlaceholder: e?.searchPlaceholder ?? "Search values or formulas",
      replacePlaceholder: e?.replacePlaceholder ?? "Replace in matching cells",
      findPrev: e?.findPrev ?? "Prev Match",
      findNext: e?.findNext ?? "Next Match",
      replaceAll: e?.replaceAll ?? "Replace All",
      replaceCount: e?.replaceCount ?? "Replaced {count} matching cells.",
      replaceNoEditableMatches:
        e?.replaceNoEditableMatches ?? "No editable matching cells were found.",
      replaceNoChanges: e?.replaceNoChanges ?? "No values changed.",
      sortAscending: e?.sortAscending ?? "Sort A to Z",
      sortDescending: e?.sortDescending ?? "Sort Z to A",
      filterSearchPlaceholder: e?.filterSearchPlaceholder ?? "Search values",
      filterSelectAll: e?.filterSelectAll ?? "Select All",
      filterClearColumn: e?.filterClearColumn ?? "Clear Column",
      filterBlankValue: e?.filterBlankValue ?? "(Blanks)",
      filterNoValues: e?.filterNoValues ?? "No values",
      gotoPlaceholder: e?.gotoPlaceholder ?? "A1 or Sheet1!B2",
      goto: e?.goto ?? "Go",
      cancelInput: e?.cancelInput ?? "Cancel",
      selectedCell: e?.selectedCell ?? "Selected Cell",
      multipleCellsSelected:
        e?.multipleCellsSelected ?? "Multiple cells selected",
      noCellSelected: e?.noCellSelected ?? "No cell selected",
      noRowsAvailable: e?.noRowsAvailable ?? "No rows available",
      noSearchMatches: e?.noSearchMatches ?? "No matching cells were found.",
      invalidSearchPattern:
        e?.invalidSearchPattern ?? "The search pattern is invalid.",
      searchMatchFound: e?.searchMatchFound ?? "Found at {address}.",
      searchMatchFoundInSelection:
        e?.searchMatchFoundInSelection ??
        "Found at {address} in selected range {range}.",
      searchMatchSummary: e?.searchMatchSummary ?? "Match {index} of {count}.",
      debugRenderSummary:
        e?.debugRenderSummary ?? "{rowCount} rows {columnCount} cols",
      debugRenderTooltip:
        e?.debugRenderTooltip ??
        "Rendered {rowCount} rows and {columnCount} columns.",
      searchRegex: e?.searchRegex ?? "Regex",
      searchMatchCase: e?.searchMatchCase ?? "Match Case",
      searchWholeWord: e?.searchWholeWord ?? "Whole Word",
      alignLeft: e?.alignLeft ?? "Align Left",
      alignCenter: e?.alignCenter ?? "Align Center",
      alignRight: e?.alignRight ?? "Align Right",
      alignTop: e?.alignTop ?? "Align Top",
      alignMiddle: e?.alignMiddle ?? "Align Middle",
      alignBottom: e?.alignBottom ?? "Align Bottom",
    };
  }
  function Xi() {
    const e = ku(),
      t = 8,
      n = 16,
      [o, l] = J(Pc()),
      [i, u] = J(di()),
      [c, w] = J(null),
      [f, d] = J(null),
      [g, y] = J(null),
      [T, D] = J(null),
      [M, L] = J(null),
      [A, X] = J(null),
      [q, ne] = J(null),
      [fe, O] = J(""),
      [ae, W] = J(!1),
      [Y, G] = J(null),
      [j, Pe] = J(null),
      [ke, je] = J(null),
      [le, nt] = J(null),
      [Je, ot] = J(null),
      [En, Bm] = J(Kt),
      [rt, Qi] = J(!1),
      [Km, Zi] = J(0),
      [Gm, Ji] = J({}),
      [No, Xt] = J(!1),
      [Um, $o] = J(!1),
      k = Om(),
      we = (r) => {
        e.postMessage(r);
      },
      Nn = (r, a = {}) => {
        Ii && we({ type: "reportPerf", event: r, details: a });
      };
    let Ie,
      ea,
      lt,
      $n,
      ta,
      zr,
      it = null,
      Ge = null,
      bt = null,
      Mn = 0,
      at = null;
    const ln = () => {
        Mn && (window.clearTimeout(Mn), (Mn = 0));
      },
      st = () => {
        (ln(), (at = null), ne(null));
      },
      Mo = (r) => {
        if (!r.text) {
          st();
          return;
        }
        const a = {
          key: r.key,
          text: r.text,
          clientX: r.clientX,
          clientY: r.clientY,
        };
        if (r.immediate) {
          (ln(), (at = null), ne(a));
          return;
        }
        if (q()?.key === a.key) {
          (ln(), (at = null), ne(a));
          return;
        }
        if (at?.key === a.key) {
          at = a;
          return;
        }
        (ln(),
          (at = a),
          ne(null),
          (Mn = window.setTimeout(() => {
            ((Mn = 0), !(!at || at.key !== a.key) && (ne(at), (at = null)));
          }, Nm)));
      };
    ml(() => {
      const r = () => {
          Bm(Tu(Kt));
        },
        a = () => {
          Zi(Mr($n));
        },
        s = () => {
          const C = si(zr, {
            itemSelector: '[data-role="sheet-tab-measure"]',
            maxWidth: Oi,
          });
          Ji((B) => (ai(B, C) ? B : C));
        },
        h = (C) => {
          const B = an(),
            te = lt ?? null;
          if (!B || !Ie || !te) return;
          const ve = Rn(B, { appElement: Ie, panelElement: te });
          (ve.left !== B.left || ve.top !== B.top) && kn(ve);
        },
        p = (C, B, te) => {
          if (!it || it.pointerId !== C || !Ie || !lt) return;
          const ve = Ie.getBoundingClientRect();
          kn(
            Rn(
              { left: B - ve.left - it.offsetX, top: te - ve.top - it.offsetY },
              { appElement: Ie, panelElement: lt },
            ),
          );
        },
        z = (C) => {
          it && ((C !== void 0 && it.pointerId !== C) || (it = null));
        },
        de = (C) => {
          if (!Ge || (C !== void 0 && Ge.pointerId !== C)) return;
          const B = Ge,
            te = ue();
          ((Ge = null),
            te &&
              (B.kind === "cell" &&
                !Ct() &&
                Sa(te, { includeOverflowWidth: !1 }),
              we({
                type: "selectCell",
                rowNumber: te.rowNumber,
                columnNumber: te.columnNumber,
              })));
        },
        Z = (C, B = {}) => {
          const te = Je();
          if (te && !(C !== void 0 && te.pointerId !== C)) {
            if ((ot(null), !te.previewRange)) {
              if (B.commit && typeof B.timeStamp == "number") {
                const ve = te.sourceRange;
                if (!!(
                  bt &&
                  bt.rowNumber === ve.endRow &&
                  bt.columnNumber === ve.endColumn &&
                  B.timeStamp >= bt.timeStamp &&
                  B.timeStamp - bt.timeStamp <= _m
                )) {
                  ((bt = null), _f(te.sourceRange));
                  return;
                }
                bt = {
                  rowNumber: ve.endRow,
                  columnNumber: ve.endColumn,
                  timeStamp: B.timeStamp,
                };
                return;
              }
              bt = null;
              return;
            }
            ((bt = null), B.commit && ya(te.sourceRange, te.previewRange));
          }
        },
        oe = (C) => {
          Pn.handleWindowMessage(C);
        },
        pe = (C) => {
          const B = C.target;
          if ((st(), !(B instanceof Element))) {
            (De(null), D(null), L(null));
            return;
          }
          (!Ut(B) &&
            (Wr(B) || B.closest('[data-role="grid-fill-handle"]')) &&
            Dm(),
            He() &&
              !B.closest('[data-role="filter-menu"]') &&
              !B.closest('[data-role="filter-trigger"]') &&
              De(null),
            !(
              B.closest(".context-menu") ||
              B.closest('[data-role="sheet-tab"]') ||
              B.closest('[data-role="sheet-tab-overflow"]')
            ) && (D(null), L(null)));
        },
        be = (C) => {
          const B = ke();
          if (B?.isDragging && B.pointerId === C.pointerId) {
            if ((C.buttons & 1) === 0) {
              rl(C.pointerId, { commit: !0 });
              return;
            }
            (C.preventDefault(), Ef(C.pointerId, C.clientX));
            return;
          }
          const te = le();
          if (te?.isDragging && te.pointerId === C.pointerId) {
            if ((C.buttons & 1) === 0) {
              ll(C.pointerId, { commit: !0 });
              return;
            }
            (C.preventDefault(), Nf(C.pointerId, C.clientY));
            return;
          }
          p(C.pointerId, C.clientX, C.clientY);
          const ve = Je();
          if (ve && ve.pointerId === C.pointerId) {
            if ((C.buttons & 1) === 0) {
              Z(C.pointerId, { commit: !0 });
              return;
            }
            const tt = Wr(C.target);
            if (!tt || tt.kind !== "cell") return;
            Sf(tt);
            return;
          }
          if (!Ge || Ge.pointerId !== C.pointerId) return;
          if ((C.buttons & 1) === 0) {
            de(C.pointerId);
            return;
          }
          const mt = Wr(C.target);
          mt && Rf(mt);
        },
        ye = (C) => {
          (rl(C.pointerId, { commit: !0 }),
            ll(C.pointerId, { commit: !0 }),
            z(C.pointerId),
            Z(C.pointerId, { commit: !0, timeStamp: C.timeStamp }),
            de(C.pointerId));
        },
        xe = (C) => {
          (rl(C.pointerId),
            ll(C.pointerId),
            z(C.pointerId),
            Z(C.pointerId),
            de(C.pointerId));
        },
        Oe = (C) => {
          const B = vt();
          if (Ut(C.target) || j() || !V() || !B) return;
          const te = Im(B, Vo);
          te &&
            (C.preventDefault(), C.clipboardData?.setData("text/plain", te));
        },
        dt = (C) => {
          if (Ut(C.target) || j() || !V() || !ue() || !Q().canEdit) return;
          const B = C.clipboardData?.getData("text/plain");
          B && (C.preventDefault(), xf(Fm(B)));
        },
        Ve = () => {
          (r(), h(), a(), s(), ln(), ne((C) => C && { ...C }));
        },
        Te = (C) => {
          if (C.defaultPrevented) return;
          const B = C.key.toLowerCase(),
            te = C.metaKey || C.ctrlKey,
            ve = $m(C.target);
          if (C.key === "Escape") {
            if (A()) {
              (C.preventDefault(), Fn());
              return;
            }
            if (He()) {
              (C.preventDefault(), De(null));
              return;
            }
            if (T() || M()) {
              (C.preventDefault(), D(null), L(null));
              return;
            }
            if (kt() && !ve) {
              (C.preventDefault(), ct());
              return;
            }
            if (j()) return;
            (D(null), L(null));
            return;
          }
          if (!C.altKey && te && B === "s") {
            (C.preventDefault(), Ma());
            return;
          }
          if (!C.altKey && te && !j()) {
            if (B === "f") {
              (C.preventDefault(), zn("find"));
              return;
            }
            if (B === "h") {
              (C.preventDefault(), zn("replace"));
              return;
            }
          }
          if (!C.altKey && te && !ve) {
            if (B === "g" && !j()) {
              (C.preventDefault(), Hm());
              return;
            }
            if (B === "z" && !C.shiftKey) {
              wa() && (C.preventDefault(), sa());
              return;
            }
            if (
              (B === "z" && C.shiftKey) ||
              (B === "y" && C.ctrlKey && !C.metaKey && !C.shiftKey)
            ) {
              ba() && (C.preventDefault(), ua());
              return;
            }
          }
          if (ve || j()) return;
          if (!C.altKey && !C.ctrlKey && !C.metaKey && C.shiftKey)
            switch (C.key) {
              case "ArrowUp":
              case "ArrowDown":
              case "ArrowLeft":
              case "ArrowRight":
                (C.preventDefault(), xa(C.key, { extend: !0 }));
                return;
            }
          if (C.altKey || C.ctrlKey || C.metaKey || C.shiftKey) return;
          if (jc(C.key)) {
            (C.preventDefault(), yf());
            return;
          }
          const mt = Xc(C.key);
          if (mt) {
            (C.preventDefault(), pf(mt));
            return;
          }
          Si(C.key) && (C.preventDefault(), xa(C.key));
        };
      (window.addEventListener("message", oe),
        window.addEventListener("pointerdown", pe),
        window.addEventListener("pointermove", be),
        window.addEventListener("pointerup", ye),
        window.addEventListener("pointercancel", xe),
        document.addEventListener("keydown", Te),
        window.addEventListener("keydown", Te),
        window.addEventListener("resize", Ve),
        window.visualViewport?.addEventListener("resize", Ve),
        document.addEventListener("copy", Oe),
        document.addEventListener("paste", dt),
        e.postMessage($u()),
        r(),
        a(),
        s());
      const Qe =
        typeof ResizeObserver > "u"
          ? null
          : new ResizeObserver(() => {
              (r(), a(), s());
            });
      (Qe?.observe(document.body),
        $n && Qe?.observe($n),
        wn(() => {
          (Pn.disposePendingActiveSheetDataRequests(),
            ln(),
            window.removeEventListener("message", oe),
            window.removeEventListener("pointerdown", pe),
            window.removeEventListener("pointermove", be),
            window.removeEventListener("pointerup", ye),
            window.removeEventListener("pointercancel", xe),
            document.removeEventListener("keydown", Te),
            window.removeEventListener("keydown", Te),
            window.removeEventListener("resize", Ve),
            window.visualViewport?.removeEventListener("resize", Ve),
            document.removeEventListener("copy", Oe),
            document.removeEventListener("paste", dt),
            Qe?.disconnect());
        }));
    });
    const Q = () => o().document.workbook,
      ue = () => o().ui.selection,
      Ee = () => Q().activeSheet,
      V = P(() => {
        const r = Ee();
        return r
          ? {
              ...r,
              dataMode: r.dataMode ?? "full",
              loadedRange: r.loadedRange ?? Ni(r),
              columns: r.columns ?? [],
              cells: r.cells ?? {},
            }
          : null;
      }),
      vt = P(() => Ci(ue(), g())),
      Ct = P(() => {
        const r = vt();
        return Ir(r) ? r : null;
      }),
      {
        sheetFilterStates: qm,
        setSheetFilterStates: na,
        filterMenu: He,
        setFilterMenu: De,
        searchOpen: kt,
        setSearchOpen: oa,
        searchPanelPosition: an,
        setSearchPanelPosition: kn,
        searchMode: Tn,
        setSearchMode: Fr,
        searchQuery: Ln,
        setSearchQuery: jm,
        replaceQuery: ra,
        setReplaceQuery: Xm,
        gotoReference: la,
        setGotoReference: ko,
        isEditingGotoReference: Ym,
        setIsEditingGotoReference: Or,
        searchOptions: Tt,
        setSearchOptions: Qm,
        searchFeedback: Br,
        setSearchFeedback: Xe,
        searchScopeSummary: Zm,
        canRunSearch: ia,
        canRunReplace: aa,
        searchFeedbackClass: Jm,
        createSearchFeedback: ef,
      } = od({
        strings: k,
        activeSheetView: V,
        selectionRange: () => Ct(),
        workbookCanEdit: () => Q().canEdit,
      }),
      Pn = ld({
        activeSheetView: V,
        setSession: l,
        setIsSaving: Qi,
        handleSearchResult: (r) => {
          (Xe(ef(r)),
            r.status === "matched" &&
              r.match &&
              (ko(We(r.match.rowNumber, r.match.columnNumber)),
              el(r.match, r.scope)));
        },
        reportPerf: Nn,
        postMessage: we,
      }),
      {
        pendingUndoHistory: tf,
        pendingRedoHistory: nf,
        applyPendingEditChanges: sn,
        syncFromSessionDrafts: of,
        undoPendingEdits: sa,
        redoPendingEdits: ua,
      } = nd({
        session: o,
        setSession: l,
        hasWorkbookPendingEdits: () => Q().hasPendingEdits,
        canUndoShellEdits: () => Yt().canUndo,
        canRedoShellEdits: () => Yt().canRedo,
        postMessage: we,
        clearFilterUi: () => {
          (na({}), De(null));
        },
      }),
      ut = P(() => Je()?.sourceRange ?? vt()),
      Lt = P(() => Je()?.previewRange ?? null),
      ca = P(() => {
        const r = ue();
        return r ? `${r.rowNumber}:${r.columnNumber}` : null;
      }),
      To = P(() => {
        const r = V(),
          a = ue();
        return !r || !a || Ct() || !Q().canEdit
          ? null
          : {
              sheetKey: r.key,
              rowNumber: a.rowNumber,
              columnNumber: a.columnNumber,
            };
      });
    let Lo = null,
      Po = null,
      Ho = !1,
      da;
    const rf = (r) => (r ? `${r.rowNumber}:${r.columnNumber}` : null),
      lf = (r) => {
        ((Ho = rf(r.focusCell) !== ca()), d(r.anchorCell), y(r.selectionRange));
      },
      Do = (r) => {
        u((a) => ju(a, Uc(r)));
      };
    let Ao = null,
      Wo = null,
      un = null,
      Hn = null;
    const af = (r) => {
      if (((Ao = r), (Wo ??= performance.now()), un !== null)) return;
      un = (
        globalThis.requestAnimationFrame?.bind(globalThis) ??
        ((s) => globalThis.setTimeout(() => s(Date.now()), 0))
      )(() => {
        un = null;
        const s = Ao,
          h = Wo;
        if (((Ao = null), (Wo = null), !s)) return;
        const p = performance.now();
        Do(s);
        const z = h === null ? null : Number((p - h).toFixed(2)),
          de = Number((performance.now() - p).toFixed(2));
        ((z !== null && z >= n) || de >= t) &&
          Nn("viewportSync:slow", {
            queueDelayMs: z,
            syncDurationMs: de,
            scrollTop: s.scrollTop,
            scrollLeft: s.scrollLeft,
            clientHeight: s.clientHeight,
            clientWidth: s.clientWidth,
            activeSheetKey: V()?.key ?? null,
            loadedCellCount: Object.keys(V()?.cells ?? {}).length,
            loadedRange: wt(jt(V())),
          });
      });
    };
    (wn(() => {
      if (un === null) return;
      ((
        globalThis.cancelAnimationFrame?.bind(globalThis) ??
        ((a) => globalThis.clearTimeout(a))
      )(un),
        (un = null),
        (Ao = null),
        (Wo = null));
    }),
      Se(() => {
        const r = j(),
          a = Ee(),
          s = ue();
        r &&
          (!a ||
            a.key !== r.sheetKey ||
            !s ||
            s.rowNumber !== r.rowNumber ||
            s.columnNumber !== r.columnNumber) &&
          Pe(null);
      }),
      Se(() => {
        const r = Q().activeSheet?.key ?? null;
        r !== da && ((da = r), Xe(null), De(null), D(null), L(null), ot(null));
      }),
      Se(() => {
        Pn.reconcileActiveSheetDataRequests();
      }),
      Se(() => {
        (Q().sheets.length,
          Xr(),
          bf(),
          queueMicrotask(() => {
            Zi(Mr($n));
            const r = si(zr, {
              itemSelector: '[data-role="sheet-tab-measure"]',
              maxWidth: Oi,
            });
            Ji((a) => (ai(a, r) ? a : r));
          }));
      }),
      Se(() => {
        (Xr(), Q().sheets.length, Wn().hasOverflow, Xt(!1));
      }),
      Se(() => {
        if (!No()) return;
        const r = (s) => {
            const h = s.target;
            h instanceof Node && (ta?.contains(h) || Xt(!1));
          },
          a = (s) => {
            s.key === "Escape" && Xt(!1);
          };
        (document.addEventListener("pointerdown", r),
          document.addEventListener("keydown", a),
          wn(() => {
            (document.removeEventListener("pointerdown", r),
              document.removeEventListener("keydown", a));
          }));
      }),
      Se(() => {
        const r = ke();
        if (!r) return;
        const a = V();
        if (!a || r.sheetKey !== a.key) {
          je(null);
          return;
        }
        if (r.isDragging) return;
        qi(a.columnWidths?.[r.columnNumber - 1] ?? 0) ===
          nl(r.previewPixelWidth) && je(null);
      }),
      Se(() => {
        const r = le();
        if (!r) return;
        const a = V();
        if (!a || r.sheetKey !== a.key) {
          nt(null);
          return;
        }
        if (r.isDragging) return;
        ji(a.rowHeights?.[String(r.rowNumber)] ?? 16) ===
          ol(r.previewPixelHeight) && nt(null);
      }),
      Se(() => {
        const r = Ee()?.key ?? null,
          a = c();
        if (!r || !a) return;
        Do(a);
        let s = null;
        (typeof ResizeObserver < "u" &&
          ((s = new ResizeObserver(() => {
            Do(a);
          })),
          s.observe(a)),
          wn(() => {
            s?.disconnect();
          }));
      }),
      Se(() => {
        kt() || ((it = null), (lt = void 0));
      }),
      Se(() => {
        const r = an();
        if (!kt() || !r || !Ie || !lt) return;
        const a = Rn(r, { appElement: Ie, panelElement: lt });
        (a.left !== r.left || a.top !== r.top) && kn(a);
      }),
      Se(() => {
        const r = ca();
        if (!r) {
          ((Ho = !1), d(null), y(null));
          return;
        }
        if (Ho) {
          Ho = !1;
          return;
        }
        const [a, s] = r.split(":"),
          h = Number(a),
          p = Number(s);
        (d({ rowNumber: h, columnNumber: p }), y(null));
      }));
    const ma = P(() => {
      const r = ue();
      if (!r) return "";
      const a = Ct();
      return a
        ? `${We(a.startRow, a.startColumn)}:${We(a.endRow, a.endColumn)}`
        : r.address;
    });
    (Se(() => {
      const r = ma();
      Ym() || ko(r);
    }),
      Se(() => {
        of();
      }));
    const Io = (r, a) => {
        const s = V();
        return s ? (s.cells[Ke(r, a)]?.displayValue ?? "") : "";
      },
      Vo = (r, a) => {
        const s = V();
        return s
          ? (qt(o().ui.editingDrafts.pendingEdits, s.key, r, a) ?? Io(r, a))
          : "";
      },
      sf = () => {
        const r = V();
        return r
          ? o()
              .ui.editingDrafts.pendingEdits.filter((a) => a.sheetKey === r.key)
              .map((a) => ({
                rowNumber: a.rowNumber,
                columnNumber: a.columnNumber,
                value: a.value,
              }))
          : [];
      },
      uf = () => {
        const r = V();
        if (!r) return {};
        if (!Ye()) return r.cells;
        const s = new Set(
          (Kr()?.visibleRows ?? []).filter((h) => h <= r.rowCount),
        );
        return Object.fromEntries(
          Object.entries(r.cells).filter(([, h]) => s.has(h.rowNumber)),
        );
      },
      cn = () => {
        const r = V();
        return r
          ? {
              rowCount: r.rowCount,
              columnCount: r.columnCount,
              getCellValue: Vo,
            }
          : null;
      },
      cf = (r) => {
        const a = qm();
        return Object.hasOwn(a, r) ? (a[r] ?? null) : void 0;
      },
      Ye = P(() => {
        const r = V(),
          a = cn();
        if (!r || !a) return null;
        const s = cf(r.key) ?? gu(r.autoFilter ?? null);
        if (!s) return null;
        const h = lo(a, s.range);
        return h ? { ...s, range: h } : null;
      }),
      Kr = P(() => {
        const r = V(),
          a = cn(),
          s = Ye();
        return !r || !a || !s ? null : ei(a, s);
      }),
      fa = P(() =>
        Ec({
          activeSheetKey: Ee()?.key ?? null,
          selection: ue(),
          editingCell: j(),
          pendingEdits: o().ui.editingDrafts.pendingEdits,
        }),
      ),
      zo = P(() => fa()),
      df = P(() =>
        ue()
          ? Ct() && fa().length === 0
            ? k.multipleCellsSelected
            : ""
          : k.noCellSelected,
      ),
      ha = () => {
        const r = V(),
          a = ue();
        return !r || !a || Ct()
          ? null
          : Tr({
              activeSheet: r,
              rowNumber: a.rowNumber,
              columnNumber: a.columnNumber,
              canEdit: Q().canEdit,
              pendingEdits: o().ui.editingDrafts.pendingEdits,
            });
      },
      Fo = P(() => !!ha());
    Se(() => {
      const r = zo(),
        a = ae(),
        s = Y(),
        h = To(),
        p = Fo();
      if (a && zi(s, h, p)) {
        (W(!1), G(null), O(r));
        return;
      }
      a || O(r);
    });
    const Gr = P(() =>
        jl(
          o().ui.editingDrafts.pendingEdits,
          o().ui.editingDrafts.savedPendingEdits,
        ),
      ),
      pt = P(() => _r(o().ui.editingDrafts, Q().hasPendingEdits)),
      Oo = (r) => (r.trim().length === 0 ? null : r),
      mf = P(() => {
        const r = A();
        return r ? Oo(r.draftText) !== Oo(r.initialText) : !1;
      });
    Se(() => {
      A() &&
        queueMicrotask(() => {
          const a = ea;
          if (!a) return;
          a.focus();
          const s = a.value.length;
          a.setSelectionRange(s, s);
        });
    });
    const Ue = P(() => {
      const r = V();
      if (!r) return ((Lo = null), null);
      const a = Kr(),
        s = ke(),
        h = le(),
        p =
          s?.sheetKey === r.key
            ? (() => {
                const pe = [...(r.columnWidths ?? [])];
                return ((pe[s.columnNumber - 1] = nl(s.previewPixelWidth)), pe);
              })()
            : r.columnWidths,
        z =
          h?.sheetKey === r.key
            ? {
                ...(r.rowHeights ?? {}),
                [String(h.rowNumber)]: ol(h.previewPixelHeight),
              }
            : r.rowHeights,
        de = performance.now(),
        Z = Xu(
          {
            ...Gc(r),
            rowHeaderLabelCount: r.rowCount + br,
            ...(a
              ? { visibleRows: a.visibleRows, hiddenRows: a.hiddenRows }
              : null),
            columnWidths: p,
            rowHeights: z,
            maximumDigitWidth: En(),
          },
          i(),
        ),
        oe = Number((performance.now() - de).toFixed(2));
      return (
        oe >= t &&
          Nn("gridMetrics:slow", {
            durationMs: oe,
            sheetKey: r.key,
            dataMode: on(r),
            rowCount: r.rowCount,
            columnCount: r.columnCount,
            loadedCellCount: Object.keys(r.cells).length,
            loadedRange: wt(jt(r)),
            neededRange: wt(Co(Z, r)),
            scrollTop: Z.viewport.scrollTop,
            scrollLeft: Z.viewport.scrollLeft,
            renderedRowCount:
              Z.window.frozenRowNumbers.length + Z.window.rowNumbers.length,
            renderedColumnCount:
              Z.window.frozenColumnNumbers.length +
              Z.window.columnNumbers.length,
            hasFilteredRows: !!a,
          }),
        (Lo = Qu(Lo, Z)),
        Lo
      );
    });
    Se(() => {
      const r = V(),
        a = Ue();
      if (!r || !a || on(r) === "full") {
        Hn = null;
        return;
      }
      const s = Co(a, r);
      if (!s) {
        Hn = null;
        return;
      }
      const h = jt(r),
        p =
          ed(a, r, { rowBufferMultiplier: 3, columnBufferMultiplier: 2 }) ?? s,
        z = !vo(h, s),
        de =
          !z &&
          !vo(h, p) &&
          Jc(h, s, r, {
            rowThreshold:
              a.window.frozenRowNumbers.length + a.window.rowNumbers.length,
            columnThreshold:
              a.window.frozenColumnNumbers.length +
              a.window.columnNumbers.length,
          });
      if (!z && !de) {
        Hn = null;
        return;
      }
      const Z = z ? "windowRequest:needed" : "windowRequest:prefetch",
        oe = wt(h),
        pe = wt(s),
        be = wt(p),
        ye = [Z, r.key, oe, pe, be].join("|");
      (ye !== Hn &&
        ((Hn = ye),
        Nn(Z, {
          sheetKey: r.key,
          dataMode: on(r),
          scrollTop: a.viewport.scrollTop,
          scrollLeft: a.viewport.scrollLeft,
          loadedCellCount: Object.keys(r.cells).length,
          loadedRange: oe,
          neededRange: pe,
          requestRange: be,
          renderedRowRange: Ki([
            ...a.window.frozenRowNumbers,
            ...a.window.rowNumbers,
          ]),
          renderedColumnRange: Gi([
            ...a.window.frozenColumnNumbers,
            ...a.window.columnNumbers,
          ]),
        })),
        Cf("window", p));
    });
    const Ur = P(() => {
        if (!Ii) return null;
        const r = Ue(),
          a = V();
        if (!r || !a) return null;
        const s = o().ui.editingDrafts.pendingEdits,
          h = ue(),
          p = Ct(),
          z = j(),
          de = Kr(),
          Z = on(a),
          oe = jt(a),
          pe = Co(r, a),
          be = [...r.window.frozenRowNumbers, ...r.window.rowNumbers],
          ye = [...r.window.frozenColumnNumbers, ...r.window.columnNumbers],
          xe = Ye(),
          Oe = He()?.sheetKey === a.key ? He() : null,
          dt = [
            Tt().isRegexp ? "regex" : null,
            Tt().matchCase ? "case" : null,
            Tt().wholeWord ? "whole" : null,
          ].filter((Te) => Te !== null),
          Ve = kt()
            ? [
                "open",
                Tn(),
                fn(),
                Tm(Ln()),
                ...(dt.length > 0 ? [dt.join(",")] : []),
              ].join(" · ")
            : "closed";
        return {
          dataMode: Z,
          renderedRowCount:
            r.window.frozenRowNumbers.length + r.window.rowNumbers.length,
          renderedColumnCount:
            r.window.frozenColumnNumbers.length + r.window.columnNumbers.length,
          frozenRenderedRowCount: r.window.frozenRowNumbers.length,
          frozenRenderedColumnCount: r.window.frozenColumnNumbers.length,
          scrollableRenderedRowCount: r.window.rowNumbers.length,
          scrollableRenderedColumnCount: r.window.columnNumbers.length,
          renderedRowRangeLabel: Ki(be),
          renderedColumnRangeLabel: Gi(ye),
          viewportHeight: r.viewport.viewportHeight,
          viewportWidth: r.viewport.viewportWidth,
          scrollTop: r.viewport.scrollTop,
          scrollLeft: r.viewport.scrollLeft,
          sheetKey: a.key,
          sheetRowCount: a.rowCount,
          sheetColumnCount: a.columnCount,
          loadedCellCount: Object.keys(a.cells).length,
          loadedRangeLabel: wt(oe),
          neededRangeLabel: wt(pe),
          loadedRangeCoversNeededRange: vo(oe, pe),
          freezePaneLabel: Lm(a.freezePane),
          viewLockLabel: Ei(a.freezePane)
            ? `on (${a.freezePane?.rowCount ?? 0} rows, ${a.freezePane?.columnCount ?? 0} cols)`
            : "off",
          visibleSheetRowCount: de?.visibleRows.length ?? a.rowCount,
          hiddenSheetRowCount: de?.hiddenRows.length ?? 0,
          filterLabel: xe
            ? `active ${Bi(xe.range)}${Oe ? ` · menu ${Bt(Oe.columnNumber)}` : ""}`
            : Oe
              ? `menu ${Bt(Oe.columnNumber)}`
              : "inactive",
          filterSortLabel: xe?.sort
            ? `${Bt(xe.sort.columnNumber)} ${xe.sort.direction}`
            : null,
          searchLabel: Ve,
          pendingDraftCount: s.length,
          hasWorkbookPendingEdits: Q().hasPendingEdits,
          selectionLabel: p ? Bi(p) : (h?.address ?? "none"),
          editingCellLabel: z ? We(z.rowNumber, z.columnNumber) : null,
        };
      }),
      ff = P(() => {
        const r = Ur();
        return r
          ? Eo(k.debugRenderSummary, {
              rowCount: String(r.renderedRowCount),
              columnCount: String(r.renderedColumnCount),
            })
          : null;
      }),
      ga = P(() => {
        const r = Ur();
        return r
          ? [
              {
                text: Eo(k.debugRenderTooltip, {
                  rowCount: String(r.renderedRowCount),
                  columnCount: String(r.renderedColumnCount),
                }),
                indent: 0,
              },
              { text: `Mode: ${r.dataMode}`, indent: 0 },
              {
                text: `Sheet: ${r.sheetKey} (${r.sheetRowCount}x${r.sheetColumnCount})`,
                indent: 0,
              },
              { text: `Loaded range: ${r.loadedRangeLabel}`, indent: 0 },
              { text: `Loaded cells: ${r.loadedCellCount}`, indent: 0 },
              { text: `Needed window: ${r.neededRangeLabel}`, indent: 0 },
              {
                text:
                  r.dataMode === "window"
                    ? `Window covered: ${r.loadedRangeCoversNeededRange ? "yes" : "no"}`
                    : "Window covered: n/a (full payload)",
                indent: 0,
              },
              { text: `Freeze pane: ${r.freezePaneLabel}`, indent: 0 },
              { text: `View lock: ${r.viewLockLabel}`, indent: 0 },
              {
                text: `Viewport: ${r.viewportWidth}x${r.viewportHeight}`,
                indent: 0,
              },
              {
                text: `Scroll: top ${Math.round(r.scrollTop)}, left ${Math.round(r.scrollLeft)}`,
                indent: 0,
              },
              { text: `Render rows: ${r.renderedRowCount} total`, indent: 0 },
              {
                text: `Frozen ${r.frozenRenderedRowCount}, scroll ${r.scrollableRenderedRowCount}`,
                indent: 1,
              },
              { text: `Range ${r.renderedRowRangeLabel}`, indent: 1 },
              {
                text: `Render cols: ${r.renderedColumnCount} total`,
                indent: 0,
              },
              {
                text: `Frozen ${r.frozenRenderedColumnCount}, scroll ${r.scrollableRenderedColumnCount}`,
                indent: 1,
              },
              { text: `Range ${r.renderedColumnRangeLabel}`, indent: 1 },
              {
                text: `Filter rows: visible ${r.visibleSheetRowCount}, hidden ${r.hiddenSheetRowCount}`,
                indent: 0,
              },
              { text: `Filter: ${r.filterLabel}`, indent: 0 },
              ...(r.filterSortLabel
                ? [{ text: `Sort: ${r.filterSortLabel}`, indent: 1 }]
                : []),
              { text: `Search: ${r.searchLabel}`, indent: 0 },
              { text: `Selection: ${r.selectionLabel}`, indent: 0 },
              { text: `Editing: ${r.editingCellLabel ?? "none"}`, indent: 0 },
              {
                text: `Pending edits: drafts ${r.pendingDraftCount}, workbook ${r.hasWorkbookPendingEdits ? "yes" : "no"}`,
                indent: 0,
              },
            ]
          : [];
      }),
      qr = P(() => {
        const r = Ue(),
          a = V();
        if (!r || !a) return null;
        const s = new Set(),
          h = new Set();
        for (const p of Gr())
          p.sheetKey === a.key && (s.add(p.rowNumber), h.add(p.columnNumber));
        return tc({
          metrics: r,
          columnLabels: a.columns,
          selectedRowNumber: ue()?.rowNumber ?? null,
          selectedColumnNumber: ue()?.columnNumber ?? null,
          selectionRange: vt(),
          pendingRowNumbers: s,
          pendingColumnNumbers: h,
        });
      }),
      Dn = P(() => {
        const r = Ue(),
          a = V();
        if (!r || !a) return ((Po = null), null);
        const s = performance.now(),
          h = xc({
            metrics: r,
            activeSheet: a,
            pendingEdits: o().ui.editingDrafts.pendingEdits,
            pendingMarkerKeys: new Set(
              Gr()
                .filter((z) => z.sheetKey === a.key)
                .map((z) => Ke(z.rowNumber, z.columnNumber)),
            ),
            selection: ue(),
            filterState: Ye(),
          }),
          p = Number((performance.now() - s).toFixed(2));
        return (
          p >= t &&
            Nn("cellLayers:slow", {
              durationMs: p,
              sheetKey: a.key,
              loadedCellCount: Object.keys(a.cells).length,
              loadedRange: wt(jt(a)),
              scrollTop: r.viewport.scrollTop,
              scrollLeft: r.viewport.scrollLeft,
              bodyCellLayerCount: h.body.length,
              topFrozenCellLayerCount: h.top.length,
              leftFrozenCellLayerCount: h.left.length,
              cornerFrozenCellLayerCount: h.corner.length,
            }),
          (Po = _c(Po, h)),
          Po
        );
      }),
      An = P(() => {
        const r = Br();
        return (
          r?.status === "matched" ||
          r?.status === "replaced" ||
          r?.status === "no-change"
        );
      }),
      Bo = P(() => {
        const r = Ue();
        return r
          ? Bc({
              metrics: r,
              selection: ue(),
              selectionRangeOverride: g(),
              forcePrimaryRect: An(),
            })
          : null;
      }),
      hf = P(() => {
        const r = ut();
        if (!r || !Q().canEdit || j()) return !1;
        for (let a = r.startRow; a <= r.endRow; a += 1)
          for (let s = r.startColumn; s <= r.endColumn; s += 1)
            if (Jr(a, s)) return !0;
        return !1;
      }),
      Pt = P(() => {
        const r = Ue(),
          a = ut();
        if (!r || !a || !hf()) return null;
        const s = { rowNumber: a.endRow, columnNumber: a.endColumn },
          h = Am(r, s);
        return h
          ? {
              layer: h,
              rowNumber: s.rowNumber,
              columnNumber: s.columnNumber,
              left:
                r.rowHeaderWidth +
                yn(r.columnLayout, s.columnNumber) +
                $t(r.columnLayout, s.columnNumber) -
                Fi,
              top:
                r.headerHeight +
                (so(r, s.rowNumber) ?? 0) +
                (uo(r, s.rowNumber) ?? 0) -
                Fi,
            }
          : null;
      }),
      dn = P(() => gc({ activeSheet: V(), selection: ue() })),
      et = P(
        () =>
          Q().canEdit && Q().format !== "csv" && Q().format !== "yaml-table",
      ),
      Ko = P(() => Q().canEdit),
      mn = P(() => !!(et() && ue() && !rt())),
      Go = P(() => Ei(V()?.freezePane)),
      gf = P(() => (Go() ? k.unlockView : k.lockView)),
      Yt = P(() => Lu(Q())),
      wa = P(() => tf().length > 0 || Yt().canUndo),
      ba = P(() => nf().length > 0 || Yt().canRedo),
      jr = P(() => Au({ canEdit: et(), sheetCount: Q().sheets.length })),
      wf = P(() => {
        const r = M();
        if (!r) return null;
        const a = r.kind === "cell" ? 344 : 168;
        return {
          left: `${Math.max(8, Math.min(r.x, window.innerWidth - 212))}px`,
          top: `${Math.max(8, Math.min(r.y, window.innerHeight - a))}px`,
        };
      }),
      Xr = P(() => Q().sheets.find((r) => r.isActive)?.key ?? null),
      Uo = P(() => {
        const r = new Set();
        for (const a of Gr()) r.add(a.sheetKey);
        return r;
      }),
      bf = P(() => Array.from(Uo()).sort().join("\0")),
      Wn = P(() => Al(Q().sheets, Wm(Q().sheets, Km(), Gm()))),
      Yr = P(() => {
        const r = V(),
          a = cn();
        if (!r || !a) return null;
        const s = vt();
        return Ir(s)
          ? Jl({ rowCount: r.rowCount, columnCount: r.columnCount }, s)
          : fu(a, ue());
      }),
      Qr = P(() => !!Ye()),
      va = P(
        () =>
          Q().format !== "csv" &&
          Q().format !== "yaml-table" &&
          (!!Yr() || Qr()),
      ),
      Ca = P(() =>
        Yr()
          ? k.filterSelection
          : Qr()
            ? k.clearFilterRange
            : k.filterSelection,
      ),
      vf = P(() => {
        const r = cn(),
          a = Ye(),
          s = He();
        return !r || !a || !s ? [] : vu(r, a, s.columnNumber);
      }),
      qo = P(() => T()?.sheetKey ?? null),
      fn = P(() => (Ct() ? "selection" : "sheet")),
      Zr = P(() => (fn() === "selection" ? Ct() : null)),
      Cf = Pn.requestActiveSheetData,
      In = Pn.ensureActiveSheetData,
      pa = (r) => {
        (D(null), Xt(!1), we(Du(r)));
      },
      Jr = (r, a) => {
        const s = V(),
          h = Ue();
        return !s ||
          !h ||
          !Q().canEdit ||
          ao(h, r) === null ||
          a < 1 ||
          a > h.displayColumnCount
          ? !1
          : !s.cells[Ke(r, a)]?.formula;
      },
      ya = (r, a) => {
        const s = V();
        if (!s) return !1;
        const h = au({
          sheetKey: s.key,
          sourceRange: r,
          previewRange: a,
          getCellValue: Vo,
          getModelValue: Io,
          canEditCell: Jr,
        });
        return sn(h);
      },
      qe = () => {
        const r = j();
        r &&
          (Pe(null),
          sn([
            {
              sheetKey: r.sheetKey,
              rowNumber: r.rowNumber,
              columnNumber: r.columnNumber,
              modelValue: r.modelValue,
              beforeValue:
                qt(
                  o().ui.editingDrafts.pendingEdits,
                  r.sheetKey,
                  r.rowNumber,
                  r.columnNumber,
                ) ?? r.modelValue,
              afterValue: r.draftValue,
            },
          ]));
      },
      jo = () => {
        Pe(null);
      },
      Xo = (r) => {
        Pe((a) => a && { ...a, draftValue: r });
      },
      xa = (r, a = {}) => {
        const s = V(),
          h = Ue();
        if (!s || !h) return;
        const p = Si(r);
        if (!p) return;
        const z = Yc({
          activeSheet: s,
          selection: ue(),
          delta: p,
          ...(h.rowState.kind === "filtered"
            ? {
                visibleRowNumbers: h.rowState.actualRowNumbers.filter(
                  (de) => de <= s.rowCount,
                ),
              }
            : null),
        });
        z && Vn(z.rowNumber, z.columnNumber, { reveal: !0, extend: a.extend });
      },
      pf = (r) => {
        const a = V(),
          s = Ue();
        if (!a || !s) return;
        const h = Qc({
          activeSheet: a,
          selection: ue(),
          direction: r,
          visibleRowCount: yr(s.viewport.viewportHeight, s.rowLayout),
          ...(s.rowState.kind === "filtered"
            ? {
                visibleRowNumbers: s.rowState.actualRowNumbers.filter(
                  (p) => p <= a.rowCount,
                ),
              }
            : null),
        });
        h && Vn(h.rowNumber, h.columnNumber, { reveal: !0 });
      },
      yf = () => {
        const r = V(),
          a = ue();
        if (!r || !a) return;
        const s = Tr({
          activeSheet: r,
          rowNumber: a.rowNumber,
          columnNumber: a.columnNumber,
          canEdit: Q().canEdit,
          pendingEdits: o().ui.editingDrafts.pendingEdits,
        });
        s &&
          sn([
            {
              sheetKey: s.sheetKey,
              rowNumber: s.rowNumber,
              columnNumber: s.columnNumber,
              modelValue: s.modelValue,
              beforeValue:
                qt(
                  o().ui.editingDrafts.pendingEdits,
                  s.sheetKey,
                  s.rowNumber,
                  s.columnNumber,
                ) ?? s.modelValue,
              afterValue: "",
            },
          ]);
      },
      xf = (r) => {
        const a = vt(),
          s = V();
        if (!s || !a || r.length === 0 || !Q().canEdit) return;
        const h = zm(r, a),
          p = Vr(Ue());
        if (!p) return;
        const z = [],
          de = { rowNumber: a.startRow, columnNumber: a.startColumn };
        for (let Z = 0; Z < h.length; Z += 1) {
          const oe = de.rowNumber + Z;
          if (oe > p.maxRow) break;
          const pe = h[Z] ?? [];
          for (let be = 0; be < pe.length; be += 1) {
            const ye = de.columnNumber + be;
            if (ye > p.maxColumn) break;
            if (!Jr(oe, ye)) continue;
            const xe = Io(oe, ye);
            z.push({
              sheetKey: s.key,
              rowNumber: oe,
              columnNumber: ye,
              modelValue: xe,
              beforeValue:
                qt(o().ui.editingDrafts.pendingEdits, s.key, oe, ye) ?? xe,
              afterValue: pe[be] ?? "",
            });
          }
        }
        sn(z);
      },
      el = (r, a, s = {}) => {
        const h = { rowNumber: r.rowNumber, columnNumber: r.columnNumber },
          p = a === "selection" ? vt() : null,
          z = p
            ? { focusCell: h, anchorCell: f() ?? ue() ?? h, selectionRange: p }
            : pi(h);
        ((s.syncHost ?? !1) ? Yo : Ht)(z, { reveal: !0 });
      },
      _a = (r, a) => {
        const s = V();
        if (!s) return;
        const h = Kc({ activeSheet: s, rowNumber: r, columnNumber: a });
        h &&
          l((p) => {
            const z = p.ui.selection;
            return z &&
              z.rowNumber === h.rowNumber &&
              z.columnNumber === h.columnNumber
              ? p
              : { ...p, ui: { ...p.ui, selection: h } };
          });
      },
      Sa = (r, a = {}) => {
        const s = Ue(),
          h = c();
        if (!s || !h) return;
        const p = Dn(),
          z =
            a.includeOverflowWidth === !1
              ? void 0
              : ([
                  ...(p?.body ?? []),
                  ...(p?.top ?? []),
                  ...(p?.left ?? []),
                  ...(p?.corner ?? []),
                ].find(
                  (de) =>
                    de.rowNumber === r.rowNumber &&
                    de.columnNumber === r.columnNumber,
                )?.displayMaxWidthPx ?? void 0);
        qc(h, s, r.rowNumber, r.columnNumber, { horizontalRevealWidthPx: z });
      },
      Ht = (r, a = {}) => {
        const s = r.focusCell;
        if (!s) return;
        const h = j(),
          p = Ee()?.key ?? null;
        (h &&
          (h.sheetKey !== p ||
            h.rowNumber !== s.rowNumber ||
            h.columnNumber !== s.columnNumber) &&
          qe(),
          lf(r),
          _a(s.rowNumber, s.columnNumber),
          a.reveal && Sa(s));
      },
      Yo = (r, a = {}) => {
        const s = r.focusCell;
        s &&
          (Ht(r, a),
          we({
            type: "selectCell",
            rowNumber: s.rowNumber,
            columnNumber: s.columnNumber,
          }));
      },
      Qo = (r, a) => {
        ((Ge = null),
          ot({ pointerId: r, sourceRange: a, previewRange: null }),
          globalThis.getSelection?.()?.removeAllRanges());
      },
      _f = (r) => {
        const a = Vr(Ue());
        if (!a) return;
        const s = iu({ sourceRange: r, bounds: a, getCellValue: Vo });
        s && ya(r, s);
      },
      Sf = (r) => {
        const a = Je(),
          s = Vr(Ue());
        if (!a || !s) return;
        const h = lu(
          a.sourceRange,
          { rowNumber: r.rowNumber, columnNumber: r.columnNumber },
          s,
        );
        km(a.previewRange, h) || ot({ ...a, previewRange: h });
      },
      Zo = (r, a) => {
        const s = V();
        if (!s) return;
        const h = j();
        h &&
          (h.sheetKey !== s.key || h.rowNumber !== r || h.columnNumber !== a) &&
          qe();
        const p = Tr({
          activeSheet: s,
          rowNumber: r,
          columnNumber: a,
          canEdit: Q().canEdit,
          pendingEdits: o().ui.editingDrafts.pendingEdits,
        });
        p && (_a(r, a), Pe(p));
      },
      Vn = (r, a, s = {}) => {
        const h = s.extend
          ? Dc({
              anchorCell: f(),
              focusCell: { rowNumber: r, columnNumber: a },
            })
          : pi({ rowNumber: r, columnNumber: a });
        ((s.syncHost ?? !0) ? Yo : Ht)(h, { reveal: s.reveal });
      },
      Jo = (r, a, s, h = {}) => {
        const p = h.extend && f() ? f() : { rowNumber: r, columnNumber: a };
        ((Ge = {
          kind: "cell",
          pointerId: s,
          anchorCell: p,
          lastTargetKey: Ro({ kind: "cell", rowNumber: r, columnNumber: a }),
        }),
          Vn(r, a, { extend: h.extend, syncHost: !1 }));
      },
      Rf = (r) => {
        const a = Ge,
          s = V();
        if (!a || !s || a.kind !== r.kind) return;
        const h = Ro(r);
        if (h !== a.lastTargetKey)
          switch (((Ge = { ...a, lastTargetKey: h }), r.kind)) {
            case "cell":
              Ht(
                Ac({
                  anchorCell: a.anchorCell,
                  previewCell: {
                    rowNumber: r.rowNumber,
                    columnNumber: r.columnNumber,
                  },
                }),
              );
              return;
            case "row":
              Ht(
                Pr({
                  anchorCell: a.anchorCell,
                  focusCell: co(r.rowNumber, a.anchorCell.columnNumber),
                  columnCount: s.columnCount,
                  extend: !0,
                }),
              );
              return;
            case "column":
              Ht(
                Hr({
                  anchorCell: a.anchorCell,
                  focusCell: mo(r.columnNumber, a.anchorCell.rowNumber),
                  rowCount: s.rowCount,
                  extend: !0,
                }),
              );
          }
      },
      Ra = (r, a, s = {}) => {
        const h = V();
        if (!h) return;
        const p =
          s.extend && f()
            ? f()
            : co(r, ue()?.columnNumber ?? f()?.columnNumber ?? null);
        ((Ge = {
          kind: "row",
          pointerId: a,
          anchorCell: p,
          lastTargetKey: Ro({ kind: "row", rowNumber: r }),
        }),
          Ht(
            Pr({
              anchorCell: p,
              focusCell: co(r, p.columnNumber),
              columnCount: h.columnCount,
              extend: s.extend ?? !1,
            }),
          ));
      },
      Ea = (r, a, s = {}) => {
        const h = V();
        if (!h) return;
        const p =
          s.extend && f()
            ? f()
            : mo(r, ue()?.rowNumber ?? f()?.rowNumber ?? null);
        ((Ge = {
          kind: "column",
          pointerId: a,
          anchorCell: p,
          lastTargetKey: Ro({ kind: "column", columnNumber: r }),
        }),
          Ht(
            Hr({
              anchorCell: p,
              focusCell: mo(r, p.rowNumber),
              rowCount: h.rowCount,
              extend: s.extend ?? !1,
            }),
          ));
      },
      tl = (r) => {
        (Qm((a) => ({ ...a, [r]: !a[r] })), Xe(null));
      },
      Na = (r) => {
        const a = Pu(Ln(), r, Tt(), { scope: fn(), selectionRange: Zr() });
        a && we(a);
      },
      zn = (r = "find") => {
        (kt() || (oa(!0), Xe(null)),
          Tn() !== r && Fr(r),
          queueMicrotask(() => {
            if (r === "replace" && Ln().trim().length > 0) {
              Pm();
              return;
            }
            Ui();
          }));
      },
      ct = () => {
        kt() && ((it = null), oa(!1), Xe(null));
      },
      Fn = () => {
        X(null);
      },
      $a = () => {
        if (ae()) {
          Ha();
          return;
        }
        j() && qe();
      },
      Ma = () => {
        Yt().isReadOnly ||
          rt() ||
          (qe(), pt() && (Qi(!0), we({ type: "requestSave" })));
      },
      nl = (r) => qi(_l(r, En())),
      ol = (r) => ji(Nl(r)),
      ka = (r, a, s, h) => {
        const p = V();
        !p ||
          !Ko() ||
          (qe(),
          De(null),
          D(null),
          L(null),
          ot(null),
          (Ge = null),
          globalThis.getSelection?.()?.removeAllRanges(),
          je({
            pointerId: r,
            sheetKey: p.key,
            columnNumber: a,
            startClientX: h,
            startPixelWidth: s,
            previewPixelWidth: s,
            isDragging: !0,
          }));
      },
      Ef = (r, a) => {
        const s = ke();
        if (!s?.isDragging || s.pointerId !== r) return;
        const h = Math.max(
          fr,
          Math.min(
            hr,
            fs(Math.round(s.startPixelWidth + a - s.startClientX), En()),
          ),
        );
        h !== s.previewPixelWidth && je({ ...s, previewPixelWidth: h });
      },
      rl = (r, a = {}) => {
        const s = ke();
        if (!s || (r !== void 0 && s.pointerId !== r)) return;
        const h = s.previewPixelWidth !== s.startPixelWidth;
        if (!(a.commit ?? !1) || !h) {
          je(null);
          return;
        }
        (je({ ...s, startPixelWidth: s.previewPixelWidth, isDragging: !1 }),
          we({
            type: "setColumnWidth",
            columnNumber: s.columnNumber,
            width: nl(s.previewPixelWidth),
          }));
      },
      Ta = (r, a, s, h) => {
        const p = V();
        !p ||
          !et() ||
          (qe(),
          De(null),
          D(null),
          L(null),
          ot(null),
          (Ge = null),
          globalThis.getSelection?.()?.removeAllRanges(),
          nt({
            pointerId: r,
            sheetKey: p.key,
            rowNumber: a,
            startClientY: h,
            startPixelHeight: s,
            previewPixelHeight: s,
            isDragging: !0,
          }));
      },
      Nf = (r, a) => {
        const s = le();
        if (!s?.isDragging || s.pointerId !== r) return;
        const h = Math.max(
          gr,
          Math.min(wr, xs(Math.round(s.startPixelHeight + a - s.startClientY))),
        );
        h !== s.previewPixelHeight && nt({ ...s, previewPixelHeight: h });
      },
      ll = (r, a = {}) => {
        const s = le();
        if (!s || (r !== void 0 && s.pointerId !== r)) return;
        const h = s.previewPixelHeight !== s.startPixelHeight;
        if (!(a.commit ?? !1) || !h) {
          nt(null);
          return;
        }
        (nt({ ...s, startPixelHeight: s.previewPixelHeight, isDragging: !1 }),
          we({
            type: "setRowHeight",
            rowNumber: s.rowNumber,
            height: ol(s.previewPixelHeight),
          }));
      },
      il = async (r) => {
        const a = Ln().trim(),
          s = V();
        if (!a) {
          Ui();
          return;
        }
        if (!s || !Q().canEdit || !(await In("full"))) return;
        const h = Nu(
          {
            key: s.key,
            rowCount: s.rowCount,
            columnCount: s.columnCount,
            cells: uf(),
          },
          ue(),
          {
            query: a,
            replacement: ra(),
            options: Tt(),
            scope: fn(),
            selectionRange: Zr() ?? void 0,
            pendingEdits: sf(),
            mode: r,
          },
        );
        if (h.status === "invalid-pattern") {
          Xe({
            status: "invalid-pattern",
            tone: "error",
            message: k.invalidSearchPattern,
          });
          return;
        }
        if (h.status === "no-match") {
          Xe({
            status: "no-match",
            tone: "warn",
            message: k.replaceNoEditableMatches,
          });
          return;
        }
        if (h.status === "no-change") {
          (Xe({
            status: "no-change",
            tone: "warn",
            message: k.replaceNoChanges,
          }),
            h.match && el(h.match, fn(), { syncHost: !0 }));
          return;
        }
        const p = (h.changes ?? []).map((z) => ({
          sheetKey: s.key,
          rowNumber: z.rowNumber,
          columnNumber: z.columnNumber,
          modelValue: Io(z.rowNumber, z.columnNumber),
          beforeValue: z.beforeValue,
          afterValue: z.afterValue,
        }));
        (sn(p),
          Xe({
            status: "replaced",
            tone: "success",
            message: Eo(k.replaceCount, {
              count: String(h.replacedCellCount ?? p.length),
            }),
          }),
          h.match && el(h.nextMatch ?? h.match, fn(), { syncHost: !0 }));
      },
      $f = () => {
        const r = Hu(la());
        r && we(r);
      },
      La = () => {
        (Or(!1), ko(ma()));
      },
      Pa = () => {
        (W(!1), G(null), O(zo()));
      },
      Ha = () => {
        const r = fe(),
          a = Y(),
          s = To(),
          h = ha();
        if (
          (W(!1),
          G(null),
          !a ||
            zi(a, s, Fo()) ||
            !h ||
            h.sheetKey !== a.sheetKey ||
            h.rowNumber !== a.rowNumber ||
            h.columnNumber !== a.columnNumber)
        ) {
          O(zo());
          return;
        }
        const p = j();
        (p &&
          (p.sheetKey === h.sheetKey &&
          p.rowNumber === h.rowNumber &&
          p.columnNumber === h.columnNumber
            ? Pe(null)
            : qe()),
          O(r),
          sn([
            {
              sheetKey: h.sheetKey,
              rowNumber: h.rowNumber,
              columnNumber: h.columnNumber,
              modelValue: h.modelValue,
              beforeValue:
                qt(
                  o().ui.editingDrafts.pendingEdits,
                  h.sheetKey,
                  h.rowNumber,
                  h.columnNumber,
                ) ?? h.modelValue,
              afterValue: r,
            },
          ]));
      },
      er = (r, a) => {
        (na((s) => ({ ...s, [r]: a })), !a && He()?.sheetKey === r && De(null));
      },
      tr = (r, a) => {
        we({ type: "setFilterState", sheetKey: r, filterState: wu(a) });
      },
      Mf = (r, a) =>
        r.length === 0
          ? null
          : r.includes(a)
            ? a
            : (r.find((s) => s >= a) ?? r[r.length - 1] ?? null),
      nr = (r) => {
        const a = cn(),
          s = ue(),
          h = V();
        if (!a || !s || !h || s.rowNumber > h.rowCount) return !1;
        const p = Mf(ei(a, r).visibleRows, s.rowNumber);
        return p === null || p === s.rowNumber
          ? !1
          : (Vn(p, s.columnNumber, { reveal: !0 }), !0);
      },
      Da = async () => {
        if (!V() || !(await In("full"))) return;
        const a = V(),
          s = cn();
        if (!a || !s) return;
        const h = Ye(),
          p = bu(s, h, Yr());
        (!p && !h) || (er(a.key, p), tr(a.key, p), De(null), nr(p));
      },
      or = async (r, a, s) => {
        if (!V() || !(await In("full"))) return;
        const p = V(),
          z = Ye();
        if (!p || !z || !Nr(z, r, a)) return;
        const de = He();
        if (de?.sheetKey === p.key && de.columnNumber === a) {
          De(null);
          return;
        }
        const Z = Ie?.getBoundingClientRect(),
          oe = s.getBoundingClientRect(),
          pe = Z ? oe.right - Z.left - 260 : oe.left,
          be = Z ? oe.bottom - Z.top + 6 : oe.bottom + 6,
          ye = Ie?.clientWidth ?? window.innerWidth,
          xe = Ie?.clientHeight ?? window.innerHeight;
        (De({
          sheetKey: p.key,
          columnNumber: a,
          left: Math.max(8, Math.min(pe, ye - 288)),
          top: Math.max(8, Math.min(be, xe - 360)),
        }),
          ct(),
          D(null));
      },
      kf = async (r, a) => {
        if (!(await In("full"))) return;
        const s = V(),
          h = Ye();
        if (!s || !h) return;
        const p = Cu(h, r, a);
        (er(s.key, p), tr(s.key, p), De(null), nr(p));
      },
      Tf = async (r, a) => {
        if (!(await In("full"))) return;
        const s = V(),
          h = Ye();
        if (!s || !h) return;
        const p = ti(h, r, a);
        (er(s.key, p), tr(s.key, p), nr(p));
      },
      Lf = (r) => {
        const a = V(),
          s = Ye();
        if (!a || !s) return;
        const h = pu(s, r);
        (er(a.key, h), tr(a.key, h), De(null), nr(h));
      },
      rr = (r, a, s, h) => {
        V() &&
          (st(),
          xn(vt(), r, a) || Vn(r, a, { syncHost: !0 }),
          L({ kind: "cell", rowNumber: r, columnNumber: a, x: s, y: h }),
          D(null),
          De(null),
          ct());
      },
      Aa = (r, a, s) => {
        const h = V();
        if (!h || !Q().canEdit) return;
        const p = co(r, ue()?.columnNumber ?? f()?.columnNumber ?? null);
        (Yo(
          Pr({
            anchorCell: p,
            focusCell: p,
            columnCount: h.columnCount,
            extend: !1,
          }),
        ),
          L({ kind: "row", rowNumber: r, x: a, y: s }),
          D(null),
          De(null),
          ct());
      },
      Wa = (r, a, s) => {
        const h = V();
        if (!h || !Q().canEdit) return;
        const p = mo(r, ue()?.rowNumber ?? f()?.rowNumber ?? null);
        (Yo(
          Hr({ anchorCell: p, focusCell: p, rowCount: h.rowCount, extend: !1 }),
        ),
          L({ kind: "column", columnNumber: r, x: a, y: s }),
          D(null),
          De(null),
          ct());
      },
      lr = (r) => {
        (L(null), we({ type: "insertRow", rowNumber: r }));
      },
      Ia = (r) => {
        (L(null), we({ type: "deleteRow", rowNumber: r }));
      },
      Pf = (r) => {
        (L(null), we({ type: "promptRowHeight", rowNumber: r }));
      },
      ir = (r) => {
        (L(null), we({ type: "insertColumn", columnNumber: r }));
      },
      Va = (r) => {
        (L(null), we({ type: "deleteColumn", columnNumber: r }));
      },
      Hf = (r) => {
        (L(null), we({ type: "promptColumnWidth", columnNumber: r }));
      },
      Df = (r, a) => {
        ($a(), L(null));
        const s = V();
        if (!s || !et() || pt()) return;
        const h = s.cells[Ke(r, a)]?.comment?.text ?? "";
        (ct(),
          X({
            rowNumber: r,
            columnNumber: a,
            address: We(r, a),
            initialText: h,
            draftText: h,
          }));
      },
      Af = (r, a) => {
        ($a(),
          L(null),
          !pt() &&
            we({ type: "deleteComment", rowNumber: r, columnNumber: a }));
      },
      za = () => {
        const r = A();
        if (!r || !Q().canEdit || pt()) return;
        const a = Oo(r.draftText),
          s = Oo(r.initialText);
        (Fn(),
          a !== s &&
            we({
              type: "saveComment",
              rowNumber: r.rowNumber,
              columnNumber: r.columnNumber,
              text: a,
            }));
      },
      Wf = (r, a) => !!V()?.cells[Ke(r, a)]?.comment,
      al = (r, a, s) => {
        const h = Math.max(8, Math.min(a, window.innerWidth - 196)),
          p = Math.max(8, Math.min(s, window.innerHeight - 152));
        (Xt(!1), D({ sheetKey: r, x: h, y: p }), De(null), L(null), ct());
      },
      If = () => {
        const r = V();
        if (!r) return null;
        const a =
          ue() ??
          f() ??
          (r.rowCount > 0 && r.columnCount > 0
            ? { rowNumber: 1, columnNumber: 1 }
            : null);
        return Zc(a);
      },
      Vf = () => {
        if (!et()) return;
        qe();
        const r = If();
        (!Go() && (!r || (r.rowCount === 0 && r.columnCount === 0))) ||
          we({
            type: "toggleViewLock",
            rowCount: r?.rowCount ?? 0,
            columnCount: r?.columnCount ?? 0,
          });
      },
      hn = (r) => {
        const a = wc({
          activeSheet: V(),
          selection: ue(),
          selectionRange: vt(),
        });
        a &&
          (qe(),
          we({
            type: "setAlignment",
            target: a.target,
            selection: a.selection,
            alignment: r,
          }));
      },
      ar = () => o().ui.panel.statusMessage,
      Fa = P(
        () =>
          q()
            ?.text.split(
              `
`,
            )
            .filter((r) => r.length > 0) ?? [],
      ),
      zf = (r) => {
        const a = r.text
            .split(
              `
`,
            )
            .filter((Te) => Te.length > 0),
          s = a.reduce((Te, Qe) => Math.max(Te, Qe.length), 0),
          h = Math.min(320, Math.max(180, s * 7 + 24)),
          p = Math.max(44, a.length * 16 + 22),
          z = window.innerWidth,
          de = window.innerHeight,
          Z = 12,
          oe = 8,
          pe = 10,
          be = r.clientX + oe,
          ye = r.clientX - oe - h,
          xe = r.clientY + pe,
          Oe = r.clientY - pe - p,
          dt =
            be + h + Z <= z
              ? be
              : ye >= Z
                ? ye
                : Math.max(Z, Math.min(be, z - h - Z)),
          Ve =
            xe + p + Z <= de
              ? xe
              : Oe >= Z
                ? Oe
                : Math.max(Z, Math.min(xe, de - p - Z));
        return { left: `${dt}px`, top: `${Ve}px` };
      },
      Ff = P(() => {
        const r = q();
        if (r) return zf(r);
      });
    return (
      Se(() => {
        (Ee()?.key, st());
      }),
      Se(() => {
        (j() || He() || T() || M() || A()) && st();
      }),
      (() => {
        var r = Kd(),
          a = r.firstChild,
          s = a.firstChild,
          h = s.firstChild,
          p = h.firstChild,
          z = p.nextSibling,
          de = h.nextSibling,
          Z = de.firstChild,
          oe = Z.nextSibling,
          pe = s.nextSibling,
          be = pe.firstChild,
          ye = be.nextSibling,
          xe = ye.nextSibling,
          Oe = xe.nextSibling,
          dt = Oe.nextSibling,
          Ve = dt.firstChild,
          Te = Ve.nextSibling,
          Qe = Te.nextSibling,
          C = dt.nextSibling,
          B = C.firstChild,
          te = B.nextSibling,
          ve = te.nextSibling,
          mt = C.nextSibling,
          tt = mt.nextSibling,
          Of = tt.firstChild,
          gn = tt.nextSibling,
          sl = gn.firstChild,
          Qt = a.nextSibling,
          Bf = Qt.firstChild,
          Kf = Qt.nextSibling,
          Oa = Kf.firstChild,
          ul = Oa.firstChild,
          Ba = ul.firstChild,
          Gf = Ba.firstChild,
          Ka = ul.nextSibling;
        return (
          Et((m) => {
            Ie = m;
          }, r),
          (z.$$keydown = (m) => {
            if (m.key === "Enter") {
              (m.preventDefault(), Or(!1), $f());
              return;
            }
            m.key === "Escape" && (m.preventDefault(), La());
          }),
          (z.$$input = (m) => ko(m.currentTarget.value)),
          z.addEventListener("blur", () => La()),
          z.addEventListener("focus", (m) => {
            (Or(!0), m.currentTarget.select());
          }),
          (oe.$$keydown = (m) => {
            if (m.key === "Enter") {
              (m.preventDefault(), Ha());
              return;
            }
            m.key === "Escape" && (m.preventDefault(), Pa());
          }),
          (oe.$$input = (m) => {
            if (!ae()) {
              const N = To();
              if (!N) return;
              (W(!0), G(N));
            }
            O(m.currentTarget.value);
          }),
          oe.addEventListener("blur", () => Pa()),
          oe.addEventListener("focus", (m) => {
            j() && qe();
            const N = To();
            !Fo() || !N || (W(!0), G(N), O(zo()), m.currentTarget.select());
          }),
          v(
            pe,
            x(K, {
              get when() {
                return Ur();
              },
              children: (m) =>
                (() => {
                  var N = Ud(),
                    b = N.firstChild,
                    $ = b.firstChild;
                  return (
                    (N.$$focusout = () => $o(!1)),
                    (N.$$focusin = () => $o(!0)),
                    N.addEventListener("mouseleave", () => $o(!1)),
                    N.addEventListener("mouseenter", () => $o(!0)),
                    v(
                      $,
                      () =>
                        ff() ??
                        Eo(k.debugRenderSummary, {
                          rowCount: String(m().renderedRowCount),
                          columnCount: String(m().renderedColumnCount),
                        }),
                    ),
                    v(
                      N,
                      x(K, {
                        get when() {
                          return Fe(() => !!Um())() && ga().length > 0;
                        },
                        get children() {
                          var E = Gd();
                          return (
                            v(
                              E,
                              x(ze, {
                                get each() {
                                  return ga();
                                },
                                children: (_, me) =>
                                  (() => {
                                    var he = qd();
                                    return (
                                      v(he, () => _.text),
                                      F(
                                        (ce) => {
                                          var Ce = `${_.indent * 16}px`,
                                            Le = me() === 0;
                                          return (
                                            Ce !== ce.e &&
                                              se(
                                                he,
                                                "padding-left",
                                                (ce.e = Ce),
                                              ),
                                            Le !== ce.t &&
                                              he.classList.toggle(
                                                "toolbar__debug-popoverLine--summary",
                                                (ce.t = Le),
                                              ),
                                            ce
                                          );
                                        },
                                        { e: void 0, t: void 0 },
                                      ),
                                      he
                                    );
                                  })(),
                              }),
                            ),
                            E
                          );
                        },
                      }),
                      null,
                    ),
                    N
                  );
                })(),
            }),
            be,
          ),
          v(
            pe,
            x(K, {
              get when() {
                return Yt().isReadOnly;
              },
              get children() {
                var m = Wd();
                return (v(m, () => k.readOnly), m);
              },
            }),
            be,
          ),
          (be.$$click = () => {
            (Da(), ct());
          }),
          (ye.$$click = () => zn("find")),
          pl(xe, "click", sa),
          pl(Oe, "click", ua),
          (Ve.$$click = () => hn({ horizontal: "left" })),
          (Ve.$$mousedown = (m) => m.preventDefault()),
          v(Ve, x(rn, { svg: is })),
          (Te.$$click = () => hn({ horizontal: "center" })),
          (Te.$$mousedown = (m) => m.preventDefault()),
          v(Te, x(rn, { svg: ls })),
          (Qe.$$click = () => hn({ horizontal: "right" })),
          (Qe.$$mousedown = (m) => m.preventDefault()),
          v(Qe, x(rn, { svg: as })),
          (B.$$click = () => hn({ vertical: "top" })),
          (B.$$mousedown = (m) => m.preventDefault()),
          v(B, x(rn, { svg: cs })),
          (te.$$click = () => hn({ vertical: "center" })),
          (te.$$mousedown = (m) => m.preventDefault()),
          v(te, x(rn, { svg: us })),
          (ve.$$click = () => hn({ vertical: "bottom" })),
          (ve.$$mousedown = (m) => m.preventDefault()),
          v(ve, x(rn, { svg: ss })),
          (mt.$$click = () => we({ type: "reload" })),
          (tt.$$click = Vf),
          (gn.$$click = Ma),
          v(
            r,
            x(Ad, {
              strings: k,
              get menu() {
                return He();
              },
              get filterState() {
                return Ye();
              },
              get options() {
                return vf();
              },
              onSort: kf,
              onSetIncludedValues: Tf,
              onClearColumn: Lf,
            }),
            Qt,
          ),
          v(
            r,
            x(K, {
              get when() {
                return kt();
              },
              get children() {
                var m = Vd(),
                  N = m.firstChild,
                  b = N.firstChild,
                  $ = b.firstChild,
                  E = $.firstChild,
                  _ = E.nextSibling,
                  me = _.firstChild,
                  he = $.nextSibling,
                  ce = he.firstChild,
                  Ce = b.nextSibling,
                  Le = Ce.firstChild,
                  re = Le.firstChild,
                  R = re.nextSibling,
                  S = R.nextSibling,
                  ee = S.firstChild,
                  ie = ee.nextSibling,
                  Ne = ie.nextSibling,
                  Be = Le.nextSibling,
                  ft = Be.firstChild,
                  Dt = ft.nextSibling,
                  yt = Ce.nextSibling,
                  Zt = yt.firstChild,
                  At = Zt.firstChild,
                  Wt = At.nextSibling;
                return (
                  (m.$$pointerdown = (I) => {
                    if (
                      I.button !== 0 ||
                      Mm(I.target) ||
                      (I.preventDefault(), !Ie || !lt)
                    )
                      return;
                    const _e = Ie.getBoundingClientRect(),
                      Me = lt.getBoundingClientRect(),
                      Ze = Rn(
                        { left: Me.left - _e.left, top: Me.top - _e.top },
                        { appElement: Ie, panelElement: lt },
                      );
                    (kn(Ze),
                      (it = {
                        pointerId: I.pointerId,
                        offsetX: I.clientX - Me.left,
                        offsetY: I.clientY - Me.top,
                      }),
                      globalThis.getSelection?.()?.removeAllRanges());
                  }),
                  Et((I) => {
                    lt = I;
                    const _e = an();
                    if (!_e || !Ie) return;
                    const Me = Rn(_e, { appElement: Ie, panelElement: I });
                    (Me.left !== _e.left || Me.top !== _e.top) && kn(Me);
                  }, m),
                  (E.$$click = () => {
                    (Fr("find"), Xe(null));
                  }),
                  v(E, () => k.searchFind),
                  (_.$$click = () => {
                    (Fr("replace"), Xe(null));
                  }),
                  v(me, () => k.searchReplace),
                  (ce.$$click = ct),
                  Ce.addEventListener("submit", (I) => {
                    (I.preventDefault(), Na("next"));
                  }),
                  (R.$$input = (I) => {
                    (jm(I.currentTarget.value), Xe(null));
                  }),
                  (ee.$$click = () => tl("isRegexp")),
                  (ie.$$click = () => tl("matchCase")),
                  (Ne.$$click = () => tl("wholeWord")),
                  (ft.$$click = () => Na("prev")),
                  v(
                    N,
                    x(K, {
                      get when() {
                        return Tn() === "replace";
                      },
                      get children() {
                        var I = Id(),
                          _e = I.firstChild,
                          Me = _e.firstChild,
                          Ze = Me.nextSibling,
                          Jt = _e.nextSibling,
                          ht = Jt.firstChild,
                          xt = ht.nextSibling;
                        return (
                          (Ze.$$keydown = (ge) => {
                            if (ge.key === "Enter") {
                              (ge.preventDefault(),
                                il(
                                  ge.ctrlKey || ge.metaKey ? "all" : "single",
                                ));
                              return;
                            }
                            ge.key === "Escape" &&
                              (ge.preventDefault(), ge.stopPropagation(), ct());
                          }),
                          (Ze.$$input = (ge) => {
                            (Xm(ge.currentTarget.value), Xe(null));
                          }),
                          (ht.$$click = () => il("single")),
                          (xt.$$click = () => il("all")),
                          F(
                            (ge) => {
                              var It = k.replacePlaceholder,
                                Vt = k.searchReplace,
                                zt = !aa(),
                                Ft = k.replaceAll,
                                Ot = !aa();
                              return (
                                It !== ge.e &&
                                  U(Ze, "placeholder", (ge.e = It)),
                                Vt !== ge.t && U(ht, "title", (ge.t = Vt)),
                                zt !== ge.a && (ht.disabled = ge.a = zt),
                                Ft !== ge.o && U(xt, "title", (ge.o = Ft)),
                                Ot !== ge.i && (xt.disabled = ge.i = Ot),
                                ge
                              );
                            },
                            {
                              e: void 0,
                              t: void 0,
                              a: void 0,
                              o: void 0,
                              i: void 0,
                            },
                          ),
                          F(() => (Ze.value = ra())),
                          I
                        );
                      },
                    }),
                    yt,
                  ),
                  v(At, () => k.searchScopeLabel),
                  v(Wt, Zm),
                  v(
                    yt,
                    x(K, {
                      get when() {
                        return Br();
                      },
                      children: (I) =>
                        (() => {
                          var _e = jd();
                          return (
                            v(_e, () => I().message),
                            F(() => Rt(_e, Jm())),
                            _e
                          );
                        })(),
                    }),
                    null,
                  ),
                  F(
                    (I) => {
                      var _e = an()
                          ? {
                              left: `${an().left}px`,
                              top: `${an().top}px`,
                              right: "auto",
                            }
                          : void 0,
                        Me = Tn() === "find",
                        Ze = Tn() === "replace",
                        Jt = k.searchClose,
                        ht = Br()?.tone === "error",
                        xt = k.searchPlaceholder,
                        ge = !!Tt().isRegexp,
                        It = k.searchRegex,
                        Vt = !!Tt().matchCase,
                        zt = k.searchMatchCase,
                        Ft = !!Tt().wholeWord,
                        Ot = k.searchWholeWord,
                        On = k.findPrev,
                        Bn = !ia(),
                        Kn = k.findNext,
                        Gn = !ia(),
                        Un = !!Zr();
                      return (
                        (I.e = en(m, _e, I.e)),
                        Me !== I.t &&
                          E.classList.toggle("is-active", (I.t = Me)),
                        Ze !== I.a &&
                          _.classList.toggle("is-active", (I.a = Ze)),
                        Jt !== I.o && U(ce, "title", (I.o = Jt)),
                        ht !== I.i &&
                          Le.classList.toggle("is-invalid", (I.i = ht)),
                        xt !== I.n && U(R, "placeholder", (I.n = xt)),
                        ge !== I.s &&
                          ee.classList.toggle("is-active", (I.s = ge)),
                        It !== I.h && U(ee, "title", (I.h = It)),
                        Vt !== I.r &&
                          ie.classList.toggle("is-active", (I.r = Vt)),
                        zt !== I.d && U(ie, "title", (I.d = zt)),
                        Ft !== I.l &&
                          Ne.classList.toggle("is-active", (I.l = Ft)),
                        Ot !== I.u && U(Ne, "title", (I.u = Ot)),
                        On !== I.c && U(ft, "title", (I.c = On)),
                        Bn !== I.w && (ft.disabled = I.w = Bn),
                        Kn !== I.m && U(Dt, "title", (I.m = Kn)),
                        Gn !== I.f && (Dt.disabled = I.f = Gn),
                        Un !== I.y &&
                          Wt.classList.toggle("is-selection", (I.y = Un)),
                        I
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
                    },
                  ),
                  F(() => (R.value = Ln())),
                  m
                );
              },
            }),
            Qt,
          ),
          v(
            r,
            x(K, {
              get when() {
                return A();
              },
              children: (m) =>
                (() => {
                  var N = Yd(),
                    b = N.firstChild,
                    $ = b.firstChild,
                    E = $.firstChild,
                    _ = E.firstChild,
                    me = _.nextSibling,
                    he = E.nextSibling,
                    ce = $.nextSibling,
                    Ce = ce.nextSibling,
                    Le = Ce.nextSibling,
                    re = Le.firstChild,
                    R = re.nextSibling;
                  return (
                    (N.$$click = (S) => {
                      S.target === S.currentTarget && Fn();
                    }),
                    v(_, () => k.commentPromptTitle),
                    v(me, () => m().address),
                    (he.$$click = Fn),
                    v(ce, () => k.commentPrompt),
                    (Ce.$$keydown = (S) => {
                      S.key === "Enter" &&
                        (S.ctrlKey || S.metaKey) &&
                        (S.preventDefault(), za());
                    }),
                    (Ce.$$input = (S) =>
                      X(
                        (ee) =>
                          ee && { ...ee, draftText: S.currentTarget.value },
                      )),
                    Et((S) => {
                      ea = S;
                    }, Ce),
                    v(
                      b,
                      x(K, {
                        get when() {
                          return pt();
                        },
                        get children() {
                          var S = Xd();
                          return (
                            v(S, () => k.commentBlockedByPendingEdits),
                            S
                          );
                        },
                      }),
                      Le,
                    ),
                    (re.$$click = Fn),
                    v(re, () => k.cancelInput),
                    (R.$$click = za),
                    v(R, () => k.save),
                    F(
                      (S) => {
                        var ee = k.cancelInput,
                          ie = !mf();
                        return (
                          ee !== S.e && U(he, "title", (S.e = ee)),
                          ie !== S.t && (R.disabled = S.t = ie),
                          S
                        );
                      },
                      { e: void 0, t: void 0 },
                    ),
                    F(() => (Ce.value = m().draftText)),
                    N
                  );
                })(),
            }),
            Qt,
          ),
          v(
            r,
            x(K, {
              get when() {
                return Fe(() => !!q())() && Fa().length > 0;
              },
              get children() {
                var m = zd();
                return (
                  v(
                    m,
                    x(ze, {
                      get each() {
                        return Fa();
                      },
                      children: (N, b) =>
                        (() => {
                          var $ = Qd();
                          return (
                            v($, N),
                            F(() =>
                              $.classList.toggle(
                                "grid__cell-tooltipLine--summary",
                                b() === 0,
                              ),
                            ),
                            $
                          );
                        })(),
                    }),
                  ),
                  F((N) => en(m, Ff(), N)),
                  m
                );
              },
            }),
            Qt,
          ),
          v(
            r,
            x(K, {
              get when() {
                return Fe(() => !!Ee()?.key)() && ar();
              },
              get children() {
                var m = Fd();
                return (v(m, ar), m);
              },
            }),
            Qt,
          ),
          v(
            Bf,
            x(K, {
              get when() {
                return Ee()?.key ?? null;
              },
              keyed: !0,
              get fallback() {
                return Fe(() => !!(o().mode === "error" && ar()))()
                  ? (() => {
                      var m = Wi(),
                        N = m.firstChild;
                      return (v(N, ar), m);
                    })()
                  : Fe(() => !!o().initialized)()
                    ? (() => {
                        var m = Wi(),
                          N = m.firstChild;
                        return (v(N, () => k.noRowsAvailable), m);
                      })()
                    : null;
              },
              children: (m) =>
                x(K, {
                  get when() {
                    return Ue();
                  },
                  children: (N) =>
                    (() => {
                      var b = Zd(),
                        $ = b.firstChild,
                        E = $.firstChild,
                        _ = E.firstChild,
                        me = _.nextSibling,
                        he = me.firstChild,
                        ce = me.nextSibling,
                        Ce = ce.firstChild,
                        Le = ce.nextSibling,
                        re = Le.firstChild;
                      return (
                        $.addEventListener("scroll", (R) => {
                          (st(), af(R.currentTarget));
                        }),
                        Et((R) => {
                          (w(R), Do(R));
                        }, $),
                        v(
                          _,
                          x(K, {
                            get when() {
                              return Dn();
                            },
                            children: (R) =>
                              x(ze, {
                                get each() {
                                  return R().body;
                                },
                                children: (S) =>
                                  x(xo, {
                                    item: S,
                                    strings: k,
                                    get sheetKey() {
                                      return Ee()?.key ?? null;
                                    },
                                    offsetLeft: 0,
                                    offsetTop: 0,
                                    get editingCell() {
                                      return j();
                                    },
                                    get fillSourceRange() {
                                      return ut();
                                    },
                                    get fillPreviewRange() {
                                      return Lt();
                                    },
                                    onPointerSelectStart: Jo,
                                    onStartEdit: Zo,
                                    onUpdateDraft: Xo,
                                    onCommitEdit: qe,
                                    onCancelEdit: jo,
                                    get isFilterMenuOpen() {
                                      return (
                                        Fe(
                                          () => He()?.sheetKey === Ee()?.key,
                                        )() &&
                                        He()?.columnNumber === S.columnNumber
                                      );
                                    },
                                    onOpenFilterMenu: or,
                                    onOpenContextMenu: rr,
                                    onShowGridTooltip: Mo,
                                    onHideGridTooltip: st,
                                  }),
                              }),
                          }),
                          null,
                        ),
                        v(
                          _,
                          x(K, {
                            get when() {
                              return Bo()?.body;
                            },
                            keyed: !0,
                            children: (R) =>
                              x(po, {
                                overlay: R,
                                offsetLeft: 0,
                                offsetTop: 0,
                                get isSearchFocused() {
                                  return An();
                                },
                              }),
                          }),
                          null,
                        ),
                        v(
                          _,
                          x(K, {
                            get when() {
                              return Pt()?.layer === "body";
                            },
                            get children() {
                              return x(yo, {
                                get layout() {
                                  return Pt();
                                },
                                get isActive() {
                                  return !!Lt();
                                },
                                onPointerDown: (R) => {
                                  const S = ut();
                                  S && Qo(R, S);
                                },
                              });
                            },
                          }),
                          null,
                        ),
                        v(
                          he,
                          x(K, {
                            get when() {
                              return qr();
                            },
                            children: (R) =>
                              x(ze, {
                                get each() {
                                  return R().scrollableColumnHeaders;
                                },
                                children: (S) =>
                                  x(Di, {
                                    get columnNumber() {
                                      return S.columnNumber;
                                    },
                                    get left() {
                                      return S.left;
                                    },
                                    get width() {
                                      return S.width;
                                    },
                                    get height() {
                                      return R().headerHeight;
                                    },
                                    get label() {
                                      return S.label;
                                    },
                                    get isActive() {
                                      return S.isActive;
                                    },
                                    get isPending() {
                                      return S.isPending;
                                    },
                                    get canResize() {
                                      return Ko();
                                    },
                                    get isResizing() {
                                      return (
                                        Fe(
                                          () => ke()?.sheetKey === Ee()?.key,
                                        )() &&
                                        ke()?.columnNumber === S.columnNumber
                                      );
                                    },
                                    onPointerSelectStart: (ee, ie) =>
                                      Ea(S.columnNumber, ee, ie),
                                    onPointerResizeStart: (ee, ie, Ne, Be) =>
                                      ka(ee, ie, Ne, Be),
                                    onOpenContextMenu: Wa,
                                  }),
                              }),
                          }),
                          null,
                        ),
                        v(
                          he,
                          x(K, {
                            get when() {
                              return Dn();
                            },
                            children: (R) =>
                              x(ze, {
                                get each() {
                                  return R().top;
                                },
                                children: (S) =>
                                  x(xo, {
                                    item: S,
                                    strings: k,
                                    get sheetKey() {
                                      return Ee()?.key ?? null;
                                    },
                                    offsetLeft: 0,
                                    offsetTop: 0,
                                    get editingCell() {
                                      return j();
                                    },
                                    get fillSourceRange() {
                                      return ut();
                                    },
                                    get fillPreviewRange() {
                                      return Lt();
                                    },
                                    onPointerSelectStart: Jo,
                                    onStartEdit: Zo,
                                    onUpdateDraft: Xo,
                                    onCommitEdit: qe,
                                    onCancelEdit: jo,
                                    get isFilterMenuOpen() {
                                      return (
                                        Fe(
                                          () => He()?.sheetKey === Ee()?.key,
                                        )() &&
                                        He()?.columnNumber === S.columnNumber
                                      );
                                    },
                                    onOpenFilterMenu: or,
                                    onOpenContextMenu: rr,
                                    onShowGridTooltip: Mo,
                                    onHideGridTooltip: st,
                                  }),
                              }),
                          }),
                          null,
                        ),
                        v(
                          he,
                          x(K, {
                            get when() {
                              return Bo()?.top;
                            },
                            keyed: !0,
                            children: (R) =>
                              x(po, {
                                overlay: R,
                                offsetLeft: 0,
                                offsetTop: 0,
                                get isSearchFocused() {
                                  return An();
                                },
                              }),
                          }),
                          null,
                        ),
                        v(
                          he,
                          x(K, {
                            get when() {
                              return Pt()?.layer === "top";
                            },
                            get children() {
                              return x(yo, {
                                get layout() {
                                  return Pt();
                                },
                                get isActive() {
                                  return !!Lt();
                                },
                                onPointerDown: (R) => {
                                  const S = ut();
                                  S && Qo(R, S);
                                },
                              });
                            },
                          }),
                          null,
                        ),
                        v(
                          Ce,
                          x(K, {
                            get when() {
                              return qr();
                            },
                            children: (R) =>
                              x(ze, {
                                get each() {
                                  return R().scrollableRowHeaders;
                                },
                                children: (S) =>
                                  x(Ai, {
                                    get top() {
                                      return S.top;
                                    },
                                    get height() {
                                      return S.height;
                                    },
                                    get rowNumber() {
                                      return S.rowNumber;
                                    },
                                    get rowHeaderWidth() {
                                      return R().rowHeaderWidth;
                                    },
                                    get isActive() {
                                      return S.isActive;
                                    },
                                    get isPending() {
                                      return S.isPending;
                                    },
                                    get canResize() {
                                      return et();
                                    },
                                    get isResizing() {
                                      return (
                                        Fe(
                                          () => le()?.sheetKey === Ee()?.key,
                                        )() && le()?.rowNumber === S.rowNumber
                                      );
                                    },
                                    onPointerSelectStart: (ee, ie) =>
                                      Ra(S.rowNumber, ee, ie),
                                    onPointerResizeStart: (ee, ie, Ne, Be) =>
                                      Ta(ee, ie, Ne, Be),
                                    onOpenContextMenu: Aa,
                                  }),
                              }),
                          }),
                          null,
                        ),
                        v(
                          Ce,
                          x(K, {
                            get when() {
                              return Dn();
                            },
                            children: (R) =>
                              x(ze, {
                                get each() {
                                  return R().left;
                                },
                                children: (S) =>
                                  x(xo, {
                                    item: S,
                                    strings: k,
                                    get sheetKey() {
                                      return Ee()?.key ?? null;
                                    },
                                    offsetLeft: 0,
                                    offsetTop: 0,
                                    get editingCell() {
                                      return j();
                                    },
                                    get fillSourceRange() {
                                      return ut();
                                    },
                                    get fillPreviewRange() {
                                      return Lt();
                                    },
                                    onPointerSelectStart: Jo,
                                    onStartEdit: Zo,
                                    onUpdateDraft: Xo,
                                    onCommitEdit: qe,
                                    onCancelEdit: jo,
                                    get isFilterMenuOpen() {
                                      return (
                                        Fe(
                                          () => He()?.sheetKey === Ee()?.key,
                                        )() &&
                                        He()?.columnNumber === S.columnNumber
                                      );
                                    },
                                    onOpenFilterMenu: or,
                                    onOpenContextMenu: rr,
                                    onShowGridTooltip: Mo,
                                    onHideGridTooltip: st,
                                  }),
                              }),
                          }),
                          null,
                        ),
                        v(
                          Ce,
                          x(K, {
                            get when() {
                              return Bo()?.left;
                            },
                            keyed: !0,
                            children: (R) =>
                              x(po, {
                                overlay: R,
                                offsetLeft: 0,
                                offsetTop: 0,
                                get isSearchFocused() {
                                  return An();
                                },
                              }),
                          }),
                          null,
                        ),
                        v(
                          Ce,
                          x(K, {
                            get when() {
                              return Pt()?.layer === "left";
                            },
                            get children() {
                              return x(yo, {
                                get layout() {
                                  return Pt();
                                },
                                get isActive() {
                                  return !!Lt();
                                },
                                onPointerDown: (R) => {
                                  const S = ut();
                                  S && Qo(R, S);
                                },
                              });
                            },
                          }),
                          null,
                        ),
                        v(
                          re,
                          x(K, {
                            get when() {
                              return qr();
                            },
                            children: (R) => [
                              x(Dd, {
                                get rowHeaderWidth() {
                                  return R().rowHeaderWidth;
                                },
                                get headerHeight() {
                                  return R().headerHeight;
                                },
                              }),
                              x(ze, {
                                get each() {
                                  return R().frozenColumnHeaders;
                                },
                                children: (S) =>
                                  x(Di, {
                                    get columnNumber() {
                                      return S.columnNumber;
                                    },
                                    get left() {
                                      return S.left;
                                    },
                                    get width() {
                                      return S.width;
                                    },
                                    get height() {
                                      return R().headerHeight;
                                    },
                                    get label() {
                                      return S.label;
                                    },
                                    get isActive() {
                                      return S.isActive;
                                    },
                                    get isPending() {
                                      return S.isPending;
                                    },
                                    get canResize() {
                                      return Ko();
                                    },
                                    get isResizing() {
                                      return (
                                        Fe(
                                          () => ke()?.sheetKey === Ee()?.key,
                                        )() &&
                                        ke()?.columnNumber === S.columnNumber
                                      );
                                    },
                                    onPointerSelectStart: (ee, ie) =>
                                      Ea(S.columnNumber, ee, ie),
                                    onPointerResizeStart: (ee, ie, Ne, Be) =>
                                      ka(ee, ie, Ne, Be),
                                    onOpenContextMenu: Wa,
                                  }),
                              }),
                              x(ze, {
                                get each() {
                                  return R().frozenRowHeaders;
                                },
                                children: (S) =>
                                  x(Ai, {
                                    get top() {
                                      return S.top;
                                    },
                                    get height() {
                                      return S.height;
                                    },
                                    get rowNumber() {
                                      return S.rowNumber;
                                    },
                                    get rowHeaderWidth() {
                                      return R().rowHeaderWidth;
                                    },
                                    get isActive() {
                                      return S.isActive;
                                    },
                                    get isPending() {
                                      return S.isPending;
                                    },
                                    get canResize() {
                                      return et();
                                    },
                                    get isResizing() {
                                      return (
                                        Fe(
                                          () => le()?.sheetKey === Ee()?.key,
                                        )() && le()?.rowNumber === S.rowNumber
                                      );
                                    },
                                    onPointerSelectStart: (ee, ie) =>
                                      Ra(S.rowNumber, ee, ie),
                                    onPointerResizeStart: (ee, ie, Ne, Be) =>
                                      Ta(ee, ie, Ne, Be),
                                    onOpenContextMenu: Aa,
                                  }),
                              }),
                            ],
                          }),
                          null,
                        ),
                        v(
                          re,
                          x(K, {
                            get when() {
                              return Dn();
                            },
                            children: (R) =>
                              x(ze, {
                                get each() {
                                  return R().corner;
                                },
                                children: (S) =>
                                  x(xo, {
                                    item: S,
                                    strings: k,
                                    get sheetKey() {
                                      return Ee()?.key ?? null;
                                    },
                                    offsetLeft: 0,
                                    offsetTop: 0,
                                    get editingCell() {
                                      return j();
                                    },
                                    get fillSourceRange() {
                                      return ut();
                                    },
                                    get fillPreviewRange() {
                                      return Lt();
                                    },
                                    onPointerSelectStart: Jo,
                                    onStartEdit: Zo,
                                    onUpdateDraft: Xo,
                                    onCommitEdit: qe,
                                    onCancelEdit: jo,
                                    get isFilterMenuOpen() {
                                      return (
                                        Fe(
                                          () => He()?.sheetKey === Ee()?.key,
                                        )() &&
                                        He()?.columnNumber === S.columnNumber
                                      );
                                    },
                                    onOpenFilterMenu: or,
                                    onOpenContextMenu: rr,
                                    onShowGridTooltip: Mo,
                                    onHideGridTooltip: st,
                                  }),
                              }),
                          }),
                          null,
                        ),
                        v(
                          re,
                          x(K, {
                            get when() {
                              return Bo()?.corner;
                            },
                            keyed: !0,
                            children: (R) =>
                              x(po, {
                                overlay: R,
                                offsetLeft: 0,
                                offsetTop: 0,
                                get isSearchFocused() {
                                  return An();
                                },
                              }),
                          }),
                          null,
                        ),
                        v(
                          re,
                          x(K, {
                            get when() {
                              return Pt()?.layer === "corner";
                            },
                            get children() {
                              return x(yo, {
                                get layout() {
                                  return Pt();
                                },
                                get isActive() {
                                  return !!Lt();
                                },
                                onPointerDown: (R) => {
                                  const S = ut();
                                  S && Qo(R, S);
                                },
                              });
                            },
                          }),
                          null,
                        ),
                        F(
                          (R) => {
                            var S = `${N().contentWidth}px`,
                              ee = `${N().contentHeight}px`,
                              ie = `${N().contentWidth}px`,
                              Ne = `${N().stickyTopHeight}px`,
                              Be = `${N().contentWidth}px`,
                              ft = `${N().stickyTopHeight}px`,
                              Dt = `${N().stickyLeftWidth}px`,
                              yt = `${N().contentHeight}px`,
                              Zt = `${N().stickyLeftWidth}px`,
                              At = `${N().contentHeight}px`,
                              Wt = `${N().stickyLeftWidth}px`,
                              I = `${N().stickyTopHeight}px`,
                              _e = `${N().stickyLeftWidth}px`,
                              Me = `${N().stickyTopHeight}px`;
                            return (
                              S !== R.e && se(E, "width", (R.e = S)),
                              ee !== R.t && se(E, "height", (R.t = ee)),
                              ie !== R.a && se(me, "width", (R.a = ie)),
                              Ne !== R.o && se(me, "height", (R.o = Ne)),
                              Be !== R.i && se(he, "width", (R.i = Be)),
                              ft !== R.n && se(he, "height", (R.n = ft)),
                              Dt !== R.s && se(ce, "width", (R.s = Dt)),
                              yt !== R.h && se(ce, "height", (R.h = yt)),
                              Zt !== R.r && se(Ce, "width", (R.r = Zt)),
                              At !== R.d && se(Ce, "height", (R.d = At)),
                              Wt !== R.l && se(Le, "width", (R.l = Wt)),
                              I !== R.u && se(Le, "height", (R.u = I)),
                              _e !== R.c && se(re, "width", (R.c = _e)),
                              Me !== R.w && se(re, "height", (R.w = Me)),
                              R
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
                          },
                        ),
                        b
                      );
                    })(),
                }),
            }),
          ),
          (Oa.$$contextmenu = (m) => {
            const N = m.target;
            if (
              N instanceof HTMLElement &&
              N.closest(
                '[data-role="sheet-tab"], [data-role="sheet-tab-overflow"]',
              )
            )
              return;
            const b = Xr();
            b && (m.preventDefault(), al(b, m.clientX, m.clientY));
          }),
          Et((m) => {
            $n = m;
          }, ul),
          v(
            Gf,
            x(ze, {
              get each() {
                return Wn().visibleTabs;
              },
              children: (m) =>
                (() => {
                  var N = Jd(),
                    b = N.firstChild;
                  return (
                    (N.$$click = () => pa(m.key)),
                    (N.$$contextmenu = ($) => {
                      ($.preventDefault(), al(m.key, $.clientX, $.clientY));
                    }),
                    v(
                      N,
                      x(K, {
                        get when() {
                          return Uo().has(m.key);
                        },
                        get children() {
                          return x(Sn, { extraClass: "tab__marker" });
                        },
                      }),
                      b,
                    ),
                    v(b, () => m.label),
                    F(
                      ($) => {
                        var E = !!m.isActive,
                          _ = m.key,
                          me = m.label;
                        return (
                          E !== $.e &&
                            N.classList.toggle("is-active", ($.e = E)),
                          _ !== $.t && U(N, "data-sheet-key", ($.t = _)),
                          me !== $.a && U(N, "title", ($.a = me)),
                          $
                        );
                      },
                      { e: void 0, t: void 0, a: void 0 },
                    ),
                    N
                  );
                })(),
            }),
          ),
          v(
            Ba,
            x(K, {
              get when() {
                return Wn().hasOverflow;
              },
              get children() {
                var m = Bd(),
                  N = m.firstChild,
                  b = N.firstChild,
                  $ = b.nextSibling;
                return (
                  (m.$$contextmenu = (E) => {
                    E.preventDefault();
                  }),
                  Et((E) => {
                    ta = E;
                  }, m),
                  (N.$$click = () => {
                    (D(null), Xt((E) => !E));
                  }),
                  v($, () => Wn().overflowTabs.length),
                  v(
                    m,
                    x(K, {
                      get when() {
                        return No();
                      },
                      get children() {
                        var E = Od();
                        return (
                          v(
                            E,
                            x(ze, {
                              get each() {
                                return Wn().overflowTabs;
                              },
                              children: (_) =>
                                (() => {
                                  var me = em(),
                                    he = me.firstChild;
                                  return (
                                    (me.$$contextmenu = (ce) => {
                                      (ce.preventDefault(),
                                        Xt(!1),
                                        al(_.key, ce.clientX, ce.clientY));
                                    }),
                                    (me.$$click = () => pa(_.key)),
                                    v(
                                      me,
                                      x(K, {
                                        get when() {
                                          return Uo().has(_.key);
                                        },
                                        get children() {
                                          return x(Sn, {
                                            extraClass: "tab__marker",
                                          });
                                        },
                                      }),
                                      he,
                                    ),
                                    v(he, () => _.label),
                                    F(() => U(me, "title", _.label)),
                                    me
                                  );
                                })(),
                            }),
                          ),
                          E
                        );
                      },
                    }),
                    null,
                  ),
                  F(
                    (E) => {
                      var _ = k.moreSheets,
                        me = No(),
                        he = !!No(),
                        ce = k.moreSheets;
                      return (
                        _ !== E.e && U(N, "aria-label", (E.e = _)),
                        me !== E.t && U(N, "aria-expanded", (E.t = me)),
                        he !== E.a &&
                          N.classList.toggle("is-active", (E.a = he)),
                        ce !== E.o && U(N, "title", (E.o = ce)),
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
          Et((m) => {
            zr = m;
          }, Ka),
          v(
            Ka,
            x(ze, {
              get each() {
                return Q().sheets;
              },
              children: (m) =>
                (() => {
                  var N = tm(),
                    b = N.firstChild;
                  return (
                    v(
                      N,
                      x(K, {
                        get when() {
                          return Uo().has(m.key);
                        },
                        get children() {
                          return x(Sn, { extraClass: "tab__marker" });
                        },
                      }),
                      b,
                    ),
                    v(b, () => m.label),
                    F(
                      ($) => {
                        var E = !!m.isActive,
                          _ = m.key;
                        return (
                          E !== $.e &&
                            N.classList.toggle("is-active", ($.e = E)),
                          _ !== $.t && U(N, "data-sheet-key", ($.t = _)),
                          $
                        );
                      },
                      { e: void 0, t: void 0 },
                    ),
                    N
                  );
                })(),
            }),
          ),
          v(
            r,
            x(K, {
              get when() {
                return T();
              },
              children: (m) =>
                (() => {
                  var N = nm(),
                    b = N.firstChild,
                    $ = b.firstChild,
                    E = $.nextSibling,
                    _ = b.nextSibling,
                    me = _.firstChild,
                    he = me.nextSibling,
                    ce = _.nextSibling,
                    Ce = ce.firstChild,
                    Le = Ce.nextSibling;
                  return (
                    (b.$$click = () => {
                      (we(Wu()), D(null));
                    }),
                    v(E, () => k.addSheet),
                    (_.$$click = () => {
                      const re = qo();
                      re && (we(Iu(re)), D(null));
                    }),
                    v(he, () => k.renameSheet),
                    (ce.$$click = () => {
                      const re = qo();
                      re && (we(Vu(re)), D(null));
                    }),
                    v(Le, () => k.deleteSheet),
                    F(
                      (re) => {
                        var R = `${m().x}px`,
                          S = `${m().y}px`,
                          ee = !jr().canAddSheet,
                          ie = !qo() || !jr().canRenameSheet,
                          Ne = !qo() || !jr().canDeleteSheet;
                        return (
                          R !== re.e && se(N, "left", (re.e = R)),
                          S !== re.t && se(N, "top", (re.t = S)),
                          ee !== re.a && (b.disabled = re.a = ee),
                          ie !== re.o && (_.disabled = re.o = ie),
                          Ne !== re.i && (ce.disabled = re.i = Ne),
                          re
                        );
                      },
                      { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0 },
                    ),
                    N
                  );
                })(),
            }),
            null,
          ),
          v(
            r,
            x(K, {
              get when() {
                return M();
              },
              children: (m) =>
                (() => {
                  var N = xm();
                  return (
                    v(
                      N,
                      x(K, {
                        get when() {
                          return m().kind === "cell";
                        },
                        get children() {
                          return [
                            (() => {
                              var b = om(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  (L(null), zn("find"));
                                }),
                                v(E, () => k.searchFind),
                                b
                              );
                            })(),
                            (() => {
                              var b = rm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  (L(null), zn("replace"));
                                }),
                                v(E, () => k.searchReplace),
                                b
                              );
                            })(),
                            _o(),
                            (() => {
                              var b = lm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  (L(null), Da());
                                }),
                                v(E, Ca),
                                F(() => (b.disabled = !va())),
                                b
                              );
                            })(),
                            _o(),
                            (() => {
                              var b = im(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" &&
                                    Df(_.rowNumber, _.columnNumber);
                                }),
                                v(E, () => k.editComment),
                                F(() => (b.disabled = !et() || pt())),
                                b
                              );
                            })(),
                            (() => {
                              var b = am(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" &&
                                    Af(_.rowNumber, _.columnNumber);
                                }),
                                v(E, () => k.deleteComment),
                                F(
                                  () =>
                                    (b.disabled = (() => {
                                      const _ = m();
                                      return (
                                        !et() ||
                                        pt() ||
                                        _.kind !== "cell" ||
                                        !Wf(_.rowNumber, _.columnNumber)
                                      );
                                    })()),
                                ),
                                b
                              );
                            })(),
                            _o(),
                            (() => {
                              var b = sm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" && lr(_.rowNumber);
                                }),
                                v(E, () => k.insertRowAbove),
                                F(() => (b.disabled = !Q().canEdit)),
                                b
                              );
                            })(),
                            (() => {
                              var b = um(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" && lr(_.rowNumber + 1);
                                }),
                                v(E, () => k.insertRowBelow),
                                F(() => (b.disabled = !Q().canEdit)),
                                b
                              );
                            })(),
                            (() => {
                              var b = cm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" && Ia(_.rowNumber);
                                }),
                                v(E, () => k.deleteRow),
                                F(
                                  () =>
                                    (b.disabled =
                                      !Q().canEdit ||
                                      (V()?.rowCount ?? 0) <= 1),
                                ),
                                b
                              );
                            })(),
                            _o(),
                            (() => {
                              var b = dm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" && ir(_.columnNumber);
                                }),
                                v(E, () => k.insertColumnLeft),
                                F(() => (b.disabled = !Q().canEdit)),
                                b
                              );
                            })(),
                            (() => {
                              var b = mm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" && ir(_.columnNumber + 1);
                                }),
                                v(E, () => k.insertColumnRight),
                                F(() => (b.disabled = !Q().canEdit)),
                                b
                              );
                            })(),
                            (() => {
                              var b = fm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "cell" && Va(_.columnNumber);
                                }),
                                v(E, () => k.deleteColumn),
                                F(
                                  () =>
                                    (b.disabled =
                                      !Q().canEdit ||
                                      (V()?.columnCount ?? 0) <= 1),
                                ),
                                b
                              );
                            })(),
                          ];
                        },
                      }),
                      null,
                    ),
                    v(
                      N,
                      x(K, {
                        get when() {
                          return m().kind === "row";
                        },
                        get children() {
                          return [
                            (() => {
                              var b = hm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "row" && Pf(_.rowNumber);
                                }),
                                v(E, () => k.setRowHeight),
                                F(() => (b.disabled = !et())),
                                b
                              );
                            })(),
                            (() => {
                              var b = gm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "row" && lr(_.rowNumber);
                                }),
                                v(E, () => k.insertRowAbove),
                                b
                              );
                            })(),
                            (() => {
                              var b = wm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "row" && lr(_.rowNumber + 1);
                                }),
                                v(E, () => k.insertRowBelow),
                                b
                              );
                            })(),
                            (() => {
                              var b = bm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "row" && Ia(_.rowNumber);
                                }),
                                v(E, () => k.deleteRow),
                                F(
                                  () =>
                                    (b.disabled = (V()?.rowCount ?? 0) <= 1),
                                ),
                                b
                              );
                            })(),
                          ];
                        },
                      }),
                      null,
                    ),
                    v(
                      N,
                      x(K, {
                        get when() {
                          return m().kind === "column";
                        },
                        get children() {
                          return [
                            (() => {
                              var b = vm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "column" && Hf(_.columnNumber);
                                }),
                                v(E, () => k.setColumnWidth),
                                F(() => (b.disabled = !Ko())),
                                b
                              );
                            })(),
                            (() => {
                              var b = Cm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "column" && ir(_.columnNumber);
                                }),
                                v(E, () => k.insertColumnLeft),
                                b
                              );
                            })(),
                            (() => {
                              var b = pm(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "column" && ir(_.columnNumber + 1);
                                }),
                                v(E, () => k.insertColumnRight),
                                b
                              );
                            })(),
                            (() => {
                              var b = ym(),
                                $ = b.firstChild,
                                E = $.nextSibling;
                              return (
                                (b.$$click = () => {
                                  const _ = m();
                                  _.kind === "column" && Va(_.columnNumber);
                                }),
                                v(E, () => k.deleteColumn),
                                F(
                                  () =>
                                    (b.disabled = (V()?.columnCount ?? 0) <= 1),
                                ),
                                b
                              );
                            })(),
                          ];
                        },
                      }),
                      null,
                    ),
                    F(
                      (b) => {
                        var $ = m().kind === "cell",
                          E =
                            m().kind === "cell"
                              ? "cell-context-menu"
                              : m().kind === "row"
                                ? "row-context-menu"
                                : "column-context-menu",
                          _ = wf() ?? {};
                        return (
                          $ !== b.e &&
                            N.classList.toggle("context-menu--cell", (b.e = $)),
                          E !== b.t && U(N, "data-role", (b.t = E)),
                          (b.a = en(N, _, b.a)),
                          b
                        );
                      },
                      { e: void 0, t: void 0, a: void 0 },
                    ),
                    N
                  );
                })(),
            }),
            null,
          ),
          F(
            (m) => {
              var N = k.gotoPlaceholder,
                b = !Fo(),
                $ = df(),
                E = !!Qr(),
                _ = Ca(),
                me = !va(),
                he = !!kt(),
                ce = k.search,
                Ce = k.undo,
                Le = !wa() || rt(),
                re = k.redo,
                R = !ba() || rt(),
                S = dn().horizontal === "left",
                ee = k.alignLeft,
                ie = !mn(),
                Ne = dn().horizontal === "center",
                Be = k.alignCenter,
                ft = !mn(),
                Dt = dn().horizontal === "right",
                yt = k.alignRight,
                Zt = !mn(),
                At = dn().vertical === "top",
                Wt = k.alignTop,
                I = !mn(),
                _e = dn().vertical === "center",
                Me = k.alignMiddle,
                Ze = !mn(),
                Jt = dn().vertical === "bottom",
                ht = k.alignBottom,
                xt = !mn(),
                ge = k.reload,
                It = !!Go(),
                Vt = gf(),
                zt = !et() || rt(),
                Ft = `toolbar__button-icon codicon ${Go() ? "codicon-lock" : "codicon-unlock"}`,
                Ot = !!pt(),
                On = !!rt(),
                Bn = k.save,
                Kn = Yt().isReadOnly || !pt() || rt(),
                Gn = !rt(),
                Un = !!rt(),
                Ga = !!rt();
              return (
                N !== m.e && U(z, "placeholder", (m.e = N)),
                b !== m.t && (oe.readOnly = m.t = b),
                $ !== m.a && U(oe, "placeholder", (m.a = $)),
                E !== m.o && be.classList.toggle("is-active", (m.o = E)),
                _ !== m.i && U(be, "title", (m.i = _)),
                me !== m.n && (be.disabled = m.n = me),
                he !== m.s && ye.classList.toggle("is-active", (m.s = he)),
                ce !== m.h && U(ye, "title", (m.h = ce)),
                Ce !== m.r && U(xe, "title", (m.r = Ce)),
                Le !== m.d && (xe.disabled = m.d = Le),
                re !== m.l && U(Oe, "title", (m.l = re)),
                R !== m.u && (Oe.disabled = m.u = R),
                S !== m.c && Ve.classList.toggle("is-active", (m.c = S)),
                ee !== m.w && U(Ve, "title", (m.w = ee)),
                ie !== m.m && (Ve.disabled = m.m = ie),
                Ne !== m.f && Te.classList.toggle("is-active", (m.f = Ne)),
                Be !== m.y && U(Te, "title", (m.y = Be)),
                ft !== m.g && (Te.disabled = m.g = ft),
                Dt !== m.p && Qe.classList.toggle("is-active", (m.p = Dt)),
                yt !== m.b && U(Qe, "title", (m.b = yt)),
                Zt !== m.T && (Qe.disabled = m.T = Zt),
                At !== m.A && B.classList.toggle("is-active", (m.A = At)),
                Wt !== m.O && U(B, "title", (m.O = Wt)),
                I !== m.I && (B.disabled = m.I = I),
                _e !== m.S && te.classList.toggle("is-active", (m.S = _e)),
                Me !== m.W && U(te, "title", (m.W = Me)),
                Ze !== m.C && (te.disabled = m.C = Ze),
                Jt !== m.B && ve.classList.toggle("is-active", (m.B = Jt)),
                ht !== m.v && U(ve, "title", (m.v = ht)),
                xt !== m.k && (ve.disabled = m.k = xt),
                ge !== m.x && U(mt, "title", (m.x = ge)),
                It !== m.j && tt.classList.toggle("is-active", (m.j = It)),
                Vt !== m.q && U(tt, "title", (m.q = Vt)),
                zt !== m.z && (tt.disabled = m.z = zt),
                Ft !== m.P && Rt(Of, (m.P = Ft)),
                Ot !== m.H && gn.classList.toggle("is-dirty", (m.H = Ot)),
                On !== m.F && gn.classList.toggle("is-loading", (m.F = On)),
                Bn !== m.M && U(gn, "title", (m.M = Bn)),
                Kn !== m.D && (gn.disabled = m.D = Kn),
                Gn !== m.R && sl.classList.toggle("codicon-save", (m.R = Gn)),
                Un !== m.E &&
                  sl.classList.toggle("codicon-loading", (m.E = Un)),
                Ga !== m.L &&
                  sl.classList.toggle("toolbar__button-icon--spin", (m.L = Ga)),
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
              v: void 0,
              k: void 0,
              x: void 0,
              j: void 0,
              q: void 0,
              z: void 0,
              P: void 0,
              H: void 0,
              F: void 0,
              M: void 0,
              D: void 0,
              R: void 0,
              E: void 0,
              L: void 0,
            },
          ),
          F(() => (z.value = la())),
          F(() => (oe.value = fe())),
          r
        );
      })()
    );
  }
  function Yi(e) {
    return os(() => x(Xi, {}), e);
  }
  if (typeof document < "u") {
    const e = document.getElementById("app");
    e && Yi(e);
  }
  return (
    cr([
      "input",
      "keydown",
      "click",
      "mousedown",
      "pointerdown",
      "contextmenu",
      "focusin",
      "focusout",
    ]),
    (qn.EditorBootstrapApp = Xi),
    (qn.mountEditorBootstrapApp = Yi),
    Object.defineProperty(qn, Symbol.toStringTag, { value: "Module" }),
    qn
  );
})({});
