/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function js(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ue = {}, Jt = [], Bt = () => {
}, Yo = () => !1, Gn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Vs = (e) => e.startsWith("onUpdate:"), rt = Object.assign, Qo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, cl = Object.prototype.hasOwnProperty, oe = (e, t) => cl.call(e, t), G = Array.isArray, Gt = (e) => Yn(e) === "[object Map]", Zo = (e) => Yn(e) === "[object Set]", re = (e) => typeof e == "function", we = (e) => typeof e == "string", At = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", er = (e) => (_e(e) || re(e)) && re(e.then) && re(e.catch), tr = Object.prototype.toString, Yn = (e) => tr.call(e), ul = (e) => Yn(e).slice(8, -1), nr = (e) => Yn(e) === "[object Object]", qs = (e) => we(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, an = /* @__PURE__ */ js(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Qn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, fl = /-\w/g, Ct = Qn(
  (e) => e.replace(fl, (t) => t.slice(1).toUpperCase())
), dl = /\B([A-Z])/g, Ot = Qn(
  (e) => e.replace(dl, "-$1").toLowerCase()
), sr = Qn((e) => e.charAt(0).toUpperCase() + e.slice(1)), hs = Qn(
  (e) => e ? `on${sr(e)}` : ""
), St = (e, t) => !Object.is(e, t), Nn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, or = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Hs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let po;
const Zn = () => po || (po = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Us(e) {
  if (G(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = we(s) ? gl(s) : Us(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (we(e) || _e(e))
    return e;
}
const hl = /;(?![^(]*\))/g, pl = /:([^]+)/, ml = /\/\*[^]*?\*\//g;
function gl(e) {
  const t = {};
  return e.replace(ml, "").split(hl).forEach((n) => {
    if (n) {
      const s = n.split(pl);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Ke(e) {
  let t = "";
  if (we(e))
    t = e;
  else if (G(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ke(e[n]);
      s && (t += s + " ");
    }
  else if (_e(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const vl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", yl = /* @__PURE__ */ js(vl);
function rr(e) {
  return !!e || e === "";
}
const lr = (e) => !!(e && e.__v_isRef === !0), A = (e) => we(e) ? e : e == null ? "" : G(e) || _e(e) && (e.toString === tr || !re(e.toString)) ? lr(e) ? A(e.value) : JSON.stringify(e, ir, 2) : String(e), ir = (e, t) => lr(t) ? ir(e, t.value) : Gt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[ps(s, r) + " =>"] = o, n),
    {}
  )
} : Zo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ps(n))
} : At(t) ? ps(t) : _e(t) && !G(t) && !nr(t) ? String(t) : t, ps = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    At(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let De;
class _l {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = De, !t && De && (this.index = (De.scopes || (De.scopes = [])).push(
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
      const n = De;
      try {
        return De = this, t();
      } finally {
        De = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = De, De = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (De = this.prevScope, this.prevScope = void 0);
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
function bl() {
  return De;
}
let ie;
const ms = /* @__PURE__ */ new WeakSet();
class ar {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, De && De.active && De.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ms.has(this) && (ms.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ur(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, mo(this), fr(this);
    const t = ie, n = Ze;
    ie = this, Ze = !0;
    try {
      return this.fn();
    } finally {
      dr(this), ie = t, Ze = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Xs(t);
      this.deps = this.depsTail = void 0, mo(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ms.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Cs(this) && this.run();
  }
  get dirty() {
    return Cs(this);
  }
}
let cr = 0, cn, un;
function ur(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = un, un = e;
    return;
  }
  e.next = cn, cn = e;
}
function Ks() {
  cr++;
}
function Ws() {
  if (--cr > 0)
    return;
  if (un) {
    let t = un;
    for (un = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; cn; ) {
    let t = cn;
    for (cn = void 0; t; ) {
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
function fr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function dr(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), Xs(s), wl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function Cs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (hr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function hr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === mn) || (e.globalVersion = mn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Cs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ie, s = Ze;
  ie = e, Ze = !0;
  try {
    fr(e);
    const o = e.fn(e._value);
    (t.version === 0 || St(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    ie = n, Ze = s, dr(e), e.flags &= -3;
  }
}
function Xs(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Xs(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function wl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ze = !0;
const pr = [];
function kt() {
  pr.push(Ze), Ze = !1;
}
function Mt() {
  const e = pr.pop();
  Ze = e === void 0 ? !0 : e;
}
function mo(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ie;
    ie = void 0;
    try {
      t();
    } finally {
      ie = n;
    }
  }
}
let mn = 0;
class xl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class zs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ie || !Ze || ie === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ie)
      n = this.activeLink = new xl(ie, this), ie.deps ? (n.prevDep = ie.depsTail, ie.depsTail.nextDep = n, ie.depsTail = n) : ie.deps = ie.depsTail = n, mr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ie.depsTail, n.nextDep = void 0, ie.depsTail.nextDep = n, ie.depsTail = n, ie.deps === n && (ie.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, mn++, this.notify(t);
  }
  notify(t) {
    Ks();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ws();
    }
  }
}
function mr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        mr(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const ks = /* @__PURE__ */ new WeakMap(), Pt = Symbol(
  ""
), Ms = Symbol(
  ""
), gn = Symbol(
  ""
);
function Me(e, t, n) {
  if (Ze && ie) {
    let s = ks.get(e);
    s || ks.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new zs()), o.map = s, o.key = n), o.track();
  }
}
function ut(e, t, n, s, o, r) {
  const l = ks.get(e);
  if (!l) {
    mn++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (Ks(), t === "clear")
    l.forEach(i);
  else {
    const a = G(e), d = a && qs(n);
    if (a && n === "length") {
      const u = Number(s);
      l.forEach((p, _) => {
        (_ === "length" || _ === gn || !At(_) && _ >= u) && i(p);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && i(l.get(n)), d && i(l.get(gn)), t) {
        case "add":
          a ? d && i(l.get("length")) : (i(l.get(Pt)), Gt(e) && i(l.get(Ms)));
          break;
        case "delete":
          a || (i(l.get(Pt)), Gt(e) && i(l.get(Ms)));
          break;
        case "set":
          Gt(e) && i(l.get(Pt));
          break;
      }
  }
  Ws();
}
function Kt(e) {
  const t = te(e);
  return t === e ? t : (Me(t, "iterate", gn), Xe(e) ? t : t.map(Ce));
}
function es(e) {
  return Me(e = te(e), "iterate", gn), e;
}
const Sl = {
  __proto__: null,
  [Symbol.iterator]() {
    return gs(this, Symbol.iterator, Ce);
  },
  concat(...e) {
    return Kt(this).concat(
      ...e.map((t) => G(t) ? Kt(t) : t)
    );
  },
  entries() {
    return gs(this, "entries", (e) => (e[1] = Ce(e[1]), e));
  },
  every(e, t) {
    return at(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return at(this, "filter", e, t, (n) => n.map(Ce), arguments);
  },
  find(e, t) {
    return at(this, "find", e, t, Ce, arguments);
  },
  findIndex(e, t) {
    return at(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return at(this, "findLast", e, t, Ce, arguments);
  },
  findLastIndex(e, t) {
    return at(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return at(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return vs(this, "includes", e);
  },
  indexOf(...e) {
    return vs(this, "indexOf", e);
  },
  join(e) {
    return Kt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return vs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return at(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return on(this, "pop");
  },
  push(...e) {
    return on(this, "push", e);
  },
  reduce(e, ...t) {
    return go(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return go(this, "reduceRight", e, t);
  },
  shift() {
    return on(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return at(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return on(this, "splice", e);
  },
  toReversed() {
    return Kt(this).toReversed();
  },
  toSorted(e) {
    return Kt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Kt(this).toSpliced(...e);
  },
  unshift(...e) {
    return on(this, "unshift", e);
  },
  values() {
    return gs(this, "values", Ce);
  }
};
function gs(e, t, n) {
  const s = es(e), o = s[t]();
  return s !== e && !Xe(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const Cl = Array.prototype;
function at(e, t, n, s, o, r) {
  const l = es(e), i = l !== e && !Xe(e), a = l[t];
  if (a !== Cl[t]) {
    const p = a.apply(e, r);
    return i ? Ce(p) : p;
  }
  let d = n;
  l !== e && (i ? d = function(p, _) {
    return n.call(this, Ce(p), _, e);
  } : n.length > 2 && (d = function(p, _) {
    return n.call(this, p, _, e);
  }));
  const u = a.call(l, d, s);
  return i && o ? o(u) : u;
}
function go(e, t, n, s) {
  const o = es(e);
  let r = n;
  return o !== e && (Xe(e) ? n.length > 3 && (r = function(l, i, a) {
    return n.call(this, l, i, a, e);
  }) : r = function(l, i, a) {
    return n.call(this, l, Ce(i), a, e);
  }), o[t](r, ...s);
}
function vs(e, t, n) {
  const s = te(e);
  Me(s, "iterate", gn);
  const o = s[t](...n);
  return (o === -1 || o === !1) && Ys(n[0]) ? (n[0] = te(n[0]), s[t](...n)) : o;
}
function on(e, t, n = []) {
  kt(), Ks();
  const s = te(e)[t].apply(e, n);
  return Ws(), Mt(), s;
}
const kl = /* @__PURE__ */ js("__proto__,__v_isRef,__isVue"), gr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(At)
);
function Ml(e) {
  At(e) || (e = String(e));
  const t = te(this);
  return Me(t, "has", e), t.hasOwnProperty(e);
}
class vr {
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
      return s === (o ? r ? Ll : wr : r ? br : _r).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = G(t);
    if (!o) {
      let a;
      if (l && (a = Sl[n]))
        return a;
      if (n === "hasOwnProperty")
        return Ml;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Oe(t) ? t : s
    );
    if ((At(n) ? gr.has(n) : kl(n)) || (o || Me(t, "get", n), r))
      return i;
    if (Oe(i)) {
      const a = l && qs(n) ? i : i.value;
      return o && _e(a) ? Is(a) : a;
    }
    return _e(i) ? o ? Is(i) : xr(i) : i;
  }
}
class yr extends vr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let r = t[n];
    if (!this._isShallow) {
      const a = Et(r);
      if (!Xe(s) && !Et(s) && (r = te(r), s = te(s)), !G(t) && Oe(r) && !Oe(s))
        return a || (r.value = s), !0;
    }
    const l = G(t) && qs(n) ? Number(n) < t.length : oe(t, n), i = Reflect.set(
      t,
      n,
      s,
      Oe(t) ? t : o
    );
    return t === te(o) && (l ? St(s, r) && ut(t, "set", n, s) : ut(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = oe(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && ut(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!At(n) || !gr.has(n)) && Me(t, "has", n), s;
  }
  ownKeys(t) {
    return Me(
      t,
      "iterate",
      G(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class El extends vr {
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
const Il = /* @__PURE__ */ new yr(), Tl = /* @__PURE__ */ new El(), Al = /* @__PURE__ */ new yr(!0);
const Es = (e) => e, In = (e) => Reflect.getPrototypeOf(e);
function Ol(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = te(o), l = Gt(r), i = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, d = o[e](...s), u = n ? Es : t ? Vn : Ce;
    return !t && Me(
      r,
      "iterate",
      a ? Ms : Pt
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
function Tn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function $l(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, l = te(r), i = te(o);
      e || (St(o, i) && Me(l, "get", o), Me(l, "get", i));
      const { has: a } = In(l), d = t ? Es : e ? Vn : Ce;
      if (a.call(l, o))
        return d(r.get(o));
      if (a.call(l, i))
        return d(r.get(i));
      r !== l && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && Me(te(o), "iterate", Pt), o.size;
    },
    has(o) {
      const r = this.__v_raw, l = te(r), i = te(o);
      return e || (St(o, i) && Me(l, "has", o), Me(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, a = te(i), d = t ? Es : e ? Vn : Ce;
      return !e && Me(a, "iterate", Pt), i.forEach((u, p) => o.call(r, d(u), d(p), l));
    }
  };
  return rt(
    n,
    e ? {
      add: Tn("add"),
      set: Tn("set"),
      delete: Tn("delete"),
      clear: Tn("clear")
    } : {
      add(o) {
        !t && !Xe(o) && !Et(o) && (o = te(o));
        const r = te(this);
        return In(r).has.call(r, o) || (r.add(o), ut(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !Xe(r) && !Et(r) && (r = te(r));
        const l = te(this), { has: i, get: a } = In(l);
        let d = i.call(l, o);
        d || (o = te(o), d = i.call(l, o));
        const u = a.call(l, o);
        return l.set(o, r), d ? St(r, u) && ut(l, "set", o, r) : ut(l, "add", o, r), this;
      },
      delete(o) {
        const r = te(this), { has: l, get: i } = In(r);
        let a = l.call(r, o);
        a || (o = te(o), a = l.call(r, o)), i && i.call(r, o);
        const d = r.delete(o);
        return a && ut(r, "delete", o, void 0), d;
      },
      clear() {
        const o = te(this), r = o.size !== 0, l = o.clear();
        return r && ut(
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
    n[o] = Ol(o, e, t);
  }), n;
}
function Js(e, t) {
  const n = $l(e, t);
  return (s, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    oe(n, o) && o in s ? n : s,
    o,
    r
  );
}
const Rl = {
  get: /* @__PURE__ */ Js(!1, !1)
}, Fl = {
  get: /* @__PURE__ */ Js(!1, !0)
}, Nl = {
  get: /* @__PURE__ */ Js(!0, !1)
};
const _r = /* @__PURE__ */ new WeakMap(), br = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap(), Ll = /* @__PURE__ */ new WeakMap();
function Dl(e) {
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
function Bl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Dl(ul(e));
}
function xr(e) {
  return Et(e) ? e : Gs(
    e,
    !1,
    Il,
    Rl,
    _r
  );
}
function Pl(e) {
  return Gs(
    e,
    !1,
    Al,
    Fl,
    br
  );
}
function Is(e) {
  return Gs(
    e,
    !0,
    Tl,
    Nl,
    wr
  );
}
function Gs(e, t, n, s, o) {
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Bl(e);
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
  return Et(e) ? Yt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Et(e) {
  return !!(e && e.__v_isReadonly);
}
function Xe(e) {
  return !!(e && e.__v_isShallow);
}
function Ys(e) {
  return e ? !!e.__v_raw : !1;
}
function te(e) {
  const t = e && e.__v_raw;
  return t ? te(t) : e;
}
function jl(e) {
  return !oe(e, "__v_skip") && Object.isExtensible(e) && or(e, "__v_skip", !0), e;
}
const Ce = (e) => _e(e) ? xr(e) : e, Vn = (e) => _e(e) ? Is(e) : e;
function Oe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function X(e) {
  return Vl(e, !1);
}
function Vl(e, t) {
  return Oe(e) ? e : new ql(e, t);
}
class ql {
  constructor(t, n) {
    this.dep = new zs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : te(t), this._value = n ? t : Ce(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Xe(t) || Et(t);
    t = s ? t : te(t), St(t, n) && (this._rawValue = t, this._value = s ? t : Ce(t), this.dep.trigger());
  }
}
function Hl(e) {
  return Oe(e) ? e.value : e;
}
const Ul = {
  get: (e, t, n) => t === "__v_raw" ? e : Hl(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Oe(o) && !Oe(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Sr(e) {
  return Yt(e) ? e : new Proxy(e, Ul);
}
class Kl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new zs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = mn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ie !== this)
      return ur(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return hr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Wl(e, t, n = !1) {
  let s, o;
  return re(e) ? s = e : (s = e.get, o = e.set), new Kl(s, o, n);
}
const An = {}, qn = /* @__PURE__ */ new WeakMap();
let Lt;
function Xl(e, t = !1, n = Lt) {
  if (n) {
    let s = qn.get(n);
    s || qn.set(n, s = []), s.push(e);
  }
}
function zl(e, t, n = ue) {
  const { immediate: s, deep: o, once: r, scheduler: l, augmentJob: i, call: a } = n, d = (N) => o ? N : Xe(N) || o === !1 || o === 0 ? ft(N, 1) : ft(N);
  let u, p, _, x, L = !1, R = !1;
  if (Oe(e) ? (p = () => e.value, L = Xe(e)) : Yt(e) ? (p = () => d(e), L = !0) : G(e) ? (R = !0, L = e.some((N) => Yt(N) || Xe(N)), p = () => e.map((N) => {
    if (Oe(N))
      return N.value;
    if (Yt(N))
      return d(N);
    if (re(N))
      return a ? a(N, 2) : N();
  })) : re(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (_) {
      kt();
      try {
        _();
      } finally {
        Mt();
      }
    }
    const N = Lt;
    Lt = u;
    try {
      return a ? a(e, 3, [x]) : e(x);
    } finally {
      Lt = N;
    }
  } : p = Bt, t && o) {
    const N = p, K = o === !0 ? 1 / 0 : o;
    p = () => ft(N(), K);
  }
  const W = bl(), B = () => {
    u.stop(), W && W.active && Qo(W.effects, u);
  };
  if (r && t) {
    const N = t;
    t = (...K) => {
      N(...K), B();
    };
  }
  let V = R ? new Array(e.length).fill(An) : An;
  const H = (N) => {
    if (!(!(u.flags & 1) || !u.dirty && !N))
      if (t) {
        const K = u.run();
        if (o || L || (R ? K.some((Y, ve) => St(Y, V[ve])) : St(K, V))) {
          _ && _();
          const Y = Lt;
          Lt = u;
          try {
            const ve = [
              K,
              // pass undefined as the old value when it's changed for the first time
              V === An ? void 0 : R && V[0] === An ? [] : V,
              x
            ];
            V = K, a ? a(t, 3, ve) : (
              // @ts-expect-error
              t(...ve)
            );
          } finally {
            Lt = Y;
          }
        }
      } else
        u.run();
  };
  return i && i(H), u = new ar(p), u.scheduler = l ? () => l(H, !1) : H, x = (N) => Xl(N, !1, u), _ = u.onStop = () => {
    const N = qn.get(u);
    if (N) {
      if (a)
        a(N, 4);
      else
        for (const K of N) K();
      qn.delete(u);
    }
  }, t ? s ? H(!0) : V = u.run() : l ? l(H.bind(null, !0), !0) : u.run(), B.pause = u.pause.bind(u), B.resume = u.resume.bind(u), B.stop = B, B;
}
function ft(e, t = 1 / 0, n) {
  if (t <= 0 || !_e(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Oe(e))
    ft(e.value, t, n);
  else if (G(e))
    for (let s = 0; s < e.length; s++)
      ft(e[s], t, n);
  else if (Zo(e) || Gt(e))
    e.forEach((s) => {
      ft(s, t, n);
    });
  else if (nr(e)) {
    for (const s in e)
      ft(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && ft(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Sn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    ts(o, t, n);
  }
}
function ht(e, t, n, s) {
  if (re(e)) {
    const o = Sn(e, t, n, s);
    return o && er(o) && o.catch((r) => {
      ts(r, t, n);
    }), o;
  }
  if (G(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(ht(e[r], t, n, s));
    return o;
  }
}
function ts(e, t, n, s = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || ue;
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
      kt(), Sn(r, null, 10, [
        e,
        a,
        d
      ]), Mt();
      return;
    }
  }
  Jl(e, n, o, s, l);
}
function Jl(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Ae = [];
let nt = -1;
const Qt = [];
let wt = null, Xt = 0;
const Cr = /* @__PURE__ */ Promise.resolve();
let Hn = null;
function Dt(e) {
  const t = Hn || Cr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Gl(e) {
  let t = nt + 1, n = Ae.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Ae[s], r = vn(o);
    r < e || r === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Qs(e) {
  if (!(e.flags & 1)) {
    const t = vn(e), n = Ae[Ae.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= vn(n) ? Ae.push(e) : Ae.splice(Gl(t), 0, e), e.flags |= 1, kr();
  }
}
function kr() {
  Hn || (Hn = Cr.then(Er));
}
function Yl(e) {
  G(e) ? Qt.push(...e) : wt && e.id === -1 ? wt.splice(Xt + 1, 0, e) : e.flags & 1 || (Qt.push(e), e.flags |= 1), kr();
}
function vo(e, t, n = nt + 1) {
  for (; n < Ae.length; n++) {
    const s = Ae[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Ae.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Mr(e) {
  if (Qt.length) {
    const t = [...new Set(Qt)].sort(
      (n, s) => vn(n) - vn(s)
    );
    if (Qt.length = 0, wt) {
      wt.push(...t);
      return;
    }
    for (wt = t, Xt = 0; Xt < wt.length; Xt++) {
      const n = wt[Xt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    wt = null, Xt = 0;
  }
}
const vn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Er(e) {
  try {
    for (nt = 0; nt < Ae.length; nt++) {
      const t = Ae[nt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Sn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; nt < Ae.length; nt++) {
      const t = Ae[nt];
      t && (t.flags &= -2);
    }
    nt = -1, Ae.length = 0, Mr(), Hn = null, (Ae.length || Qt.length) && Er();
  }
}
let We = null, Ir = null;
function Un(e) {
  const t = We;
  return We = e, Ir = e && e.type.__scopeId || null, t;
}
function Ql(e, t = We, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && So(-1);
    const r = Un(t);
    let l;
    try {
      l = e(...o);
    } finally {
      Un(r), s._d && So(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function On(e, t) {
  if (We === null)
    return e;
  const n = os(We), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, l, i, a = ue] = t[o];
    r && (re(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && ft(l), s.push({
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
function Ft(e, t, n, s) {
  const o = e.dirs, r = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    r && (i.oldValue = r[l].value);
    let a = i.dir[s];
    a && (kt(), ht(a, n, 8, [
      e.el,
      i,
      e,
      t
    ]), Mt());
  }
}
const Zl = Symbol("_vte"), ei = (e) => e.__isTeleport, ti = Symbol("_leaveCb");
function Zs(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Zs(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function ni(e, t) {
  return re(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    rt({ name: e.name }, t, { setup: e })
  ) : e;
}
function si(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Kn = /* @__PURE__ */ new WeakMap();
function fn(e, t, n, s, o = !1) {
  if (G(e)) {
    e.forEach(
      (L, R) => fn(
        L,
        t && (G(t) ? t[R] : t),
        n,
        s,
        o
      )
    );
    return;
  }
  if (dn(s) && !o) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && fn(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? os(s.component) : s.el, l = o ? null : r, { i, r: a } = e, d = t && t.r, u = i.refs === ue ? i.refs = {} : i.refs, p = i.setupState, _ = te(p), x = p === ue ? Yo : (L) => oe(_, L);
  if (d != null && d !== a) {
    if (yo(t), we(d))
      u[d] = null, x(d) && (p[d] = null);
    else if (Oe(d)) {
      d.value = null;
      const L = t;
      L.k && (u[L.k] = null);
    }
  }
  if (re(a))
    Sn(a, i, 12, [l, u]);
  else {
    const L = we(a), R = Oe(a);
    if (L || R) {
      const W = () => {
        if (e.f) {
          const B = L ? x(a) ? p[a] : u[a] : a.value;
          if (o)
            G(B) && Qo(B, r);
          else if (G(B))
            B.includes(r) || B.push(r);
          else if (L)
            u[a] = [r], x(a) && (p[a] = u[a]);
          else {
            const V = [r];
            a.value = V, e.k && (u[e.k] = V);
          }
        } else L ? (u[a] = l, x(a) && (p[a] = l)) : R && (a.value = l, e.k && (u[e.k] = l));
      };
      if (l) {
        const B = () => {
          W(), Kn.delete(e);
        };
        B.id = -1, Kn.set(e, B), Pe(B, n);
      } else
        yo(e), W();
    }
  }
}
function yo(e) {
  const t = Kn.get(e);
  t && (t.flags |= 8, Kn.delete(e));
}
Zn().requestIdleCallback;
Zn().cancelIdleCallback;
const dn = (e) => !!e.type.__asyncLoader, oi = (e) => e.type.__isKeepAlive;
function ri(e, t, n = Tt, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      kt();
      const i = so(n), a = ht(t, n, e, l);
      return i(), Mt(), a;
    });
    return s ? o.unshift(r) : o.push(r), r;
  }
}
const Tr = (e) => (t, n = Tt) => {
  (!_n || e === "sp") && ri(e, (...s) => t(...s), n);
}, li = Tr("m"), ii = Tr("um"), ai = Symbol.for("v-ndc");
function me(e, t, n, s) {
  let o;
  const r = n, l = G(e);
  if (l || we(e)) {
    const i = l && Yt(e);
    let a = !1, d = !1;
    i && (a = !Xe(e), d = Et(e), e = es(e)), o = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      o[u] = t(
        a ? d ? Vn(Ce(e[u])) : Ce(e[u]) : e[u],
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
const Ts = (e) => e ? Ur(e) ? os(e) : Ts(e.parent) : null, hn = (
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
    $parent: (e) => Ts(e.parent),
    $root: (e) => Ts(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Qs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Dt.bind(e.proxy)),
    $watch: (e) => Bt
  })
), ys = (e, t) => e !== ue && !e.__isScriptSetup && oe(e, t), ci = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: l, type: i, appContext: a } = e;
    let d;
    if (t[0] !== "$") {
      const x = l[t];
      if (x !== void 0)
        switch (x) {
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
        if (ys(s, t))
          return l[t] = 1, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && oe(d, t)
        )
          return l[t] = 3, r[t];
        if (n !== ue && oe(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const u = hn[t];
    let p, _;
    if (u)
      return t === "$attrs" && Me(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (p = i.__cssModules) && (p = p[t])
    )
      return p;
    if (n !== ue && oe(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      _ = a.config.globalProperties, oe(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: r } = e;
    return ys(o, t) ? (o[t] = n, !0) : oe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: r, type: l }
  }, i) {
    let a, d;
    return !!(n[i] || ys(t, i) || (a = r[0]) && oe(a, i) || oe(s, i) || oe(hn, i) || oe(o.config.globalProperties, i) || (d = l.__cssModules) && d[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : oe(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ar() {
  return {
    app: null,
    config: {
      isNativeTag: Yo,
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
let ui = 0;
function fi(e, t) {
  return function(s, o = null) {
    re(s) || (s = rt({}, s)), o != null && !_e(o) && (o = null);
    const r = Ar(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const d = r.app = {
      _uid: ui++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: Ji,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return l.has(u) || (u && re(u.install) ? (l.add(u), u.install(d, ...p)) : re(u) && (l.add(u), u(d, ...p))), d;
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
          const x = d._ceVNode || ot(s, o);
          return x.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(x, u, _), a = !0, d._container = u, u.__vue_app__ = d, os(x.component);
        }
      },
      onUnmount(u) {
        i.push(u);
      },
      unmount() {
        a && (ht(
          i,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(u, p) {
        return r.provides[u] = p, d;
      },
      runWithContext(u) {
        const p = Zt;
        Zt = d;
        try {
          return u();
        } finally {
          Zt = p;
        }
      }
    };
    return d;
  };
}
let Zt = null;
function di(e, t, n = !1) {
  const s = Hi();
  if (s || Zt) {
    let o = Zt ? Zt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && re(t) ? t.call(s && s.proxy) : t;
  }
}
const Or = {}, $r = () => Object.create(Or), Rr = (e) => Object.getPrototypeOf(e) === Or;
function hi(e, t, n, s = !1) {
  const o = {}, r = $r();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Fr(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  n ? e.props = s ? o : Pl(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function pi(e, t, n, s) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, i = te(o), [a] = e.propsOptions;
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
        if (ns(e.emitsOptions, _))
          continue;
        const x = t[_];
        if (a)
          if (oe(r, _))
            x !== r[_] && (r[_] = x, d = !0);
          else {
            const L = Ct(_);
            o[L] = As(
              a,
              i,
              L,
              x,
              e,
              !1
            );
          }
        else
          x !== r[_] && (r[_] = x, d = !0);
      }
    }
  } else {
    Fr(e, t, o, r) && (d = !0);
    let u;
    for (const p in i)
      (!t || // for camelCase
      !oe(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Ot(p)) === p || !oe(t, u))) && (a ? n && // for camelCase
      (n[p] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[p] = As(
        a,
        i,
        p,
        void 0,
        e,
        !0
      )) : delete o[p]);
    if (r !== i)
      for (const p in r)
        (!t || !oe(t, p)) && (delete r[p], d = !0);
  }
  d && ut(e.attrs, "set", "");
}
function Fr(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let a in t) {
      if (an(a))
        continue;
      const d = t[a];
      let u;
      o && oe(o, u = Ct(a)) ? !r || !r.includes(u) ? n[u] = d : (i || (i = {}))[u] = d : ns(e.emitsOptions, a) || (!(a in s) || d !== s[a]) && (s[a] = d, l = !0);
    }
  if (r) {
    const a = te(n), d = i || ue;
    for (let u = 0; u < r.length; u++) {
      const p = r[u];
      n[p] = As(
        o,
        a,
        p,
        d[p],
        e,
        !oe(d, p)
      );
    }
  }
  return l;
}
function As(e, t, n, s, o, r) {
  const l = e[n];
  if (l != null) {
    const i = oe(l, "default");
    if (i && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && re(a)) {
        const { propsDefaults: d } = o;
        if (n in d)
          s = d[n];
        else {
          const u = so(o);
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
    ] && (s === "" || s === Ot(n)) && (s = !0));
  }
  return s;
}
function mi(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return _e(e) && s.set(e, Jt), Jt;
  if (G(r))
    for (let d = 0; d < r.length; d++) {
      const u = Ct(r[d]);
      _o(u) && (l[u] = ue);
    }
  else if (r)
    for (const d in r) {
      const u = Ct(d);
      if (_o(u)) {
        const p = r[d], _ = l[u] = G(p) || re(p) ? { type: p } : rt({}, p), x = _.type;
        let L = !1, R = !0;
        if (G(x))
          for (let W = 0; W < x.length; ++W) {
            const B = x[W], V = re(B) && B.name;
            if (V === "Boolean") {
              L = !0;
              break;
            } else V === "String" && (R = !1);
          }
        else
          L = re(x) && x.name === "Boolean";
        _[
          0
          /* shouldCast */
        ] = L, _[
          1
          /* shouldCastTrue */
        ] = R, (L || oe(_, "default")) && i.push(u);
      }
    }
  const a = [l, i];
  return _e(e) && s.set(e, a), a;
}
function _o(e) {
  return e[0] !== "$" && !an(e);
}
const eo = (e) => e === "_" || e === "_ctx" || e === "$stable", to = (e) => G(e) ? e.map(st) : [st(e)], gi = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ql((...o) => to(t(...o)), n);
  return s._c = !1, s;
}, Nr = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (eo(o)) continue;
    const r = e[o];
    if (re(r))
      t[o] = gi(o, r, s);
    else if (r != null) {
      const l = to(r);
      t[o] = () => l;
    }
  }
}, Lr = (e, t) => {
  const n = to(t);
  e.slots.default = () => n;
}, Dr = (e, t, n) => {
  for (const s in t)
    (n || !eo(s)) && (e[s] = t[s]);
}, vi = (e, t, n) => {
  const s = e.slots = $r();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Dr(s, t, n), n && or(s, "_", o, !0)) : Nr(t, s);
  } else t && Lr(e, t);
}, yi = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, l = ue;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : Dr(o, t, n) : (r = !t.$stable, Nr(t, o)), l = t;
  } else t && (Lr(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !eo(i) && l[i] == null && delete o[i];
}, Pe = Fi;
function _i(e) {
  return bi(e);
}
function bi(e, t) {
  const n = Zn();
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
    setScopeId: x = Bt,
    insertStaticContent: L
  } = e, R = (c, f, y, C = null, w = null, b = null, $ = void 0, T = null, E = !!f.dynamicChildren) => {
    if (c === f)
      return;
    c && !rn(c, f) && (C = Ee(c), Be(c, w, b, !0), c = null), f.patchFlag === -2 && (E = !1, f.dynamicChildren = null);
    const { type: S, ref: P, shapeFlag: F } = f;
    switch (S) {
      case ss:
        W(c, f, y, C);
        break;
      case It:
        B(c, f, y, C);
        break;
      case Ln:
        c == null && V(f, y, C, $);
        break;
      case J:
        ze(
          c,
          f,
          y,
          C,
          w,
          b,
          $,
          T,
          E
        );
        break;
      default:
        F & 1 ? K(
          c,
          f,
          y,
          C,
          w,
          b,
          $,
          T,
          E
        ) : F & 6 ? jt(
          c,
          f,
          y,
          C,
          w,
          b,
          $,
          T,
          E
        ) : (F & 64 || F & 128) && S.process(
          c,
          f,
          y,
          C,
          w,
          b,
          $,
          T,
          E,
          vt
        );
    }
    P != null && w ? fn(P, c && c.ref, b, f || c, !f) : P == null && c && c.ref != null && fn(c.ref, null, b, c, !0);
  }, W = (c, f, y, C) => {
    if (c == null)
      s(
        f.el = i(f.children),
        y,
        C
      );
    else {
      const w = f.el = c.el;
      f.children !== c.children && d(w, f.children);
    }
  }, B = (c, f, y, C) => {
    c == null ? s(
      f.el = a(f.children || ""),
      y,
      C
    ) : f.el = c.el;
  }, V = (c, f, y, C) => {
    [c.el, c.anchor] = L(
      c.children,
      f,
      y,
      C,
      c.el,
      c.anchor
    );
  }, H = ({ el: c, anchor: f }, y, C) => {
    let w;
    for (; c && c !== f; )
      w = _(c), s(c, y, C), c = w;
    s(f, y, C);
  }, N = ({ el: c, anchor: f }) => {
    let y;
    for (; c && c !== f; )
      y = _(c), o(c), c = y;
    o(f);
  }, K = (c, f, y, C, w, b, $, T, E) => {
    if (f.type === "svg" ? $ = "svg" : f.type === "math" && ($ = "mathml"), c == null)
      Y(
        f,
        y,
        C,
        w,
        b,
        $,
        T,
        E
      );
    else {
      const S = c.el && c.el._isVueCE ? c.el : null;
      try {
        S && S._beginPatch(), pe(
          c,
          f,
          w,
          b,
          $,
          T,
          E
        );
      } finally {
        S && S._endPatch();
      }
    }
  }, Y = (c, f, y, C, w, b, $, T) => {
    let E, S;
    const { props: P, shapeFlag: F, transition: D, dirs: U } = c;
    if (E = c.el = l(
      c.type,
      b,
      P && P.is,
      P
    ), F & 8 ? u(E, c.children) : F & 16 && fe(
      c.children,
      E,
      null,
      C,
      w,
      _s(c, b),
      $,
      T
    ), U && Ft(c, null, C, "created"), ve(E, c, c.scopeId, $, C), P) {
      for (const ne in P)
        ne !== "value" && !an(ne) && r(E, ne, null, P[ne], b, C);
      "value" in P && r(E, "value", null, P.value, b), (S = P.onVnodeBeforeMount) && tt(S, C, c);
    }
    U && Ft(c, null, C, "beforeMount");
    const z = wi(w, D);
    z && D.beforeEnter(E), s(E, f, y), ((S = P && P.onVnodeMounted) || z || U) && Pe(() => {
      S && tt(S, C, c), z && D.enter(E), U && Ft(c, null, C, "mounted");
    }, w);
  }, ve = (c, f, y, C, w) => {
    if (y && x(c, y), C)
      for (let b = 0; b < C.length; b++)
        x(c, C[b]);
    if (w) {
      let b = w.subTree;
      if (f === b || jr(b.type) && (b.ssContent === f || b.ssFallback === f)) {
        const $ = w.vnode;
        ve(
          c,
          $,
          $.scopeId,
          $.slotScopeIds,
          w.parent
        );
      }
    }
  }, fe = (c, f, y, C, w, b, $, T, E = 0) => {
    for (let S = E; S < c.length; S++) {
      const P = c[S] = T ? xt(c[S]) : st(c[S]);
      R(
        null,
        P,
        f,
        y,
        C,
        w,
        b,
        $,
        T
      );
    }
  }, pe = (c, f, y, C, w, b, $) => {
    const T = f.el = c.el;
    let { patchFlag: E, dynamicChildren: S, dirs: P } = f;
    E |= c.patchFlag & 16;
    const F = c.props || ue, D = f.props || ue;
    let U;
    if (y && Nt(y, !1), (U = D.onVnodeBeforeUpdate) && tt(U, y, f, c), P && Ft(f, c, y, "beforeUpdate"), y && Nt(y, !0), (F.innerHTML && D.innerHTML == null || F.textContent && D.textContent == null) && u(T, ""), S ? ye(
      c.dynamicChildren,
      S,
      T,
      y,
      C,
      _s(f, w),
      b
    ) : $ || gt(
      c,
      f,
      T,
      null,
      y,
      C,
      _s(f, w),
      b,
      !1
    ), E > 0) {
      if (E & 16)
        Ve(T, F, D, y, w);
      else if (E & 2 && F.class !== D.class && r(T, "class", null, D.class, w), E & 4 && r(T, "style", F.style, D.style, w), E & 8) {
        const z = f.dynamicProps;
        for (let ne = 0; ne < z.length; ne++) {
          const Q = z[ne], Se = F[Q], ge = D[Q];
          (ge !== Se || Q === "value") && r(T, Q, Se, ge, w, y);
        }
      }
      E & 1 && c.children !== f.children && u(T, f.children);
    } else !$ && S == null && Ve(T, F, D, y, w);
    ((U = D.onVnodeUpdated) || P) && Pe(() => {
      U && tt(U, y, f, c), P && Ft(f, c, y, "updated");
    }, C);
  }, ye = (c, f, y, C, w, b, $) => {
    for (let T = 0; T < f.length; T++) {
      const E = c[T], S = f[T], P = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        E.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (E.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !rn(E, S) || // - In the case of a component, it could contain anything.
        E.shapeFlag & 198) ? p(E.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      R(
        E,
        S,
        P,
        null,
        C,
        w,
        b,
        $,
        !0
      );
    }
  }, Ve = (c, f, y, C, w) => {
    if (f !== y) {
      if (f !== ue)
        for (const b in f)
          !an(b) && !(b in y) && r(
            c,
            b,
            f[b],
            null,
            w,
            C
          );
      for (const b in y) {
        if (an(b)) continue;
        const $ = y[b], T = f[b];
        $ !== T && b !== "value" && r(c, b, T, $, w, C);
      }
      "value" in y && r(c, "value", f.value, y.value, w);
    }
  }, ze = (c, f, y, C, w, b, $, T, E) => {
    const S = f.el = c ? c.el : i(""), P = f.anchor = c ? c.anchor : i("");
    let { patchFlag: F, dynamicChildren: D, slotScopeIds: U } = f;
    U && (T = T ? T.concat(U) : U), c == null ? (s(S, y, C), s(P, y, C), fe(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      f.children || [],
      y,
      P,
      w,
      b,
      $,
      T,
      E
    )) : F > 0 && F & 64 && D && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (ye(
      c.dynamicChildren,
      D,
      y,
      w,
      b,
      $,
      T
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (f.key != null || w && f === w.subTree) && Br(
      c,
      f,
      !0
      /* shallow */
    )) : gt(
      c,
      f,
      y,
      P,
      w,
      b,
      $,
      T,
      E
    );
  }, jt = (c, f, y, C, w, b, $, T, E) => {
    f.slotScopeIds = T, c == null ? f.shapeFlag & 512 ? w.ctx.activate(
      f,
      y,
      C,
      $,
      E
    ) : lt(
      f,
      y,
      C,
      w,
      b,
      $,
      E
    ) : xe(c, f, E);
  }, lt = (c, f, y, C, w, b, $) => {
    const T = c.component = qi(
      c,
      C,
      w
    );
    if (oi(c) && (T.ctx.renderer = vt), Ui(T, !1, $), T.asyncDep) {
      if (w && w.registerDep(T, pt, $), !c.el) {
        const E = T.subTree = ot(It);
        B(null, E, f, y), c.placeholder = E.el;
      }
    } else
      pt(
        T,
        c,
        f,
        y,
        w,
        b,
        $
      );
  }, xe = (c, f, y) => {
    const C = f.component = c.component;
    if ($i(c, f, y))
      if (C.asyncDep && !C.asyncResolved) {
        mt(C, f, y);
        return;
      } else
        C.next = f, C.update();
    else
      f.el = c.el, C.vnode = f;
  }, pt = (c, f, y, C, w, b, $) => {
    const T = () => {
      if (c.isMounted) {
        let { next: F, bu: D, u: U, parent: z, vnode: ne } = c;
        {
          const Ne = Pr(c);
          if (Ne) {
            F && (F.el = ne.el, mt(c, F, $)), Ne.asyncDep.then(() => {
              c.isUnmounted || T();
            });
            return;
          }
        }
        let Q = F, Se;
        Nt(c, !1), F ? (F.el = ne.el, mt(c, F, $)) : F = ne, D && Nn(D), (Se = F.props && F.props.onVnodeBeforeUpdate) && tt(Se, z, F, ne), Nt(c, !0);
        const ge = wo(c), Fe = c.subTree;
        c.subTree = ge, R(
          Fe,
          ge,
          // parent may have changed if it's in a teleport
          p(Fe.el),
          // anchor may have changed if it's in a fragment
          Ee(Fe),
          c,
          w,
          b
        ), F.el = ge.el, Q === null && Ri(c, ge.el), U && Pe(U, w), (Se = F.props && F.props.onVnodeUpdated) && Pe(
          () => tt(Se, z, F, ne),
          w
        );
      } else {
        let F;
        const { el: D, props: U } = f, { bm: z, m: ne, parent: Q, root: Se, type: ge } = c, Fe = dn(f);
        Nt(c, !1), z && Nn(z), !Fe && (F = U && U.onVnodeBeforeMount) && tt(F, Q, f), Nt(c, !0);
        {
          Se.ce && // @ts-expect-error _def is private
          Se.ce._def.shadowRoot !== !1 && Se.ce._injectChildStyle(ge);
          const Ne = c.subTree = wo(c);
          R(
            null,
            Ne,
            y,
            C,
            c,
            w,
            b
          ), f.el = Ne.el;
        }
        if (ne && Pe(ne, w), !Fe && (F = U && U.onVnodeMounted)) {
          const Ne = f;
          Pe(
            () => tt(F, Q, Ne),
            w
          );
        }
        (f.shapeFlag & 256 || Q && dn(Q.vnode) && Q.vnode.shapeFlag & 256) && c.a && Pe(c.a, w), c.isMounted = !0, f = y = C = null;
      }
    };
    c.scope.on();
    const E = c.effect = new ar(T);
    c.scope.off();
    const S = c.update = E.run.bind(E), P = c.job = E.runIfDirty.bind(E);
    P.i = c, P.id = c.uid, E.scheduler = () => Qs(P), Nt(c, !0), S();
  }, mt = (c, f, y) => {
    f.component = c;
    const C = c.vnode.props;
    c.vnode = f, c.next = null, pi(c, f.props, C, y), yi(c, f.children, y), kt(), vo(c), Mt();
  }, gt = (c, f, y, C, w, b, $, T, E = !1) => {
    const S = c && c.children, P = c ? c.shapeFlag : 0, F = f.children, { patchFlag: D, shapeFlag: U } = f;
    if (D > 0) {
      if (D & 128) {
        qt(
          S,
          F,
          y,
          C,
          w,
          b,
          $,
          T,
          E
        );
        return;
      } else if (D & 256) {
        Vt(
          S,
          F,
          y,
          C,
          w,
          b,
          $,
          T,
          E
        );
        return;
      }
    }
    U & 8 ? (P & 16 && $t(S, w, b), F !== S && u(y, F)) : P & 16 ? U & 16 ? qt(
      S,
      F,
      y,
      C,
      w,
      b,
      $,
      T,
      E
    ) : $t(S, w, b, !0) : (P & 8 && u(y, ""), U & 16 && fe(
      F,
      y,
      C,
      w,
      b,
      $,
      T,
      E
    ));
  }, Vt = (c, f, y, C, w, b, $, T, E) => {
    c = c || Jt, f = f || Jt;
    const S = c.length, P = f.length, F = Math.min(S, P);
    let D;
    for (D = 0; D < F; D++) {
      const U = f[D] = E ? xt(f[D]) : st(f[D]);
      R(
        c[D],
        U,
        y,
        null,
        w,
        b,
        $,
        T,
        E
      );
    }
    S > P ? $t(
      c,
      w,
      b,
      !0,
      !1,
      F
    ) : fe(
      f,
      y,
      C,
      w,
      b,
      $,
      T,
      E,
      F
    );
  }, qt = (c, f, y, C, w, b, $, T, E) => {
    let S = 0;
    const P = f.length;
    let F = c.length - 1, D = P - 1;
    for (; S <= F && S <= D; ) {
      const U = c[S], z = f[S] = E ? xt(f[S]) : st(f[S]);
      if (rn(U, z))
        R(
          U,
          z,
          y,
          null,
          w,
          b,
          $,
          T,
          E
        );
      else
        break;
      S++;
    }
    for (; S <= F && S <= D; ) {
      const U = c[F], z = f[D] = E ? xt(f[D]) : st(f[D]);
      if (rn(U, z))
        R(
          U,
          z,
          y,
          null,
          w,
          b,
          $,
          T,
          E
        );
      else
        break;
      F--, D--;
    }
    if (S > F) {
      if (S <= D) {
        const U = D + 1, z = U < P ? f[U].el : C;
        for (; S <= D; )
          R(
            null,
            f[S] = E ? xt(f[S]) : st(f[S]),
            y,
            z,
            w,
            b,
            $,
            T,
            E
          ), S++;
      }
    } else if (S > D)
      for (; S <= F; )
        Be(c[S], w, b, !0), S++;
    else {
      const U = S, z = S, ne = /* @__PURE__ */ new Map();
      for (S = z; S <= D; S++) {
        const Ie = f[S] = E ? xt(f[S]) : st(f[S]);
        Ie.key != null && ne.set(Ie.key, S);
      }
      let Q, Se = 0;
      const ge = D - z + 1;
      let Fe = !1, Ne = 0;
      const yt = new Array(ge);
      for (S = 0; S < ge; S++) yt[S] = 0;
      for (S = U; S <= F; S++) {
        const Ie = c[S];
        if (Se >= ge) {
          Be(Ie, w, b, !0);
          continue;
        }
        let qe;
        if (Ie.key != null)
          qe = ne.get(Ie.key);
        else
          for (Q = z; Q <= D; Q++)
            if (yt[Q - z] === 0 && rn(Ie, f[Q])) {
              qe = Q;
              break;
            }
        qe === void 0 ? Be(Ie, w, b, !0) : (yt[qe - z] = S + 1, qe >= Ne ? Ne = qe : Fe = !0, R(
          Ie,
          f[qe],
          y,
          null,
          w,
          b,
          $,
          T,
          E
        ), Se++);
      }
      const Cn = Fe ? xi(yt) : Jt;
      for (Q = Cn.length - 1, S = ge - 1; S >= 0; S--) {
        const Ie = z + S, qe = f[Ie], tn = f[Ie + 1], _t = Ie + 1 < P ? (
          // #13559, fallback to el placeholder for unresolved async component
          tn.el || tn.placeholder
        ) : C;
        yt[S] === 0 ? R(
          null,
          qe,
          y,
          _t,
          w,
          b,
          $,
          T,
          E
        ) : Fe && (Q < 0 || S !== Cn[Q] ? et(qe, y, _t, 2) : Q--);
      }
    }
  }, et = (c, f, y, C, w = null) => {
    const { el: b, type: $, transition: T, children: E, shapeFlag: S } = c;
    if (S & 6) {
      et(c.component.subTree, f, y, C);
      return;
    }
    if (S & 128) {
      c.suspense.move(f, y, C);
      return;
    }
    if (S & 64) {
      $.move(c, f, y, vt);
      return;
    }
    if ($ === J) {
      s(b, f, y);
      for (let F = 0; F < E.length; F++)
        et(E[F], f, y, C);
      s(c.anchor, f, y);
      return;
    }
    if ($ === Ln) {
      H(c, f, y);
      return;
    }
    if (C !== 2 && S & 1 && T)
      if (C === 0)
        T.beforeEnter(b), s(b, f, y), Pe(() => T.enter(b), w);
      else {
        const { leave: F, delayLeave: D, afterLeave: U } = T, z = () => {
          c.ctx.isUnmounted ? o(b) : s(b, f, y);
        }, ne = () => {
          b._isLeaving && b[ti](
            !0
            /* cancelled */
          ), F(b, () => {
            z(), U && U();
          });
        };
        D ? D(b, z, ne) : ne();
      }
    else
      s(b, f, y);
  }, Be = (c, f, y, C = !1, w = !1) => {
    const {
      type: b,
      props: $,
      ref: T,
      children: E,
      dynamicChildren: S,
      shapeFlag: P,
      patchFlag: F,
      dirs: D,
      cacheIndex: U
    } = c;
    if (F === -2 && (w = !1), T != null && (kt(), fn(T, null, y, c, !0), Mt()), U != null && (f.renderCache[U] = void 0), P & 256) {
      f.ctx.deactivate(c);
      return;
    }
    const z = P & 1 && D, ne = !dn(c);
    let Q;
    if (ne && (Q = $ && $.onVnodeBeforeUnmount) && tt(Q, f, c), P & 6)
      as(c.component, y, C);
    else {
      if (P & 128) {
        c.suspense.unmount(y, C);
        return;
      }
      z && Ft(c, null, f, "beforeUnmount"), P & 64 ? c.type.remove(
        c,
        f,
        y,
        vt,
        C
      ) : S && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !S.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== J || F > 0 && F & 64) ? $t(
        S,
        f,
        y,
        !1,
        !0
      ) : (b === J && F & 384 || !w && P & 16) && $t(E, f, y), C && $e(c);
    }
    (ne && (Q = $ && $.onVnodeUnmounted) || z) && Pe(() => {
      Q && tt(Q, f, c), z && Ft(c, null, f, "unmounted");
    }, y);
  }, $e = (c) => {
    const { type: f, el: y, anchor: C, transition: w } = c;
    if (f === J) {
      Ht(y, C);
      return;
    }
    if (f === Ln) {
      N(c);
      return;
    }
    const b = () => {
      o(y), w && !w.persisted && w.afterLeave && w.afterLeave();
    };
    if (c.shapeFlag & 1 && w && !w.persisted) {
      const { leave: $, delayLeave: T } = w, E = () => $(y, b);
      T ? T(c.el, b, E) : E();
    } else
      b();
  }, Ht = (c, f) => {
    let y;
    for (; c !== f; )
      y = _(c), o(c), c = y;
    o(f);
  }, as = (c, f, y) => {
    const { bum: C, scope: w, job: b, subTree: $, um: T, m: E, a: S } = c;
    bo(E), bo(S), C && Nn(C), w.stop(), b && (b.flags |= 8, Be($, c, f, y)), T && Pe(T, f), Pe(() => {
      c.isUnmounted = !0;
    }, f);
  }, $t = (c, f, y, C = !1, w = !1, b = 0) => {
    for (let $ = b; $ < c.length; $++)
      Be(c[$], f, y, C, w);
  }, Ee = (c) => {
    if (c.shapeFlag & 6)
      return Ee(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const f = _(c.anchor || c.el), y = f && f[Zl];
    return y ? _(y) : f;
  };
  let Re = !1;
  const Je = (c, f, y) => {
    c == null ? f._vnode && Be(f._vnode, null, null, !0) : R(
      f._vnode || null,
      c,
      f,
      null,
      null,
      null,
      y
    ), f._vnode = c, Re || (Re = !0, vo(), Mr(), Re = !1);
  }, vt = {
    p: R,
    um: Be,
    m: et,
    r: $e,
    mt: lt,
    mc: fe,
    pc: gt,
    pbc: ye,
    n: Ee,
    o: e
  };
  return {
    render: Je,
    hydrate: void 0,
    createApp: fi(Je)
  };
}
function _s({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Nt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function wi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Br(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (G(s) && G(o))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = xt(o[r]), i.el = l.el), !n && i.patchFlag !== -2 && Br(l, i)), i.type === ss && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === It && !i.el && (i.el = l.el);
    }
}
function xi(e) {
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
function Pr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Pr(t);
}
function bo(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Si = Symbol.for("v-scx"), Ci = () => di(Si);
function ki(e, t, n) {
  return Mi(e, t, n);
}
function Mi(e, t, n = ue) {
  const { immediate: s, deep: o, flush: r, once: l } = n, i = rt({}, n), a = t && s || !t && r !== "post";
  let d;
  if (_n) {
    if (r === "sync") {
      const x = Ci();
      d = x.__watcherHandles || (x.__watcherHandles = []);
    } else if (!a) {
      const x = () => {
      };
      return x.stop = Bt, x.resume = Bt, x.pause = Bt, x;
    }
  }
  const u = Tt;
  i.call = (x, L, R) => ht(x, u, L, R);
  let p = !1;
  r === "post" ? i.scheduler = (x) => {
    Pe(x, u && u.suspense);
  } : r !== "sync" && (p = !0, i.scheduler = (x, L) => {
    L ? x() : Qs(x);
  }), i.augmentJob = (x) => {
    t && (x.flags |= 4), p && (x.flags |= 2, u && (x.id = u.uid, x.i = u));
  };
  const _ = zl(e, t, i);
  return _n && (d ? d.push(_) : a && _()), _;
}
const Ei = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ct(t)}Modifiers`] || e[`${Ot(t)}Modifiers`];
function Ii(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || ue;
  let o = n;
  const r = t.startsWith("update:"), l = r && Ei(s, t.slice(7));
  l && (l.trim && (o = n.map((u) => we(u) ? u.trim() : u)), l.number && (o = n.map(Hs)));
  let i, a = s[i = hs(t)] || // also try camelCase event handler (#2249)
  s[i = hs(Ct(t))];
  !a && r && (a = s[i = hs(Ot(t))]), a && ht(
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
    e.emitted[i] = !0, ht(
      d,
      e,
      6,
      o
    );
  }
}
function Ti(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let l = {};
  return r ? (G(r) ? r.forEach((i) => l[i] = null) : rt(l, r), _e(e) && s.set(e, l), l) : (_e(e) && s.set(e, null), null);
}
function ns(e, t) {
  return !e || !Gn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), oe(e, t[0].toLowerCase() + t.slice(1)) || oe(e, Ot(t)) || oe(e, t));
}
function wo(e) {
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
    setupState: x,
    ctx: L,
    inheritAttrs: R
  } = e, W = Un(e);
  let B, V;
  try {
    if (n.shapeFlag & 4) {
      const N = o || s, K = N;
      B = st(
        d.call(
          K,
          N,
          u,
          p,
          x,
          _,
          L
        )
      ), V = i;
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
      ), V = t.props ? i : Ai(i);
    }
  } catch (N) {
    pn.length = 0, ts(N, e, 1), B = ot(It);
  }
  let H = B;
  if (V && R !== !1) {
    const N = Object.keys(V), { shapeFlag: K } = H;
    N.length && K & 7 && (r && N.some(Vs) && (V = Oi(
      V,
      r
    )), H = en(H, V, !1, !0));
  }
  return n.dirs && (H = en(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Zs(H, n.transition), B = H, Un(W), B;
}
const Ai = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Gn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Oi = (e, t) => {
  const n = {};
  for (const s in e)
    (!Vs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function $i(e, t, n) {
  const { props: s, children: o, component: r } = e, { props: l, children: i, patchFlag: a } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? xo(s, l, d) : !!l;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const _ = u[p];
        if (l[_] !== s[_] && !ns(d, _))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === l ? !1 : s ? l ? xo(s, l, d) : !0 : !!l;
  return !1;
}
function xo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    if (t[r] !== e[r] && !ns(n, r))
      return !0;
  }
  return !1;
}
function Ri({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const jr = (e) => e.__isSuspense;
function Fi(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : Yl(e);
}
const J = Symbol.for("v-fgt"), ss = Symbol.for("v-txt"), It = Symbol.for("v-cmt"), Ln = Symbol.for("v-stc"), pn = [];
let je = null;
function M(e = !1) {
  pn.push(je = e ? null : []);
}
function Ni() {
  pn.pop(), je = pn[pn.length - 1] || null;
}
let yn = 1;
function So(e, t = !1) {
  yn += e, e < 0 && je && t && (je.hasOnce = !0);
}
function Vr(e) {
  return e.dynamicChildren = yn > 0 ? je || Jt : null, Ni(), yn > 0 && je && je.push(e), e;
}
function I(e, t, n, s, o, r) {
  return Vr(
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
function Li(e, t, n, s, o) {
  return Vr(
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
function qr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function rn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Hr = ({ key: e }) => e ?? null, Dn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? we(e) || Oe(e) || re(e) ? { i: We, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, s = 0, o = null, r = e === J ? 0 : 1, l = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Hr(t),
    ref: t && Dn(t),
    scopeId: Ir,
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
    ctx: We
  };
  return i ? (no(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= we(n) ? 8 : 16), yn > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  je && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && je.push(a), a;
}
const ot = Di;
function Di(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === ai) && (e = It), qr(e)) {
    const i = en(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && no(i, n), yn > 0 && !r && je && (i.shapeFlag & 6 ? je[je.indexOf(e)] = i : je.push(i)), i.patchFlag = -2, i;
  }
  if (zi(e) && (e = e.__vccOpts), t) {
    t = Bi(t);
    let { class: i, style: a } = t;
    i && !we(i) && (t.class = Ke(i)), _e(a) && (Ys(a) && !G(a) && (a = rt({}, a)), t.style = Us(a));
  }
  const l = we(e) ? 1 : jr(e) ? 128 : ei(e) ? 64 : _e(e) ? 4 : re(e) ? 2 : 0;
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
function Bi(e) {
  return e ? Ys(e) || Rr(e) ? rt({}, e) : e : null;
}
function en(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: a } = e, d = t ? Pi(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Hr(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? G(r) ? r.concat(Dn(t)) : [r, Dn(t)] : Dn(t)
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
  return a && s && Zs(
    u,
    a.clone(u)
  ), u;
}
function be(e = " ", t = 0) {
  return ot(ss, null, e, t);
}
function Co(e, t) {
  const n = ot(Ln, null, e);
  return n.staticCount = t, n;
}
function Z(e = "", t = !1) {
  return t ? (M(), Li(It, null, e)) : ot(It, null, e);
}
function st(e) {
  return e == null || typeof e == "boolean" ? ot(It) : G(e) ? ot(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : qr(e) ? xt(e) : ot(ss, null, String(e));
}
function xt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : en(e);
}
function no(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (G(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), no(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Rr(t) ? t._ctx = We : o === 3 && We && (We.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else re(t) ? (t = { default: t, _ctx: We }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [be(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Pi(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Ke([t.class, s.class]));
      else if (o === "style")
        t.style = Us([t.style, s.style]);
      else if (Gn(o)) {
        const r = t[o], l = s[o];
        l && r !== l && !(G(r) && r.includes(l)) && (t[o] = r ? [].concat(r, l) : l);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function tt(e, t, n, s = null) {
  ht(e, t, 7, [
    n,
    s
  ]);
}
const ji = Ar();
let Vi = 0;
function qi(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || ji, r = {
    uid: Vi++,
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
    scope: new _l(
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
    propsOptions: mi(s, o),
    emitsOptions: Ti(s, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ue,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: ue,
    data: ue,
    props: ue,
    attrs: ue,
    slots: ue,
    refs: ue,
    setupState: ue,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Ii.bind(null, r), e.ce && e.ce(r), r;
}
let Tt = null;
const Hi = () => Tt || We;
let Wn, Os;
{
  const e = Zn(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (r) => {
      o.length > 1 ? o.forEach((l) => l(r)) : o[0](r);
    };
  };
  Wn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Tt = n
  ), Os = t(
    "__VUE_SSR_SETTERS__",
    (n) => _n = n
  );
}
const so = (e) => {
  const t = Tt;
  return Wn(e), e.scope.on(), () => {
    e.scope.off(), Wn(t);
  };
}, ko = () => {
  Tt && Tt.scope.off(), Wn(null);
};
function Ur(e) {
  return e.vnode.shapeFlag & 4;
}
let _n = !1;
function Ui(e, t = !1, n = !1) {
  t && Os(t);
  const { props: s, children: o } = e.vnode, r = Ur(e);
  hi(e, s, r, t), vi(e, o, n || t);
  const l = r ? Ki(e, t) : void 0;
  return t && Os(!1), l;
}
function Ki(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ci);
  const { setup: s } = n;
  if (s) {
    kt();
    const o = e.setupContext = s.length > 1 ? Xi(e) : null, r = so(e), l = Sn(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = er(l);
    if (Mt(), r(), (i || e.sp) && !dn(e) && si(e), i) {
      if (l.then(ko, ko), t)
        return l.then((a) => {
          Mo(e, a);
        }).catch((a) => {
          ts(a, e, 0);
        });
      e.asyncDep = l;
    } else
      Mo(e, l);
  } else
    Kr(e);
}
function Mo(e, t, n) {
  re(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = Sr(t)), Kr(e);
}
function Kr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Bt);
}
const Wi = {
  get(e, t) {
    return Me(e, "get", ""), e[t];
  }
};
function Xi(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Wi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function os(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Sr(jl(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in hn)
        return hn[n](e);
    },
    has(t, n) {
      return n in t || n in hn;
    }
  })) : e.proxy;
}
function zi(e) {
  return re(e) && "__vccOpts" in e;
}
const bt = (e, t) => Wl(e, t, _n), Ji = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let $s;
const Eo = typeof window < "u" && window.trustedTypes;
if (Eo)
  try {
    $s = /* @__PURE__ */ Eo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Wr = $s ? (e) => $s.createHTML(e) : (e) => e, Gi = "http://www.w3.org/2000/svg", Yi = "http://www.w3.org/1998/Math/MathML", ct = typeof document < "u" ? document : null, Io = ct && /* @__PURE__ */ ct.createElement("template"), Qi = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? ct.createElementNS(Gi, e) : t === "mathml" ? ct.createElementNS(Yi, e) : n ? ct.createElement(e, { is: n }) : ct.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => ct.createTextNode(e),
  createComment: (e) => ct.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ct.querySelector(e),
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
      Io.innerHTML = Wr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Io.content;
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
}, Zi = Symbol("_vtc");
function ea(e, t, n) {
  const s = e[Zi];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Xn = Symbol("_vod"), Xr = Symbol("_vsh"), ta = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Xn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ln(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), ln(e, !0), s.enter(e)) : s.leave(e, () => {
      ln(e, !1);
    }) : ln(e, t));
  },
  beforeUnmount(e, { value: t }) {
    ln(e, t);
  }
};
function ln(e, t) {
  e.style.display = t ? e[Xn] : "none", e[Xr] = !t;
}
const na = Symbol(""), sa = /(?:^|;)\s*display\s*:/;
function oa(e, t, n) {
  const s = e.style, o = we(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (we(t))
        for (const l of t.split(";")) {
          const i = l.slice(0, l.indexOf(":")).trim();
          n[i] == null && Bn(s, i, "");
        }
      else
        for (const l in t)
          n[l] == null && Bn(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), Bn(s, l, n[l]);
  } else if (o) {
    if (t !== n) {
      const l = s[na];
      l && (n += ";" + l), s.cssText = n, r = sa.test(n);
    }
  } else t && e.removeAttribute("style");
  Xn in e && (e[Xn] = r ? s.display : "", e[Xr] && (s.display = "none"));
}
const To = /\s*!important$/;
function Bn(e, t, n) {
  if (G(n))
    n.forEach((s) => Bn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = ra(e, t);
    To.test(n) ? e.setProperty(
      Ot(s),
      n.replace(To, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ao = ["Webkit", "Moz", "ms"], bs = {};
function ra(e, t) {
  const n = bs[t];
  if (n)
    return n;
  let s = Ct(t);
  if (s !== "filter" && s in e)
    return bs[t] = s;
  s = sr(s);
  for (let o = 0; o < Ao.length; o++) {
    const r = Ao[o] + s;
    if (r in e)
      return bs[t] = r;
  }
  return t;
}
const Oo = "http://www.w3.org/1999/xlink";
function $o(e, t, n, s, o, r = yl(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Oo, t.slice(6, t.length)) : e.setAttributeNS(Oo, t, n) : n == null || r && !rr(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : At(n) ? String(n) : n
  );
}
function Ro(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Wr(n) : n);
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
    i === "boolean" ? n = rr(n) : n == null && i === "string" ? (n = "", l = !0) : i === "number" && (n = 0, l = !0);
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
function la(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Fo = Symbol("_vei");
function ia(e, t, n, s, o = null) {
  const r = e[Fo] || (e[Fo] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [i, a] = aa(t);
    if (s) {
      const d = r[t] = fa(
        s,
        o
      );
      zt(e, i, d, a);
    } else l && (la(e, i, l, a), r[t] = void 0);
  }
}
const No = /(?:Once|Passive|Capture)$/;
function aa(e) {
  let t;
  if (No.test(e)) {
    t = {};
    let s;
    for (; s = e.match(No); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ot(e.slice(2)), t];
}
let ws = 0;
const ca = /* @__PURE__ */ Promise.resolve(), ua = () => ws || (ca.then(() => ws = 0), ws = Date.now());
function fa(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    ht(
      da(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = ua(), n;
}
function da(e, t) {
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
const Lo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ha = (e, t, n, s, o, r) => {
  const l = o === "svg";
  t === "class" ? ea(e, s, l) : t === "style" ? oa(e, n, s) : Gn(t) ? Vs(t) || ia(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : pa(e, t, s, l)) ? (Ro(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && $o(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !we(s)) ? Ro(e, Ct(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), $o(e, t, s, l));
};
function pa(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Lo(t) && re(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Lo(t) && we(n) ? !1 : t in e;
}
const Do = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (n) => Nn(t, n) : t;
};
function ma(e) {
  e.target.composing = !0;
}
function Bo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const xs = Symbol("_assign");
function Po(e, t, n) {
  return t && (e = e.trim()), n && (e = Hs(e)), e;
}
const Ss = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[xs] = Do(o);
    const r = s || o.props && o.props.type === "number";
    zt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[xs](Po(e.value, n, r));
    }), (n || r) && zt(e, "change", () => {
      e.value = Po(e.value, n, r);
    }), t || (zt(e, "compositionstart", ma), zt(e, "compositionend", Bo), zt(e, "change", Bo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, l) {
    if (e[xs] = Do(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Hs(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, ga = ["ctrl", "shift", "alt", "meta"], va = {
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
  exact: (e, t) => ga.some((n) => e[`${n}Key`] && !t.includes(n))
}, Wt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = va[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, ya = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, jo = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const r = Ot(o.key);
    if (t.some(
      (l) => l === r || ya[l] === r
    ))
      return e(o);
  });
}, _a = /* @__PURE__ */ rt({ patchProp: ha }, Qi);
let Vo;
function ba() {
  return Vo || (Vo = _i(_a));
}
const wa = (...e) => {
  const t = ba().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = Sa(s);
    if (!o) return;
    const r = t._component;
    !re(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = n(o, !1, xa(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function xa(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Sa(e) {
  return we(e) ? document.querySelector(e) : e;
}
const Ca = 4e3, Rs = /* @__PURE__ */ new Map(), zn = /* @__PURE__ */ new Map();
let bn = null;
function Fs(e) {
  bn !== e && zn.clear(), bn = e;
}
function Ns() {
  Rs.clear(), zn.clear();
}
const rs = [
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
], zr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, Jr = /* @__PURE__ */ new Set([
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
function dt(e, t) {
  let n = e.indexOf(t);
  for (; n !== -1; ) {
    const s = e.slice(Math.max(0, n - 8), n);
    if (!zr.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function ka(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    zr.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function oo(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const r of rs)
      if (r.some((l) => s.includes(l) || l.includes(s)))
        for (const l of r) l !== s && o.add(l);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let r = 0; r < s.length - 1; r++) {
        const l = s.slice(r, r + 2);
        Jr.has(l) || o.add(l);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Pn = rs.length, Ls = 68, Ma = Pn + Ls;
function qo(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Gr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function Yr(e, t, n) {
  if (e.size >= Ca) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function Ds(e) {
  const t = e.toLowerCase(), n = Rs.get(t);
  if (n) return n;
  const s = new Float32Array(Ma);
  for (let i = 0; i < Pn; i++) {
    const a = rs[i];
    let d = 0;
    for (const u of a)
      dt(t, u) && (d += 1);
    d > 0 && (s[i] = 1.6 * (1 + Math.log1p(d)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (Jr.has(a)) continue;
    const d = qo(a), u = Pn + d % Ls, p = d & 1 ? -1 : 1;
    s[u] += p * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const a = qo(i), d = Pn + a % Ls, u = a & 1 ? -1 : 1;
    s[d] += u * 0.9;
  }
  const l = Gr(s);
  return Yr(Rs, t, l), l;
}
async function Ho(e) {
  const t = zn.get(e);
  if (t) return t;
  if (!bn) return Ds(e);
  const n = await bn.embed(e), s = Gr(n instanceof Float32Array ? n : new Float32Array(n));
  return Yr(zn, e, s), s;
}
function Qr(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function Zr(e) {
  return e.map((t) => {
    const n = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), s = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: r };
  });
}
function Ea(e, t, n, s) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const a = t.reduce((d, u) => {
      if (r.includes(u)) return d + 4;
      if (l.includes(u)) return d + 2;
      if (i.includes(u)) return d + 1;
      if (s === "synonym") {
        const p = n.get(u) ?? [];
        if (p.some((_) => dt(r, _))) return d + 2.5;
        if (p.some((_) => dt(l, _))) return d + 1.2;
        if (p.some((_) => dt(i, _))) return d + 0.5;
      }
      return d;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function el(e, t, n) {
  const s = e.length, o = e.reduce((a, d) => a + d.len, 0) / s, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let d = 0;
    const u = n.get(a) ?? [];
    for (const p of e)
      (p.original.includes(a) || p.image.includes(a) || p.generated.includes(a) || u.some((_) => dt(p.original, _) || dt(p.image, _))) && d++;
    i.set(a, d);
  }
  return e.map((a) => {
    let d = 0;
    const u = 1 - l + l * (a.len / o);
    for (const p of t) {
      const _ = i.get(p) ?? 0, x = Math.log(1 + (s - _ + 0.5) / (_ + 0.5)), L = a.original.includes(p) ? Math.max(1, ka(a.original, p)) : 0, R = a.image.includes(p) ? 1 : 0, W = a.generated.includes(p) ? 1 : 0;
      let B = L * 4 + R * 1.8 + W * 0.8;
      if (L === 0) {
        const V = n.get(p) ?? [];
        let H = 0, N = 0, K = 0;
        for (const Y of V)
          dt(a.original, Y) ? H++ : dt(a.image, Y) ? N++ : dt(a.generated, Y) && K++;
        B += Math.min(2, H) * 2.4 + Math.min(1, N) * 1.1 + Math.min(1, K) * 0.4;
      }
      B > 0 && (d += x * (B * (r + 1) / (B + r * u)));
    }
    return d;
  });
}
function tl(e, t, n, s) {
  const o = e.filter(
    (u) => u.bm25Score > 0 || u.semanticScore >= t
  );
  if (!o.length) return [];
  const r = 60, l = [...o].sort((u, p) => p.bm25Score - u.bm25Score || p.semanticScore - u.semanticScore), i = [...o].sort((u, p) => p.semanticScore - u.semanticScore || p.bm25Score - u.bm25Score), a = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  return l.forEach((u, p) => a.set(u.memory.id, p + 1)), i.forEach((u, p) => d.set(u.memory.id, p + 1)), o.map((u) => {
    const p = a.get(u.memory.id) ?? o.length, _ = d.get(u.memory.id) ?? o.length, x = u.bm25Score > 0 ? n / (r + p) : 0, L = u.semanticScore > 0.08 ? s / (r + _) : 0, R = x + L + u.bm25Score * 5e-4 + Math.max(0, u.semanticScore) * 1e-3;
    return {
      memory: u.memory,
      score: R,
      bm25Score: u.bm25Score,
      semanticScore: u.semanticScore
    };
  }).sort((u, p) => p.score - u.score || p.memory.date.localeCompare(u.memory.date));
}
function Ia(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = oo(t);
  if (!s.length || !e.length) return [];
  const r = Zr(e);
  if (n === "keyword" || n === "synonym")
    return Ea(r, s, o, n);
  const l = el(r, s, o), i = Ds(s.join(" ")), a = r.map((d, u) => {
    const p = d.original || d.image || d.generated, _ = Qr(i, Ds(p));
    return { memory: d.memory, bm25Score: l[u], semanticScore: _ };
  });
  return tl(a, 0.22, 0.68, 0.32);
}
async function Ta(e, t, n = "hybrid") {
  if (!bn || n !== "hybrid")
    return Ia(e, t, n);
  const { exact: s, expanded: o } = oo(t);
  if (!s.length || !e.length) return [];
  const r = Zr(e), l = el(r, s, o), i = await Ho(s.join(" ")), a = await Promise.all(
    r.map((u) => Ho(u.original || u.image || u.generated))
  ), d = r.map((u, p) => ({
    memory: u.memory,
    bm25Score: l[p],
    semanticScore: Qr(i, a[p])
  }));
  return tl(d, 0.25, 0.5, 0.5);
}
const Uo = /* @__PURE__ */ new WeakMap();
function Aa(e) {
  const t = Uo.get(e);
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
  return Uo.set(e, n), n;
}
function Oa(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = rs.find((l) => l.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, r = t.get(o) ?? { exact: [], aliases: s ?? [] };
    r.exact.push(n), t.set(o, r);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function Ko(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const r = o + s.length;
      if (!n.some((l) => o < l.end && l.start < r))
        return n.push({ start: o, end: r }), !0;
    }
  return !1;
}
function Wo(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    Ko(e.folded, o.exact, n) ? s++ : Ko(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function $a(e, t, n, s, o) {
  if (o <= 3) return null;
  const r = Oa(s);
  if (r.length < 2) return null;
  const l = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, l + 1).map((_) => _.id)), a = Aa(e), d = n[l];
  let u = 0;
  if (d)
    for (const _ of a.get(d.id) ?? [])
      u = Math.max(u, Wo(_, r));
  let p = null;
  for (const _ of t)
    if (!i.has(_.id))
      for (const x of a.get(_.id) ?? []) {
        const L = Wo(x, r);
        L > u && (u = L, p = { memory: _, fragment: x });
      }
  return p ? {
    slot: l,
    memory: p.memory,
    excerpt: p.fragment.source.text.slice(p.fragment.start, p.fragment.end).trim().slice(0, 500)
  } : null;
}
function ro(e) {
  var a, d, u, p, _, x, L, R, W, B, V, H, N;
  const t = [], n = (K, Y, ve) => {
    if (typeof Y == "string" && Y.trim())
      for (let fe = 0; fe < Y.length; fe += 8e3) t.push({ field: Y.length > 8e3 ? `${K}_part_${fe / 8e3}` : K, text: Y.slice(fe, fe + 8e3), origin: ve });
  }, s = (e.oralStories ?? []).slice(0, 30);
  (e.kind !== "oral" || s.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(e.note ?? "")) && n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [K, Y] of (e.chat ?? []).slice(0, 100).entries()) Y.role === "me" && n(`user_turn_${K}`, Y.text, "user");
  n("user_mood", (a = e.mood) == null ? void 0 : a.label, "user");
  const o = new Date(e.ts ?? ""), r = Number.isNaN(o.getTime()) ? "日期未知" : `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, l = /* @__PURE__ */ new Map();
  let i = "";
  for (const K of s) {
    const Y = [K.note, (d = K.answers) == null ? void 0 : d.whoTook, (u = K.answers) == null ? void 0 : u.whoElse, (p = K.answers) == null ? void 0 : p.vivid].filter((Ve) => Ve == null ? void 0 : Ve.trim());
    if (!Y.length) continue;
    const ve = ((_ = K.speaker) == null ? void 0 : _.trim().slice(0, 20)) || "家人", fe = /^\d{4}-\d{2}-\d{2}$/.test(K.recordedAt ?? "") ? K.recordedAt : r, pe = `oral:${ve}:${fe}`, ye = (l.get(pe) ?? 0) + 1;
    l.set(pe, ye), n(ye === 1 ? pe : `${pe}:${ye}`, Y.join(`
`), "user"), i || (i = Y[0] ?? "");
  }
  return r !== "日期未知" && n("record_date", r, "metadata"), n("image_scene", (x = e.facts) == null ? void 0 : x.scene, "image_model"), n("image_light", (L = e.facts) == null ? void 0 : L.light, "image_model"), n("image_subjects", (W = (R = e.facts) == null ? void 0 : R.subjects) == null ? void 0 : W.join("、"), "image_model"), n("image_text", (V = (B = e.facts) == null ? void 0 : B.text_spans) == null ? void 0 : V.join(`
`), "image_model"), {
    id: e.id,
    date: r,
    title: (i || e.note || ((N = (H = e.chat) == null ? void 0 : H.find((K) => K.role === "me")) == null ? void 0 : N.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function Ra(e, t, n, s, o, r) {
  const { exact: l, expanded: i } = oo(s.terms), a = Math.min(12, Math.max(1, s.limit)), d = r && o === "hybrid" ? $a(e, t, n, l, a) : null;
  let u = n.slice(0, a);
  d && (u = n.filter((x) => x.id !== d.memory.id), u.splice(d.slot, 0, d.memory), u = u.slice(0, Math.min(a, Math.max(n.length, d.slot + 1))));
  const p = [...l, ...[...i.values()].flat()], _ = (x) => {
    const L = x.sources.filter((H) => H.origin === "user").map((H) => H.text).join(`
`);
    if (L.length <= 500) return L;
    const R = L.toLowerCase();
    let W = -1;
    for (const H of p) {
      const N = R.indexOf(H);
      N !== -1 && (W === -1 || N < W) && (W = N);
    }
    if (W <= 200) return L.slice(0, 500);
    const B = Math.max(0, W - 160), V = Math.min(L.length, B + 496);
    return `${B > 0 ? "…" : ""}${L.slice(B, V)}${V < L.length ? "…" : ""}`;
  };
  return {
    matches: u.map((x) => ({
      id: x.id,
      title: x.title,
      date: x.date,
      excerpt: x.id === (d == null ? void 0 : d.memory.id) ? d.excerpt : _(x)
    })),
    total: n.length + (d && !n.some((x) => x.id === d.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function Xo(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await Ta(o, t.terms, n)).map(({ memory: l }) => l);
  return Ra(e, o, r, t, n, s);
}
const $n = {
  async list() {
    const e = window.LuminaRecords;
    if (!e) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    return await e.ready, e.list().map(ro);
  }
};
function Bs() {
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
  ].map(ro);
}
const Rn = "Xenova/bge-small-zh-v1.5", zo = "/vendor/transformers/transformers.min.js", Fa = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Fn = null, jn = 0;
function Na() {
  jn += 1;
}
async function nl(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function La() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await nl(zo) ? { mod: await import(
    /* @vite-ignore */
    zo
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    Fa
  ), localVendor: !1 };
}
async function Da(e) {
  var _;
  if (Fn)
    return Fs(Fn), Ns(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Fn;
  const t = ++jn, n = () => {
    if (t !== jn)
      throw new DOMException("已取消加载 ONNX 语义模型", "AbortError");
  };
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: s, localVendor: o } = await La();
  n();
  const r = s.env, l = s.pipeline;
  if (typeof l != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const i = await nl(`/models/${Rn}/config.json`);
  if (r) {
    if (o && r.backends && typeof r.backends == "object") {
      const x = r.backends;
      (_ = x.onnx) != null && _.wasm && (x.onnx.wasm.wasmPaths = "/vendor/transformers/", typeof crossOriginIsolated < "u" && !crossOriginIsolated && (x.onnx.wasm.numThreads = 1), x.onnx.wasm.proxy = !1);
    }
    i ? (r.allowLocalModels = !0, r.localModelPath = "/models/", r.allowRemoteModels = !1) : (r.allowLocalModels = !1, r.allowRemoteModels = !0, r.remoteHost = "https://hf-mirror.com/");
  }
  n();
  const a = /* @__PURE__ */ new Map();
  let d = 8;
  const u = await l("feature-extraction", Rn, {
    dtype: "q8",
    progress_callback: (x) => {
      if (t === jn && typeof (x == null ? void 0 : x.progress) == "number" && Number.isFinite(x.progress)) {
        const L = x.file || Rn, R = Math.max(0, Math.min(100, x.progress));
        a.set(L, Math.max(a.get(L) ?? 0, R));
        let W = 0, B = 0, V = 0;
        for (const [Y, ve] of a.entries())
          /\.onnx$/i.test(Y) ? W = Math.max(W, ve) : (B += ve, V += 1);
        const H = V > 0 ? B / V : 0, N = Math.round(8 + H * 0.14 + W * 0.76), K = Math.max(d, Math.min(98, N));
        d = K, e == null || e(K, `正在加载端侧语义模型 ${K}%（${x.file || Rn}）`);
      }
    }
  });
  n();
  const p = {
    async embed(x) {
      const L = await u(x, { pooling: "cls", normalize: !0 });
      return Float32Array.from(L.data);
    }
  };
  return Fn = p, Fs(p), Ns(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), p;
}
function Ba() {
  Fs(null), Ns();
}
const lo = "lumina_recall_cards_v1";
let ls = typeof window < "u" && (() => {
  try {
    return window.sessionStorage.getItem("lumina_entry_mode") === "guest";
  } catch {
    return !1;
  }
})(), is = [];
function Pa(e) {
  ls = !!e, is = [], wn();
}
function Jo(e, t = 2166136261) {
  let n = t >>> 0;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(16).padStart(8, "0");
}
function Jn(e) {
  const t = e.sources.filter((s) => s.origin !== "image_model").slice().sort((s, o) => s.field.localeCompare(o.field)).map((s) => `${s.field}=${s.text}`), n = `${e.date}
${e.title}
${t.join(`
`)}`;
  return `${Jo(n, 2166136261)}${Jo(`${n.length}:${n}`, 2654435769)}`;
}
function ja(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : ro(t));
}
function sl(e, t) {
  const s = (e.demo ? Bs() : ja(t)).find((l) => l.id === e.memoryId);
  if (!s)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((l) => l.quote)
    };
  const o = e.quotes.map((l) => l.quote).filter((l) => l && !s.sources.some((i) => i.origin !== "image_model" && i.text.includes(l))), r = Jn(s);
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
function wn() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function xn() {
  if (ls)
    return is.slice();
  try {
    const e = window.localStorage.getItem(lo);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Ps(e) {
  const t = xn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  if (ls)
    return is = n, wn(), n;
  try {
    window.localStorage.setItem(lo, JSON.stringify(n));
  } catch {
  }
  return wn(), n;
}
function ol(e) {
  const t = xn().filter((n) => n.id !== e);
  if (ls)
    return is = t, wn(), t;
  try {
    window.localStorage.setItem(lo, JSON.stringify(t));
  } catch {
  }
  return wn(), t;
}
function Va(e) {
  window.LuminaRecallCards = {
    list: xn,
    save: Ps,
    remove: ol,
    setEphemeral: Pa,
    computeMemoryFingerprint: Jn,
    checkFreshness: sl,
    openInRecall: (t) => {
      const n = typeof t == "string" ? xn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const qa = { class: "er-intro" }, Ha = { class: "er-intro-actions" }, Ua = ["disabled", "aria-pressed"], Ka = ["aria-pressed"], Wa = ["disabled"], Xa = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, za = {
  key: 1,
  class: "er-demo",
  role: "note"
}, Ja = { class: "er-query-head" }, Ga = ["disabled"], Ya = ["disabled"], Qa = { class: "er-search-bar" }, Za = { class: "er-search-btns" }, ec = ["disabled"], tc = ["disabled"], nc = { id: "er-data-note" }, sc = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, oc = ["disabled", "title", "onClick"], rc = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, lc = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, ic = { class: "er-hint" }, ac = { key: 0 }, cc = ["open"], uc = ["datetime"], fc = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, dc = { class: "er-thinking-head" }, hc = { class: "er-thinking-time" }, pc = { class: "er-thinking-steps" }, mc = { class: "er-step-body" }, gc = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, vc = { class: "er-bcard" }, yc = { class: "er-bcard" }, _c = { class: "er-bcard er-bcard--ok" }, bc = { class: "er-bcard" }, wc = { key: 0 }, xc = { key: 1 }, Sc = {
  key: 4,
  class: "er-error",
  role: "alert"
}, Cc = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, kc = {
  key: 6,
  class: "er-verdict"
}, Mc = ["aria-expanded"], Ec = {
  key: 7,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Ic = {
  key: 0,
  class: "er-compare-pickers"
}, Tc = ["for"], Ac = ["id", "value", "onChange"], Oc = ["value", "disabled"], $c = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Rc = ["aria-pressed", "onClick"], Fc = { class: "er-compare-meta" }, Nc = { class: "er-date" }, Lc = ["data-status"], Dc = ["onClick"], Bc = ["data-status"], Pc = ["onClick"], jc = {
  key: 0,
  class: "er-hint"
}, Vc = ["aria-label", "onClick"], qc = {
  key: 8,
  class: "er-grid"
}, Hc = { class: "er-panel er-clues" }, Uc = ["aria-pressed", "onClick"], Kc = {
  key: 0,
  class: "er-corrections"
}, Wc = { class: "er-panel er-candidates" }, Xc = {
  key: 0,
  class: "er-hint"
}, zc = ["aria-pressed", "onClick"], Jc = { class: "er-date" }, Gc = { class: "er-hint" }, Yc = ["data-status"], Qc = { class: "er-date" }, Zc = ["data-status"], eu = {
  key: 0,
  class: "er-hint"
}, tu = {
  key: 1,
  class: "er-hint"
}, nu = ["onClick"], su = ["onClick"], ou = { key: 0 }, ru = {
  key: 0,
  class: "er-quote-hl"
}, lu = { key: 0 }, iu = {
  key: 1,
  class: "er-hint"
}, au = { class: "er-save-card-box" }, cu = { class: "er-search-row" }, uu = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, fu = {
  key: 1,
  class: "er-hint"
}, du = {
  key: 9,
  class: "er-refine"
}, hu = { class: "er-options" }, pu = ["disabled", "onClick"], mu = { class: "er-search-row" }, gu = ["disabled"], vu = ["disabled"], yu = ["disabled"], _u = {
  key: 10,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, bu = { class: "er-saved-head" }, wu = {
  key: 0,
  class: "er-reverify-note",
  role: "status"
}, xu = { class: "er-saved-grid" }, Su = ["data-freshness"], Cu = { class: "er-saved-top" }, ku = { class: "er-date" }, Mu = ["data-state"], Eu = { class: "er-saved-query" }, Iu = {
  key: 0,
  class: "er-saved-note"
}, Tu = { class: "er-saved-actions" }, Au = ["disabled", "onClick"], Ou = ["onClick"], $u = ["onClick"], Ru = ["onClick"], Fu = {
  key: 11,
  class: "er-trace"
}, Nu = {
  key: 12,
  class: "er-hint"
}, Lu = /* @__PURE__ */ ni({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = X(""), s = X(""), o = X([]), r = X(""), l = X(!1), i = X("说说你记得的片段，线索记不准也没关系。"), a = X(""), d = X(!1), u = X(!1), p = X(typeof navigator > "u" ? !0 : navigator.onLine), _ = X(!1), x = X(null), L = X(null), R = X(null), W = X([]), B = X(""), V = X(""), H = X(null), N = X(null), K = X(null), Y = X([]), ve = X(null), fe = /* @__PURE__ */ new Set(), pe = X(!1), ye = X(!1), Ve = X(0), ze = X(""), jt = X(0), lt = X([]), xe = X({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), pt = X([]), mt = X({}), gt = X(""), Vt = X(""), qt = X(null), et = X(null), Be = X("");
    let $e = 0;
    function Ht(v, { accepted: h = 0, rejected: O = 0, actions: q, message: m } = {}) {
      var Ge, it;
      const { localScanned: k, localMatched: j, cloudPayloadBytes: de, engine: se } = xe.value, ae = (Ge = lt.value.find((Ut) => Ut.key === "search")) == null ? void 0 : Ge.state, He = v === "think" ? "running" : "done";
      (it = window.LuminaCompanion) == null || it.setState(v, {
        message: m,
        quoteCount: h,
        actions: q,
        traceSummary: { scanned: k, hit: j, sentBytes: de, accepted: h, rejected: O },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: d.value ? "合成案例 · " + k + " 条" : k + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: ae === "pending" ? v === "think" ? "等待检索请求" : "本次未执行" : se + " · 命中 " + j + " 条", status: ae === "done" ? "done" : ae === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: de + " 字节 · 0 原图 / 0 音频", status: He },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + h + " 条 / 拦截 " + O + " 条", status: O ? "blocked" : He }
        ]
      });
    }
    function as(v) {
      return v < 1024 ? `${v} B` : `${(v / 1024).toFixed(1)} KB`;
    }
    function $t() {
      lt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: pe.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function Ee(v, h, O) {
      const q = lt.value.find((m) => m.key === v);
      q && (q.state = h, O !== void 0 && (q.detail = O));
    }
    const Re = bt(() => W.value.find((v) => v.id === B.value)), Je = bt(() => {
      var v;
      return (((v = R.value) == null ? void 0 : v.candidates) ?? []).map((h) => ({ ...h, memory: W.value.find((O) => O.id === h.memoryId) })).filter((h) => h.memory);
    }), vt = bt(() => {
      var v;
      return Je.value.length >= 2 && !!((v = R.value) != null && v.clues.length);
    }), io = bt(() => {
      var v;
      return ((v = H.value) == null ? void 0 : v.map((h) => W.value.find((O) => O.id === h)).filter((h) => !!h)) ?? [];
    }), c = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function f(v) {
      const h = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(v);
      return h ? `${h[1]} · ${h[2]}${h[3] ? ` · 第 ${h[3]} 段` : ""}${h[4] ? ` · 片段 ${Number(h[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[v] ?? (v.startsWith("oral_story_") ? "家庭口述原话" : v.startsWith("user_turn_") ? "用户对话原话" : v);
    }
    const y = bt(() => {
      const v = R.value;
      return v ? v.status === "matched" ? "一条记录与当前线索吻合" : v.status === "uncertain" ? v.candidates.some((O) => v.clues.some((q) => C(O.memoryId, q.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function C(v, h) {
      var m;
      const O = ((m = R.value) == null ? void 0 : m.comparisons.filter((k) => k.sourceField && k.memoryId === v && k.clueId === h)) ?? [], q = (k) => {
        var j;
        return (j = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(k ?? "")) == null ? void 0 : j[1];
      };
      return O.some((k) => k.status === "supported" && q(k.sourceField) && O.some((j) => j.status === "conflict" && q(j.sourceField) && q(k.sourceField) !== q(j.sourceField)));
    }
    const w = bt(() => {
      var v;
      return (((v = R.value) == null ? void 0 : v.comparisons) ?? []).filter((h) => h.memoryId === B.value && (!V.value || h.clueId === V.value));
    }), b = X(null), $ = bt(() => d.value ? [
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
    ]), T = bt(() => !!(R.value && !pe.value && !ye.value && !l.value && (Je.value.length === 0 || Je.value.every((v) => v.supported === 0))));
    function E(v) {
      l.value || _.value || (v.switchDemo && !d.value && sn(!0), n.value = v.text, a.value = "", Dt(() => {
        var h;
        (h = document.getElementById("er-query")) == null || h.focus();
      }), p.value ? Rt(!1) : P());
    }
    function S() {
      l.value || _.value || sn(!0);
    }
    async function P() {
      var h, O, q, m, k;
      if (l.value || _.value) return;
      const v = n.value.trim();
      if (!v) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (h = window.LuminaCompanion) == null || h.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), _.value = !0, a.value = "", i.value = "", R.value = null, Y.value = [], x.value = null;
      try {
        const j = d.value ? Bs() : await $n.list(), de = [{ id: "scan", label: d.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: j.length + " 条 · 0 字节上传", status: "done" }], se = j.map((Ue) => ({
          ...Ue,
          sources: Ue.sources.filter((Mn) => Mn.origin === "user"),
          generated: ""
        })).filter((Ue) => Ue.sources.length);
        if (!se.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", (O = window.LuminaCompanion) == null || O.setState("calm", { message: i.value, steps: de });
          return;
        }
        const { matches: ae, searched: He, total: Ge } = await Xo(se, { terms: [v], limit: 5 }), it = new Map(se.map((Ue) => [Ue.id, Ue]));
        x.value = { query: v, memories: ae.map(({ id: Ue }) => it.get(Ue)) }, i.value = `已在本机查找 ${He} 条原文。`, (q = window.LuminaCompanion) == null || q.setState("calm", {
          message: "本机查找完成，命中 " + Ge + " 条记录。",
          steps: [...de, { id: "search", label: "端侧混合检索", detail: "命中 " + Ge + " 条", status: "done" }]
        }), await Dt();
        const Ut = window.matchMedia("(max-width: 720px)").matches;
        (m = L.value) == null || m.focus({ preventScroll: !Ut });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (k = window.LuminaCompanion) == null || k.setState("calm", { message: a.value }), i.value = "";
      } finally {
        _.value = !1;
      }
    }
    function F(v, h) {
      const O = b.value;
      if (!O || O.memoryId !== B.value || O.field !== h || !O.quote)
        return [{ text: v, hit: !1 }];
      const q = v.indexOf(O.quote);
      if (q === -1) return [{ text: v, hit: !1 }];
      const m = [];
      q > 0 && m.push({ text: v.slice(0, q), hit: !1 }), m.push({ text: v.slice(q, q + O.quote.length), hit: !0 });
      const k = q + O.quote.length;
      return k < v.length && m.push({ text: v.slice(k), hit: !1 }), m;
    }
    async function D(v, h, O) {
      var m, k, j;
      Ne(v), b.value = { memoryId: v, field: h, quote: O }, await Dt(), K.value && (K.value.open = !0), await Dt();
      const q = (m = N.value) == null ? void 0 : m.querySelector(".er-quote-hl");
      q && typeof q.scrollIntoView == "function" ? q.scrollIntoView({ behavior: "smooth", block: "center" }) : ((k = N.value) == null || k.focus(), (j = N.value) == null || j.scrollIntoView({ block: "start" }));
    }
    async function U() {
      l.value || ye.value || (pe.value || await ne(), pe.value && n.value.trim() && Rt(!!o.value.length));
    }
    function z() {
      ye.value && (Na(), ye.value = !1, pe.value = !1, Ve.value = 0, ze.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。");
    }
    async function ne() {
      if (!(l.value || ye.value)) {
        if (pe.value) {
          Ba(), pe.value = !1, Ve.value = 0, ze.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        ye.value = !0, Ve.value = 5, ze.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await Da((v, h) => {
            ye.value && (Ve.value = v, ze.value = h);
          }), pe.value = !0;
        } catch (v) {
          pe.value = !1, v instanceof DOMException && v.name === "AbortError" ? ze.value.includes("已取消") || (ze.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。") : ze.value = `${v instanceof Error ? v.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          ye.value = !1;
        }
      }
    }
    async function Q(v, h, O) {
      var se;
      const q = JSON.stringify(h), m = new TextEncoder().encode(q).length;
      if (m > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const k = new AbortController(), j = () => k.abort();
      O.addEventListener("abort", j, { once: !0 }), O.aborted && k.abort();
      const de = window.setTimeout(() => k.abort(), 1e5);
      try {
        if (k.signal.aborted) throw new DOMException("Aborted", "AbortError");
        xe.value.cloudPayloadBytes += m, Ht("think");
        const ae = await fetch(`/api/recall/${v}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: q, signal: k.signal }), He = await ae.json();
        if (!ae.ok) throw new Error(((se = He.error) == null ? void 0 : se.message) || `请求失败（${ae.status}）`);
        return He;
      } finally {
        clearTimeout(de), O.removeEventListener("abort", j);
      }
    }
    function Se() {
      var h, O;
      const v = l.value;
      $e++, (h = ve.value) == null || h.abort(), ve.value = null, l.value = !1, i.value = "已停止。可以调整线索后重新查找。", v && ((O = window.LuminaCompanion) == null || O.setState("calm", { message: i.value }));
    }
    function ge(v, h) {
      var O;
      return (O = R.value) == null ? void 0 : O.comparisons.find((q) => !q.sourceField && q.memoryId === v && q.clueId === h);
    }
    function Fe(v, h) {
      var O;
      return C(v, h) ? "讲述相反" : c[((O = ge(v, h)) == null ? void 0 : O.status) ?? "unknown"];
    }
    function Ne(v) {
      B.value !== v && (b.value = null), B.value = v;
    }
    function yt(v) {
      V.value = V.value === v ? "" : v;
    }
    function Cn() {
      if (H.value) {
        H.value = null;
        return;
      }
      const [v, h] = Je.value;
      v && h && (H.value = [v.memoryId, h.memoryId]);
    }
    function Ie(v, h) {
      if (!H.value) return;
      const O = h.target.value;
      O !== H.value[1 - v] && (H.value[v] = O);
    }
    async function qe(v) {
      var h, O;
      Ne(v), V.value = "", await Dt(), K.value && (K.value.open = !0), (h = N.value) == null || h.focus(), (O = N.value) == null || O.scrollIntoView({ block: "start" });
    }
    function tn() {
      const v = window.LuminaVoice;
      if (!v) return;
      const h = document.getElementById("erVoiceBtn"), O = document.getElementById("er-query"), q = document.getElementById("erVoiceStatus");
      h && O && v.bind({ button: h, target: O, statusEl: q, defaultLabel: "语音说线索" });
      const m = document.getElementById("erRefineVoiceBtn"), k = document.getElementById("er-correction"), j = document.getElementById("erRefineVoiceStatus");
      m && k && v.bind({ button: m, target: k, statusEl: j, defaultLabel: "语音纠正" });
    }
    async function _t() {
      const v = xn();
      pt.value = v;
      let h = [];
      try {
        h = await $n.list();
      } catch {
        h = [];
      }
      !h.length && !d.value && W.value.length && (h = W.value);
      const O = {};
      for (const q of v)
        O[q.id] = sl(q, h);
      mt.value = O;
    }
    function rl() {
      const v = Re.value, h = R.value;
      if (!v || !h) return;
      const q = h.comparisons.filter((k) => k.memoryId === v.id).flatMap((k) => {
        var de;
        const j = ((de = h.clues.find((se) => se.id === k.clueId)) == null ? void 0 : de.text) ?? "";
        return k.sources.length ? k.sources.map((se) => ({
          clue: j,
          field: se.field,
          quote: se.quote,
          status: k.status
        })) : k.status === "unknown" ? [] : [{ clue: j, field: "user_note", quote: "", status: k.status }];
      }), m = {
        id: `rc_${v.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || n.value.trim(),
        corrections: [...o.value],
        demo: d.value,
        memoryId: v.id,
        memoryDate: v.date,
        memoryTitle: v.title,
        fingerprint: Jn(v),
        verdictStatus: h.status,
        resolutionNote: gt.value.trim(),
        quotes: q
      };
      Ps(m), qt.value = m, gt.value = "", Vt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", _t();
    }
    function ao(v) {
      var h, O;
      (O = (h = window.LuminaPostcard) == null ? void 0 : h.openForRecallCard) == null || O.call(h, v);
    }
    function cs(v) {
      var h, O;
      l.value || (d.value !== v.demo && sn(v.demo), et.value = v.id, Be.value = "", n.value = v.query, o.value = [...v.corrections], (O = (h = document.getElementById("er-query")) == null ? void 0 : h.scrollIntoView) == null || O.call(h, { behavior: "smooth", block: "center" }), Rt(!0));
    }
    function ll(v) {
      var O;
      if (v.demo) {
        cs(v);
        return;
      }
      const h = window.LuminaUI;
      (O = h == null ? void 0 : h.openDetail) == null || O.call(h, v.memoryId);
    }
    function il(v) {
      ol(v), _t();
    }
    const kn = () => {
      _t();
    }, nn = () => {
      p.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    li(() => {
      var v;
      tn(), nn(), (v = document.getElementById("openRecallDemo")) == null || v.addEventListener("click", S), Va(cs), _t(), window.addEventListener("online", nn), window.addEventListener("offline", nn), window.addEventListener("lumina:records-changed", kn), window.addEventListener("lumina:recall-cards-changed", kn);
    }), ii(() => {
      var v;
      (v = document.getElementById("openRecallDemo")) == null || v.removeEventListener("click", S), window.removeEventListener("online", nn), window.removeEventListener("offline", nn), window.removeEventListener("lumina:records-changed", kn), window.removeEventListener("lumina:recall-cards-changed", kn);
    }), ki(R, async () => {
      await Dt(), tn();
    });
    async function Rt(v = !1) {
      var ae, He, Ge, it, Ut, Ue, Mn, uo;
      if (l.value || _.value) return;
      (He = (ae = window.LuminaVoice) == null ? void 0 : ae.stopAll) == null || He.call(ae);
      const h = n.value.trim();
      if (!h) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      v || (o.value = []), x.value = null, l.value = !0;
      const O = ++$e;
      (Ge = window.LuminaCompanion) == null || Ge.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let q;
      try {
        q = d.value ? Bs() : await $n.list();
      } catch {
        if (O !== $e) return;
        l.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (it = window.LuminaCompanion) == null || it.setState("calm", { message: a.value });
        return;
      }
      if (O !== $e) return;
      if (!q.length) {
        l.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (Ut = window.LuminaCompanion) == null || Ut.setState("calm", { message: a.value });
        return;
      }
      W.value = q, l.value = !0, a.value = "", R.value = null, Y.value = [], B.value = "", V.value = "", b.value = null, fe.clear(), H.value = null, Vt.value = "", xe.value = {
        localScanned: q.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: pe.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = h, $t(), Ee("parse", "active", "正在拆解人物/地点/时间线索"), jt.value = 0;
      const m = new AbortController();
      ve.value = m;
      const k = /* @__PURE__ */ new Date(), j = `${k.getFullYear()}-${String(k.getMonth() + 1).padStart(2, "0")}-${String(k.getDate()).padStart(2, "0")}`, de = performance.now(), se = window.setInterval(() => {
        O === $e && (jt.value = Math.round(performance.now() - de));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let he = await Q("start", { query: h, corrections: o.value, today: j }, m.signal);
        Ee("parse", "done", "线索条件已拆解");
        for (let ee = 0; he.phase === "tools"; ee++) {
          if (ee >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const le = await Promise.all((he.calls ?? []).map(async (ce) => {
            let ke, Ye;
            if (ce.name === "search_memories") {
              const Le = ce.args;
              i.value = "正在本机查找相关记录…", Ee("search", "active", pe.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), Ht("think");
              const Qe = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Te = await Xo(W.value, Le, "hybrid", Qe);
              if (ke = Te, O !== $e) return { callId: ce.id, result: null };
              xe.value.localScanned = Math.max(xe.value.localScanned, Te.searched), xe.value.localMatched = Math.max(xe.value.localMatched, Te.total), Ye = `检索 ${Te.searched} 条，命中 ${Te.total} 条，返回 ${Te.matches.length} 条`, Ee("search", "done", `${Te.matches.length} 条候选（${pe.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (ce.name === "get_memory") {
              i.value = "正在读取候选原文…", Ee("read", "active", `正在读取第 ${fe.size + 1} 条`);
              const Le = W.value.find((Qe) => Qe.id === ce.args.id) ?? null;
              Le && fe.add(Le.id), xe.value.localRead = fe.size, ke = { memory: Le ? { ...Le, generated: "" } : null }, Ye = Le ? `已读取 ${Le.date} 的记录及 ${Le.sources.length} 个来源字段` : "原始记录不存在", Ee("read", "done", `已精读 ${fe.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Y.value.push({ name: ce.name, args: JSON.stringify(ce.args), result: Ye, time: Math.round(performance.now() - de) }), { callId: ce.id, result: ke };
          }));
          if (O !== $e) return;
          i.value = "正在对照原文，并检查引用和语义…", Ee("verify", "active", "逐字核验 + 独立零温审批中"), he = await Q("continue", { sessionId: he.sessionId, results: le }, m.signal);
        }
        if (O !== $e) return;
        if (!he.result) throw new Error("没有收到完整的证据结果，请重试。");
        const En = new Map((d.value ? q : await $n.list()).map((ee) => [ee.id, ee]));
        if (O !== $e) return;
        let us = 0;
        for (const ee of he.result.comparisons) {
          const le = En.get(ee.memoryId);
          (!fe.has(ee.memoryId) || !le || ee.sourceField && !le.sources.some((ce) => ce.field === ee.sourceField && ce.origin === "user") || ee.sources.some((ce) => !ce.quote.trim() || ee.sourceField && ce.field !== ee.sourceField || !le.sources.some((ke) => ke.field === ce.field && (ke.origin === "user" || ke.field === "record_date" && ke.origin === "metadata" && ke.text === ce.quote) && ke.text.includes(ce.quote)))) && us++;
        }
        if (us)
          throw Ht("stop", { rejected: he.result.rejected + us }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        if (Ee("parse", "done"), fe.size && Ee("read", "done", `已精读 ${fe.size} 条`), Ee("verify", "done", `放行 ${he.result.checkedQuotes} 处 / 拦截 ${he.result.rejected} 项`), R.value = he.result, W.value = q.map((ee) => En.get(ee.id) ?? ee), B.value = ((Ue = he.result.candidates[0]) == null ? void 0 : Ue.memoryId) ?? "", et.value) {
          const ee = pt.value.find((le) => le.id === et.value);
          if (ee) {
            const le = En.get(ee.memoryId) ?? (B.value ? En.get(B.value) : void 0);
            if (le) {
              const ce = Jn(le), ke = he.result.comparisons.filter((Ye) => Ye.memoryId === le.id).flatMap((Ye) => {
                var Qe;
                const Le = ((Qe = he.result.clues.find((Te) => Te.id === Ye.clueId)) == null ? void 0 : Qe.text) ?? "";
                return Ye.sources.map((Te) => ({ clue: Le, field: Te.field, quote: Te.quote, status: Ye.status }));
              });
              Ps({
                ...ee,
                memoryId: le.id,
                memoryDate: le.date,
                memoryTitle: le.title,
                fingerprint: ce,
                verdictStatus: he.result.status,
                quotes: ke.length ? ke : ee.quotes
              }), _t();
            }
            Be.value = "重新核验已完成，该回忆卡的原文指纹与引文状态已同步。";
          }
        }
        const { checkedQuotes: fs, rejected: ds } = he.result, fo = /* @__PURE__ */ new Set(), ho = [], al = [...he.result.comparisons].sort((ee, le) => +!!le.sourceField - +!!ee.sourceField);
        for (const ee of al) for (const { field: le, quote: ce } of ee.sources) {
          if (le === "record_date") continue;
          const ke = JSON.stringify([ee.memoryId, le, ce]);
          if (fo.has(ke)) continue;
          fo.add(ke);
          const Ye = ee.sourceField ? f(le) + (ee.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + f(le);
          ho.push({ label: Ye, onTrigger: () => {
            var Le, Qe, Te;
            (Le = window.LuminaCompanion) == null || Le.collapse({ preserveResult: !0 }), (Te = (Qe = window.LuminaUI) == null ? void 0 : Qe.openReviewChat) == null || Te.call(Qe, { instant: !0 }), D(ee.memoryId, le, ce);
          } });
        }
        if (Ht(ds ? "stop" : fs ? "verified" : "calm", {
          accepted: fs,
          rejected: ds,
          actions: ho,
          message: !ds && !fs ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !d.value) {
          const ee = he.result.candidates.filter(({ memoryId: le }) => he.result.clues.some(({ id: ce }) => C(le, ce))).map(({ memoryId: le }) => le);
          (Mn = window.LuminaCompanion) == null || Mn.rememberOralConflicts(ee);
        }
        i.value = `已完成 ${Y.value.length} 次本地工具执行；${((performance.now() - de) / 1e3).toFixed(1)} 秒。`;
      } catch (he) {
        if (O !== $e) return;
        a.value = m.signal.aborted ? "已停止检索。" : he instanceof DOMException && he.name === "AbortError" ? "请求超时，请稍后重试。" : he instanceof Error ? he.message : "检索失败，请稍后重试。", ((uo = window.LuminaCompanion) == null ? void 0 : uo.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(se), O === $e && (jt.value = Math.round(performance.now() - de), l.value = !1, ve.value = null, et.value = null);
      }
    }
    function co(v) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(v), s.value = "", Rt(!0);
    }
    function sn(v) {
      d.value !== v && (x.value = null, Se(), d.value = v, R.value = null, Y.value = [], o.value = [], W.value = [], B.value = "", V.value = "", b.value = null, a.value = "", H.value = null, r.value = "", s.value = "", lt.value = [], n.value = d.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = d.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => sn(!0) }), (v, h) => {
      var O, q;
      return M(), I("section", {
        class: Ke(["er-workspace", { "er-workspace--large": u.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        g("div", qa, [
          h[11] || (h[11] = g("div", null, [
            g("h2", null, "找回当时的原话。"),
            g("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          g("div", Ha, [
            g("button", {
              class: Ke(["er-link er-onnx-btn", { active: pe.value }]),
              type: "button",
              disabled: l.value || _.value || ye.value,
              "aria-pressed": pe.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: ne
            }, A(ye.value ? `加载 ONNX 向量 ${Ve.value}%…` : pe.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, Ua),
            ye.value ? (M(), I("button", {
              key: 0,
              class: "er-link er-onnx-cancel",
              type: "button",
              onClick: z
            }, "取消")) : Z("", !0),
            g("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": u.value,
              onClick: h[0] || (h[0] = (m) => u.value = !u.value)
            }, [...h[10] || (h[10] = [
              g("span", { "aria-hidden": "true" }, "大", -1),
              be(" 大字阅读", -1)
            ])], 8, Ka),
            g("button", {
              class: "er-link",
              type: "button",
              disabled: l.value || _.value,
              onClick: h[1] || (h[1] = (m) => sn(!d.value))
            }, A(d.value ? "返回我的记录" : "试用合成案例"), 9, Wa)
          ])
        ]),
        ze.value ? (M(), I("p", Xa, A(ze.value), 1)) : Z("", !0),
        d.value ? (M(), I("p", za, "合成案例 · 现在查找的是样例日记。")) : Z("", !0),
        g("form", {
          class: "er-search",
          onSubmit: h[5] || (h[5] = Wt((m) => p.value ? Rt(!1) : P(), ["prevent"]))
        }, [
          g("div", Ja, [
            h[13] || (h[13] = g("label", { for: "er-query" }, "回忆线索", -1)),
            g("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: l.value || _.value,
              "aria-pressed": "false",
              title: "端侧语音转写，音频只留在本机"
            }, [...h[12] || (h[12] = [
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
              be(),
              g("span", null, "语音说线索", -1)
            ])], 8, Ga)
          ]),
          On(g("textarea", {
            id: "er-query",
            "onUpdate:modelValue": h[2] || (h[2] = (m) => n.value = m),
            disabled: l.value || _.value,
            maxlength: "1000",
            rows: "2",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onKeydown: [
              h[3] || (h[3] = jo(Wt((m) => p.value ? Rt(!1) : P(), ["ctrl", "prevent"]), ["enter"])),
              h[4] || (h[4] = jo(Wt((m) => p.value ? Rt(!1) : P(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, Ya), [
            [Ss, n.value]
          ]),
          h[15] || (h[15] = g("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          g("div", Qa, [
            g("div", Za, [
              g("button", {
                id: "erAiSearchBtn",
                class: Ke(p.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: l.value || _.value
              }, A(l.value ? "正在核对…" : p.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, ec),
              g("button", {
                id: "erLocalSearchBtn",
                class: Ke(p.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: l.value || _.value || ye.value,
                onClick: P
              }, A(_.value ? "正在本机查找…" : p.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, tc),
              l.value ? (M(), I("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: Se
              }, "停止")) : Z("", !0)
            ]),
            g("p", nc, A(p.value ? "AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。" : "当前离线，可用「本机查找」读取这台设备上的原文。"), 1)
          ]),
          g("div", sc, [
            h[14] || (h[14] = g("span", { class: "er-quick-label" }, "试试问", -1)),
            (M(!0), I(J, null, me($.value, (m, k) => (M(), I("button", {
              key: k,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value || _.value,
              title: m.text,
              onClick: (j) => E(m)
            }, [
              g("b", null, A(m.tag), 1)
            ], 8, oc))), 128))
          ])
        ], 32),
        g("p", rc, A(i.value), 1),
        x.value ? (M(), I("section", lc, [
          g("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: L,
            tabindex: "-1"
          }, [
            h[16] || (h[16] = be("本机候选原文 ", -1)),
            g("span", null, A(x.value.memories.length) + " 条", 1)
          ], 512),
          g("p", ic, "线索「" + A(x.value.query) + "」 · 由你阅读并判断。", 1),
          x.value.memories.length ? Z("", !0) : (M(), I("p", ac, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (M(!0), I(J, null, me(x.value.memories, (m, k) => (M(), I("details", {
            key: m.id,
            open: k === 0,
            class: "er-local-record"
          }, [
            g("summary", null, [
              g("time", {
                datetime: m.date
              }, A(m.date), 9, uc),
              g("strong", null, A(m.title), 1)
            ]),
            (M(!0), I(J, null, me(m.sources, (j) => (M(), I("div", {
              key: j.field
            }, [
              g("h4", null, A(f(j.field)), 1),
              g("p", null, A(j.text), 1)
            ]))), 128))
          ], 8, cc))), 128))
        ])) : Z("", !0),
        (l.value || R.value) && lt.value.length ? (M(), I("div", fc, [
          g("div", dc, [
            g("span", null, A(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            g("span", hc, A((jt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          g("ol", pc, [
            (M(!0), I(J, null, me(lt.value, (m) => (M(), I("li", {
              key: m.key,
              class: Ke(["er-step", m.state])
            }, [
              h[17] || (h[17] = g("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              g("div", mc, [
                g("strong", null, A(m.label), 1),
                g("span", null, A(m.detail), 1)
              ])
            ], 2))), 128))
          ]),
          g("div", gc, [
            g("div", vc, [
              g("small", null, "端侧检索 (" + A(xe.value.engine) + ")", 1),
              g("strong", null, "本机扫描 " + A(xe.value.localScanned) + " 条 · 命中 " + A(xe.value.localMatched) + " 条 · 精读 " + A(xe.value.localRead) + " 条", 1)
            ]),
            g("div", yc, [
              h[18] || (h[18] = g("small", null, "云端请求数据", -1)),
              g("strong", null, A(as(xe.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            g("div", _c, [
              h[19] || (h[19] = g("small", null, "多模态隐私边界", -1)),
              g("strong", null, "音频上传 " + A(xe.value.audioUploads) + " 次 · 原图上传 " + A(xe.value.photoUploads) + " 张", 1)
            ]),
            g("div", bc, [
              h[20] || (h[20] = g("small", null, "逐字引文校验", -1)),
              R.value ? (M(), I("strong", wc, "放行 " + A(R.value.checkedQuotes) + " 处 · 拦截 " + A(R.value.rejected) + " 项", 1)) : (M(), I("strong", xc, "等待核验裁决"))
            ])
          ])
        ])) : Z("", !0),
        a.value ? (M(), I("p", Sc, A(a.value), 1)) : Z("", !0),
        T.value ? (M(), I("div", Cc, [
          h[21] || (h[21] = g("div", null, [
            g("strong", null, "没找到完全对上的原词？"),
            g("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          g("button", {
            class: "er-link",
            type: "button",
            onClick: U
          }, "开启端侧语义并重检")
        ])) : Z("", !0),
        R.value ? (M(), I("div", kc, [
          g("div", null, [
            g("h3", null, A(y.value), 1),
            g("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + A(R.value.rejected ? `有 ${R.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          vt.value ? (M(), I("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!H.value,
            onClick: Cn
          }, A(H.value ? "收起对照" : "对照两条记录"), 9, Mc)) : Z("", !0)
        ])) : Z("", !0),
        R.value && vt.value ? On((M(), I("section", Ec, [
          h[23] || (h[23] = g("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          H.value ? (M(), I("div", Ic, [
            (M(), I(J, null, me([0, 1], (m) => g("div", {
              key: m,
              class: "er-compare-picker"
            }, [
              g("label", {
                for: `er-compare-record-${m}`
              }, A(m === 0 ? "第一条记录" : "第二条记录"), 9, Tc),
              g("select", {
                id: `er-compare-record-${m}`,
                value: H.value[m],
                onChange: (k) => Ie(m, k)
              }, [
                (M(!0), I(J, null, me(Je.value, (k) => (M(), I("option", {
                  key: k.memoryId,
                  value: k.memoryId,
                  disabled: k.memoryId === H.value[1 - m]
                }, A(k.memory.date) + " · " + A(k.memory.title), 9, Oc))), 128))
              ], 40, Ac)
            ])), 64))
          ])) : Z("", !0),
          g("div", $c, [
            (M(!0), I(J, null, me(R.value.clues, (m) => (M(), I("button", {
              key: m.id,
              class: Ke(["er-clue", { active: V.value === m.id }]),
              type: "button",
              "aria-pressed": V.value === m.id,
              onClick: (k) => yt(m.id)
            }, A(m.text), 11, Rc))), 128))
          ]),
          (M(!0), I(J, null, me(R.value.clues, (m) => (M(), I("article", {
            key: m.id,
            class: Ke(["er-compare-row", { "er-compare-row-active": V.value === m.id }])
          }, [
            g("h4", null, A(m.text), 1),
            (M(!0), I(J, null, me(io.value, (k) => {
              var j, de, se;
              return M(), I("div", {
                key: k.id,
                class: "er-proof er-compare-side"
              }, [
                g("div", Fc, [
                  g("span", Nc, A(k.date), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((j = ge(k.id, m.id)) == null ? void 0 : j.status) ?? "unknown"
                  }, A(Fe(k.id, m.id)), 9, Lc)
                ]),
                (M(!0), I(J, null, me(((de = ge(k.id, m.id)) == null ? void 0 : de.sources) ?? [], (ae, He) => {
                  var Ge;
                  return M(), I("blockquote", {
                    key: He,
                    class: "er-quote-clickable",
                    onClick: (it) => D(k.id, ae.field, ae.quote)
                  }, [
                    g("span", {
                      class: "er-ink-quote",
                      "data-status": (Ge = ge(k.id, m.id)) == null ? void 0 : Ge.status
                    }, A(ae.quote), 9, Bc),
                    g("cite", null, [
                      be(A(f(ae.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Wt((it) => D(k.id, ae.field, ae.quote), ["stop"])
                      }, "定位原文 ↗", 8, Pc)
                    ])
                  ], 8, Dc);
                }), 128)),
                (se = ge(k.id, m.id)) != null && se.sources.length ? Z("", !0) : (M(), I("p", jc, "这条记录没有可引用的原文依据。")),
                g("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${k.date} ${k.title} 的原文`,
                  onClick: (ae) => qe(k.id)
                }, [...h[22] || (h[22] = [
                  be("查看原文 ", -1),
                  g("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Vc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [ta, H.value]
        ]) : Z("", !0),
        R.value ? (M(), I("div", qc, [
          g("aside", Hc, [
            h[25] || (h[25] = g("h3", null, "你的线索", -1)),
            h[26] || (h[26] = g("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (M(!0), I(J, null, me(R.value.clues, (m) => (M(), I("button", {
              key: m.id,
              class: Ke(["er-clue", { active: V.value === m.id }]),
              "aria-pressed": V.value === m.id,
              onClick: (k) => yt(m.id)
            }, A(m.text), 11, Uc))), 128)),
            o.value.length ? (M(), I("div", Kc, [
              h[24] || (h[24] = g("h4", null, "本轮纠正", -1)),
              (M(!0), I(J, null, me(o.value, (m, k) => (M(), I("p", { key: k }, A(m), 1))), 128))
            ])) : Z("", !0)
          ]),
          g("section", Wc, [
            g("h3", null, [
              h[27] || (h[27] = be("候选记忆 ", -1)),
              g("span", null, A(Je.value.length), 1)
            ]),
            Je.value.length ? Z("", !0) : (M(), I("p", Xc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (M(!0), I(J, null, me(Je.value, (m) => (M(), I("button", {
              key: m.memoryId,
              class: Ke(["er-memory", { active: B.value === m.memoryId }]),
              "aria-pressed": B.value === m.memoryId,
              onClick: (k) => Ne(m.memoryId)
            }, [
              g("span", Jc, A(m.memory.date), 1),
              g("strong", null, A(m.memory.title), 1),
              g("span", Gc, [
                be(A(m.supported) + " 条线索有支持 · " + A(m.conflicts) + " 条明确冲突", 1),
                R.value.clues.some((k) => C(m.memoryId, k.id)) ? (M(), I(J, { key: 0 }, [
                  be(" · 有相反讲述")
                ], 64)) : Z("", !0)
              ]),
              (M(!0), I(J, null, me(R.value.clues.filter((k) => !V.value || k.id === V.value), (k) => {
                var j;
                return M(), I("span", {
                  key: k.id,
                  class: "er-matrix"
                }, [
                  g("span", null, A(k.text), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((j = ge(m.memoryId, k.id)) == null ? void 0 : j.status) ?? "unknown"
                  }, A(Fe(m.memoryId, k.id)), 9, Yc)
                ]);
              }), 128))
            ], 10, zc))), 128))
          ]),
          g("section", {
            ref_key: "originalPanel",
            ref: N,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            h[33] || (h[33] = g("h3", null, "原始证据", -1)),
            Re.value ? (M(), I(J, { key: 0 }, [
              g("p", Qc, A(Re.value.date) + " · " + A(Re.value.id), 1),
              (M(!0), I(J, null, me(w.value, (m) => {
                var k;
                return M(), I("article", {
                  key: JSON.stringify([m.clueId, m.sourceField]),
                  class: "er-proof"
                }, [
                  g("h4", null, [
                    be(A((k = R.value.clues.find((j) => j.id === m.clueId)) == null ? void 0 : k.text), 1),
                    m.sourceField ? (M(), I(J, { key: 0 }, [
                      be(" · " + A(f(m.sourceField)), 1)
                    ], 64)) : Z("", !0)
                  ]),
                  g("span", {
                    class: "er-tag",
                    "data-status": m.status
                  }, A(m.sourceField ? c[m.status] : Fe(m.memoryId, m.clueId)), 9, Zc),
                  !m.sourceField && C(m.memoryId, m.clueId) ? (M(), I("p", eu, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : m.status === "unknown" ? (M(), I("p", tu, "没有找到足够的原文依据。未提及，不代表没有发生。")) : Z("", !0),
                  (M(!0), I(J, null, me(m.sources, (j, de) => (M(), I("blockquote", {
                    key: de,
                    class: "er-quote-clickable",
                    onClick: (se) => D(Re.value.id, j.field, j.quote)
                  }, [
                    g("span", null, A(j.quote), 1),
                    g("cite", null, [
                      be(A(f(j.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Wt((se) => D(Re.value.id, j.field, j.quote), ["stop"])
                      }, "定位原文 ↗", 8, su)
                    ])
                  ], 8, nu))), 128))
                ]);
              }), 128)),
              g("details", {
                ref_key: "originalDetails",
                ref: K,
                class: "er-original"
              }, [
                h[29] || (h[29] = g("summary", null, "查看这条记录的完整来源", -1)),
                (M(!0), I(J, null, me(Re.value.sources, (m) => (M(), I("div", {
                  key: m.field
                }, [
                  g("h4", null, [
                    be(A(f(m.field)) + " ", 1),
                    m.origin === "image_model" ? (M(), I("small", ou, "未核对的 AI 观察")) : Z("", !0)
                  ]),
                  g("p", null, [
                    (M(!0), I(J, null, me(F(m.text, m.field), (k, j) => (M(), I(J, { key: j }, [
                      k.hit ? (M(), I("mark", ru, A(k.text), 1)) : (M(), I(J, { key: 1 }, [
                        be(A(k.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                Re.value.generated ? (M(), I("div", lu, [
                  h[28] || (h[28] = g("h4", null, [
                    be("AI 整理 / 保存正文 "),
                    g("small", null, "不作为用户原话证据")
                  ], -1)),
                  g("p", null, A(Re.value.generated), 1)
                ])) : Z("", !0),
                Re.value.sources.some((m) => m.origin === "user") ? Z("", !0) : (M(), I("p", iu, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              g("div", au, [
                h[32] || (h[32] = g("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                g("div", cu, [
                  On(g("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": h[6] || (h[6] = (m) => gt.value = m),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [Ss, gt.value]
                  ]),
                  g("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: rl
                  }, [...h[30] || (h[30] = [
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
                    be(),
                    g("span", null, "收入可核验回忆卡", -1)
                  ])])
                ]),
                Vt.value ? (M(), I("p", uu, [
                  be(A(Vt.value) + " ", 1),
                  qt.value ? (M(), I("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: h[7] || (h[7] = (m) => ao(qt.value))
                  }, [...h[31] || (h[31] = [
                    Co('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])])) : Z("", !0)
                ])) : Z("", !0)
              ])
            ], 64)) : (M(), I("p", fu, "选一条候选记录查看证据。"))
          ], 512)
        ])) : Z("", !0),
        R.value ? (M(), I("section", du, [
          g("h3", null, A(((O = R.value.clarification) == null ? void 0 : O.question) || "有什么线索需要调整？"), 1),
          g("div", hu, [
            (M(!0), I(J, null, me(((q = R.value.clarification) == null ? void 0 : q.options) ?? [], (m, k) => (M(), I("button", {
              key: k,
              class: "er-option",
              disabled: l.value,
              onClick: (j) => co(m.text)
            }, A(m.label), 9, pu))), 128))
          ]),
          g("form", {
            onSubmit: h[9] || (h[9] = Wt((m) => s.value.trim() && co(s.value.trim()), ["prevent"]))
          }, [
            h[35] || (h[35] = g("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            g("div", mu, [
              On(g("input", {
                id: "er-correction",
                "onUpdate:modelValue": h[8] || (h[8] = (m) => s.value = m),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, gu), [
                [Ss, s.value]
              ]),
              g("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, [...h[34] || (h[34] = [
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
                be(),
                g("span", null, "语音纠正", -1)
              ])], 8, vu),
              g("button", {
                class: "er-primary",
                disabled: l.value || !s.value.trim()
              }, "调整后重新查找", 8, yu)
            ]),
            h[36] || (h[36] = g("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          h[37] || (h[37] = g("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : Z("", !0),
        pt.value.length ? (M(), I("section", _u, [
          g("div", bu, [
            g("h3", null, [
              h[38] || (h[38] = be("已保存的可核验回忆卡 ", -1)),
              g("span", null, A(pt.value.length), 1)
            ]),
            h[39] || (h[39] = g("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          Be.value ? (M(), I("p", wu, A(Be.value), 1)) : Z("", !0),
          g("div", xu, [
            (M(!0), I(J, null, me(pt.value, (m) => {
              var k, j, de;
              return M(), I("article", {
                key: m.id,
                class: "er-saved-card",
                "data-freshness": ((k = mt.value[m.id]) == null ? void 0 : k.state) ?? "valid"
              }, [
                g("div", Cu, [
                  g("span", ku, A(m.memoryDate) + " · " + A(m.memoryTitle), 1),
                  g("span", {
                    class: "er-fresh-tag",
                    "data-state": ((j = mt.value[m.id]) == null ? void 0 : j.state) ?? "valid"
                  }, A(((de = mt.value[m.id]) == null ? void 0 : de.reason) ?? "原文指纹一致 · 引文有效"), 9, Mu)
                ]),
                g("p", Eu, "线索：" + A(m.query), 1),
                m.resolutionNote ? (M(), I("p", Iu, "备注：" + A(m.resolutionNote), 1)) : Z("", !0),
                (M(!0), I(J, null, me(m.quotes.filter((se) => se.quote).slice(0, 2), (se, ae) => (M(), I("blockquote", {
                  key: ae,
                  class: "er-saved-quote"
                }, "“" + A(se.quote) + "”", 1))), 128)),
                g("div", Tu, [
                  g("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (se) => cs(m)
                  }, A(et.value === m.id ? "核验中…" : "重新核验"), 9, Au),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (se) => ao(m)
                  }, [...h[40] || (h[40] = [
                    Co('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])], 8, Ou),
                  m.demo ? Z("", !0) : (M(), I("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: (se) => ll(m)
                  }, "查看原文", 8, $u)),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (se) => il(m.id)
                  }, "删除", 8, Ru)
                ])
              ], 8, Su);
            }), 128))
          ])
        ])) : Z("", !0),
        Y.value.length ? (M(), I("details", Fu, [
          g("summary", null, "为什么这样判断 · 查看真实工具执行（" + A(Y.value.length) + " 次）", 1),
          g("ol", null, [
            (M(!0), I(J, null, me(Y.value, (m, k) => (M(), I("li", { key: k }, [
              g("strong", null, A(m.name), 1),
              g("span", null, A(m.result) + " · " + A(m.time) + "ms", 1),
              g("code", null, A(m.args), 1)
            ]))), 128))
          ]),
          h[41] || (h[41] = g("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : Z("", !0),
        r.value && !R.value && !l.value && !a.value ? (M(), I("p", Nu, "上次线索：" + A(r.value), 1)) : Z("", !0)
      ], 2);
    };
  }
}), Go = document.getElementById("evidenceWorkspace");
Go && (wa(Lu).mount(Go), window.LuminaEvidence = { version: "0.1.0" });
