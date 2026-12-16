/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Us(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const de = {}, Qt = [], Ht = () => {
}, al = () => !1, es = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ks = (e) => e.startsWith("onUpdate:"), ut = Object.assign, cl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Sr = Object.prototype.hasOwnProperty, ie = (e, t) => Sr.call(e, t), Q = Array.isArray, Yt = (e) => ts(e) === "[object Map]", ul = (e) => ts(e) === "[object Set]", ae = (e) => typeof e == "function", be = (e) => typeof e == "string", Ot = (e) => typeof e == "symbol", ye = (e) => e !== null && typeof e == "object", fl = (e) => (ye(e) || ae(e)) && ae(e.then) && ae(e.catch), dl = Object.prototype.toString, ts = (e) => dl.call(e), Cr = (e) => ts(e).slice(8, -1), hl = (e) => ts(e) === "[object Object]", Ws = (e) => be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, fn = /* @__PURE__ */ Us(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ns = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, kr = /-\w/g, Mt = ns(
  (e) => e.replace(kr, (t) => t.slice(1).toUpperCase())
), Mr = /\B([A-Z])/g, Rt = ns(
  (e) => e.replace(Mr, "-$1").toLowerCase()
), pl = ns((e) => e.charAt(0).toUpperCase() + e.slice(1)), vs = ns(
  (e) => e ? `on${pl(e)}` : ""
), kt = (e, t) => !Object.is(e, t), Pn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, ml = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Xs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let ko;
const ss = () => ko || (ko = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function zs(e) {
  if (Q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = be(s) ? $r(s) : zs(s);
      if (o)
        for (const l in o)
          t[l] = o[l];
    }
    return t;
  } else if (be(e) || ye(e))
    return e;
}
const Er = /;(?![^(]*\))/g, Ir = /:([^]+)/, Tr = /\/\*[^]*?\*\//g;
function $r(e) {
  const t = {};
  return e.replace(Tr, "").split(Er).forEach((n) => {
    if (n) {
      const s = n.split(Ir);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Le(e) {
  let t = "";
  if (be(e))
    t = e;
  else if (Q(e))
    for (let n = 0; n < e.length; n++) {
      const s = Le(e[n]);
      s && (t += s + " ");
    }
  else if (ye(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ar = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Or = /* @__PURE__ */ Us(Ar);
function gl(e) {
  return !!e || e === "";
}
const vl = (e) => !!(e && e.__v_isRef === !0), A = (e) => be(e) ? e : e == null ? "" : Q(e) || ye(e) && (e.toString === dl || !ae(e.toString)) ? vl(e) ? A(e.value) : JSON.stringify(e, yl, 2) : String(e), yl = (e, t) => vl(t) ? yl(e, t.value) : Yt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], l) => (n[ys(s, l) + " =>"] = o, n),
    {}
  )
} : ul(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ys(n))
} : Ot(t) ? ys(t) : ye(t) && !Q(t) && !hl(t) ? String(t) : t, ys = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ot(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ne;
class Rr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Ne, !t && Ne && (this.index = (Ne.scopes || (Ne.scopes = [])).push(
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
      const n = Ne;
      try {
        return Ne = this, t();
      } finally {
        Ne = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ne, Ne = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Ne = this.prevScope, this.prevScope = void 0);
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
function Fr() {
  return Ne;
}
let ue;
const _s = /* @__PURE__ */ new WeakSet();
class _l {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ne && Ne.active && Ne.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, _s.has(this) && (_s.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || wl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Mo(this), xl(this);
    const t = ue, n = Ye;
    ue = this, Ye = !0;
    try {
      return this.fn();
    } finally {
      Sl(this), ue = t, Ye = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Qs(t);
      this.deps = this.depsTail = void 0, Mo(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? _s.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Is(this) && this.run();
  }
  get dirty() {
    return Is(this);
  }
}
let bl = 0, dn, hn;
function wl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = hn, hn = e;
    return;
  }
  e.next = dn, dn = e;
}
function Gs() {
  bl++;
}
function Js() {
  if (--bl > 0)
    return;
  if (hn) {
    let t = hn;
    for (hn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; dn; ) {
    let t = dn;
    for (dn = void 0; t; ) {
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
function xl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Sl(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), Qs(s), Lr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function Is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Cl(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Cl(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === yn) || (e.globalVersion = yn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Is(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ue, s = Ye;
  ue = e, Ye = !0;
  try {
    xl(e);
    const o = e.fn(e._value);
    (t.version === 0 || kt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    ue = n, Ye = s, Sl(e), e.flags &= -3;
  }
}
function Qs(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      Qs(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Lr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ye = !0;
const kl = [];
function Et() {
  kl.push(Ye), Ye = !1;
}
function It() {
  const e = kl.pop();
  Ye = e === void 0 ? !0 : e;
}
function Mo(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ue;
    ue = void 0;
    try {
      t();
    } finally {
      ue = n;
    }
  }
}
let yn = 0;
class Nr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ys {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Ye || ue === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ue)
      n = this.activeLink = new Nr(ue, this), ue.deps ? (n.prevDep = ue.depsTail, ue.depsTail.nextDep = n, ue.depsTail = n) : ue.deps = ue.depsTail = n, Ml(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ue.depsTail, n.nextDep = void 0, ue.depsTail.nextDep = n, ue.depsTail = n, ue.deps === n && (ue.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, yn++, this.notify(t);
  }
  notify(t) {
    Gs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Js();
    }
  }
}
function Ml(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Ml(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ts = /* @__PURE__ */ new WeakMap(), Ut = Symbol(
  ""
), $s = Symbol(
  ""
), _n = Symbol(
  ""
);
function Ie(e, t, n) {
  if (Ye && ue) {
    let s = Ts.get(e);
    s || Ts.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new Ys()), o.map = s, o.key = n), o.track();
  }
}
function mt(e, t, n, s, o, l) {
  const r = Ts.get(e);
  if (!r) {
    yn++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (Gs(), t === "clear")
    r.forEach(i);
  else {
    const a = Q(e), h = a && Ws(n);
    if (a && n === "length") {
      const f = Number(s);
      r.forEach((m, C) => {
        (C === "length" || C === _n || !Ot(C) && C >= f) && i(m);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && i(r.get(n)), h && i(r.get(_n)), t) {
        case "add":
          a ? h && i(r.get("length")) : (i(r.get(Ut)), Yt(e) && i(r.get($s)));
          break;
        case "delete":
          a || (i(r.get(Ut)), Yt(e) && i(r.get($s)));
          break;
        case "set":
          Yt(e) && i(r.get(Ut));
          break;
      }
  }
  Js();
}
function zt(e) {
  const t = se(e);
  return t === e ? t : (Ie(t, "iterate", _n), ze(e) ? t : t.map(Se));
}
function os(e) {
  return Ie(e = se(e), "iterate", _n), e;
}
const Dr = {
  __proto__: null,
  [Symbol.iterator]() {
    return bs(this, Symbol.iterator, Se);
  },
  concat(...e) {
    return zt(this).concat(
      ...e.map((t) => Q(t) ? zt(t) : t)
    );
  },
  entries() {
    return bs(this, "entries", (e) => (e[1] = Se(e[1]), e));
  },
  every(e, t) {
    return ht(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ht(this, "filter", e, t, (n) => n.map(Se), arguments);
  },
  find(e, t) {
    return ht(this, "find", e, t, Se, arguments);
  },
  findIndex(e, t) {
    return ht(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ht(this, "findLast", e, t, Se, arguments);
  },
  findLastIndex(e, t) {
    return ht(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ht(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ws(this, "includes", e);
  },
  indexOf(...e) {
    return ws(this, "indexOf", e);
  },
  join(e) {
    return zt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ws(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ht(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return an(this, "pop");
  },
  push(...e) {
    return an(this, "push", e);
  },
  reduce(e, ...t) {
    return Eo(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Eo(this, "reduceRight", e, t);
  },
  shift() {
    return an(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ht(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return an(this, "splice", e);
  },
  toReversed() {
    return zt(this).toReversed();
  },
  toSorted(e) {
    return zt(this).toSorted(e);
  },
  toSpliced(...e) {
    return zt(this).toSpliced(...e);
  },
  unshift(...e) {
    return an(this, "unshift", e);
  },
  values() {
    return bs(this, "values", Se);
  }
};
function bs(e, t, n) {
  const s = os(e), o = s[t]();
  return s !== e && !ze(e) && (o._next = o.next, o.next = () => {
    const l = o._next();
    return l.done || (l.value = n(l.value)), l;
  }), o;
}
const Br = Array.prototype;
function ht(e, t, n, s, o, l) {
  const r = os(e), i = r !== e && !ze(e), a = r[t];
  if (a !== Br[t]) {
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
function Eo(e, t, n, s) {
  const o = os(e);
  let l = n;
  return o !== e && (ze(e) ? n.length > 3 && (l = function(r, i, a) {
    return n.call(this, r, i, a, e);
  }) : l = function(r, i, a) {
    return n.call(this, r, Se(i), a, e);
  }), o[t](l, ...s);
}
function ws(e, t, n) {
  const s = se(e);
  Ie(s, "iterate", _n);
  const o = s[t](...n);
  return (o === -1 || o === !1) && to(n[0]) ? (n[0] = se(n[0]), s[t](...n)) : o;
}
function an(e, t, n = []) {
  Et(), Gs();
  const s = se(e)[t].apply(e, n);
  return Js(), It(), s;
}
const Pr = /* @__PURE__ */ Us("__proto__,__v_isRef,__isVue"), El = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ot)
);
function jr(e) {
  Ot(e) || (e = String(e));
  const t = se(this);
  return Ie(t, "has", e), t.hasOwnProperty(e);
}
class Il {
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
      return s === (o ? l ? Jr : Ol : l ? Al : $l).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const r = Q(t);
    if (!o) {
      let a;
      if (r && (a = Dr[n]))
        return a;
      if (n === "hasOwnProperty")
        return jr;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Oe(t) ? t : s
    );
    if ((Ot(n) ? El.has(n) : Pr(n)) || (o || Ie(t, "get", n), l))
      return i;
    if (Oe(i)) {
      const a = r && Ws(n) ? i : i.value;
      return o && ye(a) ? Os(a) : a;
    }
    return ye(i) ? o ? Os(i) : Rl(i) : i;
  }
}
class Tl extends Il {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let l = t[n];
    if (!this._isShallow) {
      const a = Tt(l);
      if (!ze(s) && !Tt(s) && (l = se(l), s = se(s)), !Q(t) && Oe(l) && !Oe(s))
        return a || (l.value = s), !0;
    }
    const r = Q(t) && Ws(n) ? Number(n) < t.length : ie(t, n), i = Reflect.set(
      t,
      n,
      s,
      Oe(t) ? t : o
    );
    return t === se(o) && (r ? kt(s, l) && mt(t, "set", n, s) : mt(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = ie(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && mt(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Ot(n) || !El.has(n)) && Ie(t, "has", n), s;
  }
  ownKeys(t) {
    return Ie(
      t,
      "iterate",
      Q(t) ? "length" : Ut
    ), Reflect.ownKeys(t);
  }
}
class Vr extends Il {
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
const qr = /* @__PURE__ */ new Tl(), Hr = /* @__PURE__ */ new Vr(), Ur = /* @__PURE__ */ new Tl(!0);
const As = (e) => e, On = (e) => Reflect.getPrototypeOf(e);
function Kr(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, l = se(o), r = Yt(l), i = e === "entries" || e === Symbol.iterator && r, a = e === "keys" && r, h = o[e](...s), f = n ? As : t ? Kn : Se;
    return !t && Ie(
      l,
      "iterate",
      a ? $s : Ut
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
function Rn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Wr(e, t) {
  const n = {
    get(o) {
      const l = this.__v_raw, r = se(l), i = se(o);
      e || (kt(o, i) && Ie(r, "get", o), Ie(r, "get", i));
      const { has: a } = On(r), h = t ? As : e ? Kn : Se;
      if (a.call(r, o))
        return h(l.get(o));
      if (a.call(r, i))
        return h(l.get(i));
      l !== r && l.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && Ie(se(o), "iterate", Ut), o.size;
    },
    has(o) {
      const l = this.__v_raw, r = se(l), i = se(o);
      return e || (kt(o, i) && Ie(r, "has", o), Ie(r, "has", i)), o === i ? l.has(o) : l.has(o) || l.has(i);
    },
    forEach(o, l) {
      const r = this, i = r.__v_raw, a = se(i), h = t ? As : e ? Kn : Se;
      return !e && Ie(a, "iterate", Ut), i.forEach((f, m) => o.call(l, h(f), h(m), r));
    }
  };
  return ut(
    n,
    e ? {
      add: Rn("add"),
      set: Rn("set"),
      delete: Rn("delete"),
      clear: Rn("clear")
    } : {
      add(o) {
        !t && !ze(o) && !Tt(o) && (o = se(o));
        const l = se(this);
        return On(l).has.call(l, o) || (l.add(o), mt(l, "add", o, o)), this;
      },
      set(o, l) {
        !t && !ze(l) && !Tt(l) && (l = se(l));
        const r = se(this), { has: i, get: a } = On(r);
        let h = i.call(r, o);
        h || (o = se(o), h = i.call(r, o));
        const f = a.call(r, o);
        return r.set(o, l), h ? kt(l, f) && mt(r, "set", o, l) : mt(r, "add", o, l), this;
      },
      delete(o) {
        const l = se(this), { has: r, get: i } = On(l);
        let a = r.call(l, o);
        a || (o = se(o), a = r.call(l, o)), i && i.call(l, o);
        const h = l.delete(o);
        return a && mt(l, "delete", o, void 0), h;
      },
      clear() {
        const o = se(this), l = o.size !== 0, r = o.clear();
        return l && mt(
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
    n[o] = Kr(o, e, t);
  }), n;
}
function Zs(e, t) {
  const n = Wr(e, t);
  return (s, o, l) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    ie(n, o) && o in s ? n : s,
    o,
    l
  );
}
const Xr = {
  get: /* @__PURE__ */ Zs(!1, !1)
}, zr = {
  get: /* @__PURE__ */ Zs(!1, !0)
}, Gr = {
  get: /* @__PURE__ */ Zs(!0, !1)
};
const $l = /* @__PURE__ */ new WeakMap(), Al = /* @__PURE__ */ new WeakMap(), Ol = /* @__PURE__ */ new WeakMap(), Jr = /* @__PURE__ */ new WeakMap();
function Qr(e) {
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
function Yr(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Qr(Cr(e));
}
function Rl(e) {
  return Tt(e) ? e : eo(
    e,
    !1,
    qr,
    Xr,
    $l
  );
}
function Zr(e) {
  return eo(
    e,
    !1,
    Ur,
    zr,
    Al
  );
}
function Os(e) {
  return eo(
    e,
    !0,
    Hr,
    Gr,
    Ol
  );
}
function eo(e, t, n, s, o) {
  if (!ye(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const l = Yr(e);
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
function Zt(e) {
  return Tt(e) ? Zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Tt(e) {
  return !!(e && e.__v_isReadonly);
}
function ze(e) {
  return !!(e && e.__v_isShallow);
}
function to(e) {
  return e ? !!e.__v_raw : !1;
}
function se(e) {
  const t = e && e.__v_raw;
  return t ? se(t) : e;
}
function ei(e) {
  return !ie(e, "__v_skip") && Object.isExtensible(e) && ml(e, "__v_skip", !0), e;
}
const Se = (e) => ye(e) ? Rl(e) : e, Kn = (e) => ye(e) ? Os(e) : e;
function Oe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function X(e) {
  return ti(e, !1);
}
function ti(e, t) {
  return Oe(e) ? e : new ni(e, t);
}
class ni {
  constructor(t, n) {
    this.dep = new Ys(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : se(t), this._value = n ? t : Se(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || ze(t) || Tt(t);
    t = s ? t : se(t), kt(t, n) && (this._rawValue = t, this._value = s ? t : Se(t), this.dep.trigger());
  }
}
function si(e) {
  return Oe(e) ? e.value : e;
}
const oi = {
  get: (e, t, n) => t === "__v_raw" ? e : si(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Oe(o) && !Oe(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Fl(e) {
  return Zt(e) ? e : new Proxy(e, oi);
}
class li {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ys(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = yn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return wl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Cl(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function ri(e, t, n = !1) {
  let s, o;
  return ae(e) ? s = e : (s = e.get, o = e.set), new li(s, o, n);
}
const Fn = {}, Wn = /* @__PURE__ */ new WeakMap();
let Vt;
function ii(e, t = !1, n = Vt) {
  if (n) {
    let s = Wn.get(n);
    s || Wn.set(n, s = []), s.push(e);
  }
}
function ai(e, t, n = de) {
  const { immediate: s, deep: o, once: l, scheduler: r, augmentJob: i, call: a } = n, h = (F) => o ? F : ze(F) || o === !1 || o === 0 ? gt(F, 1) : gt(F);
  let f, m, C, k, N = !1, V = !1;
  if (Oe(e) ? (m = () => e.value, N = ze(e)) : Zt(e) ? (m = () => h(e), N = !0) : Q(e) ? (V = !0, N = e.some((F) => Zt(F) || ze(F)), m = () => e.map((F) => {
    if (Oe(F))
      return F.value;
    if (Zt(F))
      return h(F);
    if (ae(F))
      return a ? a(F, 2) : F();
  })) : ae(e) ? t ? m = a ? () => a(e, 2) : e : m = () => {
    if (C) {
      Et();
      try {
        C();
      } finally {
        It();
      }
    }
    const F = Vt;
    Vt = f;
    try {
      return a ? a(e, 3, [k]) : e(k);
    } finally {
      Vt = F;
    }
  } : m = Ht, t && o) {
    const F = m, H = o === !0 ? 1 / 0 : o;
    m = () => gt(F(), H);
  }
  const K = Fr(), P = () => {
    f.stop(), K && K.active && cl(K.effects, f);
  };
  if (l && t) {
    const F = t;
    t = (...H) => {
      F(...H), P();
    };
  }
  let z = V ? new Array(e.length).fill(Fn) : Fn;
  const L = (F) => {
    if (!(!(f.flags & 1) || !f.dirty && !F))
      if (t) {
        const H = f.run();
        if (o || N || (V ? H.some((W, ne) => kt(W, z[ne])) : kt(H, z))) {
          C && C();
          const W = Vt;
          Vt = f;
          try {
            const ne = [
              H,
              // pass undefined as the old value when it's changed for the first time
              z === Fn ? void 0 : V && z[0] === Fn ? [] : z,
              k
            ];
            z = H, a ? a(t, 3, ne) : (
              // @ts-expect-error
              t(...ne)
            );
          } finally {
            Vt = W;
          }
        }
      } else
        f.run();
  };
  return i && i(L), f = new _l(m), f.scheduler = r ? () => r(L, !1) : L, k = (F) => ii(F, !1, f), C = f.onStop = () => {
    const F = Wn.get(f);
    if (F) {
      if (a)
        a(F, 4);
      else
        for (const H of F) H();
      Wn.delete(f);
    }
  }, t ? s ? L(!0) : z = f.run() : r ? r(L.bind(null, !0), !0) : f.run(), P.pause = f.pause.bind(f), P.resume = f.resume.bind(f), P.stop = P, P;
}
function gt(e, t = 1 / 0, n) {
  if (t <= 0 || !ye(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Oe(e))
    gt(e.value, t, n);
  else if (Q(e))
    for (let s = 0; s < e.length; s++)
      gt(e[s], t, n);
  else if (ul(e) || Yt(e))
    e.forEach((s) => {
      gt(s, t, n);
    });
  else if (hl(e)) {
    for (const s in e)
      gt(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && gt(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Mn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    ls(o, t, n);
  }
}
function yt(e, t, n, s) {
  if (ae(e)) {
    const o = Mn(e, t, n, s);
    return o && fl(o) && o.catch((l) => {
      ls(l, t, n);
    }), o;
  }
  if (Q(e)) {
    const o = [];
    for (let l = 0; l < e.length; l++)
      o.push(yt(e[l], t, n, s));
    return o;
  }
}
function ls(e, t, n, s = !0) {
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
      Et(), Mn(l, null, 10, [
        e,
        a,
        h
      ]), It();
      return;
    }
  }
  ci(e, n, o, s, r);
}
function ci(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Ae = [];
let it = -1;
const en = [];
let St = null, Gt = 0;
const Ll = /* @__PURE__ */ Promise.resolve();
let Xn = null;
function qt(e) {
  const t = Xn || Ll;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ui(e) {
  let t = it + 1, n = Ae.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Ae[s], l = bn(o);
    l < e || l === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function no(e) {
  if (!(e.flags & 1)) {
    const t = bn(e), n = Ae[Ae.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= bn(n) ? Ae.push(e) : Ae.splice(ui(t), 0, e), e.flags |= 1, Nl();
  }
}
function Nl() {
  Xn || (Xn = Ll.then(Bl));
}
function fi(e) {
  Q(e) ? en.push(...e) : St && e.id === -1 ? St.splice(Gt + 1, 0, e) : e.flags & 1 || (en.push(e), e.flags |= 1), Nl();
}
function Io(e, t, n = it + 1) {
  for (; n < Ae.length; n++) {
    const s = Ae[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Ae.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Dl(e) {
  if (en.length) {
    const t = [...new Set(en)].sort(
      (n, s) => bn(n) - bn(s)
    );
    if (en.length = 0, St) {
      St.push(...t);
      return;
    }
    for (St = t, Gt = 0; Gt < St.length; Gt++) {
      const n = St[Gt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    St = null, Gt = 0;
  }
}
const bn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Bl(e) {
  try {
    for (it = 0; it < Ae.length; it++) {
      const t = Ae[it];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Mn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; it < Ae.length; it++) {
      const t = Ae[it];
      t && (t.flags &= -2);
    }
    it = -1, Ae.length = 0, Dl(), Xn = null, (Ae.length || en.length) && Bl();
  }
}
let Xe = null, Pl = null;
function zn(e) {
  const t = Xe;
  return Xe = e, Pl = e && e.type.__scopeId || null, t;
}
function di(e, t = Xe, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && Fo(-1);
    const l = zn(t);
    let r;
    try {
      r = e(...o);
    } finally {
      zn(l), s._d && Fo(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ln(e, t) {
  if (Xe === null)
    return e;
  const n = as(Xe), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [l, r, i, a = de] = t[o];
    l && (ae(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && gt(r), s.push({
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
function Bt(e, t, n, s) {
  const o = e.dirs, l = t && t.dirs;
  for (let r = 0; r < o.length; r++) {
    const i = o[r];
    l && (i.oldValue = l[r].value);
    let a = i.dir[s];
    a && (Et(), yt(a, n, 8, [
      e.el,
      i,
      e,
      t
    ]), It());
  }
}
const hi = Symbol("_vte"), pi = (e) => e.__isTeleport, mi = Symbol("_leaveCb");
function so(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, so(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function gi(e, t) {
  return ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ut({ name: e.name }, t, { setup: e })
  ) : e;
}
function vi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Gn = /* @__PURE__ */ new WeakMap();
function pn(e, t, n, s, o = !1) {
  if (Q(e)) {
    e.forEach(
      (N, V) => pn(
        N,
        t && (Q(t) ? t[V] : t),
        n,
        s,
        o
      )
    );
    return;
  }
  if (mn(s) && !o) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && pn(e, t, n, s.component.subTree);
    return;
  }
  const l = s.shapeFlag & 4 ? as(s.component) : s.el, r = o ? null : l, { i, r: a } = e, h = t && t.r, f = i.refs === de ? i.refs = {} : i.refs, m = i.setupState, C = se(m), k = m === de ? al : (N) => ie(C, N);
  if (h != null && h !== a) {
    if (To(t), be(h))
      f[h] = null, k(h) && (m[h] = null);
    else if (Oe(h)) {
      h.value = null;
      const N = t;
      N.k && (f[N.k] = null);
    }
  }
  if (ae(a))
    Mn(a, i, 12, [r, f]);
  else {
    const N = be(a), V = Oe(a);
    if (N || V) {
      const K = () => {
        if (e.f) {
          const P = N ? k(a) ? m[a] : f[a] : a.value;
          if (o)
            Q(P) && cl(P, l);
          else if (Q(P))
            P.includes(l) || P.push(l);
          else if (N)
            f[a] = [l], k(a) && (m[a] = f[a]);
          else {
            const z = [l];
            a.value = z, e.k && (f[e.k] = z);
          }
        } else N ? (f[a] = r, k(a) && (m[a] = r)) : V && (a.value = r, e.k && (f[e.k] = r));
      };
      if (r) {
        const P = () => {
          K(), Gn.delete(e);
        };
        P.id = -1, Gn.set(e, P), je(P, n);
      } else
        To(e), K();
    }
  }
}
function To(e) {
  const t = Gn.get(e);
  t && (t.flags |= 8, Gn.delete(e));
}
ss().requestIdleCallback;
ss().cancelIdleCallback;
const mn = (e) => !!e.type.__asyncLoader, yi = (e) => e.type.__isKeepAlive;
function _i(e, t, n = At, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...r) => {
      Et();
      const i = io(n), a = yt(t, n, e, r);
      return i(), It(), a;
    });
    return s ? o.unshift(l) : o.push(l), l;
  }
}
const jl = (e) => (t, n = At) => {
  (!xn || e === "sp") && _i(e, (...s) => t(...s), n);
}, bi = jl("m"), wi = jl("um"), xi = Symbol.for("v-ndc");
function pe(e, t, n, s) {
  let o;
  const l = n, r = Q(e);
  if (r || be(e)) {
    const i = r && Zt(e);
    let a = !1, h = !1;
    i && (a = !ze(e), h = Tt(e), e = os(e)), o = new Array(e.length);
    for (let f = 0, m = e.length; f < m; f++)
      o[f] = t(
        a ? h ? Kn(Se(e[f])) : Se(e[f]) : e[f],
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
const Rs = (e) => e ? tr(e) ? as(e) : Rs(e.parent) : null, gn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ut(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Rs(e.parent),
    $root: (e) => Rs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      no(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = qt.bind(e.proxy)),
    $watch: (e) => Ht
  })
), xs = (e, t) => e !== de && !e.__isScriptSetup && ie(e, t), Si = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: l, accessCache: r, type: i, appContext: a } = e;
    let h;
    if (t[0] !== "$") {
      const k = r[t];
      if (k !== void 0)
        switch (k) {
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
        if (xs(s, t))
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
    const f = gn[t];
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
    return xs(o, t) ? (o[t] = n, !0) : ie(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: l, type: r }
  }, i) {
    let a, h;
    return !!(n[i] || xs(t, i) || (a = l[0]) && ie(a, i) || ie(s, i) || ie(gn, i) || ie(o.config.globalProperties, i) || (h = r.__cssModules) && h[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ie(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Vl() {
  return {
    app: null,
    config: {
      isNativeTag: al,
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
let Ci = 0;
function ki(e, t) {
  return function(s, o = null) {
    ae(s) || (s = ut({}, s)), o != null && !ye(o) && (o = null);
    const l = Vl(), r = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const h = l.app = {
      _uid: Ci++,
      _component: s,
      _props: o,
      _container: null,
      _context: l,
      _instance: null,
      version: ca,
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
          const k = h._ceVNode || ct(s, o);
          return k.appContext = l, C === !0 ? C = "svg" : C === !1 && (C = void 0), e(k, f, C), a = !0, h._container = f, f.__vue_app__ = h, as(k.component);
        }
      },
      onUnmount(f) {
        i.push(f);
      },
      unmount() {
        a && (yt(
          i,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(f, m) {
        return l.provides[f] = m, h;
      },
      runWithContext(f) {
        const m = tn;
        tn = h;
        try {
          return f();
        } finally {
          tn = m;
        }
      }
    };
    return h;
  };
}
let tn = null;
function Mi(e, t, n = !1) {
  const s = sa();
  if (s || tn) {
    let o = tn ? tn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && ae(t) ? t.call(s && s.proxy) : t;
  }
}
const ql = {}, Hl = () => Object.create(ql), Ul = (e) => Object.getPrototypeOf(e) === ql;
function Ei(e, t, n, s = !1) {
  const o = {}, l = Hl();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Kl(e, t, o, l);
  for (const r in e.propsOptions[0])
    r in o || (o[r] = void 0);
  n ? e.props = s ? o : Zr(o) : e.type.props ? e.props = o : e.props = l, e.attrs = l;
}
function Ii(e, t, n, s) {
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
        if (rs(e.emitsOptions, C))
          continue;
        const k = t[C];
        if (a)
          if (ie(l, C))
            k !== l[C] && (l[C] = k, h = !0);
          else {
            const N = Mt(C);
            o[N] = Fs(
              a,
              i,
              N,
              k,
              e,
              !1
            );
          }
        else
          k !== l[C] && (l[C] = k, h = !0);
      }
    }
  } else {
    Kl(e, t, o, l) && (h = !0);
    let f;
    for (const m in i)
      (!t || // for camelCase
      !ie(t, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Rt(m)) === m || !ie(t, f))) && (a ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[f] !== void 0) && (o[m] = Fs(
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
  h && mt(e.attrs, "set", "");
}
function Kl(e, t, n, s) {
  const [o, l] = e.propsOptions;
  let r = !1, i;
  if (t)
    for (let a in t) {
      if (fn(a))
        continue;
      const h = t[a];
      let f;
      o && ie(o, f = Mt(a)) ? !l || !l.includes(f) ? n[f] = h : (i || (i = {}))[f] = h : rs(e.emitsOptions, a) || (!(a in s) || h !== s[a]) && (s[a] = h, r = !0);
    }
  if (l) {
    const a = se(n), h = i || de;
    for (let f = 0; f < l.length; f++) {
      const m = l[f];
      n[m] = Fs(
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
function Fs(e, t, n, s, o, l) {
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
          const f = io(o);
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
    ] && (s === "" || s === Rt(n)) && (s = !0));
  }
  return s;
}
function Ti(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const l = e.props, r = {}, i = [];
  if (!l)
    return ye(e) && s.set(e, Qt), Qt;
  if (Q(l))
    for (let h = 0; h < l.length; h++) {
      const f = Mt(l[h]);
      $o(f) && (r[f] = de);
    }
  else if (l)
    for (const h in l) {
      const f = Mt(h);
      if ($o(f)) {
        const m = l[h], C = r[f] = Q(m) || ae(m) ? { type: m } : ut({}, m), k = C.type;
        let N = !1, V = !0;
        if (Q(k))
          for (let K = 0; K < k.length; ++K) {
            const P = k[K], z = ae(P) && P.name;
            if (z === "Boolean") {
              N = !0;
              break;
            } else z === "String" && (V = !1);
          }
        else
          N = ae(k) && k.name === "Boolean";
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
function $o(e) {
  return e[0] !== "$" && !fn(e);
}
const oo = (e) => e === "_" || e === "_ctx" || e === "$stable", lo = (e) => Q(e) ? e.map(at) : [at(e)], $i = (e, t, n) => {
  if (t._n)
    return t;
  const s = di((...o) => lo(t(...o)), n);
  return s._c = !1, s;
}, Wl = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (oo(o)) continue;
    const l = e[o];
    if (ae(l))
      t[o] = $i(o, l, s);
    else if (l != null) {
      const r = lo(l);
      t[o] = () => r;
    }
  }
}, Xl = (e, t) => {
  const n = lo(t);
  e.slots.default = () => n;
}, zl = (e, t, n) => {
  for (const s in t)
    (n || !oo(s)) && (e[s] = t[s]);
}, Ai = (e, t, n) => {
  const s = e.slots = Hl();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (zl(s, t, n), n && ml(s, "_", o, !0)) : Wl(t, s);
  } else t && Xl(e, t);
}, Oi = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let l = !0, r = de;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? l = !1 : zl(o, t, n) : (l = !t.$stable, Wl(t, o)), r = t;
  } else t && (Xl(e, t), r = { default: 1 });
  if (l)
    for (const i in o)
      !oo(i) && r[i] == null && delete o[i];
}, je = zi;
function Ri(e) {
  return Fi(e);
}
function Fi(e, t) {
  const n = ss();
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
    setScopeId: k = Ht,
    insertStaticContent: N
  } = e, V = (c, d, y, w = null, b = null, x = null, O = void 0, E = null, $ = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !cn(c, d) && (w = nt(c), De(c, b, x, !0), c = null), d.patchFlag === -2 && ($ = !1, d.dynamicChildren = null);
    const { type: _, ref: q, shapeFlag: R } = d;
    switch (_) {
      case is:
        K(c, d, y, w);
        break;
      case $t:
        P(c, d, y, w);
        break;
      case jn:
        c == null && z(d, y, w, O);
        break;
      case J:
        Ze(
          c,
          d,
          y,
          w,
          b,
          x,
          O,
          E,
          $
        );
        break;
      default:
        R & 1 ? H(
          c,
          d,
          y,
          w,
          b,
          x,
          O,
          E,
          $
        ) : R & 6 ? we(
          c,
          d,
          y,
          w,
          b,
          x,
          O,
          E,
          $
        ) : (R & 64 || R & 128) && _.process(
          c,
          d,
          y,
          w,
          b,
          x,
          O,
          E,
          $,
          ot
        );
    }
    q != null && b ? pn(q, c && c.ref, x, d || c, !d) : q == null && c && c.ref != null && pn(c.ref, null, x, c, !0);
  }, K = (c, d, y, w) => {
    if (c == null)
      s(
        d.el = i(d.children),
        y,
        w
      );
    else {
      const b = d.el = c.el;
      d.children !== c.children && h(b, d.children);
    }
  }, P = (c, d, y, w) => {
    c == null ? s(
      d.el = a(d.children || ""),
      y,
      w
    ) : d.el = c.el;
  }, z = (c, d, y, w) => {
    [c.el, c.anchor] = N(
      c.children,
      d,
      y,
      w,
      c.el,
      c.anchor
    );
  }, L = ({ el: c, anchor: d }, y, w) => {
    let b;
    for (; c && c !== d; )
      b = C(c), s(c, y, w), c = b;
    s(d, y, w);
  }, F = ({ el: c, anchor: d }) => {
    let y;
    for (; c && c !== d; )
      y = C(c), o(c), c = y;
    o(d);
  }, H = (c, d, y, w, b, x, O, E, $) => {
    if (d.type === "svg" ? O = "svg" : d.type === "math" && (O = "mathml"), c == null)
      W(
        d,
        y,
        w,
        b,
        x,
        O,
        E,
        $
      );
    else {
      const _ = c.el && c.el._isVueCE ? c.el : null;
      try {
        _ && _._beginPatch(), qe(
          c,
          d,
          b,
          x,
          O,
          E,
          $
        );
      } finally {
        _ && _._endPatch();
      }
    }
  }, W = (c, d, y, w, b, x, O, E) => {
    let $, _;
    const { props: q, shapeFlag: R, transition: j, dirs: U } = c;
    if ($ = c.el = r(
      c.type,
      x,
      q && q.is,
      q
    ), R & 8 ? f($, c.children) : R & 16 && me(
      c.children,
      $,
      null,
      w,
      b,
      Ss(c, x),
      O,
      E
    ), U && Bt(c, null, w, "created"), ne($, c, c.scopeId, O, w), q) {
      for (const oe in q)
        oe !== "value" && !fn(oe) && l($, oe, null, q[oe], x, w);
      "value" in q && l($, "value", null, q.value, x), (_ = q.onVnodeBeforeMount) && rt(_, w, c);
    }
    U && Bt(c, null, w, "beforeMount");
    const G = Li(b, j);
    G && j.beforeEnter($), s($, d, y), ((_ = q && q.onVnodeMounted) || G || U) && je(() => {
      _ && rt(_, w, c), G && j.enter($), U && Bt(c, null, w, "mounted");
    }, b);
  }, ne = (c, d, y, w, b) => {
    if (y && k(c, y), w)
      for (let x = 0; x < w.length; x++)
        k(c, w[x]);
    if (b) {
      let x = b.subTree;
      if (d === x || Ql(x.type) && (x.ssContent === d || x.ssFallback === d)) {
        const O = b.vnode;
        ne(
          c,
          O,
          O.scopeId,
          O.slotScopeIds,
          b.parent
        );
      }
    }
  }, me = (c, d, y, w, b, x, O, E, $ = 0) => {
    for (let _ = $; _ < c.length; _++) {
      const q = c[_] = E ? Ct(c[_]) : at(c[_]);
      V(
        null,
        q,
        d,
        y,
        w,
        b,
        x,
        O,
        E
      );
    }
  }, qe = (c, d, y, w, b, x, O) => {
    const E = d.el = c.el;
    let { patchFlag: $, dynamicChildren: _, dirs: q } = d;
    $ |= c.patchFlag & 16;
    const R = c.props || de, j = d.props || de;
    let U;
    if (y && Pt(y, !1), (U = j.onVnodeBeforeUpdate) && rt(U, y, d, c), q && Bt(d, c, y, "beforeUpdate"), y && Pt(y, !0), (R.innerHTML && j.innerHTML == null || R.textContent && j.textContent == null) && f(E, ""), _ ? Ce(
      c.dynamicChildren,
      _,
      E,
      y,
      w,
      Ss(d, b),
      x
    ) : O || et(
      c,
      d,
      E,
      null,
      y,
      w,
      Ss(d, b),
      x,
      !1
    ), $ > 0) {
      if ($ & 16)
        Ge(E, R, j, y, b);
      else if ($ & 2 && R.class !== j.class && l(E, "class", null, j.class, b), $ & 4 && l(E, "style", R.style, j.style, b), $ & 8) {
        const G = d.dynamicProps;
        for (let oe = 0; oe < G.length; oe++) {
          const ee = G[oe], ge = R[ee], ke = j[ee];
          (ke !== ge || ee === "value") && l(E, ee, ge, ke, b, y);
        }
      }
      $ & 1 && c.children !== d.children && f(E, d.children);
    } else !O && _ == null && Ge(E, R, j, y, b);
    ((U = j.onVnodeUpdated) || q) && je(() => {
      U && rt(U, y, d, c), q && Bt(d, c, y, "updated");
    }, w);
  }, Ce = (c, d, y, w, b, x, O) => {
    for (let E = 0; E < d.length; E++) {
      const $ = c[E], _ = d[E], q = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        $.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        ($.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !cn($, _) || // - In the case of a component, it could contain anything.
        $.shapeFlag & 198) ? m($.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      V(
        $,
        _,
        q,
        null,
        w,
        b,
        x,
        O,
        !0
      );
    }
  }, Ge = (c, d, y, w, b) => {
    if (d !== y) {
      if (d !== de)
        for (const x in d)
          !fn(x) && !(x in y) && l(
            c,
            x,
            d[x],
            null,
            b,
            w
          );
      for (const x in y) {
        if (fn(x)) continue;
        const O = y[x], E = d[x];
        O !== E && x !== "value" && l(c, x, E, O, b, w);
      }
      "value" in y && l(c, "value", d.value, y.value, b);
    }
  }, Ze = (c, d, y, w, b, x, O, E, $) => {
    const _ = d.el = c ? c.el : i(""), q = d.anchor = c ? c.anchor : i("");
    let { patchFlag: R, dynamicChildren: j, slotScopeIds: U } = d;
    U && (E = E ? E.concat(U) : U), c == null ? (s(_, y, w), s(q, y, w), me(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      y,
      q,
      b,
      x,
      O,
      E,
      $
    )) : R > 0 && R & 64 && j && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (Ce(
      c.dynamicChildren,
      j,
      y,
      b,
      x,
      O,
      E
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || b && d === b.subTree) && Gl(
      c,
      d,
      !0
      /* shallow */
    )) : et(
      c,
      d,
      y,
      q,
      b,
      x,
      O,
      E,
      $
    );
  }, we = (c, d, y, w, b, x, O, E, $) => {
    d.slotScopeIds = E, c == null ? d.shapeFlag & 512 ? b.ctx.activate(
      d,
      y,
      w,
      O,
      $
    ) : Te(
      d,
      y,
      w,
      b,
      x,
      O,
      $
    ) : Ft(c, d, $);
  }, Te = (c, d, y, w, b, x, O) => {
    const E = c.component = na(
      c,
      w,
      b
    );
    if (yi(c) && (E.ctx.renderer = ot), oa(E, !1, O), E.asyncDep) {
      if (b && b.registerDep(E, He, O), !c.el) {
        const $ = E.subTree = ct($t);
        P(null, $, d, y), c.placeholder = $.el;
      }
    } else
      He(
        E,
        c,
        d,
        y,
        b,
        x,
        O
      );
  }, Ft = (c, d, y) => {
    const w = d.component = c.component;
    if (Wi(c, d, y))
      if (w.asyncDep && !w.asyncResolved) {
        _t(w, d, y);
        return;
      } else
        w.next = d, w.update();
    else
      d.el = c.el, w.vnode = d;
  }, He = (c, d, y, w, b, x, O) => {
    const E = () => {
      if (c.isMounted) {
        let { next: R, bu: j, u: U, parent: G, vnode: oe } = c;
        {
          const Ue = Jl(c);
          if (Ue) {
            R && (R.el = oe.el, _t(c, R, O)), Ue.asyncDep.then(() => {
              c.isUnmounted || E();
            });
            return;
          }
        }
        let ee = R, ge;
        Pt(c, !1), R ? (R.el = oe.el, _t(c, R, O)) : R = oe, j && Pn(j), (ge = R.props && R.props.onVnodeBeforeUpdate) && rt(ge, G, R, oe), Pt(c, !0);
        const ke = Oo(c), Me = c.subTree;
        c.subTree = ke, V(
          Me,
          ke,
          // parent may have changed if it's in a teleport
          m(Me.el),
          // anchor may have changed if it's in a fragment
          nt(Me),
          c,
          b,
          x
        ), R.el = ke.el, ee === null && Xi(c, ke.el), U && je(U, b), (ge = R.props && R.props.onVnodeUpdated) && je(
          () => rt(ge, G, R, oe),
          b
        );
      } else {
        let R;
        const { el: j, props: U } = d, { bm: G, m: oe, parent: ee, root: ge, type: ke } = c, Me = mn(d);
        Pt(c, !1), G && Pn(G), !Me && (R = U && U.onVnodeBeforeMount) && rt(R, ee, d), Pt(c, !0);
        {
          ge.ce && // @ts-expect-error _def is private
          ge.ce._def.shadowRoot !== !1 && ge.ce._injectChildStyle(ke);
          const Ue = c.subTree = Oo(c);
          V(
            null,
            Ue,
            y,
            w,
            c,
            b,
            x
          ), d.el = Ue.el;
        }
        if (oe && je(oe, b), !Me && (R = U && U.onVnodeMounted)) {
          const Ue = d;
          je(
            () => rt(R, ee, Ue),
            b
          );
        }
        (d.shapeFlag & 256 || ee && mn(ee.vnode) && ee.vnode.shapeFlag & 256) && c.a && je(c.a, b), c.isMounted = !0, d = y = w = null;
      }
    };
    c.scope.on();
    const $ = c.effect = new _l(E);
    c.scope.off();
    const _ = c.update = $.run.bind($), q = c.job = $.runIfDirty.bind($);
    q.i = c, q.id = c.uid, $.scheduler = () => no(q), Pt(c, !0), _();
  }, _t = (c, d, y) => {
    d.component = c;
    const w = c.vnode.props;
    c.vnode = d, c.next = null, Ii(c, d.props, w, y), Oi(c, d.children, y), Et(), Io(c), It();
  }, et = (c, d, y, w, b, x, O, E, $ = !1) => {
    const _ = c && c.children, q = c ? c.shapeFlag : 0, R = d.children, { patchFlag: j, shapeFlag: U } = d;
    if (j > 0) {
      if (j & 128) {
        bt(
          _,
          R,
          y,
          w,
          b,
          x,
          O,
          E,
          $
        );
        return;
      } else if (j & 256) {
        xe(
          _,
          R,
          y,
          w,
          b,
          x,
          O,
          E,
          $
        );
        return;
      }
    }
    U & 8 ? (q & 16 && Re(_, b, x), R !== _ && f(y, R)) : q & 16 ? U & 16 ? bt(
      _,
      R,
      y,
      w,
      b,
      x,
      O,
      E,
      $
    ) : Re(_, b, x, !0) : (q & 8 && f(y, ""), U & 16 && me(
      R,
      y,
      w,
      b,
      x,
      O,
      E,
      $
    ));
  }, xe = (c, d, y, w, b, x, O, E, $) => {
    c = c || Qt, d = d || Qt;
    const _ = c.length, q = d.length, R = Math.min(_, q);
    let j;
    for (j = 0; j < R; j++) {
      const U = d[j] = $ ? Ct(d[j]) : at(d[j]);
      V(
        c[j],
        U,
        y,
        null,
        b,
        x,
        O,
        E,
        $
      );
    }
    _ > q ? Re(
      c,
      b,
      x,
      !0,
      !1,
      R
    ) : me(
      d,
      y,
      w,
      b,
      x,
      O,
      E,
      $,
      R
    );
  }, bt = (c, d, y, w, b, x, O, E, $) => {
    let _ = 0;
    const q = d.length;
    let R = c.length - 1, j = q - 1;
    for (; _ <= R && _ <= j; ) {
      const U = c[_], G = d[_] = $ ? Ct(d[_]) : at(d[_]);
      if (cn(U, G))
        V(
          U,
          G,
          y,
          null,
          b,
          x,
          O,
          E,
          $
        );
      else
        break;
      _++;
    }
    for (; _ <= R && _ <= j; ) {
      const U = c[R], G = d[j] = $ ? Ct(d[j]) : at(d[j]);
      if (cn(U, G))
        V(
          U,
          G,
          y,
          null,
          b,
          x,
          O,
          E,
          $
        );
      else
        break;
      R--, j--;
    }
    if (_ > R) {
      if (_ <= j) {
        const U = j + 1, G = U < q ? d[U].el : w;
        for (; _ <= j; )
          V(
            null,
            d[_] = $ ? Ct(d[_]) : at(d[_]),
            y,
            G,
            b,
            x,
            O,
            E,
            $
          ), _++;
      }
    } else if (_ > j)
      for (; _ <= R; )
        De(c[_], b, x, !0), _++;
    else {
      const U = _, G = _, oe = /* @__PURE__ */ new Map();
      for (_ = G; _ <= j; _++) {
        const Ee = d[_] = $ ? Ct(d[_]) : at(d[_]);
        Ee.key != null && oe.set(Ee.key, _);
      }
      let ee, ge = 0;
      const ke = j - G + 1;
      let Me = !1, Ue = 0;
      const Nt = new Array(ke);
      for (_ = 0; _ < ke; _++) Nt[_] = 0;
      for (_ = U; _ <= R; _++) {
        const Ee = c[_];
        if (ge >= ke) {
          De(Ee, b, x, !0);
          continue;
        }
        let Be;
        if (Ee.key != null)
          Be = oe.get(Ee.key);
        else
          for (ee = G; ee <= j; ee++)
            if (Nt[ee - G] === 0 && cn(Ee, d[ee])) {
              Be = ee;
              break;
            }
        Be === void 0 ? De(Ee, b, x, !0) : (Nt[Be - G] = _ + 1, Be >= Ue ? Ue = Be : Me = !0, V(
          Ee,
          d[Be],
          y,
          null,
          b,
          x,
          O,
          E,
          $
        ), ge++);
      }
      const on = Me ? Ni(Nt) : Qt;
      for (ee = on.length - 1, _ = ke - 1; _ >= 0; _--) {
        const Ee = G + _, Be = d[Ee], ft = d[Ee + 1], Kt = Ee + 1 < q ? (
          // #13559, fallback to el placeholder for unresolved async component
          ft.el || ft.placeholder
        ) : w;
        Nt[_] === 0 ? V(
          null,
          Be,
          y,
          Kt,
          b,
          x,
          O,
          E,
          $
        ) : Me && (ee < 0 || _ !== on[ee] ? Je(Be, y, Kt, 2) : ee--);
      }
    }
  }, Je = (c, d, y, w, b = null) => {
    const { el: x, type: O, transition: E, children: $, shapeFlag: _ } = c;
    if (_ & 6) {
      Je(c.component.subTree, d, y, w);
      return;
    }
    if (_ & 128) {
      c.suspense.move(d, y, w);
      return;
    }
    if (_ & 64) {
      O.move(c, d, y, ot);
      return;
    }
    if (O === J) {
      s(x, d, y);
      for (let R = 0; R < $.length; R++)
        Je($[R], d, y, w);
      s(c.anchor, d, y);
      return;
    }
    if (O === jn) {
      L(c, d, y);
      return;
    }
    if (w !== 2 && _ & 1 && E)
      if (w === 0)
        E.beforeEnter(x), s(x, d, y), je(() => E.enter(x), b);
      else {
        const { leave: R, delayLeave: j, afterLeave: U } = E, G = () => {
          c.ctx.isUnmounted ? o(x) : s(x, d, y);
        }, oe = () => {
          x._isLeaving && x[mi](
            !0
            /* cancelled */
          ), R(x, () => {
            G(), U && U();
          });
        };
        j ? j(x, G, oe) : oe();
      }
    else
      s(x, d, y);
  }, De = (c, d, y, w = !1, b = !1) => {
    const {
      type: x,
      props: O,
      ref: E,
      children: $,
      dynamicChildren: _,
      shapeFlag: q,
      patchFlag: R,
      dirs: j,
      cacheIndex: U
    } = c;
    if (R === -2 && (b = !1), E != null && (Et(), pn(E, null, y, c, !0), It()), U != null && (d.renderCache[U] = void 0), q & 256) {
      d.ctx.deactivate(c);
      return;
    }
    const G = q & 1 && j, oe = !mn(c);
    let ee;
    if (oe && (ee = O && O.onVnodeBeforeUnmount) && rt(ee, d, c), q & 6)
      tt(c.component, y, w);
    else {
      if (q & 128) {
        c.suspense.unmount(y, w);
        return;
      }
      G && Bt(c, null, d, "beforeUnmount"), q & 64 ? c.type.remove(
        c,
        d,
        y,
        ot,
        w
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (x !== J || R > 0 && R & 64) ? Re(
        _,
        d,
        y,
        !1,
        !0
      ) : (x === J && R & 384 || !b && q & 16) && Re($, d, y), w && Lt(c);
    }
    (oe && (ee = O && O.onVnodeUnmounted) || G) && je(() => {
      ee && rt(ee, d, c), G && Bt(c, null, d, "unmounted");
    }, y);
  }, Lt = (c) => {
    const { type: d, el: y, anchor: w, transition: b } = c;
    if (d === J) {
      sn(y, w);
      return;
    }
    if (d === jn) {
      F(c);
      return;
    }
    const x = () => {
      o(y), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (c.shapeFlag & 1 && b && !b.persisted) {
      const { leave: O, delayLeave: E } = b, $ = () => O(y, x);
      E ? E(c.el, x, $) : $();
    } else
      x();
  }, sn = (c, d) => {
    let y;
    for (; c !== d; )
      y = C(c), o(c), c = y;
    o(d);
  }, tt = (c, d, y) => {
    const { bum: w, scope: b, job: x, subTree: O, um: E, m: $, a: _ } = c;
    Ao($), Ao(_), w && Pn(w), b.stop(), x && (x.flags |= 8, De(O, c, d, y)), E && je(E, d), je(() => {
      c.isUnmounted = !0;
    }, d);
  }, Re = (c, d, y, w = !1, b = !1, x = 0) => {
    for (let O = x; O < c.length; O++)
      De(c[O], d, y, w, b);
  }, nt = (c) => {
    if (c.shapeFlag & 6)
      return nt(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = C(c.anchor || c.el), y = d && d[hi];
    return y ? C(y) : d;
  };
  let st = !1;
  const Fe = (c, d, y) => {
    c == null ? d._vnode && De(d._vnode, null, null, !0) : V(
      d._vnode || null,
      c,
      d,
      null,
      null,
      null,
      y
    ), d._vnode = c, st || (st = !0, Io(), Dl(), st = !1);
  }, ot = {
    p: V,
    um: De,
    m: Je,
    r: Lt,
    mt: Te,
    mc: me,
    pc: et,
    pbc: Ce,
    n: nt,
    o: e
  };
  return {
    render: Fe,
    hydrate: void 0,
    createApp: ki(Fe)
  };
}
function Ss({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Pt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Li(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Gl(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (Q(s) && Q(o))
    for (let l = 0; l < s.length; l++) {
      const r = s[l];
      let i = o[l];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[l] = Ct(o[l]), i.el = r.el), !n && i.patchFlag !== -2 && Gl(r, i)), i.type === is && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = r.el), i.type === $t && !i.el && (i.el = r.el);
    }
}
function Ni(e) {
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
function Jl(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Jl(t);
}
function Ao(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Di = Symbol.for("v-scx"), Bi = () => Mi(Di);
function Pi(e, t, n) {
  return ji(e, t, n);
}
function ji(e, t, n = de) {
  const { immediate: s, deep: o, flush: l, once: r } = n, i = ut({}, n), a = t && s || !t && l !== "post";
  let h;
  if (xn) {
    if (l === "sync") {
      const k = Bi();
      h = k.__watcherHandles || (k.__watcherHandles = []);
    } else if (!a) {
      const k = () => {
      };
      return k.stop = Ht, k.resume = Ht, k.pause = Ht, k;
    }
  }
  const f = At;
  i.call = (k, N, V) => yt(k, f, N, V);
  let m = !1;
  l === "post" ? i.scheduler = (k) => {
    je(k, f && f.suspense);
  } : l !== "sync" && (m = !0, i.scheduler = (k, N) => {
    N ? k() : no(k);
  }), i.augmentJob = (k) => {
    t && (k.flags |= 4), m && (k.flags |= 2, f && (k.id = f.uid, k.i = f));
  };
  const C = ai(e, t, i);
  return xn && (h ? h.push(C) : a && C()), C;
}
const Vi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Mt(t)}Modifiers`] || e[`${Rt(t)}Modifiers`];
function qi(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || de;
  let o = n;
  const l = t.startsWith("update:"), r = l && Vi(s, t.slice(7));
  r && (r.trim && (o = n.map((f) => be(f) ? f.trim() : f)), r.number && (o = n.map(Xs)));
  let i, a = s[i = vs(t)] || // also try camelCase event handler (#2249)
  s[i = vs(Mt(t))];
  !a && l && (a = s[i = vs(Rt(t))]), a && yt(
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
    e.emitted[i] = !0, yt(
      h,
      e,
      6,
      o
    );
  }
}
function Hi(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const l = e.emits;
  let r = {};
  return l ? (Q(l) ? l.forEach((i) => r[i] = null) : ut(r, l), ye(e) && s.set(e, r), r) : (ye(e) && s.set(e, null), null);
}
function rs(e, t) {
  return !e || !es(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ie(e, t[0].toLowerCase() + t.slice(1)) || ie(e, Rt(t)) || ie(e, t));
}
function Oo(e) {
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
    setupState: k,
    ctx: N,
    inheritAttrs: V
  } = e, K = zn(e);
  let P, z;
  try {
    if (n.shapeFlag & 4) {
      const F = o || s, H = F;
      P = at(
        h.call(
          H,
          F,
          f,
          m,
          k,
          C,
          N
        )
      ), z = i;
    } else {
      const F = t;
      P = at(
        F.length > 1 ? F(
          m,
          { attrs: i, slots: r, emit: a }
        ) : F(
          m,
          null
        )
      ), z = t.props ? i : Ui(i);
    }
  } catch (F) {
    vn.length = 0, ls(F, e, 1), P = ct($t);
  }
  let L = P;
  if (z && V !== !1) {
    const F = Object.keys(z), { shapeFlag: H } = L;
    F.length && H & 7 && (l && F.some(Ks) && (z = Ki(
      z,
      l
    )), L = nn(L, z, !1, !0));
  }
  return n.dirs && (L = nn(L, null, !1, !0), L.dirs = L.dirs ? L.dirs.concat(n.dirs) : n.dirs), n.transition && so(L, n.transition), P = L, zn(K), P;
}
const Ui = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || es(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ki = (e, t) => {
  const n = {};
  for (const s in e)
    (!Ks(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Wi(e, t, n) {
  const { props: s, children: o, component: l } = e, { props: r, children: i, patchFlag: a } = t, h = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Ro(s, r, h) : !!r;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        const C = f[m];
        if (r[C] !== s[C] && !rs(h, C))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === r ? !1 : s ? r ? Ro(s, r, h) : !0 : !!r;
  return !1;
}
function Ro(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const l = s[o];
    if (t[l] !== e[l] && !rs(n, l))
      return !0;
  }
  return !1;
}
function Xi({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ql = (e) => e.__isSuspense;
function zi(e, t) {
  t && t.pendingBranch ? Q(e) ? t.effects.push(...e) : t.effects.push(e) : fi(e);
}
const J = Symbol.for("v-fgt"), is = Symbol.for("v-txt"), $t = Symbol.for("v-cmt"), jn = Symbol.for("v-stc"), vn = [];
let Ve = null;
function I(e = !1) {
  vn.push(Ve = e ? null : []);
}
function Gi() {
  vn.pop(), Ve = vn[vn.length - 1] || null;
}
let wn = 1;
function Fo(e, t = !1) {
  wn += e, e < 0 && Ve && t && (Ve.hasOnce = !0);
}
function Yl(e) {
  return e.dynamicChildren = wn > 0 ? Ve || Qt : null, Gi(), wn > 0 && Ve && Ve.push(e), e;
}
function T(e, t, n, s, o, l) {
  return Yl(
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
function Ji(e, t, n, s, o) {
  return Yl(
    ct(
      e,
      t,
      n,
      s,
      o,
      !0
    )
  );
}
function Zl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function cn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const er = ({ key: e }) => e ?? null, Vn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? be(e) || Oe(e) || ae(e) ? { i: Xe, r: e, k: t, f: !!n } : e : null);
function v(e, t = null, n = null, s = 0, o = null, l = e === J ? 0 : 1, r = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && er(t),
    ref: t && Vn(t),
    scopeId: Pl,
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
    ctx: Xe
  };
  return i ? (ro(a, n), l & 128 && e.normalize(a)) : n && (a.shapeFlag |= be(n) ? 8 : 16), wn > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  Ve && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ve.push(a), a;
}
const ct = Qi;
function Qi(e, t = null, n = null, s = 0, o = null, l = !1) {
  if ((!e || e === xi) && (e = $t), Zl(e)) {
    const i = nn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ro(i, n), wn > 0 && !l && Ve && (i.shapeFlag & 6 ? Ve[Ve.indexOf(e)] = i : Ve.push(i)), i.patchFlag = -2, i;
  }
  if (aa(e) && (e = e.__vccOpts), t) {
    t = Yi(t);
    let { class: i, style: a } = t;
    i && !be(i) && (t.class = Le(i)), ye(a) && (to(a) && !Q(a) && (a = ut({}, a)), t.style = zs(a));
  }
  const r = be(e) ? 1 : Ql(e) ? 128 : pi(e) ? 64 : ye(e) ? 4 : ae(e) ? 2 : 0;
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
function Yi(e) {
  return e ? to(e) || Ul(e) ? ut({}, e) : e : null;
}
function nn(e, t, n = !1, s = !1) {
  const { props: o, ref: l, patchFlag: r, children: i, transition: a } = e, h = t ? Zi(o || {}, t) : o, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && er(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? Q(l) ? l.concat(Vn(t)) : [l, Vn(t)] : Vn(t)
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
    ssContent: e.ssContent && nn(e.ssContent),
    ssFallback: e.ssFallback && nn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && so(
    f,
    a.clone(f)
  ), f;
}
function ve(e = " ", t = 0) {
  return ct(is, null, e, t);
}
function Lo(e, t) {
  const n = ct(jn, null, e);
  return n.staticCount = t, n;
}
function Z(e = "", t = !1) {
  return t ? (I(), Ji($t, null, e)) : ct($t, null, e);
}
function at(e) {
  return e == null || typeof e == "boolean" ? ct($t) : Q(e) ? ct(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Zl(e) ? Ct(e) : ct(is, null, String(e));
}
function Ct(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : nn(e);
}
function ro(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (Q(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), ro(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Ul(t) ? t._ctx = Xe : o === 3 && Xe && (Xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ae(t) ? (t = { default: t, _ctx: Xe }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [ve(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Zi(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Le([t.class, s.class]));
      else if (o === "style")
        t.style = zs([t.style, s.style]);
      else if (es(o)) {
        const l = t[o], r = s[o];
        r && l !== r && !(Q(l) && l.includes(r)) && (t[o] = l ? [].concat(l, r) : r);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function rt(e, t, n, s = null) {
  yt(e, t, 7, [
    n,
    s
  ]);
}
const ea = Vl();
let ta = 0;
function na(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || ea, l = {
    uid: ta++,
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
    scope: new Rr(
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
    propsOptions: Ti(s, o),
    emitsOptions: Hi(s, o),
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
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = qi.bind(null, l), e.ce && e.ce(l), l;
}
let At = null;
const sa = () => At || Xe;
let Jn, Ls;
{
  const e = ss(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (l) => {
      o.length > 1 ? o.forEach((r) => r(l)) : o[0](l);
    };
  };
  Jn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => At = n
  ), Ls = t(
    "__VUE_SSR_SETTERS__",
    (n) => xn = n
  );
}
const io = (e) => {
  const t = At;
  return Jn(e), e.scope.on(), () => {
    e.scope.off(), Jn(t);
  };
}, No = () => {
  At && At.scope.off(), Jn(null);
};
function tr(e) {
  return e.vnode.shapeFlag & 4;
}
let xn = !1;
function oa(e, t = !1, n = !1) {
  t && Ls(t);
  const { props: s, children: o } = e.vnode, l = tr(e);
  Ei(e, s, l, t), Ai(e, o, n || t);
  const r = l ? la(e, t) : void 0;
  return t && Ls(!1), r;
}
function la(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Si);
  const { setup: s } = n;
  if (s) {
    Et();
    const o = e.setupContext = s.length > 1 ? ia(e) : null, l = io(e), r = Mn(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = fl(r);
    if (It(), l(), (i || e.sp) && !mn(e) && vi(e), i) {
      if (r.then(No, No), t)
        return r.then((a) => {
          Do(e, a);
        }).catch((a) => {
          ls(a, e, 0);
        });
      e.asyncDep = r;
    } else
      Do(e, r);
  } else
    nr(e);
}
function Do(e, t, n) {
  ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ye(t) && (e.setupState = Fl(t)), nr(e);
}
function nr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ht);
}
const ra = {
  get(e, t) {
    return Ie(e, "get", ""), e[t];
  }
};
function ia(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, ra),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function as(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Fl(ei(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in gn)
        return gn[n](e);
    },
    has(t, n) {
      return n in t || n in gn;
    }
  })) : e.proxy;
}
function aa(e) {
  return ae(e) && "__vccOpts" in e;
}
const xt = (e, t) => ri(e, t, xn), ca = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ns;
const Bo = typeof window < "u" && window.trustedTypes;
if (Bo)
  try {
    Ns = /* @__PURE__ */ Bo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const sr = Ns ? (e) => Ns.createHTML(e) : (e) => e, ua = "http://www.w3.org/2000/svg", fa = "http://www.w3.org/1998/Math/MathML", pt = typeof document < "u" ? document : null, Po = pt && /* @__PURE__ */ pt.createElement("template"), da = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? pt.createElementNS(ua, e) : t === "mathml" ? pt.createElementNS(fa, e) : n ? pt.createElement(e, { is: n }) : pt.createElement(e);
    return e === "select" && s && s.multiple != null && o.setAttribute("multiple", s.multiple), o;
  },
  createText: (e) => pt.createTextNode(e),
  createComment: (e) => pt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => pt.querySelector(e),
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
      Po.innerHTML = sr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Po.content;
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
}, ha = Symbol("_vtc");
function pa(e, t, n) {
  const s = e[ha];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Qn = Symbol("_vod"), or = Symbol("_vsh"), ma = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Qn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : un(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), un(e, !0), s.enter(e)) : s.leave(e, () => {
      un(e, !1);
    }) : un(e, t));
  },
  beforeUnmount(e, { value: t }) {
    un(e, t);
  }
};
function un(e, t) {
  e.style.display = t ? e[Qn] : "none", e[or] = !t;
}
const ga = Symbol(""), va = /(?:^|;)\s*display\s*:/;
function ya(e, t, n) {
  const s = e.style, o = be(n);
  let l = !1;
  if (n && !o) {
    if (t)
      if (be(t))
        for (const r of t.split(";")) {
          const i = r.slice(0, r.indexOf(":")).trim();
          n[i] == null && qn(s, i, "");
        }
      else
        for (const r in t)
          n[r] == null && qn(s, r, "");
    for (const r in n)
      r === "display" && (l = !0), qn(s, r, n[r]);
  } else if (o) {
    if (t !== n) {
      const r = s[ga];
      r && (n += ";" + r), s.cssText = n, l = va.test(n);
    }
  } else t && e.removeAttribute("style");
  Qn in e && (e[Qn] = l ? s.display : "", e[or] && (s.display = "none"));
}
const jo = /\s*!important$/;
function qn(e, t, n) {
  if (Q(n))
    n.forEach((s) => qn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = _a(e, t);
    jo.test(n) ? e.setProperty(
      Rt(s),
      n.replace(jo, ""),
      "important"
    ) : e[s] = n;
  }
}
const Vo = ["Webkit", "Moz", "ms"], Cs = {};
function _a(e, t) {
  const n = Cs[t];
  if (n)
    return n;
  let s = Mt(t);
  if (s !== "filter" && s in e)
    return Cs[t] = s;
  s = pl(s);
  for (let o = 0; o < Vo.length; o++) {
    const l = Vo[o] + s;
    if (l in e)
      return Cs[t] = l;
  }
  return t;
}
const qo = "http://www.w3.org/1999/xlink";
function Ho(e, t, n, s, o, l = Or(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(qo, t.slice(6, t.length)) : e.setAttributeNS(qo, t, n) : n == null || l && !gl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : Ot(n) ? String(n) : n
  );
}
function Uo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? sr(n) : n);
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
    i === "boolean" ? n = gl(n) : n == null && i === "string" ? (n = "", r = !0) : i === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(o || t);
}
function Jt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function ba(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Ko = Symbol("_vei");
function wa(e, t, n, s, o = null) {
  const l = e[Ko] || (e[Ko] = {}), r = l[t];
  if (s && r)
    r.value = s;
  else {
    const [i, a] = xa(t);
    if (s) {
      const h = l[t] = ka(
        s,
        o
      );
      Jt(e, i, h, a);
    } else r && (ba(e, i, r, a), l[t] = void 0);
  }
}
const Wo = /(?:Once|Passive|Capture)$/;
function xa(e) {
  let t;
  if (Wo.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Wo); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Rt(e.slice(2)), t];
}
let ks = 0;
const Sa = /* @__PURE__ */ Promise.resolve(), Ca = () => ks || (Sa.then(() => ks = 0), ks = Date.now());
function ka(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    yt(
      Ma(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = Ca(), n;
}
function Ma(e, t) {
  if (Q(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (o) => !o._stopped && s && s(o)
    );
  } else
    return t;
}
const Xo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ea = (e, t, n, s, o, l) => {
  const r = o === "svg";
  t === "class" ? pa(e, s, r) : t === "style" ? ya(e, n, s) : es(t) ? Ks(t) || wa(e, t, n, s, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ia(e, t, s, r)) ? (Uo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ho(e, t, s, r, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !be(s)) ? Uo(e, Mt(t), s, l, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ho(e, t, s, r));
};
function Ia(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Xo(t) && ae(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Xo(t) && be(n) ? !1 : t in e;
}
const zo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Q(t) ? (n) => Pn(t, n) : t;
};
function Ta(e) {
  e.target.composing = !0;
}
function Go(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ms = Symbol("_assign");
function Jo(e, t, n) {
  return t && (e = e.trim()), n && (e = Xs(e)), e;
}
const Es = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[Ms] = zo(o);
    const l = s || o.props && o.props.type === "number";
    Jt(e, t ? "change" : "input", (r) => {
      r.target.composing || e[Ms](Jo(e.value, n, l));
    }), (n || l) && Jt(e, "change", () => {
      e.value = Jo(e.value, n, l);
    }), t || (Jt(e, "compositionstart", Ta), Jt(e, "compositionend", Go), Jt(e, "change", Go));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: l } }, r) {
    if (e[Ms] = zo(r), e.composing) return;
    const i = (l || e.type === "number") && !/^0\d/.test(e.value) ? Xs(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, $a = ["ctrl", "shift", "alt", "meta"], Aa = {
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
  exact: (e, t) => $a.some((n) => e[`${n}Key`] && !t.includes(n))
}, jt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...l) => {
    for (let r = 0; r < t.length; r++) {
      const i = Aa[t[r]];
      if (i && i(o, t)) return;
    }
    return e(o, ...l);
  });
}, Oa = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Qo = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const l = Rt(o.key);
    if (t.some(
      (r) => r === l || Oa[r] === l
    ))
      return e(o);
  });
}, Ra = /* @__PURE__ */ ut({ patchProp: Ea }, da);
let Yo;
function Fa() {
  return Yo || (Yo = Ri(Ra));
}
const La = (...e) => {
  const t = Fa().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = Da(s);
    if (!o) return;
    const l = t._component;
    !ae(l) && !l.render && !l.template && (l.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const r = n(o, !1, Na(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), r;
  }, t;
};
function Na(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Da(e) {
  return be(e) ? document.querySelector(e) : e;
}
const Ba = 4e3, Ds = /* @__PURE__ */ new Map(), Yn = /* @__PURE__ */ new Map();
let Sn = null;
function Bs(e) {
  Sn !== e && Yn.clear(), Sn = e;
}
function Ps() {
  Ds.clear(), Yn.clear();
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
], lr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, rr = /* @__PURE__ */ new Set([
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
function vt(e, t) {
  let n = e.indexOf(t);
  for (; n !== -1; ) {
    const s = e.slice(Math.max(0, n - 8), n);
    if (!lr.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function Pa(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    lr.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function ao(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const l of cs)
      if (l.some((r) => s.includes(r) || r.includes(s)))
        for (const r of l) r !== s && o.add(r);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let l = 0; l < s.length - 1; l++) {
        const r = s.slice(l, l + 2);
        rr.has(r) || o.add(r);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Hn = cs.length, js = 68, ja = Hn + js;
function Zo(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function ir(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function ar(e, t, n) {
  if (e.size >= Ba) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function Vs(e) {
  const t = e.toLowerCase(), n = Ds.get(t);
  if (n) return n;
  const s = new Float32Array(ja);
  for (let i = 0; i < Hn; i++) {
    const a = cs[i];
    let h = 0;
    for (const f of a)
      vt(t, f) && (h += 1);
    h > 0 && (s[i] = 1.6 * (1 + Math.log1p(h)));
  }
  const o = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < o.length - 1; i++) {
    const a = o.slice(i, i + 2);
    if (rr.has(a)) continue;
    const h = Zo(a), f = Hn + h % js, m = h & 1 ? -1 : 1;
    s[f] += m * 0.7;
  }
  const l = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of l) {
    const a = Zo(i), h = Hn + a % js, f = a & 1 ? -1 : 1;
    s[h] += f * 0.9;
  }
  const r = ir(s);
  return ar(Ds, t, r), r;
}
async function el(e) {
  const t = Yn.get(e);
  if (t) return t;
  if (!Sn) return Vs(e);
  const n = await Sn.embed(e), s = ir(n instanceof Float32Array ? n : new Float32Array(n));
  return ar(Yn, e, s), s;
}
function cr(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function ur(e) {
  return e.map((t) => {
    const n = t.sources.filter((r) => r.origin !== "image_model").map((r) => r.text).join(`
`).toLowerCase(), s = t.sources.filter((r) => r.origin === "image_model").map((r) => r.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), l = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: l };
  });
}
function Va(e, t, n, s) {
  return e.flatMap(({ memory: o, original: l, image: r, generated: i }) => {
    const a = t.reduce((h, f) => {
      if (l.includes(f)) return h + 4;
      if (r.includes(f)) return h + 2;
      if (i.includes(f)) return h + 1;
      if (s === "synonym") {
        const m = n.get(f) ?? [];
        if (m.some((C) => vt(l, C))) return h + 2.5;
        if (m.some((C) => vt(r, C))) return h + 1.2;
        if (m.some((C) => vt(i, C))) return h + 0.5;
      }
      return h;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, l) => l.score - o.score || l.memory.date.localeCompare(o.memory.date));
}
function fr(e, t, n) {
  const s = e.length, o = e.reduce((a, h) => a + h.len, 0) / s, l = 1.5, r = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let h = 0;
    const f = n.get(a) ?? [];
    for (const m of e)
      (m.original.includes(a) || m.image.includes(a) || m.generated.includes(a) || f.some((C) => vt(m.original, C) || vt(m.image, C))) && h++;
    i.set(a, h);
  }
  return e.map((a) => {
    let h = 0;
    const f = 1 - r + r * (a.len / o);
    for (const m of t) {
      const C = i.get(m) ?? 0, k = Math.log(1 + (s - C + 0.5) / (C + 0.5)), N = a.original.includes(m) ? Math.max(1, Pa(a.original, m)) : 0, V = a.image.includes(m) ? 1 : 0, K = a.generated.includes(m) ? 1 : 0;
      let P = N * 4 + V * 1.8 + K * 0.8;
      if (N === 0) {
        const z = n.get(m) ?? [];
        let L = 0, F = 0, H = 0;
        for (const W of z)
          vt(a.original, W) ? L++ : vt(a.image, W) ? F++ : vt(a.generated, W) && H++;
        P += Math.min(2, L) * 2.4 + Math.min(1, F) * 1.1 + Math.min(1, H) * 0.4;
      }
      P > 0 && (h += k * (P * (l + 1) / (P + l * f)));
    }
    return h;
  });
}
function dr(e, t, n, s) {
  const o = e.filter(
    (f) => f.bm25Score > 0 || f.semanticScore >= t
  );
  if (!o.length) return [];
  const l = 60, r = [...o].sort((f, m) => m.bm25Score - f.bm25Score || m.semanticScore - f.semanticScore), i = [...o].sort((f, m) => m.semanticScore - f.semanticScore || m.bm25Score - f.bm25Score), a = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return r.forEach((f, m) => a.set(f.memory.id, m + 1)), i.forEach((f, m) => h.set(f.memory.id, m + 1)), o.map((f) => {
    const m = a.get(f.memory.id) ?? o.length, C = h.get(f.memory.id) ?? o.length, k = f.bm25Score > 0 ? n / (l + m) : 0, N = f.semanticScore > 0.08 ? s / (l + C) : 0, V = k + N + f.bm25Score * 5e-4 + Math.max(0, f.semanticScore) * 1e-3;
    return {
      memory: f.memory,
      score: V,
      bm25Score: f.bm25Score,
      semanticScore: f.semanticScore
    };
  }).sort((f, m) => m.score - f.score || m.memory.date.localeCompare(f.memory.date));
}
function qa(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = ao(t);
  if (!s.length || !e.length) return [];
  const l = ur(e);
  if (n === "keyword" || n === "synonym")
    return Va(l, s, o, n);
  const r = fr(l, s, o), i = Vs(s.join(" ")), a = l.map((h, f) => {
    const m = h.original || h.image || h.generated, C = cr(i, Vs(m));
    return { memory: h.memory, bm25Score: r[f], semanticScore: C };
  });
  return dr(a, 0.22, 0.68, 0.32);
}
async function Ha(e, t, n = "hybrid") {
  if (!Sn || n !== "hybrid")
    return qa(e, t, n);
  const { exact: s, expanded: o } = ao(t);
  if (!s.length || !e.length) return [];
  const l = ur(e), r = fr(l, s, o), i = await el(s.join(" ")), a = await Promise.all(
    l.map((f) => el(f.original || f.image || f.generated))
  ), h = l.map((f, m) => ({
    memory: f.memory,
    bm25Score: r[m],
    semanticScore: cr(i, a[m])
  }));
  return dr(h, 0.25, 0.5, 0.5);
}
const tl = /* @__PURE__ */ new WeakMap();
function Ua(e) {
  const t = tl.get(e);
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
  return tl.set(e, n), n;
}
function Ka(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = cs.find((r) => r.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, l = t.get(o) ?? { exact: [], aliases: s ?? [] };
    l.exact.push(n), t.set(o, l);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function nl(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const l = o + s.length;
      if (!n.some((r) => o < r.end && r.start < l))
        return n.push({ start: o, end: l }), !0;
    }
  return !1;
}
function sl(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    nl(e.folded, o.exact, n) ? s++ : nl(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function Wa(e, t, n, s, o) {
  if (o <= 3) return null;
  const l = Ka(s);
  if (l.length < 2) return null;
  const r = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, r + 1).map((C) => C.id)), a = Ua(e), h = n[r];
  let f = 0;
  if (h)
    for (const C of a.get(h.id) ?? [])
      f = Math.max(f, sl(C, l));
  let m = null;
  for (const C of t)
    if (!i.has(C.id))
      for (const k of a.get(C.id) ?? []) {
        const N = sl(k, l);
        N > f && (f = N, m = { memory: C, fragment: k });
      }
  return m ? {
    slot: r,
    memory: m.memory,
    excerpt: m.fragment.source.text.slice(m.fragment.start, m.fragment.end).trim().slice(0, 500)
  } : null;
}
function co(e) {
  var a, h, f, m, C, k, N, V, K, P, z, L, F;
  const t = [], n = (H, W, ne) => {
    if (typeof W == "string" && W.trim())
      for (let me = 0; me < W.length; me += 8e3) t.push({ field: W.length > 8e3 ? `${H}_part_${me / 8e3}` : H, text: W.slice(me, me + 8e3), origin: ne });
  }, s = (e.oralStories ?? []).slice(0, 30);
  (e.kind !== "oral" || s.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(e.note ?? "")) && n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [H, W] of (e.chat ?? []).slice(0, 100).entries()) W.role === "me" && n(`user_turn_${H}`, W.text, "user");
  n("user_mood", (a = e.mood) == null ? void 0 : a.label, "user");
  const o = new Date(e.ts ?? ""), l = Number.isNaN(o.getTime()) ? "日期未知" : `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, r = /* @__PURE__ */ new Map();
  let i = "";
  for (const H of s) {
    const W = [H.note, (h = H.answers) == null ? void 0 : h.whoTook, (f = H.answers) == null ? void 0 : f.whoElse, (m = H.answers) == null ? void 0 : m.vivid].filter((Ge) => Ge == null ? void 0 : Ge.trim());
    if (!W.length) continue;
    const ne = ((C = H.speaker) == null ? void 0 : C.trim().slice(0, 20)) || "家人", me = /^\d{4}-\d{2}-\d{2}$/.test(H.recordedAt ?? "") ? H.recordedAt : l, qe = `oral:${ne}:${me}`, Ce = (r.get(qe) ?? 0) + 1;
    r.set(qe, Ce), n(Ce === 1 ? qe : `${qe}:${Ce}`, W.join(`
`), "user"), i || (i = W[0] ?? "");
  }
  return l !== "日期未知" && n("record_date", l, "metadata"), n("image_scene", (k = e.facts) == null ? void 0 : k.scene, "image_model"), n("image_light", (N = e.facts) == null ? void 0 : N.light, "image_model"), n("image_subjects", (K = (V = e.facts) == null ? void 0 : V.subjects) == null ? void 0 : K.join("、"), "image_model"), n("image_text", (z = (P = e.facts) == null ? void 0 : P.text_spans) == null ? void 0 : z.join(`
`), "image_model"), {
    id: e.id,
    date: l,
    title: (i || e.note || ((F = (L = e.chat) == null ? void 0 : L.find((H) => H.role === "me")) == null ? void 0 : F.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function Xa(e, t, n, s, o, l) {
  const { exact: r, expanded: i } = ao(s.terms), a = Math.min(12, Math.max(1, s.limit)), h = l && o === "hybrid" ? Wa(e, t, n, r, a) : null;
  let f = n.slice(0, a);
  h && (f = n.filter((k) => k.id !== h.memory.id), f.splice(h.slot, 0, h.memory), f = f.slice(0, Math.min(a, Math.max(n.length, h.slot + 1))));
  const m = [...r, ...[...i.values()].flat()], C = (k) => {
    const N = k.sources.filter((L) => L.origin === "user").map((L) => L.text).join(`
`);
    if (N.length <= 500) return N;
    const V = N.toLowerCase();
    let K = -1;
    for (const L of m) {
      const F = V.indexOf(L);
      F !== -1 && (K === -1 || F < K) && (K = F);
    }
    if (K <= 200) return N.slice(0, 500);
    const P = Math.max(0, K - 160), z = Math.min(N.length, P + 496);
    return `${P > 0 ? "…" : ""}${N.slice(P, z)}${z < N.length ? "…" : ""}`;
  };
  return {
    matches: f.map((k) => ({
      id: k.id,
      title: k.title,
      date: k.date,
      excerpt: k.id === (h == null ? void 0 : h.memory.id) ? h.excerpt : C(k)
    })),
    total: n.length + (h && !n.some((k) => k.id === h.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function ol(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (r) => !(t.from && r.date < t.from) && !(t.to && r.date > t.to)
  ), l = (await Ha(o, t.terms, n)).map(({ memory: r }) => r);
  return Xa(e, o, l, t, n, s);
}
const Nn = {
  async list() {
    const e = window.LuminaRecords;
    if (!e) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    return await e.ready, e.list().map(co);
  }
};
function qs() {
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
const Dn = "Xenova/bge-small-zh-v1.5", ll = "/vendor/transformers/transformers.min.js", za = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Bn = null, Un = 0;
function Ga() {
  Un += 1;
}
async function hr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function Ja() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await hr(ll) ? { mod: await import(
    /* @vite-ignore */
    ll
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    za
  ), localVendor: !1 };
}
async function Qa(e) {
  var C;
  if (Bn)
    return Bs(Bn), Ps(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Bn;
  const t = ++Un, n = () => {
    if (t !== Un)
      throw new DOMException("已取消加载 ONNX 语义模型", "AbortError");
  };
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: s, localVendor: o } = await Ja();
  n();
  const l = s.env, r = s.pipeline;
  if (typeof r != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const i = await hr(`/models/${Dn}/config.json`);
  if (l) {
    if (o && l.backends && typeof l.backends == "object") {
      const k = l.backends;
      (C = k.onnx) != null && C.wasm && (k.onnx.wasm.wasmPaths = "/vendor/transformers/", typeof crossOriginIsolated < "u" && !crossOriginIsolated && (k.onnx.wasm.numThreads = 1), k.onnx.wasm.proxy = !1);
    }
    i ? (l.allowLocalModels = !0, l.localModelPath = "/models/", l.allowRemoteModels = !1) : (l.allowLocalModels = !1, l.allowRemoteModels = !0, l.remoteHost = "https://hf-mirror.com/");
  }
  n();
  const a = /* @__PURE__ */ new Map();
  let h = 8;
  const f = await r("feature-extraction", Dn, {
    dtype: "q8",
    progress_callback: (k) => {
      if (t === Un && typeof (k == null ? void 0 : k.progress) == "number" && Number.isFinite(k.progress)) {
        const N = k.file || Dn, V = Math.max(0, Math.min(100, k.progress));
        a.set(N, Math.max(a.get(N) ?? 0, V));
        let K = 0, P = 0, z = 0;
        for (const [W, ne] of a.entries())
          /\.onnx$/i.test(W) ? K = Math.max(K, ne) : (P += ne, z += 1);
        const L = z > 0 ? P / z : 0, F = Math.round(8 + L * 0.14 + K * 0.76), H = Math.max(h, Math.min(98, F));
        h = H, e == null || e(H, `正在加载端侧语义模型 ${H}%（${k.file || Dn}）`);
      }
    }
  });
  n();
  const m = {
    async embed(k) {
      const N = await f(k, { pooling: "cls", normalize: !0 });
      return Float32Array.from(N.data);
    }
  };
  return Bn = m, Bs(m), Ps(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), m;
}
function Ya() {
  Bs(null), Ps();
}
const uo = "lumina_recall_cards_v1";
let us = typeof window < "u" && (() => {
  try {
    return window.sessionStorage.getItem("lumina_entry_mode") === "guest";
  } catch {
    return !1;
  }
})(), fs = [];
function Za(e) {
  us = !!e, fs = [], Cn();
}
function rl(e, t = 2166136261) {
  let n = t >>> 0;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(16).padStart(8, "0");
}
function Zn(e) {
  const t = e.sources.filter((s) => s.origin !== "image_model").slice().sort((s, o) => s.field.localeCompare(o.field)).map((s) => `${s.field}=${s.text}`), n = `${e.date}
${e.title}
${t.join(`
`)}`;
  return `${rl(n, 2166136261)}${rl(`${n.length}:${n}`, 2654435769)}`;
}
function ec(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : co(t));
}
function pr(e, t) {
  const s = (e.demo ? qs() : ec(t)).find((r) => r.id === e.memoryId);
  if (!s)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((r) => r.quote)
    };
  const o = e.quotes.map((r) => r.quote).filter((r) => r && !s.sources.some((i) => i.origin !== "image_model" && i.text.includes(r))), l = Zn(s);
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
function Cn() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function kn() {
  if (us)
    return fs.slice();
  try {
    const e = window.localStorage.getItem(uo);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Hs(e) {
  const t = kn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  if (us)
    return fs = n, Cn(), n;
  try {
    window.localStorage.setItem(uo, JSON.stringify(n));
  } catch {
  }
  return Cn(), n;
}
function mr(e) {
  const t = kn().filter((n) => n.id !== e);
  if (us)
    return fs = t, Cn(), t;
  try {
    window.localStorage.setItem(uo, JSON.stringify(t));
  } catch {
  }
  return Cn(), t;
}
function tc(e) {
  window.LuminaRecallCards = {
    list: kn,
    save: Hs,
    remove: mr,
    setEphemeral: Za,
    computeMemoryFingerprint: Zn,
    checkFreshness: pr,
    openInRecall: (t) => {
      const n = typeof t == "string" ? kn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const nc = { class: "er-intro" }, sc = { class: "er-intro-actions" }, oc = ["disabled", "aria-pressed"], lc = ["aria-pressed"], rc = ["disabled"], ic = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, ac = {
  key: 1,
  class: "er-demo",
  role: "note"
}, cc = { class: "er-query-head" }, uc = ["disabled"], fc = ["disabled"], dc = { class: "er-search-bar" }, hc = { class: "er-search-btns" }, pc = ["disabled"], mc = ["disabled"], gc = { id: "er-data-note" }, vc = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, yc = ["disabled", "title", "onClick"], _c = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, bc = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, wc = { class: "er-hint" }, xc = { key: 0 }, Sc = ["open"], Cc = ["datetime"], kc = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, Mc = { class: "er-thinking-head" }, Ec = { class: "er-thinking-time" }, Ic = { class: "er-thinking-steps" }, Tc = { class: "er-step-body" }, $c = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, Ac = { class: "er-bcard" }, Oc = { class: "er-bcard" }, Rc = { class: "er-bcard er-bcard--ok" }, Fc = { class: "er-bcard" }, Lc = { key: 0 }, Nc = { key: 1 }, Dc = {
  key: 4,
  class: "er-error",
  role: "alert"
}, Bc = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, Pc = {
  key: 6,
  class: "er-verdict"
}, jc = ["aria-expanded"], Vc = {
  key: 7,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, qc = {
  key: 0,
  class: "er-compare-pickers"
}, Hc = ["for"], Uc = ["id", "value", "onChange"], Kc = ["value", "disabled"], Wc = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Xc = ["aria-pressed", "onClick"], zc = { class: "er-compare-meta" }, Gc = { class: "er-date" }, Jc = ["data-status"], Qc = ["onClick"], Yc = ["data-status"], Zc = ["onClick"], eu = {
  key: 0,
  class: "er-hint"
}, tu = ["aria-label", "onClick"], nu = {
  key: 8,
  class: "er-grid"
}, su = { class: "er-panel er-clues" }, ou = ["aria-pressed", "onClick"], lu = {
  key: 0,
  class: "er-corrections"
}, ru = { class: "er-panel er-candidates" }, iu = {
  key: 0,
  class: "er-hint"
}, au = ["aria-pressed", "onClick"], cu = { class: "er-date" }, uu = { class: "er-hint" }, fu = ["data-status"], du = { style: { display: "flex", "justify-content": "space-between", "align-items": "center", gap: "8px", "flex-wrap": "wrap" } }, hu = { class: "er-date" }, pu = ["data-status"], mu = {
  key: 0,
  class: "er-hint"
}, gu = {
  key: 1,
  class: "er-hint"
}, vu = ["onClick"], yu = ["onClick"], _u = ["onClick"], bu = { key: 0 }, wu = {
  key: 0,
  class: "er-quote-hl"
}, xu = { key: 0 }, Su = {
  key: 1,
  class: "er-hint"
}, Cu = { class: "er-save-card-box" }, ku = { class: "er-search-row" }, Mu = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, Eu = {
  key: 1,
  class: "er-hint"
}, Iu = {
  key: 9,
  class: "er-refine"
}, Tu = { class: "er-options" }, $u = ["disabled", "onClick"], Au = { class: "er-search-row" }, Ou = ["disabled"], Ru = ["disabled"], Fu = ["disabled"], Lu = {
  key: 10,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, Nu = { class: "er-saved-head" }, Du = {
  key: 0,
  class: "er-reverify-note",
  role: "status"
}, Bu = { class: "er-saved-grid" }, Pu = ["data-freshness"], ju = { class: "er-saved-top" }, Vu = { class: "er-date" }, qu = ["data-state"], Hu = { class: "er-saved-query" }, Uu = {
  key: 0,
  class: "er-saved-note"
}, Ku = { class: "er-saved-actions" }, Wu = ["onClick"], Xu = ["disabled", "onClick"], zu = ["onClick"], Gu = ["onClick"], Ju = ["onClick"], Qu = {
  key: 11,
  class: "er-trace"
}, Yu = {
  key: 12,
  class: "er-hint"
}, Zu = /* @__PURE__ */ gi({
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
      const g = !m.value, u = window.LuminaUI;
      if (u != null && u.setLargeText) {
        u.setLargeText(g), m.value = g;
        return;
      }
      m.value = g, typeof document < "u" && document.documentElement.classList.toggle("lumina-large-text", g);
      try {
        localStorage.setItem("lumina_large_text_v1", g ? "1" : "0");
      } catch {
      }
    }
    const k = (g) => {
      var M;
      const u = (M = g == null ? void 0 : g.detail) == null ? void 0 : M.enabled;
      typeof u == "boolean" && (m.value = u);
    };
    function N(g) {
      var M;
      const u = window.LuminaUI;
      (M = u == null ? void 0 : u.openFamilyFollowupCard) == null || M.call(u, g);
    }
    const V = X(typeof navigator > "u" ? !0 : navigator.onLine), K = X(!1), P = X(null), z = X(null), L = X(null), F = X([]), H = X(""), W = X(""), ne = X(null), me = X(null), qe = X(null), Ce = X([]), Ge = X(null), Ze = /* @__PURE__ */ new Set(), we = X(!1), Te = X(!1), Ft = X(0), He = X(""), _t = X(0), et = X([]), xe = X({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), bt = X([]), Je = X({}), De = X(""), Lt = X(""), sn = X(null), tt = X(null), Re = X({ state: "idle", id: "" }), nt = X(""), st = X({});
    let Fe = 0;
    function ot(g, { accepted: u = 0, rejected: M = 0, actions: D, message: p } = {}) {
      var Qe, dt;
      const { localScanned: S, localMatched: B, cloudPayloadBytes: le, engine: te } = xe.value, re = (Qe = et.value.find((Xt) => Xt.key === "search")) == null ? void 0 : Qe.state, Ke = g === "think" ? "running" : "done";
      (dt = window.LuminaCompanion) == null || dt.setState(g, {
        message: p,
        quoteCount: u,
        actions: D,
        traceSummary: { scanned: S, hit: B, sentBytes: le, accepted: u, rejected: M },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: h.value ? "合成案例 · " + S + " 条" : S + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: re === "pending" ? g === "think" ? "等待检索请求" : "本次未执行" : te + " · 命中 " + B + " 条", status: re === "done" ? "done" : re === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: le + " 字节 · 0 原图 / 0 音频", status: Ke },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + u + " 条 / 拦截 " + M + " 条", status: M ? "blocked" : Ke }
        ]
      });
    }
    function fo(g) {
      return g < 1024 ? `${g} B` : `${(g / 1024).toFixed(1)} KB`;
    }
    function c() {
      et.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: we.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function d(g, u, M) {
      const D = et.value.find((p) => p.key === g);
      D && (D.state = u, M !== void 0 && (D.detail = M));
    }
    const y = xt(() => F.value.find((g) => g.id === H.value)), w = xt(() => {
      var g;
      return (((g = L.value) == null ? void 0 : g.candidates) ?? []).map((u) => ({ ...u, memory: F.value.find((M) => M.id === u.memoryId) })).filter((u) => u.memory);
    }), b = xt(() => {
      var g;
      return w.value.length >= 2 && !!((g = L.value) != null && g.clues.length);
    }), x = xt(() => {
      var g;
      return ((g = ne.value) == null ? void 0 : g.map((u) => F.value.find((M) => M.id === u)).filter((u) => !!u)) ?? [];
    }), O = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function E(g) {
      const u = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(g);
      return u ? `${u[1]} · ${u[2]}${u[3] ? ` · 第 ${u[3]} 段` : ""}${u[4] ? ` · 片段 ${Number(u[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[g] ?? (g.startsWith("oral_story_") ? "家庭口述原话" : g.startsWith("user_turn_") ? "用户对话原话" : g);
    }
    const $ = xt(() => {
      const g = L.value;
      return g ? g.status === "matched" ? "一条记录与当前线索吻合" : g.status === "uncertain" ? g.candidates.some((M) => g.clues.some((D) => _(M.memoryId, D.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function _(g, u) {
      var p;
      const M = ((p = L.value) == null ? void 0 : p.comparisons.filter((S) => S.sourceField && S.memoryId === g && S.clueId === u)) ?? [], D = (S) => {
        var B;
        return (B = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(S ?? "")) == null ? void 0 : B[1];
      };
      return M.some((S) => S.status === "supported" && D(S.sourceField) && M.some((B) => B.status === "conflict" && D(B.sourceField) && D(S.sourceField) !== D(B.sourceField)));
    }
    const q = xt(() => {
      var g;
      return (((g = L.value) == null ? void 0 : g.comparisons) ?? []).filter((u) => u.memoryId === H.value && (!W.value || u.clueId === W.value));
    }), R = X(null), j = xt(() => h.value ? [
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
    ]), U = xt(() => !!(L.value && !we.value && !Te.value && !r.value && (w.value.length === 0 || w.value.every((g) => g.supported === 0))));
    function G(g) {
      const u = g ?? (typeof document < "u" ? document.getElementById("er-query") : null);
      u && (u.style.height = "auto", u.style.height = `${Math.min(136, Math.max(46, u.scrollHeight || 46))}px`);
    }
    function oe(g) {
      r.value || K.value || (g.switchDemo && !h.value && rn(!0), n.value = g.text, a.value = "", qt(() => {
        const u = document.getElementById("er-query");
        G(u), u == null || u.focus();
      }), V.value ? Dt(!1) : ge());
    }
    function ee() {
      r.value || K.value || rn(!0);
    }
    async function ge() {
      var u, M, D, p, S;
      if (r.value || K.value) return;
      const g = n.value.trim();
      if (!g) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (u = window.LuminaCompanion) == null || u.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), K.value = !0, a.value = "", i.value = "", L.value = null, Ce.value = [], P.value = null;
      try {
        const B = h.value ? qs() : await Nn.list(), le = [{ id: "scan", label: h.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: B.length + " 条 · 0 字节上传", status: "done" }], te = B.map((We) => ({
          ...We,
          sources: We.sources.filter((In) => In.origin === "user"),
          generated: ""
        })).filter((We) => We.sources.length);
        if (!te.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", (M = window.LuminaCompanion) == null || M.setState("calm", { message: i.value, steps: le });
          return;
        }
        const { matches: re, searched: Ke, total: Qe } = await ol(te, { terms: [g], limit: 5 }), dt = new Map(te.map((We) => [We.id, We]));
        P.value = { query: g, memories: re.map(({ id: We }) => dt.get(We)) }, i.value = `已在本机查找 ${Ke} 条原文。`, (D = window.LuminaCompanion) == null || D.setState("calm", {
          message: "本机查找完成，命中 " + Qe + " 条记录。",
          steps: [...le, { id: "search", label: "端侧混合检索", detail: "命中 " + Qe + " 条", status: "done" }]
        }), await qt();
        const Xt = window.matchMedia("(max-width: 720px)").matches;
        (p = z.value) == null || p.focus({ preventScroll: !Xt });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (S = window.LuminaCompanion) == null || S.setState("calm", { message: a.value }), i.value = "";
      } finally {
        K.value = !1;
      }
    }
    function ke(g, u) {
      const M = R.value;
      if (!M || M.memoryId !== H.value || M.field !== u || !M.quote)
        return [{ text: g, hit: !1 }];
      const D = g.indexOf(M.quote);
      if (D === -1) return [{ text: g, hit: !1 }];
      const p = [];
      D > 0 && p.push({ text: g.slice(0, D), hit: !1 }), p.push({ text: g.slice(D, D + M.quote.length), hit: !0 });
      const S = D + M.quote.length;
      return S < g.length && p.push({ text: g.slice(S), hit: !1 }), p;
    }
    async function Me(g, u, M) {
      var p, S, B;
      ds(g), R.value = { memoryId: g, field: u, quote: M }, await qt(), qe.value && (qe.value.open = !0), await qt();
      const D = (p = me.value) == null ? void 0 : p.querySelector(".er-quote-hl");
      D && typeof D.scrollIntoView == "function" ? D.scrollIntoView({ behavior: "smooth", block: "center" }) : ((S = me.value) == null || S.focus(), (B = me.value) == null || B.scrollIntoView({ block: "start" }));
    }
    async function Ue() {
      r.value || Te.value || (we.value || await on(), we.value && n.value.trim() && Dt(!!o.value.length));
    }
    function Nt() {
      Te.value && (Ga(), Te.value = !1, we.value = !1, Ft.value = 0, He.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。");
    }
    async function on() {
      if (!(r.value || Te.value)) {
        if (we.value) {
          Ya(), we.value = !1, Ft.value = 0, He.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        Te.value = !0, Ft.value = 5, He.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await Qa((g, u) => {
            Te.value && (Ft.value = g, He.value = u);
          }), we.value = !0;
        } catch (g) {
          we.value = !1, g instanceof DOMException && g.name === "AbortError" ? He.value.includes("已取消") || (He.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。") : He.value = `${g instanceof Error ? g.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          Te.value = !1;
        }
      }
    }
    async function Ee(g, u, M) {
      var te;
      const D = JSON.stringify(u), p = new TextEncoder().encode(D).length;
      if (p > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const S = new AbortController(), B = () => S.abort();
      M.addEventListener("abort", B, { once: !0 }), M.aborted && S.abort();
      const le = window.setTimeout(() => S.abort(), 1e5);
      try {
        if (S.signal.aborted) throw new DOMException("Aborted", "AbortError");
        xe.value.cloudPayloadBytes += p, ot("think");
        const re = await fetch(`/api/recall/${g}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: D, signal: S.signal }), Ke = await re.json();
        if (!re.ok) throw new Error(((te = Ke.error) == null ? void 0 : te.message) || `请求失败（${re.status}）`);
        return Ke;
      } finally {
        clearTimeout(le), M.removeEventListener("abort", B);
      }
    }
    function Be() {
      var u, M;
      const g = r.value;
      Fe++, (u = Ge.value) == null || u.abort(), Ge.value = null, r.value = !1, i.value = "已停止。可以调整线索后重新查找。", g && ((M = window.LuminaCompanion) == null || M.setState("calm", { message: i.value }));
    }
    function ft(g, u) {
      var M;
      return (M = L.value) == null ? void 0 : M.comparisons.find((D) => !D.sourceField && D.memoryId === g && D.clueId === u);
    }
    function Kt(g, u) {
      var M;
      return _(g, u) ? "讲述相反" : O[((M = ft(g, u)) == null ? void 0 : M.status) ?? "unknown"];
    }
    function ds(g) {
      H.value !== g && (R.value = null), H.value = g;
    }
    function ho(g) {
      W.value = W.value === g ? "" : g;
    }
    function gr() {
      if (ne.value) {
        ne.value = null;
        return;
      }
      const [g, u] = w.value;
      g && u && (ne.value = [g.memoryId, u.memoryId]);
    }
    function vr(g, u) {
      if (!ne.value) return;
      const M = u.target.value;
      M !== ne.value[1 - g] && (ne.value[g] = M);
    }
    async function yr(g) {
      var u, M;
      ds(g), W.value = "", await qt(), qe.value && (qe.value.open = !0), (u = me.value) == null || u.focus(), (M = me.value) == null || M.scrollIntoView({ block: "start" });
    }
    function po() {
      const g = window.LuminaVoice;
      if (!g) return;
      const u = document.getElementById("erVoiceBtn"), M = document.getElementById("er-query"), D = document.getElementById("erVoiceStatus");
      u && M && g.bind({ button: u, target: M, statusEl: D, defaultLabel: "语音说线索" });
      const p = document.getElementById("erRefineVoiceBtn"), S = document.getElementById("er-correction"), B = document.getElementById("erRefineVoiceStatus");
      p && S && g.bind({ button: p, target: S, statusEl: B, defaultLabel: "语音纠正" });
    }
    async function Wt() {
      const g = kn();
      bt.value = g;
      let u = [];
      try {
        u = await Nn.list();
      } catch {
        u = [];
      }
      !u.length && !h.value && F.value.length && (u = F.value);
      const M = {};
      for (const D of g)
        M[D.id] = pr(D, u);
      Je.value = M;
    }
    function _r() {
      const g = y.value, u = L.value;
      if (!g || !u) return;
      const D = u.comparisons.filter((S) => S.memoryId === g.id).flatMap((S) => {
        var le;
        const B = ((le = u.clues.find((te) => te.id === S.clueId)) == null ? void 0 : le.text) ?? "";
        return S.sources.length ? S.sources.map((te) => ({
          clue: B,
          field: te.field,
          quote: te.quote,
          status: S.status
        })) : S.status === "unknown" ? [] : [{ clue: B, field: "user_note", quote: "", status: S.status }];
      }), p = {
        id: `rc_${g.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: l.value || n.value.trim(),
        corrections: [...o.value],
        demo: h.value,
        memoryId: g.id,
        memoryDate: g.date,
        memoryTitle: g.title,
        fingerprint: Zn(g),
        verdictStatus: u.status,
        resolutionNote: De.value.trim(),
        quotes: D
      };
      Hs(p), sn.value = p, De.value = "", Lt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", Wt();
    }
    function mo(g) {
      var u, M;
      (M = (u = window.LuminaPostcard) == null ? void 0 : u.openForRecallCard) == null || M.call(u, g);
    }
    function hs(g) {
      var D;
      if (r.value) return;
      h.value !== g.demo && rn(g.demo), tt.value = g.id;
      const u = `⟳ 正在重新核验《${g.memoryTitle}》的原文指纹与逐字引文…`;
      nt.value = u;
      const M = window.LuminaUI;
      if ((D = M == null ? void 0 : M.toast) == null || D.call(M, `正在重新核验《${g.memoryTitle}》…`), !V.value) {
        (async () => {
          var S, B;
          await Wt(), await new Promise((le) => setTimeout(le, 320)), tt.value = null, st.value = { ...st.value, [g.id]: "刚刚复核" };
          const p = ((S = Je.value[g.id]) == null ? void 0 : S.reason) ?? "原文指纹一致 · 引文有效";
          nt.value = `✓ 已完成本机离线指纹复核：《${g.memoryTitle}》${p}`, (B = M == null ? void 0 : M.toast) == null || B.call(M, `本机复核完成：${p}`);
        })();
        return;
      }
      n.value = g.query, o.value = [...g.corrections], Dt(!0);
    }
    function br(g) {
      var M;
      if (g.demo) {
        hs(g);
        return;
      }
      const u = window.LuminaUI;
      (M = u == null ? void 0 : u.openDetail) == null || M.call(u, g.memoryId);
    }
    function go(g, u) {
      var p;
      const M = u.trim();
      if (!M) return;
      const D = window.LuminaTts;
      (p = D == null ? void 0 : D.speak) == null || p.call(D, { id: g, text: M, scene: "recall", forceOffline: !V.value });
    }
    function vo(g, u = "听原文") {
      return Re.value.id !== g || Re.value.state === "idle" ? u : Re.value.state === "loading" ? "合成中…" : "停止朗读";
    }
    const yo = (g) => {
      const u = g == null ? void 0 : g.detail;
      u && (Re.value = {
        state: u.state ?? "idle",
        id: u.id ?? ""
      });
    };
    function wr(g) {
      mr(g), Wt();
    }
    const En = () => {
      Wt();
    }, ln = () => {
      V.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    bi(() => {
      var g;
      po(), ln(), (g = document.getElementById("openRecallDemo")) == null || g.addEventListener("click", ee), tc(hs), Wt(), window.addEventListener("online", ln), window.addEventListener("offline", ln), window.addEventListener("lumina:records-changed", En), window.addEventListener("lumina:recall-cards-changed", En), window.addEventListener("lumina:tts-state", yo), window.addEventListener("lumina:large-text-changed", k);
    }), wi(() => {
      var g;
      (g = document.getElementById("openRecallDemo")) == null || g.removeEventListener("click", ee), window.removeEventListener("online", ln), window.removeEventListener("offline", ln), window.removeEventListener("lumina:records-changed", En), window.removeEventListener("lumina:recall-cards-changed", En), window.removeEventListener("lumina:tts-state", yo), window.removeEventListener("lumina:large-text-changed", k);
    }), Pi(L, async () => {
      await qt(), po();
    });
    async function Dt(g = !1) {
      var re, Ke, Qe, dt, Xt, We, In, Tn, bo, wo, xo;
      if (r.value || K.value) return;
      (Ke = (re = window.LuminaVoice) == null ? void 0 : re.stopAll) == null || Ke.call(re);
      const u = n.value.trim();
      if (!u) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      g || (o.value = []), P.value = null, r.value = !0;
      const M = ++Fe;
      (Qe = window.LuminaCompanion) == null || Qe.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let D;
      try {
        D = h.value ? qs() : await Nn.list();
      } catch {
        if (M !== Fe) return;
        r.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (dt = window.LuminaCompanion) == null || dt.setState("calm", { message: a.value });
        return;
      }
      if (M !== Fe) return;
      if (!D.length) {
        r.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (Xt = window.LuminaCompanion) == null || Xt.setState("calm", { message: a.value });
        return;
      }
      F.value = D, r.value = !0, a.value = "", L.value = null, Ce.value = [], H.value = "", W.value = "", R.value = null, Ze.clear(), ne.value = null, Lt.value = "", xe.value = {
        localScanned: D.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: we.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, l.value = u, c(), d("parse", "active", "正在拆解人物/地点/时间线索"), _t.value = 0;
      const p = new AbortController();
      Ge.value = p;
      const S = /* @__PURE__ */ new Date(), B = `${S.getFullYear()}-${String(S.getMonth() + 1).padStart(2, "0")}-${String(S.getDate()).padStart(2, "0")}`, le = performance.now(), te = window.setInterval(() => {
        M === Fe && (_t.value = Math.round(performance.now() - le));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let he = await Ee("start", { query: u, corrections: o.value, today: B }, p.signal);
        d("parse", "done", "线索条件已拆解");
        for (let Y = 0; he.phase === "tools"; Y++) {
          if (Y >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const ce = await Promise.all((he.calls ?? []).map(async (fe) => {
            let $e, wt;
            if (fe.name === "search_memories") {
              const _e = fe.args;
              i.value = "正在本机查找相关记录…", d("search", "active", we.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), ot("think");
              const lt = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Pe = await ol(F.value, _e, "hybrid", lt);
              if ($e = Pe, M !== Fe) return { callId: fe.id, result: null };
              xe.value.localScanned = Math.max(xe.value.localScanned, Pe.searched), xe.value.localMatched = Math.max(xe.value.localMatched, Pe.total), wt = `检索 ${Pe.searched} 条，命中 ${Pe.total} 条，返回 ${Pe.matches.length} 条`, d("search", "done", `${Pe.matches.length} 条候选（${we.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (fe.name === "get_memory") {
              i.value = "正在读取候选原文…", d("read", "active", `正在读取第 ${Ze.size + 1} 条`);
              const _e = F.value.find((lt) => lt.id === fe.args.id) ?? null;
              _e && Ze.add(_e.id), xe.value.localRead = Ze.size, $e = { memory: _e ? { ..._e, generated: "" } : null }, wt = _e ? `已读取 ${_e.date} 的记录及 ${_e.sources.length} 个来源字段` : "原始记录不存在", d("read", "done", `已精读 ${Ze.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Ce.value.push({ name: fe.name, args: JSON.stringify(fe.args), result: wt, time: Math.round(performance.now() - le) }), { callId: fe.id, result: $e };
          }));
          if (M !== Fe) return;
          i.value = "正在对照原文，并检查引用和语义…", d("verify", "active", "逐字核验 + 独立零温审批中"), he = await Ee("continue", { sessionId: he.sessionId, results: ce }, p.signal);
        }
        if (M !== Fe) return;
        if (!he.result) throw new Error("没有收到完整的证据结果，请重试。");
        const $n = new Map((h.value ? D : await Nn.list()).map((Y) => [Y.id, Y]));
        if (M !== Fe) return;
        let ps = 0;
        for (const Y of he.result.comparisons) {
          const ce = $n.get(Y.memoryId);
          (!Ze.has(Y.memoryId) || !ce || Y.sourceField && !ce.sources.some((fe) => fe.field === Y.sourceField && fe.origin === "user") || Y.sources.some((fe) => !fe.quote.trim() || Y.sourceField && fe.field !== Y.sourceField || !ce.sources.some(($e) => $e.field === fe.field && ($e.origin === "user" || $e.field === "record_date" && $e.origin === "metadata" && $e.text === fe.quote) && $e.text.includes(fe.quote)))) && ps++;
        }
        if (ps)
          throw ot("stop", { rejected: he.result.rejected + ps }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        if (d("parse", "done"), Ze.size && d("read", "done", `已精读 ${Ze.size} 条`), d("verify", "done", `放行 ${he.result.checkedQuotes} 处 / 拦截 ${he.result.rejected} 项`), L.value = he.result, F.value = D.map((Y) => $n.get(Y.id) ?? Y), H.value = ((We = he.result.candidates[0]) == null ? void 0 : We.memoryId) ?? "", tt.value) {
          const Y = bt.value.find((ce) => ce.id === tt.value);
          if (Y) {
            const ce = $n.get(Y.memoryId) ?? (H.value ? $n.get(H.value) : void 0);
            if (ce) {
              const $e = Zn(ce), wt = he.result.comparisons.filter((_e) => _e.memoryId === ce.id).flatMap((_e) => {
                var Pe;
                const lt = ((Pe = he.result.clues.find((An) => An.id === _e.clueId)) == null ? void 0 : Pe.text) ?? "";
                return _e.sources.map((An) => ({ clue: lt, field: An.field, quote: An.quote, status: _e.status }));
              });
              Hs({
                ...Y,
                memoryId: ce.id,
                memoryDate: ce.date,
                memoryTitle: ce.title,
                fingerprint: $e,
                verdictStatus: he.result.status,
                quotes: wt.length ? wt : Y.quotes
              }), Wt();
            }
            st.value = { ...st.value, [Y.id]: "刚刚复核" };
            const fe = ((In = Je.value[Y.id]) == null ? void 0 : In.reason) ?? "原文指纹一致 · 引文有效";
            nt.value = `✓ 重新核验完成：《${Y.memoryTitle}》${fe}`, (bo = (Tn = window.LuminaUI) == null ? void 0 : Tn.toast) == null || bo.call(Tn, `重新核验完成：${fe}`);
          }
        }
        const { checkedQuotes: ms, rejected: gs } = he.result, So = /* @__PURE__ */ new Set(), Co = [], xr = [...he.result.comparisons].sort((Y, ce) => +!!ce.sourceField - +!!Y.sourceField);
        for (const Y of xr) for (const { field: ce, quote: fe } of Y.sources) {
          if (ce === "record_date") continue;
          const $e = JSON.stringify([Y.memoryId, ce, fe]);
          if (So.has($e)) continue;
          So.add($e);
          const wt = Y.sourceField ? E(ce) + (Y.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + E(ce);
          Co.push({ label: wt, onTrigger: () => {
            var _e, lt, Pe;
            (_e = window.LuminaCompanion) == null || _e.collapse({ preserveResult: !0 }), (Pe = (lt = window.LuminaUI) == null ? void 0 : lt.openReviewChat) == null || Pe.call(lt, { instant: !0 }), Me(Y.memoryId, ce, fe);
          } });
        }
        if (ot(gs ? "stop" : ms ? "verified" : "calm", {
          accepted: ms,
          rejected: gs,
          actions: Co,
          message: !gs && !ms ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !h.value) {
          const Y = he.result.candidates.filter(({ memoryId: ce }) => he.result.clues.some(({ id: fe }) => _(ce, fe))).map(({ memoryId: ce }) => ce);
          (wo = window.LuminaCompanion) == null || wo.rememberOralConflicts(Y);
        }
        i.value = `已完成 ${Ce.value.length} 次本地工具执行；${((performance.now() - le) / 1e3).toFixed(1)} 秒。`;
      } catch (he) {
        if (M !== Fe) return;
        a.value = p.signal.aborted ? "已停止检索。" : he instanceof DOMException && he.name === "AbortError" ? "请求超时，请稍后重试。" : he instanceof Error ? he.message : "检索失败，请稍后重试。", ((xo = window.LuminaCompanion) == null ? void 0 : xo.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(te), M === Fe && (_t.value = Math.round(performance.now() - le), r.value = !1, Ge.value = null, tt.value = null);
      }
    }
    function _o(g) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(g), s.value = "", Dt(!0);
    }
    function rn(g) {
      h.value !== g && (P.value = null, Be(), h.value = g, L.value = null, Ce.value = [], o.value = [], F.value = [], H.value = "", W.value = "", R.value = null, a.value = "", ne.value = null, l.value = "", s.value = "", et.value = [], n.value = h.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = h.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => rn(!0) }), (g, u) => {
      var M, D;
      return I(), T("section", {
        class: Le(["er-workspace", { "er-workspace--large": m.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        v("div", nc, [
          u[13] || (u[13] = v("div", null, [
            v("h2", null, "找回当时的原话。"),
            v("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          v("div", sc, [
            v("button", {
              class: Le(["er-link er-onnx-btn", { active: we.value }]),
              type: "button",
              disabled: r.value || K.value || Te.value,
              "aria-pressed": we.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: on
            }, A(Te.value ? `加载 ONNX 向量 ${Ft.value}%（首次下载缓存后秒开）…` : we.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, oc),
            Te.value ? (I(), T("button", {
              key: 0,
              class: "er-link er-onnx-cancel",
              type: "button",
              onClick: Nt
            }, "取消")) : Z("", !0),
            v("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": m.value,
              onClick: C
            }, [...u[12] || (u[12] = [
              v("span", { "aria-hidden": "true" }, "Aa", -1),
              ve(" 大字阅读", -1)
            ])], 8, lc),
            v("button", {
              class: "er-link er-family-btn",
              type: "button",
              onClick: u[0] || (u[0] = (p) => N())
            }, "家庭追问卡"),
            v("button", {
              class: "er-link",
              type: "button",
              disabled: r.value || K.value,
              onClick: u[1] || (u[1] = (p) => rn(!h.value))
            }, A(h.value ? "返回我的记录" : "试用合成案例"), 9, rc)
          ])
        ]),
        He.value ? (I(), T("p", ic, A(He.value), 1)) : Z("", !0),
        h.value ? (I(), T("p", ac, "合成案例 · 现在查找的是样例日记。")) : Z("", !0),
        v("form", {
          class: "er-search",
          onSubmit: u[6] || (u[6] = jt((p) => V.value ? Dt(!1) : ge(), ["prevent"]))
        }, [
          v("div", cc, [
            u[15] || (u[15] = v("label", { for: "er-query" }, "回忆线索", -1)),
            v("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: r.value || K.value,
              "aria-pressed": "false",
              title: "端侧语音转写，音频只留在本机"
            }, [...u[14] || (u[14] = [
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
              ve(),
              v("span", null, "语音说线索", -1)
            ])], 8, uc)
          ]),
          Ln(v("textarea", {
            id: "er-query",
            "onUpdate:modelValue": u[2] || (u[2] = (p) => n.value = p),
            disabled: r.value || K.value,
            maxlength: "1000",
            rows: "1",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onInput: u[3] || (u[3] = (p) => G(p.target)),
            onKeydown: [
              u[4] || (u[4] = Qo(jt((p) => V.value ? Dt(!1) : ge(), ["ctrl", "prevent"]), ["enter"])),
              u[5] || (u[5] = Qo(jt((p) => V.value ? Dt(!1) : ge(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, fc), [
            [Es, n.value]
          ]),
          u[17] || (u[17] = v("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          v("div", dc, [
            v("div", hc, [
              v("button", {
                id: "erAiSearchBtn",
                class: Le(V.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: r.value || K.value
              }, A(r.value ? "正在核对…" : V.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, pc),
              v("button", {
                id: "erLocalSearchBtn",
                class: Le(V.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: r.value || K.value || Te.value,
                onClick: ge
              }, A(K.value ? "正在本机查找…" : V.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, mc),
              r.value ? (I(), T("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: Be
              }, "停止")) : Z("", !0)
            ]),
            v("p", gc, A(V.value ? "AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。" : "当前离线，可用「本机查找」读取这台设备上的原文。"), 1)
          ]),
          v("div", vc, [
            u[16] || (u[16] = v("span", { class: "er-quick-label" }, "试试问", -1)),
            (I(!0), T(J, null, pe(j.value, (p, S) => (I(), T("button", {
              key: S,
              class: "er-quick-pill",
              type: "button",
              disabled: r.value || K.value,
              title: p.text,
              onClick: (B) => oe(p)
            }, [
              v("b", null, A(p.tag), 1)
            ], 8, yc))), 128))
          ])
        ], 32),
        v("p", _c, A(i.value), 1),
        P.value ? (I(), T("section", bc, [
          v("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: z,
            tabindex: "-1"
          }, [
            u[18] || (u[18] = ve("本机候选原文 ", -1)),
            v("span", null, A(P.value.memories.length) + " 条", 1)
          ], 512),
          v("p", wc, "线索「" + A(P.value.query) + "」 · 由你阅读并判断。", 1),
          P.value.memories.length ? Z("", !0) : (I(), T("p", xc, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (I(!0), T(J, null, pe(P.value.memories, (p, S) => (I(), T("details", {
            key: p.id,
            open: S === 0,
            class: "er-local-record"
          }, [
            v("summary", null, [
              v("time", {
                datetime: p.date
              }, A(p.date), 9, Cc),
              v("strong", null, A(p.title), 1)
            ]),
            (I(!0), T(J, null, pe(p.sources, (B) => (I(), T("div", {
              key: B.field
            }, [
              v("h4", null, A(E(B.field)), 1),
              v("p", null, A(B.text), 1)
            ]))), 128))
          ], 8, Sc))), 128))
        ])) : Z("", !0),
        (r.value || L.value) && et.value.length ? (I(), T("div", kc, [
          v("div", Mc, [
            v("span", null, A(r.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            v("span", Ec, A((_t.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          v("ol", Ic, [
            (I(!0), T(J, null, pe(et.value, (p) => (I(), T("li", {
              key: p.key,
              class: Le(["er-step", p.state])
            }, [
              u[19] || (u[19] = v("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              v("div", Tc, [
                v("strong", null, A(p.label), 1),
                v("span", null, A(p.detail), 1)
              ])
            ], 2))), 128))
          ]),
          v("div", $c, [
            v("div", Ac, [
              v("small", null, "端侧检索 (" + A(xe.value.engine) + ")", 1),
              v("strong", null, "本机扫描 " + A(xe.value.localScanned) + " 条 · 命中 " + A(xe.value.localMatched) + " 条 · 精读 " + A(xe.value.localRead) + " 条", 1)
            ]),
            v("div", Oc, [
              u[20] || (u[20] = v("small", null, "云端请求数据", -1)),
              v("strong", null, A(fo(xe.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            v("div", Rc, [
              u[21] || (u[21] = v("small", null, "多模态隐私边界", -1)),
              v("strong", null, "音频上传 " + A(xe.value.audioUploads) + " 次 · 原图上传 " + A(xe.value.photoUploads) + " 张", 1)
            ]),
            v("div", Fc, [
              u[22] || (u[22] = v("small", null, "逐字引文校验", -1)),
              L.value ? (I(), T("strong", Lc, "放行 " + A(L.value.checkedQuotes) + " 处 · 拦截 " + A(L.value.rejected) + " 项", 1)) : (I(), T("strong", Nc, "等待核验裁决"))
            ])
          ])
        ])) : Z("", !0),
        a.value ? (I(), T("p", Dc, A(a.value), 1)) : Z("", !0),
        U.value ? (I(), T("div", Bc, [
          u[23] || (u[23] = v("div", null, [
            v("strong", null, "没找到完全对上的原词？"),
            v("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          v("button", {
            class: "er-link",
            type: "button",
            onClick: Ue
          }, "开启端侧语义并重检")
        ])) : Z("", !0),
        L.value ? (I(), T("div", Pc, [
          v("div", null, [
            v("h3", null, A($.value), 1),
            v("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + A(L.value.rejected ? `有 ${L.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          b.value ? (I(), T("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!ne.value,
            onClick: gr
          }, A(ne.value ? "收起对照" : "对照两条记录"), 9, jc)) : Z("", !0)
        ])) : Z("", !0),
        L.value && b.value ? Ln((I(), T("section", Vc, [
          u[25] || (u[25] = v("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          ne.value ? (I(), T("div", qc, [
            (I(), T(J, null, pe([0, 1], (p) => v("div", {
              key: p,
              class: "er-compare-picker"
            }, [
              v("label", {
                for: `er-compare-record-${p}`
              }, A(p === 0 ? "第一条记录" : "第二条记录"), 9, Hc),
              v("select", {
                id: `er-compare-record-${p}`,
                value: ne.value[p],
                onChange: (S) => vr(p, S)
              }, [
                (I(!0), T(J, null, pe(w.value, (S) => (I(), T("option", {
                  key: S.memoryId,
                  value: S.memoryId,
                  disabled: S.memoryId === ne.value[1 - p]
                }, A(S.memory.date) + " · " + A(S.memory.title), 9, Kc))), 128))
              ], 40, Uc)
            ])), 64))
          ])) : Z("", !0),
          v("div", Wc, [
            (I(!0), T(J, null, pe(L.value.clues, (p) => (I(), T("button", {
              key: p.id,
              class: Le(["er-clue", { active: W.value === p.id }]),
              type: "button",
              "aria-pressed": W.value === p.id,
              onClick: (S) => ho(p.id)
            }, A(p.text), 11, Xc))), 128))
          ]),
          (I(!0), T(J, null, pe(L.value.clues, (p) => (I(), T("article", {
            key: p.id,
            class: Le(["er-compare-row", { "er-compare-row-active": W.value === p.id }])
          }, [
            v("h4", null, A(p.text), 1),
            (I(!0), T(J, null, pe(x.value, (S) => {
              var B, le, te;
              return I(), T("div", {
                key: S.id,
                class: "er-proof er-compare-side"
              }, [
                v("div", zc, [
                  v("span", Gc, A(S.date), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": ((B = ft(S.id, p.id)) == null ? void 0 : B.status) ?? "unknown"
                  }, A(Kt(S.id, p.id)), 9, Jc)
                ]),
                (I(!0), T(J, null, pe(((le = ft(S.id, p.id)) == null ? void 0 : le.sources) ?? [], (re, Ke) => {
                  var Qe;
                  return I(), T("blockquote", {
                    key: Ke,
                    class: "er-quote-clickable",
                    onClick: (dt) => Me(S.id, re.field, re.quote)
                  }, [
                    v("span", {
                      class: "er-ink-quote",
                      "data-status": (Qe = ft(S.id, p.id)) == null ? void 0 : Qe.status
                    }, A(re.quote), 9, Yc),
                    v("cite", null, [
                      ve(A(E(re.field)) + " · 已核对逐字引用 ", 1),
                      v("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: jt((dt) => Me(S.id, re.field, re.quote), ["stop"])
                      }, "定位原文 ↗", 8, Zc)
                    ])
                  ], 8, Qc);
                }), 128)),
                (te = ft(S.id, p.id)) != null && te.sources.length ? Z("", !0) : (I(), T("p", eu, "这条记录没有可引用的原文依据。")),
                v("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${S.date} ${S.title} 的原文`,
                  onClick: (re) => yr(S.id)
                }, [...u[24] || (u[24] = [
                  ve("查看原文 ", -1),
                  v("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, tu)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [ma, ne.value]
        ]) : Z("", !0),
        L.value ? (I(), T("div", nu, [
          v("aside", su, [
            u[27] || (u[27] = v("h3", null, "你的线索", -1)),
            u[28] || (u[28] = v("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (I(!0), T(J, null, pe(L.value.clues, (p) => (I(), T("button", {
              key: p.id,
              class: Le(["er-clue", { active: W.value === p.id }]),
              "aria-pressed": W.value === p.id,
              onClick: (S) => ho(p.id)
            }, A(p.text), 11, ou))), 128)),
            o.value.length ? (I(), T("div", lu, [
              u[26] || (u[26] = v("h4", null, "本轮纠正", -1)),
              (I(!0), T(J, null, pe(o.value, (p, S) => (I(), T("p", { key: S }, A(p), 1))), 128))
            ])) : Z("", !0)
          ]),
          v("section", ru, [
            v("h3", null, [
              u[29] || (u[29] = ve("候选记忆 ", -1)),
              v("span", null, A(w.value.length), 1)
            ]),
            w.value.length ? Z("", !0) : (I(), T("p", iu, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (I(!0), T(J, null, pe(w.value, (p) => (I(), T("button", {
              key: p.memoryId,
              class: Le(["er-memory", { active: H.value === p.memoryId }]),
              "aria-pressed": H.value === p.memoryId,
              onClick: (S) => ds(p.memoryId)
            }, [
              v("span", cu, A(p.memory.date), 1),
              v("strong", null, A(p.memory.title), 1),
              v("span", uu, [
                ve(A(p.supported) + " 条线索有支持 · " + A(p.conflicts) + " 条明确冲突", 1),
                L.value.clues.some((S) => _(p.memoryId, S.id)) ? (I(), T(J, { key: 0 }, [
                  ve(" · 有相反讲述")
                ], 64)) : Z("", !0)
              ]),
              (I(!0), T(J, null, pe(L.value.clues.filter((S) => !W.value || S.id === W.value), (S) => {
                var B;
                return I(), T("span", {
                  key: S.id,
                  class: "er-matrix"
                }, [
                  v("span", null, A(S.text), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": ((B = ft(p.memoryId, S.id)) == null ? void 0 : B.status) ?? "unknown"
                  }, A(Kt(p.memoryId, S.id)), 9, fu)
                ]);
              }), 128))
            ], 10, au))), 128))
          ]),
          v("section", {
            ref_key: "originalPanel",
            ref: me,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            v("div", du, [
              u[30] || (u[30] = v("h3", { style: { margin: "0" } }, "原始证据", -1)),
              y.value && !h.value ? (I(), T("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: u[7] || (u[7] = (p) => N(y.value.id))
              }, "家庭追问卡")) : Z("", !0)
            ]),
            y.value ? (I(), T(J, { key: 0 }, [
              v("p", hu, A(y.value.date) + " · " + A(y.value.id), 1),
              (I(!0), T(J, null, pe(q.value, (p) => {
                var S;
                return I(), T("article", {
                  key: JSON.stringify([p.clueId, p.sourceField]),
                  class: "er-proof"
                }, [
                  v("h4", null, [
                    ve(A((S = L.value.clues.find((B) => B.id === p.clueId)) == null ? void 0 : S.text), 1),
                    p.sourceField ? (I(), T(J, { key: 0 }, [
                      ve(" · " + A(E(p.sourceField)), 1)
                    ], 64)) : Z("", !0)
                  ]),
                  v("span", {
                    class: "er-tag",
                    "data-status": p.status
                  }, A(p.sourceField ? O[p.status] : Kt(p.memoryId, p.clueId)), 9, pu),
                  !p.sourceField && _(p.memoryId, p.clueId) ? (I(), T("p", mu, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : p.status === "unknown" ? (I(), T("p", gu, "没有找到足够的原文依据。未提及，不代表没有发生。")) : Z("", !0),
                  (I(!0), T(J, null, pe(p.sources, (B, le) => (I(), T("blockquote", {
                    key: le,
                    class: "er-quote-clickable",
                    onClick: (te) => Me(y.value.id, B.field, B.quote)
                  }, [
                    v("span", null, A(B.quote), 1),
                    v("cite", null, [
                      ve(A(E(B.field)) + " · 已核对逐字引用 ", 1),
                      v("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: jt((te) => Me(y.value.id, B.field, B.quote), ["stop"])
                      }, "定位原文 ↗", 8, yu),
                      u[31] || (u[31] = ve()),
                      v("button", {
                        class: Le(["er-link er-tts-btn", { active: Re.value.id === `ev-${y.value.id}-${le}` && Re.value.state !== "idle" }]),
                        type: "button",
                        onClick: jt((te) => go(`ev-${y.value.id}-${le}`, B.quote), ["stop"])
                      }, A(vo(`ev-${y.value.id}-${le}`)), 11, _u)
                    ])
                  ], 8, vu))), 128))
                ]);
              }), 128)),
              v("details", {
                ref_key: "originalDetails",
                ref: qe,
                class: "er-original"
              }, [
                u[33] || (u[33] = v("summary", null, "查看这条记录的完整来源", -1)),
                (I(!0), T(J, null, pe(y.value.sources, (p) => (I(), T("div", {
                  key: p.field
                }, [
                  v("h4", null, [
                    ve(A(E(p.field)) + " ", 1),
                    p.origin === "image_model" ? (I(), T("small", bu, "未核对的 AI 观察")) : Z("", !0)
                  ]),
                  v("p", null, [
                    (I(!0), T(J, null, pe(ke(p.text, p.field), (S, B) => (I(), T(J, { key: B }, [
                      S.hit ? (I(), T("mark", wu, A(S.text), 1)) : (I(), T(J, { key: 1 }, [
                        ve(A(S.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                y.value.generated ? (I(), T("div", xu, [
                  u[32] || (u[32] = v("h4", null, [
                    ve("AI 整理 / 保存正文 "),
                    v("small", null, "不作为用户原话证据")
                  ], -1)),
                  v("p", null, A(y.value.generated), 1)
                ])) : Z("", !0),
                y.value.sources.some((p) => p.origin === "user") ? Z("", !0) : (I(), T("p", Su, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              v("div", Cu, [
                u[36] || (u[36] = v("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                v("div", ku, [
                  Ln(v("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": u[8] || (u[8] = (p) => De.value = p),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [Es, De.value]
                  ]),
                  v("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: _r
                  }, [...u[34] || (u[34] = [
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
                    ve(),
                    v("span", null, "收入可核验回忆卡", -1)
                  ])])
                ]),
                Lt.value ? (I(), T("p", Mu, [
                  ve(A(Lt.value) + " ", 1),
                  sn.value ? (I(), T("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: u[9] || (u[9] = (p) => mo(sn.value))
                  }, [...u[35] || (u[35] = [
                    Lo('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])])) : Z("", !0)
                ])) : Z("", !0)
              ])
            ], 64)) : (I(), T("p", Eu, "选一条候选记录查看证据。"))
          ], 512)
        ])) : Z("", !0),
        L.value ? (I(), T("section", Iu, [
          v("h3", null, A(((M = L.value.clarification) == null ? void 0 : M.question) || "有什么线索需要调整？"), 1),
          v("div", Tu, [
            (I(!0), T(J, null, pe(((D = L.value.clarification) == null ? void 0 : D.options) ?? [], (p, S) => (I(), T("button", {
              key: S,
              class: "er-option",
              disabled: r.value,
              onClick: (B) => _o(p.text)
            }, A(p.label), 9, $u))), 128))
          ]),
          v("form", {
            onSubmit: u[11] || (u[11] = jt((p) => s.value.trim() && _o(s.value.trim()), ["prevent"]))
          }, [
            u[38] || (u[38] = v("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            v("div", Au, [
              Ln(v("input", {
                id: "er-correction",
                "onUpdate:modelValue": u[10] || (u[10] = (p) => s.value = p),
                disabled: r.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, Ou), [
                [Es, s.value]
              ]),
              v("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: r.value,
                "aria-pressed": "false",
                title: "离线语音补充或纠正线索"
              }, [...u[37] || (u[37] = [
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
                ve(),
                v("span", null, "语音纠正", -1)
              ])], 8, Ru),
              v("button", {
                class: "er-primary",
                disabled: r.value || !s.value.trim()
              }, "调整后重新查找", 8, Fu)
            ]),
            u[39] || (u[39] = v("div", {
              id: "erRefineVoiceStatus",
              class: "er-voice-status",
              hidden: "",
              role: "status",
              "aria-live": "polite"
            }, null, -1))
          ], 32),
          u[40] || (u[40] = v("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : Z("", !0),
        bt.value.length ? (I(), T("section", Lu, [
          v("div", Nu, [
            v("h3", null, [
              u[41] || (u[41] = ve("已保存的可核验回忆卡 ", -1)),
              v("span", null, A(bt.value.length), 1)
            ]),
            u[42] || (u[42] = v("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          nt.value ? (I(), T("p", Du, A(nt.value), 1)) : Z("", !0),
          v("div", Bu, [
            (I(!0), T(J, null, pe(bt.value, (p) => {
              var S, B, le;
              return I(), T("article", {
                key: p.id,
                class: "er-saved-card",
                "data-freshness": ((S = Je.value[p.id]) == null ? void 0 : S.state) ?? "valid"
              }, [
                v("div", ju, [
                  v("span", Vu, A(p.memoryDate) + " · " + A(p.memoryTitle), 1),
                  v("span", {
                    class: "er-fresh-tag",
                    "data-state": tt.value === p.id ? "verifying" : ((B = Je.value[p.id]) == null ? void 0 : B.state) ?? "valid"
                  }, A(tt.value === p.id ? "⟳ 正在重新核验原文与引文…" : (((le = Je.value[p.id]) == null ? void 0 : le.reason) ?? "原文指纹一致 · 引文有效") + (st.value[p.id] ? " · " + st.value[p.id] : "")), 9, qu)
                ]),
                v("p", Hu, "线索：" + A(p.query), 1),
                p.resolutionNote ? (I(), T("p", Uu, "备注：" + A(p.resolutionNote), 1)) : Z("", !0),
                (I(!0), T(J, null, pe(p.quotes.filter((te) => te.quote).slice(0, 2), (te, re) => (I(), T("blockquote", {
                  key: re,
                  class: "er-saved-quote"
                }, "“" + A(te.quote) + "”", 1))), 128)),
                v("div", Ku, [
                  p.quotes.some((te) => te.quote) ? (I(), T("button", {
                    key: 0,
                    class: Le(["er-link er-tts-btn", { active: Re.value.id === `rc-${p.id}` && Re.value.state !== "idle" }]),
                    type: "button",
                    onClick: (te) => go(`rc-${p.id}`, `${p.memoryDate} ${p.memoryTitle}。` + p.quotes.filter((re) => re.quote).slice(0, 2).map((re) => re.quote).join("。"))
                  }, A(vo(`rc-${p.id}`)), 11, Wu)) : Z("", !0),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    disabled: r.value,
                    onClick: (te) => hs(p)
                  }, A(tt.value === p.id ? "核验中…" : "重新核验"), 9, Xu),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (te) => mo(p)
                  }, [...u[43] || (u[43] = [
                    Lo('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])], 8, zu),
                  p.demo ? Z("", !0) : (I(), T("button", {
                    key: 1,
                    class: "er-link",
                    type: "button",
                    onClick: (te) => br(p)
                  }, "查看原文", 8, Gu)),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (te) => wr(p.id)
                  }, "删除", 8, Ju)
                ])
              ], 8, Pu);
            }), 128))
          ])
        ])) : Z("", !0),
        Ce.value.length ? (I(), T("details", Qu, [
          v("summary", null, "为什么这样判断 · 查看真实工具执行（" + A(Ce.value.length) + " 次）", 1),
          v("ol", null, [
            (I(!0), T(J, null, pe(Ce.value, (p, S) => (I(), T("li", { key: S }, [
              v("strong", null, A(p.name), 1),
              v("span", null, A(p.result) + " · " + A(p.time) + "ms", 1),
              v("code", null, A(p.args), 1)
            ]))), 128))
          ]),
          u[44] || (u[44] = v("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : Z("", !0),
        l.value && !L.value && !r.value && !a.value ? (I(), T("p", Yu, "上次线索：" + A(l.value), 1)) : Z("", !0)
      ], 2);
    };
  }
}), il = document.getElementById("evidenceWorkspace");
il && (La(Zu).mount(il), window.LuminaEvidence = { version: "0.1.0" });
