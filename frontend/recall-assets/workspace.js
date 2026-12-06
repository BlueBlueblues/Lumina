/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ps(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const Y = {}, ot = [], js = () => {
}, Bn = () => !1, Zt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Vs = (e) => e.startsWith("onUpdate:"), ke = Object.assign, Yr = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Jr = Object.prototype.hasOwnProperty, B = (e, t) => Jr.call(e, t), L = Array.isArray, it = (e) => es(e) === "[object Map]", Kn = (e) => es(e) === "[object Set]", z = (e) => typeof e == "function", ee = (e) => typeof e == "string", Ke = (e) => typeof e == "symbol", Q = (e) => e !== null && typeof e == "object", Un = (e) => (Q(e) || z(e)) && z(e.then) && z(e.catch), Wn = Object.prototype.toString, es = (e) => Wn.call(e), Qr = (e) => es(e).slice(8, -1), qn = (e) => es(e) === "[object Object]", Hs = (e) => ee(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, yt = /* @__PURE__ */ Ps(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ts = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (s) => t[s] || (t[s] = e(s));
}, Zr = /-\w/g, Ve = ts(
  (e) => e.replace(Zr, (t) => t.slice(1).toUpperCase())
), eo = /\B([A-Z])/g, Je = ts(
  (e) => e.replace(eo, "-$1").toLowerCase()
), Xn = ts((e) => e.charAt(0).toUpperCase() + e.slice(1)), fs = ts(
  (e) => e ? `on${Xn(e)}` : ""
), lt = (e, t) => !Object.is(e, t), Ht = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, zn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, Bs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let ln;
const ss = () => ln || (ln = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ks(e) {
  if (L(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = ee(n) ? ro(n) : Ks(n);
      if (r)
        for (const o in r)
          t[o] = r[o];
    }
    return t;
  } else if (ee(e) || Q(e))
    return e;
}
const to = /;(?![^(]*\))/g, so = /:([^]+)/, no = /\/\*[^]*?\*\//g;
function ro(e) {
  const t = {};
  return e.replace(no, "").split(to).forEach((s) => {
    if (s) {
      const n = s.split(so);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Ie(e) {
  let t = "";
  if (ee(e))
    t = e;
  else if (L(e))
    for (let s = 0; s < e.length; s++) {
      const n = Ie(e[s]);
      n && (t += n + " ");
    }
  else if (Q(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const oo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", io = /* @__PURE__ */ Ps(oo);
function Gn(e) {
  return !!e || e === "";
}
const Yn = (e) => !!(e && e.__v_isRef === !0), F = (e) => ee(e) ? e : e == null ? "" : L(e) || Q(e) && (e.toString === Wn || !z(e.toString)) ? Yn(e) ? F(e.value) : JSON.stringify(e, Jn, 2) : String(e), Jn = (e, t) => Yn(t) ? Jn(e, t.value) : it(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], o) => (s[ds(n, o) + " =>"] = r, s),
    {}
  )
} : Kn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => ds(s))
} : Ke(t) ? ds(t) : Q(t) && !L(t) && !qn(t) ? String(t) : t, ds = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ke(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ae;
class lo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = ae, !t && ae && (this.index = (ae.scopes || (ae.scopes = [])).push(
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
      const s = ae;
      try {
        return ae = this, t();
      } finally {
        ae = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ae, ae = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (ae = this.prevScope, this.prevScope = void 0);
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
let U;
const hs = /* @__PURE__ */ new WeakSet();
class co {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ae && ae.active && ae.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, hs.has(this) && (hs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Zn(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, cn(this), er(this);
    const t = U, s = ve;
    U = this, ve = !0;
    try {
      return this.fn();
    } finally {
      tr(this), U = t, ve = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        qs(t);
      this.deps = this.depsTail = void 0, cn(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? hs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let Qn = 0, bt, xt;
function Zn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = xt, xt = e;
    return;
  }
  e.next = bt, bt = e;
}
function Us() {
  Qn++;
}
function Ws() {
  if (--Qn > 0)
    return;
  if (xt) {
    let t = xt;
    for (xt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; bt; ) {
    let t = bt;
    for (bt = void 0; t; ) {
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
function er(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function tr(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), qs(n), ao(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function Ms(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (sr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function sr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Tt) || (e.globalVersion = Tt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ms(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = U, n = ve;
  U = e, ve = !0;
  try {
    er(e);
    const r = e.fn(e._value);
    (t.version === 0 || lt(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    U = s, ve = n, tr(e), e.flags &= -3;
  }
}
function qs(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let o = s.computed.deps; o; o = o.nextDep)
      qs(o, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function ao(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let ve = !0;
const nr = [];
function at() {
  nr.push(ve), ve = !1;
}
function ut() {
  const e = nr.pop();
  ve = e === void 0 ? !0 : e;
}
function cn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = U;
    U = void 0;
    try {
      t();
    } finally {
      U = s;
    }
  }
}
let Tt = 0;
class uo {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Xs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!U || !ve || U === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== U)
      s = this.activeLink = new uo(U, this), U.deps ? (s.prevDep = U.depsTail, U.depsTail.nextDep = s, U.depsTail = s) : U.deps = U.depsTail = s, rr(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = U.depsTail, s.nextDep = void 0, U.depsTail.nextDep = s, U.depsTail = s, U.deps === s && (U.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Tt++, this.notify(t);
  }
  notify(t) {
    Us();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ws();
    }
  }
}
function rr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        rr(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Cs = /* @__PURE__ */ new WeakMap(), Ge = Symbol(
  ""
), Ts = Symbol(
  ""
), Et = Symbol(
  ""
);
function re(e, t, s) {
  if (ve && U) {
    let n = Cs.get(e);
    n || Cs.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new Xs()), r.map = n, r.key = s), r.track();
  }
}
function Re(e, t, s, n, r, o) {
  const i = Cs.get(e);
  if (!i) {
    Tt++;
    return;
  }
  const l = (u) => {
    u && u.trigger();
  };
  if (Us(), t === "clear")
    i.forEach(l);
  else {
    const u = L(e), p = u && Hs(s);
    if (u && s === "length") {
      const f = Number(n);
      i.forEach((g, S) => {
        (S === "length" || S === Et || !Ke(S) && S >= f) && l(g);
      });
    } else
      switch ((s !== void 0 || i.has(void 0)) && l(i.get(s)), p && l(i.get(Et)), t) {
        case "add":
          u ? p && l(i.get("length")) : (l(i.get(Ge)), it(e) && l(i.get(Ts)));
          break;
        case "delete":
          u || (l(i.get(Ge)), it(e) && l(i.get(Ts)));
          break;
        case "set":
          it(e) && l(i.get(Ge));
          break;
      }
  }
  Ws();
}
function et(e) {
  const t = V(e);
  return t === e ? t : (re(t, "iterate", Et), Ne(e) ? t : t.map(te));
}
function ns(e) {
  return re(e = V(e), "iterate", Et), e;
}
const fo = {
  __proto__: null,
  [Symbol.iterator]() {
    return ps(this, Symbol.iterator, te);
  },
  concat(...e) {
    return et(this).concat(
      ...e.map((t) => L(t) ? et(t) : t)
    );
  },
  entries() {
    return ps(this, "entries", (e) => (e[1] = te(e[1]), e));
  },
  every(e, t) {
    return Oe(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Oe(this, "filter", e, t, (s) => s.map(te), arguments);
  },
  find(e, t) {
    return Oe(this, "find", e, t, te, arguments);
  },
  findIndex(e, t) {
    return Oe(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Oe(this, "findLast", e, t, te, arguments);
  },
  findLastIndex(e, t) {
    return Oe(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Oe(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return gs(this, "includes", e);
  },
  indexOf(...e) {
    return gs(this, "indexOf", e);
  },
  join(e) {
    return et(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return gs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Oe(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return gt(this, "pop");
  },
  push(...e) {
    return gt(this, "push", e);
  },
  reduce(e, ...t) {
    return an(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return an(this, "reduceRight", e, t);
  },
  shift() {
    return gt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Oe(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return gt(this, "splice", e);
  },
  toReversed() {
    return et(this).toReversed();
  },
  toSorted(e) {
    return et(this).toSorted(e);
  },
  toSpliced(...e) {
    return et(this).toSpliced(...e);
  },
  unshift(...e) {
    return gt(this, "unshift", e);
  },
  values() {
    return ps(this, "values", te);
  }
};
function ps(e, t, s) {
  const n = ns(e), r = n[t]();
  return n !== e && !Ne(e) && (r._next = r.next, r.next = () => {
    const o = r._next();
    return o.done || (o.value = s(o.value)), o;
  }), r;
}
const ho = Array.prototype;
function Oe(e, t, s, n, r, o) {
  const i = ns(e), l = i !== e && !Ne(e), u = i[t];
  if (u !== ho[t]) {
    const g = u.apply(e, o);
    return l ? te(g) : g;
  }
  let p = s;
  i !== e && (l ? p = function(g, S) {
    return s.call(this, te(g), S, e);
  } : s.length > 2 && (p = function(g, S) {
    return s.call(this, g, S, e);
  }));
  const f = u.call(i, p, n);
  return l && r ? r(f) : f;
}
function an(e, t, s, n) {
  const r = ns(e);
  let o = s;
  return r !== e && (Ne(e) ? s.length > 3 && (o = function(i, l, u) {
    return s.call(this, i, l, u, e);
  }) : o = function(i, l, u) {
    return s.call(this, i, te(l), u, e);
  }), r[t](o, ...n);
}
function gs(e, t, s) {
  const n = V(e);
  re(n, "iterate", Et);
  const r = n[t](...s);
  return (r === -1 || r === !1) && Js(s[0]) ? (s[0] = V(s[0]), n[t](...s)) : r;
}
function gt(e, t, s = []) {
  at(), Us();
  const n = V(e)[t].apply(e, s);
  return Ws(), ut(), n;
}
const po = /* @__PURE__ */ Ps("__proto__,__v_isRef,__isVue"), or = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ke)
);
function go(e) {
  Ke(e) || (e = String(e));
  const t = V(this);
  return re(t, "has", e), t.hasOwnProperty(e);
}
class ir {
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
      return n === (r ? o ? Co : ur : o ? ar : cr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const i = L(t);
    if (!r) {
      let u;
      if (i && (u = fo[s]))
        return u;
      if (s === "hasOwnProperty")
        return go;
    }
    const l = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      fe(t) ? t : n
    );
    if ((Ke(s) ? or.has(s) : po(s)) || (r || re(t, "get", s), o))
      return l;
    if (fe(l)) {
      const u = i && Hs(s) ? l : l.value;
      return r && Q(u) ? Os(u) : u;
    }
    return Q(l) ? r ? Os(l) : fr(l) : l;
  }
}
class lr extends ir {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let o = t[s];
    if (!this._isShallow) {
      const u = He(o);
      if (!Ne(n) && !He(n) && (o = V(o), n = V(n)), !L(t) && fe(o) && !fe(n))
        return u || (o.value = n), !0;
    }
    const i = L(t) && Hs(s) ? Number(s) < t.length : B(t, s), l = Reflect.set(
      t,
      s,
      n,
      fe(t) ? t : r
    );
    return t === V(r) && (i ? lt(n, o) && Re(t, "set", s, n) : Re(t, "add", s, n)), l;
  }
  deleteProperty(t, s) {
    const n = B(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Re(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Ke(s) || !or.has(s)) && re(t, "has", s), n;
  }
  ownKeys(t) {
    return re(
      t,
      "iterate",
      L(t) ? "length" : Ge
    ), Reflect.ownKeys(t);
  }
}
class mo extends ir {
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
const _o = /* @__PURE__ */ new lr(), vo = /* @__PURE__ */ new mo(), yo = /* @__PURE__ */ new lr(!0);
const Es = (e) => e, Pt = (e) => Reflect.getPrototypeOf(e);
function bo(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, o = V(r), i = it(o), l = e === "entries" || e === Symbol.iterator && i, u = e === "keys" && i, p = r[e](...n), f = s ? Es : t ? Wt : te;
    return !t && re(
      o,
      "iterate",
      u ? Ts : Ge
    ), {
      // iterator protocol
      next() {
        const { value: g, done: S } = p.next();
        return S ? { value: g, done: S } : {
          value: l ? [f(g[0]), f(g[1])] : f(g),
          done: S
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function jt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function xo(e, t) {
  const s = {
    get(r) {
      const o = this.__v_raw, i = V(o), l = V(r);
      e || (lt(r, l) && re(i, "get", r), re(i, "get", l));
      const { has: u } = Pt(i), p = t ? Es : e ? Wt : te;
      if (u.call(i, r))
        return p(o.get(r));
      if (u.call(i, l))
        return p(o.get(l));
      o !== i && o.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && re(V(r), "iterate", Ge), r.size;
    },
    has(r) {
      const o = this.__v_raw, i = V(o), l = V(r);
      return e || (lt(r, l) && re(i, "has", r), re(i, "has", l)), r === l ? o.has(r) : o.has(r) || o.has(l);
    },
    forEach(r, o) {
      const i = this, l = i.__v_raw, u = V(l), p = t ? Es : e ? Wt : te;
      return !e && re(u, "iterate", Ge), l.forEach((f, g) => r.call(o, p(f), p(g), i));
    }
  };
  return ke(
    s,
    e ? {
      add: jt("add"),
      set: jt("set"),
      delete: jt("delete"),
      clear: jt("clear")
    } : {
      add(r) {
        !t && !Ne(r) && !He(r) && (r = V(r));
        const o = V(this);
        return Pt(o).has.call(o, r) || (o.add(r), Re(o, "add", r, r)), this;
      },
      set(r, o) {
        !t && !Ne(o) && !He(o) && (o = V(o));
        const i = V(this), { has: l, get: u } = Pt(i);
        let p = l.call(i, r);
        p || (r = V(r), p = l.call(i, r));
        const f = u.call(i, r);
        return i.set(r, o), p ? lt(o, f) && Re(i, "set", r, o) : Re(i, "add", r, o), this;
      },
      delete(r) {
        const o = V(this), { has: i, get: l } = Pt(o);
        let u = i.call(o, r);
        u || (r = V(r), u = i.call(o, r)), l && l.call(o, r);
        const p = o.delete(r);
        return u && Re(o, "delete", r, void 0), p;
      },
      clear() {
        const r = V(this), o = r.size !== 0, i = r.clear();
        return o && Re(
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
    s[r] = bo(r, e, t);
  }), s;
}
function zs(e, t) {
  const s = xo(e, t);
  return (n, r, o) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? n : Reflect.get(
    B(s, r) && r in n ? s : n,
    r,
    o
  );
}
const wo = {
  get: /* @__PURE__ */ zs(!1, !1)
}, So = {
  get: /* @__PURE__ */ zs(!1, !0)
}, Mo = {
  get: /* @__PURE__ */ zs(!0, !1)
};
const cr = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap(), ur = /* @__PURE__ */ new WeakMap(), Co = /* @__PURE__ */ new WeakMap();
function To(e) {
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
function Eo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : To(Qr(e));
}
function fr(e) {
  return He(e) ? e : Gs(
    e,
    !1,
    _o,
    wo,
    cr
  );
}
function Oo(e) {
  return Gs(
    e,
    !1,
    yo,
    So,
    ar
  );
}
function Os(e) {
  return Gs(
    e,
    !0,
    vo,
    Mo,
    ur
  );
}
function Gs(e, t, s, n, r) {
  if (!Q(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = Eo(e);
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
function Ys(e) {
  return He(e) ? Ys(e.__v_raw) : !!(e && e.__v_isReactive);
}
function He(e) {
  return !!(e && e.__v_isReadonly);
}
function Ne(e) {
  return !!(e && e.__v_isShallow);
}
function Js(e) {
  return e ? !!e.__v_raw : !1;
}
function V(e) {
  const t = e && e.__v_raw;
  return t ? V(t) : e;
}
function Ao(e) {
  return !B(e, "__v_skip") && Object.isExtensible(e) && zn(e, "__v_skip", !0), e;
}
const te = (e) => Q(e) ? fr(e) : e, Wt = (e) => Q(e) ? Os(e) : e;
function fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function G(e) {
  return Io(e, !1);
}
function Io(e, t) {
  return fe(e) ? e : new Ro(e, t);
}
class Ro {
  constructor(t, s) {
    this.dep = new Xs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : V(t), this._value = s ? t : te(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || Ne(t) || He(t);
    t = n ? t : V(t), lt(t, s) && (this._rawValue = t, this._value = n ? t : te(t), this.dep.trigger());
  }
}
function Fo(e) {
  return fe(e) ? e.value : e;
}
const $o = {
  get: (e, t, s) => t === "__v_raw" ? e : Fo(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return fe(r) && !fe(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function dr(e) {
  return Ys(e) ? e : new Proxy(e, $o);
}
class No {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new Xs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Tt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    U !== this)
      return Zn(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return sr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function ko(e, t, s = !1) {
  let n, r;
  return z(e) ? n = e : (n = e.get, r = e.set), new No(n, r, s);
}
function st(e, t = 1 / 0, s) {
  if (t <= 0 || !Q(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, fe(e))
    st(e.value, t, s);
  else if (L(e))
    for (let n = 0; n < e.length; n++)
      st(e[n], t, s);
  else if (Kn(e) || it(e))
    e.forEach((n) => {
      st(n, t, s);
    });
  else if (qn(e)) {
    for (const n in e)
      st(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && st(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Rt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    rs(r, t, s);
  }
}
function Ye(e, t, s, n) {
  if (z(e)) {
    const r = Rt(e, t, s, n);
    return r && Un(r) && r.catch((o) => {
      rs(o, t, s);
    }), r;
  }
  if (L(e)) {
    const r = [];
    for (let o = 0; o < e.length; o++)
      r.push(Ye(e[o], t, s, n));
    return r;
  }
}
function rs(e, t, s, n = !0) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: i } = t && t.appContext.config || Y;
  if (t) {
    let l = t.parent;
    const u = t.proxy, p = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; l; ) {
      const f = l.ec;
      if (f) {
        for (let g = 0; g < f.length; g++)
          if (f[g](e, u, p) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      at(), Rt(o, null, 10, [
        e,
        u,
        p
      ]), ut();
      return;
    }
  }
  Do(e, s, r, n, i);
}
function Do(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const oe = [];
let Se = -1;
const ct = [];
let Pe = null, nt = 0;
const hr = /* @__PURE__ */ Promise.resolve();
let qt = null;
function pr(e) {
  const t = qt || hr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Lo(e) {
  let t = Se + 1, s = oe.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = oe[n], o = Ot(r);
    o < e || o === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function gr(e) {
  if (!(e.flags & 1)) {
    const t = Ot(e), s = oe[oe.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Ot(s) ? oe.push(e) : oe.splice(Lo(t), 0, e), e.flags |= 1, mr();
  }
}
function mr() {
  qt || (qt = hr.then(vr));
}
function Po(e) {
  L(e) ? ct.push(...e) : Pe && e.id === -1 ? Pe.splice(nt + 1, 0, e) : e.flags & 1 || (ct.push(e), e.flags |= 1), mr();
}
function un(e, t, s = Se + 1) {
  for (; s < oe.length; s++) {
    const n = oe[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      oe.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function _r(e) {
  if (ct.length) {
    const t = [...new Set(ct)].sort(
      (s, n) => Ot(s) - Ot(n)
    );
    if (ct.length = 0, Pe) {
      Pe.push(...t);
      return;
    }
    for (Pe = t, nt = 0; nt < Pe.length; nt++) {
      const s = Pe[nt];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    Pe = null, nt = 0;
  }
}
const Ot = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function vr(e) {
  try {
    for (Se = 0; Se < oe.length; Se++) {
      const t = oe[Se];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Rt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Se < oe.length; Se++) {
      const t = oe[Se];
      t && (t.flags &= -2);
    }
    Se = -1, oe.length = 0, _r(), qt = null, (oe.length || ct.length) && vr();
  }
}
let _e = null, yr = null;
function Xt(e) {
  const t = _e;
  return _e = e, yr = e && e.type.__scopeId || null, t;
}
function jo(e, t = _e, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && mn(-1);
    const o = Xt(t);
    let i;
    try {
      i = e(...r);
    } finally {
      Xt(o), n._d && mn(1);
    }
    return i;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ms(e, t) {
  if (_e === null)
    return e;
  const s = ls(_e), n = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [o, i, l, u = Y] = t[r];
    o && (z(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && st(i), n.push({
      dir: o,
      instance: s,
      value: i,
      oldValue: void 0,
      arg: l,
      modifiers: u
    }));
  }
  return e;
}
function Xe(e, t, s, n) {
  const r = e.dirs, o = t && t.dirs;
  for (let i = 0; i < r.length; i++) {
    const l = r[i];
    o && (l.oldValue = o[i].value);
    let u = l.dir[n];
    u && (at(), Ye(u, s, 8, [
      e.el,
      l,
      e,
      t
    ]), ut());
  }
}
const Vo = Symbol("_vte"), Ho = (e) => e.__isTeleport, Bo = Symbol("_leaveCb");
function Qs(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Qs(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Ko(e, t) {
  return z(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ke({ name: e.name }, t, { setup: e })
  ) : e;
}
function Uo(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const zt = /* @__PURE__ */ new WeakMap();
function wt(e, t, s, n, r = !1) {
  if (L(e)) {
    e.forEach(
      (T, k) => wt(
        T,
        t && (L(t) ? t[k] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (St(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && wt(e, t, s, n.component.subTree);
    return;
  }
  const o = n.shapeFlag & 4 ? ls(n.component) : n.el, i = r ? null : o, { i: l, r: u } = e, p = t && t.r, f = l.refs === Y ? l.refs = {} : l.refs, g = l.setupState, S = V(g), C = g === Y ? Bn : (T) => B(S, T);
  if (p != null && p !== u) {
    if (fn(t), ee(p))
      f[p] = null, C(p) && (g[p] = null);
    else if (fe(p)) {
      p.value = null;
      const T = t;
      T.k && (f[T.k] = null);
    }
  }
  if (z(u))
    Rt(u, l, 12, [i, f]);
  else {
    const T = ee(u), k = fe(u);
    if (T || k) {
      const q = () => {
        if (e.f) {
          const N = T ? C(u) ? g[u] : f[u] : u.value;
          if (r)
            L(N) && Yr(N, o);
          else if (L(N))
            N.includes(o) || N.push(o);
          else if (T)
            f[u] = [o], C(u) && (g[u] = f[u]);
          else {
            const W = [o];
            u.value = W, e.k && (f[e.k] = W);
          }
        } else T ? (f[u] = i, C(u) && (g[u] = i)) : k && (u.value = i, e.k && (f[e.k] = i));
      };
      if (i) {
        const N = () => {
          q(), zt.delete(e);
        };
        N.id = -1, zt.set(e, N), de(N, s);
      } else
        fn(e), q();
    }
  }
}
function fn(e) {
  const t = zt.get(e);
  t && (t.flags |= 8, zt.delete(e));
}
ss().requestIdleCallback;
ss().cancelIdleCallback;
const St = (e) => !!e.type.__asyncLoader, Wo = (e) => e.type.__isKeepAlive, qo = Symbol.for("v-ndc");
function ne(e, t, s, n) {
  let r;
  const o = s, i = L(e);
  if (i || ee(e)) {
    const l = i && Ys(e);
    let u = !1, p = !1;
    l && (u = !Ne(e), p = He(e), e = ns(e)), r = new Array(e.length);
    for (let f = 0, g = e.length; f < g; f++)
      r[f] = t(
        u ? p ? Wt(te(e[f])) : te(e[f]) : e[f],
        f,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++)
      r[l] = t(l + 1, l, void 0, o);
  } else if (Q(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (l, u) => t(l, u, void 0, o)
      );
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let u = 0, p = l.length; u < p; u++) {
        const f = l[u];
        r[u] = t(e[f], f, u, o);
      }
    }
  else
    r = [];
  return r;
}
const As = (e) => e ? kr(e) ? ls(e) : As(e.parent) : null, Mt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ke(/* @__PURE__ */ Object.create(null), {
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
      gr(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = pr.bind(e.proxy)),
    $watch: (e) => js
  })
), _s = (e, t) => e !== Y && !e.__isScriptSetup && B(e, t), Xo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: o, accessCache: i, type: l, appContext: u } = e;
    let p;
    if (t[0] !== "$") {
      const C = i[t];
      if (C !== void 0)
        switch (C) {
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
        if (_s(n, t))
          return i[t] = 1, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (p = e.propsOptions[0]) && B(p, t)
        )
          return i[t] = 3, o[t];
        if (s !== Y && B(s, t))
          return i[t] = 4, s[t];
        i[t] = 0;
      }
    }
    const f = Mt[t];
    let g, S;
    if (f)
      return t === "$attrs" && re(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (g = l.__cssModules) && (g = g[t])
    )
      return g;
    if (s !== Y && B(s, t))
      return i[t] = 4, s[t];
    if (
      // global properties
      S = u.config.globalProperties, B(S, t)
    )
      return S[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: o } = e;
    return _s(r, t) ? (r[t] = s, !0) : B(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, propsOptions: o, type: i }
  }, l) {
    let u, p;
    return !!(s[l] || _s(t, l) || (u = o[0]) && B(u, l) || B(n, l) || B(Mt, l) || B(r.config.globalProperties, l) || (p = i.__cssModules) && p[l]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : B(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function br() {
  return {
    app: null,
    config: {
      isNativeTag: Bn,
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
let zo = 0;
function Go(e, t) {
  return function(n, r = null) {
    z(n) || (n = ke({}, n)), r != null && !Q(r) && (r = null);
    const o = br(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let u = !1;
    const p = o.app = {
      _uid: zo++,
      _component: n,
      _props: r,
      _container: null,
      _context: o,
      _instance: null,
      version: Ei,
      get config() {
        return o.config;
      },
      set config(f) {
      },
      use(f, ...g) {
        return i.has(f) || (f && z(f.install) ? (i.add(f), f.install(p, ...g)) : z(f) && (i.add(f), f(p, ...g))), p;
      },
      mixin(f) {
        return p;
      },
      component(f, g) {
        return g ? (o.components[f] = g, p) : o.components[f];
      },
      directive(f, g) {
        return g ? (o.directives[f] = g, p) : o.directives[f];
      },
      mount(f, g, S) {
        if (!u) {
          const C = p._ceVNode || $e(n, r);
          return C.appContext = o, S === !0 ? S = "svg" : S === !1 && (S = void 0), e(C, f, S), u = !0, p._container = f, f.__vue_app__ = p, ls(C.component);
        }
      },
      onUnmount(f) {
        l.push(f);
      },
      unmount() {
        u && (Ye(
          l,
          p._instance,
          16
        ), e(null, p._container), delete p._container.__vue_app__);
      },
      provide(f, g) {
        return o.provides[f] = g, p;
      },
      runWithContext(f) {
        try {
          return f();
        } finally {
        }
      }
    };
    return p;
  };
}
const xr = {}, wr = () => Object.create(xr), Sr = (e) => Object.getPrototypeOf(e) === xr;
function Yo(e, t, s, n = !1) {
  const r = {}, o = wr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Mr(e, t, r, o);
  for (const i in e.propsOptions[0])
    i in r || (r[i] = void 0);
  s ? e.props = n ? r : Oo(r) : e.type.props ? e.props = r : e.props = o, e.attrs = o;
}
function Jo(e, t, s, n) {
  const {
    props: r,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, l = V(r), [u] = e.propsOptions;
  let p = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const f = e.vnode.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        let S = f[g];
        if (os(e.emitsOptions, S))
          continue;
        const C = t[S];
        if (u)
          if (B(o, S))
            C !== o[S] && (o[S] = C, p = !0);
          else {
            const T = Ve(S);
            r[T] = Is(
              u,
              l,
              T,
              C,
              e,
              !1
            );
          }
        else
          C !== o[S] && (o[S] = C, p = !0);
      }
    }
  } else {
    Mr(e, t, r, o) && (p = !0);
    let f;
    for (const g in l)
      (!t || // for camelCase
      !B(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Je(g)) === g || !B(t, f))) && (u ? s && // for camelCase
      (s[g] !== void 0 || // for kebab-case
      s[f] !== void 0) && (r[g] = Is(
        u,
        l,
        g,
        void 0,
        e,
        !0
      )) : delete r[g]);
    if (o !== l)
      for (const g in o)
        (!t || !B(t, g)) && (delete o[g], p = !0);
  }
  p && Re(e.attrs, "set", "");
}
function Mr(e, t, s, n) {
  const [r, o] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let u in t) {
      if (yt(u))
        continue;
      const p = t[u];
      let f;
      r && B(r, f = Ve(u)) ? !o || !o.includes(f) ? s[f] = p : (l || (l = {}))[f] = p : os(e.emitsOptions, u) || (!(u in n) || p !== n[u]) && (n[u] = p, i = !0);
    }
  if (o) {
    const u = V(s), p = l || Y;
    for (let f = 0; f < o.length; f++) {
      const g = o[f];
      s[g] = Is(
        r,
        u,
        g,
        p[g],
        e,
        !B(p, g)
      );
    }
  }
  return i;
}
function Is(e, t, s, n, r, o) {
  const i = e[s];
  if (i != null) {
    const l = B(i, "default");
    if (l && n === void 0) {
      const u = i.default;
      if (i.type !== Function && !i.skipFactory && z(u)) {
        const { propsDefaults: p } = r;
        if (s in p)
          n = p[s];
        else {
          const f = Nr(r);
          n = p[s] = u.call(
            null,
            t
          ), f();
        }
      } else
        n = u;
      r.ce && r.ce._setProp(s, n);
    }
    i[
      0
      /* shouldCast */
    ] && (o && !l ? n = !1 : i[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Je(s)) && (n = !0));
  }
  return n;
}
function Qo(e, t, s = !1) {
  const n = t.propsCache, r = n.get(e);
  if (r)
    return r;
  const o = e.props, i = {}, l = [];
  if (!o)
    return Q(e) && n.set(e, ot), ot;
  if (L(o))
    for (let p = 0; p < o.length; p++) {
      const f = Ve(o[p]);
      dn(f) && (i[f] = Y);
    }
  else if (o)
    for (const p in o) {
      const f = Ve(p);
      if (dn(f)) {
        const g = o[p], S = i[f] = L(g) || z(g) ? { type: g } : ke({}, g), C = S.type;
        let T = !1, k = !0;
        if (L(C))
          for (let q = 0; q < C.length; ++q) {
            const N = C[q], W = z(N) && N.name;
            if (W === "Boolean") {
              T = !0;
              break;
            } else W === "String" && (k = !1);
          }
        else
          T = z(C) && C.name === "Boolean";
        S[
          0
          /* shouldCast */
        ] = T, S[
          1
          /* shouldCastTrue */
        ] = k, (T || B(S, "default")) && l.push(f);
      }
    }
  const u = [i, l];
  return Q(e) && n.set(e, u), u;
}
function dn(e) {
  return e[0] !== "$" && !yt(e);
}
const Zs = (e) => e === "_" || e === "_ctx" || e === "$stable", en = (e) => L(e) ? e.map(Me) : [Me(e)], Zo = (e, t, s) => {
  if (t._n)
    return t;
  const n = jo((...r) => en(t(...r)), s);
  return n._c = !1, n;
}, Cr = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (Zs(r)) continue;
    const o = e[r];
    if (z(o))
      t[r] = Zo(r, o, n);
    else if (o != null) {
      const i = en(o);
      t[r] = () => i;
    }
  }
}, Tr = (e, t) => {
  const s = en(t);
  e.slots.default = () => s;
}, Er = (e, t, s) => {
  for (const n in t)
    (s || !Zs(n)) && (e[n] = t[n]);
}, ei = (e, t, s) => {
  const n = e.slots = wr();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Er(n, t, s), s && zn(n, "_", r, !0)) : Cr(t, n);
  } else t && Tr(e, t);
}, ti = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let o = !0, i = Y;
  if (n.shapeFlag & 32) {
    const l = t._;
    l ? s && l === 1 ? o = !1 : Er(r, t, s) : (o = !t.$stable, Cr(t, r)), i = t;
  } else t && (Tr(e, t), i = { default: 1 });
  if (o)
    for (const l in r)
      !Zs(l) && i[l] == null && delete r[l];
}, de = hi;
function si(e) {
  return ni(e);
}
function ni(e, t) {
  const s = ss();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: o,
    createElement: i,
    createText: l,
    createComment: u,
    setText: p,
    setElementText: f,
    parentNode: g,
    nextSibling: S,
    setScopeId: C = js,
    insertStaticContent: T
  } = e, k = (a, c, d, m = null, _ = null, h = null, v = void 0, x = null, b = !!c.dynamicChildren) => {
    if (a === c)
      return;
    a && !mt(a, c) && (m = Ze(a), me(a, _, h, !0), a = null), c.patchFlag === -2 && (b = !1, c.dynamicChildren = null);
    const { type: y, ref: O, shapeFlag: w } = c;
    switch (y) {
      case is:
        q(a, c, d, m);
        break;
      case Be:
        N(a, c, d, m);
        break;
      case ys:
        a == null && W(c, d, m, v);
        break;
      case K:
        le(
          a,
          c,
          d,
          m,
          _,
          h,
          v,
          x,
          b
        );
        break;
      default:
        w & 1 ? ie(
          a,
          c,
          d,
          m,
          _,
          h,
          v,
          x,
          b
        ) : w & 6 ? Ce(
          a,
          c,
          d,
          m,
          _,
          h,
          v,
          x,
          b
        ) : (w & 64 || w & 128) && y.process(
          a,
          c,
          d,
          m,
          _,
          h,
          v,
          x,
          b,
          Le
        );
    }
    O != null && _ ? wt(O, a && a.ref, h, c || a, !c) : O == null && a && a.ref != null && wt(a.ref, null, h, a, !0);
  }, q = (a, c, d, m) => {
    if (a == null)
      n(
        c.el = l(c.children),
        d,
        m
      );
    else {
      const _ = c.el = a.el;
      c.children !== a.children && p(_, c.children);
    }
  }, N = (a, c, d, m) => {
    a == null ? n(
      c.el = u(c.children || ""),
      d,
      m
    ) : c.el = a.el;
  }, W = (a, c, d, m) => {
    [a.el, a.anchor] = T(
      a.children,
      c,
      d,
      m,
      a.el,
      a.anchor
    );
  }, H = ({ el: a, anchor: c }, d, m) => {
    let _;
    for (; a && a !== c; )
      _ = S(a), n(a, d, m), a = _;
    n(c, d, m);
  }, j = ({ el: a, anchor: c }) => {
    let d;
    for (; a && a !== c; )
      d = S(a), r(a), a = d;
    r(c);
  }, ie = (a, c, d, m, _, h, v, x, b) => {
    if (c.type === "svg" ? v = "svg" : c.type === "math" && (v = "mathml"), a == null)
      he(
        c,
        d,
        m,
        _,
        h,
        v,
        x,
        b
      );
    else {
      const y = a.el && a.el._isVueCE ? a.el : null;
      try {
        y && y._beginPatch(), Ue(
          a,
          c,
          _,
          h,
          v,
          x,
          b
        );
      } finally {
        y && y._endPatch();
      }
    }
  }, he = (a, c, d, m, _, h, v, x) => {
    let b, y;
    const { props: O, shapeFlag: w, transition: E, dirs: R } = a;
    if (b = a.el = i(
      a.type,
      h,
      O && O.is,
      O
    ), w & 8 ? f(b, a.children) : w & 16 && pe(
      a.children,
      b,
      null,
      m,
      _,
      vs(a, h),
      v,
      x
    ), R && Xe(a, null, m, "created"), ye(b, a, a.scopeId, v, m), O) {
      for (const D in O)
        D !== "value" && !yt(D) && o(b, D, null, O[D], h, m);
      "value" in O && o(b, "value", null, O.value, h), (y = O.onVnodeBeforeMount) && we(y, m, a);
    }
    R && Xe(a, null, m, "beforeMount");
    const $ = ri(_, E);
    $ && E.beforeEnter(b), n(b, c, d), ((y = O && O.onVnodeMounted) || $ || R) && de(() => {
      y && we(y, m, a), $ && E.enter(b), R && Xe(a, null, m, "mounted");
    }, _);
  }, ye = (a, c, d, m, _) => {
    if (d && C(a, d), m)
      for (let h = 0; h < m.length; h++)
        C(a, m[h]);
    if (_) {
      let h = _.subTree;
      if (c === h || Ir(h.type) && (h.ssContent === c || h.ssFallback === c)) {
        const v = _.vnode;
        ye(
          a,
          v,
          v.scopeId,
          v.slotScopeIds,
          _.parent
        );
      }
    }
  }, pe = (a, c, d, m, _, h, v, x, b = 0) => {
    for (let y = b; y < a.length; y++) {
      const O = a[y] = x ? je(a[y]) : Me(a[y]);
      k(
        null,
        O,
        c,
        d,
        m,
        _,
        h,
        v,
        x
      );
    }
  }, Ue = (a, c, d, m, _, h, v) => {
    const x = c.el = a.el;
    let { patchFlag: b, dynamicChildren: y, dirs: O } = c;
    b |= a.patchFlag & 16;
    const w = a.props || Y, E = c.props || Y;
    let R;
    if (d && ze(d, !1), (R = E.onVnodeBeforeUpdate) && we(R, d, c, a), O && Xe(c, a, d, "beforeUpdate"), d && ze(d, !0), (w.innerHTML && E.innerHTML == null || w.textContent && E.textContent == null) && f(x, ""), y ? ge(
      a.dynamicChildren,
      y,
      x,
      d,
      m,
      vs(c, _),
      h
    ) : v || qe(
      a,
      c,
      x,
      null,
      d,
      m,
      vs(c, _),
      h,
      !1
    ), b > 0) {
      if (b & 16)
        Ft(x, w, E, d, _);
      else if (b & 2 && w.class !== E.class && o(x, "class", null, E.class, _), b & 4 && o(x, "style", w.style, E.style, _), b & 8) {
        const $ = c.dynamicProps;
        for (let D = 0; D < $.length; D++) {
          const P = $[D], X = w[P], Z = E[P];
          (Z !== X || P === "value") && o(x, P, X, Z, _, d);
        }
      }
      b & 1 && a.children !== c.children && f(x, c.children);
    } else !v && y == null && Ft(x, w, E, d, _);
    ((R = E.onVnodeUpdated) || O) && de(() => {
      R && we(R, d, c, a), O && Xe(c, a, d, "updated");
    }, m);
  }, ge = (a, c, d, m, _, h, v) => {
    for (let x = 0; x < c.length; x++) {
      const b = a[x], y = c[x], O = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        b.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (b.type === K || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !mt(b, y) || // - In the case of a component, it could contain anything.
        b.shapeFlag & 198) ? g(b.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          d
        )
      );
      k(
        b,
        y,
        O,
        null,
        m,
        _,
        h,
        v,
        !0
      );
    }
  }, Ft = (a, c, d, m, _) => {
    if (c !== d) {
      if (c !== Y)
        for (const h in c)
          !yt(h) && !(h in d) && o(
            a,
            h,
            c[h],
            null,
            _,
            m
          );
      for (const h in d) {
        if (yt(h)) continue;
        const v = d[h], x = c[h];
        v !== x && h !== "value" && o(a, h, x, v, _, m);
      }
      "value" in d && o(a, "value", c.value, d.value, _);
    }
  }, le = (a, c, d, m, _, h, v, x, b) => {
    const y = c.el = a ? a.el : l(""), O = c.anchor = a ? a.anchor : l("");
    let { patchFlag: w, dynamicChildren: E, slotScopeIds: R } = c;
    R && (x = x ? x.concat(R) : R), a == null ? (n(y, d, m), n(O, d, m), pe(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      c.children || [],
      d,
      O,
      _,
      h,
      v,
      x,
      b
    )) : w > 0 && w & 64 && E && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren ? (ge(
      a.dynamicChildren,
      E,
      d,
      _,
      h,
      v,
      x
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (c.key != null || _ && c === _.subTree) && Or(
      a,
      c,
      !0
      /* shallow */
    )) : qe(
      a,
      c,
      d,
      O,
      _,
      h,
      v,
      x,
      b
    );
  }, Ce = (a, c, d, m, _, h, v, x, b) => {
    c.slotScopeIds = x, a == null ? c.shapeFlag & 512 ? _.ctx.activate(
      c,
      d,
      m,
      v,
      b
    ) : Te(
      c,
      d,
      m,
      _,
      h,
      v,
      b
    ) : $t(a, c, b);
  }, Te = (a, c, d, m, _, h, v) => {
    const x = a.component = xi(
      a,
      m,
      _
    );
    if (Wo(a) && (x.ctx.renderer = Le), wi(x, !1, v), x.asyncDep) {
      if (_ && _.registerDep(x, Nt, v), !a.el) {
        const b = x.subTree = $e(Be);
        N(null, b, c, d), a.placeholder = b.el;
      }
    } else
      Nt(
        x,
        a,
        c,
        d,
        _,
        h,
        v
      );
  }, $t = (a, c, d) => {
    const m = c.component = a.component;
    if (fi(a, c, d))
      if (m.asyncDep && !m.asyncResolved) {
        We(m, c, d);
        return;
      } else
        m.next = c, m.update();
    else
      c.el = a.el, m.vnode = c;
  }, Nt = (a, c, d, m, _, h, v) => {
    const x = () => {
      if (a.isMounted) {
        let { next: w, bu: E, u: R, parent: $, vnode: D } = a;
        {
          const be = Ar(a);
          if (be) {
            w && (w.el = D.el, We(a, w, v)), be.asyncDep.then(() => {
              a.isUnmounted || x();
            });
            return;
          }
        }
        let P = w, X;
        ze(a, !1), w ? (w.el = D.el, We(a, w, v)) : w = D, E && Ht(E), (X = w.props && w.props.onVnodeBeforeUpdate) && we(X, $, w, D), ze(a, !0);
        const Z = pn(a), se = a.subTree;
        a.subTree = Z, k(
          se,
          Z,
          // parent may have changed if it's in a teleport
          g(se.el),
          // anchor may have changed if it's in a fragment
          Ze(se),
          a,
          _,
          h
        ), w.el = Z.el, P === null && di(a, Z.el), R && de(R, _), (X = w.props && w.props.onVnodeUpdated) && de(
          () => we(X, $, w, D),
          _
        );
      } else {
        let w;
        const { el: E, props: R } = c, { bm: $, m: D, parent: P, root: X, type: Z } = a, se = St(c);
        ze(a, !1), $ && Ht($), !se && (w = R && R.onVnodeBeforeMount) && we(w, P, c), ze(a, !0);
        {
          X.ce && // @ts-expect-error _def is private
          X.ce._def.shadowRoot !== !1 && X.ce._injectChildStyle(Z);
          const be = a.subTree = pn(a);
          k(
            null,
            be,
            d,
            m,
            a,
            _,
            h
          ), c.el = be.el;
        }
        if (D && de(D, _), !se && (w = R && R.onVnodeMounted)) {
          const be = c;
          de(
            () => we(w, P, be),
            _
          );
        }
        (c.shapeFlag & 256 || P && St(P.vnode) && P.vnode.shapeFlag & 256) && a.a && de(a.a, _), a.isMounted = !0, c = d = m = null;
      }
    };
    a.scope.on();
    const b = a.effect = new co(x);
    a.scope.off();
    const y = a.update = b.run.bind(b), O = a.job = b.runIfDirty.bind(b);
    O.i = a, O.id = a.uid, b.scheduler = () => gr(O), ze(a, !0), y();
  }, We = (a, c, d) => {
    c.component = a;
    const m = a.vnode.props;
    a.vnode = c, a.next = null, Jo(a, c.props, m, d), ti(a, c.children, d), at(), un(a), ut();
  }, qe = (a, c, d, m, _, h, v, x, b = !1) => {
    const y = a && a.children, O = a ? a.shapeFlag : 0, w = c.children, { patchFlag: E, shapeFlag: R } = c;
    if (E > 0) {
      if (E & 128) {
        kt(
          y,
          w,
          d,
          m,
          _,
          h,
          v,
          x,
          b
        );
        return;
      } else if (E & 256) {
        as(
          y,
          w,
          d,
          m,
          _,
          h,
          v,
          x,
          b
        );
        return;
      }
    }
    R & 8 ? (O & 16 && De(y, _, h), w !== y && f(d, w)) : O & 16 ? R & 16 ? kt(
      y,
      w,
      d,
      m,
      _,
      h,
      v,
      x,
      b
    ) : De(y, _, h, !0) : (O & 8 && f(d, ""), R & 16 && pe(
      w,
      d,
      m,
      _,
      h,
      v,
      x,
      b
    ));
  }, as = (a, c, d, m, _, h, v, x, b) => {
    a = a || ot, c = c || ot;
    const y = a.length, O = c.length, w = Math.min(y, O);
    let E;
    for (E = 0; E < w; E++) {
      const R = c[E] = b ? je(c[E]) : Me(c[E]);
      k(
        a[E],
        R,
        d,
        null,
        _,
        h,
        v,
        x,
        b
      );
    }
    y > O ? De(
      a,
      _,
      h,
      !0,
      !1,
      w
    ) : pe(
      c,
      d,
      m,
      _,
      h,
      v,
      x,
      b,
      w
    );
  }, kt = (a, c, d, m, _, h, v, x, b) => {
    let y = 0;
    const O = c.length;
    let w = a.length - 1, E = O - 1;
    for (; y <= w && y <= E; ) {
      const R = a[y], $ = c[y] = b ? je(c[y]) : Me(c[y]);
      if (mt(R, $))
        k(
          R,
          $,
          d,
          null,
          _,
          h,
          v,
          x,
          b
        );
      else
        break;
      y++;
    }
    for (; y <= w && y <= E; ) {
      const R = a[w], $ = c[E] = b ? je(c[E]) : Me(c[E]);
      if (mt(R, $))
        k(
          R,
          $,
          d,
          null,
          _,
          h,
          v,
          x,
          b
        );
      else
        break;
      w--, E--;
    }
    if (y > w) {
      if (y <= E) {
        const R = E + 1, $ = R < O ? c[R].el : m;
        for (; y <= E; )
          k(
            null,
            c[y] = b ? je(c[y]) : Me(c[y]),
            d,
            $,
            _,
            h,
            v,
            x,
            b
          ), y++;
      }
    } else if (y > E)
      for (; y <= w; )
        me(a[y], _, h, !0), y++;
    else {
      const R = y, $ = y, D = /* @__PURE__ */ new Map();
      for (y = $; y <= E; y++) {
        const ce = c[y] = b ? je(c[y]) : Me(c[y]);
        ce.key != null && D.set(ce.key, y);
      }
      let P, X = 0;
      const Z = E - $ + 1;
      let se = !1, be = 0;
      const pt = new Array(Z);
      for (y = 0; y < Z; y++) pt[y] = 0;
      for (y = R; y <= w; y++) {
        const ce = a[y];
        if (X >= Z) {
          me(ce, _, h, !0);
          continue;
        }
        let xe;
        if (ce.key != null)
          xe = D.get(ce.key);
        else
          for (P = $; P <= E; P++)
            if (pt[P - $] === 0 && mt(ce, c[P])) {
              xe = P;
              break;
            }
        xe === void 0 ? me(ce, _, h, !0) : (pt[xe - $] = y + 1, xe >= be ? be = xe : se = !0, k(
          ce,
          c[xe],
          d,
          null,
          _,
          h,
          v,
          x,
          b
        ), X++);
      }
      const nn = se ? oi(pt) : ot;
      for (P = nn.length - 1, y = Z - 1; y >= 0; y--) {
        const ce = $ + y, xe = c[ce], rn = c[ce + 1], on = ce + 1 < O ? (
          // #13559, fallback to el placeholder for unresolved async component
          rn.el || rn.placeholder
        ) : m;
        pt[y] === 0 ? k(
          null,
          xe,
          d,
          on,
          _,
          h,
          v,
          x,
          b
        ) : se && (P < 0 || y !== nn[P] ? Qe(xe, d, on, 2) : P--);
      }
    }
  }, Qe = (a, c, d, m, _ = null) => {
    const { el: h, type: v, transition: x, children: b, shapeFlag: y } = a;
    if (y & 6) {
      Qe(a.component.subTree, c, d, m);
      return;
    }
    if (y & 128) {
      a.suspense.move(c, d, m);
      return;
    }
    if (y & 64) {
      v.move(a, c, d, Le);
      return;
    }
    if (v === K) {
      n(h, c, d);
      for (let w = 0; w < b.length; w++)
        Qe(b[w], c, d, m);
      n(a.anchor, c, d);
      return;
    }
    if (v === ys) {
      H(a, c, d);
      return;
    }
    if (m !== 2 && y & 1 && x)
      if (m === 0)
        x.beforeEnter(h), n(h, c, d), de(() => x.enter(h), _);
      else {
        const { leave: w, delayLeave: E, afterLeave: R } = x, $ = () => {
          a.ctx.isUnmounted ? r(h) : n(h, c, d);
        }, D = () => {
          h._isLeaving && h[Bo](
            !0
            /* cancelled */
          ), w(h, () => {
            $(), R && R();
          });
        };
        E ? E(h, $, D) : D();
      }
    else
      n(h, c, d);
  }, me = (a, c, d, m = !1, _ = !1) => {
    const {
      type: h,
      props: v,
      ref: x,
      children: b,
      dynamicChildren: y,
      shapeFlag: O,
      patchFlag: w,
      dirs: E,
      cacheIndex: R
    } = a;
    if (w === -2 && (_ = !1), x != null && (at(), wt(x, null, d, a, !0), ut()), R != null && (c.renderCache[R] = void 0), O & 256) {
      c.ctx.deactivate(a);
      return;
    }
    const $ = O & 1 && E, D = !St(a);
    let P;
    if (D && (P = v && v.onVnodeBeforeUnmount) && we(P, c, a), O & 6)
      Dt(a.component, d, m);
    else {
      if (O & 128) {
        a.suspense.unmount(d, m);
        return;
      }
      $ && Xe(a, null, c, "beforeUnmount"), O & 64 ? a.type.remove(
        a,
        c,
        d,
        Le,
        m
      ) : y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (h !== K || w > 0 && w & 64) ? De(
        y,
        c,
        d,
        !1,
        !0
      ) : (h === K && w & 384 || !_ && O & 16) && De(b, c, d), m && dt(a);
    }
    (D && (P = v && v.onVnodeUnmounted) || $) && de(() => {
      P && we(P, c, a), $ && Xe(a, null, c, "unmounted");
    }, d);
  }, dt = (a) => {
    const { type: c, el: d, anchor: m, transition: _ } = a;
    if (c === K) {
      Ee(d, m);
      return;
    }
    if (c === ys) {
      j(a);
      return;
    }
    const h = () => {
      r(d), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (a.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: v, delayLeave: x } = _, b = () => v(d, h);
      x ? x(a.el, h, b) : b();
    } else
      h();
  }, Ee = (a, c) => {
    let d;
    for (; a !== c; )
      d = S(a), r(a), a = d;
    r(c);
  }, Dt = (a, c, d) => {
    const { bum: m, scope: _, job: h, subTree: v, um: x, m: b, a: y } = a;
    hn(b), hn(y), m && Ht(m), _.stop(), h && (h.flags |= 8, me(v, a, c, d)), x && de(x, c), de(() => {
      a.isUnmounted = !0;
    }, c);
  }, De = (a, c, d, m = !1, _ = !1, h = 0) => {
    for (let v = h; v < a.length; v++)
      me(a[v], c, d, m, _);
  }, Ze = (a) => {
    if (a.shapeFlag & 6)
      return Ze(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const c = S(a.anchor || a.el), d = c && c[Vo];
    return d ? S(d) : c;
  };
  let ht = !1;
  const Lt = (a, c, d) => {
    a == null ? c._vnode && me(c._vnode, null, null, !0) : k(
      c._vnode || null,
      a,
      c,
      null,
      null,
      null,
      d
    ), c._vnode = a, ht || (ht = !0, un(), _r(), ht = !1);
  }, Le = {
    p: k,
    um: me,
    m: Qe,
    r: dt,
    mt: Te,
    mc: pe,
    pc: qe,
    pbc: ge,
    n: Ze,
    o: e
  };
  return {
    render: Lt,
    hydrate: void 0,
    createApp: Go(Lt)
  };
}
function vs({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function ze({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ri(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Or(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (L(n) && L(r))
    for (let o = 0; o < n.length; o++) {
      const i = n[o];
      let l = r[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[o] = je(r[o]), l.el = i.el), !s && l.patchFlag !== -2 && Or(i, l)), l.type === is && // avoid cached text nodes retaining detached dom nodes
      l.patchFlag !== -1 && (l.el = i.el), l.type === Be && !l.el && (l.el = i.el);
    }
}
function oi(e) {
  const t = e.slice(), s = [0];
  let n, r, o, i, l;
  const u = e.length;
  for (n = 0; n < u; n++) {
    const p = e[n];
    if (p !== 0) {
      if (r = s[s.length - 1], e[r] < p) {
        t[n] = r, s.push(n);
        continue;
      }
      for (o = 0, i = s.length - 1; o < i; )
        l = o + i >> 1, e[s[l]] < p ? o = l + 1 : i = l;
      p < e[s[o]] && (o > 0 && (t[n] = s[o - 1]), s[o] = n);
    }
  }
  for (o = s.length, i = s[o - 1]; o-- > 0; )
    s[o] = i, i = t[i];
  return s;
}
function Ar(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ar(t);
}
function hn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const ii = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ve(t)}Modifiers`] || e[`${Je(t)}Modifiers`];
function li(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Y;
  let r = s;
  const o = t.startsWith("update:"), i = o && ii(n, t.slice(7));
  i && (i.trim && (r = s.map((f) => ee(f) ? f.trim() : f)), i.number && (r = s.map(Bs)));
  let l, u = n[l = fs(t)] || // also try camelCase event handler (#2249)
  n[l = fs(Ve(t))];
  !u && o && (u = n[l = fs(Je(t))]), u && Ye(
    u,
    e,
    6,
    r
  );
  const p = n[l + "Once"];
  if (p) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Ye(
      p,
      e,
      6,
      r
    );
  }
}
function ci(e, t, s = !1) {
  const n = t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const o = e.emits;
  let i = {};
  return o ? (L(o) ? o.forEach((l) => i[l] = null) : ke(i, o), Q(e) && n.set(e, i), i) : (Q(e) && n.set(e, null), null);
}
function os(e, t) {
  return !e || !Zt(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), B(e, t[0].toLowerCase() + t.slice(1)) || B(e, Je(t)) || B(e, t));
}
function pn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [o],
    slots: i,
    attrs: l,
    emit: u,
    render: p,
    renderCache: f,
    props: g,
    data: S,
    setupState: C,
    ctx: T,
    inheritAttrs: k
  } = e, q = Xt(e);
  let N, W;
  try {
    if (s.shapeFlag & 4) {
      const j = r || n, ie = j;
      N = Me(
        p.call(
          ie,
          j,
          f,
          g,
          C,
          S,
          T
        )
      ), W = l;
    } else {
      const j = t;
      N = Me(
        j.length > 1 ? j(
          g,
          { attrs: l, slots: i, emit: u }
        ) : j(
          g,
          null
        )
      ), W = t.props ? l : ai(l);
    }
  } catch (j) {
    Ct.length = 0, rs(j, e, 1), N = $e(Be);
  }
  let H = N;
  if (W && k !== !1) {
    const j = Object.keys(W), { shapeFlag: ie } = H;
    j.length && ie & 7 && (o && j.some(Vs) && (W = ui(
      W,
      o
    )), H = ft(H, W, !1, !0));
  }
  return s.dirs && (H = ft(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(s.dirs) : s.dirs), s.transition && Qs(H, s.transition), N = H, Xt(q), N;
}
const ai = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || Zt(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, ui = (e, t) => {
  const s = {};
  for (const n in e)
    (!Vs(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function fi(e, t, s) {
  const { props: n, children: r, component: o } = e, { props: i, children: l, patchFlag: u } = t, p = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return n ? gn(n, i, p) : !!i;
    if (u & 8) {
      const f = t.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        const S = f[g];
        if (i[S] !== n[S] && !os(p, S))
          return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable) ? !0 : n === i ? !1 : n ? i ? gn(n, i, p) : !0 : !!i;
  return !1;
}
function gn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const o = n[r];
    if (t[o] !== e[o] && !os(s, o))
      return !0;
  }
  return !1;
}
function di({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const Ir = (e) => e.__isSuspense;
function hi(e, t) {
  t && t.pendingBranch ? L(e) ? t.effects.push(...e) : t.effects.push(e) : Po(e);
}
const K = Symbol.for("v-fgt"), is = Symbol.for("v-txt"), Be = Symbol.for("v-cmt"), ys = Symbol.for("v-stc"), Ct = [];
let ue = null;
function A(e = !1) {
  Ct.push(ue = e ? null : []);
}
function pi() {
  Ct.pop(), ue = Ct[Ct.length - 1] || null;
}
let At = 1;
function mn(e, t = !1) {
  At += e, e < 0 && ue && t && (ue.hasOnce = !0);
}
function Rr(e) {
  return e.dynamicChildren = At > 0 ? ue || ot : null, pi(), At > 0 && ue && ue.push(e), e;
}
function I(e, t, s, n, r, o) {
  return Rr(
    M(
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
function gi(e, t, s, n, r) {
  return Rr(
    $e(
      e,
      t,
      s,
      n,
      r,
      !0
    )
  );
}
function Fr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function mt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const $r = ({ key: e }) => e ?? null, Bt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? ee(e) || fe(e) || z(e) ? { i: _e, r: e, k: t, f: !!s } : e : null);
function M(e, t = null, s = null, n = 0, r = null, o = e === K ? 0 : 1, i = !1, l = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && $r(t),
    ref: t && Bt(t),
    scopeId: yr,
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
  return l ? (tn(u, s), o & 128 && e.normalize(u)) : s && (u.shapeFlag |= ee(s) ? 8 : 16), At > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  ue && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && ue.push(u), u;
}
const $e = mi;
function mi(e, t = null, s = null, n = 0, r = null, o = !1) {
  if ((!e || e === qo) && (e = Be), Fr(e)) {
    const l = ft(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && tn(l, s), At > 0 && !o && ue && (l.shapeFlag & 6 ? ue[ue.indexOf(e)] = l : ue.push(l)), l.patchFlag = -2, l;
  }
  if (Ti(e) && (e = e.__vccOpts), t) {
    t = _i(t);
    let { class: l, style: u } = t;
    l && !ee(l) && (t.class = Ie(l)), Q(u) && (Js(u) && !L(u) && (u = ke({}, u)), t.style = Ks(u));
  }
  const i = ee(e) ? 1 : Ir(e) ? 128 : Ho(e) ? 64 : Q(e) ? 4 : z(e) ? 2 : 0;
  return M(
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
function _i(e) {
  return e ? Js(e) || Sr(e) ? ke({}, e) : e : null;
}
function ft(e, t, s = !1, n = !1) {
  const { props: r, ref: o, patchFlag: i, children: l, transition: u } = e, p = t ? vi(r || {}, t) : r, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: p,
    key: p && $r(p),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && o ? L(o) ? o.concat(Bt(t)) : [o, Bt(t)] : Bt(t)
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
    transition: u,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && ft(e.ssContent),
    ssFallback: e.ssFallback && ft(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && n && Qs(
    f,
    u.clone(f)
  ), f;
}
function vt(e = " ", t = 0) {
  return $e(is, null, e, t);
}
function J(e = "", t = !1) {
  return t ? (A(), gi(Be, null, e)) : $e(Be, null, e);
}
function Me(e) {
  return e == null || typeof e == "boolean" ? $e(Be) : L(e) ? $e(
    K,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fr(e) ? je(e) : $e(is, null, String(e));
}
function je(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ft(e);
}
function tn(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (L(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), tn(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !Sr(t) ? t._ctx = _e : r === 3 && _e && (_e.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else z(t) ? (t = { default: t, _ctx: _e }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [vt(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function vi(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Ie([t.class, n.class]));
      else if (r === "style")
        t.style = Ks([t.style, n.style]);
      else if (Zt(r)) {
        const o = t[r], i = n[r];
        i && o !== i && !(L(o) && o.includes(i)) && (t[r] = o ? [].concat(o, i) : i);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function we(e, t, s, n = null) {
  Ye(e, t, 7, [
    s,
    n
  ]);
}
const yi = br();
let bi = 0;
function xi(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || yi, o = {
    uid: bi++,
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
    scope: new lo(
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
    propsOptions: Qo(n, r),
    emitsOptions: ci(n, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Y,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Y,
    data: Y,
    props: Y,
    attrs: Y,
    slots: Y,
    refs: Y,
    setupState: Y,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = li.bind(null, o), e.ce && e.ce(o), o;
}
let Gt = null, Yt, Rs;
{
  const e = ss(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (o) => {
      r.length > 1 ? r.forEach((i) => i(o)) : r[0](o);
    };
  };
  Yt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => Gt = s
  ), Rs = t(
    "__VUE_SSR_SETTERS__",
    (s) => Dr = s
  );
}
const Nr = (e) => {
  const t = Gt;
  return Yt(e), e.scope.on(), () => {
    e.scope.off(), Yt(t);
  };
}, _n = () => {
  Gt && Gt.scope.off(), Yt(null);
};
function kr(e) {
  return e.vnode.shapeFlag & 4;
}
let Dr = !1;
function wi(e, t = !1, s = !1) {
  t && Rs(t);
  const { props: n, children: r } = e.vnode, o = kr(e);
  Yo(e, n, o, t), ei(e, r, s || t);
  const i = o ? Si(e, t) : void 0;
  return t && Rs(!1), i;
}
function Si(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Xo);
  const { setup: n } = s;
  if (n) {
    at();
    const r = e.setupContext = n.length > 1 ? Ci(e) : null, o = Nr(e), i = Rt(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), l = Un(i);
    if (ut(), o(), (l || e.sp) && !St(e) && Uo(e), l) {
      if (i.then(_n, _n), t)
        return i.then((u) => {
          vn(e, u);
        }).catch((u) => {
          rs(u, e, 0);
        });
      e.asyncDep = i;
    } else
      vn(e, i);
  } else
    Lr(e);
}
function vn(e, t, s) {
  z(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Q(t) && (e.setupState = dr(t)), Lr(e);
}
function Lr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || js);
}
const Mi = {
  get(e, t) {
    return re(e, "get", ""), e[t];
  }
};
function Ci(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, Mi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ls(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(dr(Ao(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Mt)
        return Mt[s](e);
    },
    has(t, s) {
      return s in t || s in Mt;
    }
  })) : e.proxy;
}
function Ti(e) {
  return z(e) && "__vccOpts" in e;
}
const tt = (e, t) => ko(e, t, Dr), Ei = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Fs;
const yn = typeof window < "u" && window.trustedTypes;
if (yn)
  try {
    Fs = /* @__PURE__ */ yn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Pr = Fs ? (e) => Fs.createHTML(e) : (e) => e, Oi = "http://www.w3.org/2000/svg", Ai = "http://www.w3.org/1998/Math/MathML", Ae = typeof document < "u" ? document : null, bn = Ae && /* @__PURE__ */ Ae.createElement("template"), Ii = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? Ae.createElementNS(Oi, e) : t === "mathml" ? Ae.createElementNS(Ai, e) : s ? Ae.createElement(e, { is: s }) : Ae.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => Ae.createTextNode(e),
  createComment: (e) => Ae.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ae.querySelector(e),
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
      bn.innerHTML = Pr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const l = bn.content;
      if (n === "svg" || n === "mathml") {
        const u = l.firstChild;
        for (; u.firstChild; )
          l.appendChild(u.firstChild);
        l.removeChild(u);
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
}, Ri = Symbol("_vtc");
function Fi(e, t, s) {
  const n = e[Ri];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Jt = Symbol("_vod"), jr = Symbol("_vsh"), $i = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[Jt] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : _t(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: n }) {
    !t != !s && (n ? t ? (n.beforeEnter(e), _t(e, !0), n.enter(e)) : n.leave(e, () => {
      _t(e, !1);
    }) : _t(e, t));
  },
  beforeUnmount(e, { value: t }) {
    _t(e, t);
  }
};
function _t(e, t) {
  e.style.display = t ? e[Jt] : "none", e[jr] = !t;
}
const Ni = Symbol(""), ki = /(?:^|;)\s*display\s*:/;
function Di(e, t, s) {
  const n = e.style, r = ee(s);
  let o = !1;
  if (s && !r) {
    if (t)
      if (ee(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          s[l] == null && Kt(n, l, "");
        }
      else
        for (const i in t)
          s[i] == null && Kt(n, i, "");
    for (const i in s)
      i === "display" && (o = !0), Kt(n, i, s[i]);
  } else if (r) {
    if (t !== s) {
      const i = n[Ni];
      i && (s += ";" + i), n.cssText = s, o = ki.test(s);
    }
  } else t && e.removeAttribute("style");
  Jt in e && (e[Jt] = o ? n.display : "", e[jr] && (n.display = "none"));
}
const xn = /\s*!important$/;
function Kt(e, t, s) {
  if (L(s))
    s.forEach((n) => Kt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = Li(e, t);
    xn.test(s) ? e.setProperty(
      Je(n),
      s.replace(xn, ""),
      "important"
    ) : e[n] = s;
  }
}
const wn = ["Webkit", "Moz", "ms"], bs = {};
function Li(e, t) {
  const s = bs[t];
  if (s)
    return s;
  let n = Ve(t);
  if (n !== "filter" && n in e)
    return bs[t] = n;
  n = Xn(n);
  for (let r = 0; r < wn.length; r++) {
    const o = wn[r] + n;
    if (o in e)
      return bs[t] = o;
  }
  return t;
}
const Sn = "http://www.w3.org/1999/xlink";
function Mn(e, t, s, n, r, o = io(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Sn, t.slice(6, t.length)) : e.setAttributeNS(Sn, t, s) : s == null || o && !Gn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : Ke(s) ? String(s) : s
  );
}
function Cn(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Pr(s) : s);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const l = o === "OPTION" ? e.getAttribute("value") || "" : e.value, u = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (l !== u || !("_value" in e)) && (e.value = u), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let i = !1;
  if (s === "" || s == null) {
    const l = typeof e[t];
    l === "boolean" ? s = Gn(s) : s == null && l === "string" ? (s = "", i = !0) : l === "number" && (s = 0, i = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  i && e.removeAttribute(r || t);
}
function rt(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function Pi(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Tn = Symbol("_vei");
function ji(e, t, s, n, r = null) {
  const o = e[Tn] || (e[Tn] = {}), i = o[t];
  if (n && i)
    i.value = n;
  else {
    const [l, u] = Vi(t);
    if (n) {
      const p = o[t] = Ki(
        n,
        r
      );
      rt(e, l, p, u);
    } else i && (Pi(e, l, i, u), o[t] = void 0);
  }
}
const En = /(?:Once|Passive|Capture)$/;
function Vi(e) {
  let t;
  if (En.test(e)) {
    t = {};
    let n;
    for (; n = e.match(En); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Je(e.slice(2)), t];
}
let xs = 0;
const Hi = /* @__PURE__ */ Promise.resolve(), Bi = () => xs || (Hi.then(() => xs = 0), xs = Date.now());
function Ki(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    Ye(
      Ui(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = Bi(), s;
}
function Ui(e, t) {
  if (L(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (r) => !r._stopped && n && n(r)
    );
  } else
    return t;
}
const On = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Wi = (e, t, s, n, r, o) => {
  const i = r === "svg";
  t === "class" ? Fi(e, n, i) : t === "style" ? Di(e, s, n) : Zt(t) ? Vs(t) || ji(e, t, s, n, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : qi(e, t, n, i)) ? (Cn(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Mn(e, t, n, i, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ee(n)) ? Cn(e, Ve(t), n, o, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Mn(e, t, n, i));
};
function qi(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && On(t) && z(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return On(t) && ee(s) ? !1 : t in e;
}
const An = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return L(t) ? (s) => Ht(t, s) : t;
};
function Xi(e) {
  e.target.composing = !0;
}
function In(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ws = Symbol("_assign");
function Rn(e, t, s) {
  return t && (e = e.trim()), s && (e = Bs(e)), e;
}
const Fn = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, r) {
    e[ws] = An(r);
    const o = n || r.props && r.props.type === "number";
    rt(e, t ? "change" : "input", (i) => {
      i.target.composing || e[ws](Rn(e.value, s, o));
    }), (s || o) && rt(e, "change", () => {
      e.value = Rn(e.value, s, o);
    }), t || (rt(e, "compositionstart", Xi), rt(e, "compositionend", In), rt(e, "change", In));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: r, number: o } }, i) {
    if (e[ws] = An(i), e.composing) return;
    const l = (o || e.type === "number") && !/^0\d/.test(e.value) ? Bs(e.value) : e.value, u = t ?? "";
    l !== u && (document.activeElement === e && e.type !== "range" && (n && t === s || r && e.value.trim() === u) || (e.value = u));
  }
}, zi = ["ctrl", "shift", "alt", "meta"], Gi = {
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
  exact: (e, t) => zi.some((s) => e[`${s}Key`] && !t.includes(s))
}, $n = (e, t) => {
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = (r, ...o) => {
    for (let i = 0; i < t.length; i++) {
      const l = Gi[t[i]];
      if (l && l(r, t)) return;
    }
    return e(r, ...o);
  });
}, Yi = /* @__PURE__ */ ke({ patchProp: Wi }, Ii);
let Nn;
function Ji() {
  return Nn || (Nn = si(Yi));
}
const Qi = (...e) => {
  const t = Ji().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = el(n);
    if (!r) return;
    const o = t._component;
    !z(o) && !o.render && !o.template && (o.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const i = s(r, !1, Zi(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), i;
  }, t;
};
function Zi(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function el(e) {
  return ee(e) ? document.querySelector(e) : e;
}
const tl = 4e3, $s = /* @__PURE__ */ new Map(), Qt = /* @__PURE__ */ new Map();
let It = null;
function Ns(e) {
  It !== e && Qt.clear(), It = e;
}
function ks() {
  $s.clear(), Qt.clear();
}
const cs = [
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
], Vr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, Hr = /* @__PURE__ */ new Set([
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
function Fe(e, t) {
  let s = e.indexOf(t);
  for (; s !== -1; ) {
    const n = e.slice(Math.max(0, s - 8), s);
    if (!Vr.test(n)) return !0;
    s = e.indexOf(t, s + t.length);
  }
  return !1;
}
function sl(e, t) {
  if (!t) return 0;
  let s = 0, n = e.indexOf(t);
  for (; n !== -1; ) {
    const r = e.slice(Math.max(0, n - 8), n);
    Vr.test(r) || s++, n = e.indexOf(t, n + t.length);
  }
  return s;
}
function sn(e) {
  const t = [...new Set(e.map((n) => n.toLowerCase().trim()).filter(Boolean))], s = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = /* @__PURE__ */ new Set();
    for (const o of cs)
      if (o.some((i) => n.includes(i) || i.includes(n)))
        for (const i of o) i !== n && r.add(i);
    if (/^[\u4e00-\u9fff]{3,}$/.test(n))
      for (let o = 0; o < n.length - 1; o++) {
        const i = n.slice(o, o + 2);
        Hr.has(i) || r.add(i);
      }
    s.set(n, [...r]);
  }
  return { exact: t, expanded: s };
}
const Ut = cs.length, Ds = 68, nl = Ut + Ds;
function kn(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Br(e) {
  let t = 0;
  for (let s = 0; s < e.length; s++) t += e[s] * e[s];
  if (t = Math.sqrt(t), t > 0) {
    const s = new Float32Array(e.length);
    for (let n = 0; n < e.length; n++) s[n] = e[n] / t;
    return s;
  }
  return e;
}
function Kr(e, t, s) {
  if (e.size >= tl) {
    const n = e.keys().next().value;
    n !== void 0 && e.delete(n);
  }
  e.set(t, s);
}
function Ls(e) {
  const t = e.toLowerCase(), s = $s.get(t);
  if (s) return s;
  const n = new Float32Array(nl);
  for (let l = 0; l < Ut; l++) {
    const u = cs[l];
    let p = 0;
    for (const f of u)
      Fe(t, f) && (p += 1);
    p > 0 && (n[l] = 1.6 * (1 + Math.log1p(p)));
  }
  const r = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let l = 0; l < r.length - 1; l++) {
    const u = r.slice(l, l + 2);
    if (Hr.has(u)) continue;
    const p = kn(u), f = Ut + p % Ds, g = p & 1 ? -1 : 1;
    n[f] += g * 0.7;
  }
  const o = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const l of o) {
    const u = kn(l), p = Ut + u % Ds, f = u & 1 ? -1 : 1;
    n[p] += f * 0.9;
  }
  const i = Br(n);
  return Kr($s, t, i), i;
}
async function Dn(e) {
  const t = Qt.get(e);
  if (t) return t;
  if (!It) return Ls(e);
  const s = await It.embed(e), n = Br(s instanceof Float32Array ? s : new Float32Array(s));
  return Kr(Qt, e, n), n;
}
function Ur(e, t) {
  const s = Math.min(e.length, t.length);
  let n = 0;
  for (let r = 0; r < s; r++) n += e[r] * t[r];
  return n;
}
function Wr(e) {
  return e.map((t) => {
    const s = t.sources.filter((i) => i.origin !== "image_model").map((i) => i.text).join(`
`).toLowerCase(), n = t.sources.filter((i) => i.origin === "image_model").map((i) => i.text).join(`
`).toLowerCase(), r = t.generated.toLowerCase(), o = Math.max(1, s.length + n.length * 0.5 + r.length * 0.25);
    return { memory: t, original: s, image: n, generated: r, len: o };
  });
}
function rl(e, t, s, n) {
  return e.flatMap(({ memory: r, original: o, image: i, generated: l }) => {
    const u = t.reduce((p, f) => {
      if (o.includes(f)) return p + 4;
      if (i.includes(f)) return p + 2;
      if (l.includes(f)) return p + 1;
      if (n === "synonym") {
        const g = s.get(f) ?? [];
        if (g.some((S) => Fe(o, S))) return p + 2.5;
        if (g.some((S) => Fe(i, S))) return p + 1.2;
        if (g.some((S) => Fe(l, S))) return p + 0.5;
      }
      return p;
    }, 0);
    return u > 0 ? [{ memory: r, score: u, bm25Score: u, semanticScore: 0 }] : [];
  }).sort((r, o) => o.score - r.score || o.memory.date.localeCompare(r.memory.date));
}
function qr(e, t, s) {
  const n = e.length, r = e.reduce((u, p) => u + p.len, 0) / n, o = 1.5, i = 0.75, l = /* @__PURE__ */ new Map();
  for (const u of t) {
    let p = 0;
    const f = s.get(u) ?? [];
    for (const g of e)
      (g.original.includes(u) || g.image.includes(u) || g.generated.includes(u) || f.some((S) => Fe(g.original, S) || Fe(g.image, S))) && p++;
    l.set(u, p);
  }
  return e.map((u) => {
    let p = 0;
    const f = 1 - i + i * (u.len / r);
    for (const g of t) {
      const S = l.get(g) ?? 0, C = Math.log(1 + (n - S + 0.5) / (S + 0.5)), T = u.original.includes(g) ? Math.max(1, sl(u.original, g)) : 0, k = u.image.includes(g) ? 1 : 0, q = u.generated.includes(g) ? 1 : 0;
      let N = T * 4 + k * 1.8 + q * 0.8;
      if (T === 0) {
        const W = s.get(g) ?? [];
        let H = 0, j = 0, ie = 0;
        for (const he of W)
          Fe(u.original, he) ? H++ : Fe(u.image, he) ? j++ : Fe(u.generated, he) && ie++;
        N += Math.min(2, H) * 2.4 + Math.min(1, j) * 1.1 + Math.min(1, ie) * 0.4;
      }
      N > 0 && (p += C * (N * (o + 1) / (N + o * f)));
    }
    return p;
  });
}
function Xr(e, t, s, n) {
  const r = e.filter(
    (f) => f.bm25Score > 0 || f.semanticScore >= t
  );
  if (!r.length) return [];
  const o = 60, i = [...r].sort((f, g) => g.bm25Score - f.bm25Score || g.semanticScore - f.semanticScore), l = [...r].sort((f, g) => g.semanticScore - f.semanticScore || g.bm25Score - f.bm25Score), u = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  return i.forEach((f, g) => u.set(f.memory.id, g + 1)), l.forEach((f, g) => p.set(f.memory.id, g + 1)), r.map((f) => {
    const g = u.get(f.memory.id) ?? r.length, S = p.get(f.memory.id) ?? r.length, C = f.bm25Score > 0 ? s / (o + g) : 0, T = f.semanticScore > 0.08 ? n / (o + S) : 0, k = C + T + f.bm25Score * 5e-4 + Math.max(0, f.semanticScore) * 1e-3;
    return {
      memory: f.memory,
      score: k,
      bm25Score: f.bm25Score,
      semanticScore: f.semanticScore
    };
  }).sort((f, g) => g.score - f.score || g.memory.date.localeCompare(f.memory.date));
}
function ol(e, t, s = "hybrid") {
  const { exact: n, expanded: r } = sn(t);
  if (!n.length || !e.length) return [];
  const o = Wr(e);
  if (s === "keyword" || s === "synonym")
    return rl(o, n, r, s);
  const i = qr(o, n, r), l = Ls(n.join(" ")), u = o.map((p, f) => {
    const g = p.original || p.image || p.generated, S = Ur(l, Ls(g));
    return { memory: p.memory, bm25Score: i[f], semanticScore: S };
  });
  return Xr(u, 0.22, 0.68, 0.32);
}
async function il(e, t, s = "hybrid") {
  if (!It || s !== "hybrid")
    return ol(e, t, s);
  const { exact: n, expanded: r } = sn(t);
  if (!n.length || !e.length) return [];
  const o = Wr(e), i = qr(o, n, r), l = await Dn(n.join(" ")), u = await Promise.all(
    o.map((f) => Dn(f.original || f.image || f.generated))
  ), p = o.map((f, g) => ({
    memory: f.memory,
    bm25Score: i[g],
    semanticScore: Ur(l, u[g])
  }));
  return Xr(p, 0.25, 0.5, 0.5);
}
const Ln = /* @__PURE__ */ new WeakMap();
function ll(e) {
  const t = Ln.get(e);
  if (t) return t;
  const s = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = [];
    for (const o of n.sources)
      if (!(o.origin !== "user" || !/^user_(?:note|supplement|turn_\d+)(?:_part_\d+)?$/.test(o.field)))
        for (const i of o.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
          const l = i.index ?? 0, u = l + i[0].length;
          i[0].trim() && r.push({ source: o, start: l, end: u, folded: i[0].toLowerCase() });
        }
    s.set(n.id, r);
  }
  return Ln.set(e, s), s;
}
function cl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (s.length < 2) continue;
    const n = cs.find((i) => i.includes(s)), r = (n == null ? void 0 : n[0]) ?? s, o = t.get(r) ?? { exact: [], aliases: n ?? [] };
    o.exact.push(s), t.set(r, o);
  }
  return [...t.values()].sort((s, n) => n.exact[0].length - s.exact[0].length);
}
function Pn(e, t, s) {
  for (const n of t)
    for (let r = e.indexOf(n); r !== -1; r = e.indexOf(n, r + 1)) {
      const o = r + n.length;
      if (!s.some((i) => r < i.end && i.start < o))
        return s.push({ start: r, end: o }), !0;
    }
  return !1;
}
function jn(e, t) {
  const s = [];
  let n = 0;
  for (const r of t)
    Pn(e.folded, r.exact, s) ? n++ : Pn(e.folded, r.aliases, s);
  return s.length >= 2 ? s.length * (t.length + 1) + n : 0;
}
function al(e, t, s, n, r) {
  if (r <= 3) return null;
  const o = cl(n);
  if (o.length < 2) return null;
  const i = Math.min(6, r, s.length + 1) - 1, l = new Set(s.slice(0, i + 1).map((S) => S.id)), u = ll(e), p = s[i];
  let f = 0;
  if (p)
    for (const S of u.get(p.id) ?? [])
      f = Math.max(f, jn(S, o));
  let g = null;
  for (const S of t)
    if (!l.has(S.id))
      for (const C of u.get(S.id) ?? []) {
        const T = jn(C, o);
        T > f && (f = T, g = { memory: S, fragment: C });
      }
  return g ? {
    slot: i,
    memory: g.memory,
    excerpt: g.fragment.source.text.slice(g.fragment.start, g.fragment.end).trim().slice(0, 500)
  } : null;
}
function zr(e) {
  var o, i, l, u, p, f, g, S, C;
  const t = [], s = (T, k, q) => {
    if (typeof k == "string" && k.trim())
      for (let N = 0; N < k.length; N += 8e3) t.push({ field: k.length > 8e3 ? `${T}_part_${N / 8e3}` : T, text: k.slice(N, N + 8e3), origin: q });
  };
  s("user_note", e.note, "user"), s("user_supplement", e.extra, "user");
  for (const [T, k] of (e.chat ?? []).slice(0, 100).entries()) k.role === "me" && s(`user_turn_${T}`, k.text, "user");
  s("user_mood", (o = e.mood) == null ? void 0 : o.label, "user");
  const n = new Date(e.ts ?? ""), r = Number.isNaN(n.getTime()) ? "日期未知" : `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  return r !== "日期未知" && s("record_date", r, "metadata"), s("image_scene", (i = e.facts) == null ? void 0 : i.scene, "image_model"), s("image_light", (l = e.facts) == null ? void 0 : l.light, "image_model"), s("image_subjects", (p = (u = e.facts) == null ? void 0 : u.subjects) == null ? void 0 : p.join("、"), "image_model"), s("image_text", (g = (f = e.facts) == null ? void 0 : f.text_spans) == null ? void 0 : g.join(`
`), "image_model"), { id: e.id, date: r, title: (e.note || ((C = (S = e.chat) == null ? void 0 : S.find((T) => T.role === "me")) == null ? void 0 : C.text) || "一条记录").slice(0, 80), sources: t, generated: String(e.final || e.draft || "").slice(0, 2e3) };
}
function ul(e, t, s, n, r, o) {
  const { exact: i, expanded: l } = sn(n.terms), u = Math.min(12, Math.max(1, n.limit)), p = o && r === "hybrid" ? al(e, t, s, i, u) : null;
  let f = s.slice(0, u);
  p && (f = s.filter((C) => C.id !== p.memory.id), f.splice(p.slot, 0, p.memory), f = f.slice(0, Math.min(u, Math.max(s.length, p.slot + 1))));
  const g = [...i, ...[...l.values()].flat()], S = (C) => {
    const T = C.sources.filter((H) => H.origin === "user").map((H) => H.text).join(`
`);
    if (T.length <= 500) return T;
    const k = T.toLowerCase();
    let q = -1;
    for (const H of g) {
      const j = k.indexOf(H);
      j !== -1 && (q === -1 || j < q) && (q = j);
    }
    if (q <= 200) return T.slice(0, 500);
    const N = Math.max(0, q - 160), W = Math.min(T.length, N + 496);
    return `${N > 0 ? "…" : ""}${T.slice(N, W)}${W < T.length ? "…" : ""}`;
  };
  return {
    matches: f.map((C) => ({
      id: C.id,
      title: C.title,
      date: C.date,
      excerpt: C.id === (p == null ? void 0 : p.memory.id) ? p.excerpt : S(C)
    })),
    total: s.length + (p && !s.some((C) => C.id === p.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function fl(e, t, s = "hybrid", n = !1) {
  const r = e.filter(
    (i) => !(t.from && i.date < t.from) && !(t.to && i.date > t.to)
  ), o = (await il(r, t.terms, s)).map(({ memory: i }) => i);
  return ul(e, r, o, t, s, n);
}
const dl = { list: async () => {
  var e, t;
  return await ((e = window.LuminaRecords) == null ? void 0 : e.ready), (((t = window.LuminaRecords) == null ? void 0 : t.list()) ?? []).map(zr);
} };
function hl() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" }
  ].map(zr);
}
const Ss = "Xenova/bge-small-zh-v1.5", Vn = "/vendor/transformers/transformers.min.js", pl = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Vt = null;
async function Gr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function gl() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  if (typeof e == "function")
    return { mod: await e(), localVendor: !1 };
  const t = await Gr(Vn);
  return { mod: await import(t ? Vn : pl), localVendor: t };
}
async function ml(e) {
  var u;
  if (Vt)
    return Ns(Vt), ks(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Vt;
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: t, localVendor: s } = await gl(), n = t.env, r = t.pipeline;
  if (typeof r != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const o = await Gr(`/models/${Ss}/config.json`);
  if (n) {
    if (s && n.backends && typeof n.backends == "object") {
      const p = n.backends;
      (u = p.onnx) != null && u.wasm && (p.onnx.wasm.wasmPaths = "/vendor/transformers/");
    }
    o ? (n.allowLocalModels = !0, n.localModelPath = "/models/", n.allowRemoteModels = !1) : (n.allowLocalModels = !1, n.allowRemoteModels = !0, n.remoteHost = "https://hf-mirror.com/");
  }
  const i = await r("feature-extraction", Ss, {
    dtype: "q8",
    progress_callback: (p) => {
      if (typeof (p == null ? void 0 : p.progress) == "number") {
        const f = Math.max(8, Math.min(98, Math.round(p.progress)));
        e == null || e(f, `正在加载 ${p.file || Ss} (${f}%)`);
      }
    }
  }), l = {
    async embed(p) {
      const f = await i(p, { pooling: "cls", normalize: !0 });
      return Float32Array.from(f.data);
    }
  };
  return Vt = l, Ns(l), ks(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), l;
}
function _l() {
  Ns(null), ks();
}
const vl = {
  class: "er-workspace",
  "aria-label": "证据回忆工作台"
}, yl = { class: "er-intro" }, bl = { class: "er-intro-actions" }, xl = ["disabled", "aria-pressed"], wl = ["disabled"], Sl = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, Ml = {
  key: 1,
  class: "er-demo",
  role: "note"
}, Cl = { class: "er-search-row" }, Tl = ["disabled"], El = ["disabled"], Ol = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, Al = {
  key: 2,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, Il = { class: "er-thinking-head" }, Rl = { class: "er-thinking-time" }, Fl = { class: "er-thinking-steps" }, $l = { class: "er-step-body" }, Nl = {
  key: 3,
  class: "er-error",
  role: "alert"
}, kl = {
  key: 4,
  class: "er-verdict"
}, Dl = ["aria-expanded"], Ll = {
  key: 5,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Pl = {
  key: 0,
  class: "er-compare-pickers"
}, jl = ["for"], Vl = ["id", "value", "onChange"], Hl = ["value", "disabled"], Bl = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Kl = ["aria-pressed", "onClick"], Ul = { class: "er-compare-meta" }, Wl = { class: "er-date" }, ql = ["data-status"], Xl = ["data-status"], zl = {
  key: 0,
  class: "er-hint"
}, Gl = ["aria-label", "onClick"], Yl = {
  key: 6,
  class: "er-grid"
}, Jl = { class: "er-panel er-clues" }, Ql = ["aria-pressed", "onClick"], Zl = {
  key: 0,
  class: "er-corrections"
}, ec = { class: "er-panel er-candidates" }, tc = {
  key: 0,
  class: "er-hint"
}, sc = ["aria-pressed", "onClick"], nc = { class: "er-date" }, rc = { class: "er-hint" }, oc = ["data-status"], ic = { class: "er-date" }, lc = ["data-status"], cc = {
  key: 0,
  class: "er-hint"
}, ac = { key: 0 }, uc = { key: 0 }, fc = {
  key: 1,
  class: "er-hint"
}, dc = {
  key: 1,
  class: "er-hint"
}, hc = {
  key: 7,
  class: "er-refine"
}, pc = { class: "er-options" }, gc = ["disabled", "onClick"], mc = { class: "er-search-row" }, _c = ["disabled"], vc = ["disabled"], yc = {
  key: 8,
  class: "er-trace"
}, bc = {
  key: 9,
  class: "er-hint"
}, xc = /* @__PURE__ */ Ko({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const s = G(""), n = G(""), r = G([]), o = G(""), i = G(!1), l = G("说说你记得的片段，线索记不准也没关系。"), u = G(""), p = G(!1), f = G(null), g = G([]), S = G(""), C = G(""), T = G(null), k = G(null), q = G(null), N = G([]), W = G(null), H = /* @__PURE__ */ new Set(), j = G(!1), ie = G(!1), he = G(0), ye = G(""), pe = G(0), Ue = G([]);
    let ge = 0;
    function Ft() {
      Ue.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: j.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function le(c, d, m) {
      const _ = Ue.value.find((h) => h.key === c);
      _ && (_.state = d, m !== void 0 && (_.detail = m));
    }
    const Ce = tt(() => g.value.find((c) => c.id === S.value)), Te = tt(() => {
      var c;
      return (((c = f.value) == null ? void 0 : c.candidates) ?? []).map((d) => ({ ...d, memory: g.value.find((m) => m.id === d.memoryId) })).filter((d) => d.memory);
    }), $t = tt(() => {
      var c;
      return Te.value.length >= 2 && !!((c = f.value) != null && c.clues.length);
    }), Nt = tt(() => {
      var c;
      return ((c = T.value) == null ? void 0 : c.map((d) => g.value.find((m) => m.id === d)).filter((d) => !!d)) ?? [];
    }), We = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" }, qe = (c) => ({ user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" })[c] ?? (c.startsWith("user_turn_") ? "用户对话原话" : c), as = tt(() => f.value ? f.value.status === "matched" ? "一条记录与当前线索吻合" : f.value.status === "uncertain" ? "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : ""), kt = tt(() => {
      var c;
      return (((c = f.value) == null ? void 0 : c.comparisons) ?? []).filter((d) => d.memoryId === S.value && (!C.value || d.clueId === C.value));
    });
    async function Qe() {
      if (!(i.value || ie.value)) {
        if (j.value) {
          _l(), j.value = !1, he.value = 0, ye.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        ie.value = !0, he.value = 5, ye.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await ml((c, d) => {
            he.value = c, ye.value = d;
          }), j.value = !0;
        } catch (c) {
          j.value = !1, ye.value = `${c instanceof Error ? c.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          ie.value = !1;
        }
      }
    }
    async function me(c, d, m) {
      var x;
      const _ = new AbortController(), h = () => _.abort();
      m.addEventListener("abort", h, { once: !0 }), m.aborted && _.abort();
      const v = window.setTimeout(() => _.abort(), 1e5);
      try {
        const b = await fetch(`/api/recall/${c}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d), signal: _.signal }), y = await b.json();
        if (!b.ok) throw new Error(((x = y.error) == null ? void 0 : x.message) || `请求失败（${b.status}）`);
        return y;
      } finally {
        clearTimeout(v), m.removeEventListener("abort", h);
      }
    }
    function dt() {
      var c;
      ge++, (c = W.value) == null || c.abort(), W.value = null, i.value = !1, l.value = "已停止。可以调整线索后重新查找。";
    }
    function Ee(c, d) {
      var m;
      return (m = f.value) == null ? void 0 : m.comparisons.find((_) => _.memoryId === c && _.clueId === d);
    }
    function Dt(c) {
      S.value = c;
    }
    function De(c) {
      C.value = C.value === c ? "" : c;
    }
    function Ze() {
      if (T.value) {
        T.value = null;
        return;
      }
      const [c, d] = Te.value;
      c && d && (T.value = [c.memoryId, d.memoryId]);
    }
    function ht(c, d) {
      if (!T.value) return;
      const m = d.target.value;
      m !== T.value[1 - c] && (T.value[c] = m);
    }
    async function Lt(c) {
      var d, m;
      Dt(c), C.value = "", await pr(), q.value && (q.value.open = !0), (d = k.value) == null || d.focus(), (m = k.value) == null || m.scrollIntoView({ block: "start" });
    }
    async function Le(c = !1) {
      var O;
      if (i.value) return;
      const d = s.value.trim();
      if (!d) {
        u.value = "先写一句你记得的片段。";
        return;
      }
      c || (r.value = []), i.value = !0;
      const m = ++ge;
      let _;
      try {
        _ = p.value ? hl() : await dl.list();
      } catch {
        i.value = !1, u.value = "本地数据库未能读取，记录没有改动。请重试。";
        return;
      }
      if (m !== ge) return;
      if (!_.length) {
        i.value = !1, u.value = "这台设备还没有记录。先记一条，或试用合成案例。";
        return;
      }
      g.value = _, i.value = !0, u.value = "", f.value = null, N.value = [], S.value = "", C.value = "", H.clear(), T.value = null, o.value = d, Ft(), le("parse", "active", "正在拆解人物/地点/时间线索"), pe.value = 0;
      const h = new AbortController();
      W.value = h;
      const v = /* @__PURE__ */ new Date(), x = `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, "0")}-${String(v.getDate()).padStart(2, "0")}`, b = performance.now(), y = window.setInterval(() => {
        m === ge && (pe.value = Math.round(performance.now() - b));
      }, 200);
      try {
        l.value = "正在理解线索，决定检索条件…";
        let w = await me("start", { query: d, corrections: r.value, today: x }, h.signal);
        le("parse", "done", "线索条件已拆解");
        for (let E = 0; w.phase === "tools"; E++) {
          if (E >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const R = await Promise.all((w.calls ?? []).map(async ($) => {
            let D, P;
            if ($.name === "search_memories") {
              const X = $.args;
              l.value = "正在本机查找相关记录…", le("search", "active", j.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中");
              const Z = new URLSearchParams(window.location.search).get("fragment-recall") === "1", se = await fl(g.value, X, "hybrid", Z);
              D = se, P = `检索 ${se.searched} 条，命中 ${se.total} 条，返回 ${se.matches.length} 条`, le("search", "done", `${se.matches.length} 条候选（${j.value ? "ONNX" : "BM25F+96d"}）`);
            } else if ($.name === "get_memory") {
              l.value = "正在读取候选原文…", le("read", "active", `正在读取第 ${H.size + 1} 条`);
              const X = g.value.find((Z) => Z.id === $.args.id) ?? null;
              X && H.add(X.id), D = { memory: X ? { ...X, generated: "" } : null }, P = X ? `已读取 ${X.date} 的记录及 ${X.sources.length} 个来源字段` : "原始记录不存在", le("read", "done", `已精读 ${H.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return N.value.push({ name: $.name, args: JSON.stringify($.args), result: P, time: Math.round(performance.now() - b) }), { callId: $.id, result: D };
          }));
          l.value = "正在对照原文，并检查引用和语义…", le("verify", "active", "逐字核验 + 独立零温审批中"), w = await me("continue", { sessionId: w.sessionId, results: R }, h.signal);
        }
        if (m !== ge) return;
        if (!w.result) throw new Error("没有收到完整的证据结果，请重试。");
        for (const E of w.result.comparisons) {
          const R = g.value.find(($) => $.id === E.memoryId);
          if (!H.has(E.memoryId) || !R || E.sources.some(($) => !R.sources.some((D) => D.field === $.field && D.origin !== "image_model" && D.text.includes($.quote))))
            throw new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        }
        le("parse", "done"), le("search", "done"), le("read", "done", `已精读 ${H.size} 条`), le("verify", "done", `放行 ${w.result.checkedQuotes} 处 / 拦截 ${w.result.rejected} 项`), f.value = w.result, S.value = ((O = w.result.candidates[0]) == null ? void 0 : O.memoryId) ?? "", l.value = `已完成 ${N.value.length} 次本地工具执行；${((performance.now() - b) / 1e3).toFixed(1)} 秒。`;
      } catch (w) {
        if (m !== ge) return;
        u.value = h.signal.aborted ? "已停止检索。" : w instanceof DOMException && w.name === "AbortError" ? "请求超时，请稍后重试。" : w instanceof Error ? w.message : "检索失败，请稍后重试。", l.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(y), m === ge && (pe.value = Math.round(performance.now() - b), i.value = !1, W.value = null);
      }
    }
    function us(c) {
      if (r.value.length >= 8) {
        u.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      r.value.push(c), n.value = "", Le(!0);
    }
    function a(c) {
      p.value !== c && (dt(), p.value = c, f.value = null, N.value = [], r.value = [], g.value = [], S.value = "", C.value = "", u.value = "", T.value = null, o.value = "", n.value = "", Ue.value = [], s.value = p.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", l.value = p.value ? "当前使用三条合成日记；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => a(!0) }), (c, d) => {
      var m, _;
      return A(), I("section", vl, [
        M("div", yl, [
          d[5] || (d[5] = M("div", null, [
            M("p", { class: "er-eyebrow" }, "聊着找"),
            M("h2", null, "把记得的片段，放回原文里核对。"),
            M("p", null, "线索可以不完整，也可以改。没写下来的事，先留作未知。")
          ], -1)),
          M("div", bl, [
            M("button", {
              class: Ie(["er-link er-onnx-btn", { active: j.value }]),
              type: "button",
              disabled: i.value || ie.value,
              "aria-pressed": j.value,
              onClick: Qe
            }, F(ie.value ? `加载 ONNX 向量 ${he.value}%…` : j.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, xl),
            M("button", {
              class: "er-link",
              type: "button",
              disabled: i.value,
              onClick: d[0] || (d[0] = (h) => a(!p.value))
            }, F(p.value ? "返回我的记录" : "试用合成案例"), 9, wl)
          ])
        ]),
        ye.value ? (A(), I("p", Sl, F(ye.value), 1)) : J("", !0),
        p.value ? (A(), I("p", Ml, "合成案例 · 仅在此工作台临时使用，不会写入、覆盖或同步你的日记。模型输出不预设。")) : J("", !0),
        M("form", {
          class: "er-search",
          onSubmit: d[2] || (d[2] = $n((h) => Le(!1), ["prevent"]))
        }, [
          d[6] || (d[6] = M("label", { for: "er-query" }, "你记得什么？", -1)),
          M("div", Cl, [
            ms(M("textarea", {
              id: "er-query",
              "onUpdate:modelValue": d[1] || (d[1] = (h) => s.value = h),
              disabled: i.value,
              maxlength: "1000",
              rows: "2",
              placeholder: "记得和谁、在哪儿，或者那时的心情…"
            }, null, 8, Tl), [
              [Fn, s.value]
            ]),
            M("button", {
              class: "er-primary",
              type: "submit",
              disabled: i.value
            }, F(i.value ? "正在核对…" : "查找并核对"), 9, El),
            i.value ? (A(), I("button", {
              key: 0,
              class: "er-link",
              type: "button",
              onClick: dt
            }, "停止")) : J("", !0)
          ]),
          d[7] || (d[7] = M("small", null, "检索在本机执行；匹配摘要和选中候选的文字会发送给 AI 服务核对，照片不会随本次查询上传。这里的纠正只改变线索。", -1))
        ], 32),
        M("p", Ol, F(l.value), 1),
        (i.value || f.value) && Ue.value.length ? (A(), I("div", Al, [
          M("div", Il, [
            M("span", null, F(i.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            M("span", Rl, F((pe.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          M("ol", Fl, [
            (A(!0), I(K, null, ne(Ue.value, (h) => (A(), I("li", {
              key: h.key,
              class: Ie(["er-step", h.state])
            }, [
              d[8] || (d[8] = M("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              M("div", $l, [
                M("strong", null, F(h.label), 1),
                M("span", null, F(h.detail), 1)
              ])
            ], 2))), 128))
          ])
        ])) : J("", !0),
        u.value ? (A(), I("p", Nl, F(u.value), 1)) : J("", !0),
        f.value ? (A(), I("div", kl, [
          M("div", null, [
            M("h3", null, F(as.value), 1),
            M("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + F(f.value.rejected ? `有 ${f.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          $t.value ? (A(), I("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!T.value,
            onClick: Ze
          }, F(T.value ? "收起对照" : "对照两条记录"), 9, Dl)) : J("", !0)
        ])) : J("", !0),
        f.value && $t.value ? ms((A(), I("section", Ll, [
          d[10] || (d[10] = M("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          T.value ? (A(), I("div", Pl, [
            (A(), I(K, null, ne([0, 1], (h) => M("div", {
              key: h,
              class: "er-compare-picker"
            }, [
              M("label", {
                for: `er-compare-record-${h}`
              }, F(h === 0 ? "第一条记录" : "第二条记录"), 9, jl),
              M("select", {
                id: `er-compare-record-${h}`,
                value: T.value[h],
                onChange: (v) => ht(h, v)
              }, [
                (A(!0), I(K, null, ne(Te.value, (v) => (A(), I("option", {
                  key: v.memoryId,
                  value: v.memoryId,
                  disabled: v.memoryId === T.value[1 - h]
                }, F(v.memory.date) + " · " + F(v.memory.title), 9, Hl))), 128))
              ], 40, Vl)
            ])), 64))
          ])) : J("", !0),
          M("div", Bl, [
            (A(!0), I(K, null, ne(f.value.clues, (h) => (A(), I("button", {
              key: h.id,
              class: Ie(["er-clue", { active: C.value === h.id }]),
              type: "button",
              "aria-pressed": C.value === h.id,
              onClick: (v) => De(h.id)
            }, F(h.text), 11, Kl))), 128))
          ]),
          (A(!0), I(K, null, ne(f.value.clues, (h) => (A(), I("article", {
            key: h.id,
            class: Ie(["er-compare-row", { "er-compare-row-active": C.value === h.id }])
          }, [
            M("h4", null, F(h.text), 1),
            (A(!0), I(K, null, ne(Nt.value, (v) => {
              var x, b, y, O;
              return A(), I("div", {
                key: v.id,
                class: "er-proof er-compare-side"
              }, [
                M("div", Ul, [
                  M("span", Wl, F(v.date), 1),
                  M("span", {
                    class: "er-tag",
                    "data-status": ((x = Ee(v.id, h.id)) == null ? void 0 : x.status) ?? "unknown"
                  }, F(We[((b = Ee(v.id, h.id)) == null ? void 0 : b.status) ?? "unknown"]), 9, ql)
                ]),
                (A(!0), I(K, null, ne(((y = Ee(v.id, h.id)) == null ? void 0 : y.sources) ?? [], (w, E) => {
                  var R;
                  return A(), I("blockquote", { key: E }, [
                    M("span", {
                      class: "er-ink-quote",
                      "data-status": (R = Ee(v.id, h.id)) == null ? void 0 : R.status
                    }, F(w.quote), 9, Xl),
                    M("cite", null, F(qe(w.field)) + " · 已核对逐字引用", 1)
                  ]);
                }), 128)),
                (O = Ee(v.id, h.id)) != null && O.sources.length ? J("", !0) : (A(), I("p", zl, "这条记录没有可引用的原文依据。")),
                M("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${v.date} ${v.title} 的原文`,
                  onClick: (w) => Lt(v.id)
                }, [...d[9] || (d[9] = [
                  vt("查看原文 ", -1),
                  M("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Gl)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [$i, T.value]
        ]) : J("", !0),
        f.value ? (A(), I("div", Yl, [
          M("aside", Jl, [
            d[12] || (d[12] = M("h3", null, "你的线索", -1)),
            d[13] || (d[13] = M("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (A(!0), I(K, null, ne(f.value.clues, (h) => (A(), I("button", {
              key: h.id,
              class: Ie(["er-clue", { active: C.value === h.id }]),
              "aria-pressed": C.value === h.id,
              onClick: (v) => De(h.id)
            }, F(h.text), 11, Ql))), 128)),
            r.value.length ? (A(), I("div", Zl, [
              d[11] || (d[11] = M("h4", null, "本轮纠正", -1)),
              (A(!0), I(K, null, ne(r.value, (h, v) => (A(), I("p", { key: v }, F(h), 1))), 128))
            ])) : J("", !0)
          ]),
          M("section", ec, [
            M("h3", null, [
              d[14] || (d[14] = vt("候选记忆 ", -1)),
              M("span", null, F(Te.value.length), 1)
            ]),
            Te.value.length ? J("", !0) : (A(), I("p", tc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (A(!0), I(K, null, ne(Te.value, (h) => (A(), I("button", {
              key: h.memoryId,
              class: Ie(["er-memory", { active: S.value === h.memoryId }]),
              "aria-pressed": S.value === h.memoryId,
              onClick: (v) => Dt(h.memoryId)
            }, [
              M("span", nc, F(h.memory.date), 1),
              M("strong", null, F(h.memory.title), 1),
              M("span", rc, F(h.supported) + " 条线索有支持 · " + F(h.conflicts) + " 条明确冲突", 1),
              (A(!0), I(K, null, ne(f.value.clues.filter((v) => !C.value || v.id === C.value), (v) => {
                var x, b;
                return A(), I("span", {
                  key: v.id,
                  class: "er-matrix"
                }, [
                  M("span", null, F(v.text), 1),
                  M("span", {
                    class: "er-tag",
                    "data-status": ((x = Ee(h.memoryId, v.id)) == null ? void 0 : x.status) ?? "unknown"
                  }, F(We[((b = Ee(h.memoryId, v.id)) == null ? void 0 : b.status) ?? "unknown"]), 9, oc)
                ]);
              }), 128))
            ], 10, sc))), 128))
          ]),
          M("section", {
            ref_key: "originalPanel",
            ref: k,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            d[17] || (d[17] = M("h3", null, "原始证据", -1)),
            Ce.value ? (A(), I(K, { key: 0 }, [
              M("p", ic, F(Ce.value.date) + " · " + F(Ce.value.id), 1),
              (A(!0), I(K, null, ne(kt.value, (h) => {
                var v;
                return A(), I("article", {
                  key: h.clueId,
                  class: "er-proof"
                }, [
                  M("h4", null, F((v = f.value.clues.find((x) => x.id === h.clueId)) == null ? void 0 : v.text), 1),
                  M("span", {
                    class: "er-tag",
                    "data-status": h.status
                  }, F(We[h.status]), 9, lc),
                  h.status === "unknown" ? (A(), I("p", cc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : J("", !0),
                  (A(!0), I(K, null, ne(h.sources, (x, b) => (A(), I("blockquote", { key: b }, [
                    M("span", null, F(x.quote), 1),
                    M("cite", null, F(qe(x.field)) + " · 已核对逐字引用", 1)
                  ]))), 128))
                ]);
              }), 128)),
              M("details", {
                ref_key: "originalDetails",
                ref: q,
                class: "er-original"
              }, [
                d[16] || (d[16] = M("summary", null, "查看这条记录的完整来源", -1)),
                (A(!0), I(K, null, ne(Ce.value.sources, (h) => (A(), I("div", {
                  key: h.field
                }, [
                  M("h4", null, [
                    vt(F(qe(h.field)) + " ", 1),
                    h.origin === "image_model" ? (A(), I("small", ac, "未核对的 AI 观察")) : J("", !0)
                  ]),
                  M("p", null, F(h.text), 1)
                ]))), 128)),
                Ce.value.generated ? (A(), I("div", uc, [
                  d[15] || (d[15] = M("h4", null, [
                    vt("AI 整理 / 保存正文 "),
                    M("small", null, "不作为用户原话证据")
                  ], -1)),
                  M("p", null, F(Ce.value.generated), 1)
                ])) : J("", !0),
                Ce.value.sources.some((h) => h.origin === "user") ? J("", !0) : (A(), I("p", fc, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512)
            ], 64)) : (A(), I("p", dc, "选一条候选记录查看证据。"))
          ], 512)
        ])) : J("", !0),
        f.value ? (A(), I("section", hc, [
          M("h3", null, F(((m = f.value.clarification) == null ? void 0 : m.question) || "有什么线索需要调整？"), 1),
          M("div", pc, [
            (A(!0), I(K, null, ne(((_ = f.value.clarification) == null ? void 0 : _.options) ?? [], (h, v) => (A(), I("button", {
              key: v,
              class: "er-option",
              disabled: i.value,
              onClick: (x) => us(h.text)
            }, F(h.label), 9, gc))), 128))
          ]),
          M("form", {
            onSubmit: d[4] || (d[4] = $n((h) => n.value.trim() && us(n.value.trim()), ["prevent"]))
          }, [
            d[18] || (d[18] = M("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            M("div", mc, [
              ms(M("input", {
                id: "er-correction",
                "onUpdate:modelValue": d[3] || (d[3] = (h) => n.value = h),
                disabled: i.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, _c), [
                [Fn, n.value]
              ]),
              M("button", {
                class: "er-primary",
                disabled: i.value || !n.value.trim()
              }, "调整后重新查找", 8, vc)
            ])
          ], 32),
          d[19] || (d[19] = M("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : J("", !0),
        N.value.length ? (A(), I("details", yc, [
          M("summary", null, "为什么这样判断 · 查看真实工具执行（" + F(N.value.length) + " 次）", 1),
          M("ol", null, [
            (A(!0), I(K, null, ne(N.value, (h, v) => (A(), I("li", { key: v }, [
              M("strong", null, F(h.name), 1),
              M("span", null, F(h.result) + " · " + F(h.time) + "ms", 1),
              M("code", null, F(h.args), 1)
            ]))), 128))
          ]),
          d[20] || (d[20] = M("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : J("", !0),
        o.value && !f.value && !i.value && !u.value ? (A(), I("p", bc, "上次线索：" + F(o.value), 1)) : J("", !0)
      ]);
    };
  }
}), Hn = document.getElementById("evidenceWorkspace");
Hn && (Qi(xc).mount(Hn), window.LuminaEvidence = { version: "0.1.0" });
