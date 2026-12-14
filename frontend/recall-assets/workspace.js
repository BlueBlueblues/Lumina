/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function qs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const fe = {}, Jt = [], Bt = () => {
}, tr = () => !1, Yn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Hs = (e) => e.startsWith("onUpdate:"), rt = Object.assign, nr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, hl = Object.prototype.hasOwnProperty, re = (e, t) => hl.call(e, t), G = Array.isArray, Gt = (e) => Zn(e) === "[object Map]", sr = (e) => Zn(e) === "[object Set]", le = (e) => typeof e == "function", be = (e) => typeof e == "string", It = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", or = (e) => (_e(e) || le(e)) && le(e.then) && le(e.catch), rr = Object.prototype.toString, Zn = (e) => rr.call(e), pl = (e) => Zn(e).slice(8, -1), lr = (e) => Zn(e) === "[object Object]", Us = (e) => be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, un = /* @__PURE__ */ qs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), es = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, ml = /-\w/g, xt = es(
  (e) => e.replace(ml, (t) => t.slice(1).toUpperCase())
), gl = /\B([A-Z])/g, Tt = es(
  (e) => e.replace(gl, "-$1").toLowerCase()
), ir = es((e) => e.charAt(0).toUpperCase() + e.slice(1)), ms = es(
  (e) => e ? `on${ir(e)}` : ""
), wt = (e, t) => !Object.is(e, t), Dn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, ar = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Ks = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let yo;
const ts = () => yo || (yo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ws(e) {
  if (G(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = be(s) ? bl(s) : Ws(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (be(e) || _e(e))
    return e;
}
const vl = /;(?![^(]*\))/g, yl = /:([^]+)/, _l = /\/\*[^]*?\*\//g;
function bl(e) {
  const t = {};
  return e.replace(_l, "").split(vl).forEach((n) => {
    if (n) {
      const s = n.split(yl);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Be(e) {
  let t = "";
  if (be(e))
    t = e;
  else if (G(e))
    for (let n = 0; n < e.length; n++) {
      const s = Be(e[n]);
      s && (t += s + " ");
    }
  else if (_e(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const wl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", xl = /* @__PURE__ */ qs(wl);
function cr(e) {
  return !!e || e === "";
}
const ur = (e) => !!(e && e.__v_isRef === !0), T = (e) => be(e) ? e : e == null ? "" : G(e) || _e(e) && (e.toString === rr || !le(e.toString)) ? ur(e) ? T(e.value) : JSON.stringify(e, fr, 2) : String(e), fr = (e, t) => ur(t) ? fr(e, t.value) : Gt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[gs(s, r) + " =>"] = o, n),
    {}
  )
} : sr(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => gs(n))
} : It(t) ? gs(t) : _e(t) && !G(t) && !lr(t) ? String(t) : t, gs = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    It(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Pe;
class Sl {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Pe, !t && Pe && (this.index = (Pe.scopes || (Pe.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Pe;
      try {
        return Pe = this, t();
      } finally {
        Pe = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Pe, Pe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Pe = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, s = this.scopes.length; n < s; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const o = this.parent.scopes.pop();
        o && o !== this && (this.parent.scopes[this.index] = o, o.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Cl() {
  return Pe;
}
let ce;
const vs = /* @__PURE__ */ new WeakSet();
class dr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Pe && Pe.active && Pe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, vs.has(this) && (vs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || pr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, _o(this), mr(this);
    const t = ce, n = Ze;
    ce = this, Ze = !0;
    try {
      return this.fn();
    } finally {
      gr(this), ce = t, Ze = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Js(t);
      this.deps = this.depsTail = void 0, _o(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? vs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ms(this) && this.run();
  }
  get dirty() {
    return Ms(this);
  }
}
let hr = 0, fn, dn;
function pr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = dn, dn = e;
    return;
  }
  e.next = fn, fn = e;
}
function Xs() {
  hr++;
}
function zs() {
  if (--hr > 0)
    return;
  if (dn) {
    let t = dn;
    for (dn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; fn; ) {
    let t = fn;
    for (fn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function mr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function gr(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), Js(s), kl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function Ms(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (vr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function vr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === vn) || (e.globalVersion = vn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ms(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ce, s = Ze;
  ce = e, Ze = !0;
  try {
    mr(e);
    const o = e.fn(e._value);
    (t.version === 0 || wt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    ce = n, Ze = s, gr(e), e.flags &= -3;
  }
}
function Js(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Js(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function kl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ze = !0;
const yr = [];
function St() {
  yr.push(Ze), Ze = !1;
}
function Ct() {
  const e = yr.pop();
  Ze = e === void 0 ? !0 : e;
}
function _o(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ce;
    ce = void 0;
    try {
      t();
    } finally {
      ce = n;
    }
  }
}
let vn = 0;
class Ml {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Gs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ce || !Ze || ce === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ce)
      n = this.activeLink = new Ml(ce, this), ce.deps ? (n.prevDep = ce.depsTail, ce.depsTail.nextDep = n, ce.depsTail = n) : ce.deps = ce.depsTail = n, _r(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ce.depsTail, n.nextDep = void 0, ce.depsTail.nextDep = n, ce.depsTail = n, ce.deps === n && (ce.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, vn++, this.notify(t);
  }
  notify(t) {
    Xs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      zs();
    }
  }
}
function _r(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        _r(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Es = /* @__PURE__ */ new WeakMap(), Pt = Symbol(
  ""
), Is = Symbol(
  ""
), yn = Symbol(
  ""
);
function Te(e, t, n) {
  if (Ze && ce) {
    let s = Es.get(e);
    s || Es.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new Gs()), o.map = s, o.key = n), o.track();
  }
}
function ft(e, t, n, s, o, r) {
  const l = Es.get(e);
  if (!l) {
    vn++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (Xs(), t === "clear")
    l.forEach(i);
  else {
    const a = G(e), f = a && Us(n);
    if (a && n === "length") {
      const u = Number(s);
      l.forEach((p, _) => {
        (_ === "length" || _ === yn || !It(_) && _ >= u) && i(p);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && i(l.get(n)), f && i(l.get(yn)), t) {
        case "add":
          a ? f && i(l.get("length")) : (i(l.get(Pt)), Gt(e) && i(l.get(Is)));
          break;
        case "delete":
          a || (i(l.get(Pt)), Gt(e) && i(l.get(Is)));
          break;
        case "set":
          Gt(e) && i(l.get(Pt));
          break;
      }
  }
  zs();
}
function Wt(e) {
  const t = ne(e);
  return t === e ? t : (Te(t, "iterate", yn), ze(e) ? t : t.map(Me));
}
function ns(e) {
  return Te(e = ne(e), "iterate", yn), e;
}
const El = {
  __proto__: null,
  [Symbol.iterator]() {
    return ys(this, Symbol.iterator, Me);
  },
  concat(...e) {
    return Wt(this).concat(
      ...e.map((t) => G(t) ? Wt(t) : t)
    );
  },
  entries() {
    return ys(this, "entries", (e) => (e[1] = Me(e[1]), e));
  },
  every(e, t) {
    return ct(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ct(this, "filter", e, t, (n) => n.map(Me), arguments);
  },
  find(e, t) {
    return ct(this, "find", e, t, Me, arguments);
  },
  findIndex(e, t) {
    return ct(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ct(this, "findLast", e, t, Me, arguments);
  },
  findLastIndex(e, t) {
    return ct(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ct(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return _s(this, "includes", e);
  },
  indexOf(...e) {
    return _s(this, "indexOf", e);
  },
  join(e) {
    return Wt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return _s(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ct(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ln(this, "pop");
  },
  push(...e) {
    return ln(this, "push", e);
  },
  reduce(e, ...t) {
    return bo(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return bo(this, "reduceRight", e, t);
  },
  shift() {
    return ln(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ct(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ln(this, "splice", e);
  },
  toReversed() {
    return Wt(this).toReversed();
  },
  toSorted(e) {
    return Wt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Wt(this).toSpliced(...e);
  },
  unshift(...e) {
    return ln(this, "unshift", e);
  },
  values() {
    return ys(this, "values", Me);
  }
};
function ys(e, t, n) {
  const s = ns(e), o = s[t]();
  return s !== e && !ze(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const Il = Array.prototype;
function ct(e, t, n, s, o, r) {
  const l = ns(e), i = l !== e && !ze(e), a = l[t];
  if (a !== Il[t]) {
    const p = a.apply(e, r);
    return i ? Me(p) : p;
  }
  let f = n;
  l !== e && (i ? f = function(p, _) {
    return n.call(this, Me(p), _, e);
  } : n.length > 2 && (f = function(p, _) {
    return n.call(this, p, _, e);
  }));
  const u = a.call(l, f, s);
  return i && o ? o(u) : u;
}
function bo(e, t, n, s) {
  const o = ns(e);
  let r = n;
  return o !== e && (ze(e) ? n.length > 3 && (r = function(l, i, a) {
    return n.call(this, l, i, a, e);
  }) : r = function(l, i, a) {
    return n.call(this, l, Me(i), a, e);
  }), o[t](r, ...s);
}
function _s(e, t, n) {
  const s = ne(e);
  Te(s, "iterate", yn);
  const o = s[t](...n);
  return (o === -1 || o === !1) && Zs(n[0]) ? (n[0] = ne(n[0]), s[t](...n)) : o;
}
function ln(e, t, n = []) {
  St(), Xs();
  const s = ne(e)[t].apply(e, n);
  return zs(), Ct(), s;
}
const Tl = /* @__PURE__ */ qs("__proto__,__v_isRef,__isVue"), br = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(It)
);
function $l(e) {
  It(e) || (e = String(e));
  const t = ne(this);
  return Te(t, "has", e), t.hasOwnProperty(e);
}
class wr {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const o = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !o;
    if (n === "__v_isReadonly")
      return o;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (o ? r ? jl : kr : r ? Cr : Sr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = G(t);
    if (!o) {
      let a;
      if (l && (a = El[n]))
        return a;
      if (n === "hasOwnProperty")
        return $l;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Re(t) ? t : s
    );
    if ((It(n) ? br.has(n) : Tl(n)) || (o || Te(t, "get", n), r))
      return i;
    if (Re(i)) {
      const a = l && Us(n) ? i : i.value;
      return o && _e(a) ? $s(a) : a;
    }
    return _e(i) ? o ? $s(i) : Mr(i) : i;
  }
}
class xr extends wr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let r = t[n];
    if (!this._isShallow) {
      const a = kt(r);
      if (!ze(s) && !kt(s) && (r = ne(r), s = ne(s)), !G(t) && Re(r) && !Re(s))
        return a || (r.value = s), !0;
    }
    const l = G(t) && Us(n) ? Number(n) < t.length : re(t, n), i = Reflect.set(
      t,
      n,
      s,
      Re(t) ? t : o
    );
    return t === ne(o) && (l ? wt(s, r) && ft(t, "set", n, s) : ft(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = re(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && ft(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!It(n) || !br.has(n)) && Te(t, "has", n), s;
  }
  ownKeys(t) {
    return Te(
      t,
      "iterate",
      G(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Al extends wr {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Ol = /* @__PURE__ */ new xr(), Rl = /* @__PURE__ */ new Al(), Fl = /* @__PURE__ */ new xr(!0);
const Ts = (e) => e, $n = (e) => Reflect.getPrototypeOf(e);
function Nl(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = ne(o), l = Gt(r), i = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, f = o[e](...s), u = n ? Ts : t ? Hn : Me;
    return !t && Te(
      r,
      "iterate",
      a ? Is : Pt
    ), {
      // iterator protocol
      next() {
        const { value: p, done: _ } = f.next();
        return _ ? { value: p, done: _ } : {
          value: i ? [u(p[0]), u(p[1])] : u(p),
          done: _
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function An(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ll(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, l = ne(r), i = ne(o);
      e || (wt(o, i) && Te(l, "get", o), Te(l, "get", i));
      const { has: a } = $n(l), f = t ? Ts : e ? Hn : Me;
      if (a.call(l, o))
        return f(r.get(o));
      if (a.call(l, i))
        return f(r.get(i));
      r !== l && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && Te(ne(o), "iterate", Pt), o.size;
    },
    has(o) {
      const r = this.__v_raw, l = ne(r), i = ne(o);
      return e || (wt(o, i) && Te(l, "has", o), Te(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, a = ne(i), f = t ? Ts : e ? Hn : Me;
      return !e && Te(a, "iterate", Pt), i.forEach((u, p) => o.call(r, f(u), f(p), l));
    }
  };
  return rt(
    n,
    e ? {
      add: An("add"),
      set: An("set"),
      delete: An("delete"),
      clear: An("clear")
    } : {
      add(o) {
        !t && !ze(o) && !kt(o) && (o = ne(o));
        const r = ne(this);
        return $n(r).has.call(r, o) || (r.add(o), ft(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !ze(r) && !kt(r) && (r = ne(r));
        const l = ne(this), { has: i, get: a } = $n(l);
        let f = i.call(l, o);
        f || (o = ne(o), f = i.call(l, o));
        const u = a.call(l, o);
        return l.set(o, r), f ? wt(r, u) && ft(l, "set", o, r) : ft(l, "add", o, r), this;
      },
      delete(o) {
        const r = ne(this), { has: l, get: i } = $n(r);
        let a = l.call(r, o);
        a || (o = ne(o), a = l.call(r, o)), i && i.call(r, o);
        const f = r.delete(o);
        return a && ft(r, "delete", o, void 0), f;
      },
      clear() {
        const o = ne(this), r = o.size !== 0, l = o.clear();
        return r && ft(
          o,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((o) => {
    n[o] = Nl(o, e, t);
  }), n;
}
function Qs(e, t) {
  const n = Ll(e, t);
  return (s, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    re(n, o) && o in s ? n : s,
    o,
    r
  );
}
const Dl = {
  get: /* @__PURE__ */ Qs(!1, !1)
}, Bl = {
  get: /* @__PURE__ */ Qs(!1, !0)
}, Pl = {
  get: /* @__PURE__ */ Qs(!0, !1)
};
const Sr = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), jl = /* @__PURE__ */ new WeakMap();
function Vl(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function ql(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Vl(pl(e));
}
function Mr(e) {
  return kt(e) ? e : Ys(
    e,
    !1,
    Ol,
    Dl,
    Sr
  );
}
function Hl(e) {
  return Ys(
    e,
    !1,
    Fl,
    Bl,
    Cr
  );
}
function $s(e) {
  return Ys(
    e,
    !0,
    Rl,
    Pl,
    kr
  );
}
function Ys(e, t, n, s, o) {
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = ql(e);
  if (r === 0)
    return e;
  const l = o.get(e);
  if (l)
    return l;
  const i = new Proxy(
    e,
    r === 2 ? s : n
  );
  return o.set(e, i), i;
}
function Qt(e) {
  return kt(e) ? Qt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function kt(e) {
  return !!(e && e.__v_isReadonly);
}
function ze(e) {
  return !!(e && e.__v_isShallow);
}
function Zs(e) {
  return e ? !!e.__v_raw : !1;
}
function ne(e) {
  const t = e && e.__v_raw;
  return t ? ne(t) : e;
}
function Ul(e) {
  return !re(e, "__v_skip") && Object.isExtensible(e) && ar(e, "__v_skip", !0), e;
}
const Me = (e) => _e(e) ? Mr(e) : e, Hn = (e) => _e(e) ? $s(e) : e;
function Re(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function X(e) {
  return Kl(e, !1);
}
function Kl(e, t) {
  return Re(e) ? e : new Wl(e, t);
}
class Wl {
  constructor(t, n) {
    this.dep = new Gs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : ne(t), this._value = n ? t : Me(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || ze(t) || kt(t);
    t = s ? t : ne(t), wt(t, n) && (this._rawValue = t, this._value = s ? t : Me(t), this.dep.trigger());
  }
}
function Xl(e) {
  return Re(e) ? e.value : e;
}
const zl = {
  get: (e, t, n) => t === "__v_raw" ? e : Xl(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Re(o) && !Re(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Er(e) {
  return Qt(e) ? e : new Proxy(e, zl);
}
class Jl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Gs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = vn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ce !== this)
      return pr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return vr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Gl(e, t, n = !1) {
  let s, o;
  return le(e) ? s = e : (s = e.get, o = e.set), new Jl(s, o, n);
}
const On = {}, Un = /* @__PURE__ */ new WeakMap();
let Lt;
function Ql(e, t = !1, n = Lt) {
  if (n) {
    let s = Un.get(n);
    s || Un.set(n, s = []), s.push(e);
  }
}
function Yl(e, t, n = fe) {
  const { immediate: s, deep: o, once: r, scheduler: l, augmentJob: i, call: a } = n, f = (N) => o ? N : ze(N) || o === !1 || o === 0 ? dt(N, 1) : dt(N);
  let u, p, _, w, L = !1, F = !1;
  if (Re(e) ? (p = () => e.value, L = ze(e)) : Qt(e) ? (p = () => f(e), L = !0) : G(e) ? (F = !0, L = e.some((N) => Qt(N) || ze(N)), p = () => e.map((N) => {
    if (Re(N))
      return N.value;
    if (Qt(N))
      return f(N);
    if (le(N))
      return a ? a(N, 2) : N();
  })) : le(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (_) {
      St();
      try {
        _();
      } finally {
        Ct();
      }
    }
    const N = Lt;
    Lt = u;
    try {
      return a ? a(e, 3, [w]) : e(w);
    } finally {
      Lt = N;
    }
  } : p = Bt, t && o) {
    const N = p, K = o === !0 ? 1 / 0 : o;
    p = () => dt(N(), K);
  }
  const W = Cl(), D = () => {
    u.stop(), W && W.active && nr(W.effects, u);
  };
  if (r && t) {
    const N = t;
    t = (...K) => {
      N(...K), D();
    };
  }
  let H = F ? new Array(e.length).fill(On) : On;
  const U = (N) => {
    if (!(!(u.flags & 1) || !u.dirty && !N))
      if (t) {
        const K = u.run();
        if (o || L || (F ? K.some((Q, ge) => wt(Q, H[ge])) : wt(K, H))) {
          _ && _();
          const Q = Lt;
          Lt = u;
          try {
            const ge = [
              K,
              // pass undefined as the old value when it's changed for the first time
              H === On ? void 0 : F && H[0] === On ? [] : H,
              w
            ];
            H = K, a ? a(t, 3, ge) : (
              // @ts-expect-error
              t(...ge)
            );
          } finally {
            Lt = Q;
          }
        }
      } else
        u.run();
  };
  return i && i(U), u = new dr(p), u.scheduler = l ? () => l(U, !1) : U, w = (N) => Ql(N, !1, u), _ = u.onStop = () => {
    const N = Un.get(u);
    if (N) {
      if (a)
        a(N, 4);
      else
        for (const K of N) K();
      Un.delete(u);
    }
  }, t ? s ? U(!0) : H = u.run() : l ? l(U.bind(null, !0), !0) : u.run(), D.pause = u.pause.bind(u), D.resume = u.resume.bind(u), D.stop = D, D;
}
function dt(e, t = 1 / 0, n) {
  if (t <= 0 || !_e(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Re(e))
    dt(e.value, t, n);
  else if (G(e))
    for (let s = 0; s < e.length; s++)
      dt(e[s], t, n);
  else if (sr(e) || Gt(e))
    e.forEach((s) => {
      dt(s, t, n);
    });
  else if (lr(e)) {
    for (const s in e)
      dt(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && dt(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function kn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    ss(o, t, n);
  }
}
function pt(e, t, n, s) {
  if (le(e)) {
    const o = kn(e, t, n, s);
    return o && or(o) && o.catch((r) => {
      ss(r, t, n);
    }), o;
  }
  if (G(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(pt(e[r], t, n, s));
    return o;
  }
}
function ss(e, t, n, s = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || fe;
  if (t) {
    let i = t.parent;
    const a = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const u = i.ec;
      if (u) {
        for (let p = 0; p < u.length; p++)
          if (u[p](e, a, f) === !1)
            return;
      }
      i = i.parent;
    }
    if (r) {
      St(), kn(r, null, 10, [
        e,
        a,
        f
      ]), Ct();
      return;
    }
  }
  Zl(e, n, o, s, l);
}
function Zl(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Oe = [];
let nt = -1;
const Yt = [];
let _t = null, Xt = 0;
const Ir = /* @__PURE__ */ Promise.resolve();
let Kn = null;
function Dt(e) {
  const t = Kn || Ir;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ei(e) {
  let t = nt + 1, n = Oe.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Oe[s], r = _n(o);
    r < e || r === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function eo(e) {
  if (!(e.flags & 1)) {
    const t = _n(e), n = Oe[Oe.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= _n(n) ? Oe.push(e) : Oe.splice(ei(t), 0, e), e.flags |= 1, Tr();
  }
}
function Tr() {
  Kn || (Kn = Ir.then(Ar));
}
function ti(e) {
  G(e) ? Yt.push(...e) : _t && e.id === -1 ? _t.splice(Xt + 1, 0, e) : e.flags & 1 || (Yt.push(e), e.flags |= 1), Tr();
}
function wo(e, t, n = nt + 1) {
  for (; n < Oe.length; n++) {
    const s = Oe[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Oe.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function $r(e) {
  if (Yt.length) {
    const t = [...new Set(Yt)].sort(
      (n, s) => _n(n) - _n(s)
    );
    if (Yt.length = 0, _t) {
      _t.push(...t);
      return;
    }
    for (_t = t, Xt = 0; Xt < _t.length; Xt++) {
      const n = _t[Xt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    _t = null, Xt = 0;
  }
}
const _n = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ar(e) {
  try {
    for (nt = 0; nt < Oe.length; nt++) {
      const t = Oe[nt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), kn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; nt < Oe.length; nt++) {
      const t = Oe[nt];
      t && (t.flags &= -2);
    }
    nt = -1, Oe.length = 0, $r(), Kn = null, (Oe.length || Yt.length) && Ar();
  }
}
let Xe = null, Or = null;
function Wn(e) {
  const t = Xe;
  return Xe = e, Or = e && e.type.__scopeId || null, t;
}
function ni(e, t = Xe, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && Eo(-1);
    const r = Wn(t);
    let l;
    try {
      l = e(...o);
    } finally {
      Wn(r), s._d && Eo(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Rn(e, t) {
  if (Xe === null)
    return e;
  const n = ls(Xe), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, l, i, a = fe] = t[o];
    r && (le(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && dt(l), s.push({
      dir: r,
      instance: n,
      value: l,
      oldValue: void 0,
      arg: i,
      modifiers: a
    }));
  }
  return e;
}
function Rt(e, t, n, s) {
  const o = e.dirs, r = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    r && (i.oldValue = r[l].value);
    let a = i.dir[s];
    a && (St(), pt(a, n, 8, [
      e.el,
      i,
      e,
      t
    ]), Ct());
  }
}
const si = Symbol("_vte"), oi = (e) => e.__isTeleport, ri = Symbol("_leaveCb");
function to(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, to(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function li(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    rt({ name: e.name }, t, { setup: e })
  ) : e;
}
function ii(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Xn = /* @__PURE__ */ new WeakMap();
function hn(e, t, n, s, o = !1) {
  if (G(e)) {
    e.forEach(
      (L, F) => hn(
        L,
        t && (G(t) ? t[F] : t),
        n,
        s,
        o
      )
    );
    return;
  }
  if (pn(s) && !o) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && hn(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? ls(s.component) : s.el, l = o ? null : r, { i, r: a } = e, f = t && t.r, u = i.refs === fe ? i.refs = {} : i.refs, p = i.setupState, _ = ne(p), w = p === fe ? tr : (L) => re(_, L);
  if (f != null && f !== a) {
    if (xo(t), be(f))
      u[f] = null, w(f) && (p[f] = null);
    else if (Re(f)) {
      f.value = null;
      const L = t;
      L.k && (u[L.k] = null);
    }
  }
  if (le(a))
    kn(a, i, 12, [l, u]);
  else {
    const L = be(a), F = Re(a);
    if (L || F) {
      const W = () => {
        if (e.f) {
          const D = L ? w(a) ? p[a] : u[a] : a.value;
          if (o)
            G(D) && nr(D, r);
          else if (G(D))
            D.includes(r) || D.push(r);
          else if (L)
            u[a] = [r], w(a) && (p[a] = u[a]);
          else {
            const H = [r];
            a.value = H, e.k && (u[e.k] = H);
          }
        } else L ? (u[a] = l, w(a) && (p[a] = l)) : F && (a.value = l, e.k && (u[e.k] = l));
      };
      if (l) {
        const D = () => {
          W(), Xn.delete(e);
        };
        D.id = -1, Xn.set(e, D), Ve(D, n);
      } else
        xo(e), W();
    }
  }
}
function xo(e) {
  const t = Xn.get(e);
  t && (t.flags |= 8, Xn.delete(e));
}
ts().requestIdleCallback;
ts().cancelIdleCallback;
const pn = (e) => !!e.type.__asyncLoader, ai = (e) => e.type.__isKeepAlive;
function ci(e, t, n = Et, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      St();
      const i = ro(n), a = pt(t, n, e, l);
      return i(), Ct(), a;
    });
    return s ? o.unshift(r) : o.push(r), r;
  }
}
const Rr = (e) => (t, n = Et) => {
  (!wn || e === "sp") && ci(e, (...s) => t(...s), n);
}, ui = Rr("m"), fi = Rr("um"), di = Symbol.for("v-ndc");
function me(e, t, n, s) {
  let o;
  const r = n, l = G(e);
  if (l || be(e)) {
    const i = l && Qt(e);
    let a = !1, f = !1;
    i && (a = !ze(e), f = kt(e), e = ns(e)), o = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      o[u] = t(
        a ? f ? Hn(Me(e[u])) : Me(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let i = 0; i < e; i++)
      o[i] = t(i + 1, i, void 0, r);
  } else if (_e(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (i, a) => t(i, a, void 0, r)
      );
    else {
      const i = Object.keys(e);
      o = new Array(i.length);
      for (let a = 0, f = i.length; a < f; a++) {
        const u = i[a];
        o[a] = t(e[u], u, a, r);
      }
    }
  else
    o = [];
  return o;
}
const As = (e) => e ? zr(e) ? ls(e) : As(e.parent) : null, mn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ rt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => As(e.parent),
    $root: (e) => As(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      eo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Dt.bind(e.proxy)),
    $watch: (e) => Bt
  })
), bs = (e, t) => e !== fe && !e.__isScriptSetup && re(e, t), hi = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: l, type: i, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const w = l[t];
      if (w !== void 0)
        switch (w) {
          case 1:
            return s[t];
          case 2:
            return o[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (bs(s, t))
          return l[t] = 1, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && re(f, t)
        )
          return l[t] = 3, r[t];
        if (n !== fe && re(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const u = mn[t];
    let p, _;
    if (u)
      return t === "$attrs" && Te(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (p = i.__cssModules) && (p = p[t])
    )
      return p;
    if (n !== fe && re(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      _ = a.config.globalProperties, re(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: r } = e;
    return bs(o, t) ? (o[t] = n, !0) : re(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: r, type: l }
  }, i) {
    let a, f;
    return !!(n[i] || bs(t, i) || (a = r[0]) && re(a, i) || re(s, i) || re(mn, i) || re(o.config.globalProperties, i) || (f = l.__cssModules) && f[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : re(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Fr() {
  return {
    app: null,
    config: {
      isNativeTag: tr,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let pi = 0;
function mi(e, t) {
  return function(s, o = null) {
    le(s) || (s = rt({}, s)), o != null && !_e(o) && (o = null);
    const r = Fr(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const f = r.app = {
      _uid: pi++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: Zi,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return l.has(u) || (u && le(u.install) ? (l.add(u), u.install(f, ...p)) : le(u) && (l.add(u), u(f, ...p))), f;
      },
      mixin(u) {
        return f;
      },
      component(u, p) {
        return p ? (r.components[u] = p, f) : r.components[u];
      },
      directive(u, p) {
        return p ? (r.directives[u] = p, f) : r.directives[u];
      },
      mount(u, p, _) {
        if (!a) {
          const w = f._ceVNode || ot(s, o);
          return w.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(w, u, _), a = !0, f._container = u, u.__vue_app__ = f, ls(w.component);
        }
      },
      onUnmount(u) {
        i.push(u);
      },
      unmount() {
        a && (pt(
          i,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(u, p) {
        return r.provides[u] = p, f;
      },
      runWithContext(u) {
        const p = Zt;
        Zt = f;
        try {
          return u();
        } finally {
          Zt = p;
        }
      }
    };
    return f;
  };
}
let Zt = null;
function gi(e, t, n = !1) {
  const s = Xi();
  if (s || Zt) {
    let o = Zt ? Zt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(s && s.proxy) : t;
  }
}
const Nr = {}, Lr = () => Object.create(Nr), Dr = (e) => Object.getPrototypeOf(e) === Nr;
function vi(e, t, n, s = !1) {
  const o = {}, r = Lr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Br(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  n ? e.props = s ? o : Hl(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function yi(e, t, n, s) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, i = ne(o), [a] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const u = e.vnode.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        let _ = u[p];
        if (os(e.emitsOptions, _))
          continue;
        const w = t[_];
        if (a)
          if (re(r, _))
            w !== r[_] && (r[_] = w, f = !0);
          else {
            const L = xt(_);
            o[L] = Os(
              a,
              i,
              L,
              w,
              e,
              !1
            );
          }
        else
          w !== r[_] && (r[_] = w, f = !0);
      }
    }
  } else {
    Br(e, t, o, r) && (f = !0);
    let u;
    for (const p in i)
      (!t || // for camelCase
      !re(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Tt(p)) === p || !re(t, u))) && (a ? n && // for camelCase
      (n[p] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[p] = Os(
        a,
        i,
        p,
        void 0,
        e,
        !0
      )) : delete o[p]);
    if (r !== i)
      for (const p in r)
        (!t || !re(t, p)) && (delete r[p], f = !0);
  }
  f && ft(e.attrs, "set", "");
}
function Br(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let a in t) {
      if (un(a))
        continue;
      const f = t[a];
      let u;
      o && re(o, u = xt(a)) ? !r || !r.includes(u) ? n[u] = f : (i || (i = {}))[u] = f : os(e.emitsOptions, a) || (!(a in s) || f !== s[a]) && (s[a] = f, l = !0);
    }
  if (r) {
    const a = ne(n), f = i || fe;
    for (let u = 0; u < r.length; u++) {
      const p = r[u];
      n[p] = Os(
        o,
        a,
        p,
        f[p],
        e,
        !re(f, p)
      );
    }
  }
  return l;
}
function Os(e, t, n, s, o, r) {
  const l = e[n];
  if (l != null) {
    const i = re(l, "default");
    if (i && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && le(a)) {
        const { propsDefaults: f } = o;
        if (n in f)
          s = f[n];
        else {
          const u = ro(o);
          s = f[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        s = a;
      o.ce && o.ce._setProp(n, s);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !i ? s = !1 : l[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Tt(n)) && (s = !0));
  }
  return s;
}
function _i(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return _e(e) && s.set(e, Jt), Jt;
  if (G(r))
    for (let f = 0; f < r.length; f++) {
      const u = xt(r[f]);
      So(u) && (l[u] = fe);
    }
  else if (r)
    for (const f in r) {
      const u = xt(f);
      if (So(u)) {
        const p = r[f], _ = l[u] = G(p) || le(p) ? { type: p } : rt({}, p), w = _.type;
        let L = !1, F = !0;
        if (G(w))
          for (let W = 0; W < w.length; ++W) {
            const D = w[W], H = le(D) && D.name;
            if (H === "Boolean") {
              L = !0;
              break;
            } else H === "String" && (F = !1);
          }
        else
          L = le(w) && w.name === "Boolean";
        _[
          0
          /* shouldCast */
        ] = L, _[
          1
          /* shouldCastTrue */
        ] = F, (L || re(_, "default")) && i.push(u);
      }
    }
  const a = [l, i];
  return _e(e) && s.set(e, a), a;
}
function So(e) {
  return e[0] !== "$" && !un(e);
}
const no = (e) => e === "_" || e === "_ctx" || e === "$stable", so = (e) => G(e) ? e.map(st) : [st(e)], bi = (e, t, n) => {
  if (t._n)
    return t;
  const s = ni((...o) => so(t(...o)), n);
  return s._c = !1, s;
}, Pr = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (no(o)) continue;
    const r = e[o];
    if (le(r))
      t[o] = bi(o, r, s);
    else if (r != null) {
      const l = so(r);
      t[o] = () => l;
    }
  }
}, jr = (e, t) => {
  const n = so(t);
  e.slots.default = () => n;
}, Vr = (e, t, n) => {
  for (const s in t)
    (n || !no(s)) && (e[s] = t[s]);
}, wi = (e, t, n) => {
  const s = e.slots = Lr();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Vr(s, t, n), n && ar(s, "_", o, !0)) : Pr(t, s);
  } else t && jr(e, t);
}, xi = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, l = fe;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : Vr(o, t, n) : (r = !t.$stable, Pr(t, o)), l = t;
  } else t && (jr(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !no(i) && l[i] == null && delete o[i];
}, Ve = Bi;
function Si(e) {
  return Ci(e);
}
function Ci(e, t) {
  const n = ts();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: o,
    patchProp: r,
    createElement: l,
    createText: i,
    createComment: a,
    setText: f,
    setElementText: u,
    parentNode: p,
    nextSibling: _,
    setScopeId: w = Bt,
    insertStaticContent: L
  } = e, F = (c, h, y, k = null, b = null, x = null, A = void 0, $ = null, I = !!h.dynamicChildren) => {
    if (c === h)
      return;
    c && !an(c, h) && (k = Ut(c), xe(c, b, x, !0), c = null), h.patchFlag === -2 && (I = !1, h.dynamicChildren = null);
    const { type: S, ref: j, shapeFlag: R } = h;
    switch (S) {
      case rs:
        W(c, h, y, k);
        break;
      case Mt:
        D(c, h, y, k);
        break;
      case Bn:
        c == null && H(h, y, k, A);
        break;
      case J:
        Je(
          c,
          h,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        );
        break;
      default:
        R & 1 ? K(
          c,
          h,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        ) : R & 6 ? jt(
          c,
          h,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        ) : (R & 64 || R & 128) && S.process(
          c,
          h,
          y,
          k,
          b,
          x,
          A,
          $,
          I,
          Ne
        );
    }
    j != null && b ? hn(j, c && c.ref, x, h || c, !h) : j == null && c && c.ref != null && hn(c.ref, null, x, c, !0);
  }, W = (c, h, y, k) => {
    if (c == null)
      s(
        h.el = i(h.children),
        y,
        k
      );
    else {
      const b = h.el = c.el;
      h.children !== c.children && f(b, h.children);
    }
  }, D = (c, h, y, k) => {
    c == null ? s(
      h.el = a(h.children || ""),
      y,
      k
    ) : h.el = c.el;
  }, H = (c, h, y, k) => {
    [c.el, c.anchor] = L(
      c.children,
      h,
      y,
      k,
      c.el,
      c.anchor
    );
  }, U = ({ el: c, anchor: h }, y, k) => {
    let b;
    for (; c && c !== h; )
      b = _(c), s(c, y, k), c = b;
    s(h, y, k);
  }, N = ({ el: c, anchor: h }) => {
    let y;
    for (; c && c !== h; )
      y = _(c), o(c), c = y;
    o(h);
  }, K = (c, h, y, k, b, x, A, $, I) => {
    if (h.type === "svg" ? A = "svg" : h.type === "math" && (A = "mathml"), c == null)
      Q(
        h,
        y,
        k,
        b,
        x,
        A,
        $,
        I
      );
    else {
      const S = c.el && c.el._isVueCE ? c.el : null;
      try {
        S && S._beginPatch(), pe(
          c,
          h,
          b,
          x,
          A,
          $,
          I
        );
      } finally {
        S && S._endPatch();
      }
    }
  }, Q = (c, h, y, k, b, x, A, $) => {
    let I, S;
    const { props: j, shapeFlag: R, transition: P, dirs: q } = c;
    if (I = c.el = l(
      c.type,
      x,
      j && j.is,
      j
    ), R & 8 ? u(I, c.children) : R & 16 && de(
      c.children,
      I,
      null,
      k,
      b,
      ws(c, x),
      A,
      $
    ), q && Rt(c, null, k, "created"), ge(I, c, c.scopeId, A, k), j) {
      for (const se in j)
        se !== "value" && !un(se) && r(I, se, null, j[se], x, k);
      "value" in j && r(I, "value", null, j.value, x), (S = j.onVnodeBeforeMount) && tt(S, k, c);
    }
    q && Rt(c, null, k, "beforeMount");
    const z = ki(b, P);
    z && P.beforeEnter(I), s(I, h, y), ((S = j && j.onVnodeMounted) || z || q) && Ve(() => {
      S && tt(S, k, c), z && P.enter(I), q && Rt(c, null, k, "mounted");
    }, b);
  }, ge = (c, h, y, k, b) => {
    if (y && w(c, y), k)
      for (let x = 0; x < k.length; x++)
        w(c, k[x]);
    if (b) {
      let x = b.subTree;
      if (h === x || Ur(x.type) && (x.ssContent === h || x.ssFallback === h)) {
        const A = b.vnode;
        ge(
          c,
          A,
          A.scopeId,
          A.slotScopeIds,
          b.parent
        );
      }
    }
  }, de = (c, h, y, k, b, x, A, $, I = 0) => {
    for (let S = I; S < c.length; S++) {
      const j = c[S] = $ ? bt(c[S]) : st(c[S]);
      F(
        null,
        j,
        h,
        y,
        k,
        b,
        x,
        A,
        $
      );
    }
  }, pe = (c, h, y, k, b, x, A) => {
    const $ = h.el = c.el;
    let { patchFlag: I, dynamicChildren: S, dirs: j } = h;
    I |= c.patchFlag & 16;
    const R = c.props || fe, P = h.props || fe;
    let q;
    if (y && Ft(y, !1), (q = P.onVnodeBeforeUpdate) && tt(q, y, h, c), j && Rt(h, c, y, "beforeUpdate"), y && Ft(y, !0), (R.innerHTML && P.innerHTML == null || R.textContent && P.textContent == null) && u($, ""), S ? ve(
      c.dynamicChildren,
      S,
      $,
      y,
      k,
      ws(h, b),
      x
    ) : A || vt(
      c,
      h,
      $,
      null,
      y,
      k,
      ws(h, b),
      x,
      !1
    ), I > 0) {
      if (I & 16)
        He($, R, P, y, b);
      else if (I & 2 && R.class !== P.class && r($, "class", null, P.class, b), I & 4 && r($, "style", R.style, P.style, b), I & 8) {
        const z = h.dynamicProps;
        for (let se = 0; se < z.length; se++) {
          const Z = z[se], Se = R[Z], Ce = P[Z];
          (Ce !== Se || Z === "value") && r($, Z, Se, Ce, b, y);
        }
      }
      I & 1 && c.children !== h.children && u($, h.children);
    } else !A && S == null && He($, R, P, y, b);
    ((q = P.onVnodeUpdated) || j) && Ve(() => {
      q && tt(q, y, h, c), j && Rt(h, c, y, "updated");
    }, k);
  }, ve = (c, h, y, k, b, x, A) => {
    for (let $ = 0; $ < h.length; $++) {
      const I = c[$], S = h[$], j = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        I.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (I.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !an(I, S) || // - In the case of a component, it could contain anything.
        I.shapeFlag & 198) ? p(I.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      F(
        I,
        S,
        j,
        null,
        k,
        b,
        x,
        A,
        !0
      );
    }
  }, He = (c, h, y, k, b) => {
    if (h !== y) {
      if (h !== fe)
        for (const x in h)
          !un(x) && !(x in y) && r(
            c,
            x,
            h[x],
            null,
            b,
            k
          );
      for (const x in y) {
        if (un(x)) continue;
        const A = y[x], $ = h[x];
        A !== $ && x !== "value" && r(c, x, $, A, b, k);
      }
      "value" in y && r(c, "value", h.value, y.value, b);
    }
  }, Je = (c, h, y, k, b, x, A, $, I) => {
    const S = h.el = c ? c.el : i(""), j = h.anchor = c ? c.anchor : i("");
    let { patchFlag: R, dynamicChildren: P, slotScopeIds: q } = h;
    q && ($ = $ ? $.concat(q) : q), c == null ? (s(S, y, k), s(j, y, k), de(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      y,
      j,
      b,
      x,
      A,
      $,
      I
    )) : R > 0 && R & 64 && P && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (ve(
      c.dynamicChildren,
      P,
      y,
      b,
      x,
      A,
      $
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || b && h === b.subTree) && qr(
      c,
      h,
      !0
      /* shallow */
    )) : vt(
      c,
      h,
      y,
      j,
      b,
      x,
      A,
      $,
      I
    );
  }, jt = (c, h, y, k, b, x, A, $, I) => {
    h.slotScopeIds = $, c == null ? h.shapeFlag & 512 ? b.ctx.activate(
      h,
      y,
      k,
      A,
      I
    ) : lt(
      h,
      y,
      k,
      b,
      x,
      A,
      I
    ) : we(c, h, I);
  }, lt = (c, h, y, k, b, x, A) => {
    const $ = c.component = Wi(
      c,
      k,
      b
    );
    if (ai(c) && ($.ctx.renderer = Ne), zi($, !1, A), $.asyncDep) {
      if (b && b.registerDep($, mt, A), !c.el) {
        const I = $.subTree = ot(Mt);
        D(null, I, h, y), c.placeholder = I.el;
      }
    } else
      mt(
        $,
        c,
        h,
        y,
        b,
        x,
        A
      );
  }, we = (c, h, y) => {
    const k = h.component = c.component;
    if (Li(c, h, y))
      if (k.asyncDep && !k.asyncResolved) {
        gt(k, h, y);
        return;
      } else
        k.next = h, k.update();
    else
      h.el = c.el, k.vnode = h;
  }, mt = (c, h, y, k, b, x, A) => {
    const $ = () => {
      if (c.isMounted) {
        let { next: R, bu: P, u: q, parent: z, vnode: se } = c;
        {
          const Le = Hr(c);
          if (Le) {
            R && (R.el = se.el, gt(c, R, A)), Le.asyncDep.then(() => {
              c.isUnmounted || $();
            });
            return;
          }
        }
        let Z = R, Se;
        Ft(c, !1), R ? (R.el = se.el, gt(c, R, A)) : R = se, P && Dn(P), (Se = R.props && R.props.onVnodeBeforeUpdate) && tt(Se, z, R, se), Ft(c, !0);
        const Ce = ko(c), ke = c.subTree;
        c.subTree = Ce, F(
          ke,
          Ce,
          // parent may have changed if it's in a teleport
          p(ke.el),
          // anchor may have changed if it's in a fragment
          Ut(ke),
          c,
          b,
          x
        ), R.el = Ce.el, Z === null && Di(c, Ce.el), q && Ve(q, b), (Se = R.props && R.props.onVnodeUpdated) && Ve(
          () => tt(Se, z, R, se),
          b
        );
      } else {
        let R;
        const { el: P, props: q } = h, { bm: z, m: se, parent: Z, root: Se, type: Ce } = c, ke = pn(h);
        Ft(c, !1), z && Dn(z), !ke && (R = q && q.onVnodeBeforeMount) && tt(R, Z, h), Ft(c, !0);
        {
          Se.ce && // @ts-expect-error _def is private
          Se.ce._def.shadowRoot !== !1 && Se.ce._injectChildStyle(Ce);
          const Le = c.subTree = ko(c);
          F(
            null,
            Le,
            y,
            k,
            c,
            b,
            x
          ), h.el = Le.el;
        }
        if (se && Ve(se, b), !ke && (R = q && q.onVnodeMounted)) {
          const Le = h;
          Ve(
            () => tt(R, Z, Le),
            b
          );
        }
        (h.shapeFlag & 256 || Z && pn(Z.vnode) && Z.vnode.shapeFlag & 256) && c.a && Ve(c.a, b), c.isMounted = !0, h = y = k = null;
      }
    };
    c.scope.on();
    const I = c.effect = new dr($);
    c.scope.off();
    const S = c.update = I.run.bind(I), j = c.job = I.runIfDirty.bind(I);
    j.i = c, j.id = c.uid, I.scheduler = () => eo(j), Ft(c, !0), S();
  }, gt = (c, h, y) => {
    h.component = c;
    const k = c.vnode.props;
    c.vnode = h, c.next = null, yi(c, h.props, k, y), xi(c, h.children, y), St(), wo(c), Ct();
  }, vt = (c, h, y, k, b, x, A, $, I = !1) => {
    const S = c && c.children, j = c ? c.shapeFlag : 0, R = h.children, { patchFlag: P, shapeFlag: q } = h;
    if (P > 0) {
      if (P & 128) {
        qt(
          S,
          R,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        );
        return;
      } else if (P & 256) {
        Vt(
          S,
          R,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        );
        return;
      }
    }
    q & 8 ? (j & 16 && At(S, b, x), R !== S && u(y, R)) : j & 16 ? q & 16 ? qt(
      S,
      R,
      y,
      k,
      b,
      x,
      A,
      $,
      I
    ) : At(S, b, x, !0) : (j & 8 && u(y, ""), q & 16 && de(
      R,
      y,
      k,
      b,
      x,
      A,
      $,
      I
    ));
  }, Vt = (c, h, y, k, b, x, A, $, I) => {
    c = c || Jt, h = h || Jt;
    const S = c.length, j = h.length, R = Math.min(S, j);
    let P;
    for (P = 0; P < R; P++) {
      const q = h[P] = I ? bt(h[P]) : st(h[P]);
      F(
        c[P],
        q,
        y,
        null,
        b,
        x,
        A,
        $,
        I
      );
    }
    S > j ? At(
      c,
      b,
      x,
      !0,
      !1,
      R
    ) : de(
      h,
      y,
      k,
      b,
      x,
      A,
      $,
      I,
      R
    );
  }, qt = (c, h, y, k, b, x, A, $, I) => {
    let S = 0;
    const j = h.length;
    let R = c.length - 1, P = j - 1;
    for (; S <= R && S <= P; ) {
      const q = c[S], z = h[S] = I ? bt(h[S]) : st(h[S]);
      if (an(q, z))
        F(
          q,
          z,
          y,
          null,
          b,
          x,
          A,
          $,
          I
        );
      else
        break;
      S++;
    }
    for (; S <= R && S <= P; ) {
      const q = c[R], z = h[P] = I ? bt(h[P]) : st(h[P]);
      if (an(q, z))
        F(
          q,
          z,
          y,
          null,
          b,
          x,
          A,
          $,
          I
        );
      else
        break;
      R--, P--;
    }
    if (S > R) {
      if (S <= P) {
        const q = P + 1, z = q < j ? h[q].el : k;
        for (; S <= P; )
          F(
            null,
            h[S] = I ? bt(h[S]) : st(h[S]),
            y,
            z,
            b,
            x,
            A,
            $,
            I
          ), S++;
      }
    } else if (S > P)
      for (; S <= R; )
        xe(c[S], b, x, !0), S++;
    else {
      const q = S, z = S, se = /* @__PURE__ */ new Map();
      for (S = z; S <= P; S++) {
        const $e = h[S] = I ? bt(h[S]) : st(h[S]);
        $e.key != null && se.set($e.key, S);
      }
      let Z, Se = 0;
      const Ce = P - z + 1;
      let ke = !1, Le = 0;
      const it = new Array(Ce);
      for (S = 0; S < Ce; S++) it[S] = 0;
      for (S = q; S <= R; S++) {
        const $e = c[S];
        if (Se >= Ce) {
          xe($e, b, x, !0);
          continue;
        }
        let Ue;
        if ($e.key != null)
          Ue = se.get($e.key);
        else
          for (Z = z; Z <= P; Z++)
            if (it[Z - z] === 0 && an($e, h[Z])) {
              Ue = Z;
              break;
            }
        Ue === void 0 ? xe($e, b, x, !0) : (it[Ue - z] = S + 1, Ue >= Le ? Le = Ue : ke = !0, F(
          $e,
          h[Ue],
          y,
          null,
          b,
          x,
          A,
          $,
          I
        ), Se++);
      }
      const tn = ke ? Mi(it) : Jt;
      for (Z = tn.length - 1, S = Ce - 1; S >= 0; S--) {
        const $e = z + S, Ue = h[$e], Mn = h[$e + 1], nn = $e + 1 < j ? (
          // #13559, fallback to el placeholder for unresolved async component
          Mn.el || Mn.placeholder
        ) : k;
        it[S] === 0 ? F(
          null,
          Ue,
          y,
          nn,
          b,
          x,
          A,
          $,
          I
        ) : ke && (Z < 0 || S !== tn[Z] ? et(Ue, y, nn, 2) : Z--);
      }
    }
  }, et = (c, h, y, k, b = null) => {
    const { el: x, type: A, transition: $, children: I, shapeFlag: S } = c;
    if (S & 6) {
      et(c.component.subTree, h, y, k);
      return;
    }
    if (S & 128) {
      c.suspense.move(h, y, k);
      return;
    }
    if (S & 64) {
      A.move(c, h, y, Ne);
      return;
    }
    if (A === J) {
      s(x, h, y);
      for (let R = 0; R < I.length; R++)
        et(I[R], h, y, k);
      s(c.anchor, h, y);
      return;
    }
    if (A === Bn) {
      U(c, h, y);
      return;
    }
    if (k !== 2 && S & 1 && $)
      if (k === 0)
        $.beforeEnter(x), s(x, h, y), Ve(() => $.enter(x), b);
      else {
        const { leave: R, delayLeave: P, afterLeave: q } = $, z = () => {
          c.ctx.isUnmounted ? o(x) : s(x, h, y);
        }, se = () => {
          x._isLeaving && x[ri](
            !0
            /* cancelled */
          ), R(x, () => {
            z(), q && q();
          });
        };
        P ? P(x, z, se) : se();
      }
    else
      s(x, h, y);
  }, xe = (c, h, y, k = !1, b = !1) => {
    const {
      type: x,
      props: A,
      ref: $,
      children: I,
      dynamicChildren: S,
      shapeFlag: j,
      patchFlag: R,
      dirs: P,
      cacheIndex: q
    } = c;
    if (R === -2 && (b = !1), $ != null && (St(), hn($, null, y, c, !0), Ct()), q != null && (h.renderCache[q] = void 0), j & 256) {
      h.ctx.deactivate(c);
      return;
    }
    const z = j & 1 && P, se = !pn(c);
    let Z;
    if (se && (Z = A && A.onVnodeBeforeUnmount) && tt(Z, h, c), j & 6)
      Ht(c.component, y, k);
    else {
      if (j & 128) {
        c.suspense.unmount(y, k);
        return;
      }
      z && Rt(c, null, h, "beforeUnmount"), j & 64 ? c.type.remove(
        c,
        h,
        y,
        Ne,
        k
      ) : S && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !S.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (x !== J || R > 0 && R & 64) ? At(
        S,
        h,
        y,
        !1,
        !0
      ) : (x === J && R & 384 || !b && j & 16) && At(I, h, y), k && $t(c);
    }
    (se && (Z = A && A.onVnodeUnmounted) || z) && Ve(() => {
      Z && tt(Z, h, c), z && Rt(c, null, h, "unmounted");
    }, y);
  }, $t = (c) => {
    const { type: h, el: y, anchor: k, transition: b } = c;
    if (h === J) {
      je(y, k);
      return;
    }
    if (h === Bn) {
      N(c);
      return;
    }
    const x = () => {
      o(y), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (c.shapeFlag & 1 && b && !b.persisted) {
      const { leave: A, delayLeave: $ } = b, I = () => A(y, x);
      $ ? $(c.el, x, I) : I();
    } else
      x();
  }, je = (c, h) => {
    let y;
    for (; c !== h; )
      y = _(c), o(c), c = y;
    o(h);
  }, Ht = (c, h, y) => {
    const { bum: k, scope: b, job: x, subTree: A, um: $, m: I, a: S } = c;
    Co(I), Co(S), k && Dn(k), b.stop(), x && (x.flags |= 8, xe(A, c, h, y)), $ && Ve($, h), Ve(() => {
      c.isUnmounted = !0;
    }, h);
  }, At = (c, h, y, k = !1, b = !1, x = 0) => {
    for (let A = x; A < c.length; A++)
      xe(c[A], h, y, k, b);
  }, Ut = (c) => {
    if (c.shapeFlag & 6)
      return Ut(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const h = _(c.anchor || c.el), y = h && h[si];
    return y ? _(y) : h;
  };
  let Fe = !1;
  const Ee = (c, h, y) => {
    c == null ? h._vnode && xe(h._vnode, null, null, !0) : F(
      h._vnode || null,
      c,
      h,
      null,
      null,
      null,
      y
    ), h._vnode = c, Fe || (Fe = !0, wo(), $r(), Fe = !1);
  }, Ne = {
    p: F,
    um: xe,
    m: et,
    r: $t,
    mt: lt,
    mc: de,
    pc: vt,
    pbc: ve,
    n: Ut,
    o: e
  };
  return {
    render: Ee,
    hydrate: void 0,
    createApp: mi(Ee)
  };
}
function ws({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ft({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ki(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function qr(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (G(s) && G(o))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = bt(o[r]), i.el = l.el), !n && i.patchFlag !== -2 && qr(l, i)), i.type === rs && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === Mt && !i.el && (i.el = l.el);
    }
}
function Mi(e) {
  const t = e.slice(), n = [0];
  let s, o, r, l, i;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const f = e[s];
    if (f !== 0) {
      if (o = n[n.length - 1], e[o] < f) {
        t[s] = o, n.push(s);
        continue;
      }
      for (r = 0, l = n.length - 1; r < l; )
        i = r + l >> 1, e[n[i]] < f ? r = i + 1 : l = i;
      f < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, l = n[r - 1]; r-- > 0; )
    n[r] = l, l = t[l];
  return n;
}
function Hr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Hr(t);
}
function Co(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Ei = Symbol.for("v-scx"), Ii = () => gi(Ei);
function Ti(e, t, n) {
  return $i(e, t, n);
}
function $i(e, t, n = fe) {
  const { immediate: s, deep: o, flush: r, once: l } = n, i = rt({}, n), a = t && s || !t && r !== "post";
  let f;
  if (wn) {
    if (r === "sync") {
      const w = Ii();
      f = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!a) {
      const w = () => {
      };
      return w.stop = Bt, w.resume = Bt, w.pause = Bt, w;
    }
  }
  const u = Et;
  i.call = (w, L, F) => pt(w, u, L, F);
  let p = !1;
  r === "post" ? i.scheduler = (w) => {
    Ve(w, u && u.suspense);
  } : r !== "sync" && (p = !0, i.scheduler = (w, L) => {
    L ? w() : eo(w);
  }), i.augmentJob = (w) => {
    t && (w.flags |= 4), p && (w.flags |= 2, u && (w.id = u.uid, w.i = u));
  };
  const _ = Yl(e, t, i);
  return wn && (f ? f.push(_) : a && _()), _;
}
const Ai = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xt(t)}Modifiers`] || e[`${Tt(t)}Modifiers`];
function Oi(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || fe;
  let o = n;
  const r = t.startsWith("update:"), l = r && Ai(s, t.slice(7));
  l && (l.trim && (o = n.map((u) => be(u) ? u.trim() : u)), l.number && (o = n.map(Ks)));
  let i, a = s[i = ms(t)] || // also try camelCase event handler (#2249)
  s[i = ms(xt(t))];
  !a && r && (a = s[i = ms(Tt(t))]), a && pt(
    a,
    e,
    6,
    o
  );
  const f = s[i + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, pt(
      f,
      e,
      6,
      o
    );
  }
}
function Ri(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let l = {};
  return r ? (G(r) ? r.forEach((i) => l[i] = null) : rt(l, r), _e(e) && s.set(e, l), l) : (_e(e) && s.set(e, null), null);
}
function os(e, t) {
  return !e || !Yn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), re(e, t[0].toLowerCase() + t.slice(1)) || re(e, Tt(t)) || re(e, t));
}
function ko(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: o,
    propsOptions: [r],
    slots: l,
    attrs: i,
    emit: a,
    render: f,
    renderCache: u,
    props: p,
    data: _,
    setupState: w,
    ctx: L,
    inheritAttrs: F
  } = e, W = Wn(e);
  let D, H;
  try {
    if (n.shapeFlag & 4) {
      const N = o || s, K = N;
      D = st(
        f.call(
          K,
          N,
          u,
          p,
          w,
          _,
          L
        )
      ), H = i;
    } else {
      const N = t;
      D = st(
        N.length > 1 ? N(
          p,
          { attrs: i, slots: l, emit: a }
        ) : N(
          p,
          null
        )
      ), H = t.props ? i : Fi(i);
    }
  } catch (N) {
    gn.length = 0, ss(N, e, 1), D = ot(Mt);
  }
  let U = D;
  if (H && F !== !1) {
    const N = Object.keys(H), { shapeFlag: K } = U;
    N.length && K & 7 && (r && N.some(Hs) && (H = Ni(
      H,
      r
    )), U = en(U, H, !1, !0));
  }
  return n.dirs && (U = en(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(n.dirs) : n.dirs), n.transition && to(U, n.transition), D = U, Wn(W), D;
}
const Fi = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Yn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ni = (e, t) => {
  const n = {};
  for (const s in e)
    (!Hs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Li(e, t, n) {
  const { props: s, children: o, component: r } = e, { props: l, children: i, patchFlag: a } = t, f = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Mo(s, l, f) : !!l;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const _ = u[p];
        if (l[_] !== s[_] && !os(f, _))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === l ? !1 : s ? l ? Mo(s, l, f) : !0 : !!l;
  return !1;
}
function Mo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    if (t[r] !== e[r] && !os(n, r))
      return !0;
  }
  return !1;
}
function Di({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ur = (e) => e.__isSuspense;
function Bi(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : ti(e);
}
const J = Symbol.for("v-fgt"), rs = Symbol.for("v-txt"), Mt = Symbol.for("v-cmt"), Bn = Symbol.for("v-stc"), gn = [];
let qe = null;
function M(e = !1) {
  gn.push(qe = e ? null : []);
}
function Pi() {
  gn.pop(), qe = gn[gn.length - 1] || null;
}
let bn = 1;
function Eo(e, t = !1) {
  bn += e, e < 0 && qe && t && (qe.hasOnce = !0);
}
function Kr(e) {
  return e.dynamicChildren = bn > 0 ? qe || Jt : null, Pi(), bn > 0 && qe && qe.push(e), e;
}
function E(e, t, n, s, o, r) {
  return Kr(
    g(
      e,
      t,
      n,
      s,
      o,
      r,
      !0
    )
  );
}
function ji(e, t, n, s, o) {
  return Kr(
    ot(
      e,
      t,
      n,
      s,
      o,
      !0
    )
  );
}
function Wr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function an(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Xr = ({ key: e }) => e ?? null, Pn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? be(e) || Re(e) || le(e) ? { i: Xe, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, s = 0, o = null, r = e === J ? 0 : 1, l = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xr(t),
    ref: t && Pn(t),
    scopeId: Or,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: Xe
  };
  return i ? (oo(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= be(n) ? 8 : 16), bn > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  qe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && qe.push(a), a;
}
const ot = Vi;
function Vi(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === di) && (e = Mt), Wr(e)) {
    const i = en(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && oo(i, n), bn > 0 && !r && qe && (i.shapeFlag & 6 ? qe[qe.indexOf(e)] = i : qe.push(i)), i.patchFlag = -2, i;
  }
  if (Yi(e) && (e = e.__vccOpts), t) {
    t = qi(t);
    let { class: i, style: a } = t;
    i && !be(i) && (t.class = Be(i)), _e(a) && (Zs(a) && !G(a) && (a = rt({}, a)), t.style = Ws(a));
  }
  const l = be(e) ? 1 : Ur(e) ? 128 : oi(e) ? 64 : _e(e) ? 4 : le(e) ? 2 : 0;
  return g(
    e,
    t,
    n,
    s,
    o,
    l,
    r,
    !0
  );
}
function qi(e) {
  return e ? Zs(e) || Dr(e) ? rt({}, e) : e : null;
}
function en(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: a } = e, f = t ? Hi(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Xr(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? G(r) ? r.concat(Pn(t)) : [r, Pn(t)] : Pn(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: i,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== J ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && en(e.ssContent),
    ssFallback: e.ssFallback && en(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && to(
    u,
    a.clone(u)
  ), u;
}
function ye(e = " ", t = 0) {
  return ot(rs, null, e, t);
}
function Io(e, t) {
  const n = ot(Bn, null, e);
  return n.staticCount = t, n;
}
function Y(e = "", t = !1) {
  return t ? (M(), ji(Mt, null, e)) : ot(Mt, null, e);
}
function st(e) {
  return e == null || typeof e == "boolean" ? ot(Mt) : G(e) ? ot(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Wr(e) ? bt(e) : ot(rs, null, String(e));
}
function bt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : en(e);
}
function oo(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (G(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), oo(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Dr(t) ? t._ctx = Xe : o === 3 && Xe && (Xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else le(t) ? (t = { default: t, _ctx: Xe }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [ye(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Hi(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Be([t.class, s.class]));
      else if (o === "style")
        t.style = Ws([t.style, s.style]);
      else if (Yn(o)) {
        const r = t[o], l = s[o];
        l && r !== l && !(G(r) && r.includes(l)) && (t[o] = r ? [].concat(r, l) : l);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function tt(e, t, n, s = null) {
  pt(e, t, 7, [
    n,
    s
  ]);
}
const Ui = Fr();
let Ki = 0;
function Wi(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || Ui, r = {
    uid: Ki++,
    vnode: e,
    type: s,
    parent: t,
    appContext: o,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Sl(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(o.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: _i(s, o),
    emitsOptions: Ri(s, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: fe,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: fe,
    data: fe,
    props: fe,
    attrs: fe,
    slots: fe,
    refs: fe,
    setupState: fe,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Oi.bind(null, r), e.ce && e.ce(r), r;
}
let Et = null;
const Xi = () => Et || Xe;
let zn, Rs;
{
  const e = ts(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (r) => {
      o.length > 1 ? o.forEach((l) => l(r)) : o[0](r);
    };
  };
  zn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Et = n
  ), Rs = t(
    "__VUE_SSR_SETTERS__",
    (n) => wn = n
  );
}
const ro = (e) => {
  const t = Et;
  return zn(e), e.scope.on(), () => {
    e.scope.off(), zn(t);
  };
}, To = () => {
  Et && Et.scope.off(), zn(null);
};
function zr(e) {
  return e.vnode.shapeFlag & 4;
}
let wn = !1;
function zi(e, t = !1, n = !1) {
  t && Rs(t);
  const { props: s, children: o } = e.vnode, r = zr(e);
  vi(e, s, r, t), wi(e, o, n || t);
  const l = r ? Ji(e, t) : void 0;
  return t && Rs(!1), l;
}
function Ji(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, hi);
  const { setup: s } = n;
  if (s) {
    St();
    const o = e.setupContext = s.length > 1 ? Qi(e) : null, r = ro(e), l = kn(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = or(l);
    if (Ct(), r(), (i || e.sp) && !pn(e) && ii(e), i) {
      if (l.then(To, To), t)
        return l.then((a) => {
          $o(e, a);
        }).catch((a) => {
          ss(a, e, 0);
        });
      e.asyncDep = l;
    } else
      $o(e, l);
  } else
    Jr(e);
}
function $o(e, t, n) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = Er(t)), Jr(e);
}
function Jr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Bt);
}
const Gi = {
  get(e, t) {
    return Te(e, "get", ""), e[t];
  }
};
function Qi(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Gi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ls(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Er(Ul(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in mn)
        return mn[n](e);
    },
    has(t, n) {
      return n in t || n in mn;
    }
  })) : e.proxy;
}
function Yi(e) {
  return le(e) && "__vccOpts" in e;
}
const yt = (e, t) => Gl(e, t, wn), Zi = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Fs;
const Ao = typeof window < "u" && window.trustedTypes;
if (Ao)
  try {
    Fs = /* @__PURE__ */ Ao.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Gr = Fs ? (e) => Fs.createHTML(e) : (e) => e, ea = "http://www.w3.org/2000/svg", ta = "http://www.w3.org/1998/Math/MathML", ut = typeof document < "u" ? document : null, Oo = ut && /* @__PURE__ */ ut.createElement("template"), na = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? ut.createElementNS(ea, e) : t === "mathml" ? ut.createElementNS(ta, e) : n ? ut.createElement(e, { is: n }) : ut.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => ut.createTextNode(e),
  createComment: (e) => ut.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ut.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, o, r) {
    const l = n ? n.previousSibling : t.lastChild;
    if (o && (o === r || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === r || !(o = o.nextSibling)); )
        ;
    else {
      Oo.innerHTML = Gr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Oo.content;
      if (s === "svg" || s === "mathml") {
        const a = i.firstChild;
        for (; a.firstChild; )
          i.appendChild(a.firstChild);
        i.removeChild(a);
      }
      t.insertBefore(i, n);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, sa = Symbol("_vtc");
function oa(e, t, n) {
  const s = e[sa];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Jn = Symbol("_vod"), Qr = Symbol("_vsh"), ra = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Jn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : cn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), cn(e, !0), s.enter(e)) : s.leave(e, () => {
      cn(e, !1);
    }) : cn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    cn(e, t);
  }
};
function cn(e, t) {
  e.style.display = t ? e[Jn] : "none", e[Qr] = !t;
}
const la = Symbol(""), ia = /(?:^|;)\s*display\s*:/;
function aa(e, t, n) {
  const s = e.style, o = be(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (be(t))
        for (const l of t.split(";")) {
          const i = l.slice(0, l.indexOf(":")).trim();
          n[i] == null && jn(s, i, "");
        }
      else
        for (const l in t)
          n[l] == null && jn(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), jn(s, l, n[l]);
  } else if (o) {
    if (t !== n) {
      const l = s[la];
      l && (n += ";" + l), s.cssText = n, r = ia.test(n);
    }
  } else t && e.removeAttribute("style");
  Jn in e && (e[Jn] = r ? s.display : "", e[Qr] && (s.display = "none"));
}
const Ro = /\s*!important$/;
function jn(e, t, n) {
  if (G(n))
    n.forEach((s) => jn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = ca(e, t);
    Ro.test(n) ? e.setProperty(
      Tt(s),
      n.replace(Ro, ""),
      "important"
    ) : e[s] = n;
  }
}
const Fo = ["Webkit", "Moz", "ms"], xs = {};
function ca(e, t) {
  const n = xs[t];
  if (n)
    return n;
  let s = xt(t);
  if (s !== "filter" && s in e)
    return xs[t] = s;
  s = ir(s);
  for (let o = 0; o < Fo.length; o++) {
    const r = Fo[o] + s;
    if (r in e)
      return xs[t] = r;
  }
  return t;
}
const No = "http://www.w3.org/1999/xlink";
function Lo(e, t, n, s, o, r = xl(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(No, t.slice(6, t.length)) : e.setAttributeNS(No, t, n) : n == null || r && !cr(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : It(n) ? String(n) : n
  );
}
function Do(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Gr(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const i = r === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (i !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let l = !1;
  if (n === "" || n == null) {
    const i = typeof e[t];
    i === "boolean" ? n = cr(n) : n == null && i === "string" ? (n = "", l = !0) : i === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(o || t);
}
function zt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function ua(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Bo = Symbol("_vei");
function fa(e, t, n, s, o = null) {
  const r = e[Bo] || (e[Bo] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [i, a] = da(t);
    if (s) {
      const f = r[t] = ma(
        s,
        o
      );
      zt(e, i, f, a);
    } else l && (ua(e, i, l, a), r[t] = void 0);
  }
}
const Po = /(?:Once|Passive|Capture)$/;
function da(e) {
  let t;
  if (Po.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Po); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Tt(e.slice(2)), t];
}
let Ss = 0;
const ha = /* @__PURE__ */ Promise.resolve(), pa = () => Ss || (ha.then(() => Ss = 0), Ss = Date.now());
function ma(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    pt(
      ga(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = pa(), n;
}
function ga(e, t) {
  if (G(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (o) => !o._stopped && s && s(o)
    );
  } else
    return t;
}
const jo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, va = (e, t, n, s, o, r) => {
  const l = o === "svg";
  t === "class" ? oa(e, s, l) : t === "style" ? aa(e, n, s) : Yn(t) ? Hs(t) || fa(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ya(e, t, s, l)) ? (Do(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Lo(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !be(s)) ? Do(e, xt(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Lo(e, t, s, l));
};
function ya(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && jo(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return jo(t) && be(n) ? !1 : t in e;
}
const Vo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (n) => Dn(t, n) : t;
};
function _a(e) {
  e.target.composing = !0;
}
function qo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Cs = Symbol("_assign");
function Ho(e, t, n) {
  return t && (e = e.trim()), n && (e = Ks(e)), e;
}
const ks = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[Cs] = Vo(o);
    const r = s || o.props && o.props.type === "number";
    zt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[Cs](Ho(e.value, n, r));
    }), (n || r) && zt(e, "change", () => {
      e.value = Ho(e.value, n, r);
    }), t || (zt(e, "compositionstart", _a), zt(e, "compositionend", qo), zt(e, "change", qo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, l) {
    if (e[Cs] = Vo(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Ks(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, ba = ["ctrl", "shift", "alt", "meta"], wa = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => ba.some((n) => e[`${n}Key`] && !t.includes(n))
}, Nt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = wa[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, xa = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Uo = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const r = Tt(o.key);
    if (t.some(
      (l) => l === r || xa[l] === r
    ))
      return e(o);
  });
}, Sa = /* @__PURE__ */ rt({ patchProp: va }, na);
let Ko;
function Ca() {
  return Ko || (Ko = Si(Sa));
}
const ka = (...e) => {
  const t = Ca().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = Ea(s);
    if (!o) return;
    const r = t._component;
    !le(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = n(o, !1, Ma(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function Ma(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ea(e) {
  return be(e) ? document.querySelector(e) : e;
}
const Ia = 4e3, Ns = /* @__PURE__ */ new Map(), Gn = /* @__PURE__ */ new Map();
let xn = null;
function Ls(e) {
  xn !== e && Gn.clear(), xn = e;
}
function Ds() {
  Ns.clear(), Gn.clear();
}
const is = [
  ["下雨", "雨天", "淋雨", "雨停", "大雨", "小雨", "阵雨", "雷雨", "冒雨", "阴雨", "梅雨", "细雨"],
  ["晴天", "晴朗", "大晴", "艳阳", "阳光", "放晴", "天晴", "万里无云"],
  ["下雪", "雪天", "暴雪", "小雪", "飘雪", "初雪", "积雪", "雪景"],
  ["刮风", "大风", "吹风", "微风", "晚风", "寒风", "海风", "江风"],
  ["晚霞", "夕阳", "日落", "黄昏", "落日", "暮色", "余晖", "傍晚"],
  ["清晨", "早上", "早晨", "晨光", "日出", "清早", "天刚亮", "早起"],
  ["夜里", "夜晚", "深夜", "晚上", "夜色", "月光", "凌晨", "半夜", "宵夜"],
  ["河边", "江边", "河岸", "溪边", "水边", "沿河", "滨江", "河堤", "江岸"],
  ["海边", "海岸", "沙滩", "海滩", "海风", "海浪", "看海", "礁石", "灯塔"],
  ["公园", "草坪", "银杏", "树林", "湖边", "植物园", "林荫道", "步道"],
  ["咖啡", "咖啡店", "咖啡馆", "拿铁", "美式", "手冲", "卡布奇诺", "冷萃"],
  ["茶馆", "喝茶", "奶茶", "清茶", "乌龙", "抹茶", "茶室"],
  ["看书", "读书", "阅读", "书店", "翻书", "图书馆", "小说", "自习", "书架"],
  ["散步", "溜达", "走走", "漫步", "步行", "压马路", "逛街", "闲逛"],
  ["跑步", "夜跑", "晨跑", "慢跑", "操场", "运动", "健身", "骑行", "骑车"],
  ["吃饭", "聚餐", "晚饭", "午饭", "火锅", "烧烤", "拉面", "小馆", "餐厅", "做饭"],
  ["电影", "看电影", "影院", "电影院", "观影", "放映厅"],
  ["展览", "美术馆", "博物馆", "画展", "看展", "艺术馆"],
  ["开心", "雀跃", "高兴", "愉快", "快乐", "喜悦", "满足", "畅快", "轻松", "舒畅"],
  ["难过", "低落", "伤心", "沮丧", "失落", "郁闷", "烦躁", "压抑", "堵得慌", "很闷", "心情差", "委屈", "焦虑"],
  ["平静", "安宁", "安静", "宁静", "舒缓", "踏实", "发呆", "放空"],
  ["疲惫", "好累", "累坏了", "困倦", "通宵", "熬夜", "加班", "赶稿"],
  ["独自", "一个人", "独处", "孤身", "自己"],
  ["一起", "同行", "陪同", "结伴", "聚会", "约了", "碰面", "聊天"],
  ["实验", "答辩", "论文", "代码", "调试", "比赛", "项目", "实验室", "课题组", "汇报"],
  ["旅行", "出游", "爬山", "徒步", "古镇", "高铁", "火车", "航班", "民宿"],
  ["拍照", "相机", "胶片", "快门", "摄影", "镜头", "抓拍"],
  ["猫", "小猫", "猫咪", "橘猫", "狸花猫", "狗", "小狗", "遛狗"]
], Yr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, Zr = /* @__PURE__ */ new Set([
  "今天",
  "昨天",
  "那天",
  "当时",
  "时候",
  "觉得",
  "感觉",
  "一下",
  "一点",
  "有点",
  "一个",
  "一起",
  "因为",
  "所以",
  "但是",
  "还是",
  "已经",
  "真的",
  "非常",
  "特别",
  "自己",
  "我们",
  "他们",
  "什么",
  "怎么",
  "好像",
  "记得",
  "去年",
  "今年",
  "前年"
]);
function ht(e, t) {
  let n = e.indexOf(t);
  for (; n !== -1; ) {
    const s = e.slice(Math.max(0, n - 8), n);
    if (!Yr.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function Ta(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    Yr.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function lo(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const r of is)
      if (r.some((l) => s.includes(l) || l.includes(s)))
        for (const l of r) l !== s && o.add(l);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let r = 0; r < s.length - 1; r++) {
        const l = s.slice(r, r + 2);
        Zr.has(l) || o.add(l);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Vn = is.length, Bs = 68, $a = Vn + Bs;
function Wo(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function el(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function tl(e, t, n) {
  if (e.size >= Ia) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function Ps(e) {
  const t = e.toLowerCase(), n = Ns.get(t);
  if (n) return n;
  const s = new Float32Array($a);
  for (let i = 0; i < Vn; i++) {
    const a = is[i];
    let f = 0;
    for (const u of a)
      ht(t, u) && (f += 1);
    f > 0 && (s[i] = 1.6 * (1 + Math.log1p(f)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (Zr.has(a)) continue;
    const f = Wo(a), u = Vn + f % Bs, p = f & 1 ? -1 : 1;
    s[u] += p * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const a = Wo(i), f = Vn + a % Bs, u = a & 1 ? -1 : 1;
    s[f] += u * 0.9;
  }
  const l = el(s);
  return tl(Ns, t, l), l;
}
async function Xo(e) {
  const t = Gn.get(e);
  if (t) return t;
  if (!xn) return Ps(e);
  const n = await xn.embed(e), s = el(n instanceof Float32Array ? n : new Float32Array(n));
  return tl(Gn, e, s), s;
}
function nl(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function sl(e) {
  return e.map((t) => {
    const n = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), s = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: r };
  });
}
function Aa(e, t, n, s) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const a = t.reduce((f, u) => {
      if (r.includes(u)) return f + 4;
      if (l.includes(u)) return f + 2;
      if (i.includes(u)) return f + 1;
      if (s === "synonym") {
        const p = n.get(u) ?? [];
        if (p.some((_) => ht(r, _))) return f + 2.5;
        if (p.some((_) => ht(l, _))) return f + 1.2;
        if (p.some((_) => ht(i, _))) return f + 0.5;
      }
      return f;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function ol(e, t, n) {
  const s = e.length, o = e.reduce((a, f) => a + f.len, 0) / s, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let f = 0;
    const u = n.get(a) ?? [];
    for (const p of e)
      (p.original.includes(a) || p.image.includes(a) || p.generated.includes(a) || u.some((_) => ht(p.original, _) || ht(p.image, _))) && f++;
    i.set(a, f);
  }
  return e.map((a) => {
    let f = 0;
    const u = 1 - l + l * (a.len / o);
    for (const p of t) {
      const _ = i.get(p) ?? 0, w = Math.log(1 + (s - _ + 0.5) / (_ + 0.5)), L = a.original.includes(p) ? Math.max(1, Ta(a.original, p)) : 0, F = a.image.includes(p) ? 1 : 0, W = a.generated.includes(p) ? 1 : 0;
      let D = L * 4 + F * 1.8 + W * 0.8;
      if (L === 0) {
        const H = n.get(p) ?? [];
        let U = 0, N = 0, K = 0;
        for (const Q of H)
          ht(a.original, Q) ? U++ : ht(a.image, Q) ? N++ : ht(a.generated, Q) && K++;
        D += Math.min(2, U) * 2.4 + Math.min(1, N) * 1.1 + Math.min(1, K) * 0.4;
      }
      D > 0 && (f += w * (D * (r + 1) / (D + r * u)));
    }
    return f;
  });
}
function rl(e, t, n, s) {
  const o = e.filter(
    (u) => u.bm25Score > 0 || u.semanticScore >= t
  );
  if (!o.length) return [];
  const r = 60, l = [...o].sort((u, p) => p.bm25Score - u.bm25Score || p.semanticScore - u.semanticScore), i = [...o].sort((u, p) => p.semanticScore - u.semanticScore || p.bm25Score - u.bm25Score), a = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  return l.forEach((u, p) => a.set(u.memory.id, p + 1)), i.forEach((u, p) => f.set(u.memory.id, p + 1)), o.map((u) => {
    const p = a.get(u.memory.id) ?? o.length, _ = f.get(u.memory.id) ?? o.length, w = u.bm25Score > 0 ? n / (r + p) : 0, L = u.semanticScore > 0.08 ? s / (r + _) : 0, F = w + L + u.bm25Score * 5e-4 + Math.max(0, u.semanticScore) * 1e-3;
    return {
      memory: u.memory,
      score: F,
      bm25Score: u.bm25Score,
      semanticScore: u.semanticScore
    };
  }).sort((u, p) => p.score - u.score || p.memory.date.localeCompare(u.memory.date));
}
function Oa(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = lo(t);
  if (!s.length || !e.length) return [];
  const r = sl(e);
  if (n === "keyword" || n === "synonym")
    return Aa(r, s, o, n);
  const l = ol(r, s, o), i = Ps(s.join(" ")), a = r.map((f, u) => {
    const p = f.original || f.image || f.generated, _ = nl(i, Ps(p));
    return { memory: f.memory, bm25Score: l[u], semanticScore: _ };
  });
  return rl(a, 0.22, 0.68, 0.32);
}
async function Ra(e, t, n = "hybrid") {
  if (!xn || n !== "hybrid")
    return Oa(e, t, n);
  const { exact: s, expanded: o } = lo(t);
  if (!s.length || !e.length) return [];
  const r = sl(e), l = ol(r, s, o), i = await Xo(s.join(" ")), a = await Promise.all(
    r.map((u) => Xo(u.original || u.image || u.generated))
  ), f = r.map((u, p) => ({
    memory: u.memory,
    bm25Score: l[p],
    semanticScore: nl(i, a[p])
  }));
  return rl(f, 0.25, 0.5, 0.5);
}
const zo = /* @__PURE__ */ new WeakMap();
function Fa(e) {
  const t = zo.get(e);
  if (t) return t;
  const n = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = [];
    for (const r of s.sources)
      if (!(r.origin !== "user" || !(/^(?:user_(?:note|supplement|turn_\d+)|oral_story_\d+)(?:_part_\d+)?$/.test(r.field) || r.field.startsWith("oral:"))))
        for (const l of r.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
          const i = l.index ?? 0, a = i + l[0].length;
          l[0].trim() && o.push({ source: r, start: i, end: a, folded: l[0].toLowerCase() });
        }
    n.set(s.id, o);
  }
  return zo.set(e, n), n;
}
function Na(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = is.find((l) => l.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, r = t.get(o) ?? { exact: [], aliases: s ?? [] };
    r.exact.push(n), t.set(o, r);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function Jo(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const r = o + s.length;
      if (!n.some((l) => o < l.end && l.start < r))
        return n.push({ start: o, end: r }), !0;
    }
  return !1;
}
function Go(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    Jo(e.folded, o.exact, n) ? s++ : Jo(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function La(e, t, n, s, o) {
  if (o <= 3) return null;
  const r = Na(s);
  if (r.length < 2) return null;
  const l = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, l + 1).map((_) => _.id)), a = Fa(e), f = n[l];
  let u = 0;
  if (f)
    for (const _ of a.get(f.id) ?? [])
      u = Math.max(u, Go(_, r));
  let p = null;
  for (const _ of t)
    if (!i.has(_.id))
      for (const w of a.get(_.id) ?? []) {
        const L = Go(w, r);
        L > u && (u = L, p = { memory: _, fragment: w });
      }
  return p ? {
    slot: l,
    memory: p.memory,
    excerpt: p.fragment.source.text.slice(p.fragment.start, p.fragment.end).trim().slice(0, 500)
  } : null;
}
function io(e) {
  var a, f, u, p, _, w, L, F, W, D, H, U, N;
  const t = [], n = (K, Q, ge) => {
    if (typeof Q == "string" && Q.trim())
      for (let de = 0; de < Q.length; de += 8e3) t.push({ field: Q.length > 8e3 ? `${K}_part_${de / 8e3}` : K, text: Q.slice(de, de + 8e3), origin: ge });
  }, s = (e.oralStories ?? []).slice(0, 30);
  (e.kind !== "oral" || s.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(e.note ?? "")) && n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [K, Q] of (e.chat ?? []).slice(0, 100).entries()) Q.role === "me" && n(`user_turn_${K}`, Q.text, "user");
  n("user_mood", (a = e.mood) == null ? void 0 : a.label, "user");
  const o = new Date(e.ts ?? ""), r = Number.isNaN(o.getTime()) ? "日期未知" : `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, l = /* @__PURE__ */ new Map();
  let i = "";
  for (const K of s) {
    const Q = [K.note, (f = K.answers) == null ? void 0 : f.whoTook, (u = K.answers) == null ? void 0 : u.whoElse, (p = K.answers) == null ? void 0 : p.vivid].filter((He) => He == null ? void 0 : He.trim());
    if (!Q.length) continue;
    const ge = ((_ = K.speaker) == null ? void 0 : _.trim().slice(0, 20)) || "家人", de = /^\d{4}-\d{2}-\d{2}$/.test(K.recordedAt ?? "") ? K.recordedAt : r, pe = `oral:${ge}:${de}`, ve = (l.get(pe) ?? 0) + 1;
    l.set(pe, ve), n(ve === 1 ? pe : `${pe}:${ve}`, Q.join(`
`), "user"), i || (i = Q[0] ?? "");
  }
  return r !== "日期未知" && n("record_date", r, "metadata"), n("image_scene", (w = e.facts) == null ? void 0 : w.scene, "image_model"), n("image_light", (L = e.facts) == null ? void 0 : L.light, "image_model"), n("image_subjects", (W = (F = e.facts) == null ? void 0 : F.subjects) == null ? void 0 : W.join("、"), "image_model"), n("image_text", (H = (D = e.facts) == null ? void 0 : D.text_spans) == null ? void 0 : H.join(`
`), "image_model"), {
    id: e.id,
    date: r,
    title: (i || e.note || ((N = (U = e.chat) == null ? void 0 : U.find((K) => K.role === "me")) == null ? void 0 : N.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function Da(e, t, n, s, o, r) {
  const { exact: l, expanded: i } = lo(s.terms), a = Math.min(12, Math.max(1, s.limit)), f = r && o === "hybrid" ? La(e, t, n, l, a) : null;
  let u = n.slice(0, a);
  f && (u = n.filter((w) => w.id !== f.memory.id), u.splice(f.slot, 0, f.memory), u = u.slice(0, Math.min(a, Math.max(n.length, f.slot + 1))));
  const p = [...l, ...[...i.values()].flat()], _ = (w) => {
    const L = w.sources.filter((U) => U.origin === "user").map((U) => U.text).join(`
`);
    if (L.length <= 500) return L;
    const F = L.toLowerCase();
    let W = -1;
    for (const U of p) {
      const N = F.indexOf(U);
      N !== -1 && (W === -1 || N < W) && (W = N);
    }
    if (W <= 200) return L.slice(0, 500);
    const D = Math.max(0, W - 160), H = Math.min(L.length, D + 496);
    return `${D > 0 ? "…" : ""}${L.slice(D, H)}${H < L.length ? "…" : ""}`;
  };
  return {
    matches: u.map((w) => ({
      id: w.id,
      title: w.title,
      date: w.date,
      excerpt: w.id === (f == null ? void 0 : f.memory.id) ? f.excerpt : _(w)
    })),
    total: n.length + (f && !n.some((w) => w.id === f.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function Qo(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await Ra(o, t.terms, n)).map(({ memory: l }) => l);
  return Da(e, o, r, t, n, s);
}
const Fn = {
  async list() {
    const e = window.LuminaRecords;
    if (!e) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    return await e.ready, e.list().map(io);
  }
};
function js() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" },
    {
      id: "synthetic-oral-osmanthus",
      ts: `${e}-10-15T15:30:00+08:00`,
      kind: "oral",
      note: "老宅院子桂花树下旧照口述",
      oralStories: [
        {
          id: "syn-oral-1",
          speaker: "外婆",
          recordedAt: `${e}-10-15`,
          answers: { whoTook: "舅舅拿海鸥胶片机拍的", vivid: "刚下过小雨，院子台阶上全是桂花" },
          note: "桂花树下这张是舅舅拿海鸥胶片机拍的，那天刚下过小雨，院子台阶上全是桂花。"
        },
        {
          id: "syn-oral-2",
          speaker: "妈妈",
          recordedAt: `${e}-10-16`,
          answers: { whoTook: "爸爸拿相机拍的", vivid: "没下雨只是风大，你在石凳边笑得很开心" },
          note: "我记得那天是爸爸拍的，没下雨只是风大，你在石凳边笑得很开心。"
        }
      ]
    },
    {
      id: "synthetic-ai-trap",
      ts: `${e}-10-20T21:00:00+08:00`,
      note: "今晚一直待在书房整理旧信件，没有出门。",
      draft: "画外AI猜测：窗外海边正在放烟花，很热闹"
    },
    {
      id: "synthetic-bookstore",
      ts: `${e}-11-03T16:10:00+08:00`,
      note: "周末午后躲进巷口旧书店翻完半本散文集，老板娘端来一杯温热的陈皮茶。"
    }
  ].map(io);
}
const Nn = "Xenova/bge-small-zh-v1.5", Yo = "/vendor/transformers/transformers.min.js", Ba = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Ln = null, qn = 0;
function Pa() {
  qn += 1;
}
async function ll(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function ja() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await ll(Yo) ? { mod: await import(
    /* @vite-ignore */
    Yo
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    Ba
  ), localVendor: !1 };
}
async function Va(e) {
  var _;
  if (Ln)
    return Ls(Ln), Ds(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Ln;
  const t = ++qn, n = () => {
    if (t !== qn)
      throw new DOMException("已取消加载 ONNX 语义模型", "AbortError");
  };
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: s, localVendor: o } = await ja();
  n();
  const r = s.env, l = s.pipeline;
  if (typeof l != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const i = await ll(`/models/${Nn}/config.json`);
  if (r) {
    if (o && r.backends && typeof r.backends == "object") {
      const w = r.backends;
      (_ = w.onnx) != null && _.wasm && (w.onnx.wasm.wasmPaths = "/vendor/transformers/", typeof crossOriginIsolated < "u" && !crossOriginIsolated && (w.onnx.wasm.numThreads = 1), w.onnx.wasm.proxy = !1);
    }
    i ? (r.allowLocalModels = !0, r.localModelPath = "/models/", r.allowRemoteModels = !1) : (r.allowLocalModels = !1, r.allowRemoteModels = !0, r.remoteHost = "https://hf-mirror.com/");
  }
  n();
  const a = /* @__PURE__ */ new Map();
  let f = 8;
  const u = await l("feature-extraction", Nn, {
    dtype: "q8",
    progress_callback: (w) => {
      if (t === qn && typeof (w == null ? void 0 : w.progress) == "number" && Number.isFinite(w.progress)) {
        const L = w.file || Nn, F = Math.max(0, Math.min(100, w.progress));
        a.set(L, Math.max(a.get(L) ?? 0, F));
        let W = 0, D = 0, H = 0;
        for (const [Q, ge] of a.entries())
          /\.onnx$/i.test(Q) ? W = Math.max(W, ge) : (D += ge, H += 1);
        const U = H > 0 ? D / H : 0, N = Math.round(8 + U * 0.14 + W * 0.76), K = Math.max(f, Math.min(98, N));
        f = K, e == null || e(K, `正在加载端侧语义模型 ${K}%（${w.file || Nn}）`);
      }
    }
  });
  n();
  const p = {
    async embed(w) {
      const L = await u(w, { pooling: "cls", normalize: !0 });
      return Float32Array.from(L.data);
    }
  };
  return Ln = p, Ls(p), Ds(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), p;
}
function qa() {
  Ls(null), Ds();
}
const ao = "lumina_recall_cards_v1";
let as = typeof window < "u" && (() => {
  try {
    return window.sessionStorage.getItem("lumina_entry_mode") === "guest";
  } catch {
    return !1;
  }
})(), cs = [];
function Ha(e) {
  as = !!e, cs = [], Sn();
}
function Zo(e, t = 2166136261) {
  let n = t >>> 0;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(16).padStart(8, "0");
}
function Qn(e) {
  const t = e.sources.filter((s) => s.origin !== "image_model").slice().sort((s, o) => s.field.localeCompare(o.field)).map((s) => `${s.field}=${s.text}`), n = `${e.date}
${e.title}
${t.join(`
`)}`;
  return `${Zo(n, 2166136261)}${Zo(`${n.length}:${n}`, 2654435769)}`;
}
function Ua(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : io(t));
}
function il(e, t) {
  const s = (e.demo ? js() : Ua(t)).find((l) => l.id === e.memoryId);
  if (!s)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((l) => l.quote)
    };
  const o = e.quotes.map((l) => l.quote).filter((l) => l && !s.sources.some((i) => i.origin !== "image_model" && i.text.includes(l))), r = Qn(s);
  return o.length > 0 || r !== e.fingerprint ? {
    state: "modified",
    reason: o.length ? "原文已修订 · 旧引文待复核" : "记录内容有更新 · 建议一键重核",
    missingQuotes: o
  } : {
    state: "valid",
    reason: "原文指纹一致 · 引文有效",
    missingQuotes: []
  };
}
function Sn() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function Cn() {
  if (as)
    return cs.slice();
  try {
    const e = window.localStorage.getItem(ao);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Vs(e) {
  const t = Cn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  if (as)
    return cs = n, Sn(), n;
  try {
    window.localStorage.setItem(ao, JSON.stringify(n));
  } catch {
  }
  return Sn(), n;
}
function al(e) {
  const t = Cn().filter((n) => n.id !== e);
  if (as)
    return cs = t, Sn(), t;
  try {
    window.localStorage.setItem(ao, JSON.stringify(t));
  } catch {
  }
  return Sn(), t;
}
function Ka(e) {
  window.LuminaRecallCards = {
    list: Cn,
    save: Vs,
    remove: al,
    setEphemeral: Ha,
    computeMemoryFingerprint: Qn,
    checkFreshness: il,
    openInRecall: (t) => {
      const n = typeof t == "string" ? Cn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const Wa = { class: "er-intro" }, Xa = { class: "er-intro-actions" }, za = ["disabled", "aria-pressed"], Ja = ["aria-pressed"], Ga = ["disabled"], Qa = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, Ya = {
  key: 1,
  class: "er-demo",
  role: "note"
}, Za = { class: "er-query-head" }, ec = ["disabled"], tc = ["disabled"], nc = { class: "er-search-bar" }, sc = { class: "er-search-btns" }, oc = ["disabled"], rc = ["disabled"], lc = { id: "er-data-note" }, ic = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, ac = ["disabled", "title", "onClick"], cc = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, uc = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, fc = { class: "er-hint" }, dc = { key: 0 }, hc = ["open"], pc = ["datetime"], mc = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, gc = { class: "er-thinking-head" }, vc = { class: "er-thinking-time" }, yc = { class: "er-thinking-steps" }, _c = { class: "er-step-body" }, bc = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, wc = { class: "er-bcard" }, xc = { class: "er-bcard" }, Sc = { class: "er-bcard er-bcard--ok" }, Cc = { class: "er-bcard" }, kc = { key: 0 }, Mc = { key: 1 }, Ec = {
  key: 4,
  class: "er-error",
  role: "alert"
}, Ic = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, Tc = {
  key: 6,
  class: "er-verdict"
}, $c = ["aria-expanded"], Ac = {
  key: 7,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Oc = {
  key: 0,
  class: "er-compare-pickers"
}, Rc = ["for"], Fc = ["id", "value", "onChange"], Nc = ["value", "disabled"], Lc = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Dc = ["aria-pressed", "onClick"], Bc = { class: "er-compare-meta" }, Pc = { class: "er-date" }, jc = ["data-status"], Vc = ["onClick"], qc = ["data-status"], Hc = ["onClick"], Uc = {
  key: 0,
  class: "er-hint"
}, Kc = ["aria-label", "onClick"], Wc = {
  key: 8,
  class: "er-grid"
}, Xc = { class: "er-panel er-clues" }, zc = ["aria-pressed", "onClick"], Jc = {
  key: 0,
  class: "er-corrections"
}, Gc = { class: "er-panel er-candidates" }, Qc = {
  key: 0,
  class: "er-hint"
}, Yc = ["aria-pressed", "onClick"], Zc = { class: "er-date" }, eu = { class: "er-hint" }, tu = ["data-status"], nu = { class: "er-date" }, su = ["data-status"], ou = {
  key: 0,
  class: "er-hint"
}, ru = {
  key: 1,
  class: "er-hint"
}, lu = ["onClick"], iu = ["onClick"], au = ["onClick"], cu = { key: 0 }, uu = {
  key: 0,
  class: "er-quote-hl"
}, fu = { key: 0 }, du = {
  key: 1,
  class: "er-hint"
}, hu = { class: "er-save-card-box" }, pu = { class: "er-search-row" }, mu = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, gu = {
  key: 1,
  class: "er-hint"
}, vu = {
  key: 9,
  class: "er-refine"
}, yu = { class: "er-options" }, _u = ["disabled", "onClick"], bu = { class: "er-search-row" }, wu = ["disabled"], xu = ["disabled"], Su = ["disabled"], Cu = {
  key: 10,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, ku = { class: "er-saved-head" }, Mu = {
  key: 0,
  class: "er-reverify-note",
  role: "status"
}, Eu = { class: "er-saved-grid" }, Iu = ["data-freshness"], Tu = { class: "er-saved-top" }, $u = { class: "er-date" }, Au = ["data-state"], Ou = { class: "er-saved-query" }, Ru = {
  key: 0,
  class: "er-saved-note"
}, Fu = { class: "er-saved-actions" }, Nu = ["onClick"], Lu = ["disabled", "onClick"], Du = ["onClick"], Bu = ["onClick"], Pu = ["onClick"], ju = {
  key: 11,
  class: "er-trace"
}, Vu = {
  key: 12,
  class: "er-hint"
}, qu = /* @__PURE__ */ li({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = X(""), s = X(""), o = X([]), r = X(""), l = X(!1), i = X("说说你记得的片段，线索记不准也没关系。"), a = X(""), f = X(!1), u = X(!1), p = X(typeof navigator > "u" ? !0 : navigator.onLine), _ = X(!1), w = X(null), L = X(null), F = X(null), W = X([]), D = X(""), H = X(""), U = X(null), N = X(null), K = X(null), Q = X([]), ge = X(null), de = /* @__PURE__ */ new Set(), pe = X(!1), ve = X(!1), He = X(0), Je = X(""), jt = X(0), lt = X([]), we = X({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), mt = X([]), gt = X({}), vt = X(""), Vt = X(""), qt = X(null), et = X(null), xe = X({ state: "idle", id: "" }), $t = X("");
    let je = 0;
    function Ht(v, { accepted: d = 0, rejected: O = 0, actions: B, message: m } = {}) {
      var Ge, at;
      const { localScanned: C, localMatched: V, cloudPayloadBytes: ie, engine: ee } = we.value, oe = (Ge = lt.value.find((Kt) => Kt.key === "search")) == null ? void 0 : Ge.state, Ke = v === "think" ? "running" : "done";
      (at = window.LuminaCompanion) == null || at.setState(v, {
        message: m,
        quoteCount: d,
        actions: B,
        traceSummary: { scanned: C, hit: V, sentBytes: ie, accepted: d, rejected: O },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: f.value ? "合成案例 · " + C + " 条" : C + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: oe === "pending" ? v === "think" ? "等待检索请求" : "本次未执行" : ee + " · 命中 " + V + " 条", status: oe === "done" ? "done" : oe === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: ie + " 字节 · 0 原图 / 0 音频", status: Ke },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + d + " 条 / 拦截 " + O + " 条", status: O ? "blocked" : Ke }
        ]
      });
    }
    function At(v) {
      return v < 1024 ? `${v} B` : `${(v / 1024).toFixed(1)} KB`;
    }
    function Ut() {
      lt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: pe.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function Fe(v, d, O) {
      const B = lt.value.find((m) => m.key === v);
      B && (B.state = d, O !== void 0 && (B.detail = O));
    }
    const Ee = yt(() => W.value.find((v) => v.id === D.value)), Ne = yt(() => {
      var v;
      return (((v = F.value) == null ? void 0 : v.candidates) ?? []).map((d) => ({ ...d, memory: W.value.find((O) => O.id === d.memoryId) })).filter((d) => d.memory);
    }), us = yt(() => {
      var v;
      return Ne.value.length >= 2 && !!((v = F.value) != null && v.clues.length);
    }), c = yt(() => {
      var v;
      return ((v = U.value) == null ? void 0 : v.map((d) => W.value.find((O) => O.id === d)).filter((d) => !!d)) ?? [];
    }), h = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function y(v) {
      const d = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(v);
      return d ? `${d[1]} · ${d[2]}${d[3] ? ` · 第 ${d[3]} 段` : ""}${d[4] ? ` · 片段 ${Number(d[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[v] ?? (v.startsWith("oral_story_") ? "家庭口述原话" : v.startsWith("user_turn_") ? "用户对话原话" : v);
    }
    const k = yt(() => {
      const v = F.value;
      return v ? v.status === "matched" ? "一条记录与当前线索吻合" : v.status === "uncertain" ? v.candidates.some((O) => v.clues.some((B) => b(O.memoryId, B.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function b(v, d) {
      var m;
      const O = ((m = F.value) == null ? void 0 : m.comparisons.filter((C) => C.sourceField && C.memoryId === v && C.clueId === d)) ?? [], B = (C) => {
        var V;
        return (V = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(C ?? "")) == null ? void 0 : V[1];
      };
      return O.some((C) => C.status === "supported" && B(C.sourceField) && O.some((V) => V.status === "conflict" && B(V.sourceField) && B(C.sourceField) !== B(V.sourceField)));
    }
    const x = yt(() => {
      var v;
      return (((v = F.value) == null ? void 0 : v.comparisons) ?? []).filter((d) => d.memoryId === D.value && (!H.value || d.clueId === H.value));
    }), A = X(null), $ = yt(() => f.value ? [
      { tag: "精准命中", text: "去年9月和小林在河边看晚霞，全程晴天", switchDemo: !1 },
      { tag: "冲突核验", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !1 },
      { tag: "家族口述分歧", text: "桂花树下那张老照片是谁拍的，当时下雨了吗？", switchDemo: !1 },
      { tag: "AI防污染", text: "10月20号晚上我是不是去海边看烟花了？", switchDemo: !1 },
      { tag: "诚实拒答", text: "上周和小林去海边看日出吃烧烤", switchDemo: !1 }
    ] : [
      { tag: "家族口述对照", text: "桂花树下是谁拿胶片机拍的？当时下雨了吗？", switchDemo: !1 },
      { tag: "场景回想", text: "最近一次和老友吃热汤面或看晚霞是什么时候", switchDemo: !1 },
      { tag: "情绪线索", text: "前阵子有点累的那个晚上写了什么", switchDemo: !1 },
      { tag: "试用冲突沙盒", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !0 }
    ]), I = yt(() => !!(F.value && !pe.value && !ve.value && !l.value && (Ne.value.length === 0 || Ne.value.every((v) => v.supported === 0))));
    function S(v) {
      l.value || _.value || (v.switchDemo && !f.value && rn(!0), n.value = v.text, a.value = "", Dt(() => {
        var d;
        (d = document.getElementById("er-query")) == null || d.focus();
      }), p.value ? Ot(!1) : R());
    }
    function j() {
      l.value || _.value || rn(!0);
    }
    async function R() {
      var d, O, B, m, C;
      if (l.value || _.value) return;
      const v = n.value.trim();
      if (!v) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (d = window.LuminaCompanion) == null || d.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), _.value = !0, a.value = "", i.value = "", F.value = null, Q.value = [], w.value = null;
      try {
        const V = f.value ? js() : await Fn.list(), ie = [{ id: "scan", label: f.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: V.length + " 条 · 0 字节上传", status: "done" }], ee = V.map((We) => ({
          ...We,
          sources: We.sources.filter((In) => In.origin === "user"),
          generated: ""
        })).filter((We) => We.sources.length);
        if (!ee.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", (O = window.LuminaCompanion) == null || O.setState("calm", { message: i.value, steps: ie });
          return;
        }
        const { matches: oe, searched: Ke, total: Ge } = await Qo(ee, { terms: [v], limit: 5 }), at = new Map(ee.map((We) => [We.id, We]));
        w.value = { query: v, memories: oe.map(({ id: We }) => at.get(We)) }, i.value = `已在本机查找 ${Ke} 条原文。`, (B = window.LuminaCompanion) == null || B.setState("calm", {
          message: "本机查找完成，命中 " + Ge + " 条记录。",
          steps: [...ie, { id: "search", label: "端侧混合检索", detail: "命中 " + Ge + " 条", status: "done" }]
        }), await Dt();
        const Kt = window.matchMedia("(max-width: 720px)").matches;
        (m = L.value) == null || m.focus({ preventScroll: !Kt });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (C = window.LuminaCompanion) == null || C.setState("calm", { message: a.value }), i.value = "";
      } finally {
        _.value = !1;
      }
    }
    function P(v, d) {
      const O = A.value;
      if (!O || O.memoryId !== D.value || O.field !== d || !O.quote)
        return [{ text: v, hit: !1 }];
      const B = v.indexOf(O.quote);
      if (B === -1) return [{ text: v, hit: !1 }];
      const m = [];
      B > 0 && m.push({ text: v.slice(0, B), hit: !1 }), m.push({ text: v.slice(B, B + O.quote.length), hit: !0 });
      const C = B + O.quote.length;
      return C < v.length && m.push({ text: v.slice(C), hit: !1 }), m;
    }
    async function q(v, d, O) {
      var m, C, V;
      it(v), A.value = { memoryId: v, field: d, quote: O }, await Dt(), K.value && (K.value.open = !0), await Dt();
      const B = (m = N.value) == null ? void 0 : m.querySelector(".er-quote-hl");
      B && typeof B.scrollIntoView == "function" ? B.scrollIntoView({ behavior: "smooth", block: "center" }) : ((C = N.value) == null || C.focus(), (V = N.value) == null || V.scrollIntoView({ block: "start" }));
    }
    async function z() {
      l.value || ve.value || (pe.value || await Z(), pe.value && n.value.trim() && Ot(!!o.value.length));
    }
    function se() {
      ve.value && (Pa(), ve.value = !1, pe.value = !1, He.value = 0, Je.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。");
    }
    async function Z() {
      if (!(l.value || ve.value)) {
        if (pe.value) {
          qa(), pe.value = !1, He.value = 0, Je.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        ve.value = !0, He.value = 5, Je.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await Va((v, d) => {
            ve.value && (He.value = v, Je.value = d);
          }), pe.value = !0;
        } catch (v) {
          pe.value = !1, v instanceof DOMException && v.name === "AbortError" ? Je.value.includes("已取消") || (Je.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。") : Je.value = `${v instanceof Error ? v.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          ve.value = !1;
        }
      }
    }
    async function Se(v, d, O) {
      var ee;
      const B = JSON.stringify(d), m = new TextEncoder().encode(B).length;
      if (m > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const C = new AbortController(), V = () => C.abort();
      O.addEventListener("abort", V, { once: !0 }), O.aborted && C.abort();
      const ie = window.setTimeout(() => C.abort(), 1e5);
      try {
        if (C.signal.aborted) throw new DOMException("Aborted", "AbortError");
        we.value.cloudPayloadBytes += m, Ht("think");
        const oe = await fetch(`/api/recall/${v}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: B, signal: C.signal }), Ke = await oe.json();
        if (!oe.ok) throw new Error(((ee = Ke.error) == null ? void 0 : ee.message) || `请求失败（${oe.status}）`);
        return Ke;
      } finally {
        clearTimeout(ie), O.removeEventListener("abort", V);
      }
    }
    function Ce() {
      var d, O;
      const v = l.value;
      je++, (d = ge.value) == null || d.abort(), ge.value = null, l.value = !1, i.value = "已停止。可以调整线索后重新查找。", v && ((O = window.LuminaCompanion) == null || O.setState("calm", { message: i.value }));
    }
    function ke(v, d) {
      var O;
      return (O = F.value) == null ? void 0 : O.comparisons.find((B) => !B.sourceField && B.memoryId === v && B.clueId === d);
    }
    function Le(v, d) {
      var O;
      return b(v, d) ? "讲述相反" : h[((O = ke(v, d)) == null ? void 0 : O.status) ?? "unknown"];
    }
    function it(v) {
      D.value !== v && (A.value = null), D.value = v;
    }
    function tn(v) {
      H.value = H.value === v ? "" : v;
    }
    function $e() {
      if (U.value) {
        U.value = null;
        return;
      }
      const [v, d] = Ne.value;
      v && d && (U.value = [v.memoryId, d.memoryId]);
    }
    function Ue(v, d) {
      if (!U.value) return;
      const O = d.target.value;
      O !== U.value[1 - v] && (U.value[v] = O);
    }
    async function Mn(v) {
      var d, O;
      it(v), H.value = "", await Dt(), K.value && (K.value.open = !0), (d = N.value) == null || d.focus(), (O = N.value) == null || O.scrollIntoView({ block: "start" });
    }
    function nn() {
      const v = window.LuminaVoice;
      if (!v) return;
      const d = document.getElementById("erVoiceBtn"), O = document.getElementById("er-query"), B = document.getElementById("erVoiceStatus");
      d && O && v.bind({ button: d, target: O, statusEl: B, defaultLabel: "语音说线索" });
      const m = document.getElementById("erRefineVoiceBtn"), C = document.getElementById("er-correction"), V = document.getElementById("erRefineVoiceStatus");
      m && C && v.bind({ button: m, target: C, statusEl: V, defaultLabel: "语音纠正" });
    }
    async function sn() {
      const v = Cn();
      mt.value = v;
      let d = [];
      try {
        d = await Fn.list();
      } catch {
        d = [];
      }
      !d.length && !f.value && W.value.length && (d = W.value);
      const O = {};
      for (const B of v)
        O[B.id] = il(B, d);
      gt.value = O;
    }
    function cl() {
      const v = Ee.value, d = F.value;
      if (!v || !d) return;
      const B = d.comparisons.filter((C) => C.memoryId === v.id).flatMap((C) => {
        var ie;
        const V = ((ie = d.clues.find((ee) => ee.id === C.clueId)) == null ? void 0 : ie.text) ?? "";
        return C.sources.length ? C.sources.map((ee) => ({
          clue: V,
          field: ee.field,
          quote: ee.quote,
          status: C.status
        })) : C.status === "unknown" ? [] : [{ clue: V, field: "user_note", quote: "", status: C.status }];
      }), m = {
        id: `rc_${v.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || n.value.trim(),
        corrections: [...o.value],
        demo: f.value,
        memoryId: v.id,
        memoryDate: v.date,
        memoryTitle: v.title,
        fingerprint: Qn(v),
        verdictStatus: d.status,
        resolutionNote: vt.value.trim(),
        quotes: B
      };
      Vs(m), qt.value = m, vt.value = "", Vt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", sn();
    }
    function co(v) {
      var d, O;
      (O = (d = window.LuminaPostcard) == null ? void 0 : d.openForRecallCard) == null || O.call(d, v);
    }
    function fs(v) {
      var d, O;
      l.value || (f.value !== v.demo && rn(v.demo), et.value = v.id, $t.value = "", n.value = v.query, o.value = [...v.corrections], (O = (d = document.getElementById("er-query")) == null ? void 0 : d.scrollIntoView) == null || O.call(d, { behavior: "smooth", block: "center" }), Ot(!0));
    }
    function ul(v) {
      var O;
      if (v.demo) {
        fs(v);
        return;
      }
      const d = window.LuminaUI;
      (O = d == null ? void 0 : d.openDetail) == null || O.call(d, v.memoryId);
    }
    function uo(v, d) {
      var m;
      const O = d.trim();
      if (!O) return;
      const B = window.LuminaTts;
      (m = B == null ? void 0 : B.speak) == null || m.call(B, { id: v, text: O, scene: "recall", forceOffline: !p.value });
    }
    function fo(v, d = "听原文") {
      return xe.value.id !== v || xe.value.state === "idle" ? d : xe.value.state === "loading" ? "合成中…" : "停止朗读";
    }
    const ho = (v) => {
      const d = v == null ? void 0 : v.detail;
      d && (xe.value = {
        state: d.state ?? "idle",
        id: d.id ?? ""
      });
    };
    function fl(v) {
      al(v), sn();
    }
    const En = () => {
      sn();
    }, on = () => {
      p.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    ui(() => {
      var v;
      nn(), on(), (v = document.getElementById("openRecallDemo")) == null || v.addEventListener("click", j), Ka(fs), sn(), window.addEventListener("online", on), window.addEventListener("offline", on), window.addEventListener("lumina:records-changed", En), window.addEventListener("lumina:recall-cards-changed", En), window.addEventListener("lumina:tts-state", ho);
    }), fi(() => {
      var v;
      (v = document.getElementById("openRecallDemo")) == null || v.removeEventListener("click", j), window.removeEventListener("online", on), window.removeEventListener("offline", on), window.removeEventListener("lumina:records-changed", En), window.removeEventListener("lumina:recall-cards-changed", En), window.removeEventListener("lumina:tts-state", ho);
    }), Ti(F, async () => {
      await Dt(), nn();
    });
    async function Ot(v = !1) {
      var oe, Ke, Ge, at, Kt, We, In, mo;
      if (l.value || _.value) return;
      (Ke = (oe = window.LuminaVoice) == null ? void 0 : oe.stopAll) == null || Ke.call(oe);
      const d = n.value.trim();
      if (!d) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      v || (o.value = []), w.value = null, l.value = !0;
      const O = ++je;
      (Ge = window.LuminaCompanion) == null || Ge.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let B;
      try {
        B = f.value ? js() : await Fn.list();
      } catch {
        if (O !== je) return;
        l.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (at = window.LuminaCompanion) == null || at.setState("calm", { message: a.value });
        return;
      }
      if (O !== je) return;
      if (!B.length) {
        l.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (Kt = window.LuminaCompanion) == null || Kt.setState("calm", { message: a.value });
        return;
      }
      W.value = B, l.value = !0, a.value = "", F.value = null, Q.value = [], D.value = "", H.value = "", A.value = null, de.clear(), U.value = null, Vt.value = "", we.value = {
        localScanned: B.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: pe.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = d, Ut(), Fe("parse", "active", "正在拆解人物/地点/时间线索"), jt.value = 0;
      const m = new AbortController();
      ge.value = m;
      const C = /* @__PURE__ */ new Date(), V = `${C.getFullYear()}-${String(C.getMonth() + 1).padStart(2, "0")}-${String(C.getDate()).padStart(2, "0")}`, ie = performance.now(), ee = window.setInterval(() => {
        O === je && (jt.value = Math.round(performance.now() - ie));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let he = await Se("start", { query: d, corrections: o.value, today: V }, m.signal);
        Fe("parse", "done", "线索条件已拆解");
        for (let te = 0; he.phase === "tools"; te++) {
          if (te >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const ae = await Promise.all((he.calls ?? []).map(async (ue) => {
            let Ie, Qe;
            if (ue.name === "search_memories") {
              const De = ue.args;
              i.value = "正在本机查找相关记录…", Fe("search", "active", pe.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), Ht("think");
              const Ye = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Ae = await Qo(W.value, De, "hybrid", Ye);
              if (Ie = Ae, O !== je) return { callId: ue.id, result: null };
              we.value.localScanned = Math.max(we.value.localScanned, Ae.searched), we.value.localMatched = Math.max(we.value.localMatched, Ae.total), Qe = `检索 ${Ae.searched} 条，命中 ${Ae.total} 条，返回 ${Ae.matches.length} 条`, Fe("search", "done", `${Ae.matches.length} 条候选（${pe.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (ue.name === "get_memory") {
              i.value = "正在读取候选原文…", Fe("read", "active", `正在读取第 ${de.size + 1} 条`);
              const De = W.value.find((Ye) => Ye.id === ue.args.id) ?? null;
              De && de.add(De.id), we.value.localRead = de.size, Ie = { memory: De ? { ...De, generated: "" } : null }, Qe = De ? `已读取 ${De.date} 的记录及 ${De.sources.length} 个来源字段` : "原始记录不存在", Fe("read", "done", `已精读 ${de.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Q.value.push({ name: ue.name, args: JSON.stringify(ue.args), result: Qe, time: Math.round(performance.now() - ie) }), { callId: ue.id, result: Ie };
          }));
          if (O !== je) return;
          i.value = "正在对照原文，并检查引用和语义…", Fe("verify", "active", "逐字核验 + 独立零温审批中"), he = await Se("continue", { sessionId: he.sessionId, results: ae }, m.signal);
        }
        if (O !== je) return;
        if (!he.result) throw new Error("没有收到完整的证据结果，请重试。");
        const Tn = new Map((f.value ? B : await Fn.list()).map((te) => [te.id, te]));
        if (O !== je) return;
        let ds = 0;
        for (const te of he.result.comparisons) {
          const ae = Tn.get(te.memoryId);
          (!de.has(te.memoryId) || !ae || te.sourceField && !ae.sources.some((ue) => ue.field === te.sourceField && ue.origin === "user") || te.sources.some((ue) => !ue.quote.trim() || te.sourceField && ue.field !== te.sourceField || !ae.sources.some((Ie) => Ie.field === ue.field && (Ie.origin === "user" || Ie.field === "record_date" && Ie.origin === "metadata" && Ie.text === ue.quote) && Ie.text.includes(ue.quote)))) && ds++;
        }
        if (ds)
          throw Ht("stop", { rejected: he.result.rejected + ds }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        if (Fe("parse", "done"), de.size && Fe("read", "done", `已精读 ${de.size} 条`), Fe("verify", "done", `放行 ${he.result.checkedQuotes} 处 / 拦截 ${he.result.rejected} 项`), F.value = he.result, W.value = B.map((te) => Tn.get(te.id) ?? te), D.value = ((We = he.result.candidates[0]) == null ? void 0 : We.memoryId) ?? "", et.value) {
          const te = mt.value.find((ae) => ae.id === et.value);
          if (te) {
            const ae = Tn.get(te.memoryId) ?? (D.value ? Tn.get(D.value) : void 0);
            if (ae) {
              const ue = Qn(ae), Ie = he.result.comparisons.filter((Qe) => Qe.memoryId === ae.id).flatMap((Qe) => {
                var Ye;
                const De = ((Ye = he.result.clues.find((Ae) => Ae.id === Qe.clueId)) == null ? void 0 : Ye.text) ?? "";
                return Qe.sources.map((Ae) => ({ clue: De, field: Ae.field, quote: Ae.quote, status: Qe.status }));
              });
              Vs({
                ...te,
                memoryId: ae.id,
                memoryDate: ae.date,
                memoryTitle: ae.title,
                fingerprint: ue,
                verdictStatus: he.result.status,
                quotes: Ie.length ? Ie : te.quotes
              }), sn();
            }
            $t.value = "重新核验已完成，该回忆卡的原文指纹与引文状态已同步。";
          }
        }
        const { checkedQuotes: hs, rejected: ps } = he.result, go = /* @__PURE__ */ new Set(), vo = [], dl = [...he.result.comparisons].sort((te, ae) => +!!ae.sourceField - +!!te.sourceField);
        for (const te of dl) for (const { field: ae, quote: ue } of te.sources) {
          if (ae === "record_date") continue;
          const Ie = JSON.stringify([te.memoryId, ae, ue]);
          if (go.has(Ie)) continue;
          go.add(Ie);
          const Qe = te.sourceField ? y(ae) + (te.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + y(ae);
          vo.push({ label: Qe, onTrigger: () => {
            var De, Ye, Ae;
            (De = window.LuminaCompanion) == null || De.collapse({ preserveResult: !0 }), (Ae = (Ye = window.LuminaUI) == null ? void 0 : Ye.openReviewChat) == null || Ae.call(Ye, { instant: !0 }), q(te.memoryId, ae, ue);
          } });
        }
        if (Ht(ps ? "stop" : hs ? "verified" : "calm", {
          accepted: hs,
          rejected: ps,
          actions: vo,
          message: !ps && !hs ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !f.value) {
          const te = he.result.candidates.filter(({ memoryId: ae }) => he.result.clues.some(({ id: ue }) => b(ae, ue))).map(({ memoryId: ae }) => ae);
          (In = window.LuminaCompanion) == null || In.rememberOralConflicts(te);
        }
        i.value = `已完成 ${Q.value.length} 次本地工具执行；${((performance.now() - ie) / 1e3).toFixed(1)} 秒。`;
      } catch (he) {
        if (O !== je) return;
        a.value = m.signal.aborted ? "已停止检索。" : he instanceof DOMException && he.name === "AbortError" ? "请求超时，请稍后重试。" : he instanceof Error ? he.message : "检索失败，请稍后重试。", ((mo = window.LuminaCompanion) == null ? void 0 : mo.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(ee), O === je && (jt.value = Math.round(performance.now() - ie), l.value = !1, ge.value = null, et.value = null);
      }
    }
    function po(v) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(v), s.value = "", Ot(!0);
    }
    function rn(v) {
      f.value !== v && (w.value = null, Ce(), f.value = v, F.value = null, Q.value = [], o.value = [], W.value = [], D.value = "", H.value = "", A.value = null, a.value = "", U.value = null, r.value = "", s.value = "", lt.value = [], n.value = f.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = f.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => rn(!0) }), (v, d) => {
      var O, B;
      return M(), E("section", {
        class: Be(["er-workspace", { "er-workspace--large": u.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        g("div", Wa, [
          d[11] || (d[11] = g("div", null, [
            g("h2", null, "找回当时的原话。"),
            g("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          g("div", Xa, [
            g("button", {
              class: Be(["er-link er-onnx-btn", { active: pe.value }]),
              type: "button",
              disabled: l.value || _.value || ve.value,
              "aria-pressed": pe.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: Z
            }, T(ve.value ? `加载 ONNX 向量 ${He.value}%…` : pe.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, za),
            ve.value ? (M(), E("button", {
              key: 0,
              class: "er-link er-onnx-cancel",
              type: "button",
              onClick: se
            }, "取消")) : Y("", !0),
            g("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": u.value,
              onClick: d[0] || (d[0] = (m) => u.value = !u.value)
            }, [...d[10] || (d[10] = [
              g("span", { "aria-hidden": "true" }, "大", -1),
              ye(" 大字阅读", -1)
            ])], 8, Ja),
            g("button", {
              class: "er-link",
              type: "button",
              disabled: l.value || _.value,
              onClick: d[1] || (d[1] = (m) => rn(!f.value))
            }, T(f.value ? "返回我的记录" : "试用合成案例"), 9, Ga)
          ])
        ]),
        Je.value ? (M(), E("p", Qa, T(Je.value), 1)) : Y("", !0),
        f.value ? (M(), E("p", Ya, "合成案例 · 现在查找的是样例日记。")) : Y("", !0),
        g("form", {
          class: "er-search",
          onSubmit: d[5] || (d[5] = Nt((m) => p.value ? Ot(!1) : R(), ["prevent"]))
        }, [
          g("div", Za, [
            d[13] || (d[13] = g("label", { for: "er-query" }, "回忆线索", -1)),
            g("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: l.value || _.value,
              "aria-pressed": "false",
              title: "端侧语音转写，音频只留在本机"
            }, [...d[12] || (d[12] = [
              g("svg", {
                class: "lm-ico",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.85",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              }, [
                g("path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" }),
                g("path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }),
                g("line", {
                  x1: "12",
                  y1: "19",
                  x2: "12",
                  y2: "22"
                })
              ], -1),
              ye(),
              g("span", null, "语音说线索", -1)
            ])], 8, ec)
          ]),
          Rn(g("textarea", {
            id: "er-query",
            "onUpdate:modelValue": d[2] || (d[2] = (m) => n.value = m),
            disabled: l.value || _.value,
            maxlength: "1000",
            rows: "2",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onKeydown: [
              d[3] || (d[3] = Uo(Nt((m) => p.value ? Ot(!1) : R(), ["ctrl", "prevent"]), ["enter"])),
              d[4] || (d[4] = Uo(Nt((m) => p.value ? Ot(!1) : R(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, tc), [
            [ks, n.value]
          ]),
          d[15] || (d[15] = g("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          g("div", nc, [
            g("div", sc, [
              g("button", {
                id: "erAiSearchBtn",
                class: Be(p.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: l.value || _.value
              }, T(l.value ? "正在核对…" : p.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, oc),
              g("button", {
                id: "erLocalSearchBtn",
                class: Be(p.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: l.value || _.value || ve.value,
                onClick: R
              }, T(_.value ? "正在本机查找…" : p.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, rc),
              l.value ? (M(), E("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: Ce
              }, "停止")) : Y("", !0)
            ]),
            g("p", lc, T(p.value ? "AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。" : "当前离线，可用「本机查找」读取这台设备上的原文。"), 1)
          ]),
          g("div", ic, [
            d[14] || (d[14] = g("span", { class: "er-quick-label" }, "试试问", -1)),
            (M(!0), E(J, null, me($.value, (m, C) => (M(), E("button", {
              key: C,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value || _.value,
              title: m.text,
              onClick: (V) => S(m)
            }, [
              g("b", null, T(m.tag), 1)
            ], 8, ac))), 128))
          ])
        ], 32),
        g("p", cc, T(i.value), 1),
        w.value ? (M(), E("section", uc, [
          g("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: L,
            tabindex: "-1"
          }, [
            d[16] || (d[16] = ye("本机候选原文 ", -1)),
            g("span", null, T(w.value.memories.length) + " 条", 1)
          ], 512),
          g("p", fc, "线索「" + T(w.value.query) + "」 · 由你阅读并判断。", 1),
          w.value.memories.length ? Y("", !0) : (M(), E("p", dc, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (M(!0), E(J, null, me(w.value.memories, (m, C) => (M(), E("details", {
            key: m.id,
            open: C === 0,
            class: "er-local-record"
          }, [
            g("summary", null, [
              g("time", {
                datetime: m.date
              }, T(m.date), 9, pc),
              g("strong", null, T(m.title), 1)
            ]),
            (M(!0), E(J, null, me(m.sources, (V) => (M(), E("div", {
              key: V.field
            }, [
              g("h4", null, T(y(V.field)), 1),
              g("p", null, T(V.text), 1)
            ]))), 128))
          ], 8, hc))), 128))
        ])) : Y("", !0),
        (l.value || F.value) && lt.value.length ? (M(), E("div", mc, [
          g("div", gc, [
            g("span", null, T(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            g("span", vc, T((jt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          g("ol", yc, [
            (M(!0), E(J, null, me(lt.value, (m) => (M(), E("li", {
              key: m.key,
              class: Be(["er-step", m.state])
            }, [
              d[17] || (d[17] = g("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              g("div", _c, [
                g("strong", null, T(m.label), 1),
                g("span", null, T(m.detail), 1)
              ])
            ], 2))), 128))
          ]),
          g("div", bc, [
            g("div", wc, [
              g("small", null, "端侧检索 (" + T(we.value.engine) + ")", 1),
              g("strong", null, "本机扫描 " + T(we.value.localScanned) + " 条 · 命中 " + T(we.value.localMatched) + " 条 · 精读 " + T(we.value.localRead) + " 条", 1)
            ]),
            g("div", xc, [
              d[18] || (d[18] = g("small", null, "云端请求数据", -1)),
              g("strong", null, T(At(we.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            g("div", Sc, [
              d[19] || (d[19] = g("small", null, "多模态隐私边界", -1)),
              g("strong", null, "音频上传 " + T(we.value.audioUploads) + " 次 · 原图上传 " + T(we.value.photoUploads) + " 张", 1)
            ]),
            g("div", Cc, [
              d[20] || (d[20] = g("small", null, "逐字引文校验", -1)),
              F.value ? (M(), E("strong", kc, "放行 " + T(F.value.checkedQuotes) + " 处 · 拦截 " + T(F.value.rejected) + " 项", 1)) : (M(), E("strong", Mc, "等待核验裁决"))
            ])
          ])
        ])) : Y("", !0),
        a.value ? (M(), E("p", Ec, T(a.value), 1)) : Y("", !0),
        I.value ? (M(), E("div", Ic, [
          d[21] || (d[21] = g("div", null, [
            g("strong", null, "没找到完全对上的原词？"),
            g("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          g("button", {
            class: "er-link",
            type: "button",
            onClick: z
          }, "开启端侧语义并重检")
        ])) : Y("", !0),
        F.value ? (M(), E("div", Tc, [
          g("div", null, [
            g("h3", null, T(k.value), 1),
            g("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + T(F.value.rejected ? `有 ${F.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          us.value ? (M(), E("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!U.value,
            onClick: $e
          }, T(U.value ? "收起对照" : "对照两条记录"), 9, $c)) : Y("", !0)
        ])) : Y("", !0),
        F.value && us.value ? Rn((M(), E("section", Ac, [
          d[23] || (d[23] = g("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          U.value ? (M(), E("div", Oc, [
            (M(), E(J, null, me([0, 1], (m) => g("div", {
              key: m,
              class: "er-compare-picker"
            }, [
              g("label", {
                for: `er-compare-record-${m}`
              }, T(m === 0 ? "第一条记录" : "第二条记录"), 9, Rc),
              g("select", {
                id: `er-compare-record-${m}`,
                value: U.value[m],
                onChange: (C) => Ue(m, C)
              }, [
                (M(!0), E(J, null, me(Ne.value, (C) => (M(), E("option", {
                  key: C.memoryId,
                  value: C.memoryId,
                  disabled: C.memoryId === U.value[1 - m]
                }, T(C.memory.date) + " · " + T(C.memory.title), 9, Nc))), 128))
              ], 40, Fc)
            ])), 64))
          ])) : Y("", !0),
          g("div", Lc, [
            (M(!0), E(J, null, me(F.value.clues, (m) => (M(), E("button", {
              key: m.id,
              class: Be(["er-clue", { active: H.value === m.id }]),
              type: "button",
              "aria-pressed": H.value === m.id,
              onClick: (C) => tn(m.id)
            }, T(m.text), 11, Dc))), 128))
          ]),
          (M(!0), E(J, null, me(F.value.clues, (m) => (M(), E("article", {
            key: m.id,
            class: Be(["er-compare-row", { "er-compare-row-active": H.value === m.id }])
          }, [
            g("h4", null, T(m.text), 1),
            (M(!0), E(J, null, me(c.value, (C) => {
              var V, ie, ee;
              return M(), E("div", {
                key: C.id,
                class: "er-proof er-compare-side"
              }, [
                g("div", Bc, [
                  g("span", Pc, T(C.date), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((V = ke(C.id, m.id)) == null ? void 0 : V.status) ?? "unknown"
                  }, T(Le(C.id, m.id)), 9, jc)
                ]),
                (M(!0), E(J, null, me(((ie = ke(C.id, m.id)) == null ? void 0 : ie.sources) ?? [], (oe, Ke) => {
                  var Ge;
                  return M(), E("blockquote", {
                    key: Ke,
                    class: "er-quote-clickable",
                    onClick: (at) => q(C.id, oe.field, oe.quote)
                  }, [
                    g("span", {
                      class: "er-ink-quote",
                      "data-status": (Ge = ke(C.id, m.id)) == null ? void 0 : Ge.status
                    }, T(oe.quote), 9, qc),
                    g("cite", null, [
                      ye(T(y(oe.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Nt((at) => q(C.id, oe.field, oe.quote), ["stop"])
                      }, "定位原文 ↗", 8, Hc)
                    ])
                  ], 8, Vc);
                }), 128)),
                (ee = ke(C.id, m.id)) != null && ee.sources.length ? Y("", !0) : (M(), E("p", Uc, "这条记录没有可引用的原文依据。")),
                g("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${C.date} ${C.title} 的原文`,
                  onClick: (oe) => Mn(C.id)
                }, [...d[22] || (d[22] = [
                  ye("查看原文 ", -1),
                  g("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Kc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [ra, U.value]
        ]) : Y("", !0),
        F.value ? (M(), E("div", Wc, [
          g("aside", Xc, [
            d[25] || (d[25] = g("h3", null, "你的线索", -1)),
            d[26] || (d[26] = g("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (M(!0), E(J, null, me(F.value.clues, (m) => (M(), E("button", {
              key: m.id,
              class: Be(["er-clue", { active: H.value === m.id }]),
              "aria-pressed": H.value === m.id,
              onClick: (C) => tn(m.id)
            }, T(m.text), 11, zc))), 128)),
            o.value.length ? (M(), E("div", Jc, [
              d[24] || (d[24] = g("h4", null, "本轮纠正", -1)),
              (M(!0), E(J, null, me(o.value, (m, C) => (M(), E("p", { key: C }, T(m), 1))), 128))
            ])) : Y("", !0)
          ]),
          g("section", Gc, [
            g("h3", null, [
              d[27] || (d[27] = ye("候选记忆 ", -1)),
              g("span", null, T(Ne.value.length), 1)
            ]),
            Ne.value.length ? Y("", !0) : (M(), E("p", Qc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (M(!0), E(J, null, me(Ne.value, (m) => (M(), E("button", {
              key: m.memoryId,
              class: Be(["er-memory", { active: D.value === m.memoryId }]),
              "aria-pressed": D.value === m.memoryId,
              onClick: (C) => it(m.memoryId)
            }, [
              g("span", Zc, T(m.memory.date), 1),
              g("strong", null, T(m.memory.title), 1),
              g("span", eu, [
                ye(T(m.supported) + " 条线索有支持 · " + T(m.conflicts) + " 条明确冲突", 1),
                F.value.clues.some((C) => b(m.memoryId, C.id)) ? (M(), E(J, { key: 0 }, [
                  ye(" · 有相反讲述")
                ], 64)) : Y("", !0)
              ]),
              (M(!0), E(J, null, me(F.value.clues.filter((C) => !H.value || C.id === H.value), (C) => {
                var V;
                return M(), E("span", {
                  key: C.id,
                  class: "er-matrix"
                }, [
                  g("span", null, T(C.text), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((V = ke(m.memoryId, C.id)) == null ? void 0 : V.status) ?? "unknown"
                  }, T(Le(m.memoryId, C.id)), 9, tu)
                ]);
              }), 128))
            ], 10, Yc))), 128))
          ]),
          g("section", {
            ref_key: "originalPanel",
            ref: N,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            d[34] || (d[34] = g("h3", null, "原始证据", -1)),
            Ee.value ? (M(), E(J, { key: 0 }, [
              g("p", nu, T(Ee.value.date) + " · " + T(Ee.value.id), 1),
              (M(!0), E(J, null, me(x.value, (m) => {
                var C;
                return M(), E("article", {
                  key: JSON.stringify([m.clueId, m.sourceField]),
                  class: "er-proof"
                }, [
                  g("h4", null, [
                    ye(T((C = F.value.clues.find((V) => V.id === m.clueId)) == null ? void 0 : C.text), 1),
                    m.sourceField ? (M(), E(J, { key: 0 }, [
                      ye(" · " + T(y(m.sourceField)), 1)
                    ], 64)) : Y("", !0)
                  ]),
                  g("span", {
                    class: "er-tag",
                    "data-status": m.status
                  }, T(m.sourceField ? h[m.status] : Le(m.memoryId, m.clueId)), 9, su),
                  !m.sourceField && b(m.memoryId, m.clueId) ? (M(), E("p", ou, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : m.status === "unknown" ? (M(), E("p", ru, "没有找到足够的原文依据。未提及，不代表没有发生。")) : Y("", !0),
                  (M(!0), E(J, null, me(m.sources, (V, ie) => (M(), E("blockquote", {
                    key: ie,
                    class: "er-quote-clickable",
                    onClick: (ee) => q(Ee.value.id, V.field, V.quote)
                  }, [
                    g("span", null, T(V.quote), 1),
                    g("cite", null, [
                      ye(T(y(V.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Nt((ee) => q(Ee.value.id, V.field, V.quote), ["stop"])
                      }, "定位原文 ↗", 8, iu),
                      d[28] || (d[28] = ye()),
                      g("button", {
                        class: Be(["er-link er-tts-btn", { active: xe.value.id === `ev-${Ee.value.id}-${ie}` && xe.value.state !== "idle" }]),
                        type: "button",
                        onClick: Nt((ee) => uo(`ev-${Ee.value.id}-${ie}`, V.quote), ["stop"])
                      }, T(fo(`ev-${Ee.value.id}-${ie}`)), 11, au)
                    ])
                  ], 8, lu))), 128))
                ]);
              }), 128)),
              g("details", {
                ref_key: "originalDetails",
                ref: K,
                class: "er-original"
              }, [
                d[30] || (d[30] = g("summary", null, "查看这条记录的完整来源", -1)),
                (M(!0), E(J, null, me(Ee.value.sources, (m) => (M(), E("div", {
                  key: m.field
                }, [
                  g("h4", null, [
                    ye(T(y(m.field)) + " ", 1),
                    m.origin === "image_model" ? (M(), E("small", cu, "未核对的 AI 观察")) : Y("", !0)
                  ]),
                  g("p", null, [
                    (M(!0), E(J, null, me(P(m.text, m.field), (C, V) => (M(), E(J, { key: V }, [
                      C.hit ? (M(), E("mark", uu, T(C.text), 1)) : (M(), E(J, { key: 1 }, [
                        ye(T(C.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                Ee.value.generated ? (M(), E("div", fu, [
                  d[29] || (d[29] = g("h4", null, [
                    ye("AI 整理 / 保存正文 "),
                    g("small", null, "不作为用户原话证据")
                  ], -1)),
                  g("p", null, T(Ee.value.generated), 1)
                ])) : Y("", !0),
                Ee.value.sources.some((m) => m.origin === "user") ? Y("", !0) : (M(), E("p", du, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              g("div", hu, [
                d[33] || (d[33] = g("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                g("div", pu, [
                  Rn(g("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": d[6] || (d[6] = (m) => vt.value = m),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [ks, vt.value]
                  ]),
                  g("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: cl
                  }, [...d[31] || (d[31] = [
                    g("svg", {
                      class: "lm-ico",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.85",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "aria-hidden": "true"
                    }, [
                      g("path", { d: "M12 17v5" }),
                      g("path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" })
                    ], -1),
                    ye(),
                    g("span", null, "收入可核验回忆卡", -1)
                  ])])
                ]),
                Vt.value ? (M(), E("p", mu, [
                  ye(T(Vt.value) + " ", 1),
                  qt.value ? (M(), E("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: d[7] || (d[7] = (m) => co(qt.value))
                  }, [...d[32] || (d[32] = [
                    Io('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])])) : Y("", !0)
                ])) : Y("", !0)
              ])
            ], 64)) : (M(), E("p", gu, "选一条候选记录查看证据。"))
          ], 512)
        ])) : Y("", !0),
        F.value ? (M(), E("section", vu, [
          g("h3", null, T(((O = F.value.clarification) == null ? void 0 : O.question) || "有什么线索需要调整？"), 1),
          g("div", yu, [
            (M(!0), E(J, null, me(((B = F.value.clarification) == null ? void 0 : B.options) ?? [], (m, C) => (M(), E("button", {
              key: C,
              class: "er-option",
              disabled: l.value,
              onClick: (V) => po(m.text)
            }, T(m.label), 9, _u))), 128))
          ]),
          g("form", {
            onSubmit: d[9] || (d[9] = Nt((m) => s.value.trim() && po(s.value.trim()), ["prevent"]))
          }, [
            d[36] || (d[36] = g("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            g("div", bu, [
              Rn(g("input", {
                id: "er-correction",
                "onUpdate:modelValue": d[8] || (d[8] = (m) => s.value = m),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, wu), [
                [ks, s.value]
              ]),
              g("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, [...d[35] || (d[35] = [
                g("svg", {
                  class: "lm-ico",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.85",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "aria-hidden": "true"
                }, [
                  g("path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" }),
                  g("path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }),
                  g("line", {
                    x1: "12",
                    y1: "19",
                    x2: "12",
                    y2: "22"
                  })
                ], -1),
                ye(),
                g("span", null, "语音纠正", -1)
              ])], 8, xu),
              g("button", {
                class: "er-primary",
                disabled: l.value || !s.value.trim()
              }, "调整后重新查找", 8, Su)
            ]),
            d[37] || (d[37] = g("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          d[38] || (d[38] = g("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : Y("", !0),
        mt.value.length ? (M(), E("section", Cu, [
          g("div", ku, [
            g("h3", null, [
              d[39] || (d[39] = ye("已保存的可核验回忆卡 ", -1)),
              g("span", null, T(mt.value.length), 1)
            ]),
            d[40] || (d[40] = g("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          $t.value ? (M(), E("p", Mu, T($t.value), 1)) : Y("", !0),
          g("div", Eu, [
            (M(!0), E(J, null, me(mt.value, (m) => {
              var C, V, ie;
              return M(), E("article", {
                key: m.id,
                class: "er-saved-card",
                "data-freshness": ((C = gt.value[m.id]) == null ? void 0 : C.state) ?? "valid"
              }, [
                g("div", Tu, [
                  g("span", $u, T(m.memoryDate) + " · " + T(m.memoryTitle), 1),
                  g("span", {
                    class: "er-fresh-tag",
                    "data-state": ((V = gt.value[m.id]) == null ? void 0 : V.state) ?? "valid"
                  }, T(((ie = gt.value[m.id]) == null ? void 0 : ie.reason) ?? "原文指纹一致 · 引文有效"), 9, Au)
                ]),
                g("p", Ou, "线索：" + T(m.query), 1),
                m.resolutionNote ? (M(), E("p", Ru, "备注：" + T(m.resolutionNote), 1)) : Y("", !0),
                (M(!0), E(J, null, me(m.quotes.filter((ee) => ee.quote).slice(0, 2), (ee, oe) => (M(), E("blockquote", {
                  key: oe,
                  class: "er-saved-quote"
                }, "“" + T(ee.quote) + "”", 1))), 128)),
                g("div", Fu, [
                  m.quotes.some((ee) => ee.quote) ? (M(), E("button", {
                    key: 0,
                    class: Be(["er-link er-tts-btn", { active: xe.value.id === `rc-${m.id}` && xe.value.state !== "idle" }]),
                    type: "button",
                    onClick: (ee) => uo(`rc-${m.id}`, `${m.memoryDate} ${m.memoryTitle}。` + m.quotes.filter((oe) => oe.quote).slice(0, 2).map((oe) => oe.quote).join("。"))
                  }, T(fo(`rc-${m.id}`)), 11, Nu)) : Y("", !0),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (ee) => fs(m)
                  }, T(et.value === m.id ? "核验中…" : "重新核验"), 9, Lu),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ee) => co(m)
                  }, [...d[41] || (d[41] = [
                    Io('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])], 8, Du),
                  m.demo ? Y("", !0) : (M(), E("button", {
                    key: 1,
                    class: "er-link",
                    type: "button",
                    onClick: (ee) => ul(m)
                  }, "查看原文", 8, Bu)),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ee) => fl(m.id)
                  }, "删除", 8, Pu)
                ])
              ], 8, Iu);
            }), 128))
          ])
        ])) : Y("", !0),
        Q.value.length ? (M(), E("details", ju, [
          g("summary", null, "为什么这样判断 · 查看真实工具执行（" + T(Q.value.length) + " 次）", 1),
          g("ol", null, [
            (M(!0), E(J, null, me(Q.value, (m, C) => (M(), E("li", { key: C }, [
              g("strong", null, T(m.name), 1),
              g("span", null, T(m.result) + " · " + T(m.time) + "ms", 1),
              g("code", null, T(m.args), 1)
            ]))), 128))
          ]),
          d[42] || (d[42] = g("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : Y("", !0),
        r.value && !F.value && !l.value && !a.value ? (M(), E("p", Vu, "上次线索：" + T(r.value), 1)) : Y("", !0)
      ], 2);
    };
  }
}), er = document.getElementById("evidenceWorkspace");
er && (ka(qu).mount(er), window.LuminaEvidence = { version: "0.1.0" });
