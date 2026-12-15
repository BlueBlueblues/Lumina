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
const fe = {}, Gt = [], Bt = () => {
}, nr = () => !1, Yn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Hs = (e) => e.startsWith("onUpdate:"), rt = Object.assign, sr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, pl = Object.prototype.hasOwnProperty, re = (e, t) => pl.call(e, t), G = Array.isArray, Qt = (e) => Zn(e) === "[object Map]", or = (e) => Zn(e) === "[object Set]", le = (e) => typeof e == "function", be = (e) => typeof e == "string", It = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", rr = (e) => (_e(e) || le(e)) && le(e.then) && le(e.catch), lr = Object.prototype.toString, Zn = (e) => lr.call(e), ml = (e) => Zn(e).slice(8, -1), ir = (e) => Zn(e) === "[object Object]", Us = (e) => be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, cn = /* @__PURE__ */ qs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), es = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, gl = /-\w/g, xt = es(
  (e) => e.replace(gl, (t) => t.slice(1).toUpperCase())
), vl = /\B([A-Z])/g, Tt = es(
  (e) => e.replace(vl, "-$1").toLowerCase()
), ar = es((e) => e.charAt(0).toUpperCase() + e.slice(1)), ms = es(
  (e) => e ? `on${ar(e)}` : ""
), wt = (e, t) => !Object.is(e, t), Dn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, cr = (e, t, n, s = !1) => {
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
let _o;
const ts = () => _o || (_o = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ws(e) {
  if (G(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = be(s) ? wl(s) : Ws(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (be(e) || _e(e))
    return e;
}
const yl = /;(?![^(]*\))/g, _l = /:([^]+)/, bl = /\/\*[^]*?\*\//g;
function wl(e) {
  const t = {};
  return e.replace(bl, "").split(yl).forEach((n) => {
    if (n) {
      const s = n.split(_l);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function De(e) {
  let t = "";
  if (be(e))
    t = e;
  else if (G(e))
    for (let n = 0; n < e.length; n++) {
      const s = De(e[n]);
      s && (t += s + " ");
    }
  else if (_e(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const xl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Sl = /* @__PURE__ */ qs(xl);
function ur(e) {
  return !!e || e === "";
}
const fr = (e) => !!(e && e.__v_isRef === !0), T = (e) => be(e) ? e : e == null ? "" : G(e) || _e(e) && (e.toString === lr || !le(e.toString)) ? fr(e) ? T(e.value) : JSON.stringify(e, dr, 2) : String(e), dr = (e, t) => fr(t) ? dr(e, t.value) : Qt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[gs(s, r) + " =>"] = o, n),
    {}
  )
} : or(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => gs(n))
} : It(t) ? gs(t) : _e(t) && !G(t) && !ir(t) ? String(t) : t, gs = (e, t = "") => {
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
let Be;
class Cl {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Be, !t && Be && (this.index = (Be.scopes || (Be.scopes = [])).push(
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
      const n = Be;
      try {
        return Be = this, t();
      } finally {
        Be = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Be, Be = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Be = this.prevScope, this.prevScope = void 0);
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
function kl() {
  return Be;
}
let ce;
const vs = /* @__PURE__ */ new WeakSet();
class hr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Be && Be.active && Be.effects.push(this);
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || mr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, bo(this), gr(this);
    const t = ce, n = Ze;
    ce = this, Ze = !0;
    try {
      return this.fn();
    } finally {
      vr(this), ce = t, Ze = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Js(t);
      this.deps = this.depsTail = void 0, bo(this), this.onStop && this.onStop(), this.flags &= -2;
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
let pr = 0, un, fn;
function mr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = fn, fn = e;
    return;
  }
  e.next = un, un = e;
}
function Xs() {
  pr++;
}
function zs() {
  if (--pr > 0)
    return;
  if (fn) {
    let t = fn;
    for (fn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; un; ) {
    let t = un;
    for (un = void 0; t; ) {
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
function gr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function vr(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), Js(s), Ml(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function Ms(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (yr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function yr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === gn) || (e.globalVersion = gn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ms(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ce, s = Ze;
  ce = e, Ze = !0;
  try {
    gr(e);
    const o = e.fn(e._value);
    (t.version === 0 || wt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    ce = n, Ze = s, vr(e), e.flags &= -3;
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
function Ml(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ze = !0;
const _r = [];
function St() {
  _r.push(Ze), Ze = !1;
}
function Ct() {
  const e = _r.pop();
  Ze = e === void 0 ? !0 : e;
}
function bo(e) {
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
let gn = 0;
class El {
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
      n = this.activeLink = new El(ce, this), ce.deps ? (n.prevDep = ce.depsTail, ce.depsTail.nextDep = n, ce.depsTail = n) : ce.deps = ce.depsTail = n, br(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ce.depsTail, n.nextDep = void 0, ce.depsTail.nextDep = n, ce.depsTail = n, ce.deps === n && (ce.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, gn++, this.notify(t);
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
function br(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        br(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Es = /* @__PURE__ */ new WeakMap(), Pt = Symbol(
  ""
), Is = Symbol(
  ""
), vn = Symbol(
  ""
);
function $e(e, t, n) {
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
    gn++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (Xs(), t === "clear")
    l.forEach(i);
  else {
    const a = G(e), d = a && Us(n);
    if (a && n === "length") {
      const u = Number(s);
      l.forEach((p, _) => {
        (_ === "length" || _ === vn || !It(_) && _ >= u) && i(p);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && i(l.get(n)), d && i(l.get(vn)), t) {
        case "add":
          a ? d && i(l.get("length")) : (i(l.get(Pt)), Qt(e) && i(l.get(Is)));
          break;
        case "delete":
          a || (i(l.get(Pt)), Qt(e) && i(l.get(Is)));
          break;
        case "set":
          Qt(e) && i(l.get(Pt));
          break;
      }
  }
  zs();
}
function Xt(e) {
  const t = ne(e);
  return t === e ? t : ($e(t, "iterate", vn), ze(e) ? t : t.map(Me));
}
function ns(e) {
  return $e(e = ne(e), "iterate", vn), e;
}
const Il = {
  __proto__: null,
  [Symbol.iterator]() {
    return ys(this, Symbol.iterator, Me);
  },
  concat(...e) {
    return Xt(this).concat(
      ...e.map((t) => G(t) ? Xt(t) : t)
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
    return Xt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return _s(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ct(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return rn(this, "pop");
  },
  push(...e) {
    return rn(this, "push", e);
  },
  reduce(e, ...t) {
    return wo(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return wo(this, "reduceRight", e, t);
  },
  shift() {
    return rn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ct(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return rn(this, "splice", e);
  },
  toReversed() {
    return Xt(this).toReversed();
  },
  toSorted(e) {
    return Xt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Xt(this).toSpliced(...e);
  },
  unshift(...e) {
    return rn(this, "unshift", e);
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
const Tl = Array.prototype;
function ct(e, t, n, s, o, r) {
  const l = ns(e), i = l !== e && !ze(e), a = l[t];
  if (a !== Tl[t]) {
    const p = a.apply(e, r);
    return i ? Me(p) : p;
  }
  let d = n;
  l !== e && (i ? d = function(p, _) {
    return n.call(this, Me(p), _, e);
  } : n.length > 2 && (d = function(p, _) {
    return n.call(this, p, _, e);
  }));
  const u = a.call(l, d, s);
  return i && o ? o(u) : u;
}
function wo(e, t, n, s) {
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
  $e(s, "iterate", vn);
  const o = s[t](...n);
  return (o === -1 || o === !1) && Zs(n[0]) ? (n[0] = ne(n[0]), s[t](...n)) : o;
}
function rn(e, t, n = []) {
  St(), Xs();
  const s = ne(e)[t].apply(e, n);
  return zs(), Ct(), s;
}
const $l = /* @__PURE__ */ qs("__proto__,__v_isRef,__isVue"), wr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(It)
);
function Al(e) {
  It(e) || (e = String(e));
  const t = ne(this);
  return $e(t, "has", e), t.hasOwnProperty(e);
}
class xr {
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
      return s === (o ? r ? Vl : Mr : r ? kr : Cr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = G(t);
    if (!o) {
      let a;
      if (l && (a = Il[n]))
        return a;
      if (n === "hasOwnProperty")
        return Al;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Re(t) ? t : s
    );
    if ((It(n) ? wr.has(n) : $l(n)) || (o || $e(t, "get", n), r))
      return i;
    if (Re(i)) {
      const a = l && Us(n) ? i : i.value;
      return o && _e(a) ? $s(a) : a;
    }
    return _e(i) ? o ? $s(i) : Er(i) : i;
  }
}
class Sr extends xr {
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
    return (!It(n) || !wr.has(n)) && $e(t, "has", n), s;
  }
  ownKeys(t) {
    return $e(
      t,
      "iterate",
      G(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Ol extends xr {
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
const Rl = /* @__PURE__ */ new Sr(), Fl = /* @__PURE__ */ new Ol(), Nl = /* @__PURE__ */ new Sr(!0);
const Ts = (e) => e, $n = (e) => Reflect.getPrototypeOf(e);
function Ll(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = ne(o), l = Qt(r), i = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, d = o[e](...s), u = n ? Ts : t ? Hn : Me;
    return !t && $e(
      r,
      "iterate",
      a ? Is : Pt
    ), {
      // iterator protocol
      next() {
        const { value: p, done: _ } = d.next();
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
function Dl(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, l = ne(r), i = ne(o);
      e || (wt(o, i) && $e(l, "get", o), $e(l, "get", i));
      const { has: a } = $n(l), d = t ? Ts : e ? Hn : Me;
      if (a.call(l, o))
        return d(r.get(o));
      if (a.call(l, i))
        return d(r.get(i));
      r !== l && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && $e(ne(o), "iterate", Pt), o.size;
    },
    has(o) {
      const r = this.__v_raw, l = ne(r), i = ne(o);
      return e || (wt(o, i) && $e(l, "has", o), $e(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, a = ne(i), d = t ? Ts : e ? Hn : Me;
      return !e && $e(a, "iterate", Pt), i.forEach((u, p) => o.call(r, d(u), d(p), l));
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
        let d = i.call(l, o);
        d || (o = ne(o), d = i.call(l, o));
        const u = a.call(l, o);
        return l.set(o, r), d ? wt(r, u) && ft(l, "set", o, r) : ft(l, "add", o, r), this;
      },
      delete(o) {
        const r = ne(this), { has: l, get: i } = $n(r);
        let a = l.call(r, o);
        a || (o = ne(o), a = l.call(r, o)), i && i.call(r, o);
        const d = r.delete(o);
        return a && ft(r, "delete", o, void 0), d;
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
    n[o] = Ll(o, e, t);
  }), n;
}
function Qs(e, t) {
  const n = Dl(e, t);
  return (s, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    re(n, o) && o in s ? n : s,
    o,
    r
  );
}
const Bl = {
  get: /* @__PURE__ */ Qs(!1, !1)
}, Pl = {
  get: /* @__PURE__ */ Qs(!1, !0)
}, jl = {
  get: /* @__PURE__ */ Qs(!0, !1)
};
const Cr = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), Mr = /* @__PURE__ */ new WeakMap(), Vl = /* @__PURE__ */ new WeakMap();
function ql(e) {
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
function Hl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : ql(ml(e));
}
function Er(e) {
  return kt(e) ? e : Ys(
    e,
    !1,
    Rl,
    Bl,
    Cr
  );
}
function Ul(e) {
  return Ys(
    e,
    !1,
    Nl,
    Pl,
    kr
  );
}
function $s(e) {
  return Ys(
    e,
    !0,
    Fl,
    jl,
    Mr
  );
}
function Ys(e, t, n, s, o) {
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Hl(e);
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
function Yt(e) {
  return kt(e) ? Yt(e.__v_raw) : !!(e && e.__v_isReactive);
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
function Kl(e) {
  return !re(e, "__v_skip") && Object.isExtensible(e) && cr(e, "__v_skip", !0), e;
}
const Me = (e) => _e(e) ? Er(e) : e, Hn = (e) => _e(e) ? $s(e) : e;
function Re(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function z(e) {
  return Wl(e, !1);
}
function Wl(e, t) {
  return Re(e) ? e : new Xl(e, t);
}
class Xl {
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
function zl(e) {
  return Re(e) ? e.value : e;
}
const Jl = {
  get: (e, t, n) => t === "__v_raw" ? e : zl(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Re(o) && !Re(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Ir(e) {
  return Yt(e) ? e : new Proxy(e, Jl);
}
class Gl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Gs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = gn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ce !== this)
      return mr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return yr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ql(e, t, n = !1) {
  let s, o;
  return le(e) ? s = e : (s = e.get, o = e.set), new Gl(s, o, n);
}
const On = {}, Un = /* @__PURE__ */ new WeakMap();
let Lt;
function Yl(e, t = !1, n = Lt) {
  if (n) {
    let s = Un.get(n);
    s || Un.set(n, s = []), s.push(e);
  }
}
function Zl(e, t, n = fe) {
  const { immediate: s, deep: o, once: r, scheduler: l, augmentJob: i, call: a } = n, d = (N) => o ? N : ze(N) || o === !1 || o === 0 ? dt(N, 1) : dt(N);
  let u, p, _, w, L = !1, R = !1;
  if (Re(e) ? (p = () => e.value, L = ze(e)) : Yt(e) ? (p = () => d(e), L = !0) : G(e) ? (R = !0, L = e.some((N) => Yt(N) || ze(N)), p = () => e.map((N) => {
    if (Re(N))
      return N.value;
    if (Yt(N))
      return d(N);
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
  const W = kl(), B = () => {
    u.stop(), W && W.active && sr(W.effects, u);
  };
  if (r && t) {
    const N = t;
    t = (...K) => {
      N(...K), B();
    };
  }
  let q = R ? new Array(e.length).fill(On) : On;
  const H = (N) => {
    if (!(!(u.flags & 1) || !u.dirty && !N))
      if (t) {
        const K = u.run();
        if (o || L || (R ? K.some((Q, ge) => wt(Q, q[ge])) : wt(K, q))) {
          _ && _();
          const Q = Lt;
          Lt = u;
          try {
            const ge = [
              K,
              // pass undefined as the old value when it's changed for the first time
              q === On ? void 0 : R && q[0] === On ? [] : q,
              w
            ];
            q = K, a ? a(t, 3, ge) : (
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
  return i && i(H), u = new hr(p), u.scheduler = l ? () => l(H, !1) : H, w = (N) => Yl(N, !1, u), _ = u.onStop = () => {
    const N = Un.get(u);
    if (N) {
      if (a)
        a(N, 4);
      else
        for (const K of N) K();
      Un.delete(u);
    }
  }, t ? s ? H(!0) : q = u.run() : l ? l(H.bind(null, !0), !0) : u.run(), B.pause = u.pause.bind(u), B.resume = u.resume.bind(u), B.stop = B, B;
}
function dt(e, t = 1 / 0, n) {
  if (t <= 0 || !_e(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Re(e))
    dt(e.value, t, n);
  else if (G(e))
    for (let s = 0; s < e.length; s++)
      dt(e[s], t, n);
  else if (or(e) || Qt(e))
    e.forEach((s) => {
      dt(s, t, n);
    });
  else if (ir(e)) {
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
function Cn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    ss(o, t, n);
  }
}
function pt(e, t, n, s) {
  if (le(e)) {
    const o = Cn(e, t, n, s);
    return o && rr(o) && o.catch((r) => {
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
    const a = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const u = i.ec;
      if (u) {
        for (let p = 0; p < u.length; p++)
          if (u[p](e, a, d) === !1)
            return;
      }
      i = i.parent;
    }
    if (r) {
      St(), Cn(r, null, 10, [
        e,
        a,
        d
      ]), Ct();
      return;
    }
  }
  ei(e, n, o, s, l);
}
function ei(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Oe = [];
let nt = -1;
const Zt = [];
let _t = null, zt = 0;
const Tr = /* @__PURE__ */ Promise.resolve();
let Kn = null;
function Dt(e) {
  const t = Kn || Tr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ti(e) {
  let t = nt + 1, n = Oe.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Oe[s], r = yn(o);
    r < e || r === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function eo(e) {
  if (!(e.flags & 1)) {
    const t = yn(e), n = Oe[Oe.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= yn(n) ? Oe.push(e) : Oe.splice(ti(t), 0, e), e.flags |= 1, $r();
  }
}
function $r() {
  Kn || (Kn = Tr.then(Or));
}
function ni(e) {
  G(e) ? Zt.push(...e) : _t && e.id === -1 ? _t.splice(zt + 1, 0, e) : e.flags & 1 || (Zt.push(e), e.flags |= 1), $r();
}
function xo(e, t, n = nt + 1) {
  for (; n < Oe.length; n++) {
    const s = Oe[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Oe.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Ar(e) {
  if (Zt.length) {
    const t = [...new Set(Zt)].sort(
      (n, s) => yn(n) - yn(s)
    );
    if (Zt.length = 0, _t) {
      _t.push(...t);
      return;
    }
    for (_t = t, zt = 0; zt < _t.length; zt++) {
      const n = _t[zt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    _t = null, zt = 0;
  }
}
const yn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Or(e) {
  try {
    for (nt = 0; nt < Oe.length; nt++) {
      const t = Oe[nt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Cn(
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
    nt = -1, Oe.length = 0, Ar(), Kn = null, (Oe.length || Zt.length) && Or();
  }
}
let Xe = null, Rr = null;
function Wn(e) {
  const t = Xe;
  return Xe = e, Rr = e && e.type.__scopeId || null, t;
}
function si(e, t = Xe, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && Io(-1);
    const r = Wn(t);
    let l;
    try {
      l = e(...o);
    } finally {
      Wn(r), s._d && Io(1);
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
const oi = Symbol("_vte"), ri = (e) => e.__isTeleport, li = Symbol("_leaveCb");
function to(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, to(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function ii(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    rt({ name: e.name }, t, { setup: e })
  ) : e;
}
function ai(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Xn = /* @__PURE__ */ new WeakMap();
function dn(e, t, n, s, o = !1) {
  if (G(e)) {
    e.forEach(
      (L, R) => dn(
        L,
        t && (G(t) ? t[R] : t),
        n,
        s,
        o
      )
    );
    return;
  }
  if (hn(s) && !o) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && dn(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? ls(s.component) : s.el, l = o ? null : r, { i, r: a } = e, d = t && t.r, u = i.refs === fe ? i.refs = {} : i.refs, p = i.setupState, _ = ne(p), w = p === fe ? nr : (L) => re(_, L);
  if (d != null && d !== a) {
    if (So(t), be(d))
      u[d] = null, w(d) && (p[d] = null);
    else if (Re(d)) {
      d.value = null;
      const L = t;
      L.k && (u[L.k] = null);
    }
  }
  if (le(a))
    Cn(a, i, 12, [l, u]);
  else {
    const L = be(a), R = Re(a);
    if (L || R) {
      const W = () => {
        if (e.f) {
          const B = L ? w(a) ? p[a] : u[a] : a.value;
          if (o)
            G(B) && sr(B, r);
          else if (G(B))
            B.includes(r) || B.push(r);
          else if (L)
            u[a] = [r], w(a) && (p[a] = u[a]);
          else {
            const q = [r];
            a.value = q, e.k && (u[e.k] = q);
          }
        } else L ? (u[a] = l, w(a) && (p[a] = l)) : R && (a.value = l, e.k && (u[e.k] = l));
      };
      if (l) {
        const B = () => {
          W(), Xn.delete(e);
        };
        B.id = -1, Xn.set(e, B), Ve(B, n);
      } else
        So(e), W();
    }
  }
}
function So(e) {
  const t = Xn.get(e);
  t && (t.flags |= 8, Xn.delete(e));
}
ts().requestIdleCallback;
ts().cancelIdleCallback;
const hn = (e) => !!e.type.__asyncLoader, ci = (e) => e.type.__isKeepAlive;
function ui(e, t, n = Et, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      St();
      const i = ro(n), a = pt(t, n, e, l);
      return i(), Ct(), a;
    });
    return s ? o.unshift(r) : o.push(r), r;
  }
}
const Fr = (e) => (t, n = Et) => {
  (!bn || e === "sp") && ui(e, (...s) => t(...s), n);
}, fi = Fr("m"), di = Fr("um"), hi = Symbol.for("v-ndc");
function me(e, t, n, s) {
  let o;
  const r = n, l = G(e);
  if (l || be(e)) {
    const i = l && Yt(e);
    let a = !1, d = !1;
    i && (a = !ze(e), d = kt(e), e = ns(e)), o = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      o[u] = t(
        a ? d ? Hn(Me(e[u])) : Me(e[u]) : e[u],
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
      for (let a = 0, d = i.length; a < d; a++) {
        const u = i[a];
        o[a] = t(e[u], u, a, r);
      }
    }
  else
    o = [];
  return o;
}
const As = (e) => e ? Jr(e) ? ls(e) : As(e.parent) : null, pn = (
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
), bs = (e, t) => e !== fe && !e.__isScriptSetup && re(e, t), pi = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: l, type: i, appContext: a } = e;
    let d;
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
          (d = e.propsOptions[0]) && re(d, t)
        )
          return l[t] = 3, r[t];
        if (n !== fe && re(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const u = pn[t];
    let p, _;
    if (u)
      return t === "$attrs" && $e(e.attrs, "get", ""), u(e);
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
    let a, d;
    return !!(n[i] || bs(t, i) || (a = r[0]) && re(a, i) || re(s, i) || re(pn, i) || re(o.config.globalProperties, i) || (d = l.__cssModules) && d[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : re(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Nr() {
  return {
    app: null,
    config: {
      isNativeTag: nr,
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
let mi = 0;
function gi(e, t) {
  return function(s, o = null) {
    le(s) || (s = rt({}, s)), o != null && !_e(o) && (o = null);
    const r = Nr(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const d = r.app = {
      _uid: mi++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: ea,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return l.has(u) || (u && le(u.install) ? (l.add(u), u.install(d, ...p)) : le(u) && (l.add(u), u(d, ...p))), d;
      },
      mixin(u) {
        return d;
      },
      component(u, p) {
        return p ? (r.components[u] = p, d) : r.components[u];
      },
      directive(u, p) {
        return p ? (r.directives[u] = p, d) : r.directives[u];
      },
      mount(u, p, _) {
        if (!a) {
          const w = d._ceVNode || ot(s, o);
          return w.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(w, u, _), a = !0, d._container = u, u.__vue_app__ = d, ls(w.component);
        }
      },
      onUnmount(u) {
        i.push(u);
      },
      unmount() {
        a && (pt(
          i,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(u, p) {
        return r.provides[u] = p, d;
      },
      runWithContext(u) {
        const p = en;
        en = d;
        try {
          return u();
        } finally {
          en = p;
        }
      }
    };
    return d;
  };
}
let en = null;
function vi(e, t, n = !1) {
  const s = zi();
  if (s || en) {
    let o = en ? en._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(s && s.proxy) : t;
  }
}
const Lr = {}, Dr = () => Object.create(Lr), Br = (e) => Object.getPrototypeOf(e) === Lr;
function yi(e, t, n, s = !1) {
  const o = {}, r = Dr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Pr(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  n ? e.props = s ? o : Ul(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function _i(e, t, n, s) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, i = ne(o), [a] = e.propsOptions;
  let d = !1;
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
            w !== r[_] && (r[_] = w, d = !0);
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
          w !== r[_] && (r[_] = w, d = !0);
      }
    }
  } else {
    Pr(e, t, o, r) && (d = !0);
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
        (!t || !re(t, p)) && (delete r[p], d = !0);
  }
  d && ft(e.attrs, "set", "");
}
function Pr(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let a in t) {
      if (cn(a))
        continue;
      const d = t[a];
      let u;
      o && re(o, u = xt(a)) ? !r || !r.includes(u) ? n[u] = d : (i || (i = {}))[u] = d : os(e.emitsOptions, a) || (!(a in s) || d !== s[a]) && (s[a] = d, l = !0);
    }
  if (r) {
    const a = ne(n), d = i || fe;
    for (let u = 0; u < r.length; u++) {
      const p = r[u];
      n[p] = Os(
        o,
        a,
        p,
        d[p],
        e,
        !re(d, p)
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
        const { propsDefaults: d } = o;
        if (n in d)
          s = d[n];
        else {
          const u = ro(o);
          s = d[n] = a.call(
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
function bi(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return _e(e) && s.set(e, Gt), Gt;
  if (G(r))
    for (let d = 0; d < r.length; d++) {
      const u = xt(r[d]);
      Co(u) && (l[u] = fe);
    }
  else if (r)
    for (const d in r) {
      const u = xt(d);
      if (Co(u)) {
        const p = r[d], _ = l[u] = G(p) || le(p) ? { type: p } : rt({}, p), w = _.type;
        let L = !1, R = !0;
        if (G(w))
          for (let W = 0; W < w.length; ++W) {
            const B = w[W], q = le(B) && B.name;
            if (q === "Boolean") {
              L = !0;
              break;
            } else q === "String" && (R = !1);
          }
        else
          L = le(w) && w.name === "Boolean";
        _[
          0
          /* shouldCast */
        ] = L, _[
          1
          /* shouldCastTrue */
        ] = R, (L || re(_, "default")) && i.push(u);
      }
    }
  const a = [l, i];
  return _e(e) && s.set(e, a), a;
}
function Co(e) {
  return e[0] !== "$" && !cn(e);
}
const no = (e) => e === "_" || e === "_ctx" || e === "$stable", so = (e) => G(e) ? e.map(st) : [st(e)], wi = (e, t, n) => {
  if (t._n)
    return t;
  const s = si((...o) => so(t(...o)), n);
  return s._c = !1, s;
}, jr = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (no(o)) continue;
    const r = e[o];
    if (le(r))
      t[o] = wi(o, r, s);
    else if (r != null) {
      const l = so(r);
      t[o] = () => l;
    }
  }
}, Vr = (e, t) => {
  const n = so(t);
  e.slots.default = () => n;
}, qr = (e, t, n) => {
  for (const s in t)
    (n || !no(s)) && (e[s] = t[s]);
}, xi = (e, t, n) => {
  const s = e.slots = Dr();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (qr(s, t, n), n && cr(s, "_", o, !0)) : jr(t, s);
  } else t && Vr(e, t);
}, Si = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, l = fe;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : qr(o, t, n) : (r = !t.$stable, jr(t, o)), l = t;
  } else t && (Vr(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !no(i) && l[i] == null && delete o[i];
}, Ve = Pi;
function Ci(e) {
  return ki(e);
}
function ki(e, t) {
  const n = ts();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: o,
    patchProp: r,
    createElement: l,
    createText: i,
    createComment: a,
    setText: d,
    setElementText: u,
    parentNode: p,
    nextSibling: _,
    setScopeId: w = Bt,
    insertStaticContent: L
  } = e, R = (c, h, y, k = null, b = null, x = null, A = void 0, $ = null, I = !!h.dynamicChildren) => {
    if (c === h)
      return;
    c && !ln(c, h) && (k = Ut(c), xe(c, b, x, !0), c = null), h.patchFlag === -2 && (I = !1, h.dynamicChildren = null);
    const { type: S, ref: j, shapeFlag: F } = h;
    switch (S) {
      case rs:
        W(c, h, y, k);
        break;
      case Mt:
        B(c, h, y, k);
        break;
      case Bn:
        c == null && q(h, y, k, A);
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
        F & 1 ? K(
          c,
          h,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        ) : F & 6 ? jt(
          c,
          h,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        ) : (F & 64 || F & 128) && S.process(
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
    j != null && b ? dn(j, c && c.ref, x, h || c, !h) : j == null && c && c.ref != null && dn(c.ref, null, x, c, !0);
  }, W = (c, h, y, k) => {
    if (c == null)
      s(
        h.el = i(h.children),
        y,
        k
      );
    else {
      const b = h.el = c.el;
      h.children !== c.children && d(b, h.children);
    }
  }, B = (c, h, y, k) => {
    c == null ? s(
      h.el = a(h.children || ""),
      y,
      k
    ) : h.el = c.el;
  }, q = (c, h, y, k) => {
    [c.el, c.anchor] = L(
      c.children,
      h,
      y,
      k,
      c.el,
      c.anchor
    );
  }, H = ({ el: c, anchor: h }, y, k) => {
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
    const { props: j, shapeFlag: F, transition: D, dirs: U } = c;
    if (I = c.el = l(
      c.type,
      x,
      j && j.is,
      j
    ), F & 8 ? u(I, c.children) : F & 16 && de(
      c.children,
      I,
      null,
      k,
      b,
      ws(c, x),
      A,
      $
    ), U && Rt(c, null, k, "created"), ge(I, c, c.scopeId, A, k), j) {
      for (const se in j)
        se !== "value" && !cn(se) && r(I, se, null, j[se], x, k);
      "value" in j && r(I, "value", null, j.value, x), (S = j.onVnodeBeforeMount) && tt(S, k, c);
    }
    U && Rt(c, null, k, "beforeMount");
    const X = Mi(b, D);
    X && D.beforeEnter(I), s(I, h, y), ((S = j && j.onVnodeMounted) || X || U) && Ve(() => {
      S && tt(S, k, c), X && D.enter(I), U && Rt(c, null, k, "mounted");
    }, b);
  }, ge = (c, h, y, k, b) => {
    if (y && w(c, y), k)
      for (let x = 0; x < k.length; x++)
        w(c, k[x]);
    if (b) {
      let x = b.subTree;
      if (h === x || Kr(x.type) && (x.ssContent === h || x.ssFallback === h)) {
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
      R(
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
    const F = c.props || fe, D = h.props || fe;
    let U;
    if (y && Ft(y, !1), (U = D.onVnodeBeforeUpdate) && tt(U, y, h, c), j && Rt(h, c, y, "beforeUpdate"), y && Ft(y, !0), (F.innerHTML && D.innerHTML == null || F.textContent && D.textContent == null) && u($, ""), S ? ve(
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
        He($, F, D, y, b);
      else if (I & 2 && F.class !== D.class && r($, "class", null, D.class, b), I & 4 && r($, "style", F.style, D.style, b), I & 8) {
        const X = h.dynamicProps;
        for (let se = 0; se < X.length; se++) {
          const ee = X[se], Se = F[ee], Ce = D[ee];
          (Ce !== Se || ee === "value") && r($, ee, Se, Ce, b, y);
        }
      }
      I & 1 && c.children !== h.children && u($, h.children);
    } else !A && S == null && He($, F, D, y, b);
    ((U = D.onVnodeUpdated) || j) && Ve(() => {
      U && tt(U, y, h, c), j && Rt(h, c, y, "updated");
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
        !ln(I, S) || // - In the case of a component, it could contain anything.
        I.shapeFlag & 198) ? p(I.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      R(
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
          !cn(x) && !(x in y) && r(
            c,
            x,
            h[x],
            null,
            b,
            k
          );
      for (const x in y) {
        if (cn(x)) continue;
        const A = y[x], $ = h[x];
        A !== $ && x !== "value" && r(c, x, $, A, b, k);
      }
      "value" in y && r(c, "value", h.value, y.value, b);
    }
  }, Je = (c, h, y, k, b, x, A, $, I) => {
    const S = h.el = c ? c.el : i(""), j = h.anchor = c ? c.anchor : i("");
    let { patchFlag: F, dynamicChildren: D, slotScopeIds: U } = h;
    U && ($ = $ ? $.concat(U) : U), c == null ? (s(S, y, k), s(j, y, k), de(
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
    )) : F > 0 && F & 64 && D && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (ve(
      c.dynamicChildren,
      D,
      y,
      b,
      x,
      A,
      $
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || b && h === b.subTree) && Hr(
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
    const $ = c.component = Xi(
      c,
      k,
      b
    );
    if (ci(c) && ($.ctx.renderer = Ne), Ji($, !1, A), $.asyncDep) {
      if (b && b.registerDep($, mt, A), !c.el) {
        const I = $.subTree = ot(Mt);
        B(null, I, h, y), c.placeholder = I.el;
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
    if (Di(c, h, y))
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
        let { next: F, bu: D, u: U, parent: X, vnode: se } = c;
        {
          const ke = Ur(c);
          if (ke) {
            F && (F.el = se.el, gt(c, F, A)), ke.asyncDep.then(() => {
              c.isUnmounted || $();
            });
            return;
          }
        }
        let ee = F, Se;
        Ft(c, !1), F ? (F.el = se.el, gt(c, F, A)) : F = se, D && Dn(D), (Se = F.props && F.props.onVnodeBeforeUpdate) && tt(Se, X, F, se), Ft(c, !0);
        const Ce = Mo(c), je = c.subTree;
        c.subTree = Ce, R(
          je,
          Ce,
          // parent may have changed if it's in a teleport
          p(je.el),
          // anchor may have changed if it's in a fragment
          Ut(je),
          c,
          b,
          x
        ), F.el = Ce.el, ee === null && Bi(c, Ce.el), U && Ve(U, b), (Se = F.props && F.props.onVnodeUpdated) && Ve(
          () => tt(Se, X, F, se),
          b
        );
      } else {
        let F;
        const { el: D, props: U } = h, { bm: X, m: se, parent: ee, root: Se, type: Ce } = c, je = hn(h);
        Ft(c, !1), X && Dn(X), !je && (F = U && U.onVnodeBeforeMount) && tt(F, ee, h), Ft(c, !0);
        {
          Se.ce && // @ts-expect-error _def is private
          Se.ce._def.shadowRoot !== !1 && Se.ce._injectChildStyle(Ce);
          const ke = c.subTree = Mo(c);
          R(
            null,
            ke,
            y,
            k,
            c,
            b,
            x
          ), h.el = ke.el;
        }
        if (se && Ve(se, b), !je && (F = U && U.onVnodeMounted)) {
          const ke = h;
          Ve(
            () => tt(F, ee, ke),
            b
          );
        }
        (h.shapeFlag & 256 || ee && hn(ee.vnode) && ee.vnode.shapeFlag & 256) && c.a && Ve(c.a, b), c.isMounted = !0, h = y = k = null;
      }
    };
    c.scope.on();
    const I = c.effect = new hr($);
    c.scope.off();
    const S = c.update = I.run.bind(I), j = c.job = I.runIfDirty.bind(I);
    j.i = c, j.id = c.uid, I.scheduler = () => eo(j), Ft(c, !0), S();
  }, gt = (c, h, y) => {
    h.component = c;
    const k = c.vnode.props;
    c.vnode = h, c.next = null, _i(c, h.props, k, y), Si(c, h.children, y), St(), xo(c), Ct();
  }, vt = (c, h, y, k, b, x, A, $, I = !1) => {
    const S = c && c.children, j = c ? c.shapeFlag : 0, F = h.children, { patchFlag: D, shapeFlag: U } = h;
    if (D > 0) {
      if (D & 128) {
        qt(
          S,
          F,
          y,
          k,
          b,
          x,
          A,
          $,
          I
        );
        return;
      } else if (D & 256) {
        Vt(
          S,
          F,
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
    U & 8 ? (j & 16 && At(S, b, x), F !== S && u(y, F)) : j & 16 ? U & 16 ? qt(
      S,
      F,
      y,
      k,
      b,
      x,
      A,
      $,
      I
    ) : At(S, b, x, !0) : (j & 8 && u(y, ""), U & 16 && de(
      F,
      y,
      k,
      b,
      x,
      A,
      $,
      I
    ));
  }, Vt = (c, h, y, k, b, x, A, $, I) => {
    c = c || Gt, h = h || Gt;
    const S = c.length, j = h.length, F = Math.min(S, j);
    let D;
    for (D = 0; D < F; D++) {
      const U = h[D] = I ? bt(h[D]) : st(h[D]);
      R(
        c[D],
        U,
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
      F
    ) : de(
      h,
      y,
      k,
      b,
      x,
      A,
      $,
      I,
      F
    );
  }, qt = (c, h, y, k, b, x, A, $, I) => {
    let S = 0;
    const j = h.length;
    let F = c.length - 1, D = j - 1;
    for (; S <= F && S <= D; ) {
      const U = c[S], X = h[S] = I ? bt(h[S]) : st(h[S]);
      if (ln(U, X))
        R(
          U,
          X,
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
    for (; S <= F && S <= D; ) {
      const U = c[F], X = h[D] = I ? bt(h[D]) : st(h[D]);
      if (ln(U, X))
        R(
          U,
          X,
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
      F--, D--;
    }
    if (S > F) {
      if (S <= D) {
        const U = D + 1, X = U < j ? h[U].el : k;
        for (; S <= D; )
          R(
            null,
            h[S] = I ? bt(h[S]) : st(h[S]),
            y,
            X,
            b,
            x,
            A,
            $,
            I
          ), S++;
      }
    } else if (S > D)
      for (; S <= F; )
        xe(c[S], b, x, !0), S++;
    else {
      const U = S, X = S, se = /* @__PURE__ */ new Map();
      for (S = X; S <= D; S++) {
        const Ie = h[S] = I ? bt(h[S]) : st(h[S]);
        Ie.key != null && se.set(Ie.key, S);
      }
      let ee, Se = 0;
      const Ce = D - X + 1;
      let je = !1, ke = 0;
      const it = new Array(Ce);
      for (S = 0; S < Ce; S++) it[S] = 0;
      for (S = U; S <= F; S++) {
        const Ie = c[S];
        if (Se >= Ce) {
          xe(Ie, b, x, !0);
          continue;
        }
        let Ue;
        if (Ie.key != null)
          Ue = se.get(Ie.key);
        else
          for (ee = X; ee <= D; ee++)
            if (it[ee - X] === 0 && ln(Ie, h[ee])) {
              Ue = ee;
              break;
            }
        Ue === void 0 ? xe(Ie, b, x, !0) : (it[Ue - X] = S + 1, Ue >= ke ? ke = Ue : je = !0, R(
          Ie,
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
      const Kt = je ? Ei(it) : Gt;
      for (ee = Kt.length - 1, S = Ce - 1; S >= 0; S--) {
        const Ie = X + S, Ue = h[Ie], kn = h[Ie + 1], Mn = Ie + 1 < j ? (
          // #13559, fallback to el placeholder for unresolved async component
          kn.el || kn.placeholder
        ) : k;
        it[S] === 0 ? R(
          null,
          Ue,
          y,
          Mn,
          b,
          x,
          A,
          $,
          I
        ) : je && (ee < 0 || S !== Kt[ee] ? et(Ue, y, Mn, 2) : ee--);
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
      for (let F = 0; F < I.length; F++)
        et(I[F], h, y, k);
      s(c.anchor, h, y);
      return;
    }
    if (A === Bn) {
      H(c, h, y);
      return;
    }
    if (k !== 2 && S & 1 && $)
      if (k === 0)
        $.beforeEnter(x), s(x, h, y), Ve(() => $.enter(x), b);
      else {
        const { leave: F, delayLeave: D, afterLeave: U } = $, X = () => {
          c.ctx.isUnmounted ? o(x) : s(x, h, y);
        }, se = () => {
          x._isLeaving && x[li](
            !0
            /* cancelled */
          ), F(x, () => {
            X(), U && U();
          });
        };
        D ? D(x, X, se) : se();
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
      patchFlag: F,
      dirs: D,
      cacheIndex: U
    } = c;
    if (F === -2 && (b = !1), $ != null && (St(), dn($, null, y, c, !0), Ct()), U != null && (h.renderCache[U] = void 0), j & 256) {
      h.ctx.deactivate(c);
      return;
    }
    const X = j & 1 && D, se = !hn(c);
    let ee;
    if (se && (ee = A && A.onVnodeBeforeUnmount) && tt(ee, h, c), j & 6)
      Ht(c.component, y, k);
    else {
      if (j & 128) {
        c.suspense.unmount(y, k);
        return;
      }
      X && Rt(c, null, h, "beforeUnmount"), j & 64 ? c.type.remove(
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
      (x !== J || F > 0 && F & 64) ? At(
        S,
        h,
        y,
        !1,
        !0
      ) : (x === J && F & 384 || !b && j & 16) && At(I, h, y), k && $t(c);
    }
    (se && (ee = A && A.onVnodeUnmounted) || X) && Ve(() => {
      ee && tt(ee, h, c), X && Rt(c, null, h, "unmounted");
    }, y);
  }, $t = (c) => {
    const { type: h, el: y, anchor: k, transition: b } = c;
    if (h === J) {
      Pe(y, k);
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
  }, Pe = (c, h) => {
    let y;
    for (; c !== h; )
      y = _(c), o(c), c = y;
    o(h);
  }, Ht = (c, h, y) => {
    const { bum: k, scope: b, job: x, subTree: A, um: $, m: I, a: S } = c;
    ko(I), ko(S), k && Dn(k), b.stop(), x && (x.flags |= 8, xe(A, c, h, y)), $ && Ve($, h), Ve(() => {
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
    const h = _(c.anchor || c.el), y = h && h[oi];
    return y ? _(y) : h;
  };
  let Fe = !1;
  const Ee = (c, h, y) => {
    c == null ? h._vnode && xe(h._vnode, null, null, !0) : R(
      h._vnode || null,
      c,
      h,
      null,
      null,
      null,
      y
    ), h._vnode = c, Fe || (Fe = !0, xo(), Ar(), Fe = !1);
  }, Ne = {
    p: R,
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
    createApp: gi(Ee)
  };
}
function ws({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ft({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Mi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Hr(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (G(s) && G(o))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = bt(o[r]), i.el = l.el), !n && i.patchFlag !== -2 && Hr(l, i)), i.type === rs && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === Mt && !i.el && (i.el = l.el);
    }
}
function Ei(e) {
  const t = e.slice(), n = [0];
  let s, o, r, l, i;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const d = e[s];
    if (d !== 0) {
      if (o = n[n.length - 1], e[o] < d) {
        t[s] = o, n.push(s);
        continue;
      }
      for (r = 0, l = n.length - 1; r < l; )
        i = r + l >> 1, e[n[i]] < d ? r = i + 1 : l = i;
      d < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, l = n[r - 1]; r-- > 0; )
    n[r] = l, l = t[l];
  return n;
}
function Ur(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ur(t);
}
function ko(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Ii = Symbol.for("v-scx"), Ti = () => vi(Ii);
function $i(e, t, n) {
  return Ai(e, t, n);
}
function Ai(e, t, n = fe) {
  const { immediate: s, deep: o, flush: r, once: l } = n, i = rt({}, n), a = t && s || !t && r !== "post";
  let d;
  if (bn) {
    if (r === "sync") {
      const w = Ti();
      d = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!a) {
      const w = () => {
      };
      return w.stop = Bt, w.resume = Bt, w.pause = Bt, w;
    }
  }
  const u = Et;
  i.call = (w, L, R) => pt(w, u, L, R);
  let p = !1;
  r === "post" ? i.scheduler = (w) => {
    Ve(w, u && u.suspense);
  } : r !== "sync" && (p = !0, i.scheduler = (w, L) => {
    L ? w() : eo(w);
  }), i.augmentJob = (w) => {
    t && (w.flags |= 4), p && (w.flags |= 2, u && (w.id = u.uid, w.i = u));
  };
  const _ = Zl(e, t, i);
  return bn && (d ? d.push(_) : a && _()), _;
}
const Oi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xt(t)}Modifiers`] || e[`${Tt(t)}Modifiers`];
function Ri(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || fe;
  let o = n;
  const r = t.startsWith("update:"), l = r && Oi(s, t.slice(7));
  l && (l.trim && (o = n.map((u) => be(u) ? u.trim() : u)), l.number && (o = n.map(Ks)));
  let i, a = s[i = ms(t)] || // also try camelCase event handler (#2249)
  s[i = ms(xt(t))];
  !a && r && (a = s[i = ms(Tt(t))]), a && pt(
    a,
    e,
    6,
    o
  );
  const d = s[i + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, pt(
      d,
      e,
      6,
      o
    );
  }
}
function Fi(e, t, n = !1) {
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
function Mo(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: o,
    propsOptions: [r],
    slots: l,
    attrs: i,
    emit: a,
    render: d,
    renderCache: u,
    props: p,
    data: _,
    setupState: w,
    ctx: L,
    inheritAttrs: R
  } = e, W = Wn(e);
  let B, q;
  try {
    if (n.shapeFlag & 4) {
      const N = o || s, K = N;
      B = st(
        d.call(
          K,
          N,
          u,
          p,
          w,
          _,
          L
        )
      ), q = i;
    } else {
      const N = t;
      B = st(
        N.length > 1 ? N(
          p,
          { attrs: i, slots: l, emit: a }
        ) : N(
          p,
          null
        )
      ), q = t.props ? i : Ni(i);
    }
  } catch (N) {
    mn.length = 0, ss(N, e, 1), B = ot(Mt);
  }
  let H = B;
  if (q && R !== !1) {
    const N = Object.keys(q), { shapeFlag: K } = H;
    N.length && K & 7 && (r && N.some(Hs) && (q = Li(
      q,
      r
    )), H = tn(H, q, !1, !0));
  }
  return n.dirs && (H = tn(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && to(H, n.transition), B = H, Wn(W), B;
}
const Ni = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Yn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Li = (e, t) => {
  const n = {};
  for (const s in e)
    (!Hs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Di(e, t, n) {
  const { props: s, children: o, component: r } = e, { props: l, children: i, patchFlag: a } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Eo(s, l, d) : !!l;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const _ = u[p];
        if (l[_] !== s[_] && !os(d, _))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === l ? !1 : s ? l ? Eo(s, l, d) : !0 : !!l;
  return !1;
}
function Eo(e, t, n) {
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
function Bi({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Kr = (e) => e.__isSuspense;
function Pi(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : ni(e);
}
const J = Symbol.for("v-fgt"), rs = Symbol.for("v-txt"), Mt = Symbol.for("v-cmt"), Bn = Symbol.for("v-stc"), mn = [];
let qe = null;
function M(e = !1) {
  mn.push(qe = e ? null : []);
}
function ji() {
  mn.pop(), qe = mn[mn.length - 1] || null;
}
let _n = 1;
function Io(e, t = !1) {
  _n += e, e < 0 && qe && t && (qe.hasOnce = !0);
}
function Wr(e) {
  return e.dynamicChildren = _n > 0 ? qe || Gt : null, ji(), _n > 0 && qe && qe.push(e), e;
}
function E(e, t, n, s, o, r) {
  return Wr(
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
function Vi(e, t, n, s, o) {
  return Wr(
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
function Xr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ln(e, t) {
  return e.type === t.type && e.key === t.key;
}
const zr = ({ key: e }) => e ?? null, Pn = ({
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
    key: t && zr(t),
    ref: t && Pn(t),
    scopeId: Rr,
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
  return i ? (oo(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= be(n) ? 8 : 16), _n > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  qe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && qe.push(a), a;
}
const ot = qi;
function qi(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === hi) && (e = Mt), Xr(e)) {
    const i = tn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && oo(i, n), _n > 0 && !r && qe && (i.shapeFlag & 6 ? qe[qe.indexOf(e)] = i : qe.push(i)), i.patchFlag = -2, i;
  }
  if (Zi(e) && (e = e.__vccOpts), t) {
    t = Hi(t);
    let { class: i, style: a } = t;
    i && !be(i) && (t.class = De(i)), _e(a) && (Zs(a) && !G(a) && (a = rt({}, a)), t.style = Ws(a));
  }
  const l = be(e) ? 1 : Kr(e) ? 128 : ri(e) ? 64 : _e(e) ? 4 : le(e) ? 2 : 0;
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
function Hi(e) {
  return e ? Zs(e) || Br(e) ? rt({}, e) : e : null;
}
function tn(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: a } = e, d = t ? Ui(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && zr(d),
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
    ssContent: e.ssContent && tn(e.ssContent),
    ssFallback: e.ssFallback && tn(e.ssFallback),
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
function To(e, t) {
  const n = ot(Bn, null, e);
  return n.staticCount = t, n;
}
function Y(e = "", t = !1) {
  return t ? (M(), Vi(Mt, null, e)) : ot(Mt, null, e);
}
function st(e) {
  return e == null || typeof e == "boolean" ? ot(Mt) : G(e) ? ot(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Xr(e) ? bt(e) : ot(rs, null, String(e));
}
function bt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : tn(e);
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
      !o && !Br(t) ? t._ctx = Xe : o === 3 && Xe && (Xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else le(t) ? (t = { default: t, _ctx: Xe }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [ye(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ui(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = De([t.class, s.class]));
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
const Ki = Nr();
let Wi = 0;
function Xi(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || Ki, r = {
    uid: Wi++,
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
    scope: new Cl(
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
    propsOptions: bi(s, o),
    emitsOptions: Fi(s, o),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Ri.bind(null, r), e.ce && e.ce(r), r;
}
let Et = null;
const zi = () => Et || Xe;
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
    (n) => bn = n
  );
}
const ro = (e) => {
  const t = Et;
  return zn(e), e.scope.on(), () => {
    e.scope.off(), zn(t);
  };
}, $o = () => {
  Et && Et.scope.off(), zn(null);
};
function Jr(e) {
  return e.vnode.shapeFlag & 4;
}
let bn = !1;
function Ji(e, t = !1, n = !1) {
  t && Rs(t);
  const { props: s, children: o } = e.vnode, r = Jr(e);
  yi(e, s, r, t), xi(e, o, n || t);
  const l = r ? Gi(e, t) : void 0;
  return t && Rs(!1), l;
}
function Gi(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, pi);
  const { setup: s } = n;
  if (s) {
    St();
    const o = e.setupContext = s.length > 1 ? Yi(e) : null, r = ro(e), l = Cn(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = rr(l);
    if (Ct(), r(), (i || e.sp) && !hn(e) && ai(e), i) {
      if (l.then($o, $o), t)
        return l.then((a) => {
          Ao(e, a);
        }).catch((a) => {
          ss(a, e, 0);
        });
      e.asyncDep = l;
    } else
      Ao(e, l);
  } else
    Gr(e);
}
function Ao(e, t, n) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = Ir(t)), Gr(e);
}
function Gr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Bt);
}
const Qi = {
  get(e, t) {
    return $e(e, "get", ""), e[t];
  }
};
function Yi(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Qi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ls(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ir(Kl(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in pn)
        return pn[n](e);
    },
    has(t, n) {
      return n in t || n in pn;
    }
  })) : e.proxy;
}
function Zi(e) {
  return le(e) && "__vccOpts" in e;
}
const yt = (e, t) => Ql(e, t, bn), ea = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Fs;
const Oo = typeof window < "u" && window.trustedTypes;
if (Oo)
  try {
    Fs = /* @__PURE__ */ Oo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Qr = Fs ? (e) => Fs.createHTML(e) : (e) => e, ta = "http://www.w3.org/2000/svg", na = "http://www.w3.org/1998/Math/MathML", ut = typeof document < "u" ? document : null, Ro = ut && /* @__PURE__ */ ut.createElement("template"), sa = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? ut.createElementNS(ta, e) : t === "mathml" ? ut.createElementNS(na, e) : n ? ut.createElement(e, { is: n }) : ut.createElement(e);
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
      Ro.innerHTML = Qr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Ro.content;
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
}, oa = Symbol("_vtc");
function ra(e, t, n) {
  const s = e[oa];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Jn = Symbol("_vod"), Yr = Symbol("_vsh"), la = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Jn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : an(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), an(e, !0), s.enter(e)) : s.leave(e, () => {
      an(e, !1);
    }) : an(e, t));
  },
  beforeUnmount(e, { value: t }) {
    an(e, t);
  }
};
function an(e, t) {
  e.style.display = t ? e[Jn] : "none", e[Yr] = !t;
}
const ia = Symbol(""), aa = /(?:^|;)\s*display\s*:/;
function ca(e, t, n) {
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
      const l = s[ia];
      l && (n += ";" + l), s.cssText = n, r = aa.test(n);
    }
  } else t && e.removeAttribute("style");
  Jn in e && (e[Jn] = r ? s.display : "", e[Yr] && (s.display = "none"));
}
const Fo = /\s*!important$/;
function jn(e, t, n) {
  if (G(n))
    n.forEach((s) => jn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = ua(e, t);
    Fo.test(n) ? e.setProperty(
      Tt(s),
      n.replace(Fo, ""),
      "important"
    ) : e[s] = n;
  }
}
const No = ["Webkit", "Moz", "ms"], xs = {};
function ua(e, t) {
  const n = xs[t];
  if (n)
    return n;
  let s = xt(t);
  if (s !== "filter" && s in e)
    return xs[t] = s;
  s = ar(s);
  for (let o = 0; o < No.length; o++) {
    const r = No[o] + s;
    if (r in e)
      return xs[t] = r;
  }
  return t;
}
const Lo = "http://www.w3.org/1999/xlink";
function Do(e, t, n, s, o, r = Sl(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Lo, t.slice(6, t.length)) : e.setAttributeNS(Lo, t, n) : n == null || r && !ur(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : It(n) ? String(n) : n
  );
}
function Bo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Qr(n) : n);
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
    i === "boolean" ? n = ur(n) : n == null && i === "string" ? (n = "", l = !0) : i === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(o || t);
}
function Jt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function fa(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Po = Symbol("_vei");
function da(e, t, n, s, o = null) {
  const r = e[Po] || (e[Po] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [i, a] = ha(t);
    if (s) {
      const d = r[t] = ga(
        s,
        o
      );
      Jt(e, i, d, a);
    } else l && (fa(e, i, l, a), r[t] = void 0);
  }
}
const jo = /(?:Once|Passive|Capture)$/;
function ha(e) {
  let t;
  if (jo.test(e)) {
    t = {};
    let s;
    for (; s = e.match(jo); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Tt(e.slice(2)), t];
}
let Ss = 0;
const pa = /* @__PURE__ */ Promise.resolve(), ma = () => Ss || (pa.then(() => Ss = 0), Ss = Date.now());
function ga(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    pt(
      va(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = ma(), n;
}
function va(e, t) {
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
const Vo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ya = (e, t, n, s, o, r) => {
  const l = o === "svg";
  t === "class" ? ra(e, s, l) : t === "style" ? ca(e, n, s) : Yn(t) ? Hs(t) || da(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : _a(e, t, s, l)) ? (Bo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Do(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !be(s)) ? Bo(e, xt(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Do(e, t, s, l));
};
function _a(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Vo(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Vo(t) && be(n) ? !1 : t in e;
}
const qo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (n) => Dn(t, n) : t;
};
function ba(e) {
  e.target.composing = !0;
}
function Ho(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Cs = Symbol("_assign");
function Uo(e, t, n) {
  return t && (e = e.trim()), n && (e = Ks(e)), e;
}
const ks = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[Cs] = qo(o);
    const r = s || o.props && o.props.type === "number";
    Jt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[Cs](Uo(e.value, n, r));
    }), (n || r) && Jt(e, "change", () => {
      e.value = Uo(e.value, n, r);
    }), t || (Jt(e, "compositionstart", ba), Jt(e, "compositionend", Ho), Jt(e, "change", Ho));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, l) {
    if (e[Cs] = qo(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Ks(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, wa = ["ctrl", "shift", "alt", "meta"], xa = {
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
  exact: (e, t) => wa.some((n) => e[`${n}Key`] && !t.includes(n))
}, Nt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = xa[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, Sa = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ko = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const r = Tt(o.key);
    if (t.some(
      (l) => l === r || Sa[l] === r
    ))
      return e(o);
  });
}, Ca = /* @__PURE__ */ rt({ patchProp: ya }, sa);
let Wo;
function ka() {
  return Wo || (Wo = Ci(Ca));
}
const Ma = (...e) => {
  const t = ka().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = Ia(s);
    if (!o) return;
    const r = t._component;
    !le(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = n(o, !1, Ea(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function Ea(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ia(e) {
  return be(e) ? document.querySelector(e) : e;
}
const Ta = 4e3, Ns = /* @__PURE__ */ new Map(), Gn = /* @__PURE__ */ new Map();
let wn = null;
function Ls(e) {
  wn !== e && Gn.clear(), wn = e;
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
], Zr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, el = /* @__PURE__ */ new Set([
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
    if (!Zr.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function $a(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    Zr.test(o) || n++, s = e.indexOf(t, s + t.length);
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
        el.has(l) || o.add(l);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Vn = is.length, Bs = 68, Aa = Vn + Bs;
function Xo(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function tl(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function nl(e, t, n) {
  if (e.size >= Ta) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function Ps(e) {
  const t = e.toLowerCase(), n = Ns.get(t);
  if (n) return n;
  const s = new Float32Array(Aa);
  for (let i = 0; i < Vn; i++) {
    const a = is[i];
    let d = 0;
    for (const u of a)
      ht(t, u) && (d += 1);
    d > 0 && (s[i] = 1.6 * (1 + Math.log1p(d)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (el.has(a)) continue;
    const d = Xo(a), u = Vn + d % Bs, p = d & 1 ? -1 : 1;
    s[u] += p * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const a = Xo(i), d = Vn + a % Bs, u = a & 1 ? -1 : 1;
    s[d] += u * 0.9;
  }
  const l = tl(s);
  return nl(Ns, t, l), l;
}
async function zo(e) {
  const t = Gn.get(e);
  if (t) return t;
  if (!wn) return Ps(e);
  const n = await wn.embed(e), s = tl(n instanceof Float32Array ? n : new Float32Array(n));
  return nl(Gn, e, s), s;
}
function sl(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function ol(e) {
  return e.map((t) => {
    const n = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), s = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: r };
  });
}
function Oa(e, t, n, s) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const a = t.reduce((d, u) => {
      if (r.includes(u)) return d + 4;
      if (l.includes(u)) return d + 2;
      if (i.includes(u)) return d + 1;
      if (s === "synonym") {
        const p = n.get(u) ?? [];
        if (p.some((_) => ht(r, _))) return d + 2.5;
        if (p.some((_) => ht(l, _))) return d + 1.2;
        if (p.some((_) => ht(i, _))) return d + 0.5;
      }
      return d;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function rl(e, t, n) {
  const s = e.length, o = e.reduce((a, d) => a + d.len, 0) / s, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let d = 0;
    const u = n.get(a) ?? [];
    for (const p of e)
      (p.original.includes(a) || p.image.includes(a) || p.generated.includes(a) || u.some((_) => ht(p.original, _) || ht(p.image, _))) && d++;
    i.set(a, d);
  }
  return e.map((a) => {
    let d = 0;
    const u = 1 - l + l * (a.len / o);
    for (const p of t) {
      const _ = i.get(p) ?? 0, w = Math.log(1 + (s - _ + 0.5) / (_ + 0.5)), L = a.original.includes(p) ? Math.max(1, $a(a.original, p)) : 0, R = a.image.includes(p) ? 1 : 0, W = a.generated.includes(p) ? 1 : 0;
      let B = L * 4 + R * 1.8 + W * 0.8;
      if (L === 0) {
        const q = n.get(p) ?? [];
        let H = 0, N = 0, K = 0;
        for (const Q of q)
          ht(a.original, Q) ? H++ : ht(a.image, Q) ? N++ : ht(a.generated, Q) && K++;
        B += Math.min(2, H) * 2.4 + Math.min(1, N) * 1.1 + Math.min(1, K) * 0.4;
      }
      B > 0 && (d += w * (B * (r + 1) / (B + r * u)));
    }
    return d;
  });
}
function ll(e, t, n, s) {
  const o = e.filter(
    (u) => u.bm25Score > 0 || u.semanticScore >= t
  );
  if (!o.length) return [];
  const r = 60, l = [...o].sort((u, p) => p.bm25Score - u.bm25Score || p.semanticScore - u.semanticScore), i = [...o].sort((u, p) => p.semanticScore - u.semanticScore || p.bm25Score - u.bm25Score), a = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  return l.forEach((u, p) => a.set(u.memory.id, p + 1)), i.forEach((u, p) => d.set(u.memory.id, p + 1)), o.map((u) => {
    const p = a.get(u.memory.id) ?? o.length, _ = d.get(u.memory.id) ?? o.length, w = u.bm25Score > 0 ? n / (r + p) : 0, L = u.semanticScore > 0.08 ? s / (r + _) : 0, R = w + L + u.bm25Score * 5e-4 + Math.max(0, u.semanticScore) * 1e-3;
    return {
      memory: u.memory,
      score: R,
      bm25Score: u.bm25Score,
      semanticScore: u.semanticScore
    };
  }).sort((u, p) => p.score - u.score || p.memory.date.localeCompare(u.memory.date));
}
function Ra(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = lo(t);
  if (!s.length || !e.length) return [];
  const r = ol(e);
  if (n === "keyword" || n === "synonym")
    return Oa(r, s, o, n);
  const l = rl(r, s, o), i = Ps(s.join(" ")), a = r.map((d, u) => {
    const p = d.original || d.image || d.generated, _ = sl(i, Ps(p));
    return { memory: d.memory, bm25Score: l[u], semanticScore: _ };
  });
  return ll(a, 0.22, 0.68, 0.32);
}
async function Fa(e, t, n = "hybrid") {
  if (!wn || n !== "hybrid")
    return Ra(e, t, n);
  const { exact: s, expanded: o } = lo(t);
  if (!s.length || !e.length) return [];
  const r = ol(e), l = rl(r, s, o), i = await zo(s.join(" ")), a = await Promise.all(
    r.map((u) => zo(u.original || u.image || u.generated))
  ), d = r.map((u, p) => ({
    memory: u.memory,
    bm25Score: l[p],
    semanticScore: sl(i, a[p])
  }));
  return ll(d, 0.25, 0.5, 0.5);
}
const Jo = /* @__PURE__ */ new WeakMap();
function Na(e) {
  const t = Jo.get(e);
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
  return Jo.set(e, n), n;
}
function La(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = is.find((l) => l.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, r = t.get(o) ?? { exact: [], aliases: s ?? [] };
    r.exact.push(n), t.set(o, r);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function Go(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const r = o + s.length;
      if (!n.some((l) => o < l.end && l.start < r))
        return n.push({ start: o, end: r }), !0;
    }
  return !1;
}
function Qo(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    Go(e.folded, o.exact, n) ? s++ : Go(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function Da(e, t, n, s, o) {
  if (o <= 3) return null;
  const r = La(s);
  if (r.length < 2) return null;
  const l = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, l + 1).map((_) => _.id)), a = Na(e), d = n[l];
  let u = 0;
  if (d)
    for (const _ of a.get(d.id) ?? [])
      u = Math.max(u, Qo(_, r));
  let p = null;
  for (const _ of t)
    if (!i.has(_.id))
      for (const w of a.get(_.id) ?? []) {
        const L = Qo(w, r);
        L > u && (u = L, p = { memory: _, fragment: w });
      }
  return p ? {
    slot: l,
    memory: p.memory,
    excerpt: p.fragment.source.text.slice(p.fragment.start, p.fragment.end).trim().slice(0, 500)
  } : null;
}
function io(e) {
  var a, d, u, p, _, w, L, R, W, B, q, H, N;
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
    const Q = [K.note, (d = K.answers) == null ? void 0 : d.whoTook, (u = K.answers) == null ? void 0 : u.whoElse, (p = K.answers) == null ? void 0 : p.vivid].filter((He) => He == null ? void 0 : He.trim());
    if (!Q.length) continue;
    const ge = ((_ = K.speaker) == null ? void 0 : _.trim().slice(0, 20)) || "家人", de = /^\d{4}-\d{2}-\d{2}$/.test(K.recordedAt ?? "") ? K.recordedAt : r, pe = `oral:${ge}:${de}`, ve = (l.get(pe) ?? 0) + 1;
    l.set(pe, ve), n(ve === 1 ? pe : `${pe}:${ve}`, Q.join(`
`), "user"), i || (i = Q[0] ?? "");
  }
  return r !== "日期未知" && n("record_date", r, "metadata"), n("image_scene", (w = e.facts) == null ? void 0 : w.scene, "image_model"), n("image_light", (L = e.facts) == null ? void 0 : L.light, "image_model"), n("image_subjects", (W = (R = e.facts) == null ? void 0 : R.subjects) == null ? void 0 : W.join("、"), "image_model"), n("image_text", (q = (B = e.facts) == null ? void 0 : B.text_spans) == null ? void 0 : q.join(`
`), "image_model"), {
    id: e.id,
    date: r,
    title: (i || e.note || ((N = (H = e.chat) == null ? void 0 : H.find((K) => K.role === "me")) == null ? void 0 : N.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function Ba(e, t, n, s, o, r) {
  const { exact: l, expanded: i } = lo(s.terms), a = Math.min(12, Math.max(1, s.limit)), d = r && o === "hybrid" ? Da(e, t, n, l, a) : null;
  let u = n.slice(0, a);
  d && (u = n.filter((w) => w.id !== d.memory.id), u.splice(d.slot, 0, d.memory), u = u.slice(0, Math.min(a, Math.max(n.length, d.slot + 1))));
  const p = [...l, ...[...i.values()].flat()], _ = (w) => {
    const L = w.sources.filter((H) => H.origin === "user").map((H) => H.text).join(`
`);
    if (L.length <= 500) return L;
    const R = L.toLowerCase();
    let W = -1;
    for (const H of p) {
      const N = R.indexOf(H);
      N !== -1 && (W === -1 || N < W) && (W = N);
    }
    if (W <= 200) return L.slice(0, 500);
    const B = Math.max(0, W - 160), q = Math.min(L.length, B + 496);
    return `${B > 0 ? "…" : ""}${L.slice(B, q)}${q < L.length ? "…" : ""}`;
  };
  return {
    matches: u.map((w) => ({
      id: w.id,
      title: w.title,
      date: w.date,
      excerpt: w.id === (d == null ? void 0 : d.memory.id) ? d.excerpt : _(w)
    })),
    total: n.length + (d && !n.some((w) => w.id === d.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function Yo(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await Fa(o, t.terms, n)).map(({ memory: l }) => l);
  return Ba(e, o, r, t, n, s);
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
const Nn = "Xenova/bge-small-zh-v1.5", Zo = "/vendor/transformers/transformers.min.js", Pa = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Ln = null, qn = 0;
function ja() {
  qn += 1;
}
async function il(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function Va() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await il(Zo) ? { mod: await import(
    /* @vite-ignore */
    Zo
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    Pa
  ), localVendor: !1 };
}
async function qa(e) {
  var _;
  if (Ln)
    return Ls(Ln), Ds(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Ln;
  const t = ++qn, n = () => {
    if (t !== qn)
      throw new DOMException("已取消加载 ONNX 语义模型", "AbortError");
  };
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: s, localVendor: o } = await Va();
  n();
  const r = s.env, l = s.pipeline;
  if (typeof l != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const i = await il(`/models/${Nn}/config.json`);
  if (r) {
    if (o && r.backends && typeof r.backends == "object") {
      const w = r.backends;
      (_ = w.onnx) != null && _.wasm && (w.onnx.wasm.wasmPaths = "/vendor/transformers/", typeof crossOriginIsolated < "u" && !crossOriginIsolated && (w.onnx.wasm.numThreads = 1), w.onnx.wasm.proxy = !1);
    }
    i ? (r.allowLocalModels = !0, r.localModelPath = "/models/", r.allowRemoteModels = !1) : (r.allowLocalModels = !1, r.allowRemoteModels = !0, r.remoteHost = "https://hf-mirror.com/");
  }
  n();
  const a = /* @__PURE__ */ new Map();
  let d = 8;
  const u = await l("feature-extraction", Nn, {
    dtype: "q8",
    progress_callback: (w) => {
      if (t === qn && typeof (w == null ? void 0 : w.progress) == "number" && Number.isFinite(w.progress)) {
        const L = w.file || Nn, R = Math.max(0, Math.min(100, w.progress));
        a.set(L, Math.max(a.get(L) ?? 0, R));
        let W = 0, B = 0, q = 0;
        for (const [Q, ge] of a.entries())
          /\.onnx$/i.test(Q) ? W = Math.max(W, ge) : (B += ge, q += 1);
        const H = q > 0 ? B / q : 0, N = Math.round(8 + H * 0.14 + W * 0.76), K = Math.max(d, Math.min(98, N));
        d = K, e == null || e(K, `正在加载端侧语义模型 ${K}%（${w.file || Nn}）`);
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
function Ha() {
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
function Ua(e) {
  as = !!e, cs = [], xn();
}
function er(e, t = 2166136261) {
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
  return `${er(n, 2166136261)}${er(`${n.length}:${n}`, 2654435769)}`;
}
function Ka(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : io(t));
}
function al(e, t) {
  const s = (e.demo ? js() : Ka(t)).find((l) => l.id === e.memoryId);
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
function xn() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function Sn() {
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
  const t = Sn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  if (as)
    return cs = n, xn(), n;
  try {
    window.localStorage.setItem(ao, JSON.stringify(n));
  } catch {
  }
  return xn(), n;
}
function cl(e) {
  const t = Sn().filter((n) => n.id !== e);
  if (as)
    return cs = t, xn(), t;
  try {
    window.localStorage.setItem(ao, JSON.stringify(t));
  } catch {
  }
  return xn(), t;
}
function Wa(e) {
  window.LuminaRecallCards = {
    list: Sn,
    save: Vs,
    remove: cl,
    setEphemeral: Ua,
    computeMemoryFingerprint: Qn,
    checkFreshness: al,
    openInRecall: (t) => {
      const n = typeof t == "string" ? Sn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const Xa = { class: "er-intro" }, za = { class: "er-intro-actions" }, Ja = ["disabled", "aria-pressed"], Ga = ["aria-pressed"], Qa = ["disabled"], Ya = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, Za = {
  key: 1,
  class: "er-demo",
  role: "note"
}, ec = { class: "er-query-head" }, tc = ["disabled"], nc = ["disabled"], sc = { class: "er-search-bar" }, oc = { class: "er-search-btns" }, rc = ["disabled"], lc = ["disabled"], ic = { id: "er-data-note" }, ac = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, cc = ["disabled", "title", "onClick"], uc = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, fc = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, dc = { class: "er-hint" }, hc = { key: 0 }, pc = ["open"], mc = ["datetime"], gc = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, vc = { class: "er-thinking-head" }, yc = { class: "er-thinking-time" }, _c = { class: "er-thinking-steps" }, bc = { class: "er-step-body" }, wc = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, xc = { class: "er-bcard" }, Sc = { class: "er-bcard" }, Cc = { class: "er-bcard er-bcard--ok" }, kc = { class: "er-bcard" }, Mc = { key: 0 }, Ec = { key: 1 }, Ic = {
  key: 4,
  class: "er-error",
  role: "alert"
}, Tc = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, $c = {
  key: 6,
  class: "er-verdict"
}, Ac = ["aria-expanded"], Oc = {
  key: 7,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Rc = {
  key: 0,
  class: "er-compare-pickers"
}, Fc = ["for"], Nc = ["id", "value", "onChange"], Lc = ["value", "disabled"], Dc = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Bc = ["aria-pressed", "onClick"], Pc = { class: "er-compare-meta" }, jc = { class: "er-date" }, Vc = ["data-status"], qc = ["onClick"], Hc = ["data-status"], Uc = ["onClick"], Kc = {
  key: 0,
  class: "er-hint"
}, Wc = ["aria-label", "onClick"], Xc = {
  key: 8,
  class: "er-grid"
}, zc = { class: "er-panel er-clues" }, Jc = ["aria-pressed", "onClick"], Gc = {
  key: 0,
  class: "er-corrections"
}, Qc = { class: "er-panel er-candidates" }, Yc = {
  key: 0,
  class: "er-hint"
}, Zc = ["aria-pressed", "onClick"], eu = { class: "er-date" }, tu = { class: "er-hint" }, nu = ["data-status"], su = { class: "er-date" }, ou = ["data-status"], ru = {
  key: 0,
  class: "er-hint"
}, lu = {
  key: 1,
  class: "er-hint"
}, iu = ["onClick"], au = ["onClick"], cu = ["onClick"], uu = { key: 0 }, fu = {
  key: 0,
  class: "er-quote-hl"
}, du = { key: 0 }, hu = {
  key: 1,
  class: "er-hint"
}, pu = { class: "er-save-card-box" }, mu = { class: "er-search-row" }, gu = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, vu = {
  key: 1,
  class: "er-hint"
}, yu = {
  key: 9,
  class: "er-refine"
}, _u = { class: "er-options" }, bu = ["disabled", "onClick"], wu = { class: "er-search-row" }, xu = ["disabled"], Su = ["disabled"], Cu = ["disabled"], ku = {
  key: 10,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, Mu = { class: "er-saved-head" }, Eu = {
  key: 0,
  class: "er-reverify-note",
  role: "status"
}, Iu = { class: "er-saved-grid" }, Tu = ["data-freshness"], $u = { class: "er-saved-top" }, Au = { class: "er-date" }, Ou = ["data-state"], Ru = { class: "er-saved-query" }, Fu = {
  key: 0,
  class: "er-saved-note"
}, Nu = { class: "er-saved-actions" }, Lu = ["onClick"], Du = ["disabled", "onClick"], Bu = ["onClick"], Pu = ["onClick"], ju = ["onClick"], Vu = {
  key: 11,
  class: "er-trace"
}, qu = {
  key: 12,
  class: "er-hint"
}, Hu = /* @__PURE__ */ ii({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = z(""), s = z(""), o = z([]), r = z(""), l = z(!1), i = z("说说你记得的片段，线索记不准也没关系。"), a = z(""), d = z(!1), u = z(!1), p = z(typeof navigator > "u" ? !0 : navigator.onLine), _ = z(!1), w = z(null), L = z(null), R = z(null), W = z([]), B = z(""), q = z(""), H = z(null), N = z(null), K = z(null), Q = z([]), ge = z(null), de = /* @__PURE__ */ new Set(), pe = z(!1), ve = z(!1), He = z(0), Je = z(""), jt = z(0), lt = z([]), we = z({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), mt = z([]), gt = z({}), vt = z(""), Vt = z(""), qt = z(null), et = z(null), xe = z({ state: "idle", id: "" }), $t = z("");
    let Pe = 0;
    function Ht(v, { accepted: f = 0, rejected: O = 0, actions: P, message: m } = {}) {
      var Ge, at;
      const { localScanned: C, localMatched: V, cloudPayloadBytes: ie, engine: Z } = we.value, oe = (Ge = lt.value.find((Wt) => Wt.key === "search")) == null ? void 0 : Ge.state, Ke = v === "think" ? "running" : "done";
      (at = window.LuminaCompanion) == null || at.setState(v, {
        message: m,
        quoteCount: f,
        actions: P,
        traceSummary: { scanned: C, hit: V, sentBytes: ie, accepted: f, rejected: O },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: d.value ? "合成案例 · " + C + " 条" : C + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: oe === "pending" ? v === "think" ? "等待检索请求" : "本次未执行" : Z + " · 命中 " + V + " 条", status: oe === "done" ? "done" : oe === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: ie + " 字节 · 0 原图 / 0 音频", status: Ke },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + f + " 条 / 拦截 " + O + " 条", status: O ? "blocked" : Ke }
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
    function Fe(v, f, O) {
      const P = lt.value.find((m) => m.key === v);
      P && (P.state = f, O !== void 0 && (P.detail = O));
    }
    const Ee = yt(() => W.value.find((v) => v.id === B.value)), Ne = yt(() => {
      var v;
      return (((v = R.value) == null ? void 0 : v.candidates) ?? []).map((f) => ({ ...f, memory: W.value.find((O) => O.id === f.memoryId) })).filter((f) => f.memory);
    }), us = yt(() => {
      var v;
      return Ne.value.length >= 2 && !!((v = R.value) != null && v.clues.length);
    }), c = yt(() => {
      var v;
      return ((v = H.value) == null ? void 0 : v.map((f) => W.value.find((O) => O.id === f)).filter((f) => !!f)) ?? [];
    }), h = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function y(v) {
      const f = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(v);
      return f ? `${f[1]} · ${f[2]}${f[3] ? ` · 第 ${f[3]} 段` : ""}${f[4] ? ` · 片段 ${Number(f[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[v] ?? (v.startsWith("oral_story_") ? "家庭口述原话" : v.startsWith("user_turn_") ? "用户对话原话" : v);
    }
    const k = yt(() => {
      const v = R.value;
      return v ? v.status === "matched" ? "一条记录与当前线索吻合" : v.status === "uncertain" ? v.candidates.some((O) => v.clues.some((P) => b(O.memoryId, P.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function b(v, f) {
      var m;
      const O = ((m = R.value) == null ? void 0 : m.comparisons.filter((C) => C.sourceField && C.memoryId === v && C.clueId === f)) ?? [], P = (C) => {
        var V;
        return (V = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(C ?? "")) == null ? void 0 : V[1];
      };
      return O.some((C) => C.status === "supported" && P(C.sourceField) && O.some((V) => V.status === "conflict" && P(V.sourceField) && P(C.sourceField) !== P(V.sourceField)));
    }
    const x = yt(() => {
      var v;
      return (((v = R.value) == null ? void 0 : v.comparisons) ?? []).filter((f) => f.memoryId === B.value && (!q.value || f.clueId === q.value));
    }), A = z(null), $ = yt(() => d.value ? [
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
    ]), I = yt(() => !!(R.value && !pe.value && !ve.value && !l.value && (Ne.value.length === 0 || Ne.value.every((v) => v.supported === 0))));
    function S(v) {
      const f = v ?? (typeof document < "u" ? document.getElementById("er-query") : null);
      f && (f.style.height = "auto", f.style.height = `${Math.min(136, Math.max(46, f.scrollHeight || 46))}px`);
    }
    function j(v) {
      l.value || _.value || (v.switchDemo && !d.value && on(!0), n.value = v.text, a.value = "", Dt(() => {
        const f = document.getElementById("er-query");
        S(f), f == null || f.focus();
      }), p.value ? Ot(!1) : D());
    }
    function F() {
      l.value || _.value || on(!0);
    }
    async function D() {
      var f, O, P, m, C;
      if (l.value || _.value) return;
      const v = n.value.trim();
      if (!v) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (f = window.LuminaCompanion) == null || f.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), _.value = !0, a.value = "", i.value = "", R.value = null, Q.value = [], w.value = null;
      try {
        const V = d.value ? js() : await Fn.list(), ie = [{ id: "scan", label: d.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: V.length + " 条 · 0 字节上传", status: "done" }], Z = V.map((We) => ({
          ...We,
          sources: We.sources.filter((In) => In.origin === "user"),
          generated: ""
        })).filter((We) => We.sources.length);
        if (!Z.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", (O = window.LuminaCompanion) == null || O.setState("calm", { message: i.value, steps: ie });
          return;
        }
        const { matches: oe, searched: Ke, total: Ge } = await Yo(Z, { terms: [v], limit: 5 }), at = new Map(Z.map((We) => [We.id, We]));
        w.value = { query: v, memories: oe.map(({ id: We }) => at.get(We)) }, i.value = `已在本机查找 ${Ke} 条原文。`, (P = window.LuminaCompanion) == null || P.setState("calm", {
          message: "本机查找完成，命中 " + Ge + " 条记录。",
          steps: [...ie, { id: "search", label: "端侧混合检索", detail: "命中 " + Ge + " 条", status: "done" }]
        }), await Dt();
        const Wt = window.matchMedia("(max-width: 720px)").matches;
        (m = L.value) == null || m.focus({ preventScroll: !Wt });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (C = window.LuminaCompanion) == null || C.setState("calm", { message: a.value }), i.value = "";
      } finally {
        _.value = !1;
      }
    }
    function U(v, f) {
      const O = A.value;
      if (!O || O.memoryId !== B.value || O.field !== f || !O.quote)
        return [{ text: v, hit: !1 }];
      const P = v.indexOf(O.quote);
      if (P === -1) return [{ text: v, hit: !1 }];
      const m = [];
      P > 0 && m.push({ text: v.slice(0, P), hit: !1 }), m.push({ text: v.slice(P, P + O.quote.length), hit: !0 });
      const C = P + O.quote.length;
      return C < v.length && m.push({ text: v.slice(C), hit: !1 }), m;
    }
    async function X(v, f, O) {
      var m, C, V;
      Kt(v), A.value = { memoryId: v, field: f, quote: O }, await Dt(), K.value && (K.value.open = !0), await Dt();
      const P = (m = N.value) == null ? void 0 : m.querySelector(".er-quote-hl");
      P && typeof P.scrollIntoView == "function" ? P.scrollIntoView({ behavior: "smooth", block: "center" }) : ((C = N.value) == null || C.focus(), (V = N.value) == null || V.scrollIntoView({ block: "start" }));
    }
    async function se() {
      l.value || ve.value || (pe.value || await Se(), pe.value && n.value.trim() && Ot(!!o.value.length));
    }
    function ee() {
      ve.value && (ja(), ve.value = !1, pe.value = !1, He.value = 0, Je.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。");
    }
    async function Se() {
      if (!(l.value || ve.value)) {
        if (pe.value) {
          Ha(), pe.value = !1, He.value = 0, Je.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        ve.value = !0, He.value = 5, Je.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await qa((v, f) => {
            ve.value && (He.value = v, Je.value = f);
          }), pe.value = !0;
        } catch (v) {
          pe.value = !1, v instanceof DOMException && v.name === "AbortError" ? Je.value.includes("已取消") || (Je.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。") : Je.value = `${v instanceof Error ? v.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          ve.value = !1;
        }
      }
    }
    async function Ce(v, f, O) {
      var Z;
      const P = JSON.stringify(f), m = new TextEncoder().encode(P).length;
      if (m > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const C = new AbortController(), V = () => C.abort();
      O.addEventListener("abort", V, { once: !0 }), O.aborted && C.abort();
      const ie = window.setTimeout(() => C.abort(), 1e5);
      try {
        if (C.signal.aborted) throw new DOMException("Aborted", "AbortError");
        we.value.cloudPayloadBytes += m, Ht("think");
        const oe = await fetch(`/api/recall/${v}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: P, signal: C.signal }), Ke = await oe.json();
        if (!oe.ok) throw new Error(((Z = Ke.error) == null ? void 0 : Z.message) || `请求失败（${oe.status}）`);
        return Ke;
      } finally {
        clearTimeout(ie), O.removeEventListener("abort", V);
      }
    }
    function je() {
      var f, O;
      const v = l.value;
      Pe++, (f = ge.value) == null || f.abort(), ge.value = null, l.value = !1, i.value = "已停止。可以调整线索后重新查找。", v && ((O = window.LuminaCompanion) == null || O.setState("calm", { message: i.value }));
    }
    function ke(v, f) {
      var O;
      return (O = R.value) == null ? void 0 : O.comparisons.find((P) => !P.sourceField && P.memoryId === v && P.clueId === f);
    }
    function it(v, f) {
      var O;
      return b(v, f) ? "讲述相反" : h[((O = ke(v, f)) == null ? void 0 : O.status) ?? "unknown"];
    }
    function Kt(v) {
      B.value !== v && (A.value = null), B.value = v;
    }
    function Ie(v) {
      q.value = q.value === v ? "" : v;
    }
    function Ue() {
      if (H.value) {
        H.value = null;
        return;
      }
      const [v, f] = Ne.value;
      v && f && (H.value = [v.memoryId, f.memoryId]);
    }
    function kn(v, f) {
      if (!H.value) return;
      const O = f.target.value;
      O !== H.value[1 - v] && (H.value[v] = O);
    }
    async function Mn(v) {
      var f, O;
      Kt(v), q.value = "", await Dt(), K.value && (K.value.open = !0), (f = N.value) == null || f.focus(), (O = N.value) == null || O.scrollIntoView({ block: "start" });
    }
    function co() {
      const v = window.LuminaVoice;
      if (!v) return;
      const f = document.getElementById("erVoiceBtn"), O = document.getElementById("er-query"), P = document.getElementById("erVoiceStatus");
      f && O && v.bind({ button: f, target: O, statusEl: P, defaultLabel: "语音说线索" });
      const m = document.getElementById("erRefineVoiceBtn"), C = document.getElementById("er-correction"), V = document.getElementById("erRefineVoiceStatus");
      m && C && v.bind({ button: m, target: C, statusEl: V, defaultLabel: "语音纠正" });
    }
    async function nn() {
      const v = Sn();
      mt.value = v;
      let f = [];
      try {
        f = await Fn.list();
      } catch {
        f = [];
      }
      !f.length && !d.value && W.value.length && (f = W.value);
      const O = {};
      for (const P of v)
        O[P.id] = al(P, f);
      gt.value = O;
    }
    function ul() {
      const v = Ee.value, f = R.value;
      if (!v || !f) return;
      const P = f.comparisons.filter((C) => C.memoryId === v.id).flatMap((C) => {
        var ie;
        const V = ((ie = f.clues.find((Z) => Z.id === C.clueId)) == null ? void 0 : ie.text) ?? "";
        return C.sources.length ? C.sources.map((Z) => ({
          clue: V,
          field: Z.field,
          quote: Z.quote,
          status: C.status
        })) : C.status === "unknown" ? [] : [{ clue: V, field: "user_note", quote: "", status: C.status }];
      }), m = {
        id: `rc_${v.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || n.value.trim(),
        corrections: [...o.value],
        demo: d.value,
        memoryId: v.id,
        memoryDate: v.date,
        memoryTitle: v.title,
        fingerprint: Qn(v),
        verdictStatus: f.status,
        resolutionNote: vt.value.trim(),
        quotes: P
      };
      Vs(m), qt.value = m, vt.value = "", Vt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", nn();
    }
    function uo(v) {
      var f, O;
      (O = (f = window.LuminaPostcard) == null ? void 0 : f.openForRecallCard) == null || O.call(f, v);
    }
    function fs(v) {
      var f, O;
      l.value || (d.value !== v.demo && on(v.demo), et.value = v.id, $t.value = "", n.value = v.query, o.value = [...v.corrections], (O = (f = document.getElementById("er-query")) == null ? void 0 : f.scrollIntoView) == null || O.call(f, { behavior: "smooth", block: "center" }), Ot(!0));
    }
    function fl(v) {
      var O;
      if (v.demo) {
        fs(v);
        return;
      }
      const f = window.LuminaUI;
      (O = f == null ? void 0 : f.openDetail) == null || O.call(f, v.memoryId);
    }
    function fo(v, f) {
      var m;
      const O = f.trim();
      if (!O) return;
      const P = window.LuminaTts;
      (m = P == null ? void 0 : P.speak) == null || m.call(P, { id: v, text: O, scene: "recall", forceOffline: !p.value });
    }
    function ho(v, f = "听原文") {
      return xe.value.id !== v || xe.value.state === "idle" ? f : xe.value.state === "loading" ? "合成中…" : "停止朗读";
    }
    const po = (v) => {
      const f = v == null ? void 0 : v.detail;
      f && (xe.value = {
        state: f.state ?? "idle",
        id: f.id ?? ""
      });
    };
    function dl(v) {
      cl(v), nn();
    }
    const En = () => {
      nn();
    }, sn = () => {
      p.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    fi(() => {
      var v;
      co(), sn(), (v = document.getElementById("openRecallDemo")) == null || v.addEventListener("click", F), Wa(fs), nn(), window.addEventListener("online", sn), window.addEventListener("offline", sn), window.addEventListener("lumina:records-changed", En), window.addEventListener("lumina:recall-cards-changed", En), window.addEventListener("lumina:tts-state", po);
    }), di(() => {
      var v;
      (v = document.getElementById("openRecallDemo")) == null || v.removeEventListener("click", F), window.removeEventListener("online", sn), window.removeEventListener("offline", sn), window.removeEventListener("lumina:records-changed", En), window.removeEventListener("lumina:recall-cards-changed", En), window.removeEventListener("lumina:tts-state", po);
    }), $i(R, async () => {
      await Dt(), co();
    });
    async function Ot(v = !1) {
      var oe, Ke, Ge, at, Wt, We, In, go;
      if (l.value || _.value) return;
      (Ke = (oe = window.LuminaVoice) == null ? void 0 : oe.stopAll) == null || Ke.call(oe);
      const f = n.value.trim();
      if (!f) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      v || (o.value = []), w.value = null, l.value = !0;
      const O = ++Pe;
      (Ge = window.LuminaCompanion) == null || Ge.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let P;
      try {
        P = d.value ? js() : await Fn.list();
      } catch {
        if (O !== Pe) return;
        l.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (at = window.LuminaCompanion) == null || at.setState("calm", { message: a.value });
        return;
      }
      if (O !== Pe) return;
      if (!P.length) {
        l.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (Wt = window.LuminaCompanion) == null || Wt.setState("calm", { message: a.value });
        return;
      }
      W.value = P, l.value = !0, a.value = "", R.value = null, Q.value = [], B.value = "", q.value = "", A.value = null, de.clear(), H.value = null, Vt.value = "", we.value = {
        localScanned: P.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: pe.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = f, Ut(), Fe("parse", "active", "正在拆解人物/地点/时间线索"), jt.value = 0;
      const m = new AbortController();
      ge.value = m;
      const C = /* @__PURE__ */ new Date(), V = `${C.getFullYear()}-${String(C.getMonth() + 1).padStart(2, "0")}-${String(C.getDate()).padStart(2, "0")}`, ie = performance.now(), Z = window.setInterval(() => {
        O === Pe && (jt.value = Math.round(performance.now() - ie));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let he = await Ce("start", { query: f, corrections: o.value, today: V }, m.signal);
        Fe("parse", "done", "线索条件已拆解");
        for (let te = 0; he.phase === "tools"; te++) {
          if (te >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const ae = await Promise.all((he.calls ?? []).map(async (ue) => {
            let Te, Qe;
            if (ue.name === "search_memories") {
              const Le = ue.args;
              i.value = "正在本机查找相关记录…", Fe("search", "active", pe.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), Ht("think");
              const Ye = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Ae = await Yo(W.value, Le, "hybrid", Ye);
              if (Te = Ae, O !== Pe) return { callId: ue.id, result: null };
              we.value.localScanned = Math.max(we.value.localScanned, Ae.searched), we.value.localMatched = Math.max(we.value.localMatched, Ae.total), Qe = `检索 ${Ae.searched} 条，命中 ${Ae.total} 条，返回 ${Ae.matches.length} 条`, Fe("search", "done", `${Ae.matches.length} 条候选（${pe.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (ue.name === "get_memory") {
              i.value = "正在读取候选原文…", Fe("read", "active", `正在读取第 ${de.size + 1} 条`);
              const Le = W.value.find((Ye) => Ye.id === ue.args.id) ?? null;
              Le && de.add(Le.id), we.value.localRead = de.size, Te = { memory: Le ? { ...Le, generated: "" } : null }, Qe = Le ? `已读取 ${Le.date} 的记录及 ${Le.sources.length} 个来源字段` : "原始记录不存在", Fe("read", "done", `已精读 ${de.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Q.value.push({ name: ue.name, args: JSON.stringify(ue.args), result: Qe, time: Math.round(performance.now() - ie) }), { callId: ue.id, result: Te };
          }));
          if (O !== Pe) return;
          i.value = "正在对照原文，并检查引用和语义…", Fe("verify", "active", "逐字核验 + 独立零温审批中"), he = await Ce("continue", { sessionId: he.sessionId, results: ae }, m.signal);
        }
        if (O !== Pe) return;
        if (!he.result) throw new Error("没有收到完整的证据结果，请重试。");
        const Tn = new Map((d.value ? P : await Fn.list()).map((te) => [te.id, te]));
        if (O !== Pe) return;
        let ds = 0;
        for (const te of he.result.comparisons) {
          const ae = Tn.get(te.memoryId);
          (!de.has(te.memoryId) || !ae || te.sourceField && !ae.sources.some((ue) => ue.field === te.sourceField && ue.origin === "user") || te.sources.some((ue) => !ue.quote.trim() || te.sourceField && ue.field !== te.sourceField || !ae.sources.some((Te) => Te.field === ue.field && (Te.origin === "user" || Te.field === "record_date" && Te.origin === "metadata" && Te.text === ue.quote) && Te.text.includes(ue.quote)))) && ds++;
        }
        if (ds)
          throw Ht("stop", { rejected: he.result.rejected + ds }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        if (Fe("parse", "done"), de.size && Fe("read", "done", `已精读 ${de.size} 条`), Fe("verify", "done", `放行 ${he.result.checkedQuotes} 处 / 拦截 ${he.result.rejected} 项`), R.value = he.result, W.value = P.map((te) => Tn.get(te.id) ?? te), B.value = ((We = he.result.candidates[0]) == null ? void 0 : We.memoryId) ?? "", et.value) {
          const te = mt.value.find((ae) => ae.id === et.value);
          if (te) {
            const ae = Tn.get(te.memoryId) ?? (B.value ? Tn.get(B.value) : void 0);
            if (ae) {
              const ue = Qn(ae), Te = he.result.comparisons.filter((Qe) => Qe.memoryId === ae.id).flatMap((Qe) => {
                var Ye;
                const Le = ((Ye = he.result.clues.find((Ae) => Ae.id === Qe.clueId)) == null ? void 0 : Ye.text) ?? "";
                return Qe.sources.map((Ae) => ({ clue: Le, field: Ae.field, quote: Ae.quote, status: Qe.status }));
              });
              Vs({
                ...te,
                memoryId: ae.id,
                memoryDate: ae.date,
                memoryTitle: ae.title,
                fingerprint: ue,
                verdictStatus: he.result.status,
                quotes: Te.length ? Te : te.quotes
              }), nn();
            }
            $t.value = "重新核验已完成，该回忆卡的原文指纹与引文状态已同步。";
          }
        }
        const { checkedQuotes: hs, rejected: ps } = he.result, vo = /* @__PURE__ */ new Set(), yo = [], hl = [...he.result.comparisons].sort((te, ae) => +!!ae.sourceField - +!!te.sourceField);
        for (const te of hl) for (const { field: ae, quote: ue } of te.sources) {
          if (ae === "record_date") continue;
          const Te = JSON.stringify([te.memoryId, ae, ue]);
          if (vo.has(Te)) continue;
          vo.add(Te);
          const Qe = te.sourceField ? y(ae) + (te.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + y(ae);
          yo.push({ label: Qe, onTrigger: () => {
            var Le, Ye, Ae;
            (Le = window.LuminaCompanion) == null || Le.collapse({ preserveResult: !0 }), (Ae = (Ye = window.LuminaUI) == null ? void 0 : Ye.openReviewChat) == null || Ae.call(Ye, { instant: !0 }), X(te.memoryId, ae, ue);
          } });
        }
        if (Ht(ps ? "stop" : hs ? "verified" : "calm", {
          accepted: hs,
          rejected: ps,
          actions: yo,
          message: !ps && !hs ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !d.value) {
          const te = he.result.candidates.filter(({ memoryId: ae }) => he.result.clues.some(({ id: ue }) => b(ae, ue))).map(({ memoryId: ae }) => ae);
          (In = window.LuminaCompanion) == null || In.rememberOralConflicts(te);
        }
        i.value = `已完成 ${Q.value.length} 次本地工具执行；${((performance.now() - ie) / 1e3).toFixed(1)} 秒。`;
      } catch (he) {
        if (O !== Pe) return;
        a.value = m.signal.aborted ? "已停止检索。" : he instanceof DOMException && he.name === "AbortError" ? "请求超时，请稍后重试。" : he instanceof Error ? he.message : "检索失败，请稍后重试。", ((go = window.LuminaCompanion) == null ? void 0 : go.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(Z), O === Pe && (jt.value = Math.round(performance.now() - ie), l.value = !1, ge.value = null, et.value = null);
      }
    }
    function mo(v) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(v), s.value = "", Ot(!0);
    }
    function on(v) {
      d.value !== v && (w.value = null, je(), d.value = v, R.value = null, Q.value = [], o.value = [], W.value = [], B.value = "", q.value = "", A.value = null, a.value = "", H.value = null, r.value = "", s.value = "", lt.value = [], n.value = d.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = d.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => on(!0) }), (v, f) => {
      var O, P;
      return M(), E("section", {
        class: De(["er-workspace", { "er-workspace--large": u.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        g("div", Xa, [
          f[12] || (f[12] = g("div", null, [
            g("h2", null, "找回当时的原话。"),
            g("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          g("div", za, [
            g("button", {
              class: De(["er-link er-onnx-btn", { active: pe.value }]),
              type: "button",
              disabled: l.value || _.value || ve.value,
              "aria-pressed": pe.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: Se
            }, T(ve.value ? `加载 ONNX 向量 ${He.value}%…` : pe.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, Ja),
            ve.value ? (M(), E("button", {
              key: 0,
              class: "er-link er-onnx-cancel",
              type: "button",
              onClick: ee
            }, "取消")) : Y("", !0),
            g("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": u.value,
              onClick: f[0] || (f[0] = (m) => u.value = !u.value)
            }, [...f[11] || (f[11] = [
              g("span", { "aria-hidden": "true" }, "大", -1),
              ye(" 大字阅读", -1)
            ])], 8, Ga),
            g("button", {
              class: "er-link",
              type: "button",
              disabled: l.value || _.value,
              onClick: f[1] || (f[1] = (m) => on(!d.value))
            }, T(d.value ? "返回我的记录" : "试用合成案例"), 9, Qa)
          ])
        ]),
        Je.value ? (M(), E("p", Ya, T(Je.value), 1)) : Y("", !0),
        d.value ? (M(), E("p", Za, "合成案例 · 现在查找的是样例日记。")) : Y("", !0),
        g("form", {
          class: "er-search",
          onSubmit: f[6] || (f[6] = Nt((m) => p.value ? Ot(!1) : D(), ["prevent"]))
        }, [
          g("div", ec, [
            f[14] || (f[14] = g("label", { for: "er-query" }, "回忆线索", -1)),
            g("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: l.value || _.value,
              "aria-pressed": "false",
              title: "端侧语音转写，音频只留在本机"
            }, [...f[13] || (f[13] = [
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
            ])], 8, tc)
          ]),
          Rn(g("textarea", {
            id: "er-query",
            "onUpdate:modelValue": f[2] || (f[2] = (m) => n.value = m),
            disabled: l.value || _.value,
            maxlength: "1000",
            rows: "1",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onInput: f[3] || (f[3] = (m) => S(m.target)),
            onKeydown: [
              f[4] || (f[4] = Ko(Nt((m) => p.value ? Ot(!1) : D(), ["ctrl", "prevent"]), ["enter"])),
              f[5] || (f[5] = Ko(Nt((m) => p.value ? Ot(!1) : D(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, nc), [
            [ks, n.value]
          ]),
          f[16] || (f[16] = g("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          g("div", sc, [
            g("div", oc, [
              g("button", {
                id: "erAiSearchBtn",
                class: De(p.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: l.value || _.value
              }, T(l.value ? "正在核对…" : p.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, rc),
              g("button", {
                id: "erLocalSearchBtn",
                class: De(p.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: l.value || _.value || ve.value,
                onClick: D
              }, T(_.value ? "正在本机查找…" : p.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, lc),
              l.value ? (M(), E("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: je
              }, "停止")) : Y("", !0)
            ]),
            g("p", ic, T(p.value ? "AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。" : "当前离线，可用「本机查找」读取这台设备上的原文。"), 1)
          ]),
          g("div", ac, [
            f[15] || (f[15] = g("span", { class: "er-quick-label" }, "试试问", -1)),
            (M(!0), E(J, null, me($.value, (m, C) => (M(), E("button", {
              key: C,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value || _.value,
              title: m.text,
              onClick: (V) => j(m)
            }, [
              g("b", null, T(m.tag), 1)
            ], 8, cc))), 128))
          ])
        ], 32),
        g("p", uc, T(i.value), 1),
        w.value ? (M(), E("section", fc, [
          g("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: L,
            tabindex: "-1"
          }, [
            f[17] || (f[17] = ye("本机候选原文 ", -1)),
            g("span", null, T(w.value.memories.length) + " 条", 1)
          ], 512),
          g("p", dc, "线索「" + T(w.value.query) + "」 · 由你阅读并判断。", 1),
          w.value.memories.length ? Y("", !0) : (M(), E("p", hc, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (M(!0), E(J, null, me(w.value.memories, (m, C) => (M(), E("details", {
            key: m.id,
            open: C === 0,
            class: "er-local-record"
          }, [
            g("summary", null, [
              g("time", {
                datetime: m.date
              }, T(m.date), 9, mc),
              g("strong", null, T(m.title), 1)
            ]),
            (M(!0), E(J, null, me(m.sources, (V) => (M(), E("div", {
              key: V.field
            }, [
              g("h4", null, T(y(V.field)), 1),
              g("p", null, T(V.text), 1)
            ]))), 128))
          ], 8, pc))), 128))
        ])) : Y("", !0),
        (l.value || R.value) && lt.value.length ? (M(), E("div", gc, [
          g("div", vc, [
            g("span", null, T(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            g("span", yc, T((jt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          g("ol", _c, [
            (M(!0), E(J, null, me(lt.value, (m) => (M(), E("li", {
              key: m.key,
              class: De(["er-step", m.state])
            }, [
              f[18] || (f[18] = g("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              g("div", bc, [
                g("strong", null, T(m.label), 1),
                g("span", null, T(m.detail), 1)
              ])
            ], 2))), 128))
          ]),
          g("div", wc, [
            g("div", xc, [
              g("small", null, "端侧检索 (" + T(we.value.engine) + ")", 1),
              g("strong", null, "本机扫描 " + T(we.value.localScanned) + " 条 · 命中 " + T(we.value.localMatched) + " 条 · 精读 " + T(we.value.localRead) + " 条", 1)
            ]),
            g("div", Sc, [
              f[19] || (f[19] = g("small", null, "云端请求数据", -1)),
              g("strong", null, T(At(we.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            g("div", Cc, [
              f[20] || (f[20] = g("small", null, "多模态隐私边界", -1)),
              g("strong", null, "音频上传 " + T(we.value.audioUploads) + " 次 · 原图上传 " + T(we.value.photoUploads) + " 张", 1)
            ]),
            g("div", kc, [
              f[21] || (f[21] = g("small", null, "逐字引文校验", -1)),
              R.value ? (M(), E("strong", Mc, "放行 " + T(R.value.checkedQuotes) + " 处 · 拦截 " + T(R.value.rejected) + " 项", 1)) : (M(), E("strong", Ec, "等待核验裁决"))
            ])
          ])
        ])) : Y("", !0),
        a.value ? (M(), E("p", Ic, T(a.value), 1)) : Y("", !0),
        I.value ? (M(), E("div", Tc, [
          f[22] || (f[22] = g("div", null, [
            g("strong", null, "没找到完全对上的原词？"),
            g("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          g("button", {
            class: "er-link",
            type: "button",
            onClick: se
          }, "开启端侧语义并重检")
        ])) : Y("", !0),
        R.value ? (M(), E("div", $c, [
          g("div", null, [
            g("h3", null, T(k.value), 1),
            g("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + T(R.value.rejected ? `有 ${R.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          us.value ? (M(), E("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!H.value,
            onClick: Ue
          }, T(H.value ? "收起对照" : "对照两条记录"), 9, Ac)) : Y("", !0)
        ])) : Y("", !0),
        R.value && us.value ? Rn((M(), E("section", Oc, [
          f[24] || (f[24] = g("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          H.value ? (M(), E("div", Rc, [
            (M(), E(J, null, me([0, 1], (m) => g("div", {
              key: m,
              class: "er-compare-picker"
            }, [
              g("label", {
                for: `er-compare-record-${m}`
              }, T(m === 0 ? "第一条记录" : "第二条记录"), 9, Fc),
              g("select", {
                id: `er-compare-record-${m}`,
                value: H.value[m],
                onChange: (C) => kn(m, C)
              }, [
                (M(!0), E(J, null, me(Ne.value, (C) => (M(), E("option", {
                  key: C.memoryId,
                  value: C.memoryId,
                  disabled: C.memoryId === H.value[1 - m]
                }, T(C.memory.date) + " · " + T(C.memory.title), 9, Lc))), 128))
              ], 40, Nc)
            ])), 64))
          ])) : Y("", !0),
          g("div", Dc, [
            (M(!0), E(J, null, me(R.value.clues, (m) => (M(), E("button", {
              key: m.id,
              class: De(["er-clue", { active: q.value === m.id }]),
              type: "button",
              "aria-pressed": q.value === m.id,
              onClick: (C) => Ie(m.id)
            }, T(m.text), 11, Bc))), 128))
          ]),
          (M(!0), E(J, null, me(R.value.clues, (m) => (M(), E("article", {
            key: m.id,
            class: De(["er-compare-row", { "er-compare-row-active": q.value === m.id }])
          }, [
            g("h4", null, T(m.text), 1),
            (M(!0), E(J, null, me(c.value, (C) => {
              var V, ie, Z;
              return M(), E("div", {
                key: C.id,
                class: "er-proof er-compare-side"
              }, [
                g("div", Pc, [
                  g("span", jc, T(C.date), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((V = ke(C.id, m.id)) == null ? void 0 : V.status) ?? "unknown"
                  }, T(it(C.id, m.id)), 9, Vc)
                ]),
                (M(!0), E(J, null, me(((ie = ke(C.id, m.id)) == null ? void 0 : ie.sources) ?? [], (oe, Ke) => {
                  var Ge;
                  return M(), E("blockquote", {
                    key: Ke,
                    class: "er-quote-clickable",
                    onClick: (at) => X(C.id, oe.field, oe.quote)
                  }, [
                    g("span", {
                      class: "er-ink-quote",
                      "data-status": (Ge = ke(C.id, m.id)) == null ? void 0 : Ge.status
                    }, T(oe.quote), 9, Hc),
                    g("cite", null, [
                      ye(T(y(oe.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Nt((at) => X(C.id, oe.field, oe.quote), ["stop"])
                      }, "定位原文 ↗", 8, Uc)
                    ])
                  ], 8, qc);
                }), 128)),
                (Z = ke(C.id, m.id)) != null && Z.sources.length ? Y("", !0) : (M(), E("p", Kc, "这条记录没有可引用的原文依据。")),
                g("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${C.date} ${C.title} 的原文`,
                  onClick: (oe) => Mn(C.id)
                }, [...f[23] || (f[23] = [
                  ye("查看原文 ", -1),
                  g("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Wc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [la, H.value]
        ]) : Y("", !0),
        R.value ? (M(), E("div", Xc, [
          g("aside", zc, [
            f[26] || (f[26] = g("h3", null, "你的线索", -1)),
            f[27] || (f[27] = g("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (M(!0), E(J, null, me(R.value.clues, (m) => (M(), E("button", {
              key: m.id,
              class: De(["er-clue", { active: q.value === m.id }]),
              "aria-pressed": q.value === m.id,
              onClick: (C) => Ie(m.id)
            }, T(m.text), 11, Jc))), 128)),
            o.value.length ? (M(), E("div", Gc, [
              f[25] || (f[25] = g("h4", null, "本轮纠正", -1)),
              (M(!0), E(J, null, me(o.value, (m, C) => (M(), E("p", { key: C }, T(m), 1))), 128))
            ])) : Y("", !0)
          ]),
          g("section", Qc, [
            g("h3", null, [
              f[28] || (f[28] = ye("候选记忆 ", -1)),
              g("span", null, T(Ne.value.length), 1)
            ]),
            Ne.value.length ? Y("", !0) : (M(), E("p", Yc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (M(!0), E(J, null, me(Ne.value, (m) => (M(), E("button", {
              key: m.memoryId,
              class: De(["er-memory", { active: B.value === m.memoryId }]),
              "aria-pressed": B.value === m.memoryId,
              onClick: (C) => Kt(m.memoryId)
            }, [
              g("span", eu, T(m.memory.date), 1),
              g("strong", null, T(m.memory.title), 1),
              g("span", tu, [
                ye(T(m.supported) + " 条线索有支持 · " + T(m.conflicts) + " 条明确冲突", 1),
                R.value.clues.some((C) => b(m.memoryId, C.id)) ? (M(), E(J, { key: 0 }, [
                  ye(" · 有相反讲述")
                ], 64)) : Y("", !0)
              ]),
              (M(!0), E(J, null, me(R.value.clues.filter((C) => !q.value || C.id === q.value), (C) => {
                var V;
                return M(), E("span", {
                  key: C.id,
                  class: "er-matrix"
                }, [
                  g("span", null, T(C.text), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((V = ke(m.memoryId, C.id)) == null ? void 0 : V.status) ?? "unknown"
                  }, T(it(m.memoryId, C.id)), 9, nu)
                ]);
              }), 128))
            ], 10, Zc))), 128))
          ]),
          g("section", {
            ref_key: "originalPanel",
            ref: N,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            f[35] || (f[35] = g("h3", null, "原始证据", -1)),
            Ee.value ? (M(), E(J, { key: 0 }, [
              g("p", su, T(Ee.value.date) + " · " + T(Ee.value.id), 1),
              (M(!0), E(J, null, me(x.value, (m) => {
                var C;
                return M(), E("article", {
                  key: JSON.stringify([m.clueId, m.sourceField]),
                  class: "er-proof"
                }, [
                  g("h4", null, [
                    ye(T((C = R.value.clues.find((V) => V.id === m.clueId)) == null ? void 0 : C.text), 1),
                    m.sourceField ? (M(), E(J, { key: 0 }, [
                      ye(" · " + T(y(m.sourceField)), 1)
                    ], 64)) : Y("", !0)
                  ]),
                  g("span", {
                    class: "er-tag",
                    "data-status": m.status
                  }, T(m.sourceField ? h[m.status] : it(m.memoryId, m.clueId)), 9, ou),
                  !m.sourceField && b(m.memoryId, m.clueId) ? (M(), E("p", ru, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : m.status === "unknown" ? (M(), E("p", lu, "没有找到足够的原文依据。未提及，不代表没有发生。")) : Y("", !0),
                  (M(!0), E(J, null, me(m.sources, (V, ie) => (M(), E("blockquote", {
                    key: ie,
                    class: "er-quote-clickable",
                    onClick: (Z) => X(Ee.value.id, V.field, V.quote)
                  }, [
                    g("span", null, T(V.quote), 1),
                    g("cite", null, [
                      ye(T(y(V.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Nt((Z) => X(Ee.value.id, V.field, V.quote), ["stop"])
                      }, "定位原文 ↗", 8, au),
                      f[29] || (f[29] = ye()),
                      g("button", {
                        class: De(["er-link er-tts-btn", { active: xe.value.id === `ev-${Ee.value.id}-${ie}` && xe.value.state !== "idle" }]),
                        type: "button",
                        onClick: Nt((Z) => fo(`ev-${Ee.value.id}-${ie}`, V.quote), ["stop"])
                      }, T(ho(`ev-${Ee.value.id}-${ie}`)), 11, cu)
                    ])
                  ], 8, iu))), 128))
                ]);
              }), 128)),
              g("details", {
                ref_key: "originalDetails",
                ref: K,
                class: "er-original"
              }, [
                f[31] || (f[31] = g("summary", null, "查看这条记录的完整来源", -1)),
                (M(!0), E(J, null, me(Ee.value.sources, (m) => (M(), E("div", {
                  key: m.field
                }, [
                  g("h4", null, [
                    ye(T(y(m.field)) + " ", 1),
                    m.origin === "image_model" ? (M(), E("small", uu, "未核对的 AI 观察")) : Y("", !0)
                  ]),
                  g("p", null, [
                    (M(!0), E(J, null, me(U(m.text, m.field), (C, V) => (M(), E(J, { key: V }, [
                      C.hit ? (M(), E("mark", fu, T(C.text), 1)) : (M(), E(J, { key: 1 }, [
                        ye(T(C.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                Ee.value.generated ? (M(), E("div", du, [
                  f[30] || (f[30] = g("h4", null, [
                    ye("AI 整理 / 保存正文 "),
                    g("small", null, "不作为用户原话证据")
                  ], -1)),
                  g("p", null, T(Ee.value.generated), 1)
                ])) : Y("", !0),
                Ee.value.sources.some((m) => m.origin === "user") ? Y("", !0) : (M(), E("p", hu, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              g("div", pu, [
                f[34] || (f[34] = g("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                g("div", mu, [
                  Rn(g("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": f[7] || (f[7] = (m) => vt.value = m),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [ks, vt.value]
                  ]),
                  g("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: ul
                  }, [...f[32] || (f[32] = [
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
                Vt.value ? (M(), E("p", gu, [
                  ye(T(Vt.value) + " ", 1),
                  qt.value ? (M(), E("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: f[8] || (f[8] = (m) => uo(qt.value))
                  }, [...f[33] || (f[33] = [
                    To('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])])) : Y("", !0)
                ])) : Y("", !0)
              ])
            ], 64)) : (M(), E("p", vu, "选一条候选记录查看证据。"))
          ], 512)
        ])) : Y("", !0),
        R.value ? (M(), E("section", yu, [
          g("h3", null, T(((O = R.value.clarification) == null ? void 0 : O.question) || "有什么线索需要调整？"), 1),
          g("div", _u, [
            (M(!0), E(J, null, me(((P = R.value.clarification) == null ? void 0 : P.options) ?? [], (m, C) => (M(), E("button", {
              key: C,
              class: "er-option",
              disabled: l.value,
              onClick: (V) => mo(m.text)
            }, T(m.label), 9, bu))), 128))
          ]),
          g("form", {
            onSubmit: f[10] || (f[10] = Nt((m) => s.value.trim() && mo(s.value.trim()), ["prevent"]))
          }, [
            f[37] || (f[37] = g("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            g("div", wu, [
              Rn(g("input", {
                id: "er-correction",
                "onUpdate:modelValue": f[9] || (f[9] = (m) => s.value = m),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, xu), [
                [ks, s.value]
              ]),
              g("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, [...f[36] || (f[36] = [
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
              ])], 8, Su),
              g("button", {
                class: "er-primary",
                disabled: l.value || !s.value.trim()
              }, "调整后重新查找", 8, Cu)
            ]),
            f[38] || (f[38] = g("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          f[39] || (f[39] = g("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : Y("", !0),
        mt.value.length ? (M(), E("section", ku, [
          g("div", Mu, [
            g("h3", null, [
              f[40] || (f[40] = ye("已保存的可核验回忆卡 ", -1)),
              g("span", null, T(mt.value.length), 1)
            ]),
            f[41] || (f[41] = g("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          $t.value ? (M(), E("p", Eu, T($t.value), 1)) : Y("", !0),
          g("div", Iu, [
            (M(!0), E(J, null, me(mt.value, (m) => {
              var C, V, ie;
              return M(), E("article", {
                key: m.id,
                class: "er-saved-card",
                "data-freshness": ((C = gt.value[m.id]) == null ? void 0 : C.state) ?? "valid"
              }, [
                g("div", $u, [
                  g("span", Au, T(m.memoryDate) + " · " + T(m.memoryTitle), 1),
                  g("span", {
                    class: "er-fresh-tag",
                    "data-state": ((V = gt.value[m.id]) == null ? void 0 : V.state) ?? "valid"
                  }, T(((ie = gt.value[m.id]) == null ? void 0 : ie.reason) ?? "原文指纹一致 · 引文有效"), 9, Ou)
                ]),
                g("p", Ru, "线索：" + T(m.query), 1),
                m.resolutionNote ? (M(), E("p", Fu, "备注：" + T(m.resolutionNote), 1)) : Y("", !0),
                (M(!0), E(J, null, me(m.quotes.filter((Z) => Z.quote).slice(0, 2), (Z, oe) => (M(), E("blockquote", {
                  key: oe,
                  class: "er-saved-quote"
                }, "“" + T(Z.quote) + "”", 1))), 128)),
                g("div", Nu, [
                  m.quotes.some((Z) => Z.quote) ? (M(), E("button", {
                    key: 0,
                    class: De(["er-link er-tts-btn", { active: xe.value.id === `rc-${m.id}` && xe.value.state !== "idle" }]),
                    type: "button",
                    onClick: (Z) => fo(`rc-${m.id}`, `${m.memoryDate} ${m.memoryTitle}。` + m.quotes.filter((oe) => oe.quote).slice(0, 2).map((oe) => oe.quote).join("。"))
                  }, T(ho(`rc-${m.id}`)), 11, Lu)) : Y("", !0),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (Z) => fs(m)
                  }, T(et.value === m.id ? "核验中…" : "重新核验"), 9, Du),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (Z) => uo(m)
                  }, [...f[42] || (f[42] = [
                    To('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])], 8, Bu),
                  m.demo ? Y("", !0) : (M(), E("button", {
                    key: 1,
                    class: "er-link",
                    type: "button",
                    onClick: (Z) => fl(m)
                  }, "查看原文", 8, Pu)),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (Z) => dl(m.id)
                  }, "删除", 8, ju)
                ])
              ], 8, Tu);
            }), 128))
          ])
        ])) : Y("", !0),
        Q.value.length ? (M(), E("details", Vu, [
          g("summary", null, "为什么这样判断 · 查看真实工具执行（" + T(Q.value.length) + " 次）", 1),
          g("ol", null, [
            (M(!0), E(J, null, me(Q.value, (m, C) => (M(), E("li", { key: C }, [
              g("strong", null, T(m.name), 1),
              g("span", null, T(m.result) + " · " + T(m.time) + "ms", 1),
              g("code", null, T(m.args), 1)
            ]))), 128))
          ]),
          f[43] || (f[43] = g("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : Y("", !0),
        r.value && !R.value && !l.value && !a.value ? (M(), E("p", qu, "上次线索：" + T(r.value), 1)) : Y("", !0)
      ], 2);
    };
  }
}), tr = document.getElementById("evidenceWorkspace");
tr && (Ma(Hu).mount(tr), window.LuminaEvidence = { version: "0.1.0" });
