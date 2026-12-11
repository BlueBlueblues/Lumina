/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Rs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ae = {}, zt = [], Ft = () => {
}, Uo = () => !1, Wn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Fs = (e) => e.startsWith("onUpdate:"), tt = Object.assign, Ko = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, sl = Object.prototype.hasOwnProperty, se = (e, t) => sl.call(e, t), G = Array.isArray, Xt = (e) => zn(e) === "[object Map]", Wo = (e) => zn(e) === "[object Set]", oe = (e) => typeof e == "function", _e = (e) => typeof e == "string", Mt = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", zo = (e) => (me(e) || oe(e)) && oe(e.then) && oe(e.catch), Xo = Object.prototype.toString, zn = (e) => Xo.call(e), ol = (e) => zn(e).slice(8, -1), Jo = (e) => zn(e) === "[object Object]", Ns = (e) => _e(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, an = /* @__PURE__ */ Rs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Xn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, rl = /-\w/g, bt = Xn(
  (e) => e.replace(rl, (t) => t.slice(1).toUpperCase())
), ll = /\B([A-Z])/g, Et = Xn(
  (e) => e.replace(ll, "-$1").toLowerCase()
), Go = Xn((e) => e.charAt(0).toUpperCase() + e.slice(1)), ls = Xn(
  (e) => e ? `on${Go(e)}` : ""
), _t = (e, t) => !Object.is(e, t), Rn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Yo = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Ls = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let lo;
const Jn = () => lo || (lo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ds(e) {
  if (G(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = _e(s) ? ul(s) : Ds(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (_e(e) || me(e))
    return e;
}
const il = /;(?![^(]*\))/g, al = /:([^]+)/, cl = /\/\*[^]*?\*\//g;
function ul(e) {
  const t = {};
  return e.replace(cl, "").split(il).forEach((n) => {
    if (n) {
      const s = n.split(al);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Ue(e) {
  let t = "";
  if (_e(e))
    t = e;
  else if (G(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ue(e[n]);
      s && (t += s + " ");
    }
  else if (me(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const fl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", dl = /* @__PURE__ */ Rs(fl);
function Qo(e) {
  return !!e || e === "";
}
const Zo = (e) => !!(e && e.__v_isRef === !0), A = (e) => _e(e) ? e : e == null ? "" : G(e) || me(e) && (e.toString === Xo || !oe(e.toString)) ? Zo(e) ? A(e.value) : JSON.stringify(e, er, 2) : String(e), er = (e, t) => Zo(t) ? er(e, t.value) : Xt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[is(s, r) + " =>"] = o, n),
    {}
  )
} : Wo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => is(n))
} : Mt(t) ? is(t) : me(t) && !G(t) && !Jo(t) ? String(t) : t, is = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Mt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Oe;
class hl {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Oe, !t && Oe && (this.index = (Oe.scopes || (Oe.scopes = [])).push(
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
      const n = Oe;
      try {
        return Oe = this, t();
      } finally {
        Oe = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Oe, Oe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Oe = this.prevScope, this.prevScope = void 0);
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
function pl() {
  return Oe;
}
let le;
const as = /* @__PURE__ */ new WeakSet();
class tr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Oe && Oe.active && Oe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, as.has(this) && (as.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || sr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, io(this), or(this);
    const t = le, n = Je;
    le = this, Je = !0;
    try {
      return this.fn();
    } finally {
      rr(this), le = t, Je = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        js(t);
      this.deps = this.depsTail = void 0, io(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? as.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ys(this) && this.run();
  }
  get dirty() {
    return ys(this);
  }
}
let nr = 0, cn, un;
function sr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = un, un = e;
    return;
  }
  e.next = cn, cn = e;
}
function Bs() {
  nr++;
}
function Ps() {
  if (--nr > 0)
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
function or(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function rr(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), js(s), ml(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function ys(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (lr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function lr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === mn) || (e.globalVersion = mn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ys(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = le, s = Je;
  le = e, Je = !0;
  try {
    or(e);
    const o = e.fn(e._value);
    (t.version === 0 || _t(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    le = n, Je = s, rr(e), e.flags &= -3;
  }
}
function js(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      js(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ml(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Je = !0;
const ir = [];
function wt() {
  ir.push(Je), Je = !1;
}
function xt() {
  const e = ir.pop();
  Je = e === void 0 ? !0 : e;
}
function io(e) {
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
let mn = 0;
class gl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Vs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!le || !Je || le === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== le)
      n = this.activeLink = new gl(le, this), le.deps ? (n.prevDep = le.depsTail, le.depsTail.nextDep = n, le.depsTail = n) : le.deps = le.depsTail = n, ar(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = le.depsTail, n.nextDep = void 0, le.depsTail.nextDep = n, le.depsTail = n, le.deps === n && (le.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, mn++, this.notify(t);
  }
  notify(t) {
    Bs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ps();
    }
  }
}
function ar(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        ar(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const _s = /* @__PURE__ */ new WeakMap(), Nt = Symbol(
  ""
), bs = Symbol(
  ""
), gn = Symbol(
  ""
);
function Ie(e, t, n) {
  if (Je && le) {
    let s = _s.get(e);
    s || _s.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new Vs()), o.map = s, o.key = n), o.track();
  }
}
function lt(e, t, n, s, o, r) {
  const l = _s.get(e);
  if (!l) {
    mn++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (Bs(), t === "clear")
    l.forEach(i);
  else {
    const a = G(e), f = a && Ns(n);
    if (a && n === "length") {
      const u = Number(s);
      l.forEach((p, _) => {
        (_ === "length" || _ === gn || !Mt(_) && _ >= u) && i(p);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && i(l.get(n)), f && i(l.get(gn)), t) {
        case "add":
          a ? f && i(l.get("length")) : (i(l.get(Nt)), Xt(e) && i(l.get(bs)));
          break;
        case "delete":
          a || (i(l.get(Nt)), Xt(e) && i(l.get(bs)));
          break;
        case "set":
          Xt(e) && i(l.get(Nt));
          break;
      }
  }
  Ps();
}
function qt(e) {
  const t = te(e);
  return t === e ? t : (Ie(t, "iterate", gn), We(e) ? t : t.map(Ce));
}
function Gn(e) {
  return Ie(e = te(e), "iterate", gn), e;
}
const vl = {
  __proto__: null,
  [Symbol.iterator]() {
    return cs(this, Symbol.iterator, Ce);
  },
  concat(...e) {
    return qt(this).concat(
      ...e.map((t) => G(t) ? qt(t) : t)
    );
  },
  entries() {
    return cs(this, "entries", (e) => (e[1] = Ce(e[1]), e));
  },
  every(e, t) {
    return ot(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ot(this, "filter", e, t, (n) => n.map(Ce), arguments);
  },
  find(e, t) {
    return ot(this, "find", e, t, Ce, arguments);
  },
  findIndex(e, t) {
    return ot(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ot(this, "findLast", e, t, Ce, arguments);
  },
  findLastIndex(e, t) {
    return ot(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ot(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return us(this, "includes", e);
  },
  indexOf(...e) {
    return us(this, "indexOf", e);
  },
  join(e) {
    return qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return us(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ot(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return on(this, "pop");
  },
  push(...e) {
    return on(this, "push", e);
  },
  reduce(e, ...t) {
    return ao(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ao(this, "reduceRight", e, t);
  },
  shift() {
    return on(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ot(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return on(this, "splice", e);
  },
  toReversed() {
    return qt(this).toReversed();
  },
  toSorted(e) {
    return qt(this).toSorted(e);
  },
  toSpliced(...e) {
    return qt(this).toSpliced(...e);
  },
  unshift(...e) {
    return on(this, "unshift", e);
  },
  values() {
    return cs(this, "values", Ce);
  }
};
function cs(e, t, n) {
  const s = Gn(e), o = s[t]();
  return s !== e && !We(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const yl = Array.prototype;
function ot(e, t, n, s, o, r) {
  const l = Gn(e), i = l !== e && !We(e), a = l[t];
  if (a !== yl[t]) {
    const p = a.apply(e, r);
    return i ? Ce(p) : p;
  }
  let f = n;
  l !== e && (i ? f = function(p, _) {
    return n.call(this, Ce(p), _, e);
  } : n.length > 2 && (f = function(p, _) {
    return n.call(this, p, _, e);
  }));
  const u = a.call(l, f, s);
  return i && o ? o(u) : u;
}
function ao(e, t, n, s) {
  const o = Gn(e);
  let r = n;
  return o !== e && (We(e) ? n.length > 3 && (r = function(l, i, a) {
    return n.call(this, l, i, a, e);
  }) : r = function(l, i, a) {
    return n.call(this, l, Ce(i), a, e);
  }), o[t](r, ...s);
}
function us(e, t, n) {
  const s = te(e);
  Ie(s, "iterate", gn);
  const o = s[t](...n);
  return (o === -1 || o === !1) && Us(n[0]) ? (n[0] = te(n[0]), s[t](...n)) : o;
}
function on(e, t, n = []) {
  wt(), Bs();
  const s = te(e)[t].apply(e, n);
  return Ps(), xt(), s;
}
const _l = /* @__PURE__ */ Rs("__proto__,__v_isRef,__isVue"), cr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Mt)
);
function bl(e) {
  Mt(e) || (e = String(e));
  const t = te(this);
  return Ie(t, "has", e), t.hasOwnProperty(e);
}
class ur {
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
      return s === (o ? r ? Al : pr : r ? hr : dr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = G(t);
    if (!o) {
      let a;
      if (l && (a = vl[n]))
        return a;
      if (n === "hasOwnProperty")
        return bl;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ae(t) ? t : s
    );
    if ((Mt(n) ? cr.has(n) : _l(n)) || (o || Ie(t, "get", n), r))
      return i;
    if (Ae(i)) {
      const a = l && Ns(n) ? i : i.value;
      return o && me(a) ? xs(a) : a;
    }
    return me(i) ? o ? xs(i) : mr(i) : i;
  }
}
class fr extends ur {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let r = t[n];
    if (!this._isShallow) {
      const a = St(r);
      if (!We(s) && !St(s) && (r = te(r), s = te(s)), !G(t) && Ae(r) && !Ae(s))
        return a || (r.value = s), !0;
    }
    const l = G(t) && Ns(n) ? Number(n) < t.length : se(t, n), i = Reflect.set(
      t,
      n,
      s,
      Ae(t) ? t : o
    );
    return t === te(o) && (l ? _t(s, r) && lt(t, "set", n, s) : lt(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = se(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && lt(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Mt(n) || !cr.has(n)) && Ie(t, "has", n), s;
  }
  ownKeys(t) {
    return Ie(
      t,
      "iterate",
      G(t) ? "length" : Nt
    ), Reflect.ownKeys(t);
  }
}
class wl extends ur {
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
const xl = /* @__PURE__ */ new fr(), Sl = /* @__PURE__ */ new wl(), Cl = /* @__PURE__ */ new fr(!0);
const ws = (e) => e, En = (e) => Reflect.getPrototypeOf(e);
function kl(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = te(o), l = Xt(r), i = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, f = o[e](...s), u = n ? ws : t ? Bn : Ce;
    return !t && Ie(
      r,
      "iterate",
      a ? bs : Nt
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
function In(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ml(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, l = te(r), i = te(o);
      e || (_t(o, i) && Ie(l, "get", o), Ie(l, "get", i));
      const { has: a } = En(l), f = t ? ws : e ? Bn : Ce;
      if (a.call(l, o))
        return f(r.get(o));
      if (a.call(l, i))
        return f(r.get(i));
      r !== l && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && Ie(te(o), "iterate", Nt), o.size;
    },
    has(o) {
      const r = this.__v_raw, l = te(r), i = te(o);
      return e || (_t(o, i) && Ie(l, "has", o), Ie(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, a = te(i), f = t ? ws : e ? Bn : Ce;
      return !e && Ie(a, "iterate", Nt), i.forEach((u, p) => o.call(r, f(u), f(p), l));
    }
  };
  return tt(
    n,
    e ? {
      add: In("add"),
      set: In("set"),
      delete: In("delete"),
      clear: In("clear")
    } : {
      add(o) {
        !t && !We(o) && !St(o) && (o = te(o));
        const r = te(this);
        return En(r).has.call(r, o) || (r.add(o), lt(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !We(r) && !St(r) && (r = te(r));
        const l = te(this), { has: i, get: a } = En(l);
        let f = i.call(l, o);
        f || (o = te(o), f = i.call(l, o));
        const u = a.call(l, o);
        return l.set(o, r), f ? _t(r, u) && lt(l, "set", o, r) : lt(l, "add", o, r), this;
      },
      delete(o) {
        const r = te(this), { has: l, get: i } = En(r);
        let a = l.call(r, o);
        a || (o = te(o), a = l.call(r, o)), i && i.call(r, o);
        const f = r.delete(o);
        return a && lt(r, "delete", o, void 0), f;
      },
      clear() {
        const o = te(this), r = o.size !== 0, l = o.clear();
        return r && lt(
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
    n[o] = kl(o, e, t);
  }), n;
}
function Hs(e, t) {
  const n = Ml(e, t);
  return (s, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    se(n, o) && o in s ? n : s,
    o,
    r
  );
}
const El = {
  get: /* @__PURE__ */ Hs(!1, !1)
}, Il = {
  get: /* @__PURE__ */ Hs(!1, !0)
}, Tl = {
  get: /* @__PURE__ */ Hs(!0, !1)
};
const dr = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), Al = /* @__PURE__ */ new WeakMap();
function Ol(e) {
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
function $l(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Ol(ol(e));
}
function mr(e) {
  return St(e) ? e : qs(
    e,
    !1,
    xl,
    El,
    dr
  );
}
function Rl(e) {
  return qs(
    e,
    !1,
    Cl,
    Il,
    hr
  );
}
function xs(e) {
  return qs(
    e,
    !0,
    Sl,
    Tl,
    pr
  );
}
function qs(e, t, n, s, o) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = $l(e);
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
function Jt(e) {
  return St(e) ? Jt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function St(e) {
  return !!(e && e.__v_isReadonly);
}
function We(e) {
  return !!(e && e.__v_isShallow);
}
function Us(e) {
  return e ? !!e.__v_raw : !1;
}
function te(e) {
  const t = e && e.__v_raw;
  return t ? te(t) : e;
}
function Fl(e) {
  return !se(e, "__v_skip") && Object.isExtensible(e) && Yo(e, "__v_skip", !0), e;
}
const Ce = (e) => me(e) ? mr(e) : e, Bn = (e) => me(e) ? xs(e) : e;
function Ae(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function J(e) {
  return Nl(e, !1);
}
function Nl(e, t) {
  return Ae(e) ? e : new Ll(e, t);
}
class Ll {
  constructor(t, n) {
    this.dep = new Vs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : te(t), this._value = n ? t : Ce(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || We(t) || St(t);
    t = s ? t : te(t), _t(t, n) && (this._rawValue = t, this._value = s ? t : Ce(t), this.dep.trigger());
  }
}
function Dl(e) {
  return Ae(e) ? e.value : e;
}
const Bl = {
  get: (e, t, n) => t === "__v_raw" ? e : Dl(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Ae(o) && !Ae(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function gr(e) {
  return Jt(e) ? e : new Proxy(e, Bl);
}
class Pl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Vs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = mn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    le !== this)
      return sr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return lr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function jl(e, t, n = !1) {
  let s, o;
  return oe(e) ? s = e : (s = e.get, o = e.set), new Pl(s, o, n);
}
const Tn = {}, Pn = /* @__PURE__ */ new WeakMap();
let $t;
function Vl(e, t = !1, n = $t) {
  if (n) {
    let s = Pn.get(n);
    s || Pn.set(n, s = []), s.push(e);
  }
}
function Hl(e, t, n = ae) {
  const { immediate: s, deep: o, once: r, scheduler: l, augmentJob: i, call: a } = n, f = (N) => o ? N : We(N) || o === !1 || o === 0 ? it(N, 1) : it(N);
  let u, p, _, M, B = !1, R = !1;
  if (Ae(e) ? (p = () => e.value, B = We(e)) : Jt(e) ? (p = () => f(e), B = !0) : G(e) ? (R = !0, B = e.some((N) => Jt(N) || We(N)), p = () => e.map((N) => {
    if (Ae(N))
      return N.value;
    if (Jt(N))
      return f(N);
    if (oe(N))
      return a ? a(N, 2) : N();
  })) : oe(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (_) {
      wt();
      try {
        _();
      } finally {
        xt();
      }
    }
    const N = $t;
    $t = u;
    try {
      return a ? a(e, 3, [M]) : e(M);
    } finally {
      $t = N;
    }
  } : p = Ft, t && o) {
    const N = p, K = o === !0 ? 1 / 0 : o;
    p = () => it(N(), K);
  }
  const z = pl(), P = () => {
    u.stop(), z && z.active && Ko(z.effects, u);
  };
  if (r && t) {
    const N = t;
    t = (...K) => {
      N(...K), P();
    };
  }
  let q = R ? new Array(e.length).fill(Tn) : Tn;
  const U = (N) => {
    if (!(!(u.flags & 1) || !u.dirty && !N))
      if (t) {
        const K = u.run();
        if (o || B || (R ? K.some((Z, be) => _t(Z, q[be])) : _t(K, q))) {
          _ && _();
          const Z = $t;
          $t = u;
          try {
            const be = [
              K,
              // pass undefined as the old value when it's changed for the first time
              q === Tn ? void 0 : R && q[0] === Tn ? [] : q,
              M
            ];
            q = K, a ? a(t, 3, be) : (
              // @ts-expect-error
              t(...be)
            );
          } finally {
            $t = Z;
          }
        }
      } else
        u.run();
  };
  return i && i(U), u = new tr(p), u.scheduler = l ? () => l(U, !1) : U, M = (N) => Vl(N, !1, u), _ = u.onStop = () => {
    const N = Pn.get(u);
    if (N) {
      if (a)
        a(N, 4);
      else
        for (const K of N) K();
      Pn.delete(u);
    }
  }, t ? s ? U(!0) : q = u.run() : l ? l(U.bind(null, !0), !0) : u.run(), P.pause = u.pause.bind(u), P.resume = u.resume.bind(u), P.stop = P, P;
}
function it(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Ae(e))
    it(e.value, t, n);
  else if (G(e))
    for (let s = 0; s < e.length; s++)
      it(e[s], t, n);
  else if (Wo(e) || Xt(e))
    e.forEach((s) => {
      it(s, t, n);
    });
  else if (Jo(e)) {
    for (const s in e)
      it(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && it(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function xn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    Yn(o, t, n);
  }
}
function ct(e, t, n, s) {
  if (oe(e)) {
    const o = xn(e, t, n, s);
    return o && zo(o) && o.catch((r) => {
      Yn(r, t, n);
    }), o;
  }
  if (G(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(ct(e[r], t, n, s));
    return o;
  }
}
function Yn(e, t, n, s = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || ae;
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
      wt(), xn(r, null, 10, [
        e,
        a,
        f
      ]), xt();
      return;
    }
  }
  ql(e, n, o, s, l);
}
function ql(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Te = [];
let Qe = -1;
const Gt = [];
let vt = null, Kt = 0;
const vr = /* @__PURE__ */ Promise.resolve();
let jn = null;
function Rt(e) {
  const t = jn || vr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ul(e) {
  let t = Qe + 1, n = Te.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Te[s], r = vn(o);
    r < e || r === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Ks(e) {
  if (!(e.flags & 1)) {
    const t = vn(e), n = Te[Te.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= vn(n) ? Te.push(e) : Te.splice(Ul(t), 0, e), e.flags |= 1, yr();
  }
}
function yr() {
  jn || (jn = vr.then(br));
}
function Kl(e) {
  G(e) ? Gt.push(...e) : vt && e.id === -1 ? vt.splice(Kt + 1, 0, e) : e.flags & 1 || (Gt.push(e), e.flags |= 1), yr();
}
function co(e, t, n = Qe + 1) {
  for (; n < Te.length; n++) {
    const s = Te[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Te.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function _r(e) {
  if (Gt.length) {
    const t = [...new Set(Gt)].sort(
      (n, s) => vn(n) - vn(s)
    );
    if (Gt.length = 0, vt) {
      vt.push(...t);
      return;
    }
    for (vt = t, Kt = 0; Kt < vt.length; Kt++) {
      const n = vt[Kt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    vt = null, Kt = 0;
  }
}
const vn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function br(e) {
  try {
    for (Qe = 0; Qe < Te.length; Qe++) {
      const t = Te[Qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), xn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Qe < Te.length; Qe++) {
      const t = Te[Qe];
      t && (t.flags &= -2);
    }
    Qe = -1, Te.length = 0, _r(), jn = null, (Te.length || Gt.length) && br();
  }
}
let Ke = null, wr = null;
function Vn(e) {
  const t = Ke;
  return Ke = e, wr = e && e.type.__scopeId || null, t;
}
function Wl(e, t = Ke, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && go(-1);
    const r = Vn(t);
    let l;
    try {
      l = e(...o);
    } finally {
      Vn(r), s._d && go(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function An(e, t) {
  if (Ke === null)
    return e;
  const n = es(Ke), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, l, i, a = ae] = t[o];
    r && (oe(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && it(l), s.push({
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
function At(e, t, n, s) {
  const o = e.dirs, r = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    r && (i.oldValue = r[l].value);
    let a = i.dir[s];
    a && (wt(), ct(a, n, 8, [
      e.el,
      i,
      e,
      t
    ]), xt());
  }
}
const zl = Symbol("_vte"), Xl = (e) => e.__isTeleport, Jl = Symbol("_leaveCb");
function Ws(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ws(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Gl(e, t) {
  return oe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    tt({ name: e.name }, t, { setup: e })
  ) : e;
}
function Yl(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Hn = /* @__PURE__ */ new WeakMap();
function fn(e, t, n, s, o = !1) {
  if (G(e)) {
    e.forEach(
      (B, R) => fn(
        B,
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
  const r = s.shapeFlag & 4 ? es(s.component) : s.el, l = o ? null : r, { i, r: a } = e, f = t && t.r, u = i.refs === ae ? i.refs = {} : i.refs, p = i.setupState, _ = te(p), M = p === ae ? Uo : (B) => se(_, B);
  if (f != null && f !== a) {
    if (uo(t), _e(f))
      u[f] = null, M(f) && (p[f] = null);
    else if (Ae(f)) {
      f.value = null;
      const B = t;
      B.k && (u[B.k] = null);
    }
  }
  if (oe(a))
    xn(a, i, 12, [l, u]);
  else {
    const B = _e(a), R = Ae(a);
    if (B || R) {
      const z = () => {
        if (e.f) {
          const P = B ? M(a) ? p[a] : u[a] : a.value;
          if (o)
            G(P) && Ko(P, r);
          else if (G(P))
            P.includes(r) || P.push(r);
          else if (B)
            u[a] = [r], M(a) && (p[a] = u[a]);
          else {
            const q = [r];
            a.value = q, e.k && (u[e.k] = q);
          }
        } else B ? (u[a] = l, M(a) && (p[a] = l)) : R && (a.value = l, e.k && (u[e.k] = l));
      };
      if (l) {
        const P = () => {
          z(), Hn.delete(e);
        };
        P.id = -1, Hn.set(e, P), Ne(P, n);
      } else
        uo(e), z();
    }
  }
}
function uo(e) {
  const t = Hn.get(e);
  t && (t.flags |= 8, Hn.delete(e));
}
Jn().requestIdleCallback;
Jn().cancelIdleCallback;
const dn = (e) => !!e.type.__asyncLoader, Ql = (e) => e.type.__isKeepAlive;
function Zl(e, t, n = kt, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      wt();
      const i = Gs(n), a = ct(t, n, e, l);
      return i(), xt(), a;
    });
    return s ? o.unshift(r) : o.push(r), r;
  }
}
const xr = (e) => (t, n = kt) => {
  (!_n || e === "sp") && Zl(e, (...s) => t(...s), n);
}, ei = xr("m"), ti = xr("um"), ni = Symbol.for("v-ndc");
function de(e, t, n, s) {
  let o;
  const r = n, l = G(e);
  if (l || _e(e)) {
    const i = l && Jt(e);
    let a = !1, f = !1;
    i && (a = !We(e), f = St(e), e = Gn(e)), o = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      o[u] = t(
        a ? f ? Bn(Ce(e[u])) : Ce(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let i = 0; i < e; i++)
      o[i] = t(i + 1, i, void 0, r);
  } else if (me(e))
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
const Ss = (e) => e ? Dr(e) ? es(e) : Ss(e.parent) : null, hn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ tt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Ss(e.parent),
    $root: (e) => Ss(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ks(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Rt.bind(e.proxy)),
    $watch: (e) => Ft
  })
), fs = (e, t) => e !== ae && !e.__isScriptSetup && se(e, t), si = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: l, type: i, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const M = l[t];
      if (M !== void 0)
        switch (M) {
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
        if (fs(s, t))
          return l[t] = 1, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && se(f, t)
        )
          return l[t] = 3, r[t];
        if (n !== ae && se(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const u = hn[t];
    let p, _;
    if (u)
      return t === "$attrs" && Ie(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (p = i.__cssModules) && (p = p[t])
    )
      return p;
    if (n !== ae && se(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      _ = a.config.globalProperties, se(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: r } = e;
    return fs(o, t) ? (o[t] = n, !0) : se(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: r, type: l }
  }, i) {
    let a, f;
    return !!(n[i] || fs(t, i) || (a = r[0]) && se(a, i) || se(s, i) || se(hn, i) || se(o.config.globalProperties, i) || (f = l.__cssModules) && f[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : se(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Sr() {
  return {
    app: null,
    config: {
      isNativeTag: Uo,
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
let oi = 0;
function ri(e, t) {
  return function(s, o = null) {
    oe(s) || (s = tt({}, s)), o != null && !me(o) && (o = null);
    const r = Sr(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const f = r.app = {
      _uid: oi++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: qi,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return l.has(u) || (u && oe(u.install) ? (l.add(u), u.install(f, ...p)) : oe(u) && (l.add(u), u(f, ...p))), f;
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
          const M = f._ceVNode || et(s, o);
          return M.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(M, u, _), a = !0, f._container = u, u.__vue_app__ = f, es(M.component);
        }
      },
      onUnmount(u) {
        i.push(u);
      },
      unmount() {
        a && (ct(
          i,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(u, p) {
        return r.provides[u] = p, f;
      },
      runWithContext(u) {
        const p = Yt;
        Yt = f;
        try {
          return u();
        } finally {
          Yt = p;
        }
      }
    };
    return f;
  };
}
let Yt = null;
function li(e, t, n = !1) {
  const s = Di();
  if (s || Yt) {
    let o = Yt ? Yt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && oe(t) ? t.call(s && s.proxy) : t;
  }
}
const Cr = {}, kr = () => Object.create(Cr), Mr = (e) => Object.getPrototypeOf(e) === Cr;
function ii(e, t, n, s = !1) {
  const o = {}, r = kr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Er(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  n ? e.props = s ? o : Rl(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function ai(e, t, n, s) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, i = te(o), [a] = e.propsOptions;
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
        if (Qn(e.emitsOptions, _))
          continue;
        const M = t[_];
        if (a)
          if (se(r, _))
            M !== r[_] && (r[_] = M, f = !0);
          else {
            const B = bt(_);
            o[B] = Cs(
              a,
              i,
              B,
              M,
              e,
              !1
            );
          }
        else
          M !== r[_] && (r[_] = M, f = !0);
      }
    }
  } else {
    Er(e, t, o, r) && (f = !0);
    let u;
    for (const p in i)
      (!t || // for camelCase
      !se(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Et(p)) === p || !se(t, u))) && (a ? n && // for camelCase
      (n[p] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[p] = Cs(
        a,
        i,
        p,
        void 0,
        e,
        !0
      )) : delete o[p]);
    if (r !== i)
      for (const p in r)
        (!t || !se(t, p)) && (delete r[p], f = !0);
  }
  f && lt(e.attrs, "set", "");
}
function Er(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let a in t) {
      if (an(a))
        continue;
      const f = t[a];
      let u;
      o && se(o, u = bt(a)) ? !r || !r.includes(u) ? n[u] = f : (i || (i = {}))[u] = f : Qn(e.emitsOptions, a) || (!(a in s) || f !== s[a]) && (s[a] = f, l = !0);
    }
  if (r) {
    const a = te(n), f = i || ae;
    for (let u = 0; u < r.length; u++) {
      const p = r[u];
      n[p] = Cs(
        o,
        a,
        p,
        f[p],
        e,
        !se(f, p)
      );
    }
  }
  return l;
}
function Cs(e, t, n, s, o, r) {
  const l = e[n];
  if (l != null) {
    const i = se(l, "default");
    if (i && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && oe(a)) {
        const { propsDefaults: f } = o;
        if (n in f)
          s = f[n];
        else {
          const u = Gs(o);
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
    ] && (s === "" || s === Et(n)) && (s = !0));
  }
  return s;
}
function ci(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return me(e) && s.set(e, zt), zt;
  if (G(r))
    for (let f = 0; f < r.length; f++) {
      const u = bt(r[f]);
      fo(u) && (l[u] = ae);
    }
  else if (r)
    for (const f in r) {
      const u = bt(f);
      if (fo(u)) {
        const p = r[f], _ = l[u] = G(p) || oe(p) ? { type: p } : tt({}, p), M = _.type;
        let B = !1, R = !0;
        if (G(M))
          for (let z = 0; z < M.length; ++z) {
            const P = M[z], q = oe(P) && P.name;
            if (q === "Boolean") {
              B = !0;
              break;
            } else q === "String" && (R = !1);
          }
        else
          B = oe(M) && M.name === "Boolean";
        _[
          0
          /* shouldCast */
        ] = B, _[
          1
          /* shouldCastTrue */
        ] = R, (B || se(_, "default")) && i.push(u);
      }
    }
  const a = [l, i];
  return me(e) && s.set(e, a), a;
}
function fo(e) {
  return e[0] !== "$" && !an(e);
}
const zs = (e) => e === "_" || e === "_ctx" || e === "$stable", Xs = (e) => G(e) ? e.map(Ze) : [Ze(e)], ui = (e, t, n) => {
  if (t._n)
    return t;
  const s = Wl((...o) => Xs(t(...o)), n);
  return s._c = !1, s;
}, Ir = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (zs(o)) continue;
    const r = e[o];
    if (oe(r))
      t[o] = ui(o, r, s);
    else if (r != null) {
      const l = Xs(r);
      t[o] = () => l;
    }
  }
}, Tr = (e, t) => {
  const n = Xs(t);
  e.slots.default = () => n;
}, Ar = (e, t, n) => {
  for (const s in t)
    (n || !zs(s)) && (e[s] = t[s]);
}, fi = (e, t, n) => {
  const s = e.slots = kr();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Ar(s, t, n), n && Yo(s, "_", o, !0)) : Ir(t, s);
  } else t && Tr(e, t);
}, di = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, l = ae;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : Ar(o, t, n) : (r = !t.$stable, Ir(t, o)), l = t;
  } else t && (Tr(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !zs(i) && l[i] == null && delete o[i];
}, Ne = Ii;
function hi(e) {
  return pi(e);
}
function pi(e, t) {
  const n = Jn();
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
    setScopeId: M = Ft,
    insertStaticContent: B
  } = e, R = (c, d, v, S = null, b = null, w = null, O = void 0, I = null, k = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !rn(c, d) && (S = Re(c), $e(c, b, w, !0), c = null), d.patchFlag === -2 && (k = !1, d.dynamicChildren = null);
    const { type: x, ref: L, shapeFlag: F } = d;
    switch (x) {
      case Zn:
        z(c, d, v, S);
        break;
      case Ct:
        P(c, d, v, S);
        break;
      case Fn:
        c == null && q(d, v, S, O);
        break;
      case X:
        ut(
          c,
          d,
          v,
          S,
          b,
          w,
          O,
          I,
          k
        );
        break;
      default:
        F & 1 ? K(
          c,
          d,
          v,
          S,
          b,
          w,
          O,
          I,
          k
        ) : F & 6 ? Lt(
          c,
          d,
          v,
          S,
          b,
          w,
          O,
          I,
          k
        ) : (F & 64 || F & 128) && x.process(
          c,
          d,
          v,
          S,
          b,
          w,
          O,
          I,
          k,
          ht
        );
    }
    L != null && b ? fn(L, c && c.ref, w, d || c, !d) : L == null && c && c.ref != null && fn(c.ref, null, w, c, !0);
  }, z = (c, d, v, S) => {
    if (c == null)
      s(
        d.el = i(d.children),
        v,
        S
      );
    else {
      const b = d.el = c.el;
      d.children !== c.children && f(b, d.children);
    }
  }, P = (c, d, v, S) => {
    c == null ? s(
      d.el = a(d.children || ""),
      v,
      S
    ) : d.el = c.el;
  }, q = (c, d, v, S) => {
    [c.el, c.anchor] = B(
      c.children,
      d,
      v,
      S,
      c.el,
      c.anchor
    );
  }, U = ({ el: c, anchor: d }, v, S) => {
    let b;
    for (; c && c !== d; )
      b = _(c), s(c, v, S), c = b;
    s(d, v, S);
  }, N = ({ el: c, anchor: d }) => {
    let v;
    for (; c && c !== d; )
      v = _(c), o(c), c = v;
    o(d);
  }, K = (c, d, v, S, b, w, O, I, k) => {
    if (d.type === "svg" ? O = "svg" : d.type === "math" && (O = "mathml"), c == null)
      Z(
        d,
        v,
        S,
        b,
        w,
        O,
        I,
        k
      );
    else {
      const x = c.el && c.el._isVueCE ? c.el : null;
      try {
        x && x._beginPatch(), he(
          c,
          d,
          b,
          w,
          O,
          I,
          k
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, Z = (c, d, v, S, b, w, O, I) => {
    let k, x;
    const { props: L, shapeFlag: F, transition: D, dirs: H } = c;
    if (k = c.el = l(
      c.type,
      w,
      L && L.is,
      L
    ), F & 8 ? u(k, c.children) : F & 16 && ce(
      c.children,
      k,
      null,
      S,
      b,
      ds(c, w),
      O,
      I
    ), H && At(c, null, S, "created"), be(k, c, c.scopeId, O, S), L) {
      for (const Y in L)
        Y !== "value" && !an(Y) && r(k, Y, null, L[Y], w, S);
      "value" in L && r(k, "value", null, L.value, w), (x = L.onVnodeBeforeMount) && Ye(x, S, c);
    }
    H && At(c, null, S, "beforeMount");
    const W = mi(b, D);
    W && D.beforeEnter(k), s(k, d, v), ((x = L && L.onVnodeMounted) || W || H) && Ne(() => {
      x && Ye(x, S, c), W && D.enter(k), H && At(c, null, S, "mounted");
    }, b);
  }, be = (c, d, v, S, b) => {
    if (v && M(c, v), S)
      for (let w = 0; w < S.length; w++)
        M(c, S[w]);
    if (b) {
      let w = b.subTree;
      if (d === w || Rr(w.type) && (w.ssContent === d || w.ssFallback === d)) {
        const O = b.vnode;
        be(
          c,
          O,
          O.scopeId,
          O.slotScopeIds,
          b.parent
        );
      }
    }
  }, ce = (c, d, v, S, b, w, O, I, k = 0) => {
    for (let x = k; x < c.length; x++) {
      const L = c[x] = I ? yt(c[x]) : Ze(c[x]);
      R(
        null,
        L,
        d,
        v,
        S,
        b,
        w,
        O,
        I
      );
    }
  }, he = (c, d, v, S, b, w, O) => {
    const I = d.el = c.el;
    let { patchFlag: k, dynamicChildren: x, dirs: L } = d;
    k |= c.patchFlag & 16;
    const F = c.props || ae, D = d.props || ae;
    let H;
    if (v && Ot(v, !1), (H = D.onVnodeBeforeUpdate) && Ye(H, v, d, c), L && At(d, c, v, "beforeUpdate"), v && Ot(v, !0), (F.innerHTML && D.innerHTML == null || F.textContent && D.textContent == null) && u(I, ""), x ? ke(
      c.dynamicChildren,
      x,
      I,
      v,
      S,
      ds(d, b),
      w
    ) : O || dt(
      c,
      d,
      I,
      null,
      v,
      S,
      ds(d, b),
      w,
      !1
    ), k > 0) {
      if (k & 16)
        ze(I, F, D, v, b);
      else if (k & 2 && F.class !== D.class && r(I, "class", null, D.class, b), k & 4 && r(I, "style", F.style, D.style, b), k & 8) {
        const W = d.dynamicProps;
        for (let Y = 0; Y < W.length; Y++) {
          const Q = W[Y], ve = F[Q], xe = D[Q];
          (xe !== ve || Q === "value") && r(I, Q, ve, xe, b, v);
        }
      }
      k & 1 && c.children !== d.children && u(I, d.children);
    } else !O && x == null && ze(I, F, D, v, b);
    ((H = D.onVnodeUpdated) || L) && Ne(() => {
      H && Ye(H, v, d, c), L && At(d, c, v, "updated");
    }, S);
  }, ke = (c, d, v, S, b, w, O) => {
    for (let I = 0; I < d.length; I++) {
      const k = c[I], x = d[I], L = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        k.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (k.type === X || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !rn(k, x) || // - In the case of a component, it could contain anything.
        k.shapeFlag & 198) ? p(k.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      R(
        k,
        x,
        L,
        null,
        S,
        b,
        w,
        O,
        !0
      );
    }
  }, ze = (c, d, v, S, b) => {
    if (d !== v) {
      if (d !== ae)
        for (const w in d)
          !an(w) && !(w in v) && r(
            c,
            w,
            d[w],
            null,
            b,
            S
          );
      for (const w in v) {
        if (an(w)) continue;
        const O = v[w], I = d[w];
        O !== I && w !== "value" && r(c, w, I, O, b, S);
      }
      "value" in v && r(c, "value", d.value, v.value, b);
    }
  }, ut = (c, d, v, S, b, w, O, I, k) => {
    const x = d.el = c ? c.el : i(""), L = d.anchor = c ? c.anchor : i("");
    let { patchFlag: F, dynamicChildren: D, slotScopeIds: H } = d;
    H && (I = I ? I.concat(H) : H), c == null ? (s(x, v, S), s(L, v, S), ce(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      v,
      L,
      b,
      w,
      O,
      I,
      k
    )) : F > 0 && F & 64 && D && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (ke(
      c.dynamicChildren,
      D,
      v,
      b,
      w,
      O,
      I
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || b && d === b.subTree) && Or(
      c,
      d,
      !0
      /* shallow */
    )) : dt(
      c,
      d,
      v,
      L,
      b,
      w,
      O,
      I,
      k
    );
  }, Lt = (c, d, v, S, b, w, O, I, k) => {
    d.slotScopeIds = I, c == null ? d.shapeFlag & 512 ? b.ctx.activate(
      d,
      v,
      S,
      O,
      k
    ) : nt(
      d,
      v,
      S,
      b,
      w,
      O,
      k
    ) : we(c, d, k);
  }, nt = (c, d, v, S, b, w, O) => {
    const I = c.component = Li(
      c,
      S,
      b
    );
    if (Ql(c) && (I.ctx.renderer = ht), Bi(I, !1, O), I.asyncDep) {
      if (b && b.registerDep(I, It, O), !c.el) {
        const k = I.subTree = et(Ct);
        P(null, k, d, v), c.placeholder = k.el;
      }
    } else
      It(
        I,
        c,
        d,
        v,
        b,
        w,
        O
      );
  }, we = (c, d, v) => {
    const S = d.component = c.component;
    if (Mi(c, d, v))
      if (S.asyncDep && !S.asyncResolved) {
        ft(S, d, v);
        return;
      } else
        S.next = d, S.update();
    else
      d.el = c.el, S.vnode = d;
  }, It = (c, d, v, S, b, w, O) => {
    const I = () => {
      if (c.isMounted) {
        let { next: F, bu: D, u: H, parent: W, vnode: Y } = c;
        {
          const Pe = $r(c);
          if (Pe) {
            F && (F.el = Y.el, ft(c, F, O)), Pe.asyncDep.then(() => {
              c.isUnmounted || I();
            });
            return;
          }
        }
        let Q = F, ve;
        Ot(c, !1), F ? (F.el = Y.el, ft(c, F, O)) : F = Y, D && Rn(D), (ve = F.props && F.props.onVnodeBeforeUpdate) && Ye(ve, W, F, Y), Ot(c, !0);
        const xe = po(c), Be = c.subTree;
        c.subTree = xe, R(
          Be,
          xe,
          // parent may have changed if it's in a teleport
          p(Be.el),
          // anchor may have changed if it's in a fragment
          Re(Be),
          c,
          b,
          w
        ), F.el = xe.el, Q === null && Ei(c, xe.el), H && Ne(H, b), (ve = F.props && F.props.onVnodeUpdated) && Ne(
          () => Ye(ve, W, F, Y),
          b
        );
      } else {
        let F;
        const { el: D, props: H } = d, { bm: W, m: Y, parent: Q, root: ve, type: xe } = c, Be = dn(d);
        Ot(c, !1), W && Rn(W), !Be && (F = H && H.onVnodeBeforeMount) && Ye(F, Q, d), Ot(c, !0);
        {
          ve.ce && // @ts-expect-error _def is private
          ve.ce._def.shadowRoot !== !1 && ve.ce._injectChildStyle(xe);
          const Pe = c.subTree = po(c);
          R(
            null,
            Pe,
            v,
            S,
            c,
            b,
            w
          ), d.el = Pe.el;
        }
        if (Y && Ne(Y, b), !Be && (F = H && H.onVnodeMounted)) {
          const Pe = d;
          Ne(
            () => Ye(F, Q, Pe),
            b
          );
        }
        (d.shapeFlag & 256 || Q && dn(Q.vnode) && Q.vnode.shapeFlag & 256) && c.a && Ne(c.a, b), c.isMounted = !0, d = v = S = null;
      }
    };
    c.scope.on();
    const k = c.effect = new tr(I);
    c.scope.off();
    const x = c.update = k.run.bind(k), L = c.job = k.runIfDirty.bind(k);
    L.i = c, L.id = c.uid, k.scheduler = () => Ks(L), Ot(c, !0), x();
  }, ft = (c, d, v) => {
    d.component = c;
    const S = c.vnode.props;
    c.vnode = d, c.next = null, ai(c, d.props, S, v), di(c, d.children, v), wt(), co(c), xt();
  }, dt = (c, d, v, S, b, w, O, I, k = !1) => {
    const x = c && c.children, L = c ? c.shapeFlag : 0, F = d.children, { patchFlag: D, shapeFlag: H } = d;
    if (D > 0) {
      if (D & 128) {
        Bt(
          x,
          F,
          v,
          S,
          b,
          w,
          O,
          I,
          k
        );
        return;
      } else if (D & 256) {
        Dt(
          x,
          F,
          v,
          S,
          b,
          w,
          O,
          I,
          k
        );
        return;
      }
    }
    H & 8 ? (L & 16 && Ee(x, b, w), F !== x && u(v, F)) : L & 16 ? H & 16 ? Bt(
      x,
      F,
      v,
      S,
      b,
      w,
      O,
      I,
      k
    ) : Ee(x, b, w, !0) : (L & 8 && u(v, ""), H & 16 && ce(
      F,
      v,
      S,
      b,
      w,
      O,
      I,
      k
    ));
  }, Dt = (c, d, v, S, b, w, O, I, k) => {
    c = c || zt, d = d || zt;
    const x = c.length, L = d.length, F = Math.min(x, L);
    let D;
    for (D = 0; D < F; D++) {
      const H = d[D] = k ? yt(d[D]) : Ze(d[D]);
      R(
        c[D],
        H,
        v,
        null,
        b,
        w,
        O,
        I,
        k
      );
    }
    x > L ? Ee(
      c,
      b,
      w,
      !0,
      !1,
      F
    ) : ce(
      d,
      v,
      S,
      b,
      w,
      O,
      I,
      k,
      F
    );
  }, Bt = (c, d, v, S, b, w, O, I, k) => {
    let x = 0;
    const L = d.length;
    let F = c.length - 1, D = L - 1;
    for (; x <= F && x <= D; ) {
      const H = c[x], W = d[x] = k ? yt(d[x]) : Ze(d[x]);
      if (rn(H, W))
        R(
          H,
          W,
          v,
          null,
          b,
          w,
          O,
          I,
          k
        );
      else
        break;
      x++;
    }
    for (; x <= F && x <= D; ) {
      const H = c[F], W = d[D] = k ? yt(d[D]) : Ze(d[D]);
      if (rn(H, W))
        R(
          H,
          W,
          v,
          null,
          b,
          w,
          O,
          I,
          k
        );
      else
        break;
      F--, D--;
    }
    if (x > F) {
      if (x <= D) {
        const H = D + 1, W = H < L ? d[H].el : S;
        for (; x <= D; )
          R(
            null,
            d[x] = k ? yt(d[x]) : Ze(d[x]),
            v,
            W,
            b,
            w,
            O,
            I,
            k
          ), x++;
      }
    } else if (x > D)
      for (; x <= F; )
        $e(c[x], b, w, !0), x++;
    else {
      const H = x, W = x, Y = /* @__PURE__ */ new Map();
      for (x = W; x <= D; x++) {
        const ye = d[x] = k ? yt(d[x]) : Ze(d[x]);
        ye.key != null && Y.set(ye.key, x);
      }
      let Q, ve = 0;
      const xe = D - W + 1;
      let Be = !1, Pe = 0;
      const Tt = new Array(xe);
      for (x = 0; x < xe; x++) Tt[x] = 0;
      for (x = H; x <= F; x++) {
        const ye = c[x];
        if (ve >= xe) {
          $e(ye, b, w, !0);
          continue;
        }
        let je;
        if (ye.key != null)
          je = Y.get(ye.key);
        else
          for (Q = W; Q <= D; Q++)
            if (Tt[Q - W] === 0 && rn(ye, d[Q])) {
              je = Q;
              break;
            }
        je === void 0 ? $e(ye, b, w, !0) : (Tt[je - W] = x + 1, je >= Pe ? Pe = je : Be = !0, R(
          ye,
          d[je],
          v,
          null,
          b,
          w,
          O,
          I,
          k
        ), ve++);
      }
      const Zt = Be ? gi(Tt) : zt;
      for (Q = Zt.length - 1, x = xe - 1; x >= 0; x--) {
        const ye = W + x, je = d[ye], en = d[ye + 1], jt = ye + 1 < L ? (
          // #13559, fallback to el placeholder for unresolved async component
          en.el || en.placeholder
        ) : S;
        Tt[x] === 0 ? R(
          null,
          je,
          v,
          jt,
          b,
          w,
          O,
          I,
          k
        ) : Be && (Q < 0 || x !== Zt[Q] ? Me(je, v, jt, 2) : Q--);
      }
    }
  }, Me = (c, d, v, S, b = null) => {
    const { el: w, type: O, transition: I, children: k, shapeFlag: x } = c;
    if (x & 6) {
      Me(c.component.subTree, d, v, S);
      return;
    }
    if (x & 128) {
      c.suspense.move(d, v, S);
      return;
    }
    if (x & 64) {
      O.move(c, d, v, ht);
      return;
    }
    if (O === X) {
      s(w, d, v);
      for (let F = 0; F < k.length; F++)
        Me(k[F], d, v, S);
      s(c.anchor, d, v);
      return;
    }
    if (O === Fn) {
      U(c, d, v);
      return;
    }
    if (S !== 2 && x & 1 && I)
      if (S === 0)
        I.beforeEnter(w), s(w, d, v), Ne(() => I.enter(w), b);
      else {
        const { leave: F, delayLeave: D, afterLeave: H } = I, W = () => {
          c.ctx.isUnmounted ? o(w) : s(w, d, v);
        }, Y = () => {
          w._isLeaving && w[Jl](
            !0
            /* cancelled */
          ), F(w, () => {
            W(), H && H();
          });
        };
        D ? D(w, W, Y) : Y();
      }
    else
      s(w, d, v);
  }, $e = (c, d, v, S = !1, b = !1) => {
    const {
      type: w,
      props: O,
      ref: I,
      children: k,
      dynamicChildren: x,
      shapeFlag: L,
      patchFlag: F,
      dirs: D,
      cacheIndex: H
    } = c;
    if (F === -2 && (b = !1), I != null && (wt(), fn(I, null, v, c, !0), xt()), H != null && (d.renderCache[H] = void 0), L & 256) {
      d.ctx.deactivate(c);
      return;
    }
    const W = L & 1 && D, Y = !dn(c);
    let Q;
    if (Y && (Q = O && O.onVnodeBeforeUnmount) && Ye(Q, d, c), L & 6)
      De(c.component, v, S);
    else {
      if (L & 128) {
        c.suspense.unmount(v, S);
        return;
      }
      W && At(c, null, d, "beforeUnmount"), L & 64 ? c.type.remove(
        c,
        d,
        v,
        ht,
        S
      ) : x && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !x.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (w !== X || F > 0 && F & 64) ? Ee(
        x,
        d,
        v,
        !1,
        !0
      ) : (w === X && F & 384 || !b && L & 16) && Ee(k, d, v), S && Sn(c);
    }
    (Y && (Q = O && O.onVnodeUnmounted) || W) && Ne(() => {
      Q && Ye(Q, d, c), W && At(c, null, d, "unmounted");
    }, v);
  }, Sn = (c) => {
    const { type: d, el: v, anchor: S, transition: b } = c;
    if (d === X) {
      ns(v, S);
      return;
    }
    if (d === Fn) {
      N(c);
      return;
    }
    const w = () => {
      o(v), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (c.shapeFlag & 1 && b && !b.persisted) {
      const { leave: O, delayLeave: I } = b, k = () => O(v, w);
      I ? I(c.el, w, k) : k();
    } else
      w();
  }, ns = (c, d) => {
    let v;
    for (; c !== d; )
      v = _(c), o(c), c = v;
    o(d);
  }, De = (c, d, v) => {
    const { bum: S, scope: b, job: w, subTree: O, um: I, m: k, a: x } = c;
    ho(k), ho(x), S && Rn(S), b.stop(), w && (w.flags |= 8, $e(O, c, d, v)), I && Ne(I, d), Ne(() => {
      c.isUnmounted = !0;
    }, d);
  }, Ee = (c, d, v, S = !1, b = !1, w = 0) => {
    for (let O = w; O < c.length; O++)
      $e(c[O], d, v, S, b);
  }, Re = (c) => {
    if (c.shapeFlag & 6)
      return Re(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = _(c.anchor || c.el), v = d && d[zl];
    return v ? _(v) : d;
  };
  let Pt = !1;
  const Cn = (c, d, v) => {
    c == null ? d._vnode && $e(d._vnode, null, null, !0) : R(
      d._vnode || null,
      c,
      d,
      null,
      null,
      null,
      v
    ), d._vnode = c, Pt || (Pt = !0, co(), _r(), Pt = !1);
  }, ht = {
    p: R,
    um: $e,
    m: Me,
    r: Sn,
    mt: nt,
    mc: ce,
    pc: dt,
    pbc: ke,
    n: Re,
    o: e
  };
  return {
    render: Cn,
    hydrate: void 0,
    createApp: ri(Cn)
  };
}
function ds({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ot({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function mi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Or(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (G(s) && G(o))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = yt(o[r]), i.el = l.el), !n && i.patchFlag !== -2 && Or(l, i)), i.type === Zn && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === Ct && !i.el && (i.el = l.el);
    }
}
function gi(e) {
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
function $r(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : $r(t);
}
function ho(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const vi = Symbol.for("v-scx"), yi = () => li(vi);
function _i(e, t, n) {
  return bi(e, t, n);
}
function bi(e, t, n = ae) {
  const { immediate: s, deep: o, flush: r, once: l } = n, i = tt({}, n), a = t && s || !t && r !== "post";
  let f;
  if (_n) {
    if (r === "sync") {
      const M = yi();
      f = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!a) {
      const M = () => {
      };
      return M.stop = Ft, M.resume = Ft, M.pause = Ft, M;
    }
  }
  const u = kt;
  i.call = (M, B, R) => ct(M, u, B, R);
  let p = !1;
  r === "post" ? i.scheduler = (M) => {
    Ne(M, u && u.suspense);
  } : r !== "sync" && (p = !0, i.scheduler = (M, B) => {
    B ? M() : Ks(M);
  }), i.augmentJob = (M) => {
    t && (M.flags |= 4), p && (M.flags |= 2, u && (M.id = u.uid, M.i = u));
  };
  const _ = Hl(e, t, i);
  return _n && (f ? f.push(_) : a && _()), _;
}
const wi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${bt(t)}Modifiers`] || e[`${Et(t)}Modifiers`];
function xi(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || ae;
  let o = n;
  const r = t.startsWith("update:"), l = r && wi(s, t.slice(7));
  l && (l.trim && (o = n.map((u) => _e(u) ? u.trim() : u)), l.number && (o = n.map(Ls)));
  let i, a = s[i = ls(t)] || // also try camelCase event handler (#2249)
  s[i = ls(bt(t))];
  !a && r && (a = s[i = ls(Et(t))]), a && ct(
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
    e.emitted[i] = !0, ct(
      f,
      e,
      6,
      o
    );
  }
}
function Si(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let l = {};
  return r ? (G(r) ? r.forEach((i) => l[i] = null) : tt(l, r), me(e) && s.set(e, l), l) : (me(e) && s.set(e, null), null);
}
function Qn(e, t) {
  return !e || !Wn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), se(e, t[0].toLowerCase() + t.slice(1)) || se(e, Et(t)) || se(e, t));
}
function po(e) {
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
    setupState: M,
    ctx: B,
    inheritAttrs: R
  } = e, z = Vn(e);
  let P, q;
  try {
    if (n.shapeFlag & 4) {
      const N = o || s, K = N;
      P = Ze(
        f.call(
          K,
          N,
          u,
          p,
          M,
          _,
          B
        )
      ), q = i;
    } else {
      const N = t;
      P = Ze(
        N.length > 1 ? N(
          p,
          { attrs: i, slots: l, emit: a }
        ) : N(
          p,
          null
        )
      ), q = t.props ? i : Ci(i);
    }
  } catch (N) {
    pn.length = 0, Yn(N, e, 1), P = et(Ct);
  }
  let U = P;
  if (q && R !== !1) {
    const N = Object.keys(q), { shapeFlag: K } = U;
    N.length && K & 7 && (r && N.some(Fs) && (q = ki(
      q,
      r
    )), U = Qt(U, q, !1, !0));
  }
  return n.dirs && (U = Qt(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(n.dirs) : n.dirs), n.transition && Ws(U, n.transition), P = U, Vn(z), P;
}
const Ci = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Wn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ki = (e, t) => {
  const n = {};
  for (const s in e)
    (!Fs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Mi(e, t, n) {
  const { props: s, children: o, component: r } = e, { props: l, children: i, patchFlag: a } = t, f = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? mo(s, l, f) : !!l;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const _ = u[p];
        if (l[_] !== s[_] && !Qn(f, _))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === l ? !1 : s ? l ? mo(s, l, f) : !0 : !!l;
  return !1;
}
function mo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    if (t[r] !== e[r] && !Qn(n, r))
      return !0;
  }
  return !1;
}
function Ei({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Rr = (e) => e.__isSuspense;
function Ii(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : Kl(e);
}
const X = Symbol.for("v-fgt"), Zn = Symbol.for("v-txt"), Ct = Symbol.for("v-cmt"), Fn = Symbol.for("v-stc"), pn = [];
let Le = null;
function E(e = !1) {
  pn.push(Le = e ? null : []);
}
function Ti() {
  pn.pop(), Le = pn[pn.length - 1] || null;
}
let yn = 1;
function go(e, t = !1) {
  yn += e, e < 0 && Le && t && (Le.hasOnce = !0);
}
function Fr(e) {
  return e.dynamicChildren = yn > 0 ? Le || zt : null, Ti(), yn > 0 && Le && Le.push(e), e;
}
function T(e, t, n, s, o, r) {
  return Fr(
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
function Ai(e, t, n, s, o) {
  return Fr(
    et(
      e,
      t,
      n,
      s,
      o,
      !0
    )
  );
}
function Nr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function rn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Lr = ({ key: e }) => e ?? null, Nn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? _e(e) || Ae(e) || oe(e) ? { i: Ke, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, s = 0, o = null, r = e === X ? 0 : 1, l = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Lr(t),
    ref: t && Nn(t),
    scopeId: wr,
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
    ctx: Ke
  };
  return i ? (Js(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= _e(n) ? 8 : 16), yn > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Le && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Le.push(a), a;
}
const et = Oi;
function Oi(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === ni) && (e = Ct), Nr(e)) {
    const i = Qt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Js(i, n), yn > 0 && !r && Le && (i.shapeFlag & 6 ? Le[Le.indexOf(e)] = i : Le.push(i)), i.patchFlag = -2, i;
  }
  if (Hi(e) && (e = e.__vccOpts), t) {
    t = $i(t);
    let { class: i, style: a } = t;
    i && !_e(i) && (t.class = Ue(i)), me(a) && (Us(a) && !G(a) && (a = tt({}, a)), t.style = Ds(a));
  }
  const l = _e(e) ? 1 : Rr(e) ? 128 : Xl(e) ? 64 : me(e) ? 4 : oe(e) ? 2 : 0;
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
function $i(e) {
  return e ? Us(e) || Mr(e) ? tt({}, e) : e : null;
}
function Qt(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: a } = e, f = t ? Ri(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Lr(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? G(r) ? r.concat(Nn(t)) : [r, Nn(t)] : Nn(t)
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
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Qt(e.ssContent),
    ssFallback: e.ssFallback && Qt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && Ws(
    u,
    a.clone(u)
  ), u;
}
function ge(e = " ", t = 0) {
  return et(Zn, null, e, t);
}
function vo(e, t) {
  const n = et(Fn, null, e);
  return n.staticCount = t, n;
}
function ee(e = "", t = !1) {
  return t ? (E(), Ai(Ct, null, e)) : et(Ct, null, e);
}
function Ze(e) {
  return e == null || typeof e == "boolean" ? et(Ct) : G(e) ? et(
    X,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Nr(e) ? yt(e) : et(Zn, null, String(e));
}
function yt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Qt(e);
}
function Js(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (G(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), Js(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Mr(t) ? t._ctx = Ke : o === 3 && Ke && (Ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else oe(t) ? (t = { default: t, _ctx: Ke }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [ge(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ri(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Ue([t.class, s.class]));
      else if (o === "style")
        t.style = Ds([t.style, s.style]);
      else if (Wn(o)) {
        const r = t[o], l = s[o];
        l && r !== l && !(G(r) && r.includes(l)) && (t[o] = r ? [].concat(r, l) : l);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function Ye(e, t, n, s = null) {
  ct(e, t, 7, [
    n,
    s
  ]);
}
const Fi = Sr();
let Ni = 0;
function Li(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || Fi, r = {
    uid: Ni++,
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
    scope: new hl(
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
    propsOptions: ci(s, o),
    emitsOptions: Si(s, o),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = xi.bind(null, r), e.ce && e.ce(r), r;
}
let kt = null;
const Di = () => kt || Ke;
let qn, ks;
{
  const e = Jn(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (r) => {
      o.length > 1 ? o.forEach((l) => l(r)) : o[0](r);
    };
  };
  qn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => kt = n
  ), ks = t(
    "__VUE_SSR_SETTERS__",
    (n) => _n = n
  );
}
const Gs = (e) => {
  const t = kt;
  return qn(e), e.scope.on(), () => {
    e.scope.off(), qn(t);
  };
}, yo = () => {
  kt && kt.scope.off(), qn(null);
};
function Dr(e) {
  return e.vnode.shapeFlag & 4;
}
let _n = !1;
function Bi(e, t = !1, n = !1) {
  t && ks(t);
  const { props: s, children: o } = e.vnode, r = Dr(e);
  ii(e, s, r, t), fi(e, o, n || t);
  const l = r ? Pi(e, t) : void 0;
  return t && ks(!1), l;
}
function Pi(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, si);
  const { setup: s } = n;
  if (s) {
    wt();
    const o = e.setupContext = s.length > 1 ? Vi(e) : null, r = Gs(e), l = xn(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = zo(l);
    if (xt(), r(), (i || e.sp) && !dn(e) && Yl(e), i) {
      if (l.then(yo, yo), t)
        return l.then((a) => {
          _o(e, a);
        }).catch((a) => {
          Yn(a, e, 0);
        });
      e.asyncDep = l;
    } else
      _o(e, l);
  } else
    Br(e);
}
function _o(e, t, n) {
  oe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = gr(t)), Br(e);
}
function Br(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ft);
}
const ji = {
  get(e, t) {
    return Ie(e, "get", ""), e[t];
  }
};
function Vi(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, ji),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function es(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(gr(Fl(e.exposed)), {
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
function Hi(e) {
  return oe(e) && "__vccOpts" in e;
}
const gt = (e, t) => jl(e, t, _n), qi = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ms;
const bo = typeof window < "u" && window.trustedTypes;
if (bo)
  try {
    Ms = /* @__PURE__ */ bo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Pr = Ms ? (e) => Ms.createHTML(e) : (e) => e, Ui = "http://www.w3.org/2000/svg", Ki = "http://www.w3.org/1998/Math/MathML", rt = typeof document < "u" ? document : null, wo = rt && /* @__PURE__ */ rt.createElement("template"), Wi = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? rt.createElementNS(Ui, e) : t === "mathml" ? rt.createElementNS(Ki, e) : n ? rt.createElement(e, { is: n }) : rt.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => rt.createTextNode(e),
  createComment: (e) => rt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => rt.querySelector(e),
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
      wo.innerHTML = Pr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = wo.content;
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
}, zi = Symbol("_vtc");
function Xi(e, t, n) {
  const s = e[zi];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Un = Symbol("_vod"), jr = Symbol("_vsh"), Ji = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Un] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ln(e, t);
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
  e.style.display = t ? e[Un] : "none", e[jr] = !t;
}
const Gi = Symbol(""), Yi = /(?:^|;)\s*display\s*:/;
function Qi(e, t, n) {
  const s = e.style, o = _e(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (_e(t))
        for (const l of t.split(";")) {
          const i = l.slice(0, l.indexOf(":")).trim();
          n[i] == null && Ln(s, i, "");
        }
      else
        for (const l in t)
          n[l] == null && Ln(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), Ln(s, l, n[l]);
  } else if (o) {
    if (t !== n) {
      const l = s[Gi];
      l && (n += ";" + l), s.cssText = n, r = Yi.test(n);
    }
  } else t && e.removeAttribute("style");
  Un in e && (e[Un] = r ? s.display : "", e[jr] && (s.display = "none"));
}
const xo = /\s*!important$/;
function Ln(e, t, n) {
  if (G(n))
    n.forEach((s) => Ln(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Zi(e, t);
    xo.test(n) ? e.setProperty(
      Et(s),
      n.replace(xo, ""),
      "important"
    ) : e[s] = n;
  }
}
const So = ["Webkit", "Moz", "ms"], hs = {};
function Zi(e, t) {
  const n = hs[t];
  if (n)
    return n;
  let s = bt(t);
  if (s !== "filter" && s in e)
    return hs[t] = s;
  s = Go(s);
  for (let o = 0; o < So.length; o++) {
    const r = So[o] + s;
    if (r in e)
      return hs[t] = r;
  }
  return t;
}
const Co = "http://www.w3.org/1999/xlink";
function ko(e, t, n, s, o, r = dl(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Co, t.slice(6, t.length)) : e.setAttributeNS(Co, t, n) : n == null || r && !Qo(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Mt(n) ? String(n) : n
  );
}
function Mo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Pr(n) : n);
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
    i === "boolean" ? n = Qo(n) : n == null && i === "string" ? (n = "", l = !0) : i === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(o || t);
}
function Wt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function ea(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Eo = Symbol("_vei");
function ta(e, t, n, s, o = null) {
  const r = e[Eo] || (e[Eo] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [i, a] = na(t);
    if (s) {
      const f = r[t] = ra(
        s,
        o
      );
      Wt(e, i, f, a);
    } else l && (ea(e, i, l, a), r[t] = void 0);
  }
}
const Io = /(?:Once|Passive|Capture)$/;
function na(e) {
  let t;
  if (Io.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Io); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Et(e.slice(2)), t];
}
let ps = 0;
const sa = /* @__PURE__ */ Promise.resolve(), oa = () => ps || (sa.then(() => ps = 0), ps = Date.now());
function ra(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    ct(
      la(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = oa(), n;
}
function la(e, t) {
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
const To = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ia = (e, t, n, s, o, r) => {
  const l = o === "svg";
  t === "class" ? Xi(e, s, l) : t === "style" ? Qi(e, n, s) : Wn(t) ? Fs(t) || ta(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : aa(e, t, s, l)) ? (Mo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ko(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !_e(s)) ? Mo(e, bt(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ko(e, t, s, l));
};
function aa(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && To(t) && oe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return To(t) && _e(n) ? !1 : t in e;
}
const Ao = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (n) => Rn(t, n) : t;
};
function ca(e) {
  e.target.composing = !0;
}
function Oo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ms = Symbol("_assign");
function $o(e, t, n) {
  return t && (e = e.trim()), n && (e = Ls(e)), e;
}
const gs = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[ms] = Ao(o);
    const r = s || o.props && o.props.type === "number";
    Wt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[ms]($o(e.value, n, r));
    }), (n || r) && Wt(e, "change", () => {
      e.value = $o(e.value, n, r);
    }), t || (Wt(e, "compositionstart", ca), Wt(e, "compositionend", Oo), Wt(e, "change", Oo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, l) {
    if (e[ms] = Ao(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Ls(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, ua = ["ctrl", "shift", "alt", "meta"], fa = {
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
  exact: (e, t) => ua.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ut = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = fa[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, da = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ro = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const r = Et(o.key);
    if (t.some(
      (l) => l === r || da[l] === r
    ))
      return e(o);
  });
}, ha = /* @__PURE__ */ tt({ patchProp: ia }, Wi);
let Fo;
function pa() {
  return Fo || (Fo = hi(ha));
}
const ma = (...e) => {
  const t = pa().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = va(s);
    if (!o) return;
    const r = t._component;
    !oe(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = n(o, !1, ga(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function ga(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function va(e) {
  return _e(e) ? document.querySelector(e) : e;
}
const ya = 4e3, Es = /* @__PURE__ */ new Map(), Kn = /* @__PURE__ */ new Map();
let bn = null;
function Is(e) {
  bn !== e && Kn.clear(), bn = e;
}
function Ts() {
  Es.clear(), Kn.clear();
}
const ts = [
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
function at(e, t) {
  let n = e.indexOf(t);
  for (; n !== -1; ) {
    const s = e.slice(Math.max(0, n - 8), n);
    if (!Vr.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function _a(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    Vr.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function Ys(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const r of ts)
      if (r.some((l) => s.includes(l) || l.includes(s)))
        for (const l of r) l !== s && o.add(l);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let r = 0; r < s.length - 1; r++) {
        const l = s.slice(r, r + 2);
        Hr.has(l) || o.add(l);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Dn = ts.length, As = 68, ba = Dn + As;
function No(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function qr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function Ur(e, t, n) {
  if (e.size >= ya) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function Os(e) {
  const t = e.toLowerCase(), n = Es.get(t);
  if (n) return n;
  const s = new Float32Array(ba);
  for (let i = 0; i < Dn; i++) {
    const a = ts[i];
    let f = 0;
    for (const u of a)
      at(t, u) && (f += 1);
    f > 0 && (s[i] = 1.6 * (1 + Math.log1p(f)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (Hr.has(a)) continue;
    const f = No(a), u = Dn + f % As, p = f & 1 ? -1 : 1;
    s[u] += p * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const a = No(i), f = Dn + a % As, u = a & 1 ? -1 : 1;
    s[f] += u * 0.9;
  }
  const l = qr(s);
  return Ur(Es, t, l), l;
}
async function Lo(e) {
  const t = Kn.get(e);
  if (t) return t;
  if (!bn) return Os(e);
  const n = await bn.embed(e), s = qr(n instanceof Float32Array ? n : new Float32Array(n));
  return Ur(Kn, e, s), s;
}
function Kr(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function Wr(e) {
  return e.map((t) => {
    const n = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), s = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: r };
  });
}
function wa(e, t, n, s) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const a = t.reduce((f, u) => {
      if (r.includes(u)) return f + 4;
      if (l.includes(u)) return f + 2;
      if (i.includes(u)) return f + 1;
      if (s === "synonym") {
        const p = n.get(u) ?? [];
        if (p.some((_) => at(r, _))) return f + 2.5;
        if (p.some((_) => at(l, _))) return f + 1.2;
        if (p.some((_) => at(i, _))) return f + 0.5;
      }
      return f;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function zr(e, t, n) {
  const s = e.length, o = e.reduce((a, f) => a + f.len, 0) / s, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let f = 0;
    const u = n.get(a) ?? [];
    for (const p of e)
      (p.original.includes(a) || p.image.includes(a) || p.generated.includes(a) || u.some((_) => at(p.original, _) || at(p.image, _))) && f++;
    i.set(a, f);
  }
  return e.map((a) => {
    let f = 0;
    const u = 1 - l + l * (a.len / o);
    for (const p of t) {
      const _ = i.get(p) ?? 0, M = Math.log(1 + (s - _ + 0.5) / (_ + 0.5)), B = a.original.includes(p) ? Math.max(1, _a(a.original, p)) : 0, R = a.image.includes(p) ? 1 : 0, z = a.generated.includes(p) ? 1 : 0;
      let P = B * 4 + R * 1.8 + z * 0.8;
      if (B === 0) {
        const q = n.get(p) ?? [];
        let U = 0, N = 0, K = 0;
        for (const Z of q)
          at(a.original, Z) ? U++ : at(a.image, Z) ? N++ : at(a.generated, Z) && K++;
        P += Math.min(2, U) * 2.4 + Math.min(1, N) * 1.1 + Math.min(1, K) * 0.4;
      }
      P > 0 && (f += M * (P * (r + 1) / (P + r * u)));
    }
    return f;
  });
}
function Xr(e, t, n, s) {
  const o = e.filter(
    (u) => u.bm25Score > 0 || u.semanticScore >= t
  );
  if (!o.length) return [];
  const r = 60, l = [...o].sort((u, p) => p.bm25Score - u.bm25Score || p.semanticScore - u.semanticScore), i = [...o].sort((u, p) => p.semanticScore - u.semanticScore || p.bm25Score - u.bm25Score), a = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  return l.forEach((u, p) => a.set(u.memory.id, p + 1)), i.forEach((u, p) => f.set(u.memory.id, p + 1)), o.map((u) => {
    const p = a.get(u.memory.id) ?? o.length, _ = f.get(u.memory.id) ?? o.length, M = u.bm25Score > 0 ? n / (r + p) : 0, B = u.semanticScore > 0.08 ? s / (r + _) : 0, R = M + B + u.bm25Score * 5e-4 + Math.max(0, u.semanticScore) * 1e-3;
    return {
      memory: u.memory,
      score: R,
      bm25Score: u.bm25Score,
      semanticScore: u.semanticScore
    };
  }).sort((u, p) => p.score - u.score || p.memory.date.localeCompare(u.memory.date));
}
function xa(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = Ys(t);
  if (!s.length || !e.length) return [];
  const r = Wr(e);
  if (n === "keyword" || n === "synonym")
    return wa(r, s, o, n);
  const l = zr(r, s, o), i = Os(s.join(" ")), a = r.map((f, u) => {
    const p = f.original || f.image || f.generated, _ = Kr(i, Os(p));
    return { memory: f.memory, bm25Score: l[u], semanticScore: _ };
  });
  return Xr(a, 0.22, 0.68, 0.32);
}
async function Sa(e, t, n = "hybrid") {
  if (!bn || n !== "hybrid")
    return xa(e, t, n);
  const { exact: s, expanded: o } = Ys(t);
  if (!s.length || !e.length) return [];
  const r = Wr(e), l = zr(r, s, o), i = await Lo(s.join(" ")), a = await Promise.all(
    r.map((u) => Lo(u.original || u.image || u.generated))
  ), f = r.map((u, p) => ({
    memory: u.memory,
    bm25Score: l[p],
    semanticScore: Kr(i, a[p])
  }));
  return Xr(f, 0.25, 0.5, 0.5);
}
const Do = /* @__PURE__ */ new WeakMap();
function Ca(e) {
  const t = Do.get(e);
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
  return Do.set(e, n), n;
}
function ka(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = ts.find((l) => l.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, r = t.get(o) ?? { exact: [], aliases: s ?? [] };
    r.exact.push(n), t.set(o, r);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function Bo(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const r = o + s.length;
      if (!n.some((l) => o < l.end && l.start < r))
        return n.push({ start: o, end: r }), !0;
    }
  return !1;
}
function Po(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    Bo(e.folded, o.exact, n) ? s++ : Bo(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function Ma(e, t, n, s, o) {
  if (o <= 3) return null;
  const r = ka(s);
  if (r.length < 2) return null;
  const l = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, l + 1).map((_) => _.id)), a = Ca(e), f = n[l];
  let u = 0;
  if (f)
    for (const _ of a.get(f.id) ?? [])
      u = Math.max(u, Po(_, r));
  let p = null;
  for (const _ of t)
    if (!i.has(_.id))
      for (const M of a.get(_.id) ?? []) {
        const B = Po(M, r);
        B > u && (u = B, p = { memory: _, fragment: M });
      }
  return p ? {
    slot: l,
    memory: p.memory,
    excerpt: p.fragment.source.text.slice(p.fragment.start, p.fragment.end).trim().slice(0, 500)
  } : null;
}
function Qs(e) {
  var a, f, u, p, _, M, B, R, z, P, q, U, N;
  const t = [], n = (K, Z, be) => {
    if (typeof Z == "string" && Z.trim())
      for (let ce = 0; ce < Z.length; ce += 8e3) t.push({ field: Z.length > 8e3 ? `${K}_part_${ce / 8e3}` : K, text: Z.slice(ce, ce + 8e3), origin: be });
  }, s = (e.oralStories ?? []).slice(0, 30);
  (e.kind !== "oral" || s.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(e.note ?? "")) && n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [K, Z] of (e.chat ?? []).slice(0, 100).entries()) Z.role === "me" && n(`user_turn_${K}`, Z.text, "user");
  n("user_mood", (a = e.mood) == null ? void 0 : a.label, "user");
  const o = new Date(e.ts ?? ""), r = Number.isNaN(o.getTime()) ? "日期未知" : `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, l = /* @__PURE__ */ new Map();
  let i = "";
  for (const K of s) {
    const Z = [K.note, (f = K.answers) == null ? void 0 : f.whoTook, (u = K.answers) == null ? void 0 : u.whoElse, (p = K.answers) == null ? void 0 : p.vivid].filter((ze) => ze == null ? void 0 : ze.trim());
    if (!Z.length) continue;
    const be = ((_ = K.speaker) == null ? void 0 : _.trim().slice(0, 20)) || "家人", ce = /^\d{4}-\d{2}-\d{2}$/.test(K.recordedAt ?? "") ? K.recordedAt : r, he = `oral:${be}:${ce}`, ke = (l.get(he) ?? 0) + 1;
    l.set(he, ke), n(ke === 1 ? he : `${he}:${ke}`, Z.join(`
`), "user"), i || (i = Z[0] ?? "");
  }
  return r !== "日期未知" && n("record_date", r, "metadata"), n("image_scene", (M = e.facts) == null ? void 0 : M.scene, "image_model"), n("image_light", (B = e.facts) == null ? void 0 : B.light, "image_model"), n("image_subjects", (z = (R = e.facts) == null ? void 0 : R.subjects) == null ? void 0 : z.join("、"), "image_model"), n("image_text", (q = (P = e.facts) == null ? void 0 : P.text_spans) == null ? void 0 : q.join(`
`), "image_model"), {
    id: e.id,
    date: r,
    title: (i || e.note || ((N = (U = e.chat) == null ? void 0 : U.find((K) => K.role === "me")) == null ? void 0 : N.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function Ea(e, t, n, s, o, r) {
  const { exact: l, expanded: i } = Ys(s.terms), a = Math.min(12, Math.max(1, s.limit)), f = r && o === "hybrid" ? Ma(e, t, n, l, a) : null;
  let u = n.slice(0, a);
  f && (u = n.filter((M) => M.id !== f.memory.id), u.splice(f.slot, 0, f.memory), u = u.slice(0, Math.min(a, Math.max(n.length, f.slot + 1))));
  const p = [...l, ...[...i.values()].flat()], _ = (M) => {
    const B = M.sources.filter((U) => U.origin === "user").map((U) => U.text).join(`
`);
    if (B.length <= 500) return B;
    const R = B.toLowerCase();
    let z = -1;
    for (const U of p) {
      const N = R.indexOf(U);
      N !== -1 && (z === -1 || N < z) && (z = N);
    }
    if (z <= 200) return B.slice(0, 500);
    const P = Math.max(0, z - 160), q = Math.min(B.length, P + 496);
    return `${P > 0 ? "…" : ""}${B.slice(P, q)}${q < B.length ? "…" : ""}`;
  };
  return {
    matches: u.map((M) => ({
      id: M.id,
      title: M.title,
      date: M.date,
      excerpt: M.id === (f == null ? void 0 : f.memory.id) ? f.excerpt : _(M)
    })),
    total: n.length + (f && !n.some((M) => M.id === f.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function jo(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await Sa(o, t.terms, n)).map(({ memory: l }) => l);
  return Ea(e, o, r, t, n, s);
}
const On = {
  async list() {
    const e = window.LuminaRecords;
    if (!e) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    return await e.ready, e.list().map(Qs);
  }
};
function $s() {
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
  ].map(Qs);
}
const vs = "Xenova/bge-small-zh-v1.5", Vo = "/vendor/transformers/transformers.min.js", Ia = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let $n = null;
async function Jr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function Ta() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await Jr(Vo) ? { mod: await import(
    /* @vite-ignore */
    Vo
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    Ia
  ), localVendor: !1 };
}
async function Aa(e) {
  var a;
  if ($n)
    return Is($n), Ts(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), $n;
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: t, localVendor: n } = await Ta(), s = t.env, o = t.pipeline;
  if (typeof o != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const r = await Jr(`/models/${vs}/config.json`);
  if (s) {
    if (n && s.backends && typeof s.backends == "object") {
      const f = s.backends;
      (a = f.onnx) != null && a.wasm && (f.onnx.wasm.wasmPaths = "/vendor/transformers/", typeof crossOriginIsolated < "u" && !crossOriginIsolated && (f.onnx.wasm.numThreads = 1), f.onnx.wasm.proxy = !1);
    }
    r ? (s.allowLocalModels = !0, s.localModelPath = "/models/", s.allowRemoteModels = !1) : (s.allowLocalModels = !1, s.allowRemoteModels = !0, s.remoteHost = "https://hf-mirror.com/");
  }
  const l = await o("feature-extraction", vs, {
    dtype: "q8",
    progress_callback: (f) => {
      if (typeof (f == null ? void 0 : f.progress) == "number") {
        const u = Math.max(8, Math.min(98, Math.round(f.progress)));
        e == null || e(u, `正在加载 ${f.file || vs} (${u}%)`);
      }
    }
  }), i = {
    async embed(f) {
      const u = await l(f, { pooling: "cls", normalize: !0 });
      return Float32Array.from(u.data);
    }
  };
  return $n = i, Is(i), Ts(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), i;
}
function Oa() {
  Is(null), Ts();
}
const Zs = "lumina_recall_cards_v1";
function Ho(e, t = 2166136261) {
  let n = t >>> 0;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(16).padStart(8, "0");
}
function eo(e) {
  const t = e.sources.filter((s) => s.origin !== "image_model").slice().sort((s, o) => s.field.localeCompare(o.field)).map((s) => `${s.field}=${s.text}`), n = `${e.date}
${e.title}
${t.join(`
`)}`;
  return `${Ho(n, 2166136261)}${Ho(`${n.length}:${n}`, 2654435769)}`;
}
function $a(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : Qs(t));
}
function Gr(e, t) {
  const s = (e.demo ? $s() : $a(t)).find((l) => l.id === e.memoryId);
  if (!s)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((l) => l.quote)
    };
  const o = e.quotes.map((l) => l.quote).filter((l) => l && !s.sources.some((i) => i.origin !== "image_model" && i.text.includes(l))), r = eo(s);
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
function Yr() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function wn() {
  try {
    const e = window.localStorage.getItem(Zs);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Qr(e) {
  const t = wn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  try {
    window.localStorage.setItem(Zs, JSON.stringify(n));
  } catch {
  }
  return Yr(), n;
}
function Zr(e) {
  const t = wn().filter((n) => n.id !== e);
  try {
    window.localStorage.setItem(Zs, JSON.stringify(t));
  } catch {
  }
  return Yr(), t;
}
function Ra(e) {
  window.LuminaRecallCards = {
    list: wn,
    save: Qr,
    remove: Zr,
    computeMemoryFingerprint: eo,
    checkFreshness: Gr,
    openInRecall: (t) => {
      const n = typeof t == "string" ? wn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const Fa = { class: "er-intro" }, Na = { class: "er-intro-actions" }, La = ["disabled", "aria-pressed"], Da = ["aria-pressed"], Ba = ["disabled"], Pa = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, ja = {
  key: 1,
  class: "er-demo",
  role: "note"
}, Va = { class: "er-query-head" }, Ha = ["disabled"], qa = ["disabled"], Ua = { class: "er-search-bar" }, Ka = { class: "er-search-btns" }, Wa = ["disabled"], za = ["disabled"], Xa = { id: "er-data-note" }, Ja = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, Ga = ["disabled", "title", "onClick"], Ya = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, Qa = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, Za = { class: "er-hint" }, ec = { key: 0 }, tc = ["open"], nc = ["datetime"], sc = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, oc = { class: "er-thinking-head" }, rc = { class: "er-thinking-time" }, lc = { class: "er-thinking-steps" }, ic = { class: "er-step-body" }, ac = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, cc = { class: "er-bcard" }, uc = { class: "er-bcard" }, fc = { class: "er-bcard er-bcard--ok" }, dc = { class: "er-bcard" }, hc = { key: 0 }, pc = { key: 1 }, mc = {
  key: 4,
  class: "er-error",
  role: "alert"
}, gc = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, vc = {
  key: 6,
  class: "er-verdict"
}, yc = ["aria-expanded"], _c = {
  key: 7,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, bc = {
  key: 0,
  class: "er-compare-pickers"
}, wc = ["for"], xc = ["id", "value", "onChange"], Sc = ["value", "disabled"], Cc = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, kc = ["aria-pressed", "onClick"], Mc = { class: "er-compare-meta" }, Ec = { class: "er-date" }, Ic = ["data-status"], Tc = ["onClick"], Ac = ["data-status"], Oc = ["onClick"], $c = {
  key: 0,
  class: "er-hint"
}, Rc = ["aria-label", "onClick"], Fc = {
  key: 8,
  class: "er-grid"
}, Nc = { class: "er-panel er-clues" }, Lc = ["aria-pressed", "onClick"], Dc = {
  key: 0,
  class: "er-corrections"
}, Bc = { class: "er-panel er-candidates" }, Pc = {
  key: 0,
  class: "er-hint"
}, jc = ["aria-pressed", "onClick"], Vc = { class: "er-date" }, Hc = { class: "er-hint" }, qc = ["data-status"], Uc = { class: "er-date" }, Kc = ["data-status"], Wc = {
  key: 0,
  class: "er-hint"
}, zc = {
  key: 1,
  class: "er-hint"
}, Xc = ["onClick"], Jc = ["onClick"], Gc = { key: 0 }, Yc = {
  key: 0,
  class: "er-quote-hl"
}, Qc = { key: 0 }, Zc = {
  key: 1,
  class: "er-hint"
}, eu = { class: "er-save-card-box" }, tu = { class: "er-search-row" }, nu = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, su = {
  key: 1,
  class: "er-hint"
}, ou = {
  key: 9,
  class: "er-refine"
}, ru = { class: "er-options" }, lu = ["disabled", "onClick"], iu = { class: "er-search-row" }, au = ["disabled"], cu = ["disabled"], uu = ["disabled"], fu = {
  key: 10,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, du = { class: "er-saved-head" }, hu = { class: "er-saved-grid" }, pu = ["data-freshness"], mu = { class: "er-saved-top" }, gu = { class: "er-date" }, vu = ["data-state"], yu = { class: "er-saved-query" }, _u = {
  key: 0,
  class: "er-saved-note"
}, bu = { class: "er-saved-actions" }, wu = ["disabled", "onClick"], xu = ["onClick"], Su = ["onClick"], Cu = ["onClick"], ku = {
  key: 11,
  class: "er-trace"
}, Mu = {
  key: 12,
  class: "er-hint"
}, Eu = /* @__PURE__ */ Gl({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = J(""), s = J(""), o = J([]), r = J(""), l = J(!1), i = J("说说你记得的片段，线索记不准也没关系。"), a = J(""), f = J(!1), u = J(!1), p = J(typeof navigator > "u" ? !0 : navigator.onLine), _ = J(!1), M = J(null), B = J(null), R = J(null), z = J([]), P = J(""), q = J(""), U = J(null), N = J(null), K = J(null), Z = J([]), be = J(null), ce = /* @__PURE__ */ new Set(), he = J(!1), ke = J(!1), ze = J(0), ut = J(""), Lt = J(0), nt = J([]), we = J({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), It = J([]), ft = J({}), dt = J(""), Dt = J(""), Bt = J(null);
    let Me = 0;
    function $e(y, { accepted: h = 0, rejected: $ = 0, actions: V, message: m } = {}) {
      var Xe, st;
      const { localScanned: C, localMatched: j, cloudPayloadBytes: ue, engine: ne } = we.value, ie = (Xe = nt.value.find((Ht) => Ht.key === "search")) == null ? void 0 : Xe.state, Ve = y === "think" ? "running" : "done";
      (st = window.LuminaCompanion) == null || st.setState(y, {
        message: m,
        quoteCount: h,
        actions: V,
        traceSummary: { scanned: C, hit: j, sentBytes: ue, accepted: h, rejected: $ },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: f.value ? "合成案例 · " + C + " 条" : C + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: ie === "pending" ? y === "think" ? "等待检索请求" : "本次未执行" : ne + " · 命中 " + j + " 条", status: ie === "done" ? "done" : ie === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: ue + " 字节 · 0 原图 / 0 音频", status: Ve },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + h + " 条 / 拦截 " + $ + " 条", status: $ ? "blocked" : Ve }
        ]
      });
    }
    function Sn(y) {
      return y < 1024 ? `${y} B` : `${(y / 1024).toFixed(1)} KB`;
    }
    function ns() {
      nt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: he.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function De(y, h, $) {
      const V = nt.value.find((m) => m.key === y);
      V && (V.state = h, $ !== void 0 && (V.detail = $));
    }
    const Ee = gt(() => z.value.find((y) => y.id === P.value)), Re = gt(() => {
      var y;
      return (((y = R.value) == null ? void 0 : y.candidates) ?? []).map((h) => ({ ...h, memory: z.value.find(($) => $.id === h.memoryId) })).filter((h) => h.memory);
    }), Pt = gt(() => {
      var y;
      return Re.value.length >= 2 && !!((y = R.value) != null && y.clues.length);
    }), Cn = gt(() => {
      var y;
      return ((y = U.value) == null ? void 0 : y.map((h) => z.value.find(($) => $.id === h)).filter((h) => !!h)) ?? [];
    }), ht = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function pt(y) {
      const h = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(y);
      return h ? `${h[1]} · ${h[2]}${h[3] ? ` · 第 ${h[3]} 段` : ""}${h[4] ? ` · 片段 ${Number(h[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[y] ?? (y.startsWith("oral_story_") ? "家庭口述原话" : y.startsWith("user_turn_") ? "用户对话原话" : y);
    }
    const c = gt(() => {
      const y = R.value;
      return y ? y.status === "matched" ? "一条记录与当前线索吻合" : y.status === "uncertain" ? y.candidates.some(($) => y.clues.some((V) => d($.memoryId, V.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function d(y, h) {
      var m;
      const $ = ((m = R.value) == null ? void 0 : m.comparisons.filter((C) => C.sourceField && C.memoryId === y && C.clueId === h)) ?? [], V = (C) => {
        var j;
        return (j = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(C ?? "")) == null ? void 0 : j[1];
      };
      return $.some((C) => C.status === "supported" && V(C.sourceField) && $.some((j) => j.status === "conflict" && V(j.sourceField) && V(C.sourceField) !== V(j.sourceField)));
    }
    const v = gt(() => {
      var y;
      return (((y = R.value) == null ? void 0 : y.comparisons) ?? []).filter((h) => h.memoryId === P.value && (!q.value || h.clueId === q.value));
    }), S = J(null), b = gt(() => f.value ? [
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
    ]), w = gt(() => !!(R.value && !he.value && !ke.value && !l.value && (Re.value.length === 0 || Re.value.every((y) => y.supported === 0))));
    function O(y) {
      l.value || _.value || (y.switchDemo && !f.value && nn(!0), n.value = y.text, a.value = "", Rt(() => {
        var h;
        (h = document.getElementById("er-query")) == null || h.focus();
      }));
    }
    function I() {
      l.value || _.value || nn(!0);
    }
    async function k() {
      var h, $, V, m, C;
      if (l.value || _.value) return;
      const y = n.value.trim();
      if (!y) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (h = window.LuminaCompanion) == null || h.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), _.value = !0, a.value = "", i.value = "", R.value = null, Z.value = [], M.value = null;
      try {
        const j = f.value ? $s() : await On.list(), ue = [{ id: "scan", label: f.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: j.length + " 条 · 0 字节上传", status: "done" }], ne = j.map((He) => ({
          ...He,
          sources: He.sources.filter((Mn) => Mn.origin === "user"),
          generated: ""
        })).filter((He) => He.sources.length);
        if (!ne.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", ($ = window.LuminaCompanion) == null || $.setState("calm", { message: i.value, steps: ue });
          return;
        }
        const { matches: ie, searched: Ve, total: Xe } = await jo(ne, { terms: [y], limit: 5 }), st = new Map(ne.map((He) => [He.id, He]));
        M.value = { query: y, memories: ie.map(({ id: He }) => st.get(He)) }, i.value = `已在本机查找 ${Ve} 条原文。`, (V = window.LuminaCompanion) == null || V.setState("calm", {
          message: "本机查找完成，命中 " + Xe + " 条记录。",
          steps: [...ue, { id: "search", label: "端侧混合检索", detail: "命中 " + Xe + " 条", status: "done" }]
        }), await Rt();
        const Ht = window.matchMedia("(max-width: 720px)").matches;
        (m = B.value) == null || m.focus({ preventScroll: !Ht });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (C = window.LuminaCompanion) == null || C.setState("calm", { message: a.value }), i.value = "";
      } finally {
        _.value = !1;
      }
    }
    function x(y, h) {
      const $ = S.value;
      if (!$ || $.memoryId !== P.value || $.field !== h || !$.quote)
        return [{ text: y, hit: !1 }];
      const V = y.indexOf($.quote);
      if (V === -1) return [{ text: y, hit: !1 }];
      const m = [];
      V > 0 && m.push({ text: y.slice(0, V), hit: !1 }), m.push({ text: y.slice(V, V + $.quote.length), hit: !0 });
      const C = V + $.quote.length;
      return C < y.length && m.push({ text: y.slice(C), hit: !1 }), m;
    }
    async function L(y, h, $) {
      var m, C, j;
      ve(y), S.value = { memoryId: y, field: h, quote: $ }, await Rt(), K.value && (K.value.open = !0), await Rt();
      const V = (m = N.value) == null ? void 0 : m.querySelector(".er-quote-hl");
      V && typeof V.scrollIntoView == "function" ? V.scrollIntoView({ behavior: "smooth", block: "center" }) : ((C = N.value) == null || C.focus(), (j = N.value) == null || j.scrollIntoView({ block: "start" }));
    }
    async function F() {
      l.value || ke.value || (he.value || await D(), he.value && n.value.trim() && Vt(!!o.value.length));
    }
    async function D() {
      if (!(l.value || ke.value)) {
        if (he.value) {
          Oa(), he.value = !1, ze.value = 0, ut.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        ke.value = !0, ze.value = 5, ut.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await Aa((y, h) => {
            ze.value = y, ut.value = h;
          }), he.value = !0;
        } catch (y) {
          he.value = !1, ut.value = `${y instanceof Error ? y.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          ke.value = !1;
        }
      }
    }
    async function H(y, h, $) {
      var ne;
      const V = JSON.stringify(h), m = new TextEncoder().encode(V).length;
      if (m > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const C = new AbortController(), j = () => C.abort();
      $.addEventListener("abort", j, { once: !0 }), $.aborted && C.abort();
      const ue = window.setTimeout(() => C.abort(), 1e5);
      try {
        if (C.signal.aborted) throw new DOMException("Aborted", "AbortError");
        we.value.cloudPayloadBytes += m, $e("think");
        const ie = await fetch(`/api/recall/${y}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: V, signal: C.signal }), Ve = await ie.json();
        if (!ie.ok) throw new Error(((ne = Ve.error) == null ? void 0 : ne.message) || `请求失败（${ie.status}）`);
        return Ve;
      } finally {
        clearTimeout(ue), $.removeEventListener("abort", j);
      }
    }
    function W() {
      var h, $;
      const y = l.value;
      Me++, (h = be.value) == null || h.abort(), be.value = null, l.value = !1, i.value = "已停止。可以调整线索后重新查找。", y && (($ = window.LuminaCompanion) == null || $.setState("calm", { message: i.value }));
    }
    function Y(y, h) {
      var $;
      return ($ = R.value) == null ? void 0 : $.comparisons.find((V) => !V.sourceField && V.memoryId === y && V.clueId === h);
    }
    function Q(y, h) {
      var $;
      return d(y, h) ? "讲述相反" : ht[(($ = Y(y, h)) == null ? void 0 : $.status) ?? "unknown"];
    }
    function ve(y) {
      P.value !== y && (S.value = null), P.value = y;
    }
    function xe(y) {
      q.value = q.value === y ? "" : y;
    }
    function Be() {
      if (U.value) {
        U.value = null;
        return;
      }
      const [y, h] = Re.value;
      y && h && (U.value = [y.memoryId, h.memoryId]);
    }
    function Pe(y, h) {
      if (!U.value) return;
      const $ = h.target.value;
      $ !== U.value[1 - y] && (U.value[y] = $);
    }
    async function Tt(y) {
      var h, $;
      ve(y), q.value = "", await Rt(), K.value && (K.value.open = !0), (h = N.value) == null || h.focus(), ($ = N.value) == null || $.scrollIntoView({ block: "start" });
    }
    function Zt() {
      const y = window.LuminaVoice;
      if (!y) return;
      const h = document.getElementById("erVoiceBtn"), $ = document.getElementById("er-query"), V = document.getElementById("erVoiceStatus");
      h && $ && y.bind({ button: h, target: $, statusEl: V, defaultLabel: "语音说线索" });
      const m = document.getElementById("erRefineVoiceBtn"), C = document.getElementById("er-correction"), j = document.getElementById("erRefineVoiceStatus");
      m && C && y.bind({ button: m, target: C, statusEl: j, defaultLabel: "语音纠正" });
    }
    async function ye() {
      const y = wn();
      It.value = y;
      let h = [];
      try {
        h = await On.list();
      } catch {
        h = [];
      }
      !h.length && !f.value && z.value.length && (h = z.value);
      const $ = {};
      for (const V of y)
        $[V.id] = Gr(V, h);
      ft.value = $;
    }
    function je() {
      const y = Ee.value, h = R.value;
      if (!y || !h) return;
      const V = h.comparisons.filter((C) => C.memoryId === y.id).flatMap((C) => {
        var ue;
        const j = ((ue = h.clues.find((ne) => ne.id === C.clueId)) == null ? void 0 : ue.text) ?? "";
        return C.sources.length ? C.sources.map((ne) => ({
          clue: j,
          field: ne.field,
          quote: ne.quote,
          status: C.status
        })) : C.status === "unknown" ? [] : [{ clue: j, field: "user_note", quote: "", status: C.status }];
      }), m = {
        id: `rc_${y.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || n.value.trim(),
        corrections: [...o.value],
        demo: f.value,
        memoryId: y.id,
        memoryDate: y.date,
        memoryTitle: y.title,
        fingerprint: eo(y),
        verdictStatus: h.status,
        resolutionNote: dt.value.trim(),
        quotes: V
      };
      Qr(m), Bt.value = m, dt.value = "", Dt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", ye();
    }
    function en(y) {
      var h, $;
      ($ = (h = window.LuminaPostcard) == null ? void 0 : h.openForRecallCard) == null || $.call(h, y);
    }
    function jt(y) {
      l.value || (f.value !== y.demo && nn(y.demo), n.value = y.query, o.value = [...y.corrections], Vt(!0));
    }
    function el(y) {
      var $;
      if (y.demo) {
        jt(y);
        return;
      }
      const h = window.LuminaUI;
      ($ = h == null ? void 0 : h.openDetail) == null || $.call(h, y.memoryId);
    }
    function tl(y) {
      Zr(y), ye();
    }
    const kn = () => {
      ye();
    }, tn = () => {
      p.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    ei(() => {
      var y;
      Zt(), tn(), (y = document.getElementById("openRecallDemo")) == null || y.addEventListener("click", I), Ra(jt), ye(), window.addEventListener("online", tn), window.addEventListener("offline", tn), window.addEventListener("lumina:records-changed", kn), window.addEventListener("lumina:recall-cards-changed", kn);
    }), ti(() => {
      var y;
      (y = document.getElementById("openRecallDemo")) == null || y.removeEventListener("click", I), window.removeEventListener("online", tn), window.removeEventListener("offline", tn), window.removeEventListener("lumina:records-changed", kn), window.removeEventListener("lumina:recall-cards-changed", kn);
    }), _i(R, async () => {
      await Rt(), Zt();
    });
    async function Vt(y = !1) {
      var ie, Ve, Xe, st, Ht, He, Mn, no;
      if (l.value || _.value) return;
      (Ve = (ie = window.LuminaVoice) == null ? void 0 : ie.stopAll) == null || Ve.call(ie);
      const h = n.value.trim();
      if (!h) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      y || (o.value = []), M.value = null, l.value = !0;
      const $ = ++Me;
      (Xe = window.LuminaCompanion) == null || Xe.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let V;
      try {
        V = f.value ? $s() : await On.list();
      } catch {
        if ($ !== Me) return;
        l.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (st = window.LuminaCompanion) == null || st.setState("calm", { message: a.value });
        return;
      }
      if ($ !== Me) return;
      if (!V.length) {
        l.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (Ht = window.LuminaCompanion) == null || Ht.setState("calm", { message: a.value });
        return;
      }
      z.value = V, l.value = !0, a.value = "", R.value = null, Z.value = [], P.value = "", q.value = "", S.value = null, ce.clear(), U.value = null, Dt.value = "", we.value = {
        localScanned: V.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: he.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = h, ns(), De("parse", "active", "正在拆解人物/地点/时间线索"), Lt.value = 0;
      const m = new AbortController();
      be.value = m;
      const C = /* @__PURE__ */ new Date(), j = `${C.getFullYear()}-${String(C.getMonth() + 1).padStart(2, "0")}-${String(C.getDate()).padStart(2, "0")}`, ue = performance.now(), ne = window.setInterval(() => {
        $ === Me && (Lt.value = Math.round(performance.now() - ue));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let pe = await H("start", { query: h, corrections: o.value, today: j }, m.signal);
        De("parse", "done", "线索条件已拆解");
        for (let re = 0; pe.phase === "tools"; re++) {
          if (re >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const Se = await Promise.all((pe.calls ?? []).map(async (fe) => {
            let Fe, sn;
            if (fe.name === "search_memories") {
              const qe = fe.args;
              i.value = "正在本机查找相关记录…", De("search", "active", he.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), $e("think");
              const mt = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Ge = await jo(z.value, qe, "hybrid", mt);
              if (Fe = Ge, $ !== Me) return { callId: fe.id, result: null };
              we.value.localScanned = Math.max(we.value.localScanned, Ge.searched), we.value.localMatched = Math.max(we.value.localMatched, Ge.total), sn = `检索 ${Ge.searched} 条，命中 ${Ge.total} 条，返回 ${Ge.matches.length} 条`, De("search", "done", `${Ge.matches.length} 条候选（${he.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (fe.name === "get_memory") {
              i.value = "正在读取候选原文…", De("read", "active", `正在读取第 ${ce.size + 1} 条`);
              const qe = z.value.find((mt) => mt.id === fe.args.id) ?? null;
              qe && ce.add(qe.id), we.value.localRead = ce.size, Fe = { memory: qe ? { ...qe, generated: "" } : null }, sn = qe ? `已读取 ${qe.date} 的记录及 ${qe.sources.length} 个来源字段` : "原始记录不存在", De("read", "done", `已精读 ${ce.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Z.value.push({ name: fe.name, args: JSON.stringify(fe.args), result: sn, time: Math.round(performance.now() - ue) }), { callId: fe.id, result: Fe };
          }));
          if ($ !== Me) return;
          i.value = "正在对照原文，并检查引用和语义…", De("verify", "active", "逐字核验 + 独立零温审批中"), pe = await H("continue", { sessionId: pe.sessionId, results: Se }, m.signal);
        }
        if ($ !== Me) return;
        if (!pe.result) throw new Error("没有收到完整的证据结果，请重试。");
        const so = new Map((f.value ? V : await On.list()).map((re) => [re.id, re]));
        if ($ !== Me) return;
        let ss = 0;
        for (const re of pe.result.comparisons) {
          const Se = so.get(re.memoryId);
          (!ce.has(re.memoryId) || !Se || re.sourceField && !Se.sources.some((fe) => fe.field === re.sourceField && fe.origin === "user") || re.sources.some((fe) => !fe.quote.trim() || re.sourceField && fe.field !== re.sourceField || !Se.sources.some((Fe) => Fe.field === fe.field && (Fe.origin === "user" || Fe.field === "record_date" && Fe.origin === "metadata" && Fe.text === fe.quote) && Fe.text.includes(fe.quote)))) && ss++;
        }
        if (ss)
          throw $e("stop", { rejected: pe.result.rejected + ss }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        De("parse", "done"), ce.size && De("read", "done", `已精读 ${ce.size} 条`), De("verify", "done", `放行 ${pe.result.checkedQuotes} 处 / 拦截 ${pe.result.rejected} 项`), R.value = pe.result, z.value = V.map((re) => so.get(re.id) ?? re), P.value = ((He = pe.result.candidates[0]) == null ? void 0 : He.memoryId) ?? "";
        const { checkedQuotes: os, rejected: rs } = pe.result, oo = /* @__PURE__ */ new Set(), ro = [], nl = [...pe.result.comparisons].sort((re, Se) => +!!Se.sourceField - +!!re.sourceField);
        for (const re of nl) for (const { field: Se, quote: fe } of re.sources) {
          if (Se === "record_date") continue;
          const Fe = JSON.stringify([re.memoryId, Se, fe]);
          if (oo.has(Fe)) continue;
          oo.add(Fe);
          const sn = re.sourceField ? pt(Se) + (re.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + pt(Se);
          ro.push({ label: sn, onTrigger: () => {
            var qe, mt, Ge;
            (qe = window.LuminaCompanion) == null || qe.collapse({ preserveResult: !0 }), (Ge = (mt = window.LuminaUI) == null ? void 0 : mt.openReviewChat) == null || Ge.call(mt, { instant: !0 }), L(re.memoryId, Se, fe);
          } });
        }
        if ($e(rs ? "stop" : os ? "verified" : "calm", {
          accepted: os,
          rejected: rs,
          actions: ro,
          message: !rs && !os ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !f.value) {
          const re = pe.result.candidates.filter(({ memoryId: Se }) => pe.result.clues.some(({ id: fe }) => d(Se, fe))).map(({ memoryId: Se }) => Se);
          (Mn = window.LuminaCompanion) == null || Mn.rememberOralConflicts(re);
        }
        i.value = `已完成 ${Z.value.length} 次本地工具执行；${((performance.now() - ue) / 1e3).toFixed(1)} 秒。`;
      } catch (pe) {
        if ($ !== Me) return;
        a.value = m.signal.aborted ? "已停止检索。" : pe instanceof DOMException && pe.name === "AbortError" ? "请求超时，请稍后重试。" : pe instanceof Error ? pe.message : "检索失败，请稍后重试。", ((no = window.LuminaCompanion) == null ? void 0 : no.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(ne), $ === Me && (Lt.value = Math.round(performance.now() - ue), l.value = !1, be.value = null);
      }
    }
    function to(y) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(y), s.value = "", Vt(!0);
    }
    function nn(y) {
      f.value !== y && (M.value = null, W(), f.value = y, R.value = null, Z.value = [], o.value = [], z.value = [], P.value = "", q.value = "", S.value = null, a.value = "", U.value = null, r.value = "", s.value = "", nt.value = [], n.value = f.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = f.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => nn(!0) }), (y, h) => {
      var $, V;
      return E(), T("section", {
        class: Ue(["er-workspace", { "er-workspace--large": u.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        g("div", Fa, [
          h[11] || (h[11] = g("div", null, [
            g("h2", null, "找回当时的原话。"),
            g("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          g("div", Na, [
            g("button", {
              class: Ue(["er-link er-onnx-btn", { active: he.value }]),
              type: "button",
              disabled: l.value || _.value || ke.value,
              "aria-pressed": he.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: D
            }, A(ke.value ? `加载 ONNX 向量 ${ze.value}%…` : he.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, La),
            g("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": u.value,
              onClick: h[0] || (h[0] = (m) => u.value = !u.value)
            }, [...h[10] || (h[10] = [
              g("span", { "aria-hidden": "true" }, "大", -1),
              ge(" 大字阅读", -1)
            ])], 8, Da),
            g("button", {
              class: "er-link",
              type: "button",
              disabled: l.value || _.value,
              onClick: h[1] || (h[1] = (m) => nn(!f.value))
            }, A(f.value ? "返回我的记录" : "试用合成案例"), 9, Ba)
          ])
        ]),
        ut.value ? (E(), T("p", Pa, A(ut.value), 1)) : ee("", !0),
        f.value ? (E(), T("p", ja, "合成案例 · 现在查找的是样例日记。")) : ee("", !0),
        g("form", {
          class: "er-search",
          onSubmit: h[5] || (h[5] = Ut((m) => p.value ? Vt(!1) : k(), ["prevent"]))
        }, [
          g("div", Va, [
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
              ge(),
              g("span", null, "语音说线索", -1)
            ])], 8, Ha)
          ]),
          An(g("textarea", {
            id: "er-query",
            "onUpdate:modelValue": h[2] || (h[2] = (m) => n.value = m),
            disabled: l.value || _.value,
            maxlength: "1000",
            rows: "2",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onKeydown: [
              h[3] || (h[3] = Ro(Ut((m) => p.value ? Vt(!1) : k(), ["ctrl", "prevent"]), ["enter"])),
              h[4] || (h[4] = Ro(Ut((m) => p.value ? Vt(!1) : k(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, qa), [
            [gs, n.value]
          ]),
          h[15] || (h[15] = g("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          g("div", Ua, [
            g("div", Ka, [
              g("button", {
                id: "erAiSearchBtn",
                class: Ue(p.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: l.value || _.value
              }, A(l.value ? "正在核对…" : p.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, Wa),
              g("button", {
                id: "erLocalSearchBtn",
                class: Ue(p.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: l.value || _.value || ke.value,
                onClick: k
              }, A(_.value ? "正在本机查找…" : p.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, za),
              l.value ? (E(), T("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: W
              }, "停止")) : ee("", !0)
            ]),
            g("p", Xa, A(p.value ? "AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。" : "当前离线，可用「本机查找」读取这台设备上的原文。"), 1)
          ]),
          g("div", Ja, [
            h[14] || (h[14] = g("span", { class: "er-quick-label" }, "试试问", -1)),
            (E(!0), T(X, null, de(b.value, (m, C) => (E(), T("button", {
              key: C,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value || _.value,
              title: m.text,
              onClick: (j) => O(m)
            }, [
              g("b", null, A(m.tag), 1)
            ], 8, Ga))), 128))
          ])
        ], 32),
        g("p", Ya, A(i.value), 1),
        M.value ? (E(), T("section", Qa, [
          g("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: B,
            tabindex: "-1"
          }, [
            h[16] || (h[16] = ge("本机候选原文 ", -1)),
            g("span", null, A(M.value.memories.length) + " 条", 1)
          ], 512),
          g("p", Za, "线索「" + A(M.value.query) + "」 · 由你阅读并判断。", 1),
          M.value.memories.length ? ee("", !0) : (E(), T("p", ec, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (E(!0), T(X, null, de(M.value.memories, (m, C) => (E(), T("details", {
            key: m.id,
            open: C === 0,
            class: "er-local-record"
          }, [
            g("summary", null, [
              g("time", {
                datetime: m.date
              }, A(m.date), 9, nc),
              g("strong", null, A(m.title), 1)
            ]),
            (E(!0), T(X, null, de(m.sources, (j) => (E(), T("div", {
              key: j.field
            }, [
              g("h4", null, A(pt(j.field)), 1),
              g("p", null, A(j.text), 1)
            ]))), 128))
          ], 8, tc))), 128))
        ])) : ee("", !0),
        (l.value || R.value) && nt.value.length ? (E(), T("div", sc, [
          g("div", oc, [
            g("span", null, A(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            g("span", rc, A((Lt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          g("ol", lc, [
            (E(!0), T(X, null, de(nt.value, (m) => (E(), T("li", {
              key: m.key,
              class: Ue(["er-step", m.state])
            }, [
              h[17] || (h[17] = g("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              g("div", ic, [
                g("strong", null, A(m.label), 1),
                g("span", null, A(m.detail), 1)
              ])
            ], 2))), 128))
          ]),
          g("div", ac, [
            g("div", cc, [
              g("small", null, "端侧检索 (" + A(we.value.engine) + ")", 1),
              g("strong", null, "本机扫描 " + A(we.value.localScanned) + " 条 · 命中 " + A(we.value.localMatched) + " 条 · 精读 " + A(we.value.localRead) + " 条", 1)
            ]),
            g("div", uc, [
              h[18] || (h[18] = g("small", null, "云端请求数据", -1)),
              g("strong", null, A(Sn(we.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            g("div", fc, [
              h[19] || (h[19] = g("small", null, "多模态隐私边界", -1)),
              g("strong", null, "音频上传 " + A(we.value.audioUploads) + " 次 · 原图上传 " + A(we.value.photoUploads) + " 张", 1)
            ]),
            g("div", dc, [
              h[20] || (h[20] = g("small", null, "逐字引文校验", -1)),
              R.value ? (E(), T("strong", hc, "放行 " + A(R.value.checkedQuotes) + " 处 · 拦截 " + A(R.value.rejected) + " 项", 1)) : (E(), T("strong", pc, "等待核验裁决"))
            ])
          ])
        ])) : ee("", !0),
        a.value ? (E(), T("p", mc, A(a.value), 1)) : ee("", !0),
        w.value ? (E(), T("div", gc, [
          h[21] || (h[21] = g("div", null, [
            g("strong", null, "没找到完全对上的原词？"),
            g("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          g("button", {
            class: "er-link",
            type: "button",
            onClick: F
          }, "开启端侧语义并重检")
        ])) : ee("", !0),
        R.value ? (E(), T("div", vc, [
          g("div", null, [
            g("h3", null, A(c.value), 1),
            g("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + A(R.value.rejected ? `有 ${R.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          Pt.value ? (E(), T("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!U.value,
            onClick: Be
          }, A(U.value ? "收起对照" : "对照两条记录"), 9, yc)) : ee("", !0)
        ])) : ee("", !0),
        R.value && Pt.value ? An((E(), T("section", _c, [
          h[23] || (h[23] = g("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          U.value ? (E(), T("div", bc, [
            (E(), T(X, null, de([0, 1], (m) => g("div", {
              key: m,
              class: "er-compare-picker"
            }, [
              g("label", {
                for: `er-compare-record-${m}`
              }, A(m === 0 ? "第一条记录" : "第二条记录"), 9, wc),
              g("select", {
                id: `er-compare-record-${m}`,
                value: U.value[m],
                onChange: (C) => Pe(m, C)
              }, [
                (E(!0), T(X, null, de(Re.value, (C) => (E(), T("option", {
                  key: C.memoryId,
                  value: C.memoryId,
                  disabled: C.memoryId === U.value[1 - m]
                }, A(C.memory.date) + " · " + A(C.memory.title), 9, Sc))), 128))
              ], 40, xc)
            ])), 64))
          ])) : ee("", !0),
          g("div", Cc, [
            (E(!0), T(X, null, de(R.value.clues, (m) => (E(), T("button", {
              key: m.id,
              class: Ue(["er-clue", { active: q.value === m.id }]),
              type: "button",
              "aria-pressed": q.value === m.id,
              onClick: (C) => xe(m.id)
            }, A(m.text), 11, kc))), 128))
          ]),
          (E(!0), T(X, null, de(R.value.clues, (m) => (E(), T("article", {
            key: m.id,
            class: Ue(["er-compare-row", { "er-compare-row-active": q.value === m.id }])
          }, [
            g("h4", null, A(m.text), 1),
            (E(!0), T(X, null, de(Cn.value, (C) => {
              var j, ue, ne;
              return E(), T("div", {
                key: C.id,
                class: "er-proof er-compare-side"
              }, [
                g("div", Mc, [
                  g("span", Ec, A(C.date), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((j = Y(C.id, m.id)) == null ? void 0 : j.status) ?? "unknown"
                  }, A(Q(C.id, m.id)), 9, Ic)
                ]),
                (E(!0), T(X, null, de(((ue = Y(C.id, m.id)) == null ? void 0 : ue.sources) ?? [], (ie, Ve) => {
                  var Xe;
                  return E(), T("blockquote", {
                    key: Ve,
                    class: "er-quote-clickable",
                    onClick: (st) => L(C.id, ie.field, ie.quote)
                  }, [
                    g("span", {
                      class: "er-ink-quote",
                      "data-status": (Xe = Y(C.id, m.id)) == null ? void 0 : Xe.status
                    }, A(ie.quote), 9, Ac),
                    g("cite", null, [
                      ge(A(pt(ie.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Ut((st) => L(C.id, ie.field, ie.quote), ["stop"])
                      }, "定位原文 ↗", 8, Oc)
                    ])
                  ], 8, Tc);
                }), 128)),
                (ne = Y(C.id, m.id)) != null && ne.sources.length ? ee("", !0) : (E(), T("p", $c, "这条记录没有可引用的原文依据。")),
                g("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${C.date} ${C.title} 的原文`,
                  onClick: (ie) => Tt(C.id)
                }, [...h[22] || (h[22] = [
                  ge("查看原文 ", -1),
                  g("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Rc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [Ji, U.value]
        ]) : ee("", !0),
        R.value ? (E(), T("div", Fc, [
          g("aside", Nc, [
            h[25] || (h[25] = g("h3", null, "你的线索", -1)),
            h[26] || (h[26] = g("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (E(!0), T(X, null, de(R.value.clues, (m) => (E(), T("button", {
              key: m.id,
              class: Ue(["er-clue", { active: q.value === m.id }]),
              "aria-pressed": q.value === m.id,
              onClick: (C) => xe(m.id)
            }, A(m.text), 11, Lc))), 128)),
            o.value.length ? (E(), T("div", Dc, [
              h[24] || (h[24] = g("h4", null, "本轮纠正", -1)),
              (E(!0), T(X, null, de(o.value, (m, C) => (E(), T("p", { key: C }, A(m), 1))), 128))
            ])) : ee("", !0)
          ]),
          g("section", Bc, [
            g("h3", null, [
              h[27] || (h[27] = ge("候选记忆 ", -1)),
              g("span", null, A(Re.value.length), 1)
            ]),
            Re.value.length ? ee("", !0) : (E(), T("p", Pc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (E(!0), T(X, null, de(Re.value, (m) => (E(), T("button", {
              key: m.memoryId,
              class: Ue(["er-memory", { active: P.value === m.memoryId }]),
              "aria-pressed": P.value === m.memoryId,
              onClick: (C) => ve(m.memoryId)
            }, [
              g("span", Vc, A(m.memory.date), 1),
              g("strong", null, A(m.memory.title), 1),
              g("span", Hc, [
                ge(A(m.supported) + " 条线索有支持 · " + A(m.conflicts) + " 条明确冲突", 1),
                R.value.clues.some((C) => d(m.memoryId, C.id)) ? (E(), T(X, { key: 0 }, [
                  ge(" · 有相反讲述")
                ], 64)) : ee("", !0)
              ]),
              (E(!0), T(X, null, de(R.value.clues.filter((C) => !q.value || C.id === q.value), (C) => {
                var j;
                return E(), T("span", {
                  key: C.id,
                  class: "er-matrix"
                }, [
                  g("span", null, A(C.text), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((j = Y(m.memoryId, C.id)) == null ? void 0 : j.status) ?? "unknown"
                  }, A(Q(m.memoryId, C.id)), 9, qc)
                ]);
              }), 128))
            ], 10, jc))), 128))
          ]),
          g("section", {
            ref_key: "originalPanel",
            ref: N,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            h[33] || (h[33] = g("h3", null, "原始证据", -1)),
            Ee.value ? (E(), T(X, { key: 0 }, [
              g("p", Uc, A(Ee.value.date) + " · " + A(Ee.value.id), 1),
              (E(!0), T(X, null, de(v.value, (m) => {
                var C;
                return E(), T("article", {
                  key: JSON.stringify([m.clueId, m.sourceField]),
                  class: "er-proof"
                }, [
                  g("h4", null, [
                    ge(A((C = R.value.clues.find((j) => j.id === m.clueId)) == null ? void 0 : C.text), 1),
                    m.sourceField ? (E(), T(X, { key: 0 }, [
                      ge(" · " + A(pt(m.sourceField)), 1)
                    ], 64)) : ee("", !0)
                  ]),
                  g("span", {
                    class: "er-tag",
                    "data-status": m.status
                  }, A(m.sourceField ? ht[m.status] : Q(m.memoryId, m.clueId)), 9, Kc),
                  !m.sourceField && d(m.memoryId, m.clueId) ? (E(), T("p", Wc, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : m.status === "unknown" ? (E(), T("p", zc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : ee("", !0),
                  (E(!0), T(X, null, de(m.sources, (j, ue) => (E(), T("blockquote", {
                    key: ue,
                    class: "er-quote-clickable",
                    onClick: (ne) => L(Ee.value.id, j.field, j.quote)
                  }, [
                    g("span", null, A(j.quote), 1),
                    g("cite", null, [
                      ge(A(pt(j.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Ut((ne) => L(Ee.value.id, j.field, j.quote), ["stop"])
                      }, "定位原文 ↗", 8, Jc)
                    ])
                  ], 8, Xc))), 128))
                ]);
              }), 128)),
              g("details", {
                ref_key: "originalDetails",
                ref: K,
                class: "er-original"
              }, [
                h[29] || (h[29] = g("summary", null, "查看这条记录的完整来源", -1)),
                (E(!0), T(X, null, de(Ee.value.sources, (m) => (E(), T("div", {
                  key: m.field
                }, [
                  g("h4", null, [
                    ge(A(pt(m.field)) + " ", 1),
                    m.origin === "image_model" ? (E(), T("small", Gc, "未核对的 AI 观察")) : ee("", !0)
                  ]),
                  g("p", null, [
                    (E(!0), T(X, null, de(x(m.text, m.field), (C, j) => (E(), T(X, { key: j }, [
                      C.hit ? (E(), T("mark", Yc, A(C.text), 1)) : (E(), T(X, { key: 1 }, [
                        ge(A(C.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                Ee.value.generated ? (E(), T("div", Qc, [
                  h[28] || (h[28] = g("h4", null, [
                    ge("AI 整理 / 保存正文 "),
                    g("small", null, "不作为用户原话证据")
                  ], -1)),
                  g("p", null, A(Ee.value.generated), 1)
                ])) : ee("", !0),
                Ee.value.sources.some((m) => m.origin === "user") ? ee("", !0) : (E(), T("p", Zc, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              g("div", eu, [
                h[32] || (h[32] = g("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                g("div", tu, [
                  An(g("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": h[6] || (h[6] = (m) => dt.value = m),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [gs, dt.value]
                  ]),
                  g("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: je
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
                    ge(),
                    g("span", null, "收入可核验回忆卡", -1)
                  ])])
                ]),
                Dt.value ? (E(), T("p", nu, [
                  ge(A(Dt.value) + " ", 1),
                  Bt.value ? (E(), T("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: h[7] || (h[7] = (m) => en(Bt.value))
                  }, [...h[31] || (h[31] = [
                    vo('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])])) : ee("", !0)
                ])) : ee("", !0)
              ])
            ], 64)) : (E(), T("p", su, "选一条候选记录查看证据。"))
          ], 512)
        ])) : ee("", !0),
        R.value ? (E(), T("section", ou, [
          g("h3", null, A((($ = R.value.clarification) == null ? void 0 : $.question) || "有什么线索需要调整？"), 1),
          g("div", ru, [
            (E(!0), T(X, null, de(((V = R.value.clarification) == null ? void 0 : V.options) ?? [], (m, C) => (E(), T("button", {
              key: C,
              class: "er-option",
              disabled: l.value,
              onClick: (j) => to(m.text)
            }, A(m.label), 9, lu))), 128))
          ]),
          g("form", {
            onSubmit: h[9] || (h[9] = Ut((m) => s.value.trim() && to(s.value.trim()), ["prevent"]))
          }, [
            h[35] || (h[35] = g("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            g("div", iu, [
              An(g("input", {
                id: "er-correction",
                "onUpdate:modelValue": h[8] || (h[8] = (m) => s.value = m),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, au), [
                [gs, s.value]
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
                ge(),
                g("span", null, "语音纠正", -1)
              ])], 8, cu),
              g("button", {
                class: "er-primary",
                disabled: l.value || !s.value.trim()
              }, "调整后重新查找", 8, uu)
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
        ])) : ee("", !0),
        It.value.length ? (E(), T("section", fu, [
          g("div", du, [
            g("h3", null, [
              h[38] || (h[38] = ge("已保存的可核验回忆卡 ", -1)),
              g("span", null, A(It.value.length), 1)
            ]),
            h[39] || (h[39] = g("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          g("div", hu, [
            (E(!0), T(X, null, de(It.value, (m) => {
              var C, j, ue;
              return E(), T("article", {
                key: m.id,
                class: "er-saved-card",
                "data-freshness": ((C = ft.value[m.id]) == null ? void 0 : C.state) ?? "valid"
              }, [
                g("div", mu, [
                  g("span", gu, A(m.memoryDate) + " · " + A(m.memoryTitle), 1),
                  g("span", {
                    class: "er-fresh-tag",
                    "data-state": ((j = ft.value[m.id]) == null ? void 0 : j.state) ?? "valid"
                  }, A(((ue = ft.value[m.id]) == null ? void 0 : ue.reason) ?? "原文指纹一致 · 引文有效"), 9, vu)
                ]),
                g("p", yu, "线索：" + A(m.query), 1),
                m.resolutionNote ? (E(), T("p", _u, "备注：" + A(m.resolutionNote), 1)) : ee("", !0),
                (E(!0), T(X, null, de(m.quotes.filter((ne) => ne.quote).slice(0, 2), (ne, ie) => (E(), T("blockquote", {
                  key: ie,
                  class: "er-saved-quote"
                }, "“" + A(ne.quote) + "”", 1))), 128)),
                g("div", bu, [
                  g("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (ne) => jt(m)
                  }, "重新核验", 8, wu),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => en(m)
                  }, [...h[40] || (h[40] = [
                    vo('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])], 8, xu),
                  m.demo ? ee("", !0) : (E(), T("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => el(m)
                  }, "查看原文", 8, Su)),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => tl(m.id)
                  }, "删除", 8, Cu)
                ])
              ], 8, pu);
            }), 128))
          ])
        ])) : ee("", !0),
        Z.value.length ? (E(), T("details", ku, [
          g("summary", null, "为什么这样判断 · 查看真实工具执行（" + A(Z.value.length) + " 次）", 1),
          g("ol", null, [
            (E(!0), T(X, null, de(Z.value, (m, C) => (E(), T("li", { key: C }, [
              g("strong", null, A(m.name), 1),
              g("span", null, A(m.result) + " · " + A(m.time) + "ms", 1),
              g("code", null, A(m.args), 1)
            ]))), 128))
          ]),
          h[41] || (h[41] = g("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : ee("", !0),
        r.value && !R.value && !l.value && !a.value ? (E(), T("p", Mu, "上次线索：" + A(r.value), 1)) : ee("", !0)
      ], 2);
    };
  }
}), qo = document.getElementById("evidenceWorkspace");
qo && (ma(Eu).mount(qo), window.LuminaEvidence = { version: "0.1.0" });
