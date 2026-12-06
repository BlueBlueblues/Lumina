/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ks(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const Y = {}, dt = [], qs = () => {
}, qn = () => !1, ns = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Us = (e) => e.startsWith("onUpdate:"), je = Object.assign, Jr = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Qr = Object.prototype.hasOwnProperty, q = (e, t) => Qr.call(e, t), V = Array.isArray, ht = (e) => rs(e) === "[object Map]", Un = (e) => rs(e) === "[object Set]", G = (e) => typeof e == "function", oe = (e) => typeof e == "string", Ge = (e) => typeof e == "symbol", te = (e) => e !== null && typeof e == "object", Wn = (e) => (te(e) || G(e)) && G(e.then) && G(e.catch), Xn = Object.prototype.toString, rs = (e) => Xn.call(e), Zr = (e) => rs(e).slice(8, -1), zn = (e) => rs(e) === "[object Object]", Ws = (e) => oe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Ct = /* @__PURE__ */ Ks(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), os = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (s) => t[s] || (t[s] = e(s));
}, eo = /-\w/g, We = os(
  (e) => e.replace(eo, (t) => t.slice(1).toUpperCase())
), to = /\B([A-Z])/g, Ye = os(
  (e) => e.replace(to, "-$1").toLowerCase()
), Gn = os((e) => e.charAt(0).toUpperCase() + e.slice(1)), ms = os(
  (e) => e ? `on${Gn(e)}` : ""
), pt = (e, t) => !Object.is(e, t), Ut = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, Yn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, Xs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let an;
const is = () => an || (an = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function zs(e) {
  if (V(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = oe(n) ? oo(n) : zs(n);
      if (r)
        for (const o in r)
          t[o] = r[o];
    }
    return t;
  } else if (oe(e) || te(e))
    return e;
}
const so = /;(?![^(]*\))/g, no = /:([^]+)/, ro = /\/\*[^]*?\*\//g;
function oo(e) {
  const t = {};
  return e.replace(ro, "").split(so).forEach((s) => {
    if (s) {
      const n = s.split(no);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Fe(e) {
  let t = "";
  if (oe(e))
    t = e;
  else if (V(e))
    for (let s = 0; s < e.length; s++) {
      const n = Fe(e[s]);
      n && (t += n + " ");
    }
  else if (te(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const io = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", lo = /* @__PURE__ */ Ks(io);
function Jn(e) {
  return !!e || e === "";
}
const Qn = (e) => !!(e && e.__v_isRef === !0), $ = (e) => oe(e) ? e : e == null ? "" : V(e) || te(e) && (e.toString === Xn || !G(e.toString)) ? Qn(e) ? $(e.value) : JSON.stringify(e, Zn, 2) : String(e), Zn = (e, t) => Qn(t) ? Zn(e, t.value) : ht(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], o) => (s[vs(n, o) + " =>"] = r, s),
    {}
  )
} : Un(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => vs(s))
} : Ge(t) ? vs(t) : te(t) && !V(t) && !zn(t) ? String(t) : t, vs = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ge(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let de;
class co {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = de, !t && de && (this.index = (de.scopes || (de.scopes = [])).push(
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
      const s = de;
      try {
        return de = this, t();
      } finally {
        de = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = de, de = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (de = this.prevScope, this.prevScope = void 0);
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
let W;
const _s = /* @__PURE__ */ new WeakSet();
class ao {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, de && de.active && de.effects.push(this);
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || tr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, un(this), sr(this);
    const t = W, s = xe;
    W = this, xe = !0;
    try {
      return this.fn();
    } finally {
      nr(this), W = t, xe = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Js(t);
      this.deps = this.depsTail = void 0, un(this), this.onStop && this.onStop(), this.flags &= -2;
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
let er = 0, Mt, Tt;
function tr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Tt, Tt = e;
    return;
  }
  e.next = Mt, Mt = e;
}
function Gs() {
  er++;
}
function Ys() {
  if (--er > 0)
    return;
  if (Tt) {
    let t = Tt;
    for (Tt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; Mt; ) {
    let t = Mt;
    for (Mt = void 0; t; ) {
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
function sr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function nr(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), Js(n), uo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function Is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (rr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function rr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Rt) || (e.globalVersion = Rt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Is(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = W, n = xe;
  W = e, xe = !0;
  try {
    sr(e);
    const r = e.fn(e._value);
    (t.version === 0 || pt(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    W = s, xe = n, nr(e), e.flags &= -3;
  }
}
function Js(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let o = s.computed.deps; o; o = o.nextDep)
      Js(o, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function uo(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let xe = !0;
const or = [];
function mt() {
  or.push(xe), xe = !1;
}
function vt() {
  const e = or.pop();
  xe = e === void 0 ? !0 : e;
}
function un(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = W;
    W = void 0;
    try {
      t();
    } finally {
      W = s;
    }
  }
}
let Rt = 0;
class fo {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Qs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!W || !xe || W === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== W)
      s = this.activeLink = new fo(W, this), W.deps ? (s.prevDep = W.depsTail, W.depsTail.nextDep = s, W.depsTail = s) : W.deps = W.depsTail = s, ir(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = W.depsTail, s.nextDep = void 0, W.depsTail.nextDep = s, W.depsTail = s, W.deps === s && (W.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Rt++, this.notify(t);
  }
  notify(t) {
    Gs();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ys();
    }
  }
}
function ir(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ir(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const As = /* @__PURE__ */ new WeakMap(), st = Symbol(
  ""
), Rs = Symbol(
  ""
), kt = Symbol(
  ""
);
function ae(e, t, s) {
  if (xe && W) {
    let n = As.get(e);
    n || As.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new Qs()), r.map = n, r.key = s), r.track();
  }
}
function Ne(e, t, s, n, r, o) {
  const i = As.get(e);
  if (!i) {
    Rt++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if (Gs(), t === "clear")
    i.forEach(l);
  else {
    const a = V(e), h = a && Ws(s);
    if (a && s === "length") {
      const u = Number(n);
      i.forEach((m, C) => {
        (C === "length" || C === kt || !Ge(C) && C >= u) && l(m);
      });
    } else
      switch ((s !== void 0 || i.has(void 0)) && l(i.get(s)), h && l(i.get(kt)), t) {
        case "add":
          a ? h && l(i.get("length")) : (l(i.get(st)), ht(e) && l(i.get(Rs)));
          break;
        case "delete":
          a || (l(i.get(st)), ht(e) && l(i.get(Rs)));
          break;
        case "set":
          ht(e) && l(i.get(st));
          break;
      }
  }
  Ys();
}
function lt(e) {
  const t = B(e);
  return t === e ? t : (ae(t, "iterate", kt), Pe(e) ? t : t.map(le));
}
function ls(e) {
  return ae(e = B(e), "iterate", kt), e;
}
const ho = {
  __proto__: null,
  [Symbol.iterator]() {
    return ys(this, Symbol.iterator, le);
  },
  concat(...e) {
    return lt(this).concat(
      ...e.map((t) => V(t) ? lt(t) : t)
    );
  },
  entries() {
    return ys(this, "entries", (e) => (e[1] = le(e[1]), e));
  },
  every(e, t) {
    return ke(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ke(this, "filter", e, t, (s) => s.map(le), arguments);
  },
  find(e, t) {
    return ke(this, "find", e, t, le, arguments);
  },
  findIndex(e, t) {
    return ke(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ke(this, "findLast", e, t, le, arguments);
  },
  findLastIndex(e, t) {
    return ke(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ke(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return bs(this, "includes", e);
  },
  indexOf(...e) {
    return bs(this, "indexOf", e);
  },
  join(e) {
    return lt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return bs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ke(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return bt(this, "pop");
  },
  push(...e) {
    return bt(this, "push", e);
  },
  reduce(e, ...t) {
    return fn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return fn(this, "reduceRight", e, t);
  },
  shift() {
    return bt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ke(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return bt(this, "splice", e);
  },
  toReversed() {
    return lt(this).toReversed();
  },
  toSorted(e) {
    return lt(this).toSorted(e);
  },
  toSpliced(...e) {
    return lt(this).toSpliced(...e);
  },
  unshift(...e) {
    return bt(this, "unshift", e);
  },
  values() {
    return ys(this, "values", le);
  }
};
function ys(e, t, s) {
  const n = ls(e), r = n[t]();
  return n !== e && !Pe(e) && (r._next = r.next, r.next = () => {
    const o = r._next();
    return o.done || (o.value = s(o.value)), o;
  }), r;
}
const po = Array.prototype;
function ke(e, t, s, n, r, o) {
  const i = ls(e), l = i !== e && !Pe(e), a = i[t];
  if (a !== po[t]) {
    const m = a.apply(e, o);
    return l ? le(m) : m;
  }
  let h = s;
  i !== e && (l ? h = function(m, C) {
    return s.call(this, le(m), C, e);
  } : s.length > 2 && (h = function(m, C) {
    return s.call(this, m, C, e);
  }));
  const u = a.call(i, h, n);
  return l && r ? r(u) : u;
}
function fn(e, t, s, n) {
  const r = ls(e);
  let o = s;
  return r !== e && (Pe(e) ? s.length > 3 && (o = function(i, l, a) {
    return s.call(this, i, l, a, e);
  }) : o = function(i, l, a) {
    return s.call(this, i, le(l), a, e);
  }), r[t](o, ...n);
}
function bs(e, t, s) {
  const n = B(e);
  ae(n, "iterate", kt);
  const r = n[t](...s);
  return (r === -1 || r === !1) && sn(s[0]) ? (s[0] = B(s[0]), n[t](...s)) : r;
}
function bt(e, t, s = []) {
  mt(), Gs();
  const n = B(e)[t].apply(e, s);
  return Ys(), vt(), n;
}
const go = /* @__PURE__ */ Ks("__proto__,__v_isRef,__isVue"), lr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ge)
);
function mo(e) {
  Ge(e) || (e = String(e));
  const t = B(this);
  return ae(t, "has", e), t.hasOwnProperty(e);
}
class cr {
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
      return n === (r ? o ? To : dr : o ? fr : ur).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const i = V(t);
    if (!r) {
      let a;
      if (i && (a = ho[s]))
        return a;
      if (s === "hasOwnProperty")
        return mo;
    }
    const l = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      pe(t) ? t : n
    );
    if ((Ge(s) ? lr.has(s) : go(s)) || (r || ae(t, "get", s), o))
      return l;
    if (pe(l)) {
      const a = i && Ws(s) ? l : l.value;
      return r && te(a) ? $s(a) : a;
    }
    return te(l) ? r ? $s(l) : hr(l) : l;
  }
}
class ar extends cr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let o = t[s];
    if (!this._isShallow) {
      const a = Xe(o);
      if (!Pe(n) && !Xe(n) && (o = B(o), n = B(n)), !V(t) && pe(o) && !pe(n))
        return a || (o.value = n), !0;
    }
    const i = V(t) && Ws(s) ? Number(s) < t.length : q(t, s), l = Reflect.set(
      t,
      s,
      n,
      pe(t) ? t : r
    );
    return t === B(r) && (i ? pt(n, o) && Ne(t, "set", s, n) : Ne(t, "add", s, n)), l;
  }
  deleteProperty(t, s) {
    const n = q(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Ne(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Ge(s) || !lr.has(s)) && ae(t, "has", s), n;
  }
  ownKeys(t) {
    return ae(
      t,
      "iterate",
      V(t) ? "length" : st
    ), Reflect.ownKeys(t);
  }
}
class vo extends cr {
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
const _o = /* @__PURE__ */ new ar(), yo = /* @__PURE__ */ new vo(), bo = /* @__PURE__ */ new ar(!0);
const ks = (e) => e, Bt = (e) => Reflect.getPrototypeOf(e);
function wo(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, o = B(r), i = ht(o), l = e === "entries" || e === Symbol.iterator && i, a = e === "keys" && i, h = r[e](...n), u = s ? ks : t ? Gt : le;
    return !t && ae(
      o,
      "iterate",
      a ? Rs : st
    ), {
      // iterator protocol
      next() {
        const { value: m, done: C } = h.next();
        return C ? { value: m, done: C } : {
          value: l ? [u(m[0]), u(m[1])] : u(m),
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
function Kt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function xo(e, t) {
  const s = {
    get(r) {
      const o = this.__v_raw, i = B(o), l = B(r);
      e || (pt(r, l) && ae(i, "get", r), ae(i, "get", l));
      const { has: a } = Bt(i), h = t ? ks : e ? Gt : le;
      if (a.call(i, r))
        return h(o.get(r));
      if (a.call(i, l))
        return h(o.get(l));
      o !== i && o.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && ae(B(r), "iterate", st), r.size;
    },
    has(r) {
      const o = this.__v_raw, i = B(o), l = B(r);
      return e || (pt(r, l) && ae(i, "has", r), ae(i, "has", l)), r === l ? o.has(r) : o.has(r) || o.has(l);
    },
    forEach(r, o) {
      const i = this, l = i.__v_raw, a = B(l), h = t ? ks : e ? Gt : le;
      return !e && ae(a, "iterate", st), l.forEach((u, m) => r.call(o, h(u), h(m), i));
    }
  };
  return je(
    s,
    e ? {
      add: Kt("add"),
      set: Kt("set"),
      delete: Kt("delete"),
      clear: Kt("clear")
    } : {
      add(r) {
        !t && !Pe(r) && !Xe(r) && (r = B(r));
        const o = B(this);
        return Bt(o).has.call(o, r) || (o.add(r), Ne(o, "add", r, r)), this;
      },
      set(r, o) {
        !t && !Pe(o) && !Xe(o) && (o = B(o));
        const i = B(this), { has: l, get: a } = Bt(i);
        let h = l.call(i, r);
        h || (r = B(r), h = l.call(i, r));
        const u = a.call(i, r);
        return i.set(r, o), h ? pt(o, u) && Ne(i, "set", r, o) : Ne(i, "add", r, o), this;
      },
      delete(r) {
        const o = B(this), { has: i, get: l } = Bt(o);
        let a = i.call(o, r);
        a || (r = B(r), a = i.call(o, r)), l && l.call(o, r);
        const h = o.delete(r);
        return a && Ne(o, "delete", r, void 0), h;
      },
      clear() {
        const r = B(this), o = r.size !== 0, i = r.clear();
        return o && Ne(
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
    s[r] = wo(r, e, t);
  }), s;
}
function Zs(e, t) {
  const s = xo(e, t);
  return (n, r, o) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? n : Reflect.get(
    q(s, r) && r in n ? s : n,
    r,
    o
  );
}
const So = {
  get: /* @__PURE__ */ Zs(!1, !1)
}, Co = {
  get: /* @__PURE__ */ Zs(!1, !0)
}, Mo = {
  get: /* @__PURE__ */ Zs(!0, !1)
};
const ur = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap(), To = /* @__PURE__ */ new WeakMap();
function Eo(e) {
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
function Oo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Eo(Zr(e));
}
function hr(e) {
  return Xe(e) ? e : en(
    e,
    !1,
    _o,
    So,
    ur
  );
}
function Io(e) {
  return en(
    e,
    !1,
    bo,
    Co,
    fr
  );
}
function $s(e) {
  return en(
    e,
    !0,
    yo,
    Mo,
    dr
  );
}
function en(e, t, s, n, r) {
  if (!te(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = Oo(e);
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
function tn(e) {
  return Xe(e) ? tn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Xe(e) {
  return !!(e && e.__v_isReadonly);
}
function Pe(e) {
  return !!(e && e.__v_isShallow);
}
function sn(e) {
  return e ? !!e.__v_raw : !1;
}
function B(e) {
  const t = e && e.__v_raw;
  return t ? B(t) : e;
}
function Ao(e) {
  return !q(e, "__v_skip") && Object.isExtensible(e) && Yn(e, "__v_skip", !0), e;
}
const le = (e) => te(e) ? hr(e) : e, Gt = (e) => te(e) ? $s(e) : e;
function pe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function z(e) {
  return Ro(e, !1);
}
function Ro(e, t) {
  return pe(e) ? e : new ko(e, t);
}
class ko {
  constructor(t, s) {
    this.dep = new Qs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : B(t), this._value = s ? t : le(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || Pe(t) || Xe(t);
    t = n ? t : B(t), pt(t, s) && (this._rawValue = t, this._value = n ? t : le(t), this.dep.trigger());
  }
}
function $o(e) {
  return pe(e) ? e.value : e;
}
const Fo = {
  get: (e, t, s) => t === "__v_raw" ? e : $o(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return pe(r) && !pe(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function pr(e) {
  return tn(e) ? e : new Proxy(e, Fo);
}
class No {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new Qs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Rt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    W !== this)
      return tr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return rr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Do(e, t, s = !1) {
  let n, r;
  return G(e) ? n = e : (n = e.get, r = e.set), new No(n, r, s);
}
function at(e, t = 1 / 0, s) {
  if (t <= 0 || !te(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, pe(e))
    at(e.value, t, s);
  else if (V(e))
    for (let n = 0; n < e.length; n++)
      at(e[n], t, s);
  else if (Un(e) || ht(e))
    e.forEach((n) => {
      at(n, t, s);
    });
  else if (zn(e)) {
    for (const n in e)
      at(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && at(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Dt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    cs(r, t, s);
  }
}
function nt(e, t, s, n) {
  if (G(e)) {
    const r = Dt(e, t, s, n);
    return r && Wn(r) && r.catch((o) => {
      cs(o, t, s);
    }), r;
  }
  if (V(e)) {
    const r = [];
    for (let o = 0; o < e.length; o++)
      r.push(nt(e[o], t, s, n));
    return r;
  }
}
function cs(e, t, s, n = !0) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: i } = t && t.appContext.config || Y;
  if (t) {
    let l = t.parent;
    const a = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; l; ) {
      const u = l.ec;
      if (u) {
        for (let m = 0; m < u.length; m++)
          if (u[m](e, a, h) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      mt(), Dt(o, null, 10, [
        e,
        a,
        h
      ]), vt();
      return;
    }
  }
  Lo(e, s, r, n, i);
}
function Lo(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const ue = [];
let Ae = -1;
const gt = [];
let qe = null, ut = 0;
const gr = /* @__PURE__ */ Promise.resolve();
let Yt = null;
function St(e) {
  const t = Yt || gr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Po(e) {
  let t = Ae + 1, s = ue.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = ue[n], o = $t(r);
    o < e || o === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function mr(e) {
  if (!(e.flags & 1)) {
    const t = $t(e), s = ue[ue.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= $t(s) ? ue.push(e) : ue.splice(Po(t), 0, e), e.flags |= 1, vr();
  }
}
function vr() {
  Yt || (Yt = gr.then(yr));
}
function jo(e) {
  V(e) ? gt.push(...e) : qe && e.id === -1 ? qe.splice(ut + 1, 0, e) : e.flags & 1 || (gt.push(e), e.flags |= 1), vr();
}
function dn(e, t, s = Ae + 1) {
  for (; s < ue.length; s++) {
    const n = ue[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      ue.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function _r(e) {
  if (gt.length) {
    const t = [...new Set(gt)].sort(
      (s, n) => $t(s) - $t(n)
    );
    if (gt.length = 0, qe) {
      qe.push(...t);
      return;
    }
    for (qe = t, ut = 0; ut < qe.length; ut++) {
      const s = qe[ut];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    qe = null, ut = 0;
  }
}
const $t = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function yr(e) {
  try {
    for (Ae = 0; Ae < ue.length; Ae++) {
      const t = ue[Ae];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Dt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ae < ue.length; Ae++) {
      const t = ue[Ae];
      t && (t.flags &= -2);
    }
    Ae = -1, ue.length = 0, _r(), Yt = null, (ue.length || gt.length) && yr();
  }
}
let we = null, br = null;
function Jt(e) {
  const t = we;
  return we = e, br = e && e.type.__scopeId || null, t;
}
function Vo(e, t = we, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && _n(-1);
    const o = Jt(t);
    let i;
    try {
      i = e(...r);
    } finally {
      Jt(o), n._d && _n(1);
    }
    return i;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ws(e, t) {
  if (we === null)
    return e;
  const s = fs(we), n = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [o, i, l, a = Y] = t[r];
    o && (G(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && at(i), n.push({
      dir: o,
      instance: s,
      value: i,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function et(e, t, s, n) {
  const r = e.dirs, o = t && t.dirs;
  for (let i = 0; i < r.length; i++) {
    const l = r[i];
    o && (l.oldValue = o[i].value);
    let a = l.dir[n];
    a && (mt(), nt(a, s, 8, [
      e.el,
      l,
      e,
      t
    ]), vt());
  }
}
const Ho = Symbol("_vte"), Bo = (e) => e.__isTeleport, Ko = Symbol("_leaveCb");
function nn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, nn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function qo(e, t) {
  return G(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    je({ name: e.name }, t, { setup: e })
  ) : e;
}
function Uo(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Qt = /* @__PURE__ */ new WeakMap();
function Et(e, t, s, n, r = !1) {
  if (V(e)) {
    e.forEach(
      (I, N) => Et(
        I,
        t && (V(t) ? t[N] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (Ot(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Et(e, t, s, n.component.subTree);
    return;
  }
  const o = n.shapeFlag & 4 ? fs(n.component) : n.el, i = r ? null : o, { i: l, r: a } = e, h = t && t.r, u = l.refs === Y ? l.refs = {} : l.refs, m = l.setupState, C = B(m), O = m === Y ? qn : (I) => q(C, I);
  if (h != null && h !== a) {
    if (hn(t), oe(h))
      u[h] = null, O(h) && (m[h] = null);
    else if (pe(h)) {
      h.value = null;
      const I = t;
      I.k && (u[I.k] = null);
    }
  }
  if (G(a))
    Dt(a, l, 12, [i, u]);
  else {
    const I = oe(a), N = pe(a);
    if (I || N) {
      const U = () => {
        if (e.f) {
          const F = I ? O(a) ? m[a] : u[a] : a.value;
          if (r)
            V(F) && Jr(F, o);
          else if (V(F))
            F.includes(o) || F.push(o);
          else if (I)
            u[a] = [o], O(a) && (m[a] = u[a]);
          else {
            const X = [o];
            a.value = X, e.k && (u[e.k] = X);
          }
        } else I ? (u[a] = i, O(a) && (m[a] = i)) : N && (a.value = i, e.k && (u[e.k] = i));
      };
      if (i) {
        const F = () => {
          U(), Qt.delete(e);
        };
        F.id = -1, Qt.set(e, F), ge(F, s);
      } else
        hn(e), U();
    }
  }
}
function hn(e) {
  const t = Qt.get(e);
  t && (t.flags |= 8, Qt.delete(e));
}
is().requestIdleCallback;
is().cancelIdleCallback;
const Ot = (e) => !!e.type.__asyncLoader, Wo = (e) => e.type.__isKeepAlive, Xo = Symbol.for("v-ndc");
function re(e, t, s, n) {
  let r;
  const o = s, i = V(e);
  if (i || oe(e)) {
    const l = i && tn(e);
    let a = !1, h = !1;
    l && (a = !Pe(e), h = Xe(e), e = ls(e)), r = new Array(e.length);
    for (let u = 0, m = e.length; u < m; u++)
      r[u] = t(
        a ? h ? Gt(le(e[u])) : le(e[u]) : e[u],
        u,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++)
      r[l] = t(l + 1, l, void 0, o);
  } else if (te(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (l, a) => t(l, a, void 0, o)
      );
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let a = 0, h = l.length; a < h; a++) {
        const u = l[a];
        r[a] = t(e[u], u, a, o);
      }
    }
  else
    r = [];
  return r;
}
const Fs = (e) => e ? Dr(e) ? fs(e) : Fs(e.parent) : null, It = (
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
    $parent: (e) => Fs(e.parent),
    $root: (e) => Fs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      mr(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = St.bind(e.proxy)),
    $watch: (e) => qs
  })
), xs = (e, t) => e !== Y && !e.__isScriptSetup && q(e, t), zo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: o, accessCache: i, type: l, appContext: a } = e;
    let h;
    if (t[0] !== "$") {
      const O = i[t];
      if (O !== void 0)
        switch (O) {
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
        if (xs(n, t))
          return i[t] = 1, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (h = e.propsOptions[0]) && q(h, t)
        )
          return i[t] = 3, o[t];
        if (s !== Y && q(s, t))
          return i[t] = 4, s[t];
        i[t] = 0;
      }
    }
    const u = It[t];
    let m, C;
    if (u)
      return t === "$attrs" && ae(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (m = l.__cssModules) && (m = m[t])
    )
      return m;
    if (s !== Y && q(s, t))
      return i[t] = 4, s[t];
    if (
      // global properties
      C = a.config.globalProperties, q(C, t)
    )
      return C[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: o } = e;
    return xs(r, t) ? (r[t] = s, !0) : q(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, propsOptions: o, type: i }
  }, l) {
    let a, h;
    return !!(s[l] || xs(t, l) || (a = o[0]) && q(a, l) || q(n, l) || q(It, l) || q(r.config.globalProperties, l) || (h = i.__cssModules) && h[l]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : q(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function wr() {
  return {
    app: null,
    config: {
      isNativeTag: qn,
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
let Go = 0;
function Yo(e, t) {
  return function(n, r = null) {
    G(n) || (n = je({}, n)), r != null && !te(r) && (r = null);
    const o = wr(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const h = o.app = {
      _uid: Go++,
      _component: n,
      _props: r,
      _container: null,
      _context: o,
      _instance: null,
      version: Oi,
      get config() {
        return o.config;
      },
      set config(u) {
      },
      use(u, ...m) {
        return i.has(u) || (u && G(u.install) ? (i.add(u), u.install(h, ...m)) : G(u) && (i.add(u), u(h, ...m))), h;
      },
      mixin(u) {
        return h;
      },
      component(u, m) {
        return m ? (o.components[u] = m, h) : o.components[u];
      },
      directive(u, m) {
        return m ? (o.directives[u] = m, h) : o.directives[u];
      },
      mount(u, m, C) {
        if (!a) {
          const O = h._ceVNode || Le(n, r);
          return O.appContext = o, C === !0 ? C = "svg" : C === !1 && (C = void 0), e(O, u, C), a = !0, h._container = u, u.__vue_app__ = h, fs(O.component);
        }
      },
      onUnmount(u) {
        l.push(u);
      },
      unmount() {
        a && (nt(
          l,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(u, m) {
        return o.provides[u] = m, h;
      },
      runWithContext(u) {
        try {
          return u();
        } finally {
        }
      }
    };
    return h;
  };
}
const xr = {}, Sr = () => Object.create(xr), Cr = (e) => Object.getPrototypeOf(e) === xr;
function Jo(e, t, s, n = !1) {
  const r = {}, o = Sr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Mr(e, t, r, o);
  for (const i in e.propsOptions[0])
    i in r || (r[i] = void 0);
  s ? e.props = n ? r : Io(r) : e.type.props ? e.props = r : e.props = o, e.attrs = o;
}
function Qo(e, t, s, n) {
  const {
    props: r,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, l = B(r), [a] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let m = 0; m < u.length; m++) {
        let C = u[m];
        if (as(e.emitsOptions, C))
          continue;
        const O = t[C];
        if (a)
          if (q(o, C))
            O !== o[C] && (o[C] = O, h = !0);
          else {
            const I = We(C);
            r[I] = Ns(
              a,
              l,
              I,
              O,
              e,
              !1
            );
          }
        else
          O !== o[C] && (o[C] = O, h = !0);
      }
    }
  } else {
    Mr(e, t, r, o) && (h = !0);
    let u;
    for (const m in l)
      (!t || // for camelCase
      !q(t, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Ye(m)) === m || !q(t, u))) && (a ? s && // for camelCase
      (s[m] !== void 0 || // for kebab-case
      s[u] !== void 0) && (r[m] = Ns(
        a,
        l,
        m,
        void 0,
        e,
        !0
      )) : delete r[m]);
    if (o !== l)
      for (const m in o)
        (!t || !q(t, m)) && (delete o[m], h = !0);
  }
  h && Ne(e.attrs, "set", "");
}
function Mr(e, t, s, n) {
  const [r, o] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let a in t) {
      if (Ct(a))
        continue;
      const h = t[a];
      let u;
      r && q(r, u = We(a)) ? !o || !o.includes(u) ? s[u] = h : (l || (l = {}))[u] = h : as(e.emitsOptions, a) || (!(a in n) || h !== n[a]) && (n[a] = h, i = !0);
    }
  if (o) {
    const a = B(s), h = l || Y;
    for (let u = 0; u < o.length; u++) {
      const m = o[u];
      s[m] = Ns(
        r,
        a,
        m,
        h[m],
        e,
        !q(h, m)
      );
    }
  }
  return i;
}
function Ns(e, t, s, n, r, o) {
  const i = e[s];
  if (i != null) {
    const l = q(i, "default");
    if (l && n === void 0) {
      const a = i.default;
      if (i.type !== Function && !i.skipFactory && G(a)) {
        const { propsDefaults: h } = r;
        if (s in h)
          n = h[s];
        else {
          const u = Nr(r);
          n = h[s] = a.call(
            null,
            t
          ), u();
        }
      } else
        n = a;
      r.ce && r.ce._setProp(s, n);
    }
    i[
      0
      /* shouldCast */
    ] && (o && !l ? n = !1 : i[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Ye(s)) && (n = !0));
  }
  return n;
}
function Zo(e, t, s = !1) {
  const n = t.propsCache, r = n.get(e);
  if (r)
    return r;
  const o = e.props, i = {}, l = [];
  if (!o)
    return te(e) && n.set(e, dt), dt;
  if (V(o))
    for (let h = 0; h < o.length; h++) {
      const u = We(o[h]);
      pn(u) && (i[u] = Y);
    }
  else if (o)
    for (const h in o) {
      const u = We(h);
      if (pn(u)) {
        const m = o[h], C = i[u] = V(m) || G(m) ? { type: m } : je({}, m), O = C.type;
        let I = !1, N = !0;
        if (V(O))
          for (let U = 0; U < O.length; ++U) {
            const F = O[U], X = G(F) && F.name;
            if (X === "Boolean") {
              I = !0;
              break;
            } else X === "String" && (N = !1);
          }
        else
          I = G(O) && O.name === "Boolean";
        C[
          0
          /* shouldCast */
        ] = I, C[
          1
          /* shouldCastTrue */
        ] = N, (I || q(C, "default")) && l.push(u);
      }
    }
  const a = [i, l];
  return te(e) && n.set(e, a), a;
}
function pn(e) {
  return e[0] !== "$" && !Ct(e);
}
const rn = (e) => e === "_" || e === "_ctx" || e === "$stable", on = (e) => V(e) ? e.map(Re) : [Re(e)], ei = (e, t, s) => {
  if (t._n)
    return t;
  const n = Vo((...r) => on(t(...r)), s);
  return n._c = !1, n;
}, Tr = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (rn(r)) continue;
    const o = e[r];
    if (G(o))
      t[r] = ei(r, o, n);
    else if (o != null) {
      const i = on(o);
      t[r] = () => i;
    }
  }
}, Er = (e, t) => {
  const s = on(t);
  e.slots.default = () => s;
}, Or = (e, t, s) => {
  for (const n in t)
    (s || !rn(n)) && (e[n] = t[n]);
}, ti = (e, t, s) => {
  const n = e.slots = Sr();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Or(n, t, s), s && Yn(n, "_", r, !0)) : Tr(t, n);
  } else t && Er(e, t);
}, si = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let o = !0, i = Y;
  if (n.shapeFlag & 32) {
    const l = t._;
    l ? s && l === 1 ? o = !1 : Or(r, t, s) : (o = !t.$stable, Tr(t, r)), i = t;
  } else t && (Er(e, t), i = { default: 1 });
  if (o)
    for (const l in r)
      !rn(l) && i[l] == null && delete r[l];
}, ge = pi;
function ni(e) {
  return ri(e);
}
function ri(e, t) {
  const s = is();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: o,
    createElement: i,
    createText: l,
    createComment: a,
    setText: h,
    setElementText: u,
    parentNode: m,
    nextSibling: C,
    setScopeId: O = qs,
    insertStaticContent: I
  } = e, N = (c, d, v, x = null, b = null, _ = null, E = void 0, T = null, g = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !wt(c, d) && (x = rt(c), Me(c, b, _, !0), c = null), d.patchFlag === -2 && (g = !1, d.dynamicChildren = null);
    const { type: f, ref: M, shapeFlag: w } = d;
    switch (f) {
      case us:
        U(c, d, v, x);
        break;
      case ze:
        F(c, d, v, x);
        break;
      case Cs:
        c == null && X(d, v, x, E);
        break;
      case H:
        fe(
          c,
          d,
          v,
          x,
          b,
          _,
          E,
          T,
          g
        );
        break;
      default:
        w & 1 ? ce(
          c,
          d,
          v,
          x,
          b,
          _,
          E,
          T,
          g
        ) : w & 6 ? ye(
          c,
          d,
          v,
          x,
          b,
          _,
          E,
          T,
          g
        ) : (w & 64 || w & 128) && f.process(
          c,
          d,
          v,
          x,
          b,
          _,
          E,
          T,
          g,
          Ve
        );
    }
    M != null && b ? Et(M, c && c.ref, _, d || c, !d) : M == null && c && c.ref != null && Et(c.ref, null, _, c, !0);
  }, U = (c, d, v, x) => {
    if (c == null)
      n(
        d.el = l(d.children),
        v,
        x
      );
    else {
      const b = d.el = c.el;
      d.children !== c.children && h(b, d.children);
    }
  }, F = (c, d, v, x) => {
    c == null ? n(
      d.el = a(d.children || ""),
      v,
      x
    ) : d.el = c.el;
  }, X = (c, d, v, x) => {
    [c.el, c.anchor] = I(
      c.children,
      d,
      v,
      x,
      c.el,
      c.anchor
    );
  }, K = ({ el: c, anchor: d }, v, x) => {
    let b;
    for (; c && c !== d; )
      b = C(c), n(c, v, x), c = b;
    n(d, v, x);
  }, j = ({ el: c, anchor: d }) => {
    let v;
    for (; c && c !== d; )
      v = C(c), r(c), c = v;
    r(d);
  }, ce = (c, d, v, x, b, _, E, T, g) => {
    if (d.type === "svg" ? E = "svg" : d.type === "math" && (E = "mathml"), c == null)
      me(
        d,
        v,
        x,
        b,
        _,
        E,
        T,
        g
      );
    else {
      const f = c.el && c.el._isVueCE ? c.el : null;
      try {
        f && f._beginPatch(), Je(
          c,
          d,
          b,
          _,
          E,
          T,
          g
        );
      } finally {
        f && f._endPatch();
      }
    }
  }, me = (c, d, v, x, b, _, E, T) => {
    let g, f;
    const { props: M, shapeFlag: w, transition: p, dirs: y } = c;
    if (g = c.el = i(
      c.type,
      _,
      M && M.is,
      M
    ), w & 8 ? u(g, c.children) : w & 16 && ve(
      c.children,
      g,
      null,
      x,
      b,
      Ss(c, _),
      E,
      T
    ), y && et(c, null, x, "created"), Se(g, c, c.scopeId, E, x), M) {
      for (const D in M)
        D !== "value" && !Ct(D) && o(g, D, null, M[D], _, x);
      "value" in M && o(g, "value", null, M.value, _), (f = M.onVnodeBeforeMount) && Oe(f, x, c);
    }
    y && et(c, null, x, "beforeMount");
    const R = oi(b, p);
    R && p.beforeEnter(g), n(g, d, v), ((f = M && M.onVnodeMounted) || R || y) && ge(() => {
      f && Oe(f, x, c), R && p.enter(g), y && et(c, null, x, "mounted");
    }, b);
  }, Se = (c, d, v, x, b) => {
    if (v && O(c, v), x)
      for (let _ = 0; _ < x.length; _++)
        O(c, x[_]);
    if (b) {
      let _ = b.subTree;
      if (d === _ || Rr(_.type) && (_.ssContent === d || _.ssFallback === d)) {
        const E = b.vnode;
        Se(
          c,
          E,
          E.scopeId,
          E.slotScopeIds,
          b.parent
        );
      }
    }
  }, ve = (c, d, v, x, b, _, E, T, g = 0) => {
    for (let f = g; f < c.length; f++) {
      const M = c[f] = T ? Ue(c[f]) : Re(c[f]);
      N(
        null,
        M,
        d,
        v,
        x,
        b,
        _,
        E,
        T
      );
    }
  }, Je = (c, d, v, x, b, _, E) => {
    const T = d.el = c.el;
    let { patchFlag: g, dynamicChildren: f, dirs: M } = d;
    g |= c.patchFlag & 16;
    const w = c.props || Y, p = d.props || Y;
    let y;
    if (v && tt(v, !1), (y = p.onVnodeBeforeUpdate) && Oe(y, v, d, c), M && et(d, c, v, "beforeUpdate"), v && tt(v, !0), (w.innerHTML && p.innerHTML == null || w.textContent && p.textContent == null) && u(T, ""), f ? _e(
      c.dynamicChildren,
      f,
      T,
      v,
      x,
      Ss(d, b),
      _
    ) : E || Ze(
      c,
      d,
      T,
      null,
      v,
      x,
      Ss(d, b),
      _,
      !1
    ), g > 0) {
      if (g & 16)
        Lt(T, w, p, v, b);
      else if (g & 2 && w.class !== p.class && o(T, "class", null, p.class, b), g & 4 && o(T, "style", w.style, p.style, b), g & 8) {
        const R = d.dynamicProps;
        for (let D = 0; D < R.length; D++) {
          const L = R[D], Q = w[L], P = p[L];
          (P !== Q || L === "value") && o(T, L, Q, P, b, v);
        }
      }
      g & 1 && c.children !== d.children && u(T, d.children);
    } else !E && f == null && Lt(T, w, p, v, b);
    ((y = p.onVnodeUpdated) || M) && ge(() => {
      y && Oe(y, v, d, c), M && et(d, c, v, "updated");
    }, x);
  }, _e = (c, d, v, x, b, _, E) => {
    for (let T = 0; T < d.length; T++) {
      const g = c[T], f = d[T], M = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        g.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (g.type === H || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !wt(g, f) || // - In the case of a component, it could contain anything.
        g.shapeFlag & 198) ? m(g.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      N(
        g,
        f,
        M,
        null,
        x,
        b,
        _,
        E,
        !0
      );
    }
  }, Lt = (c, d, v, x, b) => {
    if (d !== v) {
      if (d !== Y)
        for (const _ in d)
          !Ct(_) && !(_ in v) && o(
            c,
            _,
            d[_],
            null,
            b,
            x
          );
      for (const _ in v) {
        if (Ct(_)) continue;
        const E = v[_], T = d[_];
        E !== T && _ !== "value" && o(c, _, T, E, b, x);
      }
      "value" in v && o(c, "value", d.value, v.value, b);
    }
  }, fe = (c, d, v, x, b, _, E, T, g) => {
    const f = d.el = c ? c.el : l(""), M = d.anchor = c ? c.anchor : l("");
    let { patchFlag: w, dynamicChildren: p, slotScopeIds: y } = d;
    y && (T = T ? T.concat(y) : y), c == null ? (n(f, v, x), n(M, v, x), ve(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      v,
      M,
      b,
      _,
      E,
      T,
      g
    )) : w > 0 && w & 64 && p && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (_e(
      c.dynamicChildren,
      p,
      v,
      b,
      _,
      E,
      T
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || b && d === b.subTree) && Ir(
      c,
      d,
      !0
      /* shallow */
    )) : Ze(
      c,
      d,
      v,
      M,
      b,
      _,
      E,
      T,
      g
    );
  }, ye = (c, d, v, x, b, _, E, T, g) => {
    d.slotScopeIds = T, c == null ? d.shapeFlag & 512 ? b.ctx.activate(
      d,
      v,
      x,
      E,
      g
    ) : be(
      d,
      v,
      x,
      b,
      _,
      E,
      g
    ) : Pt(c, d, g);
  }, be = (c, d, v, x, b, _, E) => {
    const T = c.component = xi(
      c,
      x,
      b
    );
    if (Wo(c) && (T.ctx.renderer = Ve), Si(T, !1, E), T.asyncDep) {
      if (b && b.registerDep(T, jt, E), !c.el) {
        const g = T.subTree = Le(ze);
        F(null, g, d, v), c.placeholder = g.el;
      }
    } else
      jt(
        T,
        c,
        d,
        v,
        b,
        _,
        E
      );
  }, Pt = (c, d, v) => {
    const x = d.component = c.component;
    if (di(c, d, v))
      if (x.asyncDep && !x.asyncResolved) {
        Qe(x, d, v);
        return;
      } else
        x.next = d, x.update();
    else
      d.el = c.el, x.vnode = d;
  }, jt = (c, d, v, x, b, _, E) => {
    const T = () => {
      if (c.isMounted) {
        let { next: w, bu: p, u: y, parent: R, vnode: D } = c;
        {
          const ne = Ar(c);
          if (ne) {
            w && (w.el = D.el, Qe(c, w, E)), ne.asyncDep.then(() => {
              c.isUnmounted || T();
            });
            return;
          }
        }
        let L = w, Q;
        tt(c, !1), w ? (w.el = D.el, Qe(c, w, E)) : w = D, p && Ut(p), (Q = w.props && w.props.onVnodeBeforeUpdate) && Oe(Q, R, w, D), tt(c, !0);
        const P = mn(c), se = c.subTree;
        c.subTree = P, N(
          se,
          P,
          // parent may have changed if it's in a teleport
          m(se.el),
          // anchor may have changed if it's in a fragment
          rt(se),
          c,
          b,
          _
        ), w.el = P.el, L === null && hi(c, P.el), y && ge(y, b), (Q = w.props && w.props.onVnodeUpdated) && ge(
          () => Oe(Q, R, w, D),
          b
        );
      } else {
        let w;
        const { el: p, props: y } = d, { bm: R, m: D, parent: L, root: Q, type: P } = c, se = Ot(d);
        tt(c, !1), R && Ut(R), !se && (w = y && y.onVnodeBeforeMount) && Oe(w, L, d), tt(c, !0);
        {
          Q.ce && // @ts-expect-error _def is private
          Q.ce._def.shadowRoot !== !1 && Q.ce._injectChildStyle(P);
          const ne = c.subTree = mn(c);
          N(
            null,
            ne,
            v,
            x,
            c,
            b,
            _
          ), d.el = ne.el;
        }
        if (D && ge(D, b), !se && (w = y && y.onVnodeMounted)) {
          const ne = d;
          ge(
            () => Oe(w, L, ne),
            b
          );
        }
        (d.shapeFlag & 256 || L && Ot(L.vnode) && L.vnode.shapeFlag & 256) && c.a && ge(c.a, b), c.isMounted = !0, d = v = x = null;
      }
    };
    c.scope.on();
    const g = c.effect = new ao(T);
    c.scope.off();
    const f = c.update = g.run.bind(g), M = c.job = g.runIfDirty.bind(g);
    M.i = c, M.id = c.uid, g.scheduler = () => mr(M), tt(c, !0), f();
  }, Qe = (c, d, v) => {
    d.component = c;
    const x = c.vnode.props;
    c.vnode = d, c.next = null, Qo(c, d.props, x, v), si(c, d.children, v), mt(), dn(c), vt();
  }, Ze = (c, d, v, x, b, _, E, T, g = !1) => {
    const f = c && c.children, M = c ? c.shapeFlag : 0, w = d.children, { patchFlag: p, shapeFlag: y } = d;
    if (p > 0) {
      if (p & 128) {
        Vt(
          f,
          w,
          v,
          x,
          b,
          _,
          E,
          T,
          g
        );
        return;
      } else if (p & 256) {
        hs(
          f,
          w,
          v,
          x,
          b,
          _,
          E,
          T,
          g
        );
        return;
      }
    }
    y & 8 ? (M & 16 && Te(f, b, _), w !== f && u(v, w)) : M & 16 ? y & 16 ? Vt(
      f,
      w,
      v,
      x,
      b,
      _,
      E,
      T,
      g
    ) : Te(f, b, _, !0) : (M & 8 && u(v, ""), y & 16 && ve(
      w,
      v,
      x,
      b,
      _,
      E,
      T,
      g
    ));
  }, hs = (c, d, v, x, b, _, E, T, g) => {
    c = c || dt, d = d || dt;
    const f = c.length, M = d.length, w = Math.min(f, M);
    let p;
    for (p = 0; p < w; p++) {
      const y = d[p] = g ? Ue(d[p]) : Re(d[p]);
      N(
        c[p],
        y,
        v,
        null,
        b,
        _,
        E,
        T,
        g
      );
    }
    f > M ? Te(
      c,
      b,
      _,
      !0,
      !1,
      w
    ) : ve(
      d,
      v,
      x,
      b,
      _,
      E,
      T,
      g,
      w
    );
  }, Vt = (c, d, v, x, b, _, E, T, g) => {
    let f = 0;
    const M = d.length;
    let w = c.length - 1, p = M - 1;
    for (; f <= w && f <= p; ) {
      const y = c[f], R = d[f] = g ? Ue(d[f]) : Re(d[f]);
      if (wt(y, R))
        N(
          y,
          R,
          v,
          null,
          b,
          _,
          E,
          T,
          g
        );
      else
        break;
      f++;
    }
    for (; f <= w && f <= p; ) {
      const y = c[w], R = d[p] = g ? Ue(d[p]) : Re(d[p]);
      if (wt(y, R))
        N(
          y,
          R,
          v,
          null,
          b,
          _,
          E,
          T,
          g
        );
      else
        break;
      w--, p--;
    }
    if (f > w) {
      if (f <= p) {
        const y = p + 1, R = y < M ? d[y].el : x;
        for (; f <= p; )
          N(
            null,
            d[f] = g ? Ue(d[f]) : Re(d[f]),
            v,
            R,
            b,
            _,
            E,
            T,
            g
          ), f++;
      }
    } else if (f > p)
      for (; f <= w; )
        Me(c[f], b, _, !0), f++;
    else {
      const y = f, R = f, D = /* @__PURE__ */ new Map();
      for (f = R; f <= p; f++) {
        const ie = d[f] = g ? Ue(d[f]) : Re(d[f]);
        ie.key != null && D.set(ie.key, f);
      }
      let L, Q = 0;
      const P = p - R + 1;
      let se = !1, ne = 0;
      const Z = new Array(P);
      for (f = 0; f < P; f++) Z[f] = 0;
      for (f = y; f <= w; f++) {
        const ie = c[f];
        if (Q >= P) {
          Me(ie, b, _, !0);
          continue;
        }
        let ee;
        if (ie.key != null)
          ee = D.get(ie.key);
        else
          for (L = R; L <= p; L++)
            if (Z[L - R] === 0 && wt(ie, d[L])) {
              ee = L;
              break;
            }
        ee === void 0 ? Me(ie, b, _, !0) : (Z[ee - R] = f + 1, ee >= ne ? ne = ee : se = !0, N(
          ie,
          d[ee],
          v,
          null,
          b,
          _,
          E,
          T,
          g
        ), Q++);
      }
      const Ee = se ? ii(Z) : dt;
      for (L = Ee.length - 1, f = P - 1; f >= 0; f--) {
        const ie = R + f, ee = d[ie], it = d[ie + 1], Be = ie + 1 < M ? (
          // #13559, fallback to el placeholder for unresolved async component
          it.el || it.placeholder
        ) : x;
        Z[f] === 0 ? N(
          null,
          ee,
          v,
          Be,
          b,
          _,
          E,
          T,
          g
        ) : se && (L < 0 || f !== Ee[L] ? Ce(ee, v, Be, 2) : L--);
      }
    }
  }, Ce = (c, d, v, x, b = null) => {
    const { el: _, type: E, transition: T, children: g, shapeFlag: f } = c;
    if (f & 6) {
      Ce(c.component.subTree, d, v, x);
      return;
    }
    if (f & 128) {
      c.suspense.move(d, v, x);
      return;
    }
    if (f & 64) {
      E.move(c, d, v, Ve);
      return;
    }
    if (E === H) {
      n(_, d, v);
      for (let w = 0; w < g.length; w++)
        Ce(g[w], d, v, x);
      n(c.anchor, d, v);
      return;
    }
    if (E === Cs) {
      K(c, d, v);
      return;
    }
    if (x !== 2 && f & 1 && T)
      if (x === 0)
        T.beforeEnter(_), n(_, d, v), ge(() => T.enter(_), b);
      else {
        const { leave: w, delayLeave: p, afterLeave: y } = T, R = () => {
          c.ctx.isUnmounted ? r(_) : n(_, d, v);
        }, D = () => {
          _._isLeaving && _[Ko](
            !0
            /* cancelled */
          ), w(_, () => {
            R(), y && y();
          });
        };
        p ? p(_, R, D) : D();
      }
    else
      n(_, d, v);
  }, Me = (c, d, v, x = !1, b = !1) => {
    const {
      type: _,
      props: E,
      ref: T,
      children: g,
      dynamicChildren: f,
      shapeFlag: M,
      patchFlag: w,
      dirs: p,
      cacheIndex: y
    } = c;
    if (w === -2 && (b = !1), T != null && (mt(), Et(T, null, v, c, !0), vt()), y != null && (d.renderCache[y] = void 0), M & 256) {
      d.ctx.deactivate(c);
      return;
    }
    const R = M & 1 && p, D = !Ot(c);
    let L;
    if (D && (L = E && E.onVnodeBeforeUnmount) && Oe(L, d, c), M & 6)
      gs(c.component, v, x);
    else {
      if (M & 128) {
        c.suspense.unmount(v, x);
        return;
      }
      R && et(c, null, d, "beforeUnmount"), M & 64 ? c.type.remove(
        c,
        d,
        v,
        Ve,
        x
      ) : f && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !f.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== H || w > 0 && w & 64) ? Te(
        f,
        d,
        v,
        !1,
        !0
      ) : (_ === H && w & 384 || !b && M & 16) && Te(g, d, v), x && Ht(c);
    }
    (D && (L = E && E.onVnodeUnmounted) || R) && ge(() => {
      L && Oe(L, d, c), R && et(c, null, d, "unmounted");
    }, v);
  }, Ht = (c) => {
    const { type: d, el: v, anchor: x, transition: b } = c;
    if (d === H) {
      ps(v, x);
      return;
    }
    if (d === Cs) {
      j(c);
      return;
    }
    const _ = () => {
      r(v), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (c.shapeFlag & 1 && b && !b.persisted) {
      const { leave: E, delayLeave: T } = b, g = () => E(v, _);
      T ? T(c.el, _, g) : g();
    } else
      _();
  }, ps = (c, d) => {
    let v;
    for (; c !== d; )
      v = C(c), r(c), c = v;
    r(d);
  }, gs = (c, d, v) => {
    const { bum: x, scope: b, job: _, subTree: E, um: T, m: g, a: f } = c;
    gn(g), gn(f), x && Ut(x), b.stop(), _ && (_.flags |= 8, Me(E, c, d, v)), T && ge(T, d), ge(() => {
      c.isUnmounted = !0;
    }, d);
  }, Te = (c, d, v, x = !1, b = !1, _ = 0) => {
    for (let E = _; E < c.length; E++)
      Me(c[E], d, v, x, b);
  }, rt = (c) => {
    if (c.shapeFlag & 6)
      return rt(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = C(c.anchor || c.el), v = d && d[Ho];
    return v ? C(v) : d;
  };
  let ot = !1;
  const yt = (c, d, v) => {
    c == null ? d._vnode && Me(d._vnode, null, null, !0) : N(
      d._vnode || null,
      c,
      d,
      null,
      null,
      null,
      v
    ), d._vnode = c, ot || (ot = !0, dn(), _r(), ot = !1);
  }, Ve = {
    p: N,
    um: Me,
    m: Ce,
    r: Ht,
    mt: be,
    mc: ve,
    pc: Ze,
    pbc: _e,
    n: rt,
    o: e
  };
  return {
    render: yt,
    hydrate: void 0,
    createApp: Yo(yt)
  };
}
function Ss({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function tt({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function oi(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ir(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (V(n) && V(r))
    for (let o = 0; o < n.length; o++) {
      const i = n[o];
      let l = r[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[o] = Ue(r[o]), l.el = i.el), !s && l.patchFlag !== -2 && Ir(i, l)), l.type === us && // avoid cached text nodes retaining detached dom nodes
      l.patchFlag !== -1 && (l.el = i.el), l.type === ze && !l.el && (l.el = i.el);
    }
}
function ii(e) {
  const t = e.slice(), s = [0];
  let n, r, o, i, l;
  const a = e.length;
  for (n = 0; n < a; n++) {
    const h = e[n];
    if (h !== 0) {
      if (r = s[s.length - 1], e[r] < h) {
        t[n] = r, s.push(n);
        continue;
      }
      for (o = 0, i = s.length - 1; o < i; )
        l = o + i >> 1, e[s[l]] < h ? o = l + 1 : i = l;
      h < e[s[o]] && (o > 0 && (t[n] = s[o - 1]), s[o] = n);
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
function gn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const li = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${We(t)}Modifiers`] || e[`${Ye(t)}Modifiers`];
function ci(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Y;
  let r = s;
  const o = t.startsWith("update:"), i = o && li(n, t.slice(7));
  i && (i.trim && (r = s.map((u) => oe(u) ? u.trim() : u)), i.number && (r = s.map(Xs)));
  let l, a = n[l = ms(t)] || // also try camelCase event handler (#2249)
  n[l = ms(We(t))];
  !a && o && (a = n[l = ms(Ye(t))]), a && nt(
    a,
    e,
    6,
    r
  );
  const h = n[l + "Once"];
  if (h) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, nt(
      h,
      e,
      6,
      r
    );
  }
}
function ai(e, t, s = !1) {
  const n = t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const o = e.emits;
  let i = {};
  return o ? (V(o) ? o.forEach((l) => i[l] = null) : je(i, o), te(e) && n.set(e, i), i) : (te(e) && n.set(e, null), null);
}
function as(e, t) {
  return !e || !ns(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), q(e, t[0].toLowerCase() + t.slice(1)) || q(e, Ye(t)) || q(e, t));
}
function mn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [o],
    slots: i,
    attrs: l,
    emit: a,
    render: h,
    renderCache: u,
    props: m,
    data: C,
    setupState: O,
    ctx: I,
    inheritAttrs: N
  } = e, U = Jt(e);
  let F, X;
  try {
    if (s.shapeFlag & 4) {
      const j = r || n, ce = j;
      F = Re(
        h.call(
          ce,
          j,
          u,
          m,
          O,
          C,
          I
        )
      ), X = l;
    } else {
      const j = t;
      F = Re(
        j.length > 1 ? j(
          m,
          { attrs: l, slots: i, emit: a }
        ) : j(
          m,
          null
        )
      ), X = t.props ? l : ui(l);
    }
  } catch (j) {
    At.length = 0, cs(j, e, 1), F = Le(ze);
  }
  let K = F;
  if (X && N !== !1) {
    const j = Object.keys(X), { shapeFlag: ce } = K;
    j.length && ce & 7 && (o && j.some(Us) && (X = fi(
      X,
      o
    )), K = _t(K, X, !1, !0));
  }
  return s.dirs && (K = _t(K, null, !1, !0), K.dirs = K.dirs ? K.dirs.concat(s.dirs) : s.dirs), s.transition && nn(K, s.transition), F = K, Jt(U), F;
}
const ui = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || ns(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, fi = (e, t) => {
  const s = {};
  for (const n in e)
    (!Us(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function di(e, t, s) {
  const { props: n, children: r, component: o } = e, { props: i, children: l, patchFlag: a } = t, h = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return n ? vn(n, i, h) : !!i;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let m = 0; m < u.length; m++) {
        const C = u[m];
        if (i[C] !== n[C] && !as(h, C))
          return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable) ? !0 : n === i ? !1 : n ? i ? vn(n, i, h) : !0 : !!i;
  return !1;
}
function vn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const o = n[r];
    if (t[o] !== e[o] && !as(s, o))
      return !0;
  }
  return !1;
}
function hi({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const Rr = (e) => e.__isSuspense;
function pi(e, t) {
  t && t.pendingBranch ? V(e) ? t.effects.push(...e) : t.effects.push(e) : jo(e);
}
const H = Symbol.for("v-fgt"), us = Symbol.for("v-txt"), ze = Symbol.for("v-cmt"), Cs = Symbol.for("v-stc"), At = [];
let he = null;
function A(e = !1) {
  At.push(he = e ? null : []);
}
function gi() {
  At.pop(), he = At[At.length - 1] || null;
}
let Ft = 1;
function _n(e, t = !1) {
  Ft += e, e < 0 && he && t && (he.hasOnce = !0);
}
function kr(e) {
  return e.dynamicChildren = Ft > 0 ? he || dt : null, gi(), Ft > 0 && he && he.push(e), e;
}
function k(e, t, s, n, r, o) {
  return kr(
    S(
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
function mi(e, t, s, n, r) {
  return kr(
    Le(
      e,
      t,
      s,
      n,
      r,
      !0
    )
  );
}
function $r(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Fr = ({ key: e }) => e ?? null, Wt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? oe(e) || pe(e) || G(e) ? { i: we, r: e, k: t, f: !!s } : e : null);
function S(e, t = null, s = null, n = 0, r = null, o = e === H ? 0 : 1, i = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Fr(t),
    ref: t && Wt(t),
    scopeId: br,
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
    ctx: we
  };
  return l ? (ln(a, s), o & 128 && e.normalize(a)) : s && (a.shapeFlag |= oe(s) ? 8 : 16), Ft > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  he && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && he.push(a), a;
}
const Le = vi;
function vi(e, t = null, s = null, n = 0, r = null, o = !1) {
  if ((!e || e === Xo) && (e = ze), $r(e)) {
    const l = _t(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && ln(l, s), Ft > 0 && !o && he && (l.shapeFlag & 6 ? he[he.indexOf(e)] = l : he.push(l)), l.patchFlag = -2, l;
  }
  if (Ei(e) && (e = e.__vccOpts), t) {
    t = _i(t);
    let { class: l, style: a } = t;
    l && !oe(l) && (t.class = Fe(l)), te(a) && (sn(a) && !V(a) && (a = je({}, a)), t.style = zs(a));
  }
  const i = oe(e) ? 1 : Rr(e) ? 128 : Bo(e) ? 64 : te(e) ? 4 : G(e) ? 2 : 0;
  return S(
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
  return e ? sn(e) || Cr(e) ? je({}, e) : e : null;
}
function _t(e, t, s = !1, n = !1) {
  const { props: r, ref: o, patchFlag: i, children: l, transition: a } = e, h = t ? yi(r || {}, t) : r, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && Fr(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && o ? V(o) ? o.concat(Wt(t)) : [o, Wt(t)] : Wt(t)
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
    patchFlag: t && e.type !== H ? i === -1 ? 16 : i | 16 : i,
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
    ssContent: e.ssContent && _t(e.ssContent),
    ssFallback: e.ssFallback && _t(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && n && nn(
    u,
    a.clone(u)
  ), u;
}
function Ie(e = " ", t = 0) {
  return Le(us, null, e, t);
}
function J(e = "", t = !1) {
  return t ? (A(), mi(ze, null, e)) : Le(ze, null, e);
}
function Re(e) {
  return e == null || typeof e == "boolean" ? Le(ze) : V(e) ? Le(
    H,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : $r(e) ? Ue(e) : Le(us, null, String(e));
}
function Ue(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : _t(e);
}
function ln(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (V(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), ln(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !Cr(t) ? t._ctx = we : r === 3 && we && (we.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else G(t) ? (t = { default: t, _ctx: we }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [Ie(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function yi(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Fe([t.class, n.class]));
      else if (r === "style")
        t.style = zs([t.style, n.style]);
      else if (ns(r)) {
        const o = t[r], i = n[r];
        i && o !== i && !(V(o) && o.includes(i)) && (t[r] = o ? [].concat(o, i) : i);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function Oe(e, t, s, n = null) {
  nt(e, t, 7, [
    s,
    n
  ]);
}
const bi = wr();
let wi = 0;
function xi(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || bi, o = {
    uid: wi++,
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
    scope: new co(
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
    propsOptions: Zo(n, r),
    emitsOptions: ai(n, r),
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = ci.bind(null, o), e.ce && e.ce(o), o;
}
let Zt = null, es, Ds;
{
  const e = is(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (o) => {
      r.length > 1 ? r.forEach((i) => i(o)) : r[0](o);
    };
  };
  es = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => Zt = s
  ), Ds = t(
    "__VUE_SSR_SETTERS__",
    (s) => Lr = s
  );
}
const Nr = (e) => {
  const t = Zt;
  return es(e), e.scope.on(), () => {
    e.scope.off(), es(t);
  };
}, yn = () => {
  Zt && Zt.scope.off(), es(null);
};
function Dr(e) {
  return e.vnode.shapeFlag & 4;
}
let Lr = !1;
function Si(e, t = !1, s = !1) {
  t && Ds(t);
  const { props: n, children: r } = e.vnode, o = Dr(e);
  Jo(e, n, o, t), ti(e, r, s || t);
  const i = o ? Ci(e, t) : void 0;
  return t && Ds(!1), i;
}
function Ci(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, zo);
  const { setup: n } = s;
  if (n) {
    mt();
    const r = e.setupContext = n.length > 1 ? Ti(e) : null, o = Nr(e), i = Dt(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), l = Wn(i);
    if (vt(), o(), (l || e.sp) && !Ot(e) && Uo(e), l) {
      if (i.then(yn, yn), t)
        return i.then((a) => {
          bn(e, a);
        }).catch((a) => {
          cs(a, e, 0);
        });
      e.asyncDep = i;
    } else
      bn(e, i);
  } else
    Pr(e);
}
function bn(e, t, s) {
  G(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : te(t) && (e.setupState = pr(t)), Pr(e);
}
function Pr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || qs);
}
const Mi = {
  get(e, t) {
    return ae(e, "get", ""), e[t];
  }
};
function Ti(e) {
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
function fs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(pr(Ao(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in It)
        return It[s](e);
    },
    has(t, s) {
      return s in t || s in It;
    }
  })) : e.proxy;
}
function Ei(e) {
  return G(e) && "__vccOpts" in e;
}
const Ke = (e, t) => Do(e, t, Lr), Oi = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ls;
const wn = typeof window < "u" && window.trustedTypes;
if (wn)
  try {
    Ls = /* @__PURE__ */ wn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const jr = Ls ? (e) => Ls.createHTML(e) : (e) => e, Ii = "http://www.w3.org/2000/svg", Ai = "http://www.w3.org/1998/Math/MathML", $e = typeof document < "u" ? document : null, xn = $e && /* @__PURE__ */ $e.createElement("template"), Ri = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? $e.createElementNS(Ii, e) : t === "mathml" ? $e.createElementNS(Ai, e) : s ? $e.createElement(e, { is: s }) : $e.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => $e.createTextNode(e),
  createComment: (e) => $e.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => $e.querySelector(e),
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
      xn.innerHTML = jr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const l = xn.content;
      if (n === "svg" || n === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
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
}, ki = Symbol("_vtc");
function $i(e, t, s) {
  const n = e[ki];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const ts = Symbol("_vod"), Vr = Symbol("_vsh"), Fi = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[ts] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : xt(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: n }) {
    !t != !s && (n ? t ? (n.beforeEnter(e), xt(e, !0), n.enter(e)) : n.leave(e, () => {
      xt(e, !1);
    }) : xt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    xt(e, t);
  }
};
function xt(e, t) {
  e.style.display = t ? e[ts] : "none", e[Vr] = !t;
}
const Ni = Symbol(""), Di = /(?:^|;)\s*display\s*:/;
function Li(e, t, s) {
  const n = e.style, r = oe(s);
  let o = !1;
  if (s && !r) {
    if (t)
      if (oe(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          s[l] == null && Xt(n, l, "");
        }
      else
        for (const i in t)
          s[i] == null && Xt(n, i, "");
    for (const i in s)
      i === "display" && (o = !0), Xt(n, i, s[i]);
  } else if (r) {
    if (t !== s) {
      const i = n[Ni];
      i && (s += ";" + i), n.cssText = s, o = Di.test(s);
    }
  } else t && e.removeAttribute("style");
  ts in e && (e[ts] = o ? n.display : "", e[Vr] && (n.display = "none"));
}
const Sn = /\s*!important$/;
function Xt(e, t, s) {
  if (V(s))
    s.forEach((n) => Xt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = Pi(e, t);
    Sn.test(s) ? e.setProperty(
      Ye(n),
      s.replace(Sn, ""),
      "important"
    ) : e[n] = s;
  }
}
const Cn = ["Webkit", "Moz", "ms"], Ms = {};
function Pi(e, t) {
  const s = Ms[t];
  if (s)
    return s;
  let n = We(t);
  if (n !== "filter" && n in e)
    return Ms[t] = n;
  n = Gn(n);
  for (let r = 0; r < Cn.length; r++) {
    const o = Cn[r] + n;
    if (o in e)
      return Ms[t] = o;
  }
  return t;
}
const Mn = "http://www.w3.org/1999/xlink";
function Tn(e, t, s, n, r, o = lo(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Mn, t.slice(6, t.length)) : e.setAttributeNS(Mn, t, s) : s == null || o && !Jn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : Ge(s) ? String(s) : s
  );
}
function En(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? jr(s) : s);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const l = o === "OPTION" ? e.getAttribute("value") || "" : e.value, a = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (l !== a || !("_value" in e)) && (e.value = a), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let i = !1;
  if (s === "" || s == null) {
    const l = typeof e[t];
    l === "boolean" ? s = Jn(s) : s == null && l === "string" ? (s = "", i = !0) : l === "number" && (s = 0, i = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  i && e.removeAttribute(r || t);
}
function ft(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function ji(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const On = Symbol("_vei");
function Vi(e, t, s, n, r = null) {
  const o = e[On] || (e[On] = {}), i = o[t];
  if (n && i)
    i.value = n;
  else {
    const [l, a] = Hi(t);
    if (n) {
      const h = o[t] = qi(
        n,
        r
      );
      ft(e, l, h, a);
    } else i && (ji(e, l, i, a), o[t] = void 0);
  }
}
const In = /(?:Once|Passive|Capture)$/;
function Hi(e) {
  let t;
  if (In.test(e)) {
    t = {};
    let n;
    for (; n = e.match(In); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ye(e.slice(2)), t];
}
let Ts = 0;
const Bi = /* @__PURE__ */ Promise.resolve(), Ki = () => Ts || (Bi.then(() => Ts = 0), Ts = Date.now());
function qi(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    nt(
      Ui(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = Ki(), s;
}
function Ui(e, t) {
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
const An = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Wi = (e, t, s, n, r, o) => {
  const i = r === "svg";
  t === "class" ? $i(e, n, i) : t === "style" ? Li(e, s, n) : ns(t) ? Us(t) || Vi(e, t, s, n, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Xi(e, t, n, i)) ? (En(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Tn(e, t, n, i, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !oe(n)) ? En(e, We(t), n, o, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Tn(e, t, n, i));
};
function Xi(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && An(t) && G(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return An(t) && oe(s) ? !1 : t in e;
}
const Rn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return V(t) ? (s) => Ut(t, s) : t;
};
function zi(e) {
  e.target.composing = !0;
}
function kn(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Es = Symbol("_assign");
function $n(e, t, s) {
  return t && (e = e.trim()), s && (e = Xs(e)), e;
}
const Fn = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, r) {
    e[Es] = Rn(r);
    const o = n || r.props && r.props.type === "number";
    ft(e, t ? "change" : "input", (i) => {
      i.target.composing || e[Es]($n(e.value, s, o));
    }), (s || o) && ft(e, "change", () => {
      e.value = $n(e.value, s, o);
    }), t || (ft(e, "compositionstart", zi), ft(e, "compositionend", kn), ft(e, "change", kn));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: r, number: o } }, i) {
    if (e[Es] = Rn(i), e.composing) return;
    const l = (o || e.type === "number") && !/^0\d/.test(e.value) ? Xs(e.value) : e.value, a = t ?? "";
    l !== a && (document.activeElement === e && e.type !== "range" && (n && t === s || r && e.value.trim() === a) || (e.value = a));
  }
}, Gi = ["ctrl", "shift", "alt", "meta"], Yi = {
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
  exact: (e, t) => Gi.some((s) => e[`${s}Key`] && !t.includes(s))
}, ct = (e, t) => {
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = (r, ...o) => {
    for (let i = 0; i < t.length; i++) {
      const l = Yi[t[i]];
      if (l && l(r, t)) return;
    }
    return e(r, ...o);
  });
}, Ji = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Nn = (e, t) => {
  const s = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return s[n] || (s[n] = (r) => {
    if (!("key" in r))
      return;
    const o = Ye(r.key);
    if (t.some(
      (i) => i === o || Ji[i] === o
    ))
      return e(r);
  });
}, Qi = /* @__PURE__ */ je({ patchProp: Wi }, Ri);
let Dn;
function Zi() {
  return Dn || (Dn = ni(Qi));
}
const el = (...e) => {
  const t = Zi().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = sl(n);
    if (!r) return;
    const o = t._component;
    !G(o) && !o.render && !o.template && (o.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const i = s(r, !1, tl(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), i;
  }, t;
};
function tl(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function sl(e) {
  return oe(e) ? document.querySelector(e) : e;
}
const nl = 4e3, Ps = /* @__PURE__ */ new Map(), ss = /* @__PURE__ */ new Map();
let Nt = null;
function js(e) {
  Nt !== e && ss.clear(), Nt = e;
}
function Vs() {
  Ps.clear(), ss.clear();
}
const ds = [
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
], Hr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, Br = /* @__PURE__ */ new Set([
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
function De(e, t) {
  let s = e.indexOf(t);
  for (; s !== -1; ) {
    const n = e.slice(Math.max(0, s - 8), s);
    if (!Hr.test(n)) return !0;
    s = e.indexOf(t, s + t.length);
  }
  return !1;
}
function rl(e, t) {
  if (!t) return 0;
  let s = 0, n = e.indexOf(t);
  for (; n !== -1; ) {
    const r = e.slice(Math.max(0, n - 8), n);
    Hr.test(r) || s++, n = e.indexOf(t, n + t.length);
  }
  return s;
}
function cn(e) {
  const t = [...new Set(e.map((n) => n.toLowerCase().trim()).filter(Boolean))], s = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = /* @__PURE__ */ new Set();
    for (const o of ds)
      if (o.some((i) => n.includes(i) || i.includes(n)))
        for (const i of o) i !== n && r.add(i);
    if (/^[\u4e00-\u9fff]{3,}$/.test(n))
      for (let o = 0; o < n.length - 1; o++) {
        const i = n.slice(o, o + 2);
        Br.has(i) || r.add(i);
      }
    s.set(n, [...r]);
  }
  return { exact: t, expanded: s };
}
const zt = ds.length, Hs = 68, ol = zt + Hs;
function Ln(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Kr(e) {
  let t = 0;
  for (let s = 0; s < e.length; s++) t += e[s] * e[s];
  if (t = Math.sqrt(t), t > 0) {
    const s = new Float32Array(e.length);
    for (let n = 0; n < e.length; n++) s[n] = e[n] / t;
    return s;
  }
  return e;
}
function qr(e, t, s) {
  if (e.size >= nl) {
    const n = e.keys().next().value;
    n !== void 0 && e.delete(n);
  }
  e.set(t, s);
}
function Bs(e) {
  const t = e.toLowerCase(), s = Ps.get(t);
  if (s) return s;
  const n = new Float32Array(ol);
  for (let l = 0; l < zt; l++) {
    const a = ds[l];
    let h = 0;
    for (const u of a)
      De(t, u) && (h += 1);
    h > 0 && (n[l] = 1.6 * (1 + Math.log1p(h)));
  }
  const r = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let l = 0; l < r.length - 1; l++) {
    const a = r.slice(l, l + 2);
    if (Br.has(a)) continue;
    const h = Ln(a), u = zt + h % Hs, m = h & 1 ? -1 : 1;
    n[u] += m * 0.7;
  }
  const o = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const l of o) {
    const a = Ln(l), h = zt + a % Hs, u = a & 1 ? -1 : 1;
    n[h] += u * 0.9;
  }
  const i = Kr(n);
  return qr(Ps, t, i), i;
}
async function Pn(e) {
  const t = ss.get(e);
  if (t) return t;
  if (!Nt) return Bs(e);
  const s = await Nt.embed(e), n = Kr(s instanceof Float32Array ? s : new Float32Array(s));
  return qr(ss, e, n), n;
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
function il(e, t, s, n) {
  return e.flatMap(({ memory: r, original: o, image: i, generated: l }) => {
    const a = t.reduce((h, u) => {
      if (o.includes(u)) return h + 4;
      if (i.includes(u)) return h + 2;
      if (l.includes(u)) return h + 1;
      if (n === "synonym") {
        const m = s.get(u) ?? [];
        if (m.some((C) => De(o, C))) return h + 2.5;
        if (m.some((C) => De(i, C))) return h + 1.2;
        if (m.some((C) => De(l, C))) return h + 0.5;
      }
      return h;
    }, 0);
    return a > 0 ? [{ memory: r, score: a, bm25Score: a, semanticScore: 0 }] : [];
  }).sort((r, o) => o.score - r.score || o.memory.date.localeCompare(r.memory.date));
}
function Xr(e, t, s) {
  const n = e.length, r = e.reduce((a, h) => a + h.len, 0) / n, o = 1.5, i = 0.75, l = /* @__PURE__ */ new Map();
  for (const a of t) {
    let h = 0;
    const u = s.get(a) ?? [];
    for (const m of e)
      (m.original.includes(a) || m.image.includes(a) || m.generated.includes(a) || u.some((C) => De(m.original, C) || De(m.image, C))) && h++;
    l.set(a, h);
  }
  return e.map((a) => {
    let h = 0;
    const u = 1 - i + i * (a.len / r);
    for (const m of t) {
      const C = l.get(m) ?? 0, O = Math.log(1 + (n - C + 0.5) / (C + 0.5)), I = a.original.includes(m) ? Math.max(1, rl(a.original, m)) : 0, N = a.image.includes(m) ? 1 : 0, U = a.generated.includes(m) ? 1 : 0;
      let F = I * 4 + N * 1.8 + U * 0.8;
      if (I === 0) {
        const X = s.get(m) ?? [];
        let K = 0, j = 0, ce = 0;
        for (const me of X)
          De(a.original, me) ? K++ : De(a.image, me) ? j++ : De(a.generated, me) && ce++;
        F += Math.min(2, K) * 2.4 + Math.min(1, j) * 1.1 + Math.min(1, ce) * 0.4;
      }
      F > 0 && (h += O * (F * (o + 1) / (F + o * u)));
    }
    return h;
  });
}
function zr(e, t, s, n) {
  const r = e.filter(
    (u) => u.bm25Score > 0 || u.semanticScore >= t
  );
  if (!r.length) return [];
  const o = 60, i = [...r].sort((u, m) => m.bm25Score - u.bm25Score || m.semanticScore - u.semanticScore), l = [...r].sort((u, m) => m.semanticScore - u.semanticScore || m.bm25Score - u.bm25Score), a = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return i.forEach((u, m) => a.set(u.memory.id, m + 1)), l.forEach((u, m) => h.set(u.memory.id, m + 1)), r.map((u) => {
    const m = a.get(u.memory.id) ?? r.length, C = h.get(u.memory.id) ?? r.length, O = u.bm25Score > 0 ? s / (o + m) : 0, I = u.semanticScore > 0.08 ? n / (o + C) : 0, N = O + I + u.bm25Score * 5e-4 + Math.max(0, u.semanticScore) * 1e-3;
    return {
      memory: u.memory,
      score: N,
      bm25Score: u.bm25Score,
      semanticScore: u.semanticScore
    };
  }).sort((u, m) => m.score - u.score || m.memory.date.localeCompare(u.memory.date));
}
function ll(e, t, s = "hybrid") {
  const { exact: n, expanded: r } = cn(t);
  if (!n.length || !e.length) return [];
  const o = Wr(e);
  if (s === "keyword" || s === "synonym")
    return il(o, n, r, s);
  const i = Xr(o, n, r), l = Bs(n.join(" ")), a = o.map((h, u) => {
    const m = h.original || h.image || h.generated, C = Ur(l, Bs(m));
    return { memory: h.memory, bm25Score: i[u], semanticScore: C };
  });
  return zr(a, 0.22, 0.68, 0.32);
}
async function cl(e, t, s = "hybrid") {
  if (!Nt || s !== "hybrid")
    return ll(e, t, s);
  const { exact: n, expanded: r } = cn(t);
  if (!n.length || !e.length) return [];
  const o = Wr(e), i = Xr(o, n, r), l = await Pn(n.join(" ")), a = await Promise.all(
    o.map((u) => Pn(u.original || u.image || u.generated))
  ), h = o.map((u, m) => ({
    memory: u.memory,
    bm25Score: i[m],
    semanticScore: Ur(l, a[m])
  }));
  return zr(h, 0.25, 0.5, 0.5);
}
const jn = /* @__PURE__ */ new WeakMap();
function al(e) {
  const t = jn.get(e);
  if (t) return t;
  const s = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = [];
    for (const o of n.sources)
      if (!(o.origin !== "user" || !/^user_(?:note|supplement|turn_\d+)(?:_part_\d+)?$/.test(o.field)))
        for (const i of o.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
          const l = i.index ?? 0, a = l + i[0].length;
          i[0].trim() && r.push({ source: o, start: l, end: a, folded: i[0].toLowerCase() });
        }
    s.set(n.id, r);
  }
  return jn.set(e, s), s;
}
function ul(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (s.length < 2) continue;
    const n = ds.find((i) => i.includes(s)), r = (n == null ? void 0 : n[0]) ?? s, o = t.get(r) ?? { exact: [], aliases: n ?? [] };
    o.exact.push(s), t.set(r, o);
  }
  return [...t.values()].sort((s, n) => n.exact[0].length - s.exact[0].length);
}
function Vn(e, t, s) {
  for (const n of t)
    for (let r = e.indexOf(n); r !== -1; r = e.indexOf(n, r + 1)) {
      const o = r + n.length;
      if (!s.some((i) => r < i.end && i.start < o))
        return s.push({ start: r, end: o }), !0;
    }
  return !1;
}
function Hn(e, t) {
  const s = [];
  let n = 0;
  for (const r of t)
    Vn(e.folded, r.exact, s) ? n++ : Vn(e.folded, r.aliases, s);
  return s.length >= 2 ? s.length * (t.length + 1) + n : 0;
}
function fl(e, t, s, n, r) {
  if (r <= 3) return null;
  const o = ul(n);
  if (o.length < 2) return null;
  const i = Math.min(6, r, s.length + 1) - 1, l = new Set(s.slice(0, i + 1).map((C) => C.id)), a = al(e), h = s[i];
  let u = 0;
  if (h)
    for (const C of a.get(h.id) ?? [])
      u = Math.max(u, Hn(C, o));
  let m = null;
  for (const C of t)
    if (!l.has(C.id))
      for (const O of a.get(C.id) ?? []) {
        const I = Hn(O, o);
        I > u && (u = I, m = { memory: C, fragment: O });
      }
  return m ? {
    slot: i,
    memory: m.memory,
    excerpt: m.fragment.source.text.slice(m.fragment.start, m.fragment.end).trim().slice(0, 500)
  } : null;
}
function Gr(e) {
  var o, i, l, a, h, u, m, C, O;
  const t = [], s = (I, N, U) => {
    if (typeof N == "string" && N.trim())
      for (let F = 0; F < N.length; F += 8e3) t.push({ field: N.length > 8e3 ? `${I}_part_${F / 8e3}` : I, text: N.slice(F, F + 8e3), origin: U });
  };
  s("user_note", e.note, "user"), s("user_supplement", e.extra, "user");
  for (const [I, N] of (e.chat ?? []).slice(0, 100).entries()) N.role === "me" && s(`user_turn_${I}`, N.text, "user");
  s("user_mood", (o = e.mood) == null ? void 0 : o.label, "user");
  const n = new Date(e.ts ?? ""), r = Number.isNaN(n.getTime()) ? "日期未知" : `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  return r !== "日期未知" && s("record_date", r, "metadata"), s("image_scene", (i = e.facts) == null ? void 0 : i.scene, "image_model"), s("image_light", (l = e.facts) == null ? void 0 : l.light, "image_model"), s("image_subjects", (h = (a = e.facts) == null ? void 0 : a.subjects) == null ? void 0 : h.join("、"), "image_model"), s("image_text", (m = (u = e.facts) == null ? void 0 : u.text_spans) == null ? void 0 : m.join(`
`), "image_model"), { id: e.id, date: r, title: (e.note || ((O = (C = e.chat) == null ? void 0 : C.find((I) => I.role === "me")) == null ? void 0 : O.text) || "一条记录").slice(0, 80), sources: t, generated: String(e.final || e.draft || "").slice(0, 2e3) };
}
function dl(e, t, s, n, r, o) {
  const { exact: i, expanded: l } = cn(n.terms), a = Math.min(12, Math.max(1, n.limit)), h = o && r === "hybrid" ? fl(e, t, s, i, a) : null;
  let u = s.slice(0, a);
  h && (u = s.filter((O) => O.id !== h.memory.id), u.splice(h.slot, 0, h.memory), u = u.slice(0, Math.min(a, Math.max(s.length, h.slot + 1))));
  const m = [...i, ...[...l.values()].flat()], C = (O) => {
    const I = O.sources.filter((K) => K.origin === "user").map((K) => K.text).join(`
`);
    if (I.length <= 500) return I;
    const N = I.toLowerCase();
    let U = -1;
    for (const K of m) {
      const j = N.indexOf(K);
      j !== -1 && (U === -1 || j < U) && (U = j);
    }
    if (U <= 200) return I.slice(0, 500);
    const F = Math.max(0, U - 160), X = Math.min(I.length, F + 496);
    return `${F > 0 ? "…" : ""}${I.slice(F, X)}${X < I.length ? "…" : ""}`;
  };
  return {
    matches: u.map((O) => ({
      id: O.id,
      title: O.title,
      date: O.date,
      excerpt: O.id === (h == null ? void 0 : h.memory.id) ? h.excerpt : C(O)
    })),
    total: s.length + (h && !s.some((O) => O.id === h.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function hl(e, t, s = "hybrid", n = !1) {
  const r = e.filter(
    (i) => !(t.from && i.date < t.from) && !(t.to && i.date > t.to)
  ), o = (await cl(r, t.terms, s)).map(({ memory: i }) => i);
  return dl(e, r, o, t, s, n);
}
const pl = { list: async () => {
  var e, t;
  return await ((e = window.LuminaRecords) == null ? void 0 : e.ready), (((t = window.LuminaRecords) == null ? void 0 : t.list()) ?? []).map(Gr);
} };
function gl() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" }
  ].map(Gr);
}
const Os = "Xenova/bge-small-zh-v1.5", Bn = "/vendor/transformers/transformers.min.js", ml = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
let qt = null;
async function Yr(e) {
  if (typeof window > "u" || typeof fetch != "function") return !1;
  try {
    return (await fetch(e, { method: "HEAD" })).ok;
  } catch {
    return !1;
  }
}
async function vl() {
  const e = globalThis.__LUMINA_TRANSFORMERS_LOADER__;
  if (typeof e == "function")
    return { mod: await e(), localVendor: !1 };
  const t = await Yr(Bn);
  return { mod: await import(t ? Bn : ml), localVendor: t };
}
async function _l(e) {
  var a;
  if (qt)
    return js(qt), Vs(), e == null || e(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）"), qt;
  e == null || e(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod: t, localVendor: s } = await vl(), n = t.env, r = t.pipeline;
  if (typeof r != "function")
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  const o = await Yr(`/models/${Os}/config.json`);
  if (n) {
    if (s && n.backends && typeof n.backends == "object") {
      const h = n.backends;
      (a = h.onnx) != null && a.wasm && (h.onnx.wasm.wasmPaths = "/vendor/transformers/");
    }
    o ? (n.allowLocalModels = !0, n.localModelPath = "/models/", n.allowRemoteModels = !1) : (n.allowLocalModels = !1, n.allowRemoteModels = !0, n.remoteHost = "https://hf-mirror.com/");
  }
  const i = await r("feature-extraction", Os, {
    dtype: "q8",
    progress_callback: (h) => {
      if (typeof (h == null ? void 0 : h.progress) == "number") {
        const u = Math.max(8, Math.min(98, Math.round(h.progress)));
        e == null || e(u, `正在加载 ${h.file || Os} (${u}%)`);
      }
    }
  }), l = {
    async embed(h) {
      const u = await i(h, { pooling: "cls", normalize: !0 });
      return Float32Array.from(u.data);
    }
  };
  return qt = l, js(l), Vs(), e == null || e(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）"), l;
}
function yl() {
  js(null), Vs();
}
const bl = {
  class: "er-workspace",
  "aria-label": "证据回忆工作台"
}, wl = { class: "er-intro" }, xl = { class: "er-intro-actions" }, Sl = ["disabled", "aria-pressed"], Cl = ["disabled"], Ml = {
  key: 0,
  class: "er-onnx-note",
  role: "status"
}, Tl = {
  key: 1,
  class: "er-demo",
  role: "note"
}, El = { class: "er-search-row" }, Ol = ["disabled"], Il = ["disabled"], Al = {
  class: "er-quick-clues",
  "aria-label": "快捷示例线索"
}, Rl = ["disabled", "onClick"], kl = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, $l = {
  key: 2,
  class: "er-thinking",
  "aria-label": "AI 思考与核验状态"
}, Fl = { class: "er-thinking-head" }, Nl = { class: "er-thinking-time" }, Dl = { class: "er-thinking-steps" }, Ll = { class: "er-step-body" }, Pl = {
  key: 3,
  class: "er-error",
  role: "alert"
}, jl = {
  key: 4,
  class: "er-onnx-suggest",
  role: "status"
}, Vl = {
  key: 5,
  class: "er-verdict"
}, Hl = ["aria-expanded"], Bl = {
  key: 6,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, Kl = {
  key: 0,
  class: "er-compare-pickers"
}, ql = ["for"], Ul = ["id", "value", "onChange"], Wl = ["value", "disabled"], Xl = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, zl = ["aria-pressed", "onClick"], Gl = { class: "er-compare-meta" }, Yl = { class: "er-date" }, Jl = ["data-status"], Ql = ["onClick"], Zl = ["data-status"], ec = ["onClick"], tc = {
  key: 0,
  class: "er-hint"
}, sc = ["aria-label", "onClick"], nc = {
  key: 7,
  class: "er-grid"
}, rc = { class: "er-panel er-clues" }, oc = ["aria-pressed", "onClick"], ic = {
  key: 0,
  class: "er-corrections"
}, lc = { class: "er-panel er-candidates" }, cc = {
  key: 0,
  class: "er-hint"
}, ac = ["aria-pressed", "onClick"], uc = { class: "er-date" }, fc = { class: "er-hint" }, dc = ["data-status"], hc = { class: "er-date" }, pc = ["data-status"], gc = {
  key: 0,
  class: "er-hint"
}, mc = ["onClick"], vc = ["onClick"], _c = { key: 0 }, yc = {
  key: 0,
  class: "er-quote-hl"
}, bc = { key: 0 }, wc = {
  key: 1,
  class: "er-hint"
}, xc = {
  key: 1,
  class: "er-hint"
}, Sc = {
  key: 8,
  class: "er-refine"
}, Cc = { class: "er-options" }, Mc = ["disabled", "onClick"], Tc = { class: "er-search-row" }, Ec = ["disabled"], Oc = ["disabled"], Ic = {
  key: 9,
  class: "er-trace"
}, Ac = {
  key: 10,
  class: "er-hint"
}, Rc = /* @__PURE__ */ qo({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const s = z(""), n = z(""), r = z([]), o = z(""), i = z(!1), l = z("说说你记得的片段，线索记不准也没关系。"), a = z(""), h = z(!1), u = z(null), m = z([]), C = z(""), O = z(""), I = z(null), N = z(null), U = z(null), F = z([]), X = z(null), K = /* @__PURE__ */ new Set(), j = z(!1), ce = z(!1), me = z(0), Se = z(""), ve = z(0), Je = z([]);
    let _e = 0;
    function Lt() {
      Je.value = [
        { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
        { key: "search", label: "2. 端侧本地检索", detail: j.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
        { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
        { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" }
      ];
    }
    function fe(g, f, M) {
      const w = Je.value.find((p) => p.key === g);
      w && (w.state = f, M !== void 0 && (w.detail = M));
    }
    const ye = Ke(() => m.value.find((g) => g.id === C.value)), be = Ke(() => {
      var g;
      return (((g = u.value) == null ? void 0 : g.candidates) ?? []).map((f) => ({ ...f, memory: m.value.find((M) => M.id === f.memoryId) })).filter((f) => f.memory);
    }), Pt = Ke(() => {
      var g;
      return be.value.length >= 2 && !!((g = u.value) != null && g.clues.length);
    }), jt = Ke(() => {
      var g;
      return ((g = I.value) == null ? void 0 : g.map((f) => m.value.find((M) => M.id === f)).filter((f) => !!f)) ?? [];
    }), Qe = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" }, Ze = (g) => ({ user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" })[g] ?? (g.startsWith("user_turn_") ? "用户对话原话" : g), hs = Ke(() => u.value ? u.value.status === "matched" ? "一条记录与当前线索吻合" : u.value.status === "uncertain" ? "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : ""), Vt = Ke(() => {
      var g;
      return (((g = u.value) == null ? void 0 : g.comparisons) ?? []).filter((f) => f.memoryId === C.value && (!O.value || f.clueId === O.value));
    }), Ce = z(null), Me = Ke(() => h.value ? [
      { tag: "精准命中", text: "去年9月和小林在河边看晚霞，全程晴天", switchDemo: !1 },
      { tag: "冲突核验", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !1 },
      { tag: "诚实拒答", text: "上周和小林去海边看日出吃烧烤", switchDemo: !1 }
    ] : [
      { tag: "场景回想", text: "最近一次在窗边发呆是什么时候", switchDemo: !1 },
      { tag: "情绪线索", text: "前阵子有点累的那个晚上写了什么", switchDemo: !1 },
      { tag: "试用冲突演示", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: !0 }
    ]), Ht = Ke(() => !!(u.value && !j.value && !ce.value && !i.value && (be.value.length === 0 || be.value.every((g) => g.supported === 0))));
    function ps(g) {
      i.value || (g.switchDemo && !h.value && T(!0), s.value = g.text, a.value = "", St(() => {
        var f;
        (f = document.getElementById("er-query")) == null || f.focus();
      }));
    }
    function gs(g, f) {
      const M = Ce.value;
      if (!M || M.memoryId !== C.value || M.field !== f || !M.quote)
        return [{ text: g, hit: !1 }];
      const w = g.indexOf(M.quote);
      if (w === -1) return [{ text: g, hit: !1 }];
      const p = [];
      w > 0 && p.push({ text: g.slice(0, w), hit: !1 }), p.push({ text: g.slice(w, w + M.quote.length), hit: !0 });
      const y = w + M.quote.length;
      return y < g.length && p.push({ text: g.slice(y), hit: !1 }), p;
    }
    async function Te(g, f, M) {
      var p, y, R;
      c(g), Ce.value = { memoryId: g, field: f, quote: M }, await St(), U.value && (U.value.open = !0), await St();
      const w = (p = N.value) == null ? void 0 : p.querySelector(".er-quote-hl");
      w && typeof w.scrollIntoView == "function" ? w.scrollIntoView({ behavior: "smooth", block: "center" }) : ((y = N.value) == null || y.focus(), (R = N.value) == null || R.scrollIntoView({ block: "start" }));
    }
    async function rt() {
      i.value || ce.value || (j.value || await ot(), j.value && s.value.trim() && _(!!r.value.length));
    }
    async function ot() {
      if (!(i.value || ce.value)) {
        if (j.value) {
          yl(), j.value = !1, me.value = 0, Se.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
          return;
        }
        ce.value = !0, me.value = 5, Se.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
        try {
          await _l((g, f) => {
            me.value = g, Se.value = f;
          }), j.value = !0;
        } catch (g) {
          j.value = !1, Se.value = `${g instanceof Error ? g.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
        } finally {
          ce.value = !1;
        }
      }
    }
    async function yt(g, f, M) {
      var R;
      const w = new AbortController(), p = () => w.abort();
      M.addEventListener("abort", p, { once: !0 }), M.aborted && w.abort();
      const y = window.setTimeout(() => w.abort(), 1e5);
      try {
        const D = await fetch(`/api/recall/${g}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f), signal: w.signal }), L = await D.json();
        if (!D.ok) throw new Error(((R = L.error) == null ? void 0 : R.message) || `请求失败（${D.status}）`);
        return L;
      } finally {
        clearTimeout(y), M.removeEventListener("abort", p);
      }
    }
    function Ve() {
      var g;
      _e++, (g = X.value) == null || g.abort(), X.value = null, i.value = !1, l.value = "已停止。可以调整线索后重新查找。";
    }
    function He(g, f) {
      var M;
      return (M = u.value) == null ? void 0 : M.comparisons.find((w) => w.memoryId === g && w.clueId === f);
    }
    function c(g) {
      C.value !== g && (Ce.value = null), C.value = g;
    }
    function d(g) {
      O.value = O.value === g ? "" : g;
    }
    function v() {
      if (I.value) {
        I.value = null;
        return;
      }
      const [g, f] = be.value;
      g && f && (I.value = [g.memoryId, f.memoryId]);
    }
    function x(g, f) {
      if (!I.value) return;
      const M = f.target.value;
      M !== I.value[1 - g] && (I.value[g] = M);
    }
    async function b(g) {
      var f, M;
      c(g), O.value = "", await St(), U.value && (U.value.open = !0), (f = N.value) == null || f.focus(), (M = N.value) == null || M.scrollIntoView({ block: "start" });
    }
    async function _(g = !1) {
      var Q;
      if (i.value) return;
      const f = s.value.trim();
      if (!f) {
        a.value = "先写一句你记得的片段。";
        return;
      }
      g || (r.value = []), i.value = !0;
      const M = ++_e;
      let w;
      try {
        w = h.value ? gl() : await pl.list();
      } catch {
        i.value = !1, a.value = "本地数据库未能读取，记录没有改动。请重试。";
        return;
      }
      if (M !== _e) return;
      if (!w.length) {
        i.value = !1, a.value = "这台设备还没有记录。先记一条，或试用合成案例。";
        return;
      }
      m.value = w, i.value = !0, a.value = "", u.value = null, F.value = [], C.value = "", O.value = "", Ce.value = null, K.clear(), I.value = null, o.value = f, Lt(), fe("parse", "active", "正在拆解人物/地点/时间线索"), ve.value = 0;
      const p = new AbortController();
      X.value = p;
      const y = /* @__PURE__ */ new Date(), R = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`, D = performance.now(), L = window.setInterval(() => {
        M === _e && (ve.value = Math.round(performance.now() - D));
      }, 200);
      try {
        l.value = "正在理解线索，决定检索条件…";
        let P = await yt("start", { query: f, corrections: r.value, today: R }, p.signal);
        fe("parse", "done", "线索条件已拆解");
        for (let se = 0; P.phase === "tools"; se++) {
          if (se >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const ne = await Promise.all((P.calls ?? []).map(async (Z) => {
            let Ee, ie;
            if (Z.name === "search_memories") {
              const ee = Z.args;
              l.value = "正在本机查找相关记录…", fe("search", "active", j.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中");
              const it = new URLSearchParams(window.location.search).get("fragment-recall") === "1", Be = await hl(m.value, ee, "hybrid", it);
              Ee = Be, ie = `检索 ${Be.searched} 条，命中 ${Be.total} 条，返回 ${Be.matches.length} 条`, fe("search", "done", `${Be.matches.length} 条候选（${j.value ? "ONNX" : "BM25F+96d"}）`);
            } else if (Z.name === "get_memory") {
              l.value = "正在读取候选原文…", fe("read", "active", `正在读取第 ${K.size + 1} 条`);
              const ee = m.value.find((it) => it.id === Z.args.id) ?? null;
              ee && K.add(ee.id), Ee = { memory: ee ? { ...ee, generated: "" } : null }, ie = ee ? `已读取 ${ee.date} 的记录及 ${ee.sources.length} 个来源字段` : "原始记录不存在", fe("read", "done", `已精读 ${K.size} 条原文`);
            } else throw new Error("模型请求了不支持的工具。");
            return F.value.push({ name: Z.name, args: JSON.stringify(Z.args), result: ie, time: Math.round(performance.now() - D) }), { callId: Z.id, result: Ee };
          }));
          l.value = "正在对照原文，并检查引用和语义…", fe("verify", "active", "逐字核验 + 独立零温审批中"), P = await yt("continue", { sessionId: P.sessionId, results: ne }, p.signal);
        }
        if (M !== _e) return;
        if (!P.result) throw new Error("没有收到完整的证据结果，请重试。");
        for (const se of P.result.comparisons) {
          const ne = m.value.find((Z) => Z.id === se.memoryId);
          if (!K.has(se.memoryId) || !ne || se.sources.some((Z) => !ne.sources.some((Ee) => Ee.field === Z.field && Ee.origin !== "image_model" && Ee.text.includes(Z.quote))))
            throw new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        }
        fe("parse", "done"), fe("search", "done"), fe("read", "done", `已精读 ${K.size} 条`), fe("verify", "done", `放行 ${P.result.checkedQuotes} 处 / 拦截 ${P.result.rejected} 项`), u.value = P.result, C.value = ((Q = P.result.candidates[0]) == null ? void 0 : Q.memoryId) ?? "", l.value = `已完成 ${F.value.length} 次本地工具执行；${((performance.now() - D) / 1e3).toFixed(1)} 秒。`;
      } catch (P) {
        if (M !== _e) return;
        a.value = p.signal.aborted ? "已停止检索。" : P instanceof DOMException && P.name === "AbortError" ? "请求超时，请稍后重试。" : P instanceof Error ? P.message : "检索失败，请稍后重试。", l.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        window.clearInterval(L), M === _e && (ve.value = Math.round(performance.now() - D), i.value = !1, X.value = null);
      }
    }
    function E(g) {
      if (r.value.length >= 8) {
        a.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      r.value.push(g), n.value = "", _(!0);
    }
    function T(g) {
      h.value !== g && (Ve(), h.value = g, u.value = null, F.value = [], r.value = [], m.value = [], C.value = "", O.value = "", Ce.value = null, a.value = "", I.value = null, o.value = "", n.value = "", Je.value = [], s.value = h.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", l.value = h.value ? "当前使用三条合成日记；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => T(!0) }), (g, f) => {
      var M, w;
      return A(), k("section", bl, [
        S("div", wl, [
          f[7] || (f[7] = S("div", null, [
            S("p", { class: "er-eyebrow" }, "聊着找"),
            S("h2", null, "把记得的片段，放回原文里核对。"),
            S("p", null, "线索可以不完整，也可以改。没写下来的事，先留作未知。")
          ], -1)),
          S("div", xl, [
            S("button", {
              class: Fe(["er-link er-onnx-btn", { active: j.value }]),
              type: "button",
              disabled: i.value || ce.value,
              "aria-pressed": j.value,
              title: "本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想",
              onClick: ot
            }, $(ce.value ? `加载 ONNX 向量 ${me.value}%…` : j.value ? "已启用 ONNX 语义 · 关闭" : "端侧 ONNX 语义增强 (~24MB)"), 11, Sl),
            S("button", {
              class: "er-link",
              type: "button",
              disabled: i.value,
              onClick: f[0] || (f[0] = (p) => T(!h.value))
            }, $(h.value ? "返回我的记录" : "试用合成案例"), 9, Cl)
          ])
        ]),
        Se.value ? (A(), k("p", Ml, $(Se.value), 1)) : J("", !0),
        h.value ? (A(), k("p", Tl, "合成案例 · 仅在此工作台临时使用，不会写入、覆盖或同步你的日记。模型输出不预设。")) : J("", !0),
        S("form", {
          class: "er-search",
          onSubmit: f[4] || (f[4] = ct((p) => _(!1), ["prevent"]))
        }, [
          f[9] || (f[9] = S("label", { for: "er-query" }, [
            Ie("你记得什么？ "),
            S("span", { class: "er-kbd-tip" }, "Ctrl / ⌘ + Enter 快速核对")
          ], -1)),
          S("div", El, [
            ws(S("textarea", {
              id: "er-query",
              "onUpdate:modelValue": f[1] || (f[1] = (p) => s.value = p),
              disabled: i.value,
              maxlength: "1000",
              rows: "2",
              placeholder: "记得和谁、在哪儿，或者那时的心情…",
              onKeydown: [
                f[2] || (f[2] = Nn(ct((p) => _(!1), ["ctrl", "prevent"]), ["enter"])),
                f[3] || (f[3] = Nn(ct((p) => _(!1), ["meta", "prevent"]), ["enter"]))
              ]
            }, null, 40, Ol), [
              [Fn, s.value]
            ]),
            S("button", {
              class: "er-primary",
              type: "submit",
              disabled: i.value
            }, $(i.value ? "正在核对…" : "查找并核对"), 9, Il),
            i.value ? (A(), k("button", {
              key: 0,
              class: "er-link",
              type: "button",
              onClick: Ve
            }, "停止")) : J("", !0)
          ]),
          S("div", Al, [
            f[8] || (f[8] = S("span", { class: "er-quick-label" }, "试试问：", -1)),
            (A(!0), k(H, null, re(Me.value, (p, y) => (A(), k("button", {
              key: y,
              class: "er-quick-pill",
              type: "button",
              disabled: i.value,
              onClick: (R) => ps(p)
            }, [
              S("b", null, $(p.tag), 1),
              Ie(" " + $(p.text), 1)
            ], 8, Rl))), 128))
          ]),
          f[10] || (f[10] = S("small", null, "检索在本机执行；匹配摘要和选中候选的文字会发送给 AI 服务核对，照片不会随本次查询上传。这里的纠正只改变线索。", -1))
        ], 32),
        S("p", kl, $(l.value), 1),
        (i.value || u.value) && Je.value.length ? (A(), k("div", $l, [
          S("div", Fl, [
            S("span", null, $(i.value ? "实时思考与端侧执行进度" : "本次检索与核验步骤"), 1),
            S("span", Nl, $((ve.value / 1e3).toFixed(1)) + "s", 1)
          ]),
          S("ol", Dl, [
            (A(!0), k(H, null, re(Je.value, (p) => (A(), k("li", {
              key: p.key,
              class: Fe(["er-step", p.state])
            }, [
              f[11] || (f[11] = S("span", {
                class: "er-step-dot",
                "aria-hidden": "true"
              }, null, -1)),
              S("div", Ll, [
                S("strong", null, $(p.label), 1),
                S("span", null, $(p.detail), 1)
              ])
            ], 2))), 128))
          ])
        ])) : J("", !0),
        a.value ? (A(), k("p", Pl, $(a.value), 1)) : J("", !0),
        Ht.value ? (A(), k("div", jl, [
          f[12] || (f[12] = S("div", null, [
            S("strong", null, "没找到完全对上的原词？"),
            S("span", null, "如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。")
          ], -1)),
          S("button", {
            class: "er-link",
            type: "button",
            onClick: rt
          }, "开启端侧语义并重检")
        ])) : J("", !0),
        u.value ? (A(), k("div", Vl, [
          S("div", null, [
            S("h3", null, $(hs.value), 1),
            S("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + $(u.value.rejected ? `有 ${u.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          Pt.value ? (A(), k("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!I.value,
            onClick: v
          }, $(I.value ? "收起对照" : "对照两条记录"), 9, Hl)) : J("", !0)
        ])) : J("", !0),
        u.value && Pt.value ? ws((A(), k("section", Bl, [
          f[14] || (f[14] = S("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          I.value ? (A(), k("div", Kl, [
            (A(), k(H, null, re([0, 1], (p) => S("div", {
              key: p,
              class: "er-compare-picker"
            }, [
              S("label", {
                for: `er-compare-record-${p}`
              }, $(p === 0 ? "第一条记录" : "第二条记录"), 9, ql),
              S("select", {
                id: `er-compare-record-${p}`,
                value: I.value[p],
                onChange: (y) => x(p, y)
              }, [
                (A(!0), k(H, null, re(be.value, (y) => (A(), k("option", {
                  key: y.memoryId,
                  value: y.memoryId,
                  disabled: y.memoryId === I.value[1 - p]
                }, $(y.memory.date) + " · " + $(y.memory.title), 9, Wl))), 128))
              ], 40, Ul)
            ])), 64))
          ])) : J("", !0),
          S("div", Xl, [
            (A(!0), k(H, null, re(u.value.clues, (p) => (A(), k("button", {
              key: p.id,
              class: Fe(["er-clue", { active: O.value === p.id }]),
              type: "button",
              "aria-pressed": O.value === p.id,
              onClick: (y) => d(p.id)
            }, $(p.text), 11, zl))), 128))
          ]),
          (A(!0), k(H, null, re(u.value.clues, (p) => (A(), k("article", {
            key: p.id,
            class: Fe(["er-compare-row", { "er-compare-row-active": O.value === p.id }])
          }, [
            S("h4", null, $(p.text), 1),
            (A(!0), k(H, null, re(jt.value, (y) => {
              var R, D, L, Q;
              return A(), k("div", {
                key: y.id,
                class: "er-proof er-compare-side"
              }, [
                S("div", Gl, [
                  S("span", Yl, $(y.date), 1),
                  S("span", {
                    class: "er-tag",
                    "data-status": ((R = He(y.id, p.id)) == null ? void 0 : R.status) ?? "unknown"
                  }, $(Qe[((D = He(y.id, p.id)) == null ? void 0 : D.status) ?? "unknown"]), 9, Jl)
                ]),
                (A(!0), k(H, null, re(((L = He(y.id, p.id)) == null ? void 0 : L.sources) ?? [], (P, se) => {
                  var ne;
                  return A(), k("blockquote", {
                    key: se,
                    class: "er-quote-clickable",
                    onClick: (Z) => Te(y.id, P.field, P.quote)
                  }, [
                    S("span", {
                      class: "er-ink-quote",
                      "data-status": (ne = He(y.id, p.id)) == null ? void 0 : ne.status
                    }, $(P.quote), 9, Zl),
                    S("cite", null, [
                      Ie($(Ze(P.field)) + " · 已核对逐字引用 ", 1),
                      S("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: ct((Z) => Te(y.id, P.field, P.quote), ["stop"])
                      }, "定位原文 ↗", 8, ec)
                    ])
                  ], 8, Ql);
                }), 128)),
                (Q = He(y.id, p.id)) != null && Q.sources.length ? J("", !0) : (A(), k("p", tc, "这条记录没有可引用的原文依据。")),
                S("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${y.date} ${y.title} 的原文`,
                  onClick: (P) => b(y.id)
                }, [...f[13] || (f[13] = [
                  Ie("查看原文 ", -1),
                  S("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, sc)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [Fi, I.value]
        ]) : J("", !0),
        u.value ? (A(), k("div", nc, [
          S("aside", rc, [
            f[16] || (f[16] = S("h3", null, "你的线索", -1)),
            f[17] || (f[17] = S("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (A(!0), k(H, null, re(u.value.clues, (p) => (A(), k("button", {
              key: p.id,
              class: Fe(["er-clue", { active: O.value === p.id }]),
              "aria-pressed": O.value === p.id,
              onClick: (y) => d(p.id)
            }, $(p.text), 11, oc))), 128)),
            r.value.length ? (A(), k("div", ic, [
              f[15] || (f[15] = S("h4", null, "本轮纠正", -1)),
              (A(!0), k(H, null, re(r.value, (p, y) => (A(), k("p", { key: y }, $(p), 1))), 128))
            ])) : J("", !0)
          ]),
          S("section", lc, [
            S("h3", null, [
              f[18] || (f[18] = Ie("候选记忆 ", -1)),
              S("span", null, $(be.value.length), 1)
            ]),
            be.value.length ? J("", !0) : (A(), k("p", cc, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (A(!0), k(H, null, re(be.value, (p) => (A(), k("button", {
              key: p.memoryId,
              class: Fe(["er-memory", { active: C.value === p.memoryId }]),
              "aria-pressed": C.value === p.memoryId,
              onClick: (y) => c(p.memoryId)
            }, [
              S("span", uc, $(p.memory.date), 1),
              S("strong", null, $(p.memory.title), 1),
              S("span", fc, $(p.supported) + " 条线索有支持 · " + $(p.conflicts) + " 条明确冲突", 1),
              (A(!0), k(H, null, re(u.value.clues.filter((y) => !O.value || y.id === O.value), (y) => {
                var R, D;
                return A(), k("span", {
                  key: y.id,
                  class: "er-matrix"
                }, [
                  S("span", null, $(y.text), 1),
                  S("span", {
                    class: "er-tag",
                    "data-status": ((R = He(p.memoryId, y.id)) == null ? void 0 : R.status) ?? "unknown"
                  }, $(Qe[((D = He(p.memoryId, y.id)) == null ? void 0 : D.status) ?? "unknown"]), 9, dc)
                ]);
              }), 128))
            ], 10, ac))), 128))
          ]),
          S("section", {
            ref_key: "originalPanel",
            ref: N,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            f[21] || (f[21] = S("h3", null, "原始证据", -1)),
            ye.value ? (A(), k(H, { key: 0 }, [
              S("p", hc, $(ye.value.date) + " · " + $(ye.value.id), 1),
              (A(!0), k(H, null, re(Vt.value, (p) => {
                var y;
                return A(), k("article", {
                  key: p.clueId,
                  class: "er-proof"
                }, [
                  S("h4", null, $((y = u.value.clues.find((R) => R.id === p.clueId)) == null ? void 0 : y.text), 1),
                  S("span", {
                    class: "er-tag",
                    "data-status": p.status
                  }, $(Qe[p.status]), 9, pc),
                  p.status === "unknown" ? (A(), k("p", gc, "没有找到足够的原文依据。未提及，不代表没有发生。")) : J("", !0),
                  (A(!0), k(H, null, re(p.sources, (R, D) => (A(), k("blockquote", {
                    key: D,
                    class: "er-quote-clickable",
                    onClick: (L) => Te(ye.value.id, R.field, R.quote)
                  }, [
                    S("span", null, $(R.quote), 1),
                    S("cite", null, [
                      Ie($(Ze(R.field)) + " · 已核对逐字引用 ", 1),
                      S("button", {
                        class: "er-quote-jump",
                        type: "button",
                        onClick: ct((L) => Te(ye.value.id, R.field, R.quote), ["stop"])
                      }, "定位原文 ↗", 8, vc)
                    ])
                  ], 8, mc))), 128))
                ]);
              }), 128)),
              S("details", {
                ref_key: "originalDetails",
                ref: U,
                class: "er-original"
              }, [
                f[20] || (f[20] = S("summary", null, "查看这条记录的完整来源", -1)),
                (A(!0), k(H, null, re(ye.value.sources, (p) => (A(), k("div", {
                  key: p.field
                }, [
                  S("h4", null, [
                    Ie($(Ze(p.field)) + " ", 1),
                    p.origin === "image_model" ? (A(), k("small", _c, "未核对的 AI 观察")) : J("", !0)
                  ]),
                  S("p", null, [
                    (A(!0), k(H, null, re(gs(p.text, p.field), (y, R) => (A(), k(H, { key: R }, [
                      y.hit ? (A(), k("mark", yc, $(y.text), 1)) : (A(), k(H, { key: 1 }, [
                        Ie($(y.text), 1)
                      ], 64))
                    ], 64))), 128))
                  ])
                ]))), 128)),
                ye.value.generated ? (A(), k("div", bc, [
                  f[19] || (f[19] = S("h4", null, [
                    Ie("AI 整理 / 保存正文 "),
                    S("small", null, "不作为用户原话证据")
                  ], -1)),
                  S("p", null, $(ye.value.generated), 1)
                ])) : J("", !0),
                ye.value.sources.some((p) => p.origin === "user") ? J("", !0) : (A(), k("p", wc, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512)
            ], 64)) : (A(), k("p", xc, "选一条候选记录查看证据。"))
          ], 512)
        ])) : J("", !0),
        u.value ? (A(), k("section", Sc, [
          S("h3", null, $(((M = u.value.clarification) == null ? void 0 : M.question) || "有什么线索需要调整？"), 1),
          S("div", Cc, [
            (A(!0), k(H, null, re(((w = u.value.clarification) == null ? void 0 : w.options) ?? [], (p, y) => (A(), k("button", {
              key: y,
              class: "er-option",
              disabled: i.value,
              onClick: (R) => E(p.text)
            }, $(p.label), 9, Mc))), 128))
          ]),
          S("form", {
            onSubmit: f[6] || (f[6] = ct((p) => n.value.trim() && E(n.value.trim()), ["prevent"]))
          }, [
            f[22] || (f[22] = S("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            S("div", Tc, [
              ws(S("input", {
                id: "er-correction",
                "onUpdate:modelValue": f[5] || (f[5] = (p) => n.value = p),
                disabled: i.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, Ec), [
                [Fn, n.value]
              ]),
              S("button", {
                class: "er-primary",
                disabled: i.value || !n.value.trim()
              }, "调整后重新查找", 8, Oc)
            ])
          ], 32),
          f[23] || (f[23] = S("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : J("", !0),
        F.value.length ? (A(), k("details", Ic, [
          S("summary", null, "为什么这样判断 · 查看真实工具执行（" + $(F.value.length) + " 次）", 1),
          S("ol", null, [
            (A(!0), k(H, null, re(F.value, (p, y) => (A(), k("li", { key: y }, [
              S("strong", null, $(p.name), 1),
              S("span", null, $(p.result) + " · " + $(p.time) + "ms", 1),
              S("code", null, $(p.args), 1)
            ]))), 128))
          ]),
          f[24] || (f[24] = S("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : J("", !0),
        o.value && !u.value && !i.value && !a.value ? (A(), k("p", Ac, "上次线索：" + $(o.value), 1)) : J("", !0)
      ]);
    };
  }
}), Kn = document.getElementById("evidenceWorkspace");
Kn && (el(Rc).mount(Kn), window.LuminaEvidence = { version: "0.1.0" });
