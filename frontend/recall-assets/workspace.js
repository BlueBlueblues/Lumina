/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ws(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const de = {}, Qt = [], Ut = () => {
}, fr = () => !1, ts = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Xs = (e) => e.startsWith("onUpdate:"), ct = Object.assign, dr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Ml = Object.prototype.hasOwnProperty, ie = (e, t) => Ml.call(e, t), Y = Array.isArray, Yt = (e) => ns(e) === "[object Map]", hr = (e) => ns(e) === "[object Set]", ae = (e) => typeof e == "function", we = (e) => typeof e == "string", Rt = (e) => typeof e == "symbol", ye = (e) => e !== null && typeof e == "object", pr = (e) => (ye(e) || ae(e)) && ae(e.then) && ae(e.catch), mr = Object.prototype.toString, ns = (e) => mr.call(e), El = (e) => ns(e).slice(8, -1), gr = (e) => ns(e) === "[object Object]", zs = (e) => we(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, dn = /* @__PURE__ */ Ws(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ss = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Il = /-\w/g, Et = ss(
  (e) => e.replace(Il, (t) => t.slice(1).toUpperCase())
), Tl = /\B([A-Z])/g, Ft = ss(
  (e) => e.replace(Tl, "-$1").toLowerCase()
), vr = ss((e) => e.charAt(0).toUpperCase() + e.slice(1)), _s = ss(
  (e) => e ? `on${vr(e)}` : ""
), Mt = (e, t) => !Object.is(e, t), jn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, yr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Gs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Io;
const os = () => Io || (Io = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Js(e) {
  if (Y(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], o = we(s) ? Rl(s) : Js(s);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (we(e) || ye(e))
    return e;
}
const $l = /;(?![^(]*\))/g, Al = /:([^]+)/, Ol = /\/\*[^]*?\*\//g;
function Rl(e) {
  const t = {};
  return e.replace(Ol, "").split($l).forEach((n) => {
    if (n) {
      const s = n.split(Al);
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
const Fl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ll = /* @__PURE__ */ Ws(Fl);
function _r(e) {
  return !!e || e === "";
}
const br = (e) => !!(e && e.__v_isRef === !0), $ = (e) => we(e) ? e : e == null ? "" : Y(e) || ye(e) && (e.toString === mr || !ae(e.toString)) ? br(e) ? $(e.value) : JSON.stringify(e, wr, 2) : String(e), wr = (e, t) => br(t) ? wr(e, t.value) : Yt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, o], r) => (n[bs(s, r) + " =>"] = o, n),
    {}
  )
} : hr(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => bs(n))
} : Rt(t) ? bs(t) : ye(t) && !Y(t) && !gr(t) ? String(t) : t, bs = (e, t = "") => {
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
class Nl {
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
function Dl() {
  return Be;
}
let ce;
const ws = /* @__PURE__ */ new WeakSet();
class xr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Be && Be.active && Be.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ws.has(this) && (ws.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Cr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, To(this), kr(this);
    const t = ce, n = et;
    ce = this, et = !0;
    try {
      return this.fn();
    } finally {
      Mr(this), ce = t, et = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Zs(t);
      this.deps = this.depsTail = void 0, To(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ws.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    $s(this) && this.run();
  }
  get dirty() {
    return $s(this);
  }
}
let Sr = 0, hn, pn;
function Cr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = pn, pn = e;
    return;
  }
  e.next = hn, hn = e;
}
function Qs() {
  Sr++;
}
function Ys() {
  if (--Sr > 0)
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
function kr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Mr(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const o = s.prevDep;
    s.version === -1 ? (s === n && (n = o), Zs(s), Bl(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = o;
  }
  e.deps = t, e.depsTail = n;
}
function $s(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Er(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Er(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === _n) || (e.globalVersion = _n, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !$s(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ce, s = et;
  ce = e, et = !0;
  try {
    kr(e);
    const o = e.fn(e._value);
    (t.version === 0 || Mt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    ce = n, et = s, Mr(e), e.flags &= -3;
  }
}
function Zs(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (s && (s.nextSub = o, e.prevSub = void 0), o && (o.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Zs(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Bl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let et = !0;
const Ir = [];
function It() {
  Ir.push(et), et = !1;
}
function Tt() {
  const e = Ir.pop();
  et = e === void 0 ? !0 : e;
}
function To(e) {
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
class Pl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class eo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ce || !et || ce === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ce)
      n = this.activeLink = new Pl(ce, this), ce.deps ? (n.prevDep = ce.depsTail, ce.depsTail.nextDep = n, ce.depsTail = n) : ce.deps = ce.depsTail = n, Tr(n);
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
    Qs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ys();
    }
  }
}
function Tr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Tr(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const As = /* @__PURE__ */ new WeakMap(), Kt = Symbol(
  ""
), Os = Symbol(
  ""
), bn = Symbol(
  ""
);
function Ee(e, t, n) {
  if (et && ce) {
    let s = As.get(e);
    s || As.set(e, s = /* @__PURE__ */ new Map());
    let o = s.get(n);
    o || (s.set(n, o = new eo()), o.map = s, o.key = n), o.track();
  }
}
function gt(e, t, n, s, o, r) {
  const l = As.get(e);
  if (!l) {
    _n++;
    return;
  }
  const i = (a) => {
    a && a.trigger();
  };
  if (Qs(), t === "clear")
    l.forEach(i);
  else {
    const a = Y(e), h = a && zs(n);
    if (a && n === "length") {
      const f = Number(s);
      l.forEach((g, k) => {
        (k === "length" || k === bn || !Rt(k) && k >= f) && i(g);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && i(l.get(n)), h && i(l.get(bn)), t) {
        case "add":
          a ? h && i(l.get("length")) : (i(l.get(Kt)), Yt(e) && i(l.get(Os)));
          break;
        case "delete":
          a || (i(l.get(Kt)), Yt(e) && i(l.get(Os)));
          break;
        case "set":
          Yt(e) && i(l.get(Kt));
          break;
      }
  }
  Ys();
}
function zt(e) {
  const t = se(e);
  return t === e ? t : (Ee(t, "iterate", bn), Je(e) ? t : t.map(Se));
}
function rs(e) {
  return Ee(e = se(e), "iterate", bn), e;
}
const jl = {
  __proto__: null,
  [Symbol.iterator]() {
    return xs(this, Symbol.iterator, Se);
  },
  concat(...e) {
    return zt(this).concat(
      ...e.map((t) => Y(t) ? zt(t) : t)
    );
  },
  entries() {
    return xs(this, "entries", (e) => (e[1] = Se(e[1]), e));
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
    return Ss(this, "includes", e);
  },
  indexOf(...e) {
    return Ss(this, "indexOf", e);
  },
  join(e) {
    return zt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ss(this, "lastIndexOf", e);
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
    return $o(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return $o(this, "reduceRight", e, t);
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
    return zt(this).toReversed();
  },
  toSorted(e) {
    return zt(this).toSorted(e);
  },
  toSpliced(...e) {
    return zt(this).toSpliced(...e);
  },
  unshift(...e) {
    return un(this, "unshift", e);
  },
  values() {
    return xs(this, "values", Se);
  }
};
function xs(e, t, n) {
  const s = rs(e), o = s[t]();
  return s !== e && !Je(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const Vl = Array.prototype;
function pt(e, t, n, s, o, r) {
  const l = rs(e), i = l !== e && !Je(e), a = l[t];
  if (a !== Vl[t]) {
    const g = a.apply(e, r);
    return i ? Se(g) : g;
  }
  let h = n;
  l !== e && (i ? h = function(g, k) {
    return n.call(this, Se(g), k, e);
  } : n.length > 2 && (h = function(g, k) {
    return n.call(this, g, k, e);
  }));
  const f = a.call(l, h, s);
  return i && o ? o(f) : f;
}
function $o(e, t, n, s) {
  const o = rs(e);
  let r = n;
  return o !== e && (Je(e) ? n.length > 3 && (r = function(l, i, a) {
    return n.call(this, l, i, a, e);
  }) : r = function(l, i, a) {
    return n.call(this, l, Se(i), a, e);
  }), o[t](r, ...s);
}
function Ss(e, t, n) {
  const s = se(e);
  Ee(s, "iterate", bn);
  const o = s[t](...n);
  return (o === -1 || o === !1) && so(n[0]) ? (n[0] = se(n[0]), s[t](...n)) : o;
}
function un(e, t, n = []) {
  It(), Qs();
  const s = se(e)[t].apply(e, n);
  return Ys(), Tt(), s;
}
const ql = /* @__PURE__ */ Ws("__proto__,__v_isRef,__isVue"), $r = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Rt)
);
function Hl(e) {
  Rt(e) || (e = String(e));
  const t = se(this);
  return Ee(t, "has", e), t.hasOwnProperty(e);
}
class Ar {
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
      return s === (o ? r ? Zl : Lr : r ? Fr : Rr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = Y(t);
    if (!o) {
      let a;
      if (l && (a = jl[n]))
        return a;
      if (n === "hasOwnProperty")
        return Hl;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Fe(t) ? t : s
    );
    if ((Rt(n) ? $r.has(n) : ql(n)) || (o || Ee(t, "get", n), r))
      return i;
    if (Fe(i)) {
      const a = l && zs(n) ? i : i.value;
      return o && ye(a) ? Fs(a) : a;
    }
    return ye(i) ? o ? Fs(i) : Nr(i) : i;
  }
}
class Or extends Ar {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let r = t[n];
    if (!this._isShallow) {
      const a = $t(r);
      if (!Je(s) && !$t(s) && (r = se(r), s = se(s)), !Y(t) && Fe(r) && !Fe(s))
        return a || (r.value = s), !0;
    }
    const l = Y(t) && zs(n) ? Number(n) < t.length : ie(t, n), i = Reflect.set(
      t,
      n,
      s,
      Fe(t) ? t : o
    );
    return t === se(o) && (l ? Mt(s, r) && gt(t, "set", n, s) : gt(t, "add", n, s)), i;
  }
  deleteProperty(t, n) {
    const s = ie(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && s && gt(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Rt(n) || !$r.has(n)) && Ee(t, "has", n), s;
  }
  ownKeys(t) {
    return Ee(
      t,
      "iterate",
      Y(t) ? "length" : Kt
    ), Reflect.ownKeys(t);
  }
}
class Ul extends Ar {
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
const Kl = /* @__PURE__ */ new Or(), Wl = /* @__PURE__ */ new Ul(), Xl = /* @__PURE__ */ new Or(!0);
const Rs = (e) => e, Rn = (e) => Reflect.getPrototypeOf(e);
function zl(e, t, n) {
  return function(...s) {
    const o = this.__v_raw, r = se(o), l = Yt(r), i = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, h = o[e](...s), f = n ? Rs : t ? Wn : Se;
    return !t && Ee(
      r,
      "iterate",
      a ? Os : Kt
    ), {
      // iterator protocol
      next() {
        const { value: g, done: k } = h.next();
        return k ? { value: g, done: k } : {
          value: i ? [f(g[0]), f(g[1])] : f(g),
          done: k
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
function Gl(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, l = se(r), i = se(o);
      e || (Mt(o, i) && Ee(l, "get", o), Ee(l, "get", i));
      const { has: a } = Rn(l), h = t ? Rs : e ? Wn : Se;
      if (a.call(l, o))
        return h(r.get(o));
      if (a.call(l, i))
        return h(r.get(i));
      r !== l && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && Ee(se(o), "iterate", Kt), o.size;
    },
    has(o) {
      const r = this.__v_raw, l = se(r), i = se(o);
      return e || (Mt(o, i) && Ee(l, "has", o), Ee(l, "has", i)), o === i ? r.has(o) : r.has(o) || r.has(i);
    },
    forEach(o, r) {
      const l = this, i = l.__v_raw, a = se(i), h = t ? Rs : e ? Wn : Se;
      return !e && Ee(a, "iterate", Kt), i.forEach((f, g) => o.call(r, h(f), h(g), l));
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
        const r = se(this);
        return Rn(r).has.call(r, o) || (r.add(o), gt(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !Je(r) && !$t(r) && (r = se(r));
        const l = se(this), { has: i, get: a } = Rn(l);
        let h = i.call(l, o);
        h || (o = se(o), h = i.call(l, o));
        const f = a.call(l, o);
        return l.set(o, r), h ? Mt(r, f) && gt(l, "set", o, r) : gt(l, "add", o, r), this;
      },
      delete(o) {
        const r = se(this), { has: l, get: i } = Rn(r);
        let a = l.call(r, o);
        a || (o = se(o), a = l.call(r, o)), i && i.call(r, o);
        const h = r.delete(o);
        return a && gt(r, "delete", o, void 0), h;
      },
      clear() {
        const o = se(this), r = o.size !== 0, l = o.clear();
        return r && gt(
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
    n[o] = zl(o, e, t);
  }), n;
}
function to(e, t) {
  const n = Gl(e, t);
  return (s, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? s : Reflect.get(
    ie(n, o) && o in s ? n : s,
    o,
    r
  );
}
const Jl = {
  get: /* @__PURE__ */ to(!1, !1)
}, Ql = {
  get: /* @__PURE__ */ to(!1, !0)
}, Yl = {
  get: /* @__PURE__ */ to(!0, !1)
};
const Rr = /* @__PURE__ */ new WeakMap(), Fr = /* @__PURE__ */ new WeakMap(), Lr = /* @__PURE__ */ new WeakMap(), Zl = /* @__PURE__ */ new WeakMap();
function ei(e) {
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
function ti(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : ei(El(e));
}
function Nr(e) {
  return $t(e) ? e : no(
    e,
    !1,
    Kl,
    Jl,
    Rr
  );
}
function ni(e) {
  return no(
    e,
    !1,
    Xl,
    Ql,
    Fr
  );
}
function Fs(e) {
  return no(
    e,
    !0,
    Wl,
    Yl,
    Lr
  );
}
function no(e, t, n, s, o) {
  if (!ye(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = ti(e);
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
function Zt(e) {
  return $t(e) ? Zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function $t(e) {
  return !!(e && e.__v_isReadonly);
}
function Je(e) {
  return !!(e && e.__v_isShallow);
}
function so(e) {
  return e ? !!e.__v_raw : !1;
}
function se(e) {
  const t = e && e.__v_raw;
  return t ? se(t) : e;
}
function si(e) {
  return !ie(e, "__v_skip") && Object.isExtensible(e) && yr(e, "__v_skip", !0), e;
}
const Se = (e) => ye(e) ? Nr(e) : e, Wn = (e) => ye(e) ? Fs(e) : e;
function Fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function X(e) {
  return oi(e, !1);
}
function oi(e, t) {
  return Fe(e) ? e : new ri(e, t);
}
class ri {
  constructor(t, n) {
    this.dep = new eo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : se(t), this._value = n ? t : Se(t), this.__v_isShallow = n;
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
const ii = {
  get: (e, t, n) => t === "__v_raw" ? e : li(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const o = e[t];
    return Fe(o) && !Fe(n) ? (o.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Dr(e) {
  return Zt(e) ? e : new Proxy(e, ii);
}
class ai {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new eo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = _n - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ce !== this)
      return Cr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Er(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function ui(e, t, n = !1) {
  let s, o;
  return ae(e) ? s = e : (s = e.get, o = e.set), new ai(s, o, n);
}
const Ln = {}, Xn = /* @__PURE__ */ new WeakMap();
let qt;
function ci(e, t = !1, n = qt) {
  if (n) {
    let s = Xn.get(n);
    s || Xn.set(n, s = []), s.push(e);
  }
}
function fi(e, t, n = de) {
  const { immediate: s, deep: o, once: r, scheduler: l, augmentJob: i, call: a } = n, h = (L) => o ? L : Je(L) || o === !1 || o === 0 ? vt(L, 1) : vt(L);
  let f, g, k, M, N = !1, V = !1;
  if (Fe(e) ? (g = () => e.value, N = Je(e)) : Zt(e) ? (g = () => h(e), N = !0) : Y(e) ? (V = !0, N = e.some((L) => Zt(L) || Je(L)), g = () => e.map((L) => {
    if (Fe(L))
      return L.value;
    if (Zt(L))
      return h(L);
    if (ae(L))
      return a ? a(L, 2) : L();
  })) : ae(e) ? t ? g = a ? () => a(e, 2) : e : g = () => {
    if (k) {
      It();
      try {
        k();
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
  } : g = Ut, t && o) {
    const L = g, H = o === !0 ? 1 / 0 : o;
    g = () => vt(L(), H);
  }
  const K = Dl(), P = () => {
    f.stop(), K && K.active && dr(K.effects, f);
  };
  if (r && t) {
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
          k && k();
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
  return i && i(F), f = new xr(g), f.scheduler = l ? () => l(F, !1) : F, M = (L) => ci(L, !1, f), k = f.onStop = () => {
    const L = Xn.get(f);
    if (L) {
      if (a)
        a(L, 4);
      else
        for (const H of L) H();
      Xn.delete(f);
    }
  }, t ? s ? F(!0) : z = f.run() : l ? l(F.bind(null, !0), !0) : f.run(), P.pause = f.pause.bind(f), P.resume = f.resume.bind(f), P.stop = P, P;
}
function vt(e, t = 1 / 0, n) {
  if (t <= 0 || !ye(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Fe(e))
    vt(e.value, t, n);
  else if (Y(e))
    for (let s = 0; s < e.length; s++)
      vt(e[s], t, n);
  else if (hr(e) || Yt(e))
    e.forEach((s) => {
      vt(s, t, n);
    });
  else if (gr(e)) {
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
    ls(o, t, n);
  }
}
function _t(e, t, n, s) {
  if (ae(e)) {
    const o = En(e, t, n, s);
    return o && pr(o) && o.catch((r) => {
      ls(r, t, n);
    }), o;
  }
  if (Y(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(_t(e[r], t, n, s));
    return o;
  }
}
function ls(e, t, n, s = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || de;
  if (t) {
    let i = t.parent;
    const a = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const f = i.ec;
      if (f) {
        for (let g = 0; g < f.length; g++)
          if (f[g](e, a, h) === !1)
            return;
      }
      i = i.parent;
    }
    if (r) {
      It(), En(r, null, 10, [
        e,
        a,
        h
      ]), Tt();
      return;
    }
  }
  di(e, n, o, s, l);
}
function di(e, t, n, s = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const Re = [];
let it = -1;
const en = [];
let Ct = null, Gt = 0;
const Br = /* @__PURE__ */ Promise.resolve();
let zn = null;
function Ht(e) {
  const t = zn || Br;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function hi(e) {
  let t = it + 1, n = Re.length;
  for (; t < n; ) {
    const s = t + n >>> 1, o = Re[s], r = wn(o);
    r < e || r === e && o.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function oo(e) {
  if (!(e.flags & 1)) {
    const t = wn(e), n = Re[Re.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= wn(n) ? Re.push(e) : Re.splice(hi(t), 0, e), e.flags |= 1, Pr();
  }
}
function Pr() {
  zn || (zn = Br.then(Vr));
}
function pi(e) {
  Y(e) ? en.push(...e) : Ct && e.id === -1 ? Ct.splice(Gt + 1, 0, e) : e.flags & 1 || (en.push(e), e.flags |= 1), Pr();
}
function Ao(e, t, n = it + 1) {
  for (; n < Re.length; n++) {
    const s = Re[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Re.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function jr(e) {
  if (en.length) {
    const t = [...new Set(en)].sort(
      (n, s) => wn(n) - wn(s)
    );
    if (en.length = 0, Ct) {
      Ct.push(...t);
      return;
    }
    for (Ct = t, Gt = 0; Gt < Ct.length; Gt++) {
      const n = Ct[Gt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Ct = null, Gt = 0;
  }
}
const wn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Vr(e) {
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
    it = -1, Re.length = 0, jr(), zn = null, (Re.length || en.length) && Vr();
  }
}
let Ge = null, qr = null;
function Gn(e) {
  const t = Ge;
  return Ge = e, qr = e && e.type.__scopeId || null, t;
}
function mi(e, t = Ge, n) {
  if (!t || e._n)
    return e;
  const s = (...o) => {
    s._d && Do(-1);
    const r = Gn(t);
    let l;
    try {
      l = e(...o);
    } finally {
      Gn(r), s._d && Do(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Nn(e, t) {
  if (Ge === null)
    return e;
  const n = us(Ge), s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, l, i, a = de] = t[o];
    r && (ae(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && vt(l), s.push({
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
function Pt(e, t, n, s) {
  const o = e.dirs, r = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    r && (i.oldValue = r[l].value);
    let a = i.dir[s];
    a && (It(), _t(a, n, 8, [
      e.el,
      i,
      e,
      t
    ]), Tt());
  }
}
const gi = Symbol("_vte"), vi = (e) => e.__isTeleport, yi = Symbol("_leaveCb");
function ro(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ro(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function _i(e, t) {
  return ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ct({ name: e.name }, t, { setup: e })
  ) : e;
}
function bi(e) {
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
  const r = s.shapeFlag & 4 ? us(s.component) : s.el, l = o ? null : r, { i, r: a } = e, h = t && t.r, f = i.refs === de ? i.refs = {} : i.refs, g = i.setupState, k = se(g), M = g === de ? fr : (N) => ie(k, N);
  if (h != null && h !== a) {
    if (Oo(t), we(h))
      f[h] = null, M(h) && (g[h] = null);
    else if (Fe(h)) {
      h.value = null;
      const N = t;
      N.k && (f[N.k] = null);
    }
  }
  if (ae(a))
    En(a, i, 12, [l, f]);
  else {
    const N = we(a), V = Fe(a);
    if (N || V) {
      const K = () => {
        if (e.f) {
          const P = N ? M(a) ? g[a] : f[a] : a.value;
          if (o)
            Y(P) && dr(P, r);
          else if (Y(P))
            P.includes(r) || P.push(r);
          else if (N)
            f[a] = [r], M(a) && (g[a] = f[a]);
          else {
            const z = [r];
            a.value = z, e.k && (f[e.k] = z);
          }
        } else N ? (f[a] = l, M(a) && (g[a] = l)) : V && (a.value = l, e.k && (f[e.k] = l));
      };
      if (l) {
        const P = () => {
          K(), Jn.delete(e);
        };
        P.id = -1, Jn.set(e, P), qe(P, n);
      } else
        Oo(e), K();
    }
  }
}
function Oo(e) {
  const t = Jn.get(e);
  t && (t.flags |= 8, Jn.delete(e));
}
os().requestIdleCallback;
os().cancelIdleCallback;
const gn = (e) => !!e.type.__asyncLoader, wi = (e) => e.type.__isKeepAlive;
function xi(e, t, n = Ot, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      It();
      const i = uo(n), a = _t(t, n, e, l);
      return i(), Tt(), a;
    });
    return s ? o.unshift(r) : o.push(r), r;
  }
}
const Hr = (e) => (t, n = Ot) => {
  (!Sn || e === "sp") && xi(e, (...s) => t(...s), n);
}, Si = Hr("m"), Ci = Hr("um"), ki = Symbol.for("v-ndc");
function me(e, t, n, s) {
  let o;
  const r = n, l = Y(e);
  if (l || we(e)) {
    const i = l && Zt(e);
    let a = !1, h = !1;
    i && (a = !Je(e), h = $t(e), e = rs(e)), o = new Array(e.length);
    for (let f = 0, g = e.length; f < g; f++)
      o[f] = t(
        a ? h ? Wn(Se(e[f])) : Se(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let i = 0; i < e; i++)
      o[i] = t(i + 1, i, void 0, r);
  } else if (ye(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (i, a) => t(i, a, void 0, r)
      );
    else {
      const i = Object.keys(e);
      o = new Array(i.length);
      for (let a = 0, h = i.length; a < h; a++) {
        const f = i[a];
        o[a] = t(e[f], f, a, r);
      }
    }
  else
    o = [];
  return o;
}
const Ls = (e) => e ? ol(e) ? us(e) : Ls(e.parent) : null, vn = (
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
    $parent: (e) => Ls(e.parent),
    $root: (e) => Ls(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      oo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ht.bind(e.proxy)),
    $watch: (e) => Ut
  })
), Cs = (e, t) => e !== de && !e.__isScriptSetup && ie(e, t), Mi = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: o, props: r, accessCache: l, type: i, appContext: a } = e;
    let h;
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
        if (Cs(s, t))
          return l[t] = 1, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (h = e.propsOptions[0]) && ie(h, t)
        )
          return l[t] = 3, r[t];
        if (n !== de && ie(n, t))
          return l[t] = 4, n[t];
        l[t] = 0;
      }
    }
    const f = vn[t];
    let g, k;
    if (f)
      return t === "$attrs" && Ee(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (g = i.__cssModules) && (g = g[t])
    )
      return g;
    if (n !== de && ie(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      k = a.config.globalProperties, ie(k, t)
    )
      return k[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: o, ctx: r } = e;
    return Cs(o, t) ? (o[t] = n, !0) : ie(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: o, propsOptions: r, type: l }
  }, i) {
    let a, h;
    return !!(n[i] || Cs(t, i) || (a = r[0]) && ie(a, i) || ie(s, i) || ie(vn, i) || ie(o.config.globalProperties, i) || (h = l.__cssModules) && h[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ie(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ur() {
  return {
    app: null,
    config: {
      isNativeTag: fr,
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
let Ei = 0;
function Ii(e, t) {
  return function(s, o = null) {
    ae(s) || (s = ct({}, s)), o != null && !ye(o) && (o = null);
    const r = Ur(), l = /* @__PURE__ */ new WeakSet(), i = [];
    let a = !1;
    const h = r.app = {
      _uid: Ei++,
      _component: s,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: da,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...g) {
        return l.has(f) || (f && ae(f.install) ? (l.add(f), f.install(h, ...g)) : ae(f) && (l.add(f), f(h, ...g))), h;
      },
      mixin(f) {
        return h;
      },
      component(f, g) {
        return g ? (r.components[f] = g, h) : r.components[f];
      },
      directive(f, g) {
        return g ? (r.directives[f] = g, h) : r.directives[f];
      },
      mount(f, g, k) {
        if (!a) {
          const M = h._ceVNode || ut(s, o);
          return M.appContext = r, k === !0 ? k = "svg" : k === !1 && (k = void 0), e(M, f, k), a = !0, h._container = f, f.__vue_app__ = h, us(M.component);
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
      provide(f, g) {
        return r.provides[f] = g, h;
      },
      runWithContext(f) {
        const g = tn;
        tn = h;
        try {
          return f();
        } finally {
          tn = g;
        }
      }
    };
    return h;
  };
}
let tn = null;
function Ti(e, t, n = !1) {
  const s = la();
  if (s || tn) {
    let o = tn ? tn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && ae(t) ? t.call(s && s.proxy) : t;
  }
}
const Kr = {}, Wr = () => Object.create(Kr), Xr = (e) => Object.getPrototypeOf(e) === Kr;
function $i(e, t, n, s = !1) {
  const o = {}, r = Wr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), zr(e, t, o, r);
  for (const l in e.propsOptions[0])
    l in o || (o[l] = void 0);
  n ? e.props = s ? o : ni(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function Ai(e, t, n, s) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, i = se(o), [a] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const f = e.vnode.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        let k = f[g];
        if (is(e.emitsOptions, k))
          continue;
        const M = t[k];
        if (a)
          if (ie(r, k))
            M !== r[k] && (r[k] = M, h = !0);
          else {
            const N = Et(k);
            o[N] = Ns(
              a,
              i,
              N,
              M,
              e,
              !1
            );
          }
        else
          M !== r[k] && (r[k] = M, h = !0);
      }
    }
  } else {
    zr(e, t, o, r) && (h = !0);
    let f;
    for (const g in i)
      (!t || // for camelCase
      !ie(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ft(g)) === g || !ie(t, f))) && (a ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[f] !== void 0) && (o[g] = Ns(
        a,
        i,
        g,
        void 0,
        e,
        !0
      )) : delete o[g]);
    if (r !== i)
      for (const g in r)
        (!t || !ie(t, g)) && (delete r[g], h = !0);
  }
  h && gt(e.attrs, "set", "");
}
function zr(e, t, n, s) {
  const [o, r] = e.propsOptions;
  let l = !1, i;
  if (t)
    for (let a in t) {
      if (dn(a))
        continue;
      const h = t[a];
      let f;
      o && ie(o, f = Et(a)) ? !r || !r.includes(f) ? n[f] = h : (i || (i = {}))[f] = h : is(e.emitsOptions, a) || (!(a in s) || h !== s[a]) && (s[a] = h, l = !0);
    }
  if (r) {
    const a = se(n), h = i || de;
    for (let f = 0; f < r.length; f++) {
      const g = r[f];
      n[g] = Ns(
        o,
        a,
        g,
        h[g],
        e,
        !ie(h, g)
      );
    }
  }
  return l;
}
function Ns(e, t, n, s, o, r) {
  const l = e[n];
  if (l != null) {
    const i = ie(l, "default");
    if (i && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && ae(a)) {
        const { propsDefaults: h } = o;
        if (n in h)
          s = h[n];
        else {
          const f = uo(o);
          s = h[n] = a.call(
            null,
            t
          ), f();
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
    ] && (s === "" || s === Ft(n)) && (s = !0));
  }
  return s;
}
function Oi(e, t, n = !1) {
  const s = t.propsCache, o = s.get(e);
  if (o)
    return o;
  const r = e.props, l = {}, i = [];
  if (!r)
    return ye(e) && s.set(e, Qt), Qt;
  if (Y(r))
    for (let h = 0; h < r.length; h++) {
      const f = Et(r[h]);
      Ro(f) && (l[f] = de);
    }
  else if (r)
    for (const h in r) {
      const f = Et(h);
      if (Ro(f)) {
        const g = r[h], k = l[f] = Y(g) || ae(g) ? { type: g } : ct({}, g), M = k.type;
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
        k[
          0
          /* shouldCast */
        ] = N, k[
          1
          /* shouldCastTrue */
        ] = V, (N || ie(k, "default")) && i.push(f);
      }
    }
  const a = [l, i];
  return ye(e) && s.set(e, a), a;
}
function Ro(e) {
  return e[0] !== "$" && !dn(e);
}
const lo = (e) => e === "_" || e === "_ctx" || e === "$stable", io = (e) => Y(e) ? e.map(at) : [at(e)], Ri = (e, t, n) => {
  if (t._n)
    return t;
  const s = mi((...o) => io(t(...o)), n);
  return s._c = !1, s;
}, Gr = (e, t, n) => {
  const s = e._ctx;
  for (const o in e) {
    if (lo(o)) continue;
    const r = e[o];
    if (ae(r))
      t[o] = Ri(o, r, s);
    else if (r != null) {
      const l = io(r);
      t[o] = () => l;
    }
  }
}, Jr = (e, t) => {
  const n = io(t);
  e.slots.default = () => n;
}, Qr = (e, t, n) => {
  for (const s in t)
    (n || !lo(s)) && (e[s] = t[s]);
}, Fi = (e, t, n) => {
  const s = e.slots = Wr();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Qr(s, t, n), n && yr(s, "_", o, !0)) : Gr(t, s);
  } else t && Jr(e, t);
}, Li = (e, t, n) => {
  const { vnode: s, slots: o } = e;
  let r = !0, l = de;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : Qr(o, t, n) : (r = !t.$stable, Gr(t, o)), l = t;
  } else t && (Jr(e, t), l = { default: 1 });
  if (r)
    for (const i in o)
      !lo(i) && l[i] == null && delete o[i];
}, qe = Qi;
function Ni(e) {
  return Di(e);
}
function Di(e, t) {
  const n = os();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: o,
    patchProp: r,
    createElement: l,
    createText: i,
    createComment: a,
    setText: h,
    setElementText: f,
    parentNode: g,
    nextSibling: k,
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
      w = k(u), s(u, y, x), u = w;
    s(d, y, x);
  }, L = ({ el: u, anchor: d }) => {
    let y;
    for (; u && u !== d; )
      y = k(u), o(u), u = y;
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
    if (A = u.el = l(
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
      ks(u, S),
      O,
      I
    ), U && Pt(u, null, x, "created"), te(A, u, u.scopeId, O, x), q) {
      for (const re in q)
        re !== "value" && !dn(re) && r(A, re, null, q[re], S, x);
      "value" in q && r(A, "value", null, q.value, S), (b = q.onVnodeBeforeMount) && lt(b, x, u);
    }
    U && Pt(u, null, x, "beforeMount");
    const G = Bi(w, j);
    G && j.beforeEnter(A), s(A, d, y), ((b = q && q.onVnodeMounted) || G || U) && qe(() => {
      b && lt(b, x, u), G && j.enter(A), U && Pt(u, null, x, "mounted");
    }, w);
  }, te = (u, d, y, x, w) => {
    if (y && M(u, y), x)
      for (let S = 0; S < x.length; S++)
        M(u, x[S]);
    if (w) {
      let S = w.subTree;
      if (d === S || el(S.type) && (S.ssContent === d || S.ssFallback === d)) {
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
    if (y && jt(y, !1), (U = j.onVnodeBeforeUpdate) && lt(U, y, d, u), q && Pt(d, u, y, "beforeUpdate"), y && jt(y, !0), (R.innerHTML && j.innerHTML == null || R.textContent && j.textContent == null) && f(I, ""), b ? Ce(
      u.dynamicChildren,
      b,
      I,
      y,
      x,
      ks(d, w),
      S
    ) : O || nt(
      u,
      d,
      I,
      null,
      y,
      x,
      ks(d, w),
      S,
      !1
    ), A > 0) {
      if (A & 16)
        Qe(I, R, j, y, w);
      else if (A & 2 && R.class !== j.class && r(I, "class", null, j.class, w), A & 4 && r(I, "style", R.style, j.style, w), A & 8) {
        const G = d.dynamicProps;
        for (let re = 0; re < G.length; re++) {
          const ee = G[re], ve = R[ee], ke = j[ee];
          (ke !== ve || ee === "value") && r(I, ee, ve, ke, w, y);
        }
      }
      A & 1 && u.children !== d.children && f(I, d.children);
    } else !O && b == null && Qe(I, R, j, y, w);
    ((U = j.onVnodeUpdated) || q) && qe(() => {
      U && lt(U, y, d, u), q && Pt(d, u, y, "updated");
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
        A.shapeFlag & 198) ? g(A.el) : (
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
          !dn(S) && !(S in y) && r(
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
        O !== I && S !== "value" && r(u, S, I, O, w, x);
      }
      "value" in y && r(u, "value", d.value, y.value, w);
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
    (d.key != null || w && d === w.subTree) && Yr(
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
    ) : Ie(
      d,
      y,
      x,
      w,
      S,
      O,
      A
    ) : Lt(u, d, A);
  }, Ie = (u, d, y, x, w, S, O) => {
    const I = u.component = ra(
      u,
      x,
      w
    );
    if (wi(u) && (I.ctx.renderer = ot), ia(I, !1, O), I.asyncDep) {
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
    if (Gi(u, d, y))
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
        let { next: R, bu: j, u: U, parent: G, vnode: re } = u;
        {
          const Xe = Zr(u);
          if (Xe) {
            R && (R.el = re.el, bt(u, R, O)), Xe.asyncDep.then(() => {
              u.isUnmounted || I();
            });
            return;
          }
        }
        let ee = R, ve;
        jt(u, !1), R ? (R.el = re.el, bt(u, R, O)) : R = re, j && jn(j), (ve = R.props && R.props.onVnodeBeforeUpdate) && lt(ve, G, R, re), jt(u, !0);
        const ke = Lo(u), Me = u.subTree;
        u.subTree = ke, V(
          Me,
          ke,
          // parent may have changed if it's in a teleport
          g(Me.el),
          // anchor may have changed if it's in a fragment
          Ze(Me),
          u,
          w,
          S
        ), R.el = ke.el, ee === null && Ji(u, ke.el), U && qe(U, w), (ve = R.props && R.props.onVnodeUpdated) && qe(
          () => lt(ve, G, R, re),
          w
        );
      } else {
        let R;
        const { el: j, props: U } = d, { bm: G, m: re, parent: ee, root: ve, type: ke } = u, Me = gn(d);
        jt(u, !1), G && jn(G), !Me && (R = U && U.onVnodeBeforeMount) && lt(R, ee, d), jt(u, !0);
        {
          ve.ce && // @ts-expect-error _def is private
          ve.ce._def.shadowRoot !== !1 && ve.ce._injectChildStyle(ke);
          const Xe = u.subTree = Lo(u);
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
        if (re && qe(re, w), !Me && (R = U && U.onVnodeMounted)) {
          const Xe = d;
          qe(
            () => lt(R, ee, Xe),
            w
          );
        }
        (d.shapeFlag & 256 || ee && gn(ee.vnode) && ee.vnode.shapeFlag & 256) && u.a && qe(u.a, w), u.isMounted = !0, d = y = x = null;
      }
    };
    u.scope.on();
    const A = u.effect = new xr(I);
    u.scope.off();
    const b = u.update = A.run.bind(A), q = u.job = A.runIfDirty.bind(A);
    q.i = u, q.id = u.uid, A.scheduler = () => oo(q), jt(u, !0), b();
  }, bt = (u, d, y) => {
    d.component = u;
    const x = u.vnode.props;
    u.vnode = d, u.next = null, Ai(u, d.props, x, y), Li(u, d.children, y), It(), Ao(u), Tt();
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
    u = u || Qt, d = d || Qt;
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
      const U = b, G = b, re = /* @__PURE__ */ new Map();
      for (b = G; b <= j; b++) {
        const Te = d[b] = A ? kt(d[b]) : at(d[b]);
        Te.key != null && re.set(Te.key, b);
      }
      let ee, ve = 0;
      const ke = j - G + 1;
      let Me = !1, Xe = 0;
      const Dt = new Array(ke);
      for (b = 0; b < ke; b++) Dt[b] = 0;
      for (b = U; b <= R; b++) {
        const Te = u[b];
        if (ve >= ke) {
          Pe(Te, w, S, !0);
          continue;
        }
        let je;
        if (Te.key != null)
          je = re.get(Te.key);
        else
          for (ee = G; ee <= j; ee++)
            if (Dt[ee - G] === 0 && cn(Te, d[ee])) {
              je = ee;
              break;
            }
        je === void 0 ? Pe(Te, w, S, !0) : (Dt[je - G] = b + 1, je >= Xe ? Xe = je : Me = !0, V(
          Te,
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
      const on = Me ? Pi(Dt) : Qt;
      for (ee = on.length - 1, b = ke - 1; b >= 0; b--) {
        const Te = G + b, je = d[Te], rn = d[Te + 1], ft = Te + 1 < q ? (
          // #13559, fallback to el placeholder for unresolved async component
          rn.el || rn.placeholder
        ) : x;
        Dt[b] === 0 ? V(
          null,
          je,
          y,
          ft,
          w,
          S,
          O,
          I,
          A
        ) : Me && (ee < 0 || b !== on[ee] ? Ye(je, y, ft, 2) : ee--);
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
        }, re = () => {
          S._isLeaving && S[yi](
            !0
            /* cancelled */
          ), R(S, () => {
            G(), U && U();
          });
        };
        j ? j(S, G, re) : re();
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
    const G = q & 1 && j, re = !gn(u);
    let ee;
    if (re && (ee = O && O.onVnodeBeforeUnmount) && lt(ee, d, u), q & 6)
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
    (re && (ee = O && O.onVnodeUnmounted) || G) && qe(() => {
      ee && lt(ee, d, u), G && Pt(u, null, d, "unmounted");
    }, y);
  }, Nt = (u) => {
    const { type: d, el: y, anchor: x, transition: w } = u;
    if (d === J) {
      sn(y, x);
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
  }, sn = (u, d) => {
    let y;
    for (; u !== d; )
      y = k(u), o(u), u = y;
    o(d);
  }, We = (u, d, y) => {
    const { bum: x, scope: w, job: S, subTree: O, um: I, m: A, a: b } = u;
    Fo(A), Fo(b), x && jn(x), w.stop(), S && (S.flags |= 8, Pe(O, u, d, y)), I && qe(I, d), qe(() => {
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
    const d = k(u.anchor || u.el), y = d && d[gi];
    return y ? k(y) : d;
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
    ), d._vnode = u, st || (st = !0, Ao(), jr(), st = !1);
  }, ot = {
    p: V,
    um: Pe,
    m: Ye,
    r: Nt,
    mt: Ie,
    mc: ge,
    pc: nt,
    pbc: Ce,
    n: Ze,
    o: e
  };
  return {
    render: Ne,
    hydrate: void 0,
    createApp: Ii(Ne)
  };
}
function ks({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function jt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Bi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Yr(e, t, n = !1) {
  const s = e.children, o = t.children;
  if (Y(s) && Y(o))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let i = o[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = o[r] = kt(o[r]), i.el = l.el), !n && i.patchFlag !== -2 && Yr(l, i)), i.type === as && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = l.el), i.type === At && !i.el && (i.el = l.el);
    }
}
function Pi(e) {
  const t = e.slice(), n = [0];
  let s, o, r, l, i;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const h = e[s];
    if (h !== 0) {
      if (o = n[n.length - 1], e[o] < h) {
        t[s] = o, n.push(s);
        continue;
      }
      for (r = 0, l = n.length - 1; r < l; )
        i = r + l >> 1, e[n[i]] < h ? r = i + 1 : l = i;
      h < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, l = n[r - 1]; r-- > 0; )
    n[r] = l, l = t[l];
  return n;
}
function Zr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Zr(t);
}
function Fo(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const ji = Symbol.for("v-scx"), Vi = () => Ti(ji);
function qi(e, t, n) {
  return Hi(e, t, n);
}
function Hi(e, t, n = de) {
  const { immediate: s, deep: o, flush: r, once: l } = n, i = ct({}, n), a = t && s || !t && r !== "post";
  let h;
  if (Sn) {
    if (r === "sync") {
      const M = Vi();
      h = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!a) {
      const M = () => {
      };
      return M.stop = Ut, M.resume = Ut, M.pause = Ut, M;
    }
  }
  const f = Ot;
  i.call = (M, N, V) => _t(M, f, N, V);
  let g = !1;
  r === "post" ? i.scheduler = (M) => {
    qe(M, f && f.suspense);
  } : r !== "sync" && (g = !0, i.scheduler = (M, N) => {
    N ? M() : oo(M);
  }), i.augmentJob = (M) => {
    t && (M.flags |= 4), g && (M.flags |= 2, f && (M.id = f.uid, M.i = f));
  };
  const k = fi(e, t, i);
  return Sn && (h ? h.push(k) : a && k()), k;
}
const Ui = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Et(t)}Modifiers`] || e[`${Ft(t)}Modifiers`];
function Ki(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || de;
  let o = n;
  const r = t.startsWith("update:"), l = r && Ui(s, t.slice(7));
  l && (l.trim && (o = n.map((f) => we(f) ? f.trim() : f)), l.number && (o = n.map(Gs)));
  let i, a = s[i = _s(t)] || // also try camelCase event handler (#2249)
  s[i = _s(Et(t))];
  !a && r && (a = s[i = _s(Ft(t))]), a && _t(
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
function Wi(e, t, n = !1) {
  const s = t.emitsCache, o = s.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let l = {};
  return r ? (Y(r) ? r.forEach((i) => l[i] = null) : ct(l, r), ye(e) && s.set(e, l), l) : (ye(e) && s.set(e, null), null);
}
function is(e, t) {
  return !e || !ts(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ie(e, t[0].toLowerCase() + t.slice(1)) || ie(e, Ft(t)) || ie(e, t));
}
function Lo(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: o,
    propsOptions: [r],
    slots: l,
    attrs: i,
    emit: a,
    render: h,
    renderCache: f,
    props: g,
    data: k,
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
          g,
          M,
          k,
          N
        )
      ), z = i;
    } else {
      const L = t;
      P = at(
        L.length > 1 ? L(
          g,
          { attrs: i, slots: l, emit: a }
        ) : L(
          g,
          null
        )
      ), z = t.props ? i : Xi(i);
    }
  } catch (L) {
    yn.length = 0, ls(L, e, 1), P = ut(At);
  }
  let F = P;
  if (z && V !== !1) {
    const L = Object.keys(z), { shapeFlag: H } = F;
    L.length && H & 7 && (r && L.some(Xs) && (z = zi(
      z,
      r
    )), F = nn(F, z, !1, !0));
  }
  return n.dirs && (F = nn(F, null, !1, !0), F.dirs = F.dirs ? F.dirs.concat(n.dirs) : n.dirs), n.transition && ro(F, n.transition), P = F, Gn(K), P;
}
const Xi = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ts(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, zi = (e, t) => {
  const n = {};
  for (const s in e)
    (!Xs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Gi(e, t, n) {
  const { props: s, children: o, component: r } = e, { props: l, children: i, patchFlag: a } = t, h = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? No(s, l, h) : !!l;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        const k = f[g];
        if (l[k] !== s[k] && !is(h, k))
          return !0;
      }
    }
  } else
    return (o || i) && (!i || !i.$stable) ? !0 : s === l ? !1 : s ? l ? No(s, l, h) : !0 : !!l;
  return !1;
}
function No(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    if (t[r] !== e[r] && !is(n, r))
      return !0;
  }
  return !1;
}
function Ji({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const el = (e) => e.__isSuspense;
function Qi(e, t) {
  t && t.pendingBranch ? Y(e) ? t.effects.push(...e) : t.effects.push(e) : pi(e);
}
const J = Symbol.for("v-fgt"), as = Symbol.for("v-txt"), At = Symbol.for("v-cmt"), Vn = Symbol.for("v-stc"), yn = [];
let He = null;
function E(e = !1) {
  yn.push(He = e ? null : []);
}
function Yi() {
  yn.pop(), He = yn[yn.length - 1] || null;
}
let xn = 1;
function Do(e, t = !1) {
  xn += e, e < 0 && He && t && (He.hasOnce = !0);
}
function tl(e) {
  return e.dynamicChildren = xn > 0 ? He || Qt : null, Yi(), xn > 0 && He && He.push(e), e;
}
function T(e, t, n, s, o, r) {
  return tl(
    v(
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
function Zi(e, t, n, s, o) {
  return tl(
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
function nl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function cn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const sl = ({ key: e }) => e ?? null, qn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? we(e) || Fe(e) || ae(e) ? { i: Ge, r: e, k: t, f: !!n } : e : null);
function v(e, t = null, n = null, s = 0, o = null, r = e === J ? 0 : 1, l = !1, i = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && sl(t),
    ref: t && qn(t),
    scopeId: qr,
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
    ctx: Ge
  };
  return i ? (ao(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= we(n) ? 8 : 16), xn > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  He && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && He.push(a), a;
}
const ut = ea;
function ea(e, t = null, n = null, s = 0, o = null, r = !1) {
  if ((!e || e === ki) && (e = At), nl(e)) {
    const i = nn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ao(i, n), xn > 0 && !r && He && (i.shapeFlag & 6 ? He[He.indexOf(e)] = i : He.push(i)), i.patchFlag = -2, i;
  }
  if (fa(e) && (e = e.__vccOpts), t) {
    t = ta(t);
    let { class: i, style: a } = t;
    i && !we(i) && (t.class = Oe(i)), ye(a) && (so(a) && !Y(a) && (a = ct({}, a)), t.style = Js(a));
  }
  const l = we(e) ? 1 : el(e) ? 128 : vi(e) ? 64 : ye(e) ? 4 : ae(e) ? 2 : 0;
  return v(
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
function ta(e) {
  return e ? so(e) || Xr(e) ? ct({}, e) : e : null;
}
function nn(e, t, n = !1, s = !1) {
  const { props: o, ref: r, patchFlag: l, children: i, transition: a } = e, h = t ? na(o || {}, t) : o, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && sl(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? Y(r) ? r.concat(qn(t)) : [r, qn(t)] : qn(t)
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
    ssContent: e.ssContent && nn(e.ssContent),
    ssFallback: e.ssFallback && nn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && ro(
    f,
    a.clone(f)
  ), f;
}
function pe(e = " ", t = 0) {
  return ut(as, null, e, t);
}
function Bo(e, t) {
  const n = ut(Vn, null, e);
  return n.staticCount = t, n;
}
function Q(e = "", t = !1) {
  return t ? (E(), Zi(At, null, e)) : ut(At, null, e);
}
function at(e) {
  return e == null || typeof e == "boolean" ? ut(At) : Y(e) ? ut(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : nl(e) ? kt(e) : ut(as, null, String(e));
}
function kt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : nn(e);
}
function ao(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (Y(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), ao(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Xr(t) ? t._ctx = Ge : o === 3 && Ge && (Ge.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ae(t) ? (t = { default: t, _ctx: Ge }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [pe(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function na(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = Oe([t.class, s.class]));
      else if (o === "style")
        t.style = Js([t.style, s.style]);
      else if (ts(o)) {
        const r = t[o], l = s[o];
        l && r !== l && !(Y(r) && r.includes(l)) && (t[o] = r ? [].concat(r, l) : l);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function lt(e, t, n, s = null) {
  _t(e, t, 7, [
    n,
    s
  ]);
}
const sa = Ur();
let oa = 0;
function ra(e, t, n) {
  const s = e.type, o = (t ? t.appContext : e.appContext) || sa, r = {
    uid: oa++,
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
    scope: new Nl(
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
    propsOptions: Oi(s, o),
    emitsOptions: Wi(s, o),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Ki.bind(null, r), e.ce && e.ce(r), r;
}
let Ot = null;
const la = () => Ot || Ge;
let Qn, Ds;
{
  const e = os(), t = (n, s) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(s), (r) => {
      o.length > 1 ? o.forEach((l) => l(r)) : o[0](r);
    };
  };
  Qn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ot = n
  ), Ds = t(
    "__VUE_SSR_SETTERS__",
    (n) => Sn = n
  );
}
const uo = (e) => {
  const t = Ot;
  return Qn(e), e.scope.on(), () => {
    e.scope.off(), Qn(t);
  };
}, Po = () => {
  Ot && Ot.scope.off(), Qn(null);
};
function ol(e) {
  return e.vnode.shapeFlag & 4;
}
let Sn = !1;
function ia(e, t = !1, n = !1) {
  t && Ds(t);
  const { props: s, children: o } = e.vnode, r = ol(e);
  $i(e, s, r, t), Fi(e, o, n || t);
  const l = r ? aa(e, t) : void 0;
  return t && Ds(!1), l;
}
function aa(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Mi);
  const { setup: s } = n;
  if (s) {
    It();
    const o = e.setupContext = s.length > 1 ? ca(e) : null, r = uo(e), l = En(
      s,
      e,
      0,
      [
        e.props,
        o
      ]
    ), i = pr(l);
    if (Tt(), r(), (i || e.sp) && !gn(e) && bi(e), i) {
      if (l.then(Po, Po), t)
        return l.then((a) => {
          jo(e, a);
        }).catch((a) => {
          ls(a, e, 0);
        });
      e.asyncDep = l;
    } else
      jo(e, l);
  } else
    rl(e);
}
function jo(e, t, n) {
  ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ye(t) && (e.setupState = Dr(t)), rl(e);
}
function rl(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ut);
}
const ua = {
  get(e, t) {
    return Ee(e, "get", ""), e[t];
  }
};
function ca(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, ua),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function us(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Dr(si(e.exposed)), {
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
function fa(e) {
  return ae(e) && "__vccOpts" in e;
}
const St = (e, t) => ui(e, t, Sn), da = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Bs;
const Vo = typeof window < "u" && window.trustedTypes;
if (Vo)
  try {
    Bs = /* @__PURE__ */ Vo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const ll = Bs ? (e) => Bs.createHTML(e) : (e) => e, ha = "http://www.w3.org/2000/svg", pa = "http://www.w3.org/1998/Math/MathML", mt = typeof document < "u" ? document : null, qo = mt && /* @__PURE__ */ mt.createElement("template"), ma = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const o = t === "svg" ? mt.createElementNS(ha, e) : t === "mathml" ? mt.createElementNS(pa, e) : n ? mt.createElement(e, { is: n }) : mt.createElement(e);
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
  insertStaticContent(e, t, n, s, o, r) {
    const l = n ? n.previousSibling : t.lastChild;
    if (o && (o === r || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === r || !(o = o.nextSibling)); )
        ;
    else {
      qo.innerHTML = ll(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = qo.content;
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
}, ga = Symbol("_vtc");
function va(e, t, n) {
  const s = e[ga];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Yn = Symbol("_vod"), il = Symbol("_vsh"), ya = {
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
  e.style.display = t ? e[Yn] : "none", e[il] = !t;
}
const _a = Symbol(""), ba = /(?:^|;)\s*display\s*:/;
function wa(e, t, n) {
  const s = e.style, o = we(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (we(t))
        for (const l of t.split(";")) {
          const i = l.slice(0, l.indexOf(":")).trim();
          n[i] == null && Hn(s, i, "");
        }
      else
        for (const l in t)
          n[l] == null && Hn(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), Hn(s, l, n[l]);
  } else if (o) {
    if (t !== n) {
      const l = s[_a];
      l && (n += ";" + l), s.cssText = n, r = ba.test(n);
    }
  } else t && e.removeAttribute("style");
  Yn in e && (e[Yn] = r ? s.display : "", e[il] && (s.display = "none"));
}
const Ho = /\s*!important$/;
function Hn(e, t, n) {
  if (Y(n))
    n.forEach((s) => Hn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = xa(e, t);
    Ho.test(n) ? e.setProperty(
      Ft(s),
      n.replace(Ho, ""),
      "important"
    ) : e[s] = n;
  }
}
const Uo = ["Webkit", "Moz", "ms"], Ms = {};
function xa(e, t) {
  const n = Ms[t];
  if (n)
    return n;
  let s = Et(t);
  if (s !== "filter" && s in e)
    return Ms[t] = s;
  s = vr(s);
  for (let o = 0; o < Uo.length; o++) {
    const r = Uo[o] + s;
    if (r in e)
      return Ms[t] = r;
  }
  return t;
}
const Ko = "http://www.w3.org/1999/xlink";
function Wo(e, t, n, s, o, r = Ll(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ko, t.slice(6, t.length)) : e.setAttributeNS(Ko, t, n) : n == null || r && !_r(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Rt(n) ? String(n) : n
  );
}
function Xo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? ll(n) : n);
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
    i === "boolean" ? n = _r(n) : n == null && i === "string" ? (n = "", l = !0) : i === "number" && (n = 0, l = !0);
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
function Sa(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const zo = Symbol("_vei");
function Ca(e, t, n, s, o = null) {
  const r = e[zo] || (e[zo] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [i, a] = ka(t);
    if (s) {
      const h = r[t] = Ia(
        s,
        o
      );
      Jt(e, i, h, a);
    } else l && (Sa(e, i, l, a), r[t] = void 0);
  }
}
const Go = /(?:Once|Passive|Capture)$/;
function ka(e) {
  let t;
  if (Go.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Go); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ft(e.slice(2)), t];
}
let Es = 0;
const Ma = /* @__PURE__ */ Promise.resolve(), Ea = () => Es || (Ma.then(() => Es = 0), Es = Date.now());
function Ia(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    _t(
      Ta(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = Ea(), n;
}
function Ta(e, t) {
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
const Jo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, $a = (e, t, n, s, o, r) => {
  const l = o === "svg";
  t === "class" ? va(e, s, l) : t === "style" ? wa(e, n, s) : ts(t) ? Xs(t) || Ca(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Aa(e, t, s, l)) ? (Xo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Wo(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !we(s)) ? Xo(e, Et(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Wo(e, t, s, l));
};
function Aa(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Jo(t) && ae(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Jo(t) && we(n) ? !1 : t in e;
}
const Qo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Y(t) ? (n) => jn(t, n) : t;
};
function Oa(e) {
  e.target.composing = !0;
}
function Yo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Is = Symbol("_assign");
function Zo(e, t, n) {
  return t && (e = e.trim()), n && (e = Gs(e)), e;
}
const Ts = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
    e[Is] = Qo(o);
    const r = s || o.props && o.props.type === "number";
    Jt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[Is](Zo(e.value, n, r));
    }), (n || r) && Jt(e, "change", () => {
      e.value = Zo(e.value, n, r);
    }), t || (Jt(e, "compositionstart", Oa), Jt(e, "compositionend", Yo), Jt(e, "change", Yo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: r } }, l) {
    if (e[Is] = Qo(l), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Gs(e.value) : e.value, a = t ?? "";
    i !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, Ra = ["ctrl", "shift", "alt", "meta"], Fa = {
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
  exact: (e, t) => Ra.some((n) => e[`${n}Key`] && !t.includes(n))
}, Vt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (o, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const i = Fa[t[l]];
      if (i && i(o, t)) return;
    }
    return e(o, ...r);
  });
}, La = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, er = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (o) => {
    if (!("key" in o))
      return;
    const r = Ft(o.key);
    if (t.some(
      (l) => l === r || La[l] === r
    ))
      return e(o);
  });
}, Na = /* @__PURE__ */ ct({ patchProp: $a }, ma);
let tr;
function Da() {
  return tr || (tr = Ni(Na));
}
const Ba = (...e) => {
  const t = Da().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const o = ja(s);
    if (!o) return;
    const r = t._component;
    !ae(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const l = n(o, !1, Pa(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), l;
  }, t;
};
function Pa(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ja(e) {
  return we(e) ? document.querySelector(e) : e;
}
const Va = 4e3, Ps = /* @__PURE__ */ new Map(), Zn = /* @__PURE__ */ new Map();
let Cn = null;
function js(e) {
  Cn !== e && Zn.clear(), Cn = e;
}
function Vs() {
  Ps.clear(), Zn.clear();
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
], al = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, ul = /* @__PURE__ */ new Set([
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
    if (!al.test(s)) return !0;
    n = e.indexOf(t, n + t.length);
  }
  return !1;
}
function qa(e, t) {
  if (!t) return 0;
  let n = 0, s = e.indexOf(t);
  for (; s !== -1; ) {
    const o = e.slice(Math.max(0, s - 8), s);
    al.test(o) || n++, s = e.indexOf(t, s + t.length);
  }
  return n;
}
function co(e) {
  const t = [...new Set(e.map((s) => s.toLowerCase().trim()).filter(Boolean))], n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const o = /* @__PURE__ */ new Set();
    for (const r of cs)
      if (r.some((l) => s.includes(l) || l.includes(s)))
        for (const l of r) l !== s && o.add(l);
    if (/^[\u4e00-\u9fff]{3,}$/.test(s))
      for (let r = 0; r < s.length - 1; r++) {
        const l = s.slice(r, r + 2);
        ul.has(l) || o.add(l);
      }
    n.set(s, [...o]);
  }
  return { exact: t, expanded: n };
}
const Un = cs.length, qs = 68, Ha = Un + qs;
function nr(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function cl(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t += e[n] * e[n];
  if (t = Math.sqrt(t), t > 0) {
    const n = new Float32Array(e.length);
    for (let s = 0; s < e.length; s++) n[s] = e[s] / t;
    return n;
  }
  return e;
}
function fl(e, t, n) {
  if (e.size >= Va) {
    const s = e.keys().next().value;
    s !== void 0 && e.delete(s);
  }
  e.set(t, n);
}
function Hs(e) {
  const t = e.toLowerCase(), n = Ps.get(t);
  if (n) return n;
  const s = new Float32Array(Ha);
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
    if (ul.has(a)) continue;
    const h = nr(a), f = Un + h % qs, g = h & 1 ? -1 : 1;
    s[f] += g * 0.7;
  }
  const r = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const i of r) {
    const a = nr(i), h = Un + a % qs, f = a & 1 ? -1 : 1;
    s[h] += f * 0.9;
  }
  const l = cl(s);
  return fl(Ps, t, l), l;
}
async function sr(e) {
  const t = Zn.get(e);
  if (t) return t;
  if (!Cn) return Hs(e);
  const n = await Cn.embed(e), s = cl(n instanceof Float32Array ? n : new Float32Array(n));
  return fl(Zn, e, s), s;
}
function dl(e, t) {
  const n = Math.min(e.length, t.length);
  let s = 0;
  for (let o = 0; o < n; o++) s += e[o] * t[o];
  return s;
}
function hl(e) {
  return e.map((t) => {
    const n = t.sources.filter((l) => l.origin !== "image_model").map((l) => l.text).join(`
`).toLowerCase(), s = t.sources.filter((l) => l.origin === "image_model").map((l) => l.text).join(`
`).toLowerCase(), o = t.generated.toLowerCase(), r = Math.max(1, n.length + s.length * 0.5 + o.length * 0.25);
    return { memory: t, original: n, image: s, generated: o, len: r };
  });
}
function Ua(e, t, n, s) {
  return e.flatMap(({ memory: o, original: r, image: l, generated: i }) => {
    const a = t.reduce((h, f) => {
      if (r.includes(f)) return h + 4;
      if (l.includes(f)) return h + 2;
      if (i.includes(f)) return h + 1;
      if (s === "synonym") {
        const g = n.get(f) ?? [];
        if (g.some((k) => yt(r, k))) return h + 2.5;
        if (g.some((k) => yt(l, k))) return h + 1.2;
        if (g.some((k) => yt(i, k))) return h + 0.5;
      }
      return h;
    }, 0);
    return a > 0 ? [{ memory: o, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((o, r) => r.score - o.score || r.memory.date.localeCompare(o.memory.date));
}
function pl(e, t, n) {
  const s = e.length, o = e.reduce((a, h) => a + h.len, 0) / s, r = 1.5, l = 0.75, i = /* @__PURE__ */ new Map();
  for (const a of t) {
    let h = 0;
    const f = n.get(a) ?? [];
    for (const g of e)
      (g.original.includes(a) || g.image.includes(a) || g.generated.includes(a) || f.some((k) => yt(g.original, k) || yt(g.image, k))) && h++;
    i.set(a, h);
  }
  return e.map((a) => {
    let h = 0;
    const f = 1 - l + l * (a.len / o);
    for (const g of t) {
      const k = i.get(g) ?? 0, M = Math.log(1 + (s - k + 0.5) / (k + 0.5)), N = a.original.includes(g) ? Math.max(1, qa(a.original, g)) : 0, V = a.image.includes(g) ? 1 : 0, K = a.generated.includes(g) ? 1 : 0;
      let P = N * 4 + V * 1.8 + K * 0.8;
      if (N === 0) {
        const z = n.get(g) ?? [];
        let F = 0, L = 0, H = 0;
        for (const W of z)
          yt(a.original, W) ? F++ : yt(a.image, W) ? L++ : yt(a.generated, W) && H++;
        P += Math.min(2, F) * 2.4 + Math.min(1, L) * 1.1 + Math.min(1, H) * 0.4;
      }
      P > 0 && (h += M * (P * (r + 1) / (P + r * f)));
    }
    return h;
  });
}
function ml(e, t, n, s) {
  const o = e.filter(
    (f) => f.bm25Score > 0 || f.semanticScore >= t
  );
  if (!o.length) return [];
  const r = 60, l = [...o].sort((f, g) => g.bm25Score - f.bm25Score || g.semanticScore - f.semanticScore), i = [...o].sort((f, g) => g.semanticScore - f.semanticScore || g.bm25Score - f.bm25Score), a = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return l.forEach((f, g) => a.set(f.memory.id, g + 1)), i.forEach((f, g) => h.set(f.memory.id, g + 1)), o.map((f) => {
    const g = a.get(f.memory.id) ?? o.length, k = h.get(f.memory.id) ?? o.length, M = f.bm25Score > 0 ? n / (r + g) : 0, N = f.semanticScore > 0.08 ? s / (r + k) : 0, V = M + N + f.bm25Score * 5e-4 + Math.max(0, f.semanticScore) * 1e-3;
    return {
      memory: f.memory,
      score: V,
      bm25Score: f.bm25Score,
      semanticScore: f.semanticScore
    };
  }).sort((f, g) => g.score - f.score || g.memory.date.localeCompare(f.memory.date));
}
function Ka(e, t, n = "hybrid") {
  const { exact: s, expanded: o } = co(t);
  if (!s.length || !e.length) return [];
  const r = hl(e);
  if (n === "keyword" || n === "synonym")
    return Ua(r, s, o, n);
  const l = pl(r, s, o), i = Hs(s.join(" ")), a = r.map((h, f) => {
    const g = h.original || h.image || h.generated, k = dl(i, Hs(g));
    return { memory: h.memory, bm25Score: l[f], semanticScore: k };
  });
  return ml(a, 0.22, 0.68, 0.32);
}
async function Wa(e, t, n = "hybrid") {
  if (!Cn || n !== "hybrid")
    return Ka(e, t, n);
  const { exact: s, expanded: o } = co(t);
  if (!s.length || !e.length) return [];
  const r = hl(e), l = pl(r, s, o), i = await sr(s.join(" ")), a = await Promise.all(
    r.map((f) => sr(f.original || f.image || f.generated))
  ), h = r.map((f, g) => ({
    memory: f.memory,
    bm25Score: l[g],
    semanticScore: dl(i, a[g])
  }));
  return ml(h, 0.25, 0.5, 0.5);
}
const or = /* @__PURE__ */ new WeakMap();
function Xa(e) {
  const t = or.get(e);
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
  return or.set(e, n), n;
}
function za(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (n.length < 2) continue;
    const s = cs.find((l) => l.includes(n)), o = (s == null ? void 0 : s[0]) ?? n, r = t.get(o) ?? { exact: [], aliases: s ?? [] };
    r.exact.push(n), t.set(o, r);
  }
  return [...t.values()].sort((n, s) => s.exact[0].length - n.exact[0].length);
}
function rr(e, t, n) {
  for (const s of t)
    for (let o = e.indexOf(s); o !== -1; o = e.indexOf(s, o + 1)) {
      const r = o + s.length;
      if (!n.some((l) => o < l.end && l.start < r))
        return n.push({ start: o, end: r }), !0;
    }
  return !1;
}
function lr(e, t) {
  const n = [];
  let s = 0;
  for (const o of t)
    rr(e.folded, o.exact, n) ? s++ : rr(e.folded, o.aliases, n);
  return n.length >= 2 ? n.length * (t.length + 1) + s : 0;
}
function Ga(e, t, n, s, o) {
  if (o <= 3) return null;
  const r = za(s);
  if (r.length < 2) return null;
  const l = Math.min(6, o, n.length + 1) - 1, i = new Set(n.slice(0, l + 1).map((k) => k.id)), a = Xa(e), h = n[l];
  let f = 0;
  if (h)
    for (const k of a.get(h.id) ?? [])
      f = Math.max(f, lr(k, r));
  let g = null;
  for (const k of t)
    if (!i.has(k.id))
      for (const M of a.get(k.id) ?? []) {
        const N = lr(M, r);
        N > f && (f = N, g = { memory: k, fragment: M });
      }
  return g ? {
    slot: l,
    memory: g.memory,
    excerpt: g.fragment.source.text.slice(g.fragment.start, g.fragment.end).trim().slice(0, 500)
  } : null;
}
function fo(e) {
  var a, h, f, g, k, M, N, V, K, P, z, F, L;
  const t = [], n = (H, W, te) => {
    if (typeof W == "string" && W.trim())
      for (let ge = 0; ge < W.length; ge += 8e3) t.push({ field: W.length > 8e3 ? `${H}_part_${ge / 8e3}` : H, text: W.slice(ge, ge + 8e3), origin: te });
  }, s = (e.oralStories ?? []).slice(0, 30);
  (e.kind !== "oral" || s.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(e.note ?? "")) && n("user_note", e.note, "user"), n("user_supplement", e.extra, "user");
  for (const [H, W] of (e.chat ?? []).slice(0, 100).entries()) W.role === "me" && n(`user_turn_${H}`, W.text, "user");
  n("user_mood", (a = e.mood) == null ? void 0 : a.label, "user");
  const o = new Date(e.ts ?? ""), r = Number.isNaN(o.getTime()) ? "日期未知" : `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, l = /* @__PURE__ */ new Map();
  let i = "";
  for (const H of s) {
    const W = [H.note, (h = H.answers) == null ? void 0 : h.whoTook, (f = H.answers) == null ? void 0 : f.whoElse, (g = H.answers) == null ? void 0 : g.vivid].filter((Qe) => Qe == null ? void 0 : Qe.trim());
    if (!W.length) continue;
    const te = ((k = H.speaker) == null ? void 0 : k.trim().slice(0, 20)) || "家人", ge = /^\d{4}-\d{2}-\d{2}$/.test(H.recordedAt ?? "") ? H.recordedAt : r, Ue = `oral:${te}:${ge}`, Ce = (l.get(Ue) ?? 0) + 1;
    l.set(Ue, Ce), n(Ce === 1 ? Ue : `${Ue}:${Ce}`, W.join(`
`), "user"), i || (i = W[0] ?? "");
  }
  return r !== "日期未知" && n("record_date", r, "metadata"), n("image_scene", (M = e.facts) == null ? void 0 : M.scene, "image_model"), n("image_light", (N = e.facts) == null ? void 0 : N.light, "image_model"), n("image_subjects", (K = (V = e.facts) == null ? void 0 : V.subjects) == null ? void 0 : K.join("、"), "image_model"), n("image_text", (z = (P = e.facts) == null ? void 0 : P.text_spans) == null ? void 0 : z.join(`
`), "image_model"), {
    id: e.id,
    date: r,
    title: (i || e.note || ((L = (F = e.chat) == null ? void 0 : F.find((H) => H.role === "me")) == null ? void 0 : L.text) || "一条记录").slice(0, 80),
    sources: t,
    generated: e.kind === "oral" && s.length ? "" : String(e.final || e.draft || "").slice(0, 2e3)
  };
}
function Ja(e, t, n, s, o, r) {
  const { exact: l, expanded: i } = co(s.terms), a = Math.min(12, Math.max(1, s.limit)), h = r && o === "hybrid" ? Ga(e, t, n, l, a) : null;
  let f = n.slice(0, a);
  h && (f = n.filter((M) => M.id !== h.memory.id), f.splice(h.slot, 0, h.memory), f = f.slice(0, Math.min(a, Math.max(n.length, h.slot + 1))));
  const g = [...l, ...[...i.values()].flat()], k = (M) => {
    const N = M.sources.filter((F) => F.origin === "user").map((F) => F.text).join(`
`);
    if (N.length <= 500) return N;
    const V = N.toLowerCase();
    let K = -1;
    for (const F of g) {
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
      excerpt: M.id === (h == null ? void 0 : h.memory.id) ? h.excerpt : k(M)
    })),
    total: n.length + (h && !n.some((M) => M.id === h.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function ir(e, t, n = "hybrid", s = !1) {
  const o = e.filter(
    (l) => !(t.from && l.date < t.from) && !(t.to && l.date > t.to)
  ), r = (await Wa(o, t.terms, n)).map(({ memory: l }) => l);
  return Ja(e, o, r, t, n, s);
}
const Dn = {
  async list() {
    const e = window.LuminaRecords;
    if (!e) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    return await e.ready, e.list().map(fo);
  }
};
function Us() {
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
  ].map(fo);
}
const Bn = "Xenova/bge-small-zh-v1.5", ar = "/vendor/transformers/transformers.min.js", Qa = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let Pn = null, Kn = 0;
function Ya() {
  Kn += 1;
}
async function gl(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function Za() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  return typeof e == "function" ? { mod: await e(), localVendor: !1 } : await gl(ar) ? { mod: await import(
    /* @vite-ignore */
    ar
  ), localVendor: !0 } : { mod: await import(
    /* @vite-ignore */
    Qa
  ), localVendor: !1 };
}
async function eu(e) {
  var k;
  if (Pn)
    return js(Pn), Vs(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), Pn;
  const t = ++Kn, n = () => {
    if (t !== Kn)
      throw new DOMException("已取消加载 ONNX 语义模型", "AbortError");
  };
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: s, localVendor: o } = await Za();
  n();
  const r = s.env, l = s.pipeline;
  if (typeof l != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const i = await gl(`/models/${Bn}/config.json`);
  if (r) {
    if (o && r.backends && typeof r.backends == "object") {
      const M = r.backends;
      (k = M.onnx) != null && k.wasm && (M.onnx.wasm.wasmPaths = "/vendor/transformers/", typeof crossOriginIsolated < "u" && !crossOriginIsolated && (M.onnx.wasm.numThreads = 1), M.onnx.wasm.proxy = !1);
    }
    i ? (r.allowLocalModels = !0, r.localModelPath = "/models/", r.allowRemoteModels = !1) : (r.allowLocalModels = !1, r.allowRemoteModels = !0, r.remoteHost = "https://hf-mirror.com/");
  }
  n();
  const a = /* @__PURE__ */ new Map();
  let h = 8;
  const f = await l("feature-extraction", Bn, {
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
  const g = {
    async embed(M) {
      const N = await f(M, { pooling: "cls", normalize: !0 });
      return Float32Array.from(N.data);
    }
  };
  return Pn = g, js(g), Vs(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), g;
}
function tu() {
  js(null), Vs();
}
const ho = "lumina_recall_cards_v1";
let fs = typeof window < "u" && (() => {
  try {
    return window.sessionStorage.getItem("lumina_entry_mode") === "guest";
  } catch {
    return !1;
  }
})(), ds = [];
function nu(e) {
  fs = !!e, ds = [], kn();
}
function ur(e, t = 2166136261) {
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
  return `${ur(n, 2166136261)}${ur(`${n.length}:${n}`, 2654435769)}`;
}
function su(e) {
  return e.map((t) => "sources" in t && Array.isArray(t.sources) ? t : fo(t));
}
function vl(e, t) {
  const s = (e.demo ? Us() : su(t)).find((l) => l.id === e.memoryId);
  if (!s)
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: e.quotes.map((l) => l.quote)
    };
  const o = e.quotes.map((l) => l.quote).filter((l) => l && !s.sources.some((i) => i.origin !== "image_model" && i.text.includes(l))), r = es(s);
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
function kn() {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
}
function Mn() {
  if (fs)
    return ds.slice();
  try {
    const e = window.localStorage.getItem(ho);
    if (!e) return [];
    const t = JSON.parse(e);
    return Array.isArray(t) ? t : [];
  } catch {
    return [];
  }
}
function Ks(e) {
  const t = Mn().filter((s) => s.id !== e.id), n = [e, ...t].slice(0, 60);
  if (fs)
    return ds = n, kn(), n;
  try {
    window.localStorage.setItem(ho, JSON.stringify(n));
  } catch {
  }
  return kn(), n;
}
function yl(e) {
  const t = Mn().filter((n) => n.id !== e);
  if (fs)
    return ds = t, kn(), t;
  try {
    window.localStorage.setItem(ho, JSON.stringify(t));
  } catch {
  }
  return kn(), t;
}
function ou(e) {
  window.LuminaRecallCards = {
    list: Mn,
    save: Ks,
    remove: yl,
    setEphemeral: nu,
    computeMemoryFingerprint: es,
    checkFreshness: vl,
    openInRecall: (t) => {
      const n = typeof t == "string" ? Mn().find((s) => s.id === t) : t;
      n && e && e(n);
    }
  };
}
const ru = { class: "er-intro" }, lu = { class: "er-intro-actions" }, iu = ["disabled", "aria-pressed"], au = ["aria-pressed"], uu = ["disabled"], cu = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, fu = {
  key: 1,
  class: "er-demo",
  role: "note"
}, du = { class: "er-query-head" }, hu = { class: "er-query-title-wrap" }, pu = ["disabled"], mu = ["disabled"], gu = { class: "er-search-bar" }, vu = { class: "er-search-btns" }, yu = ["disabled"], _u = ["disabled"], bu = { id: "er-data-note" }, wu = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, xu = ["disabled", "title", "onClick"], Su = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, Cu = {
  key: 2,
  class: "er-panel er-local-results",
  "aria-labelledby": "er-local-results-title"
}, ku = { class: "er-hint" }, Mu = { key: 0 }, Eu = ["open"], Iu = ["datetime"], Tu = {
  key: 3,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, $u = { class: "er-thinking-head" }, Au = { class: "er-thinking-time" }, Ou = { class: "er-thinking-steps" }, Ru = { class: "er-step-body" }, Fu = {
  class: "er-boundary-strip",
  "aria-label": "端云协同与数据边界明细"
}, Lu = { class: "er-bcard" }, Nu = { class: "er-bcard" }, Du = { class: "er-bcard er-bcard--ok" }, Bu = { class: "er-bcard" }, Pu = { key: 0 }, ju = { key: 1 }, Vu = {
  key: 4,
  class: "er-error",
  role: "alert"
}, qu = {
  key: 5,
  class: "er-onnx-suggest",
  role: "status"
}, Hu = {
  key: 6,
  class: "er-verdict"
}, Uu = ["aria-expanded"], Ku = {
  key: 7,
  class: "er-trace",
  open: ""
}, Wu = {
  key: 8,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Xu = {
  key: 0,
  class: "er-compare-pickers"
}, zu = ["for"], Gu = ["id", "value", "onChange"], Ju = ["value", "disabled"], Qu = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, Yu = ["aria-pressed", "onClick"], Zu = { class: "er-compare-meta" }, ec = { class: "er-date" }, tc = ["data-status"], nc = ["onClick"], sc = ["data-status"], oc = ["onClick"], rc = {
  key: 0,
  class: "er-hint"
}, lc = ["aria-label", "onClick"], ic = {
  key: 9,
  class: "er-grid"
}, ac = { class: "er-panel er-clues" }, uc = ["aria-pressed", "onClick"], cc = {
  key: 0,
  class: "er-corrections"
}, fc = { class: "er-panel er-candidates" }, dc = {
  key: 0,
  class: "er-hint"
}, hc = ["aria-pressed", "onClick"], pc = { class: "er-date" }, mc = { class: "er-hint" }, gc = ["data-status"], vc = { style: { display: "flex", "justify-content": "space-between", "align-items": "center", gap: "8px", "flex-wrap": "wrap" } }, yc = { class: "er-date" }, _c = ["data-status"], bc = {
  key: 0,
  class: "er-hint"
}, wc = {
  key: 1,
  class: "er-hint"
}, xc = ["onClick"], Sc = ["onClick"], Cc = ["onClick"], kc = { key: 0 }, Mc = {
  key: 0,
  class: "er-quote-hl"
}, Ec = { key: 0 }, Ic = {
  key: 1,
  class: "er-hint"
}, Tc = { class: "er-save-card-box" }, $c = { class: "er-search-row" }, Ac = {
  key: 0,
  class: "er-save-note",
  role: "status"
}, Oc = {
  key: 1,
  class: "er-hint"
}, Rc = {
  key: 10,
  class: "er-refine"
}, Fc = { class: "er-options" }, Lc = ["disabled", "onClick"], Nc = { class: "er-search-row" }, Dc = ["disabled"], Bc = ["disabled"], Pc = ["disabled"], jc = {
  key: 11,
  id: "erSavedCards",
  class: "er-saved-cards",
  "aria-label": "已保存的可核验回忆卡"
}, Vc = { class: "er-saved-head" }, qc = {
  key: 0,
  class: "er-reverify-note",
  role: "status"
}, Hc = { class: "er-saved-grid" }, Uc = ["data-freshness"], Kc = { class: "er-saved-top" }, Wc = { class: "er-date" }, Xc = ["data-state"], zc = { class: "er-saved-query" }, Gc = {
  key: 0,
  class: "er-saved-note"
}, Jc = { class: "er-saved-actions" }, Qc = ["onClick"], Yc = ["disabled", "onClick"], Zc = ["onClick"], ef = ["onClick"], tf = ["onClick"], nf = {
  key: 12,
  class: "er-hint"
}, sf = /* @__PURE__ */ _i({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const n = X(""), s = X(""), o = X([]), r = X(""), l = X(!1), i = X("说说你记得的片段，线索记不准也没关系。"), a = X(""), h = X(!1);
    function f() {
      if (typeof document < "u" && document.documentElement.classList.contains("lumina-large-text")) return !0;
      try {
        return typeof localStorage < "u" && localStorage.getItem("lumina_large_text_v1") === "1";
      } catch {
        return !1;
      }
    }
    const g = X(f());
    function k() {
      const m = !g.value, c = window.LuminaUI;
      if (c != null && c.setLargeText) {
        c.setLargeText(m), g.value = m;
        return;
      }
      g.value = m, typeof document < "u" && document.documentElement.classList.toggle("lumina-large-text", m);
      try {
        localStorage.setItem("lumina_large_text_v1", m ? "1" : "0");
      } catch {
      }
    }
    const M = (m) => {
      var C;
      const c = (C = m == null ? void 0 : m.detail) == null ? void 0 : C.enabled;
      typeof c == "boolean" && (g.value = c);
    };
    function N(m) {
      var C;
      const c = window.LuminaUI;
      (C = c == null ? void 0 : c.openFamilyFollowupCard) == null || C.call(c, m);
    }
    const V = X(typeof navigator > "u" ? !0 : navigator.onLine), K = X(!1), P = X(null), z = X(null), F = X(null), L = X([]), H = X(""), W = X(""), te = X(null), ge = X(null), Ue = X(null), Ce = X([]), Qe = X(null), tt = /* @__PURE__ */ new Set(), _e = X(!1), Ie = X(!1), Lt = X(0), Ke = X(""), bt = X(0), nt = X([]), xe = X({
      localScanned: 0,
      localMatched: 0,
      localRead: 0,
      cloudPayloadBytes: 0,
      audioUploads: 0,
      photoUploads: 0,
      engine: "BM25F + 96维词袋"
    }), wt = X([]), Ye = X({}), Pe = X(""), Nt = X(""), sn = X(null), We = X(null), Le = X({ state: "idle", id: "" }), Ze = X(""), st = X({});
    let Ne = 0;
    function ot(m, { accepted: c = 0, rejected: C = 0, actions: D, message: p } = {}) {
      var De, ht;
      const { localScanned: _, localMatched: B, cloudPayloadBytes: oe, engine: ne } = xe.value, le = (De = nt.value.find((Xt) => Xt.key === "search")) == null ? void 0 : De.state, $e = m === "think" ? "running" : "done";
      (ht = window.LuminaCompanion) == null || ht.setState(m, {
        message: p,
        quoteCount: c,
        actions: D,
        traceSummary: { scanned: _, hit: B, sentBytes: oe, accepted: c, rejected: C },
        steps: [
          { id: "scan", label: "本机扫描 IndexedDB", detail: h.value ? "合成案例 · " + _ + " 条" : _ + " 条", status: "done" },
          { id: "search", label: "端侧混合检索", detail: le === "pending" ? m === "think" ? "等待检索请求" : "本次未执行" : ne + " · 命中 " + B + " 条", status: le === "done" ? "done" : le === "active" ? "running" : "warn" },
          { id: "cloud", label: "云端推理工具链", detail: oe + " 字节 · 0 原图 / 0 音频", status: $e },
          { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + c + " 条 / 拦截 " + C + " 条", status: C ? "blocked" : $e }
        ]
      });
    }
    function po(m) {
      return m < 1024 ? `${m} B` : `${(m / 1024).toFixed(1)} KB`;
    }
    function u() {
      nt.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: _e.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function d(m, c, C) {
      const D = nt.value.find((p) => p.key === m);
      D && (D.state = c, C !== void 0 && (D.detail = C));
    }
    const y = St(() => L.value.find((m) => m.id === H.value)), x = St(() => {
      var m;
      return (((m = F.value) == null ? void 0 : m.candidates) ?? []).map((c) => ({ ...c, memory: L.value.find((C) => C.id === c.memoryId) })).filter((c) => c.memory);
    }), w = St(() => {
      var m;
      return x.value.length >= 2 && !!((m = F.value) != null && m.clues.length);
    }), S = St(() => {
      var m;
      return ((m = te.value) == null ? void 0 : m.map((c) => L.value.find((C) => C.id === c)).filter((c) => !!c)) ?? [];
    }), O = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
    function I(m) {
      const c = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(m);
      return c ? `${c[1]} · ${c[2]}${c[3] ? ` · 第 ${c[3]} 段` : ""}${c[4] ? ` · 片段 ${Number(c[4]) + 1}` : ""}` : { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[m] ?? (m.startsWith("oral_story_") ? "家庭口述原话" : m.startsWith("user_turn_") ? "用户对话原话" : m);
    }
    const A = St(() => {
      const m = F.value;
      return m ? m.status === "matched" ? "一条记录与当前线索吻合" : m.status === "uncertain" ? m.candidates.some((C) => m.clues.some((D) => b(C.memoryId, D.id))) ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : "";
    });
    function b(m, c) {
      var p;
      const C = ((p = F.value) == null ? void 0 : p.comparisons.filter((_) => _.sourceField && _.memoryId === m && _.clueId === c)) ?? [], D = (_) => {
        var B;
        return (B = /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(_ ?? "")) == null ? void 0 : B[1];
      };
      return C.some((_) => _.status === "supported" && D(_.sourceField) && C.some((B) => B.status === "conflict" && D(B.sourceField) && D(_.sourceField) !== D(B.sourceField)));
    }
    const q = St(() => {
      var m;
      return (((m = F.value) == null ? void 0 : m.comparisons) ?? []).filter((c) => c.memoryId === H.value && (!W.value || c.clueId === W.value));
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
    ]), U = St(() => !!(F.value && !_e.value && !Ie.value && !l.value && (x.value.length === 0 || x.value.every((m) => m.supported === 0))));
    function G(m) {
      const c = m ?? (typeof document < "u" ? document.getElementById("er-query") : null);
      c && (c.style.height = "auto", c.style.height = `${Math.min(136, Math.max(46, c.scrollHeight || 46))}px`);
    }
    function re(m) {
      l.value || K.value || (m.switchDemo && !h.value && an(!0), n.value = m.text, a.value = "", Ht(() => {
        const c = document.getElementById("er-query");
        G(c), c == null || c.focus();
      }), V.value ? Bt(!1) : ve());
    }
    function ee() {
      l.value || K.value || an(!0);
    }
    async function ve() {
      var c, C, D, p, _;
      if (l.value || K.value) return;
      const m = n.value.trim();
      if (!m) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      (c = window.LuminaCompanion) == null || c.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] }), K.value = !0, a.value = "", i.value = "", F.value = null, Ce.value = [], P.value = null;
      try {
        const B = h.value ? Us() : await Dn.list(), oe = [{ id: "scan", label: h.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: B.length + " 条 · 0 字节上传", status: "done" }], ne = B.map((ze) => ({
          ...ze,
          sources: ze.sources.filter((Tn) => Tn.origin === "user"),
          generated: ""
        })).filter((ze) => ze.sources.length);
        if (!ne.length) {
          i.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。", (C = window.LuminaCompanion) == null || C.setState("calm", { message: i.value, steps: oe });
          return;
        }
        const { matches: le, searched: $e, total: De } = await ir(ne, { terms: [m], limit: 5 }), ht = new Map(ne.map((ze) => [ze.id, ze]));
        P.value = { query: m, memories: le.map(({ id: ze }) => ht.get(ze)) }, i.value = `已在本机查找 ${$e} 条原文。`, (D = window.LuminaCompanion) == null || D.setState("calm", {
          message: "本机查找完成，命中 " + De + " 条记录。",
          steps: [...oe, { id: "search", label: "端侧混合检索", detail: "命中 " + De + " 条", status: "done" }]
        }), await Ht();
        const Xt = window.matchMedia("(max-width: 720px)").matches;
        (p = z.value) == null || p.focus({ preventScroll: !Xt });
      } catch {
        a.value = "本机数据暂时无法读取，请联网刷新一次。", (_ = window.LuminaCompanion) == null || _.setState("calm", { message: a.value }), i.value = "";
      } finally {
        K.value = !1;
      }
    }
    function ke(m, c) {
      const C = R.value;
      if (!C || C.memoryId !== H.value || C.field !== c || !C.quote)
        return [{ text: m, hit: !1 }];
      const D = m.indexOf(C.quote);
      if (D === -1) return [{ text: m, hit: !1 }];
      const p = [];
      D > 0 && p.push({ text: m.slice(0, D), hit: !1 }), p.push({ text: m.slice(D, D + C.quote.length), hit: !0 });
      const _ = D + C.quote.length;
      return _ < m.length && p.push({ text: m.slice(_), hit: !1 }), p;
    }
    async function Me(m, c, C) {
      var p, _, B;
      ps(m), R.value = { memoryId: m, field: c, quote: C }, await Ht(), Ue.value && (Ue.value.open = !0), await Ht();
      const D = (p = ge.value) == null ? void 0 : p.querySelector(".er-quote-hl");
      D && typeof D.scrollIntoView == "function" ? D.scrollIntoView({ behavior: "smooth", block: "center" }) : ((_ = ge.value) == null || _.focus(), (B = ge.value) == null || B.scrollIntoView({ block: "start" }));
    }
    async function Xe() {
      l.value || Ie.value || (_e.value || await on(), _e.value && n.value.trim() && Bt(!!o.value.length));
    }
    function Dt() {
      Ie.value && (Ya(), Ie.value = !1, _e.value = !1, Lt.value = 0, Ke.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。");
    }
    async function on() {
      if (!(l.value || Ie.value)) {
        if (_e.value) {
          tu(), _e.value = !1, Lt.value = 0, Ke.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        Ie.value = !0, Lt.value = 5, Ke.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await eu((m, c) => {
            Ie.value && (Lt.value = m, Ke.value = c);
          }), _e.value = !0;
        } catch (m) {
          _e.value = !1, m instanceof DOMException && m.name === "AbortError" ? Ke.value.includes("已取消") || (Ke.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。") : Ke.value = `${m instanceof Error ? m.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          Ie.value = !1;
        }
      }
    }
    function Te() {
      var m;
      try {
        const c = window.LuminaPassport, C = (m = c == null ? void 0 : c.getDeviceAuthHeader) == null ? void 0 : m.call(c);
        if (C && C["X-Lumina-Device-Token"]) return { "X-Lumina-Device-Token": C["X-Lumina-Device-Token"] };
      } catch {
      }
      try {
        const c = sessionStorage.getItem("lumina_demo_token");
        if (c && c.length >= 20) return { "X-Lumina-Device-Token": c };
      } catch {
      }
      return {};
    }
    async function je(m, c, C) {
      var le;
      const D = JSON.stringify(c), p = new TextEncoder().encode(D).length;
      if (p > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
      const _ = new AbortController(), B = () => _.abort();
      C.addEventListener("abort", B, { once: !0 }), C.aborted && _.abort();
      let oe = !1;
      const ne = window.setTimeout(() => {
        oe = !0, _.abort();
      }, 25e3);
      try {
        if (_.signal.aborted) throw new DOMException("Aborted", "AbortError");
        xe.value.cloudPayloadBytes += p, ot("think");
        const $e = await fetch(`/api/recall/${m}`, { method: "POST", headers: { "Content-Type": "application/json", ...Te() }, body: D, signal: _.signal }), De = await $e.json();
        if (!$e.ok) throw new Error(((le = De.error) == null ? void 0 : le.message) || `请求失败（${$e.status}）`);
        return De;
      } catch ($e) {
        throw oe && !C.aborted ? new Error("云端核验响应超时，请点击重试或先用「本机查找（离线）」。") : $e;
      } finally {
        clearTimeout(ne), C.removeEventListener("abort", B);
      }
    }
    function rn() {
      var c, C;
      const m = l.value;
      Ne++, (c = Qe.value) == null || c.abort(), Qe.value = null, l.value = !1, We.value && (We.value = null, Ze.value = "已停止重新核验，保留原有核验状态。"), i.value = "已停止。可以调整线索后重新查找。", m && ((C = window.LuminaCompanion) == null || C.setState("calm", { message: i.value }));
    }
    function ft(m, c) {
      var C;
      return (C = F.value) == null ? void 0 : C.comparisons.find((D) => !D.sourceField && D.memoryId === m && D.clueId === c);
    }
    function hs(m, c) {
      var C;
      return b(m, c) ? "讲述相反" : O[((C = ft(m, c)) == null ? void 0 : C.status) ?? "unknown"];
    }
    function ps(m) {
      H.value !== m && (R.value = null), H.value = m;
    }
    function mo(m) {
      W.value = W.value === m ? "" : m;
    }
    function _l() {
      if (te.value) {
        te.value = null;
        return;
      }
      const [m, c] = x.value;
      m && c && (te.value = [m.memoryId, c.memoryId]);
    }
    function bl(m, c) {
      if (!te.value) return;
      const C = c.target.value;
      C !== te.value[1 - m] && (te.value[m] = C);
    }
    async function wl(m) {
      var c, C;
      ps(m), W.value = "", await Ht(), Ue.value && (Ue.value.open = !0), (c = ge.value) == null || c.focus(), (C = ge.value) == null || C.scrollIntoView({ block: "start" });
    }
    function go() {
      const m = window.LuminaVoice;
      if (!m) return;
      const c = document.getElementById("erVoiceBtn"), C = document.getElementById("er-query"), D = document.getElementById("erVoiceStatus");
      c && C && m.bind({ button: c, target: C, statusEl: D, defaultLabel: "语音说线索" });
      const p = document.getElementById("erRefineVoiceBtn"), _ = document.getElementById("er-correction"), B = document.getElementById("erRefineVoiceStatus");
      p && _ && m.bind({ button: p, target: _, statusEl: B, defaultLabel: "语音纠正" });
    }
    async function dt() {
      var D, p;
      const m = Mn();
      wt.value = m;
      let c = [];
      try {
        c = await Dn.list();
      } catch {
        c = [];
      }
      !c.length && !h.value && L.value.length && !((p = (D = L.value[0]) == null ? void 0 : D.id) != null && p.startsWith("synthetic-")) && (c = L.value);
      const C = {};
      for (const _ of m)
        C[_.id] = vl(_, c);
      Ye.value = C;
    }
    function xl() {
      const m = y.value, c = F.value;
      if (!m || !c) return;
      const D = c.comparisons.filter((_) => _.memoryId === m.id).flatMap((_) => {
        var oe;
        const B = ((oe = c.clues.find((ne) => ne.id === _.clueId)) == null ? void 0 : oe.text) ?? "";
        return _.sources.length ? _.sources.map((ne) => ({
          clue: B,
          field: ne.field,
          quote: ne.quote,
          status: _.status
        })) : _.status === "unknown" ? [] : [{ clue: B, field: "user_note", quote: "", status: _.status }];
      }), p = {
        id: `rc_${m.id}_${Date.now()}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        query: r.value || n.value.trim(),
        corrections: [...o.value],
        demo: h.value,
        memoryId: m.id,
        memoryDate: m.date,
        memoryTitle: m.title,
        fingerprint: es(m),
        verdictStatus: c.status,
        resolutionNote: Pe.value.trim(),
        quotes: D
      };
      Ks(p), sn.value = p, Pe.value = "", Nt.value = "已存入「可核验回忆卡」（已绑定原文指纹）", dt();
    }
    function vo(m) {
      var c, C;
      (C = (c = window.LuminaPostcard) == null ? void 0 : c.openForRecallCard) == null || C.call(c, m);
    }
    function ms(m) {
      var D;
      if (l.value) return;
      h.value !== m.demo && an(m.demo), We.value = m.id;
      const c = `⟳ 正在重新核验《${m.memoryTitle}》的原文指纹与逐字引文…`;
      Ze.value = c;
      const C = window.LuminaUI;
      if ((D = C == null ? void 0 : C.toast) == null || D.call(C, `正在重新核验《${m.memoryTitle}》…`), !V.value) {
        (async () => {
          var _, B;
          await dt(), await new Promise((oe) => setTimeout(oe, 320)), We.value = null, st.value = { ...st.value, [m.id]: "刚刚复核" };
          const p = ((_ = Ye.value[m.id]) == null ? void 0 : _.reason) ?? "原文指纹一致 · 引文有效";
          Ze.value = `✓ 已完成本机离线指纹复核：《${m.memoryTitle}》${p}`, (B = C == null ? void 0 : C.toast) == null || B.call(C, `本机复核完成：${p}`);
        })();
        return;
      }
      n.value = m.query, o.value = [...m.corrections], Bt(!0);
    }
    function Sl(m) {
      var C;
      if (m.demo) {
        ms(m);
        return;
      }
      const c = window.LuminaUI;
      (C = c == null ? void 0 : c.openDetail) == null || C.call(c, m.memoryId);
    }
    function yo(m, c) {
      var p;
      const C = c.trim();
      if (!C) return;
      const D = window.LuminaTts;
      (p = D == null ? void 0 : D.speak) == null || p.call(D, { id: m, text: C, scene: "recall", forceOffline: !V.value });
    }
    function _o(m, c = "听原文") {
      return Le.value.id !== m || Le.value.state === "idle" ? c : Le.value.state === "loading" ? "合成中…" : "停止朗读";
    }
    const bo = (m) => {
      const c = m == null ? void 0 : m.detail;
      c && (Le.value = {
        state: c.state ?? "idle",
        id: c.id ?? ""
      });
    };
    function Cl(m) {
      yl(m), dt();
    }
    const In = () => {
      dt();
    }, wo = () => {
      dt(), window.setTimeout(() => void dt(), 180);
    };
    let Wt = null;
    const ln = () => {
      V.value = typeof navigator > "u" ? !0 : navigator.onLine;
    };
    Si(() => {
      var c;
      go(), ln(), (c = document.getElementById("openRecallDemo")) == null || c.addEventListener("click", ee), ou(ms), dt(), window.addEventListener("online", ln), window.addEventListener("offline", ln), window.addEventListener("lumina:records-changed", In), window.addEventListener("lumina:recall-cards-changed", In), window.addEventListener("lumina:passport-changed", wo), window.addEventListener("lumina:tts-state", bo), window.addEventListener("lumina:large-text-changed", M);
      const m = document.getElementById("screen-review");
      m && typeof MutationObserver == "function" && (Wt = new MutationObserver(() => {
        m.hidden || dt();
      }), Wt.observe(m, { attributes: !0, attributeFilter: ["hidden"] }));
    }), Ci(() => {
      var m;
      (m = document.getElementById("openRecallDemo")) == null || m.removeEventListener("click", ee), Wt == null || Wt.disconnect(), Wt = null, window.removeEventListener("online", ln), window.removeEventListener("offline", ln), window.removeEventListener("lumina:records-changed", In), window.removeEventListener("lumina:recall-cards-changed", In), window.removeEventListener("lumina:passport-changed", wo), window.removeEventListener("lumina:tts-state", bo), window.removeEventListener("lumina:large-text-changed", M);
    }), qi(F, async () => {
      await Ht(), go();
    });
    async function Bt(m = !1) {
      var le, $e, De, ht, Xt, ze, Tn, $n, So, Co, ko;
      if (l.value || K.value) return;
      ($e = (le = window.LuminaVoice) == null ? void 0 : le.stopAll) == null || $e.call(le);
      const c = n.value.trim();
      if (!c) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      m || (o.value = []), P.value = null, l.value = !0;
      const C = ++Ne;
      (De = window.LuminaCompanion) == null || De.setState("think", { steps: [
        { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" }
      ] });
      let D;
      try {
        D = h.value ? Us() : await Dn.list();
      } catch {
        if (C !== Ne) return;
        l.value = !1, a.value = "本机数据暂时无法读取，请联网刷新一次。", (ht = window.LuminaCompanion) == null || ht.setState("calm", { message: a.value });
        return;
      }
      if (C !== Ne) return;
      if (!D.length) {
        l.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。", (Xt = window.LuminaCompanion) == null || Xt.setState("calm", { message: a.value });
        return;
      }
      L.value = D, l.value = !0, a.value = "", F.value = null, Ce.value = [], H.value = "", W.value = "", R.value = null, tt.clear(), te.value = null, Nt.value = "", xe.value = {
        localScanned: D.length,
        localMatched: 0,
        localRead: 0,
        cloudPayloadBytes: 0,
        audioUploads: 0,
        photoUploads: 0,
        engine: _e.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋"
      }, r.value = c, u(), d("parse", "active", "正在拆解人物/地点/时间线索"), bt.value = 0;
      const p = new AbortController();
      Qe.value = p;
      const _ = /* @__PURE__ */ new Date(), B = `${_.getFullYear()}-${String(_.getMonth() + 1).padStart(2, "0")}-${String(_.getDate()).padStart(2, "0")}`, oe = performance.now(), ne = window.setInterval(() => {
        C === Ne && (bt.value = Math.round(performance.now() - oe));
      }, 200);
      try {
        i.value = "正在理解线索，决定检索条件…";
        let he = await je("start", { query: c, corrections: o.value, today: B }, p.signal);
        d("parse", "done", "线索条件已拆解");
        for (let Z = 0; he.phase === "tools"; Z++) {
          if (Z >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const ue = await Promise.all((he.calls ?? []).map(async (fe) => {
            let Ae, xt;
            if (fe.name === "search_memories") {
              const be = fe.args;
              i.value = "正在本机查找相关记录…", d("search", "active", _e.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中"), ot("think");
              const rt = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Ve = await ir(L.value, be, "hybrid", rt);
              if (Ae = Ve, C !== Ne) return { callId: fe.id, result: null };
              xe.value.localScanned = Math.max(xe.value.localScanned, Ve.searched), xe.value.localMatched = Math.max(xe.value.localMatched, Ve.total), xt = `检索 ${Ve.searched} 条，命中 ${Ve.total} 条，返回 ${Ve.matches.length} 条`, d("search", "done", `${Ve.matches.length} 条候选（${_e.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (fe.name === "get_memory") {
              i.value = "正在读取候选原文…", d("read", "active", `正在读取第 ${tt.size + 1} 条`);
              const be = L.value.find((rt) => rt.id === fe.args.id) ?? null;
              be && tt.add(be.id), xe.value.localRead = tt.size, Ae = { memory: be ? { ...be, generated: "" } : null }, xt = be ? `已读取 ${be.date} 的记录及 ${be.sources.length} 个来源字段` : "原始记录不存在", d("read", "done", `已精读 ${tt.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return Ce.value.push({ name: fe.name, args: JSON.stringify(fe.args), result: xt, time: Math.round(performance.now() - oe) }), { callId: fe.id, result: Ae };
          }));
          if (C !== Ne) return;
          i.value = "正在对照原文，并检查引用和语义…", d("verify", "active", "逐字核验 + 独立零温审批中"), he = await je("continue", { sessionId: he.sessionId, results: ue }, p.signal);
        }
        if (C !== Ne) return;
        if (!he.result) throw new Error("没有收到完整的证据结果，请重试。");
        const An = new Map((h.value ? D : await Dn.list()).map((Z) => [Z.id, Z]));
        if (C !== Ne) return;
        let gs = 0;
        for (const Z of he.result.comparisons) {
          const ue = An.get(Z.memoryId);
          (!tt.has(Z.memoryId) || !ue || Z.sourceField && !ue.sources.some((fe) => fe.field === Z.sourceField && fe.origin === "user") || Z.sources.some((fe) => !fe.quote.trim() || Z.sourceField && fe.field !== Z.sourceField || !ue.sources.some((Ae) => Ae.field === fe.field && (Ae.origin === "user" || Ae.field === "record_date" && Ae.origin === "metadata" && Ae.text === fe.quote) && Ae.text.includes(fe.quote)))) && gs++;
        }
        if (gs)
          throw ot("stop", { rejected: he.result.rejected + gs }), new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        if (d("parse", "done"), tt.size && d("read", "done", `已精读 ${tt.size} 条`), d("verify", "done", `放行 ${he.result.checkedQuotes} 处 / 拦截 ${he.result.rejected} 项`), F.value = he.result, L.value = D.map((Z) => An.get(Z.id) ?? Z), H.value = ((ze = he.result.candidates[0]) == null ? void 0 : ze.memoryId) ?? "", We.value) {
          const Z = wt.value.find((ue) => ue.id === We.value);
          if (Z) {
            const ue = An.get(Z.memoryId) ?? (H.value ? An.get(H.value) : void 0);
            if (ue) {
              const Ae = es(ue), xt = he.result.comparisons.filter((be) => be.memoryId === ue.id).flatMap((be) => {
                var Ve;
                const rt = ((Ve = he.result.clues.find((On) => On.id === be.clueId)) == null ? void 0 : Ve.text) ?? "";
                return be.sources.map((On) => ({ clue: rt, field: On.field, quote: On.quote, status: be.status }));
              });
              Ks({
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
            Ze.value = `✓ 重新核验完成：《${Z.memoryTitle}》${fe}`, (So = ($n = window.LuminaUI) == null ? void 0 : $n.toast) == null || So.call($n, `重新核验完成：${fe}`);
          }
        }
        const { checkedQuotes: vs, rejected: ys } = he.result, Mo = /* @__PURE__ */ new Set(), Eo = [], kl = [...he.result.comparisons].sort((Z, ue) => +!!ue.sourceField - +!!Z.sourceField);
        for (const Z of kl) for (const { field: ue, quote: fe } of Z.sources) {
          if (ue === "record_date") continue;
          const Ae = JSON.stringify([Z.memoryId, ue, fe]);
          if (Mo.has(Ae)) continue;
          Mo.add(Ae);
          const xt = Z.sourceField ? I(ue) + (Z.status === "supported" ? " · 原话支持" : " · 另有说法") : "定位原话 · " + I(ue);
          Eo.push({ label: xt, onTrigger: () => {
            var be, rt, Ve;
            (be = window.LuminaCompanion) == null || be.collapse({ preserveResult: !0 }), (Ve = (rt = window.LuminaUI) == null ? void 0 : rt.openReviewChat) == null || Ve.call(rt, { instant: !0 }), Me(Z.memoryId, ue, fe);
          } });
        }
        if (ot(ys ? "stop" : vs ? "verified" : "calm", {
          accepted: vs,
          rejected: ys,
          actions: Eo,
          message: !ys && !vs ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : void 0
        }), !h.value) {
          const Z = he.result.candidates.filter(({ memoryId: ue }) => he.result.clues.some(({ id: fe }) => b(ue, fe))).map(({ memoryId: ue }) => ue);
          (Co = window.LuminaCompanion) == null || Co.rememberOralConflicts(Z);
        }
        i.value = `已完成 ${Ce.value.length} 次本地工具执行；${((performance.now() - oe) / 1e3).toFixed(1)} 秒。`;
      } catch (he) {
        if (C !== Ne) return;
        a.value = p.signal.aborted ? "已停止检索。" : he instanceof DOMException && he.name === "AbortError" ? "请求超时，请稍后重试。" : he instanceof Error ? he.message : "检索失败，请稍后重试。", ((ko = window.LuminaCompanion) == null ? void 0 : ko.getState()) === "think" && window.LuminaCompanion.setState("calm", { message: a.value }), i.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(ne), C === Ne && (bt.value = Math.round(performance.now() - oe), l.value = !1, Qe.value = null, We.value = null);
      }
    }
    function xo(m) {
      if (o.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      o.value.push(m), s.value = "", Bt(!0);
    }
    function an(m) {
      h.value !== m && (P.value = null, rn(), h.value = m, F.value = null, Ce.value = [], o.value = [], L.value = [], H.value = "", W.value = "", R.value = null, a.value = "", te.value = null, r.value = "", s.value = "", nt.value = [], n.value = h.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", i.value = h.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => an(!0) }), (m, c) => {
      var C, D;
      return E(), T("section", {
        class: Oe(["er-workspace", { "er-workspace--large": g.value }]),
        "aria-label": "证据回忆工作台"
      }, [
        v("div", ru, [
          c[13] || (c[13] = v("div", null, [
            v("h2", null, "找回当时的原话。"),
            v("p", null, "想起一个人、一个地方，或一句话，就从那里找起。")
          ], -1)),
          v("div", lu, [
            v("button", {
              class: Oe(["er-link er-onnx-btn", { active: _e.value }]),
              type: "button",
              disabled: l.value || K.value || Ie.value,
              "aria-pressed": _e.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: on
            }, $(Ie.value ? `加载 ONNX 向量 ${Lt.value}%（首次下载缓存后秒开）…` : _e.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, iu),
            Ie.value ? (E(), T("button", {
              key: 0,
              class: "er-link er-onnx-cancel",
              type: "button",
              onClick: Dt
            }, "取消")) : Q("", !0),
            v("button", {
              class: "er-link er-reader",
              type: "button",
              "aria-pressed": g.value,
              onClick: k
            }, [...c[12] || (c[12] = [
              v("span", { "aria-hidden": "true" }, "Aa", -1),
              pe(" 大字阅读", -1)
            ])], 8, au),
            v("button", {
              class: "er-link er-family-btn",
              type: "button",
              onClick: c[0] || (c[0] = (p) => N())
            }, "家庭追问卡"),
            v("button", {
              class: "er-link",
              type: "button",
              disabled: l.value || K.value,
              onClick: c[1] || (c[1] = (p) => an(!h.value))
            }, $(h.value ? "返回我的记录" : "试用合成案例"), 9, uu)
          ])
        ]),
        Ke.value ? (E(), T("p", cu, $(Ke.value), 1)) : Q("", !0),
        h.value ? (E(), T("p", fu, "合成案例 · 现在查找的是样例日记。")) : Q("", !0),
        v("form", {
          class: "er-search",
          onSubmit: c[6] || (c[6] = Vt((p) => V.value ? Bt(!1) : ve(), ["prevent"]))
        }, [
          v("div", du, [
            v("div", hu, [
              c[14] || (c[14] = v("label", { for: "er-query" }, "回忆线索", -1)),
              v("span", {
                class: Oe(["er-engine-pill", { onnx: _e.value }])
              }, $(_e.value ? "端侧 BM25F + 512维 ONNX 神经语义已启用" : "默认已启用：端侧 BM25F + 96维概念混合检索"), 3)
            ]),
            v("button", {
              id: "erVoiceBtn",
              class: "er-link er-voice-btn",
              type: "button",
              disabled: l.value || K.value,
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
            ])], 8, pu)
          ]),
          Nn(v("textarea", {
            id: "er-query",
            "onUpdate:modelValue": c[2] || (c[2] = (p) => n.value = p),
            disabled: l.value || K.value,
            maxlength: "1000",
            rows: "1",
            placeholder: "例如：去年和小林在河边看晚霞那次",
            "aria-describedby": "er-data-note",
            onInput: c[3] || (c[3] = (p) => G(p.target)),
            onKeydown: [
              c[4] || (c[4] = er(Vt((p) => V.value ? Bt(!1) : ve(), ["ctrl", "prevent"]), ["enter"])),
              c[5] || (c[5] = er(Vt((p) => V.value ? Bt(!1) : ve(), ["meta", "prevent"]), ["enter"]))
            ]
          }, null, 40, mu), [
            [Ts, n.value]
          ]),
          c[17] || (c[17] = v("div", {
            id: "erVoiceStatus",
            class: "er-voice-status",
            hidden: "",
            role: "status",
            "aria-live": "polite"
          }, null, -1)),
          v("div", gu, [
            v("div", vu, [
              v("button", {
                id: "erAiSearchBtn",
                class: Oe(V.value ? "er-primary" : "er-link er-cloud-btn"),
                type: "submit",
                disabled: l.value || K.value
              }, $(l.value ? "正在核对…" : V.value ? "AI 查找并核对" : "AI 核对（当前离线）"), 11, yu),
              v("button", {
                id: "erLocalSearchBtn",
                class: Oe(V.value ? "er-link er-local-btn" : "er-primary"),
                type: "button",
                disabled: l.value || K.value || Ie.value,
                onClick: ve
              }, $(K.value ? "正在本机查找…" : V.value ? "本机查找（离线）" : "本机查找（断网可用）"), 11, _u),
              l.value ? (E(), T("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: rn
              }, "停止")) : Q("", !0)
            ]),
            v("p", bu, $(V.value ? "AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。" : "当前离线，可用「本机查找」读取这台设备上的原文。"), 1)
          ]),
          v("div", wu, [
            c[16] || (c[16] = v("span", { class: "er-quick-label" }, "试试问", -1)),
            (E(!0), T(J, null, me(j.value, (p, _) => (E(), T("button", {
              key: _,
              class: "er-quick-pill",
              type: "button",
              disabled: l.value || K.value,
              title: p.text,
              onClick: (B) => re(p)
            }, [
              v("b", null, $(p.tag), 1)
            ], 8, xu))), 128))
          ])
        ], 32),
        v("p", Su, $(i.value), 1),
        P.value ? (E(), T("section", Cu, [
          v("h3", {
            id: "er-local-results-title",
            ref_key: "localHeading",
            ref: z,
            tabindex: "-1"
          }, [
            c[18] || (c[18] = pe("本机候选原文 ", -1)),
            v("span", null, $(P.value.memories.length) + " 条", 1)
          ], 512),
          v("p", ku, "线索「" + $(P.value.query) + "」 · 由你阅读并判断。", 1),
          P.value.memories.length ? Q("", !0) : (E(), T("p", Mu, "没找到相关原文。试试换成人名、地点或记得的短句。")),
          (E(!0), T(J, null, me(P.value.memories, (p, _) => (E(), T("details", {
            key: p.id,
            open: _ === 0,
            class: "er-local-record"
          }, [
            v("summary", null, [
              v("time", {
                datetime: p.date
              }, $(p.date), 9, Iu),
              v("strong", null, $(p.title), 1)
            ]),
            (E(!0), T(J, null, me(p.sources, (B) => (E(), T("div", {
              key: B.field
            }, [
              v("h4", null, $(I(B.field)), 1),
              v("p", null, $(B.text), 1)
            ]))), 128))
          ], 8, Eu))), 128))
        ])) : Q("", !0),
        (l.value || F.value) && nt.value.length ? (E(), T("div", Tu, [
          v("div", $u, [
            v("span", null, $(l.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            v("span", Au, $((bt.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          v("ol", Ou, [
            (E(!0), T(J, null, me(nt.value, (p) => (E(), T("li", {
              key: p.key,
              class: Oe(["er-step", p.state])
            }, [
              c[19] || (c[19] = v("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              v("div", Ru, [
                v("strong", null, $(p.label), 1),
                v("span", null, $(p.detail), 1)
              ])
            ], 2))), 128))
          ]),
          v("div", Fu, [
            v("div", Lu, [
              v("small", null, "端侧检索 (" + $(xe.value.engine) + ")", 1),
              v("strong", null, "本机扫描 " + $(xe.value.localScanned) + " 条 · 命中 " + $(xe.value.localMatched) + " 条 · 精读 " + $(xe.value.localRead) + " 条", 1)
            ]),
            v("div", Nu, [
              c[20] || (c[20] = v("small", null, "云端请求数据", -1)),
              v("strong", null, $(po(xe.value.cloudPayloadBytes)) + " · 本次核对请求", 1)
            ]),
            v("div", Du, [
              c[21] || (c[21] = v("small", null, "多模态隐私边界", -1)),
              v("strong", null, "音频上传 " + $(xe.value.audioUploads) + " 次 · 原图上传 " + $(xe.value.photoUploads) + " 张", 1)
            ]),
            v("div", Bu, [
              c[22] || (c[22] = v("small", null, "逐字引文校验", -1)),
              F.value ? (E(), T("strong", Pu, "放行 " + $(F.value.checkedQuotes) + " 处 · 拦截 " + $(F.value.rejected) + " 项", 1)) : (E(), T("strong", ju, "等待核验裁决"))
            ])
          ])
        ])) : Q("", !0),
        a.value ? (E(), T("p", Vu, $(a.value), 1)) : Q("", !0),
        U.value ? (E(), T("div", qu, [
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
        F.value ? (E(), T("div", Hu, [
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
            onClick: _l
          }, $(te.value ? "收起对照" : "对照两条记录"), 9, Uu)) : Q("", !0)
        ])) : Q("", !0),
        Ce.value.length ? (E(), T("details", Ku, [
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
        F.value && w.value ? Nn((E(), T("section", Wu, [
          c[27] || (c[27] = v("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          te.value ? (E(), T("div", Xu, [
            (E(), T(J, null, me([0, 1], (p) => v("div", {
              key: p,
              class: "er-compare-picker"
            }, [
              v("label", {
                for: `er-compare-record-${p}`
              }, $(p === 0 ? "第一条记录" : "第二条记录"), 9, zu),
              v("select", {
                id: `er-compare-record-${p}`,
                value: te.value[p],
                onChange: (_) => bl(p, _)
              }, [
                (E(!0), T(J, null, me(x.value, (_) => (E(), T("option", {
                  key: _.memoryId,
                  value: _.memoryId,
                  disabled: _.memoryId === te.value[1 - p]
                }, $(_.memory.date) + " · " + $(_.memory.title), 9, Ju))), 128))
              ], 40, Gu)
            ])), 64))
          ])) : Q("", !0),
          v("div", Qu, [
            (E(!0), T(J, null, me(F.value.clues, (p) => (E(), T("button", {
              key: p.id,
              class: Oe(["er-clue", { active: W.value === p.id }]),
              type: "button",
              "aria-pressed": W.value === p.id,
              onClick: (_) => mo(p.id)
            }, $(p.text), 11, Yu))), 128))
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
                v("div", Zu, [
                  v("span", ec, $(_.date), 1),
                  v("span", {
                    class: "er-tag",
                    "data-status": ((B = ft(_.id, p.id)) == null ? void 0 : B.status) ?? "unknown"
                  }, $(hs(_.id, p.id)), 9, tc)
                ]),
                (E(!0), T(J, null, me(((oe = ft(_.id, p.id)) == null ? void 0 : oe.sources) ?? [], (le, $e) => {
                  var De;
                  return E(), T("blockquote", {
                    key: $e,
                    class: "er-quote-clickable",
                    onClick: (ht) => Me(_.id, le.field, le.quote)
                  }, [
                    v("span", {
                      class: "er-ink-quote",
                      "data-status": (De = ft(_.id, p.id)) == null ? void 0 : De.status
                    }, $(le.quote), 9, sc),
                    v("cite", null, [
                      pe($(I(le.field)) + " · 已核对逐字引用 ", 1),
                      v("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: Vt((ht) => Me(_.id, le.field, le.quote), ["stop"])
                      }, "定位原文 ↗", 8, oc)
                    ])
                  ], 8, nc);
                }), 128)),
                (ne = ft(_.id, p.id)) != null && ne.sources.length ? Q("", !0) : (E(), T("p", rc, "这条记录没有可引用的原文依据。")),
                v("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${_.date} ${_.title} 的原文`,
                  onClick: (le) => wl(_.id)
                }, [...c[26] || (c[26] = [
                  pe("查看原文 ", -1),
                  v("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, lc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [ya, te.value]
        ]) : Q("", !0),
        F.value ? (E(), T("div", ic, [
          v("aside", ac, [
            c[29] || (c[29] = v("h3", null, "你的线索", -1)),
            c[30] || (c[30] = v("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (E(!0), T(J, null, me(F.value.clues, (p) => (E(), T("button", {
              key: p.id,
              class: Oe(["er-clue", { active: W.value === p.id }]),
              "aria-pressed": W.value === p.id,
              onClick: (_) => mo(p.id)
            }, $(p.text), 11, uc))), 128)),
            o.value.length ? (E(), T("div", cc, [
              c[28] || (c[28] = v("h4", null, "本轮纠正", -1)),
              (E(!0), T(J, null, me(o.value, (p, _) => (E(), T("p", { key: _ }, $(p), 1))), 128))
            ])) : Q("", !0)
          ]),
          v("section", fc, [
            v("h3", null, [
              c[31] || (c[31] = pe("候选记忆 ", -1)),
              v("span", null, $(x.value.length), 1)
            ]),
            x.value.length ? Q("", !0) : (E(), T("p", dc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (E(!0), T(J, null, me(x.value, (p) => (E(), T("button", {
              key: p.memoryId,
              class: Oe(["er-memory", { active: H.value === p.memoryId }]),
              "aria-pressed": H.value === p.memoryId,
              onClick: (_) => ps(p.memoryId)
            }, [
              v("span", pc, $(p.memory.date), 1),
              v("strong", null, $(p.memory.title), 1),
              v("span", mc, [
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
                  }, $(hs(p.memoryId, _.id)), 9, gc)
                ]);
              }), 128))
            ], 10, hc))), 128))
          ]),
          v("section", {
            ref_key: "originalPanel",
            ref: ge,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            v("div", vc, [
              c[32] || (c[32] = v("h3", { style: { margin: "0" } }, "原始证据", -1)),
              y.value && !h.value ? (E(), T("button", {
                key: 0,
                class: "er-link",
                type: "button",
                onClick: c[7] || (c[7] = (p) => N(y.value.id))
              }, "家庭追问卡")) : Q("", !0)
            ]),
            y.value ? (E(), T(J, { key: 0 }, [
              v("p", yc, $(y.value.date) + " · " + $(y.value.id), 1),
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
                  }, $(p.sourceField ? O[p.status] : hs(p.memoryId, p.clueId)), 9, _c),
                  !p.sourceField && b(p.memoryId, p.clueId) ? (E(), T("p", bc, "两段原话对同一线索的说法相反，可分别查看下方引用。")) : p.status === "unknown" ? (E(), T("p", wc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : Q("", !0),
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
                      }, "定位原文 ↗", 8, Sc),
                      c[33] || (c[33] = pe()),
                      v("button", {
                        class: Oe(["er-link er-tts-btn", { active: Le.value.id === `ev-${y.value.id}-${oe}` && Le.value.state !== "idle" }]),
                        type: "button",
                        onClick: Vt((ne) => yo(`ev-${y.value.id}-${oe}`, B.quote), ["stop"])
                      }, $(_o(`ev-${y.value.id}-${oe}`)), 11, Cc)
                    ])
                  ], 8, xc))), 128))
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
                    p.origin === "image_model" ? (E(), T("small", kc, "未核对的 AI 观察")) : Q("", !0)
                  ]),
                  v("p", null, [
                    (E(!0), T(J, null, me(ke(p.text, p.field), (_, B) => (E(), T(J, { key: B }, [
                      _.hit ? (E(), T("mark", Mc, $(_.text), 1)) : (E(), T(J, { key: 1 }, [
                        pe($(_.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                y.value.generated ? (E(), T("div", Ec, [
                  c[34] || (c[34] = v("h4", null, [
                    pe("AI 整理 / 保存正文 "),
                    v("small", null, "不作为用户原话证据")
                  ], -1)),
                  v("p", null, $(y.value.generated), 1)
                ])) : Q("", !0),
                y.value.sources.some((p) => p.origin === "user") ? Q("", !0) : (E(), T("p", Ic, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512),
              v("div", Tc, [
                c[38] || (c[38] = v("label", { for: "erResolutionNote" }, "裁决或补充备注（可选）", -1)),
                v("div", $c, [
                  Nn(v("input", {
                    id: "erResolutionNote",
                    "onUpdate:modelValue": c[8] || (c[8] = (p) => Pe.value = p),
                    maxlength: "200",
                    placeholder: "例如：已确认是秋天看晚霞那次"
                  }, null, 512), [
                    [Ts, Pe.value]
                  ]),
                  v("button", {
                    id: "erSaveCardBtn",
                    class: "er-link er-save-card-btn",
                    type: "button",
                    onClick: xl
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
                Nt.value ? (E(), T("p", Ac, [
                  pe($(Nt.value) + " ", 1),
                  sn.value ? (E(), T("button", {
                    key: 0,
                    class: "er-link",
                    type: "button",
                    onClick: c[9] || (c[9] = (p) => vo(sn.value))
                  }, [...c[37] || (c[37] = [
                    Bo('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])])) : Q("", !0)
                ])) : Q("", !0)
              ])
            ], 64)) : (E(), T("p", Oc, "选一条候选记录查看证据。"))
          ], 512)
        ])) : Q("", !0),
        F.value ? (E(), T("section", Rc, [
          v("h3", null, $(((C = F.value.clarification) == null ? void 0 : C.question) || "有什么线索需要调整？"), 1),
          v("div", Fc, [
            (E(!0), T(J, null, me(((D = F.value.clarification) == null ? void 0 : D.options) ?? [], (p, _) => (E(), T("button", {
              key: _,
              class: "er-option",
              disabled: l.value,
              onClick: (B) => xo(p.text)
            }, $(p.label), 9, Lc))), 128))
          ]),
          v("form", {
            onSubmit: c[11] || (c[11] = Vt((p) => s.value.trim() && xo(s.value.trim()), ["prevent"]))
          }, [
            c[40] || (c[40] = v("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            v("div", Nc, [
              Nn(v("input", {
                id: "er-correction",
                "onUpdate:modelValue": c[10] || (c[10] = (p) => s.value = p),
                disabled: l.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, Dc), [
                [Ts, s.value]
              ]),
              v("button", {
                id: "erRefineVoiceBtn",
                class: "er-link er-voice-btn",
                type: "button",
                disabled: l.value,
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
              ])], 8, Bc),
              v("button", {
                class: "er-primary",
                disabled: l.value || !s.value.trim()
              }, "调整后重新查找", 8, Pc)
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
        wt.value.length ? (E(), T("section", jc, [
          v("div", Vc, [
            v("h3", null, [
              c[43] || (c[43] = pe("已保存的可核验回忆卡 ", -1)),
              v("span", null, $(wt.value.length), 1)
            ]),
            c[44] || (c[44] = v("span", { class: "er-hint" }, "自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。", -1))
          ]),
          Ze.value ? (E(), T("p", qc, $(Ze.value), 1)) : Q("", !0),
          v("div", Hc, [
            (E(!0), T(J, null, me(wt.value, (p) => {
              var _, B, oe;
              return E(), T("article", {
                key: p.id,
                class: "er-saved-card",
                "data-freshness": ((_ = Ye.value[p.id]) == null ? void 0 : _.state) ?? "valid"
              }, [
                v("div", Kc, [
                  v("span", Wc, $(p.memoryDate) + " · " + $(p.memoryTitle), 1),
                  v("span", {
                    class: "er-fresh-tag",
                    "data-state": We.value === p.id ? "verifying" : ((B = Ye.value[p.id]) == null ? void 0 : B.state) ?? "valid"
                  }, $(We.value === p.id ? "⟳ 正在重新核验原文与引文…" : (((oe = Ye.value[p.id]) == null ? void 0 : oe.reason) ?? "原文指纹一致 · 引文有效") + (st.value[p.id] ? " · " + st.value[p.id] : "")), 9, Xc)
                ]),
                v("p", zc, "线索：" + $(p.query), 1),
                p.resolutionNote ? (E(), T("p", Gc, "备注：" + $(p.resolutionNote), 1)) : Q("", !0),
                (E(!0), T(J, null, me(p.quotes.filter((ne) => ne.quote).slice(0, 2), (ne, le) => (E(), T("blockquote", {
                  key: le,
                  class: "er-saved-quote"
                }, "“" + $(ne.quote) + "”", 1))), 128)),
                v("div", Jc, [
                  p.quotes.some((ne) => ne.quote) ? (E(), T("button", {
                    key: 0,
                    class: Oe(["er-link er-tts-btn", { active: Le.value.id === `rc-${p.id}` && Le.value.state !== "idle" }]),
                    type: "button",
                    onClick: (ne) => yo(`rc-${p.id}`, `${p.memoryDate} ${p.memoryTitle}。` + p.quotes.filter((le) => le.quote).slice(0, 2).map((le) => le.quote).join("。"))
                  }, $(_o(`rc-${p.id}`)), 11, Qc)) : Q("", !0),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    disabled: l.value,
                    onClick: (ne) => ms(p)
                  }, $(We.value === p.id ? "核验中…" : "重新核验"), 9, Yc),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => vo(p)
                  }, [...c[45] || (c[45] = [
                    Bo('<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg> <span>绘意象明信片</span>', 3)
                  ])], 8, Zc),
                  p.demo ? Q("", !0) : (E(), T("button", {
                    key: 1,
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => Sl(p)
                  }, "查看原文", 8, ef)),
                  v("button", {
                    class: "er-link",
                    type: "button",
                    onClick: (ne) => Cl(p.id)
                  }, "删除", 8, tf)
                ])
              ], 8, Uc);
            }), 128))
          ])
        ])) : Q("", !0),
        r.value && !F.value && !l.value && !a.value ? (E(), T("p", nf, "上次线索：" + $(r.value), 1)) : Q("", !0)
      ], 2);
    };
  }
}), cr = document.getElementById("evidenceWorkspace");
cr && (Ba(sf).mount(cr), window.LuminaEvidence = { version: "0.1.0" });
