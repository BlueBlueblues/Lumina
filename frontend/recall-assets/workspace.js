/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function $s(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ae = {}, Xt = [], Ft = () => {
}, qo = () => !1, Kn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Fs = (e) => e.startsWith("onUpdate:"), et = Object.assign, Uo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, nl = Object.prototype.hasOwnProperty, se = (e, t) => nl.call(e, t), G = Array.isArray, Jt = (e) => Wn(e) === "[object Map]", Ko = (e) => Wn(e) === "[object Set]", oe = (e) => typeof e == "function", _e = (e) => typeof e == "string", kt = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", Wo = (e) => (me(e) || oe(e)) && oe(e.then) && oe(e.catch), Xo = Object.prototype.toString, Wn = (e) => Xo.call(e), sl = (e) => Wn(e).slice(8, -1), Jo = (e) => Wn(e) === "[object Object]", Ns = (e) => _e(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, an = /* @__PURE__ */ $s(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Xn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, ol = /-\w/g, bt = Xn(
  (e) => e.replace(ol, (t) => t.slice(1).toUpperCase())
), rl = /\B([A-Z])/g, Et = Xn(
  (e) => e.replace(rl, "-$1").toLowerCase()
), zo = Xn((e) => e.charAt(0).toUpperCase() + e.slice(1)), rs = Xn(
  (e) => e ? `on${zo(e)}` : ""
), yt = (e, t) => !Object.is(e, t), $n = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Go = (e, t, n, s = !1) => {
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
      const s = e[n], o = _e(s) ? cl(s) : Ds(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (_e(e) || me(e))
    return e;
}
const ll = /;(?![^(]*\))/g, il = /:([^]+)/, al = /\/\*[^]*?\*\//g;
function cl(e) {
  const t = {};
  return e.replace(al, "").split(ll).forEach((n) => {
    if (n) {
      const s = n.split(il);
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
const ul = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", fl = /* @__PURE__ */ $s(ul);
function Yo(e) {
  return !!e || e === "";
}
const Qo = (e) => !!(e && e.__v_isRef === !0), A = (e) => _e(e) ? e : e == null ? "" : G(e) || me(e) && (e.toString === Xo || !oe(e.toString)) ? Qo(e) ? A(e.value) : JSON.stringify(e, Zo, 2) : String(e), Zo = (e, t) => Qo(t) ? Zo(e, t.value) : Jt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[ls(s, r) + " =>"] = o, n),
    {}
  )
} : Ko(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ls(n))
} : kt(t) ? ls(t) : me(t) && !G(t) && !Jo(t) ? String(t) : t, ls = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    kt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Oe;
class dl {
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
function hl() {
  return Oe;
}
let le;
const is = /* @__PURE__ */ new WeakSet();
class er {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Oe && Oe.active && Oe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, is.has(this) && (is.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || nr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, io(this), sr(this);
    const t = le, n = ze;
    le = this, ze = !0;
    try {
      return this.fn();
    } finally {
      or(this), le = t, ze = n, this.flags &= -3;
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
    this.flags & 64 ? is.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    _s(this) && this.run();
  }
  get dirty() {
    return _s(this);
  }
}
let tr = 0, cn, un;
function nr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = un, un = e;
    return;
  }
  e.next = cn, cn = e;
}
function Bs() {
  tr++;
}
function Ps() {
  if (--tr > 0)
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
function sr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function or(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), js(s), pl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function _s(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (rr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function rr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === mn) || (e.globalVersion = mn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !_s(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = le, s = ze;
  le = e, ze = !0;
  try {
    sr(e);
    const o = e.fn(e._value);
    (t.version === 0 || yt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    le = n, ze = s, or(e), e.flags &= -3;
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
function pl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let ze = !0;
const lr = [];
function wt() {
  lr.push(ze), ze = !1;
}
function xt() {
  const e = lr.pop();
  ze = e === void 0 ? !0 : e;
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
class ml {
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
    if (!le || !ze || le === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== le)
      n = this.activeLink = new ml(le, this), le.deps ? (n.prevDep = le.depsTail, le.depsTail.nextDep = n, le.depsTail = n) : le.deps = le.depsTail = n, ir(n);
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
function ir(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        ir(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const ys = /* @__PURE__ */ new WeakMap(), Nt = Symbol(
  ""
), bs = Symbol(
  ""
), gn = Symbol(
  ""
);
function Ie(e, t, n) {
  if (ze && le) {
    let s = ys.get(e);
    s || ys.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new Vs()), o.map = s, o.key = n), o.track();
  }
}
function rt(e, t, n, s, o, r) {
  const l = ys.get(e);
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
      l.forEach((p, y) => {
        (y === "length" || y === gn || !kt(y) && y >= u) && i(p);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && i(l.get(n)), f && i(l.get(gn)), t) {
        case "add":
          a ? f && i(l.get("length")) : (i(l.get(Nt)), Jt(e) && i(l.get(bs)));
          break;
        case "delete":
          a || (i(l.get(Nt)), Jt(e) && i(l.get(bs)));
          break;
        case "set":
          Jt(e) && i(l.get(Nt));
          break;
      }
  }
  Ps();
}
function qt(e) {
  const t = te(e);
  return t === e ? t : (Ie(t, "iterate", gn), We(e) ? t : t.map(Se));
}
function zn(e) {
  return Ie(e = te(e), "iterate", gn), e;
}
const gl = {
  __proto__: null,
  [Symbol.iterator]() {
    return as(this, Symbol.iterator, Se);
  },
  concat(...e) {
    return qt(this).concat(
      ...e.map((t) => G(t) ? qt(t) : t)
    );
  },
  entries() {
    return as(this, "entries", (e) => (e[1] = Se(e[1]), e));
  },
  every(e, t) {
    return st(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return st(this, "filter", e, t, (n) => n.map(Se), arguments);
  },
  find(e, t) {
    return st(this, "find", e, t, Se, arguments);
  },
  findIndex(e, t) {
    return st(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return st(this, "findLast", e, t, Se, arguments);
  },
  findLastIndex(e, t) {
    return st(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return st(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return cs(this, "includes", e);
  },
  indexOf(...e) {
    return cs(this, "indexOf", e);
  },
  join(e) {
    return qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return cs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return st(this, "map", e, t, void 0, arguments);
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
    return st(this, "some", e, t, void 0, arguments);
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
    return as(this, "values", Se);
  }
};
function as(e, t, n) {
  const s = zn(e), o = s[t]();
  return s !== e && !We(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const vl = Array.prototype;
function st(e, t, n, s, o, r) {
  const l = zn(e), i = l !== e && !We(e), a = l[t];
  if (a !== vl[t]) {
    const p = a.apply(e, r);
    return i ? Se(p) : p;
  }
  let f = n;
  l !== e && (i ? f = function(p, y) {
    return n.call(this, Se(p), y, e);
  } : n.length > 2 && (f = function(p, y) {
    return n.call(this, p, y, e);
  }));
  const u = a.call(l, f, s);
  return i && o ? o(u) : u;
}
function ao(e, t, n, s) {
  const o = zn(e);
  let r = n;
  return o !== e && (We(e) ? n.length > 3 && (r = function(l, i, a) {
    return n.call(this, l, i, a, e);
  }) : r = function(l, i, a) {
    return n.call(this, l, Se(i), a, e);
  }), o[t](r, ...s);
}
function cs(e, t, n) {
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
const _l = /* @__PURE__ */ $s("__proto__,__v_isRef,__isVue"), ar = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(kt)
);
function yl(e) {
  kt(e) || (e = String(e));
  const t = te(this);
  return Ie(t, "has", e), t.hasOwnProperty(e);
}
class cr {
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
      return s === (o ? r ? Tl : hr : r ? dr : fr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = G(t);
    if (!o) {
      let a;
      if (l && (a = gl[n]))
        return a;
      if (n === "hasOwnProperty")
        return yl;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ae(t) ? t : s
    );
    if ((kt(n) ? ar.has(n) : _l(n)) || (o || Ie(t, "get", n), r))
      return i;
    if (Ae(i)) {
      const a = l && Ns(n) ? i : i.value;
      return o && me(a) ? xs(a) : a;
    }
    return me(i) ? o ? xs(i) : pr(i) : i;
  }
}
class ur extends cr {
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
    return t === te(o) && (l ? yt(s, r) && rt(t, "set", n, s) : rt(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = se(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && rt(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!kt(n) || !ar.has(n)) && Ie(t, "has", n), s;
  }
  ownKeys(t) {
    return Ie(
      t,
      "iterate",
      G(t) ? "length" : Nt
    ), Reflect.ownKeys(t);
  }
}
class bl extends cr {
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
const wl = /* @__PURE__ */ new ur(), xl = /* @__PURE__ */ new bl(), Sl = /* @__PURE__ */ new ur(!0);
const ws = (e) => e, En = (e) => Reflect.getPrototypeOf(e);
function Cl(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = te(o), l = Jt(r), i = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, f = o[e](...s), u = n ? ws : t ? Dn : Se;
    return !t && Ie(
      r,
      "iterate",
      a ? bs : Nt
    ), {
      // iterator protocol
      next() {
        const { value: p, done: y } = f.next();
        return y ? { value: p, done: y } : {
          value: i ? [u(p[0]), u(p[1])] : u(p),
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
function In(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ml(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, l = te(r), i = te(o);
      e || (yt(o, i) && Ie(l, "get", o), Ie(l, "get", i));
      const { has: a } = En(l), f = t ? ws : e ? Dn : Se;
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
      return e || (yt(o, i) && Ie(l, "has", o), Ie(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, a = te(i), f = t ? ws : e ? Dn : Se;
      return !e && Ie(a, "iterate", Nt), i.forEach((u, p) => o.call(r, f(u), f(p), l));
    }
  };
  return et(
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
        return En(r).has.call(r, o) || (r.add(o), rt(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !We(r) && !St(r) && (r = te(r));
        const l = te(this), { has: i, get: a } = En(l);
        let f = i.call(l, o);
        f || (o = te(o), f = i.call(l, o));
        const u = a.call(l, o);
        return l.set(o, r), f ? yt(r, u) && rt(l, "set", o, r) : rt(l, "add", o, r), this;
      },
      delete(o) {
        const r = te(this), { has: l, get: i } = En(r);
        let a = l.call(r, o);
        a || (o = te(o), a = l.call(r, o)), i && i.call(r, o);
        const f = r.delete(o);
        return a && rt(r, "delete", o, void 0), f;
      },
      clear() {
        const o = te(this), r = o.size !== 0, l = o.clear();
        return r && rt(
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
    n[o] = Cl(o, e, t);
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
const kl = {
  get: /* @__PURE__ */ Hs(!1, !1)
}, El = {
  get: /* @__PURE__ */ Hs(!1, !0)
}, Il = {
  get: /* @__PURE__ */ Hs(!0, !1)
};
const fr = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakMap(), Tl = /* @__PURE__ */ new WeakMap();
function Al(e) {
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
function Ol(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Al(sl(e));
}
function pr(e) {
  return St(e) ? e : qs(
    e,
    !1,
    wl,
    kl,
    fr
  );
}
function Rl(e) {
  return qs(
    e,
    !1,
    Sl,
    El,
    dr
  );
}
function xs(e) {
  return qs(
    e,
    !0,
    xl,
    Il,
    hr
  );
}
function qs(e, t, n, s, o) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Ol(e);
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
function zt(e) {
  return St(e) ? zt(e.__v_raw) : !!(e && e.__v_isReactive);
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
function $l(e) {
  return !se(e, "__v_skip") && Object.isExtensible(e) && Go(e, "__v_skip", !0), e;
}
const Se = (e) => me(e) ? pr(e) : e, Dn = (e) => me(e) ? xs(e) : e;
function Ae(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function z(e) {
  return Fl(e, !1);
}
function Fl(e, t) {
  return Ae(e) ? e : new Nl(e, t);
}
class Nl {
  constructor(t, n) {
    this.dep = new Vs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : te(t), this._value = n ? t : Se(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || We(t) || St(t);
    t = s ? t : te(t), yt(t, n) && (this._rawValue = t, this._value = s ? t : Se(t), this.dep.trigger());
  }
}
function Ll(e) {
  return Ae(e) ? e.value : e;
}
const Dl = {
  get: (e, t, n) => t === "__v_raw" ? e : Ll(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Ae(o) && !Ae(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function mr(e) {
  return zt(e) ? e : new Proxy(e, Dl);
}
class Bl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Vs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = mn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    le !== this)
      return nr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return rr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Pl(e, t, n = !1) {
  let s, o;
  return oe(e) ? s = e : (s = e.get, o = e.set), new Bl(s, o, n);
}
const Tn = {}, Bn = /* @__PURE__ */ new WeakMap();
let Rt;
function jl(e, t = !1, n = Rt) {
  if (n) {
    let s = Bn.get(n);
    s || Bn.set(n, s = []), s.push(e);
  }
}
function Vl(e, t, n = ae) {
  const { immediate: s, deep: o, once: r, scheduler: l, augmentJob: i, call: a } = n, f = (N) => o ? N : We(N) || o === !1 || o === 0 ? lt(N, 1) : lt(N);
  let u, p, y, k, B = !1, $ = !1;
  if (Ae(e) ? (p = () => e.value, B = We(e)) : zt(e) ? (p = () => f(e), B = !0) : G(e) ? ($ = !0, B = e.some((N) => zt(N) || We(N)), p = () => e.map((N) => {
    if (Ae(N))
      return N.value;
    if (zt(N))
      return f(N);
    if (oe(N))
      return a ? a(N, 2) : N();
  })) : oe(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (y) {
      wt();
      try {
        y();
      } finally {
        xt();
      }
    }
    const N = Rt;
    Rt = u;
    try {
      return a ? a(e, 3, [k]) : e(k);
    } finally {
      Rt = N;
    }
  } : p = Ft, t && o) {
    const N = p, K = o === !0 ? 1 / 0 : o;
    p = () => lt(N(), K);
  }
  const X = hl(), P = () => {
    u.stop(), X && X.active && Uo(X.effects, u);
  };
  if (r && t) {
    const N = t;
    t = (...K) => {
      N(...K), P();
    };
  }
  let q = $ ? new Array(e.length).fill(Tn) : Tn;
  const U = (N) => {
    if (!(!(u.flags & 1) || !u.dirty && !N))
      if (t) {
        const K = u.run();
        if (o || B || ($ ? K.some((Z, ye) => yt(Z, q[ye])) : yt(K, q))) {
          y && y();
          const Z = Rt;
          Rt = u;
          try {
            const ye = [
              K,
              // pass undefined as the old value when it's changed for the first time
              q === Tn ? void 0 : $ && q[0] === Tn ? [] : q,
              k
            ];
            q = K, a ? a(t, 3, ye) : (
              // @ts-expect-error
              t(...ye)
            );
          } finally {
            Rt = Z;
          }
        }
      } else
        u.run();
  };
  return i && i(U), u = new er(p), u.scheduler = l ? () => l(U, !1) : U, k = (N) => jl(N, !1, u), y = u.onStop = () => {
    const N = Bn.get(u);
    if (N) {
      if (a)
        a(N, 4);
      else
        for (const K of N) K();
      Bn.delete(u);
    }
  }, t ? s ? U(!0) : q = u.run() : l ? l(U.bind(null, !0), !0) : u.run(), P.pause = u.pause.bind(u), P.resume = u.resume.bind(u), P.stop = P, P;
}
function lt(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Ae(e))
    lt(e.value, t, n);
  else if (G(e))
    for (let s = 0; s < e.length; s++)
      lt(e[s], t, n);
  else if (Ko(e) || Jt(e))
    e.forEach((s) => {
      lt(s, t, n);
    });
  else if (Jo(e)) {
    for (const s in e)
      lt(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && lt(e[s], t, n);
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
    Gn(o, t, n);
  }
}
function ct(e, t, n, s) {
  if (oe(e)) {
    const o = xn(e, t, n, s);
    return o && Wo(o) && o.catch((r) => {
      Gn(r, t, n);
    }), o;
  }
  if (G(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(ct(e[r], t, n, s));
    return o;
  }
}
function Gn(e, t, n, s = !0) {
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
  Hl(e, n, o, s, l);
}
function Hl(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Te = [];
let Qe = -1;
const Gt = [];
let vt = null, Kt = 0;
const gr = /* @__PURE__ */ Promise.resolve();
let Pn = null;
function $t(e) {
  const t = Pn || gr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ql(e) {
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
    !(e.flags & 2) && t >= vn(n) ? Te.push(e) : Te.splice(ql(t), 0, e), e.flags |= 1, vr();
  }
}
function vr() {
  Pn || (Pn = gr.then(yr));
}
function Ul(e) {
  G(e) ? Gt.push(...e) : vt && e.id === -1 ? vt.splice(Kt + 1, 0, e) : e.flags & 1 || (Gt.push(e), e.flags |= 1), vr();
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
function yr(e) {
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
    Qe = -1, Te.length = 0, _r(), Pn = null, (Te.length || Gt.length) && yr();
  }
}
let Ke = null, br = null;
function jn(e) {
  const t = Ke;
  return Ke = e, br = e && e.type.__scopeId || null, t;
}
function Kl(e, t = Ke, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && go(-1);
    const r = jn(t);
    let l;
    try {
      l = e(...o);
    } finally {
      jn(r), s._d && go(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function An(e, t) {
  if (Ke === null)
    return e;
  const n = Zn(Ke), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, l, i, a = ae] = t[o];
    r && (oe(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && lt(l), s.push({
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
const Wl = Symbol("_vte"), Xl = (e) => e.__isTeleport, Jl = Symbol("_leaveCb");
function Ws(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ws(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function zl(e, t) {
  return oe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    et({ name: e.name }, t, { setup: e })
  ) : e;
}
function Gl(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Vn = /* @__PURE__ */ new WeakMap();
function fn(e, t, n, s, o = !1) {
  if (G(e)) {
    e.forEach(
      (B, $) => fn(
        B,
        t && (G(t) ? t[$] : t),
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
  const r = s.shapeFlag & 4 ? Zn(s.component) : s.el, l = o ? null : r, { i, r: a } = e, f = t && t.r, u = i.refs === ae ? i.refs = {} : i.refs, p = i.setupState, y = te(p), k = p === ae ? qo : (B) => se(y, B);
  if (f != null && f !== a) {
    if (uo(t), _e(f))
      u[f] = null, k(f) && (p[f] = null);
    else if (Ae(f)) {
      f.value = null;
      const B = t;
      B.k && (u[B.k] = null);
    }
  }
  if (oe(a))
    xn(a, i, 12, [l, u]);
  else {
    const B = _e(a), $ = Ae(a);
    if (B || $) {
      const X = () => {
        if (e.f) {
          const P = B ? k(a) ? p[a] : u[a] : a.value;
          if (o)
            G(P) && Uo(P, r);
          else if (G(P))
            P.includes(r) || P.push(r);
          else if (B)
            u[a] = [r], k(a) && (p[a] = u[a]);
          else {
            const q = [r];
            a.value = q, e.k && (u[e.k] = q);
          }
        } else B ? (u[a] = l, k(a) && (p[a] = l)) : $ && (a.value = l, e.k && (u[e.k] = l));
      };
      if (l) {
        const P = () => {
          X(), Vn.delete(e);
        };
        P.id = -1, Vn.set(e, P), Ne(P, n);
      } else
        uo(e), X();
    }
  }
}
function uo(e) {
  const t = Vn.get(e);
  t && (t.flags |= 8, Vn.delete(e));
}
Jn().requestIdleCallback;
Jn().cancelIdleCallback;
const dn = (e) => !!e.type.__asyncLoader, Yl = (e) => e.type.__isKeepAlive;
function Ql(e, t, n = Mt, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      wt();
      const i = Gs(n), a = ct(t, n, e, l);
      return i(), xt(), a;
    });
    return s ? o.unshift(r) : o.push(r), r;
  }
}
const wr = (e) => (t, n = Mt) => {
  (!yn || e === "sp") && Ql(e, (...s) => t(...s), n);
}, Zl = wr("m"), ei = wr("um"), ti = Symbol.for("v-ndc");
function de(e, t, n, s) {
  let o;
  const r = n, l = G(e);
  if (l || _e(e)) {
    const i = l && zt(e);
    let a = !1, f = !1;
    i && (a = !We(e), f = St(e), e = zn(e)), o = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      o[u] = t(
        a ? f ? Dn(Se(e[u])) : Se(e[u]) : e[u],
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
const Ss = (e) => e ? Lr(e) ? Zn(e) : Ss(e.parent) : null, hn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ et(/* @__PURE__ */ Object.create(null), {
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
    $nextTick: (e) => e.n || (e.n = $t.bind(e.proxy)),
    $watch: (e) => Ft
  })
), us = (e, t) => e !== ae && !e.__isScriptSetup && se(e, t), ni = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: l, type: i, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const k = l[t];
      if (k !== void 0)
        switch (k) {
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
        if (us(s, t))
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
    let p, y;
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
      y = a.config.globalProperties, se(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: r } = e;
    return us(o, t) ? (o[t] = n, !0) : se(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: r, type: l }
  }, i) {
    let a, f;
    return !!(n[i] || us(t, i) || (a = r[0]) && se(a, i) || se(s, i) || se(hn, i) || se(o.config.globalProperties, i) || (f = l.__cssModules) && f[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : se(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function xr() {
  return {
    app: null,
    config: {
      isNativeTag: qo,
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
let si = 0;
function oi(e, t) {
  return function(s, o = null) {
    oe(s) || (s = et({}, s)), o != null && !me(o) && (o = null);
    const r = xr(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const f = r.app = {
      _uid: si++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: Hi,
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
      mount(u, p, y) {
        if (!a) {
          const k = f._ceVNode || at(s, o);
          return k.appContext = r, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(k, u, y), a = !0, f._container = u, u.__vue_app__ = f, Zn(k.component);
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
function ri(e, t, n = !1) {
  const s = Li();
  if (s || Yt) {
    let o = Yt ? Yt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && oe(t) ? t.call(s && s.proxy) : t;
  }
}
const Sr = {}, Cr = () => Object.create(Sr), Mr = (e) => Object.getPrototypeOf(e) === Sr;
function li(e, t, n, s = !1) {
  const o = {}, r = Cr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), kr(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  n ? e.props = s ? o : Rl(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function ii(e, t, n, s) {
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
        let y = u[p];
        if (Yn(e.emitsOptions, y))
          continue;
        const k = t[y];
        if (a)
          if (se(r, y))
            k !== r[y] && (r[y] = k, f = !0);
          else {
            const B = bt(y);
            o[B] = Cs(
              a,
              i,
              B,
              k,
              e,
              !1
            );
          }
        else
          k !== r[y] && (r[y] = k, f = !0);
      }
    }
  } else {
    kr(e, t, o, r) && (f = !0);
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
  f && rt(e.attrs, "set", "");
}
function kr(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let a in t) {
      if (an(a))
        continue;
      const f = t[a];
      let u;
      o && se(o, u = bt(a)) ? !r || !r.includes(u) ? n[u] = f : (i || (i = {}))[u] = f : Yn(e.emitsOptions, a) || (!(a in s) || f !== s[a]) && (s[a] = f, l = !0);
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
function ai(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return me(e) && s.set(e, Xt), Xt;
  if (G(r))
    for (let f = 0; f < r.length; f++) {
      const u = bt(r[f]);
      fo(u) && (l[u] = ae);
    }
  else if (r)
    for (const f in r) {
      const u = bt(f);
      if (fo(u)) {
        const p = r[f], y = l[u] = G(p) || oe(p) ? { type: p } : et({}, p), k = y.type;
        let B = !1, $ = !0;
        if (G(k))
          for (let X = 0; X < k.length; ++X) {
            const P = k[X], q = oe(P) && P.name;
            if (q === "Boolean") {
              B = !0;
              break;
            } else q === "String" && ($ = !1);
          }
        else
          B = oe(k) && k.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = B, y[
          1
          /* shouldCastTrue */
        ] = $, (B || se(y, "default")) && i.push(u);
      }
    }
  const a = [l, i];
  return me(e) && s.set(e, a), a;
}
function fo(e) {
  return e[0] !== "$" && !an(e);
}
const Xs = (e) => e === "_" || e === "_ctx" || e === "$stable", Js = (e) => G(e) ? e.map(Ze) : [Ze(e)], ci = (e, t, n) => {
  if (t._n)
    return t;
  const s = Kl((...o) => Js(t(...o)), n);
  return s._c = !1, s;
}, Er = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (Xs(o)) continue;
    const r = e[o];
    if (oe(r))
      t[o] = ci(o, r, s);
    else if (r != null) {
      const l = Js(r);
      t[o] = () => l;
    }
  }
}, Ir = (e, t) => {
  const n = Js(t);
  e.slots.default = () => n;
}, Tr = (e, t, n) => {
  for (const s in t)
    (n || !Xs(s)) && (e[s] = t[s]);
}, ui = (e, t, n) => {
  const s = e.slots = Cr();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Tr(s, t, n), n && Go(s, "_", o, !0)) : Er(t, s);
  } else t && Ir(e, t);
}, fi = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, l = ae;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : Tr(o, t, n) : (r = !t.$stable, Er(t, o)), l = t;
  } else t && (Ir(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !Xs(i) && l[i] == null && delete o[i];
}, Ne = Ei;
function di(e) {
  return hi(e);
}
function hi(e, t) {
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
    nextSibling: y,
    setScopeId: k = Ft,
    insertStaticContent: B
  } = e, $ = (c, d, v, S = null, b = null, w = null, O = void 0, I = null, M = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !rn(c, d) && (S = $e(c), Re(c, b, w, !0), c = null), d.patchFlag === -2 && (M = !1, d.dynamicChildren = null);
    const { type: x, ref: L, shapeFlag: F } = d;
    switch (x) {
      case Qn:
        X(c, d, v, S);
        break;
      case Ct:
        P(c, d, v, S);
        break;
      case ds:
        c == null && q(d, v, S, O);
        break;
      case J:
        ut(
          c,
          d,
          v,
          S,
          b,
          w,
          O,
          I,
          M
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
          M
        ) : F & 6 ? Lt(
          c,
          d,
          v,
          S,
          b,
          w,
          O,
          I,
          M
        ) : (F & 64 || F & 128) && x.process(
          c,
          d,
          v,
          S,
          b,
          w,
          O,
          I,
          M,
          ht
        );
    }
    L != null && b ? fn(L, c && c.ref, w, d || c, !d) : L == null && c && c.ref != null && fn(c.ref, null, w, c, !0);
  }, X = (c, d, v, S) => {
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
      b = y(c), s(c, v, S), c = b;
    s(d, v, S);
  }, N = ({ el: c, anchor: d }) => {
    let v;
    for (; c && c !== d; )
      v = y(c), o(c), c = v;
    o(d);
  }, K = (c, d, v, S, b, w, O, I, M) => {
    if (d.type === "svg" ? O = "svg" : d.type === "math" && (O = "mathml"), c == null)
      Z(
        d,
        v,
        S,
        b,
        w,
        O,
        I,
        M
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
          M
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, Z = (c, d, v, S, b, w, O, I) => {
    let M, x;
    const { props: L, shapeFlag: F, transition: D, dirs: H } = c;
    if (M = c.el = l(
      c.type,
      w,
      L && L.is,
      L
    ), F & 8 ? u(M, c.children) : F & 16 && ce(
      c.children,
      M,
      null,
      S,
      b,
      fs(c, w),
      O,
      I
    ), H && At(c, null, S, "created"), ye(M, c, c.scopeId, O, S), L) {
      for (const Y in L)
        Y !== "value" && !an(Y) && r(M, Y, null, L[Y], w, S);
      "value" in L && r(M, "value", null, L.value, w), (x = L.onVnodeBeforeMount) && Ye(x, S, c);
    }
    H && At(c, null, S, "beforeMount");
    const W = pi(b, D);
    W && D.beforeEnter(M), s(M, d, v), ((x = L && L.onVnodeMounted) || W || H) && Ne(() => {
      x && Ye(x, S, c), W && D.enter(M), H && At(c, null, S, "mounted");
    }, b);
  }, ye = (c, d, v, S, b) => {
    if (v && k(c, v), S)
      for (let w = 0; w < S.length; w++)
        k(c, S[w]);
    if (b) {
      let w = b.subTree;
      if (d === w || Rr(w.type) && (w.ssContent === d || w.ssFallback === d)) {
        const O = b.vnode;
        ye(
          c,
          O,
          O.scopeId,
          O.slotScopeIds,
          b.parent
        );
      }
    }
  }, ce = (c, d, v, S, b, w, O, I, M = 0) => {
    for (let x = M; x < c.length; x++) {
      const L = c[x] = I ? _t(c[x]) : Ze(c[x]);
      $(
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
    let { patchFlag: M, dynamicChildren: x, dirs: L } = d;
    M |= c.patchFlag & 16;
    const F = c.props || ae, D = d.props || ae;
    let H;
    if (v && Ot(v, !1), (H = D.onVnodeBeforeUpdate) && Ye(H, v, d, c), L && At(d, c, v, "beforeUpdate"), v && Ot(v, !0), (F.innerHTML && D.innerHTML == null || F.textContent && D.textContent == null) && u(I, ""), x ? Ce(
      c.dynamicChildren,
      x,
      I,
      v,
      S,
      fs(d, b),
      w
    ) : O || dt(
      c,
      d,
      I,
      null,
      v,
      S,
      fs(d, b),
      w,
      !1
    ), M > 0) {
      if (M & 16)
        Xe(I, F, D, v, b);
      else if (M & 2 && F.class !== D.class && r(I, "class", null, D.class, b), M & 4 && r(I, "style", F.style, D.style, b), M & 8) {
        const W = d.dynamicProps;
        for (let Y = 0; Y < W.length; Y++) {
          const Q = W[Y], ge = F[Q], we = D[Q];
          (we !== ge || Q === "value") && r(I, Q, ge, we, b, v);
        }
      }
      M & 1 && c.children !== d.children && u(I, d.children);
    } else !O && x == null && Xe(I, F, D, v, b);
    ((H = D.onVnodeUpdated) || L) && Ne(() => {
      H && Ye(H, v, d, c), L && At(d, c, v, "updated");
    }, S);
  }, Ce = (c, d, v, S, b, w, O) => {
    for (let I = 0; I < d.length; I++) {
      const M = c[I], x = d[I], L = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        M.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (M.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !rn(M, x) || // - In the case of a component, it could contain anything.
        M.shapeFlag & 198) ? p(M.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      $(
        M,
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
  }, Xe = (c, d, v, S, b) => {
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
  }, ut = (c, d, v, S, b, w, O, I, M) => {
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
      M
    )) : F > 0 && F & 64 && D && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (Ce(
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
    (d.key != null || b && d === b.subTree) && Ar(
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
      M
    );
  }, Lt = (c, d, v, S, b, w, O, I, M) => {
    d.slotScopeIds = I, c == null ? d.shapeFlag & 512 ? b.ctx.activate(
      d,
      v,
      S,
      O,
      M
    ) : tt(
      d,
      v,
      S,
      b,
      w,
      O,
      M
    ) : be(c, d, M);
  }, tt = (c, d, v, S, b, w, O) => {
    const I = c.component = Ni(
      c,
      S,
      b
    );
    if (Yl(c) && (I.ctx.renderer = ht), Di(I, !1, O), I.asyncDep) {
      if (b && b.registerDep(I, It, O), !c.el) {
        const M = I.subTree = at(Ct);
        P(null, M, d, v), c.placeholder = M.el;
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
  }, be = (c, d, v) => {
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
          const Pe = Or(c);
          if (Pe) {
            F && (F.el = Y.el, ft(c, F, O)), Pe.asyncDep.then(() => {
              c.isUnmounted || I();
            });
            return;
          }
        }
        let Q = F, ge;
        Ot(c, !1), F ? (F.el = Y.el, ft(c, F, O)) : F = Y, D && $n(D), (ge = F.props && F.props.onVnodeBeforeUpdate) && Ye(ge, W, F, Y), Ot(c, !0);
        const we = po(c), Be = c.subTree;
        c.subTree = we, $(
          Be,
          we,
          // parent may have changed if it's in a teleport
          p(Be.el),
          // anchor may have changed if it's in a fragment
          $e(Be),
          c,
          b,
          w
        ), F.el = we.el, Q === null && ki(c, we.el), H && Ne(H, b), (ge = F.props && F.props.onVnodeUpdated) && Ne(
          () => Ye(ge, W, F, Y),
          b
        );
      } else {
        let F;
        const { el: D, props: H } = d, { bm: W, m: Y, parent: Q, root: ge, type: we } = c, Be = dn(d);
        Ot(c, !1), W && $n(W), !Be && (F = H && H.onVnodeBeforeMount) && Ye(F, Q, d), Ot(c, !0);
        {
          ge.ce && // @ts-expect-error _def is private
          ge.ce._def.shadowRoot !== !1 && ge.ce._injectChildStyle(we);
          const Pe = c.subTree = po(c);
          $(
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
    const M = c.effect = new er(I);
    c.scope.off();
    const x = c.update = M.run.bind(M), L = c.job = M.runIfDirty.bind(M);
    L.i = c, L.id = c.uid, M.scheduler = () => Ks(L), Ot(c, !0), x();
  }, ft = (c, d, v) => {
    d.component = c;
    const S = c.vnode.props;
    c.vnode = d, c.next = null, ii(c, d.props, S, v), fi(c, d.children, v), wt(), co(c), xt();
  }, dt = (c, d, v, S, b, w, O, I, M = !1) => {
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
          M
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
          M
        );
        return;
      }
    }
    H & 8 ? (L & 16 && ke(x, b, w), F !== x && u(v, F)) : L & 16 ? H & 16 ? Bt(
      x,
      F,
      v,
      S,
      b,
      w,
      O,
      I,
      M
    ) : ke(x, b, w, !0) : (L & 8 && u(v, ""), H & 16 && ce(
      F,
      v,
      S,
      b,
      w,
      O,
      I,
      M
    ));
  }, Dt = (c, d, v, S, b, w, O, I, M) => {
    c = c || Xt, d = d || Xt;
    const x = c.length, L = d.length, F = Math.min(x, L);
    let D;
    for (D = 0; D < F; D++) {
      const H = d[D] = M ? _t(d[D]) : Ze(d[D]);
      $(
        c[D],
        H,
        v,
        null,
        b,
        w,
        O,
        I,
        M
      );
    }
    x > L ? ke(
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
      M,
      F
    );
  }, Bt = (c, d, v, S, b, w, O, I, M) => {
    let x = 0;
    const L = d.length;
    let F = c.length - 1, D = L - 1;
    for (; x <= F && x <= D; ) {
      const H = c[x], W = d[x] = M ? _t(d[x]) : Ze(d[x]);
      if (rn(H, W))
        $(
          H,
          W,
          v,
          null,
          b,
          w,
          O,
          I,
          M
        );
      else
        break;
      x++;
    }
    for (; x <= F && x <= D; ) {
      const H = c[F], W = d[D] = M ? _t(d[D]) : Ze(d[D]);
      if (rn(H, W))
        $(
          H,
          W,
          v,
          null,
          b,
          w,
          O,
          I,
          M
        );
      else
        break;
      F--, D--;
    }
    if (x > F) {
      if (x <= D) {
        const H = D + 1, W = H < L ? d[H].el : S;
        for (; x <= D; )
          $(
            null,
            d[x] = M ? _t(d[x]) : Ze(d[x]),
            v,
            W,
            b,
            w,
            O,
            I,
            M
          ), x++;
      }
    } else if (x > D)
      for (; x <= F; )
        Re(c[x], b, w, !0), x++;
    else {
      const H = x, W = x, Y = /* @__PURE__ */ new Map();
      for (x = W; x <= D; x++) {
        const ve = d[x] = M ? _t(d[x]) : Ze(d[x]);
        ve.key != null && Y.set(ve.key, x);
      }
      let Q, ge = 0;
      const we = D - W + 1;
      let Be = !1, Pe = 0;
      const Tt = new Array(we);
      for (x = 0; x < we; x++) Tt[x] = 0;
      for (x = H; x <= F; x++) {
        const ve = c[x];
        if (ge >= we) {
          Re(ve, b, w, !0);
          continue;
        }
        let je;
        if (ve.key != null)
          je = Y.get(ve.key);
        else
          for (Q = W; Q <= D; Q++)
            if (Tt[Q - W] === 0 && rn(ve, d[Q])) {
              je = Q;
              break;
            }
        je === void 0 ? Re(ve, b, w, !0) : (Tt[je - W] = x + 1, je >= Pe ? Pe = je : Be = !0, $(
          ve,
          d[je],
          v,
          null,
          b,
          w,
          O,
          I,
          M
        ), ge++);
      }
      const Zt = Be ? mi(Tt) : Xt;
      for (Q = Zt.length - 1, x = we - 1; x >= 0; x--) {
        const ve = W + x, je = d[ve], en = d[ve + 1], jt = ve + 1 < L ? (
          // #13559, fallback to el placeholder for unresolved async component
          en.el || en.placeholder
        ) : S;
        Tt[x] === 0 ? $(
          null,
          je,
          v,
          jt,
          b,
          w,
          O,
          I,
          M
        ) : Be && (Q < 0 || x !== Zt[Q] ? Me(je, v, jt, 2) : Q--);
      }
    }
  }, Me = (c, d, v, S, b = null) => {
    const { el: w, type: O, transition: I, children: M, shapeFlag: x } = c;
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
    if (O === J) {
      s(w, d, v);
      for (let F = 0; F < M.length; F++)
        Me(M[F], d, v, S);
      s(c.anchor, d, v);
      return;
    }
    if (O === ds) {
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
  }, Re = (c, d, v, S = !1, b = !1) => {
    const {
      type: w,
      props: O,
      ref: I,
      children: M,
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
      (w !== J || F > 0 && F & 64) ? ke(
        x,
        d,
        v,
        !1,
        !0
      ) : (w === J && F & 384 || !b && L & 16) && ke(M, d, v), S && Sn(c);
    }
    (Y && (Q = O && O.onVnodeUnmounted) || W) && Ne(() => {
      Q && Ye(Q, d, c), W && At(c, null, d, "unmounted");
    }, v);
  }, Sn = (c) => {
    const { type: d, el: v, anchor: S, transition: b } = c;
    if (d === J) {
      ts(v, S);
      return;
    }
    if (d === ds) {
      N(c);
      return;
    }
    const w = () => {
      o(v), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (c.shapeFlag & 1 && b && !b.persisted) {
      const { leave: O, delayLeave: I } = b, M = () => O(v, w);
      I ? I(c.el, w, M) : M();
    } else
      w();
  }, ts = (c, d) => {
    let v;
    for (; c !== d; )
      v = y(c), o(c), c = v;
    o(d);
  }, De = (c, d, v) => {
    const { bum: S, scope: b, job: w, subTree: O, um: I, m: M, a: x } = c;
    ho(M), ho(x), S && $n(S), b.stop(), w && (w.flags |= 8, Re(O, c, d, v)), I && Ne(I, d), Ne(() => {
      c.isUnmounted = !0;
    }, d);
  }, ke = (c, d, v, S = !1, b = !1, w = 0) => {
    for (let O = w; O < c.length; O++)
      Re(c[O], d, v, S, b);
  }, $e = (c) => {
    if (c.shapeFlag & 6)
      return $e(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = y(c.anchor || c.el), v = d && d[Wl];
    return v ? y(v) : d;
  };
  let Pt = !1;
  const Cn = (c, d, v) => {
    c == null ? d._vnode && Re(d._vnode, null, null, !0) : $(
      d._vnode || null,
      c,
      d,
      null,
      null,
      null,
      v
    ), d._vnode = c, Pt || (Pt = !0, co(), _r(), Pt = !1);
  }, ht = {
    p: $,
    um: Re,
    m: Me,
    r: Sn,
    mt: tt,
    mc: ce,
    pc: dt,
    pbc: Ce,
    n: $e,
    o: e
  };
  return {
    render: Cn,
    hydrate: void 0,
    createApp: oi(Cn)
  };
}
function fs({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ot({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function pi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ar(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (G(s) && G(o))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = _t(o[r]), i.el = l.el), !n && i.patchFlag !== -2 && Ar(l, i)), i.type === Qn && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === Ct && !i.el && (i.el = l.el);
    }
}
function mi(e) {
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
function Or(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Or(t);
}
function ho(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const gi = Symbol.for("v-scx"), vi = () => ri(gi);
function _i(e, t, n) {
  return yi(e, t, n);
}
function yi(e, t, n = ae) {
  const { immediate: s, deep: o, flush: r, once: l } = n, i = et({}, n), a = t && s || !t && r !== "post";
  let f;
  if (yn) {
    if (r === "sync") {
      const k = vi();
      f = k.__watcherHandles || (k.__watcherHandles = []);
    } else if (!a) {
      const k = () => {
      };
      return k.stop = Ft, k.resume = Ft, k.pause = Ft, k;
    }
  }
  const u = Mt;
  i.call = (k, B, $) => ct(k, u, B, $);
  let p = !1;
  r === "post" ? i.scheduler = (k) => {
    Ne(k, u && u.suspense);
  } : r !== "sync" && (p = !0, i.scheduler = (k, B) => {
    B ? k() : Ks(k);
  }), i.augmentJob = (k) => {
    t && (k.flags |= 4), p && (k.flags |= 2, u && (k.id = u.uid, k.i = u));
  };
  const y = Vl(e, t, i);
  return yn && (f ? f.push(y) : a && y()), y;
}
const bi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${bt(t)}Modifiers`] || e[`${Et(t)}Modifiers`];
function wi(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || ae;
  let o = n;
  const r = t.startsWith("update:"), l = r && bi(s, t.slice(7));
  l && (l.trim && (o = n.map((u) => _e(u) ? u.trim() : u)), l.number && (o = n.map(Ls)));
  let i, a = s[i = rs(t)] || // also try camelCase event handler (#2249)
  s[i = rs(bt(t))];
  !a && r && (a = s[i = rs(Et(t))]), a && ct(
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
function xi(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let l = {};
  return r ? (G(r) ? r.forEach((i) => l[i] = null) : et(l, r), me(e) && s.set(e, l), l) : (me(e) && s.set(e, null), null);
}
function Yn(e, t) {
  return !e || !Kn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), se(e, t[0].toLowerCase() + t.slice(1)) || se(e, Et(t)) || se(e, t));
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
    data: y,
    setupState: k,
    ctx: B,
    inheritAttrs: $
  } = e, X = jn(e);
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
          k,
          y,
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
      ), q = t.props ? i : Si(i);
    }
  } catch (N) {
    pn.length = 0, Gn(N, e, 1), P = at(Ct);
  }
  let U = P;
  if (q && $ !== !1) {
    const N = Object.keys(q), { shapeFlag: K } = U;
    N.length && K & 7 && (r && N.some(Fs) && (q = Ci(
      q,
      r
    )), U = Qt(U, q, !1, !0));
  }
  return n.dirs && (U = Qt(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(n.dirs) : n.dirs), n.transition && Ws(U, n.transition), P = U, jn(X), P;
}
const Si = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Kn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ci = (e, t) => {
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
        const y = u[p];
        if (l[y] !== s[y] && !Yn(f, y))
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
    if (t[r] !== e[r] && !Yn(n, r))
      return !0;
  }
  return !1;
}
function ki({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Rr = (e) => e.__isSuspense;
function Ei(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : Ul(e);
}
const J = Symbol.for("v-fgt"), Qn = Symbol.for("v-txt"), Ct = Symbol.for("v-cmt"), ds = Symbol.for("v-stc"), pn = [];
let Le = null;
function E(e = !1) {
  pn.push(Le = e ? null : []);
}
function Ii() {
  pn.pop(), Le = pn[pn.length - 1] || null;
}
let _n = 1;
function go(e, t = !1) {
  _n += e, e < 0 && Le && t && (Le.hasOnce = !0);
}
function $r(e) {
  return e.dynamicChildren = _n > 0 ? Le || Xt : null, Ii(), _n > 0 && Le && Le.push(e), e;
}
function T(e, t, n, s, o, r) {
  return $r(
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
function Ti(e, t, n, s, o) {
  return $r(
    at(
      e,
      t,
      n,
      s,
      o,
      !0
    )
  );
}
function Fr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function rn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Nr = ({ key: e }) => e ?? null, Fn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? _e(e) || Ae(e) || oe(e) ? { i: Ke, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, s = 0, o = null, r = e === J ? 0 : 1, l = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Nr(t),
    ref: t && Fn(t),
    scopeId: br,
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
  return i ? (zs(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= _e(n) ? 8 : 16), _n > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Le && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Le.push(a), a;
}
const at = Ai;
function Ai(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === ti) && (e = Ct), Fr(e)) {
    const i = Qt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && zs(i, n), _n > 0 && !r && Le && (i.shapeFlag & 6 ? Le[Le.indexOf(e)] = i : Le.push(i)), i.patchFlag = -2, i;
  }
  if (Vi(e) && (e = e.__vccOpts), t) {
    t = Oi(t);
    let { class: i, style: a } = t;
    i && !_e(i) && (t.class = Ue(i)), me(a) && (Us(a) && !G(a) && (a = et({}, a)), t.style = Ds(a));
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
function Oi(e) {
  return e ? Us(e) || Mr(e) ? et({}, e) : e : null;
}
function Qt(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: a } = e, f = t ? Ri(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Nr(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? G(r) ? r.concat(Fn(t)) : [r, Fn(t)] : Fn(t)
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
function Ee(e = " ", t = 0) {
  return at(Qn, null, e, t);
}
function ee(e = "", t = !1) {
  return t ? (E(), Ti(Ct, null, e)) : at(Ct, null, e);
}
function Ze(e) {
  return e == null || typeof e == "boolean" ? at(Ct) : G(e) ? at(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fr(e) ? _t(e) : at(Qn, null, String(e));
}
function _t(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Qt(e);
}
function zs(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (G(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), zs(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Mr(t) ? t._ctx = Ke : o === 3 && Ke && (Ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else oe(t) ? (t = { default: t, _ctx: Ke }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [Ee(t)]) : n = 8);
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
      else if (Kn(o)) {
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
const $i = xr();
let Fi = 0;
function Ni(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || $i, r = {
    uid: Fi++,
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
    scope: new dl(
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
    propsOptions: ai(s, o),
    emitsOptions: xi(s, o),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = wi.bind(null, r), e.ce && e.ce(r), r;
}
let Mt = null;
const Li = () => Mt || Ke;
let Hn, Ms;
{
  const e = Jn(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (r) => {
      o.length > 1 ? o.forEach((l) => l(r)) : o[0](r);
    };
  };
  Hn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Mt = n
  ), Ms = t(
    "__VUE_SSR_SETTERS__",
    (n) => yn = n
  );
}
const Gs = (e) => {
  const t = Mt;
  return Hn(e), e.scope.on(), () => {
    e.scope.off(), Hn(t);
  };
}, vo = () => {
  Mt && Mt.scope.off(), Hn(null);
};
function Lr(e) {
  return e.vnode.shapeFlag & 4;
}
let yn = !1;
function Di(e, t = !1, n = !1) {
  t && Ms(t);
  const { props: s, children: o } = e.vnode, r = Lr(e);
  li(e, s, r, t), ui(e, o, n || t);
  const l = r ? Bi(e, t) : void 0;
  return t && Ms(!1), l;
}
function Bi(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ni);
  const { setup: s } = n;
  if (s) {
    wt();
    const o = e.setupContext = s.length > 1 ? ji(e) : null, r = Gs(e), l = xn(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = Wo(l);
    if (xt(), r(), (i || e.sp) && !dn(e) && Gl(e), i) {
      if (l.then(vo, vo), t)
        return l.then((a) => {
          _o(e, a);
        }).catch((a) => {
          Gn(a, e, 0);
        });
      e.asyncDep = l;
    } else
      _o(e, l);
  } else
    Dr(e);
}
function _o(e, t, n) {
  oe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = mr(t)), Dr(e);
}
function Dr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ft);
}
const Pi = {
  get(e, t) {
    return Ie(e, "get", ""), e[t];
  }
};
function ji(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Pi),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Zn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(mr($l(e.exposed)), {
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
function Vi(e) {
  return oe(e) && "__vccOpts" in e;
}
const gt = (e, t) => Pl(e, t, yn), Hi = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ks;
const yo = typeof window < "u" && window.trustedTypes;
if (yo)
  try {
    ks = /* @__PURE__ */ yo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Br = ks ? (e) => ks.createHTML(e) : (e) => e, qi = "http://www.w3.org/2000/svg", Ui = "http://www.w3.org/1998/Math/MathML", ot = typeof document < "u" ? document : null, bo = ot && /* @__PURE__ */ ot.createElement("template"), Ki = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? ot.createElementNS(qi, e) : t === "mathml" ? ot.createElementNS(Ui, e) : n ? ot.createElement(e, { is: n }) : ot.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => ot.createTextNode(e),
  createComment: (e) => ot.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ot.querySelector(e),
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
      bo.innerHTML = Br(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = bo.content;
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
}, Wi = Symbol("_vtc");
function Xi(e, t, n) {
  const s = e[Wi];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const qn = Symbol("_vod"), Pr = Symbol("_vsh"), Ji = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[qn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ln(e, t);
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
  e.style.display = t ? e[qn] : "none", e[Pr] = !t;
}
const zi = Symbol(""), Gi = /(?:^|;)\s*display\s*:/;
function Yi(e, t, n) {
  const s = e.style, o = _e(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (_e(t))
        for (const l of t.split(";")) {
          const i = l.slice(0, l.indexOf(":")).trim();
          n[i] == null && Nn(s, i, "");
        }
      else
        for (const l in t)
          n[l] == null && Nn(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), Nn(s, l, n[l]);
  } else if (o) {
    if (t !== n) {
      const l = s[zi];
      l && (n += ";" + l), s.cssText = n, r = Gi.test(n);
    }
  } else t && e.removeAttribute("style");
  qn in e && (e[qn] = r ? s.display : "", e[Pr] && (s.display = "none"));
}
const wo = /\s*!important$/;
function Nn(e, t, n) {
  if (G(n))
    n.forEach((s) => Nn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Qi(e, t);
    wo.test(n) ? e.setProperty(
      Et(s),
      n.replace(wo, ""),
      "important"
    ) : e[s] = n;
  }
}
const xo = ["Webkit", "Moz", "ms"], hs = {};
function Qi(e, t) {
  const n = hs[t];
  if (n)
    return n;
  let s = bt(t);
  if (s !== "filter" && s in e)
    return hs[t] = s;
  s = zo(s);
  for (let o = 0; o < xo.length; o++) {
    const r = xo[o] + s;
    if (r in e)
      return hs[t] = r;
  }
  return t;
}
const So = "http://www.w3.org/1999/xlink";
function Co(e, t, n, s, o, r = fl(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(So, t.slice(6, t.length)) : e.setAttributeNS(So, t, n) : n == null || r && !Yo(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : kt(n) ? String(n) : n
  );
}
function Mo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Br(n) : n);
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
    i === "boolean" ? n = Yo(n) : n == null && i === "string" ? (n = "", l = !0) : i === "number" && (n = 0, l = !0);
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
function Zi(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const ko = Symbol("_vei");
function ea(e, t, n, s, o = null) {
  const r = e[ko] || (e[ko] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [i, a] = ta(t);
    if (s) {
      const f = r[t] = oa(
        s,
        o
      );
      Wt(e, i, f, a);
    } else l && (Zi(e, i, l, a), r[t] = void 0);
  }
}
const Eo = /(?:Once|Passive|Capture)$/;
function ta(e) {
  let t;
  if (Eo.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Eo); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Et(e.slice(2)), t];
}
let ps = 0;
const na = /* @__PURE__ */ Promise.resolve(), sa = () => ps || (na.then(() => ps = 0), ps = Date.now());
function oa(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    ct(
      ra(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = sa(), n;
}
function ra(e, t) {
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
const Io = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, la = (e, t, n, s, o, r) => {
  const l = o === "svg";
  t === "class" ? Xi(e, s, l) : t === "style" ? Yi(e, n, s) : Kn(t) ? Fs(t) || ea(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ia(e, t, s, l)) ? (Mo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Co(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !_e(s)) ? Mo(e, bt(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Co(e, t, s, l));
};
function ia(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Io(t) && oe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Io(t) && _e(n) ? !1 : t in e;
}
const To = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (n) => $n(t, n) : t;
};
function aa(e) {
  e.target.composing = !0;
}
function Ao(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ms = Symbol("_assign");
function Oo(e, t, n) {
  return t && (e = e.trim()), n && (e = Ls(e)), e;
}
const gs = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[ms] = To(o);
    const r = s || o.props && o.props.type === "number";
    Wt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[ms](Oo(e.value, n, r));
    }), (n || r) && Wt(e, "change", () => {
      e.value = Oo(e.value, n, r);
    }), t || (Wt(e, "compositionstart", aa), Wt(e, "compositionend", Ao), Wt(e, "change", Ao));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, l) {
    if (e[ms] = To(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Ls(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, ca = ["ctrl", "shift", "alt", "meta"], ua = {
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
  exact: (e, t) => ca.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ut = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = ua[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, fa = {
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
      (l) => l === r || fa[l] === r
    ))
      return e(o);
  });
}, da = /* @__PURE__ */ et({ patchProp: la }, Ki);
let $o;
function ha() {
  return $o || ($o = di(da));
}
const pa = (...e) => {
  const t = ha().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = ga(s);
    if (!o) return;
    const r = t._component;
    !oe(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = n(o, !1, ma(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function ma(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ga(e) {
  return _e(e) ? document.querySelector(e) : e;
}
const va = 4e3, Es = /* @__PURE__ */ new Map(), Un = /* @__PURE__ */ new Map();
let bn = null;
function Is(e) {
  bn !== e && Un.clear(), bn = e;
}
function Ts() {
  Es.clear(), Un.clear();
}
const es = [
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
], jr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, Vr = /* @__PURE__ */ new Set([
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
function it(e, t) {
  let n = e.indexOf(t);
  for (; n !== -1; ) {
    const s = e.slice(Math.max(0, n - 8), n);
    if (!jr.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function _a(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    jr.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function Ys(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const r of es)
      if (r.some((l) => s.includes(l) || l.includes(s)))
        for (const l of r) l !== s && o.add(l);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let r = 0; r < s.length - 1; r++) {
        const l = s.slice(r, r + 2);
        Vr.has(l) || o.add(l);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Ln = es.length, As = 68, ya = Ln + As;
function Fo(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Hr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function qr(e, t, n) {
  if (e.size >= va) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function Os(e) {
  const t = e.toLowerCase(), n = Es.get(t);
  if (n) return n;
  const s = new Float32Array(ya);
  for (let i = 0; i < Ln; i++) {
    const a = es[i];
    let f = 0;
    for (const u of a)
      it(t, u) && (f += 1);
    f > 0 && (s[i] = 1.6 * (1 + Math.log1p(f)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (Vr.has(a)) continue;
    const f = Fo(a), u = Ln + f % As, p = f & 1 ? -1 : 1;
    s[u] += p * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const a = Fo(i), f = Ln + a % As, u = a & 1 ? -1 : 1;
    s[f] += u * 0.9;
  }
  const l = Hr(s);
  return qr(Es, t, l), l;
}
async function No(e) {
  const t = Un.get(e);
  if (t) return t;
  if (!bn) return Os(e);
  const n = await bn.embed(e), s = Hr(n instanceof Float32Array ? n : new Float32Array(n));
  return qr(Un, e, s), s;
}
function Ur(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function Kr(e) {
  return e.map((t) => {
    const n = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), s = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: r };
  });
}
function ba(e, t, n, s) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const a = t.reduce((f, u) => {
      if (r.includes(u)) return f + 4;
      if (l.includes(u)) return f + 2;
      if (i.includes(u)) return f + 1;
      if (s === "synonym") {
        const p = n.get(u) ?? [];
        if (p.some((y) => it(r, y))) return f + 2.5;
        if (p.some((y) => it(l, y))) return f + 1.2;
        if (p.some((y) => it(i, y))) return f + 0.5;
      }
      return f;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function Wr(e, t, n) {
  const s = e.length, o = e.reduce((a, f) => a + f.len, 0) / s, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let f = 0;
    const u = n.get(a) ?? [];
    for (const p of e)
      (p.original.includes(a) || p.image.includes(a) || p.generated.includes(a) || u.some((y) => it(p.original, y) || it(p.image, y))) && f++;
    i.set(a, f);
  }
  return e.map((a) => {
    let f = 0;
    const u = 1 - l + l * (a.len / o);
    for (const p of t) {
      const y = i.get(p) ?? 0, k = Math.log(1 + (s - y + 0.5) / (y + 0.5)), B = a.original.includes(p) ? Math.max(1, _a(a.original, p)) : 0, $ = a.image.includes(p) ? 1 : 0, X = a.generated.includes(p) ? 1 : 0;
      let P = B * 4 + $ * 1.8 + X * 0.8;
      if (B === 0) {
        const q = n.get(p) ?? [];
        let U = 0, N = 0, K = 0;
        for (const Z of q)
          it(a.original, Z) ? U++ : it(a.image, Z) ? N++ : it(a.generated, Z) && K++;
        P += Math.min(2, U) * 2.4 + Math.min(1, N) * 1.1 + Math.min(1, K) * 0.4;
      }
      P > 0 && (f += k * (P * (r + 1) / (P + r * u)));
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
    const p = a.get(u.memory.id) ?? o.length, y = f.get(u.memory.id) ?? o.length, k = u.bm25Score > 0 ? n / (r + p) : 0, B = u.semanticScore > 0.08 ? s / (r + y) : 0, $ = k + B + u.bm25Score * 5e-4 + Math.max(0, u.semanticScore) * 1e-3;
    return {
      memory: u.memory,
      score: $,
      bm25Score: u.bm25Score,
      semanticScore: u.semanticScore
    };
  }).sort((u, p) => p.score - u.score || p.memory.date.localeCompare(u.memory.date));
}
function wa(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = Ys(t);
  if (!s.length || !e.length) return [];
  const r = Kr(e);
  if (n === "keyword" || n === "synonym")
    return ba(r, s, o, n);
  const l = Wr(r, s, o), i = Os(s.join(" ")), a = r.map((f, u) => {
    const p = f.original || f.image || f.generated, y = Ur(i, Os(p));
    return { memory: f.memory, bm25Score: l[u], semanticScore: y };
  });
  return Xr(a, 0.22, 0.68, 0.32);
}
async function xa(e, t, n = "hybrid") {
  if (!bn || n !== "hybrid")
    return wa(e, t, n);
  const { exact: s, expanded: o } = Ys(t);
  if (!s.length || !e.length) return [];
  const r = Kr(e), l = Wr(r, s, o), i = await No(s.join(" ")), a = await Promise.all(
    r.map((u) => No(u.original || u.image || u.generated))
  ), f = r.map((u, p) => ({
    memory: u.memory,
    bm25Score: l[p],
    semanticScore: Ur(i, a[p])
  }));
  return Xr(f, 0.25, 0.5, 0.5);
}
const Lo = /* @__PURE__ */ new WeakMap();
function Sa(e) {
  const t = Lo.get(e);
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
  return Lo.set(e, n), n;
}
function Ca(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = es.find((l) => l.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, r = t.get(o) ?? { exact: [], aliases: s ?? [] };
    r.exact.push(n), t.set(o, r);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function Do(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const r = o + s.length;
      if (!n.some((l) => o < l.end && l.start < r))
        return n.push({ start: o, end: r }), !0;
    }
  return !1;
}
function Bo(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    Do(e.folded, o.exact, n) ? s++ : Do(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function Ma(e, t, n, s, o) {
  if (o <= 3) return null;
  const r = Ca(s);
  if (r.length < 2) return null;
  const l = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, l + 1).map((y) => y.id)), a = Sa(e), f = n[l];
  let u = 0;
  if (f)
    for (const y of a.get(f.id) ?? [])
      u = Math.max(u, Bo(y, r));
  let p = null;
  for (const y of t)
    if (!i.has(y.id))
      for (const k of a.get(y.id) ?? []) {
        const B = Bo(k, r);
        B > u && (u = B, p = { memory: y, fragment: k });
      }
  return p ? {
    slot: l,
    memory: p.memory,
    excerpt: p.fragment.source.text.slice(p.fragment.start, p.fragment.end).trim().slice(0, 500)
  } : null;
}
function Qs(e) {
  var a, f, u, p, y, k, B, $, X, P, q, U, N;
  const t = [], n = (K, Z, ye) => {
    if (typeof Z == "string" && Z.trim())
      for (let ce = 0; ce < Z.length; ce += 8e3) t.push({ field: Z.length > 8e3 ? `${K}_part_${ce / 8e3}` : K, text: Z.slice(ce, ce + 8e3), origin: ye });
  }, s = (e.oralStories ?? []).slice(0, 30);
  (e.kind !== "oral" || s.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(e.note ?? "")) && n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [K, Z] of (e.chat ?? []).slice(0, 100).entries()) Z.role === "me" && n(`user_turn_${K}`, Z.text, "user");
  n("user_mood", (a = e.mood) == null ? void 0 : a.label, "user");
  const o = new Date(e.ts ?? ""), r = Number.isNaN(o.getTime()) ? "日期未知" : `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, l = /* @__PURE__ */ new Map();
  let i = "";
  for (const K of s) {
    const Z = [K.note, (f = K.answers) == null ? void 0 : f.whoTook, (u = K.answers) == null ? void 0 : u.whoElse, (p = K.answers) == null ? void 0 : p.vivid].filter((Xe) => Xe == null ? void 0 : Xe.trim());
    if (!Z.length) continue;
    const ye = ((y = K.speaker) == null ? void 0 : y.trim().slice(0, 20)) || "家人", ce = /^\d{4}-\d{2}-\d{2}$/.test(K.recordedAt ?? "") ? K.recordedAt : r, he = `oral:${ye}:${ce}`, Ce = (l.get(he) ?? 0) + 1;
    l.set(he, Ce), n(Ce === 1 ? he : `${he}:${Ce}`, Z.join(`
`), "user"), i || (i = Z[0] ?? "");
  }
  return r !== "日期未知" && n("record_date", r, "metadata"), n("image_scene", (k = e.facts) == null ? void 0 : k.scene, "image_model"), n("image_light", (B = e.facts) == null ? void 0 : B.light, "image_model"), n("image_subjects", (X = ($ = e.facts) == null ? void 0 : $.subjects) == null ? void 0 : X.join("、"), "image_model"), n("image_text", (q = (P = e.facts) == null ? void 0 : P.text_spans) == null ? void 0 : q.join(`
`), "image_model"), {
    id: e.id,
    date: r,
    title: (i || e.note || ((N = (U = e.chat) == null ? void 0 : U.find((K) => K.role === "me")) == null ? void 0 : N.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function ka(e, t, n, s, o, r) {
  const { exact: l, expanded: i } = Ys(s.terms), a = Math.min(12, Math.max(1, s.limit)), f = r && o === "hybrid" ? Ma(e, t, n, l, a) : null;
  let u = n.slice(0, a);
  f && (u = n.filter((k) => k.id !== f.memory.id), u.splice(f.slot, 0, f.memory), u = u.slice(0, Math.min(a, Math.max(n.length, f.slot + 1))));
  const p = [...l, ...[...i.values()].flat()], y = (k) => {
    const B = k.sources.filter((U) => U.origin === "user").map((U) => U.text).join(`
`);
    if (B.length <= 500) return B;
    const $ = B.toLowerCase();
    let X = -1;
    for (const U of p) {
      const N = $.indexOf(U);
      N !== -1 && (X === -1 || N < X) && (X = N);
    }
    if (X <= 200) return B.slice(0, 500);
    const P = Math.max(0, X - 160), q = Math.min(B.length, P + 496);
    return `${P > 0 ? "…" : ""}${B.slice(P, q)}${q < B.length ? "…" : ""}`;
  };
  return {
    matches: u.map((k) => ({
      id: k.id,
      title: k.title,
      date: k.date,
      excerpt: k.id === (f == null ? void 0 : f.memory.id) ? f.excerpt : y(k)
    })),
    total: n.length + (f && !n.some((k) => k.id === f.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function Po(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await xa(o, t.terms, n)).map(({ memory: l }) => l);
  return ka(e, o, r, t, n, s);
}
const On = {
  async list() {
    const e = window.LuminaRecords;
    if (!e) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    return await e.ready, e.list().map(Qs);
  }
};
function Rs() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" }
  ].map(Qs);
}
const vs = "Xenova/bge-small-zh-v1.5", jo = "/vendor/transformers/transformers.min.js", Ea = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Rn = null;
async function Jr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function Ia() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await Jr(jo) ? { mod: await import(
    /* @vite-ignore */
    jo
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    Ea
  ), localVendor: !1 };
}
async function Ta(e) {
  var a;
  if (Rn)
    return Is(Rn), Ts(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Rn;
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: t, localVendor: n } = await Ia(), s = t.env, o = t.pipeline;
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
  return Rn = i, Is(i), Ts(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), i;
}
function Aa() {
  Is(null), Ts();
}
const Zs = "lumina_recall_cards_v1";
function Vo(e, t = 2166136261) {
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
  return `${Vo(n, 2166136261)}${Vo(`${n.length}:${n}`, 2654435769)}`;
}
function Oa(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : Qs(t));
}
function zr(e, t) {
  const s = (e.demo ? Rs() : Oa(t)).find((l) => l.id === e.memoryId);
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
function Gr() {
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
function Yr(e) {
  const t = wn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  try {
    window.localStorage.setItem(Zs, JSON.stringify(n));
  } catch {
  }
  return Gr(), n;
}
function Qr(e) {
  const t = wn().filter((n) => n.id !== e);
  try {
    window.localStorage.setItem(Zs, JSON.stringify(t));
  } catch {
  }
  return Gr(), t;
}
function Ra(e) {
  window.LuminaRecallCards = {
    list: wn,
    save: Yr,
    remove: Qr,
    computeMemoryFingerprint: eo,
    checkFreshness: zr,
    openInRecall: (t) => {
      const n = typeof t == "string" ? wn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const $a = { class: "er-intro" }, Fa = { class: "er-intro-actions" }, Na = ["disabled", "aria-pressed"], La = ["aria-pressed"], Da = ["disabled"], Ba = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, Pa = {
  key: 1,
  class: "er-demo",
  role: "note"
}, ja = { class: "er-query-head" }, Va = ["disabled"], Ha = ["disabled"], qa = { class: "er-search-bar" }, Ua = { class: "er-search-btns" }, Ka = ["disabled"], Wa = ["disabled"], Xa = { id: "er-data-note" }, Ja = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, za = ["disabled", "title", "onClick"], Ga = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, Ya = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, Qa = { class: "er-hint" }, Za = { key: 0 }, ec = ["open"], tc = ["datetime"], nc = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, sc = { class: "er-thinking-head" }, oc = { class: "er-thinking-time" }, rc = { class: "er-thinking-steps" }, lc = { class: "er-step-body" }, ic = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, ac = { class: "er-bcard" }, cc = { class: "er-bcard" }, uc = { class: "er-bcard er-bcard--ok" }, fc = { class: "er-bcard" }, dc = { key: 0 }, hc = { key: 1 }, pc = {
  key: 4,
  class: "er-error",
  role: "alert"
}, mc = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, gc = {
  key: 6,
  class: "er-verdict"
}, vc = ["aria-expanded"], _c = {
  key: 7,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, yc = {
  key: 0,
  class: "er-compare-pickers"
}, bc = ["for"], wc = ["id", "value", "onChange"], xc = ["value", "disabled"], Sc = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Cc = ["aria-pressed", "onClick"], Mc = { class: "er-compare-meta" }, kc = { class: "er-date" }, Ec = ["data-status"], Ic = ["onClick"], Tc = ["data-status"], Ac = ["onClick"], Oc = {
  key: 0,
  class: "er-hint"
}, Rc = ["aria-label", "onClick"], $c = {
  key: 8,
  class: "er-grid"
}, Fc = { class: "er-panel er-clues" }, Nc = ["aria-pressed", "onClick"], Lc = {
  key: 0,
  class: "er-corrections"
}, Dc = { class: "er-panel er-candidates" }, Bc = {
  key: 0,
  class: "er-hint"
}, Pc = ["aria-pressed", "onClick"], jc = { class: "er-date" }, Vc = { class: "er-hint" }, Hc = ["data-status"], qc = { class: "er-date" }, Uc = ["data-status"], Kc = {
  key: 0,
  class: "er-hint"
}, Wc = {
  key: 1,
  class: "er-hint"
}, Xc = ["onClick"], Jc = ["onClick"], zc = { key: 0 }, Gc = {
  key: 0,
  class: "er-quote-hl"
}, Yc = { key: 0 }, Qc = {
  key: 1,
  class: "er-hint"
}, Zc = { class: "er-save-card-box" }, eu = { class: "er-search-row" }, tu = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, nu = {
  key: 1,
  class: "er-hint"
}, su = {
  key: 9,
  class: "er-refine"
}, ou = { class: "er-options" }, ru = ["disabled", "onClick"], lu = { class: "er-search-row" }, iu = ["disabled"], au = ["disabled"], cu = ["disabled"], uu = {
  key: 10,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, fu = { class: "er-saved-head" }, du = { class: "er-saved-grid" }, hu = ["data-freshness"], pu = { class: "er-saved-top" }, mu = { class: "er-date" }, gu = ["data-state"], vu = { class: "er-saved-query" }, _u = {
  key: 0,
  class: "er-saved-note"
}, yu = { class: "er-saved-actions" }, bu = ["disabled", "onClick"], wu = ["onClick"], xu = ["onClick"], Su = ["onClick"], Cu = {
  key: 11,
  class: "er-trace"
}, Mu = {
  key: 12,
  class: "er-hint"
}, ku = /* @__PURE__ */ zl({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = z(""), s = z(""), o = z([]), r = z(""), l = z(!1), i = z("说说你记得的片段，线索记不准也没关系。"), a = z(""), f = z(!1), u = z(!1), p = z(typeof navigator > "u" ? !0 : navigator.onLine), y = z(!1), k = z(null), B = z(null), $ = z(null), X = z([]), P = z(""), q = z(""), U = z(null), N = z(null), K = z(null), Z = z([]), ye = z(null), ce = /* @__PURE__ */ new Set(), he = z(!1), Ce = z(!1), Xe = z(0), ut = z(""), Lt = z(0), tt = z([]), be = z({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), It = z([]), ft = z({}), dt = z(""), Dt = z(""), Bt = z(null);
    let Me = 0;
    function Re(_, { accepted: h = 0, rejected: R = 0, actions: V, message: m } = {}) {
      var Je, nt;
      const { localScanned: C, localMatched: j, cloudPayloadBytes: ue, engine: ne } = be.value, ie = (Je = tt.value.find((Ht) => Ht.key === "search")) == null ? void 0 : Je.state, Ve = _ === "think" ? "running" : "done";
      (nt = window.LuminaCompanion) == null || nt.setState(_, {
        message: m,
        quoteCount: h,
        actions: V,
        traceSummary: { scanned: C, hit: j, sentBytes: ue, accepted: h, rejected: R },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: f.value ? "合成案例 · " + C + " 条" : C + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: ie === "pending" ? _ === "think" ? "等待检索请求" : "本次未执行" : ne + " · 命中 " + j + " 条", status: ie === "done" ? "done" : ie === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: ue + " 字节 · 0 原图 / 0 音频", status: Ve },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + h + " 条 / 拦截 " + R + " 条", status: R ? "blocked" : Ve }
        ]
      });
    }
    function Sn(_) {
      return _ < 1024 ? `${_} B` : `${(_ / 1024).toFixed(1)} KB`;
    }
    function ts() {
      tt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: he.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function De(_, h, R) {
      const V = tt.value.find((m) => m.key === _);
      V && (V.state = h, R !== void 0 && (V.detail = R));
    }
    const ke = gt(() => X.value.find((_) => _.id === P.value)), $e = gt(() => {
      var _;
      return (((_ = $.value) == null ? void 0 : _.candidates) ?? []).map((h) => ({ ...h, memory: X.value.find((R) => R.id === h.memoryId) })).filter((h) => h.memory);
    }), Pt = gt(() => {
      var _;
      return $e.value.length >= 2 && !!((_ = $.value) != null && _.clues.length);
    }), Cn = gt(() => {
      var _;
      return ((_ = U.value) == null ? void 0 : _.map((h) => X.value.find((R) => R.id === h)).filter((h) => !!h)) ?? [];
    }), ht = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function pt(_) {
      const h = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(_);
      return h ? `${h[1]} · ${h[2]}${h[3] ? ` · 第 ${h[3]} 段` : ""}${h[4] ? ` · 片段 ${Number(h[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[_] ?? (_.startsWith("oral_story_") ? "家庭口述原话" : _.startsWith("user_turn_") ? "用户对话原话" : _);
    }
    const c = gt(() => {
      const _ = $.value;
      return _ ? _.status === "matched" ? "一条记录与当前线索吻合" : _.status === "uncertain" ? _.candidates.some((R) => _.clues.some((V) => d(R.memoryId, V.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function d(_, h) {
      var m;
      const R = ((m = $.value) == null ? void 0 : m.comparisons.filter((C) => C.sourceField && C.memoryId === _ && C.clueId === h)) ?? [], V = (C) => {
        var j;
        return (j = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(C ?? "")) == null ? void 0 : j[1];
      };
      return R.some((C) => C.status === "supported" && V(C.sourceField) && R.some((j) => j.status === "conflict" && V(j.sourceField) && V(C.sourceField) !== V(j.sourceField)));
    }
    const v = gt(() => {
      var _;
      return (((_ = $.value) == null ? void 0 : _.comparisons) ?? []).filter((h) => h.memoryId === P.value && (!q.value || h.clueId === q.value));
    }), S = z(null), b = gt(() => f.value ? [
      { tag: "精准命中", text: "去年9月和小林在河边看晚霞，全程晴天", switchDemo: !1 },
      { tag: "冲突核验", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !1 },
      { tag: "诚实拒答", text: "上周和小林去海边看日出吃烧烤", switchDemo: !1 }
    ] : [
      { tag: "场景回想", text: "最近一次在窗边发呆是什么时候", switchDemo: !1 },
      { tag: "情绪线索", text: "前阵子有点累的那个晚上写了什么", switchDemo: !1 },
      { tag: "试用冲突演示", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !0 }
    ]), w = gt(() => !!($.value && !he.value && !Ce.value && !l.value && ($e.value.length === 0 || $e.value.every((_) => _.supported === 0))));
    function O(_) {
      l.value || y.value || (_.switchDemo && !f.value && nn(!0), n.value = _.text, a.value = "", $t(() => {
        var h;
        (h = document.getElementById("er-query")) == null || h.focus();
      }));
    }
    function I() {
      l.value || y.value || nn(!0);
    }
    async function M() {
      var h, R, V, m, C;
      if (l.value || y.value) return;
      const _ = n.value.trim();
      if (!_) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (h = window.LuminaCompanion) == null || h.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), y.value = !0, a.value = "", i.value = "", $.value = null, Z.value = [], k.value = null;
      try {
        const j = f.value ? Rs() : await On.list(), ue = [{ id: "scan", label: f.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: j.length + " 条 · 0 字节上传", status: "done" }], ne = j.map((He) => ({
          ...He,
          sources: He.sources.filter((kn) => kn.origin === "user"),
          generated: ""
        })).filter((He) => He.sources.length);
        if (!ne.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", (R = window.LuminaCompanion) == null || R.setState("calm", { message: i.value, steps: ue });
          return;
        }
        const { matches: ie, searched: Ve, total: Je } = await Po(ne, { terms: [_], limit: 5 }), nt = new Map(ne.map((He) => [He.id, He]));
        k.value = { query: _, memories: ie.map(({ id: He }) => nt.get(He)) }, i.value = `已在本机查找 ${Ve} 条原文。`, (V = window.LuminaCompanion) == null || V.setState("calm", {
          message: "本机查找完成，命中 " + Je + " 条记录。",
          steps: [...ue, { id: "search", label: "端侧混合检索", detail: "命中 " + Je + " 条", status: "done" }]
        }), await $t();
        const Ht = window.matchMedia("(max-width: 720px)").matches;
        (m = B.value) == null || m.focus({ preventScroll: !Ht });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (C = window.LuminaCompanion) == null || C.setState("calm", { message: a.value }), i.value = "";
      } finally {
        y.value = !1;
      }
    }
    function x(_, h) {
      const R = S.value;
      if (!R || R.memoryId !== P.value || R.field !== h || !R.quote)
        return [{ text: _, hit: !1 }];
      const V = _.indexOf(R.quote);
      if (V === -1) return [{ text: _, hit: !1 }];
      const m = [];
      V > 0 && m.push({ text: _.slice(0, V), hit: !1 }), m.push({ text: _.slice(V, V + R.quote.length), hit: !0 });
      const C = V + R.quote.length;
      return C < _.length && m.push({ text: _.slice(C), hit: !1 }), m;
    }
    async function L(_, h, R) {
      var m, C, j;
      ge(_), S.value = { memoryId: _, field: h, quote: R }, await $t(), K.value && (K.value.open = !0), await $t();
      const V = (m = N.value) == null ? void 0 : m.querySelector(".er-quote-hl");
      V && typeof V.scrollIntoView == "function" ? V.scrollIntoView({ behavior: "smooth", block: "center" }) : ((C = N.value) == null || C.focus(), (j = N.value) == null || j.scrollIntoView({ block: "start" }));
    }
    async function F() {
      l.value || Ce.value || (he.value || await D(), he.value && n.value.trim() && Vt(!!o.value.length));
    }
    async function D() {
      if (!(l.value || Ce.value)) {
        if (he.value) {
          Aa(), he.value = !1, Xe.value = 0, ut.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        Ce.value = !0, Xe.value = 5, ut.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await Ta((_, h) => {
            Xe.value = _, ut.value = h;
          }), he.value = !0;
        } catch (_) {
          he.value = !1, ut.value = `${_ instanceof Error ? _.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          Ce.value = !1;
        }
      }
    }
    async function H(_, h, R) {
      var ne;
      const V = JSON.stringify(h), m = new TextEncoder().encode(V).length;
      if (m > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const C = new AbortController(), j = () => C.abort();
      R.addEventListener("abort", j, { once: !0 }), R.aborted && C.abort();
      const ue = window.setTimeout(() => C.abort(), 1e5);
      try {
        if (C.signal.aborted) throw new DOMException("Aborted", "AbortError");
        be.value.cloudPayloadBytes += m, Re("think");
        const ie = await fetch(`/api/recall/${_}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: V, signal: C.signal }), Ve = await ie.json();
        if (!ie.ok) throw new Error(((ne = Ve.error) == null ? void 0 : ne.message) || `请求失败（${ie.status}）`);
        return Ve;
      } finally {
        clearTimeout(ue), R.removeEventListener("abort", j);
      }
    }
    function W() {
      var h, R;
      const _ = l.value;
      Me++, (h = ye.value) == null || h.abort(), ye.value = null, l.value = !1, i.value = "已停止。可以调整线索后重新查找。", _ && ((R = window.LuminaCompanion) == null || R.setState("calm", { message: i.value }));
    }
    function Y(_, h) {
      var R;
      return (R = $.value) == null ? void 0 : R.comparisons.find((V) => !V.sourceField && V.memoryId === _ && V.clueId === h);
    }
    function Q(_, h) {
      var R;
      return d(_, h) ? "讲述相反" : ht[((R = Y(_, h)) == null ? void 0 : R.status) ?? "unknown"];
    }
    function ge(_) {
      P.value !== _ && (S.value = null), P.value = _;
    }
    function we(_) {
      q.value = q.value === _ ? "" : _;
    }
    function Be() {
      if (U.value) {
        U.value = null;
        return;
      }
      const [_, h] = $e.value;
      _ && h && (U.value = [_.memoryId, h.memoryId]);
    }
    function Pe(_, h) {
      if (!U.value) return;
      const R = h.target.value;
      R !== U.value[1 - _] && (U.value[_] = R);
    }
    async function Tt(_) {
      var h, R;
      ge(_), q.value = "", await $t(), K.value && (K.value.open = !0), (h = N.value) == null || h.focus(), (R = N.value) == null || R.scrollIntoView({ block: "start" });
    }
    function Zt() {
      const _ = window.LuminaVoice;
      if (!_) return;
      const h = document.getElementById("erVoiceBtn"), R = document.getElementById("er-query"), V = document.getElementById("erVoiceStatus");
      h && R && _.bind({ button: h, target: R, statusEl: V, defaultLabel: "🎙 语音说线索" });
      const m = document.getElementById("erRefineVoiceBtn"), C = document.getElementById("er-correction"), j = document.getElementById("erRefineVoiceStatus");
      m && C && _.bind({ button: m, target: C, statusEl: j, defaultLabel: "🎙 语音纠正" });
    }
    async function ve() {
      const _ = wn();
      It.value = _;
      let h = [];
      try {
        h = await On.list();
      } catch {
        h = [];
      }
      !h.length && !f.value && X.value.length && (h = X.value);
      const R = {};
      for (const V of _)
        R[V.id] = zr(V, h);
      ft.value = R;
    }
    function je() {
      const _ = ke.value, h = $.value;
      if (!_ || !h) return;
      const V = h.comparisons.filter((C) => C.memoryId === _.id).flatMap((C) => {
        var ue;
        const j = ((ue = h.clues.find((ne) => ne.id === C.clueId)) == null ? void 0 : ue.text) ?? "";
        return C.sources.length ? C.sources.map((ne) => ({
          clue: j,
          field: ne.field,
          quote: ne.quote,
          status: C.status
        })) : C.status === "unknown" ? [] : [{ clue: j, field: "user_note", quote: "", status: C.status }];
      }), m = {
        id: `rc_${_.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || n.value.trim(),
        corrections: [...o.value],
        demo: f.value,
        memoryId: _.id,
        memoryDate: _.date,
        memoryTitle: _.title,
        fingerprint: eo(_),
        verdictStatus: h.status,
        resolutionNote: dt.value.trim(),
        quotes: V
      };
      Yr(m), Bt.value = m, dt.value = "", Dt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", ve();
    }
    function en(_) {
      var h, R;
      (R = (h = window.LuminaPostcard) == null ? void 0 : h.openForRecallCard) == null || R.call(h, _);
    }
    function jt(_) {
      l.value || (f.value !== _.demo && nn(_.demo), n.value = _.query, o.value = [..._.corrections], Vt(!0));
    }
    function Zr(_) {
      var R;
      if (_.demo) {
        jt(_);
        return;
      }
      const h = window.LuminaUI;
      (R = h == null ? void 0 : h.openDetail) == null || R.call(h, _.memoryId);
    }
    function el(_) {
      Qr(_), ve();
    }
    const Mn = () => {
      ve();
    }, tn = () => {
      p.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    Zl(() => {
      var _;
      Zt(), tn(), (_ = document.getElementById("openRecallDemo")) == null || _.addEventListener("click", I), Ra(jt), ve(), window.addEventListener("online", tn), window.addEventListener("offline", tn), window.addEventListener("lumina:records-changed", Mn), window.addEventListener("lumina:recall-cards-changed", Mn);
    }), ei(() => {
      var _;
      (_ = document.getElementById("openRecallDemo")) == null || _.removeEventListener("click", I), window.removeEventListener("online", tn), window.removeEventListener("offline", tn), window.removeEventListener("lumina:records-changed", Mn), window.removeEventListener("lumina:recall-cards-changed", Mn);
    }), _i($, async () => {
      await $t(), Zt();
    });
    async function Vt(_ = !1) {
      var ie, Ve, Je, nt, Ht, He, kn, no;
      if (l.value || y.value) return;
      (Ve = (ie = window.LuminaVoice) == null ? void 0 : ie.stopAll) == null || Ve.call(ie);
      const h = n.value.trim();
      if (!h) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      _ || (o.value = []), k.value = null, l.value = !0;
      const R = ++Me;
      (Je = window.LuminaCompanion) == null || Je.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let V;
      try {
        V = f.value ? Rs() : await On.list();
      } catch {
        if (R !== Me) return;
        l.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (nt = window.LuminaCompanion) == null || nt.setState("calm", { message: a.value });
        return;
      }
      if (R !== Me) return;
      if (!V.length) {
        l.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (Ht = window.LuminaCompanion) == null || Ht.setState("calm", { message: a.value });
        return;
      }
      X.value = V, l.value = !0, a.value = "", $.value = null, Z.value = [], P.value = "", q.value = "", S.value = null, ce.clear(), U.value = null, Dt.value = "", be.value = {
        localScanned: V.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: he.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = h, ts(), De("parse", "active", "正在拆解人物/地点/时间线索"), Lt.value = 0;
      const m = new AbortController();
      ye.value = m;
      const C = /* @__PURE__ */ new Date(), j = `${C.getFullYear()}-${String(C.getMonth() + 1).padStart(2, "0")}-${String(C.getDate()).padStart(2, "0")}`, ue = performance.now(), ne = window.setInterval(() => {
        R === Me && (Lt.value = Math.round(performance.now() - ue));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let pe = await H("start", { query: h, corrections: o.value, today: j }, m.signal);
        De("parse", "done", "线索条件已拆解");
        for (let re = 0; pe.phase === "tools"; re++) {
          if (re >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const xe = await Promise.all((pe.calls ?? []).map(async (fe) => {
            let Fe, sn;
            if (fe.name === "search_memories") {
              const qe = fe.args;
              i.value = "正在本机查找相关记录…", De("search", "active", he.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), Re("think");
              const mt = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Ge = await Po(X.value, qe, "hybrid", mt);
              if (Fe = Ge, R !== Me) return { callId: fe.id, result: null };
              be.value.localScanned = Math.max(be.value.localScanned, Ge.searched), be.value.localMatched = Math.max(be.value.localMatched, Ge.total), sn = `检索 ${Ge.searched} 条，命中 ${Ge.total} 条，返回 ${Ge.matches.length} 条`, De("search", "done", `${Ge.matches.length} 条候选（${he.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (fe.name === "get_memory") {
              i.value = "正在读取候选原文…", De("read", "active", `正在读取第 ${ce.size + 1} 条`);
              const qe = X.value.find((mt) => mt.id === fe.args.id) ?? null;
              qe && ce.add(qe.id), be.value.localRead = ce.size, Fe = { memory: qe ? { ...qe, generated: "" } : null }, sn = qe ? `已读取 ${qe.date} 的记录及 ${qe.sources.length} 个来源字段` : "原始记录不存在", De("read", "done", `已精读 ${ce.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Z.value.push({ name: fe.name, args: JSON.stringify(fe.args), result: sn, time: Math.round(performance.now() - ue) }), { callId: fe.id, result: Fe };
          }));
          if (R !== Me) return;
          i.value = "正在对照原文，并检查引用和语义…", De("verify", "active", "逐字核验 + 独立零温审批中"), pe = await H("continue", { sessionId: pe.sessionId, results: xe }, m.signal);
        }
        if (R !== Me) return;
        if (!pe.result) throw new Error("没有收到完整的证据结果，请重试。");
        const so = new Map((f.value ? V : await On.list()).map((re) => [re.id, re]));
        if (R !== Me) return;
        let ns = 0;
        for (const re of pe.result.comparisons) {
          const xe = so.get(re.memoryId);
          (!ce.has(re.memoryId) || !xe || re.sourceField && !xe.sources.some((fe) => fe.field === re.sourceField && fe.origin === "user") || re.sources.some((fe) => !fe.quote.trim() || re.sourceField && fe.field !== re.sourceField || !xe.sources.some((Fe) => Fe.field === fe.field && (Fe.origin === "user" || Fe.field === "record_date" && Fe.origin === "metadata" && Fe.text === fe.quote) && Fe.text.includes(fe.quote)))) && ns++;
        }
        if (ns)
          throw Re("stop", { rejected: pe.result.rejected + ns }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        De("parse", "done"), ce.size && De("read", "done", `已精读 ${ce.size} 条`), De("verify", "done", `放行 ${pe.result.checkedQuotes} 处 / 拦截 ${pe.result.rejected} 项`), $.value = pe.result, X.value = V.map((re) => so.get(re.id) ?? re), P.value = ((He = pe.result.candidates[0]) == null ? void 0 : He.memoryId) ?? "";
        const { checkedQuotes: ss, rejected: os } = pe.result, oo = /* @__PURE__ */ new Set(), ro = [], tl = [...pe.result.comparisons].sort((re, xe) => +!!xe.sourceField - +!!re.sourceField);
        for (const re of tl) for (const { field: xe, quote: fe } of re.sources) {
          if (xe === "record_date") continue;
          const Fe = JSON.stringify([re.memoryId, xe, fe]);
          if (oo.has(Fe)) continue;
          oo.add(Fe);
          const sn = re.sourceField ? pt(xe) + (re.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + pt(xe);
          ro.push({ label: sn, onTrigger: () => {
            var qe, mt, Ge;
            (qe = window.LuminaCompanion) == null || qe.collapse({ preserveResult: !0 }), (Ge = (mt = window.LuminaUI) == null ? void 0 : mt.openReviewChat) == null || Ge.call(mt, { instant: !0 }), L(re.memoryId, xe, fe);
          } });
        }
        if (Re(os ? "stop" : ss ? "verified" : "calm", {
          accepted: ss,
          rejected: os,
          actions: ro,
          message: !os && !ss ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !f.value) {
          const re = pe.result.candidates.filter(({ memoryId: xe }) => pe.result.clues.some(({ id: fe }) => d(xe, fe))).map(({ memoryId: xe }) => xe);
          (kn = window.LuminaCompanion) == null || kn.rememberOralConflicts(re);
        }
        i.value = `已完成 ${Z.value.length} 次本地工具执行；${((performance.now() - ue) / 1e3).toFixed(1)} 秒。`;
      } catch (pe) {
        if (R !== Me) return;
        a.value = m.signal.aborted ? "已停止检索。" : pe instanceof DOMException && pe.name === "AbortError" ? "请求超时，请稍后重试。" : pe instanceof Error ? pe.message : "检索失败，请稍后重试。", ((no = window.LuminaCompanion) == null ? void 0 : no.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(ne), R === Me && (Lt.value = Math.round(performance.now() - ue), l.value = !1, ye.value = null);
      }
    }
    function to(_) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(_), s.value = "", Vt(!0);
    }
    function nn(_) {
      f.value !== _ && (k.value = null, W(), f.value = _, $.value = null, Z.value = [], o.value = [], X.value = [], P.value = "", q.value = "", S.value = null, a.value = "", U.value = null, r.value = "", s.value = "", tt.value = [], n.value = f.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = f.value ? "当前使用三条合成日记；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => nn(!0) }), (_, h) => {
      var R, V;
      return E(), T("section", {
        class: Ue(["er-workspace", { "er-workspace--large": u.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        g("div", $a, [
          h[11] || (h[11] = g("div", null, [
            g("h2", null, "找回当时的原话。"),
            g("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          g("div", Fa, [
            g("button", {
              class: Ue(["er-link er-onnx-btn", { active: he.value }]),
              type: "button",
              disabled: l.value || y.value || Ce.value,
              "aria-pressed": he.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: D
            }, A(Ce.value ? `加载 ONNX 向量 ${Xe.value}%…` : he.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, Na),
            g("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": u.value,
              onClick: h[0] || (h[0] = (m) => u.value = !u.value)
            }, [...h[10] || (h[10] = [
              g("span", { "aria-hidden": "true" }, "大", -1),
              Ee(" 大字阅读", -1)
            ])], 8, La),
            g("button", {
              class: "er-link",
              type: "button",
              disabled: l.value || y.value,
              onClick: h[1] || (h[1] = (m) => nn(!f.value))
            }, A(f.value ? "返回我的记录" : "试用合成案例"), 9, Da)
          ])
        ]),
        ut.value ? (E(), T("p", Ba, A(ut.value), 1)) : ee("", !0),
        f.value ? (E(), T("p", Pa, "合成案例 · 现在查找的是样例日记。")) : ee("", !0),
        g("form", {
          class: "er-search",
          onSubmit: h[5] || (h[5] = Ut((m) => p.value ? Vt(!1) : M(), ["prevent"]))
        }, [
          g("div", ja, [
            h[12] || (h[12] = g("label", { for: "er-query" }, "回忆线索", -1)),
            g("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: l.value || y.value,
              "aria-pressed": "false",
              title: "端侧语音转写，音频只留在本机"
            }, "🎙 语音说线索", 8, Va)
          ]),
          An(g("textarea", {
            id: "er-query",
            "onUpdate:modelValue": h[2] || (h[2] = (m) => n.value = m),
            disabled: l.value || y.value,
            maxlength: "1000",
            rows: "2",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onKeydown: [
              h[3] || (h[3] = Ro(Ut((m) => p.value ? Vt(!1) : M(), ["ctrl", "prevent"]), ["enter"])),
              h[4] || (h[4] = Ro(Ut((m) => p.value ? Vt(!1) : M(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, Ha), [
            [gs, n.value]
          ]),
          h[14] || (h[14] = g("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          g("div", qa, [
            g("div", Ua, [
              g("button", {
                id: "erAiSearchBtn",
                class: Ue(p.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: l.value || y.value
              }, A(l.value ? "正在核对…" : p.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, Ka),
              g("button", {
                id: "erLocalSearchBtn",
                class: Ue(p.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: l.value || y.value || Ce.value,
                onClick: M
              }, A(y.value ? "正在本机查找…" : p.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, Wa),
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
            h[13] || (h[13] = g("span", { class: "er-quick-label" }, "试试问", -1)),
            (E(!0), T(J, null, de(b.value, (m, C) => (E(), T("button", {
              key: C,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value || y.value,
              title: m.text,
              onClick: (j) => O(m)
            }, [
              g("b", null, A(m.tag), 1)
            ], 8, za))), 128))
          ])
        ], 32),
        g("p", Ga, A(i.value), 1),
        k.value ? (E(), T("section", Ya, [
          g("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: B,
            tabindex: "-1"
          }, [
            h[15] || (h[15] = Ee("本机候选原文 ", -1)),
            g("span", null, A(k.value.memories.length) + " 条", 1)
          ], 512),
          g("p", Qa, "线索「" + A(k.value.query) + "」 · 由你阅读并判断。", 1),
          k.value.memories.length ? ee("", !0) : (E(), T("p", Za, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (E(!0), T(J, null, de(k.value.memories, (m, C) => (E(), T("details", {
            key: m.id,
            open: C === 0,
            class: "er-local-record"
          }, [
            g("summary", null, [
              g("time", {
                datetime: m.date
              }, A(m.date), 9, tc),
              g("strong", null, A(m.title), 1)
            ]),
            (E(!0), T(J, null, de(m.sources, (j) => (E(), T("div", {
              key: j.field
            }, [
              g("h4", null, A(pt(j.field)), 1),
              g("p", null, A(j.text), 1)
            ]))), 128))
          ], 8, ec))), 128))
        ])) : ee("", !0),
        (l.value || $.value) && tt.value.length ? (E(), T("div", nc, [
          g("div", sc, [
            g("span", null, A(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            g("span", oc, A((Lt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          g("ol", rc, [
            (E(!0), T(J, null, de(tt.value, (m) => (E(), T("li", {
              key: m.key,
              class: Ue(["er-step", m.state])
            }, [
              h[16] || (h[16] = g("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              g("div", lc, [
                g("strong", null, A(m.label), 1),
                g("span", null, A(m.detail), 1)
              ])
            ], 2))), 128))
          ]),
          g("div", ic, [
            g("div", ac, [
              g("small", null, "端侧检索 (" + A(be.value.engine) + ")", 1),
              g("strong", null, "本机扫描 " + A(be.value.localScanned) + " 条 · 命中 " + A(be.value.localMatched) + " 条 · 精读 " + A(be.value.localRead) + " 条", 1)
            ]),
            g("div", cc, [
              h[17] || (h[17] = g("small", null, "云端请求数据", -1)),
              g("strong", null, A(Sn(be.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            g("div", uc, [
              h[18] || (h[18] = g("small", null, "多模态隐私边界", -1)),
              g("strong", null, "音频上传 " + A(be.value.audioUploads) + " 次 · 原图上传 " + A(be.value.photoUploads) + " 张", 1)
            ]),
            g("div", fc, [
              h[19] || (h[19] = g("small", null, "逐字引文校验", -1)),
              $.value ? (E(), T("strong", dc, "放行 " + A($.value.checkedQuotes) + " 处 · 拦截 " + A($.value.rejected) + " 项", 1)) : (E(), T("strong", hc, "等待核验裁决"))
            ])
          ])
        ])) : ee("", !0),
        a.value ? (E(), T("p", pc, A(a.value), 1)) : ee("", !0),
        w.value ? (E(), T("div", mc, [
          h[20] || (h[20] = g("div", null, [
            g("strong", null, "没找到完全对上的原词？"),
            g("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          g("button", {
            class: "er-link",
            type: "button",
            onClick: F
          }, "开启端侧语义并重检")
        ])) : ee("", !0),
        $.value ? (E(), T("div", gc, [
          g("div", null, [
            g("h3", null, A(c.value), 1),
            g("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + A($.value.rejected ? `有 ${$.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          Pt.value ? (E(), T("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!U.value,
            onClick: Be
          }, A(U.value ? "收起对照" : "对照两条记录"), 9, vc)) : ee("", !0)
        ])) : ee("", !0),
        $.value && Pt.value ? An((E(), T("section", _c, [
          h[22] || (h[22] = g("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          U.value ? (E(), T("div", yc, [
            (E(), T(J, null, de([0, 1], (m) => g("div", {
              key: m,
              class: "er-compare-picker"
            }, [
              g("label", {
                for: `er-compare-record-${m}`
              }, A(m === 0 ? "第一条记录" : "第二条记录"), 9, bc),
              g("select", {
                id: `er-compare-record-${m}`,
                value: U.value[m],
                onChange: (C) => Pe(m, C)
              }, [
                (E(!0), T(J, null, de($e.value, (C) => (E(), T("option", {
                  key: C.memoryId,
                  value: C.memoryId,
                  disabled: C.memoryId === U.value[1 - m]
                }, A(C.memory.date) + " · " + A(C.memory.title), 9, xc))), 128))
              ], 40, wc)
            ])), 64))
          ])) : ee("", !0),
          g("div", Sc, [
            (E(!0), T(J, null, de($.value.clues, (m) => (E(), T("button", {
              key: m.id,
              class: Ue(["er-clue", { active: q.value === m.id }]),
              type: "button",
              "aria-pressed": q.value === m.id,
              onClick: (C) => we(m.id)
            }, A(m.text), 11, Cc))), 128))
          ]),
          (E(!0), T(J, null, de($.value.clues, (m) => (E(), T("article", {
            key: m.id,
            class: Ue(["er-compare-row", { "er-compare-row-active": q.value === m.id }])
          }, [
            g("h4", null, A(m.text), 1),
            (E(!0), T(J, null, de(Cn.value, (C) => {
              var j, ue, ne;
              return E(), T("div", {
                key: C.id,
                class: "er-proof er-compare-side"
              }, [
                g("div", Mc, [
                  g("span", kc, A(C.date), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((j = Y(C.id, m.id)) == null ? void 0 : j.status) ?? "unknown"
                  }, A(Q(C.id, m.id)), 9, Ec)
                ]),
                (E(!0), T(J, null, de(((ue = Y(C.id, m.id)) == null ? void 0 : ue.sources) ?? [], (ie, Ve) => {
                  var Je;
                  return E(), T("blockquote", {
                    key: Ve,
                    class: "er-quote-clickable",
                    onClick: (nt) => L(C.id, ie.field, ie.quote)
                  }, [
                    g("span", {
                      class: "er-ink-quote",
                      "data-status": (Je = Y(C.id, m.id)) == null ? void 0 : Je.status
                    }, A(ie.quote), 9, Tc),
                    g("cite", null, [
                      Ee(A(pt(ie.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Ut((nt) => L(C.id, ie.field, ie.quote), ["stop"])
                      }, "定位原文 ↗", 8, Ac)
                    ])
                  ], 8, Ic);
                }), 128)),
                (ne = Y(C.id, m.id)) != null && ne.sources.length ? ee("", !0) : (E(), T("p", Oc, "这条记录没有可引用的原文依据。")),
                g("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${C.date} ${C.title} 的原文`,
                  onClick: (ie) => Tt(C.id)
                }, [...h[21] || (h[21] = [
                  Ee("查看原文 ", -1),
                  g("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Rc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [Ji, U.value]
        ]) : ee("", !0),
        $.value ? (E(), T("div", $c, [
          g("aside", Fc, [
            h[24] || (h[24] = g("h3", null, "你的线索", -1)),
            h[25] || (h[25] = g("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (E(!0), T(J, null, de($.value.clues, (m) => (E(), T("button", {
              key: m.id,
              class: Ue(["er-clue", { active: q.value === m.id }]),
              "aria-pressed": q.value === m.id,
              onClick: (C) => we(m.id)
            }, A(m.text), 11, Nc))), 128)),
            o.value.length ? (E(), T("div", Lc, [
              h[23] || (h[23] = g("h4", null, "本轮纠正", -1)),
              (E(!0), T(J, null, de(o.value, (m, C) => (E(), T("p", { key: C }, A(m), 1))), 128))
            ])) : ee("", !0)
          ]),
          g("section", Dc, [
            g("h3", null, [
              h[26] || (h[26] = Ee("候选记忆 ", -1)),
              g("span", null, A($e.value.length), 1)
            ]),
            $e.value.length ? ee("", !0) : (E(), T("p", Bc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (E(!0), T(J, null, de($e.value, (m) => (E(), T("button", {
              key: m.memoryId,
              class: Ue(["er-memory", { active: P.value === m.memoryId }]),
              "aria-pressed": P.value === m.memoryId,
              onClick: (C) => ge(m.memoryId)
            }, [
              g("span", jc, A(m.memory.date), 1),
              g("strong", null, A(m.memory.title), 1),
              g("span", Vc, [
                Ee(A(m.supported) + " 条线索有支持 · " + A(m.conflicts) + " 条明确冲突", 1),
                $.value.clues.some((C) => d(m.memoryId, C.id)) ? (E(), T(J, { key: 0 }, [
                  Ee(" · 有相反讲述")
                ], 64)) : ee("", !0)
              ]),
              (E(!0), T(J, null, de($.value.clues.filter((C) => !q.value || C.id === q.value), (C) => {
                var j;
                return E(), T("span", {
                  key: C.id,
                  class: "er-matrix"
                }, [
                  g("span", null, A(C.text), 1),
                  g("span", {
                    class: "er-tag",
                    "data-status": ((j = Y(m.memoryId, C.id)) == null ? void 0 : j.status) ?? "unknown"
                  }, A(Q(m.memoryId, C.id)), 9, Hc)
                ]);
              }), 128))
            ], 10, Pc))), 128))
          ]),
          g("section", {
            ref_key: "originalPanel",
            ref: N,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            h[30] || (h[30] = g("h3", null, "原始证据", -1)),
            ke.value ? (E(), T(J, { key: 0 }, [
              g("p", qc, A(ke.value.date) + " · " + A(ke.value.id), 1),
              (E(!0), T(J, null, de(v.value, (m) => {
                var C;
                return E(), T("article", {
                  key: JSON.stringify([m.clueId, m.sourceField]),
                  class: "er-proof"
                }, [
                  g("h4", null, [
                    Ee(A((C = $.value.clues.find((j) => j.id === m.clueId)) == null ? void 0 : C.text), 1),
                    m.sourceField ? (E(), T(J, { key: 0 }, [
                      Ee(" · " + A(pt(m.sourceField)), 1)
                    ], 64)) : ee("", !0)
                  ]),
                  g("span", {
                    class: "er-tag",
                    "data-status": m.status
                  }, A(m.sourceField ? ht[m.status] : Q(m.memoryId, m.clueId)), 9, Uc),
                  !m.sourceField && d(m.memoryId, m.clueId) ? (E(), T("p", Kc, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : m.status === "unknown" ? (E(), T("p", Wc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : ee("", !0),
                  (E(!0), T(J, null, de(m.sources, (j, ue) => (E(), T("blockquote", {
                    key: ue,
                    class: "er-quote-clickable",
                    onClick: (ne) => L(ke.value.id, j.field, j.quote)
                  }, [
                    g("span", null, A(j.quote), 1),
                    g("cite", null, [
                      Ee(A(pt(j.field)) + " · 已核对逐字引用 ", 1),
                      g("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Ut((ne) => L(ke.value.id, j.field, j.quote), ["stop"])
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
                h[28] || (h[28] = g("summary", null, "查看这条记录的完整来源", -1)),
                (E(!0), T(J, null, de(ke.value.sources, (m) => (E(), T("div", {
                  key: m.field
                }, [
                  g("h4", null, [
                    Ee(A(pt(m.field)) + " ", 1),
                    m.origin === "image_model" ? (E(), T("small", zc, "未核对的 AI 观察")) : ee("", !0)
                  ]),
                  g("p", null, [
                    (E(!0), T(J, null, de(x(m.text, m.field), (C, j) => (E(), T(J, { key: j }, [
                      C.hit ? (E(), T("mark", Gc, A(C.text), 1)) : (E(), T(J, { key: 1 }, [
                        Ee(A(C.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                ke.value.generated ? (E(), T("div", Yc, [
                  h[27] || (h[27] = g("h4", null, [
                    Ee("AI 整理 / 保存正文 "),
                    g("small", null, "不作为用户原话证据")
                  ], -1)),
                  g("p", null, A(ke.value.generated), 1)
                ])) : ee("", !0),
                ke.value.sources.some((m) => m.origin === "user") ? ee("", !0) : (E(), T("p", Qc, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              g("div", Zc, [
                h[29] || (h[29] = g("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                g("div", eu, [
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
                  }, "📌 收入可核验回忆卡")
                ]),
                Dt.value ? (E(), T("p", tu, [
                  Ee(A(Dt.value) + " ", 1),
                  Bt.value ? (E(), T("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: h[7] || (h[7] = (m) => en(Bt.value))
                  }, "🎨 绘意象明信片")) : ee("", !0)
                ])) : ee("", !0)
              ])
            ], 64)) : (E(), T("p", nu, "选一条候选记录查看证据。"))
          ], 512)
        ])) : ee("", !0),
        $.value ? (E(), T("section", su, [
          g("h3", null, A(((R = $.value.clarification) == null ? void 0 : R.question) || "有什么线索需要调整？"), 1),
          g("div", ou, [
            (E(!0), T(J, null, de(((V = $.value.clarification) == null ? void 0 : V.options) ?? [], (m, C) => (E(), T("button", {
              key: C,
              class: "er-option",
              disabled: l.value,
              onClick: (j) => to(m.text)
            }, A(m.label), 9, ru))), 128))
          ]),
          g("form", {
            onSubmit: h[9] || (h[9] = Ut((m) => s.value.trim() && to(s.value.trim()), ["prevent"]))
          }, [
            h[31] || (h[31] = g("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            g("div", lu, [
              An(g("input", {
                id: "er-correction",
                "onUpdate:modelValue": h[8] || (h[8] = (m) => s.value = m),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, iu), [
                [gs, s.value]
              ]),
              g("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, "🎙 语音纠正", 8, au),
              g("button", {
                class: "er-primary",
                disabled: l.value || !s.value.trim()
              }, "调整后重新查找", 8, cu)
            ]),
            h[32] || (h[32] = g("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          h[33] || (h[33] = g("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : ee("", !0),
        It.value.length ? (E(), T("section", uu, [
          g("div", fu, [
            g("h3", null, [
              h[34] || (h[34] = Ee("已保存的可核验回忆卡 ", -1)),
              g("span", null, A(It.value.length), 1)
            ]),
            h[35] || (h[35] = g("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          g("div", du, [
            (E(!0), T(J, null, de(It.value, (m) => {
              var C, j, ue;
              return E(), T("article", {
                key: m.id,
                class: "er-saved-card",
                "data-freshness": ((C = ft.value[m.id]) == null ? void 0 : C.state) ?? "valid"
              }, [
                g("div", pu, [
                  g("span", mu, A(m.memoryDate) + " · " + A(m.memoryTitle), 1),
                  g("span", {
                    class: "er-fresh-tag",
                    "data-state": ((j = ft.value[m.id]) == null ? void 0 : j.state) ?? "valid"
                  }, A(((ue = ft.value[m.id]) == null ? void 0 : ue.reason) ?? "原文指纹一致 · 引文有效"), 9, gu)
                ]),
                g("p", vu, "线索：" + A(m.query), 1),
                m.resolutionNote ? (E(), T("p", _u, "备注：" + A(m.resolutionNote), 1)) : ee("", !0),
                (E(!0), T(J, null, de(m.quotes.filter((ne) => ne.quote).slice(0, 2), (ne, ie) => (E(), T("blockquote", {
                  key: ie,
                  class: "er-saved-quote"
                }, "“" + A(ne.quote) + "”", 1))), 128)),
                g("div", yu, [
                  g("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (ne) => jt(m)
                  }, "重新核验", 8, bu),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => en(m)
                  }, "🎨 绘意象明信片", 8, wu),
                  m.demo ? ee("", !0) : (E(), T("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => Zr(m)
                  }, "查看原文", 8, xu)),
                  g("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => el(m.id)
                  }, "删除", 8, Su)
                ])
              ], 8, hu);
            }), 128))
          ])
        ])) : ee("", !0),
        Z.value.length ? (E(), T("details", Cu, [
          g("summary", null, "为什么这样判断 · 查看真实工具执行（" + A(Z.value.length) + " 次）", 1),
          g("ol", null, [
            (E(!0), T(J, null, de(Z.value, (m, C) => (E(), T("li", { key: C }, [
              g("strong", null, A(m.name), 1),
              g("span", null, A(m.result) + " · " + A(m.time) + "ms", 1),
              g("code", null, A(m.args), 1)
            ]))), 128))
          ]),
          h[36] || (h[36] = g("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : ee("", !0),
        r.value && !$.value && !l.value && !a.value ? (E(), T("p", Mu, "上次线索：" + A(r.value), 1)) : ee("", !0)
      ], 2);
    };
  }
}), Ho = document.getElementById("evidenceWorkspace");
Ho && (pa(ku).mount(Ho), window.LuminaEvidence = { version: "0.1.0" });
