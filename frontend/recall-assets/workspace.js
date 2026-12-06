/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function hn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const oe = {}, Rt = [], xt = () => {
}, yo = () => !1, Es = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), pn = (e) => e.startsWith("onUpdate:"), je = Object.assign, bo = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Ar = Object.prototype.hasOwnProperty, ee = (e, t) => Ar.call(e, t), U = Array.isArray, $t = (e) => Ts(e) === "[object Map]", wo = (e) => Ts(e) === "[object Set]", te = (e) => typeof e == "function", he = (e) => typeof e == "string", ct = (e) => typeof e == "symbol", ce = (e) => e !== null && typeof e == "object", xo = (e) => (ce(e) || te(e)) && te(e.then) && te(e.catch), So = Object.prototype.toString, Ts = (e) => So.call(e), Or = (e) => Ts(e).slice(8, -1), Co = (e) => Ts(e) === "[object Object]", mn = (e) => he(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Ut = /* @__PURE__ */ hn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Is = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (s) => t[s] || (t[s] = e(s));
}, Rr = /-\w/g, nt = Is(
  (e) => e.replace(Rr, (t) => t.slice(1).toUpperCase())
), $r = /\B([A-Z])/g, ut = Is(
  (e) => e.replace($r, "-$1").toLowerCase()
), Mo = Is((e) => e.charAt(0).toUpperCase() + e.slice(1)), Bs = Is(
  (e) => e ? `on${Mo(e)}` : ""
), st = (e, t) => !Object.is(e, t), ps = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, Eo = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, gn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ln;
const ks = () => Ln || (Ln = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function vn(e) {
  if (U(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], o = he(n) ? Dr(n) : vn(n);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (he(e) || ce(e))
    return e;
}
const Nr = /;(?![^(]*\))/g, Fr = /:([^]+)/, Lr = /\/\*[^]*?\*\//g;
function Dr(e) {
  const t = {};
  return e.replace(Lr, "").split(Nr).forEach((s) => {
    if (s) {
      const n = s.split(Fr);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function We(e) {
  let t = "";
  if (he(e))
    t = e;
  else if (U(e))
    for (let s = 0; s < e.length; s++) {
      const n = We(e[s]);
      n && (t += n + " ");
    }
  else if (ce(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const Pr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Br = /* @__PURE__ */ hn(Pr);
function To(e) {
  return !!e || e === "";
}
const Io = (e) => !!(e && e.__v_isRef === !0), $ = (e) => he(e) ? e : e == null ? "" : U(e) || ce(e) && (e.toString === So || !te(e.toString)) ? Io(e) ? $(e.value) : JSON.stringify(e, ko, 2) : String(e), ko = (e, t) => Io(t) ? ko(e, t.value) : $t(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, o], r) => (s[Vs(n, r) + " =>"] = o, s),
    {}
  )
} : wo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => Vs(s))
} : ct(t) ? Vs(t) : ce(t) && !U(t) && !Co(t) ? String(t) : t, Vs = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ct(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let xe;
class Vr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = xe, !t && xe && (this.index = (xe.scopes || (xe.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++)
          this.scopes[t].pause();
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++)
          this.scopes[t].resume();
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = xe;
      try {
        return xe = this, t();
      } finally {
        xe = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = xe, xe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (xe = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        for (s = 0, n = this.scopes.length; s < n; s++)
          this.scopes[s].stop(!0);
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
function jr() {
  return xe;
}
let se;
const js = /* @__PURE__ */ new WeakSet();
class Ao {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xe && xe.active && xe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, js.has(this) && (js.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ro(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Dn(this), $o(this);
    const t = se, s = Ne;
    se = this, Ne = !0;
    try {
      return this.fn();
    } finally {
      No(this), se = t, Ne = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        bn(t);
      this.deps = this.depsTail = void 0, Dn(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? js.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Qs(this) && this.run();
  }
  get dirty() {
    return Qs(this);
  }
}
let Oo = 0, Kt, Wt;
function Ro(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Wt, Wt = e;
    return;
  }
  e.next = Kt, Kt = e;
}
function _n() {
  Oo++;
}
function yn() {
  if (--Oo > 0)
    return;
  if (Wt) {
    let t = Wt;
    for (Wt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; Kt; ) {
    let t = Kt;
    for (Kt = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function $o(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function No(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const o = n.prevDep;
    n.version === -1 ? (n === s && (s = o), bn(n), Hr(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = o;
  }
  e.deps = t, e.depsTail = s;
}
function Qs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Fo(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Fo(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Yt) || (e.globalVersion = Yt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Qs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = se, n = Ne;
  se = e, Ne = !0;
  try {
    $o(e);
    const o = e.fn(e._value);
    (t.version === 0 || st(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    se = s, Ne = n, No(e), e.flags &= -3;
  }
}
function bn(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: o } = e;
  if (n && (n.nextSub = o, e.prevSub = void 0), o && (o.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let r = s.computed.deps; r; r = r.nextDep)
      bn(r, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function Hr(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let Ne = !0;
const Lo = [];
function ot() {
  Lo.push(Ne), Ne = !1;
}
function rt() {
  const e = Lo.pop();
  Ne = e === void 0 ? !0 : e;
}
function Dn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = se;
    se = void 0;
    try {
      t();
    } finally {
      se = s;
    }
  }
}
let Yt = 0;
class qr {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class wn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!se || !Ne || se === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== se)
      s = this.activeLink = new qr(se, this), se.deps ? (s.prevDep = se.depsTail, se.depsTail.nextDep = s, se.depsTail = s) : se.deps = se.depsTail = s, Do(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = se.depsTail, s.nextDep = void 0, se.depsTail.nextDep = s, se.depsTail = s, se.deps === s && (se.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Yt++, this.notify(t);
  }
  notify(t) {
    _n();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      yn();
    }
  }
}
function Do(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Do(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Zs = /* @__PURE__ */ new WeakMap(), St = Symbol(
  ""
), en = Symbol(
  ""
), Qt = Symbol(
  ""
);
function me(e, t, s) {
  if (Ne && se) {
    let n = Zs.get(e);
    n || Zs.set(e, n = /* @__PURE__ */ new Map());
    let o = n.get(s);
    o || (n.set(s, o = new wn()), o.map = n, o.key = s), o.track();
  }
}
function Xe(e, t, s, n, o, r) {
  const l = Zs.get(e);
  if (!l) {
    Yt++;
    return;
  }
  const i = (c) => {
    c && c.trigger();
  };
  if (_n(), t === "clear")
    l.forEach(i);
  else {
    const c = U(e), f = c && mn(s);
    if (c && s === "length") {
      const a = Number(n);
      l.forEach((h, w) => {
        (w === "length" || w === Qt || !ct(w) && w >= a) && i(h);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && i(l.get(s)), f && i(l.get(Qt)), t) {
        case "add":
          c ? f && i(l.get("length")) : (i(l.get(St)), $t(e) && i(l.get(en)));
          break;
        case "delete":
          c || (i(l.get(St)), $t(e) && i(l.get(en)));
          break;
        case "set":
          $t(e) && i(l.get(St));
          break;
      }
  }
  yn();
}
function Tt(e) {
  const t = J(e);
  return t === e ? t : (me(t, "iterate", Qt), Ae(e) ? t : t.map(pe));
}
function As(e) {
  return me(e = J(e), "iterate", Qt), e;
}
const Ur = {
  __proto__: null,
  [Symbol.iterator]() {
    return Hs(this, Symbol.iterator, pe);
  },
  concat(...e) {
    return Tt(this).concat(
      ...e.map((t) => U(t) ? Tt(t) : t)
    );
  },
  entries() {
    return Hs(this, "entries", (e) => (e[1] = pe(e[1]), e));
  },
  every(e, t) {
    return Ue(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ue(this, "filter", e, t, (s) => s.map(pe), arguments);
  },
  find(e, t) {
    return Ue(this, "find", e, t, pe, arguments);
  },
  findIndex(e, t) {
    return Ue(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ue(this, "findLast", e, t, pe, arguments);
  },
  findLastIndex(e, t) {
    return Ue(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ue(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return qs(this, "includes", e);
  },
  indexOf(...e) {
    return qs(this, "indexOf", e);
  },
  join(e) {
    return Tt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return qs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ue(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return jt(this, "pop");
  },
  push(...e) {
    return jt(this, "push", e);
  },
  reduce(e, ...t) {
    return Pn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Pn(this, "reduceRight", e, t);
  },
  shift() {
    return jt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ue(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return jt(this, "splice", e);
  },
  toReversed() {
    return Tt(this).toReversed();
  },
  toSorted(e) {
    return Tt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Tt(this).toSpliced(...e);
  },
  unshift(...e) {
    return jt(this, "unshift", e);
  },
  values() {
    return Hs(this, "values", pe);
  }
};
function Hs(e, t, s) {
  const n = As(e), o = n[t]();
  return n !== e && !Ae(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = s(r.value)), r;
  }), o;
}
const Kr = Array.prototype;
function Ue(e, t, s, n, o, r) {
  const l = As(e), i = l !== e && !Ae(e), c = l[t];
  if (c !== Kr[t]) {
    const h = c.apply(e, r);
    return i ? pe(h) : h;
  }
  let f = s;
  l !== e && (i ? f = function(h, w) {
    return s.call(this, pe(h), w, e);
  } : s.length > 2 && (f = function(h, w) {
    return s.call(this, h, w, e);
  }));
  const a = c.call(l, f, n);
  return i && o ? o(a) : a;
}
function Pn(e, t, s, n) {
  const o = As(e);
  let r = s;
  return o !== e && (Ae(e) ? s.length > 3 && (r = function(l, i, c) {
    return s.call(this, l, i, c, e);
  }) : r = function(l, i, c) {
    return s.call(this, l, pe(i), c, e);
  }), o[t](r, ...n);
}
function qs(e, t, s) {
  const n = J(e);
  me(n, "iterate", Qt);
  const o = n[t](...s);
  return (o === -1 || o === !1) && Cn(s[0]) ? (s[0] = J(s[0]), n[t](...s)) : o;
}
function jt(e, t, s = []) {
  ot(), _n();
  const n = J(e)[t].apply(e, s);
  return yn(), rt(), n;
}
const Wr = /* @__PURE__ */ hn("__proto__,__v_isRef,__isVue"), Po = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ct)
);
function Xr(e) {
  ct(e) || (e = String(e));
  const t = J(this);
  return me(t, "has", e), t.hasOwnProperty(e);
}
class Bo {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const o = this._isReadonly, r = this._isShallow;
    if (s === "__v_isReactive")
      return !o;
    if (s === "__v_isReadonly")
      return o;
    if (s === "__v_isShallow")
      return r;
    if (s === "__v_raw")
      return n === (o ? r ? nl : qo : r ? Ho : jo).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = U(t);
    if (!o) {
      let c;
      if (l && (c = Ur[s]))
        return c;
      if (s === "hasOwnProperty")
        return Xr;
    }
    const i = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      we(t) ? t : n
    );
    if ((ct(s) ? Po.has(s) : Wr(s)) || (o || me(t, "get", s), r))
      return i;
    if (we(i)) {
      const c = l && mn(s) ? i : i.value;
      return o && ce(c) ? sn(c) : c;
    }
    return ce(i) ? o ? sn(i) : Uo(i) : i;
  }
}
class Vo extends Bo {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, o) {
    let r = t[s];
    if (!this._isShallow) {
      const c = lt(r);
      if (!Ae(n) && !lt(n) && (r = J(r), n = J(n)), !U(t) && we(r) && !we(n))
        return c || (r.value = n), !0;
    }
    const l = U(t) && mn(s) ? Number(s) < t.length : ee(t, s), i = Reflect.set(
      t,
      s,
      n,
      we(t) ? t : o
    );
    return t === J(o) && (l ? st(n, r) && Xe(t, "set", s, n) : Xe(t, "add", s, n)), i;
  }
  deleteProperty(t, s) {
    const n = ee(t, s);
    t[s];
    const o = Reflect.deleteProperty(t, s);
    return o && n && Xe(t, "delete", s, void 0), o;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!ct(s) || !Po.has(s)) && me(t, "has", s), n;
  }
  ownKeys(t) {
    return me(
      t,
      "iterate",
      U(t) ? "length" : St
    ), Reflect.ownKeys(t);
  }
}
class zr extends Bo {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const Gr = /* @__PURE__ */ new Vo(), Jr = /* @__PURE__ */ new zr(), Yr = /* @__PURE__ */ new Vo(!0);
const tn = (e) => e, cs = (e) => Reflect.getPrototypeOf(e);
function Qr(e, t, s) {
  return function(...n) {
    const o = this.__v_raw, r = J(o), l = $t(r), i = e === "entries" || e === Symbol.iterator && l, c = e === "keys" && l, f = o[e](...n), a = s ? tn : t ? _s : pe;
    return !t && me(
      r,
      "iterate",
      c ? en : St
    ), {
      // iterator protocol
      next() {
        const { value: h, done: w } = f.next();
        return w ? { value: h, done: w } : {
          value: i ? [a(h[0]), a(h[1])] : a(h),
          done: w
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function us(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Zr(e, t) {
  const s = {
    get(o) {
      const r = this.__v_raw, l = J(r), i = J(o);
      e || (st(o, i) && me(l, "get", o), me(l, "get", i));
      const { has: c } = cs(l), f = t ? tn : e ? _s : pe;
      if (c.call(l, o))
        return f(r.get(o));
      if (c.call(l, i))
        return f(r.get(i));
      r !== l && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && me(J(o), "iterate", St), o.size;
    },
    has(o) {
      const r = this.__v_raw, l = J(r), i = J(o);
      return e || (st(o, i) && me(l, "has", o), me(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, c = J(i), f = t ? tn : e ? _s : pe;
      return !e && me(c, "iterate", St), i.forEach((a, h) => o.call(r, f(a), f(h), l));
    }
  };
  return je(
    s,
    e ? {
      add: us("add"),
      set: us("set"),
      delete: us("delete"),
      clear: us("clear")
    } : {
      add(o) {
        !t && !Ae(o) && !lt(o) && (o = J(o));
        const r = J(this);
        return cs(r).has.call(r, o) || (r.add(o), Xe(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !Ae(r) && !lt(r) && (r = J(r));
        const l = J(this), { has: i, get: c } = cs(l);
        let f = i.call(l, o);
        f || (o = J(o), f = i.call(l, o));
        const a = c.call(l, o);
        return l.set(o, r), f ? st(r, a) && Xe(l, "set", o, r) : Xe(l, "add", o, r), this;
      },
      delete(o) {
        const r = J(this), { has: l, get: i } = cs(r);
        let c = l.call(r, o);
        c || (o = J(o), c = l.call(r, o)), i && i.call(r, o);
        const f = r.delete(o);
        return c && Xe(r, "delete", o, void 0), f;
      },
      clear() {
        const o = J(this), r = o.size !== 0, l = o.clear();
        return r && Xe(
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
    s[o] = Qr(o, e, t);
  }), s;
}
function xn(e, t) {
  const s = Zr(e, t);
  return (n, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? n : Reflect.get(
    ee(s, o) && o in n ? s : n,
    o,
    r
  );
}
const el = {
  get: /* @__PURE__ */ xn(!1, !1)
}, tl = {
  get: /* @__PURE__ */ xn(!1, !0)
}, sl = {
  get: /* @__PURE__ */ xn(!0, !1)
};
const jo = /* @__PURE__ */ new WeakMap(), Ho = /* @__PURE__ */ new WeakMap(), qo = /* @__PURE__ */ new WeakMap(), nl = /* @__PURE__ */ new WeakMap();
function ol(e) {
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
function rl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : ol(Or(e));
}
function Uo(e) {
  return lt(e) ? e : Sn(
    e,
    !1,
    Gr,
    el,
    jo
  );
}
function ll(e) {
  return Sn(
    e,
    !1,
    Yr,
    tl,
    Ho
  );
}
function sn(e) {
  return Sn(
    e,
    !0,
    Jr,
    sl,
    qo
  );
}
function Sn(e, t, s, n, o) {
  if (!ce(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = rl(e);
  if (r === 0)
    return e;
  const l = o.get(e);
  if (l)
    return l;
  const i = new Proxy(
    e,
    r === 2 ? n : s
  );
  return o.set(e, i), i;
}
function Nt(e) {
  return lt(e) ? Nt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function lt(e) {
  return !!(e && e.__v_isReadonly);
}
function Ae(e) {
  return !!(e && e.__v_isShallow);
}
function Cn(e) {
  return e ? !!e.__v_raw : !1;
}
function J(e) {
  const t = e && e.__v_raw;
  return t ? J(t) : e;
}
function il(e) {
  return !ee(e, "__v_skip") && Object.isExtensible(e) && Eo(e, "__v_skip", !0), e;
}
const pe = (e) => ce(e) ? Uo(e) : e, _s = (e) => ce(e) ? sn(e) : e;
function we(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Y(e) {
  return al(e, !1);
}
function al(e, t) {
  return we(e) ? e : new cl(e, t);
}
class cl {
  constructor(t, s) {
    this.dep = new wn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : J(t), this._value = s ? t : pe(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || Ae(t) || lt(t);
    t = n ? t : J(t), st(t, s) && (this._rawValue = t, this._value = n ? t : pe(t), this.dep.trigger());
  }
}
function ul(e) {
  return we(e) ? e.value : e;
}
const fl = {
  get: (e, t, s) => t === "__v_raw" ? e : ul(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const o = e[t];
    return we(o) && !we(s) ? (o.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function Ko(e) {
  return Nt(e) ? e : new Proxy(e, fl);
}
class dl {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new wn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Yt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    se !== this)
      return Ro(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Fo(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function hl(e, t, s = !1) {
  let n, o;
  return te(e) ? n = e : (n = e.get, o = e.set), new dl(n, o, s);
}
const fs = {}, ys = /* @__PURE__ */ new WeakMap();
let wt;
function pl(e, t = !1, s = wt) {
  if (s) {
    let n = ys.get(s);
    n || ys.set(s, n = []), n.push(e);
  }
}
function ml(e, t, s = oe) {
  const { immediate: n, deep: o, once: r, scheduler: l, augmentJob: i, call: c } = s, f = (N) => o ? N : Ae(N) || o === !1 || o === 0 ? ze(N, 1) : ze(N);
  let a, h, w, C, O = !1, B = !1;
  if (we(e) ? (h = () => e.value, O = Ae(e)) : Nt(e) ? (h = () => f(e), O = !0) : U(e) ? (B = !0, O = e.some((N) => Nt(N) || Ae(N)), h = () => e.map((N) => {
    if (we(N))
      return N.value;
    if (Nt(N))
      return f(N);
    if (te(N))
      return c ? c(N, 2) : N();
  })) : te(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (w) {
      ot();
      try {
        w();
      } finally {
        rt();
      }
    }
    const N = wt;
    wt = a;
    try {
      return c ? c(e, 3, [C]) : e(C);
    } finally {
      wt = N;
    }
  } : h = xt, t && o) {
    const N = h, Z = o === !0 ? 1 / 0 : o;
    h = () => ze(N(), Z);
  }
  const G = jr(), D = () => {
    a.stop(), G && G.active && bo(G.effects, a);
  };
  if (r && t) {
    const N = t;
    t = (...Z) => {
      N(...Z), D();
    };
  }
  let K = B ? new Array(e.length).fill(fs) : fs;
  const q = (N) => {
    if (!(!(a.flags & 1) || !a.dirty && !N))
      if (t) {
        const Z = a.run();
        if (o || O || (B ? Z.some((ge, ve) => st(ge, K[ve])) : st(Z, K))) {
          w && w();
          const ge = wt;
          wt = a;
          try {
            const ve = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              K === fs ? void 0 : B && K[0] === fs ? [] : K,
              C
            ];
            K = Z, c ? c(t, 3, ve) : (
              // @ts-expect-error
              t(...ve)
            );
          } finally {
            wt = ge;
          }
        }
      } else
        a.run();
  };
  return i && i(q), a = new Ao(h), a.scheduler = l ? () => l(q, !1) : q, C = (N) => pl(N, !1, a), w = a.onStop = () => {
    const N = ys.get(a);
    if (N) {
      if (c)
        c(N, 4);
      else
        for (const Z of N) Z();
      ys.delete(a);
    }
  }, t ? n ? q(!0) : K = a.run() : l ? l(q.bind(null, !0), !0) : a.run(), D.pause = a.pause.bind(a), D.resume = a.resume.bind(a), D.stop = D, D;
}
function ze(e, t = 1 / 0, s) {
  if (t <= 0 || !ce(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, we(e))
    ze(e.value, t, s);
  else if (U(e))
    for (let n = 0; n < e.length; n++)
      ze(e[n], t, s);
  else if (wo(e) || $t(e))
    e.forEach((n) => {
      ze(n, t, s);
    });
  else if (Co(e)) {
    for (const n in e)
      ze(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && ze(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function os(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (o) {
    Os(o, t, s);
  }
}
function Ye(e, t, s, n) {
  if (te(e)) {
    const o = os(e, t, s, n);
    return o && xo(o) && o.catch((r) => {
      Os(r, t, s);
    }), o;
  }
  if (U(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(Ye(e[r], t, s, n));
    return o;
  }
}
function Os(e, t, s, n = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || oe;
  if (t) {
    let i = t.parent;
    const c = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; i; ) {
      const a = i.ec;
      if (a) {
        for (let h = 0; h < a.length; h++)
          if (a[h](e, c, f) === !1)
            return;
      }
      i = i.parent;
    }
    if (r) {
      ot(), os(r, null, 10, [
        e,
        c,
        f
      ]), rt();
      return;
    }
  }
  gl(e, s, o, n, l);
}
function gl(e, t, s, n = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const be = [];
let Be = -1;
const Ft = [];
let et = null, kt = 0;
const Wo = /* @__PURE__ */ Promise.resolve();
let bs = null;
function At(e) {
  const t = bs || Wo;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function vl(e) {
  let t = Be + 1, s = be.length;
  for (; t < s; ) {
    const n = t + s >>> 1, o = be[n], r = Zt(o);
    r < e || r === e && o.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Mn(e) {
  if (!(e.flags & 1)) {
    const t = Zt(e), s = be[be.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Zt(s) ? be.push(e) : be.splice(vl(t), 0, e), e.flags |= 1, Xo();
  }
}
function Xo() {
  bs || (bs = Wo.then(Go));
}
function _l(e) {
  U(e) ? Ft.push(...e) : et && e.id === -1 ? et.splice(kt + 1, 0, e) : e.flags & 1 || (Ft.push(e), e.flags |= 1), Xo();
}
function Bn(e, t, s = Be + 1) {
  for (; s < be.length; s++) {
    const n = be[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      be.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function zo(e) {
  if (Ft.length) {
    const t = [...new Set(Ft)].sort(
      (s, n) => Zt(s) - Zt(n)
    );
    if (Ft.length = 0, et) {
      et.push(...t);
      return;
    }
    for (et = t, kt = 0; kt < et.length; kt++) {
      const s = et[kt];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    et = null, kt = 0;
  }
}
const Zt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Go(e) {
  try {
    for (Be = 0; Be < be.length; Be++) {
      const t = be[Be];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), os(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Be < be.length; Be++) {
      const t = be[Be];
      t && (t.flags &= -2);
    }
    Be = -1, be.length = 0, zo(), bs = null, (be.length || Ft.length) && Go();
  }
}
let ke = null, Jo = null;
function ws(e) {
  const t = ke;
  return ke = e, Jo = e && e.type.__scopeId || null, t;
}
function yl(e, t = ke, s) {
  if (!t || e._n)
    return e;
  const n = (...o) => {
    n._d && Kn(-1);
    const r = ws(t);
    let l;
    try {
      l = e(...o);
    } finally {
      ws(r), n._d && Kn(1);
    }
    return l;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ds(e, t) {
  if (ke === null)
    return e;
  const s = Ns(ke), n = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, l, i, c = oe] = t[o];
    r && (te(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && ze(l), n.push({
      dir: r,
      instance: s,
      value: l,
      oldValue: void 0,
      arg: i,
      modifiers: c
    }));
  }
  return e;
}
function yt(e, t, s, n) {
  const o = e.dirs, r = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    r && (i.oldValue = r[l].value);
    let c = i.dir[n];
    c && (ot(), Ye(c, s, 8, [
      e.el,
      i,
      e,
      t
    ]), rt());
  }
}
const bl = Symbol("_vte"), wl = (e) => e.__isTeleport, xl = Symbol("_leaveCb");
function En(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, En(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Sl(e, t) {
  return te(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    je({ name: e.name }, t, { setup: e })
  ) : e;
}
function Cl(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const xs = /* @__PURE__ */ new WeakMap();
function Xt(e, t, s, n, o = !1) {
  if (U(e)) {
    e.forEach(
      (O, B) => Xt(
        O,
        t && (U(t) ? t[B] : t),
        s,
        n,
        o
      )
    );
    return;
  }
  if (zt(n) && !o) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Xt(e, t, s, n.component.subTree);
    return;
  }
  const r = n.shapeFlag & 4 ? Ns(n.component) : n.el, l = o ? null : r, { i, r: c } = e, f = t && t.r, a = i.refs === oe ? i.refs = {} : i.refs, h = i.setupState, w = J(h), C = h === oe ? yo : (O) => ee(w, O);
  if (f != null && f !== c) {
    if (Vn(t), he(f))
      a[f] = null, C(f) && (h[f] = null);
    else if (we(f)) {
      f.value = null;
      const O = t;
      O.k && (a[O.k] = null);
    }
  }
  if (te(c))
    os(c, i, 12, [l, a]);
  else {
    const O = he(c), B = we(c);
    if (O || B) {
      const G = () => {
        if (e.f) {
          const D = O ? C(c) ? h[c] : a[c] : c.value;
          if (o)
            U(D) && bo(D, r);
          else if (U(D))
            D.includes(r) || D.push(r);
          else if (O)
            a[c] = [r], C(c) && (h[c] = a[c]);
          else {
            const K = [r];
            c.value = K, e.k && (a[e.k] = K);
          }
        } else O ? (a[c] = l, C(c) && (h[c] = l)) : B && (c.value = l, e.k && (a[e.k] = l));
      };
      if (l) {
        const D = () => {
          G(), xs.delete(e);
        };
        D.id = -1, xs.set(e, D), Ce(D, s);
      } else
        Vn(e), G();
    }
  }
}
function Vn(e) {
  const t = xs.get(e);
  t && (t.flags |= 8, xs.delete(e));
}
ks().requestIdleCallback;
ks().cancelIdleCallback;
const zt = (e) => !!e.type.__asyncLoader, Ml = (e) => e.type.__isKeepAlive;
function El(e, t, s = at, n = !1) {
  if (s) {
    const o = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...l) => {
      ot();
      const i = An(s), c = Ye(t, s, e, l);
      return i(), rt(), c;
    });
    return n ? o.unshift(r) : o.push(r), r;
  }
}
const Yo = (e) => (t, s = at) => {
  (!ts || e === "sp") && El(e, (...n) => t(...n), s);
}, Tl = Yo("m"), Il = Yo("um"), kl = Symbol.for("v-ndc");
function ae(e, t, s, n) {
  let o;
  const r = s, l = U(e);
  if (l || he(e)) {
    const i = l && Nt(e);
    let c = !1, f = !1;
    i && (c = !Ae(e), f = lt(e), e = As(e)), o = new Array(e.length);
    for (let a = 0, h = e.length; a < h; a++)
      o[a] = t(
        c ? f ? _s(pe(e[a])) : pe(e[a]) : e[a],
        a,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let i = 0; i < e; i++)
      o[i] = t(i + 1, i, void 0, r);
  } else if (ce(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (i, c) => t(i, c, void 0, r)
      );
    else {
      const i = Object.keys(e);
      o = new Array(i.length);
      for (let c = 0, f = i.length; c < f; c++) {
        const a = i[c];
        o[c] = t(e[a], a, c, r);
      }
    }
  else
    o = [];
  return o;
}
const nn = (e) => e ? dr(e) ? Ns(e) : nn(e.parent) : null, Gt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ je(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => nn(e.parent),
    $root: (e) => nn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Mn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = At.bind(e.proxy)),
    $watch: (e) => xt
  })
), Us = (e, t) => e !== oe && !e.__isScriptSetup && ee(e, t), Al = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: o, props: r, accessCache: l, type: i, appContext: c } = e;
    let f;
    if (t[0] !== "$") {
      const C = l[t];
      if (C !== void 0)
        switch (C) {
          case 1:
            return n[t];
          case 2:
            return o[t];
          case 4:
            return s[t];
          case 3:
            return r[t];
        }
      else {
        if (Us(n, t))
          return l[t] = 1, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && ee(f, t)
        )
          return l[t] = 3, r[t];
        if (s !== oe && ee(s, t))
          return l[t] = 4, s[t];
        l[t] = 0;
      }
    }
    const a = Gt[t];
    let h, w;
    if (a)
      return t === "$attrs" && me(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (h = i.__cssModules) && (h = h[t])
    )
      return h;
    if (s !== oe && ee(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      w = c.config.globalProperties, ee(w, t)
    )
      return w[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: o, ctx: r } = e;
    return Us(o, t) ? (o[t] = s, !0) : ee(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: o, propsOptions: r, type: l }
  }, i) {
    let c, f;
    return !!(s[i] || Us(t, i) || (c = r[0]) && ee(c, i) || ee(n, i) || ee(Gt, i) || ee(o.config.globalProperties, i) || (f = l.__cssModules) && f[i]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : ee(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function Qo() {
  return {
    app: null,
    config: {
      isNativeTag: yo,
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
let Ol = 0;
function Rl(e, t) {
  return function(n, o = null) {
    te(n) || (n = je({}, n)), o != null && !ce(o) && (o = null);
    const r = Qo(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let c = !1;
    const f = r.app = {
      _uid: Ol++,
      _component: n,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: gi,
      get config() {
        return r.config;
      },
      set config(a) {
      },
      use(a, ...h) {
        return l.has(a) || (a && te(a.install) ? (l.add(a), a.install(f, ...h)) : te(a) && (l.add(a), a(f, ...h))), f;
      },
      mixin(a) {
        return f;
      },
      component(a, h) {
        return h ? (r.components[a] = h, f) : r.components[a];
      },
      directive(a, h) {
        return h ? (r.directives[a] = h, f) : r.directives[a];
      },
      mount(a, h, w) {
        if (!c) {
          const C = f._ceVNode || Je(n, o);
          return C.appContext = r, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(C, a, w), c = !0, f._container = a, a.__vue_app__ = f, Ns(C.component);
        }
      },
      onUnmount(a) {
        i.push(a);
      },
      unmount() {
        c && (Ye(
          i,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(a, h) {
        return r.provides[a] = h, f;
      },
      runWithContext(a) {
        const h = Lt;
        Lt = f;
        try {
          return a();
        } finally {
          Lt = h;
        }
      }
    };
    return f;
  };
}
let Lt = null;
function $l(e, t, s = !1) {
  const n = ui();
  if (n || Lt) {
    let o = Lt ? Lt._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return s && te(t) ? t.call(n && n.proxy) : t;
  }
}
const Zo = {}, er = () => Object.create(Zo), tr = (e) => Object.getPrototypeOf(e) === Zo;
function Nl(e, t, s, n = !1) {
  const o = {}, r = er();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), sr(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  s ? e.props = n ? o : ll(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function Fl(e, t, s, n) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, i = J(o), [c] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const a = e.vnode.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        let w = a[h];
        if (Rs(e.emitsOptions, w))
          continue;
        const C = t[w];
        if (c)
          if (ee(r, w))
            C !== r[w] && (r[w] = C, f = !0);
          else {
            const O = nt(w);
            o[O] = on(
              c,
              i,
              O,
              C,
              e,
              !1
            );
          }
        else
          C !== r[w] && (r[w] = C, f = !0);
      }
    }
  } else {
    sr(e, t, o, r) && (f = !0);
    let a;
    for (const h in i)
      (!t || // for camelCase
      !ee(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = ut(h)) === h || !ee(t, a))) && (c ? s && // for camelCase
      (s[h] !== void 0 || // for kebab-case
      s[a] !== void 0) && (o[h] = on(
        c,
        i,
        h,
        void 0,
        e,
        !0
      )) : delete o[h]);
    if (r !== i)
      for (const h in r)
        (!t || !ee(t, h)) && (delete r[h], f = !0);
  }
  f && Xe(e.attrs, "set", "");
}
function sr(e, t, s, n) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let c in t) {
      if (Ut(c))
        continue;
      const f = t[c];
      let a;
      o && ee(o, a = nt(c)) ? !r || !r.includes(a) ? s[a] = f : (i || (i = {}))[a] = f : Rs(e.emitsOptions, c) || (!(c in n) || f !== n[c]) && (n[c] = f, l = !0);
    }
  if (r) {
    const c = J(s), f = i || oe;
    for (let a = 0; a < r.length; a++) {
      const h = r[a];
      s[h] = on(
        o,
        c,
        h,
        f[h],
        e,
        !ee(f, h)
      );
    }
  }
  return l;
}
function on(e, t, s, n, o, r) {
  const l = e[s];
  if (l != null) {
    const i = ee(l, "default");
    if (i && n === void 0) {
      const c = l.default;
      if (l.type !== Function && !l.skipFactory && te(c)) {
        const { propsDefaults: f } = o;
        if (s in f)
          n = f[s];
        else {
          const a = An(o);
          n = f[s] = c.call(
            null,
            t
          ), a();
        }
      } else
        n = c;
      o.ce && o.ce._setProp(s, n);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !i ? n = !1 : l[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === ut(s)) && (n = !0));
  }
  return n;
}
function Ll(e, t, s = !1) {
  const n = t.propsCache, o = n.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return ce(e) && n.set(e, Rt), Rt;
  if (U(r))
    for (let f = 0; f < r.length; f++) {
      const a = nt(r[f]);
      jn(a) && (l[a] = oe);
    }
  else if (r)
    for (const f in r) {
      const a = nt(f);
      if (jn(a)) {
        const h = r[f], w = l[a] = U(h) || te(h) ? { type: h } : je({}, h), C = w.type;
        let O = !1, B = !0;
        if (U(C))
          for (let G = 0; G < C.length; ++G) {
            const D = C[G], K = te(D) && D.name;
            if (K === "Boolean") {
              O = !0;
              break;
            } else K === "String" && (B = !1);
          }
        else
          O = te(C) && C.name === "Boolean";
        w[
          0
          /* shouldCast */
        ] = O, w[
          1
          /* shouldCastTrue */
        ] = B, (O || ee(w, "default")) && i.push(a);
      }
    }
  const c = [l, i];
  return ce(e) && n.set(e, c), c;
}
function jn(e) {
  return e[0] !== "$" && !Ut(e);
}
const Tn = (e) => e === "_" || e === "_ctx" || e === "$stable", In = (e) => U(e) ? e.map(Ve) : [Ve(e)], Dl = (e, t, s) => {
  if (t._n)
    return t;
  const n = yl((...o) => In(t(...o)), s);
  return n._c = !1, n;
}, nr = (e, t, s) => {
  const n = e._ctx;
  for (const o in e) {
    if (Tn(o)) continue;
    const r = e[o];
    if (te(r))
      t[o] = Dl(o, r, n);
    else if (r != null) {
      const l = In(r);
      t[o] = () => l;
    }
  }
}, or = (e, t) => {
  const s = In(t);
  e.slots.default = () => s;
}, rr = (e, t, s) => {
  for (const n in t)
    (s || !Tn(n)) && (e[n] = t[n]);
}, Pl = (e, t, s) => {
  const n = e.slots = er();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (rr(n, t, s), s && Eo(n, "_", o, !0)) : nr(t, n);
  } else t && or(e, t);
}, Bl = (e, t, s) => {
  const { vnode: n, slots: o } = e;
  let r = !0, l = oe;
  if (n.shapeFlag & 32) {
    const i = t._;
    i ? s && i === 1 ? r = !1 : rr(o, t, s) : (r = !t.$stable, nr(t, o)), l = t;
  } else t && (or(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !Tn(i) && l[i] == null && delete o[i];
}, Ce = ti;
function Vl(e) {
  return jl(e);
}
function jl(e, t) {
  const s = ks();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: o,
    patchProp: r,
    createElement: l,
    createText: i,
    createComment: c,
    setText: f,
    setElementText: a,
    parentNode: h,
    nextSibling: w,
    setScopeId: C = xt,
    insertStaticContent: O
  } = e, B = (u, d, m, S = null, b = null, _ = null, T = void 0, E = null, M = !!d.dynamicChildren) => {
    if (u === d)
      return;
    u && !Ht(u, d) && (S = Le(u), Fe(u, b, _, !0), u = null), d.patchFlag === -2 && (M = !1, d.dynamicChildren = null);
    const { type: x, ref: P, shapeFlag: k } = d;
    switch (x) {
      case $s:
        G(u, d, m, S);
        break;
      case it:
        D(u, d, m, S);
        break;
      case Ws:
        u == null && K(d, m, S, T);
        break;
      case X:
        Ct(
          u,
          d,
          m,
          S,
          b,
          _,
          T,
          E,
          M
        );
        break;
      default:
        k & 1 ? Z(
          u,
          d,
          m,
          S,
          b,
          _,
          T,
          E,
          M
        ) : k & 6 ? Mt(
          u,
          d,
          m,
          S,
          b,
          _,
          T,
          E,
          M
        ) : (k & 64 || k & 128) && x.process(
          u,
          d,
          m,
          S,
          b,
          _,
          T,
          E,
          M,
          gt
        );
    }
    P != null && b ? Xt(P, u && u.ref, _, d || u, !d) : P == null && u && u.ref != null && Xt(u.ref, null, _, u, !0);
  }, G = (u, d, m, S) => {
    if (u == null)
      n(
        d.el = i(d.children),
        m,
        S
      );
    else {
      const b = d.el = u.el;
      d.children !== u.children && f(b, d.children);
    }
  }, D = (u, d, m, S) => {
    u == null ? n(
      d.el = c(d.children || ""),
      m,
      S
    ) : d.el = u.el;
  }, K = (u, d, m, S) => {
    [u.el, u.anchor] = O(
      u.children,
      d,
      m,
      S,
      u.el,
      u.anchor
    );
  }, q = ({ el: u, anchor: d }, m, S) => {
    let b;
    for (; u && u !== d; )
      b = w(u), n(u, m, S), u = b;
    n(d, m, S);
  }, N = ({ el: u, anchor: d }) => {
    let m;
    for (; u && u !== d; )
      m = w(u), o(u), u = m;
    o(d);
  }, Z = (u, d, m, S, b, _, T, E, M) => {
    if (d.type === "svg" ? T = "svg" : d.type === "math" && (T = "mathml"), u == null)
      ge(
        d,
        m,
        S,
        b,
        _,
        T,
        E,
        M
      );
    else {
      const x = u.el && u.el._isVueCE ? u.el : null;
      try {
        x && x._beginPatch(), ft(
          u,
          d,
          b,
          _,
          T,
          E,
          M
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, ge = (u, d, m, S, b, _, T, E) => {
    let M, x;
    const { props: P, shapeFlag: k, transition: L, dirs: V } = u;
    if (M = u.el = l(
      u.type,
      _,
      P && P.is,
      P
    ), k & 8 ? a(M, u.children) : k & 16 && Oe(
      u.children,
      M,
      null,
      S,
      b,
      Ks(u, _),
      T,
      E
    ), V && yt(u, null, S, "created"), ve(M, u, u.scopeId, T, S), P) {
      for (const Q in P)
        Q !== "value" && !Ut(Q) && r(M, Q, null, P[Q], _, S);
      "value" in P && r(M, "value", null, P.value, _), (x = P.onVnodeBeforeMount) && Pe(x, S, u);
    }
    V && yt(u, null, S, "beforeMount");
    const H = Hl(b, L);
    H && L.beforeEnter(M), n(M, d, m), ((x = P && P.onVnodeMounted) || H || V) && Ce(() => {
      x && Pe(x, S, u), H && L.enter(M), V && yt(u, null, S, "mounted");
    }, b);
  }, ve = (u, d, m, S, b) => {
    if (m && C(u, m), S)
      for (let _ = 0; _ < S.length; _++)
        C(u, S[_]);
    if (b) {
      let _ = b.subTree;
      if (d === _ || ar(_.type) && (_.ssContent === d || _.ssFallback === d)) {
        const T = b.vnode;
        ve(
          u,
          T,
          T.scopeId,
          T.slotScopeIds,
          b.parent
        );
      }
    }
  }, Oe = (u, d, m, S, b, _, T, E, M = 0) => {
    for (let x = M; x < u.length; x++) {
      const P = u[x] = E ? tt(u[x]) : Ve(u[x]);
      B(
        null,
        P,
        d,
        m,
        S,
        b,
        _,
        T,
        E
      );
    }
  }, ft = (u, d, m, S, b, _, T) => {
    const E = d.el = u.el;
    let { patchFlag: M, dynamicChildren: x, dirs: P } = d;
    M |= u.patchFlag & 16;
    const k = u.props || oe, L = d.props || oe;
    let V;
    if (m && bt(m, !1), (V = L.onVnodeBeforeUpdate) && Pe(V, m, d, u), P && yt(d, u, m, "beforeUpdate"), m && bt(m, !0), (k.innerHTML && L.innerHTML == null || k.textContent && L.textContent == null) && a(E, ""), x ? fe(
      u.dynamicChildren,
      x,
      E,
      m,
      S,
      Ks(d, b),
      _
    ) : T || _e(
      u,
      d,
      E,
      null,
      m,
      S,
      Ks(d, b),
      _,
      !1
    ), M > 0) {
      if (M & 16)
        dt(E, k, L, m, b);
      else if (M & 2 && k.class !== L.class && r(E, "class", null, L.class, b), M & 4 && r(E, "style", k.style, L.style, b), M & 8) {
        const H = d.dynamicProps;
        for (let Q = 0; Q < H.length; Q++) {
          const z = H[Q], ue = k[z], le = L[z];
          (le !== ue || z === "value") && r(E, z, ue, le, b, m);
        }
      }
      M & 1 && u.children !== d.children && a(E, d.children);
    } else !T && x == null && dt(E, k, L, m, b);
    ((V = L.onVnodeUpdated) || P) && Ce(() => {
      V && Pe(V, m, d, u), P && yt(d, u, m, "updated");
    }, S);
  }, fe = (u, d, m, S, b, _, T) => {
    for (let E = 0; E < d.length; E++) {
      const M = u[E], x = d[E], P = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        M.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (M.type === X || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ht(M, x) || // - In the case of a component, it could contain anything.
        M.shapeFlag & 198) ? h(M.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          m
        )
      );
      B(
        M,
        x,
        P,
        null,
        S,
        b,
        _,
        T,
        !0
      );
    }
  }, dt = (u, d, m, S, b) => {
    if (d !== m) {
      if (d !== oe)
        for (const _ in d)
          !Ut(_) && !(_ in m) && r(
            u,
            _,
            d[_],
            null,
            b,
            S
          );
      for (const _ in m) {
        if (Ut(_)) continue;
        const T = m[_], E = d[_];
        T !== E && _ !== "value" && r(u, _, E, T, b, S);
      }
      "value" in m && r(u, "value", d.value, m.value, b);
    }
  }, Ct = (u, d, m, S, b, _, T, E, M) => {
    const x = d.el = u ? u.el : i(""), P = d.anchor = u ? u.anchor : i("");
    let { patchFlag: k, dynamicChildren: L, slotScopeIds: V } = d;
    V && (E = E ? E.concat(V) : V), u == null ? (n(x, m, S), n(P, m, S), Oe(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      m,
      P,
      b,
      _,
      T,
      E,
      M
    )) : k > 0 && k & 64 && L && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren ? (fe(
      u.dynamicChildren,
      L,
      m,
      b,
      _,
      T,
      E
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || b && d === b.subTree) && lr(
      u,
      d,
      !0
      /* shallow */
    )) : _e(
      u,
      d,
      m,
      P,
      b,
      _,
      T,
      E,
      M
    );
  }, Mt = (u, d, m, S, b, _, T, E, M) => {
    d.slotScopeIds = E, u == null ? d.shapeFlag & 512 ? b.ctx.activate(
      d,
      m,
      S,
      T,
      M
    ) : ht(
      d,
      m,
      S,
      b,
      _,
      T,
      M
    ) : He(u, d, M);
  }, ht = (u, d, m, S, b, _, T) => {
    const E = u.component = ci(
      u,
      S,
      b
    );
    if (Ml(u) && (E.ctx.renderer = gt), fi(E, !1, T), E.asyncDep) {
      if (b && b.registerDep(E, rs, T), !u.el) {
        const M = E.subTree = Je(it);
        D(null, M, d, m), u.placeholder = M.el;
      }
    } else
      rs(
        E,
        u,
        d,
        m,
        b,
        _,
        T
      );
  }, He = (u, d, m) => {
    const S = d.component = u.component;
    if (Zl(u, d, m))
      if (S.asyncDep && !S.asyncResolved) {
        Pt(S, d, m);
        return;
      } else
        S.next = d, S.update();
    else
      d.el = u.el, S.vnode = d;
  }, rs = (u, d, m, S, b, _, T) => {
    const E = () => {
      if (u.isMounted) {
        let { next: k, bu: L, u: V, parent: H, vnode: Q } = u;
        {
          const ye = ir(u);
          if (ye) {
            k && (k.el = Q.el, Pt(u, k, T)), ye.asyncDep.then(() => {
              u.isUnmounted || E();
            });
            return;
          }
        }
        let z = k, ue;
        bt(u, !1), k ? (k.el = Q.el, Pt(u, k, T)) : k = Q, L && ps(L), (ue = k.props && k.props.onVnodeBeforeUpdate) && Pe(ue, H, k, Q), bt(u, !0);
        const le = qn(u), Se = u.subTree;
        u.subTree = le, B(
          Se,
          le,
          // parent may have changed if it's in a teleport
          h(Se.el),
          // anchor may have changed if it's in a fragment
          Le(Se),
          u,
          b,
          _
        ), k.el = le.el, z === null && ei(u, le.el), V && Ce(V, b), (ue = k.props && k.props.onVnodeUpdated) && Ce(
          () => Pe(ue, H, k, Q),
          b
        );
      } else {
        let k;
        const { el: L, props: V } = d, { bm: H, m: Q, parent: z, root: ue, type: le } = u, Se = zt(d);
        bt(u, !1), H && ps(H), !Se && (k = V && V.onVnodeBeforeMount) && Pe(k, z, d), bt(u, !0);
        {
          ue.ce && // @ts-expect-error _def is private
          ue.ce._def.shadowRoot !== !1 && ue.ce._injectChildStyle(le);
          const ye = u.subTree = qn(u);
          B(
            null,
            ye,
            m,
            S,
            u,
            b,
            _
          ), d.el = ye.el;
        }
        if (Q && Ce(Q, b), !Se && (k = V && V.onVnodeMounted)) {
          const ye = d;
          Ce(
            () => Pe(k, z, ye),
            b
          );
        }
        (d.shapeFlag & 256 || z && zt(z.vnode) && z.vnode.shapeFlag & 256) && u.a && Ce(u.a, b), u.isMounted = !0, d = m = S = null;
      }
    };
    u.scope.on();
    const M = u.effect = new Ao(E);
    u.scope.off();
    const x = u.update = M.run.bind(M), P = u.job = M.runIfDirty.bind(M);
    P.i = u, P.id = u.uid, M.scheduler = () => Mn(P), bt(u, !0), x();
  }, Pt = (u, d, m) => {
    d.component = u;
    const S = u.vnode.props;
    u.vnode = d, u.next = null, Fl(u, d.props, S, m), Bl(u, d.children, m), ot(), Bn(u), rt();
  }, _e = (u, d, m, S, b, _, T, E, M = !1) => {
    const x = u && u.children, P = u ? u.shapeFlag : 0, k = d.children, { patchFlag: L, shapeFlag: V } = d;
    if (L > 0) {
      if (L & 128) {
        Re(
          x,
          k,
          m,
          S,
          b,
          _,
          T,
          E,
          M
        );
        return;
      } else if (L & 256) {
        Ee(
          x,
          k,
          m,
          S,
          b,
          _,
          T,
          E,
          M
        );
        return;
      }
    }
    V & 8 ? (P & 16 && mt(x, b, _), k !== x && a(m, k)) : P & 16 ? V & 16 ? Re(
      x,
      k,
      m,
      S,
      b,
      _,
      T,
      E,
      M
    ) : mt(x, b, _, !0) : (P & 8 && a(m, ""), V & 16 && Oe(
      k,
      m,
      S,
      b,
      _,
      T,
      E,
      M
    ));
  }, Ee = (u, d, m, S, b, _, T, E, M) => {
    u = u || Rt, d = d || Rt;
    const x = u.length, P = d.length, k = Math.min(x, P);
    let L;
    for (L = 0; L < k; L++) {
      const V = d[L] = M ? tt(d[L]) : Ve(d[L]);
      B(
        u[L],
        V,
        m,
        null,
        b,
        _,
        T,
        E,
        M
      );
    }
    x > P ? mt(
      u,
      b,
      _,
      !0,
      !1,
      k
    ) : Oe(
      d,
      m,
      S,
      b,
      _,
      T,
      E,
      M,
      k
    );
  }, Re = (u, d, m, S, b, _, T, E, M) => {
    let x = 0;
    const P = d.length;
    let k = u.length - 1, L = P - 1;
    for (; x <= k && x <= L; ) {
      const V = u[x], H = d[x] = M ? tt(d[x]) : Ve(d[x]);
      if (Ht(V, H))
        B(
          V,
          H,
          m,
          null,
          b,
          _,
          T,
          E,
          M
        );
      else
        break;
      x++;
    }
    for (; x <= k && x <= L; ) {
      const V = u[k], H = d[L] = M ? tt(d[L]) : Ve(d[L]);
      if (Ht(V, H))
        B(
          V,
          H,
          m,
          null,
          b,
          _,
          T,
          E,
          M
        );
      else
        break;
      k--, L--;
    }
    if (x > k) {
      if (x <= L) {
        const V = L + 1, H = V < P ? d[V].el : S;
        for (; x <= L; )
          B(
            null,
            d[x] = M ? tt(d[x]) : Ve(d[x]),
            m,
            H,
            b,
            _,
            T,
            E,
            M
          ), x++;
      }
    } else if (x > L)
      for (; x <= k; )
        Fe(u[x], b, _, !0), x++;
    else {
      const V = x, H = x, Q = /* @__PURE__ */ new Map();
      for (x = H; x <= L; x++) {
        const F = d[x] = M ? tt(d[x]) : Ve(d[x]);
        F.key != null && Q.set(F.key, x);
      }
      let z, ue = 0;
      const le = L - H + 1;
      let Se = !1, ye = 0;
      const y = new Array(le);
      for (x = 0; x < le; x++) y[x] = 0;
      for (x = V; x <= k; x++) {
        const F = u[x];
        if (ue >= le) {
          Fe(F, b, _, !0);
          continue;
        }
        let j;
        if (F.key != null)
          j = Q.get(F.key);
        else
          for (z = H; z <= L; z++)
            if (y[z - H] === 0 && Ht(F, d[z])) {
              j = z;
              break;
            }
        j === void 0 ? Fe(F, b, _, !0) : (y[j - H] = x + 1, j >= ye ? ye = j : Se = !0, B(
          F,
          d[j],
          m,
          null,
          b,
          _,
          T,
          E,
          M
        ), ue++);
      }
      const p = Se ? ql(y) : Rt;
      for (z = p.length - 1, x = le - 1; x >= 0; x--) {
        const F = H + x, j = d[F], g = d[F + 1], I = F + 1 < P ? (
          // #13559, fallback to el placeholder for unresolved async component
          g.el || g.placeholder
        ) : S;
        y[x] === 0 ? B(
          null,
          j,
          m,
          I,
          b,
          _,
          T,
          E,
          M
        ) : Se && (z < 0 || x !== p[z] ? pt(j, m, I, 2) : z--);
      }
    }
  }, pt = (u, d, m, S, b = null) => {
    const { el: _, type: T, transition: E, children: M, shapeFlag: x } = u;
    if (x & 6) {
      pt(u.component.subTree, d, m, S);
      return;
    }
    if (x & 128) {
      u.suspense.move(d, m, S);
      return;
    }
    if (x & 64) {
      T.move(u, d, m, gt);
      return;
    }
    if (T === X) {
      n(_, d, m);
      for (let k = 0; k < M.length; k++)
        pt(M[k], d, m, S);
      n(u.anchor, d, m);
      return;
    }
    if (T === Ws) {
      q(u, d, m);
      return;
    }
    if (S !== 2 && x & 1 && E)
      if (S === 0)
        E.beforeEnter(_), n(_, d, m), Ce(() => E.enter(_), b);
      else {
        const { leave: k, delayLeave: L, afterLeave: V } = E, H = () => {
          u.ctx.isUnmounted ? o(_) : n(_, d, m);
        }, Q = () => {
          _._isLeaving && _[xl](
            !0
            /* cancelled */
          ), k(_, () => {
            H(), V && V();
          });
        };
        L ? L(_, H, Q) : Q();
      }
    else
      n(_, d, m);
  }, Fe = (u, d, m, S = !1, b = !1) => {
    const {
      type: _,
      props: T,
      ref: E,
      children: M,
      dynamicChildren: x,
      shapeFlag: P,
      patchFlag: k,
      dirs: L,
      cacheIndex: V
    } = u;
    if (k === -2 && (b = !1), E != null && (ot(), Xt(E, null, m, u, !0), rt()), V != null && (d.renderCache[V] = void 0), P & 256) {
      d.ctx.deactivate(u);
      return;
    }
    const H = P & 1 && L, Q = !zt(u);
    let z;
    if (Q && (z = T && T.onVnodeBeforeUnmount) && Pe(z, d, u), P & 6)
      Ls(u.component, m, S);
    else {
      if (P & 128) {
        u.suspense.unmount(m, S);
        return;
      }
      H && yt(u, null, d, "beforeUnmount"), P & 64 ? u.type.remove(
        u,
        d,
        m,
        gt,
        S
      ) : x && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !x.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== X || k > 0 && k & 64) ? mt(
        x,
        d,
        m,
        !1,
        !0
      ) : (_ === X && k & 384 || !b && P & 16) && mt(M, d, m), S && Et(u);
    }
    (Q && (z = T && T.onVnodeUnmounted) || H) && Ce(() => {
      z && Pe(z, d, u), H && yt(u, null, d, "unmounted");
    }, m);
  }, Et = (u) => {
    const { type: d, el: m, anchor: S, transition: b } = u;
    if (d === X) {
      Bt(m, S);
      return;
    }
    if (d === Ws) {
      N(u);
      return;
    }
    const _ = () => {
      o(m), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (u.shapeFlag & 1 && b && !b.persisted) {
      const { leave: T, delayLeave: E } = b, M = () => T(m, _);
      E ? E(u.el, _, M) : M();
    } else
      _();
  }, Bt = (u, d) => {
    let m;
    for (; u !== d; )
      m = w(u), o(u), u = m;
    o(d);
  }, Ls = (u, d, m) => {
    const { bum: S, scope: b, job: _, subTree: T, um: E, m: M, a: x } = u;
    Hn(M), Hn(x), S && ps(S), b.stop(), _ && (_.flags |= 8, Fe(T, u, d, m)), E && Ce(E, d), Ce(() => {
      u.isUnmounted = !0;
    }, d);
  }, mt = (u, d, m, S = !1, b = !1, _ = 0) => {
    for (let T = _; T < u.length; T++)
      Fe(u[T], d, m, S, b);
  }, Le = (u) => {
    if (u.shapeFlag & 6)
      return Le(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const d = w(u.anchor || u.el), m = d && d[bl];
    return m ? w(m) : d;
  };
  let Vt = !1;
  const ls = (u, d, m) => {
    u == null ? d._vnode && Fe(d._vnode, null, null, !0) : B(
      d._vnode || null,
      u,
      d,
      null,
      null,
      null,
      m
    ), d._vnode = u, Vt || (Vt = !0, Bn(), zo(), Vt = !1);
  }, gt = {
    p: B,
    um: Fe,
    m: pt,
    r: Et,
    mt: ht,
    mc: Oe,
    pc: _e,
    pbc: fe,
    n: Le,
    o: e
  };
  return {
    render: ls,
    hydrate: void 0,
    createApp: Rl(ls)
  };
}
function Ks({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function bt({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Hl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function lr(e, t, s = !1) {
  const n = e.children, o = t.children;
  if (U(n) && U(o))
    for (let r = 0; r < n.length; r++) {
      const l = n[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = tt(o[r]), i.el = l.el), !s && i.patchFlag !== -2 && lr(l, i)), i.type === $s && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === it && !i.el && (i.el = l.el);
    }
}
function ql(e) {
  const t = e.slice(), s = [0];
  let n, o, r, l, i;
  const c = e.length;
  for (n = 0; n < c; n++) {
    const f = e[n];
    if (f !== 0) {
      if (o = s[s.length - 1], e[o] < f) {
        t[n] = o, s.push(n);
        continue;
      }
      for (r = 0, l = s.length - 1; r < l; )
        i = r + l >> 1, e[s[i]] < f ? r = i + 1 : l = i;
      f < e[s[r]] && (r > 0 && (t[n] = s[r - 1]), s[r] = n);
    }
  }
  for (r = s.length, l = s[r - 1]; r-- > 0; )
    s[r] = l, l = t[l];
  return s;
}
function ir(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ir(t);
}
function Hn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Ul = Symbol.for("v-scx"), Kl = () => $l(Ul);
function Wl(e, t, s) {
  return Xl(e, t, s);
}
function Xl(e, t, s = oe) {
  const { immediate: n, deep: o, flush: r, once: l } = s, i = je({}, s), c = t && n || !t && r !== "post";
  let f;
  if (ts) {
    if (r === "sync") {
      const C = Kl();
      f = C.__watcherHandles || (C.__watcherHandles = []);
    } else if (!c) {
      const C = () => {
      };
      return C.stop = xt, C.resume = xt, C.pause = xt, C;
    }
  }
  const a = at;
  i.call = (C, O, B) => Ye(C, a, O, B);
  let h = !1;
  r === "post" ? i.scheduler = (C) => {
    Ce(C, a && a.suspense);
  } : r !== "sync" && (h = !0, i.scheduler = (C, O) => {
    O ? C() : Mn(C);
  }), i.augmentJob = (C) => {
    t && (C.flags |= 4), h && (C.flags |= 2, a && (C.id = a.uid, C.i = a));
  };
  const w = ml(e, t, i);
  return ts && (f ? f.push(w) : c && w()), w;
}
const zl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${nt(t)}Modifiers`] || e[`${ut(t)}Modifiers`];
function Gl(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || oe;
  let o = s;
  const r = t.startsWith("update:"), l = r && zl(n, t.slice(7));
  l && (l.trim && (o = s.map((a) => he(a) ? a.trim() : a)), l.number && (o = s.map(gn)));
  let i, c = n[i = Bs(t)] || // also try camelCase event handler (#2249)
  n[i = Bs(nt(t))];
  !c && r && (c = n[i = Bs(ut(t))]), c && Ye(
    c,
    e,
    6,
    o
  );
  const f = n[i + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, Ye(
      f,
      e,
      6,
      o
    );
  }
}
function Jl(e, t, s = !1) {
  const n = t.emitsCache, o = n.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let l = {};
  return r ? (U(r) ? r.forEach((i) => l[i] = null) : je(l, r), ce(e) && n.set(e, l), l) : (ce(e) && n.set(e, null), null);
}
function Rs(e, t) {
  return !e || !Es(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ee(e, t[0].toLowerCase() + t.slice(1)) || ee(e, ut(t)) || ee(e, t));
}
function qn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: o,
    propsOptions: [r],
    slots: l,
    attrs: i,
    emit: c,
    render: f,
    renderCache: a,
    props: h,
    data: w,
    setupState: C,
    ctx: O,
    inheritAttrs: B
  } = e, G = ws(e);
  let D, K;
  try {
    if (s.shapeFlag & 4) {
      const N = o || n, Z = N;
      D = Ve(
        f.call(
          Z,
          N,
          a,
          h,
          C,
          w,
          O
        )
      ), K = i;
    } else {
      const N = t;
      D = Ve(
        N.length > 1 ? N(
          h,
          { attrs: i, slots: l, emit: c }
        ) : N(
          h,
          null
        )
      ), K = t.props ? i : Yl(i);
    }
  } catch (N) {
    Jt.length = 0, Os(N, e, 1), D = Je(it);
  }
  let q = D;
  if (K && B !== !1) {
    const N = Object.keys(K), { shapeFlag: Z } = q;
    N.length && Z & 7 && (r && N.some(pn) && (K = Ql(
      K,
      r
    )), q = Dt(q, K, !1, !0));
  }
  return s.dirs && (q = Dt(q, null, !1, !0), q.dirs = q.dirs ? q.dirs.concat(s.dirs) : s.dirs), s.transition && En(q, s.transition), D = q, ws(G), D;
}
const Yl = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || Es(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Ql = (e, t) => {
  const s = {};
  for (const n in e)
    (!pn(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function Zl(e, t, s) {
  const { props: n, children: o, component: r } = e, { props: l, children: i, patchFlag: c } = t, f = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? Un(n, l, f) : !!l;
    if (c & 8) {
      const a = t.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        const w = a[h];
        if (l[w] !== n[w] && !Rs(f, w))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : n === l ? !1 : n ? l ? Un(n, l, f) : !0 : !!l;
  return !1;
}
function Un(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    if (t[r] !== e[r] && !Rs(s, r))
      return !0;
  }
  return !1;
}
function ei({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const ar = (e) => e.__isSuspense;
function ti(e, t) {
  t && t.pendingBranch ? U(e) ? t.effects.push(...e) : t.effects.push(e) : _l(e);
}
const X = Symbol.for("v-fgt"), $s = Symbol.for("v-txt"), it = Symbol.for("v-cmt"), Ws = Symbol.for("v-stc"), Jt = [];
let Me = null;
function A(e = !1) {
  Jt.push(Me = e ? null : []);
}
function si() {
  Jt.pop(), Me = Jt[Jt.length - 1] || null;
}
let es = 1;
function Kn(e, t = !1) {
  es += e, e < 0 && Me && t && (Me.hasOnce = !0);
}
function cr(e) {
  return e.dynamicChildren = es > 0 ? Me || Rt : null, si(), es > 0 && Me && Me.push(e), e;
}
function R(e, t, s, n, o, r) {
  return cr(
    v(
      e,
      t,
      s,
      n,
      o,
      r,
      !0
    )
  );
}
function ni(e, t, s, n, o) {
  return cr(
    Je(
      e,
      t,
      s,
      n,
      o,
      !0
    )
  );
}
function ur(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ht(e, t) {
  return e.type === t.type && e.key === t.key;
}
const fr = ({ key: e }) => e ?? null, ms = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? he(e) || we(e) || te(e) ? { i: ke, r: e, k: t, f: !!s } : e : null);
function v(e, t = null, s = null, n = 0, o = null, r = e === X ? 0 : 1, l = !1, i = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && fr(t),
    ref: t && ms(t),
    scopeId: Jo,
    slotScopeIds: null,
    children: s,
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
    patchFlag: n,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: ke
  };
  return i ? (kn(c, s), r & 128 && e.normalize(c)) : s && (c.shapeFlag |= he(s) ? 8 : 16), es > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Me && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Me.push(c), c;
}
const Je = oi;
function oi(e, t = null, s = null, n = 0, o = null, r = !1) {
  if ((!e || e === kl) && (e = it), ur(e)) {
    const i = Dt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && kn(i, s), es > 0 && !r && Me && (i.shapeFlag & 6 ? Me[Me.indexOf(e)] = i : Me.push(i)), i.patchFlag = -2, i;
  }
  if (mi(e) && (e = e.__vccOpts), t) {
    t = ri(t);
    let { class: i, style: c } = t;
    i && !he(i) && (t.class = We(i)), ce(c) && (Cn(c) && !U(c) && (c = je({}, c)), t.style = vn(c));
  }
  const l = he(e) ? 1 : ar(e) ? 128 : wl(e) ? 64 : ce(e) ? 4 : te(e) ? 2 : 0;
  return v(
    e,
    t,
    s,
    n,
    o,
    l,
    r,
    !0
  );
}
function ri(e) {
  return e ? Cn(e) || tr(e) ? je({}, e) : e : null;
}
function Dt(e, t, s = !1, n = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: c } = e, f = t ? li(o || {}, t) : o, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && fr(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && r ? U(r) ? r.concat(ms(t)) : [r, ms(t)] : ms(t)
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
    patchFlag: t && e.type !== X ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Dt(e.ssContent),
    ssFallback: e.ssFallback && Dt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return c && n && En(
    a,
    c.clone(a)
  ), a;
}
function $e(e = " ", t = 0) {
  return Je($s, null, e, t);
}
function ne(e = "", t = !1) {
  return t ? (A(), ni(it, null, e)) : Je(it, null, e);
}
function Ve(e) {
  return e == null || typeof e == "boolean" ? Je(it) : U(e) ? Je(
    X,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : ur(e) ? tt(e) : Je($s, null, String(e));
}
function tt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Dt(e);
}
function kn(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (U(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), kn(e, o()), o._c && (o._d = !0));
      return;
    } else {
      s = 32;
      const o = t._;
      !o && !tr(t) ? t._ctx = ke : o === 3 && ke && (ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else te(t) ? (t = { default: t, _ctx: ke }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [$e(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function li(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const o in n)
      if (o === "class")
        t.class !== n.class && (t.class = We([t.class, n.class]));
      else if (o === "style")
        t.style = vn([t.style, n.style]);
      else if (Es(o)) {
        const r = t[o], l = n[o];
        l && r !== l && !(U(r) && r.includes(l)) && (t[o] = r ? [].concat(r, l) : l);
      } else o !== "" && (t[o] = n[o]);
  }
  return t;
}
function Pe(e, t, s, n = null) {
  Ye(e, t, 7, [
    s,
    n
  ]);
}
const ii = Qo();
let ai = 0;
function ci(e, t, s) {
  const n = e.type, o = (t ? t.appContext : e.appContext) || ii, r = {
    uid: ai++,
    vnode: e,
    type: n,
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
    scope: new Vr(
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
    propsOptions: Ll(n, o),
    emitsOptions: Jl(n, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: oe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: oe,
    data: oe,
    props: oe,
    attrs: oe,
    slots: oe,
    refs: oe,
    setupState: oe,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Gl.bind(null, r), e.ce && e.ce(r), r;
}
let at = null;
const ui = () => at || ke;
let Ss, rn;
{
  const e = ks(), t = (s, n) => {
    let o;
    return (o = e[s]) || (o = e[s] = []), o.push(n), (r) => {
      o.length > 1 ? o.forEach((l) => l(r)) : o[0](r);
    };
  };
  Ss = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => at = s
  ), rn = t(
    "__VUE_SSR_SETTERS__",
    (s) => ts = s
  );
}
const An = (e) => {
  const t = at;
  return Ss(e), e.scope.on(), () => {
    e.scope.off(), Ss(t);
  };
}, Wn = () => {
  at && at.scope.off(), Ss(null);
};
function dr(e) {
  return e.vnode.shapeFlag & 4;
}
let ts = !1;
function fi(e, t = !1, s = !1) {
  t && rn(t);
  const { props: n, children: o } = e.vnode, r = dr(e);
  Nl(e, n, r, t), Pl(e, o, s || t);
  const l = r ? di(e, t) : void 0;
  return t && rn(!1), l;
}
function di(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Al);
  const { setup: n } = s;
  if (n) {
    ot();
    const o = e.setupContext = n.length > 1 ? pi(e) : null, r = An(e), l = os(
      n,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = xo(l);
    if (rt(), r(), (i || e.sp) && !zt(e) && Cl(e), i) {
      if (l.then(Wn, Wn), t)
        return l.then((c) => {
          Xn(e, c);
        }).catch((c) => {
          Os(c, e, 0);
        });
      e.asyncDep = l;
    } else
      Xn(e, l);
  } else
    hr(e);
}
function Xn(e, t, s) {
  te(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ce(t) && (e.setupState = Ko(t)), hr(e);
}
function hr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || xt);
}
const hi = {
  get(e, t) {
    return me(e, "get", ""), e[t];
  }
};
function pi(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, hi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ns(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ko(il(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Gt)
        return Gt[s](e);
    },
    has(t, s) {
      return s in t || s in Gt;
    }
  })) : e.proxy;
}
function mi(e) {
  return te(e) && "__vccOpts" in e;
}
const Ze = (e, t) => hl(e, t, ts), gi = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ln;
const zn = typeof window < "u" && window.trustedTypes;
if (zn)
  try {
    ln = /* @__PURE__ */ zn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const pr = ln ? (e) => ln.createHTML(e) : (e) => e, vi = "http://www.w3.org/2000/svg", _i = "http://www.w3.org/1998/Math/MathML", Ke = typeof document < "u" ? document : null, Gn = Ke && /* @__PURE__ */ Ke.createElement("template"), yi = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const o = t === "svg" ? Ke.createElementNS(vi, e) : t === "mathml" ? Ke.createElementNS(_i, e) : s ? Ke.createElement(e, { is: s }) : Ke.createElement(e);
    return e === "select" && n && n.multiple != null && o.setAttribute("multiple", n.multiple), o;
  },
  createText: (e) => Ke.createTextNode(e),
  createComment: (e) => Ke.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ke.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, o, r) {
    const l = s ? s.previousSibling : t.lastChild;
    if (o && (o === r || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), s), !(o === r || !(o = o.nextSibling)); )
        ;
    else {
      Gn.innerHTML = pr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Gn.content;
      if (n === "svg" || n === "mathml") {
        const c = i.firstChild;
        for (; c.firstChild; )
          i.appendChild(c.firstChild);
        i.removeChild(c);
      }
      t.insertBefore(i, s);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, bi = Symbol("_vtc");
function wi(e, t, s) {
  const n = e[bi];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Cs = Symbol("_vod"), mr = Symbol("_vsh"), xi = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[Cs] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : qt(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: n }) {
    !t != !s && (n ? t ? (n.beforeEnter(e), qt(e, !0), n.enter(e)) : n.leave(e, () => {
      qt(e, !1);
    }) : qt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    qt(e, t);
  }
};
function qt(e, t) {
  e.style.display = t ? e[Cs] : "none", e[mr] = !t;
}
const Si = Symbol(""), Ci = /(?:^|;)\s*display\s*:/;
function Mi(e, t, s) {
  const n = e.style, o = he(s);
  let r = !1;
  if (s && !o) {
    if (t)
      if (he(t))
        for (const l of t.split(";")) {
          const i = l.slice(0, l.indexOf(":")).trim();
          s[i] == null && gs(n, i, "");
        }
      else
        for (const l in t)
          s[l] == null && gs(n, l, "");
    for (const l in s)
      l === "display" && (r = !0), gs(n, l, s[l]);
  } else if (o) {
    if (t !== s) {
      const l = n[Si];
      l && (s += ";" + l), n.cssText = s, r = Ci.test(s);
    }
  } else t && e.removeAttribute("style");
  Cs in e && (e[Cs] = r ? n.display : "", e[mr] && (n.display = "none"));
}
const Jn = /\s*!important$/;
function gs(e, t, s) {
  if (U(s))
    s.forEach((n) => gs(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = Ei(e, t);
    Jn.test(s) ? e.setProperty(
      ut(n),
      s.replace(Jn, ""),
      "important"
    ) : e[n] = s;
  }
}
const Yn = ["Webkit", "Moz", "ms"], Xs = {};
function Ei(e, t) {
  const s = Xs[t];
  if (s)
    return s;
  let n = nt(t);
  if (n !== "filter" && n in e)
    return Xs[t] = n;
  n = Mo(n);
  for (let o = 0; o < Yn.length; o++) {
    const r = Yn[o] + n;
    if (r in e)
      return Xs[t] = r;
  }
  return t;
}
const Qn = "http://www.w3.org/1999/xlink";
function Zn(e, t, s, n, o, r = Br(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Qn, t.slice(6, t.length)) : e.setAttributeNS(Qn, t, s) : s == null || r && !To(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : ct(s) ? String(s) : s
  );
}
function eo(e, t, s, n, o) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? pr(s) : s);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const i = r === "OPTION" ? e.getAttribute("value") || "" : e.value, c = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (i !== c || !("_value" in e)) && (e.value = c), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let l = !1;
  if (s === "" || s == null) {
    const i = typeof e[t];
    i === "boolean" ? s = To(s) : s == null && i === "string" ? (s = "", l = !0) : i === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(o || t);
}
function Ot(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function Ti(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const to = Symbol("_vei");
function Ii(e, t, s, n, o = null) {
  const r = e[to] || (e[to] = {}), l = r[t];
  if (n && l)
    l.value = n;
  else {
    const [i, c] = ki(t);
    if (n) {
      const f = r[t] = Ri(
        n,
        o
      );
      Ot(e, i, f, c);
    } else l && (Ti(e, i, l, c), r[t] = void 0);
  }
}
const so = /(?:Once|Passive|Capture)$/;
function ki(e) {
  let t;
  if (so.test(e)) {
    t = {};
    let n;
    for (; n = e.match(so); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ut(e.slice(2)), t];
}
let zs = 0;
const Ai = /* @__PURE__ */ Promise.resolve(), Oi = () => zs || (Ai.then(() => zs = 0), zs = Date.now());
function Ri(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    Ye(
      $i(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = Oi(), s;
}
function $i(e, t) {
  if (U(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (o) => !o._stopped && n && n(o)
    );
  } else
    return t;
}
const no = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ni = (e, t, s, n, o, r) => {
  const l = o === "svg";
  t === "class" ? wi(e, n, l) : t === "style" ? Mi(e, s, n) : Es(t) ? pn(t) || Ii(e, t, s, n, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Fi(e, t, n, l)) ? (eo(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Zn(e, t, n, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !he(n)) ? eo(e, nt(t), n, r, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Zn(e, t, n, l));
};
function Fi(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && no(t) && te(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return no(t) && he(s) ? !1 : t in e;
}
const oo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return U(t) ? (s) => ps(t, s) : t;
};
function Li(e) {
  e.target.composing = !0;
}
function ro(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Gs = Symbol("_assign");
function lo(e, t, s) {
  return t && (e = e.trim()), s && (e = gn(e)), e;
}
const Js = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, o) {
    e[Gs] = oo(o);
    const r = n || o.props && o.props.type === "number";
    Ot(e, t ? "change" : "input", (l) => {
      l.target.composing || e[Gs](lo(e.value, s, r));
    }), (s || r) && Ot(e, "change", () => {
      e.value = lo(e.value, s, r);
    }), t || (Ot(e, "compositionstart", Li), Ot(e, "compositionend", ro), Ot(e, "change", ro));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: o, number: r } }, l) {
    if (e[Gs] = oo(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? gn(e.value) : e.value, c = t ?? "";
    i !== c && (document.activeElement === e && e.type !== "range" && (n && t === s || o && e.value.trim() === c) || (e.value = c));
  }
}, Di = ["ctrl", "shift", "alt", "meta"], Pi = {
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
  exact: (e, t) => Di.some((s) => e[`${s}Key`] && !t.includes(s))
}, It = (e, t) => {
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = Pi[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, Bi = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, io = (e, t) => {
  const s = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return s[n] || (s[n] = (o) => {
    if (!("key" in o))
      return;
    const r = ut(o.key);
    if (t.some(
      (l) => l === r || Bi[l] === r
    ))
      return e(o);
  });
}, Vi = /* @__PURE__ */ je({ patchProp: Ni }, yi);
let ao;
function ji() {
  return ao || (ao = Vl(Vi));
}
const Hi = (...e) => {
  const t = ji().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const o = Ui(n);
    if (!o) return;
    const r = t._component;
    !te(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = s(o, !1, qi(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function qi(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ui(e) {
  return he(e) ? document.querySelector(e) : e;
}
const Ki = 4e3, an = /* @__PURE__ */ new Map(), Ms = /* @__PURE__ */ new Map();
let ss = null;
function cn(e) {
  ss !== e && Ms.clear(), ss = e;
}
function un() {
  an.clear(), Ms.clear();
}
const Fs = [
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
], gr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, vr = /* @__PURE__ */ new Set([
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
function Ge(e, t) {
  let s = e.indexOf(t);
  for (; s !== -1; ) {
    const n = e.slice(Math.max(0, s - 8), s);
    if (!gr.test(n)) return !0;
    s = e.indexOf(t, s + t.length);
  }
  return !1;
}
function Wi(e, t) {
  if (!t) return 0;
  let s = 0, n = e.indexOf(t);
  for (; n !== -1; ) {
    const o = e.slice(Math.max(0, n - 8), n);
    gr.test(o) || s++, n = e.indexOf(t, n + t.length);
  }
  return s;
}
function On(e) {
  const t = [...new Set(e.map((n) => n.toLowerCase().trim()).filter(Boolean))], s = /* @__PURE__ */ new Map();
  for (const n of t) {
    const o = /* @__PURE__ */ new Set();
    for (const r of Fs)
      if (r.some((l) => n.includes(l) || l.includes(n)))
        for (const l of r) l !== n && o.add(l);
    if (/^[\u4e00-\u9fff]{3,}$/.test(n))
      for (let r = 0; r < n.length - 1; r++) {
        const l = n.slice(r, r + 2);
        vr.has(l) || o.add(l);
      }
    s.set(n, [...o]);
  }
  return { exact: t, expanded: s };
}
const vs = Fs.length, fn = 68, Xi = vs + fn;
function co(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function _r(e) {
  let t = 0;
  for (let s = 0; s < e.length; s++) t += e[s] * e[s];
  if (t = Math.sqrt(t), t > 0) {
    const s = new Float32Array(e.length);
    for (let n = 0; n < e.length; n++) s[n] = e[n] / t;
    return s;
  }
  return e;
}
function yr(e, t, s) {
  if (e.size >= Ki) {
    const n = e.keys().next().value;
    n !== void 0 && e.delete(n);
  }
  e.set(t, s);
}
function dn(e) {
  const t = e.toLowerCase(), s = an.get(t);
  if (s) return s;
  const n = new Float32Array(Xi);
  for (let i = 0; i < vs; i++) {
    const c = Fs[i];
    let f = 0;
    for (const a of c)
      Ge(t, a) && (f += 1);
    f > 0 && (n[i] = 1.6 * (1 + Math.log1p(f)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const c = o.slice(i, i + 2);
    if (vr.has(c)) continue;
    const f = co(c), a = vs + f % fn, h = f & 1 ? -1 : 1;
    n[a] += h * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const c = co(i), f = vs + c % fn, a = c & 1 ? -1 : 1;
    n[f] += a * 0.9;
  }
  const l = _r(n);
  return yr(an, t, l), l;
}
async function uo(e) {
  const t = Ms.get(e);
  if (t) return t;
  if (!ss) return dn(e);
  const s = await ss.embed(e), n = _r(s instanceof Float32Array ? s : new Float32Array(s));
  return yr(Ms, e, n), n;
}
function br(e, t) {
  const s = Math.min(e.length, t.length);
  let n = 0;
  for (let o = 0; o < s; o++) n += e[o] * t[o];
  return n;
}
function wr(e) {
  return e.map((t) => {
    const s = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), n = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, s.length + n.length * 0.5 + o.length * 0.25);
    return { memory: t, original: s, image: n, generated: o, len: r };
  });
}
function zi(e, t, s, n) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const c = t.reduce((f, a) => {
      if (r.includes(a)) return f + 4;
      if (l.includes(a)) return f + 2;
      if (i.includes(a)) return f + 1;
      if (n === "synonym") {
        const h = s.get(a) ?? [];
        if (h.some((w) => Ge(r, w))) return f + 2.5;
        if (h.some((w) => Ge(l, w))) return f + 1.2;
        if (h.some((w) => Ge(i, w))) return f + 0.5;
      }
      return f;
    }, 0);
    return c > 0 ? [{ memory: o, score: c, bm25Score: c, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function xr(e, t, s) {
  const n = e.length, o = e.reduce((c, f) => c + f.len, 0) / n, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const c of t) {
    let f = 0;
    const a = s.get(c) ?? [];
    for (const h of e)
      (h.original.includes(c) || h.image.includes(c) || h.generated.includes(c) || a.some((w) => Ge(h.original, w) || Ge(h.image, w))) && f++;
    i.set(c, f);
  }
  return e.map((c) => {
    let f = 0;
    const a = 1 - l + l * (c.len / o);
    for (const h of t) {
      const w = i.get(h) ?? 0, C = Math.log(1 + (n - w + 0.5) / (w + 0.5)), O = c.original.includes(h) ? Math.max(1, Wi(c.original, h)) : 0, B = c.image.includes(h) ? 1 : 0, G = c.generated.includes(h) ? 1 : 0;
      let D = O * 4 + B * 1.8 + G * 0.8;
      if (O === 0) {
        const K = s.get(h) ?? [];
        let q = 0, N = 0, Z = 0;
        for (const ge of K)
          Ge(c.original, ge) ? q++ : Ge(c.image, ge) ? N++ : Ge(c.generated, ge) && Z++;
        D += Math.min(2, q) * 2.4 + Math.min(1, N) * 1.1 + Math.min(1, Z) * 0.4;
      }
      D > 0 && (f += C * (D * (r + 1) / (D + r * a)));
    }
    return f;
  });
}
function Sr(e, t, s, n) {
  const o = e.filter(
    (a) => a.bm25Score > 0 || a.semanticScore >= t
  );
  if (!o.length) return [];
  const r = 60, l = [...o].sort((a, h) => h.bm25Score - a.bm25Score || h.semanticScore - a.semanticScore), i = [...o].sort((a, h) => h.semanticScore - a.semanticScore || h.bm25Score - a.bm25Score), c = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  return l.forEach((a, h) => c.set(a.memory.id, h + 1)), i.forEach((a, h) => f.set(a.memory.id, h + 1)), o.map((a) => {
    const h = c.get(a.memory.id) ?? o.length, w = f.get(a.memory.id) ?? o.length, C = a.bm25Score > 0 ? s / (r + h) : 0, O = a.semanticScore > 0.08 ? n / (r + w) : 0, B = C + O + a.bm25Score * 5e-4 + Math.max(0, a.semanticScore) * 1e-3;
    return {
      memory: a.memory,
      score: B,
      bm25Score: a.bm25Score,
      semanticScore: a.semanticScore
    };
  }).sort((a, h) => h.score - a.score || h.memory.date.localeCompare(a.memory.date));
}
function Gi(e, t, s = "hybrid") {
  const { exact: n, expanded: o } = On(t);
  if (!n.length || !e.length) return [];
  const r = wr(e);
  if (s === "keyword" || s === "synonym")
    return zi(r, n, o, s);
  const l = xr(r, n, o), i = dn(n.join(" ")), c = r.map((f, a) => {
    const h = f.original || f.image || f.generated, w = br(i, dn(h));
    return { memory: f.memory, bm25Score: l[a], semanticScore: w };
  });
  return Sr(c, 0.22, 0.68, 0.32);
}
async function Ji(e, t, s = "hybrid") {
  if (!ss || s !== "hybrid")
    return Gi(e, t, s);
  const { exact: n, expanded: o } = On(t);
  if (!n.length || !e.length) return [];
  const r = wr(e), l = xr(r, n, o), i = await uo(n.join(" ")), c = await Promise.all(
    r.map((a) => uo(a.original || a.image || a.generated))
  ), f = r.map((a, h) => ({
    memory: a.memory,
    bm25Score: l[h],
    semanticScore: br(i, c[h])
  }));
  return Sr(f, 0.25, 0.5, 0.5);
}
const fo = /* @__PURE__ */ new WeakMap();
function Yi(e) {
  const t = fo.get(e);
  if (t) return t;
  const s = /* @__PURE__ */ new Map();
  for (const n of e) {
    const o = [];
    for (const r of n.sources)
      if (!(r.origin !== "user" || !/^user_(?:note|supplement|turn_\d+)(?:_part_\d+)?$/.test(r.field)))
        for (const l of r.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
          const i = l.index ?? 0, c = i + l[0].length;
          l[0].trim() && o.push({ source: r, start: i, end: c, folded: l[0].toLowerCase() });
        }
    s.set(n.id, o);
  }
  return fo.set(e, s), s;
}
function Qi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (s.length < 2) continue;
    const n = Fs.find((l) => l.includes(s)), o = (n == null ? void 0 : n[0]) ?? s, r = t.get(o) ?? { exact: [], aliases: n ?? [] };
    r.exact.push(s), t.set(o, r);
  }
  return [...t.values()].sort((s, n) => n.exact[0].length - s.exact[0].length);
}
function ho(e, t, s) {
  for (const n of t)
    for (let o = e.indexOf(n); o !== -1; o = e.indexOf(n, o + 1)) {
      const r = o + n.length;
      if (!s.some((l) => o < l.end && l.start < r))
        return s.push({ start: o, end: r }), !0;
    }
  return !1;
}
function po(e, t) {
  const s = [];
  let n = 0;
  for (const o of t)
    ho(e.folded, o.exact, s) ? n++ : ho(e.folded, o.aliases, s);
  return s.length >= 2 ? s.length * (t.length + 1) + n : 0;
}
function Zi(e, t, s, n, o) {
  if (o <= 3) return null;
  const r = Qi(n);
  if (r.length < 2) return null;
  const l = Math.min(6, o, s.length + 1) - 1, i = new Set(s.slice(0, l + 1).map((w) => w.id)), c = Yi(e), f = s[l];
  let a = 0;
  if (f)
    for (const w of c.get(f.id) ?? [])
      a = Math.max(a, po(w, r));
  let h = null;
  for (const w of t)
    if (!i.has(w.id))
      for (const C of c.get(w.id) ?? []) {
        const O = po(C, r);
        O > a && (a = O, h = { memory: w, fragment: C });
      }
  return h ? {
    slot: l,
    memory: h.memory,
    excerpt: h.fragment.source.text.slice(h.fragment.start, h.fragment.end).trim().slice(0, 500)
  } : null;
}
function Rn(e) {
  var r, l, i, c, f, a, h, w, C;
  const t = [], s = (O, B, G) => {
    if (typeof B == "string" && B.trim())
      for (let D = 0; D < B.length; D += 8e3) t.push({ field: B.length > 8e3 ? `${O}_part_${D / 8e3}` : O, text: B.slice(D, D + 8e3), origin: G });
  };
  s("user_note", e.note, "user"), s("user_supplement", e.extra, "user");
  for (const [O, B] of (e.chat ?? []).slice(0, 100).entries()) B.role === "me" && s(`user_turn_${O}`, B.text, "user");
  s("user_mood", (r = e.mood) == null ? void 0 : r.label, "user");
  const n = new Date(e.ts ?? ""), o = Number.isNaN(n.getTime()) ? "日期未知" : `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  return o !== "日期未知" && s("record_date", o, "metadata"), s("image_scene", (l = e.facts) == null ? void 0 : l.scene, "image_model"), s("image_light", (i = e.facts) == null ? void 0 : i.light, "image_model"), s("image_subjects", (f = (c = e.facts) == null ? void 0 : c.subjects) == null ? void 0 : f.join("、"), "image_model"), s("image_text", (h = (a = e.facts) == null ? void 0 : a.text_spans) == null ? void 0 : h.join(`
`), "image_model"), { id: e.id, date: o, title: (e.note || ((C = (w = e.chat) == null ? void 0 : w.find((O) => O.role === "me")) == null ? void 0 : C.text) || "一条记录").slice(0, 80), sources: t, generated: String(e.final || e.draft || "").slice(0, 2e3) };
}
function ea(e, t, s, n, o, r) {
  const { exact: l, expanded: i } = On(n.terms), c = Math.min(12, Math.max(1, n.limit)), f = r && o === "hybrid" ? Zi(e, t, s, l, c) : null;
  let a = s.slice(0, c);
  f && (a = s.filter((C) => C.id !== f.memory.id), a.splice(f.slot, 0, f.memory), a = a.slice(0, Math.min(c, Math.max(s.length, f.slot + 1))));
  const h = [...l, ...[...i.values()].flat()], w = (C) => {
    const O = C.sources.filter((q) => q.origin === "user").map((q) => q.text).join(`
`);
    if (O.length <= 500) return O;
    const B = O.toLowerCase();
    let G = -1;
    for (const q of h) {
      const N = B.indexOf(q);
      N !== -1 && (G === -1 || N < G) && (G = N);
    }
    if (G <= 200) return O.slice(0, 500);
    const D = Math.max(0, G - 160), K = Math.min(O.length, D + 496);
    return `${D > 0 ? "…" : ""}${O.slice(D, K)}${K < O.length ? "…" : ""}`;
  };
  return {
    matches: a.map((C) => ({
      id: C.id,
      title: C.title,
      date: C.date,
      excerpt: C.id === (f == null ? void 0 : f.memory.id) ? f.excerpt : w(C)
    })),
    total: s.length + (f && !s.some((C) => C.id === f.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function ta(e, t, s = "hybrid", n = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await Ji(o, t.terms, s)).map(({ memory: l }) => l);
  return ea(e, o, r, t, s, n);
}
const mo = { list: async () => {
  var e, t;
  return await ((e = window.LuminaRecords) == null ? void 0 : e.ready), (((t = window.LuminaRecords) == null ? void 0 : t.list()) ?? []).map(Rn);
} };
function Cr() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" }
  ].map(Rn);
}
const Ys = "Xenova/bge-small-zh-v1.5", go = "/vendor/transformers/transformers.min.js", sa = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let hs = null;
async function Mr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function na() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  if (typeof e == "function")
    return { mod: await e(), localVendor: !1 };
  const t = await Mr(go);
  return { mod: await import(t ? go : sa), localVendor: t };
}
async function oa(e) {
  var c;
  if (hs)
    return cn(hs), un(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), hs;
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: t, localVendor: s } = await na(), n = t.env, o = t.pipeline;
  if (typeof o != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const r = await Mr(`/models/${Ys}/config.json`);
  if (n) {
    if (s && n.backends && typeof n.backends == "object") {
      const f = n.backends;
      (c = f.onnx) != null && c.wasm && (f.onnx.wasm.wasmPaths = "/vendor/transformers/");
    }
    r ? (n.allowLocalModels = !0, n.localModelPath = "/models/", n.allowRemoteModels = !1) : (n.allowLocalModels = !1, n.allowRemoteModels = !0, n.remoteHost = "https://hf-mirror.com/");
  }
  const l = await o("feature-extraction", Ys, {
    dtype: "q8",
    progress_callback: (f) => {
      if (typeof (f == null ? void 0 : f.progress) == "number") {
        const a = Math.max(8, Math.min(98, Math.round(f.progress)));
        e == null || e(a, `正在加载 ${f.file || Ys} (${a}%)`);
      }
    }
  }), i = {
    async embed(f) {
      const a = await l(f, { pooling: "cls", normalize: !0 });
      return Float32Array.from(a.data);
    }
  };
  return hs = i, cn(i), un(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), i;
}
function ra() {
  cn(null), un();
}
const $n = "lumina_recall_cards_v1";
function vo(e, t = 2166136261) {
  let s = t >>> 0;
  for (let n = 0; n < e.length; n++)
    s ^= e.charCodeAt(n), s = Math.imul(s, 16777619) >>> 0;
  return s.toString(16).padStart(8, "0");
}
function Nn(e) {
  const t = e.sources.filter((n) => n.origin !== "image_model").slice().sort((n, o) => n.field.localeCompare(o.field)).map((n) => `${n.field}=${n.text}`), s = `${e.date}
${e.title}
${t.join(`
`)}`;
  return `${vo(s, 2166136261)}${vo(`${s.length}:${s}`, 2654435769)}`;
}
function la(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : Rn(t));
}
function Er(e, t) {
  const n = (e.demo ? Cr() : la(t)).find((l) => l.id === e.memoryId);
  if (!n)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((l) => l.quote)
    };
  const o = e.quotes.map((l) => l.quote).filter((l) => l && !n.sources.some((i) => i.origin !== "image_model" && i.text.includes(l))), r = Nn(n);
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
function Tr() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function ns() {
  try {
    const e = window.localStorage.getItem($n);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Ir(e) {
  const t = ns().filter((n) => n.id !== e.id), s = [e, ...t].slice(0, 60);
  try {
    window.localStorage.setItem($n, JSON.stringify(s));
  } catch {
  }
  return Tr(), s;
}
function kr(e) {
  const t = ns().filter((s) => s.id !== e);
  try {
    window.localStorage.setItem($n, JSON.stringify(t));
  } catch {
  }
  return Tr(), t;
}
function ia(e) {
  window.LuminaRecallCards = {
    list: ns,
    save: Ir,
    remove: kr,
    computeMemoryFingerprint: Nn,
    checkFreshness: Er,
    openInRecall: (t) => {
      const s = typeof t == "string" ? ns().find((n) => n.id === t) : t;
      s && e && e(s);
    }
  };
}
const aa = {
  class: "er-workspace",
  "aria-label": "证据回忆工作台"
}, ca = { class: "er-intro" }, ua = { class: "er-intro-actions" }, fa = ["disabled", "aria-pressed"], da = ["disabled"], ha = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, pa = {
  key: 1,
  class: "er-demo",
  role: "note"
}, ma = { class: "er-search-row" }, ga = ["disabled"], va = { class: "er-search-btns" }, _a = ["disabled"], ya = ["disabled"], ba = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, wa = ["disabled", "onClick"], xa = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, Sa = {
  key: 2,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, Ca = { class: "er-thinking-head" }, Ma = { class: "er-thinking-time" }, Ea = { class: "er-thinking-steps" }, Ta = { class: "er-step-body" }, Ia = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, ka = { class: "er-bcard" }, Aa = { class: "er-bcard" }, Oa = { class: "er-bcard er-bcard--ok" }, Ra = { class: "er-bcard" }, $a = { key: 0 }, Na = { key: 1 }, Fa = {
  key: 3,
  class: "er-error",
  role: "alert"
}, La = {
  key: 4,
  class: "er-onnx-suggest",
  role: "status"
}, Da = {
  key: 5,
  class: "er-verdict"
}, Pa = ["aria-expanded"], Ba = {
  key: 6,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Va = {
  key: 0,
  class: "er-compare-pickers"
}, ja = ["for"], Ha = ["id", "value", "onChange"], qa = ["value", "disabled"], Ua = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Ka = ["aria-pressed", "onClick"], Wa = { class: "er-compare-meta" }, Xa = { class: "er-date" }, za = ["data-status"], Ga = ["onClick"], Ja = ["data-status"], Ya = ["onClick"], Qa = {
  key: 0,
  class: "er-hint"
}, Za = ["aria-label", "onClick"], ec = {
  key: 7,
  class: "er-grid"
}, tc = { class: "er-panel er-clues" }, sc = ["aria-pressed", "onClick"], nc = {
  key: 0,
  class: "er-corrections"
}, oc = { class: "er-panel er-candidates" }, rc = {
  key: 0,
  class: "er-hint"
}, lc = ["aria-pressed", "onClick"], ic = { class: "er-date" }, ac = { class: "er-hint" }, cc = ["data-status"], uc = { class: "er-date" }, fc = ["data-status"], dc = {
  key: 0,
  class: "er-hint"
}, hc = ["onClick"], pc = ["onClick"], mc = { key: 0 }, gc = {
  key: 0,
  class: "er-quote-hl"
}, vc = { key: 0 }, _c = {
  key: 1,
  class: "er-hint"
}, yc = { class: "er-save-card-box" }, bc = { class: "er-search-row" }, wc = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, xc = {
  key: 1,
  class: "er-hint"
}, Sc = {
  key: 8,
  class: "er-refine"
}, Cc = { class: "er-options" }, Mc = ["disabled", "onClick"], Ec = { class: "er-search-row" }, Tc = ["disabled"], Ic = ["disabled"], kc = ["disabled"], Ac = {
  key: 9,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, Oc = { class: "er-saved-head" }, Rc = { class: "er-saved-grid" }, $c = ["data-freshness"], Nc = { class: "er-saved-top" }, Fc = { class: "er-date" }, Lc = ["data-state"], Dc = { class: "er-saved-query" }, Pc = {
  key: 0,
  class: "er-saved-note"
}, Bc = { class: "er-saved-actions" }, Vc = ["disabled", "onClick"], jc = ["onClick"], Hc = ["onClick"], qc = {
  key: 10,
  class: "er-trace"
}, Uc = {
  key: 11,
  class: "er-hint"
}, Kc = /* @__PURE__ */ Sl({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const s = Y(""), n = Y(""), o = Y([]), r = Y(""), l = Y(!1), i = Y("说说你记得的片段，线索记不准也没关系。"), c = Y(""), f = Y(!1), a = Y(null), h = Y([]), w = Y(""), C = Y(""), O = Y(null), B = Y(null), G = Y(null), D = Y([]), K = Y(null), q = /* @__PURE__ */ new Set(), N = Y(!1), Z = Y(!1), ge = Y(0), ve = Y(""), Oe = Y(0), ft = Y([]), fe = Y({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), dt = Y([]), Ct = Y({}), Mt = Y(""), ht = Y("");
    let He = 0;
    function rs(y) {
      return y < 1024 ? `${y} B` : `${(y / 1024).toFixed(1)} KB`;
    }
    function Pt() {
      ft.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: N.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function _e(y, p, F) {
      const j = ft.value.find((g) => g.key === y);
      j && (j.state = p, F !== void 0 && (j.detail = F));
    }
    const Ee = Ze(() => h.value.find((y) => y.id === w.value)), Re = Ze(() => {
      var y;
      return (((y = a.value) == null ? void 0 : y.candidates) ?? []).map((p) => ({ ...p, memory: h.value.find((F) => F.id === p.memoryId) })).filter((p) => p.memory);
    }), pt = Ze(() => {
      var y;
      return Re.value.length >= 2 && !!((y = a.value) != null && y.clues.length);
    }), Fe = Ze(() => {
      var y;
      return ((y = O.value) == null ? void 0 : y.map((p) => h.value.find((F) => F.id === p)).filter((p) => !!p)) ?? [];
    }), Et = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" }, Bt = (y) => ({ user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" })[y] ?? (y.startsWith("user_turn_") ? "用户对话原话" : y), Ls = Ze(() => a.value ? a.value.status === "matched" ? "一条记录与当前线索吻合" : a.value.status === "uncertain" ? "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : ""), mt = Ze(() => {
      var y;
      return (((y = a.value) == null ? void 0 : y.comparisons) ?? []).filter((p) => p.memoryId === w.value && (!C.value || p.clueId === C.value));
    }), Le = Y(null), Vt = Ze(() => f.value ? [
      { tag: "精准命中", text: "去年9月和小林在河边看晚霞，全程晴天", switchDemo: !1 },
      { tag: "冲突核验", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !1 },
      { tag: "诚实拒答", text: "上周和小林去海边看日出吃烧烤", switchDemo: !1 }
    ] : [
      { tag: "场景回想", text: "最近一次在窗边发呆是什么时候", switchDemo: !1 },
      { tag: "情绪线索", text: "前阵子有点累的那个晚上写了什么", switchDemo: !1 },
      { tag: "试用冲突演示", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !0 }
    ]), ls = Ze(() => !!(a.value && !N.value && !Z.value && !l.value && (Re.value.length === 0 || Re.value.every((y) => y.supported === 0))));
    function gt(y) {
      l.value || (y.switchDemo && !f.value && ye(!0), s.value = y.text, c.value = "", At(() => {
        var p;
        (p = document.getElementById("er-query")) == null || p.focus();
      }));
    }
    function Fn(y, p) {
      const F = Le.value;
      if (!F || F.memoryId !== w.value || F.field !== p || !F.quote)
        return [{ text: y, hit: !1 }];
      const j = y.indexOf(F.quote);
      if (j === -1) return [{ text: y, hit: !1 }];
      const g = [];
      j > 0 && g.push({ text: y.slice(0, j), hit: !1 }), g.push({ text: y.slice(j, j + F.quote.length), hit: !0 });
      const I = j + F.quote.length;
      return I < y.length && g.push({ text: y.slice(I), hit: !1 }), g;
    }
    async function u(y, p, F) {
      var g, I, W;
      T(y), Le.value = { memoryId: y, field: p, quote: F }, await At(), G.value && (G.value.open = !0), await At();
      const j = (g = B.value) == null ? void 0 : g.querySelector(".er-quote-hl");
      j && typeof j.scrollIntoView == "function" ? j.scrollIntoView({ behavior: "smooth", block: "center" }) : ((I = B.value) == null || I.focus(), (W = B.value) == null || W.scrollIntoView({ block: "start" }));
    }
    async function d() {
      l.value || Z.value || (N.value || await m(), N.value && s.value.trim() && le(!!o.value.length));
    }
    async function m() {
      if (!(l.value || Z.value)) {
        if (N.value) {
          ra(), N.value = !1, ge.value = 0, ve.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        Z.value = !0, ge.value = 5, ve.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await oa((y, p) => {
            ge.value = y, ve.value = p;
          }), N.value = !0;
        } catch (y) {
          N.value = !1, ve.value = `${y instanceof Error ? y.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          Z.value = !1;
        }
      }
    }
    async function S(y, p, F) {
      var ie;
      const j = JSON.stringify(p);
      fe.value.cloudPayloadBytes += new TextEncoder().encode(j).length;
      const g = new AbortController(), I = () => g.abort();
      F.addEventListener("abort", I, { once: !0 }), F.aborted && g.abort();
      const W = window.setTimeout(() => g.abort(), 1e5);
      try {
        const re = await fetch(`/api/recall/${y}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: j, signal: g.signal }), Te = await re.json();
        if (!re.ok) throw new Error(((ie = Te.error) == null ? void 0 : ie.message) || `请求失败（${re.status}）`);
        return Te;
      } finally {
        clearTimeout(W), F.removeEventListener("abort", I);
      }
    }
    function b() {
      var y;
      He++, (y = K.value) == null || y.abort(), K.value = null, l.value = !1, i.value = "已停止。可以调整线索后重新查找。";
    }
    function _(y, p) {
      var F;
      return (F = a.value) == null ? void 0 : F.comparisons.find((j) => j.memoryId === y && j.clueId === p);
    }
    function T(y) {
      w.value !== y && (Le.value = null), w.value = y;
    }
    function E(y) {
      C.value = C.value === y ? "" : y;
    }
    function M() {
      if (O.value) {
        O.value = null;
        return;
      }
      const [y, p] = Re.value;
      y && p && (O.value = [y.memoryId, p.memoryId]);
    }
    function x(y, p) {
      if (!O.value) return;
      const F = p.target.value;
      F !== O.value[1 - y] && (O.value[y] = F);
    }
    async function P(y) {
      var p, F;
      T(y), C.value = "", await At(), G.value && (G.value.open = !0), (p = B.value) == null || p.focus(), (F = B.value) == null || F.scrollIntoView({ block: "start" });
    }
    function k() {
      const y = window.LuminaVoice;
      if (!y) return;
      const p = document.getElementById("erVoiceBtn"), F = document.getElementById("er-query"), j = document.getElementById("erVoiceStatus");
      p && F && y.bind({ button: p, target: F, statusEl: j, defaultLabel: "🎙 语音说线索" });
      const g = document.getElementById("erRefineVoiceBtn"), I = document.getElementById("er-correction"), W = document.getElementById("erRefineVoiceStatus");
      g && I && y.bind({ button: g, target: I, statusEl: W, defaultLabel: "🎙 语音纠正" });
    }
    async function L() {
      const y = ns();
      dt.value = y;
      let p = [];
      try {
        p = await mo.list();
      } catch {
        p = [];
      }
      !p.length && !f.value && h.value.length && (p = h.value);
      const F = {};
      for (const j of y)
        F[j.id] = Er(j, p);
      Ct.value = F;
    }
    function V() {
      const y = Ee.value, p = a.value;
      if (!y || !p) return;
      const j = p.comparisons.filter((I) => I.memoryId === y.id).flatMap((I) => {
        var ie;
        const W = ((ie = p.clues.find((re) => re.id === I.clueId)) == null ? void 0 : ie.text) ?? "";
        return I.sources.length ? I.sources.map((re) => ({
          clue: W,
          field: re.field,
          quote: re.quote,
          status: I.status
        })) : I.status === "unknown" ? [] : [{ clue: W, field: "user_note", quote: "", status: I.status }];
      }), g = {
        id: `rc_${y.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || s.value.trim(),
        corrections: [...o.value],
        demo: f.value,
        memoryId: y.id,
        memoryDate: y.date,
        memoryTitle: y.title,
        fingerprint: Nn(y),
        verdictStatus: p.status,
        resolutionNote: Mt.value.trim(),
        quotes: j
      };
      Ir(g), Mt.value = "", ht.value = "已存入「可核验回忆卡」（已绑定原文指纹）", L();
    }
    function H(y) {
      l.value || (f.value !== y.demo && ye(y.demo), s.value = y.query, o.value = [...y.corrections], le(!0));
    }
    function Q(y) {
      var F;
      if (y.demo) {
        H(y);
        return;
      }
      const p = window.LuminaUI;
      (F = p == null ? void 0 : p.openDetail) == null || F.call(p, y.memoryId);
    }
    function z(y) {
      kr(y), L();
    }
    const ue = () => {
      L();
    };
    Tl(() => {
      k(), ia(H), L(), window.addEventListener("lumina:records-changed", ue), window.addEventListener("lumina:recall-cards-changed", ue);
    }), Il(() => {
      window.removeEventListener("lumina:records-changed", ue), window.removeEventListener("lumina:recall-cards-changed", ue);
    }), Wl(a, async () => {
      await At(), k();
    });
    async function le(y = !1) {
      var Te, De, is;
      if (l.value) return;
      (De = (Te = window.LuminaVoice) == null ? void 0 : Te.stopAll) == null || De.call(Te);
      const p = s.value.trim();
      if (!p) {
        c.value = "先写一句你记得的片段。";
        return;
      }
      y || (o.value = []), l.value = !0;
      const F = ++He;
      let j;
      try {
        j = f.value ? Cr() : await mo.list();
      } catch {
        l.value = !1, c.value = "本地数据库未能读取，记录没有改动。请重试。";
        return;
      }
      if (F !== He) return;
      if (!j.length) {
        l.value = !1, c.value = "这台设备还没有记录。先记一条，或试用合成案例。";
        return;
      }
      h.value = j, l.value = !0, c.value = "", a.value = null, D.value = [], w.value = "", C.value = "", Le.value = null, q.clear(), O.value = null, ht.value = "", fe.value = {
        localScanned: j.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: N.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = p, Pt(), _e("parse", "active", "正在拆解人物/地点/时间线索"), Oe.value = 0;
      const g = new AbortController();
      K.value = g;
      const I = /* @__PURE__ */ new Date(), W = `${I.getFullYear()}-${String(I.getMonth() + 1).padStart(2, "0")}-${String(I.getDate()).padStart(2, "0")}`, ie = performance.now(), re = window.setInterval(() => {
        F === He && (Oe.value = Math.round(performance.now() - ie));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let de = await S("start", { query: p, corrections: o.value, today: W }, g.signal);
        _e("parse", "done", "线索条件已拆解");
        for (let Qe = 0; de.phase === "tools"; Qe++) {
          if (Qe >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const as = await Promise.all((de.calls ?? []).map(async (Ie) => {
            let vt, Ds;
            if (Ie.name === "search_memories") {
              const qe = Ie.args;
              i.value = "正在本机查找相关记录…", _e("search", "active", N.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中");
              const Ps = new URLSearchParams(window.location.search).get("fragment-recall") === "1", _t = await ta(h.value, qe, "hybrid", Ps);
              vt = _t, fe.value.localScanned = Math.max(fe.value.localScanned, _t.searched), fe.value.localMatched = Math.max(fe.value.localMatched, _t.total), Ds = `检索 ${_t.searched} 条，命中 ${_t.total} 条，返回 ${_t.matches.length} 条`, _e("search", "done", `${_t.matches.length} 条候选（${N.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (Ie.name === "get_memory") {
              i.value = "正在读取候选原文…", _e("read", "active", `正在读取第 ${q.size + 1} 条`);
              const qe = h.value.find((Ps) => Ps.id === Ie.args.id) ?? null;
              qe && q.add(qe.id), fe.value.localRead = q.size, vt = { memory: qe ? { ...qe, generated: "" } : null }, Ds = qe ? `已读取 ${qe.date} 的记录及 ${qe.sources.length} 个来源字段` : "原始记录不存在", _e("read", "done", `已精读 ${q.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return D.value.push({ name: Ie.name, args: JSON.stringify(Ie.args), result: Ds, time: Math.round(performance.now() - ie) }), { callId: Ie.id, result: vt };
          }));
          i.value = "正在对照原文，并检查引用和语义…", _e("verify", "active", "逐字核验 + 独立零温审批中"), de = await S("continue", { sessionId: de.sessionId, results: as }, g.signal);
        }
        if (F !== He) return;
        if (!de.result) throw new Error("没有收到完整的证据结果，请重试。");
        for (const Qe of de.result.comparisons) {
          const as = h.value.find((Ie) => Ie.id === Qe.memoryId);
          if (!q.has(Qe.memoryId) || !as || Qe.sources.some((Ie) => !as.sources.some((vt) => vt.field === Ie.field && vt.origin !== "image_model" && vt.text.includes(Ie.quote))))
            throw new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        }
        _e("parse", "done"), _e("search", "done"), _e("read", "done", `已精读 ${q.size} 条`), _e("verify", "done", `放行 ${de.result.checkedQuotes} 处 / 拦截 ${de.result.rejected} 项`), a.value = de.result, w.value = ((is = de.result.candidates[0]) == null ? void 0 : is.memoryId) ?? "", i.value = `已完成 ${D.value.length} 次本地工具执行；${((performance.now() - ie) / 1e3).toFixed(1)} 秒。`;
      } catch (de) {
        if (F !== He) return;
        c.value = g.signal.aborted ? "已停止检索。" : de instanceof DOMException && de.name === "AbortError" ? "请求超时，请稍后重试。" : de instanceof Error ? de.message : "检索失败，请稍后重试。", i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(re), F === He && (Oe.value = Math.round(performance.now() - ie), l.value = !1, K.value = null);
      }
    }
    function Se(y) {
      if (o.value.length >= 8) {
        c.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(y), n.value = "", le(!0);
    }
    function ye(y) {
      f.value !== y && (b(), f.value = y, a.value = null, D.value = [], o.value = [], h.value = [], w.value = "", C.value = "", Le.value = null, c.value = "", O.value = null, r.value = "", n.value = "", ft.value = [], s.value = f.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = f.value ? "当前使用三条合成日记；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => ye(!0) }), (y, p) => {
      var F, j;
      return A(), R("section", aa, [
        v("div", ca, [
          p[8] || (p[8] = v("div", null, [
            v("p", { class: "er-eyebrow" }, "聊着找"),
            v("h2", null, "把记得的片段，放回原文里核对。"),
            v("p", null, "线索可以不完整，也可以改。没写下来的事，先留作未知。")
          ], -1)),
          v("div", ua, [
            v("button", {
              class: We(["er-link er-onnx-btn", { active: N.value }]),
              type: "button",
              disabled: l.value || Z.value,
              "aria-pressed": N.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: m
            }, $(Z.value ? `加载 ONNX 向量 ${ge.value}%…` : N.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, fa),
            v("button", {
              class: "er-link",
              type: "button",
              disabled: l.value,
              onClick: p[0] || (p[0] = (g) => ye(!f.value))
            }, $(f.value ? "返回我的记录" : "试用合成案例"), 9, da)
          ])
        ]),
        ve.value ? (A(), R("p", ha, $(ve.value), 1)) : ne("", !0),
        f.value ? (A(), R("p", pa, "合成案例 · 仅在此工作台临时使用，不会写入、覆盖或同步你的日记。模型输出不预设。")) : ne("", !0),
        v("form", {
          class: "er-search",
          onSubmit: p[4] || (p[4] = It((g) => le(!1), ["prevent"]))
        }, [
          p[10] || (p[10] = v("label", { for: "er-query" }, [
            $e("你记得什么？ "),
            v("span", { class: "er-kbd-tip" }, "Ctrl / ⌘ + Enter 快速核对")
          ], -1)),
          v("div", ma, [
            ds(v("textarea", {
              id: "er-query",
              "onUpdate:modelValue": p[1] || (p[1] = (g) => s.value = g),
              disabled: l.value,
              maxlength: "1000",
              rows: "2",
              placeholder: "记得和谁、在哪儿，或者那时的心情…",
              onKeydown: [
                p[2] || (p[2] = io(It((g) => le(!1), ["ctrl", "prevent"]), ["enter"])),
                p[3] || (p[3] = io(It((g) => le(!1), ["meta", "prevent"]), ["enter"]))
              ]
            }, null, 40, ga), [
              [Js, s.value]
            ]),
            v("div", va, [
              v("button", {
                id: "erVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
                "aria-pressed": "false",
                title: "本机离线 Whisper-Tiny 中文语音转文字，音频不离端"
              }, "🎙 语音说线索", 8, _a),
              v("button", {
                class: "er-primary",
                type: "submit",
                disabled: l.value
              }, $(l.value ? "正在核对…" : "查找并核对"), 9, ya),
              l.value ? (A(), R("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: b
              }, "停止")) : ne("", !0)
            ])
          ]),
          p[11] || (p[11] = v("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          v("div", ba, [
            p[9] || (p[9] = v("span", { class: "er-quick-label" }, "试试问：", -1)),
            (A(!0), R(X, null, ae(Vt.value, (g, I) => (A(), R("button", {
              key: I,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value,
              onClick: (W) => gt(g)
            }, [
              v("b", null, $(g.tag), 1),
              $e(" " + $(g.text), 1)
            ], 8, wa))), 128))
          ]),
          p[12] || (p[12] = v("small", null, "检索在本机执行；匹配摘要和选中候选的文字会发送给 AI 服务核对，照片不会随本次查询上传。这里的纠正只改变线索。", -1))
        ], 32),
        v("p", xa, $(i.value), 1),
        (l.value || a.value) && ft.value.length ? (A(), R("div", Sa, [
          v("div", Ca, [
            v("span", null, $(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            v("span", Ma, $((Oe.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          v("ol", Ea, [
            (A(!0), R(X, null, ae(ft.value, (g) => (A(), R("li", {
              key: g.key,
              class: We(["er-step", g.state])
            }, [
              p[13] || (p[13] = v("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              v("div", Ta, [
                v("strong", null, $(g.label), 1),
                v("span", null, $(g.detail), 1)
              ])
            ], 2))), 128))
          ]),
          v("div", Ia, [
            v("div", ka, [
              v("small", null, "端侧检索 (" + $(fe.value.engine) + ")", 1),
              v("strong", null, "本机扫描 " + $(fe.value.localScanned) + " 条 · 命中 " + $(fe.value.localMatched) + " 条 · 精读 " + $(fe.value.localRead) + " 条", 1)
            ]),
            v("div", Aa, [
              p[14] || (p[14] = v("small", null, "云端脱敏载荷", -1)),
              v("strong", null, $(rs(fe.value.cloudPayloadBytes)) + "（仅线索与候选文本）", 1)
            ]),
            v("div", Oa, [
              p[15] || (p[15] = v("small", null, "多模态隐私边界", -1)),
              v("strong", null, "音频上传 " + $(fe.value.audioUploads) + " 次 · 原图上传 " + $(fe.value.photoUploads) + " 张", 1)
            ]),
            v("div", Ra, [
              p[16] || (p[16] = v("small", null, "逐字引文校验", -1)),
              a.value ? (A(), R("strong", $a, "放行 " + $(a.value.checkedQuotes) + " 处 · 拦截 " + $(a.value.rejected) + " 项", 1)) : (A(), R("strong", Na, "等待核验裁决"))
            ])
          ])
        ])) : ne("", !0),
        c.value ? (A(), R("p", Fa, $(c.value), 1)) : ne("", !0),
        ls.value ? (A(), R("div", La, [
          p[17] || (p[17] = v("div", null, [
            v("strong", null, "没找到完全对上的原词？"),
            v("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          v("button", {
            class: "er-link",
            type: "button",
            onClick: d
          }, "开启端侧语义并重检")
        ])) : ne("", !0),
        a.value ? (A(), R("div", Da, [
          v("div", null, [
            v("h3", null, $(Ls.value), 1),
            v("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + $(a.value.rejected ? `有 ${a.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          pt.value ? (A(), R("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!O.value,
            onClick: M
          }, $(O.value ? "收起对照" : "对照两条记录"), 9, Pa)) : ne("", !0)
        ])) : ne("", !0),
        a.value && pt.value ? ds((A(), R("section", Ba, [
          p[19] || (p[19] = v("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          O.value ? (A(), R("div", Va, [
            (A(), R(X, null, ae([0, 1], (g) => v("div", {
              key: g,
              class: "er-compare-picker"
            }, [
              v("label", {
                for: `er-compare-record-${g}`
              }, $(g === 0 ? "第一条记录" : "第二条记录"), 9, ja),
              v("select", {
                id: `er-compare-record-${g}`,
                value: O.value[g],
                onChange: (I) => x(g, I)
              }, [
                (A(!0), R(X, null, ae(Re.value, (I) => (A(), R("option", {
                  key: I.memoryId,
                  value: I.memoryId,
                  disabled: I.memoryId === O.value[1 - g]
                }, $(I.memory.date) + " · " + $(I.memory.title), 9, qa))), 128))
              ], 40, Ha)
            ])), 64))
          ])) : ne("", !0),
          v("div", Ua, [
            (A(!0), R(X, null, ae(a.value.clues, (g) => (A(), R("button", {
              key: g.id,
              class: We(["er-clue", { active: C.value === g.id }]),
              type: "button",
              "aria-pressed": C.value === g.id,
              onClick: (I) => E(g.id)
            }, $(g.text), 11, Ka))), 128))
          ]),
          (A(!0), R(X, null, ae(a.value.clues, (g) => (A(), R("article", {
            key: g.id,
            class: We(["er-compare-row", { "er-compare-row-active": C.value === g.id }])
          }, [
            v("h4", null, $(g.text), 1),
            (A(!0), R(X, null, ae(Fe.value, (I) => {
              var W, ie, re, Te;
              return A(), R("div", {
                key: I.id,
                class: "er-proof er-compare-side"
              }, [
                v("div", Wa, [
                  v("span", Xa, $(I.date), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": ((W = _(I.id, g.id)) == null ? void 0 : W.status) ?? "unknown"
                  }, $(Et[((ie = _(I.id, g.id)) == null ? void 0 : ie.status) ?? "unknown"]), 9, za)
                ]),
                (A(!0), R(X, null, ae(((re = _(I.id, g.id)) == null ? void 0 : re.sources) ?? [], (De, is) => {
                  var de;
                  return A(), R("blockquote", {
                    key: is,
                    class: "er-quote-clickable",
                    onClick: (Qe) => u(I.id, De.field, De.quote)
                  }, [
                    v("span", {
                      class: "er-ink-quote",
                      "data-status": (de = _(I.id, g.id)) == null ? void 0 : de.status
                    }, $(De.quote), 9, Ja),
                    v("cite", null, [
                      $e($(Bt(De.field)) + " · 已核对逐字引用 ", 1),
                      v("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: It((Qe) => u(I.id, De.field, De.quote), ["stop"])
                      }, "定位原文 ↗", 8, Ya)
                    ])
                  ], 8, Ga);
                }), 128)),
                (Te = _(I.id, g.id)) != null && Te.sources.length ? ne("", !0) : (A(), R("p", Qa, "这条记录没有可引用的原文依据。")),
                v("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${I.date} ${I.title} 的原文`,
                  onClick: (De) => P(I.id)
                }, [...p[18] || (p[18] = [
                  $e("查看原文 ", -1),
                  v("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Za)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [xi, O.value]
        ]) : ne("", !0),
        a.value ? (A(), R("div", ec, [
          v("aside", tc, [
            p[21] || (p[21] = v("h3", null, "你的线索", -1)),
            p[22] || (p[22] = v("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (A(!0), R(X, null, ae(a.value.clues, (g) => (A(), R("button", {
              key: g.id,
              class: We(["er-clue", { active: C.value === g.id }]),
              "aria-pressed": C.value === g.id,
              onClick: (I) => E(g.id)
            }, $(g.text), 11, sc))), 128)),
            o.value.length ? (A(), R("div", nc, [
              p[20] || (p[20] = v("h4", null, "本轮纠正", -1)),
              (A(!0), R(X, null, ae(o.value, (g, I) => (A(), R("p", { key: I }, $(g), 1))), 128))
            ])) : ne("", !0)
          ]),
          v("section", oc, [
            v("h3", null, [
              p[23] || (p[23] = $e("候选记忆 ", -1)),
              v("span", null, $(Re.value.length), 1)
            ]),
            Re.value.length ? ne("", !0) : (A(), R("p", rc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (A(!0), R(X, null, ae(Re.value, (g) => (A(), R("button", {
              key: g.memoryId,
              class: We(["er-memory", { active: w.value === g.memoryId }]),
              "aria-pressed": w.value === g.memoryId,
              onClick: (I) => T(g.memoryId)
            }, [
              v("span", ic, $(g.memory.date), 1),
              v("strong", null, $(g.memory.title), 1),
              v("span", ac, $(g.supported) + " 条线索有支持 · " + $(g.conflicts) + " 条明确冲突", 1),
              (A(!0), R(X, null, ae(a.value.clues.filter((I) => !C.value || I.id === C.value), (I) => {
                var W, ie;
                return A(), R("span", {
                  key: I.id,
                  class: "er-matrix"
                }, [
                  v("span", null, $(I.text), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": ((W = _(g.memoryId, I.id)) == null ? void 0 : W.status) ?? "unknown"
                  }, $(Et[((ie = _(g.memoryId, I.id)) == null ? void 0 : ie.status) ?? "unknown"]), 9, cc)
                ]);
              }), 128))
            ], 10, lc))), 128))
          ]),
          v("section", {
            ref_key: "originalPanel",
            ref: B,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            p[27] || (p[27] = v("h3", null, "原始证据", -1)),
            Ee.value ? (A(), R(X, { key: 0 }, [
              v("p", uc, $(Ee.value.date) + " · " + $(Ee.value.id), 1),
              (A(!0), R(X, null, ae(mt.value, (g) => {
                var I;
                return A(), R("article", {
                  key: g.clueId,
                  class: "er-proof"
                }, [
                  v("h4", null, $((I = a.value.clues.find((W) => W.id === g.clueId)) == null ? void 0 : I.text), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": g.status
                  }, $(Et[g.status]), 9, fc),
                  g.status === "unknown" ? (A(), R("p", dc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : ne("", !0),
                  (A(!0), R(X, null, ae(g.sources, (W, ie) => (A(), R("blockquote", {
                    key: ie,
                    class: "er-quote-clickable",
                    onClick: (re) => u(Ee.value.id, W.field, W.quote)
                  }, [
                    v("span", null, $(W.quote), 1),
                    v("cite", null, [
                      $e($(Bt(W.field)) + " · 已核对逐字引用 ", 1),
                      v("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: It((re) => u(Ee.value.id, W.field, W.quote), ["stop"])
                      }, "定位原文 ↗", 8, pc)
                    ])
                  ], 8, hc))), 128))
                ]);
              }), 128)),
              v("details", {
                ref_key: "originalDetails",
                ref: G,
                class: "er-original"
              }, [
                p[25] || (p[25] = v("summary", null, "查看这条记录的完整来源", -1)),
                (A(!0), R(X, null, ae(Ee.value.sources, (g) => (A(), R("div", {
                  key: g.field
                }, [
                  v("h4", null, [
                    $e($(Bt(g.field)) + " ", 1),
                    g.origin === "image_model" ? (A(), R("small", mc, "未核对的 AI 观察")) : ne("", !0)
                  ]),
                  v("p", null, [
                    (A(!0), R(X, null, ae(Fn(g.text, g.field), (I, W) => (A(), R(X, { key: W }, [
                      I.hit ? (A(), R("mark", gc, $(I.text), 1)) : (A(), R(X, { key: 1 }, [
                        $e($(I.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                Ee.value.generated ? (A(), R("div", vc, [
                  p[24] || (p[24] = v("h4", null, [
                    $e("AI 整理 / 保存正文 "),
                    v("small", null, "不作为用户原话证据")
                  ], -1)),
                  v("p", null, $(Ee.value.generated), 1)
                ])) : ne("", !0),
                Ee.value.sources.some((g) => g.origin === "user") ? ne("", !0) : (A(), R("p", _c, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              v("div", yc, [
                p[26] || (p[26] = v("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                v("div", bc, [
                  ds(v("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": p[5] || (p[5] = (g) => Mt.value = g),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [Js, Mt.value]
                  ]),
                  v("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: V
                  }, "📌 收入可核验回忆卡")
                ]),
                ht.value ? (A(), R("p", wc, $(ht.value), 1)) : ne("", !0)
              ])
            ], 64)) : (A(), R("p", xc, "选一条候选记录查看证据。"))
          ], 512)
        ])) : ne("", !0),
        a.value ? (A(), R("section", Sc, [
          v("h3", null, $(((F = a.value.clarification) == null ? void 0 : F.question) || "有什么线索需要调整？"), 1),
          v("div", Cc, [
            (A(!0), R(X, null, ae(((j = a.value.clarification) == null ? void 0 : j.options) ?? [], (g, I) => (A(), R("button", {
              key: I,
              class: "er-option",
              disabled: l.value,
              onClick: (W) => Se(g.text)
            }, $(g.label), 9, Mc))), 128))
          ]),
          v("form", {
            onSubmit: p[7] || (p[7] = It((g) => n.value.trim() && Se(n.value.trim()), ["prevent"]))
          }, [
            p[28] || (p[28] = v("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            v("div", Ec, [
              ds(v("input", {
                id: "er-correction",
                "onUpdate:modelValue": p[6] || (p[6] = (g) => n.value = g),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, Tc), [
                [Js, n.value]
              ]),
              v("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, "🎙 语音纠正", 8, Ic),
              v("button", {
                class: "er-primary",
                disabled: l.value || !n.value.trim()
              }, "调整后重新查找", 8, kc)
            ]),
            p[29] || (p[29] = v("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          p[30] || (p[30] = v("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : ne("", !0),
        dt.value.length ? (A(), R("section", Ac, [
          v("div", Oc, [
            v("h3", null, [
              p[31] || (p[31] = $e("已保存的可核验回忆卡 ", -1)),
              v("span", null, $(dt.value.length), 1)
            ]),
            p[32] || (p[32] = v("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          v("div", Rc, [
            (A(!0), R(X, null, ae(dt.value, (g) => {
              var I, W, ie;
              return A(), R("article", {
                key: g.id,
                class: "er-saved-card",
                "data-freshness": ((I = Ct.value[g.id]) == null ? void 0 : I.state) ?? "valid"
              }, [
                v("div", Nc, [
                  v("span", Fc, $(g.memoryDate) + " · " + $(g.memoryTitle), 1),
                  v("span", {
                    class: "er-fresh-tag",
                    "data-state": ((W = Ct.value[g.id]) == null ? void 0 : W.state) ?? "valid"
                  }, $(((ie = Ct.value[g.id]) == null ? void 0 : ie.reason) ?? "原文指纹一致 · 引文有效"), 9, Lc)
                ]),
                v("p", Dc, "线索：" + $(g.query), 1),
                g.resolutionNote ? (A(), R("p", Pc, "备注：" + $(g.resolutionNote), 1)) : ne("", !0),
                (A(!0), R(X, null, ae(g.quotes.filter((re) => re.quote).slice(0, 2), (re, Te) => (A(), R("blockquote", {
                  key: Te,
                  class: "er-saved-quote"
                }, "“" + $(re.quote) + "”", 1))), 128)),
                v("div", Bc, [
                  v("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (re) => H(g)
                  }, "重新核验", 8, Vc),
                  g.demo ? ne("", !0) : (A(), R("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: (re) => Q(g)
                  }, "查看原文", 8, jc)),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (re) => z(g.id)
                  }, "删除", 8, Hc)
                ])
              ], 8, $c);
            }), 128))
          ])
        ])) : ne("", !0),
        D.value.length ? (A(), R("details", qc, [
          v("summary", null, "为什么这样判断 · 查看真实工具执行（" + $(D.value.length) + " 次）", 1),
          v("ol", null, [
            (A(!0), R(X, null, ae(D.value, (g, I) => (A(), R("li", { key: I }, [
              v("strong", null, $(g.name), 1),
              v("span", null, $(g.result) + " · " + $(g.time) + "ms", 1),
              v("code", null, $(g.args), 1)
            ]))), 128))
          ]),
          p[33] || (p[33] = v("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : ne("", !0),
        r.value && !a.value && !l.value && !c.value ? (A(), R("p", Uc, "上次线索：" + $(r.value), 1)) : ne("", !0)
      ]);
    };
  }
}), _o = document.getElementById("evidenceWorkspace");
_o && (Hi(Kc).mount(_o), window.LuminaEvidence = { version: "0.1.0" });
