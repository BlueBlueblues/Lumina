/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Zs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const Q = {}, bt = [], ut = () => {
}, er = () => !1, ds = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), en = (e) => e.startsWith("onUpdate:"), Fe = Object.assign, tr = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, io = Object.prototype.hasOwnProperty, W = (e, t) => io.call(e, t), V = Array.isArray, wt = (e) => hs(e) === "[object Map]", sr = (e) => hs(e) === "[object Set]", X = (e) => typeof e == "function", ie = (e) => typeof e == "string", st = (e) => typeof e == "symbol", ne = (e) => e !== null && typeof e == "object", nr = (e) => (ne(e) || X(e)) && X(e.then) && X(e.catch), rr = Object.prototype.toString, hs = (e) => rr.call(e), lo = (e) => hs(e).slice(8, -1), or = (e) => hs(e) === "[object Object]", tn = (e) => ie(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Rt = /* @__PURE__ */ Zs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ps = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (s) => t[s] || (t[s] = e(s));
}, co = /-\w/g, Je = ps(
  (e) => e.replace(co, (t) => t.slice(1).toUpperCase())
), ao = /\B([A-Z])/g, nt = ps(
  (e) => e.replace(ao, "-$1").toLowerCase()
), ir = ps((e) => e.charAt(0).toUpperCase() + e.slice(1)), Es = ps(
  (e) => e ? `on${ir(e)}` : ""
), ze = (e, t) => !Object.is(e, t), es = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, lr = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, sn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let yn;
const gs = () => yn || (yn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function nn(e) {
  if (V(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = ie(n) ? po(n) : nn(n);
      if (r)
        for (const o in r)
          t[o] = r[o];
    }
    return t;
  } else if (ie(e) || ne(e))
    return e;
}
const uo = /;(?![^(]*\))/g, fo = /:([^]+)/, ho = /\/\*[^]*?\*\//g;
function po(e) {
  const t = {};
  return e.replace(ho, "").split(uo).forEach((s) => {
    if (s) {
      const n = s.split(fo);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Pe(e) {
  let t = "";
  if (ie(e))
    t = e;
  else if (V(e))
    for (let s = 0; s < e.length; s++) {
      const n = Pe(e[s]);
      n && (t += n + " ");
    }
  else if (ne(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const go = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", mo = /* @__PURE__ */ Zs(go);
function cr(e) {
  return !!e || e === "";
}
const ar = (e) => !!(e && e.__v_isRef === !0), D = (e) => ie(e) ? e : e == null ? "" : V(e) || ne(e) && (e.toString === rr || !X(e.toString)) ? ar(e) ? D(e.value) : JSON.stringify(e, ur, 2) : String(e), ur = (e, t) => ar(t) ? ur(e, t.value) : wt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], o) => (s[Ts(n, o) + " =>"] = r, s),
    {}
  )
} : sr(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => Ts(s))
} : st(t) ? Ts(t) : ne(t) && !V(t) && !or(t) ? String(t) : t, Ts = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    st(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let pe;
class vo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = pe, !t && pe && (this.index = (pe.scopes || (pe.scopes = [])).push(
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
      const s = pe;
      try {
        return pe = this, t();
      } finally {
        pe = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = pe, pe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (pe = this.prevScope, this.prevScope = void 0);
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
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function _o() {
  return pe;
}
let G;
const Is = /* @__PURE__ */ new WeakSet();
class fr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, pe && pe.active && pe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Is.has(this) && (Is.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || hr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, bn(this), pr(this);
    const t = G, s = Me;
    G = this, Me = !0;
    try {
      return this.fn();
    } finally {
      gr(this), G = t, Me = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ln(t);
      this.deps = this.depsTail = void 0, bn(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Is.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Vs(this) && this.run();
  }
  get dirty() {
    return Vs(this);
  }
}
let dr = 0, kt, $t;
function hr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = $t, $t = e;
    return;
  }
  e.next = kt, kt = e;
}
function rn() {
  dr++;
}
function on() {
  if (--dr > 0)
    return;
  if ($t) {
    let t = $t;
    for ($t = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; kt; ) {
    let t = kt;
    for (kt = void 0; t; ) {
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
function pr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function gr(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), ln(n), yo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function Vs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (mr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function mr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Pt) || (e.globalVersion = Pt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Vs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = G, n = Me;
  G = e, Me = !0;
  try {
    pr(e);
    const r = e.fn(e._value);
    (t.version === 0 || ze(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    G = s, Me = n, gr(e), e.flags &= -3;
  }
}
function ln(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let o = s.computed.deps; o; o = o.nextDep)
      ln(o, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function yo(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let Me = !0;
const vr = [];
function Ye() {
  vr.push(Me), Me = !1;
}
function Qe() {
  const e = vr.pop();
  Me = e === void 0 ? !0 : e;
}
function bn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = G;
    G = void 0;
    try {
      t();
    } finally {
      G = s;
    }
  }
}
let Pt = 0;
class bo {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class cn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!G || !Me || G === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== G)
      s = this.activeLink = new bo(G, this), G.deps ? (s.prevDep = G.depsTail, G.depsTail.nextDep = s, G.depsTail = s) : G.deps = G.depsTail = s, _r(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = G.depsTail, s.nextDep = void 0, G.depsTail.nextDep = s, G.depsTail = s, G.deps === s && (G.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Pt++, this.notify(t);
  }
  notify(t) {
    rn();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      on();
    }
  }
}
function _r(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        _r(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const js = /* @__PURE__ */ new WeakMap(), ft = Symbol(
  ""
), Bs = Symbol(
  ""
), Vt = Symbol(
  ""
);
function ce(e, t, s) {
  if (Me && G) {
    let n = js.get(e);
    n || js.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new cn()), r.map = n, r.key = s), r.track();
  }
}
function Ve(e, t, s, n, r, o) {
  const i = js.get(e);
  if (!i) {
    Pt++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if (rn(), t === "clear")
    i.forEach(l);
  else {
    const c = V(e), f = c && tn(s);
    if (c && s === "length") {
      const a = Number(n);
      i.forEach((p, w) => {
        (w === "length" || w === Vt || !st(w) && w >= a) && l(p);
      });
    } else
      switch ((s !== void 0 || i.has(void 0)) && l(i.get(s)), f && l(i.get(Vt)), t) {
        case "add":
          c ? f && l(i.get("length")) : (l(i.get(ft)), wt(e) && l(i.get(Bs)));
          break;
        case "delete":
          c || (l(i.get(ft)), wt(e) && l(i.get(Bs)));
          break;
        case "set":
          wt(e) && l(i.get(ft));
          break;
      }
  }
  on();
}
function gt(e) {
  const t = q(e);
  return t === e ? t : (ce(t, "iterate", Vt), ye(e) ? t : t.map(le));
}
function ms(e) {
  return ce(e = q(e), "iterate", Vt), e;
}
const wo = {
  __proto__: null,
  [Symbol.iterator]() {
    return Os(this, Symbol.iterator, le);
  },
  concat(...e) {
    return gt(this).concat(
      ...e.map((t) => V(t) ? gt(t) : t)
    );
  },
  entries() {
    return Os(this, "entries", (e) => (e[1] = le(e[1]), e));
  },
  every(e, t) {
    return De(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return De(this, "filter", e, t, (s) => s.map(le), arguments);
  },
  find(e, t) {
    return De(this, "find", e, t, le, arguments);
  },
  findIndex(e, t) {
    return De(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return De(this, "findLast", e, t, le, arguments);
  },
  findLastIndex(e, t) {
    return De(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return De(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return As(this, "includes", e);
  },
  indexOf(...e) {
    return As(this, "indexOf", e);
  },
  join(e) {
    return gt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return As(this, "lastIndexOf", e);
  },
  map(e, t) {
    return De(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return It(this, "pop");
  },
  push(...e) {
    return It(this, "push", e);
  },
  reduce(e, ...t) {
    return wn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return wn(this, "reduceRight", e, t);
  },
  shift() {
    return It(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return De(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return It(this, "splice", e);
  },
  toReversed() {
    return gt(this).toReversed();
  },
  toSorted(e) {
    return gt(this).toSorted(e);
  },
  toSpliced(...e) {
    return gt(this).toSpliced(...e);
  },
  unshift(...e) {
    return It(this, "unshift", e);
  },
  values() {
    return Os(this, "values", le);
  }
};
function Os(e, t, s) {
  const n = ms(e), r = n[t]();
  return n !== e && !ye(e) && (r._next = r.next, r.next = () => {
    const o = r._next();
    return o.done || (o.value = s(o.value)), o;
  }), r;
}
const xo = Array.prototype;
function De(e, t, s, n, r, o) {
  const i = ms(e), l = i !== e && !ye(e), c = i[t];
  if (c !== xo[t]) {
    const p = c.apply(e, o);
    return l ? le(p) : p;
  }
  let f = s;
  i !== e && (l ? f = function(p, w) {
    return s.call(this, le(p), w, e);
  } : s.length > 2 && (f = function(p, w) {
    return s.call(this, p, w, e);
  }));
  const a = c.call(i, f, n);
  return l && r ? r(a) : a;
}
function wn(e, t, s, n) {
  const r = ms(e);
  let o = s;
  return r !== e && (ye(e) ? s.length > 3 && (o = function(i, l, c) {
    return s.call(this, i, l, c, e);
  }) : o = function(i, l, c) {
    return s.call(this, i, le(l), c, e);
  }), r[t](o, ...n);
}
function As(e, t, s) {
  const n = q(e);
  ce(n, "iterate", Vt);
  const r = n[t](...s);
  return (r === -1 || r === !1) && fn(s[0]) ? (s[0] = q(s[0]), n[t](...s)) : r;
}
function It(e, t, s = []) {
  Ye(), rn();
  const n = q(e)[t].apply(e, s);
  return on(), Qe(), n;
}
const So = /* @__PURE__ */ Zs("__proto__,__v_isRef,__isVue"), yr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(st)
);
function Co(e) {
  st(e) || (e = String(e));
  const t = q(this);
  return ce(t, "has", e), t.hasOwnProperty(e);
}
class br {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, o = this._isShallow;
    if (s === "__v_isReactive")
      return !r;
    if (s === "__v_isReadonly")
      return r;
    if (s === "__v_isShallow")
      return o;
    if (s === "__v_raw")
      return n === (r ? o ? Fo : Cr : o ? Sr : xr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const i = V(t);
    if (!r) {
      let c;
      if (i && (c = wo[s]))
        return c;
      if (s === "hasOwnProperty")
        return Co;
    }
    const l = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      he(t) ? t : n
    );
    if ((st(s) ? yr.has(s) : So(s)) || (r || ce(t, "get", s), o))
      return l;
    if (he(l)) {
      const c = i && tn(s) ? l : l.value;
      return r && ne(c) ? Ks(c) : c;
    }
    return ne(l) ? r ? Ks(l) : Mr(l) : l;
  }
}
class wr extends br {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let o = t[s];
    if (!this._isShallow) {
      const c = Ze(o);
      if (!ye(n) && !Ze(n) && (o = q(o), n = q(n)), !V(t) && he(o) && !he(n))
        return c || (o.value = n), !0;
    }
    const i = V(t) && tn(s) ? Number(s) < t.length : W(t, s), l = Reflect.set(
      t,
      s,
      n,
      he(t) ? t : r
    );
    return t === q(r) && (i ? ze(n, o) && Ve(t, "set", s, n) : Ve(t, "add", s, n)), l;
  }
  deleteProperty(t, s) {
    const n = W(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Ve(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!st(s) || !yr.has(s)) && ce(t, "has", s), n;
  }
  ownKeys(t) {
    return ce(
      t,
      "iterate",
      V(t) ? "length" : ft
    ), Reflect.ownKeys(t);
  }
}
class Mo extends br {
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
const Eo = /* @__PURE__ */ new wr(), To = /* @__PURE__ */ new Mo(), Io = /* @__PURE__ */ new wr(!0);
const Hs = (e) => e, Jt = (e) => Reflect.getPrototypeOf(e);
function Oo(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, o = q(r), i = wt(o), l = e === "entries" || e === Symbol.iterator && i, c = e === "keys" && i, f = r[e](...n), a = s ? Hs : t ? rs : le;
    return !t && ce(
      o,
      "iterate",
      c ? Bs : ft
    ), {
      // iterator protocol
      next() {
        const { value: p, done: w } = f.next();
        return w ? { value: p, done: w } : {
          value: l ? [a(p[0]), a(p[1])] : a(p),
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
function Yt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ao(e, t) {
  const s = {
    get(r) {
      const o = this.__v_raw, i = q(o), l = q(r);
      e || (ze(r, l) && ce(i, "get", r), ce(i, "get", l));
      const { has: c } = Jt(i), f = t ? Hs : e ? rs : le;
      if (c.call(i, r))
        return f(o.get(r));
      if (c.call(i, l))
        return f(o.get(l));
      o !== i && o.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && ce(q(r), "iterate", ft), r.size;
    },
    has(r) {
      const o = this.__v_raw, i = q(o), l = q(r);
      return e || (ze(r, l) && ce(i, "has", r), ce(i, "has", l)), r === l ? o.has(r) : o.has(r) || o.has(l);
    },
    forEach(r, o) {
      const i = this, l = i.__v_raw, c = q(l), f = t ? Hs : e ? rs : le;
      return !e && ce(c, "iterate", ft), l.forEach((a, p) => r.call(o, f(a), f(p), i));
    }
  };
  return Fe(
    s,
    e ? {
      add: Yt("add"),
      set: Yt("set"),
      delete: Yt("delete"),
      clear: Yt("clear")
    } : {
      add(r) {
        !t && !ye(r) && !Ze(r) && (r = q(r));
        const o = q(this);
        return Jt(o).has.call(o, r) || (o.add(r), Ve(o, "add", r, r)), this;
      },
      set(r, o) {
        !t && !ye(o) && !Ze(o) && (o = q(o));
        const i = q(this), { has: l, get: c } = Jt(i);
        let f = l.call(i, r);
        f || (r = q(r), f = l.call(i, r));
        const a = c.call(i, r);
        return i.set(r, o), f ? ze(o, a) && Ve(i, "set", r, o) : Ve(i, "add", r, o), this;
      },
      delete(r) {
        const o = q(this), { has: i, get: l } = Jt(o);
        let c = i.call(o, r);
        c || (r = q(r), c = i.call(o, r)), l && l.call(o, r);
        const f = o.delete(r);
        return c && Ve(o, "delete", r, void 0), f;
      },
      clear() {
        const r = q(this), o = r.size !== 0, i = r.clear();
        return o && Ve(
          r,
          "clear",
          void 0,
          void 0
        ), i;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    s[r] = Oo(r, e, t);
  }), s;
}
function an(e, t) {
  const s = Ao(e, t);
  return (n, r, o) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? n : Reflect.get(
    W(s, r) && r in n ? s : n,
    r,
    o
  );
}
const Ro = {
  get: /* @__PURE__ */ an(!1, !1)
}, ko = {
  get: /* @__PURE__ */ an(!1, !0)
}, $o = {
  get: /* @__PURE__ */ an(!0, !1)
};
const xr = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap(), Fo = /* @__PURE__ */ new WeakMap();
function No(e) {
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
function Do(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : No(lo(e));
}
function Mr(e) {
  return Ze(e) ? e : un(
    e,
    !1,
    Eo,
    Ro,
    xr
  );
}
function Lo(e) {
  return un(
    e,
    !1,
    Io,
    ko,
    Sr
  );
}
function Ks(e) {
  return un(
    e,
    !0,
    To,
    $o,
    Cr
  );
}
function un(e, t, s, n, r) {
  if (!ne(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = Do(e);
  if (o === 0)
    return e;
  const i = r.get(e);
  if (i)
    return i;
  const l = new Proxy(
    e,
    o === 2 ? n : s
  );
  return r.set(e, l), l;
}
function xt(e) {
  return Ze(e) ? xt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Ze(e) {
  return !!(e && e.__v_isReadonly);
}
function ye(e) {
  return !!(e && e.__v_isShallow);
}
function fn(e) {
  return e ? !!e.__v_raw : !1;
}
function q(e) {
  const t = e && e.__v_raw;
  return t ? q(t) : e;
}
function Po(e) {
  return !W(e, "__v_skip") && Object.isExtensible(e) && lr(e, "__v_skip", !0), e;
}
const le = (e) => ne(e) ? Mr(e) : e, rs = (e) => ne(e) ? Ks(e) : e;
function he(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Y(e) {
  return Vo(e, !1);
}
function Vo(e, t) {
  return he(e) ? e : new jo(e, t);
}
class jo {
  constructor(t, s) {
    this.dep = new cn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : q(t), this._value = s ? t : le(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || ye(t) || Ze(t);
    t = n ? t : q(t), ze(t, s) && (this._rawValue = t, this._value = n ? t : le(t), this.dep.trigger());
  }
}
function Bo(e) {
  return he(e) ? e.value : e;
}
const Ho = {
  get: (e, t, s) => t === "__v_raw" ? e : Bo(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return he(r) && !he(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function Er(e) {
  return xt(e) ? e : new Proxy(e, Ho);
}
class Ko {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new cn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Pt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    G !== this)
      return hr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return mr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function qo(e, t, s = !1) {
  let n, r;
  return X(e) ? n = e : (n = e.get, r = e.set), new Ko(n, r, s);
}
const Qt = {}, os = /* @__PURE__ */ new WeakMap();
let at;
function Uo(e, t = !1, s = at) {
  if (s) {
    let n = os.get(s);
    n || os.set(s, n = []), n.push(e);
  }
}
function Wo(e, t, s = Q) {
  const { immediate: n, deep: r, once: o, scheduler: i, augmentJob: l, call: c } = s, f = (R) => r ? R : ye(R) || r === !1 || r === 0 ? je(R, 1) : je(R);
  let a, p, w, M, A = !1, L = !1;
  if (he(e) ? (p = () => e.value, A = ye(e)) : xt(e) ? (p = () => f(e), A = !0) : V(e) ? (L = !0, A = e.some((R) => xt(R) || ye(R)), p = () => e.map((R) => {
    if (he(R))
      return R.value;
    if (xt(R))
      return f(R);
    if (X(R))
      return c ? c(R, 2) : R();
  })) : X(e) ? t ? p = c ? () => c(e, 2) : e : p = () => {
    if (w) {
      Ye();
      try {
        w();
      } finally {
        Qe();
      }
    }
    const R = at;
    at = a;
    try {
      return c ? c(e, 3, [M]) : e(M);
    } finally {
      at = R;
    }
  } : p = ut, t && r) {
    const R = p, U = r === !0 ? 1 / 0 : r;
    p = () => je(R(), U);
  }
  const H = _o(), N = () => {
    a.stop(), H && H.active && tr(H.effects, a);
  };
  if (o && t) {
    const R = t;
    t = (...U) => {
      R(...U), N();
    };
  }
  let B = L ? new Array(e.length).fill(Qt) : Qt;
  const j = (R) => {
    if (!(!(a.flags & 1) || !a.dirty && !R))
      if (t) {
        const U = a.run();
        if (r || A || (L ? U.some((ae, ue) => ze(ae, B[ue])) : ze(U, B))) {
          w && w();
          const ae = at;
          at = a;
          try {
            const ue = [
              U,
              // pass undefined as the old value when it's changed for the first time
              B === Qt ? void 0 : L && B[0] === Qt ? [] : B,
              M
            ];
            B = U, c ? c(t, 3, ue) : (
              // @ts-expect-error
              t(...ue)
            );
          } finally {
            at = ae;
          }
        }
      } else
        a.run();
  };
  return l && l(j), a = new fr(p), a.scheduler = i ? () => i(j, !1) : j, M = (R) => Uo(R, !1, a), w = a.onStop = () => {
    const R = os.get(a);
    if (R) {
      if (c)
        c(R, 4);
      else
        for (const U of R) U();
      os.delete(a);
    }
  }, t ? n ? j(!0) : B = a.run() : i ? i(j.bind(null, !0), !0) : a.run(), N.pause = a.pause.bind(a), N.resume = a.resume.bind(a), N.stop = N, N;
}
function je(e, t = 1 / 0, s) {
  if (t <= 0 || !ne(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, he(e))
    je(e.value, t, s);
  else if (V(e))
    for (let n = 0; n < e.length; n++)
      je(e[n], t, s);
  else if (sr(e) || wt(e))
    e.forEach((n) => {
      je(n, t, s);
    });
  else if (or(e)) {
    for (const n in e)
      je(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && je(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function qt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    vs(r, t, s);
  }
}
function Ke(e, t, s, n) {
  if (X(e)) {
    const r = qt(e, t, s, n);
    return r && nr(r) && r.catch((o) => {
      vs(o, t, s);
    }), r;
  }
  if (V(e)) {
    const r = [];
    for (let o = 0; o < e.length; o++)
      r.push(Ke(e[o], t, s, n));
    return r;
  }
}
function vs(e, t, s, n = !0) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: i } = t && t.appContext.config || Q;
  if (t) {
    let l = t.parent;
    const c = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; l; ) {
      const a = l.ec;
      if (a) {
        for (let p = 0; p < a.length; p++)
          if (a[p](e, c, f) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      Ye(), qt(o, null, 10, [
        e,
        c,
        f
      ]), Qe();
      return;
    }
  }
  Xo(e, s, r, n, i);
}
function Xo(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const de = [];
let ke = -1;
const St = [];
let Xe = null, vt = 0;
const Tr = /* @__PURE__ */ Promise.resolve();
let is = null;
function _t(e) {
  const t = is || Tr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Go(e) {
  let t = ke + 1, s = de.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = de[n], o = jt(r);
    o < e || o === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function dn(e) {
  if (!(e.flags & 1)) {
    const t = jt(e), s = de[de.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= jt(s) ? de.push(e) : de.splice(Go(t), 0, e), e.flags |= 1, Ir();
  }
}
function Ir() {
  is || (is = Tr.then(Ar));
}
function zo(e) {
  V(e) ? St.push(...e) : Xe && e.id === -1 ? Xe.splice(vt + 1, 0, e) : e.flags & 1 || (St.push(e), e.flags |= 1), Ir();
}
function xn(e, t, s = ke + 1) {
  for (; s < de.length; s++) {
    const n = de[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      de.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Or(e) {
  if (St.length) {
    const t = [...new Set(St)].sort(
      (s, n) => jt(s) - jt(n)
    );
    if (St.length = 0, Xe) {
      Xe.push(...t);
      return;
    }
    for (Xe = t, vt = 0; vt < Xe.length; vt++) {
      const s = Xe[vt];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    Xe = null, vt = 0;
  }
}
const jt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ar(e) {
  try {
    for (ke = 0; ke < de.length; ke++) {
      const t = de[ke];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), qt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ke < de.length; ke++) {
      const t = de[ke];
      t && (t.flags &= -2);
    }
    ke = -1, de.length = 0, Or(), is = null, (de.length || St.length) && Ar();
  }
}
let _e = null, Rr = null;
function ls(e) {
  const t = _e;
  return _e = e, Rr = e && e.type.__scopeId || null, t;
}
function Jo(e, t = _e, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && In(-1);
    const o = ls(t);
    let i;
    try {
      i = e(...r);
    } finally {
      ls(o), n._d && In(1);
    }
    return i;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function Rs(e, t) {
  if (_e === null)
    return e;
  const s = bs(_e), n = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [o, i, l, c = Q] = t[r];
    o && (X(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && je(i), n.push({
      dir: o,
      instance: s,
      value: i,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return e;
}
function lt(e, t, s, n) {
  const r = e.dirs, o = t && t.dirs;
  for (let i = 0; i < r.length; i++) {
    const l = r[i];
    o && (l.oldValue = o[i].value);
    let c = l.dir[n];
    c && (Ye(), Ke(c, s, 8, [
      e.el,
      l,
      e,
      t
    ]), Qe());
  }
}
const Yo = Symbol("_vte"), Qo = (e) => e.__isTeleport, Zo = Symbol("_leaveCb");
function hn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, hn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function ei(e, t) {
  return X(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Fe({ name: e.name }, t, { setup: e })
  ) : e;
}
function ti(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const cs = /* @__PURE__ */ new WeakMap();
function Ft(e, t, s, n, r = !1) {
  if (V(e)) {
    e.forEach(
      (A, L) => Ft(
        A,
        t && (V(t) ? t[L] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (Nt(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Ft(e, t, s, n.component.subTree);
    return;
  }
  const o = n.shapeFlag & 4 ? bs(n.component) : n.el, i = r ? null : o, { i: l, r: c } = e, f = t && t.r, a = l.refs === Q ? l.refs = {} : l.refs, p = l.setupState, w = q(p), M = p === Q ? er : (A) => W(w, A);
  if (f != null && f !== c) {
    if (Sn(t), ie(f))
      a[f] = null, M(f) && (p[f] = null);
    else if (he(f)) {
      f.value = null;
      const A = t;
      A.k && (a[A.k] = null);
    }
  }
  if (X(c))
    qt(c, l, 12, [i, a]);
  else {
    const A = ie(c), L = he(c);
    if (A || L) {
      const H = () => {
        if (e.f) {
          const N = A ? M(c) ? p[c] : a[c] : c.value;
          if (r)
            V(N) && tr(N, o);
          else if (V(N))
            N.includes(o) || N.push(o);
          else if (A)
            a[c] = [o], M(c) && (p[c] = a[c]);
          else {
            const B = [o];
            c.value = B, e.k && (a[e.k] = B);
          }
        } else A ? (a[c] = i, M(c) && (p[c] = i)) : L && (c.value = i, e.k && (a[e.k] = i));
      };
      if (i) {
        const N = () => {
          H(), cs.delete(e);
        };
        N.id = -1, cs.set(e, N), me(N, s);
      } else
        Sn(e), H();
    }
  }
}
function Sn(e) {
  const t = cs.get(e);
  t && (t.flags |= 8, cs.delete(e));
}
gs().requestIdleCallback;
gs().cancelIdleCallback;
const Nt = (e) => !!e.type.__asyncLoader, si = (e) => e.type.__isKeepAlive;
function ni(e, t, s = tt, n = !1) {
  if (s) {
    const r = s[e] || (s[e] = []), o = t.__weh || (t.__weh = (...i) => {
      Ye();
      const l = vn(s), c = Ke(t, s, e, i);
      return l(), Qe(), c;
    });
    return n ? r.unshift(o) : r.push(o), o;
  }
}
const ri = (e) => (t, s = tt) => {
  (!Ht || e === "sp") && ni(e, (...n) => t(...n), s);
}, oi = ri("m"), ii = Symbol.for("v-ndc");
function oe(e, t, s, n) {
  let r;
  const o = s, i = V(e);
  if (i || ie(e)) {
    const l = i && xt(e);
    let c = !1, f = !1;
    l && (c = !ye(e), f = Ze(e), e = ms(e)), r = new Array(e.length);
    for (let a = 0, p = e.length; a < p; a++)
      r[a] = t(
        c ? f ? rs(le(e[a])) : le(e[a]) : e[a],
        a,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++)
      r[l] = t(l + 1, l, void 0, o);
  } else if (ne(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (l, c) => t(l, c, void 0, o)
      );
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let c = 0, f = l.length; c < f; c++) {
        const a = l[c];
        r[c] = t(e[a], a, c, o);
      }
    }
  else
    r = [];
  return r;
}
const qs = (e) => e ? Wr(e) ? bs(e) : qs(e.parent) : null, Dt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Fe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => qs(e.parent),
    $root: (e) => qs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      dn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = _t.bind(e.proxy)),
    $watch: (e) => ut
  })
), ks = (e, t) => e !== Q && !e.__isScriptSetup && W(e, t), li = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: o, accessCache: i, type: l, appContext: c } = e;
    let f;
    if (t[0] !== "$") {
      const M = i[t];
      if (M !== void 0)
        switch (M) {
          case 1:
            return n[t];
          case 2:
            return r[t];
          case 4:
            return s[t];
          case 3:
            return o[t];
        }
      else {
        if (ks(n, t))
          return i[t] = 1, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && W(f, t)
        )
          return i[t] = 3, o[t];
        if (s !== Q && W(s, t))
          return i[t] = 4, s[t];
        i[t] = 0;
      }
    }
    const a = Dt[t];
    let p, w;
    if (a)
      return t === "$attrs" && ce(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (p = l.__cssModules) && (p = p[t])
    )
      return p;
    if (s !== Q && W(s, t))
      return i[t] = 4, s[t];
    if (
      // global properties
      w = c.config.globalProperties, W(w, t)
    )
      return w[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: o } = e;
    return ks(r, t) ? (r[t] = s, !0) : W(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, propsOptions: o, type: i }
  }, l) {
    let c, f;
    return !!(s[l] || ks(t, l) || (c = o[0]) && W(c, l) || W(n, l) || W(Dt, l) || W(r.config.globalProperties, l) || (f = i.__cssModules) && f[l]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : W(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function kr() {
  return {
    app: null,
    config: {
      isNativeTag: er,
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
let ci = 0;
function ai(e, t) {
  return function(n, r = null) {
    X(n) || (n = Fe({}, n)), r != null && !ne(r) && (r = null);
    const o = kr(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const f = o.app = {
      _uid: ci++,
      _component: n,
      _props: r,
      _container: null,
      _context: o,
      _instance: null,
      version: Xi,
      get config() {
        return o.config;
      },
      set config(a) {
      },
      use(a, ...p) {
        return i.has(a) || (a && X(a.install) ? (i.add(a), a.install(f, ...p)) : X(a) && (i.add(a), a(f, ...p))), f;
      },
      mixin(a) {
        return f;
      },
      component(a, p) {
        return p ? (o.components[a] = p, f) : o.components[a];
      },
      directive(a, p) {
        return p ? (o.directives[a] = p, f) : o.directives[a];
      },
      mount(a, p, w) {
        if (!c) {
          const M = f._ceVNode || He(n, r);
          return M.appContext = o, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(M, a, w), c = !0, f._container = a, a.__vue_app__ = f, bs(M.component);
        }
      },
      onUnmount(a) {
        l.push(a);
      },
      unmount() {
        c && (Ke(
          l,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(a, p) {
        return o.provides[a] = p, f;
      },
      runWithContext(a) {
        const p = Ct;
        Ct = f;
        try {
          return a();
        } finally {
          Ct = p;
        }
      }
    };
    return f;
  };
}
let Ct = null;
function ui(e, t, s = !1) {
  const n = Bi();
  if (n || Ct) {
    let r = Ct ? Ct._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return s && X(t) ? t.call(n && n.proxy) : t;
  }
}
const $r = {}, Fr = () => Object.create($r), Nr = (e) => Object.getPrototypeOf(e) === $r;
function fi(e, t, s, n = !1) {
  const r = {}, o = Fr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Dr(e, t, r, o);
  for (const i in e.propsOptions[0])
    i in r || (r[i] = void 0);
  s ? e.props = n ? r : Lo(r) : e.type.props ? e.props = r : e.props = o, e.attrs = o;
}
function di(e, t, s, n) {
  const {
    props: r,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, l = q(r), [c] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const a = e.vnode.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        let w = a[p];
        if (_s(e.emitsOptions, w))
          continue;
        const M = t[w];
        if (c)
          if (W(o, w))
            M !== o[w] && (o[w] = M, f = !0);
          else {
            const A = Je(w);
            r[A] = Us(
              c,
              l,
              A,
              M,
              e,
              !1
            );
          }
        else
          M !== o[w] && (o[w] = M, f = !0);
      }
    }
  } else {
    Dr(e, t, r, o) && (f = !0);
    let a;
    for (const p in l)
      (!t || // for camelCase
      !W(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = nt(p)) === p || !W(t, a))) && (c ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[a] !== void 0) && (r[p] = Us(
        c,
        l,
        p,
        void 0,
        e,
        !0
      )) : delete r[p]);
    if (o !== l)
      for (const p in o)
        (!t || !W(t, p)) && (delete o[p], f = !0);
  }
  f && Ve(e.attrs, "set", "");
}
function Dr(e, t, s, n) {
  const [r, o] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let c in t) {
      if (Rt(c))
        continue;
      const f = t[c];
      let a;
      r && W(r, a = Je(c)) ? !o || !o.includes(a) ? s[a] = f : (l || (l = {}))[a] = f : _s(e.emitsOptions, c) || (!(c in n) || f !== n[c]) && (n[c] = f, i = !0);
    }
  if (o) {
    const c = q(s), f = l || Q;
    for (let a = 0; a < o.length; a++) {
      const p = o[a];
      s[p] = Us(
        r,
        c,
        p,
        f[p],
        e,
        !W(f, p)
      );
    }
  }
  return i;
}
function Us(e, t, s, n, r, o) {
  const i = e[s];
  if (i != null) {
    const l = W(i, "default");
    if (l && n === void 0) {
      const c = i.default;
      if (i.type !== Function && !i.skipFactory && X(c)) {
        const { propsDefaults: f } = r;
        if (s in f)
          n = f[s];
        else {
          const a = vn(r);
          n = f[s] = c.call(
            null,
            t
          ), a();
        }
      } else
        n = c;
      r.ce && r.ce._setProp(s, n);
    }
    i[
      0
      /* shouldCast */
    ] && (o && !l ? n = !1 : i[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === nt(s)) && (n = !0));
  }
  return n;
}
function hi(e, t, s = !1) {
  const n = t.propsCache, r = n.get(e);
  if (r)
    return r;
  const o = e.props, i = {}, l = [];
  if (!o)
    return ne(e) && n.set(e, bt), bt;
  if (V(o))
    for (let f = 0; f < o.length; f++) {
      const a = Je(o[f]);
      Cn(a) && (i[a] = Q);
    }
  else if (o)
    for (const f in o) {
      const a = Je(f);
      if (Cn(a)) {
        const p = o[f], w = i[a] = V(p) || X(p) ? { type: p } : Fe({}, p), M = w.type;
        let A = !1, L = !0;
        if (V(M))
          for (let H = 0; H < M.length; ++H) {
            const N = M[H], B = X(N) && N.name;
            if (B === "Boolean") {
              A = !0;
              break;
            } else B === "String" && (L = !1);
          }
        else
          A = X(M) && M.name === "Boolean";
        w[
          0
          /* shouldCast */
        ] = A, w[
          1
          /* shouldCastTrue */
        ] = L, (A || W(w, "default")) && l.push(a);
      }
    }
  const c = [i, l];
  return ne(e) && n.set(e, c), c;
}
function Cn(e) {
  return e[0] !== "$" && !Rt(e);
}
const pn = (e) => e === "_" || e === "_ctx" || e === "$stable", gn = (e) => V(e) ? e.map($e) : [$e(e)], pi = (e, t, s) => {
  if (t._n)
    return t;
  const n = Jo((...r) => gn(t(...r)), s);
  return n._c = !1, n;
}, Lr = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (pn(r)) continue;
    const o = e[r];
    if (X(o))
      t[r] = pi(r, o, n);
    else if (o != null) {
      const i = gn(o);
      t[r] = () => i;
    }
  }
}, Pr = (e, t) => {
  const s = gn(t);
  e.slots.default = () => s;
}, Vr = (e, t, s) => {
  for (const n in t)
    (s || !pn(n)) && (e[n] = t[n]);
}, gi = (e, t, s) => {
  const n = e.slots = Fr();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Vr(n, t, s), s && lr(n, "_", r, !0)) : Lr(t, n);
  } else t && Pr(e, t);
}, mi = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let o = !0, i = Q;
  if (n.shapeFlag & 32) {
    const l = t._;
    l ? s && l === 1 ? o = !1 : Vr(r, t, s) : (o = !t.$stable, Lr(t, r)), i = t;
  } else t && (Pr(e, t), i = { default: 1 });
  if (o)
    for (const l in r)
      !pn(l) && i[l] == null && delete r[l];
}, me = ki;
function vi(e) {
  return _i(e);
}
function _i(e, t) {
  const s = gs();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: o,
    createElement: i,
    createText: l,
    createComment: c,
    setText: f,
    setElementText: a,
    parentNode: p,
    nextSibling: w,
    setScopeId: M = ut,
    insertStaticContent: A
  } = e, L = (u, d, v, C = null, y = null, b = null, O = void 0, I = null, E = !!d.dynamicChildren) => {
    if (u === d)
      return;
    u && !Ot(u, d) && (C = dt(u), Te(u, y, b, !0), u = null), d.patchFlag === -2 && (E = !1, d.dynamicChildren = null);
    const { type: h, ref: m, shapeFlag: _ } = d;
    switch (h) {
      case ys:
        H(u, d, v, C);
        break;
      case et:
        N(u, d, v, C);
        break;
      case Fs:
        u == null && B(d, v, C, O);
        break;
      case K:
        ge(
          u,
          d,
          v,
          C,
          y,
          b,
          O,
          I,
          E
        );
        break;
      default:
        _ & 1 ? U(
          u,
          d,
          v,
          C,
          y,
          b,
          O,
          I,
          E
        ) : _ & 6 ? xe(
          u,
          d,
          v,
          C,
          y,
          b,
          O,
          I,
          E
        ) : (_ & 64 || _ & 128) && h.process(
          u,
          d,
          v,
          C,
          y,
          b,
          O,
          I,
          E,
          qe
        );
    }
    m != null && y ? Ft(m, u && u.ref, b, d || u, !d) : m == null && u && u.ref != null && Ft(u.ref, null, b, u, !0);
  }, H = (u, d, v, C) => {
    if (u == null)
      n(
        d.el = l(d.children),
        v,
        C
      );
    else {
      const y = d.el = u.el;
      d.children !== u.children && f(y, d.children);
    }
  }, N = (u, d, v, C) => {
    u == null ? n(
      d.el = c(d.children || ""),
      v,
      C
    ) : d.el = u.el;
  }, B = (u, d, v, C) => {
    [u.el, u.anchor] = A(
      u.children,
      d,
      v,
      C,
      u.el,
      u.anchor
    );
  }, j = ({ el: u, anchor: d }, v, C) => {
    let y;
    for (; u && u !== d; )
      y = w(u), n(u, v, C), u = y;
    n(d, v, C);
  }, R = ({ el: u, anchor: d }) => {
    let v;
    for (; u && u !== d; )
      v = w(u), r(u), u = v;
    r(d);
  }, U = (u, d, v, C, y, b, O, I, E) => {
    if (d.type === "svg" ? O = "svg" : d.type === "math" && (O = "mathml"), u == null)
      ae(
        d,
        v,
        C,
        y,
        b,
        O,
        I,
        E
      );
    else {
      const h = u.el && u.el._isVueCE ? u.el : null;
      try {
        h && h._beginPatch(), rt(
          u,
          d,
          y,
          b,
          O,
          I,
          E
        );
      } finally {
        h && h._endPatch();
      }
    }
  }, ae = (u, d, v, C, y, b, O, I) => {
    let E, h;
    const { props: m, shapeFlag: _, transition: T, dirs: g } = u;
    if (E = u.el = i(
      u.type,
      b,
      m && m.is,
      m
    ), _ & 8 ? a(E, u.children) : _ & 16 && be(
      u.children,
      E,
      null,
      C,
      y,
      $s(u, b),
      O,
      I
    ), g && lt(u, null, C, "created"), ue(E, u, u.scopeId, O, C), m) {
      for (const F in m)
        F !== "value" && !Rt(F) && o(E, F, null, m[F], b, C);
      "value" in m && o(E, "value", null, m.value, b), (h = m.onVnodeBeforeMount) && Ae(h, C, u);
    }
    g && lt(u, null, C, "beforeMount");
    const S = yi(y, T);
    S && T.beforeEnter(E), n(E, d, v), ((h = m && m.onVnodeMounted) || S || g) && me(() => {
      h && Ae(h, C, u), S && T.enter(E), g && lt(u, null, C, "mounted");
    }, y);
  }, ue = (u, d, v, C, y) => {
    if (v && M(u, v), C)
      for (let b = 0; b < C.length; b++)
        M(u, C[b]);
    if (y) {
      let b = y.subTree;
      if (d === b || Hr(b.type) && (b.ssContent === d || b.ssFallback === d)) {
        const O = y.vnode;
        ue(
          u,
          O,
          O.scopeId,
          O.slotScopeIds,
          y.parent
        );
      }
    }
  }, be = (u, d, v, C, y, b, O, I, E = 0) => {
    for (let h = E; h < u.length; h++) {
      const m = u[h] = I ? Ge(u[h]) : $e(u[h]);
      L(
        null,
        m,
        d,
        v,
        C,
        y,
        b,
        O,
        I
      );
    }
  }, rt = (u, d, v, C, y, b, O) => {
    const I = d.el = u.el;
    let { patchFlag: E, dynamicChildren: h, dirs: m } = d;
    E |= u.patchFlag & 16;
    const _ = u.props || Q, T = d.props || Q;
    let g;
    if (v && ct(v, !1), (g = T.onVnodeBeforeUpdate) && Ae(g, v, d, u), m && lt(d, u, v, "beforeUpdate"), v && ct(v, !0), (_.innerHTML && T.innerHTML == null || _.textContent && T.textContent == null) && a(I, ""), h ? we(
      u.dynamicChildren,
      h,
      I,
      v,
      C,
      $s(d, y),
      b
    ) : O || it(
      u,
      d,
      I,
      null,
      v,
      C,
      $s(d, y),
      b,
      !1
    ), E > 0) {
      if (E & 16)
        Ut(I, _, T, v, y);
      else if (E & 2 && _.class !== T.class && o(I, "class", null, T.class, y), E & 4 && o(I, "style", _.style, T.style, y), E & 8) {
        const S = d.dynamicProps;
        for (let F = 0; F < S.length; F++) {
          const P = S[F], z = _[P], ee = T[P];
          (ee !== z || P === "value") && o(I, P, z, ee, y, v);
        }
      }
      E & 1 && u.children !== d.children && a(I, d.children);
    } else !O && h == null && Ut(I, _, T, v, y);
    ((g = T.onVnodeUpdated) || m) && me(() => {
      g && Ae(g, v, d, u), m && lt(d, u, v, "updated");
    }, C);
  }, we = (u, d, v, C, y, b, O) => {
    for (let I = 0; I < d.length; I++) {
      const E = u[I], h = d[I], m = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        E.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (E.type === K || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ot(E, h) || // - In the case of a component, it could contain anything.
        E.shapeFlag & 198) ? p(E.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      L(
        E,
        h,
        m,
        null,
        C,
        y,
        b,
        O,
        !0
      );
    }
  }, Ut = (u, d, v, C, y) => {
    if (d !== v) {
      if (d !== Q)
        for (const b in d)
          !Rt(b) && !(b in v) && o(
            u,
            b,
            d[b],
            null,
            y,
            C
          );
      for (const b in v) {
        if (Rt(b)) continue;
        const O = v[b], I = d[b];
        O !== I && b !== "value" && o(u, b, I, O, y, C);
      }
      "value" in v && o(u, "value", d.value, v.value, y);
    }
  }, ge = (u, d, v, C, y, b, O, I, E) => {
    const h = d.el = u ? u.el : l(""), m = d.anchor = u ? u.anchor : l("");
    let { patchFlag: _, dynamicChildren: T, slotScopeIds: g } = d;
    g && (I = I ? I.concat(g) : g), u == null ? (n(h, v, C), n(m, v, C), be(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      v,
      m,
      y,
      b,
      O,
      I,
      E
    )) : _ > 0 && _ & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren ? (we(
      u.dynamicChildren,
      T,
      v,
      y,
      b,
      O,
      I
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || y && d === y.subTree) && jr(
      u,
      d,
      !0
      /* shallow */
    )) : it(
      u,
      d,
      v,
      m,
      y,
      b,
      O,
      I,
      E
    );
  }, xe = (u, d, v, C, y, b, O, I, E) => {
    d.slotScopeIds = I, u == null ? d.shapeFlag & 512 ? y.ctx.activate(
      d,
      v,
      C,
      O,
      E
    ) : Se(
      d,
      v,
      C,
      y,
      b,
      O,
      E
    ) : Wt(u, d, E);
  }, Se = (u, d, v, C, y, b, O) => {
    const I = u.component = ji(
      u,
      C,
      y
    );
    if (si(u) && (I.ctx.renderer = qe), Hi(I, !1, O), I.asyncDep) {
      if (y && y.registerDep(I, Xt, O), !u.el) {
        const E = I.subTree = He(et);
        N(null, E, d, v), u.placeholder = E.el;
      }
    } else
      Xt(
        I,
        u,
        d,
        v,
        y,
        b,
        O
      );
  }, Wt = (u, d, v) => {
    const C = d.component = u.component;
    if (Ai(u, d, v))
      if (C.asyncDep && !C.asyncResolved) {
        ot(C, d, v);
        return;
      } else
        C.next = d, C.update();
    else
      d.el = u.el, C.vnode = d;
  }, Xt = (u, d, v, C, y, b, O) => {
    const I = () => {
      if (u.isMounted) {
        let { next: _, bu: T, u: g, parent: S, vnode: F } = u;
        {
          const fe = Br(u);
          if (fe) {
            _ && (_.el = F.el, ot(u, _, O)), fe.asyncDep.then(() => {
              u.isUnmounted || I();
            });
            return;
          }
        }
        let P = _, z;
        ct(u, !1), _ ? (_.el = F.el, ot(u, _, O)) : _ = F, T && es(T), (z = _.props && _.props.onVnodeBeforeUpdate) && Ae(z, S, _, F), ct(u, !0);
        const ee = En(u), te = u.subTree;
        u.subTree = ee, L(
          te,
          ee,
          // parent may have changed if it's in a teleport
          p(te.el),
          // anchor may have changed if it's in a fragment
          dt(te),
          u,
          y,
          b
        ), _.el = ee.el, P === null && Ri(u, ee.el), g && me(g, y), (z = _.props && _.props.onVnodeUpdated) && me(
          () => Ae(z, S, _, F),
          y
        );
      } else {
        let _;
        const { el: T, props: g } = d, { bm: S, m: F, parent: P, root: z, type: ee } = u, te = Nt(d);
        ct(u, !1), S && es(S), !te && (_ = g && g.onVnodeBeforeMount) && Ae(_, P, d), ct(u, !0);
        {
          z.ce && // @ts-expect-error _def is private
          z.ce._def.shadowRoot !== !1 && z.ce._injectChildStyle(ee);
          const fe = u.subTree = En(u);
          L(
            null,
            fe,
            v,
            C,
            u,
            y,
            b
          ), d.el = fe.el;
        }
        if (F && me(F, y), !te && (_ = g && g.onVnodeMounted)) {
          const fe = d;
          me(
            () => Ae(_, P, fe),
            y
          );
        }
        (d.shapeFlag & 256 || P && Nt(P.vnode) && P.vnode.shapeFlag & 256) && u.a && me(u.a, y), u.isMounted = !0, d = v = C = null;
      }
    };
    u.scope.on();
    const E = u.effect = new fr(I);
    u.scope.off();
    const h = u.update = E.run.bind(E), m = u.job = E.runIfDirty.bind(E);
    m.i = u, m.id = u.uid, E.scheduler = () => dn(m), ct(u, !0), h();
  }, ot = (u, d, v) => {
    d.component = u;
    const C = u.vnode.props;
    u.vnode = d, u.next = null, di(u, d.props, C, v), mi(u, d.children, v), Ye(), xn(u), Qe();
  }, it = (u, d, v, C, y, b, O, I, E = !1) => {
    const h = u && u.children, m = u ? u.shapeFlag : 0, _ = d.children, { patchFlag: T, shapeFlag: g } = d;
    if (T > 0) {
      if (T & 128) {
        Gt(
          h,
          _,
          v,
          C,
          y,
          b,
          O,
          I,
          E
        );
        return;
      } else if (T & 256) {
        xs(
          h,
          _,
          v,
          C,
          y,
          b,
          O,
          I,
          E
        );
        return;
      }
    }
    g & 8 ? (m & 16 && Ie(h, y, b), _ !== h && a(v, _)) : m & 16 ? g & 16 ? Gt(
      h,
      _,
      v,
      C,
      y,
      b,
      O,
      I,
      E
    ) : Ie(h, y, b, !0) : (m & 8 && a(v, ""), g & 16 && be(
      _,
      v,
      C,
      y,
      b,
      O,
      I,
      E
    ));
  }, xs = (u, d, v, C, y, b, O, I, E) => {
    u = u || bt, d = d || bt;
    const h = u.length, m = d.length, _ = Math.min(h, m);
    let T;
    for (T = 0; T < _; T++) {
      const g = d[T] = E ? Ge(d[T]) : $e(d[T]);
      L(
        u[T],
        g,
        v,
        null,
        y,
        b,
        O,
        I,
        E
      );
    }
    h > m ? Ie(
      u,
      y,
      b,
      !0,
      !1,
      _
    ) : be(
      d,
      v,
      C,
      y,
      b,
      O,
      I,
      E,
      _
    );
  }, Gt = (u, d, v, C, y, b, O, I, E) => {
    let h = 0;
    const m = d.length;
    let _ = u.length - 1, T = m - 1;
    for (; h <= _ && h <= T; ) {
      const g = u[h], S = d[h] = E ? Ge(d[h]) : $e(d[h]);
      if (Ot(g, S))
        L(
          g,
          S,
          v,
          null,
          y,
          b,
          O,
          I,
          E
        );
      else
        break;
      h++;
    }
    for (; h <= _ && h <= T; ) {
      const g = u[_], S = d[T] = E ? Ge(d[T]) : $e(d[T]);
      if (Ot(g, S))
        L(
          g,
          S,
          v,
          null,
          y,
          b,
          O,
          I,
          E
        );
      else
        break;
      _--, T--;
    }
    if (h > _) {
      if (h <= T) {
        const g = T + 1, S = g < m ? d[g].el : C;
        for (; h <= T; )
          L(
            null,
            d[h] = E ? Ge(d[h]) : $e(d[h]),
            v,
            S,
            y,
            b,
            O,
            I,
            E
          ), h++;
      }
    } else if (h > T)
      for (; h <= _; )
        Te(u[h], y, b, !0), h++;
    else {
      const g = h, S = h, F = /* @__PURE__ */ new Map();
      for (h = S; h <= T; h++) {
        const re = d[h] = E ? Ge(d[h]) : $e(d[h]);
        re.key != null && F.set(re.key, h);
      }
      let P, z = 0;
      const ee = T - S + 1;
      let te = !1, fe = 0;
      const J = new Array(ee);
      for (h = 0; h < ee; h++) J[h] = 0;
      for (h = g; h <= _; h++) {
        const re = u[h];
        if (z >= ee) {
          Te(re, y, b, !0);
          continue;
        }
        let Z;
        if (re.key != null)
          Z = F.get(re.key);
        else
          for (P = S; P <= T; P++)
            if (J[P - S] === 0 && Ot(re, d[P])) {
              Z = P;
              break;
            }
        Z === void 0 ? Te(re, y, b, !0) : (J[Z - S] = h + 1, Z >= fe ? fe = Z : te = !0, L(
          re,
          d[Z],
          v,
          null,
          y,
          b,
          O,
          I,
          E
        ), z++);
      }
      const Ce = te ? bi(J) : bt;
      for (P = Ce.length - 1, h = ee - 1; h >= 0; h--) {
        const re = S + h, Z = d[re], Oe = d[re + 1], pt = re + 1 < m ? (
          // #13559, fallback to el placeholder for unresolved async component
          Oe.el || Oe.placeholder
        ) : C;
        J[h] === 0 ? L(
          null,
          Z,
          v,
          pt,
          y,
          b,
          O,
          I,
          E
        ) : te && (P < 0 || h !== Ce[P] ? Ee(Z, v, pt, 2) : P--);
      }
    }
  }, Ee = (u, d, v, C, y = null) => {
    const { el: b, type: O, transition: I, children: E, shapeFlag: h } = u;
    if (h & 6) {
      Ee(u.component.subTree, d, v, C);
      return;
    }
    if (h & 128) {
      u.suspense.move(d, v, C);
      return;
    }
    if (h & 64) {
      O.move(u, d, v, qe);
      return;
    }
    if (O === K) {
      n(b, d, v);
      for (let _ = 0; _ < E.length; _++)
        Ee(E[_], d, v, C);
      n(u.anchor, d, v);
      return;
    }
    if (O === Fs) {
      j(u, d, v);
      return;
    }
    if (C !== 2 && h & 1 && I)
      if (C === 0)
        I.beforeEnter(b), n(b, d, v), me(() => I.enter(b), y);
      else {
        const { leave: _, delayLeave: T, afterLeave: g } = I, S = () => {
          u.ctx.isUnmounted ? r(b) : n(b, d, v);
        }, F = () => {
          b._isLeaving && b[Zo](
            !0
            /* cancelled */
          ), _(b, () => {
            S(), g && g();
          });
        };
        T ? T(b, S, F) : F();
      }
    else
      n(b, d, v);
  }, Te = (u, d, v, C = !1, y = !1) => {
    const {
      type: b,
      props: O,
      ref: I,
      children: E,
      dynamicChildren: h,
      shapeFlag: m,
      patchFlag: _,
      dirs: T,
      cacheIndex: g
    } = u;
    if (_ === -2 && (y = !1), I != null && (Ye(), Ft(I, null, v, u, !0), Qe()), g != null && (d.renderCache[g] = void 0), m & 256) {
      d.ctx.deactivate(u);
      return;
    }
    const S = m & 1 && T, F = !Nt(u);
    let P;
    if (F && (P = O && O.onVnodeBeforeUnmount) && Ae(P, d, u), m & 6)
      Cs(u.component, v, C);
    else {
      if (m & 128) {
        u.suspense.unmount(v, C);
        return;
      }
      S && lt(u, null, d, "beforeUnmount"), m & 64 ? u.type.remove(
        u,
        d,
        v,
        qe,
        C
      ) : h && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !h.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== K || _ > 0 && _ & 64) ? Ie(
        h,
        d,
        v,
        !1,
        !0
      ) : (b === K && _ & 384 || !y && m & 16) && Ie(E, d, v), C && zt(u);
    }
    (F && (P = O && O.onVnodeUnmounted) || S) && me(() => {
      P && Ae(P, d, u), S && lt(u, null, d, "unmounted");
    }, v);
  }, zt = (u) => {
    const { type: d, el: v, anchor: C, transition: y } = u;
    if (d === K) {
      Ss(v, C);
      return;
    }
    if (d === Fs) {
      R(u);
      return;
    }
    const b = () => {
      r(v), y && !y.persisted && y.afterLeave && y.afterLeave();
    };
    if (u.shapeFlag & 1 && y && !y.persisted) {
      const { leave: O, delayLeave: I } = y, E = () => O(v, b);
      I ? I(u.el, b, E) : E();
    } else
      b();
  }, Ss = (u, d) => {
    let v;
    for (; u !== d; )
      v = w(u), r(u), u = v;
    r(d);
  }, Cs = (u, d, v) => {
    const { bum: C, scope: y, job: b, subTree: O, um: I, m: E, a: h } = u;
    Mn(E), Mn(h), C && es(C), y.stop(), b && (b.flags |= 8, Te(O, u, d, v)), I && me(I, d), me(() => {
      u.isUnmounted = !0;
    }, d);
  }, Ie = (u, d, v, C = !1, y = !1, b = 0) => {
    for (let O = b; O < u.length; O++)
      Te(u[O], d, v, C, y);
  }, dt = (u) => {
    if (u.shapeFlag & 6)
      return dt(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const d = w(u.anchor || u.el), v = d && d[Yo];
    return v ? w(v) : d;
  };
  let ht = !1;
  const Et = (u, d, v) => {
    u == null ? d._vnode && Te(d._vnode, null, null, !0) : L(
      d._vnode || null,
      u,
      d,
      null,
      null,
      null,
      v
    ), d._vnode = u, ht || (ht = !0, xn(), Or(), ht = !1);
  }, qe = {
    p: L,
    um: Te,
    m: Ee,
    r: zt,
    mt: Se,
    mc: be,
    pc: it,
    pbc: we,
    n: dt,
    o: e
  };
  return {
    render: Et,
    hydrate: void 0,
    createApp: ai(Et)
  };
}
function $s({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function ct({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function yi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function jr(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (V(n) && V(r))
    for (let o = 0; o < n.length; o++) {
      const i = n[o];
      let l = r[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[o] = Ge(r[o]), l.el = i.el), !s && l.patchFlag !== -2 && jr(i, l)), l.type === ys && // avoid cached text nodes retaining detached dom nodes
      l.patchFlag !== -1 && (l.el = i.el), l.type === et && !l.el && (l.el = i.el);
    }
}
function bi(e) {
  const t = e.slice(), s = [0];
  let n, r, o, i, l;
  const c = e.length;
  for (n = 0; n < c; n++) {
    const f = e[n];
    if (f !== 0) {
      if (r = s[s.length - 1], e[r] < f) {
        t[n] = r, s.push(n);
        continue;
      }
      for (o = 0, i = s.length - 1; o < i; )
        l = o + i >> 1, e[s[l]] < f ? o = l + 1 : i = l;
      f < e[s[o]] && (o > 0 && (t[n] = s[o - 1]), s[o] = n);
    }
  }
  for (o = s.length, i = s[o - 1]; o-- > 0; )
    s[o] = i, i = t[i];
  return s;
}
function Br(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Br(t);
}
function Mn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const wi = Symbol.for("v-scx"), xi = () => ui(wi);
function Si(e, t, s) {
  return Ci(e, t, s);
}
function Ci(e, t, s = Q) {
  const { immediate: n, deep: r, flush: o, once: i } = s, l = Fe({}, s), c = t && n || !t && o !== "post";
  let f;
  if (Ht) {
    if (o === "sync") {
      const M = xi();
      f = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!c) {
      const M = () => {
      };
      return M.stop = ut, M.resume = ut, M.pause = ut, M;
    }
  }
  const a = tt;
  l.call = (M, A, L) => Ke(M, a, A, L);
  let p = !1;
  o === "post" ? l.scheduler = (M) => {
    me(M, a && a.suspense);
  } : o !== "sync" && (p = !0, l.scheduler = (M, A) => {
    A ? M() : dn(M);
  }), l.augmentJob = (M) => {
    t && (M.flags |= 4), p && (M.flags |= 2, a && (M.id = a.uid, M.i = a));
  };
  const w = Wo(e, t, l);
  return Ht && (f ? f.push(w) : c && w()), w;
}
const Mi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Je(t)}Modifiers`] || e[`${nt(t)}Modifiers`];
function Ei(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Q;
  let r = s;
  const o = t.startsWith("update:"), i = o && Mi(n, t.slice(7));
  i && (i.trim && (r = s.map((a) => ie(a) ? a.trim() : a)), i.number && (r = s.map(sn)));
  let l, c = n[l = Es(t)] || // also try camelCase event handler (#2249)
  n[l = Es(Je(t))];
  !c && o && (c = n[l = Es(nt(t))]), c && Ke(
    c,
    e,
    6,
    r
  );
  const f = n[l + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Ke(
      f,
      e,
      6,
      r
    );
  }
}
function Ti(e, t, s = !1) {
  const n = t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const o = e.emits;
  let i = {};
  return o ? (V(o) ? o.forEach((l) => i[l] = null) : Fe(i, o), ne(e) && n.set(e, i), i) : (ne(e) && n.set(e, null), null);
}
function _s(e, t) {
  return !e || !ds(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), W(e, t[0].toLowerCase() + t.slice(1)) || W(e, nt(t)) || W(e, t));
}
function En(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [o],
    slots: i,
    attrs: l,
    emit: c,
    render: f,
    renderCache: a,
    props: p,
    data: w,
    setupState: M,
    ctx: A,
    inheritAttrs: L
  } = e, H = ls(e);
  let N, B;
  try {
    if (s.shapeFlag & 4) {
      const R = r || n, U = R;
      N = $e(
        f.call(
          U,
          R,
          a,
          p,
          M,
          w,
          A
        )
      ), B = l;
    } else {
      const R = t;
      N = $e(
        R.length > 1 ? R(
          p,
          { attrs: l, slots: i, emit: c }
        ) : R(
          p,
          null
        )
      ), B = t.props ? l : Ii(l);
    }
  } catch (R) {
    Lt.length = 0, vs(R, e, 1), N = He(et);
  }
  let j = N;
  if (B && L !== !1) {
    const R = Object.keys(B), { shapeFlag: U } = j;
    R.length && U & 7 && (o && R.some(en) && (B = Oi(
      B,
      o
    )), j = Mt(j, B, !1, !0));
  }
  return s.dirs && (j = Mt(j, null, !1, !0), j.dirs = j.dirs ? j.dirs.concat(s.dirs) : s.dirs), s.transition && hn(j, s.transition), N = j, ls(H), N;
}
const Ii = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || ds(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Oi = (e, t) => {
  const s = {};
  for (const n in e)
    (!en(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function Ai(e, t, s) {
  const { props: n, children: r, component: o } = e, { props: i, children: l, patchFlag: c } = t, f = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? Tn(n, i, f) : !!i;
    if (c & 8) {
      const a = t.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        const w = a[p];
        if (i[w] !== n[w] && !_s(f, w))
          return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable) ? !0 : n === i ? !1 : n ? i ? Tn(n, i, f) : !0 : !!i;
  return !1;
}
function Tn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const o = n[r];
    if (t[o] !== e[o] && !_s(s, o))
      return !0;
  }
  return !1;
}
function Ri({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const Hr = (e) => e.__isSuspense;
function ki(e, t) {
  t && t.pendingBranch ? V(e) ? t.effects.push(...e) : t.effects.push(e) : zo(e);
}
const K = Symbol.for("v-fgt"), ys = Symbol.for("v-txt"), et = Symbol.for("v-cmt"), Fs = Symbol.for("v-stc"), Lt = [];
let ve = null;
function k(e = !1) {
  Lt.push(ve = e ? null : []);
}
function $i() {
  Lt.pop(), ve = Lt[Lt.length - 1] || null;
}
let Bt = 1;
function In(e, t = !1) {
  Bt += e, e < 0 && ve && t && (ve.hasOnce = !0);
}
function Kr(e) {
  return e.dynamicChildren = Bt > 0 ? ve || bt : null, $i(), Bt > 0 && ve && ve.push(e), e;
}
function $(e, t, s, n, r, o) {
  return Kr(
    x(
      e,
      t,
      s,
      n,
      r,
      o,
      !0
    )
  );
}
function Fi(e, t, s, n, r) {
  return Kr(
    He(
      e,
      t,
      s,
      n,
      r,
      !0
    )
  );
}
function qr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ot(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ur = ({ key: e }) => e ?? null, ts = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? ie(e) || he(e) || X(e) ? { i: _e, r: e, k: t, f: !!s } : e : null);
function x(e, t = null, s = null, n = 0, r = null, o = e === K ? 0 : 1, i = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ur(t),
    ref: t && ts(t),
    scopeId: Rr,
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
    shapeFlag: o,
    patchFlag: n,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: _e
  };
  return l ? (mn(c, s), o & 128 && e.normalize(c)) : s && (c.shapeFlag |= ie(s) ? 8 : 16), Bt > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  ve && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && ve.push(c), c;
}
const He = Ni;
function Ni(e, t = null, s = null, n = 0, r = null, o = !1) {
  if ((!e || e === ii) && (e = et), qr(e)) {
    const l = Mt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && mn(l, s), Bt > 0 && !o && ve && (l.shapeFlag & 6 ? ve[ve.indexOf(e)] = l : ve.push(l)), l.patchFlag = -2, l;
  }
  if (Wi(e) && (e = e.__vccOpts), t) {
    t = Di(t);
    let { class: l, style: c } = t;
    l && !ie(l) && (t.class = Pe(l)), ne(c) && (fn(c) && !V(c) && (c = Fe({}, c)), t.style = nn(c));
  }
  const i = ie(e) ? 1 : Hr(e) ? 128 : Qo(e) ? 64 : ne(e) ? 4 : X(e) ? 2 : 0;
  return x(
    e,
    t,
    s,
    n,
    r,
    i,
    o,
    !0
  );
}
function Di(e) {
  return e ? fn(e) || Nr(e) ? Fe({}, e) : e : null;
}
function Mt(e, t, s = !1, n = !1) {
  const { props: r, ref: o, patchFlag: i, children: l, transition: c } = e, f = t ? Li(r || {}, t) : r, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Ur(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && o ? V(o) ? o.concat(ts(t)) : [o, ts(t)] : ts(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== K ? i === -1 ? 16 : i | 16 : i,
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
    ssContent: e.ssContent && Mt(e.ssContent),
    ssFallback: e.ssFallback && Mt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return c && n && hn(
    a,
    c.clone(a)
  ), a;
}
function Re(e = " ", t = 0) {
  return He(ys, null, e, t);
}
function se(e = "", t = !1) {
  return t ? (k(), Fi(et, null, e)) : He(et, null, e);
}
function $e(e) {
  return e == null || typeof e == "boolean" ? He(et) : V(e) ? He(
    K,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : qr(e) ? Ge(e) : He(ys, null, String(e));
}
function Ge(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Mt(e);
}
function mn(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (V(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), mn(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !Nr(t) ? t._ctx = _e : r === 3 && _e && (_e.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else X(t) ? (t = { default: t, _ctx: _e }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [Re(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function Li(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Pe([t.class, n.class]));
      else if (r === "style")
        t.style = nn([t.style, n.style]);
      else if (ds(r)) {
        const o = t[r], i = n[r];
        i && o !== i && !(V(o) && o.includes(i)) && (t[r] = o ? [].concat(o, i) : i);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function Ae(e, t, s, n = null) {
  Ke(e, t, 7, [
    s,
    n
  ]);
}
const Pi = kr();
let Vi = 0;
function ji(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || Pi, o = {
    uid: Vi++,
    vnode: e,
    type: n,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new vo(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: hi(n, r),
    emitsOptions: Ti(n, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Q,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Q,
    data: Q,
    props: Q,
    attrs: Q,
    slots: Q,
    refs: Q,
    setupState: Q,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Ei.bind(null, o), e.ce && e.ce(o), o;
}
let tt = null;
const Bi = () => tt || _e;
let as, Ws;
{
  const e = gs(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (o) => {
      r.length > 1 ? r.forEach((i) => i(o)) : r[0](o);
    };
  };
  as = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => tt = s
  ), Ws = t(
    "__VUE_SSR_SETTERS__",
    (s) => Ht = s
  );
}
const vn = (e) => {
  const t = tt;
  return as(e), e.scope.on(), () => {
    e.scope.off(), as(t);
  };
}, On = () => {
  tt && tt.scope.off(), as(null);
};
function Wr(e) {
  return e.vnode.shapeFlag & 4;
}
let Ht = !1;
function Hi(e, t = !1, s = !1) {
  t && Ws(t);
  const { props: n, children: r } = e.vnode, o = Wr(e);
  fi(e, n, o, t), gi(e, r, s || t);
  const i = o ? Ki(e, t) : void 0;
  return t && Ws(!1), i;
}
function Ki(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, li);
  const { setup: n } = s;
  if (n) {
    Ye();
    const r = e.setupContext = n.length > 1 ? Ui(e) : null, o = vn(e), i = qt(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), l = nr(i);
    if (Qe(), o(), (l || e.sp) && !Nt(e) && ti(e), l) {
      if (i.then(On, On), t)
        return i.then((c) => {
          An(e, c);
        }).catch((c) => {
          vs(c, e, 0);
        });
      e.asyncDep = i;
    } else
      An(e, i);
  } else
    Xr(e);
}
function An(e, t, s) {
  X(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ne(t) && (e.setupState = Er(t)), Xr(e);
}
function Xr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || ut);
}
const qi = {
  get(e, t) {
    return ce(e, "get", ""), e[t];
  }
};
function Ui(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, qi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function bs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Er(Po(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Dt)
        return Dt[s](e);
    },
    has(t, s) {
      return s in t || s in Dt;
    }
  })) : e.proxy;
}
function Wi(e) {
  return X(e) && "__vccOpts" in e;
}
const We = (e, t) => qo(e, t, Ht), Xi = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Xs;
const Rn = typeof window < "u" && window.trustedTypes;
if (Rn)
  try {
    Xs = /* @__PURE__ */ Rn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Gr = Xs ? (e) => Xs.createHTML(e) : (e) => e, Gi = "http://www.w3.org/2000/svg", zi = "http://www.w3.org/1998/Math/MathML", Le = typeof document < "u" ? document : null, kn = Le && /* @__PURE__ */ Le.createElement("template"), Ji = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? Le.createElementNS(Gi, e) : t === "mathml" ? Le.createElementNS(zi, e) : s ? Le.createElement(e, { is: s }) : Le.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => Le.createTextNode(e),
  createComment: (e) => Le.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Le.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, r, o) {
    const i = s ? s.previousSibling : t.lastChild;
    if (r && (r === o || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), s), !(r === o || !(r = r.nextSibling)); )
        ;
    else {
      kn.innerHTML = Gr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const l = kn.content;
      if (n === "svg" || n === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      t.insertBefore(l, s);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, Yi = Symbol("_vtc");
function Qi(e, t, s) {
  const n = e[Yi];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const us = Symbol("_vod"), zr = Symbol("_vsh"), Zi = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[us] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : At(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: n }) {
    !t != !s && (n ? t ? (n.beforeEnter(e), At(e, !0), n.enter(e)) : n.leave(e, () => {
      At(e, !1);
    }) : At(e, t));
  },
  beforeUnmount(e, { value: t }) {
    At(e, t);
  }
};
function At(e, t) {
  e.style.display = t ? e[us] : "none", e[zr] = !t;
}
const el = Symbol(""), tl = /(?:^|;)\s*display\s*:/;
function sl(e, t, s) {
  const n = e.style, r = ie(s);
  let o = !1;
  if (s && !r) {
    if (t)
      if (ie(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          s[l] == null && ss(n, l, "");
        }
      else
        for (const i in t)
          s[i] == null && ss(n, i, "");
    for (const i in s)
      i === "display" && (o = !0), ss(n, i, s[i]);
  } else if (r) {
    if (t !== s) {
      const i = n[el];
      i && (s += ";" + i), n.cssText = s, o = tl.test(s);
    }
  } else t && e.removeAttribute("style");
  us in e && (e[us] = o ? n.display : "", e[zr] && (n.display = "none"));
}
const $n = /\s*!important$/;
function ss(e, t, s) {
  if (V(s))
    s.forEach((n) => ss(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = nl(e, t);
    $n.test(s) ? e.setProperty(
      nt(n),
      s.replace($n, ""),
      "important"
    ) : e[n] = s;
  }
}
const Fn = ["Webkit", "Moz", "ms"], Ns = {};
function nl(e, t) {
  const s = Ns[t];
  if (s)
    return s;
  let n = Je(t);
  if (n !== "filter" && n in e)
    return Ns[t] = n;
  n = ir(n);
  for (let r = 0; r < Fn.length; r++) {
    const o = Fn[r] + n;
    if (o in e)
      return Ns[t] = o;
  }
  return t;
}
const Nn = "http://www.w3.org/1999/xlink";
function Dn(e, t, s, n, r, o = mo(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Nn, t.slice(6, t.length)) : e.setAttributeNS(Nn, t, s) : s == null || o && !cr(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : st(s) ? String(s) : s
  );
}
function Ln(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Gr(s) : s);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const l = o === "OPTION" ? e.getAttribute("value") || "" : e.value, c = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (l !== c || !("_value" in e)) && (e.value = c), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let i = !1;
  if (s === "" || s == null) {
    const l = typeof e[t];
    l === "boolean" ? s = cr(s) : s == null && l === "string" ? (s = "", i = !0) : l === "number" && (s = 0, i = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  i && e.removeAttribute(r || t);
}
function yt(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function rl(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Pn = Symbol("_vei");
function ol(e, t, s, n, r = null) {
  const o = e[Pn] || (e[Pn] = {}), i = o[t];
  if (n && i)
    i.value = n;
  else {
    const [l, c] = il(t);
    if (n) {
      const f = o[t] = al(
        n,
        r
      );
      yt(e, l, f, c);
    } else i && (rl(e, l, i, c), o[t] = void 0);
  }
}
const Vn = /(?:Once|Passive|Capture)$/;
function il(e) {
  let t;
  if (Vn.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Vn); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : nt(e.slice(2)), t];
}
let Ds = 0;
const ll = /* @__PURE__ */ Promise.resolve(), cl = () => Ds || (ll.then(() => Ds = 0), Ds = Date.now());
function al(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    Ke(
      ul(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = cl(), s;
}
function ul(e, t) {
  if (V(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (r) => !r._stopped && n && n(r)
    );
  } else
    return t;
}
const jn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fl = (e, t, s, n, r, o) => {
  const i = r === "svg";
  t === "class" ? Qi(e, n, i) : t === "style" ? sl(e, s, n) : ds(t) ? en(t) || ol(e, t, s, n, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : dl(e, t, n, i)) ? (Ln(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Dn(e, t, n, i, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ie(n)) ? Ln(e, Je(t), n, o, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Dn(e, t, n, i));
};
function dl(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && jn(t) && X(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return jn(t) && ie(s) ? !1 : t in e;
}
const Bn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return V(t) ? (s) => es(t, s) : t;
};
function hl(e) {
  e.target.composing = !0;
}
function Hn(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ls = Symbol("_assign");
function Kn(e, t, s) {
  return t && (e = e.trim()), s && (e = sn(e)), e;
}
const qn = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, r) {
    e[Ls] = Bn(r);
    const o = n || r.props && r.props.type === "number";
    yt(e, t ? "change" : "input", (i) => {
      i.target.composing || e[Ls](Kn(e.value, s, o));
    }), (s || o) && yt(e, "change", () => {
      e.value = Kn(e.value, s, o);
    }), t || (yt(e, "compositionstart", hl), yt(e, "compositionend", Hn), yt(e, "change", Hn));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: r, number: o } }, i) {
    if (e[Ls] = Bn(i), e.composing) return;
    const l = (o || e.type === "number") && !/^0\d/.test(e.value) ? sn(e.value) : e.value, c = t ?? "";
    l !== c && (document.activeElement === e && e.type !== "range" && (n && t === s || r && e.value.trim() === c) || (e.value = c));
  }
}, pl = ["ctrl", "shift", "alt", "meta"], gl = {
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
  exact: (e, t) => pl.some((s) => e[`${s}Key`] && !t.includes(s))
}, mt = (e, t) => {
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = (r, ...o) => {
    for (let i = 0; i < t.length; i++) {
      const l = gl[t[i]];
      if (l && l(r, t)) return;
    }
    return e(r, ...o);
  });
}, ml = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Un = (e, t) => {
  const s = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return s[n] || (s[n] = (r) => {
    if (!("key" in r))
      return;
    const o = nt(r.key);
    if (t.some(
      (i) => i === o || ml[i] === o
    ))
      return e(r);
  });
}, vl = /* @__PURE__ */ Fe({ patchProp: fl }, Ji);
let Wn;
function _l() {
  return Wn || (Wn = vi(vl));
}
const yl = (...e) => {
  const t = _l().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = wl(n);
    if (!r) return;
    const o = t._component;
    !X(o) && !o.render && !o.template && (o.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const i = s(r, !1, bl(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), i;
  }, t;
};
function bl(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function wl(e) {
  return ie(e) ? document.querySelector(e) : e;
}
const xl = 4e3, Gs = /* @__PURE__ */ new Map(), fs = /* @__PURE__ */ new Map();
let Kt = null;
function zs(e) {
  Kt !== e && fs.clear(), Kt = e;
}
function Js() {
  Gs.clear(), fs.clear();
}
const ws = [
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
], Jr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, Yr = /* @__PURE__ */ new Set([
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
function Be(e, t) {
  let s = e.indexOf(t);
  for (; s !== -1; ) {
    const n = e.slice(Math.max(0, s - 8), s);
    if (!Jr.test(n)) return !0;
    s = e.indexOf(t, s + t.length);
  }
  return !1;
}
function Sl(e, t) {
  if (!t) return 0;
  let s = 0, n = e.indexOf(t);
  for (; n !== -1; ) {
    const r = e.slice(Math.max(0, n - 8), n);
    Jr.test(r) || s++, n = e.indexOf(t, n + t.length);
  }
  return s;
}
function _n(e) {
  const t = [...new Set(e.map((n) => n.toLowerCase().trim()).filter(Boolean))], s = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = /* @__PURE__ */ new Set();
    for (const o of ws)
      if (o.some((i) => n.includes(i) || i.includes(n)))
        for (const i of o) i !== n && r.add(i);
    if (/^[\u4e00-\u9fff]{3,}$/.test(n))
      for (let o = 0; o < n.length - 1; o++) {
        const i = n.slice(o, o + 2);
        Yr.has(i) || r.add(i);
      }
    s.set(n, [...r]);
  }
  return { exact: t, expanded: s };
}
const ns = ws.length, Ys = 68, Cl = ns + Ys;
function Xn(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Qr(e) {
  let t = 0;
  for (let s = 0; s < e.length; s++) t += e[s] * e[s];
  if (t = Math.sqrt(t), t > 0) {
    const s = new Float32Array(e.length);
    for (let n = 0; n < e.length; n++) s[n] = e[n] / t;
    return s;
  }
  return e;
}
function Zr(e, t, s) {
  if (e.size >= xl) {
    const n = e.keys().next().value;
    n !== void 0 && e.delete(n);
  }
  e.set(t, s);
}
function Qs(e) {
  const t = e.toLowerCase(), s = Gs.get(t);
  if (s) return s;
  const n = new Float32Array(Cl);
  for (let l = 0; l < ns; l++) {
    const c = ws[l];
    let f = 0;
    for (const a of c)
      Be(t, a) && (f += 1);
    f > 0 && (n[l] = 1.6 * (1 + Math.log1p(f)));
  }
  const r = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let l = 0; l < r.length - 1; l++) {
    const c = r.slice(l, l + 2);
    if (Yr.has(c)) continue;
    const f = Xn(c), a = ns + f % Ys, p = f & 1 ? -1 : 1;
    n[a] += p * 0.7;
  }
  const o = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const l of o) {
    const c = Xn(l), f = ns + c % Ys, a = c & 1 ? -1 : 1;
    n[f] += a * 0.9;
  }
  const i = Qr(n);
  return Zr(Gs, t, i), i;
}
async function Gn(e) {
  const t = fs.get(e);
  if (t) return t;
  if (!Kt) return Qs(e);
  const s = await Kt.embed(e), n = Qr(s instanceof Float32Array ? s : new Float32Array(s));
  return Zr(fs, e, n), n;
}
function eo(e, t) {
  const s = Math.min(e.length, t.length);
  let n = 0;
  for (let r = 0; r < s; r++) n += e[r] * t[r];
  return n;
}
function to(e) {
  return e.map((t) => {
    const s = t.sources.filter((i) => i.origin !== "image_model").map((i) => i.text).join(`
`).toLowerCase(), n = t.sources.filter((i) => i.origin === "image_model").map((i) => i.text).join(`
`).toLowerCase(), r = t.generated.toLowerCase(), o = Math.max(1, s.length + n.length * 0.5 + r.length * 0.25);
    return { memory: t, original: s, image: n, generated: r, len: o };
  });
}
function Ml(e, t, s, n) {
  return e.flatMap(({ memory: r, original: o, image: i, generated: l }) => {
    const c = t.reduce((f, a) => {
      if (o.includes(a)) return f + 4;
      if (i.includes(a)) return f + 2;
      if (l.includes(a)) return f + 1;
      if (n === "synonym") {
        const p = s.get(a) ?? [];
        if (p.some((w) => Be(o, w))) return f + 2.5;
        if (p.some((w) => Be(i, w))) return f + 1.2;
        if (p.some((w) => Be(l, w))) return f + 0.5;
      }
      return f;
    }, 0);
    return c > 0 ? [{ memory: r, score: c, bm25Score: c, semanticScore: 0 }] : [];
  }).sort((r, o) => o.score - r.score || o.memory.date.localeCompare(r.memory.date));
}
function so(e, t, s) {
  const n = e.length, r = e.reduce((c, f) => c + f.len, 0) / n, o = 1.5, i = 0.75, l = /* @__PURE__ */ new Map();
  for (const c of t) {
    let f = 0;
    const a = s.get(c) ?? [];
    for (const p of e)
      (p.original.includes(c) || p.image.includes(c) || p.generated.includes(c) || a.some((w) => Be(p.original, w) || Be(p.image, w))) && f++;
    l.set(c, f);
  }
  return e.map((c) => {
    let f = 0;
    const a = 1 - i + i * (c.len / r);
    for (const p of t) {
      const w = l.get(p) ?? 0, M = Math.log(1 + (n - w + 0.5) / (w + 0.5)), A = c.original.includes(p) ? Math.max(1, Sl(c.original, p)) : 0, L = c.image.includes(p) ? 1 : 0, H = c.generated.includes(p) ? 1 : 0;
      let N = A * 4 + L * 1.8 + H * 0.8;
      if (A === 0) {
        const B = s.get(p) ?? [];
        let j = 0, R = 0, U = 0;
        for (const ae of B)
          Be(c.original, ae) ? j++ : Be(c.image, ae) ? R++ : Be(c.generated, ae) && U++;
        N += Math.min(2, j) * 2.4 + Math.min(1, R) * 1.1 + Math.min(1, U) * 0.4;
      }
      N > 0 && (f += M * (N * (o + 1) / (N + o * a)));
    }
    return f;
  });
}
function no(e, t, s, n) {
  const r = e.filter(
    (a) => a.bm25Score > 0 || a.semanticScore >= t
  );
  if (!r.length) return [];
  const o = 60, i = [...r].sort((a, p) => p.bm25Score - a.bm25Score || p.semanticScore - a.semanticScore), l = [...r].sort((a, p) => p.semanticScore - a.semanticScore || p.bm25Score - a.bm25Score), c = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  return i.forEach((a, p) => c.set(a.memory.id, p + 1)), l.forEach((a, p) => f.set(a.memory.id, p + 1)), r.map((a) => {
    const p = c.get(a.memory.id) ?? r.length, w = f.get(a.memory.id) ?? r.length, M = a.bm25Score > 0 ? s / (o + p) : 0, A = a.semanticScore > 0.08 ? n / (o + w) : 0, L = M + A + a.bm25Score * 5e-4 + Math.max(0, a.semanticScore) * 1e-3;
    return {
      memory: a.memory,
      score: L,
      bm25Score: a.bm25Score,
      semanticScore: a.semanticScore
    };
  }).sort((a, p) => p.score - a.score || p.memory.date.localeCompare(a.memory.date));
}
function El(e, t, s = "hybrid") {
  const { exact: n, expanded: r } = _n(t);
  if (!n.length || !e.length) return [];
  const o = to(e);
  if (s === "keyword" || s === "synonym")
    return Ml(o, n, r, s);
  const i = so(o, n, r), l = Qs(n.join(" ")), c = o.map((f, a) => {
    const p = f.original || f.image || f.generated, w = eo(l, Qs(p));
    return { memory: f.memory, bm25Score: i[a], semanticScore: w };
  });
  return no(c, 0.22, 0.68, 0.32);
}
async function Tl(e, t, s = "hybrid") {
  if (!Kt || s !== "hybrid")
    return El(e, t, s);
  const { exact: n, expanded: r } = _n(t);
  if (!n.length || !e.length) return [];
  const o = to(e), i = so(o, n, r), l = await Gn(n.join(" ")), c = await Promise.all(
    o.map((a) => Gn(a.original || a.image || a.generated))
  ), f = o.map((a, p) => ({
    memory: a.memory,
    bm25Score: i[p],
    semanticScore: eo(l, c[p])
  }));
  return no(f, 0.25, 0.5, 0.5);
}
const zn = /* @__PURE__ */ new WeakMap();
function Il(e) {
  const t = zn.get(e);
  if (t) return t;
  const s = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = [];
    for (const o of n.sources)
      if (!(o.origin !== "user" || !/^user_(?:note|supplement|turn_\d+)(?:_part_\d+)?$/.test(o.field)))
        for (const i of o.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
          const l = i.index ?? 0, c = l + i[0].length;
          i[0].trim() && r.push({ source: o, start: l, end: c, folded: i[0].toLowerCase() });
        }
    s.set(n.id, r);
  }
  return zn.set(e, s), s;
}
function Ol(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (s.length < 2) continue;
    const n = ws.find((i) => i.includes(s)), r = (n == null ? void 0 : n[0]) ?? s, o = t.get(r) ?? { exact: [], aliases: n ?? [] };
    o.exact.push(s), t.set(r, o);
  }
  return [...t.values()].sort((s, n) => n.exact[0].length - s.exact[0].length);
}
function Jn(e, t, s) {
  for (const n of t)
    for (let r = e.indexOf(n); r !== -1; r = e.indexOf(n, r + 1)) {
      const o = r + n.length;
      if (!s.some((i) => r < i.end && i.start < o))
        return s.push({ start: r, end: o }), !0;
    }
  return !1;
}
function Yn(e, t) {
  const s = [];
  let n = 0;
  for (const r of t)
    Jn(e.folded, r.exact, s) ? n++ : Jn(e.folded, r.aliases, s);
  return s.length >= 2 ? s.length * (t.length + 1) + n : 0;
}
function Al(e, t, s, n, r) {
  if (r <= 3) return null;
  const o = Ol(n);
  if (o.length < 2) return null;
  const i = Math.min(6, r, s.length + 1) - 1, l = new Set(s.slice(0, i + 1).map((w) => w.id)), c = Il(e), f = s[i];
  let a = 0;
  if (f)
    for (const w of c.get(f.id) ?? [])
      a = Math.max(a, Yn(w, o));
  let p = null;
  for (const w of t)
    if (!l.has(w.id))
      for (const M of c.get(w.id) ?? []) {
        const A = Yn(M, o);
        A > a && (a = A, p = { memory: w, fragment: M });
      }
  return p ? {
    slot: i,
    memory: p.memory,
    excerpt: p.fragment.source.text.slice(p.fragment.start, p.fragment.end).trim().slice(0, 500)
  } : null;
}
function ro(e) {
  var o, i, l, c, f, a, p, w, M;
  const t = [], s = (A, L, H) => {
    if (typeof L == "string" && L.trim())
      for (let N = 0; N < L.length; N += 8e3) t.push({ field: L.length > 8e3 ? `${A}_part_${N / 8e3}` : A, text: L.slice(N, N + 8e3), origin: H });
  };
  s("user_note", e.note, "user"), s("user_supplement", e.extra, "user");
  for (const [A, L] of (e.chat ?? []).slice(0, 100).entries()) L.role === "me" && s(`user_turn_${A}`, L.text, "user");
  s("user_mood", (o = e.mood) == null ? void 0 : o.label, "user");
  const n = new Date(e.ts ?? ""), r = Number.isNaN(n.getTime()) ? "日期未知" : `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  return r !== "日期未知" && s("record_date", r, "metadata"), s("image_scene", (i = e.facts) == null ? void 0 : i.scene, "image_model"), s("image_light", (l = e.facts) == null ? void 0 : l.light, "image_model"), s("image_subjects", (f = (c = e.facts) == null ? void 0 : c.subjects) == null ? void 0 : f.join("、"), "image_model"), s("image_text", (p = (a = e.facts) == null ? void 0 : a.text_spans) == null ? void 0 : p.join(`
`), "image_model"), { id: e.id, date: r, title: (e.note || ((M = (w = e.chat) == null ? void 0 : w.find((A) => A.role === "me")) == null ? void 0 : M.text) || "一条记录").slice(0, 80), sources: t, generated: String(e.final || e.draft || "").slice(0, 2e3) };
}
function Rl(e, t, s, n, r, o) {
  const { exact: i, expanded: l } = _n(n.terms), c = Math.min(12, Math.max(1, n.limit)), f = o && r === "hybrid" ? Al(e, t, s, i, c) : null;
  let a = s.slice(0, c);
  f && (a = s.filter((M) => M.id !== f.memory.id), a.splice(f.slot, 0, f.memory), a = a.slice(0, Math.min(c, Math.max(s.length, f.slot + 1))));
  const p = [...i, ...[...l.values()].flat()], w = (M) => {
    const A = M.sources.filter((j) => j.origin === "user").map((j) => j.text).join(`
`);
    if (A.length <= 500) return A;
    const L = A.toLowerCase();
    let H = -1;
    for (const j of p) {
      const R = L.indexOf(j);
      R !== -1 && (H === -1 || R < H) && (H = R);
    }
    if (H <= 200) return A.slice(0, 500);
    const N = Math.max(0, H - 160), B = Math.min(A.length, N + 496);
    return `${N > 0 ? "…" : ""}${A.slice(N, B)}${B < A.length ? "…" : ""}`;
  };
  return {
    matches: a.map((M) => ({
      id: M.id,
      title: M.title,
      date: M.date,
      excerpt: M.id === (f == null ? void 0 : f.memory.id) ? f.excerpt : w(M)
    })),
    total: s.length + (f && !s.some((M) => M.id === f.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function kl(e, t, s = "hybrid", n = !1) {
  const r = e.filter(
    (i) => !(t.from && i.date < t.from) && !(t.to && i.date > t.to)
  ), o = (await Tl(r, t.terms, s)).map(({ memory: i }) => i);
  return Rl(e, r, o, t, s, n);
}
const $l = { list: async () => {
  var e, t;
  return await ((e = window.LuminaRecords) == null ? void 0 : e.ready), (((t = window.LuminaRecords) == null ? void 0 : t.list()) ?? []).map(ro);
} };
function Fl() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" }
  ].map(ro);
}
const Ps = "Xenova/bge-small-zh-v1.5", Qn = "/vendor/transformers/transformers.min.js", Nl = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Zt = null;
async function oo(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function Dl() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  if (typeof e == "function")
    return { mod: await e(), localVendor: !1 };
  const t = await oo(Qn);
  return { mod: await import(t ? Qn : Nl), localVendor: t };
}
async function Ll(e) {
  var c;
  if (Zt)
    return zs(Zt), Js(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Zt;
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: t, localVendor: s } = await Dl(), n = t.env, r = t.pipeline;
  if (typeof r != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const o = await oo(`/models/${Ps}/config.json`);
  if (n) {
    if (s && n.backends && typeof n.backends == "object") {
      const f = n.backends;
      (c = f.onnx) != null && c.wasm && (f.onnx.wasm.wasmPaths = "/vendor/transformers/");
    }
    o ? (n.allowLocalModels = !0, n.localModelPath = "/models/", n.allowRemoteModels = !1) : (n.allowLocalModels = !1, n.allowRemoteModels = !0, n.remoteHost = "https://hf-mirror.com/");
  }
  const i = await r("feature-extraction", Ps, {
    dtype: "q8",
    progress_callback: (f) => {
      if (typeof (f == null ? void 0 : f.progress) == "number") {
        const a = Math.max(8, Math.min(98, Math.round(f.progress)));
        e == null || e(a, `正在加载 ${f.file || Ps} (${a}%)`);
      }
    }
  }), l = {
    async embed(f) {
      const a = await i(f, { pooling: "cls", normalize: !0 });
      return Float32Array.from(a.data);
    }
  };
  return Zt = l, zs(l), Js(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), l;
}
function Pl() {
  zs(null), Js();
}
const Vl = {
  class: "er-workspace",
  "aria-label": "证据回忆工作台"
}, jl = { class: "er-intro" }, Bl = { class: "er-intro-actions" }, Hl = ["disabled", "aria-pressed"], Kl = ["disabled"], ql = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, Ul = {
  key: 1,
  class: "er-demo",
  role: "note"
}, Wl = { class: "er-search-row" }, Xl = ["disabled"], Gl = { class: "er-search-btns" }, zl = ["disabled"], Jl = ["disabled"], Yl = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, Ql = ["disabled", "onClick"], Zl = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, ec = {
  key: 2,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, tc = { class: "er-thinking-head" }, sc = { class: "er-thinking-time" }, nc = { class: "er-thinking-steps" }, rc = { class: "er-step-body" }, oc = {
  key: 3,
  class: "er-error",
  role: "alert"
}, ic = {
  key: 4,
  class: "er-onnx-suggest",
  role: "status"
}, lc = {
  key: 5,
  class: "er-verdict"
}, cc = ["aria-expanded"], ac = {
  key: 6,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, uc = {
  key: 0,
  class: "er-compare-pickers"
}, fc = ["for"], dc = ["id", "value", "onChange"], hc = ["value", "disabled"], pc = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, gc = ["aria-pressed", "onClick"], mc = { class: "er-compare-meta" }, vc = { class: "er-date" }, _c = ["data-status"], yc = ["onClick"], bc = ["data-status"], wc = ["onClick"], xc = {
  key: 0,
  class: "er-hint"
}, Sc = ["aria-label", "onClick"], Cc = {
  key: 7,
  class: "er-grid"
}, Mc = { class: "er-panel er-clues" }, Ec = ["aria-pressed", "onClick"], Tc = {
  key: 0,
  class: "er-corrections"
}, Ic = { class: "er-panel er-candidates" }, Oc = {
  key: 0,
  class: "er-hint"
}, Ac = ["aria-pressed", "onClick"], Rc = { class: "er-date" }, kc = { class: "er-hint" }, $c = ["data-status"], Fc = { class: "er-date" }, Nc = ["data-status"], Dc = {
  key: 0,
  class: "er-hint"
}, Lc = ["onClick"], Pc = ["onClick"], Vc = { key: 0 }, jc = {
  key: 0,
  class: "er-quote-hl"
}, Bc = { key: 0 }, Hc = {
  key: 1,
  class: "er-hint"
}, Kc = {
  key: 1,
  class: "er-hint"
}, qc = {
  key: 8,
  class: "er-refine"
}, Uc = { class: "er-options" }, Wc = ["disabled", "onClick"], Xc = { class: "er-search-row" }, Gc = ["disabled"], zc = ["disabled"], Jc = ["disabled"], Yc = {
  key: 9,
  class: "er-trace"
}, Qc = {
  key: 10,
  class: "er-hint"
}, Zc = /* @__PURE__ */ ei({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const s = Y(""), n = Y(""), r = Y([]), o = Y(""), i = Y(!1), l = Y("说说你记得的片段，线索记不准也没关系。"), c = Y(""), f = Y(!1), a = Y(null), p = Y([]), w = Y(""), M = Y(""), A = Y(null), L = Y(null), H = Y(null), N = Y([]), B = Y(null), j = /* @__PURE__ */ new Set(), R = Y(!1), U = Y(!1), ae = Y(0), ue = Y(""), be = Y(0), rt = Y([]);
    let we = 0;
    function Ut() {
      rt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: R.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function ge(h, m, _) {
      const T = rt.value.find((g) => g.key === h);
      T && (T.state = m, _ !== void 0 && (T.detail = _));
    }
    const xe = We(() => p.value.find((h) => h.id === w.value)), Se = We(() => {
      var h;
      return (((h = a.value) == null ? void 0 : h.candidates) ?? []).map((m) => ({ ...m, memory: p.value.find((_) => _.id === m.memoryId) })).filter((m) => m.memory);
    }), Wt = We(() => {
      var h;
      return Se.value.length >= 2 && !!((h = a.value) != null && h.clues.length);
    }), Xt = We(() => {
      var h;
      return ((h = A.value) == null ? void 0 : h.map((m) => p.value.find((_) => _.id === m)).filter((m) => !!m)) ?? [];
    }), ot = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" }, it = (h) => ({ user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" })[h] ?? (h.startsWith("user_turn_") ? "用户对话原话" : h), xs = We(() => a.value ? a.value.status === "matched" ? "一条记录与当前线索吻合" : a.value.status === "uncertain" ? "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : ""), Gt = We(() => {
      var h;
      return (((h = a.value) == null ? void 0 : h.comparisons) ?? []).filter((m) => m.memoryId === w.value && (!M.value || m.clueId === M.value));
    }), Ee = Y(null), Te = We(() => f.value ? [
      { tag: "精准命中", text: "去年9月和小林在河边看晚霞，全程晴天", switchDemo: !1 },
      { tag: "冲突核验", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !1 },
      { tag: "诚实拒答", text: "上周和小林去海边看日出吃烧烤", switchDemo: !1 }
    ] : [
      { tag: "场景回想", text: "最近一次在窗边发呆是什么时候", switchDemo: !1 },
      { tag: "情绪线索", text: "前阵子有点累的那个晚上写了什么", switchDemo: !1 },
      { tag: "试用冲突演示", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !0 }
    ]), zt = We(() => !!(a.value && !R.value && !U.value && !i.value && (Se.value.length === 0 || Se.value.every((h) => h.supported === 0))));
    function Ss(h) {
      i.value || (h.switchDemo && !f.value && E(!0), s.value = h.text, c.value = "", _t(() => {
        var m;
        (m = document.getElementById("er-query")) == null || m.focus();
      }));
    }
    function Cs(h, m) {
      const _ = Ee.value;
      if (!_ || _.memoryId !== w.value || _.field !== m || !_.quote)
        return [{ text: h, hit: !1 }];
      const T = h.indexOf(_.quote);
      if (T === -1) return [{ text: h, hit: !1 }];
      const g = [];
      T > 0 && g.push({ text: h.slice(0, T), hit: !1 }), g.push({ text: h.slice(T, T + _.quote.length), hit: !0 });
      const S = T + _.quote.length;
      return S < h.length && g.push({ text: h.slice(S), hit: !1 }), g;
    }
    async function Ie(h, m, _) {
      var g, S, F;
      u(h), Ee.value = { memoryId: h, field: m, quote: _ }, await _t(), H.value && (H.value.open = !0), await _t();
      const T = (g = L.value) == null ? void 0 : g.querySelector(".er-quote-hl");
      T && typeof T.scrollIntoView == "function" ? T.scrollIntoView({ behavior: "smooth", block: "center" }) : ((S = L.value) == null || S.focus(), (F = L.value) == null || F.scrollIntoView({ block: "start" }));
    }
    async function dt() {
      i.value || U.value || (R.value || await ht(), R.value && s.value.trim() && O(!!r.value.length));
    }
    async function ht() {
      if (!(i.value || U.value)) {
        if (R.value) {
          Pl(), R.value = !1, ae.value = 0, ue.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        U.value = !0, ae.value = 5, ue.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await Ll((h, m) => {
            ae.value = h, ue.value = m;
          }), R.value = !0;
        } catch (h) {
          R.value = !1, ue.value = `${h instanceof Error ? h.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          U.value = !1;
        }
      }
    }
    async function Et(h, m, _) {
      var F;
      const T = new AbortController(), g = () => T.abort();
      _.addEventListener("abort", g, { once: !0 }), _.aborted && T.abort();
      const S = window.setTimeout(() => T.abort(), 1e5);
      try {
        const P = await fetch(`/api/recall/${h}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(m), signal: T.signal }), z = await P.json();
        if (!P.ok) throw new Error(((F = z.error) == null ? void 0 : F.message) || `请求失败（${P.status}）`);
        return z;
      } finally {
        clearTimeout(S), _.removeEventListener("abort", g);
      }
    }
    function qe() {
      var h;
      we++, (h = B.value) == null || h.abort(), B.value = null, i.value = !1, l.value = "已停止。可以调整线索后重新查找。";
    }
    function Ue(h, m) {
      var _;
      return (_ = a.value) == null ? void 0 : _.comparisons.find((T) => T.memoryId === h && T.clueId === m);
    }
    function u(h) {
      w.value !== h && (Ee.value = null), w.value = h;
    }
    function d(h) {
      M.value = M.value === h ? "" : h;
    }
    function v() {
      if (A.value) {
        A.value = null;
        return;
      }
      const [h, m] = Se.value;
      h && m && (A.value = [h.memoryId, m.memoryId]);
    }
    function C(h, m) {
      if (!A.value) return;
      const _ = m.target.value;
      _ !== A.value[1 - h] && (A.value[h] = _);
    }
    async function y(h) {
      var m, _;
      u(h), M.value = "", await _t(), H.value && (H.value.open = !0), (m = L.value) == null || m.focus(), (_ = L.value) == null || _.scrollIntoView({ block: "start" });
    }
    function b() {
      const h = window.LuminaVoice;
      if (!h) return;
      const m = document.getElementById("erVoiceBtn"), _ = document.getElementById("er-query"), T = document.getElementById("erVoiceStatus");
      m && _ && h.bind({ button: m, target: _, statusEl: T, defaultLabel: "🎙 语音说线索" });
      const g = document.getElementById("erRefineVoiceBtn"), S = document.getElementById("er-correction"), F = document.getElementById("erRefineVoiceStatus");
      g && S && h.bind({ button: g, target: S, statusEl: F, defaultLabel: "🎙 语音纠正" });
    }
    oi(() => {
      b();
    }), Si(a, async () => {
      await _t(), b();
    });
    async function O(h = !1) {
      var ee, te, fe;
      if (i.value) return;
      (te = (ee = window.LuminaVoice) == null ? void 0 : ee.stopAll) == null || te.call(ee);
      const m = s.value.trim();
      if (!m) {
        c.value = "先写一句你记得的片段。";
        return;
      }
      h || (r.value = []), i.value = !0;
      const _ = ++we;
      let T;
      try {
        T = f.value ? Fl() : await $l.list();
      } catch {
        i.value = !1, c.value = "本地数据库未能读取，记录没有改动。请重试。";
        return;
      }
      if (_ !== we) return;
      if (!T.length) {
        i.value = !1, c.value = "这台设备还没有记录。先记一条，或试用合成案例。";
        return;
      }
      p.value = T, i.value = !0, c.value = "", a.value = null, N.value = [], w.value = "", M.value = "", Ee.value = null, j.clear(), A.value = null, o.value = m, Ut(), ge("parse", "active", "正在拆解人物/地点/时间线索"), be.value = 0;
      const g = new AbortController();
      B.value = g;
      const S = /* @__PURE__ */ new Date(), F = `${S.getFullYear()}-${String(S.getMonth() + 1).padStart(2, "0")}-${String(S.getDate()).padStart(2, "0")}`, P = performance.now(), z = window.setInterval(() => {
        _ === we && (be.value = Math.round(performance.now() - P));
      }, 200);
      try {
        l.value = "正在理解线索，决定检索条件…";
        let J = await Et("start", { query: m, corrections: r.value, today: F }, g.signal);
        ge("parse", "done", "线索条件已拆解");
        for (let Ce = 0; J.phase === "tools"; Ce++) {
          if (Ce >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const re = await Promise.all((J.calls ?? []).map(async (Z) => {
            let Oe, pt;
            if (Z.name === "search_memories") {
              const Ne = Z.args;
              l.value = "正在本机查找相关记录…", ge("search", "active", R.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中");
              const Ms = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Tt = await kl(p.value, Ne, "hybrid", Ms);
              Oe = Tt, pt = `检索 ${Tt.searched} 条，命中 ${Tt.total} 条，返回 ${Tt.matches.length} 条`, ge("search", "done", `${Tt.matches.length} 条候选（${R.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (Z.name === "get_memory") {
              l.value = "正在读取候选原文…", ge("read", "active", `正在读取第 ${j.size + 1} 条`);
              const Ne = p.value.find((Ms) => Ms.id === Z.args.id) ?? null;
              Ne && j.add(Ne.id), Oe = { memory: Ne ? { ...Ne, generated: "" } : null }, pt = Ne ? `已读取 ${Ne.date} 的记录及 ${Ne.sources.length} 个来源字段` : "原始记录不存在", ge("read", "done", `已精读 ${j.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return N.value.push({ name: Z.name, args: JSON.stringify(Z.args), result: pt, time: Math.round(performance.now() - P) }), { callId: Z.id, result: Oe };
          }));
          l.value = "正在对照原文，并检查引用和语义…", ge("verify", "active", "逐字核验 + 独立零温审批中"), J = await Et("continue", { sessionId: J.sessionId, results: re }, g.signal);
        }
        if (_ !== we) return;
        if (!J.result) throw new Error("没有收到完整的证据结果，请重试。");
        for (const Ce of J.result.comparisons) {
          const re = p.value.find((Z) => Z.id === Ce.memoryId);
          if (!j.has(Ce.memoryId) || !re || Ce.sources.some((Z) => !re.sources.some((Oe) => Oe.field === Z.field && Oe.origin !== "image_model" && Oe.text.includes(Z.quote))))
            throw new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        }
        ge("parse", "done"), ge("search", "done"), ge("read", "done", `已精读 ${j.size} 条`), ge("verify", "done", `放行 ${J.result.checkedQuotes} 处 / 拦截 ${J.result.rejected} 项`), a.value = J.result, w.value = ((fe = J.result.candidates[0]) == null ? void 0 : fe.memoryId) ?? "", l.value = `已完成 ${N.value.length} 次本地工具执行；${((performance.now() - P) / 1e3).toFixed(1)} 秒。`;
      } catch (J) {
        if (_ !== we) return;
        c.value = g.signal.aborted ? "已停止检索。" : J instanceof DOMException && J.name === "AbortError" ? "请求超时，请稍后重试。" : J instanceof Error ? J.message : "检索失败，请稍后重试。", l.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(z), _ === we && (be.value = Math.round(performance.now() - P), i.value = !1, B.value = null);
      }
    }
    function I(h) {
      if (r.value.length >= 8) {
        c.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      r.value.push(h), n.value = "", O(!0);
    }
    function E(h) {
      f.value !== h && (qe(), f.value = h, a.value = null, N.value = [], r.value = [], p.value = [], w.value = "", M.value = "", Ee.value = null, c.value = "", A.value = null, o.value = "", n.value = "", rt.value = [], s.value = f.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", l.value = f.value ? "当前使用三条合成日记；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => E(!0) }), (h, m) => {
      var _, T;
      return k(), $("section", Vl, [
        x("div", jl, [
          m[7] || (m[7] = x("div", null, [
            x("p", { class: "er-eyebrow" }, "聊着找"),
            x("h2", null, "把记得的片段，放回原文里核对。"),
            x("p", null, "线索可以不完整，也可以改。没写下来的事，先留作未知。")
          ], -1)),
          x("div", Bl, [
            x("button", {
              class: Pe(["er-link er-onnx-btn", { active: R.value }]),
              type: "button",
              disabled: i.value || U.value,
              "aria-pressed": R.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: ht
            }, D(U.value ? `加载 ONNX 向量 ${ae.value}%…` : R.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, Hl),
            x("button", {
              class: "er-link",
              type: "button",
              disabled: i.value,
              onClick: m[0] || (m[0] = (g) => E(!f.value))
            }, D(f.value ? "返回我的记录" : "试用合成案例"), 9, Kl)
          ])
        ]),
        ue.value ? (k(), $("p", ql, D(ue.value), 1)) : se("", !0),
        f.value ? (k(), $("p", Ul, "合成案例 · 仅在此工作台临时使用，不会写入、覆盖或同步你的日记。模型输出不预设。")) : se("", !0),
        x("form", {
          class: "er-search",
          onSubmit: m[4] || (m[4] = mt((g) => O(!1), ["prevent"]))
        }, [
          m[9] || (m[9] = x("label", { for: "er-query" }, [
            Re("你记得什么？ "),
            x("span", { class: "er-kbd-tip" }, "Ctrl / ⌘ + Enter 快速核对")
          ], -1)),
          x("div", Wl, [
            Rs(x("textarea", {
              id: "er-query",
              "onUpdate:modelValue": m[1] || (m[1] = (g) => s.value = g),
              disabled: i.value,
              maxlength: "1000",
              rows: "2",
              placeholder: "记得和谁、在哪儿，或者那时的心情…",
              onKeydown: [
                m[2] || (m[2] = Un(mt((g) => O(!1), ["ctrl", "prevent"]), ["enter"])),
                m[3] || (m[3] = Un(mt((g) => O(!1), ["meta", "prevent"]), ["enter"]))
              ]
            }, null, 40, Xl), [
              [qn, s.value]
            ]),
            x("div", Gl, [
              x("button", {
                id: "erVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: i.value,
                "aria-pressed": "false",
                title: "本机离线 Whisper-Tiny 中文语音转文字，音频不离端"
              }, "🎙 语音说线索", 8, zl),
              x("button", {
                class: "er-primary",
                type: "submit",
                disabled: i.value
              }, D(i.value ? "正在核对…" : "查找并核对"), 9, Jl),
              i.value ? (k(), $("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: qe
              }, "停止")) : se("", !0)
            ])
          ]),
          m[10] || (m[10] = x("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          x("div", Yl, [
            m[8] || (m[8] = x("span", { class: "er-quick-label" }, "试试问：", -1)),
            (k(!0), $(K, null, oe(Te.value, (g, S) => (k(), $("button", {
              key: S,
              class: "er-quick-pill",
              type: "button",
              disabled: i.value,
              onClick: (F) => Ss(g)
            }, [
              x("b", null, D(g.tag), 1),
              Re(" " + D(g.text), 1)
            ], 8, Ql))), 128))
          ]),
          m[11] || (m[11] = x("small", null, "检索在本机执行；匹配摘要和选中候选的文字会发送给 AI 服务核对，照片不会随本次查询上传。这里的纠正只改变线索。", -1))
        ], 32),
        x("p", Zl, D(l.value), 1),
        (i.value || a.value) && rt.value.length ? (k(), $("div", ec, [
          x("div", tc, [
            x("span", null, D(i.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            x("span", sc, D((be.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          x("ol", nc, [
            (k(!0), $(K, null, oe(rt.value, (g) => (k(), $("li", {
              key: g.key,
              class: Pe(["er-step", g.state])
            }, [
              m[12] || (m[12] = x("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              x("div", rc, [
                x("strong", null, D(g.label), 1),
                x("span", null, D(g.detail), 1)
              ])
            ], 2))), 128))
          ])
        ])) : se("", !0),
        c.value ? (k(), $("p", oc, D(c.value), 1)) : se("", !0),
        zt.value ? (k(), $("div", ic, [
          m[13] || (m[13] = x("div", null, [
            x("strong", null, "没找到完全对上的原词？"),
            x("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          x("button", {
            class: "er-link",
            type: "button",
            onClick: dt
          }, "开启端侧语义并重检")
        ])) : se("", !0),
        a.value ? (k(), $("div", lc, [
          x("div", null, [
            x("h3", null, D(xs.value), 1),
            x("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + D(a.value.rejected ? `有 ${a.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          Wt.value ? (k(), $("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!A.value,
            onClick: v
          }, D(A.value ? "收起对照" : "对照两条记录"), 9, cc)) : se("", !0)
        ])) : se("", !0),
        a.value && Wt.value ? Rs((k(), $("section", ac, [
          m[15] || (m[15] = x("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          A.value ? (k(), $("div", uc, [
            (k(), $(K, null, oe([0, 1], (g) => x("div", {
              key: g,
              class: "er-compare-picker"
            }, [
              x("label", {
                for: `er-compare-record-${g}`
              }, D(g === 0 ? "第一条记录" : "第二条记录"), 9, fc),
              x("select", {
                id: `er-compare-record-${g}`,
                value: A.value[g],
                onChange: (S) => C(g, S)
              }, [
                (k(!0), $(K, null, oe(Se.value, (S) => (k(), $("option", {
                  key: S.memoryId,
                  value: S.memoryId,
                  disabled: S.memoryId === A.value[1 - g]
                }, D(S.memory.date) + " · " + D(S.memory.title), 9, hc))), 128))
              ], 40, dc)
            ])), 64))
          ])) : se("", !0),
          x("div", pc, [
            (k(!0), $(K, null, oe(a.value.clues, (g) => (k(), $("button", {
              key: g.id,
              class: Pe(["er-clue", { active: M.value === g.id }]),
              type: "button",
              "aria-pressed": M.value === g.id,
              onClick: (S) => d(g.id)
            }, D(g.text), 11, gc))), 128))
          ]),
          (k(!0), $(K, null, oe(a.value.clues, (g) => (k(), $("article", {
            key: g.id,
            class: Pe(["er-compare-row", { "er-compare-row-active": M.value === g.id }])
          }, [
            x("h4", null, D(g.text), 1),
            (k(!0), $(K, null, oe(Xt.value, (S) => {
              var F, P, z, ee;
              return k(), $("div", {
                key: S.id,
                class: "er-proof er-compare-side"
              }, [
                x("div", mc, [
                  x("span", vc, D(S.date), 1),
                  x("span", {
                    class: "er-tag",
                    "data-status": ((F = Ue(S.id, g.id)) == null ? void 0 : F.status) ?? "unknown"
                  }, D(ot[((P = Ue(S.id, g.id)) == null ? void 0 : P.status) ?? "unknown"]), 9, _c)
                ]),
                (k(!0), $(K, null, oe(((z = Ue(S.id, g.id)) == null ? void 0 : z.sources) ?? [], (te, fe) => {
                  var J;
                  return k(), $("blockquote", {
                    key: fe,
                    class: "er-quote-clickable",
                    onClick: (Ce) => Ie(S.id, te.field, te.quote)
                  }, [
                    x("span", {
                      class: "er-ink-quote",
                      "data-status": (J = Ue(S.id, g.id)) == null ? void 0 : J.status
                    }, D(te.quote), 9, bc),
                    x("cite", null, [
                      Re(D(it(te.field)) + " · 已核对逐字引用 ", 1),
                      x("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: mt((Ce) => Ie(S.id, te.field, te.quote), ["stop"])
                      }, "定位原文 ↗", 8, wc)
                    ])
                  ], 8, yc);
                }), 128)),
                (ee = Ue(S.id, g.id)) != null && ee.sources.length ? se("", !0) : (k(), $("p", xc, "这条记录没有可引用的原文依据。")),
                x("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${S.date} ${S.title} 的原文`,
                  onClick: (te) => y(S.id)
                }, [...m[14] || (m[14] = [
                  Re("查看原文 ", -1),
                  x("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Sc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [Zi, A.value]
        ]) : se("", !0),
        a.value ? (k(), $("div", Cc, [
          x("aside", Mc, [
            m[17] || (m[17] = x("h3", null, "你的线索", -1)),
            m[18] || (m[18] = x("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (k(!0), $(K, null, oe(a.value.clues, (g) => (k(), $("button", {
              key: g.id,
              class: Pe(["er-clue", { active: M.value === g.id }]),
              "aria-pressed": M.value === g.id,
              onClick: (S) => d(g.id)
            }, D(g.text), 11, Ec))), 128)),
            r.value.length ? (k(), $("div", Tc, [
              m[16] || (m[16] = x("h4", null, "本轮纠正", -1)),
              (k(!0), $(K, null, oe(r.value, (g, S) => (k(), $("p", { key: S }, D(g), 1))), 128))
            ])) : se("", !0)
          ]),
          x("section", Ic, [
            x("h3", null, [
              m[19] || (m[19] = Re("候选记忆 ", -1)),
              x("span", null, D(Se.value.length), 1)
            ]),
            Se.value.length ? se("", !0) : (k(), $("p", Oc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (k(!0), $(K, null, oe(Se.value, (g) => (k(), $("button", {
              key: g.memoryId,
              class: Pe(["er-memory", { active: w.value === g.memoryId }]),
              "aria-pressed": w.value === g.memoryId,
              onClick: (S) => u(g.memoryId)
            }, [
              x("span", Rc, D(g.memory.date), 1),
              x("strong", null, D(g.memory.title), 1),
              x("span", kc, D(g.supported) + " 条线索有支持 · " + D(g.conflicts) + " 条明确冲突", 1),
              (k(!0), $(K, null, oe(a.value.clues.filter((S) => !M.value || S.id === M.value), (S) => {
                var F, P;
                return k(), $("span", {
                  key: S.id,
                  class: "er-matrix"
                }, [
                  x("span", null, D(S.text), 1),
                  x("span", {
                    class: "er-tag",
                    "data-status": ((F = Ue(g.memoryId, S.id)) == null ? void 0 : F.status) ?? "unknown"
                  }, D(ot[((P = Ue(g.memoryId, S.id)) == null ? void 0 : P.status) ?? "unknown"]), 9, $c)
                ]);
              }), 128))
            ], 10, Ac))), 128))
          ]),
          x("section", {
            ref_key: "originalPanel",
            ref: L,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            m[22] || (m[22] = x("h3", null, "原始证据", -1)),
            xe.value ? (k(), $(K, { key: 0 }, [
              x("p", Fc, D(xe.value.date) + " · " + D(xe.value.id), 1),
              (k(!0), $(K, null, oe(Gt.value, (g) => {
                var S;
                return k(), $("article", {
                  key: g.clueId,
                  class: "er-proof"
                }, [
                  x("h4", null, D((S = a.value.clues.find((F) => F.id === g.clueId)) == null ? void 0 : S.text), 1),
                  x("span", {
                    class: "er-tag",
                    "data-status": g.status
                  }, D(ot[g.status]), 9, Nc),
                  g.status === "unknown" ? (k(), $("p", Dc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : se("", !0),
                  (k(!0), $(K, null, oe(g.sources, (F, P) => (k(), $("blockquote", {
                    key: P,
                    class: "er-quote-clickable",
                    onClick: (z) => Ie(xe.value.id, F.field, F.quote)
                  }, [
                    x("span", null, D(F.quote), 1),
                    x("cite", null, [
                      Re(D(it(F.field)) + " · 已核对逐字引用 ", 1),
                      x("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: mt((z) => Ie(xe.value.id, F.field, F.quote), ["stop"])
                      }, "定位原文 ↗", 8, Pc)
                    ])
                  ], 8, Lc))), 128))
                ]);
              }), 128)),
              x("details", {
                ref_key: "originalDetails",
                ref: H,
                class: "er-original"
              }, [
                m[21] || (m[21] = x("summary", null, "查看这条记录的完整来源", -1)),
                (k(!0), $(K, null, oe(xe.value.sources, (g) => (k(), $("div", {
                  key: g.field
                }, [
                  x("h4", null, [
                    Re(D(it(g.field)) + " ", 1),
                    g.origin === "image_model" ? (k(), $("small", Vc, "未核对的 AI 观察")) : se("", !0)
                  ]),
                  x("p", null, [
                    (k(!0), $(K, null, oe(Cs(g.text, g.field), (S, F) => (k(), $(K, { key: F }, [
                      S.hit ? (k(), $("mark", jc, D(S.text), 1)) : (k(), $(K, { key: 1 }, [
                        Re(D(S.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                xe.value.generated ? (k(), $("div", Bc, [
                  m[20] || (m[20] = x("h4", null, [
                    Re("AI 整理 / 保存正文 "),
                    x("small", null, "不作为用户原话证据")
                  ], -1)),
                  x("p", null, D(xe.value.generated), 1)
                ])) : se("", !0),
                xe.value.sources.some((g) => g.origin === "user") ? se("", !0) : (k(), $("p", Hc, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512)
            ], 64)) : (k(), $("p", Kc, "选一条候选记录查看证据。"))
          ], 512)
        ])) : se("", !0),
        a.value ? (k(), $("section", qc, [
          x("h3", null, D(((_ = a.value.clarification) == null ? void 0 : _.question) || "有什么线索需要调整？"), 1),
          x("div", Uc, [
            (k(!0), $(K, null, oe(((T = a.value.clarification) == null ? void 0 : T.options) ?? [], (g, S) => (k(), $("button", {
              key: S,
              class: "er-option",
              disabled: i.value,
              onClick: (F) => I(g.text)
            }, D(g.label), 9, Wc))), 128))
          ]),
          x("form", {
            onSubmit: m[6] || (m[6] = mt((g) => n.value.trim() && I(n.value.trim()), ["prevent"]))
          }, [
            m[23] || (m[23] = x("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            x("div", Xc, [
              Rs(x("input", {
                id: "er-correction",
                "onUpdate:modelValue": m[5] || (m[5] = (g) => n.value = g),
                disabled: i.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, Gc), [
                [qn, n.value]
              ]),
              x("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: i.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, "🎙 语音纠正", 8, zc),
              x("button", {
                class: "er-primary",
                disabled: i.value || !n.value.trim()
              }, "调整后重新查找", 8, Jc)
            ]),
            m[24] || (m[24] = x("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          m[25] || (m[25] = x("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : se("", !0),
        N.value.length ? (k(), $("details", Yc, [
          x("summary", null, "为什么这样判断 · 查看真实工具执行（" + D(N.value.length) + " 次）", 1),
          x("ol", null, [
            (k(!0), $(K, null, oe(N.value, (g, S) => (k(), $("li", { key: S }, [
              x("strong", null, D(g.name), 1),
              x("span", null, D(g.result) + " · " + D(g.time) + "ms", 1),
              x("code", null, D(g.args), 1)
            ]))), 128))
          ]),
          m[26] || (m[26] = x("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : se("", !0),
        o.value && !a.value && !i.value && !c.value ? (k(), $("p", Qc, "上次线索：" + D(o.value), 1)) : se("", !0)
      ]);
    };
  }
}), Zn = document.getElementById("evidenceWorkspace");
Zn && (yl(Zc).mount(Zn), window.LuminaEvidence = { version: "0.1.0" });
