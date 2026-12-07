/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function xs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ae = {}, qt = [], $t = () => {
}, Io = () => !1, Nn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ss = (e) => e.startsWith("onUpdate:"), Xe = Object.assign, Ao = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Br = Object.prototype.hasOwnProperty, oe = (e, t) => Br.call(e, t), X = Array.isArray, Ut = (e) => Ln(e) === "[object Map]", Oo = (e) => Ln(e) === "[object Set]", re = (e) => typeof e == "function", pe = (e) => typeof e == "string", wt = (e) => typeof e == "symbol", de = (e) => e !== null && typeof e == "object", Ro = (e) => (de(e) || re(e)) && re(e.then) && re(e.catch), $o = Object.prototype.toString, Ln = (e) => $o.call(e), jr = (e) => Ln(e).slice(8, -1), Fo = (e) => Ln(e) === "[object Object]", Cs = (e) => pe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ xs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Dn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Vr = /-\w/g, mt = Dn(
  (e) => e.replace(Vr, (t) => t.slice(1).toUpperCase())
), Hr = /\B([A-Z])/g, xt = Dn(
  (e) => e.replace(Hr, "-$1").toLowerCase()
), No = Dn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Xn = Dn(
  (e) => e ? `on${No(e)}` : ""
), pt = (e, t) => !Object.is(e, t), Sn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Lo = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Ms = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ws;
const Pn = () => Ws || (Ws = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Es(e) {
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = pe(s) ? Wr(s) : Es(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (pe(e) || de(e))
    return e;
}
const qr = /;(?![^(]*\))/g, Ur = /:([^]+)/, Kr = /\/\*[^]*?\*\//g;
function Wr(e) {
  const t = {};
  return e.replace(Kr, "").split(qr).forEach((n) => {
    if (n) {
      const s = n.split(Ur);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Fe(e) {
  let t = "";
  if (pe(e))
    t = e;
  else if (X(e))
    for (let n = 0; n < e.length; n++) {
      const s = Fe(e[n]);
      s && (t += s + " ");
    }
  else if (de(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Xr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", zr = /* @__PURE__ */ xs(Xr);
function Do(e) {
  return !!e || e === "";
}
const Po = (e) => !!(e && e.__v_isRef === !0), A = (e) => pe(e) ? e : e == null ? "" : X(e) || de(e) && (e.toString === $o || !re(e.toString)) ? Po(e) ? A(e.value) : JSON.stringify(e, Bo, 2) : String(e), Bo = (e, t) => Po(t) ? Bo(e, t.value) : Ut(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[zn(s, r) + " =>"] = o, n),
    {}
  )
} : Oo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => zn(n))
} : wt(t) ? zn(t) : de(t) && !X(t) && !Fo(t) ? String(t) : t, zn = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    wt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Te;
class Gr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Te, !t && Te && (this.index = (Te.scopes || (Te.scopes = [])).push(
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
      const n = Te;
      try {
        return Te = this, t();
      } finally {
        Te = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Te, Te = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Te = this.prevScope, this.prevScope = void 0);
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
function Jr() {
  return Te;
}
let le;
const Gn = /* @__PURE__ */ new WeakSet();
class jo {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Te && Te.active && Te.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Gn.has(this) && (Gn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ho(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Xs(this), qo(this);
    const t = le, n = Pe;
    le = this, Pe = !0;
    try {
      return this.fn();
    } finally {
      Uo(this), le = t, Pe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Is(t);
      this.deps = this.depsTail = void 0, Xs(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Gn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    is(this) && this.run();
  }
  get dirty() {
    return is(this);
  }
}
let Vo = 0, en, tn;
function Ho(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = tn, tn = e;
    return;
  }
  e.next = en, en = e;
}
function ks() {
  Vo++;
}
function Ts() {
  if (--Vo > 0)
    return;
  if (tn) {
    let t = tn;
    for (tn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; en; ) {
    let t = en;
    for (en = void 0; t; ) {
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
function qo(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Uo(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), Is(s), Yr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ko(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ko(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ln) || (e.globalVersion = ln, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !is(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = le, s = Pe;
  le = e, Pe = !0;
  try {
    qo(e);
    const o = e.fn(e._value);
    (t.version === 0 || pt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    le = n, Pe = s, Uo(e), e.flags &= -3;
  }
}
function Is(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Is(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Yr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Pe = !0;
const Wo = [];
function gt() {
  Wo.push(Pe), Pe = !1;
}
function vt() {
  const e = Wo.pop();
  Pe = e === void 0 ? !0 : e;
}
function Xs(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = le;
    le = void 0;
    try {
      t();
    } finally {
      le = n;
    }
  }
}
let ln = 0;
class Qr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class As {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!le || !Pe || le === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== le)
      n = this.activeLink = new Qr(le, this), le.deps ? (n.prevDep = le.depsTail, le.depsTail.nextDep = n, le.depsTail = n) : le.deps = le.depsTail = n, Xo(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = le.depsTail, n.nextDep = void 0, le.depsTail.nextDep = n, le.depsTail = n, le.deps === n && (le.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, ln++, this.notify(t);
  }
  notify(t) {
    ks();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ts();
    }
  }
}
function Xo(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Xo(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const as = /* @__PURE__ */ new WeakMap(), Ft = Symbol(
  ""
), cs = Symbol(
  ""
), an = Symbol(
  ""
);
function ye(e, t, n) {
  if (Pe && le) {
    let s = as.get(e);
    s || as.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new As()), o.map = s, o.key = n), o.track();
  }
}
function Ze(e, t, n, s, o, r) {
  const l = as.get(e);
  if (!l) {
    ln++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (ks(), t === "clear")
    l.forEach(i);
  else {
    const a = X(e), f = a && Cs(n);
    if (a && n === "length") {
      const u = Number(s);
      l.forEach((h, y) => {
        (y === "length" || y === an || !wt(y) && y >= u) && i(h);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && i(l.get(n)), f && i(l.get(an)), t) {
        case "add":
          a ? f && i(l.get("length")) : (i(l.get(Ft)), Ut(e) && i(l.get(cs)));
          break;
        case "delete":
          a || (i(l.get(Ft)), Ut(e) && i(l.get(cs)));
          break;
        case "set":
          Ut(e) && i(l.get(Ft));
          break;
      }
  }
  Ts();
}
function Bt(e) {
  const t = Z(e);
  return t === e ? t : (ye(t, "iterate", an), Le(e) ? t : t.map(ge));
}
function Bn(e) {
  return ye(e = Z(e), "iterate", an), e;
}
const Zr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Jn(this, Symbol.iterator, ge);
  },
  concat(...e) {
    return Bt(this).concat(
      ...e.map((t) => X(t) ? Bt(t) : t)
    );
  },
  entries() {
    return Jn(this, "entries", (e) => (e[1] = ge(e[1]), e));
  },
  every(e, t) {
    return Ye(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ye(this, "filter", e, t, (n) => n.map(ge), arguments);
  },
  find(e, t) {
    return Ye(this, "find", e, t, ge, arguments);
  },
  findIndex(e, t) {
    return Ye(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ye(this, "findLast", e, t, ge, arguments);
  },
  findLastIndex(e, t) {
    return Ye(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ye(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Yn(this, "includes", e);
  },
  indexOf(...e) {
    return Yn(this, "indexOf", e);
  },
  join(e) {
    return Bt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Yn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ye(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Jt(this, "pop");
  },
  push(...e) {
    return Jt(this, "push", e);
  },
  reduce(e, ...t) {
    return zs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return zs(this, "reduceRight", e, t);
  },
  shift() {
    return Jt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ye(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Jt(this, "splice", e);
  },
  toReversed() {
    return Bt(this).toReversed();
  },
  toSorted(e) {
    return Bt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Bt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Jt(this, "unshift", e);
  },
  values() {
    return Jn(this, "values", ge);
  }
};
function Jn(e, t, n) {
  const s = Bn(e), o = s[t]();
  return s !== e && !Le(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const el = Array.prototype;
function Ye(e, t, n, s, o, r) {
  const l = Bn(e), i = l !== e && !Le(e), a = l[t];
  if (a !== el[t]) {
    const h = a.apply(e, r);
    return i ? ge(h) : h;
  }
  let f = n;
  l !== e && (i ? f = function(h, y) {
    return n.call(this, ge(h), y, e);
  } : n.length > 2 && (f = function(h, y) {
    return n.call(this, h, y, e);
  }));
  const u = a.call(l, f, s);
  return i && o ? o(u) : u;
}
function zs(e, t, n, s) {
  const o = Bn(e);
  let r = n;
  return o !== e && (Le(e) ? n.length > 3 && (r = function(l, i, a) {
    return n.call(this, l, i, a, e);
  }) : r = function(l, i, a) {
    return n.call(this, l, ge(i), a, e);
  }), o[t](r, ...s);
}
function Yn(e, t, n) {
  const s = Z(e);
  ye(s, "iterate", an);
  const o = s[t](...n);
  return (o === -1 || o === !1) && $s(n[0]) ? (n[0] = Z(n[0]), s[t](...n)) : o;
}
function Jt(e, t, n = []) {
  gt(), ks();
  const s = Z(e)[t].apply(e, n);
  return Ts(), vt(), s;
}
const tl = /* @__PURE__ */ xs("__proto__,__v_isRef,__isVue"), zo = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(wt)
);
function nl(e) {
  wt(e) || (e = String(e));
  const t = Z(this);
  return ye(t, "has", e), t.hasOwnProperty(e);
}
class Go {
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
      return s === (o ? r ? dl : Zo : r ? Qo : Yo).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = X(t);
    if (!o) {
      let a;
      if (l && (a = Zr[n]))
        return a;
      if (n === "hasOwnProperty")
        return nl;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ce(t) ? t : s
    );
    if ((wt(n) ? zo.has(n) : tl(n)) || (o || ye(t, "get", n), r))
      return i;
    if (Ce(i)) {
      const a = l && Cs(n) ? i : i.value;
      return o && de(a) ? fs(a) : a;
    }
    return de(i) ? o ? fs(i) : er(i) : i;
  }
}
class Jo extends Go {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let r = t[n];
    if (!this._isShallow) {
      const a = _t(r);
      if (!Le(s) && !_t(s) && (r = Z(r), s = Z(s)), !X(t) && Ce(r) && !Ce(s))
        return a || (r.value = s), !0;
    }
    const l = X(t) && Cs(n) ? Number(n) < t.length : oe(t, n), i = Reflect.set(
      t,
      n,
      s,
      Ce(t) ? t : o
    );
    return t === Z(o) && (l ? pt(s, r) && Ze(t, "set", n, s) : Ze(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = oe(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && Ze(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!wt(n) || !zo.has(n)) && ye(t, "has", n), s;
  }
  ownKeys(t) {
    return ye(
      t,
      "iterate",
      X(t) ? "length" : Ft
    ), Reflect.ownKeys(t);
  }
}
class sl extends Go {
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
const ol = /* @__PURE__ */ new Jo(), rl = /* @__PURE__ */ new sl(), ll = /* @__PURE__ */ new Jo(!0);
const us = (e) => e, _n = (e) => Reflect.getPrototypeOf(e);
function il(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = Z(o), l = Ut(r), i = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, f = o[e](...s), u = n ? us : t ? kn : ge;
    return !t && ye(
      r,
      "iterate",
      a ? cs : Ft
    ), {
      // iterator protocol
      next() {
        const { value: h, done: y } = f.next();
        return y ? { value: h, done: y } : {
          value: i ? [u(h[0]), u(h[1])] : u(h),
          done: y
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function yn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function al(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, l = Z(r), i = Z(o);
      e || (pt(o, i) && ye(l, "get", o), ye(l, "get", i));
      const { has: a } = _n(l), f = t ? us : e ? kn : ge;
      if (a.call(l, o))
        return f(r.get(o));
      if (a.call(l, i))
        return f(r.get(i));
      r !== l && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && ye(Z(o), "iterate", Ft), o.size;
    },
    has(o) {
      const r = this.__v_raw, l = Z(r), i = Z(o);
      return e || (pt(o, i) && ye(l, "has", o), ye(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, a = Z(i), f = t ? us : e ? kn : ge;
      return !e && ye(a, "iterate", Ft), i.forEach((u, h) => o.call(r, f(u), f(h), l));
    }
  };
  return Xe(
    n,
    e ? {
      add: yn("add"),
      set: yn("set"),
      delete: yn("delete"),
      clear: yn("clear")
    } : {
      add(o) {
        !t && !Le(o) && !_t(o) && (o = Z(o));
        const r = Z(this);
        return _n(r).has.call(r, o) || (r.add(o), Ze(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !Le(r) && !_t(r) && (r = Z(r));
        const l = Z(this), { has: i, get: a } = _n(l);
        let f = i.call(l, o);
        f || (o = Z(o), f = i.call(l, o));
        const u = a.call(l, o);
        return l.set(o, r), f ? pt(r, u) && Ze(l, "set", o, r) : Ze(l, "add", o, r), this;
      },
      delete(o) {
        const r = Z(this), { has: l, get: i } = _n(r);
        let a = l.call(r, o);
        a || (o = Z(o), a = l.call(r, o)), i && i.call(r, o);
        const f = r.delete(o);
        return a && Ze(r, "delete", o, void 0), f;
      },
      clear() {
        const o = Z(this), r = o.size !== 0, l = o.clear();
        return r && Ze(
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
    n[o] = il(o, e, t);
  }), n;
}
function Os(e, t) {
  const n = al(e, t);
  return (s, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    oe(n, o) && o in s ? n : s,
    o,
    r
  );
}
const cl = {
  get: /* @__PURE__ */ Os(!1, !1)
}, ul = {
  get: /* @__PURE__ */ Os(!1, !0)
}, fl = {
  get: /* @__PURE__ */ Os(!0, !1)
};
const Yo = /* @__PURE__ */ new WeakMap(), Qo = /* @__PURE__ */ new WeakMap(), Zo = /* @__PURE__ */ new WeakMap(), dl = /* @__PURE__ */ new WeakMap();
function hl(e) {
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
function pl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : hl(jr(e));
}
function er(e) {
  return _t(e) ? e : Rs(
    e,
    !1,
    ol,
    cl,
    Yo
  );
}
function ml(e) {
  return Rs(
    e,
    !1,
    ll,
    ul,
    Qo
  );
}
function fs(e) {
  return Rs(
    e,
    !0,
    rl,
    fl,
    Zo
  );
}
function Rs(e, t, n, s, o) {
  if (!de(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = pl(e);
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
function Kt(e) {
  return _t(e) ? Kt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function _t(e) {
  return !!(e && e.__v_isReadonly);
}
function Le(e) {
  return !!(e && e.__v_isShallow);
}
function $s(e) {
  return e ? !!e.__v_raw : !1;
}
function Z(e) {
  const t = e && e.__v_raw;
  return t ? Z(t) : e;
}
function gl(e) {
  return !oe(e, "__v_skip") && Object.isExtensible(e) && Lo(e, "__v_skip", !0), e;
}
const ge = (e) => de(e) ? er(e) : e, kn = (e) => de(e) ? fs(e) : e;
function Ce(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function z(e) {
  return vl(e, !1);
}
function vl(e, t) {
  return Ce(e) ? e : new _l(e, t);
}
class _l {
  constructor(t, n) {
    this.dep = new As(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Z(t), this._value = n ? t : ge(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Le(t) || _t(t);
    t = s ? t : Z(t), pt(t, n) && (this._rawValue = t, this._value = s ? t : ge(t), this.dep.trigger());
  }
}
function yl(e) {
  return Ce(e) ? e.value : e;
}
const bl = {
  get: (e, t, n) => t === "__v_raw" ? e : yl(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Ce(o) && !Ce(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function tr(e) {
  return Kt(e) ? e : new Proxy(e, bl);
}
class wl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new As(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ln - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    le !== this)
      return Ho(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ko(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function xl(e, t, n = !1) {
  let s, o;
  return re(e) ? s = e : (s = e.get, o = e.set), new wl(s, o, n);
}
const bn = {}, Tn = /* @__PURE__ */ new WeakMap();
let Ot;
function Sl(e, t = !1, n = Ot) {
  if (n) {
    let s = Tn.get(n);
    s || Tn.set(n, s = []), s.push(e);
  }
}
function Cl(e, t, n = ae) {
  const { immediate: s, deep: o, once: r, scheduler: l, augmentJob: i, call: a } = n, f = (F) => o ? F : Le(F) || o === !1 || o === 0 ? et(F, 1) : et(F);
  let u, h, y, C, L = !1, $ = !1;
  if (Ce(e) ? (h = () => e.value, L = Le(e)) : Kt(e) ? (h = () => f(e), L = !0) : X(e) ? ($ = !0, L = e.some((F) => Kt(F) || Le(F)), h = () => e.map((F) => {
    if (Ce(F))
      return F.value;
    if (Kt(F))
      return f(F);
    if (re(F))
      return a ? a(F, 2) : F();
  })) : re(e) ? t ? h = a ? () => a(e, 2) : e : h = () => {
    if (y) {
      gt();
      try {
        y();
      } finally {
        vt();
      }
    }
    const F = Ot;
    Ot = u;
    try {
      return a ? a(e, 3, [C]) : e(C);
    } finally {
      Ot = F;
    }
  } : h = $t, t && o) {
    const F = h, ee = o === !0 ? 1 / 0 : o;
    h = () => et(F(), ee);
  }
  const W = Jr(), P = () => {
    u.stop(), W && W.active && Ao(W.effects, u);
  };
  if (r && t) {
    const F = t;
    t = (...ee) => {
      F(...ee), P();
    };
  }
  let V = $ ? new Array(e.length).fill(bn) : bn;
  const H = (F) => {
    if (!(!(u.flags & 1) || !u.dirty && !F))
      if (t) {
        const ee = u.run();
        if (o || L || ($ ? ee.some((te, J) => pt(te, V[J])) : pt(ee, V))) {
          y && y();
          const te = Ot;
          Ot = u;
          try {
            const J = [
              ee,
              // pass undefined as the old value when it's changed for the first time
              V === bn ? void 0 : $ && V[0] === bn ? [] : V,
              C
            ];
            V = ee, a ? a(t, 3, J) : (
              // @ts-expect-error
              t(...J)
            );
          } finally {
            Ot = te;
          }
        }
      } else
        u.run();
  };
  return i && i(H), u = new jo(h), u.scheduler = l ? () => l(H, !1) : H, C = (F) => Sl(F, !1, u), y = u.onStop = () => {
    const F = Tn.get(u);
    if (F) {
      if (a)
        a(F, 4);
      else
        for (const ee of F) ee();
      Tn.delete(u);
    }
  }, t ? s ? H(!0) : V = u.run() : l ? l(H.bind(null, !0), !0) : u.run(), P.pause = u.pause.bind(u), P.resume = u.resume.bind(u), P.stop = P, P;
}
function et(e, t = 1 / 0, n) {
  if (t <= 0 || !de(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Ce(e))
    et(e.value, t, n);
  else if (X(e))
    for (let s = 0; s < e.length; s++)
      et(e[s], t, n);
  else if (Oo(e) || Ut(e))
    e.forEach((s) => {
      et(s, t, n);
    });
  else if (Fo(e)) {
    for (const s in e)
      et(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && et(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function pn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    jn(o, t, n);
  }
}
function st(e, t, n, s) {
  if (re(e)) {
    const o = pn(e, t, n, s);
    return o && Ro(o) && o.catch((r) => {
      jn(r, t, n);
    }), o;
  }
  if (X(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(st(e[r], t, n, s));
    return o;
  }
}
function jn(e, t, n, s = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || ae;
  if (t) {
    let i = t.parent;
    const a = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const u = i.ec;
      if (u) {
        for (let h = 0; h < u.length; h++)
          if (u[h](e, a, f) === !1)
            return;
      }
      i = i.parent;
    }
    if (r) {
      gt(), pn(r, null, 10, [
        e,
        a,
        f
      ]), vt();
      return;
    }
  }
  Ml(e, n, o, s, l);
}
function Ml(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Se = [];
let Ke = -1;
const Wt = [];
let dt = null, Vt = 0;
const nr = /* @__PURE__ */ Promise.resolve();
let In = null;
function Rt(e) {
  const t = In || nr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function El(e) {
  let t = Ke + 1, n = Se.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Se[s], r = cn(o);
    r < e || r === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Fs(e) {
  if (!(e.flags & 1)) {
    const t = cn(e), n = Se[Se.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= cn(n) ? Se.push(e) : Se.splice(El(t), 0, e), e.flags |= 1, sr();
  }
}
function sr() {
  In || (In = nr.then(rr));
}
function kl(e) {
  X(e) ? Wt.push(...e) : dt && e.id === -1 ? dt.splice(Vt + 1, 0, e) : e.flags & 1 || (Wt.push(e), e.flags |= 1), sr();
}
function Gs(e, t, n = Ke + 1) {
  for (; n < Se.length; n++) {
    const s = Se[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Se.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function or(e) {
  if (Wt.length) {
    const t = [...new Set(Wt)].sort(
      (n, s) => cn(n) - cn(s)
    );
    if (Wt.length = 0, dt) {
      dt.push(...t);
      return;
    }
    for (dt = t, Vt = 0; Vt < dt.length; Vt++) {
      const n = dt[Vt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    dt = null, Vt = 0;
  }
}
const cn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function rr(e) {
  try {
    for (Ke = 0; Ke < Se.length; Ke++) {
      const t = Se[Ke];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), pn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ke < Se.length; Ke++) {
      const t = Se[Ke];
      t && (t.flags &= -2);
    }
    Ke = -1, Se.length = 0, or(), In = null, (Se.length || Wt.length) && rr();
  }
}
let Ne = null, lr = null;
function An(e) {
  const t = Ne;
  return Ne = e, lr = e && e.type.__scopeId || null, t;
}
function Tl(e, t = Ne, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && to(-1);
    const r = An(t);
    let l;
    try {
      l = e(...o);
    } finally {
      An(r), s._d && to(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function wn(e, t) {
  if (Ne === null)
    return e;
  const n = qn(Ne), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, l, i, a = ae] = t[o];
    r && (re(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && et(l), s.push({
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
function It(e, t, n, s) {
  const o = e.dirs, r = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    r && (i.oldValue = r[l].value);
    let a = i.dir[s];
    a && (gt(), st(a, n, 8, [
      e.el,
      i,
      e,
      t
    ]), vt());
  }
}
const Il = Symbol("_vte"), Al = (e) => e.__isTeleport, Ol = Symbol("_leaveCb");
function Ns(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ns(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Rl(e, t) {
  return re(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Xe({ name: e.name }, t, { setup: e })
  ) : e;
}
function $l(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const On = /* @__PURE__ */ new WeakMap();
function nn(e, t, n, s, o = !1) {
  if (X(e)) {
    e.forEach(
      (L, $) => nn(
        L,
        t && (X(t) ? t[$] : t),
        n,
        s,
        o
      )
    );
    return;
  }
  if (sn(s) && !o) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && nn(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? qn(s.component) : s.el, l = o ? null : r, { i, r: a } = e, f = t && t.r, u = i.refs === ae ? i.refs = {} : i.refs, h = i.setupState, y = Z(h), C = h === ae ? Io : (L) => oe(y, L);
  if (f != null && f !== a) {
    if (Js(t), pe(f))
      u[f] = null, C(f) && (h[f] = null);
    else if (Ce(f)) {
      f.value = null;
      const L = t;
      L.k && (u[L.k] = null);
    }
  }
  if (re(a))
    pn(a, i, 12, [l, u]);
  else {
    const L = pe(a), $ = Ce(a);
    if (L || $) {
      const W = () => {
        if (e.f) {
          const P = L ? C(a) ? h[a] : u[a] : a.value;
          if (o)
            X(P) && Ao(P, r);
          else if (X(P))
            P.includes(r) || P.push(r);
          else if (L)
            u[a] = [r], C(a) && (h[a] = u[a]);
          else {
            const V = [r];
            a.value = V, e.k && (u[e.k] = V);
          }
        } else L ? (u[a] = l, C(a) && (h[a] = l)) : $ && (a.value = l, e.k && (u[e.k] = l));
      };
      if (l) {
        const P = () => {
          W(), On.delete(e);
        };
        P.id = -1, On.set(e, P), Ie(P, n);
      } else
        Js(e), W();
    }
  }
}
function Js(e) {
  const t = On.get(e);
  t && (t.flags |= 8, On.delete(e));
}
Pn().requestIdleCallback;
Pn().cancelIdleCallback;
const sn = (e) => !!e.type.__asyncLoader, Fl = (e) => e.type.__isKeepAlive;
function Nl(e, t, n = bt, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      gt();
      const i = Bs(n), a = st(t, n, e, l);
      return i(), vt(), a;
    });
    return s ? o.unshift(r) : o.push(r), r;
  }
}
const ir = (e) => (t, n = bt) => {
  (!fn || e === "sp") && Nl(e, (...s) => t(...s), n);
}, Ll = ir("m"), Dl = ir("um"), Pl = Symbol.for("v-ndc");
function fe(e, t, n, s) {
  let o;
  const r = n, l = X(e);
  if (l || pe(e)) {
    const i = l && Kt(e);
    let a = !1, f = !1;
    i && (a = !Le(e), f = _t(e), e = Bn(e)), o = new Array(e.length);
    for (let u = 0, h = e.length; u < h; u++)
      o[u] = t(
        a ? f ? kn(ge(e[u])) : ge(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let i = 0; i < e; i++)
      o[i] = t(i + 1, i, void 0, r);
  } else if (de(e))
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
const ds = (e) => e ? xr(e) ? qn(e) : ds(e.parent) : null, on = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Xe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ds(e.parent),
    $root: (e) => ds(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Fs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Rt.bind(e.proxy)),
    $watch: (e) => $t
  })
), Qn = (e, t) => e !== ae && !e.__isScriptSetup && oe(e, t), Bl = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: l, type: i, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const C = l[t];
      if (C !== void 0)
        switch (C) {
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
        if (Qn(s, t))
          return l[t] = 1, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && oe(f, t)
        )
          return l[t] = 3, r[t];
        if (n !== ae && oe(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const u = on[t];
    let h, y;
    if (u)
      return t === "$attrs" && ye(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (h = i.__cssModules) && (h = h[t])
    )
      return h;
    if (n !== ae && oe(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      y = a.config.globalProperties, oe(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: r } = e;
    return Qn(o, t) ? (o[t] = n, !0) : oe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: r, type: l }
  }, i) {
    let a, f;
    return !!(n[i] || Qn(t, i) || (a = r[0]) && oe(a, i) || oe(s, i) || oe(on, i) || oe(o.config.globalProperties, i) || (f = l.__cssModules) && f[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : oe(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function ar() {
  return {
    app: null,
    config: {
      isNativeTag: Io,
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
let jl = 0;
function Vl(e, t) {
  return function(s, o = null) {
    re(s) || (s = Xe({}, s)), o != null && !de(o) && (o = null);
    const r = ar(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const f = r.app = {
      _uid: jl++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: Mi,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...h) {
        return l.has(u) || (u && re(u.install) ? (l.add(u), u.install(f, ...h)) : re(u) && (l.add(u), u(f, ...h))), f;
      },
      mixin(u) {
        return f;
      },
      component(u, h) {
        return h ? (r.components[u] = h, f) : r.components[u];
      },
      directive(u, h) {
        return h ? (r.directives[u] = h, f) : r.directives[u];
      },
      mount(u, h, y) {
        if (!a) {
          const C = f._ceVNode || nt(s, o);
          return C.appContext = r, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(C, u, y), a = !0, f._container = u, u.__vue_app__ = f, qn(C.component);
        }
      },
      onUnmount(u) {
        i.push(u);
      },
      unmount() {
        a && (st(
          i,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(u, h) {
        return r.provides[u] = h, f;
      },
      runWithContext(u) {
        const h = Xt;
        Xt = f;
        try {
          return u();
        } finally {
          Xt = h;
        }
      }
    };
    return f;
  };
}
let Xt = null;
function Hl(e, t, n = !1) {
  const s = yi();
  if (s || Xt) {
    let o = Xt ? Xt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && re(t) ? t.call(s && s.proxy) : t;
  }
}
const cr = {}, ur = () => Object.create(cr), fr = (e) => Object.getPrototypeOf(e) === cr;
function ql(e, t, n, s = !1) {
  const o = {}, r = ur();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), dr(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  n ? e.props = s ? o : ml(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function Ul(e, t, n, s) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, i = Z(o), [a] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const u = e.vnode.dynamicProps;
      for (let h = 0; h < u.length; h++) {
        let y = u[h];
        if (Vn(e.emitsOptions, y))
          continue;
        const C = t[y];
        if (a)
          if (oe(r, y))
            C !== r[y] && (r[y] = C, f = !0);
          else {
            const L = mt(y);
            o[L] = hs(
              a,
              i,
              L,
              C,
              e,
              !1
            );
          }
        else
          C !== r[y] && (r[y] = C, f = !0);
      }
    }
  } else {
    dr(e, t, o, r) && (f = !0);
    let u;
    for (const h in i)
      (!t || // for camelCase
      !oe(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = xt(h)) === h || !oe(t, u))) && (a ? n && // for camelCase
      (n[h] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[h] = hs(
        a,
        i,
        h,
        void 0,
        e,
        !0
      )) : delete o[h]);
    if (r !== i)
      for (const h in r)
        (!t || !oe(t, h)) && (delete r[h], f = !0);
  }
  f && Ze(e.attrs, "set", "");
}
function dr(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let a in t) {
      if (Zt(a))
        continue;
      const f = t[a];
      let u;
      o && oe(o, u = mt(a)) ? !r || !r.includes(u) ? n[u] = f : (i || (i = {}))[u] = f : Vn(e.emitsOptions, a) || (!(a in s) || f !== s[a]) && (s[a] = f, l = !0);
    }
  if (r) {
    const a = Z(n), f = i || ae;
    for (let u = 0; u < r.length; u++) {
      const h = r[u];
      n[h] = hs(
        o,
        a,
        h,
        f[h],
        e,
        !oe(f, h)
      );
    }
  }
  return l;
}
function hs(e, t, n, s, o, r) {
  const l = e[n];
  if (l != null) {
    const i = oe(l, "default");
    if (i && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && re(a)) {
        const { propsDefaults: f } = o;
        if (n in f)
          s = f[n];
        else {
          const u = Bs(o);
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
    ] && (s === "" || s === xt(n)) && (s = !0));
  }
  return s;
}
function Kl(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return de(e) && s.set(e, qt), qt;
  if (X(r))
    for (let f = 0; f < r.length; f++) {
      const u = mt(r[f]);
      Ys(u) && (l[u] = ae);
    }
  else if (r)
    for (const f in r) {
      const u = mt(f);
      if (Ys(u)) {
        const h = r[f], y = l[u] = X(h) || re(h) ? { type: h } : Xe({}, h), C = y.type;
        let L = !1, $ = !0;
        if (X(C))
          for (let W = 0; W < C.length; ++W) {
            const P = C[W], V = re(P) && P.name;
            if (V === "Boolean") {
              L = !0;
              break;
            } else V === "String" && ($ = !1);
          }
        else
          L = re(C) && C.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = L, y[
          1
          /* shouldCastTrue */
        ] = $, (L || oe(y, "default")) && i.push(u);
      }
    }
  const a = [l, i];
  return de(e) && s.set(e, a), a;
}
function Ys(e) {
  return e[0] !== "$" && !Zt(e);
}
const Ls = (e) => e === "_" || e === "_ctx" || e === "$stable", Ds = (e) => X(e) ? e.map(We) : [We(e)], Wl = (e, t, n) => {
  if (t._n)
    return t;
  const s = Tl((...o) => Ds(t(...o)), n);
  return s._c = !1, s;
}, hr = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (Ls(o)) continue;
    const r = e[o];
    if (re(r))
      t[o] = Wl(o, r, s);
    else if (r != null) {
      const l = Ds(r);
      t[o] = () => l;
    }
  }
}, pr = (e, t) => {
  const n = Ds(t);
  e.slots.default = () => n;
}, mr = (e, t, n) => {
  for (const s in t)
    (n || !Ls(s)) && (e[s] = t[s]);
}, Xl = (e, t, n) => {
  const s = e.slots = ur();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (mr(s, t, n), n && Lo(s, "_", o, !0)) : hr(t, s);
  } else t && pr(e, t);
}, zl = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, l = ae;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : mr(o, t, n) : (r = !t.$stable, hr(t, o)), l = t;
  } else t && (pr(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !Ls(i) && l[i] == null && delete o[i];
}, Ie = ui;
function Gl(e) {
  return Jl(e);
}
function Jl(e, t) {
  const n = Pn();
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
    parentNode: h,
    nextSibling: y,
    setScopeId: C = $t,
    insertStaticContent: L
  } = e, $ = (c, d, v, S = null, w = null, b = null, O = void 0, M = null, E = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !Yt(c, d) && (S = Pt(c), Ve(c, w, b, !0), c = null), d.patchFlag === -2 && (E = !1, d.dynamicChildren = null);
    const { type: x, ref: D, shapeFlag: R } = d;
    switch (x) {
      case Hn:
        W(c, d, v, S);
        break;
      case yt:
        P(c, d, v, S);
        break;
      case es:
        c == null && V(d, v, S, O);
        break;
      case G:
        ot(
          c,
          d,
          v,
          S,
          w,
          b,
          O,
          M,
          E
        );
        break;
      default:
        R & 1 ? ee(
          c,
          d,
          v,
          S,
          w,
          b,
          O,
          M,
          E
        ) : R & 6 ? Nt(
          c,
          d,
          v,
          S,
          w,
          b,
          O,
          M,
          E
        ) : (R & 64 || R & 128) && x.process(
          c,
          d,
          v,
          S,
          w,
          b,
          O,
          M,
          E,
          Et
        );
    }
    D != null && w ? nn(D, c && c.ref, b, d || c, !d) : D == null && c && c.ref != null && nn(c.ref, null, b, c, !0);
  }, W = (c, d, v, S) => {
    if (c == null)
      s(
        d.el = i(d.children),
        v,
        S
      );
    else {
      const w = d.el = c.el;
      d.children !== c.children && f(w, d.children);
    }
  }, P = (c, d, v, S) => {
    c == null ? s(
      d.el = a(d.children || ""),
      v,
      S
    ) : d.el = c.el;
  }, V = (c, d, v, S) => {
    [c.el, c.anchor] = L(
      c.children,
      d,
      v,
      S,
      c.el,
      c.anchor
    );
  }, H = ({ el: c, anchor: d }, v, S) => {
    let w;
    for (; c && c !== d; )
      w = y(c), s(c, v, S), c = w;
    s(d, v, S);
  }, F = ({ el: c, anchor: d }) => {
    let v;
    for (; c && c !== d; )
      v = y(c), o(c), c = v;
    o(d);
  }, ee = (c, d, v, S, w, b, O, M, E) => {
    if (d.type === "svg" ? O = "svg" : d.type === "math" && (O = "mathml"), c == null)
      te(
        d,
        v,
        S,
        w,
        b,
        O,
        M,
        E
      );
    else {
      const x = c.el && c.el._isVueCE ? c.el : null;
      try {
        x && x._beginPatch(), ie(
          c,
          d,
          w,
          b,
          O,
          M,
          E
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, te = (c, d, v, S, w, b, O, M) => {
    let E, x;
    const { props: D, shapeFlag: R, transition: N, dirs: B } = c;
    if (E = c.el = l(
      c.type,
      b,
      D && D.is,
      D
    ), R & 8 ? u(E, c.children) : R & 16 && ce(
      c.children,
      E,
      null,
      S,
      w,
      Zn(c, b),
      O,
      M
    ), B && It(c, null, S, "created"), J(E, c, c.scopeId, O, S), D) {
      for (const ne in D)
        ne !== "value" && !Zt(ne) && r(E, ne, null, D[ne], b, S);
      "value" in D && r(E, "value", null, D.value, b), (x = D.onVnodeBeforeMount) && Ue(x, S, c);
    }
    B && It(c, null, S, "beforeMount");
    const K = Yl(w, N);
    K && N.beforeEnter(E), s(E, d, v), ((x = D && D.onVnodeMounted) || K || B) && Ie(() => {
      x && Ue(x, S, c), K && N.enter(E), B && It(c, null, S, "mounted");
    }, w);
  }, J = (c, d, v, S, w) => {
    if (v && C(c, v), S)
      for (let b = 0; b < S.length; b++)
        C(c, S[b]);
    if (w) {
      let b = w.subTree;
      if (d === b || _r(b.type) && (b.ssContent === d || b.ssFallback === d)) {
        const O = w.vnode;
        J(
          c,
          O,
          O.scopeId,
          O.slotScopeIds,
          w.parent
        );
      }
    }
  }, ce = (c, d, v, S, w, b, O, M, E = 0) => {
    for (let x = E; x < c.length; x++) {
      const D = c[x] = M ? ht(c[x]) : We(c[x]);
      $(
        null,
        D,
        d,
        v,
        S,
        w,
        b,
        O,
        M
      );
    }
  }, ie = (c, d, v, S, w, b, O) => {
    const M = d.el = c.el;
    let { patchFlag: E, dynamicChildren: x, dirs: D } = d;
    E |= c.patchFlag & 16;
    const R = c.props || ae, N = d.props || ae;
    let B;
    if (v && At(v, !1), (B = N.onVnodeBeforeUpdate) && Ue(B, v, d, c), D && It(d, c, v, "beforeUpdate"), v && At(v, !0), (R.innerHTML && N.innerHTML == null || R.textContent && N.textContent == null) && u(M, ""), x ? Me(
      c.dynamicChildren,
      x,
      M,
      v,
      S,
      Zn(d, w),
      b
    ) : O || it(
      c,
      d,
      M,
      null,
      v,
      S,
      Zn(d, w),
      b,
      !1
    ), E > 0) {
      if (E & 16)
        Be(M, R, N, v, w);
      else if (E & 2 && R.class !== N.class && r(M, "class", null, N.class, w), E & 4 && r(M, "style", R.style, N.style, w), E & 8) {
        const K = d.dynamicProps;
        for (let ne = 0; ne < K.length; ne++) {
          const Q = K[ne], _e = R[Q], me = N[Q];
          (me !== _e || Q === "value") && r(M, Q, _e, me, w, v);
        }
      }
      E & 1 && c.children !== d.children && u(M, d.children);
    } else !O && x == null && Be(M, R, N, v, w);
    ((B = N.onVnodeUpdated) || D) && Ie(() => {
      B && Ue(B, v, d, c), D && It(d, c, v, "updated");
    }, S);
  }, Me = (c, d, v, S, w, b, O) => {
    for (let M = 0; M < d.length; M++) {
      const E = c[M], x = d[M], D = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        E.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (E.type === G || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Yt(E, x) || // - In the case of a component, it could contain anything.
        E.shapeFlag & 198) ? h(E.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      $(
        E,
        x,
        D,
        null,
        S,
        w,
        b,
        O,
        !0
      );
    }
  }, Be = (c, d, v, S, w) => {
    if (d !== v) {
      if (d !== ae)
        for (const b in d)
          !Zt(b) && !(b in v) && r(
            c,
            b,
            d[b],
            null,
            w,
            S
          );
      for (const b in v) {
        if (Zt(b)) continue;
        const O = v[b], M = d[b];
        O !== M && b !== "value" && r(c, b, M, O, w, S);
      }
      "value" in v && r(c, "value", d.value, v.value, w);
    }
  }, ot = (c, d, v, S, w, b, O, M, E) => {
    const x = d.el = c ? c.el : i(""), D = d.anchor = c ? c.anchor : i("");
    let { patchFlag: R, dynamicChildren: N, slotScopeIds: B } = d;
    B && (M = M ? M.concat(B) : B), c == null ? (s(x, v, S), s(D, v, S), ce(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      v,
      D,
      w,
      b,
      O,
      M,
      E
    )) : R > 0 && R & 64 && N && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (Me(
      c.dynamicChildren,
      N,
      v,
      w,
      b,
      O,
      M
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || w && d === w.subTree) && gr(
      c,
      d,
      !0
      /* shallow */
    )) : it(
      c,
      d,
      v,
      D,
      w,
      b,
      O,
      M,
      E
    );
  }, Nt = (c, d, v, S, w, b, O, M, E) => {
    d.slotScopeIds = M, c == null ? d.shapeFlag & 512 ? w.ctx.activate(
      d,
      v,
      S,
      O,
      E
    ) : rt(
      d,
      v,
      S,
      w,
      b,
      O,
      E
    ) : ve(c, d, E);
  }, rt = (c, d, v, S, w, b, O) => {
    const M = c.component = _i(
      c,
      S,
      w
    );
    if (Fl(c) && (M.ctx.renderer = Et), bi(M, !1, O), M.asyncDep) {
      if (w && w.registerDep(M, St, O), !c.el) {
        const E = M.subTree = nt(yt);
        P(null, E, d, v), c.placeholder = E.el;
      }
    } else
      St(
        M,
        c,
        d,
        v,
        w,
        b,
        O
      );
  }, ve = (c, d, v) => {
    const S = d.component = c.component;
    if (ai(c, d, v))
      if (S.asyncDep && !S.asyncResolved) {
        lt(S, d, v);
        return;
      } else
        S.next = d, S.update();
    else
      d.el = c.el, S.vnode = d;
  }, St = (c, d, v, S, w, b, O) => {
    const M = () => {
      if (c.isMounted) {
        let { next: R, bu: N, u: B, parent: K, vnode: ne } = c;
        {
          const Re = vr(c);
          if (Re) {
            R && (R.el = ne.el, lt(c, R, O)), Re.asyncDep.then(() => {
              c.isUnmounted || M();
            });
            return;
          }
        }
        let Q = R, _e;
        At(c, !1), R ? (R.el = ne.el, lt(c, R, O)) : R = ne, N && Sn(N), (_e = R.props && R.props.onVnodeBeforeUpdate) && Ue(_e, K, R, ne), At(c, !0);
        const me = Zs(c), be = c.subTree;
        c.subTree = me, $(
          be,
          me,
          // parent may have changed if it's in a teleport
          h(be.el),
          // anchor may have changed if it's in a fragment
          Pt(be),
          c,
          w,
          b
        ), R.el = me.el, Q === null && ci(c, me.el), B && Ie(B, w), (_e = R.props && R.props.onVnodeUpdated) && Ie(
          () => Ue(_e, K, R, ne),
          w
        );
      } else {
        let R;
        const { el: N, props: B } = d, { bm: K, m: ne, parent: Q, root: _e, type: me } = c, be = sn(d);
        At(c, !1), K && Sn(K), !be && (R = B && B.onVnodeBeforeMount) && Ue(R, Q, d), At(c, !0);
        {
          _e.ce && // @ts-expect-error _def is private
          _e.ce._def.shadowRoot !== !1 && _e.ce._injectChildStyle(me);
          const Re = c.subTree = Zs(c);
          $(
            null,
            Re,
            v,
            S,
            c,
            w,
            b
          ), d.el = Re.el;
        }
        if (ne && Ie(ne, w), !be && (R = B && B.onVnodeMounted)) {
          const Re = d;
          Ie(
            () => Ue(R, Q, Re),
            w
          );
        }
        (d.shapeFlag & 256 || Q && sn(Q.vnode) && Q.vnode.shapeFlag & 256) && c.a && Ie(c.a, w), c.isMounted = !0, d = v = S = null;
      }
    };
    c.scope.on();
    const E = c.effect = new jo(M);
    c.scope.off();
    const x = c.update = E.run.bind(E), D = c.job = E.runIfDirty.bind(E);
    D.i = c, D.id = c.uid, E.scheduler = () => Fs(D), At(c, !0), x();
  }, lt = (c, d, v) => {
    d.component = c;
    const S = c.vnode.props;
    c.vnode = d, c.next = null, Ul(c, d.props, S, v), zl(c, d.children, v), gt(), Gs(c), vt();
  }, it = (c, d, v, S, w, b, O, M, E = !1) => {
    const x = c && c.children, D = c ? c.shapeFlag : 0, R = d.children, { patchFlag: N, shapeFlag: B } = d;
    if (N > 0) {
      if (N & 128) {
        je(
          x,
          R,
          v,
          S,
          w,
          b,
          O,
          M,
          E
        );
        return;
      } else if (N & 256) {
        Lt(
          x,
          R,
          v,
          S,
          w,
          b,
          O,
          M,
          E
        );
        return;
      }
    }
    B & 8 ? (D & 16 && at(x, w, b), R !== x && u(v, R)) : D & 16 ? B & 16 ? je(
      x,
      R,
      v,
      S,
      w,
      b,
      O,
      M,
      E
    ) : at(x, w, b, !0) : (D & 8 && u(v, ""), B & 16 && ce(
      R,
      v,
      S,
      w,
      b,
      O,
      M,
      E
    ));
  }, Lt = (c, d, v, S, w, b, O, M, E) => {
    c = c || qt, d = d || qt;
    const x = c.length, D = d.length, R = Math.min(x, D);
    let N;
    for (N = 0; N < R; N++) {
      const B = d[N] = E ? ht(d[N]) : We(d[N]);
      $(
        c[N],
        B,
        v,
        null,
        w,
        b,
        O,
        M,
        E
      );
    }
    x > D ? at(
      c,
      w,
      b,
      !0,
      !1,
      R
    ) : ce(
      d,
      v,
      S,
      w,
      b,
      O,
      M,
      E,
      R
    );
  }, je = (c, d, v, S, w, b, O, M, E) => {
    let x = 0;
    const D = d.length;
    let R = c.length - 1, N = D - 1;
    for (; x <= R && x <= N; ) {
      const B = c[x], K = d[x] = E ? ht(d[x]) : We(d[x]);
      if (Yt(B, K))
        $(
          B,
          K,
          v,
          null,
          w,
          b,
          O,
          M,
          E
        );
      else
        break;
      x++;
    }
    for (; x <= R && x <= N; ) {
      const B = c[R], K = d[N] = E ? ht(d[N]) : We(d[N]);
      if (Yt(B, K))
        $(
          B,
          K,
          v,
          null,
          w,
          b,
          O,
          M,
          E
        );
      else
        break;
      R--, N--;
    }
    if (x > R) {
      if (x <= N) {
        const B = N + 1, K = B < D ? d[B].el : S;
        for (; x <= N; )
          $(
            null,
            d[x] = E ? ht(d[x]) : We(d[x]),
            v,
            K,
            w,
            b,
            O,
            M,
            E
          ), x++;
      }
    } else if (x > N)
      for (; x <= R; )
        Ve(c[x], w, b, !0), x++;
    else {
      const B = x, K = x, ne = /* @__PURE__ */ new Map();
      for (x = K; x <= N; x++) {
        const we = d[x] = E ? ht(d[x]) : We(d[x]);
        we.key != null && ne.set(we.key, x);
      }
      let Q, _e = 0;
      const me = N - K + 1;
      let be = !1, Re = 0;
      const ze = new Array(me);
      for (x = 0; x < me; x++) ze[x] = 0;
      for (x = B; x <= R; x++) {
        const we = c[x];
        if (_e >= me) {
          Ve(we, w, b, !0);
          continue;
        }
        let xe;
        if (we.key != null)
          xe = ne.get(we.key);
        else
          for (Q = K; Q <= N; Q++)
            if (ze[Q - K] === 0 && Yt(we, d[Q])) {
              xe = Q;
              break;
            }
        xe === void 0 ? Ve(we, w, b, !0) : (ze[xe - K] = x + 1, xe >= Re ? Re = xe : be = !0, $(
          we,
          d[xe],
          v,
          null,
          w,
          b,
          O,
          M,
          E
        ), _e++);
      }
      const mn = be ? Ql(ze) : qt;
      for (Q = mn.length - 1, x = me - 1; x >= 0; x--) {
        const we = K + x, xe = d[we], ct = d[we + 1], Ge = we + 1 < D ? (
          // #13559, fallback to el placeholder for unresolved async component
          ct.el || ct.placeholder
        ) : S;
        ze[x] === 0 ? $(
          null,
          xe,
          v,
          Ge,
          w,
          b,
          O,
          M,
          E
        ) : be && (Q < 0 || x !== mn[Q] ? Dt(xe, v, Ge, 2) : Q--);
      }
    }
  }, Dt = (c, d, v, S, w = null) => {
    const { el: b, type: O, transition: M, children: E, shapeFlag: x } = c;
    if (x & 6) {
      Dt(c.component.subTree, d, v, S);
      return;
    }
    if (x & 128) {
      c.suspense.move(d, v, S);
      return;
    }
    if (x & 64) {
      O.move(c, d, v, Et);
      return;
    }
    if (O === G) {
      s(b, d, v);
      for (let R = 0; R < E.length; R++)
        Dt(E[R], d, v, S);
      s(c.anchor, d, v);
      return;
    }
    if (O === es) {
      H(c, d, v);
      return;
    }
    if (S !== 2 && x & 1 && M)
      if (S === 0)
        M.beforeEnter(b), s(b, d, v), Ie(() => M.enter(b), w);
      else {
        const { leave: R, delayLeave: N, afterLeave: B } = M, K = () => {
          c.ctx.isUnmounted ? o(b) : s(b, d, v);
        }, ne = () => {
          b._isLeaving && b[Ol](
            !0
            /* cancelled */
          ), R(b, () => {
            K(), B && B();
          });
        };
        N ? N(b, K, ne) : ne();
      }
    else
      s(b, d, v);
  }, Ve = (c, d, v, S = !1, w = !1) => {
    const {
      type: b,
      props: O,
      ref: M,
      children: E,
      dynamicChildren: x,
      shapeFlag: D,
      patchFlag: R,
      dirs: N,
      cacheIndex: B
    } = c;
    if (R === -2 && (w = !1), M != null && (gt(), nn(M, null, v, c, !0), vt()), B != null && (d.renderCache[B] = void 0), D & 256) {
      d.ctx.deactivate(c);
      return;
    }
    const K = D & 1 && N, ne = !sn(c);
    let Q;
    if (ne && (Q = O && O.onVnodeBeforeUnmount) && Ue(Q, d, c), D & 6)
      He(c.component, v, S);
    else {
      if (D & 128) {
        c.suspense.unmount(v, S);
        return;
      }
      K && It(c, null, d, "beforeUnmount"), D & 64 ? c.type.remove(
        c,
        d,
        v,
        Et,
        S
      ) : x && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !x.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== G || R > 0 && R & 64) ? at(
        x,
        d,
        v,
        !1,
        !0
      ) : (b === G && R & 384 || !w && D & 16) && at(E, d, v), S && Ee(c);
    }
    (ne && (Q = O && O.onVnodeUnmounted) || K) && Ie(() => {
      Q && Ue(Q, d, c), K && It(c, null, d, "unmounted");
    }, v);
  }, Ee = (c) => {
    const { type: d, el: v, anchor: S, transition: w } = c;
    if (d === G) {
      Oe(v, S);
      return;
    }
    if (d === es) {
      F(c);
      return;
    }
    const b = () => {
      o(v), w && !w.persisted && w.afterLeave && w.afterLeave();
    };
    if (c.shapeFlag & 1 && w && !w.persisted) {
      const { leave: O, delayLeave: M } = w, E = () => O(v, b);
      M ? M(c.el, b, E) : E();
    } else
      b();
  }, Oe = (c, d) => {
    let v;
    for (; c !== d; )
      v = y(c), o(c), c = v;
    o(d);
  }, He = (c, d, v) => {
    const { bum: S, scope: w, job: b, subTree: O, um: M, m: E, a: x } = c;
    Qs(E), Qs(x), S && Sn(S), w.stop(), b && (b.flags |= 8, Ve(O, c, d, v)), M && Ie(M, d), Ie(() => {
      c.isUnmounted = !0;
    }, d);
  }, at = (c, d, v, S = !1, w = !1, b = 0) => {
    for (let O = b; O < c.length; O++)
      Ve(c[O], d, v, S, w);
  }, Pt = (c) => {
    if (c.shapeFlag & 6)
      return Pt(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = y(c.anchor || c.el), v = d && d[Il];
    return v ? y(v) : d;
  };
  let Ct = !1;
  const Mt = (c, d, v) => {
    c == null ? d._vnode && Ve(d._vnode, null, null, !0) : $(
      d._vnode || null,
      c,
      d,
      null,
      null,
      null,
      v
    ), d._vnode = c, Ct || (Ct = !0, Gs(), or(), Ct = !1);
  }, Et = {
    p: $,
    um: Ve,
    m: Dt,
    r: Ee,
    mt: rt,
    mc: ce,
    pc: it,
    pbc: Me,
    n: Pt,
    o: e
  };
  return {
    render: Mt,
    hydrate: void 0,
    createApp: Vl(Mt)
  };
}
function Zn({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function At({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Yl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function gr(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (X(s) && X(o))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = ht(o[r]), i.el = l.el), !n && i.patchFlag !== -2 && gr(l, i)), i.type === Hn && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === yt && !i.el && (i.el = l.el);
    }
}
function Ql(e) {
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
function vr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : vr(t);
}
function Qs(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Zl = Symbol.for("v-scx"), ei = () => Hl(Zl);
function ti(e, t, n) {
  return ni(e, t, n);
}
function ni(e, t, n = ae) {
  const { immediate: s, deep: o, flush: r, once: l } = n, i = Xe({}, n), a = t && s || !t && r !== "post";
  let f;
  if (fn) {
    if (r === "sync") {
      const C = ei();
      f = C.__watcherHandles || (C.__watcherHandles = []);
    } else if (!a) {
      const C = () => {
      };
      return C.stop = $t, C.resume = $t, C.pause = $t, C;
    }
  }
  const u = bt;
  i.call = (C, L, $) => st(C, u, L, $);
  let h = !1;
  r === "post" ? i.scheduler = (C) => {
    Ie(C, u && u.suspense);
  } : r !== "sync" && (h = !0, i.scheduler = (C, L) => {
    L ? C() : Fs(C);
  }), i.augmentJob = (C) => {
    t && (C.flags |= 4), h && (C.flags |= 2, u && (C.id = u.uid, C.i = u));
  };
  const y = Cl(e, t, i);
  return fn && (f ? f.push(y) : a && y()), y;
}
const si = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${mt(t)}Modifiers`] || e[`${xt(t)}Modifiers`];
function oi(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || ae;
  let o = n;
  const r = t.startsWith("update:"), l = r && si(s, t.slice(7));
  l && (l.trim && (o = n.map((u) => pe(u) ? u.trim() : u)), l.number && (o = n.map(Ms)));
  let i, a = s[i = Xn(t)] || // also try camelCase event handler (#2249)
  s[i = Xn(mt(t))];
  !a && r && (a = s[i = Xn(xt(t))]), a && st(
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
    e.emitted[i] = !0, st(
      f,
      e,
      6,
      o
    );
  }
}
function ri(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let l = {};
  return r ? (X(r) ? r.forEach((i) => l[i] = null) : Xe(l, r), de(e) && s.set(e, l), l) : (de(e) && s.set(e, null), null);
}
function Vn(e, t) {
  return !e || !Nn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), oe(e, t[0].toLowerCase() + t.slice(1)) || oe(e, xt(t)) || oe(e, t));
}
function Zs(e) {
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
    props: h,
    data: y,
    setupState: C,
    ctx: L,
    inheritAttrs: $
  } = e, W = An(e);
  let P, V;
  try {
    if (n.shapeFlag & 4) {
      const F = o || s, ee = F;
      P = We(
        f.call(
          ee,
          F,
          u,
          h,
          C,
          y,
          L
        )
      ), V = i;
    } else {
      const F = t;
      P = We(
        F.length > 1 ? F(
          h,
          { attrs: i, slots: l, emit: a }
        ) : F(
          h,
          null
        )
      ), V = t.props ? i : li(i);
    }
  } catch (F) {
    rn.length = 0, jn(F, e, 1), P = nt(yt);
  }
  let H = P;
  if (V && $ !== !1) {
    const F = Object.keys(V), { shapeFlag: ee } = H;
    F.length && ee & 7 && (r && F.some(Ss) && (V = ii(
      V,
      r
    )), H = zt(H, V, !1, !0));
  }
  return n.dirs && (H = zt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Ns(H, n.transition), P = H, An(W), P;
}
const li = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Nn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ii = (e, t) => {
  const n = {};
  for (const s in e)
    (!Ss(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function ai(e, t, n) {
  const { props: s, children: o, component: r } = e, { props: l, children: i, patchFlag: a } = t, f = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? eo(s, l, f) : !!l;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let h = 0; h < u.length; h++) {
        const y = u[h];
        if (l[y] !== s[y] && !Vn(f, y))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === l ? !1 : s ? l ? eo(s, l, f) : !0 : !!l;
  return !1;
}
function eo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    if (t[r] !== e[r] && !Vn(n, r))
      return !0;
  }
  return !1;
}
function ci({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const _r = (e) => e.__isSuspense;
function ui(e, t) {
  t && t.pendingBranch ? X(e) ? t.effects.push(...e) : t.effects.push(e) : kl(e);
}
const G = Symbol.for("v-fgt"), Hn = Symbol.for("v-txt"), yt = Symbol.for("v-cmt"), es = Symbol.for("v-stc"), rn = [];
let Ae = null;
function k(e = !1) {
  rn.push(Ae = e ? null : []);
}
function fi() {
  rn.pop(), Ae = rn[rn.length - 1] || null;
}
let un = 1;
function to(e, t = !1) {
  un += e, e < 0 && Ae && t && (Ae.hasOnce = !0);
}
function yr(e) {
  return e.dynamicChildren = un > 0 ? Ae || qt : null, fi(), un > 0 && Ae && Ae.push(e), e;
}
function I(e, t, n, s, o, r) {
  return yr(
    p(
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
function di(e, t, n, s, o) {
  return yr(
    nt(
      e,
      t,
      n,
      s,
      o,
      !0
    )
  );
}
function br(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Yt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const wr = ({ key: e }) => e ?? null, Cn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? pe(e) || Ce(e) || re(e) ? { i: Ne, r: e, k: t, f: !!n } : e : null);
function p(e, t = null, n = null, s = 0, o = null, r = e === G ? 0 : 1, l = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && wr(t),
    ref: t && Cn(t),
    scopeId: lr,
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
    ctx: Ne
  };
  return i ? (Ps(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= pe(n) ? 8 : 16), un > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Ae && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ae.push(a), a;
}
const nt = hi;
function hi(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === Pl) && (e = yt), br(e)) {
    const i = zt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Ps(i, n), un > 0 && !r && Ae && (i.shapeFlag & 6 ? Ae[Ae.indexOf(e)] = i : Ae.push(i)), i.patchFlag = -2, i;
  }
  if (Ci(e) && (e = e.__vccOpts), t) {
    t = pi(t);
    let { class: i, style: a } = t;
    i && !pe(i) && (t.class = Fe(i)), de(a) && ($s(a) && !X(a) && (a = Xe({}, a)), t.style = Es(a));
  }
  const l = pe(e) ? 1 : _r(e) ? 128 : Al(e) ? 64 : de(e) ? 4 : re(e) ? 2 : 0;
  return p(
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
function pi(e) {
  return e ? $s(e) || fr(e) ? Xe({}, e) : e : null;
}
function zt(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: a } = e, f = t ? mi(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && wr(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? X(r) ? r.concat(Cn(t)) : [r, Cn(t)] : Cn(t)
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
    patchFlag: t && e.type !== G ? l === -1 ? 16 : l | 16 : l,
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
    ssContent: e.ssContent && zt(e.ssContent),
    ssFallback: e.ssFallback && zt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && Ns(
    u,
    a.clone(u)
  ), u;
}
function De(e = " ", t = 0) {
  return nt(Hn, null, e, t);
}
function se(e = "", t = !1) {
  return t ? (k(), di(yt, null, e)) : nt(yt, null, e);
}
function We(e) {
  return e == null || typeof e == "boolean" ? nt(yt) : X(e) ? nt(
    G,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : br(e) ? ht(e) : nt(Hn, null, String(e));
}
function ht(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : zt(e);
}
function Ps(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (X(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), Ps(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !fr(t) ? t._ctx = Ne : o === 3 && Ne && (Ne.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else re(t) ? (t = { default: t, _ctx: Ne }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [De(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function mi(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Fe([t.class, s.class]));
      else if (o === "style")
        t.style = Es([t.style, s.style]);
      else if (Nn(o)) {
        const r = t[o], l = s[o];
        l && r !== l && !(X(r) && r.includes(l)) && (t[o] = r ? [].concat(r, l) : l);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function Ue(e, t, n, s = null) {
  st(e, t, 7, [
    n,
    s
  ]);
}
const gi = ar();
let vi = 0;
function _i(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || gi, r = {
    uid: vi++,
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
    scope: new Gr(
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
    propsOptions: Kl(s, o),
    emitsOptions: ri(s, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ae,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: ae,
    data: ae,
    props: ae,
    attrs: ae,
    slots: ae,
    refs: ae,
    setupState: ae,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = oi.bind(null, r), e.ce && e.ce(r), r;
}
let bt = null;
const yi = () => bt || Ne;
let Rn, ps;
{
  const e = Pn(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (r) => {
      o.length > 1 ? o.forEach((l) => l(r)) : o[0](r);
    };
  };
  Rn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => bt = n
  ), ps = t(
    "__VUE_SSR_SETTERS__",
    (n) => fn = n
  );
}
const Bs = (e) => {
  const t = bt;
  return Rn(e), e.scope.on(), () => {
    e.scope.off(), Rn(t);
  };
}, no = () => {
  bt && bt.scope.off(), Rn(null);
};
function xr(e) {
  return e.vnode.shapeFlag & 4;
}
let fn = !1;
function bi(e, t = !1, n = !1) {
  t && ps(t);
  const { props: s, children: o } = e.vnode, r = xr(e);
  ql(e, s, r, t), Xl(e, o, n || t);
  const l = r ? wi(e, t) : void 0;
  return t && ps(!1), l;
}
function wi(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Bl);
  const { setup: s } = n;
  if (s) {
    gt();
    const o = e.setupContext = s.length > 1 ? Si(e) : null, r = Bs(e), l = pn(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = Ro(l);
    if (vt(), r(), (i || e.sp) && !sn(e) && $l(e), i) {
      if (l.then(no, no), t)
        return l.then((a) => {
          so(e, a);
        }).catch((a) => {
          jn(a, e, 0);
        });
      e.asyncDep = l;
    } else
      so(e, l);
  } else
    Sr(e);
}
function so(e, t, n) {
  re(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : de(t) && (e.setupState = tr(t)), Sr(e);
}
function Sr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || $t);
}
const xi = {
  get(e, t) {
    return ye(e, "get", ""), e[t];
  }
};
function Si(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, xi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function qn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(tr(gl(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in on)
        return on[n](e);
    },
    has(t, n) {
      return n in t || n in on;
    }
  })) : e.proxy;
}
function Ci(e) {
  return re(e) && "__vccOpts" in e;
}
const ft = (e, t) => xl(e, t, fn), Mi = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ms;
const oo = typeof window < "u" && window.trustedTypes;
if (oo)
  try {
    ms = /* @__PURE__ */ oo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Cr = ms ? (e) => ms.createHTML(e) : (e) => e, Ei = "http://www.w3.org/2000/svg", ki = "http://www.w3.org/1998/Math/MathML", Qe = typeof document < "u" ? document : null, ro = Qe && /* @__PURE__ */ Qe.createElement("template"), Ti = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? Qe.createElementNS(Ei, e) : t === "mathml" ? Qe.createElementNS(ki, e) : n ? Qe.createElement(e, { is: n }) : Qe.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => Qe.createTextNode(e),
  createComment: (e) => Qe.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Qe.querySelector(e),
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
      ro.innerHTML = Cr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = ro.content;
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
}, Ii = Symbol("_vtc");
function Ai(e, t, n) {
  const s = e[Ii];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const $n = Symbol("_vod"), Mr = Symbol("_vsh"), Oi = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[$n] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Qt(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), Qt(e, !0), s.enter(e)) : s.leave(e, () => {
      Qt(e, !1);
    }) : Qt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Qt(e, t);
  }
};
function Qt(e, t) {
  e.style.display = t ? e[$n] : "none", e[Mr] = !t;
}
const Ri = Symbol(""), $i = /(?:^|;)\s*display\s*:/;
function Fi(e, t, n) {
  const s = e.style, o = pe(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (pe(t))
        for (const l of t.split(";")) {
          const i = l.slice(0, l.indexOf(":")).trim();
          n[i] == null && Mn(s, i, "");
        }
      else
        for (const l in t)
          n[l] == null && Mn(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), Mn(s, l, n[l]);
  } else if (o) {
    if (t !== n) {
      const l = s[Ri];
      l && (n += ";" + l), s.cssText = n, r = $i.test(n);
    }
  } else t && e.removeAttribute("style");
  $n in e && (e[$n] = r ? s.display : "", e[Mr] && (s.display = "none"));
}
const lo = /\s*!important$/;
function Mn(e, t, n) {
  if (X(n))
    n.forEach((s) => Mn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Ni(e, t);
    lo.test(n) ? e.setProperty(
      xt(s),
      n.replace(lo, ""),
      "important"
    ) : e[s] = n;
  }
}
const io = ["Webkit", "Moz", "ms"], ts = {};
function Ni(e, t) {
  const n = ts[t];
  if (n)
    return n;
  let s = mt(t);
  if (s !== "filter" && s in e)
    return ts[t] = s;
  s = No(s);
  for (let o = 0; o < io.length; o++) {
    const r = io[o] + s;
    if (r in e)
      return ts[t] = r;
  }
  return t;
}
const ao = "http://www.w3.org/1999/xlink";
function co(e, t, n, s, o, r = zr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ao, t.slice(6, t.length)) : e.setAttributeNS(ao, t, n) : n == null || r && !Do(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : wt(n) ? String(n) : n
  );
}
function uo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Cr(n) : n);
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
    i === "boolean" ? n = Do(n) : n == null && i === "string" ? (n = "", l = !0) : i === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(o || t);
}
function Ht(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Li(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const fo = Symbol("_vei");
function Di(e, t, n, s, o = null) {
  const r = e[fo] || (e[fo] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [i, a] = Pi(t);
    if (s) {
      const f = r[t] = Vi(
        s,
        o
      );
      Ht(e, i, f, a);
    } else l && (Li(e, i, l, a), r[t] = void 0);
  }
}
const ho = /(?:Once|Passive|Capture)$/;
function Pi(e) {
  let t;
  if (ho.test(e)) {
    t = {};
    let s;
    for (; s = e.match(ho); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : xt(e.slice(2)), t];
}
let ns = 0;
const Bi = /* @__PURE__ */ Promise.resolve(), ji = () => ns || (Bi.then(() => ns = 0), ns = Date.now());
function Vi(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    st(
      Hi(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = ji(), n;
}
function Hi(e, t) {
  if (X(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (o) => !o._stopped && s && s(o)
    );
  } else
    return t;
}
const po = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, qi = (e, t, n, s, o, r) => {
  const l = o === "svg";
  t === "class" ? Ai(e, s, l) : t === "style" ? Fi(e, n, s) : Nn(t) ? Ss(t) || Di(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ui(e, t, s, l)) ? (uo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && co(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !pe(s)) ? uo(e, mt(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), co(e, t, s, l));
};
function Ui(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && po(t) && re(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return po(t) && pe(n) ? !1 : t in e;
}
const mo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return X(t) ? (n) => Sn(t, n) : t;
};
function Ki(e) {
  e.target.composing = !0;
}
function go(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ss = Symbol("_assign");
function vo(e, t, n) {
  return t && (e = e.trim()), n && (e = Ms(e)), e;
}
const os = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[ss] = mo(o);
    const r = s || o.props && o.props.type === "number";
    Ht(e, t ? "change" : "input", (l) => {
      l.target.composing || e[ss](vo(e.value, n, r));
    }), (n || r) && Ht(e, "change", () => {
      e.value = vo(e.value, n, r);
    }), t || (Ht(e, "compositionstart", Ki), Ht(e, "compositionend", go), Ht(e, "change", go));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, l) {
    if (e[ss] = mo(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Ms(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, Wi = ["ctrl", "shift", "alt", "meta"], Xi = {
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
  exact: (e, t) => Wi.some((n) => e[`${n}Key`] && !t.includes(n))
}, jt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = Xi[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, zi = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, _o = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const r = xt(o.key);
    if (t.some(
      (l) => l === r || zi[l] === r
    ))
      return e(o);
  });
}, Gi = /* @__PURE__ */ Xe({ patchProp: qi }, Ti);
let yo;
function Ji() {
  return yo || (yo = Gl(Gi));
}
const Yi = (...e) => {
  const t = Ji().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = Zi(s);
    if (!o) return;
    const r = t._component;
    !re(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = n(o, !1, Qi(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function Qi(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Zi(e) {
  return pe(e) ? document.querySelector(e) : e;
}
const ea = 4e3, gs = /* @__PURE__ */ new Map(), Fn = /* @__PURE__ */ new Map();
let dn = null;
function vs(e) {
  dn !== e && Fn.clear(), dn = e;
}
function _s() {
  gs.clear(), Fn.clear();
}
const Un = [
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
], Er = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, kr = /* @__PURE__ */ new Set([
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
function tt(e, t) {
  let n = e.indexOf(t);
  for (; n !== -1; ) {
    const s = e.slice(Math.max(0, n - 8), n);
    if (!Er.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function ta(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    Er.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function js(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const r of Un)
      if (r.some((l) => s.includes(l) || l.includes(s)))
        for (const l of r) l !== s && o.add(l);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let r = 0; r < s.length - 1; r++) {
        const l = s.slice(r, r + 2);
        kr.has(l) || o.add(l);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const En = Un.length, ys = 68, na = En + ys;
function bo(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Tr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function Ir(e, t, n) {
  if (e.size >= ea) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function bs(e) {
  const t = e.toLowerCase(), n = gs.get(t);
  if (n) return n;
  const s = new Float32Array(na);
  for (let i = 0; i < En; i++) {
    const a = Un[i];
    let f = 0;
    for (const u of a)
      tt(t, u) && (f += 1);
    f > 0 && (s[i] = 1.6 * (1 + Math.log1p(f)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (kr.has(a)) continue;
    const f = bo(a), u = En + f % ys, h = f & 1 ? -1 : 1;
    s[u] += h * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const a = bo(i), f = En + a % ys, u = a & 1 ? -1 : 1;
    s[f] += u * 0.9;
  }
  const l = Tr(s);
  return Ir(gs, t, l), l;
}
async function wo(e) {
  const t = Fn.get(e);
  if (t) return t;
  if (!dn) return bs(e);
  const n = await dn.embed(e), s = Tr(n instanceof Float32Array ? n : new Float32Array(n));
  return Ir(Fn, e, s), s;
}
function Ar(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function Or(e) {
  return e.map((t) => {
    const n = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), s = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: r };
  });
}
function sa(e, t, n, s) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const a = t.reduce((f, u) => {
      if (r.includes(u)) return f + 4;
      if (l.includes(u)) return f + 2;
      if (i.includes(u)) return f + 1;
      if (s === "synonym") {
        const h = n.get(u) ?? [];
        if (h.some((y) => tt(r, y))) return f + 2.5;
        if (h.some((y) => tt(l, y))) return f + 1.2;
        if (h.some((y) => tt(i, y))) return f + 0.5;
      }
      return f;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function Rr(e, t, n) {
  const s = e.length, o = e.reduce((a, f) => a + f.len, 0) / s, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let f = 0;
    const u = n.get(a) ?? [];
    for (const h of e)
      (h.original.includes(a) || h.image.includes(a) || h.generated.includes(a) || u.some((y) => tt(h.original, y) || tt(h.image, y))) && f++;
    i.set(a, f);
  }
  return e.map((a) => {
    let f = 0;
    const u = 1 - l + l * (a.len / o);
    for (const h of t) {
      const y = i.get(h) ?? 0, C = Math.log(1 + (s - y + 0.5) / (y + 0.5)), L = a.original.includes(h) ? Math.max(1, ta(a.original, h)) : 0, $ = a.image.includes(h) ? 1 : 0, W = a.generated.includes(h) ? 1 : 0;
      let P = L * 4 + $ * 1.8 + W * 0.8;
      if (L === 0) {
        const V = n.get(h) ?? [];
        let H = 0, F = 0, ee = 0;
        for (const te of V)
          tt(a.original, te) ? H++ : tt(a.image, te) ? F++ : tt(a.generated, te) && ee++;
        P += Math.min(2, H) * 2.4 + Math.min(1, F) * 1.1 + Math.min(1, ee) * 0.4;
      }
      P > 0 && (f += C * (P * (r + 1) / (P + r * u)));
    }
    return f;
  });
}
function $r(e, t, n, s) {
  const o = e.filter(
    (u) => u.bm25Score > 0 || u.semanticScore >= t
  );
  if (!o.length) return [];
  const r = 60, l = [...o].sort((u, h) => h.bm25Score - u.bm25Score || h.semanticScore - u.semanticScore), i = [...o].sort((u, h) => h.semanticScore - u.semanticScore || h.bm25Score - u.bm25Score), a = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  return l.forEach((u, h) => a.set(u.memory.id, h + 1)), i.forEach((u, h) => f.set(u.memory.id, h + 1)), o.map((u) => {
    const h = a.get(u.memory.id) ?? o.length, y = f.get(u.memory.id) ?? o.length, C = u.bm25Score > 0 ? n / (r + h) : 0, L = u.semanticScore > 0.08 ? s / (r + y) : 0, $ = C + L + u.bm25Score * 5e-4 + Math.max(0, u.semanticScore) * 1e-3;
    return {
      memory: u.memory,
      score: $,
      bm25Score: u.bm25Score,
      semanticScore: u.semanticScore
    };
  }).sort((u, h) => h.score - u.score || h.memory.date.localeCompare(u.memory.date));
}
function oa(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = js(t);
  if (!s.length || !e.length) return [];
  const r = Or(e);
  if (n === "keyword" || n === "synonym")
    return sa(r, s, o, n);
  const l = Rr(r, s, o), i = bs(s.join(" ")), a = r.map((f, u) => {
    const h = f.original || f.image || f.generated, y = Ar(i, bs(h));
    return { memory: f.memory, bm25Score: l[u], semanticScore: y };
  });
  return $r(a, 0.22, 0.68, 0.32);
}
async function ra(e, t, n = "hybrid") {
  if (!dn || n !== "hybrid")
    return oa(e, t, n);
  const { exact: s, expanded: o } = js(t);
  if (!s.length || !e.length) return [];
  const r = Or(e), l = Rr(r, s, o), i = await wo(s.join(" ")), a = await Promise.all(
    r.map((u) => wo(u.original || u.image || u.generated))
  ), f = r.map((u, h) => ({
    memory: u.memory,
    bm25Score: l[h],
    semanticScore: Ar(i, a[h])
  }));
  return $r(f, 0.25, 0.5, 0.5);
}
const xo = /* @__PURE__ */ new WeakMap();
function la(e) {
  const t = xo.get(e);
  if (t) return t;
  const n = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = [];
    for (const r of s.sources)
      if (!(r.origin !== "user" || !/^(?:user_(?:note|supplement|turn_\d+)|oral_story_\d+)(?:_part_\d+)?$/.test(r.field)))
        for (const l of r.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
          const i = l.index ?? 0, a = i + l[0].length;
          l[0].trim() && o.push({ source: r, start: i, end: a, folded: l[0].toLowerCase() });
        }
    n.set(s.id, o);
  }
  return xo.set(e, n), n;
}
function ia(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = Un.find((l) => l.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, r = t.get(o) ?? { exact: [], aliases: s ?? [] };
    r.exact.push(n), t.set(o, r);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function So(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const r = o + s.length;
      if (!n.some((l) => o < l.end && l.start < r))
        return n.push({ start: o, end: r }), !0;
    }
  return !1;
}
function Co(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    So(e.folded, o.exact, n) ? s++ : So(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function aa(e, t, n, s, o) {
  if (o <= 3) return null;
  const r = ia(s);
  if (r.length < 2) return null;
  const l = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, l + 1).map((y) => y.id)), a = la(e), f = n[l];
  let u = 0;
  if (f)
    for (const y of a.get(f.id) ?? [])
      u = Math.max(u, Co(y, r));
  let h = null;
  for (const y of t)
    if (!i.has(y.id))
      for (const C of a.get(y.id) ?? []) {
        const L = Co(C, r);
        L > u && (u = L, h = { memory: y, fragment: C });
      }
  return h ? {
    slot: l,
    memory: h.memory,
    excerpt: h.fragment.source.text.slice(h.fragment.start, h.fragment.end).trim().slice(0, 500)
  } : null;
}
function Vs(e) {
  var l, i, a, f, u, h, y, C, L, $, W, P, V, H, F, ee;
  const t = [], n = (te, J, ce) => {
    if (typeof J == "string" && J.trim())
      for (let ie = 0; ie < J.length; ie += 8e3) t.push({ field: J.length > 8e3 ? `${te}_part_${ie / 8e3}` : te, text: J.slice(ie, ie + 8e3), origin: ce });
  };
  n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [te, J] of (e.chat ?? []).slice(0, 100).entries()) J.role === "me" && n(`user_turn_${te}`, J.text, "user");
  n("user_mood", (l = e.mood) == null ? void 0 : l.label, "user");
  const s = new Date(e.ts ?? ""), o = Number.isNaN(s.getTime()) ? "日期未知" : `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, "0")}-${String(s.getDate()).padStart(2, "0")}`, r = [];
  for (const [te, J] of (e.oralStories ?? []).slice(0, 30).entries()) {
    const ce = [];
    if ((a = (i = J.answers) == null ? void 0 : i.whoTook) != null && a.trim() && ce.push(`拍摄者：${J.answers.whoTook.trim()}`), (u = (f = J.answers) == null ? void 0 : f.whoElse) != null && u.trim() && ce.push(`同行人：${J.answers.whoElse.trim()}`), (y = (h = J.answers) == null ? void 0 : h.vivid) != null && y.trim() && ce.push(`最清楚的细节：${J.answers.vivid.trim()}`), (C = J.note) != null && C.trim() && ce.push(J.note.trim()), ce.length) {
      const ie = (J.speaker || "家人").trim(), Me = (J.recordedAt || o).trim(), Be = `[${ie} · ${Me} 口述] ${ce.join("；")}`;
      r.push(Be), n(`oral_story_${te}`, Be, "user");
    }
  }
  return o !== "日期未知" && n("record_date", o, "metadata"), n("image_scene", (L = e.facts) == null ? void 0 : L.scene, "image_model"), n("image_light", ($ = e.facts) == null ? void 0 : $.light, "image_model"), n("image_subjects", (P = (W = e.facts) == null ? void 0 : W.subjects) == null ? void 0 : P.join("、"), "image_model"), n("image_text", (H = (V = e.facts) == null ? void 0 : V.text_spans) == null ? void 0 : H.join(`
`), "image_model"), { id: e.id, date: o, title: (e.note || ((ee = (F = e.chat) == null ? void 0 : F.find((te) => te.role === "me")) == null ? void 0 : ee.text) || r[0] || "一条记录").slice(0, 80), sources: t, generated: String(e.final || e.draft || "").slice(0, 2e3) };
}
function ca(e, t, n, s, o, r) {
  const { exact: l, expanded: i } = js(s.terms), a = Math.min(12, Math.max(1, s.limit)), f = r && o === "hybrid" ? aa(e, t, n, l, a) : null;
  let u = n.slice(0, a);
  f && (u = n.filter((C) => C.id !== f.memory.id), u.splice(f.slot, 0, f.memory), u = u.slice(0, Math.min(a, Math.max(n.length, f.slot + 1))));
  const h = [...l, ...[...i.values()].flat()], y = (C) => {
    const L = C.sources.filter((H) => H.origin === "user").map((H) => H.text).join(`
`);
    if (L.length <= 500) return L;
    const $ = L.toLowerCase();
    let W = -1;
    for (const H of h) {
      const F = $.indexOf(H);
      F !== -1 && (W === -1 || F < W) && (W = F);
    }
    if (W <= 200) return L.slice(0, 500);
    const P = Math.max(0, W - 160), V = Math.min(L.length, P + 496);
    return `${P > 0 ? "…" : ""}${L.slice(P, V)}${V < L.length ? "…" : ""}`;
  };
  return {
    matches: u.map((C) => ({
      id: C.id,
      title: C.title,
      date: C.date,
      excerpt: C.id === (f == null ? void 0 : f.memory.id) ? f.excerpt : y(C)
    })),
    total: n.length + (f && !n.some((C) => C.id === f.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function Mo(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await ra(o, t.terms, n)).map(({ memory: l }) => l);
  return ca(e, o, r, t, n, s);
}
const rs = { list: async () => {
  var e, t;
  return await ((e = window.LuminaRecords) == null ? void 0 : e.ready), (((t = window.LuminaRecords) == null ? void 0 : t.list()) ?? []).map(Vs);
} };
function ws() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" }
  ].map(Vs);
}
const ls = "Xenova/bge-small-zh-v1.5", Eo = "/vendor/transformers/transformers.min.js", ua = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let xn = null;
async function Fr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function fa() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  if (typeof e == "function")
    return { mod: await e(), localVendor: !1 };
  const t = await Fr(Eo);
  return { mod: await import(t ? Eo : ua), localVendor: t };
}
async function da(e) {
  var a;
  if (xn)
    return vs(xn), _s(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), xn;
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: t, localVendor: n } = await fa(), s = t.env, o = t.pipeline;
  if (typeof o != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const r = await Fr(`/models/${ls}/config.json`);
  if (s) {
    if (n && s.backends && typeof s.backends == "object") {
      const f = s.backends;
      (a = f.onnx) != null && a.wasm && (f.onnx.wasm.wasmPaths = "/vendor/transformers/");
    }
    r ? (s.allowLocalModels = !0, s.localModelPath = "/models/", s.allowRemoteModels = !1) : (s.allowLocalModels = !1, s.allowRemoteModels = !0, s.remoteHost = "https://hf-mirror.com/");
  }
  const l = await o("feature-extraction", ls, {
    dtype: "q8",
    progress_callback: (f) => {
      if (typeof (f == null ? void 0 : f.progress) == "number") {
        const u = Math.max(8, Math.min(98, Math.round(f.progress)));
        e == null || e(u, `正在加载 ${f.file || ls} (${u}%)`);
      }
    }
  }), i = {
    async embed(f) {
      const u = await l(f, { pooling: "cls", normalize: !0 });
      return Float32Array.from(u.data);
    }
  };
  return xn = i, vs(i), _s(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), i;
}
function ha() {
  vs(null), _s();
}
const Hs = "lumina_recall_cards_v1";
function ko(e, t = 2166136261) {
  let n = t >>> 0;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(16).padStart(8, "0");
}
function qs(e) {
  const t = e.sources.filter((s) => s.origin !== "image_model").slice().sort((s, o) => s.field.localeCompare(o.field)).map((s) => `${s.field}=${s.text}`), n = `${e.date}
${e.title}
${t.join(`
`)}`;
  return `${ko(n, 2166136261)}${ko(`${n.length}:${n}`, 2654435769)}`;
}
function pa(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : Vs(t));
}
function Nr(e, t) {
  const s = (e.demo ? ws() : pa(t)).find((l) => l.id === e.memoryId);
  if (!s)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((l) => l.quote)
    };
  const o = e.quotes.map((l) => l.quote).filter((l) => l && !s.sources.some((i) => i.origin !== "image_model" && i.text.includes(l))), r = qs(s);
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
function Lr() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function hn() {
  try {
    const e = window.localStorage.getItem(Hs);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Dr(e) {
  const t = hn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  try {
    window.localStorage.setItem(Hs, JSON.stringify(n));
  } catch {
  }
  return Lr(), n;
}
function Pr(e) {
  const t = hn().filter((n) => n.id !== e);
  try {
    window.localStorage.setItem(Hs, JSON.stringify(t));
  } catch {
  }
  return Lr(), t;
}
function ma(e) {
  window.LuminaRecallCards = {
    list: hn,
    save: Dr,
    remove: Pr,
    computeMemoryFingerprint: qs,
    checkFreshness: Nr,
    openInRecall: (t) => {
      const n = typeof t == "string" ? hn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const ga = { class: "er-intro" }, va = { class: "er-intro-actions" }, _a = ["disabled", "aria-pressed"], ya = ["aria-pressed"], ba = ["disabled"], wa = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, xa = {
  key: 1,
  class: "er-demo",
  role: "note"
}, Sa = { class: "er-query-head" }, Ca = ["disabled"], Ma = ["disabled"], Ea = { class: "er-search-bar" }, ka = { class: "er-search-btns" }, Ta = ["disabled"], Ia = ["disabled"], Aa = { id: "er-data-note" }, Oa = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, Ra = ["disabled", "title", "onClick"], $a = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, Fa = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, Na = { class: "er-hint" }, La = { key: 0 }, Da = ["open"], Pa = ["datetime"], Ba = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, ja = { class: "er-thinking-head" }, Va = { class: "er-thinking-time" }, Ha = { class: "er-thinking-steps" }, qa = { class: "er-step-body" }, Ua = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, Ka = { class: "er-bcard" }, Wa = { class: "er-bcard" }, Xa = { class: "er-bcard er-bcard--ok" }, za = { class: "er-bcard" }, Ga = { key: 0 }, Ja = { key: 1 }, Ya = {
  key: 4,
  class: "er-error",
  role: "alert"
}, Qa = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, Za = {
  key: 6,
  class: "er-verdict"
}, ec = ["aria-expanded"], tc = {
  key: 7,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, nc = {
  key: 0,
  class: "er-compare-pickers"
}, sc = ["for"], oc = ["id", "value", "onChange"], rc = ["value", "disabled"], lc = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, ic = ["aria-pressed", "onClick"], ac = { class: "er-compare-meta" }, cc = { class: "er-date" }, uc = ["data-status"], fc = ["onClick"], dc = ["data-status"], hc = ["onClick"], pc = {
  key: 0,
  class: "er-hint"
}, mc = ["aria-label", "onClick"], gc = {
  key: 8,
  class: "er-grid"
}, vc = { class: "er-panel er-clues" }, _c = ["aria-pressed", "onClick"], yc = {
  key: 0,
  class: "er-corrections"
}, bc = { class: "er-panel er-candidates" }, wc = {
  key: 0,
  class: "er-hint"
}, xc = ["aria-pressed", "onClick"], Sc = { class: "er-date" }, Cc = { class: "er-hint" }, Mc = ["data-status"], Ec = { class: "er-date" }, kc = ["data-status"], Tc = {
  key: 0,
  class: "er-hint"
}, Ic = ["onClick"], Ac = ["onClick"], Oc = { key: 0 }, Rc = {
  key: 0,
  class: "er-quote-hl"
}, $c = { key: 0 }, Fc = {
  key: 1,
  class: "er-hint"
}, Nc = { class: "er-save-card-box" }, Lc = { class: "er-search-row" }, Dc = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, Pc = {
  key: 1,
  class: "er-hint"
}, Bc = {
  key: 9,
  class: "er-refine"
}, jc = { class: "er-options" }, Vc = ["disabled", "onClick"], Hc = { class: "er-search-row" }, qc = ["disabled"], Uc = ["disabled"], Kc = ["disabled"], Wc = {
  key: 10,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, Xc = { class: "er-saved-head" }, zc = { class: "er-saved-grid" }, Gc = ["data-freshness"], Jc = { class: "er-saved-top" }, Yc = { class: "er-date" }, Qc = ["data-state"], Zc = { class: "er-saved-query" }, eu = {
  key: 0,
  class: "er-saved-note"
}, tu = { class: "er-saved-actions" }, nu = ["disabled", "onClick"], su = ["onClick"], ou = ["onClick"], ru = {
  key: 11,
  class: "er-trace"
}, lu = {
  key: 12,
  class: "er-hint"
}, iu = /* @__PURE__ */ Rl({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = z(""), s = z(""), o = z([]), r = z(""), l = z(!1), i = z("说说你记得的片段，线索记不准也没关系。"), a = z(""), f = z(!1), u = z(!1), h = z(typeof navigator > "u" ? !0 : navigator.onLine), y = z(!1), C = z(null), L = z(null), $ = z(null), W = z([]), P = z(""), V = z(""), H = z(null), F = z(null), ee = z(null), te = z([]), J = z(null), ce = /* @__PURE__ */ new Set(), ie = z(!1), Me = z(!1), Be = z(0), ot = z(""), Nt = z(0), rt = z([]), ve = z({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), St = z([]), lt = z({}), it = z(""), Lt = z("");
    let je = 0;
    function Dt(_) {
      return _ < 1024 ? `${_} B` : `${(_ / 1024).toFixed(1)} KB`;
    }
    function Ve() {
      rt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: ie.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function Ee(_, m, j) {
      const q = rt.value.find((g) => g.key === _);
      q && (q.state = m, j !== void 0 && (q.detail = j));
    }
    const Oe = ft(() => W.value.find((_) => _.id === P.value)), He = ft(() => {
      var _;
      return (((_ = $.value) == null ? void 0 : _.candidates) ?? []).map((m) => ({ ...m, memory: W.value.find((j) => j.id === m.memoryId) })).filter((m) => m.memory);
    }), at = ft(() => {
      var _;
      return He.value.length >= 2 && !!((_ = $.value) != null && _.clues.length);
    }), Pt = ft(() => {
      var _;
      return ((_ = H.value) == null ? void 0 : _.map((m) => W.value.find((j) => j.id === m)).filter((m) => !!m)) ?? [];
    }), Ct = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" }, Mt = (_) => ({ user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" })[_] ?? (_.startsWith("oral_story_") ? "家庭口述原话" : _.startsWith("user_turn_") ? "用户对话原话" : _), Et = ft(() => $.value ? $.value.status === "matched" ? "一条记录与当前线索吻合" : $.value.status === "uncertain" ? "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : ""), Us = ft(() => {
      var _;
      return (((_ = $.value) == null ? void 0 : _.comparisons) ?? []).filter((m) => m.memoryId === P.value && (!V.value || m.clueId === V.value));
    }), c = z(null), d = ft(() => f.value ? [
      { tag: "精准命中", text: "去年9月和小林在河边看晚霞，全程晴天", switchDemo: !1 },
      { tag: "冲突核验", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !1 },
      { tag: "诚实拒答", text: "上周和小林去海边看日出吃烧烤", switchDemo: !1 }
    ] : [
      { tag: "场景回想", text: "最近一次在窗边发呆是什么时候", switchDemo: !1 },
      { tag: "情绪线索", text: "前阵子有点累的那个晚上写了什么", switchDemo: !1 },
      { tag: "试用冲突演示", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !0 }
    ]), v = ft(() => !!($.value && !ie.value && !Me.value && !l.value && (He.value.length === 0 || He.value.every((_) => _.supported === 0))));
    function S(_) {
      l.value || y.value || (_.switchDemo && !f.value && Gt(!0), n.value = _.text, a.value = "", Rt(() => {
        var m;
        (m = document.getElementById("er-query")) == null || m.focus();
      }));
    }
    function w() {
      l.value || y.value || Gt(!0);
    }
    async function b() {
      var m;
      if (l.value || y.value) return;
      const _ = n.value.trim();
      if (!_) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      y.value = !0, a.value = "", i.value = "", $.value = null, te.value = [], C.value = null;
      try {
        const q = (f.value ? ws() : await rs.list()).map((Y) => ({
          ...Y,
          sources: Y.sources.filter((ke) => ke.origin === "user"),
          generated: ""
        })).filter((Y) => Y.sources.length);
        if (!q.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。";
          return;
        }
        const { matches: g, searched: T } = await Mo(q, { terms: [_], limit: 5 }), U = new Map(q.map((Y) => [Y.id, Y]));
        C.value = { query: _, memories: g.map(({ id: Y }) => U.get(Y)) }, i.value = `已在本机查找 ${T} 条原文。`, await Rt();
        const ue = window.matchMedia("(max-width: 720px)").matches;
        (m = L.value) == null || m.focus({ preventScroll: !ue });
      } catch {
        a.value = "暂时无法在本机查找。请稍后重试。", i.value = "";
      } finally {
        y.value = !1;
      }
    }
    function O(_, m) {
      const j = c.value;
      if (!j || j.memoryId !== P.value || j.field !== m || !j.quote)
        return [{ text: _, hit: !1 }];
      const q = _.indexOf(j.quote);
      if (q === -1) return [{ text: _, hit: !1 }];
      const g = [];
      q > 0 && g.push({ text: _.slice(0, q), hit: !1 }), g.push({ text: _.slice(q, q + j.quote.length), hit: !0 });
      const T = q + j.quote.length;
      return T < _.length && g.push({ text: _.slice(T), hit: !1 }), g;
    }
    async function M(_, m, j) {
      var g, T, U;
      B(_), c.value = { memoryId: _, field: m, quote: j }, await Rt(), ee.value && (ee.value.open = !0), await Rt();
      const q = (g = F.value) == null ? void 0 : g.querySelector(".er-quote-hl");
      q && typeof q.scrollIntoView == "function" ? q.scrollIntoView({ behavior: "smooth", block: "center" }) : ((T = F.value) == null || T.focus(), (U = F.value) == null || U.scrollIntoView({ block: "start" }));
    }
    async function E() {
      l.value || Me.value || (ie.value || await x(), ie.value && n.value.trim() && Ge(!!o.value.length));
    }
    async function x() {
      if (!(l.value || Me.value)) {
        if (ie.value) {
          ha(), ie.value = !1, Be.value = 0, ot.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        Me.value = !0, Be.value = 5, ot.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await da((_, m) => {
            Be.value = _, ot.value = m;
          }), ie.value = !0;
        } catch (_) {
          ie.value = !1, ot.value = `${_ instanceof Error ? _.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          Me.value = !1;
        }
      }
    }
    async function D(_, m, j) {
      var ue;
      const q = JSON.stringify(m);
      ve.value.cloudPayloadBytes += new TextEncoder().encode(q).length;
      const g = new AbortController(), T = () => g.abort();
      j.addEventListener("abort", T, { once: !0 }), j.aborted && g.abort();
      const U = window.setTimeout(() => g.abort(), 1e5);
      try {
        const Y = await fetch(`/api/recall/${_}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: q, signal: g.signal }), ke = await Y.json();
        if (!Y.ok) throw new Error(((ue = ke.error) == null ? void 0 : ue.message) || `请求失败（${Y.status}）`);
        return ke;
      } finally {
        clearTimeout(U), j.removeEventListener("abort", T);
      }
    }
    function R() {
      var _;
      je++, (_ = J.value) == null || _.abort(), J.value = null, l.value = !1, i.value = "已停止。可以调整线索后重新查找。";
    }
    function N(_, m) {
      var j;
      return (j = $.value) == null ? void 0 : j.comparisons.find((q) => q.memoryId === _ && q.clueId === m);
    }
    function B(_) {
      P.value !== _ && (c.value = null), P.value = _;
    }
    function K(_) {
      V.value = V.value === _ ? "" : _;
    }
    function ne() {
      if (H.value) {
        H.value = null;
        return;
      }
      const [_, m] = He.value;
      _ && m && (H.value = [_.memoryId, m.memoryId]);
    }
    function Q(_, m) {
      if (!H.value) return;
      const j = m.target.value;
      j !== H.value[1 - _] && (H.value[_] = j);
    }
    async function _e(_) {
      var m, j;
      B(_), V.value = "", await Rt(), ee.value && (ee.value.open = !0), (m = F.value) == null || m.focus(), (j = F.value) == null || j.scrollIntoView({ block: "start" });
    }
    function me() {
      const _ = window.LuminaVoice;
      if (!_) return;
      const m = document.getElementById("erVoiceBtn"), j = document.getElementById("er-query"), q = document.getElementById("erVoiceStatus");
      m && j && _.bind({ button: m, target: j, statusEl: q, defaultLabel: "🎙 语音说线索" });
      const g = document.getElementById("erRefineVoiceBtn"), T = document.getElementById("er-correction"), U = document.getElementById("erRefineVoiceStatus");
      g && T && _.bind({ button: g, target: T, statusEl: U, defaultLabel: "🎙 语音纠正" });
    }
    async function be() {
      const _ = hn();
      St.value = _;
      let m = [];
      try {
        m = await rs.list();
      } catch {
        m = [];
      }
      !m.length && !f.value && W.value.length && (m = W.value);
      const j = {};
      for (const q of _)
        j[q.id] = Nr(q, m);
      lt.value = j;
    }
    function Re() {
      const _ = Oe.value, m = $.value;
      if (!_ || !m) return;
      const q = m.comparisons.filter((T) => T.memoryId === _.id).flatMap((T) => {
        var ue;
        const U = ((ue = m.clues.find((Y) => Y.id === T.clueId)) == null ? void 0 : ue.text) ?? "";
        return T.sources.length ? T.sources.map((Y) => ({
          clue: U,
          field: Y.field,
          quote: Y.quote,
          status: T.status
        })) : T.status === "unknown" ? [] : [{ clue: U, field: "user_note", quote: "", status: T.status }];
      }), g = {
        id: `rc_${_.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || n.value.trim(),
        corrections: [...o.value],
        demo: f.value,
        memoryId: _.id,
        memoryDate: _.date,
        memoryTitle: _.title,
        fingerprint: qs(_),
        verdictStatus: m.status,
        resolutionNote: it.value.trim(),
        quotes: q
      };
      Dr(g), it.value = "", Lt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", be();
    }
    function ze(_) {
      l.value || (f.value !== _.demo && Gt(_.demo), n.value = _.query, o.value = [..._.corrections], Ge(!0));
    }
    function mn(_) {
      var j;
      if (_.demo) {
        ze(_);
        return;
      }
      const m = window.LuminaUI;
      (j = m == null ? void 0 : m.openDetail) == null || j.call(m, _.memoryId);
    }
    function we(_) {
      Pr(_), be();
    }
    const xe = () => {
      be();
    }, ct = () => {
      h.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    Ll(() => {
      var _;
      me(), ct(), (_ = document.getElementById("openRecallDemo")) == null || _.addEventListener("click", w), ma(ze), be(), window.addEventListener("online", ct), window.addEventListener("offline", ct), window.addEventListener("lumina:records-changed", xe), window.addEventListener("lumina:recall-cards-changed", xe);
    }), Dl(() => {
      var _;
      (_ = document.getElementById("openRecallDemo")) == null || _.removeEventListener("click", w), window.removeEventListener("online", ct), window.removeEventListener("offline", ct), window.removeEventListener("lumina:records-changed", xe), window.removeEventListener("lumina:recall-cards-changed", xe);
    }), ti($, async () => {
      await Rt(), me();
    });
    async function Ge(_ = !1) {
      var ke, qe, gn;
      if (l.value || y.value) return;
      (qe = (ke = window.LuminaVoice) == null ? void 0 : ke.stopAll) == null || qe.call(ke);
      const m = n.value.trim();
      if (!m) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      _ || (o.value = []), C.value = null, l.value = !0;
      const j = ++je;
      let q;
      try {
        q = f.value ? ws() : await rs.list();
      } catch {
        l.value = !1, a.value = "本地数据库未能读取，记录没有改动。请重试。";
        return;
      }
      if (j !== je) return;
      if (!q.length) {
        l.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。";
        return;
      }
      W.value = q, l.value = !0, a.value = "", $.value = null, te.value = [], P.value = "", V.value = "", c.value = null, ce.clear(), H.value = null, Lt.value = "", ve.value = {
        localScanned: q.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: ie.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = m, Ve(), Ee("parse", "active", "正在拆解人物/地点/时间线索"), Nt.value = 0;
      const g = new AbortController();
      J.value = g;
      const T = /* @__PURE__ */ new Date(), U = `${T.getFullYear()}-${String(T.getMonth() + 1).padStart(2, "0")}-${String(T.getDate()).padStart(2, "0")}`, ue = performance.now(), Y = window.setInterval(() => {
        j === je && (Nt.value = Math.round(performance.now() - ue));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let he = await D("start", { query: m, corrections: o.value, today: U }, g.signal);
        Ee("parse", "done", "线索条件已拆解");
        for (let ut = 0; he.phase === "tools"; ut++) {
          if (ut >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const vn = await Promise.all((he.calls ?? []).map(async ($e) => {
            let kt, Kn;
            if ($e.name === "search_memories") {
              const Je = $e.args;
              i.value = "正在本机查找相关记录…", Ee("search", "active", ie.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中");
              const Wn = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Tt = await Mo(W.value, Je, "hybrid", Wn);
              kt = Tt, ve.value.localScanned = Math.max(ve.value.localScanned, Tt.searched), ve.value.localMatched = Math.max(ve.value.localMatched, Tt.total), Kn = `检索 ${Tt.searched} 条，命中 ${Tt.total} 条，返回 ${Tt.matches.length} 条`, Ee("search", "done", `${Tt.matches.length} 条候选（${ie.value ? "ONNX" : "BM25F+96d"}）`);
            } else if ($e.name === "get_memory") {
              i.value = "正在读取候选原文…", Ee("read", "active", `正在读取第 ${ce.size + 1} 条`);
              const Je = W.value.find((Wn) => Wn.id === $e.args.id) ?? null;
              Je && ce.add(Je.id), ve.value.localRead = ce.size, kt = { memory: Je ? { ...Je, generated: "" } : null }, Kn = Je ? `已读取 ${Je.date} 的记录及 ${Je.sources.length} 个来源字段` : "原始记录不存在", Ee("read", "done", `已精读 ${ce.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return te.value.push({ name: $e.name, args: JSON.stringify($e.args), result: Kn, time: Math.round(performance.now() - ue) }), { callId: $e.id, result: kt };
          }));
          i.value = "正在对照原文，并检查引用和语义…", Ee("verify", "active", "逐字核验 + 独立零温审批中"), he = await D("continue", { sessionId: he.sessionId, results: vn }, g.signal);
        }
        if (j !== je) return;
        if (!he.result) throw new Error("没有收到完整的证据结果，请重试。");
        for (const ut of he.result.comparisons) {
          const vn = W.value.find(($e) => $e.id === ut.memoryId);
          if (!ce.has(ut.memoryId) || !vn || ut.sources.some(($e) => !vn.sources.some((kt) => kt.field === $e.field && kt.origin !== "image_model" && kt.text.includes($e.quote))))
            throw new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        }
        Ee("parse", "done"), Ee("search", "done"), Ee("read", "done", `已精读 ${ce.size} 条`), Ee("verify", "done", `放行 ${he.result.checkedQuotes} 处 / 拦截 ${he.result.rejected} 项`), $.value = he.result, P.value = ((gn = he.result.candidates[0]) == null ? void 0 : gn.memoryId) ?? "", i.value = `已完成 ${te.value.length} 次本地工具执行；${((performance.now() - ue) / 1e3).toFixed(1)} 秒。`;
      } catch (he) {
        if (j !== je) return;
        a.value = g.signal.aborted ? "已停止检索。" : he instanceof DOMException && he.name === "AbortError" ? "请求超时，请稍后重试。" : he instanceof Error ? he.message : "检索失败，请稍后重试。", i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(Y), j === je && (Nt.value = Math.round(performance.now() - ue), l.value = !1, J.value = null);
      }
    }
    function Ks(_) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(_), s.value = "", Ge(!0);
    }
    function Gt(_) {
      f.value !== _ && (C.value = null, R(), f.value = _, $.value = null, te.value = [], o.value = [], W.value = [], P.value = "", V.value = "", c.value = null, a.value = "", H.value = null, r.value = "", s.value = "", rt.value = [], n.value = f.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = f.value ? "当前使用三条合成日记；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => Gt(!0) }), (_, m) => {
      var j, q;
      return k(), I("section", {
        class: Fe(["er-workspace", { "er-workspace--large": u.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        p("div", ga, [
          m[10] || (m[10] = p("div", null, [
            p("h2", null, "找回当时的原话。"),
            p("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          p("div", va, [
            p("button", {
              class: Fe(["er-link er-onnx-btn", { active: ie.value }]),
              type: "button",
              disabled: l.value || y.value || Me.value,
              "aria-pressed": ie.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: x
            }, A(Me.value ? `加载 ONNX 向量 ${Be.value}%…` : ie.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, _a),
            p("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": u.value,
              onClick: m[0] || (m[0] = (g) => u.value = !u.value)
            }, [...m[9] || (m[9] = [
              p("span", { "aria-hidden": "true" }, "大", -1),
              De(" 大字阅读", -1)
            ])], 8, ya),
            p("button", {
              class: "er-link",
              type: "button",
              disabled: l.value || y.value,
              onClick: m[1] || (m[1] = (g) => Gt(!f.value))
            }, A(f.value ? "返回我的记录" : "试用合成案例"), 9, ba)
          ])
        ]),
        ot.value ? (k(), I("p", wa, A(ot.value), 1)) : se("", !0),
        f.value ? (k(), I("p", xa, "合成案例 · 现在查找的是样例日记。")) : se("", !0),
        p("form", {
          class: "er-search",
          onSubmit: m[5] || (m[5] = jt((g) => h.value ? Ge(!1) : b(), ["prevent"]))
        }, [
          p("div", Sa, [
            m[11] || (m[11] = p("label", { for: "er-query" }, "回忆线索", -1)),
            p("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: l.value || y.value,
              "aria-pressed": "false",
              title: "端侧语音转写，音频只留在本机"
            }, "🎙 语音说线索", 8, Ca)
          ]),
          wn(p("textarea", {
            id: "er-query",
            "onUpdate:modelValue": m[2] || (m[2] = (g) => n.value = g),
            disabled: l.value || y.value,
            maxlength: "1000",
            rows: "2",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onKeydown: [
              m[3] || (m[3] = _o(jt((g) => h.value ? Ge(!1) : b(), ["ctrl", "prevent"]), ["enter"])),
              m[4] || (m[4] = _o(jt((g) => h.value ? Ge(!1) : b(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, Ma), [
            [os, n.value]
          ]),
          m[13] || (m[13] = p("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          p("div", Ea, [
            p("div", ka, [
              p("button", {
                id: "erAiSearchBtn",
                class: Fe(h.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: l.value || y.value
              }, A(l.value ? "正在核对…" : h.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, Ta),
              p("button", {
                id: "erLocalSearchBtn",
                class: Fe(h.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: l.value || y.value || Me.value,
                onClick: b
              }, A(y.value ? "正在本机查找…" : h.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, Ia),
              l.value ? (k(), I("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: R
              }, "停止")) : se("", !0)
            ]),
            p("p", Aa, A(h.value ? "在线默认用 AI 逐字核对原文；也可点「本机查找」零网络纯本机检索。" : "当前处于离线状态：已自动切为本机查找为主入口（0 网络请求）。"), 1)
          ]),
          p("div", Oa, [
            m[12] || (m[12] = p("span", { class: "er-quick-label" }, "试试问", -1)),
            (k(!0), I(G, null, fe(d.value, (g, T) => (k(), I("button", {
              key: T,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value || y.value,
              title: g.text,
              onClick: (U) => S(g)
            }, [
              p("b", null, A(g.tag), 1)
            ], 8, Ra))), 128))
          ])
        ], 32),
        p("p", $a, A(i.value), 1),
        C.value ? (k(), I("section", Fa, [
          p("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: L,
            tabindex: "-1"
          }, [
            m[14] || (m[14] = De("本机候选原文 ", -1)),
            p("span", null, A(C.value.memories.length) + " 条", 1)
          ], 512),
          p("p", Na, "线索「" + A(C.value.query) + "」 · 由你阅读并判断。", 1),
          C.value.memories.length ? se("", !0) : (k(), I("p", La, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (k(!0), I(G, null, fe(C.value.memories, (g, T) => (k(), I("details", {
            key: g.id,
            open: T === 0,
            class: "er-local-record"
          }, [
            p("summary", null, [
              p("time", {
                datetime: g.date
              }, A(g.date), 9, Pa),
              p("strong", null, A(g.title), 1)
            ]),
            (k(!0), I(G, null, fe(g.sources, (U) => (k(), I("div", {
              key: U.field
            }, [
              p("h4", null, A(Mt(U.field)), 1),
              p("p", null, A(U.text), 1)
            ]))), 128))
          ], 8, Da))), 128))
        ])) : se("", !0),
        (l.value || $.value) && rt.value.length ? (k(), I("div", Ba, [
          p("div", ja, [
            p("span", null, A(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            p("span", Va, A((Nt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          p("ol", Ha, [
            (k(!0), I(G, null, fe(rt.value, (g) => (k(), I("li", {
              key: g.key,
              class: Fe(["er-step", g.state])
            }, [
              m[15] || (m[15] = p("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              p("div", qa, [
                p("strong", null, A(g.label), 1),
                p("span", null, A(g.detail), 1)
              ])
            ], 2))), 128))
          ]),
          p("div", Ua, [
            p("div", Ka, [
              p("small", null, "端侧检索 (" + A(ve.value.engine) + ")", 1),
              p("strong", null, "本机扫描 " + A(ve.value.localScanned) + " 条 · 命中 " + A(ve.value.localMatched) + " 条 · 精读 " + A(ve.value.localRead) + " 条", 1)
            ]),
            p("div", Wa, [
              m[16] || (m[16] = p("small", null, "云端请求数据", -1)),
              p("strong", null, A(Dt(ve.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            p("div", Xa, [
              m[17] || (m[17] = p("small", null, "多模态隐私边界", -1)),
              p("strong", null, "音频上传 " + A(ve.value.audioUploads) + " 次 · 原图上传 " + A(ve.value.photoUploads) + " 张", 1)
            ]),
            p("div", za, [
              m[18] || (m[18] = p("small", null, "逐字引文校验", -1)),
              $.value ? (k(), I("strong", Ga, "放行 " + A($.value.checkedQuotes) + " 处 · 拦截 " + A($.value.rejected) + " 项", 1)) : (k(), I("strong", Ja, "等待核验裁决"))
            ])
          ])
        ])) : se("", !0),
        a.value ? (k(), I("p", Ya, A(a.value), 1)) : se("", !0),
        v.value ? (k(), I("div", Qa, [
          m[19] || (m[19] = p("div", null, [
            p("strong", null, "没找到完全对上的原词？"),
            p("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          p("button", {
            class: "er-link",
            type: "button",
            onClick: E
          }, "开启端侧语义并重检")
        ])) : se("", !0),
        $.value ? (k(), I("div", Za, [
          p("div", null, [
            p("h3", null, A(Et.value), 1),
            p("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + A($.value.rejected ? `有 ${$.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          at.value ? (k(), I("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!H.value,
            onClick: ne
          }, A(H.value ? "收起对照" : "对照两条记录"), 9, ec)) : se("", !0)
        ])) : se("", !0),
        $.value && at.value ? wn((k(), I("section", tc, [
          m[21] || (m[21] = p("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          H.value ? (k(), I("div", nc, [
            (k(), I(G, null, fe([0, 1], (g) => p("div", {
              key: g,
              class: "er-compare-picker"
            }, [
              p("label", {
                for: `er-compare-record-${g}`
              }, A(g === 0 ? "第一条记录" : "第二条记录"), 9, sc),
              p("select", {
                id: `er-compare-record-${g}`,
                value: H.value[g],
                onChange: (T) => Q(g, T)
              }, [
                (k(!0), I(G, null, fe(He.value, (T) => (k(), I("option", {
                  key: T.memoryId,
                  value: T.memoryId,
                  disabled: T.memoryId === H.value[1 - g]
                }, A(T.memory.date) + " · " + A(T.memory.title), 9, rc))), 128))
              ], 40, oc)
            ])), 64))
          ])) : se("", !0),
          p("div", lc, [
            (k(!0), I(G, null, fe($.value.clues, (g) => (k(), I("button", {
              key: g.id,
              class: Fe(["er-clue", { active: V.value === g.id }]),
              type: "button",
              "aria-pressed": V.value === g.id,
              onClick: (T) => K(g.id)
            }, A(g.text), 11, ic))), 128))
          ]),
          (k(!0), I(G, null, fe($.value.clues, (g) => (k(), I("article", {
            key: g.id,
            class: Fe(["er-compare-row", { "er-compare-row-active": V.value === g.id }])
          }, [
            p("h4", null, A(g.text), 1),
            (k(!0), I(G, null, fe(Pt.value, (T) => {
              var U, ue, Y, ke;
              return k(), I("div", {
                key: T.id,
                class: "er-proof er-compare-side"
              }, [
                p("div", ac, [
                  p("span", cc, A(T.date), 1),
                  p("span", {
                    class: "er-tag",
                    "data-status": ((U = N(T.id, g.id)) == null ? void 0 : U.status) ?? "unknown"
                  }, A(Ct[((ue = N(T.id, g.id)) == null ? void 0 : ue.status) ?? "unknown"]), 9, uc)
                ]),
                (k(!0), I(G, null, fe(((Y = N(T.id, g.id)) == null ? void 0 : Y.sources) ?? [], (qe, gn) => {
                  var he;
                  return k(), I("blockquote", {
                    key: gn,
                    class: "er-quote-clickable",
                    onClick: (ut) => M(T.id, qe.field, qe.quote)
                  }, [
                    p("span", {
                      class: "er-ink-quote",
                      "data-status": (he = N(T.id, g.id)) == null ? void 0 : he.status
                    }, A(qe.quote), 9, dc),
                    p("cite", null, [
                      De(A(Mt(qe.field)) + " · 已核对逐字引用 ", 1),
                      p("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: jt((ut) => M(T.id, qe.field, qe.quote), ["stop"])
                      }, "定位原文 ↗", 8, hc)
                    ])
                  ], 8, fc);
                }), 128)),
                (ke = N(T.id, g.id)) != null && ke.sources.length ? se("", !0) : (k(), I("p", pc, "这条记录没有可引用的原文依据。")),
                p("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${T.date} ${T.title} 的原文`,
                  onClick: (qe) => _e(T.id)
                }, [...m[20] || (m[20] = [
                  De("查看原文 ", -1),
                  p("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, mc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [Oi, H.value]
        ]) : se("", !0),
        $.value ? (k(), I("div", gc, [
          p("aside", vc, [
            m[23] || (m[23] = p("h3", null, "你的线索", -1)),
            m[24] || (m[24] = p("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (k(!0), I(G, null, fe($.value.clues, (g) => (k(), I("button", {
              key: g.id,
              class: Fe(["er-clue", { active: V.value === g.id }]),
              "aria-pressed": V.value === g.id,
              onClick: (T) => K(g.id)
            }, A(g.text), 11, _c))), 128)),
            o.value.length ? (k(), I("div", yc, [
              m[22] || (m[22] = p("h4", null, "本轮纠正", -1)),
              (k(!0), I(G, null, fe(o.value, (g, T) => (k(), I("p", { key: T }, A(g), 1))), 128))
            ])) : se("", !0)
          ]),
          p("section", bc, [
            p("h3", null, [
              m[25] || (m[25] = De("候选记忆 ", -1)),
              p("span", null, A(He.value.length), 1)
            ]),
            He.value.length ? se("", !0) : (k(), I("p", wc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (k(!0), I(G, null, fe(He.value, (g) => (k(), I("button", {
              key: g.memoryId,
              class: Fe(["er-memory", { active: P.value === g.memoryId }]),
              "aria-pressed": P.value === g.memoryId,
              onClick: (T) => B(g.memoryId)
            }, [
              p("span", Sc, A(g.memory.date), 1),
              p("strong", null, A(g.memory.title), 1),
              p("span", Cc, A(g.supported) + " 条线索有支持 · " + A(g.conflicts) + " 条明确冲突", 1),
              (k(!0), I(G, null, fe($.value.clues.filter((T) => !V.value || T.id === V.value), (T) => {
                var U, ue;
                return k(), I("span", {
                  key: T.id,
                  class: "er-matrix"
                }, [
                  p("span", null, A(T.text), 1),
                  p("span", {
                    class: "er-tag",
                    "data-status": ((U = N(g.memoryId, T.id)) == null ? void 0 : U.status) ?? "unknown"
                  }, A(Ct[((ue = N(g.memoryId, T.id)) == null ? void 0 : ue.status) ?? "unknown"]), 9, Mc)
                ]);
              }), 128))
            ], 10, xc))), 128))
          ]),
          p("section", {
            ref_key: "originalPanel",
            ref: F,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            m[29] || (m[29] = p("h3", null, "原始证据", -1)),
            Oe.value ? (k(), I(G, { key: 0 }, [
              p("p", Ec, A(Oe.value.date) + " · " + A(Oe.value.id), 1),
              (k(!0), I(G, null, fe(Us.value, (g) => {
                var T;
                return k(), I("article", {
                  key: g.clueId,
                  class: "er-proof"
                }, [
                  p("h4", null, A((T = $.value.clues.find((U) => U.id === g.clueId)) == null ? void 0 : T.text), 1),
                  p("span", {
                    class: "er-tag",
                    "data-status": g.status
                  }, A(Ct[g.status]), 9, kc),
                  g.status === "unknown" ? (k(), I("p", Tc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : se("", !0),
                  (k(!0), I(G, null, fe(g.sources, (U, ue) => (k(), I("blockquote", {
                    key: ue,
                    class: "er-quote-clickable",
                    onClick: (Y) => M(Oe.value.id, U.field, U.quote)
                  }, [
                    p("span", null, A(U.quote), 1),
                    p("cite", null, [
                      De(A(Mt(U.field)) + " · 已核对逐字引用 ", 1),
                      p("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: jt((Y) => M(Oe.value.id, U.field, U.quote), ["stop"])
                      }, "定位原文 ↗", 8, Ac)
                    ])
                  ], 8, Ic))), 128))
                ]);
              }), 128)),
              p("details", {
                ref_key: "originalDetails",
                ref: ee,
                class: "er-original"
              }, [
                m[27] || (m[27] = p("summary", null, "查看这条记录的完整来源", -1)),
                (k(!0), I(G, null, fe(Oe.value.sources, (g) => (k(), I("div", {
                  key: g.field
                }, [
                  p("h4", null, [
                    De(A(Mt(g.field)) + " ", 1),
                    g.origin === "image_model" ? (k(), I("small", Oc, "未核对的 AI 观察")) : se("", !0)
                  ]),
                  p("p", null, [
                    (k(!0), I(G, null, fe(O(g.text, g.field), (T, U) => (k(), I(G, { key: U }, [
                      T.hit ? (k(), I("mark", Rc, A(T.text), 1)) : (k(), I(G, { key: 1 }, [
                        De(A(T.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                Oe.value.generated ? (k(), I("div", $c, [
                  m[26] || (m[26] = p("h4", null, [
                    De("AI 整理 / 保存正文 "),
                    p("small", null, "不作为用户原话证据")
                  ], -1)),
                  p("p", null, A(Oe.value.generated), 1)
                ])) : se("", !0),
                Oe.value.sources.some((g) => g.origin === "user") ? se("", !0) : (k(), I("p", Fc, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              p("div", Nc, [
                m[28] || (m[28] = p("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                p("div", Lc, [
                  wn(p("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": m[6] || (m[6] = (g) => it.value = g),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [os, it.value]
                  ]),
                  p("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: Re
                  }, "📌 收入可核验回忆卡")
                ]),
                Lt.value ? (k(), I("p", Dc, A(Lt.value), 1)) : se("", !0)
              ])
            ], 64)) : (k(), I("p", Pc, "选一条候选记录查看证据。"))
          ], 512)
        ])) : se("", !0),
        $.value ? (k(), I("section", Bc, [
          p("h3", null, A(((j = $.value.clarification) == null ? void 0 : j.question) || "有什么线索需要调整？"), 1),
          p("div", jc, [
            (k(!0), I(G, null, fe(((q = $.value.clarification) == null ? void 0 : q.options) ?? [], (g, T) => (k(), I("button", {
              key: T,
              class: "er-option",
              disabled: l.value,
              onClick: (U) => Ks(g.text)
            }, A(g.label), 9, Vc))), 128))
          ]),
          p("form", {
            onSubmit: m[8] || (m[8] = jt((g) => s.value.trim() && Ks(s.value.trim()), ["prevent"]))
          }, [
            m[30] || (m[30] = p("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            p("div", Hc, [
              wn(p("input", {
                id: "er-correction",
                "onUpdate:modelValue": m[7] || (m[7] = (g) => s.value = g),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, qc), [
                [os, s.value]
              ]),
              p("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, "🎙 语音纠正", 8, Uc),
              p("button", {
                class: "er-primary",
                disabled: l.value || !s.value.trim()
              }, "调整后重新查找", 8, Kc)
            ]),
            m[31] || (m[31] = p("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          m[32] || (m[32] = p("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : se("", !0),
        St.value.length ? (k(), I("section", Wc, [
          p("div", Xc, [
            p("h3", null, [
              m[33] || (m[33] = De("已保存的可核验回忆卡 ", -1)),
              p("span", null, A(St.value.length), 1)
            ]),
            m[34] || (m[34] = p("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          p("div", zc, [
            (k(!0), I(G, null, fe(St.value, (g) => {
              var T, U, ue;
              return k(), I("article", {
                key: g.id,
                class: "er-saved-card",
                "data-freshness": ((T = lt.value[g.id]) == null ? void 0 : T.state) ?? "valid"
              }, [
                p("div", Jc, [
                  p("span", Yc, A(g.memoryDate) + " · " + A(g.memoryTitle), 1),
                  p("span", {
                    class: "er-fresh-tag",
                    "data-state": ((U = lt.value[g.id]) == null ? void 0 : U.state) ?? "valid"
                  }, A(((ue = lt.value[g.id]) == null ? void 0 : ue.reason) ?? "原文指纹一致 · 引文有效"), 9, Qc)
                ]),
                p("p", Zc, "线索：" + A(g.query), 1),
                g.resolutionNote ? (k(), I("p", eu, "备注：" + A(g.resolutionNote), 1)) : se("", !0),
                (k(!0), I(G, null, fe(g.quotes.filter((Y) => Y.quote).slice(0, 2), (Y, ke) => (k(), I("blockquote", {
                  key: ke,
                  class: "er-saved-quote"
                }, "“" + A(Y.quote) + "”", 1))), 128)),
                p("div", tu, [
                  p("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (Y) => ze(g)
                  }, "重新核验", 8, nu),
                  g.demo ? se("", !0) : (k(), I("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: (Y) => mn(g)
                  }, "查看原文", 8, su)),
                  p("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (Y) => we(g.id)
                  }, "删除", 8, ou)
                ])
              ], 8, Gc);
            }), 128))
          ])
        ])) : se("", !0),
        te.value.length ? (k(), I("details", ru, [
          p("summary", null, "为什么这样判断 · 查看真实工具执行（" + A(te.value.length) + " 次）", 1),
          p("ol", null, [
            (k(!0), I(G, null, fe(te.value, (g, T) => (k(), I("li", { key: T }, [
              p("strong", null, A(g.name), 1),
              p("span", null, A(g.result) + " · " + A(g.time) + "ms", 1),
              p("code", null, A(g.args), 1)
            ]))), 128))
          ]),
          m[35] || (m[35] = p("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : se("", !0),
        r.value && !$.value && !l.value && !a.value ? (k(), I("p", lu, "上次线索：" + A(r.value), 1)) : se("", !0)
      ], 2);
    };
  }
}), To = document.getElementById("evidenceWorkspace");
To && (Yi(iu).mount(To), window.LuminaEvidence = { version: "0.1.0" });
