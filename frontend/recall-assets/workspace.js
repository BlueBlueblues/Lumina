/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ks(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const de = {}, Yt = [], Ut = () => {
}, cl = () => !1, ts = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ws = (e) => e.startsWith("onUpdate:"), ct = Object.assign, fl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, kr = Object.prototype.hasOwnProperty, ie = (e, t) => kr.call(e, t), Y = Array.isArray, Zt = (e) => ns(e) === "[object Map]", dl = (e) => ns(e) === "[object Set]", ae = (e) => typeof e == "function", we = (e) => typeof e == "string", Rt = (e) => typeof e == "symbol", ye = (e) => e !== null && typeof e == "object", hl = (e) => (ye(e) || ae(e)) && ae(e.then) && ae(e.catch), pl = Object.prototype.toString, ns = (e) => pl.call(e), Mr = (e) => ns(e).slice(8, -1), ml = (e) => ns(e) === "[object Object]", Xs = (e) => we(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, dn = /* @__PURE__ */ Ks(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ss = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Er = /-\w/g, Et = ss(
  (e) => e.replace(Er, (t) => t.slice(1).toUpperCase())
), Ir = /\B([A-Z])/g, Ft = ss(
  (e) => e.replace(Ir, "-$1").toLowerCase()
), gl = ss((e) => e.charAt(0).toUpperCase() + e.slice(1)), ys = ss(
  (e) => e ? `on${gl(e)}` : ""
), Mt = (e, t) => !Object.is(e, t), jn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, vl = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, zs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Eo;
const os = () => Eo || (Eo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Gs(e) {
  if (Y(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = we(s) ? Or(s) : Gs(s);
      if (o)
        for (const l in o)
          t[l] = o[l];
    }
    return t;
  } else if (we(e) || ye(e))
    return e;
}
const Tr = /;(?![^(]*\))/g, $r = /:([^]+)/, Ar = /\/\*[^]*?\*\//g;
function Or(e) {
  const t = {};
  return e.replace(Ar, "").split(Tr).forEach((n) => {
    if (n) {
      const s = n.split($r);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Oe(e) {
  let t = "";
  if (we(e))
    t = e;
  else if (Y(e))
    for (let n = 0; n < e.length; n++) {
      const s = Oe(e[n]);
      s && (t += s + " ");
    }
  else if (ye(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Rr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Fr = /* @__PURE__ */ Ks(Rr);
function yl(e) {
  return !!e || e === "";
}
const _l = (e) => !!(e && e.__v_isRef === !0), $ = (e) => we(e) ? e : e == null ? "" : Y(e) || ye(e) && (e.toString === pl || !ae(e.toString)) ? _l(e) ? $(e.value) : JSON.stringify(e, bl, 2) : String(e), bl = (e, t) => _l(t) ? bl(e, t.value) : Zt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], l) => (n[_s(s, l) + " =>"] = o, n),
    {}
  )
} : dl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => _s(n))
} : Rt(t) ? _s(t) : ye(t) && !Y(t) && !ml(t) ? String(t) : t, _s = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Rt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Be;
class Lr {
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
function Nr() {
  return Be;
}
let ce;
const bs = /* @__PURE__ */ new WeakSet();
class wl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Be && Be.active && Be.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, bs.has(this) && (bs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Sl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Io(this), Cl(this);
    const t = ce, n = et;
    ce = this, et = !0;
    try {
      return this.fn();
    } finally {
      kl(this), ce = t, et = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ys(t);
      this.deps = this.depsTail = void 0, Io(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? bs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ts(this) && this.run();
  }
  get dirty() {
    return Ts(this);
  }
}
let xl = 0, hn, pn;
function Sl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = pn, pn = e;
    return;
  }
  e.next = hn, hn = e;
}
function Js() {
  xl++;
}
function Qs() {
  if (--xl > 0)
    return;
  if (pn) {
    let t = pn;
    for (pn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; hn; ) {
    let t = hn;
    for (hn = void 0; t; ) {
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
function Cl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function kl(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), Ys(s), Dr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function Ts(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ml(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ml(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === _n) || (e.globalVersion = _n, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ts(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ce, s = et;
  ce = e, et = !0;
  try {
    Cl(e);
    const o = e.fn(e._value);
    (t.version === 0 || Mt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    ce = n, et = s, kl(e), e.flags &= -3;
  }
}
function Ys(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      Ys(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Dr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let et = !0;
const El = [];
function It() {
  El.push(et), et = !1;
}
function Tt() {
  const e = El.pop();
  et = e === void 0 ? !0 : e;
}
function Io(e) {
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
let _n = 0;
class Br {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Zs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ce || !et || ce === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ce)
      n = this.activeLink = new Br(ce, this), ce.deps ? (n.prevDep = ce.depsTail, ce.depsTail.nextDep = n, ce.depsTail = n) : ce.deps = ce.depsTail = n, Il(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ce.depsTail, n.nextDep = void 0, ce.depsTail.nextDep = n, ce.depsTail = n, ce.deps === n && (ce.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, _n++, this.notify(t);
  }
  notify(t) {
    Js();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Qs();
    }
  }
}
function Il(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Il(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const $s = /* @__PURE__ */ new WeakMap(), Kt = Symbol(
  ""
), As = Symbol(
  ""
), bn = Symbol(
  ""
);
function Ie(e, t, n) {
  if (et && ce) {
    let s = $s.get(e);
    s || $s.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new Zs()), o.map = s, o.key = n), o.track();
  }
}
function gt(e, t, n, s, o, l) {
  const r = $s.get(e);
  if (!r) {
    _n++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (Js(), t === "clear")
    r.forEach(i);
  else {
    const a = Y(e), h = a && Xs(n);
    if (a && n === "length") {
      const f = Number(s);
      r.forEach((m, C) => {
        (C === "length" || C === bn || !Rt(C) && C >= f) && i(m);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && i(r.get(n)), h && i(r.get(bn)), t) {
        case "add":
          a ? h && i(r.get("length")) : (i(r.get(Kt)), Zt(e) && i(r.get(As)));
          break;
        case "delete":
          a || (i(r.get(Kt)), Zt(e) && i(r.get(As)));
          break;
        case "set":
          Zt(e) && i(r.get(Kt));
          break;
      }
  }
  Qs();
}
function Gt(e) {
  const t = se(e);
  return t === e ? t : (Ie(t, "iterate", bn), Je(e) ? t : t.map(Se));
}
function ls(e) {
  return Ie(e = se(e), "iterate", bn), e;
}
const Pr = {
  __proto__: null,
  [Symbol.iterator]() {
    return ws(this, Symbol.iterator, Se);
  },
  concat(...e) {
    return Gt(this).concat(
      ...e.map((t) => Y(t) ? Gt(t) : t)
    );
  },
  entries() {
    return ws(this, "entries", (e) => (e[1] = Se(e[1]), e));
  },
  every(e, t) {
    return pt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return pt(this, "filter", e, t, (n) => n.map(Se), arguments);
  },
  find(e, t) {
    return pt(this, "find", e, t, Se, arguments);
  },
  findIndex(e, t) {
    return pt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return pt(this, "findLast", e, t, Se, arguments);
  },
  findLastIndex(e, t) {
    return pt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return pt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return xs(this, "includes", e);
  },
  indexOf(...e) {
    return xs(this, "indexOf", e);
  },
  join(e) {
    return Gt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return xs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return pt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return un(this, "pop");
  },
  push(...e) {
    return un(this, "push", e);
  },
  reduce(e, ...t) {
    return To(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return To(this, "reduceRight", e, t);
  },
  shift() {
    return un(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return pt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return un(this, "splice", e);
  },
  toReversed() {
    return Gt(this).toReversed();
  },
  toSorted(e) {
    return Gt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Gt(this).toSpliced(...e);
  },
  unshift(...e) {
    return un(this, "unshift", e);
  },
  values() {
    return ws(this, "values", Se);
  }
};
function ws(e, t, n) {
  const s = ls(e), o = s[t]();
  return s !== e && !Je(e) && (o._next = o.next, o.next = () => {
    const l = o._next();
    return l.done || (l.value = n(l.value)), l;
  }), o;
}
const jr = Array.prototype;
function pt(e, t, n, s, o, l) {
  const r = ls(e), i = r !== e && !Je(e), a = r[t];
  if (a !== jr[t]) {
    const m = a.apply(e, l);
    return i ? Se(m) : m;
  }
  let h = n;
  r !== e && (i ? h = function(m, C) {
    return n.call(this, Se(m), C, e);
  } : n.length > 2 && (h = function(m, C) {
    return n.call(this, m, C, e);
  }));
  const f = a.call(r, h, s);
  return i && o ? o(f) : f;
}
function To(e, t, n, s) {
  const o = ls(e);
  let l = n;
  return o !== e && (Je(e) ? n.length > 3 && (l = function(r, i, a) {
    return n.call(this, r, i, a, e);
  }) : l = function(r, i, a) {
    return n.call(this, r, Se(i), a, e);
  }), o[t](l, ...s);
}
function xs(e, t, n) {
  const s = se(e);
  Ie(s, "iterate", bn);
  const o = s[t](...n);
  return (o === -1 || o === !1) && no(n[0]) ? (n[0] = se(n[0]), s[t](...n)) : o;
}
function un(e, t, n = []) {
  It(), Js();
  const s = se(e)[t].apply(e, n);
  return Qs(), Tt(), s;
}
const Vr = /* @__PURE__ */ Ks("__proto__,__v_isRef,__isVue"), Tl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Rt)
);
function qr(e) {
  Rt(e) || (e = String(e));
  const t = se(this);
  return Ie(t, "has", e), t.hasOwnProperty(e);
}
class $l {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const o = this._isReadonly, l = this._isShallow;
    if (n === "__v_isReactive")
      return !o;
    if (n === "__v_isReadonly")
      return o;
    if (n === "__v_isShallow")
      return l;
    if (n === "__v_raw")
      return s === (o ? l ? Yr : Fl : l ? Rl : Ol).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const r = Y(t);
    if (!o) {
      let a;
      if (r && (a = Pr[n]))
        return a;
      if (n === "hasOwnProperty")
        return qr;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Fe(t) ? t : s
    );
    if ((Rt(n) ? Tl.has(n) : Vr(n)) || (o || Ie(t, "get", n), l))
      return i;
    if (Fe(i)) {
      const a = r && Xs(n) ? i : i.value;
      return o && ye(a) ? Rs(a) : a;
    }
    return ye(i) ? o ? Rs(i) : Ll(i) : i;
  }
}
class Al extends $l {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let l = t[n];
    if (!this._isShallow) {
      const a = $t(l);
      if (!Je(s) && !$t(s) && (l = se(l), s = se(s)), !Y(t) && Fe(l) && !Fe(s))
        return a || (l.value = s), !0;
    }
    const r = Y(t) && Xs(n) ? Number(n) < t.length : ie(t, n), i = Reflect.set(
      t,
      n,
      s,
      Fe(t) ? t : o
    );
    return t === se(o) && (r ? Mt(s, l) && gt(t, "set", n, s) : gt(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = ie(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && gt(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Rt(n) || !Tl.has(n)) && Ie(t, "has", n), s;
  }
  ownKeys(t) {
    return Ie(
      t,
      "iterate",
      Y(t) ? "length" : Kt
    ), Reflect.ownKeys(t);
  }
}
class Hr extends $l {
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
const Ur = /* @__PURE__ */ new Al(), Kr = /* @__PURE__ */ new Hr(), Wr = /* @__PURE__ */ new Al(!0);
const Os = (e) => e, Rn = (e) => Reflect.getPrototypeOf(e);
function Xr(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, l = se(o), r = Zt(l), i = e === "entries" || e === Symbol.iterator && r, a = e === "keys" && r, h = o[e](...s), f = n ? Os : t ? Wn : Se;
    return !t && Ie(
      l,
      "iterate",
      a ? As : Kt
    ), {
      // iterator protocol
      next() {
        const { value: m, done: C } = h.next();
        return C ? { value: m, done: C } : {
          value: i ? [f(m[0]), f(m[1])] : f(m),
          done: C
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Fn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function zr(e, t) {
  const n = {
    get(o) {
      const l = this.__v_raw, r = se(l), i = se(o);
      e || (Mt(o, i) && Ie(r, "get", o), Ie(r, "get", i));
      const { has: a } = Rn(r), h = t ? Os : e ? Wn : Se;
      if (a.call(r, o))
        return h(l.get(o));
      if (a.call(r, i))
        return h(l.get(i));
      l !== r && l.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && Ie(se(o), "iterate", Kt), o.size;
    },
    has(o) {
      const l = this.__v_raw, r = se(l), i = se(o);
      return e || (Mt(o, i) && Ie(r, "has", o), Ie(r, "has", i)), o === i ? l.has(o) : l.has(o) || l.has(i);
    },
    forEach(o, l) {
      const r = this, i = r.__v_raw, a = se(i), h = t ? Os : e ? Wn : Se;
      return !e && Ie(a, "iterate", Kt), i.forEach((f, m) => o.call(l, h(f), h(m), r));
    }
  };
  return ct(
    n,
    e ? {
      add: Fn("add"),
      set: Fn("set"),
      delete: Fn("delete"),
      clear: Fn("clear")
    } : {
      add(o) {
        !t && !Je(o) && !$t(o) && (o = se(o));
        const l = se(this);
        return Rn(l).has.call(l, o) || (l.add(o), gt(l, "add", o, o)), this;
      },
      set(o, l) {
        !t && !Je(l) && !$t(l) && (l = se(l));
        const r = se(this), { has: i, get: a } = Rn(r);
        let h = i.call(r, o);
        h || (o = se(o), h = i.call(r, o));
        const f = a.call(r, o);
        return r.set(o, l), h ? Mt(l, f) && gt(r, "set", o, l) : gt(r, "add", o, l), this;
      },
      delete(o) {
        const l = se(this), { has: r, get: i } = Rn(l);
        let a = r.call(l, o);
        a || (o = se(o), a = r.call(l, o)), i && i.call(l, o);
        const h = l.delete(o);
        return a && gt(l, "delete", o, void 0), h;
      },
      clear() {
        const o = se(this), l = o.size !== 0, r = o.clear();
        return l && gt(
          o,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((o) => {
    n[o] = Xr(o, e, t);
  }), n;
}
function eo(e, t) {
  const n = zr(e, t);
  return (s, o, l) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    ie(n, o) && o in s ? n : s,
    o,
    l
  );
}
const Gr = {
  get: /* @__PURE__ */ eo(!1, !1)
}, Jr = {
  get: /* @__PURE__ */ eo(!1, !0)
}, Qr = {
  get: /* @__PURE__ */ eo(!0, !1)
};
const Ol = /* @__PURE__ */ new WeakMap(), Rl = /* @__PURE__ */ new WeakMap(), Fl = /* @__PURE__ */ new WeakMap(), Yr = /* @__PURE__ */ new WeakMap();
function Zr(e) {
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
function ei(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Zr(Mr(e));
}
function Ll(e) {
  return $t(e) ? e : to(
    e,
    !1,
    Ur,
    Gr,
    Ol
  );
}
function ti(e) {
  return to(
    e,
    !1,
    Wr,
    Jr,
    Rl
  );
}
function Rs(e) {
  return to(
    e,
    !0,
    Kr,
    Qr,
    Fl
  );
}
function to(e, t, n, s, o) {
  if (!ye(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const l = ei(e);
  if (l === 0)
    return e;
  const r = o.get(e);
  if (r)
    return r;
  const i = new Proxy(
    e,
    l === 2 ? s : n
  );
  return o.set(e, i), i;
}
function en(e) {
  return $t(e) ? en(e.__v_raw) : !!(e && e.__v_isReactive);
}
function $t(e) {
  return !!(e && e.__v_isReadonly);
}
function Je(e) {
  return !!(e && e.__v_isShallow);
}
function no(e) {
  return e ? !!e.__v_raw : !1;
}
function se(e) {
  const t = e && e.__v_raw;
  return t ? se(t) : e;
}
function ni(e) {
  return !ie(e, "__v_skip") && Object.isExtensible(e) && vl(e, "__v_skip", !0), e;
}
const Se = (e) => ye(e) ? Ll(e) : e, Wn = (e) => ye(e) ? Rs(e) : e;
function Fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function X(e) {
  return si(e, !1);
}
function si(e, t) {
  return Fe(e) ? e : new oi(e, t);
}
class oi {
  constructor(t, n) {
    this.dep = new Zs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : se(t), this._value = n ? t : Se(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Je(t) || $t(t);
    t = s ? t : se(t), Mt(t, n) && (this._rawValue = t, this._value = s ? t : Se(t), this.dep.trigger());
  }
}
function li(e) {
  return Fe(e) ? e.value : e;
}
const ri = {
  get: (e, t, n) => t === "__v_raw" ? e : li(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Fe(o) && !Fe(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Nl(e) {
  return en(e) ? e : new Proxy(e, ri);
}
class ii {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Zs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = _n - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ce !== this)
      return Sl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ml(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function ai(e, t, n = !1) {
  let s, o;
  return ae(e) ? s = e : (s = e.get, o = e.set), new ii(s, o, n);
}
const Ln = {}, Xn = /* @__PURE__ */ new WeakMap();
let qt;
function ui(e, t = !1, n = qt) {
  if (n) {
    let s = Xn.get(n);
    s || Xn.set(n, s = []), s.push(e);
  }
}
function ci(e, t, n = de) {
  const { immediate: s, deep: o, once: l, scheduler: r, augmentJob: i, call: a } = n, h = (L) => o ? L : Je(L) || o === !1 || o === 0 ? vt(L, 1) : vt(L);
  let f, m, C, M, N = !1, V = !1;
  if (Fe(e) ? (m = () => e.value, N = Je(e)) : en(e) ? (m = () => h(e), N = !0) : Y(e) ? (V = !0, N = e.some((L) => en(L) || Je(L)), m = () => e.map((L) => {
    if (Fe(L))
      return L.value;
    if (en(L))
      return h(L);
    if (ae(L))
      return a ? a(L, 2) : L();
  })) : ae(e) ? t ? m = a ? () => a(e, 2) : e : m = () => {
    if (C) {
      It();
      try {
        C();
      } finally {
        Tt();
      }
    }
    const L = qt;
    qt = f;
    try {
      return a ? a(e, 3, [M]) : e(M);
    } finally {
      qt = L;
    }
  } : m = Ut, t && o) {
    const L = m, H = o === !0 ? 1 / 0 : o;
    m = () => vt(L(), H);
  }
  const K = Nr(), P = () => {
    f.stop(), K && K.active && fl(K.effects, f);
  };
  if (l && t) {
    const L = t;
    t = (...H) => {
      L(...H), P();
    };
  }
  let z = V ? new Array(e.length).fill(Ln) : Ln;
  const F = (L) => {
    if (!(!(f.flags & 1) || !f.dirty && !L))
      if (t) {
        const H = f.run();
        if (o || N || (V ? H.some((W, te) => Mt(W, z[te])) : Mt(H, z))) {
          C && C();
          const W = qt;
          qt = f;
          try {
            const te = [
              H,
              // pass undefined as the old value when it's changed for the first time
              z === Ln ? void 0 : V && z[0] === Ln ? [] : z,
              M
            ];
            z = H, a ? a(t, 3, te) : (
              // @ts-expect-error
              t(...te)
            );
          } finally {
            qt = W;
          }
        }
      } else
        f.run();
  };
  return i && i(F), f = new wl(m), f.scheduler = r ? () => r(F, !1) : F, M = (L) => ui(L, !1, f), C = f.onStop = () => {
    const L = Xn.get(f);
    if (L) {
      if (a)
        a(L, 4);
      else
        for (const H of L) H();
      Xn.delete(f);
    }
  }, t ? s ? F(!0) : z = f.run() : r ? r(F.bind(null, !0), !0) : f.run(), P.pause = f.pause.bind(f), P.resume = f.resume.bind(f), P.stop = P, P;
}
function vt(e, t = 1 / 0, n) {
  if (t <= 0 || !ye(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Fe(e))
    vt(e.value, t, n);
  else if (Y(e))
    for (let s = 0; s < e.length; s++)
      vt(e[s], t, n);
  else if (dl(e) || Zt(e))
    e.forEach((s) => {
      vt(s, t, n);
    });
  else if (ml(e)) {
    for (const s in e)
      vt(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && vt(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function En(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    rs(o, t, n);
  }
}
function _t(e, t, n, s) {
  if (ae(e)) {
    const o = En(e, t, n, s);
    return o && hl(o) && o.catch((l) => {
      rs(l, t, n);
    }), o;
  }
  if (Y(e)) {
    const o = [];
    for (let l = 0; l < e.length; l++)
      o.push(_t(e[l], t, n, s));
    return o;
  }
}
function rs(e, t, n, s = !0) {
  const o = t ? t.vnode : null, { errorHandler: l, throwUnhandledErrorInProduction: r } = t && t.appContext.config || de;
  if (t) {
    let i = t.parent;
    const a = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const f = i.ec;
      if (f) {
        for (let m = 0; m < f.length; m++)
          if (f[m](e, a, h) === !1)
            return;
      }
      i = i.parent;
    }
    if (l) {
      It(), En(l, null, 10, [
        e,
        a,
        h
      ]), Tt();
      return;
    }
  }
  fi(e, n, o, s, r);
}
function fi(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Re = [];
let it = -1;
const tn = [];
let Ct = null, Jt = 0;
const Dl = /* @__PURE__ */ Promise.resolve();
let zn = null;
function Ht(e) {
  const t = zn || Dl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function di(e) {
  let t = it + 1, n = Re.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Re[s], l = wn(o);
    l < e || l === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function so(e) {
  if (!(e.flags & 1)) {
    const t = wn(e), n = Re[Re.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= wn(n) ? Re.push(e) : Re.splice(di(t), 0, e), e.flags |= 1, Bl();
  }
}
function Bl() {
  zn || (zn = Dl.then(jl));
}
function hi(e) {
  Y(e) ? tn.push(...e) : Ct && e.id === -1 ? Ct.splice(Jt + 1, 0, e) : e.flags & 1 || (tn.push(e), e.flags |= 1), Bl();
}
function $o(e, t, n = it + 1) {
  for (; n < Re.length; n++) {
    const s = Re[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Re.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Pl(e) {
  if (tn.length) {
    const t = [...new Set(tn)].sort(
      (n, s) => wn(n) - wn(s)
    );
    if (tn.length = 0, Ct) {
      Ct.push(...t);
      return;
    }
    for (Ct = t, Jt = 0; Jt < Ct.length; Jt++) {
      const n = Ct[Jt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Ct = null, Jt = 0;
  }
}
const wn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function jl(e) {
  try {
    for (it = 0; it < Re.length; it++) {
      const t = Re[it];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), En(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; it < Re.length; it++) {
      const t = Re[it];
      t && (t.flags &= -2);
    }
    it = -1, Re.length = 0, Pl(), zn = null, (Re.length || tn.length) && jl();
  }
}
let Ge = null, Vl = null;
function Gn(e) {
  const t = Ge;
  return Ge = e, Vl = e && e.type.__scopeId || null, t;
}
function pi(e, t = Ge, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && No(-1);
    const l = Gn(t);
    let r;
    try {
      r = e(...o);
    } finally {
      Gn(l), s._d && No(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Nn(e, t) {
  if (Ge === null)
    return e;
  const n = us(Ge), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [l, r, i, a = de] = t[o];
    l && (ae(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && vt(r), s.push({
      dir: l,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: i,
      modifiers: a
    }));
  }
  return e;
}
function Pt(e, t, n, s) {
  const o = e.dirs, l = t && t.dirs;
  for (let r = 0; r < o.length; r++) {
    const i = o[r];
    l && (i.oldValue = l[r].value);
    let a = i.dir[s];
    a && (It(), _t(a, n, 8, [
      e.el,
      i,
      e,
      t
    ]), Tt());
  }
}
const mi = Symbol("_vte"), gi = (e) => e.__isTeleport, vi = Symbol("_leaveCb");
function oo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, oo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function yi(e, t) {
  return ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ct({ name: e.name }, t, { setup: e })
  ) : e;
}
function _i(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Jn = /* @__PURE__ */ new WeakMap();
function mn(e, t, n, s, o = !1) {
  if (Y(e)) {
    e.forEach(
      (N, V) => mn(
        N,
        t && (Y(t) ? t[V] : t),
        n,
        s,
        o
      )
    );
    return;
  }
  if (gn(s) && !o) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && mn(e, t, n, s.component.subTree);
    return;
  }
  const l = s.shapeFlag & 4 ? us(s.component) : s.el, r = o ? null : l, { i, r: a } = e, h = t && t.r, f = i.refs === de ? i.refs = {} : i.refs, m = i.setupState, C = se(m), M = m === de ? cl : (N) => ie(C, N);
  if (h != null && h !== a) {
    if (Ao(t), we(h))
      f[h] = null, M(h) && (m[h] = null);
    else if (Fe(h)) {
      h.value = null;
      const N = t;
      N.k && (f[N.k] = null);
    }
  }
  if (ae(a))
    En(a, i, 12, [r, f]);
  else {
    const N = we(a), V = Fe(a);
    if (N || V) {
      const K = () => {
        if (e.f) {
          const P = N ? M(a) ? m[a] : f[a] : a.value;
          if (o)
            Y(P) && fl(P, l);
          else if (Y(P))
            P.includes(l) || P.push(l);
          else if (N)
            f[a] = [l], M(a) && (m[a] = f[a]);
          else {
            const z = [l];
            a.value = z, e.k && (f[e.k] = z);
          }
        } else N ? (f[a] = r, M(a) && (m[a] = r)) : V && (a.value = r, e.k && (f[e.k] = r));
      };
      if (r) {
        const P = () => {
          K(), Jn.delete(e);
        };
        P.id = -1, Jn.set(e, P), qe(P, n);
      } else
        Ao(e), K();
    }
  }
}
function Ao(e) {
  const t = Jn.get(e);
  t && (t.flags |= 8, Jn.delete(e));
}
os().requestIdleCallback;
os().cancelIdleCallback;
const gn = (e) => !!e.type.__asyncLoader, bi = (e) => e.type.__isKeepAlive;
function wi(e, t, n = Ot, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...r) => {
      It();
      const i = ao(n), a = _t(t, n, e, r);
      return i(), Tt(), a;
    });
    return s ? o.unshift(l) : o.push(l), l;
  }
}
const ql = (e) => (t, n = Ot) => {
  (!Sn || e === "sp") && wi(e, (...s) => t(...s), n);
}, xi = ql("m"), Si = ql("um"), Ci = Symbol.for("v-ndc");
function me(e, t, n, s) {
  let o;
  const l = n, r = Y(e);
  if (r || we(e)) {
    const i = r && en(e);
    let a = !1, h = !1;
    i && (a = !Je(e), h = $t(e), e = ls(e)), o = new Array(e.length);
    for (let f = 0, m = e.length; f < m; f++)
      o[f] = t(
        a ? h ? Wn(Se(e[f])) : Se(e[f]) : e[f],
        f,
        void 0,
        l
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let i = 0; i < e; i++)
      o[i] = t(i + 1, i, void 0, l);
  } else if (ye(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (i, a) => t(i, a, void 0, l)
      );
    else {
      const i = Object.keys(e);
      o = new Array(i.length);
      for (let a = 0, h = i.length; a < h; a++) {
        const f = i[a];
        o[a] = t(e[f], f, a, l);
      }
    }
  else
    o = [];
  return o;
}
const Fs = (e) => e ? sr(e) ? us(e) : Fs(e.parent) : null, vn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ct(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Fs(e.parent),
    $root: (e) => Fs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      so(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ht.bind(e.proxy)),
    $watch: (e) => Ut
  })
), Ss = (e, t) => e !== de && !e.__isScriptSetup && ie(e, t), ki = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: l, accessCache: r, type: i, appContext: a } = e;
    let h;
    if (t[0] !== "$") {
      const M = r[t];
      if (M !== void 0)
        switch (M) {
          case 1:
            return s[t];
          case 2:
            return o[t];
          case 4:
            return n[t];
          case 3:
            return l[t];
        }
      else {
        if (Ss(s, t))
          return r[t] = 1, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (h = e.propsOptions[0]) && ie(h, t)
        )
          return r[t] = 3, l[t];
        if (n !== de && ie(n, t))
          return r[t] = 4, n[t];
        r[t] = 0;
      }
    }
    const f = vn[t];
    let m, C;
    if (f)
      return t === "$attrs" && Ie(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (m = i.__cssModules) && (m = m[t])
    )
      return m;
    if (n !== de && ie(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      C = a.config.globalProperties, ie(C, t)
    )
      return C[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: l } = e;
    return Ss(o, t) ? (o[t] = n, !0) : ie(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: l, type: r }
  }, i) {
    let a, h;
    return !!(n[i] || Ss(t, i) || (a = l[0]) && ie(a, i) || ie(s, i) || ie(vn, i) || ie(o.config.globalProperties, i) || (h = r.__cssModules) && h[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ie(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Hl() {
  return {
    app: null,
    config: {
      isNativeTag: cl,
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
let Mi = 0;
function Ei(e, t) {
  return function(s, o = null) {
    ae(s) || (s = ct({}, s)), o != null && !ye(o) && (o = null);
    const l = Hl(), r = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const h = l.app = {
      _uid: Mi++,
      _component: s,
      _props: o,
      _container: null,
      _context: l,
      _instance: null,
      version: fa,
      get config() {
        return l.config;
      },
      set config(f) {
      },
      use(f, ...m) {
        return r.has(f) || (f && ae(f.install) ? (r.add(f), f.install(h, ...m)) : ae(f) && (r.add(f), f(h, ...m))), h;
      },
      mixin(f) {
        return h;
      },
      component(f, m) {
        return m ? (l.components[f] = m, h) : l.components[f];
      },
      directive(f, m) {
        return m ? (l.directives[f] = m, h) : l.directives[f];
      },
      mount(f, m, C) {
        if (!a) {
          const M = h._ceVNode || ut(s, o);
          return M.appContext = l, C === !0 ? C = "svg" : C === !1 && (C = void 0), e(M, f, C), a = !0, h._container = f, f.__vue_app__ = h, us(M.component);
        }
      },
      onUnmount(f) {
        i.push(f);
      },
      unmount() {
        a && (_t(
          i,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(f, m) {
        return l.provides[f] = m, h;
      },
      runWithContext(f) {
        const m = nn;
        nn = h;
        try {
          return f();
        } finally {
          nn = m;
        }
      }
    };
    return h;
  };
}
let nn = null;
function Ii(e, t, n = !1) {
  const s = la();
  if (s || nn) {
    let o = nn ? nn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && ae(t) ? t.call(s && s.proxy) : t;
  }
}
const Ul = {}, Kl = () => Object.create(Ul), Wl = (e) => Object.getPrototypeOf(e) === Ul;
function Ti(e, t, n, s = !1) {
  const o = {}, l = Kl();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Xl(e, t, o, l);
  for (const r in e.propsOptions[0])
    r in o || (o[r] = void 0);
  n ? e.props = s ? o : ti(o) : e.type.props ? e.props = o : e.props = l, e.attrs = l;
}
function $i(e, t, n, s) {
  const {
    props: o,
    attrs: l,
    vnode: { patchFlag: r }
  } = e, i = se(o), [a] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const f = e.vnode.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        let C = f[m];
        if (is(e.emitsOptions, C))
          continue;
        const M = t[C];
        if (a)
          if (ie(l, C))
            M !== l[C] && (l[C] = M, h = !0);
          else {
            const N = Et(C);
            o[N] = Ls(
              a,
              i,
              N,
              M,
              e,
              !1
            );
          }
        else
          M !== l[C] && (l[C] = M, h = !0);
      }
    }
  } else {
    Xl(e, t, o, l) && (h = !0);
    let f;
    for (const m in i)
      (!t || // for camelCase
      !ie(t, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ft(m)) === m || !ie(t, f))) && (a ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[f] !== void 0) && (o[m] = Ls(
        a,
        i,
        m,
        void 0,
        e,
        !0
      )) : delete o[m]);
    if (l !== i)
      for (const m in l)
        (!t || !ie(t, m)) && (delete l[m], h = !0);
  }
  h && gt(e.attrs, "set", "");
}
function Xl(e, t, n, s) {
  const [o, l] = e.propsOptions;
  let r = !1, i;
  if (t)
    for (let a in t) {
      if (dn(a))
        continue;
      const h = t[a];
      let f;
      o && ie(o, f = Et(a)) ? !l || !l.includes(f) ? n[f] = h : (i || (i = {}))[f] = h : is(e.emitsOptions, a) || (!(a in s) || h !== s[a]) && (s[a] = h, r = !0);
    }
  if (l) {
    const a = se(n), h = i || de;
    for (let f = 0; f < l.length; f++) {
      const m = l[f];
      n[m] = Ls(
        o,
        a,
        m,
        h[m],
        e,
        !ie(h, m)
      );
    }
  }
  return r;
}
function Ls(e, t, n, s, o, l) {
  const r = e[n];
  if (r != null) {
    const i = ie(r, "default");
    if (i && s === void 0) {
      const a = r.default;
      if (r.type !== Function && !r.skipFactory && ae(a)) {
        const { propsDefaults: h } = o;
        if (n in h)
          s = h[n];
        else {
          const f = ao(o);
          s = h[n] = a.call(
            null,
            t
          ), f();
        }
      } else
        s = a;
      o.ce && o.ce._setProp(n, s);
    }
    r[
      0
      /* shouldCast */
    ] && (l && !i ? s = !1 : r[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Ft(n)) && (s = !0));
  }
  return s;
}
function Ai(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const l = e.props, r = {}, i = [];
  if (!l)
    return ye(e) && s.set(e, Yt), Yt;
  if (Y(l))
    for (let h = 0; h < l.length; h++) {
      const f = Et(l[h]);
      Oo(f) && (r[f] = de);
    }
  else if (l)
    for (const h in l) {
      const f = Et(h);
      if (Oo(f)) {
        const m = l[h], C = r[f] = Y(m) || ae(m) ? { type: m } : ct({}, m), M = C.type;
        let N = !1, V = !0;
        if (Y(M))
          for (let K = 0; K < M.length; ++K) {
            const P = M[K], z = ae(P) && P.name;
            if (z === "Boolean") {
              N = !0;
              break;
            } else z === "String" && (V = !1);
          }
        else
          N = ae(M) && M.name === "Boolean";
        C[
          0
          /* shouldCast */
        ] = N, C[
          1
          /* shouldCastTrue */
        ] = V, (N || ie(C, "default")) && i.push(f);
      }
    }
  const a = [r, i];
  return ye(e) && s.set(e, a), a;
}
function Oo(e) {
  return e[0] !== "$" && !dn(e);
}
const lo = (e) => e === "_" || e === "_ctx" || e === "$stable", ro = (e) => Y(e) ? e.map(at) : [at(e)], Oi = (e, t, n) => {
  if (t._n)
    return t;
  const s = pi((...o) => ro(t(...o)), n);
  return s._c = !1, s;
}, zl = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (lo(o)) continue;
    const l = e[o];
    if (ae(l))
      t[o] = Oi(o, l, s);
    else if (l != null) {
      const r = ro(l);
      t[o] = () => r;
    }
  }
}, Gl = (e, t) => {
  const n = ro(t);
  e.slots.default = () => n;
}, Jl = (e, t, n) => {
  for (const s in t)
    (n || !lo(s)) && (e[s] = t[s]);
}, Ri = (e, t, n) => {
  const s = e.slots = Kl();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Jl(s, t, n), n && vl(s, "_", o, !0)) : zl(t, s);
  } else t && Gl(e, t);
}, Fi = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let l = !0, r = de;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? l = !1 : Jl(o, t, n) : (l = !t.$stable, zl(t, o)), r = t;
  } else t && (Gl(e, t), r = { default: 1 });
  if (l)
    for (const i in o)
      !lo(i) && r[i] == null && delete o[i];
}, qe = Ji;
function Li(e) {
  return Ni(e);
}
function Ni(e, t) {
  const n = os();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: o,
    patchProp: l,
    createElement: r,
    createText: i,
    createComment: a,
    setText: h,
    setElementText: f,
    parentNode: m,
    nextSibling: C,
    setScopeId: M = Ut,
    insertStaticContent: N
  } = e, V = (u, d, y, x = null, w = null, S = null, O = void 0, I = null, A = !!d.dynamicChildren) => {
    if (u === d)
      return;
    u && !cn(u, d) && (x = Ze(u), Pe(u, w, S, !0), u = null), d.patchFlag === -2 && (A = !1, d.dynamicChildren = null);
    const { type: b, ref: q, shapeFlag: R } = d;
    switch (b) {
      case as:
        K(u, d, y, x);
        break;
      case At:
        P(u, d, y, x);
        break;
      case Vn:
        u == null && z(d, y, x, O);
        break;
      case J:
        tt(
          u,
          d,
          y,
          x,
          w,
          S,
          O,
          I,
          A
        );
        break;
      default:
        R & 1 ? H(
          u,
          d,
          y,
          x,
          w,
          S,
          O,
          I,
          A
        ) : R & 6 ? _e(
          u,
          d,
          y,
          x,
          w,
          S,
          O,
          I,
          A
        ) : (R & 64 || R & 128) && b.process(
          u,
          d,
          y,
          x,
          w,
          S,
          O,
          I,
          A,
          ot
        );
    }
    q != null && w ? mn(q, u && u.ref, S, d || u, !d) : q == null && u && u.ref != null && mn(u.ref, null, S, u, !0);
  }, K = (u, d, y, x) => {
    if (u == null)
      s(
        d.el = i(d.children),
        y,
        x
      );
    else {
      const w = d.el = u.el;
      d.children !== u.children && h(w, d.children);
    }
  }, P = (u, d, y, x) => {
    u == null ? s(
      d.el = a(d.children || ""),
      y,
      x
    ) : d.el = u.el;
  }, z = (u, d, y, x) => {
    [u.el, u.anchor] = N(
      u.children,
      d,
      y,
      x,
      u.el,
      u.anchor
    );
  }, F = ({ el: u, anchor: d }, y, x) => {
    let w;
    for (; u && u !== d; )
      w = C(u), s(u, y, x), u = w;
    s(d, y, x);
  }, L = ({ el: u, anchor: d }) => {
    let y;
    for (; u && u !== d; )
      y = C(u), o(u), u = y;
    o(d);
  }, H = (u, d, y, x, w, S, O, I, A) => {
    if (d.type === "svg" ? O = "svg" : d.type === "math" && (O = "mathml"), u == null)
      W(
        d,
        y,
        x,
        w,
        S,
        O,
        I,
        A
      );
    else {
      const b = u.el && u.el._isVueCE ? u.el : null;
      try {
        b && b._beginPatch(), Ue(
          u,
          d,
          w,
          S,
          O,
          I,
          A
        );
      } finally {
        b && b._endPatch();
      }
    }
  }, W = (u, d, y, x, w, S, O, I) => {
    let A, b;
    const { props: q, shapeFlag: R, transition: j, dirs: U } = u;
    if (A = u.el = r(
      u.type,
      S,
      q && q.is,
      q
    ), R & 8 ? f(A, u.children) : R & 16 && ge(
      u.children,
      A,
      null,
      x,
      w,
      Cs(u, S),
      O,
      I
    ), U && Pt(u, null, x, "created"), te(A, u, u.scopeId, O, x), q) {
      for (const le in q)
        le !== "value" && !dn(le) && l(A, le, null, q[le], S, x);
      "value" in q && l(A, "value", null, q.value, S), (b = q.onVnodeBeforeMount) && rt(b, x, u);
    }
    U && Pt(u, null, x, "beforeMount");
    const G = Di(w, j);
    G && j.beforeEnter(A), s(A, d, y), ((b = q && q.onVnodeMounted) || G || U) && qe(() => {
      b && rt(b, x, u), G && j.enter(A), U && Pt(u, null, x, "mounted");
    }, w);
  }, te = (u, d, y, x, w) => {
    if (y && M(u, y), x)
      for (let S = 0; S < x.length; S++)
        M(u, x[S]);
    if (w) {
      let S = w.subTree;
      if (d === S || Zl(S.type) && (S.ssContent === d || S.ssFallback === d)) {
        const O = w.vnode;
        te(
          u,
          O,
          O.scopeId,
          O.slotScopeIds,
          w.parent
        );
      }
    }
  }, ge = (u, d, y, x, w, S, O, I, A = 0) => {
    for (let b = A; b < u.length; b++) {
      const q = u[b] = I ? kt(u[b]) : at(u[b]);
      V(
        null,
        q,
        d,
        y,
        x,
        w,
        S,
        O,
        I
      );
    }
  }, Ue = (u, d, y, x, w, S, O) => {
    const I = d.el = u.el;
    let { patchFlag: A, dynamicChildren: b, dirs: q } = d;
    A |= u.patchFlag & 16;
    const R = u.props || de, j = d.props || de;
    let U;
    if (y && jt(y, !1), (U = j.onVnodeBeforeUpdate) && rt(U, y, d, u), q && Pt(d, u, y, "beforeUpdate"), y && jt(y, !0), (R.innerHTML && j.innerHTML == null || R.textContent && j.textContent == null) && f(I, ""), b ? Ce(
      u.dynamicChildren,
      b,
      I,
      y,
      x,
      Cs(d, w),
      S
    ) : O || nt(
      u,
      d,
      I,
      null,
      y,
      x,
      Cs(d, w),
      S,
      !1
    ), A > 0) {
      if (A & 16)
        Qe(I, R, j, y, w);
      else if (A & 2 && R.class !== j.class && l(I, "class", null, j.class, w), A & 4 && l(I, "style", R.style, j.style, w), A & 8) {
        const G = d.dynamicProps;
        for (let le = 0; le < G.length; le++) {
          const ee = G[le], ve = R[ee], ke = j[ee];
          (ke !== ve || ee === "value") && l(I, ee, ve, ke, w, y);
        }
      }
      A & 1 && u.children !== d.children && f(I, d.children);
    } else !O && b == null && Qe(I, R, j, y, w);
    ((U = j.onVnodeUpdated) || q) && qe(() => {
      U && rt(U, y, d, u), q && Pt(d, u, y, "updated");
    }, x);
  }, Ce = (u, d, y, x, w, S, O) => {
    for (let I = 0; I < d.length; I++) {
      const A = u[I], b = d[I], q = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        A.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (A.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !cn(A, b) || // - In the case of a component, it could contain anything.
        A.shapeFlag & 198) ? m(A.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      V(
        A,
        b,
        q,
        null,
        x,
        w,
        S,
        O,
        !0
      );
    }
  }, Qe = (u, d, y, x, w) => {
    if (d !== y) {
      if (d !== de)
        for (const S in d)
          !dn(S) && !(S in y) && l(
            u,
            S,
            d[S],
            null,
            w,
            x
          );
      for (const S in y) {
        if (dn(S)) continue;
        const O = y[S], I = d[S];
        O !== I && S !== "value" && l(u, S, I, O, w, x);
      }
      "value" in y && l(u, "value", d.value, y.value, w);
    }
  }, tt = (u, d, y, x, w, S, O, I, A) => {
    const b = d.el = u ? u.el : i(""), q = d.anchor = u ? u.anchor : i("");
    let { patchFlag: R, dynamicChildren: j, slotScopeIds: U } = d;
    U && (I = I ? I.concat(U) : U), u == null ? (s(b, y, x), s(q, y, x), ge(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      y,
      q,
      w,
      S,
      O,
      I,
      A
    )) : R > 0 && R & 64 && j && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren ? (Ce(
      u.dynamicChildren,
      j,
      y,
      w,
      S,
      O,
      I
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || w && d === w.subTree) && Ql(
      u,
      d,
      !0
      /* shallow */
    )) : nt(
      u,
      d,
      y,
      q,
      w,
      S,
      O,
      I,
      A
    );
  }, _e = (u, d, y, x, w, S, O, I, A) => {
    d.slotScopeIds = I, u == null ? d.shapeFlag & 512 ? w.ctx.activate(
      d,
      y,
      x,
      O,
      A
    ) : Te(
      d,
      y,
      x,
      w,
      S,
      O,
      A
    ) : Lt(u, d, A);
  }, Te = (u, d, y, x, w, S, O) => {
    const I = u.component = oa(
      u,
      x,
      w
    );
    if (bi(u) && (I.ctx.renderer = ot), ra(I, !1, O), I.asyncDep) {
      if (w && w.registerDep(I, Ke, O), !u.el) {
        const A = I.subTree = ut(At);
        P(null, A, d, y), u.placeholder = A.el;
      }
    } else
      Ke(
        I,
        u,
        d,
        y,
        w,
        S,
        O
      );
  }, Lt = (u, d, y) => {
    const x = d.component = u.component;
    if (zi(u, d, y))
      if (x.asyncDep && !x.asyncResolved) {
        bt(x, d, y);
        return;
      } else
        x.next = d, x.update();
    else
      d.el = u.el, x.vnode = d;
  }, Ke = (u, d, y, x, w, S, O) => {
    const I = () => {
      if (u.isMounted) {
        let { next: R, bu: j, u: U, parent: G, vnode: le } = u;
        {
          const Xe = Yl(u);
          if (Xe) {
            R && (R.el = le.el, bt(u, R, O)), Xe.asyncDep.then(() => {
              u.isUnmounted || I();
            });
            return;
          }
        }
        let ee = R, ve;
        jt(u, !1), R ? (R.el = le.el, bt(u, R, O)) : R = le, j && jn(j), (ve = R.props && R.props.onVnodeBeforeUpdate) && rt(ve, G, R, le), jt(u, !0);
        const ke = Fo(u), Me = u.subTree;
        u.subTree = ke, V(
          Me,
          ke,
          // parent may have changed if it's in a teleport
          m(Me.el),
          // anchor may have changed if it's in a fragment
          Ze(Me),
          u,
          w,
          S
        ), R.el = ke.el, ee === null && Gi(u, ke.el), U && qe(U, w), (ve = R.props && R.props.onVnodeUpdated) && qe(
          () => rt(ve, G, R, le),
          w
        );
      } else {
        let R;
        const { el: j, props: U } = d, { bm: G, m: le, parent: ee, root: ve, type: ke } = u, Me = gn(d);
        jt(u, !1), G && jn(G), !Me && (R = U && U.onVnodeBeforeMount) && rt(R, ee, d), jt(u, !0);
        {
          ve.ce && // @ts-expect-error _def is private
          ve.ce._def.shadowRoot !== !1 && ve.ce._injectChildStyle(ke);
          const Xe = u.subTree = Fo(u);
          V(
            null,
            Xe,
            y,
            x,
            u,
            w,
            S
          ), d.el = Xe.el;
        }
        if (le && qe(le, w), !Me && (R = U && U.onVnodeMounted)) {
          const Xe = d;
          qe(
            () => rt(R, ee, Xe),
            w
          );
        }
        (d.shapeFlag & 256 || ee && gn(ee.vnode) && ee.vnode.shapeFlag & 256) && u.a && qe(u.a, w), u.isMounted = !0, d = y = x = null;
      }
    };
    u.scope.on();
    const A = u.effect = new wl(I);
    u.scope.off();
    const b = u.update = A.run.bind(A), q = u.job = A.runIfDirty.bind(A);
    q.i = u, q.id = u.uid, A.scheduler = () => so(q), jt(u, !0), b();
  }, bt = (u, d, y) => {
    d.component = u;
    const x = u.vnode.props;
    u.vnode = d, u.next = null, $i(u, d.props, x, y), Fi(u, d.children, y), It(), $o(u), Tt();
  }, nt = (u, d, y, x, w, S, O, I, A = !1) => {
    const b = u && u.children, q = u ? u.shapeFlag : 0, R = d.children, { patchFlag: j, shapeFlag: U } = d;
    if (j > 0) {
      if (j & 128) {
        wt(
          b,
          R,
          y,
          x,
          w,
          S,
          O,
          I,
          A
        );
        return;
      } else if (j & 256) {
        xe(
          b,
          R,
          y,
          x,
          w,
          S,
          O,
          I,
          A
        );
        return;
      }
    }
    U & 8 ? (q & 16 && Le(b, w, S), R !== b && f(y, R)) : q & 16 ? U & 16 ? wt(
      b,
      R,
      y,
      x,
      w,
      S,
      O,
      I,
      A
    ) : Le(b, w, S, !0) : (q & 8 && f(y, ""), U & 16 && ge(
      R,
      y,
      x,
      w,
      S,
      O,
      I,
      A
    ));
  }, xe = (u, d, y, x, w, S, O, I, A) => {
    u = u || Yt, d = d || Yt;
    const b = u.length, q = d.length, R = Math.min(b, q);
    let j;
    for (j = 0; j < R; j++) {
      const U = d[j] = A ? kt(d[j]) : at(d[j]);
      V(
        u[j],
        U,
        y,
        null,
        w,
        S,
        O,
        I,
        A
      );
    }
    b > q ? Le(
      u,
      w,
      S,
      !0,
      !1,
      R
    ) : ge(
      d,
      y,
      x,
      w,
      S,
      O,
      I,
      A,
      R
    );
  }, wt = (u, d, y, x, w, S, O, I, A) => {
    let b = 0;
    const q = d.length;
    let R = u.length - 1, j = q - 1;
    for (; b <= R && b <= j; ) {
      const U = u[b], G = d[b] = A ? kt(d[b]) : at(d[b]);
      if (cn(U, G))
        V(
          U,
          G,
          y,
          null,
          w,
          S,
          O,
          I,
          A
        );
      else
        break;
      b++;
    }
    for (; b <= R && b <= j; ) {
      const U = u[R], G = d[j] = A ? kt(d[j]) : at(d[j]);
      if (cn(U, G))
        V(
          U,
          G,
          y,
          null,
          w,
          S,
          O,
          I,
          A
        );
      else
        break;
      R--, j--;
    }
    if (b > R) {
      if (b <= j) {
        const U = j + 1, G = U < q ? d[U].el : x;
        for (; b <= j; )
          V(
            null,
            d[b] = A ? kt(d[b]) : at(d[b]),
            y,
            G,
            w,
            S,
            O,
            I,
            A
          ), b++;
      }
    } else if (b > j)
      for (; b <= R; )
        Pe(u[b], w, S, !0), b++;
    else {
      const U = b, G = b, le = /* @__PURE__ */ new Map();
      for (b = G; b <= j; b++) {
        const Ee = d[b] = A ? kt(d[b]) : at(d[b]);
        Ee.key != null && le.set(Ee.key, b);
      }
      let ee, ve = 0;
      const ke = j - G + 1;
      let Me = !1, Xe = 0;
      const Dt = new Array(ke);
      for (b = 0; b < ke; b++) Dt[b] = 0;
      for (b = U; b <= R; b++) {
        const Ee = u[b];
        if (ve >= ke) {
          Pe(Ee, w, S, !0);
          continue;
        }
        let je;
        if (Ee.key != null)
          je = le.get(Ee.key);
        else
          for (ee = G; ee <= j; ee++)
            if (Dt[ee - G] === 0 && cn(Ee, d[ee])) {
              je = ee;
              break;
            }
        je === void 0 ? Pe(Ee, w, S, !0) : (Dt[je - G] = b + 1, je >= Xe ? Xe = je : Me = !0, V(
          Ee,
          d[je],
          y,
          null,
          w,
          S,
          O,
          I,
          A
        ), ve++);
      }
      const ln = Me ? Bi(Dt) : Yt;
      for (ee = ln.length - 1, b = ke - 1; b >= 0; b--) {
        const Ee = G + b, je = d[Ee], ft = d[Ee + 1], Wt = Ee + 1 < q ? (
          // #13559, fallback to el placeholder for unresolved async component
          ft.el || ft.placeholder
        ) : x;
        Dt[b] === 0 ? V(
          null,
          je,
          y,
          Wt,
          w,
          S,
          O,
          I,
          A
        ) : Me && (ee < 0 || b !== ln[ee] ? Ye(je, y, Wt, 2) : ee--);
      }
    }
  }, Ye = (u, d, y, x, w = null) => {
    const { el: S, type: O, transition: I, children: A, shapeFlag: b } = u;
    if (b & 6) {
      Ye(u.component.subTree, d, y, x);
      return;
    }
    if (b & 128) {
      u.suspense.move(d, y, x);
      return;
    }
    if (b & 64) {
      O.move(u, d, y, ot);
      return;
    }
    if (O === J) {
      s(S, d, y);
      for (let R = 0; R < A.length; R++)
        Ye(A[R], d, y, x);
      s(u.anchor, d, y);
      return;
    }
    if (O === Vn) {
      F(u, d, y);
      return;
    }
    if (x !== 2 && b & 1 && I)
      if (x === 0)
        I.beforeEnter(S), s(S, d, y), qe(() => I.enter(S), w);
      else {
        const { leave: R, delayLeave: j, afterLeave: U } = I, G = () => {
          u.ctx.isUnmounted ? o(S) : s(S, d, y);
        }, le = () => {
          S._isLeaving && S[vi](
            !0
            /* cancelled */
          ), R(S, () => {
            G(), U && U();
          });
        };
        j ? j(S, G, le) : le();
      }
    else
      s(S, d, y);
  }, Pe = (u, d, y, x = !1, w = !1) => {
    const {
      type: S,
      props: O,
      ref: I,
      children: A,
      dynamicChildren: b,
      shapeFlag: q,
      patchFlag: R,
      dirs: j,
      cacheIndex: U
    } = u;
    if (R === -2 && (w = !1), I != null && (It(), mn(I, null, y, u, !0), Tt()), U != null && (d.renderCache[U] = void 0), q & 256) {
      d.ctx.deactivate(u);
      return;
    }
    const G = q & 1 && j, le = !gn(u);
    let ee;
    if (le && (ee = O && O.onVnodeBeforeUnmount) && rt(ee, d, u), q & 6)
      We(u.component, y, x);
    else {
      if (q & 128) {
        u.suspense.unmount(y, x);
        return;
      }
      G && Pt(u, null, d, "beforeUnmount"), q & 64 ? u.type.remove(
        u,
        d,
        y,
        ot,
        x
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (S !== J || R > 0 && R & 64) ? Le(
        b,
        d,
        y,
        !1,
        !0
      ) : (S === J && R & 384 || !w && q & 16) && Le(A, d, y), x && Nt(u);
    }
    (le && (ee = O && O.onVnodeUnmounted) || G) && qe(() => {
      ee && rt(ee, d, u), G && Pt(u, null, d, "unmounted");
    }, y);
  }, Nt = (u) => {
    const { type: d, el: y, anchor: x, transition: w } = u;
    if (d === J) {
      on(y, x);
      return;
    }
    if (d === Vn) {
      L(u);
      return;
    }
    const S = () => {
      o(y), w && !w.persisted && w.afterLeave && w.afterLeave();
    };
    if (u.shapeFlag & 1 && w && !w.persisted) {
      const { leave: O, delayLeave: I } = w, A = () => O(y, S);
      I ? I(u.el, S, A) : A();
    } else
      S();
  }, on = (u, d) => {
    let y;
    for (; u !== d; )
      y = C(u), o(u), u = y;
    o(d);
  }, We = (u, d, y) => {
    const { bum: x, scope: w, job: S, subTree: O, um: I, m: A, a: b } = u;
    Ro(A), Ro(b), x && jn(x), w.stop(), S && (S.flags |= 8, Pe(O, u, d, y)), I && qe(I, d), qe(() => {
      u.isUnmounted = !0;
    }, d);
  }, Le = (u, d, y, x = !1, w = !1, S = 0) => {
    for (let O = S; O < u.length; O++)
      Pe(u[O], d, y, x, w);
  }, Ze = (u) => {
    if (u.shapeFlag & 6)
      return Ze(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const d = C(u.anchor || u.el), y = d && d[mi];
    return y ? C(y) : d;
  };
  let st = !1;
  const Ne = (u, d, y) => {
    u == null ? d._vnode && Pe(d._vnode, null, null, !0) : V(
      d._vnode || null,
      u,
      d,
      null,
      null,
      null,
      y
    ), d._vnode = u, st || (st = !0, $o(), Pl(), st = !1);
  }, ot = {
    p: V,
    um: Pe,
    m: Ye,
    r: Nt,
    mt: Te,
    mc: ge,
    pc: nt,
    pbc: Ce,
    n: Ze,
    o: e
  };
  return {
    render: Ne,
    hydrate: void 0,
    createApp: Ei(Ne)
  };
}
function Cs({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function jt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Di(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ql(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (Y(s) && Y(o))
    for (let l = 0; l < s.length; l++) {
      const r = s[l];
      let i = o[l];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[l] = kt(o[l]), i.el = r.el), !n && i.patchFlag !== -2 && Ql(r, i)), i.type === as && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = r.el), i.type === At && !i.el && (i.el = r.el);
    }
}
function Bi(e) {
  const t = e.slice(), n = [0];
  let s, o, l, r, i;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const h = e[s];
    if (h !== 0) {
      if (o = n[n.length - 1], e[o] < h) {
        t[s] = o, n.push(s);
        continue;
      }
      for (l = 0, r = n.length - 1; l < r; )
        i = l + r >> 1, e[n[i]] < h ? l = i + 1 : r = i;
      h < e[n[l]] && (l > 0 && (t[s] = n[l - 1]), n[l] = s);
    }
  }
  for (l = n.length, r = n[l - 1]; l-- > 0; )
    n[l] = r, r = t[r];
  return n;
}
function Yl(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Yl(t);
}
function Ro(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Pi = Symbol.for("v-scx"), ji = () => Ii(Pi);
function Vi(e, t, n) {
  return qi(e, t, n);
}
function qi(e, t, n = de) {
  const { immediate: s, deep: o, flush: l, once: r } = n, i = ct({}, n), a = t && s || !t && l !== "post";
  let h;
  if (Sn) {
    if (l === "sync") {
      const M = ji();
      h = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!a) {
      const M = () => {
      };
      return M.stop = Ut, M.resume = Ut, M.pause = Ut, M;
    }
  }
  const f = Ot;
  i.call = (M, N, V) => _t(M, f, N, V);
  let m = !1;
  l === "post" ? i.scheduler = (M) => {
    qe(M, f && f.suspense);
  } : l !== "sync" && (m = !0, i.scheduler = (M, N) => {
    N ? M() : so(M);
  }), i.augmentJob = (M) => {
    t && (M.flags |= 4), m && (M.flags |= 2, f && (M.id = f.uid, M.i = f));
  };
  const C = ci(e, t, i);
  return Sn && (h ? h.push(C) : a && C()), C;
}
const Hi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Et(t)}Modifiers`] || e[`${Ft(t)}Modifiers`];
function Ui(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || de;
  let o = n;
  const l = t.startsWith("update:"), r = l && Hi(s, t.slice(7));
  r && (r.trim && (o = n.map((f) => we(f) ? f.trim() : f)), r.number && (o = n.map(zs)));
  let i, a = s[i = ys(t)] || // also try camelCase event handler (#2249)
  s[i = ys(Et(t))];
  !a && l && (a = s[i = ys(Ft(t))]), a && _t(
    a,
    e,
    6,
    o
  );
  const h = s[i + "Once"];
  if (h) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, _t(
      h,
      e,
      6,
      o
    );
  }
}
function Ki(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const l = e.emits;
  let r = {};
  return l ? (Y(l) ? l.forEach((i) => r[i] = null) : ct(r, l), ye(e) && s.set(e, r), r) : (ye(e) && s.set(e, null), null);
}
function is(e, t) {
  return !e || !ts(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ie(e, t[0].toLowerCase() + t.slice(1)) || ie(e, Ft(t)) || ie(e, t));
}
function Fo(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: o,
    propsOptions: [l],
    slots: r,
    attrs: i,
    emit: a,
    render: h,
    renderCache: f,
    props: m,
    data: C,
    setupState: M,
    ctx: N,
    inheritAttrs: V
  } = e, K = Gn(e);
  let P, z;
  try {
    if (n.shapeFlag & 4) {
      const L = o || s, H = L;
      P = at(
        h.call(
          H,
          L,
          f,
          m,
          M,
          C,
          N
        )
      ), z = i;
    } else {
      const L = t;
      P = at(
        L.length > 1 ? L(
          m,
          { attrs: i, slots: r, emit: a }
        ) : L(
          m,
          null
        )
      ), z = t.props ? i : Wi(i);
    }
  } catch (L) {
    yn.length = 0, rs(L, e, 1), P = ut(At);
  }
  let F = P;
  if (z && V !== !1) {
    const L = Object.keys(z), { shapeFlag: H } = F;
    L.length && H & 7 && (l && L.some(Ws) && (z = Xi(
      z,
      l
    )), F = sn(F, z, !1, !0));
  }
  return n.dirs && (F = sn(F, null, !1, !0), F.dirs = F.dirs ? F.dirs.concat(n.dirs) : n.dirs), n.transition && oo(F, n.transition), P = F, Gn(K), P;
}
const Wi = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ts(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Xi = (e, t) => {
  const n = {};
  for (const s in e)
    (!Ws(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function zi(e, t, n) {
  const { props: s, children: o, component: l } = e, { props: r, children: i, patchFlag: a } = t, h = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Lo(s, r, h) : !!r;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        const C = f[m];
        if (r[C] !== s[C] && !is(h, C))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === r ? !1 : s ? r ? Lo(s, r, h) : !0 : !!r;
  return !1;
}
function Lo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const l = s[o];
    if (t[l] !== e[l] && !is(n, l))
      return !0;
  }
  return !1;
}
function Gi({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Zl = (e) => e.__isSuspense;
function Ji(e, t) {
  t && t.pendingBranch ? Y(e) ? t.effects.push(...e) : t.effects.push(e) : hi(e);
}
const J = Symbol.for("v-fgt"), as = Symbol.for("v-txt"), At = Symbol.for("v-cmt"), Vn = Symbol.for("v-stc"), yn = [];
let He = null;
function E(e = !1) {
  yn.push(He = e ? null : []);
}
function Qi() {
  yn.pop(), He = yn[yn.length - 1] || null;
}
let xn = 1;
function No(e, t = !1) {
  xn += e, e < 0 && He && t && (He.hasOnce = !0);
}
function er(e) {
  return e.dynamicChildren = xn > 0 ? He || Yt : null, Qi(), xn > 0 && He && He.push(e), e;
}
function T(e, t, n, s, o, l) {
  return er(
    v(
      e,
      t,
      n,
      s,
      o,
      l,
      !0
    )
  );
}
function Yi(e, t, n, s, o) {
  return er(
    ut(
      e,
      t,
      n,
      s,
      o,
      !0
    )
  );
}
function tr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function cn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const nr = ({ key: e }) => e ?? null, qn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? we(e) || Fe(e) || ae(e) ? { i: Ge, r: e, k: t, f: !!n } : e : null);
function v(e, t = null, n = null, s = 0, o = null, l = e === J ? 0 : 1, r = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && nr(t),
    ref: t && qn(t),
    scopeId: Vl,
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
    shapeFlag: l,
    patchFlag: s,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: Ge
  };
  return i ? (io(a, n), l & 128 && e.normalize(a)) : n && (a.shapeFlag |= we(n) ? 8 : 16), xn > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  He && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && He.push(a), a;
}
const ut = Zi;
function Zi(e, t = null, n = null, s = 0, o = null, l = !1) {
  if ((!e || e === Ci) && (e = At), tr(e)) {
    const i = sn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && io(i, n), xn > 0 && !l && He && (i.shapeFlag & 6 ? He[He.indexOf(e)] = i : He.push(i)), i.patchFlag = -2, i;
  }
  if (ca(e) && (e = e.__vccOpts), t) {
    t = ea(t);
    let { class: i, style: a } = t;
    i && !we(i) && (t.class = Oe(i)), ye(a) && (no(a) && !Y(a) && (a = ct({}, a)), t.style = Gs(a));
  }
  const r = we(e) ? 1 : Zl(e) ? 128 : gi(e) ? 64 : ye(e) ? 4 : ae(e) ? 2 : 0;
  return v(
    e,
    t,
    n,
    s,
    o,
    r,
    l,
    !0
  );
}
function ea(e) {
  return e ? no(e) || Wl(e) ? ct({}, e) : e : null;
}
function sn(e, t, n = !1, s = !1) {
  const { props: o, ref: l, patchFlag: r, children: i, transition: a } = e, h = t ? ta(o || {}, t) : o, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && nr(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? Y(l) ? l.concat(qn(t)) : [l, qn(t)] : qn(t)
    ) : l,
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
    patchFlag: t && e.type !== J ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && sn(e.ssContent),
    ssFallback: e.ssFallback && sn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && oo(
    f,
    a.clone(f)
  ), f;
}
function pe(e = " ", t = 0) {
  return ut(as, null, e, t);
}
function Do(e, t) {
  const n = ut(Vn, null, e);
  return n.staticCount = t, n;
}
function Q(e = "", t = !1) {
  return t ? (E(), Yi(At, null, e)) : ut(At, null, e);
}
function at(e) {
  return e == null || typeof e == "boolean" ? ut(At) : Y(e) ? ut(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : tr(e) ? kt(e) : ut(as, null, String(e));
}
function kt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : sn(e);
}
function io(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (Y(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), io(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Wl(t) ? t._ctx = Ge : o === 3 && Ge && (Ge.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ae(t) ? (t = { default: t, _ctx: Ge }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [pe(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ta(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Oe([t.class, s.class]));
      else if (o === "style")
        t.style = Gs([t.style, s.style]);
      else if (ts(o)) {
        const l = t[o], r = s[o];
        r && l !== r && !(Y(l) && l.includes(r)) && (t[o] = l ? [].concat(l, r) : r);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function rt(e, t, n, s = null) {
  _t(e, t, 7, [
    n,
    s
  ]);
}
const na = Hl();
let sa = 0;
function oa(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || na, l = {
    uid: sa++,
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
    scope: new Lr(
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
    propsOptions: Ai(s, o),
    emitsOptions: Ki(s, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: de,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: de,
    data: de,
    props: de,
    attrs: de,
    slots: de,
    refs: de,
    setupState: de,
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
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Ui.bind(null, l), e.ce && e.ce(l), l;
}
let Ot = null;
const la = () => Ot || Ge;
let Qn, Ns;
{
  const e = os(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (l) => {
      o.length > 1 ? o.forEach((r) => r(l)) : o[0](l);
    };
  };
  Qn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ot = n
  ), Ns = t(
    "__VUE_SSR_SETTERS__",
    (n) => Sn = n
  );
}
const ao = (e) => {
  const t = Ot;
  return Qn(e), e.scope.on(), () => {
    e.scope.off(), Qn(t);
  };
}, Bo = () => {
  Ot && Ot.scope.off(), Qn(null);
};
function sr(e) {
  return e.vnode.shapeFlag & 4;
}
let Sn = !1;
function ra(e, t = !1, n = !1) {
  t && Ns(t);
  const { props: s, children: o } = e.vnode, l = sr(e);
  Ti(e, s, l, t), Ri(e, o, n || t);
  const r = l ? ia(e, t) : void 0;
  return t && Ns(!1), r;
}
function ia(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ki);
  const { setup: s } = n;
  if (s) {
    It();
    const o = e.setupContext = s.length > 1 ? ua(e) : null, l = ao(e), r = En(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = hl(r);
    if (Tt(), l(), (i || e.sp) && !gn(e) && _i(e), i) {
      if (r.then(Bo, Bo), t)
        return r.then((a) => {
          Po(e, a);
        }).catch((a) => {
          rs(a, e, 0);
        });
      e.asyncDep = r;
    } else
      Po(e, r);
  } else
    or(e);
}
function Po(e, t, n) {
  ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ye(t) && (e.setupState = Nl(t)), or(e);
}
function or(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ut);
}
const aa = {
  get(e, t) {
    return Ie(e, "get", ""), e[t];
  }
};
function ua(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, aa),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function us(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Nl(ni(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in vn)
        return vn[n](e);
    },
    has(t, n) {
      return n in t || n in vn;
    }
  })) : e.proxy;
}
function ca(e) {
  return ae(e) && "__vccOpts" in e;
}
const St = (e, t) => ai(e, t, Sn), fa = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ds;
const jo = typeof window < "u" && window.trustedTypes;
if (jo)
  try {
    Ds = /* @__PURE__ */ jo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const lr = Ds ? (e) => Ds.createHTML(e) : (e) => e, da = "http://www.w3.org/2000/svg", ha = "http://www.w3.org/1998/Math/MathML", mt = typeof document < "u" ? document : null, Vo = mt && /* @__PURE__ */ mt.createElement("template"), pa = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? mt.createElementNS(da, e) : t === "mathml" ? mt.createElementNS(ha, e) : n ? mt.createElement(e, { is: n }) : mt.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => mt.createTextNode(e),
  createComment: (e) => mt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => mt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, o, l) {
    const r = n ? n.previousSibling : t.lastChild;
    if (o && (o === l || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === l || !(o = o.nextSibling)); )
        ;
    else {
      Vo.innerHTML = lr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Vo.content;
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
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, ma = Symbol("_vtc");
function ga(e, t, n) {
  const s = e[ma];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Yn = Symbol("_vod"), rr = Symbol("_vsh"), va = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Yn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : fn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), fn(e, !0), s.enter(e)) : s.leave(e, () => {
      fn(e, !1);
    }) : fn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    fn(e, t);
  }
};
function fn(e, t) {
  e.style.display = t ? e[Yn] : "none", e[rr] = !t;
}
const ya = Symbol(""), _a = /(?:^|;)\s*display\s*:/;
function ba(e, t, n) {
  const s = e.style, o = we(n);
  let l = !1;
  if (n && !o) {
    if (t)
      if (we(t))
        for (const r of t.split(";")) {
          const i = r.slice(0, r.indexOf(":")).trim();
          n[i] == null && Hn(s, i, "");
        }
      else
        for (const r in t)
          n[r] == null && Hn(s, r, "");
    for (const r in n)
      r === "display" && (l = !0), Hn(s, r, n[r]);
  } else if (o) {
    if (t !== n) {
      const r = s[ya];
      r && (n += ";" + r), s.cssText = n, l = _a.test(n);
    }
  } else t && e.removeAttribute("style");
  Yn in e && (e[Yn] = l ? s.display : "", e[rr] && (s.display = "none"));
}
const qo = /\s*!important$/;
function Hn(e, t, n) {
  if (Y(n))
    n.forEach((s) => Hn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = wa(e, t);
    qo.test(n) ? e.setProperty(
      Ft(s),
      n.replace(qo, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ho = ["Webkit", "Moz", "ms"], ks = {};
function wa(e, t) {
  const n = ks[t];
  if (n)
    return n;
  let s = Et(t);
  if (s !== "filter" && s in e)
    return ks[t] = s;
  s = gl(s);
  for (let o = 0; o < Ho.length; o++) {
    const l = Ho[o] + s;
    if (l in e)
      return ks[t] = l;
  }
  return t;
}
const Uo = "http://www.w3.org/1999/xlink";
function Ko(e, t, n, s, o, l = Fr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Uo, t.slice(6, t.length)) : e.setAttributeNS(Uo, t, n) : n == null || l && !yl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : Rt(n) ? String(n) : n
  );
}
function Wo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? lr(n) : n);
    return;
  }
  const l = e.tagName;
  if (t === "value" && l !== "PROGRESS" && // custom elements may use _value internally
  !l.includes("-")) {
    const i = l === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (i !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const i = typeof e[t];
    i === "boolean" ? n = yl(n) : n == null && i === "string" ? (n = "", r = !0) : i === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(o || t);
}
function Qt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function xa(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Xo = Symbol("_vei");
function Sa(e, t, n, s, o = null) {
  const l = e[Xo] || (e[Xo] = {}), r = l[t];
  if (s && r)
    r.value = s;
  else {
    const [i, a] = Ca(t);
    if (s) {
      const h = l[t] = Ea(
        s,
        o
      );
      Qt(e, i, h, a);
    } else r && (xa(e, i, r, a), l[t] = void 0);
  }
}
const zo = /(?:Once|Passive|Capture)$/;
function Ca(e) {
  let t;
  if (zo.test(e)) {
    t = {};
    let s;
    for (; s = e.match(zo); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ft(e.slice(2)), t];
}
let Ms = 0;
const ka = /* @__PURE__ */ Promise.resolve(), Ma = () => Ms || (ka.then(() => Ms = 0), Ms = Date.now());
function Ea(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    _t(
      Ia(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = Ma(), n;
}
function Ia(e, t) {
  if (Y(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (o) => !o._stopped && s && s(o)
    );
  } else
    return t;
}
const Go = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ta = (e, t, n, s, o, l) => {
  const r = o === "svg";
  t === "class" ? ga(e, s, r) : t === "style" ? ba(e, n, s) : ts(t) ? Ws(t) || Sa(e, t, n, s, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : $a(e, t, s, r)) ? (Wo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ko(e, t, s, r, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !we(s)) ? Wo(e, Et(t), s, l, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ko(e, t, s, r));
};
function $a(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Go(t) && ae(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Go(t) && we(n) ? !1 : t in e;
}
const Jo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Y(t) ? (n) => jn(t, n) : t;
};
function Aa(e) {
  e.target.composing = !0;
}
function Qo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Es = Symbol("_assign");
function Yo(e, t, n) {
  return t && (e = e.trim()), n && (e = zs(e)), e;
}
const Is = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[Es] = Jo(o);
    const l = s || o.props && o.props.type === "number";
    Qt(e, t ? "change" : "input", (r) => {
      r.target.composing || e[Es](Yo(e.value, n, l));
    }), (n || l) && Qt(e, "change", () => {
      e.value = Yo(e.value, n, l);
    }), t || (Qt(e, "compositionstart", Aa), Qt(e, "compositionend", Qo), Qt(e, "change", Qo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: l } }, r) {
    if (e[Es] = Jo(r), e.composing) return;
    const i = (l || e.type === "number") && !/^0\d/.test(e.value) ? zs(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, Oa = ["ctrl", "shift", "alt", "meta"], Ra = {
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
  exact: (e, t) => Oa.some((n) => e[`${n}Key`] && !t.includes(n))
}, Vt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...l) => {
    for (let r = 0; r < t.length; r++) {
      const i = Ra[t[r]];
      if (i && i(o, t)) return;
    }
    return e(o, ...l);
  });
}, Fa = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Zo = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const l = Ft(o.key);
    if (t.some(
      (r) => r === l || Fa[r] === l
    ))
      return e(o);
  });
}, La = /* @__PURE__ */ ct({ patchProp: Ta }, pa);
let el;
function Na() {
  return el || (el = Li(La));
}
const Da = (...e) => {
  const t = Na().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = Pa(s);
    if (!o) return;
    const l = t._component;
    !ae(l) && !l.render && !l.template && (l.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const r = n(o, !1, Ba(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), r;
  }, t;
};
function Ba(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Pa(e) {
  return we(e) ? document.querySelector(e) : e;
}
const ja = 4e3, Bs = /* @__PURE__ */ new Map(), Zn = /* @__PURE__ */ new Map();
let Cn = null;
function Ps(e) {
  Cn !== e && Zn.clear(), Cn = e;
}
function js() {
  Bs.clear(), Zn.clear();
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
], ir = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, ar = /* @__PURE__ */ new Set([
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
function yt(e, t) {
  let n = e.indexOf(t);
  for (; n !== -1; ) {
    const s = e.slice(Math.max(0, n - 8), n);
    if (!ir.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function Va(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    ir.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function uo(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const l of cs)
      if (l.some((r) => s.includes(r) || r.includes(s)))
        for (const r of l) r !== s && o.add(r);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let l = 0; l < s.length - 1; l++) {
        const r = s.slice(l, l + 2);
        ar.has(r) || o.add(r);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Un = cs.length, Vs = 68, qa = Un + Vs;
function tl(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function ur(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function cr(e, t, n) {
  if (e.size >= ja) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function qs(e) {
  const t = e.toLowerCase(), n = Bs.get(t);
  if (n) return n;
  const s = new Float32Array(qa);
  for (let i = 0; i < Un; i++) {
    const a = cs[i];
    let h = 0;
    for (const f of a)
      yt(t, f) && (h += 1);
    h > 0 && (s[i] = 1.6 * (1 + Math.log1p(h)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (ar.has(a)) continue;
    const h = tl(a), f = Un + h % Vs, m = h & 1 ? -1 : 1;
    s[f] += m * 0.7;
  }
  const l = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of l) {
    const a = tl(i), h = Un + a % Vs, f = a & 1 ? -1 : 1;
    s[h] += f * 0.9;
  }
  const r = ur(s);
  return cr(Bs, t, r), r;
}
async function nl(e) {
  const t = Zn.get(e);
  if (t) return t;
  if (!Cn) return qs(e);
  const n = await Cn.embed(e), s = ur(n instanceof Float32Array ? n : new Float32Array(n));
  return cr(Zn, e, s), s;
}
function fr(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function dr(e) {
  return e.map((t) => {
    const n = t.sources.filter((r) => r.origin !== "image_model").map((r) => r.text).join(`
`).toLowerCase(), s = t.sources.filter((r) => r.origin === "image_model").map((r) => r.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), l = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: l };
  });
}
function Ha(e, t, n, s) {
  return e.flatMap(({ memory: o, original: l, image: r, generated: i }) => {
    const a = t.reduce((h, f) => {
      if (l.includes(f)) return h + 4;
      if (r.includes(f)) return h + 2;
      if (i.includes(f)) return h + 1;
      if (s === "synonym") {
        const m = n.get(f) ?? [];
        if (m.some((C) => yt(l, C))) return h + 2.5;
        if (m.some((C) => yt(r, C))) return h + 1.2;
        if (m.some((C) => yt(i, C))) return h + 0.5;
      }
      return h;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, l) => l.score - o.score || l.memory.date.localeCompare(o.memory.date));
}
function hr(e, t, n) {
  const s = e.length, o = e.reduce((a, h) => a + h.len, 0) / s, l = 1.5, r = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let h = 0;
    const f = n.get(a) ?? [];
    for (const m of e)
      (m.original.includes(a) || m.image.includes(a) || m.generated.includes(a) || f.some((C) => yt(m.original, C) || yt(m.image, C))) && h++;
    i.set(a, h);
  }
  return e.map((a) => {
    let h = 0;
    const f = 1 - r + r * (a.len / o);
    for (const m of t) {
      const C = i.get(m) ?? 0, M = Math.log(1 + (s - C + 0.5) / (C + 0.5)), N = a.original.includes(m) ? Math.max(1, Va(a.original, m)) : 0, V = a.image.includes(m) ? 1 : 0, K = a.generated.includes(m) ? 1 : 0;
      let P = N * 4 + V * 1.8 + K * 0.8;
      if (N === 0) {
        const z = n.get(m) ?? [];
        let F = 0, L = 0, H = 0;
        for (const W of z)
          yt(a.original, W) ? F++ : yt(a.image, W) ? L++ : yt(a.generated, W) && H++;
        P += Math.min(2, F) * 2.4 + Math.min(1, L) * 1.1 + Math.min(1, H) * 0.4;
      }
      P > 0 && (h += M * (P * (l + 1) / (P + l * f)));
    }
    return h;
  });
}
function pr(e, t, n, s) {
  const o = e.filter(
    (f) => f.bm25Score > 0 || f.semanticScore >= t
  );
  if (!o.length) return [];
  const l = 60, r = [...o].sort((f, m) => m.bm25Score - f.bm25Score || m.semanticScore - f.semanticScore), i = [...o].sort((f, m) => m.semanticScore - f.semanticScore || m.bm25Score - f.bm25Score), a = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return r.forEach((f, m) => a.set(f.memory.id, m + 1)), i.forEach((f, m) => h.set(f.memory.id, m + 1)), o.map((f) => {
    const m = a.get(f.memory.id) ?? o.length, C = h.get(f.memory.id) ?? o.length, M = f.bm25Score > 0 ? n / (l + m) : 0, N = f.semanticScore > 0.08 ? s / (l + C) : 0, V = M + N + f.bm25Score * 5e-4 + Math.max(0, f.semanticScore) * 1e-3;
    return {
      memory: f.memory,
      score: V,
      bm25Score: f.bm25Score,
      semanticScore: f.semanticScore
    };
  }).sort((f, m) => m.score - f.score || m.memory.date.localeCompare(f.memory.date));
}
function Ua(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = uo(t);
  if (!s.length || !e.length) return [];
  const l = dr(e);
  if (n === "keyword" || n === "synonym")
    return Ha(l, s, o, n);
  const r = hr(l, s, o), i = qs(s.join(" ")), a = l.map((h, f) => {
    const m = h.original || h.image || h.generated, C = fr(i, qs(m));
    return { memory: h.memory, bm25Score: r[f], semanticScore: C };
  });
  return pr(a, 0.22, 0.68, 0.32);
}
async function Ka(e, t, n = "hybrid") {
  if (!Cn || n !== "hybrid")
    return Ua(e, t, n);
  const { exact: s, expanded: o } = uo(t);
  if (!s.length || !e.length) return [];
  const l = dr(e), r = hr(l, s, o), i = await nl(s.join(" ")), a = await Promise.all(
    l.map((f) => nl(f.original || f.image || f.generated))
  ), h = l.map((f, m) => ({
    memory: f.memory,
    bm25Score: r[m],
    semanticScore: fr(i, a[m])
  }));
  return pr(h, 0.25, 0.5, 0.5);
}
const sl = /* @__PURE__ */ new WeakMap();
function Wa(e) {
  const t = sl.get(e);
  if (t) return t;
  const n = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = [];
    for (const l of s.sources)
      if (!(l.origin !== "user" || !(/^(?:user_(?:note|supplement|turn_\d+)|oral_story_\d+)(?:_part_\d+)?$/.test(l.field) || l.field.startsWith("oral:"))))
        for (const r of l.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
          const i = r.index ?? 0, a = i + r[0].length;
          r[0].trim() && o.push({ source: l, start: i, end: a, folded: r[0].toLowerCase() });
        }
    n.set(s.id, o);
  }
  return sl.set(e, n), n;
}
function Xa(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = cs.find((r) => r.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, l = t.get(o) ?? { exact: [], aliases: s ?? [] };
    l.exact.push(n), t.set(o, l);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function ol(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const l = o + s.length;
      if (!n.some((r) => o < r.end && r.start < l))
        return n.push({ start: o, end: l }), !0;
    }
  return !1;
}
function ll(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    ol(e.folded, o.exact, n) ? s++ : ol(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function za(e, t, n, s, o) {
  if (o <= 3) return null;
  const l = Xa(s);
  if (l.length < 2) return null;
  const r = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, r + 1).map((C) => C.id)), a = Wa(e), h = n[r];
  let f = 0;
  if (h)
    for (const C of a.get(h.id) ?? [])
      f = Math.max(f, ll(C, l));
  let m = null;
  for (const C of t)
    if (!i.has(C.id))
      for (const M of a.get(C.id) ?? []) {
        const N = ll(M, l);
        N > f && (f = N, m = { memory: C, fragment: M });
      }
  return m ? {
    slot: r,
    memory: m.memory,
    excerpt: m.fragment.source.text.slice(m.fragment.start, m.fragment.end).trim().slice(0, 500)
  } : null;
}
function co(e) {
  var a, h, f, m, C, M, N, V, K, P, z, F, L;
  const t = [], n = (H, W, te) => {
    if (typeof W == "string" && W.trim())
      for (let ge = 0; ge < W.length; ge += 8e3) t.push({ field: W.length > 8e3 ? `${H}_part_${ge / 8e3}` : H, text: W.slice(ge, ge + 8e3), origin: te });
  }, s = (e.oralStories ?? []).slice(0, 30);
  (e.kind !== "oral" || s.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(e.note ?? "")) && n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [H, W] of (e.chat ?? []).slice(0, 100).entries()) W.role === "me" && n(`user_turn_${H}`, W.text, "user");
  n("user_mood", (a = e.mood) == null ? void 0 : a.label, "user");
  const o = new Date(e.ts ?? ""), l = Number.isNaN(o.getTime()) ? "日期未知" : `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, r = /* @__PURE__ */ new Map();
  let i = "";
  for (const H of s) {
    const W = [H.note, (h = H.answers) == null ? void 0 : h.whoTook, (f = H.answers) == null ? void 0 : f.whoElse, (m = H.answers) == null ? void 0 : m.vivid].filter((Qe) => Qe == null ? void 0 : Qe.trim());
    if (!W.length) continue;
    const te = ((C = H.speaker) == null ? void 0 : C.trim().slice(0, 20)) || "家人", ge = /^\d{4}-\d{2}-\d{2}$/.test(H.recordedAt ?? "") ? H.recordedAt : l, Ue = `oral:${te}:${ge}`, Ce = (r.get(Ue) ?? 0) + 1;
    r.set(Ue, Ce), n(Ce === 1 ? Ue : `${Ue}:${Ce}`, W.join(`
`), "user"), i || (i = W[0] ?? "");
  }
  return l !== "日期未知" && n("record_date", l, "metadata"), n("image_scene", (M = e.facts) == null ? void 0 : M.scene, "image_model"), n("image_light", (N = e.facts) == null ? void 0 : N.light, "image_model"), n("image_subjects", (K = (V = e.facts) == null ? void 0 : V.subjects) == null ? void 0 : K.join("、"), "image_model"), n("image_text", (z = (P = e.facts) == null ? void 0 : P.text_spans) == null ? void 0 : z.join(`
`), "image_model"), {
    id: e.id,
    date: l,
    title: (i || e.note || ((L = (F = e.chat) == null ? void 0 : F.find((H) => H.role === "me")) == null ? void 0 : L.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function Ga(e, t, n, s, o, l) {
  const { exact: r, expanded: i } = uo(s.terms), a = Math.min(12, Math.max(1, s.limit)), h = l && o === "hybrid" ? za(e, t, n, r, a) : null;
  let f = n.slice(0, a);
  h && (f = n.filter((M) => M.id !== h.memory.id), f.splice(h.slot, 0, h.memory), f = f.slice(0, Math.min(a, Math.max(n.length, h.slot + 1))));
  const m = [...r, ...[...i.values()].flat()], C = (M) => {
    const N = M.sources.filter((F) => F.origin === "user").map((F) => F.text).join(`
`);
    if (N.length <= 500) return N;
    const V = N.toLowerCase();
    let K = -1;
    for (const F of m) {
      const L = V.indexOf(F);
      L !== -1 && (K === -1 || L < K) && (K = L);
    }
    if (K <= 200) return N.slice(0, 500);
    const P = Math.max(0, K - 160), z = Math.min(N.length, P + 496);
    return `${P > 0 ? "…" : ""}${N.slice(P, z)}${z < N.length ? "…" : ""}`;
  };
  return {
    matches: f.map((M) => ({
      id: M.id,
      title: M.title,
      date: M.date,
      excerpt: M.id === (h == null ? void 0 : h.memory.id) ? h.excerpt : C(M)
    })),
    total: n.length + (h && !n.some((M) => M.id === h.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function rl(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (r) => !(t.from && r.date < t.from) && !(t.to && r.date > t.to)
  ), l = (await Ka(o, t.terms, n)).map(({ memory: r }) => r);
  return Ga(e, o, l, t, n, s);
}
const Dn = {
  async list() {
    const e = window.LuminaRecords;
    if (!e) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    return await e.ready, e.list().map(co);
  }
};
function Hs() {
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
  ].map(co);
}
const Bn = "Xenova/bge-small-zh-v1.5", il = "/vendor/transformers/transformers.min.js", Ja = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Pn = null, Kn = 0;
function Qa() {
  Kn += 1;
}
async function mr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function Ya() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await mr(il) ? { mod: await import(
    /* @vite-ignore */
    il
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    Ja
  ), localVendor: !1 };
}
async function Za(e) {
  var C;
  if (Pn)
    return Ps(Pn), js(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Pn;
  const t = ++Kn, n = () => {
    if (t !== Kn)
      throw new DOMException("已取消加载 ONNX 语义模型", "AbortError");
  };
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: s, localVendor: o } = await Ya();
  n();
  const l = s.env, r = s.pipeline;
  if (typeof r != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const i = await mr(`/models/${Bn}/config.json`);
  if (l) {
    if (o && l.backends && typeof l.backends == "object") {
      const M = l.backends;
      (C = M.onnx) != null && C.wasm && (M.onnx.wasm.wasmPaths = "/vendor/transformers/", typeof crossOriginIsolated < "u" && !crossOriginIsolated && (M.onnx.wasm.numThreads = 1), M.onnx.wasm.proxy = !1);
    }
    i ? (l.allowLocalModels = !0, l.localModelPath = "/models/", l.allowRemoteModels = !1) : (l.allowLocalModels = !1, l.allowRemoteModels = !0, l.remoteHost = "https://hf-mirror.com/");
  }
  n();
  const a = /* @__PURE__ */ new Map();
  let h = 8;
  const f = await r("feature-extraction", Bn, {
    dtype: "q8",
    progress_callback: (M) => {
      if (t === Kn && typeof (M == null ? void 0 : M.progress) == "number" && Number.isFinite(M.progress)) {
        const N = M.file || Bn, V = Math.max(0, Math.min(100, M.progress));
        a.set(N, Math.max(a.get(N) ?? 0, V));
        let K = 0, P = 0, z = 0;
        for (const [W, te] of a.entries())
          /\.onnx$/i.test(W) ? K = Math.max(K, te) : (P += te, z += 1);
        const F = z > 0 ? P / z : 0, L = Math.round(8 + F * 0.14 + K * 0.76), H = Math.max(h, Math.min(98, L));
        h = H, e == null || e(H, `正在加载端侧语义模型 ${H}%（${M.file || Bn}）`);
      }
    }
  });
  n();
  const m = {
    async embed(M) {
      const N = await f(M, { pooling: "cls", normalize: !0 });
      return Float32Array.from(N.data);
    }
  };
  return Pn = m, Ps(m), js(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), m;
}
function eu() {
  Ps(null), js();
}
const fo = "lumina_recall_cards_v1";
let fs = typeof window < "u" && (() => {
  try {
    return window.sessionStorage.getItem("lumina_entry_mode") === "guest";
  } catch {
    return !1;
  }
})(), ds = [];
function tu(e) {
  fs = !!e, ds = [], kn();
}
function al(e, t = 2166136261) {
  let n = t >>> 0;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(16).padStart(8, "0");
}
function es(e) {
  const t = e.sources.filter((s) => s.origin !== "image_model").slice().sort((s, o) => s.field.localeCompare(o.field)).map((s) => `${s.field}=${s.text}`), n = `${e.date}
${e.title}
${t.join(`
`)}`;
  return `${al(n, 2166136261)}${al(`${n.length}:${n}`, 2654435769)}`;
}
function nu(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : co(t));
}
function gr(e, t) {
  const s = (e.demo ? Hs() : nu(t)).find((r) => r.id === e.memoryId);
  if (!s)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((r) => r.quote)
    };
  const o = e.quotes.map((r) => r.quote).filter((r) => r && !s.sources.some((i) => i.origin !== "image_model" && i.text.includes(r))), l = es(s);
  return o.length > 0 || l !== e.fingerprint ? {
    state: "modified",
    reason: o.length ? "原文已修订 · 旧引文待复核" : "记录内容有更新 · 建议一键重核",
    missingQuotes: o
  } : {
    state: "valid",
    reason: "原文指纹一致 · 引文有效",
    missingQuotes: []
  };
}
function kn() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function Mn() {
  if (fs)
    return ds.slice();
  try {
    const e = window.localStorage.getItem(fo);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Us(e) {
  const t = Mn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  if (fs)
    return ds = n, kn(), n;
  try {
    window.localStorage.setItem(fo, JSON.stringify(n));
  } catch {
  }
  return kn(), n;
}
function vr(e) {
  const t = Mn().filter((n) => n.id !== e);
  if (fs)
    return ds = t, kn(), t;
  try {
    window.localStorage.setItem(fo, JSON.stringify(t));
  } catch {
  }
  return kn(), t;
}
function su(e) {
  window.LuminaRecallCards = {
    list: Mn,
    save: Us,
    remove: vr,
    setEphemeral: tu,
    computeMemoryFingerprint: es,
    checkFreshness: gr,
    openInRecall: (t) => {
      const n = typeof t == "string" ? Mn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const ou = { class: "er-intro" }, lu = { class: "er-intro-actions" }, ru = ["disabled", "aria-pressed"], iu = ["aria-pressed"], au = ["disabled"], uu = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, cu = {
  key: 1,
  class: "er-demo",
  role: "note"
}, fu = { class: "er-query-head" }, du = { class: "er-query-title-wrap" }, hu = ["disabled"], pu = ["disabled"], mu = { class: "er-search-bar" }, gu = { class: "er-search-btns" }, vu = ["disabled"], yu = ["disabled"], _u = { id: "er-data-note" }, bu = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, wu = ["disabled", "title", "onClick"], xu = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, Su = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, Cu = { class: "er-hint" }, ku = { key: 0 }, Mu = ["open"], Eu = ["datetime"], Iu = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, Tu = { class: "er-thinking-head" }, $u = { class: "er-thinking-time" }, Au = { class: "er-thinking-steps" }, Ou = { class: "er-step-body" }, Ru = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, Fu = { class: "er-bcard" }, Lu = { class: "er-bcard" }, Nu = { class: "er-bcard er-bcard--ok" }, Du = { class: "er-bcard" }, Bu = { key: 0 }, Pu = { key: 1 }, ju = {
  key: 4,
  class: "er-error",
  role: "alert"
}, Vu = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, qu = {
  key: 6,
  class: "er-verdict"
}, Hu = ["aria-expanded"], Uu = {
  key: 7,
  class: "er-trace",
  open: ""
}, Ku = {
  key: 8,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Wu = {
  key: 0,
  class: "er-compare-pickers"
}, Xu = ["for"], zu = ["id", "value", "onChange"], Gu = ["value", "disabled"], Ju = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Qu = ["aria-pressed", "onClick"], Yu = { class: "er-compare-meta" }, Zu = { class: "er-date" }, ec = ["data-status"], tc = ["onClick"], nc = ["data-status"], sc = ["onClick"], oc = {
  key: 0,
  class: "er-hint"
}, lc = ["aria-label", "onClick"], rc = {
  key: 9,
  class: "er-grid"
}, ic = { class: "er-panel er-clues" }, ac = ["aria-pressed", "onClick"], uc = {
  key: 0,
  class: "er-corrections"
}, cc = { class: "er-panel er-candidates" }, fc = {
  key: 0,
  class: "er-hint"
}, dc = ["aria-pressed", "onClick"], hc = { class: "er-date" }, pc = { class: "er-hint" }, mc = ["data-status"], gc = { style: { display: "flex", "justify-content": "space-between", "align-items": "center", gap: "8px", "flex-wrap": "wrap" } }, vc = { class: "er-date" }, yc = ["data-status"], _c = {
  key: 0,
  class: "er-hint"
}, bc = {
  key: 1,
  class: "er-hint"
}, wc = ["onClick"], xc = ["onClick"], Sc = ["onClick"], Cc = { key: 0 }, kc = {
  key: 0,
  class: "er-quote-hl"
}, Mc = { key: 0 }, Ec = {
  key: 1,
  class: "er-hint"
}, Ic = { class: "er-save-card-box" }, Tc = { class: "er-search-row" }, $c = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, Ac = {
  key: 1,
  class: "er-hint"
}, Oc = {
  key: 10,
  class: "er-refine"
}, Rc = { class: "er-options" }, Fc = ["disabled", "onClick"], Lc = { class: "er-search-row" }, Nc = ["disabled"], Dc = ["disabled"], Bc = ["disabled"], Pc = {
  key: 11,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, jc = { class: "er-saved-head" }, Vc = {
  key: 0,
  class: "er-reverify-note",
  role: "status"
}, qc = { class: "er-saved-grid" }, Hc = ["data-freshness"], Uc = { class: "er-saved-top" }, Kc = { class: "er-date" }, Wc = ["data-state"], Xc = { class: "er-saved-query" }, zc = {
  key: 0,
  class: "er-saved-note"
}, Gc = { class: "er-saved-actions" }, Jc = ["onClick"], Qc = ["disabled", "onClick"], Yc = ["onClick"], Zc = ["onClick"], ef = ["onClick"], tf = {
  key: 12,
  class: "er-hint"
}, nf = /* @__PURE__ */ yi({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = X(""), s = X(""), o = X([]), l = X(""), r = X(!1), i = X("说说你记得的片段，线索记不准也没关系。"), a = X(""), h = X(!1);
    function f() {
      if (typeof document < "u" && document.documentElement.classList.contains("lumina-large-text")) return !0;
      try {
        return typeof localStorage < "u" && localStorage.getItem("lumina_large_text_v1") === "1";
      } catch {
        return !1;
      }
    }
    const m = X(f());
    function C() {
      const g = !m.value, c = window.LuminaUI;
      if (c != null && c.setLargeText) {
        c.setLargeText(g), m.value = g;
        return;
      }
      m.value = g, typeof document < "u" && document.documentElement.classList.toggle("lumina-large-text", g);
      try {
        localStorage.setItem("lumina_large_text_v1", g ? "1" : "0");
      } catch {
      }
    }
    const M = (g) => {
      var k;
      const c = (k = g == null ? void 0 : g.detail) == null ? void 0 : k.enabled;
      typeof c == "boolean" && (m.value = c);
    };
    function N(g) {
      var k;
      const c = window.LuminaUI;
      (k = c == null ? void 0 : c.openFamilyFollowupCard) == null || k.call(c, g);
    }
    const V = X(typeof navigator > "u" ? !0 : navigator.onLine), K = X(!1), P = X(null), z = X(null), F = X(null), L = X([]), H = X(""), W = X(""), te = X(null), ge = X(null), Ue = X(null), Ce = X([]), Qe = X(null), tt = /* @__PURE__ */ new Set(), _e = X(!1), Te = X(!1), Lt = X(0), Ke = X(""), bt = X(0), nt = X([]), xe = X({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), wt = X([]), Ye = X({}), Pe = X(""), Nt = X(""), on = X(null), We = X(null), Le = X({ state: "idle", id: "" }), Ze = X(""), st = X({});
    let Ne = 0;
    function ot(g, { accepted: c = 0, rejected: k = 0, actions: D, message: p } = {}) {
      var De, ht;
      const { localScanned: _, localMatched: B, cloudPayloadBytes: oe, engine: ne } = xe.value, re = (De = nt.value.find((zt) => zt.key === "search")) == null ? void 0 : De.state, $e = g === "think" ? "running" : "done";
      (ht = window.LuminaCompanion) == null || ht.setState(g, {
        message: p,
        quoteCount: c,
        actions: D,
        traceSummary: { scanned: _, hit: B, sentBytes: oe, accepted: c, rejected: k },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: h.value ? "合成案例 · " + _ + " 条" : _ + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: re === "pending" ? g === "think" ? "等待检索请求" : "本次未执行" : ne + " · 命中 " + B + " 条", status: re === "done" ? "done" : re === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: oe + " 字节 · 0 原图 / 0 音频", status: $e },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + c + " 条 / 拦截 " + k + " 条", status: k ? "blocked" : $e }
        ]
      });
    }
    function ho(g) {
      return g < 1024 ? `${g} B` : `${(g / 1024).toFixed(1)} KB`;
    }
    function u() {
      nt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: _e.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function d(g, c, k) {
      const D = nt.value.find((p) => p.key === g);
      D && (D.state = c, k !== void 0 && (D.detail = k));
    }
    const y = St(() => L.value.find((g) => g.id === H.value)), x = St(() => {
      var g;
      return (((g = F.value) == null ? void 0 : g.candidates) ?? []).map((c) => ({ ...c, memory: L.value.find((k) => k.id === c.memoryId) })).filter((c) => c.memory);
    }), w = St(() => {
      var g;
      return x.value.length >= 2 && !!((g = F.value) != null && g.clues.length);
    }), S = St(() => {
      var g;
      return ((g = te.value) == null ? void 0 : g.map((c) => L.value.find((k) => k.id === c)).filter((c) => !!c)) ?? [];
    }), O = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function I(g) {
      const c = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(g);
      return c ? `${c[1]} · ${c[2]}${c[3] ? ` · 第 ${c[3]} 段` : ""}${c[4] ? ` · 片段 ${Number(c[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[g] ?? (g.startsWith("oral_story_") ? "家庭口述原话" : g.startsWith("user_turn_") ? "用户对话原话" : g);
    }
    const A = St(() => {
      const g = F.value;
      return g ? g.status === "matched" ? "一条记录与当前线索吻合" : g.status === "uncertain" ? g.candidates.some((k) => g.clues.some((D) => b(k.memoryId, D.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function b(g, c) {
      var p;
      const k = ((p = F.value) == null ? void 0 : p.comparisons.filter((_) => _.sourceField && _.memoryId === g && _.clueId === c)) ?? [], D = (_) => {
        var B;
        return (B = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(_ ?? "")) == null ? void 0 : B[1];
      };
      return k.some((_) => _.status === "supported" && D(_.sourceField) && k.some((B) => B.status === "conflict" && D(B.sourceField) && D(_.sourceField) !== D(B.sourceField)));
    }
    const q = St(() => {
      var g;
      return (((g = F.value) == null ? void 0 : g.comparisons) ?? []).filter((c) => c.memoryId === H.value && (!W.value || c.clueId === W.value));
    }), R = X(null), j = St(() => h.value ? [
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
    ]), U = St(() => !!(F.value && !_e.value && !Te.value && !r.value && (x.value.length === 0 || x.value.every((g) => g.supported === 0))));
    function G(g) {
      const c = g ?? (typeof document < "u" ? document.getElementById("er-query") : null);
      c && (c.style.height = "auto", c.style.height = `${Math.min(136, Math.max(46, c.scrollHeight || 46))}px`);
    }
    function le(g) {
      r.value || K.value || (g.switchDemo && !h.value && an(!0), n.value = g.text, a.value = "", Ht(() => {
        const c = document.getElementById("er-query");
        G(c), c == null || c.focus();
      }), V.value ? Bt(!1) : ve());
    }
    function ee() {
      r.value || K.value || an(!0);
    }
    async function ve() {
      var c, k, D, p, _;
      if (r.value || K.value) return;
      const g = n.value.trim();
      if (!g) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (c = window.LuminaCompanion) == null || c.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), K.value = !0, a.value = "", i.value = "", F.value = null, Ce.value = [], P.value = null;
      try {
        const B = h.value ? Hs() : await Dn.list(), oe = [{ id: "scan", label: h.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: B.length + " 条 · 0 字节上传", status: "done" }], ne = B.map((ze) => ({
          ...ze,
          sources: ze.sources.filter((Tn) => Tn.origin === "user"),
          generated: ""
        })).filter((ze) => ze.sources.length);
        if (!ne.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", (k = window.LuminaCompanion) == null || k.setState("calm", { message: i.value, steps: oe });
          return;
        }
        const { matches: re, searched: $e, total: De } = await rl(ne, { terms: [g], limit: 5 }), ht = new Map(ne.map((ze) => [ze.id, ze]));
        P.value = { query: g, memories: re.map(({ id: ze }) => ht.get(ze)) }, i.value = `已在本机查找 ${$e} 条原文。`, (D = window.LuminaCompanion) == null || D.setState("calm", {
          message: "本机查找完成，命中 " + De + " 条记录。",
          steps: [...oe, { id: "search", label: "端侧混合检索", detail: "命中 " + De + " 条", status: "done" }]
        }), await Ht();
        const zt = window.matchMedia("(max-width: 720px)").matches;
        (p = z.value) == null || p.focus({ preventScroll: !zt });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (_ = window.LuminaCompanion) == null || _.setState("calm", { message: a.value }), i.value = "";
      } finally {
        K.value = !1;
      }
    }
    function ke(g, c) {
      const k = R.value;
      if (!k || k.memoryId !== H.value || k.field !== c || !k.quote)
        return [{ text: g, hit: !1 }];
      const D = g.indexOf(k.quote);
      if (D === -1) return [{ text: g, hit: !1 }];
      const p = [];
      D > 0 && p.push({ text: g.slice(0, D), hit: !1 }), p.push({ text: g.slice(D, D + k.quote.length), hit: !0 });
      const _ = D + k.quote.length;
      return _ < g.length && p.push({ text: g.slice(_), hit: !1 }), p;
    }
    async function Me(g, c, k) {
      var p, _, B;
      hs(g), R.value = { memoryId: g, field: c, quote: k }, await Ht(), Ue.value && (Ue.value.open = !0), await Ht();
      const D = (p = ge.value) == null ? void 0 : p.querySelector(".er-quote-hl");
      D && typeof D.scrollIntoView == "function" ? D.scrollIntoView({ behavior: "smooth", block: "center" }) : ((_ = ge.value) == null || _.focus(), (B = ge.value) == null || B.scrollIntoView({ block: "start" }));
    }
    async function Xe() {
      r.value || Te.value || (_e.value || await ln(), _e.value && n.value.trim() && Bt(!!o.value.length));
    }
    function Dt() {
      Te.value && (Qa(), Te.value = !1, _e.value = !1, Lt.value = 0, Ke.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。");
    }
    async function ln() {
      if (!(r.value || Te.value)) {
        if (_e.value) {
          eu(), _e.value = !1, Lt.value = 0, Ke.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        Te.value = !0, Lt.value = 5, Ke.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await Za((g, c) => {
            Te.value && (Lt.value = g, Ke.value = c);
          }), _e.value = !0;
        } catch (g) {
          _e.value = !1, g instanceof DOMException && g.name === "AbortError" ? Ke.value.includes("已取消") || (Ke.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。") : Ke.value = `${g instanceof Error ? g.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          Te.value = !1;
        }
      }
    }
    async function Ee(g, c, k) {
      var re;
      const D = JSON.stringify(c), p = new TextEncoder().encode(D).length;
      if (p > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const _ = new AbortController(), B = () => _.abort();
      k.addEventListener("abort", B, { once: !0 }), k.aborted && _.abort();
      let oe = !1;
      const ne = window.setTimeout(() => {
        oe = !0, _.abort();
      }, 25e3);
      try {
        if (_.signal.aborted) throw new DOMException("Aborted", "AbortError");
        xe.value.cloudPayloadBytes += p, ot("think");
        const $e = await fetch(`/api/recall/${g}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: D, signal: _.signal }), De = await $e.json();
        if (!$e.ok) throw new Error(((re = De.error) == null ? void 0 : re.message) || `请求失败（${$e.status}）`);
        return De;
      } catch ($e) {
        throw oe && !k.aborted ? new Error("云端核验响应超时，请点击重试或先用「本机查找（离线）」。") : $e;
      } finally {
        clearTimeout(ne), k.removeEventListener("abort", B);
      }
    }
    function je() {
      var c, k;
      const g = r.value;
      Ne++, (c = Qe.value) == null || c.abort(), Qe.value = null, r.value = !1, We.value && (We.value = null, Ze.value = "已停止重新核验，保留原有核验状态。"), i.value = "已停止。可以调整线索后重新查找。", g && ((k = window.LuminaCompanion) == null || k.setState("calm", { message: i.value }));
    }
    function ft(g, c) {
      var k;
      return (k = F.value) == null ? void 0 : k.comparisons.find((D) => !D.sourceField && D.memoryId === g && D.clueId === c);
    }
    function Wt(g, c) {
      var k;
      return b(g, c) ? "讲述相反" : O[((k = ft(g, c)) == null ? void 0 : k.status) ?? "unknown"];
    }
    function hs(g) {
      H.value !== g && (R.value = null), H.value = g;
    }
    function po(g) {
      W.value = W.value === g ? "" : g;
    }
    function yr() {
      if (te.value) {
        te.value = null;
        return;
      }
      const [g, c] = x.value;
      g && c && (te.value = [g.memoryId, c.memoryId]);
    }
    function _r(g, c) {
      if (!te.value) return;
      const k = c.target.value;
      k !== te.value[1 - g] && (te.value[g] = k);
    }
    async function br(g) {
      var c, k;
      hs(g), W.value = "", await Ht(), Ue.value && (Ue.value.open = !0), (c = ge.value) == null || c.focus(), (k = ge.value) == null || k.scrollIntoView({ block: "start" });
    }
    function mo() {
      const g = window.LuminaVoice;
      if (!g) return;
      const c = document.getElementById("erVoiceBtn"), k = document.getElementById("er-query"), D = document.getElementById("erVoiceStatus");
      c && k && g.bind({ button: c, target: k, statusEl: D, defaultLabel: "语音说线索" });
      const p = document.getElementById("erRefineVoiceBtn"), _ = document.getElementById("er-correction"), B = document.getElementById("erRefineVoiceStatus");
      p && _ && g.bind({ button: p, target: _, statusEl: B, defaultLabel: "语音纠正" });
    }
    async function dt() {
      var D, p;
      const g = Mn();
      wt.value = g;
      let c = [];
      try {
        c = await Dn.list();
      } catch {
        c = [];
      }
      !c.length && !h.value && L.value.length && !((p = (D = L.value[0]) == null ? void 0 : D.id) != null && p.startsWith("synthetic-")) && (c = L.value);
      const k = {};
      for (const _ of g)
        k[_.id] = gr(_, c);
      Ye.value = k;
    }
    function wr() {
      const g = y.value, c = F.value;
      if (!g || !c) return;
      const D = c.comparisons.filter((_) => _.memoryId === g.id).flatMap((_) => {
        var oe;
        const B = ((oe = c.clues.find((ne) => ne.id === _.clueId)) == null ? void 0 : oe.text) ?? "";
        return _.sources.length ? _.sources.map((ne) => ({
          clue: B,
          field: ne.field,
          quote: ne.quote,
          status: _.status
        })) : _.status === "unknown" ? [] : [{ clue: B, field: "user_note", quote: "", status: _.status }];
      }), p = {
        id: `rc_${g.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: l.value || n.value.trim(),
        corrections: [...o.value],
        demo: h.value,
        memoryId: g.id,
        memoryDate: g.date,
        memoryTitle: g.title,
        fingerprint: es(g),
        verdictStatus: c.status,
        resolutionNote: Pe.value.trim(),
        quotes: D
      };
      Us(p), on.value = p, Pe.value = "", Nt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", dt();
    }
    function go(g) {
      var c, k;
      (k = (c = window.LuminaPostcard) == null ? void 0 : c.openForRecallCard) == null || k.call(c, g);
    }
    function ps(g) {
      var D;
      if (r.value) return;
      h.value !== g.demo && an(g.demo), We.value = g.id;
      const c = `⟳ 正在重新核验《${g.memoryTitle}》的原文指纹与逐字引文…`;
      Ze.value = c;
      const k = window.LuminaUI;
      if ((D = k == null ? void 0 : k.toast) == null || D.call(k, `正在重新核验《${g.memoryTitle}》…`), !V.value) {
        (async () => {
          var _, B;
          await dt(), await new Promise((oe) => setTimeout(oe, 320)), We.value = null, st.value = { ...st.value, [g.id]: "刚刚复核" };
          const p = ((_ = Ye.value[g.id]) == null ? void 0 : _.reason) ?? "原文指纹一致 · 引文有效";
          Ze.value = `✓ 已完成本机离线指纹复核：《${g.memoryTitle}》${p}`, (B = k == null ? void 0 : k.toast) == null || B.call(k, `本机复核完成：${p}`);
        })();
        return;
      }
      n.value = g.query, o.value = [...g.corrections], Bt(!0);
    }
    function xr(g) {
      var k;
      if (g.demo) {
        ps(g);
        return;
      }
      const c = window.LuminaUI;
      (k = c == null ? void 0 : c.openDetail) == null || k.call(c, g.memoryId);
    }
    function vo(g, c) {
      var p;
      const k = c.trim();
      if (!k) return;
      const D = window.LuminaTts;
      (p = D == null ? void 0 : D.speak) == null || p.call(D, { id: g, text: k, scene: "recall", forceOffline: !V.value });
    }
    function yo(g, c = "听原文") {
      return Le.value.id !== g || Le.value.state === "idle" ? c : Le.value.state === "loading" ? "合成中…" : "停止朗读";
    }
    const _o = (g) => {
      const c = g == null ? void 0 : g.detail;
      c && (Le.value = {
        state: c.state ?? "idle",
        id: c.id ?? ""
      });
    };
    function Sr(g) {
      vr(g), dt();
    }
    const In = () => {
      dt();
    }, bo = () => {
      dt(), window.setTimeout(() => void dt(), 180);
    };
    let Xt = null;
    const rn = () => {
      V.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    xi(() => {
      var c;
      mo(), rn(), (c = document.getElementById("openRecallDemo")) == null || c.addEventListener("click", ee), su(ps), dt(), window.addEventListener("online", rn), window.addEventListener("offline", rn), window.addEventListener("lumina:records-changed", In), window.addEventListener("lumina:recall-cards-changed", In), window.addEventListener("lumina:passport-changed", bo), window.addEventListener("lumina:tts-state", _o), window.addEventListener("lumina:large-text-changed", M);
      const g = document.getElementById("screen-review");
      g && typeof MutationObserver == "function" && (Xt = new MutationObserver(() => {
        g.hidden || dt();
      }), Xt.observe(g, { attributes: !0, attributeFilter: ["hidden"] }));
    }), Si(() => {
      var g;
      (g = document.getElementById("openRecallDemo")) == null || g.removeEventListener("click", ee), Xt == null || Xt.disconnect(), Xt = null, window.removeEventListener("online", rn), window.removeEventListener("offline", rn), window.removeEventListener("lumina:records-changed", In), window.removeEventListener("lumina:recall-cards-changed", In), window.removeEventListener("lumina:passport-changed", bo), window.removeEventListener("lumina:tts-state", _o), window.removeEventListener("lumina:large-text-changed", M);
    }), Vi(F, async () => {
      await Ht(), mo();
    });
    async function Bt(g = !1) {
      var re, $e, De, ht, zt, ze, Tn, $n, xo, So, Co;
      if (r.value || K.value) return;
      ($e = (re = window.LuminaVoice) == null ? void 0 : re.stopAll) == null || $e.call(re);
      const c = n.value.trim();
      if (!c) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      g || (o.value = []), P.value = null, r.value = !0;
      const k = ++Ne;
      (De = window.LuminaCompanion) == null || De.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let D;
      try {
        D = h.value ? Hs() : await Dn.list();
      } catch {
        if (k !== Ne) return;
        r.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (ht = window.LuminaCompanion) == null || ht.setState("calm", { message: a.value });
        return;
      }
      if (k !== Ne) return;
      if (!D.length) {
        r.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (zt = window.LuminaCompanion) == null || zt.setState("calm", { message: a.value });
        return;
      }
      L.value = D, r.value = !0, a.value = "", F.value = null, Ce.value = [], H.value = "", W.value = "", R.value = null, tt.clear(), te.value = null, Nt.value = "", xe.value = {
        localScanned: D.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: _e.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, l.value = c, u(), d("parse", "active", "正在拆解人物/地点/时间线索"), bt.value = 0;
      const p = new AbortController();
      Qe.value = p;
      const _ = /* @__PURE__ */ new Date(), B = `${_.getFullYear()}-${String(_.getMonth() + 1).padStart(2, "0")}-${String(_.getDate()).padStart(2, "0")}`, oe = performance.now(), ne = window.setInterval(() => {
        k === Ne && (bt.value = Math.round(performance.now() - oe));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let he = await Ee("start", { query: c, corrections: o.value, today: B }, p.signal);
        d("parse", "done", "线索条件已拆解");
        for (let Z = 0; he.phase === "tools"; Z++) {
          if (Z >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const ue = await Promise.all((he.calls ?? []).map(async (fe) => {
            let Ae, xt;
            if (fe.name === "search_memories") {
              const be = fe.args;
              i.value = "正在本机查找相关记录…", d("search", "active", _e.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), ot("think");
              const lt = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Ve = await rl(L.value, be, "hybrid", lt);
              if (Ae = Ve, k !== Ne) return { callId: fe.id, result: null };
              xe.value.localScanned = Math.max(xe.value.localScanned, Ve.searched), xe.value.localMatched = Math.max(xe.value.localMatched, Ve.total), xt = `检索 ${Ve.searched} 条，命中 ${Ve.total} 条，返回 ${Ve.matches.length} 条`, d("search", "done", `${Ve.matches.length} 条候选（${_e.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (fe.name === "get_memory") {
              i.value = "正在读取候选原文…", d("read", "active", `正在读取第 ${tt.size + 1} 条`);
              const be = L.value.find((lt) => lt.id === fe.args.id) ?? null;
              be && tt.add(be.id), xe.value.localRead = tt.size, Ae = { memory: be ? { ...be, generated: "" } : null }, xt = be ? `已读取 ${be.date} 的记录及 ${be.sources.length} 个来源字段` : "原始记录不存在", d("read", "done", `已精读 ${tt.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Ce.value.push({ name: fe.name, args: JSON.stringify(fe.args), result: xt, time: Math.round(performance.now() - oe) }), { callId: fe.id, result: Ae };
          }));
          if (k !== Ne) return;
          i.value = "正在对照原文，并检查引用和语义…", d("verify", "active", "逐字核验 + 独立零温审批中"), he = await Ee("continue", { sessionId: he.sessionId, results: ue }, p.signal);
        }
        if (k !== Ne) return;
        if (!he.result) throw new Error("没有收到完整的证据结果，请重试。");
        const An = new Map((h.value ? D : await Dn.list()).map((Z) => [Z.id, Z]));
        if (k !== Ne) return;
        let ms = 0;
        for (const Z of he.result.comparisons) {
          const ue = An.get(Z.memoryId);
          (!tt.has(Z.memoryId) || !ue || Z.sourceField && !ue.sources.some((fe) => fe.field === Z.sourceField && fe.origin === "user") || Z.sources.some((fe) => !fe.quote.trim() || Z.sourceField && fe.field !== Z.sourceField || !ue.sources.some((Ae) => Ae.field === fe.field && (Ae.origin === "user" || Ae.field === "record_date" && Ae.origin === "metadata" && Ae.text === fe.quote) && Ae.text.includes(fe.quote)))) && ms++;
        }
        if (ms)
          throw ot("stop", { rejected: he.result.rejected + ms }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        if (d("parse", "done"), tt.size && d("read", "done", `已精读 ${tt.size} 条`), d("verify", "done", `放行 ${he.result.checkedQuotes} 处 / 拦截 ${he.result.rejected} 项`), F.value = he.result, L.value = D.map((Z) => An.get(Z.id) ?? Z), H.value = ((ze = he.result.candidates[0]) == null ? void 0 : ze.memoryId) ?? "", We.value) {
          const Z = wt.value.find((ue) => ue.id === We.value);
          if (Z) {
            const ue = An.get(Z.memoryId) ?? (H.value ? An.get(H.value) : void 0);
            if (ue) {
              const Ae = es(ue), xt = he.result.comparisons.filter((be) => be.memoryId === ue.id).flatMap((be) => {
                var Ve;
                const lt = ((Ve = he.result.clues.find((On) => On.id === be.clueId)) == null ? void 0 : Ve.text) ?? "";
                return be.sources.map((On) => ({ clue: lt, field: On.field, quote: On.quote, status: be.status }));
              });
              Us({
                ...Z,
                memoryId: ue.id,
                memoryDate: ue.date,
                memoryTitle: ue.title,
                fingerprint: Ae,
                verdictStatus: he.result.status,
                quotes: xt.length ? xt : Z.quotes
              }), dt();
            }
            st.value = { ...st.value, [Z.id]: "刚刚复核" };
            const fe = ((Tn = Ye.value[Z.id]) == null ? void 0 : Tn.reason) ?? "原文指纹一致 · 引文有效";
            Ze.value = `✓ 重新核验完成：《${Z.memoryTitle}》${fe}`, (xo = ($n = window.LuminaUI) == null ? void 0 : $n.toast) == null || xo.call($n, `重新核验完成：${fe}`);
          }
        }
        const { checkedQuotes: gs, rejected: vs } = he.result, ko = /* @__PURE__ */ new Set(), Mo = [], Cr = [...he.result.comparisons].sort((Z, ue) => +!!ue.sourceField - +!!Z.sourceField);
        for (const Z of Cr) for (const { field: ue, quote: fe } of Z.sources) {
          if (ue === "record_date") continue;
          const Ae = JSON.stringify([Z.memoryId, ue, fe]);
          if (ko.has(Ae)) continue;
          ko.add(Ae);
          const xt = Z.sourceField ? I(ue) + (Z.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + I(ue);
          Mo.push({ label: xt, onTrigger: () => {
            var be, lt, Ve;
            (be = window.LuminaCompanion) == null || be.collapse({ preserveResult: !0 }), (Ve = (lt = window.LuminaUI) == null ? void 0 : lt.openReviewChat) == null || Ve.call(lt, { instant: !0 }), Me(Z.memoryId, ue, fe);
          } });
        }
        if (ot(vs ? "stop" : gs ? "verified" : "calm", {
          accepted: gs,
          rejected: vs,
          actions: Mo,
          message: !vs && !gs ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !h.value) {
          const Z = he.result.candidates.filter(({ memoryId: ue }) => he.result.clues.some(({ id: fe }) => b(ue, fe))).map(({ memoryId: ue }) => ue);
          (So = window.LuminaCompanion) == null || So.rememberOralConflicts(Z);
        }
        i.value = `已完成 ${Ce.value.length} 次本地工具执行；${((performance.now() - oe) / 1e3).toFixed(1)} 秒。`;
      } catch (he) {
        if (k !== Ne) return;
        a.value = p.signal.aborted ? "已停止检索。" : he instanceof DOMException && he.name === "AbortError" ? "请求超时，请稍后重试。" : he instanceof Error ? he.message : "检索失败，请稍后重试。", ((Co = window.LuminaCompanion) == null ? void 0 : Co.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(ne), k === Ne && (bt.value = Math.round(performance.now() - oe), r.value = !1, Qe.value = null, We.value = null);
      }
    }
    function wo(g) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(g), s.value = "", Bt(!0);
    }
    function an(g) {
      h.value !== g && (P.value = null, je(), h.value = g, F.value = null, Ce.value = [], o.value = [], L.value = [], H.value = "", W.value = "", R.value = null, a.value = "", te.value = null, l.value = "", s.value = "", nt.value = [], n.value = h.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = h.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => an(!0) }), (g, c) => {
      var k, D;
      return E(), T("section", {
        class: Oe(["er-workspace", { "er-workspace--large": m.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        v("div", ou, [
          c[13] || (c[13] = v("div", null, [
            v("h2", null, "找回当时的原话。"),
            v("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          v("div", lu, [
            v("button", {
              class: Oe(["er-link er-onnx-btn", { active: _e.value }]),
              type: "button",
              disabled: r.value || K.value || Te.value,
              "aria-pressed": _e.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: ln
            }, $(Te.value ? `加载 ONNX 向量 ${Lt.value}%（首次下载缓存后秒开）…` : _e.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, ru),
            Te.value ? (E(), T("button", {
              key: 0,
              class: "er-link er-onnx-cancel",
              type: "button",
              onClick: Dt
            }, "取消")) : Q("", !0),
            v("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": m.value,
              onClick: C
            }, [...c[12] || (c[12] = [
              v("span", { "aria-hidden": "true" }, "Aa", -1),
              pe(" 大字阅读", -1)
            ])], 8, iu),
            v("button", {
              class: "er-link er-family-btn",
              type: "button",
              onClick: c[0] || (c[0] = (p) => N())
            }, "家庭追问卡"),
            v("button", {
              class: "er-link",
              type: "button",
              disabled: r.value || K.value,
              onClick: c[1] || (c[1] = (p) => an(!h.value))
            }, $(h.value ? "返回我的记录" : "试用合成案例"), 9, au)
          ])
        ]),
        Ke.value ? (E(), T("p", uu, $(Ke.value), 1)) : Q("", !0),
        h.value ? (E(), T("p", cu, "合成案例 · 现在查找的是样例日记。")) : Q("", !0),
        v("form", {
          class: "er-search",
          onSubmit: c[6] || (c[6] = Vt((p) => V.value ? Bt(!1) : ve(), ["prevent"]))
        }, [
          v("div", fu, [
            v("div", du, [
              c[14] || (c[14] = v("label", { for: "er-query" }, "回忆线索", -1)),
              v("span", {
                class: Oe(["er-engine-pill", { onnx: _e.value }])
              }, $(_e.value ? "端侧 BM25F + 512维 ONNX 神经语义已启用" : "默认已启用：端侧 BM25F + 96维概念混合检索"), 3)
            ]),
            v("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: r.value || K.value,
              "aria-pressed": "false",
              title: "端侧语音转写，音频只留在本机"
            }, [...c[15] || (c[15] = [
              v("svg", {
                class: "lm-ico",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.85",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              }, [
                v("path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" }),
                v("path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }),
                v("line", {
                  x1: "12",
                  y1: "19",
                  x2: "12",
                  y2: "22"
                })
              ], -1),
              pe(),
              v("span", null, "语音说线索", -1)
            ])], 8, hu)
          ]),
          Nn(v("textarea", {
            id: "er-query",
            "onUpdate:modelValue": c[2] || (c[2] = (p) => n.value = p),
            disabled: r.value || K.value,
            maxlength: "1000",
            rows: "1",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onInput: c[3] || (c[3] = (p) => G(p.target)),
            onKeydown: [
              c[4] || (c[4] = Zo(Vt((p) => V.value ? Bt(!1) : ve(), ["ctrl", "prevent"]), ["enter"])),
              c[5] || (c[5] = Zo(Vt((p) => V.value ? Bt(!1) : ve(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, pu), [
            [Is, n.value]
          ]),
          c[17] || (c[17] = v("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          v("div", mu, [
            v("div", gu, [
              v("button", {
                id: "erAiSearchBtn",
                class: Oe(V.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: r.value || K.value
              }, $(r.value ? "正在核对…" : V.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, vu),
              v("button", {
                id: "erLocalSearchBtn",
                class: Oe(V.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: r.value || K.value || Te.value,
                onClick: ve
              }, $(K.value ? "正在本机查找…" : V.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, yu),
              r.value ? (E(), T("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: je
              }, "停止")) : Q("", !0)
            ]),
            v("p", _u, $(V.value ? "AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。" : "当前离线，可用「本机查找」读取这台设备上的原文。"), 1)
          ]),
          v("div", bu, [
            c[16] || (c[16] = v("span", { class: "er-quick-label" }, "试试问", -1)),
            (E(!0), T(J, null, me(j.value, (p, _) => (E(), T("button", {
              key: _,
              class: "er-quick-pill",
              type: "button",
              disabled: r.value || K.value,
              title: p.text,
              onClick: (B) => le(p)
            }, [
              v("b", null, $(p.tag), 1)
            ], 8, wu))), 128))
          ])
        ], 32),
        v("p", xu, $(i.value), 1),
        P.value ? (E(), T("section", Su, [
          v("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: z,
            tabindex: "-1"
          }, [
            c[18] || (c[18] = pe("本机候选原文 ", -1)),
            v("span", null, $(P.value.memories.length) + " 条", 1)
          ], 512),
          v("p", Cu, "线索「" + $(P.value.query) + "」 · 由你阅读并判断。", 1),
          P.value.memories.length ? Q("", !0) : (E(), T("p", ku, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (E(!0), T(J, null, me(P.value.memories, (p, _) => (E(), T("details", {
            key: p.id,
            open: _ === 0,
            class: "er-local-record"
          }, [
            v("summary", null, [
              v("time", {
                datetime: p.date
              }, $(p.date), 9, Eu),
              v("strong", null, $(p.title), 1)
            ]),
            (E(!0), T(J, null, me(p.sources, (B) => (E(), T("div", {
              key: B.field
            }, [
              v("h4", null, $(I(B.field)), 1),
              v("p", null, $(B.text), 1)
            ]))), 128))
          ], 8, Mu))), 128))
        ])) : Q("", !0),
        (r.value || F.value) && nt.value.length ? (E(), T("div", Iu, [
          v("div", Tu, [
            v("span", null, $(r.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            v("span", $u, $((bt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          v("ol", Au, [
            (E(!0), T(J, null, me(nt.value, (p) => (E(), T("li", {
              key: p.key,
              class: Oe(["er-step", p.state])
            }, [
              c[19] || (c[19] = v("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              v("div", Ou, [
                v("strong", null, $(p.label), 1),
                v("span", null, $(p.detail), 1)
              ])
            ], 2))), 128))
          ]),
          v("div", Ru, [
            v("div", Fu, [
              v("small", null, "端侧检索 (" + $(xe.value.engine) + ")", 1),
              v("strong", null, "本机扫描 " + $(xe.value.localScanned) + " 条 · 命中 " + $(xe.value.localMatched) + " 条 · 精读 " + $(xe.value.localRead) + " 条", 1)
            ]),
            v("div", Lu, [
              c[20] || (c[20] = v("small", null, "云端请求数据", -1)),
              v("strong", null, $(ho(xe.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            v("div", Nu, [
              c[21] || (c[21] = v("small", null, "多模态隐私边界", -1)),
              v("strong", null, "音频上传 " + $(xe.value.audioUploads) + " 次 · 原图上传 " + $(xe.value.photoUploads) + " 张", 1)
            ]),
            v("div", Du, [
              c[22] || (c[22] = v("small", null, "逐字引文校验", -1)),
              F.value ? (E(), T("strong", Bu, "放行 " + $(F.value.checkedQuotes) + " 处 · 拦截 " + $(F.value.rejected) + " 项", 1)) : (E(), T("strong", Pu, "等待核验裁决"))
            ])
          ])
        ])) : Q("", !0),
        a.value ? (E(), T("p", ju, $(a.value), 1)) : Q("", !0),
        U.value ? (E(), T("div", Vu, [
          c[23] || (c[23] = v("div", null, [
            v("strong", null, "没找到完全对上的原词？"),
            v("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          v("button", {
            class: "er-link",
            type: "button",
            onClick: Xe
          }, "开启端侧语义并重检")
        ])) : Q("", !0),
        F.value ? (E(), T("div", qu, [
          v("div", null, [
            v("h3", null, $(A.value), 1),
            v("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + $(F.value.rejected ? `有 ${F.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          w.value ? (E(), T("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!te.value,
            onClick: yr
          }, $(te.value ? "收起对照" : "对照两条记录"), 9, Hu)) : Q("", !0)
        ])) : Q("", !0),
        Ce.value.length ? (E(), T("details", Uu, [
          v("summary", null, [
            pe("为什么这样判断 · 查看真实工具执行（" + $(Ce.value.length) + " 次", 1),
            F.value ? (E(), T(J, { key: 0 }, [
              pe(" · 放行 " + $(F.value.checkedQuotes) + " 处引文 / 拦截 " + $(F.value.rejected) + " 项未过审断言", 1)
            ], 64)) : Q("", !0),
            c[24] || (c[24] = pe("）", -1))
          ]),
          v("ol", null, [
            (E(!0), T(J, null, me(Ce.value, (p, _) => (E(), T("li", { key: _ }, [
              v("strong", null, "Step " + $(_ + 1) + " · " + $(p.name), 1),
              v("span", null, $(p.result) + " · " + $(p.time) + "ms", 1),
              v("code", null, $(p.args), 1)
            ]))), 128))
          ]),
          c[25] || (c[25] = v("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : Q("", !0),
        F.value && w.value ? Nn((E(), T("section", Ku, [
          c[27] || (c[27] = v("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          te.value ? (E(), T("div", Wu, [
            (E(), T(J, null, me([0, 1], (p) => v("div", {
              key: p,
              class: "er-compare-picker"
            }, [
              v("label", {
                for: `er-compare-record-${p}`
              }, $(p === 0 ? "第一条记录" : "第二条记录"), 9, Xu),
              v("select", {
                id: `er-compare-record-${p}`,
                value: te.value[p],
                onChange: (_) => _r(p, _)
              }, [
                (E(!0), T(J, null, me(x.value, (_) => (E(), T("option", {
                  key: _.memoryId,
                  value: _.memoryId,
                  disabled: _.memoryId === te.value[1 - p]
                }, $(_.memory.date) + " · " + $(_.memory.title), 9, Gu))), 128))
              ], 40, zu)
            ])), 64))
          ])) : Q("", !0),
          v("div", Ju, [
            (E(!0), T(J, null, me(F.value.clues, (p) => (E(), T("button", {
              key: p.id,
              class: Oe(["er-clue", { active: W.value === p.id }]),
              type: "button",
              "aria-pressed": W.value === p.id,
              onClick: (_) => po(p.id)
            }, $(p.text), 11, Qu))), 128))
          ]),
          (E(!0), T(J, null, me(F.value.clues, (p) => (E(), T("article", {
            key: p.id,
            class: Oe(["er-compare-row", { "er-compare-row-active": W.value === p.id }])
          }, [
            v("h4", null, $(p.text), 1),
            (E(!0), T(J, null, me(S.value, (_) => {
              var B, oe, ne;
              return E(), T("div", {
                key: _.id,
                class: "er-proof er-compare-side"
              }, [
                v("div", Yu, [
                  v("span", Zu, $(_.date), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": ((B = ft(_.id, p.id)) == null ? void 0 : B.status) ?? "unknown"
                  }, $(Wt(_.id, p.id)), 9, ec)
                ]),
                (E(!0), T(J, null, me(((oe = ft(_.id, p.id)) == null ? void 0 : oe.sources) ?? [], (re, $e) => {
                  var De;
                  return E(), T("blockquote", {
                    key: $e,
                    class: "er-quote-clickable",
                    onClick: (ht) => Me(_.id, re.field, re.quote)
                  }, [
                    v("span", {
                      class: "er-ink-quote",
                      "data-status": (De = ft(_.id, p.id)) == null ? void 0 : De.status
                    }, $(re.quote), 9, nc),
                    v("cite", null, [
                      pe($(I(re.field)) + " · 已核对逐字引用 ", 1),
                      v("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Vt((ht) => Me(_.id, re.field, re.quote), ["stop"])
                      }, "定位原文 ↗", 8, sc)
                    ])
                  ], 8, tc);
                }), 128)),
                (ne = ft(_.id, p.id)) != null && ne.sources.length ? Q("", !0) : (E(), T("p", oc, "这条记录没有可引用的原文依据。")),
                v("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${_.date} ${_.title} 的原文`,
                  onClick: (re) => br(_.id)
                }, [...c[26] || (c[26] = [
                  pe("查看原文 ", -1),
                  v("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, lc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [va, te.value]
        ]) : Q("", !0),
        F.value ? (E(), T("div", rc, [
          v("aside", ic, [
            c[29] || (c[29] = v("h3", null, "你的线索", -1)),
            c[30] || (c[30] = v("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (E(!0), T(J, null, me(F.value.clues, (p) => (E(), T("button", {
              key: p.id,
              class: Oe(["er-clue", { active: W.value === p.id }]),
              "aria-pressed": W.value === p.id,
              onClick: (_) => po(p.id)
            }, $(p.text), 11, ac))), 128)),
            o.value.length ? (E(), T("div", uc, [
              c[28] || (c[28] = v("h4", null, "本轮纠正", -1)),
              (E(!0), T(J, null, me(o.value, (p, _) => (E(), T("p", { key: _ }, $(p), 1))), 128))
            ])) : Q("", !0)
          ]),
          v("section", cc, [
            v("h3", null, [
              c[31] || (c[31] = pe("候选记忆 ", -1)),
              v("span", null, $(x.value.length), 1)
            ]),
            x.value.length ? Q("", !0) : (E(), T("p", fc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (E(!0), T(J, null, me(x.value, (p) => (E(), T("button", {
              key: p.memoryId,
              class: Oe(["er-memory", { active: H.value === p.memoryId }]),
              "aria-pressed": H.value === p.memoryId,
              onClick: (_) => hs(p.memoryId)
            }, [
              v("span", hc, $(p.memory.date), 1),
              v("strong", null, $(p.memory.title), 1),
              v("span", pc, [
                pe($(p.supported) + " 条线索有支持 · " + $(p.conflicts) + " 条明确冲突", 1),
                F.value.clues.some((_) => b(p.memoryId, _.id)) ? (E(), T(J, { key: 0 }, [
                  pe(" · 有相反讲述")
                ], 64)) : Q("", !0)
              ]),
              (E(!0), T(J, null, me(F.value.clues.filter((_) => !W.value || _.id === W.value), (_) => {
                var B;
                return E(), T("span", {
                  key: _.id,
                  class: "er-matrix"
                }, [
                  v("span", null, $(_.text), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": ((B = ft(p.memoryId, _.id)) == null ? void 0 : B.status) ?? "unknown"
                  }, $(Wt(p.memoryId, _.id)), 9, mc)
                ]);
              }), 128))
            ], 10, dc))), 128))
          ]),
          v("section", {
            ref_key: "originalPanel",
            ref: ge,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            v("div", gc, [
              c[32] || (c[32] = v("h3", { style: { margin: "0" } }, "原始证据", -1)),
              y.value && !h.value ? (E(), T("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: c[7] || (c[7] = (p) => N(y.value.id))
              }, "家庭追问卡")) : Q("", !0)
            ]),
            y.value ? (E(), T(J, { key: 0 }, [
              v("p", vc, $(y.value.date) + " · " + $(y.value.id), 1),
              (E(!0), T(J, null, me(q.value, (p) => {
                var _;
                return E(), T("article", {
                  key: JSON.stringify([p.clueId, p.sourceField]),
                  class: "er-proof"
                }, [
                  v("h4", null, [
                    pe($((_ = F.value.clues.find((B) => B.id === p.clueId)) == null ? void 0 : _.text), 1),
                    p.sourceField ? (E(), T(J, { key: 0 }, [
                      pe(" · " + $(I(p.sourceField)), 1)
                    ], 64)) : Q("", !0)
                  ]),
                  v("span", {
                    class: "er-tag",
                    "data-status": p.status
                  }, $(p.sourceField ? O[p.status] : Wt(p.memoryId, p.clueId)), 9, yc),
                  !p.sourceField && b(p.memoryId, p.clueId) ? (E(), T("p", _c, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : p.status === "unknown" ? (E(), T("p", bc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : Q("", !0),
                  (E(!0), T(J, null, me(p.sources, (B, oe) => (E(), T("blockquote", {
                    key: oe,
                    class: "er-quote-clickable",
                    onClick: (ne) => Me(y.value.id, B.field, B.quote)
                  }, [
                    v("span", null, $(B.quote), 1),
                    v("cite", null, [
                      pe($(I(B.field)) + " · 已核对逐字引用 ", 1),
                      v("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Vt((ne) => Me(y.value.id, B.field, B.quote), ["stop"])
                      }, "定位原文 ↗", 8, xc),
                      c[33] || (c[33] = pe()),
                      v("button", {
                        class: Oe(["er-link er-tts-btn", { active: Le.value.id === `ev-${y.value.id}-${oe}` && Le.value.state !== "idle" }]),
                        type: "button",
                        onClick: Vt((ne) => vo(`ev-${y.value.id}-${oe}`, B.quote), ["stop"])
                      }, $(yo(`ev-${y.value.id}-${oe}`)), 11, Sc)
                    ])
                  ], 8, wc))), 128))
                ]);
              }), 128)),
              v("details", {
                ref_key: "originalDetails",
                ref: Ue,
                class: "er-original"
              }, [
                c[35] || (c[35] = v("summary", null, "查看这条记录的完整来源", -1)),
                (E(!0), T(J, null, me(y.value.sources, (p) => (E(), T("div", {
                  key: p.field
                }, [
                  v("h4", null, [
                    pe($(I(p.field)) + " ", 1),
                    p.origin === "image_model" ? (E(), T("small", Cc, "未核对的 AI 观察")) : Q("", !0)
                  ]),
                  v("p", null, [
                    (E(!0), T(J, null, me(ke(p.text, p.field), (_, B) => (E(), T(J, { key: B }, [
                      _.hit ? (E(), T("mark", kc, $(_.text), 1)) : (E(), T(J, { key: 1 }, [
                        pe($(_.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                y.value.generated ? (E(), T("div", Mc, [
                  c[34] || (c[34] = v("h4", null, [
                    pe("AI 整理 / 保存正文 "),
                    v("small", null, "不作为用户原话证据")
                  ], -1)),
                  v("p", null, $(y.value.generated), 1)
                ])) : Q("", !0),
                y.value.sources.some((p) => p.origin === "user") ? Q("", !0) : (E(), T("p", Ec, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              v("div", Ic, [
                c[38] || (c[38] = v("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                v("div", Tc, [
                  Nn(v("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": c[8] || (c[8] = (p) => Pe.value = p),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [Is, Pe.value]
                  ]),
                  v("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: wr
                  }, [...c[36] || (c[36] = [
                    v("svg", {
                      class: "lm-ico",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.85",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "aria-hidden": "true"
                    }, [
                      v("path", { d: "M12 17v5" }),
                      v("path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" })
                    ], -1),
                    pe(),
                    v("span", null, "收入可核验回忆卡", -1)
                  ])])
                ]),
                Nt.value ? (E(), T("p", $c, [
                  pe($(Nt.value) + " ", 1),
                  on.value ? (E(), T("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: c[9] || (c[9] = (p) => go(on.value))
                  }, [...c[37] || (c[37] = [
                    Do('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])])) : Q("", !0)
                ])) : Q("", !0)
              ])
            ], 64)) : (E(), T("p", Ac, "选一条候选记录查看证据。"))
          ], 512)
        ])) : Q("", !0),
        F.value ? (E(), T("section", Oc, [
          v("h3", null, $(((k = F.value.clarification) == null ? void 0 : k.question) || "有什么线索需要调整？"), 1),
          v("div", Rc, [
            (E(!0), T(J, null, me(((D = F.value.clarification) == null ? void 0 : D.options) ?? [], (p, _) => (E(), T("button", {
              key: _,
              class: "er-option",
              disabled: r.value,
              onClick: (B) => wo(p.text)
            }, $(p.label), 9, Fc))), 128))
          ]),
          v("form", {
            onSubmit: c[11] || (c[11] = Vt((p) => s.value.trim() && wo(s.value.trim()), ["prevent"]))
          }, [
            c[40] || (c[40] = v("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            v("div", Lc, [
              Nn(v("input", {
                id: "er-correction",
                "onUpdate:modelValue": c[10] || (c[10] = (p) => s.value = p),
                disabled: r.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, Nc), [
                [Is, s.value]
              ]),
              v("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: r.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, [...c[39] || (c[39] = [
                v("svg", {
                  class: "lm-ico",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.85",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "aria-hidden": "true"
                }, [
                  v("path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" }),
                  v("path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }),
                  v("line", {
                    x1: "12",
                    y1: "19",
                    x2: "12",
                    y2: "22"
                  })
                ], -1),
                pe(),
                v("span", null, "语音纠正", -1)
              ])], 8, Dc),
              v("button", {
                class: "er-primary",
                disabled: r.value || !s.value.trim()
              }, "调整后重新查找", 8, Bc)
            ]),
            c[41] || (c[41] = v("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          c[42] || (c[42] = v("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : Q("", !0),
        wt.value.length ? (E(), T("section", Pc, [
          v("div", jc, [
            v("h3", null, [
              c[43] || (c[43] = pe("已保存的可核验回忆卡 ", -1)),
              v("span", null, $(wt.value.length), 1)
            ]),
            c[44] || (c[44] = v("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          Ze.value ? (E(), T("p", Vc, $(Ze.value), 1)) : Q("", !0),
          v("div", qc, [
            (E(!0), T(J, null, me(wt.value, (p) => {
              var _, B, oe;
              return E(), T("article", {
                key: p.id,
                class: "er-saved-card",
                "data-freshness": ((_ = Ye.value[p.id]) == null ? void 0 : _.state) ?? "valid"
              }, [
                v("div", Uc, [
                  v("span", Kc, $(p.memoryDate) + " · " + $(p.memoryTitle), 1),
                  v("span", {
                    class: "er-fresh-tag",
                    "data-state": We.value === p.id ? "verifying" : ((B = Ye.value[p.id]) == null ? void 0 : B.state) ?? "valid"
                  }, $(We.value === p.id ? "⟳ 正在重新核验原文与引文…" : (((oe = Ye.value[p.id]) == null ? void 0 : oe.reason) ?? "原文指纹一致 · 引文有效") + (st.value[p.id] ? " · " + st.value[p.id] : "")), 9, Wc)
                ]),
                v("p", Xc, "线索：" + $(p.query), 1),
                p.resolutionNote ? (E(), T("p", zc, "备注：" + $(p.resolutionNote), 1)) : Q("", !0),
                (E(!0), T(J, null, me(p.quotes.filter((ne) => ne.quote).slice(0, 2), (ne, re) => (E(), T("blockquote", {
                  key: re,
                  class: "er-saved-quote"
                }, "“" + $(ne.quote) + "”", 1))), 128)),
                v("div", Gc, [
                  p.quotes.some((ne) => ne.quote) ? (E(), T("button", {
                    key: 0,
                    class: Oe(["er-link er-tts-btn", { active: Le.value.id === `rc-${p.id}` && Le.value.state !== "idle" }]),
                    type: "button",
                    onClick: (ne) => vo(`rc-${p.id}`, `${p.memoryDate} ${p.memoryTitle}。` + p.quotes.filter((re) => re.quote).slice(0, 2).map((re) => re.quote).join("。"))
                  }, $(yo(`rc-${p.id}`)), 11, Jc)) : Q("", !0),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    disabled: r.value,
                    onClick: (ne) => ps(p)
                  }, $(We.value === p.id ? "核验中…" : "重新核验"), 9, Qc),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => go(p)
                  }, [...c[45] || (c[45] = [
                    Do('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])], 8, Yc),
                  p.demo ? Q("", !0) : (E(), T("button", {
                    key: 1,
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => xr(p)
                  }, "查看原文", 8, Zc)),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => Sr(p.id)
                  }, "删除", 8, ef)
                ])
              ], 8, Hc);
            }), 128))
          ])
        ])) : Q("", !0),
        l.value && !F.value && !r.value && !a.value ? (E(), T("p", tf, "上次线索：" + $(l.value), 1)) : Q("", !0)
      ], 2);
    };
  }
}), ul = document.getElementById("evidenceWorkspace");
ul && (Da(nf).mount(ul), window.LuminaEvidence = { version: "0.1.0" });
