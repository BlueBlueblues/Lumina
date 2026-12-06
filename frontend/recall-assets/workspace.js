/**
* @vue/shared v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Os(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const ee = {}, ot = [], Rs = () => {
}, Pn = () => !1, zt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Fs = (e) => e.startsWith("onUpdate:"), Le = Object.assign, Dr = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Lr = Object.prototype.hasOwnProperty, W = (e, t) => Lr.call(e, t), H = Array.isArray, it = (e) => Xt(e) === "[object Map]", $n = (e) => Xt(e) === "[object Set]", Q = (e) => typeof e == "function", re = (e) => typeof e == "string", Ke = (e) => typeof e == "symbol", te = (e) => e !== null && typeof e == "object", Dn = (e) => (te(e) || Q(e)) && Q(e.then) && Q(e.catch), Ln = Object.prototype.toString, Xt = (e) => Ln.call(e), Nr = (e) => Xt(e).slice(8, -1), Nn = (e) => Xt(e) === "[object Object]", Ps = (e) => re(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, wt = /* @__PURE__ */ Os(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Qt = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (s) => t[s] || (t[s] = e(s));
}, jr = /-\w/g, He = Qt(
  (e) => e.replace(jr, (t) => t.slice(1).toUpperCase())
), kr = /\B([A-Z])/g, Xe = Qt(
  (e) => e.replace(kr, "-$1").toLowerCase()
), jn = Qt((e) => e.charAt(0).toUpperCase() + e.slice(1)), cs = Qt(
  (e) => e ? `on${jn(e)}` : ""
), lt = (e, t) => !Object.is(e, t), kt = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, kn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, $s = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Xs;
const Zt = () => Xs || (Xs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ds(e) {
  if (H(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = re(n) ? Kr(n) : Ds(n);
      if (r)
        for (const o in r)
          t[o] = r[o];
    }
    return t;
  } else if (re(e) || te(e))
    return e;
}
const Hr = /;(?![^(]*\))/g, Vr = /:([^]+)/, Br = /\/\*[^]*?\*\//g;
function Kr(e) {
  const t = {};
  return e.replace(Br, "").split(Hr).forEach((s) => {
    if (s) {
      const n = s.split(Vr);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Ye(e) {
  let t = "";
  if (re(e))
    t = e;
  else if (H(e))
    for (let s = 0; s < e.length; s++) {
      const n = Ye(e[s]);
      n && (t += n + " ");
    }
  else if (te(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const Ur = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Wr = /* @__PURE__ */ Os(Ur);
function Hn(e) {
  return !!e || e === "";
}
const Vn = (e) => !!(e && e.__v_isRef === !0), N = (e) => re(e) ? e : e == null ? "" : H(e) || te(e) && (e.toString === Ln || !Q(e.toString)) ? Vn(e) ? N(e.value) : JSON.stringify(e, Bn, 2) : String(e), Bn = (e, t) => Vn(t) ? Bn(e, t.value) : it(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], o) => (s[us(n, o) + " =>"] = r, s),
    {}
  )
} : $n(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => us(s))
} : Ke(t) ? us(t) : te(t) && !H(t) && !Nn(t) ? String(t) : t, us = (e, t = "") => {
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
let me;
class qr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = me, !t && me && (this.index = (me.scopes || (me.scopes = [])).push(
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
      const s = me;
      try {
        return me = this, t();
      } finally {
        me = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = me, me = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (me = this.prevScope, this.prevScope = void 0);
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
let G;
const fs = /* @__PURE__ */ new WeakSet();
class Gr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, me && me.active && me.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, fs.has(this) && (fs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Un(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Qs(this), Wn(this);
    const t = G, s = we;
    G = this, we = !0;
    try {
      return this.fn();
    } finally {
      qn(this), G = t, we = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        js(t);
      this.deps = this.depsTail = void 0, Qs(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? fs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    bs(this) && this.run();
  }
  get dirty() {
    return bs(this);
  }
}
let Kn = 0, St, Ct;
function Un(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ct, Ct = e;
    return;
  }
  e.next = St, St = e;
}
function Ls() {
  Kn++;
}
function Ns() {
  if (--Kn > 0)
    return;
  if (Ct) {
    let t = Ct;
    for (Ct = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; St; ) {
    let t = St;
    for (St = void 0; t; ) {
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
function Wn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function qn(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), js(n), Yr(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function bs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Gn(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Gn(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === At) || (e.globalVersion = At, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !bs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = G, n = we;
  G = e, we = !0;
  try {
    Wn(e);
    const r = e.fn(e._value);
    (t.version === 0 || lt(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    G = s, we = n, qn(e), e.flags &= -3;
  }
}
function js(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let o = s.computed.deps; o; o = o.nextDep)
      js(o, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function Yr(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let we = !0;
const Yn = [];
function ut() {
  Yn.push(we), we = !1;
}
function ft() {
  const e = Yn.pop();
  we = e === void 0 ? !0 : e;
}
function Qs(e) {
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
let At = 0;
class Jr {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ks {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!G || !we || G === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== G)
      s = this.activeLink = new Jr(G, this), G.deps ? (s.prevDep = G.depsTail, G.depsTail.nextDep = s, G.depsTail = s) : G.deps = G.depsTail = s, Jn(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = G.depsTail, s.nextDep = void 0, G.depsTail.nextDep = s, G.depsTail = s, G.deps === s && (G.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, At++, this.notify(t);
  }
  notify(t) {
    Ls();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ns();
    }
  }
}
function Jn(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Jn(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const xs = /* @__PURE__ */ new WeakMap(), Je = Symbol(
  ""
), ws = Symbol(
  ""
), Ot = Symbol(
  ""
);
function ce(e, t, s) {
  if (we && G) {
    let n = xs.get(e);
    n || xs.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new ks()), r.map = n, r.key = s), r.track();
  }
}
function Fe(e, t, s, n, r, o) {
  const i = xs.get(e);
  if (!i) {
    At++;
    return;
  }
  const l = (u) => {
    u && u.trigger();
  };
  if (Ls(), t === "clear")
    i.forEach(l);
  else {
    const u = H(e), d = u && Ps(s);
    if (u && s === "length") {
      const a = Number(n);
      i.forEach((h, y) => {
        (y === "length" || y === Ot || !Ke(y) && y >= a) && l(h);
      });
    } else
      switch ((s !== void 0 || i.has(void 0)) && l(i.get(s)), d && l(i.get(Ot)), t) {
        case "add":
          u ? d && l(i.get("length")) : (l(i.get(Je)), it(e) && l(i.get(ws)));
          break;
        case "delete":
          u || (l(i.get(Je)), it(e) && l(i.get(ws)));
          break;
        case "set":
          it(e) && l(i.get(Je));
          break;
      }
  }
  Ns();
}
function et(e) {
  const t = B(e);
  return t === e ? t : (ce(t, "iterate", Ot), De(e) ? t : t.map(ie));
}
function es(e) {
  return ce(e = B(e), "iterate", Ot), e;
}
const zr = {
  __proto__: null,
  [Symbol.iterator]() {
    return as(this, Symbol.iterator, ie);
  },
  concat(...e) {
    return et(this).concat(
      ...e.map((t) => H(t) ? et(t) : t)
    );
  },
  entries() {
    return as(this, "entries", (e) => (e[1] = ie(e[1]), e));
  },
  every(e, t) {
    return Oe(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Oe(this, "filter", e, t, (s) => s.map(ie), arguments);
  },
  find(e, t) {
    return Oe(this, "find", e, t, ie, arguments);
  },
  findIndex(e, t) {
    return Oe(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Oe(this, "findLast", e, t, ie, arguments);
  },
  findLastIndex(e, t) {
    return Oe(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Oe(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ds(this, "includes", e);
  },
  indexOf(...e) {
    return ds(this, "indexOf", e);
  },
  join(e) {
    return et(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ds(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Oe(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return vt(this, "pop");
  },
  push(...e) {
    return vt(this, "push", e);
  },
  reduce(e, ...t) {
    return Zs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Zs(this, "reduceRight", e, t);
  },
  shift() {
    return vt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Oe(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return vt(this, "splice", e);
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
    return vt(this, "unshift", e);
  },
  values() {
    return as(this, "values", ie);
  }
};
function as(e, t, s) {
  const n = es(e), r = n[t]();
  return n !== e && !De(e) && (r._next = r.next, r.next = () => {
    const o = r._next();
    return o.done || (o.value = s(o.value)), o;
  }), r;
}
const Xr = Array.prototype;
function Oe(e, t, s, n, r, o) {
  const i = es(e), l = i !== e && !De(e), u = i[t];
  if (u !== Xr[t]) {
    const h = u.apply(e, o);
    return l ? ie(h) : h;
  }
  let d = s;
  i !== e && (l ? d = function(h, y) {
    return s.call(this, ie(h), y, e);
  } : s.length > 2 && (d = function(h, y) {
    return s.call(this, h, y, e);
  }));
  const a = u.call(i, d, n);
  return l && r ? r(a) : a;
}
function Zs(e, t, s, n) {
  const r = es(e);
  let o = s;
  return r !== e && (De(e) ? s.length > 3 && (o = function(i, l, u) {
    return s.call(this, i, l, u, e);
  }) : o = function(i, l, u) {
    return s.call(this, i, ie(l), u, e);
  }), r[t](o, ...n);
}
function ds(e, t, s) {
  const n = B(e);
  ce(n, "iterate", Ot);
  const r = n[t](...s);
  return (r === -1 || r === !1) && Ks(s[0]) ? (s[0] = B(s[0]), n[t](...s)) : r;
}
function vt(e, t, s = []) {
  ut(), Ls();
  const n = B(e)[t].apply(e, s);
  return Ns(), ft(), n;
}
const Qr = /* @__PURE__ */ Os("__proto__,__v_isRef,__isVue"), zn = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ke)
);
function Zr(e) {
  Ke(e) || (e = String(e));
  const t = B(this);
  return ce(t, "has", e), t.hasOwnProperty(e);
}
class Xn {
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
      return n === (r ? o ? uo : tr : o ? er : Zn).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const i = H(t);
    if (!r) {
      let u;
      if (i && (u = zr[s]))
        return u;
      if (s === "hasOwnProperty")
        return Zr;
    }
    const l = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      ve(t) ? t : n
    );
    if ((Ke(s) ? zn.has(s) : Qr(s)) || (r || ce(t, "get", s), o))
      return l;
    if (ve(l)) {
      const u = i && Ps(s) ? l : l.value;
      return r && te(u) ? Cs(u) : u;
    }
    return te(l) ? r ? Cs(l) : sr(l) : l;
  }
}
class Qn extends Xn {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let o = t[s];
    if (!this._isShallow) {
      const u = Ve(o);
      if (!De(n) && !Ve(n) && (o = B(o), n = B(n)), !H(t) && ve(o) && !ve(n))
        return u || (o.value = n), !0;
    }
    const i = H(t) && Ps(s) ? Number(s) < t.length : W(t, s), l = Reflect.set(
      t,
      s,
      n,
      ve(t) ? t : r
    );
    return t === B(r) && (i ? lt(n, o) && Fe(t, "set", s, n) : Fe(t, "add", s, n)), l;
  }
  deleteProperty(t, s) {
    const n = W(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Fe(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Ke(s) || !zn.has(s)) && ce(t, "has", s), n;
  }
  ownKeys(t) {
    return ce(
      t,
      "iterate",
      H(t) ? "length" : Je
    ), Reflect.ownKeys(t);
  }
}
class eo extends Xn {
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
const to = /* @__PURE__ */ new Qn(), so = /* @__PURE__ */ new eo(), no = /* @__PURE__ */ new Qn(!0);
const Ss = (e) => e, Nt = (e) => Reflect.getPrototypeOf(e);
function ro(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, o = B(r), i = it(o), l = e === "entries" || e === Symbol.iterator && i, u = e === "keys" && i, d = r[e](...n), a = s ? Ss : t ? Kt : ie;
    return !t && ce(
      o,
      "iterate",
      u ? ws : Je
    ), {
      // iterator protocol
      next() {
        const { value: h, done: y } = d.next();
        return y ? { value: h, done: y } : {
          value: l ? [a(h[0]), a(h[1])] : a(h),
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
function jt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function oo(e, t) {
  const s = {
    get(r) {
      const o = this.__v_raw, i = B(o), l = B(r);
      e || (lt(r, l) && ce(i, "get", r), ce(i, "get", l));
      const { has: u } = Nt(i), d = t ? Ss : e ? Kt : ie;
      if (u.call(i, r))
        return d(o.get(r));
      if (u.call(i, l))
        return d(o.get(l));
      o !== i && o.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && ce(B(r), "iterate", Je), r.size;
    },
    has(r) {
      const o = this.__v_raw, i = B(o), l = B(r);
      return e || (lt(r, l) && ce(i, "has", r), ce(i, "has", l)), r === l ? o.has(r) : o.has(r) || o.has(l);
    },
    forEach(r, o) {
      const i = this, l = i.__v_raw, u = B(l), d = t ? Ss : e ? Kt : ie;
      return !e && ce(u, "iterate", Je), l.forEach((a, h) => r.call(o, d(a), d(h), i));
    }
  };
  return Le(
    s,
    e ? {
      add: jt("add"),
      set: jt("set"),
      delete: jt("delete"),
      clear: jt("clear")
    } : {
      add(r) {
        !t && !De(r) && !Ve(r) && (r = B(r));
        const o = B(this);
        return Nt(o).has.call(o, r) || (o.add(r), Fe(o, "add", r, r)), this;
      },
      set(r, o) {
        !t && !De(o) && !Ve(o) && (o = B(o));
        const i = B(this), { has: l, get: u } = Nt(i);
        let d = l.call(i, r);
        d || (r = B(r), d = l.call(i, r));
        const a = u.call(i, r);
        return i.set(r, o), d ? lt(o, a) && Fe(i, "set", r, o) : Fe(i, "add", r, o), this;
      },
      delete(r) {
        const o = B(this), { has: i, get: l } = Nt(o);
        let u = i.call(o, r);
        u || (r = B(r), u = i.call(o, r)), l && l.call(o, r);
        const d = o.delete(r);
        return u && Fe(o, "delete", r, void 0), d;
      },
      clear() {
        const r = B(this), o = r.size !== 0, i = r.clear();
        return o && Fe(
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
    s[r] = ro(r, e, t);
  }), s;
}
function Hs(e, t) {
  const s = oo(e, t);
  return (n, r, o) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? n : Reflect.get(
    W(s, r) && r in n ? s : n,
    r,
    o
  );
}
const io = {
  get: /* @__PURE__ */ Hs(!1, !1)
}, lo = {
  get: /* @__PURE__ */ Hs(!1, !0)
}, co = {
  get: /* @__PURE__ */ Hs(!0, !1)
};
const Zn = /* @__PURE__ */ new WeakMap(), er = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), uo = /* @__PURE__ */ new WeakMap();
function fo(e) {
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
function ao(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : fo(Nr(e));
}
function sr(e) {
  return Ve(e) ? e : Vs(
    e,
    !1,
    to,
    io,
    Zn
  );
}
function ho(e) {
  return Vs(
    e,
    !1,
    no,
    lo,
    er
  );
}
function Cs(e) {
  return Vs(
    e,
    !0,
    so,
    co,
    tr
  );
}
function Vs(e, t, s, n, r) {
  if (!te(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = ao(e);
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
function Bs(e) {
  return Ve(e) ? Bs(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Ve(e) {
  return !!(e && e.__v_isReadonly);
}
function De(e) {
  return !!(e && e.__v_isShallow);
}
function Ks(e) {
  return e ? !!e.__v_raw : !1;
}
function B(e) {
  const t = e && e.__v_raw;
  return t ? B(t) : e;
}
function po(e) {
  return !W(e, "__v_skip") && Object.isExtensible(e) && kn(e, "__v_skip", !0), e;
}
const ie = (e) => te(e) ? sr(e) : e, Kt = (e) => te(e) ? Cs(e) : e;
function ve(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function oe(e) {
  return go(e, !1);
}
function go(e, t) {
  return ve(e) ? e : new mo(e, t);
}
class mo {
  constructor(t, s) {
    this.dep = new ks(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : B(t), this._value = s ? t : ie(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || De(t) || Ve(t);
    t = n ? t : B(t), lt(t, s) && (this._rawValue = t, this._value = n ? t : ie(t), this.dep.trigger());
  }
}
function _o(e) {
  return ve(e) ? e.value : e;
}
const vo = {
  get: (e, t, s) => t === "__v_raw" ? e : _o(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return ve(r) && !ve(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function nr(e) {
  return Bs(e) ? e : new Proxy(e, vo);
}
class yo {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new ks(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = At - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    G !== this)
      return Un(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Gn(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function bo(e, t, s = !1) {
  let n, r;
  return Q(e) ? n = e : (n = e.get, r = e.set), new yo(n, r, s);
}
function st(e, t = 1 / 0, s) {
  if (t <= 0 || !te(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, ve(e))
    st(e.value, t, s);
  else if (H(e))
    for (let n = 0; n < e.length; n++)
      st(e[n], t, s);
  else if ($n(e) || it(e))
    e.forEach((n) => {
      st(n, t, s);
    });
  else if (Nn(e)) {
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
function Pt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    ts(r, t, s);
  }
}
function ze(e, t, s, n) {
  if (Q(e)) {
    const r = Pt(e, t, s, n);
    return r && Dn(r) && r.catch((o) => {
      ts(o, t, s);
    }), r;
  }
  if (H(e)) {
    const r = [];
    for (let o = 0; o < e.length; o++)
      r.push(ze(e[o], t, s, n));
    return r;
  }
}
function ts(e, t, s, n = !0) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: i } = t && t.appContext.config || ee;
  if (t) {
    let l = t.parent;
    const u = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; l; ) {
      const a = l.ec;
      if (a) {
        for (let h = 0; h < a.length; h++)
          if (a[h](e, u, d) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      ut(), Pt(o, null, 10, [
        e,
        u,
        d
      ]), ft();
      return;
    }
  }
  xo(e, s, r, n, i);
}
function xo(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const ae = [];
let Ee = -1;
const ct = [];
let je = null, nt = 0;
const rr = /* @__PURE__ */ Promise.resolve();
let Ut = null;
function or(e) {
  const t = Ut || rr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function wo(e) {
  let t = Ee + 1, s = ae.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = ae[n], o = Rt(r);
    o < e || o === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function ir(e) {
  if (!(e.flags & 1)) {
    const t = Rt(e), s = ae[ae.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Rt(s) ? ae.push(e) : ae.splice(wo(t), 0, e), e.flags |= 1, lr();
  }
}
function lr() {
  Ut || (Ut = rr.then(ur));
}
function So(e) {
  H(e) ? ct.push(...e) : je && e.id === -1 ? je.splice(nt + 1, 0, e) : e.flags & 1 || (ct.push(e), e.flags |= 1), lr();
}
function en(e, t, s = Ee + 1) {
  for (; s < ae.length; s++) {
    const n = ae[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      ae.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function cr(e) {
  if (ct.length) {
    const t = [...new Set(ct)].sort(
      (s, n) => Rt(s) - Rt(n)
    );
    if (ct.length = 0, je) {
      je.push(...t);
      return;
    }
    for (je = t, nt = 0; nt < je.length; nt++) {
      const s = je[nt];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    je = null, nt = 0;
  }
}
const Rt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ur(e) {
  try {
    for (Ee = 0; Ee < ae.length; Ee++) {
      const t = ae[Ee];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Pt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ee < ae.length; Ee++) {
      const t = ae[Ee];
      t && (t.flags &= -2);
    }
    Ee = -1, ae.length = 0, cr(), Ut = null, (ae.length || ct.length) && ur();
  }
}
let xe = null, fr = null;
function Wt(e) {
  const t = xe;
  return xe = e, fr = e && e.type.__scopeId || null, t;
}
function Co(e, t = xe, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && ln(-1);
    const o = Wt(t);
    let i;
    try {
      i = e(...r);
    } finally {
      Wt(o), n._d && ln(1);
    }
    return i;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function hs(e, t) {
  if (xe === null)
    return e;
  const s = rs(xe), n = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [o, i, l, u = ee] = t[r];
    o && (Q(o) && (o = {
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
function qe(e, t, s, n) {
  const r = e.dirs, o = t && t.dirs;
  for (let i = 0; i < r.length; i++) {
    const l = r[i];
    o && (l.oldValue = o[i].value);
    let u = l.dir[n];
    u && (ut(), ze(u, s, 8, [
      e.el,
      l,
      e,
      t
    ]), ft());
  }
}
const To = Symbol("_vte"), Mo = (e) => e.__isTeleport, Eo = Symbol("_leaveCb");
function Us(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Us(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Io(e, t) {
  return Q(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Le({ name: e.name }, t, { setup: e })
  ) : e;
}
function Ao(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const qt = /* @__PURE__ */ new WeakMap();
function Tt(e, t, s, n, r = !1) {
  if (H(e)) {
    e.forEach(
      (I, j) => Tt(
        I,
        t && (H(t) ? t[j] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (Mt(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Tt(e, t, s, n.component.subTree);
    return;
  }
  const o = n.shapeFlag & 4 ? rs(n.component) : n.el, i = r ? null : o, { i: l, r: u } = e, d = t && t.r, a = l.refs === ee ? l.refs = {} : l.refs, h = l.setupState, y = B(h), E = h === ee ? Pn : (I) => W(y, I);
  if (d != null && d !== u) {
    if (tn(t), re(d))
      a[d] = null, E(d) && (h[d] = null);
    else if (ve(d)) {
      d.value = null;
      const I = t;
      I.k && (a[I.k] = null);
    }
  }
  if (Q(u))
    Pt(u, l, 12, [i, a]);
  else {
    const I = re(u), j = ve(u);
    if (I || j) {
      const X = () => {
        if (e.f) {
          const D = I ? E(u) ? h[u] : a[u] : u.value;
          if (r)
            H(D) && Dr(D, o);
          else if (H(D))
            D.includes(o) || D.push(o);
          else if (I)
            a[u] = [o], E(u) && (h[u] = a[u]);
          else {
            const Y = [o];
            u.value = Y, e.k && (a[e.k] = Y);
          }
        } else I ? (a[u] = i, E(u) && (h[u] = i)) : j && (u.value = i, e.k && (a[e.k] = i));
      };
      if (i) {
        const D = () => {
          X(), qt.delete(e);
        };
        D.id = -1, qt.set(e, D), ye(D, s);
      } else
        tn(e), X();
    }
  }
}
function tn(e) {
  const t = qt.get(e);
  t && (t.flags |= 8, qt.delete(e));
}
Zt().requestIdleCallback;
Zt().cancelIdleCallback;
const Mt = (e) => !!e.type.__asyncLoader, Oo = (e) => e.type.__isKeepAlive, Ro = Symbol.for("v-ndc");
function fe(e, t, s, n) {
  let r;
  const o = s, i = H(e);
  if (i || re(e)) {
    const l = i && Bs(e);
    let u = !1, d = !1;
    l && (u = !De(e), d = Ve(e), e = es(e)), r = new Array(e.length);
    for (let a = 0, h = e.length; a < h; a++)
      r[a] = t(
        u ? d ? Kt(ie(e[a])) : ie(e[a]) : e[a],
        a,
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
        (l, u) => t(l, u, void 0, o)
      );
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let u = 0, d = l.length; u < d; u++) {
        const a = l[u];
        r[u] = t(e[a], a, u, o);
      }
    }
  else
    r = [];
  return r;
}
const Ts = (e) => e ? Mr(e) ? rs(e) : Ts(e.parent) : null, Et = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Le(/* @__PURE__ */ Object.create(null), {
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
      ir(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = or.bind(e.proxy)),
    $watch: (e) => Rs
  })
), ps = (e, t) => e !== ee && !e.__isScriptSetup && W(e, t), Fo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: o, accessCache: i, type: l, appContext: u } = e;
    let d;
    if (t[0] !== "$") {
      const E = i[t];
      if (E !== void 0)
        switch (E) {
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
        if (ps(n, t))
          return i[t] = 1, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && W(d, t)
        )
          return i[t] = 3, o[t];
        if (s !== ee && W(s, t))
          return i[t] = 4, s[t];
        i[t] = 0;
      }
    }
    const a = Et[t];
    let h, y;
    if (a)
      return t === "$attrs" && ce(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (h = l.__cssModules) && (h = h[t])
    )
      return h;
    if (s !== ee && W(s, t))
      return i[t] = 4, s[t];
    if (
      // global properties
      y = u.config.globalProperties, W(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: o } = e;
    return ps(r, t) ? (r[t] = s, !0) : W(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, propsOptions: o, type: i }
  }, l) {
    let u, d;
    return !!(s[l] || ps(t, l) || (u = o[0]) && W(u, l) || W(n, l) || W(Et, l) || W(r.config.globalProperties, l) || (d = i.__cssModules) && d[l]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : W(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function ar() {
  return {
    app: null,
    config: {
      isNativeTag: Pn,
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
let Po = 0;
function $o(e, t) {
  return function(n, r = null) {
    Q(n) || (n = Le({}, n)), r != null && !te(r) && (r = null);
    const o = ar(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let u = !1;
    const d = o.app = {
      _uid: Po++,
      _component: n,
      _props: r,
      _container: null,
      _context: o,
      _instance: null,
      version: di,
      get config() {
        return o.config;
      },
      set config(a) {
      },
      use(a, ...h) {
        return i.has(a) || (a && Q(a.install) ? (i.add(a), a.install(d, ...h)) : Q(a) && (i.add(a), a(d, ...h))), d;
      },
      mixin(a) {
        return d;
      },
      component(a, h) {
        return h ? (o.components[a] = h, d) : o.components[a];
      },
      directive(a, h) {
        return h ? (o.directives[a] = h, d) : o.directives[a];
      },
      mount(a, h, y) {
        if (!u) {
          const E = d._ceVNode || $e(n, r);
          return E.appContext = o, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(E, a, y), u = !0, d._container = a, a.__vue_app__ = d, rs(E.component);
        }
      },
      onUnmount(a) {
        l.push(a);
      },
      unmount() {
        u && (ze(
          l,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(a, h) {
        return o.provides[a] = h, d;
      },
      runWithContext(a) {
        try {
          return a();
        } finally {
        }
      }
    };
    return d;
  };
}
const dr = {}, hr = () => Object.create(dr), pr = (e) => Object.getPrototypeOf(e) === dr;
function Do(e, t, s, n = !1) {
  const r = {}, o = hr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), gr(e, t, r, o);
  for (const i in e.propsOptions[0])
    i in r || (r[i] = void 0);
  s ? e.props = n ? r : ho(r) : e.type.props ? e.props = r : e.props = o, e.attrs = o;
}
function Lo(e, t, s, n) {
  const {
    props: r,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, l = B(r), [u] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const a = e.vnode.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        let y = a[h];
        if (ss(e.emitsOptions, y))
          continue;
        const E = t[y];
        if (u)
          if (W(o, y))
            E !== o[y] && (o[y] = E, d = !0);
          else {
            const I = He(y);
            r[I] = Ms(
              u,
              l,
              I,
              E,
              e,
              !1
            );
          }
        else
          E !== o[y] && (o[y] = E, d = !0);
      }
    }
  } else {
    gr(e, t, r, o) && (d = !0);
    let a;
    for (const h in l)
      (!t || // for camelCase
      !W(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = Xe(h)) === h || !W(t, a))) && (u ? s && // for camelCase
      (s[h] !== void 0 || // for kebab-case
      s[a] !== void 0) && (r[h] = Ms(
        u,
        l,
        h,
        void 0,
        e,
        !0
      )) : delete r[h]);
    if (o !== l)
      for (const h in o)
        (!t || !W(t, h)) && (delete o[h], d = !0);
  }
  d && Fe(e.attrs, "set", "");
}
function gr(e, t, s, n) {
  const [r, o] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let u in t) {
      if (wt(u))
        continue;
      const d = t[u];
      let a;
      r && W(r, a = He(u)) ? !o || !o.includes(a) ? s[a] = d : (l || (l = {}))[a] = d : ss(e.emitsOptions, u) || (!(u in n) || d !== n[u]) && (n[u] = d, i = !0);
    }
  if (o) {
    const u = B(s), d = l || ee;
    for (let a = 0; a < o.length; a++) {
      const h = o[a];
      s[h] = Ms(
        r,
        u,
        h,
        d[h],
        e,
        !W(d, h)
      );
    }
  }
  return i;
}
function Ms(e, t, s, n, r, o) {
  const i = e[s];
  if (i != null) {
    const l = W(i, "default");
    if (l && n === void 0) {
      const u = i.default;
      if (i.type !== Function && !i.skipFactory && Q(u)) {
        const { propsDefaults: d } = r;
        if (s in d)
          n = d[s];
        else {
          const a = Tr(r);
          n = d[s] = u.call(
            null,
            t
          ), a();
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
    ] && (n === "" || n === Xe(s)) && (n = !0));
  }
  return n;
}
function No(e, t, s = !1) {
  const n = t.propsCache, r = n.get(e);
  if (r)
    return r;
  const o = e.props, i = {}, l = [];
  if (!o)
    return te(e) && n.set(e, ot), ot;
  if (H(o))
    for (let d = 0; d < o.length; d++) {
      const a = He(o[d]);
      sn(a) && (i[a] = ee);
    }
  else if (o)
    for (const d in o) {
      const a = He(d);
      if (sn(a)) {
        const h = o[d], y = i[a] = H(h) || Q(h) ? { type: h } : Le({}, h), E = y.type;
        let I = !1, j = !0;
        if (H(E))
          for (let X = 0; X < E.length; ++X) {
            const D = E[X], Y = Q(D) && D.name;
            if (Y === "Boolean") {
              I = !0;
              break;
            } else Y === "String" && (j = !1);
          }
        else
          I = Q(E) && E.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = I, y[
          1
          /* shouldCastTrue */
        ] = j, (I || W(y, "default")) && l.push(a);
      }
    }
  const u = [i, l];
  return te(e) && n.set(e, u), u;
}
function sn(e) {
  return e[0] !== "$" && !wt(e);
}
const Ws = (e) => e === "_" || e === "_ctx" || e === "$stable", qs = (e) => H(e) ? e.map(Ie) : [Ie(e)], jo = (e, t, s) => {
  if (t._n)
    return t;
  const n = Co((...r) => qs(t(...r)), s);
  return n._c = !1, n;
}, mr = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (Ws(r)) continue;
    const o = e[r];
    if (Q(o))
      t[r] = jo(r, o, n);
    else if (o != null) {
      const i = qs(o);
      t[r] = () => i;
    }
  }
}, _r = (e, t) => {
  const s = qs(t);
  e.slots.default = () => s;
}, vr = (e, t, s) => {
  for (const n in t)
    (s || !Ws(n)) && (e[n] = t[n]);
}, ko = (e, t, s) => {
  const n = e.slots = hr();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (vr(n, t, s), s && kn(n, "_", r, !0)) : mr(t, n);
  } else t && _r(e, t);
}, Ho = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let o = !0, i = ee;
  if (n.shapeFlag & 32) {
    const l = t._;
    l ? s && l === 1 ? o = !1 : vr(r, t, s) : (o = !t.$stable, mr(t, r)), i = t;
  } else t && (_r(e, t), i = { default: 1 });
  if (o)
    for (const l in r)
      !Ws(l) && i[l] == null && delete r[l];
}, ye = Qo;
function Vo(e) {
  return Bo(e);
}
function Bo(e, t) {
  const s = Zt();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: o,
    createElement: i,
    createText: l,
    createComment: u,
    setText: d,
    setElementText: a,
    parentNode: h,
    nextSibling: y,
    setScopeId: E = Rs,
    insertStaticContent: I
  } = e, j = (c, f, p, v = null, g = null, m = null, S = void 0, b = null, x = !!f.dynamicChildren) => {
    if (c === f)
      return;
    c && !yt(c, f) && (v = se(c), be(c, g, m, !0), c = null), f.patchFlag === -2 && (x = !1, f.dynamicChildren = null);
    const { type: _, ref: R, shapeFlag: M } = f;
    switch (_) {
      case ns:
        X(c, f, p, v);
        break;
      case Be:
        D(c, f, p, v);
        break;
      case ms:
        c == null && Y(f, p, v, S);
        break;
      case z:
        is(
          c,
          f,
          p,
          v,
          g,
          m,
          S,
          b,
          x
        );
        break;
      default:
        M & 1 ? le(
          c,
          f,
          p,
          v,
          g,
          m,
          S,
          b,
          x
        ) : M & 6 ? Dt(
          c,
          f,
          p,
          v,
          g,
          m,
          S,
          b,
          x
        ) : (M & 64 || M & 128) && _.process(
          c,
          f,
          p,
          v,
          g,
          m,
          S,
          b,
          x,
          Z
        );
    }
    R != null && g ? Tt(R, c && c.ref, m, f || c, !f) : R == null && c && c.ref != null && Tt(c.ref, null, m, c, !0);
  }, X = (c, f, p, v) => {
    if (c == null)
      n(
        f.el = l(f.children),
        p,
        v
      );
    else {
      const g = f.el = c.el;
      f.children !== c.children && d(g, f.children);
    }
  }, D = (c, f, p, v) => {
    c == null ? n(
      f.el = u(f.children || ""),
      p,
      v
    ) : f.el = c.el;
  }, Y = (c, f, p, v) => {
    [c.el, c.anchor] = I(
      c.children,
      f,
      p,
      v,
      c.el,
      c.anchor
    );
  }, J = ({ el: c, anchor: f }, p, v) => {
    let g;
    for (; c && c !== f; )
      g = y(c), n(c, p, v), c = g;
    n(f, p, v);
  }, U = ({ el: c, anchor: f }) => {
    let p;
    for (; c && c !== f; )
      p = y(c), r(c), c = p;
    r(f);
  }, le = (c, f, p, v, g, m, S, b, x) => {
    if (f.type === "svg" ? S = "svg" : f.type === "math" && (S = "mathml"), c == null)
      pe(
        f,
        p,
        v,
        g,
        m,
        S,
        b,
        x
      );
    else {
      const _ = c.el && c.el._isVueCE ? c.el : null;
      try {
        _ && _._beginPatch(), dt(
          c,
          f,
          g,
          m,
          S,
          b,
          x
        );
      } finally {
        _ && _._endPatch();
      }
    }
  }, pe = (c, f, p, v, g, m, S, b) => {
    let x, _;
    const { props: R, shapeFlag: M, transition: A, dirs: L } = c;
    if (x = c.el = i(
      c.type,
      m,
      R && R.is,
      R
    ), M & 8 ? a(x, c.children) : M & 16 && Ne(
      c.children,
      x,
      null,
      v,
      g,
      gs(c, m),
      S,
      b
    ), L && qe(c, null, v, "created"), Qe(x, c, c.scopeId, S, v), R) {
      for (const q in R)
        q !== "value" && !wt(q) && o(x, q, null, R[q], m, v);
      "value" in R && o(x, "value", null, R.value, m), (_ = R.onVnodeBeforeMount) && Me(_, v, c);
    }
    L && qe(c, null, v, "beforeMount");
    const k = Ko(g, A);
    k && A.beforeEnter(x), n(x, f, p), ((_ = R && R.onVnodeMounted) || k || L) && ye(() => {
      _ && Me(_, v, c), k && A.enter(x), L && qe(c, null, v, "mounted");
    }, g);
  }, Qe = (c, f, p, v, g) => {
    if (p && E(c, p), v)
      for (let m = 0; m < v.length; m++)
        E(c, v[m]);
    if (g) {
      let m = g.subTree;
      if (f === m || xr(m.type) && (m.ssContent === f || m.ssFallback === f)) {
        const S = g.vnode;
        Qe(
          c,
          S,
          S.scopeId,
          S.slotScopeIds,
          g.parent
        );
      }
    }
  }, Ne = (c, f, p, v, g, m, S, b, x = 0) => {
    for (let _ = x; _ < c.length; _++) {
      const R = c[_] = b ? ke(c[_]) : Ie(c[_]);
      j(
        null,
        R,
        f,
        p,
        v,
        g,
        m,
        S,
        b
      );
    }
  }, dt = (c, f, p, v, g, m, S) => {
    const b = f.el = c.el;
    let { patchFlag: x, dynamicChildren: _, dirs: R } = f;
    x |= c.patchFlag & 16;
    const M = c.props || ee, A = f.props || ee;
    let L;
    if (p && Ge(p, !1), (L = A.onVnodeBeforeUpdate) && Me(L, p, f, c), R && qe(f, c, p, "beforeUpdate"), p && Ge(p, !0), (M.innerHTML && A.innerHTML == null || M.textContent && A.textContent == null) && a(b, ""), _ ? Ue(
      c.dynamicChildren,
      _,
      b,
      p,
      v,
      gs(f, g),
      m
    ) : S || gt(
      c,
      f,
      b,
      null,
      p,
      v,
      gs(f, g),
      m,
      !1
    ), x > 0) {
      if (x & 16)
        $t(b, M, A, p, g);
      else if (x & 2 && M.class !== A.class && o(b, "class", null, A.class, g), x & 4 && o(b, "style", M.style, A.style, g), x & 8) {
        const k = f.dynamicProps;
        for (let q = 0; q < k.length; q++) {
          const K = k[q], de = M[K], he = A[K];
          (he !== de || K === "value") && o(b, K, de, he, g, p);
        }
      }
      x & 1 && c.children !== f.children && a(b, f.children);
    } else !S && _ == null && $t(b, M, A, p, g);
    ((L = A.onVnodeUpdated) || R) && ye(() => {
      L && Me(L, p, f, c), R && qe(f, c, p, "updated");
    }, v);
  }, Ue = (c, f, p, v, g, m, S) => {
    for (let b = 0; b < f.length; b++) {
      const x = c[b], _ = f[b], R = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        x.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (x.type === z || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !yt(x, _) || // - In the case of a component, it could contain anything.
        x.shapeFlag & 198) ? h(x.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      j(
        x,
        _,
        R,
        null,
        v,
        g,
        m,
        S,
        !0
      );
    }
  }, $t = (c, f, p, v, g) => {
    if (f !== p) {
      if (f !== ee)
        for (const m in f)
          !wt(m) && !(m in p) && o(
            c,
            m,
            f[m],
            null,
            g,
            v
          );
      for (const m in p) {
        if (wt(m)) continue;
        const S = p[m], b = f[m];
        S !== b && m !== "value" && o(c, m, b, S, g, v);
      }
      "value" in p && o(c, "value", f.value, p.value, g);
    }
  }, is = (c, f, p, v, g, m, S, b, x) => {
    const _ = f.el = c ? c.el : l(""), R = f.anchor = c ? c.anchor : l("");
    let { patchFlag: M, dynamicChildren: A, slotScopeIds: L } = f;
    L && (b = b ? b.concat(L) : L), c == null ? (n(_, p, v), n(R, p, v), Ne(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      f.children || [],
      p,
      R,
      g,
      m,
      S,
      b,
      x
    )) : M > 0 && M & 64 && A && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (Ue(
      c.dynamicChildren,
      A,
      p,
      g,
      m,
      S,
      b
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (f.key != null || g && f === g.subTree) && yr(
      c,
      f,
      !0
      /* shallow */
    )) : gt(
      c,
      f,
      p,
      R,
      g,
      m,
      S,
      b,
      x
    );
  }, Dt = (c, f, p, v, g, m, S, b, x) => {
    f.slotScopeIds = b, c == null ? f.shapeFlag & 512 ? g.ctx.activate(
      f,
      p,
      v,
      S,
      x
    ) : ht(
      f,
      p,
      v,
      g,
      m,
      S,
      x
    ) : Ae(c, f, x);
  }, ht = (c, f, p, v, g, m, S) => {
    const b = c.component = ii(
      c,
      v,
      g
    );
    if (Oo(c) && (b.ctx.renderer = Z), li(b, !1, S), b.asyncDep) {
      if (g && g.registerDep(b, pt, S), !c.el) {
        const x = b.subTree = $e(Be);
        D(null, x, f, p), c.placeholder = x.el;
      }
    } else
      pt(
        b,
        c,
        f,
        p,
        g,
        m,
        S
      );
  }, Ae = (c, f, p) => {
    const v = f.component = c.component;
    if (zo(c, f, p))
      if (v.asyncDep && !v.asyncResolved) {
        Ze(v, f, p);
        return;
      } else
        v.next = f, v.update();
    else
      f.el = c.el, v.vnode = f;
  }, pt = (c, f, p, v, g, m, S) => {
    const b = () => {
      if (c.isMounted) {
        let { next: M, bu: A, u: L, parent: k, vnode: q } = c;
        {
          const Ce = br(c);
          if (Ce) {
            M && (M.el = q.el, Ze(c, M, S)), Ce.asyncDep.then(() => {
              c.isUnmounted || b();
            });
            return;
          }
        }
        let K = M, de;
        Ge(c, !1), M ? (M.el = q.el, Ze(c, M, S)) : M = q, A && kt(A), (de = M.props && M.props.onVnodeBeforeUpdate) && Me(de, k, M, q), Ge(c, !0);
        const he = rn(c), Se = c.subTree;
        c.subTree = he, j(
          Se,
          he,
          // parent may have changed if it's in a teleport
          h(Se.el),
          // anchor may have changed if it's in a fragment
          se(Se),
          c,
          g,
          m
        ), M.el = he.el, K === null && Xo(c, he.el), L && ye(L, g), (de = M.props && M.props.onVnodeUpdated) && ye(
          () => Me(de, k, M, q),
          g
        );
      } else {
        let M;
        const { el: A, props: L } = f, { bm: k, m: q, parent: K, root: de, type: he } = c, Se = Mt(f);
        Ge(c, !1), k && kt(k), !Se && (M = L && L.onVnodeBeforeMount) && Me(M, K, f), Ge(c, !0);
        {
          de.ce && // @ts-expect-error _def is private
          de.ce._def.shadowRoot !== !1 && de.ce._injectChildStyle(he);
          const Ce = c.subTree = rn(c);
          j(
            null,
            Ce,
            p,
            v,
            c,
            g,
            m
          ), f.el = Ce.el;
        }
        if (q && ye(q, g), !Se && (M = L && L.onVnodeMounted)) {
          const Ce = f;
          ye(
            () => Me(M, K, Ce),
            g
          );
        }
        (f.shapeFlag & 256 || K && Mt(K.vnode) && K.vnode.shapeFlag & 256) && c.a && ye(c.a, g), c.isMounted = !0, f = p = v = null;
      }
    };
    c.scope.on();
    const x = c.effect = new Gr(b);
    c.scope.off();
    const _ = c.update = x.run.bind(x), R = c.job = x.runIfDirty.bind(x);
    R.i = c, R.id = c.uid, x.scheduler = () => ir(R), Ge(c, !0), _();
  }, Ze = (c, f, p) => {
    f.component = c;
    const v = c.vnode.props;
    c.vnode = f, c.next = null, Lo(c, f.props, v, p), Ho(c, f.children, p), ut(), en(c), ft();
  }, gt = (c, f, p, v, g, m, S, b, x = !1) => {
    const _ = c && c.children, R = c ? c.shapeFlag : 0, M = f.children, { patchFlag: A, shapeFlag: L } = f;
    if (A > 0) {
      if (A & 128) {
        Lt(
          _,
          M,
          p,
          v,
          g,
          m,
          S,
          b,
          x
        );
        return;
      } else if (A & 256) {
        ls(
          _,
          M,
          p,
          v,
          g,
          m,
          S,
          b,
          x
        );
        return;
      }
    }
    L & 8 ? (R & 16 && V(_, g, m), M !== _ && a(p, M)) : R & 16 ? L & 16 ? Lt(
      _,
      M,
      p,
      v,
      g,
      m,
      S,
      b,
      x
    ) : V(_, g, m, !0) : (R & 8 && a(p, ""), L & 16 && Ne(
      M,
      p,
      v,
      g,
      m,
      S,
      b,
      x
    ));
  }, ls = (c, f, p, v, g, m, S, b, x) => {
    c = c || ot, f = f || ot;
    const _ = c.length, R = f.length, M = Math.min(_, R);
    let A;
    for (A = 0; A < M; A++) {
      const L = f[A] = x ? ke(f[A]) : Ie(f[A]);
      j(
        c[A],
        L,
        p,
        null,
        g,
        m,
        S,
        b,
        x
      );
    }
    _ > R ? V(
      c,
      g,
      m,
      !0,
      !1,
      M
    ) : Ne(
      f,
      p,
      v,
      g,
      m,
      S,
      b,
      x,
      M
    );
  }, Lt = (c, f, p, v, g, m, S, b, x) => {
    let _ = 0;
    const R = f.length;
    let M = c.length - 1, A = R - 1;
    for (; _ <= M && _ <= A; ) {
      const L = c[_], k = f[_] = x ? ke(f[_]) : Ie(f[_]);
      if (yt(L, k))
        j(
          L,
          k,
          p,
          null,
          g,
          m,
          S,
          b,
          x
        );
      else
        break;
      _++;
    }
    for (; _ <= M && _ <= A; ) {
      const L = c[M], k = f[A] = x ? ke(f[A]) : Ie(f[A]);
      if (yt(L, k))
        j(
          L,
          k,
          p,
          null,
          g,
          m,
          S,
          b,
          x
        );
      else
        break;
      M--, A--;
    }
    if (_ > M) {
      if (_ <= A) {
        const L = A + 1, k = L < R ? f[L].el : v;
        for (; _ <= A; )
          j(
            null,
            f[_] = x ? ke(f[_]) : Ie(f[_]),
            p,
            k,
            g,
            m,
            S,
            b,
            x
          ), _++;
      }
    } else if (_ > A)
      for (; _ <= M; )
        be(c[_], g, m, !0), _++;
    else {
      const L = _, k = _, q = /* @__PURE__ */ new Map();
      for (_ = k; _ <= A; _++) {
        const ge = f[_] = x ? ke(f[_]) : Ie(f[_]);
        ge.key != null && q.set(ge.key, _);
      }
      let K, de = 0;
      const he = A - k + 1;
      let Se = !1, Ce = 0;
      const _t = new Array(he);
      for (_ = 0; _ < he; _++) _t[_] = 0;
      for (_ = L; _ <= M; _++) {
        const ge = c[_];
        if (de >= he) {
          be(ge, g, m, !0);
          continue;
        }
        let Te;
        if (ge.key != null)
          Te = q.get(ge.key);
        else
          for (K = k; K <= A; K++)
            if (_t[K - k] === 0 && yt(ge, f[K])) {
              Te = K;
              break;
            }
        Te === void 0 ? be(ge, g, m, !0) : (_t[Te - k] = _ + 1, Te >= Ce ? Ce = Te : Se = !0, j(
          ge,
          f[Te],
          p,
          null,
          g,
          m,
          S,
          b,
          x
        ), de++);
      }
      const Ys = Se ? Uo(_t) : ot;
      for (K = Ys.length - 1, _ = he - 1; _ >= 0; _--) {
        const ge = k + _, Te = f[ge], Js = f[ge + 1], zs = ge + 1 < R ? (
          // #13559, fallback to el placeholder for unresolved async component
          Js.el || Js.placeholder
        ) : v;
        _t[_] === 0 ? j(
          null,
          Te,
          p,
          zs,
          g,
          m,
          S,
          b,
          x
        ) : Se && (K < 0 || _ !== Ys[K] ? We(Te, p, zs, 2) : K--);
      }
    }
  }, We = (c, f, p, v, g = null) => {
    const { el: m, type: S, transition: b, children: x, shapeFlag: _ } = c;
    if (_ & 6) {
      We(c.component.subTree, f, p, v);
      return;
    }
    if (_ & 128) {
      c.suspense.move(f, p, v);
      return;
    }
    if (_ & 64) {
      S.move(c, f, p, Z);
      return;
    }
    if (S === z) {
      n(m, f, p);
      for (let M = 0; M < x.length; M++)
        We(x[M], f, p, v);
      n(c.anchor, f, p);
      return;
    }
    if (S === ms) {
      J(c, f, p);
      return;
    }
    if (v !== 2 && _ & 1 && b)
      if (v === 0)
        b.beforeEnter(m), n(m, f, p), ye(() => b.enter(m), g);
      else {
        const { leave: M, delayLeave: A, afterLeave: L } = b, k = () => {
          c.ctx.isUnmounted ? r(m) : n(m, f, p);
        }, q = () => {
          m._isLeaving && m[Eo](
            !0
            /* cancelled */
          ), M(m, () => {
            k(), L && L();
          });
        };
        A ? A(m, k, q) : q();
      }
    else
      n(m, f, p);
  }, be = (c, f, p, v = !1, g = !1) => {
    const {
      type: m,
      props: S,
      ref: b,
      children: x,
      dynamicChildren: _,
      shapeFlag: R,
      patchFlag: M,
      dirs: A,
      cacheIndex: L
    } = c;
    if (M === -2 && (g = !1), b != null && (ut(), Tt(b, null, p, c, !0), ft()), L != null && (f.renderCache[L] = void 0), R & 256) {
      f.ctx.deactivate(c);
      return;
    }
    const k = R & 1 && A, q = !Mt(c);
    let K;
    if (q && (K = S && S.onVnodeBeforeUnmount) && Me(K, f, c), R & 6)
      T(c.component, p, v);
    else {
      if (R & 128) {
        c.suspense.unmount(p, v);
        return;
      }
      k && qe(c, null, f, "beforeUnmount"), R & 64 ? c.type.remove(
        c,
        f,
        p,
        Z,
        v
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (m !== z || M > 0 && M & 64) ? V(
        _,
        f,
        p,
        !1,
        !0
      ) : (m === z && M & 384 || !g && R & 16) && V(x, f, p), v && mt(c);
    }
    (q && (K = S && S.onVnodeUnmounted) || k) && ye(() => {
      K && Me(K, f, c), k && qe(c, null, f, "unmounted");
    }, p);
  }, mt = (c) => {
    const { type: f, el: p, anchor: v, transition: g } = c;
    if (f === z) {
      P(p, v);
      return;
    }
    if (f === ms) {
      U(c);
      return;
    }
    const m = () => {
      r(p), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (c.shapeFlag & 1 && g && !g.persisted) {
      const { leave: S, delayLeave: b } = g, x = () => S(p, m);
      b ? b(c.el, m, x) : x();
    } else
      m();
  }, P = (c, f) => {
    let p;
    for (; c !== f; )
      p = y(c), r(c), c = p;
    r(f);
  }, T = (c, f, p) => {
    const { bum: v, scope: g, job: m, subTree: S, um: b, m: x, a: _ } = c;
    nn(x), nn(_), v && kt(v), g.stop(), m && (m.flags |= 8, be(S, c, f, p)), b && ye(b, f), ye(() => {
      c.isUnmounted = !0;
    }, f);
  }, V = (c, f, p, v = !1, g = !1, m = 0) => {
    for (let S = m; S < c.length; S++)
      be(c[S], f, p, v, g);
  }, se = (c) => {
    if (c.shapeFlag & 6)
      return se(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const f = y(c.anchor || c.el), p = f && f[To];
    return p ? y(p) : f;
  };
  let w = !1;
  const $ = (c, f, p) => {
    c == null ? f._vnode && be(f._vnode, null, null, !0) : j(
      f._vnode || null,
      c,
      f,
      null,
      null,
      null,
      p
    ), f._vnode = c, w || (w = !0, en(), cr(), w = !1);
  }, Z = {
    p: j,
    um: be,
    m: We,
    r: mt,
    mt: ht,
    mc: Ne,
    pc: gt,
    pbc: Ue,
    n: se,
    o: e
  };
  return {
    render: $,
    hydrate: void 0,
    createApp: $o($)
  };
}
function gs({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Ge({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ko(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function yr(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (H(n) && H(r))
    for (let o = 0; o < n.length; o++) {
      const i = n[o];
      let l = r[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[o] = ke(r[o]), l.el = i.el), !s && l.patchFlag !== -2 && yr(i, l)), l.type === ns && // avoid cached text nodes retaining detached dom nodes
      l.patchFlag !== -1 && (l.el = i.el), l.type === Be && !l.el && (l.el = i.el);
    }
}
function Uo(e) {
  const t = e.slice(), s = [0];
  let n, r, o, i, l;
  const u = e.length;
  for (n = 0; n < u; n++) {
    const d = e[n];
    if (d !== 0) {
      if (r = s[s.length - 1], e[r] < d) {
        t[n] = r, s.push(n);
        continue;
      }
      for (o = 0, i = s.length - 1; o < i; )
        l = o + i >> 1, e[s[l]] < d ? o = l + 1 : i = l;
      d < e[s[o]] && (o > 0 && (t[n] = s[o - 1]), s[o] = n);
    }
  }
  for (o = s.length, i = s[o - 1]; o-- > 0; )
    s[o] = i, i = t[i];
  return s;
}
function br(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : br(t);
}
function nn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Wo = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${He(t)}Modifiers`] || e[`${Xe(t)}Modifiers`];
function qo(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || ee;
  let r = s;
  const o = t.startsWith("update:"), i = o && Wo(n, t.slice(7));
  i && (i.trim && (r = s.map((a) => re(a) ? a.trim() : a)), i.number && (r = s.map($s)));
  let l, u = n[l = cs(t)] || // also try camelCase event handler (#2249)
  n[l = cs(He(t))];
  !u && o && (u = n[l = cs(Xe(t))]), u && ze(
    u,
    e,
    6,
    r
  );
  const d = n[l + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, ze(
      d,
      e,
      6,
      r
    );
  }
}
function Go(e, t, s = !1) {
  const n = t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const o = e.emits;
  let i = {};
  return o ? (H(o) ? o.forEach((l) => i[l] = null) : Le(i, o), te(e) && n.set(e, i), i) : (te(e) && n.set(e, null), null);
}
function ss(e, t) {
  return !e || !zt(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), W(e, t[0].toLowerCase() + t.slice(1)) || W(e, Xe(t)) || W(e, t));
}
function rn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [o],
    slots: i,
    attrs: l,
    emit: u,
    render: d,
    renderCache: a,
    props: h,
    data: y,
    setupState: E,
    ctx: I,
    inheritAttrs: j
  } = e, X = Wt(e);
  let D, Y;
  try {
    if (s.shapeFlag & 4) {
      const U = r || n, le = U;
      D = Ie(
        d.call(
          le,
          U,
          a,
          h,
          E,
          y,
          I
        )
      ), Y = l;
    } else {
      const U = t;
      D = Ie(
        U.length > 1 ? U(
          h,
          { attrs: l, slots: i, emit: u }
        ) : U(
          h,
          null
        )
      ), Y = t.props ? l : Yo(l);
    }
  } catch (U) {
    It.length = 0, ts(U, e, 1), D = $e(Be);
  }
  let J = D;
  if (Y && j !== !1) {
    const U = Object.keys(Y), { shapeFlag: le } = J;
    U.length && le & 7 && (o && U.some(Fs) && (Y = Jo(
      Y,
      o
    )), J = at(J, Y, !1, !0));
  }
  return s.dirs && (J = at(J, null, !1, !0), J.dirs = J.dirs ? J.dirs.concat(s.dirs) : s.dirs), s.transition && Us(J, s.transition), D = J, Wt(X), D;
}
const Yo = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || zt(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Jo = (e, t) => {
  const s = {};
  for (const n in e)
    (!Fs(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function zo(e, t, s) {
  const { props: n, children: r, component: o } = e, { props: i, children: l, patchFlag: u } = t, d = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return n ? on(n, i, d) : !!i;
    if (u & 8) {
      const a = t.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        const y = a[h];
        if (i[y] !== n[y] && !ss(d, y))
          return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable) ? !0 : n === i ? !1 : n ? i ? on(n, i, d) : !0 : !!i;
  return !1;
}
function on(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const o = n[r];
    if (t[o] !== e[o] && !ss(s, o))
      return !0;
  }
  return !1;
}
function Xo({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const xr = (e) => e.__isSuspense;
function Qo(e, t) {
  t && t.pendingBranch ? H(e) ? t.effects.push(...e) : t.effects.push(e) : So(e);
}
const z = Symbol.for("v-fgt"), ns = Symbol.for("v-txt"), Be = Symbol.for("v-cmt"), ms = Symbol.for("v-stc"), It = [];
let _e = null;
function O(e = !1) {
  It.push(_e = e ? null : []);
}
function Zo() {
  It.pop(), _e = It[It.length - 1] || null;
}
let Ft = 1;
function ln(e, t = !1) {
  Ft += e, e < 0 && _e && t && (_e.hasOnce = !0);
}
function wr(e) {
  return e.dynamicChildren = Ft > 0 ? _e || ot : null, Zo(), Ft > 0 && _e && _e.push(e), e;
}
function F(e, t, s, n, r, o) {
  return wr(
    C(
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
function ei(e, t, s, n, r) {
  return wr(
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
function Sr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function yt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Cr = ({ key: e }) => e ?? null, Ht = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? re(e) || ve(e) || Q(e) ? { i: xe, r: e, k: t, f: !!s } : e : null);
function C(e, t = null, s = null, n = 0, r = null, o = e === z ? 0 : 1, i = !1, l = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Cr(t),
    ref: t && Ht(t),
    scopeId: fr,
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
    ctx: xe
  };
  return l ? (Gs(u, s), o & 128 && e.normalize(u)) : s && (u.shapeFlag |= re(s) ? 8 : 16), Ft > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  _e && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && _e.push(u), u;
}
const $e = ti;
function ti(e, t = null, s = null, n = 0, r = null, o = !1) {
  if ((!e || e === Ro) && (e = Be), Sr(e)) {
    const l = at(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && Gs(l, s), Ft > 0 && !o && _e && (l.shapeFlag & 6 ? _e[_e.indexOf(e)] = l : _e.push(l)), l.patchFlag = -2, l;
  }
  if (ai(e) && (e = e.__vccOpts), t) {
    t = si(t);
    let { class: l, style: u } = t;
    l && !re(l) && (t.class = Ye(l)), te(u) && (Ks(u) && !H(u) && (u = Le({}, u)), t.style = Ds(u));
  }
  const i = re(e) ? 1 : xr(e) ? 128 : Mo(e) ? 64 : te(e) ? 4 : Q(e) ? 2 : 0;
  return C(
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
function si(e) {
  return e ? Ks(e) || pr(e) ? Le({}, e) : e : null;
}
function at(e, t, s = !1, n = !1) {
  const { props: r, ref: o, patchFlag: i, children: l, transition: u } = e, d = t ? ni(r || {}, t) : r, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Cr(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && o ? H(o) ? o.concat(Ht(t)) : [o, Ht(t)] : Ht(t)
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
    patchFlag: t && e.type !== z ? i === -1 ? 16 : i | 16 : i,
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
    ssContent: e.ssContent && at(e.ssContent),
    ssFallback: e.ssFallback && at(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && n && Us(
    a,
    u.clone(a)
  ), a;
}
function xt(e = " ", t = 0) {
  return $e(ns, null, e, t);
}
function ne(e = "", t = !1) {
  return t ? (O(), ei(Be, null, e)) : $e(Be, null, e);
}
function Ie(e) {
  return e == null || typeof e == "boolean" ? $e(Be) : H(e) ? $e(
    z,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Sr(e) ? ke(e) : $e(ns, null, String(e));
}
function ke(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : at(e);
}
function Gs(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (H(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Gs(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !pr(t) ? t._ctx = xe : r === 3 && xe && (xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Q(t) ? (t = { default: t, _ctx: xe }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [xt(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function ni(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Ye([t.class, n.class]));
      else if (r === "style")
        t.style = Ds([t.style, n.style]);
      else if (zt(r)) {
        const o = t[r], i = n[r];
        i && o !== i && !(H(o) && o.includes(i)) && (t[r] = o ? [].concat(o, i) : i);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function Me(e, t, s, n = null) {
  ze(e, t, 7, [
    s,
    n
  ]);
}
const ri = ar();
let oi = 0;
function ii(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || ri, o = {
    uid: oi++,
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
    scope: new qr(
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
    propsOptions: No(n, r),
    emitsOptions: Go(n, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ee,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: ee,
    data: ee,
    props: ee,
    attrs: ee,
    slots: ee,
    refs: ee,
    setupState: ee,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = qo.bind(null, o), e.ce && e.ce(o), o;
}
let Gt = null, Yt, Es;
{
  const e = Zt(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (o) => {
      r.length > 1 ? r.forEach((i) => i(o)) : r[0](o);
    };
  };
  Yt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => Gt = s
  ), Es = t(
    "__VUE_SSR_SETTERS__",
    (s) => Er = s
  );
}
const Tr = (e) => {
  const t = Gt;
  return Yt(e), e.scope.on(), () => {
    e.scope.off(), Yt(t);
  };
}, cn = () => {
  Gt && Gt.scope.off(), Yt(null);
};
function Mr(e) {
  return e.vnode.shapeFlag & 4;
}
let Er = !1;
function li(e, t = !1, s = !1) {
  t && Es(t);
  const { props: n, children: r } = e.vnode, o = Mr(e);
  Do(e, n, o, t), ko(e, r, s || t);
  const i = o ? ci(e, t) : void 0;
  return t && Es(!1), i;
}
function ci(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Fo);
  const { setup: n } = s;
  if (n) {
    ut();
    const r = e.setupContext = n.length > 1 ? fi(e) : null, o = Tr(e), i = Pt(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), l = Dn(i);
    if (ft(), o(), (l || e.sp) && !Mt(e) && Ao(e), l) {
      if (i.then(cn, cn), t)
        return i.then((u) => {
          un(e, u);
        }).catch((u) => {
          ts(u, e, 0);
        });
      e.asyncDep = i;
    } else
      un(e, i);
  } else
    Ir(e);
}
function un(e, t, s) {
  Q(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : te(t) && (e.setupState = nr(t)), Ir(e);
}
function Ir(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || Rs);
}
const ui = {
  get(e, t) {
    return ce(e, "get", ""), e[t];
  }
};
function fi(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, ui),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function rs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(nr(po(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Et)
        return Et[s](e);
    },
    has(t, s) {
      return s in t || s in Et;
    }
  })) : e.proxy;
}
function ai(e) {
  return Q(e) && "__vccOpts" in e;
}
const tt = (e, t) => bo(e, t, Er), di = "3.5.24";
/**
* @vue/runtime-dom v3.5.24
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Is;
const fn = typeof window < "u" && window.trustedTypes;
if (fn)
  try {
    Is = /* @__PURE__ */ fn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ar = Is ? (e) => Is.createHTML(e) : (e) => e, hi = "http://www.w3.org/2000/svg", pi = "http://www.w3.org/1998/Math/MathML", Re = typeof document < "u" ? document : null, an = Re && /* @__PURE__ */ Re.createElement("template"), gi = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? Re.createElementNS(hi, e) : t === "mathml" ? Re.createElementNS(pi, e) : s ? Re.createElement(e, { is: s }) : Re.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => Re.createTextNode(e),
  createComment: (e) => Re.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Re.querySelector(e),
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
      an.innerHTML = Ar(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const l = an.content;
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
}, mi = Symbol("_vtc");
function _i(e, t, s) {
  const n = e[mi];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Jt = Symbol("_vod"), Or = Symbol("_vsh"), vi = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[Jt] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : bt(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: n }) {
    !t != !s && (n ? t ? (n.beforeEnter(e), bt(e, !0), n.enter(e)) : n.leave(e, () => {
      bt(e, !1);
    }) : bt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    bt(e, t);
  }
};
function bt(e, t) {
  e.style.display = t ? e[Jt] : "none", e[Or] = !t;
}
const yi = Symbol(""), bi = /(?:^|;)\s*display\s*:/;
function xi(e, t, s) {
  const n = e.style, r = re(s);
  let o = !1;
  if (s && !r) {
    if (t)
      if (re(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          s[l] == null && Vt(n, l, "");
        }
      else
        for (const i in t)
          s[i] == null && Vt(n, i, "");
    for (const i in s)
      i === "display" && (o = !0), Vt(n, i, s[i]);
  } else if (r) {
    if (t !== s) {
      const i = n[yi];
      i && (s += ";" + i), n.cssText = s, o = bi.test(s);
    }
  } else t && e.removeAttribute("style");
  Jt in e && (e[Jt] = o ? n.display : "", e[Or] && (n.display = "none"));
}
const dn = /\s*!important$/;
function Vt(e, t, s) {
  if (H(s))
    s.forEach((n) => Vt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = wi(e, t);
    dn.test(s) ? e.setProperty(
      Xe(n),
      s.replace(dn, ""),
      "important"
    ) : e[n] = s;
  }
}
const hn = ["Webkit", "Moz", "ms"], _s = {};
function wi(e, t) {
  const s = _s[t];
  if (s)
    return s;
  let n = He(t);
  if (n !== "filter" && n in e)
    return _s[t] = n;
  n = jn(n);
  for (let r = 0; r < hn.length; r++) {
    const o = hn[r] + n;
    if (o in e)
      return _s[t] = o;
  }
  return t;
}
const pn = "http://www.w3.org/1999/xlink";
function gn(e, t, s, n, r, o = Wr(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(pn, t.slice(6, t.length)) : e.setAttributeNS(pn, t, s) : s == null || o && !Hn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : Ke(s) ? String(s) : s
  );
}
function mn(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Ar(s) : s);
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
    l === "boolean" ? s = Hn(s) : s == null && l === "string" ? (s = "", i = !0) : l === "number" && (s = 0, i = !0);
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
function Si(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const _n = Symbol("_vei");
function Ci(e, t, s, n, r = null) {
  const o = e[_n] || (e[_n] = {}), i = o[t];
  if (n && i)
    i.value = n;
  else {
    const [l, u] = Ti(t);
    if (n) {
      const d = o[t] = Ii(
        n,
        r
      );
      rt(e, l, d, u);
    } else i && (Si(e, l, i, u), o[t] = void 0);
  }
}
const vn = /(?:Once|Passive|Capture)$/;
function Ti(e) {
  let t;
  if (vn.test(e)) {
    t = {};
    let n;
    for (; n = e.match(vn); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Xe(e.slice(2)), t];
}
let vs = 0;
const Mi = /* @__PURE__ */ Promise.resolve(), Ei = () => vs || (Mi.then(() => vs = 0), vs = Date.now());
function Ii(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    ze(
      Ai(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = Ei(), s;
}
function Ai(e, t) {
  if (H(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (r) => !r._stopped && n && n(r)
    );
  } else
    return t;
}
const yn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Oi = (e, t, s, n, r, o) => {
  const i = r === "svg";
  t === "class" ? _i(e, n, i) : t === "style" ? xi(e, s, n) : zt(t) ? Fs(t) || Ci(e, t, s, n, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ri(e, t, n, i)) ? (mn(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && gn(e, t, n, i, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !re(n)) ? mn(e, He(t), n, o, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), gn(e, t, n, i));
};
function Ri(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && yn(t) && Q(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return yn(t) && re(s) ? !1 : t in e;
}
const bn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return H(t) ? (s) => kt(t, s) : t;
};
function Fi(e) {
  e.target.composing = !0;
}
function xn(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ys = Symbol("_assign");
function wn(e, t, s) {
  return t && (e = e.trim()), s && (e = $s(e)), e;
}
const Sn = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, r) {
    e[ys] = bn(r);
    const o = n || r.props && r.props.type === "number";
    rt(e, t ? "change" : "input", (i) => {
      i.target.composing || e[ys](wn(e.value, s, o));
    }), (s || o) && rt(e, "change", () => {
      e.value = wn(e.value, s, o);
    }), t || (rt(e, "compositionstart", Fi), rt(e, "compositionend", xn), rt(e, "change", xn));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: r, number: o } }, i) {
    if (e[ys] = bn(i), e.composing) return;
    const l = (o || e.type === "number") && !/^0\d/.test(e.value) ? $s(e.value) : e.value, u = t ?? "";
    l !== u && (document.activeElement === e && e.type !== "range" && (n && t === s || r && e.value.trim() === u) || (e.value = u));
  }
}, Pi = ["ctrl", "shift", "alt", "meta"], $i = {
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
  exact: (e, t) => Pi.some((s) => e[`${s}Key`] && !t.includes(s))
}, Cn = (e, t) => {
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = (r, ...o) => {
    for (let i = 0; i < t.length; i++) {
      const l = $i[t[i]];
      if (l && l(r, t)) return;
    }
    return e(r, ...o);
  });
}, Di = /* @__PURE__ */ Le({ patchProp: Oi }, gi);
let Tn;
function Li() {
  return Tn || (Tn = Vo(Di));
}
const Ni = (...e) => {
  const t = Li().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = ki(n);
    if (!r) return;
    const o = t._component;
    !Q(o) && !o.render && !o.template && (o.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const i = s(r, !1, ji(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), i;
  }, t;
};
function ji(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ki(e) {
  return re(e) ? document.querySelector(e) : e;
}
const Hi = 4e3, Mn = /* @__PURE__ */ new Map(), os = [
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
], Rr = /(?:没有|没|未曾|不曾|并非|不是|不在|不去|别去)[^，,。！？；\n]{0,6}$/, Fr = /* @__PURE__ */ new Set([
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
function Pe(e, t) {
  let s = e.indexOf(t);
  for (; s !== -1; ) {
    const n = e.slice(Math.max(0, s - 8), s);
    if (!Rr.test(n)) return !0;
    s = e.indexOf(t, s + t.length);
  }
  return !1;
}
function Vi(e, t) {
  if (!t) return 0;
  let s = 0, n = e.indexOf(t);
  for (; n !== -1; ) {
    const r = e.slice(Math.max(0, n - 8), n);
    Rr.test(r) || s++, n = e.indexOf(t, n + t.length);
  }
  return s;
}
function Pr(e) {
  const t = [...new Set(e.map((n) => n.toLowerCase().trim()).filter(Boolean))], s = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = /* @__PURE__ */ new Set();
    for (const o of os)
      if (o.some((i) => n.includes(i) || i.includes(n)))
        for (const i of o) i !== n && r.add(i);
    if (/^[\u4e00-\u9fff]{3,}$/.test(n))
      for (let o = 0; o < n.length - 1; o++) {
        const i = n.slice(o, o + 2);
        Fr.has(i) || r.add(i);
      }
    s.set(n, [...r]);
  }
  return { exact: t, expanded: s };
}
const Bt = os.length, As = 68, Bi = Bt + As;
function En(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Ki(e) {
  let t = 0;
  for (let s = 0; s < e.length; s++) t += e[s] * e[s];
  if (t = Math.sqrt(t), t > 0) {
    const s = new Float32Array(e.length);
    for (let n = 0; n < e.length; n++) s[n] = e[n] / t;
    return s;
  }
  return e;
}
function Ui(e, t, s) {
  if (e.size >= Hi) {
    const n = e.keys().next().value;
    n !== void 0 && e.delete(n);
  }
  e.set(t, s);
}
function In(e) {
  const t = e.toLowerCase(), s = Mn.get(t);
  if (s) return s;
  const n = new Float32Array(Bi);
  for (let l = 0; l < Bt; l++) {
    const u = os[l];
    let d = 0;
    for (const a of u)
      Pe(t, a) && (d += 1);
    d > 0 && (n[l] = 1.6 * (1 + Math.log1p(d)));
  }
  const r = t.replace(/[^\u4e00-\u9fff]/g, "");
  for (let l = 0; l < r.length - 1; l++) {
    const u = r.slice(l, l + 2);
    if (Fr.has(u)) continue;
    const d = En(u), a = Bt + d % As, h = d & 1 ? -1 : 1;
    n[a] += h * 0.7;
  }
  const o = t.match(/[a-z0-9]{2,}/g) ?? [];
  for (const l of o) {
    const u = En(l), d = Bt + u % As, a = u & 1 ? -1 : 1;
    n[d] += a * 0.9;
  }
  const i = Ki(n);
  return Ui(Mn, t, i), i;
}
function Wi(e, t) {
  const s = Math.min(e.length, t.length);
  let n = 0;
  for (let r = 0; r < s; r++) n += e[r] * t[r];
  return n;
}
function qi(e) {
  return e.map((t) => {
    const s = t.sources.filter((i) => i.origin !== "image_model").map((i) => i.text).join(`
`).toLowerCase(), n = t.sources.filter((i) => i.origin === "image_model").map((i) => i.text).join(`
`).toLowerCase(), r = t.generated.toLowerCase(), o = Math.max(1, s.length + n.length * 0.5 + r.length * 0.25);
    return { memory: t, original: s, image: n, generated: r, len: o };
  });
}
function Gi(e, t, s, n) {
  return e.flatMap(({ memory: r, original: o, image: i, generated: l }) => {
    const u = t.reduce((d, a) => {
      if (o.includes(a)) return d + 4;
      if (i.includes(a)) return d + 2;
      if (l.includes(a)) return d + 1;
      if (n === "synonym") {
        const h = s.get(a) ?? [];
        if (h.some((y) => Pe(o, y))) return d + 2.5;
        if (h.some((y) => Pe(i, y))) return d + 1.2;
        if (h.some((y) => Pe(l, y))) return d + 0.5;
      }
      return d;
    }, 0);
    return u > 0 ? [{ memory: r, score: u, bm25Score: u, semanticScore: 0 }] : [];
  }).sort((r, o) => o.score - r.score || o.memory.date.localeCompare(r.memory.date));
}
function Yi(e, t, s) {
  const n = e.length, r = e.reduce((u, d) => u + d.len, 0) / n, o = 1.5, i = 0.75, l = /* @__PURE__ */ new Map();
  for (const u of t) {
    let d = 0;
    const a = s.get(u) ?? [];
    for (const h of e)
      (h.original.includes(u) || h.image.includes(u) || h.generated.includes(u) || a.some((y) => Pe(h.original, y) || Pe(h.image, y))) && d++;
    l.set(u, d);
  }
  return e.map((u) => {
    let d = 0;
    const a = 1 - i + i * (u.len / r);
    for (const h of t) {
      const y = l.get(h) ?? 0, E = Math.log(1 + (n - y + 0.5) / (y + 0.5)), I = u.original.includes(h) ? Math.max(1, Vi(u.original, h)) : 0, j = u.image.includes(h) ? 1 : 0, X = u.generated.includes(h) ? 1 : 0;
      let D = I * 4 + j * 1.8 + X * 0.8;
      if (I === 0) {
        const Y = s.get(h) ?? [];
        let J = 0, U = 0, le = 0;
        for (const pe of Y)
          Pe(u.original, pe) ? J++ : Pe(u.image, pe) ? U++ : Pe(u.generated, pe) && le++;
        D += Math.min(2, J) * 2.4 + Math.min(1, U) * 1.1 + Math.min(1, le) * 0.4;
      }
      D > 0 && (d += E * (D * (o + 1) / (D + o * a)));
    }
    return d;
  });
}
function Ji(e, t, s, n) {
  const r = e.filter(
    (a) => a.bm25Score > 0 || a.semanticScore >= t
  );
  if (!r.length) return [];
  const o = 60, i = [...r].sort((a, h) => h.bm25Score - a.bm25Score || h.semanticScore - a.semanticScore), l = [...r].sort((a, h) => h.semanticScore - a.semanticScore || h.bm25Score - a.bm25Score), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  return i.forEach((a, h) => u.set(a.memory.id, h + 1)), l.forEach((a, h) => d.set(a.memory.id, h + 1)), r.map((a) => {
    const h = u.get(a.memory.id) ?? r.length, y = d.get(a.memory.id) ?? r.length, E = a.bm25Score > 0 ? s / (o + h) : 0, I = a.semanticScore > 0.08 ? n / (o + y) : 0, j = E + I + a.bm25Score * 5e-4 + Math.max(0, a.semanticScore) * 1e-3;
    return {
      memory: a.memory,
      score: j,
      bm25Score: a.bm25Score,
      semanticScore: a.semanticScore
    };
  }).sort((a, h) => h.score - a.score || h.memory.date.localeCompare(a.memory.date));
}
function zi(e, t, s = "hybrid") {
  const { exact: n, expanded: r } = Pr(t);
  if (!n.length || !e.length) return [];
  const o = qi(e);
  if (s === "keyword" || s === "synonym")
    return Gi(o, n, r, s);
  const i = Yi(o, n, r), l = In(n.join(" ")), u = o.map((d, a) => {
    const h = d.original || d.image || d.generated, y = Wi(l, In(h));
    return { memory: d.memory, bm25Score: i[a], semanticScore: y };
  });
  return Ji(u, 0.22, 0.68, 0.32);
}
async function Xi(e, t, s = "hybrid") {
  return zi(e, t, s);
}
const An = /* @__PURE__ */ new WeakMap();
function Qi(e) {
  const t = An.get(e);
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
  return An.set(e, s), s;
}
function Zi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (s.length < 2) continue;
    const n = os.find((i) => i.includes(s)), r = (n == null ? void 0 : n[0]) ?? s, o = t.get(r) ?? { exact: [], aliases: n ?? [] };
    o.exact.push(s), t.set(r, o);
  }
  return [...t.values()].sort((s, n) => n.exact[0].length - s.exact[0].length);
}
function On(e, t, s) {
  for (const n of t)
    for (let r = e.indexOf(n); r !== -1; r = e.indexOf(n, r + 1)) {
      const o = r + n.length;
      if (!s.some((i) => r < i.end && i.start < o))
        return s.push({ start: r, end: o }), !0;
    }
  return !1;
}
function Rn(e, t) {
  const s = [];
  let n = 0;
  for (const r of t)
    On(e.folded, r.exact, s) ? n++ : On(e.folded, r.aliases, s);
  return s.length >= 2 ? s.length * (t.length + 1) + n : 0;
}
function el(e, t, s, n, r) {
  if (r <= 3) return null;
  const o = Zi(n);
  if (o.length < 2) return null;
  const i = Math.min(6, r, s.length + 1) - 1, l = new Set(s.slice(0, i + 1).map((y) => y.id)), u = Qi(e), d = s[i];
  let a = 0;
  if (d)
    for (const y of u.get(d.id) ?? [])
      a = Math.max(a, Rn(y, o));
  let h = null;
  for (const y of t)
    if (!l.has(y.id))
      for (const E of u.get(y.id) ?? []) {
        const I = Rn(E, o);
        I > a && (a = I, h = { memory: y, fragment: E });
      }
  return h ? {
    slot: i,
    memory: h.memory,
    excerpt: h.fragment.source.text.slice(h.fragment.start, h.fragment.end).trim().slice(0, 500)
  } : null;
}
function $r(e) {
  var o, i, l, u, d, a, h, y, E;
  const t = [], s = (I, j, X) => {
    if (typeof j == "string" && j.trim())
      for (let D = 0; D < j.length; D += 8e3) t.push({ field: j.length > 8e3 ? `${I}_part_${D / 8e3}` : I, text: j.slice(D, D + 8e3), origin: X });
  };
  s("user_note", e.note, "user"), s("user_supplement", e.extra, "user");
  for (const [I, j] of (e.chat ?? []).slice(0, 100).entries()) j.role === "me" && s(`user_turn_${I}`, j.text, "user");
  s("user_mood", (o = e.mood) == null ? void 0 : o.label, "user");
  const n = new Date(e.ts ?? ""), r = Number.isNaN(n.getTime()) ? "日期未知" : `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  return r !== "日期未知" && s("record_date", r, "metadata"), s("image_scene", (i = e.facts) == null ? void 0 : i.scene, "image_model"), s("image_light", (l = e.facts) == null ? void 0 : l.light, "image_model"), s("image_subjects", (d = (u = e.facts) == null ? void 0 : u.subjects) == null ? void 0 : d.join("、"), "image_model"), s("image_text", (h = (a = e.facts) == null ? void 0 : a.text_spans) == null ? void 0 : h.join(`
`), "image_model"), { id: e.id, date: r, title: (e.note || ((E = (y = e.chat) == null ? void 0 : y.find((I) => I.role === "me")) == null ? void 0 : E.text) || "一条记录").slice(0, 80), sources: t, generated: String(e.final || e.draft || "").slice(0, 2e3) };
}
function tl(e, t, s, n, r, o) {
  const { exact: i, expanded: l } = Pr(n.terms), u = Math.min(12, Math.max(1, n.limit)), d = o && r === "hybrid" ? el(e, t, s, i, u) : null;
  let a = s.slice(0, u);
  d && (a = s.filter((E) => E.id !== d.memory.id), a.splice(d.slot, 0, d.memory), a = a.slice(0, Math.min(u, Math.max(s.length, d.slot + 1))));
  const h = [...i, ...[...l.values()].flat()], y = (E) => {
    const I = E.sources.filter((J) => J.origin === "user").map((J) => J.text).join(`
`);
    if (I.length <= 500) return I;
    const j = I.toLowerCase();
    let X = -1;
    for (const J of h) {
      const U = j.indexOf(J);
      U !== -1 && (X === -1 || U < X) && (X = U);
    }
    if (X <= 200) return I.slice(0, 500);
    const D = Math.max(0, X - 160), Y = Math.min(I.length, D + 496);
    return `${D > 0 ? "…" : ""}${I.slice(D, Y)}${Y < I.length ? "…" : ""}`;
  };
  return {
    matches: a.map((E) => ({
      id: E.id,
      title: E.title,
      date: E.date,
      excerpt: E.id === (d == null ? void 0 : d.memory.id) ? d.excerpt : y(E)
    })),
    total: s.length + (d && !s.some((E) => E.id === d.memory.id) ? 1 : 0),
    searched: e.length
  };
}
async function sl(e, t, s = "hybrid", n = !1) {
  const r = e.filter(
    (i) => !(t.from && i.date < t.from) && !(t.to && i.date > t.to)
  ), o = (await Xi(r, t.terms, s)).map(({ memory: i }) => i);
  return tl(e, r, o, t, s, n);
}
const nl = { list: async () => {
  var e, t;
  return await ((e = window.LuminaRecords) == null ? void 0 : e.ready), (((t = window.LuminaRecords) == null ? void 0 : t.list()) ?? []).map($r);
} };
function rl() {
  const e = (/* @__PURE__ */ new Date()).getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${e}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${e}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${e}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" }
  ].map($r);
}
const ol = {
  class: "er-workspace",
  "aria-label": "证据回忆工作台"
}, il = { class: "er-intro" }, ll = ["disabled"], cl = {
  key: 0,
  class: "er-demo",
  role: "note"
}, ul = { class: "er-search-row" }, fl = ["disabled"], al = ["disabled"], dl = {
  class: "er-stage",
  role: "status",
  "aria-live": "polite"
}, hl = {
  key: 1,
  class: "er-error",
  role: "alert"
}, pl = {
  key: 2,
  class: "er-verdict"
}, gl = ["aria-expanded"], ml = {
  key: 3,
  id: "er-compare",
  class: "er-compare er-panel",
  "aria-labelledby": "er-compare-title"
}, _l = {
  key: 0,
  class: "er-compare-pickers"
}, vl = ["for"], yl = ["id", "value", "onChange"], bl = ["value", "disabled"], xl = {
  class: "er-compare-clues",
  role: "group",
  "aria-label": "对照线索"
}, wl = ["aria-pressed", "onClick"], Sl = { class: "er-compare-meta" }, Cl = { class: "er-date" }, Tl = ["data-status"], Ml = ["data-status"], El = {
  key: 0,
  class: "er-hint"
}, Il = ["aria-label", "onClick"], Al = {
  key: 4,
  class: "er-grid"
}, Ol = { class: "er-panel er-clues" }, Rl = ["aria-pressed", "onClick"], Fl = {
  key: 0,
  class: "er-corrections"
}, Pl = { class: "er-panel er-candidates" }, $l = {
  key: 0,
  class: "er-hint"
}, Dl = ["aria-pressed", "onClick"], Ll = { class: "er-date" }, Nl = { class: "er-hint" }, jl = ["data-status"], kl = { class: "er-date" }, Hl = ["data-status"], Vl = {
  key: 0,
  class: "er-hint"
}, Bl = { key: 0 }, Kl = { key: 0 }, Ul = {
  key: 1,
  class: "er-hint"
}, Wl = {
  key: 1,
  class: "er-hint"
}, ql = {
  key: 5,
  class: "er-refine"
}, Gl = { class: "er-options" }, Yl = ["disabled", "onClick"], Jl = { class: "er-search-row" }, zl = ["disabled"], Xl = ["disabled"], Ql = {
  key: 6,
  class: "er-trace"
}, Zl = {
  key: 7,
  class: "er-hint"
}, ec = /* @__PURE__ */ Io({
  __name: "Workspace",
  setup(e, { expose: t }) {
    const s = oe(""), n = oe(""), r = oe([]), o = oe(""), i = oe(!1), l = oe("说说你记得的片段，线索记不准也没关系。"), u = oe(""), d = oe(!1), a = oe(null), h = oe([]), y = oe(""), E = oe(""), I = oe(null), j = oe(null), X = oe(null), D = oe([]), Y = oe(null), J = /* @__PURE__ */ new Set();
    let U = 0;
    const le = tt(() => h.value.find((P) => P.id === y.value)), pe = tt(() => {
      var P;
      return (((P = a.value) == null ? void 0 : P.candidates) ?? []).map((T) => ({ ...T, memory: h.value.find((V) => V.id === T.memoryId) })).filter((T) => T.memory);
    }), Qe = tt(() => {
      var P;
      return pe.value.length >= 2 && !!((P = a.value) != null && P.clues.length);
    }), Ne = tt(() => {
      var P;
      return ((P = I.value) == null ? void 0 : P.map((T) => h.value.find((V) => V.id === T)).filter((T) => !!T)) ?? [];
    }), dt = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" }, Ue = (P) => ({ user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" })[P] ?? (P.startsWith("user_turn_") ? "用户对话原话" : P), $t = tt(() => a.value ? a.value.status === "matched" ? "一条记录与当前线索吻合" : a.value.status === "uncertain" ? "有相关记录，暂时无法确认是哪一次" : "现有记录无法确认这段经历" : ""), is = tt(() => {
      var P;
      return (((P = a.value) == null ? void 0 : P.comparisons) ?? []).filter((T) => T.memoryId === y.value && (!E.value || T.clueId === E.value));
    });
    async function Dt(P, T, V) {
      var Z;
      const se = new AbortController(), w = () => se.abort();
      V.addEventListener("abort", w, { once: !0 }), V.aborted && se.abort();
      const $ = window.setTimeout(() => se.abort(), 1e5);
      try {
        const ue = await fetch(`/api/recall/${P}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(T), signal: se.signal }), c = await ue.json();
        if (!ue.ok) throw new Error(((Z = c.error) == null ? void 0 : Z.message) || `请求失败（${ue.status}）`);
        return c;
      } finally {
        clearTimeout($), V.removeEventListener("abort", w);
      }
    }
    function ht() {
      var P;
      U++, (P = Y.value) == null || P.abort(), Y.value = null, i.value = !1, l.value = "已停止。可以调整线索后重新查找。";
    }
    function Ae(P, T) {
      var V;
      return (V = a.value) == null ? void 0 : V.comparisons.find((se) => se.memoryId === P && se.clueId === T);
    }
    function pt(P) {
      y.value = P;
    }
    function Ze(P) {
      E.value = E.value === P ? "" : P;
    }
    function gt() {
      if (I.value) {
        I.value = null;
        return;
      }
      const [P, T] = pe.value;
      P && T && (I.value = [P.memoryId, T.memoryId]);
    }
    function ls(P, T) {
      if (!I.value) return;
      const V = T.target.value;
      V !== I.value[1 - P] && (I.value[P] = V);
    }
    async function Lt(P) {
      var T, V;
      pt(P), E.value = "", await or(), X.value && (X.value.open = !0), (T = j.value) == null || T.focus(), (V = j.value) == null || V.scrollIntoView({ block: "start" });
    }
    async function We(P = !1) {
      var c;
      if (i.value) return;
      const T = s.value.trim();
      if (!T) {
        u.value = "先写一句你记得的片段。";
        return;
      }
      P || (r.value = []), i.value = !0;
      const V = ++U;
      let se;
      try {
        se = d.value ? rl() : await nl.list();
      } catch {
        i.value = !1, u.value = "本地数据库未能读取，记录没有改动。请重试。";
        return;
      }
      if (V !== U) return;
      if (!se.length) {
        i.value = !1, u.value = "这台设备还没有记录。先记一条，或试用合成案例。";
        return;
      }
      h.value = se, i.value = !0, u.value = "", a.value = null, D.value = [], y.value = "", E.value = "", J.clear(), I.value = null, o.value = T;
      const w = new AbortController();
      Y.value = w;
      const $ = /* @__PURE__ */ new Date(), Z = `${$.getFullYear()}-${String($.getMonth() + 1).padStart(2, "0")}-${String($.getDate()).padStart(2, "0")}`, ue = performance.now();
      try {
        l.value = "正在理解线索，决定检索条件…";
        let f = await Dt("start", { query: T, corrections: r.value, today: Z }, w.signal);
        for (let p = 0; f.phase === "tools"; p++) {
          if (p >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
          const v = await Promise.all((f.calls ?? []).map(async (g) => {
            let m, S;
            if (g.name === "search_memories") {
              const b = g.args;
              l.value = "正在本机查找相关记录…";
              const x = new URLSearchParams(window.location.search).get("fragment-recall") === "1", _ = await sl(h.value, b, "hybrid", x);
              m = _, S = `检索 ${_.searched} 条，命中 ${_.total} 条，返回 ${_.matches.length} 条`;
            } else if (g.name === "get_memory") {
              l.value = "正在读取候选原文…";
              const b = h.value.find((x) => x.id === g.args.id) ?? null;
              b && J.add(b.id), m = { memory: b ? { ...b, generated: "" } : null }, S = b ? `已读取 ${b.date} 的记录及 ${b.sources.length} 个来源字段` : "原始记录不存在";
            } else throw new Error("模型请求了不支持的工具。");
            return D.value.push({ name: g.name, args: JSON.stringify(g.args), result: S, time: Math.round(performance.now() - ue) }), { callId: g.id, result: m };
          }));
          l.value = "正在对照原文，并检查引用和语义…", f = await Dt("continue", { sessionId: f.sessionId, results: v }, w.signal);
        }
        if (V !== U) return;
        if (!f.result) throw new Error("没有收到完整的证据结果，请重试。");
        for (const p of f.result.comparisons) {
          const v = h.value.find((g) => g.id === p.memoryId);
          if (!J.has(p.memoryId) || !v || p.sources.some((g) => !v.sources.some((m) => m.field === g.field && m.origin !== "image_model" && m.text.includes(g.quote))))
            throw new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
        }
        a.value = f.result, y.value = ((c = f.result.candidates[0]) == null ? void 0 : c.memoryId) ?? "", l.value = `已完成 ${D.value.length} 次本地工具执行；${((performance.now() - ue) / 1e3).toFixed(1)} 秒。`;
      } catch (f) {
        if (V !== U) return;
        u.value = w.signal.aborted ? "已停止检索。" : f instanceof DOMException && f.name === "AbortError" ? "请求超时，请稍后重试。" : f instanceof Error ? f.message : "检索失败，请稍后重试。", l.value = "这次没有生成结论，也没有修改日记。";
      } finally {
        V === U && (i.value = !1, Y.value = null);
      }
    }
    function be(P) {
      if (r.value.length >= 8) {
        u.value = "已达到本轮澄清上限，请开启一次新查询。";
        return;
      }
      r.value.push(P), n.value = "", We(!0);
    }
    function mt(P) {
      d.value !== P && (ht(), d.value = P, a.value = null, D.value = [], r.value = [], h.value = [], y.value = "", E.value = "", u.value = "", I.value = null, o.value = "", n.value = "", s.value = d.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "", l.value = d.value ? "当前使用三条合成日记；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。");
    }
    return t({ openDemo: () => mt(!0) }), (P, T) => {
      var V, se;
      return O(), F("section", ol, [
        C("div", il, [
          T[5] || (T[5] = C("div", null, [
            C("p", { class: "er-eyebrow" }, "聊着找"),
            C("h2", null, "把记得的片段，放回原文里核对。"),
            C("p", null, "线索可以不完整，也可以改。没写下来的事，先留作未知。")
          ], -1)),
          C("button", {
            class: "er-link",
            type: "button",
            disabled: i.value,
            onClick: T[0] || (T[0] = (w) => mt(!d.value))
          }, N(d.value ? "返回我的记录" : "试用合成案例"), 9, ll)
        ]),
        d.value ? (O(), F("p", cl, "合成案例 · 仅在此工作台临时使用，不会写入、覆盖或同步你的日记。模型输出不预设。")) : ne("", !0),
        C("form", {
          class: "er-search",
          onSubmit: T[2] || (T[2] = Cn((w) => We(!1), ["prevent"]))
        }, [
          T[6] || (T[6] = C("label", { for: "er-query" }, "你记得什么？", -1)),
          C("div", ul, [
            hs(C("textarea", {
              id: "er-query",
              "onUpdate:modelValue": T[1] || (T[1] = (w) => s.value = w),
              disabled: i.value,
              maxlength: "1000",
              rows: "2",
              placeholder: "记得和谁、在哪儿，或者那时的心情…"
            }, null, 8, fl), [
              [Sn, s.value]
            ]),
            C("button", {
              class: "er-primary",
              type: "submit",
              disabled: i.value
            }, N(i.value ? "正在核对…" : "查找并核对"), 9, al),
            i.value ? (O(), F("button", {
              key: 0,
              class: "er-link",
              type: "button",
              onClick: ht
            }, "停止")) : ne("", !0)
          ]),
          T[7] || (T[7] = C("small", null, "检索在本机执行；匹配摘要和选中候选的文字会发送给 AI 服务核对，照片不会随本次查询上传。这里的纠正只改变线索。", -1))
        ], 32),
        C("p", dl, N(l.value), 1),
        u.value ? (O(), F("p", hl, N(u.value), 1)) : ne("", !0),
        a.value ? (O(), F("div", pl, [
          C("div", null, [
            C("h3", null, N($t.value), 1),
            C("p", null, "这是记录与线索的吻合情况，不能证明当时实际发生了什么。" + N(a.value.rejected ? `有 ${a.value.rejected} 项判断未通过核验，已按未知处理。` : ""), 1)
          ]),
          Qe.value ? (O(), F("button", {
            key: 0,
            class: "er-link",
            type: "button",
            "aria-controls": "er-compare",
            "aria-expanded": !!I.value,
            onClick: gt
          }, N(I.value ? "收起对照" : "对照两条记录"), 9, gl)) : ne("", !0)
        ])) : ne("", !0),
        a.value && Qe.value ? hs((O(), F("section", ml, [
          T[9] || (T[9] = C("h3", { id: "er-compare-title" }, "两条记录对照", -1)),
          I.value ? (O(), F("div", _l, [
            (O(), F(z, null, fe([0, 1], (w) => C("div", {
              key: w,
              class: "er-compare-picker"
            }, [
              C("label", {
                for: `er-compare-record-${w}`
              }, N(w === 0 ? "第一条记录" : "第二条记录"), 9, vl),
              C("select", {
                id: `er-compare-record-${w}`,
                value: I.value[w],
                onChange: ($) => ls(w, $)
              }, [
                (O(!0), F(z, null, fe(pe.value, ($) => (O(), F("option", {
                  key: $.memoryId,
                  value: $.memoryId,
                  disabled: $.memoryId === I.value[1 - w]
                }, N($.memory.date) + " · " + N($.memory.title), 9, bl))), 128))
              ], 40, yl)
            ])), 64))
          ])) : ne("", !0),
          C("div", xl, [
            (O(!0), F(z, null, fe(a.value.clues, (w) => (O(), F("button", {
              key: w.id,
              class: Ye(["er-clue", { active: E.value === w.id }]),
              type: "button",
              "aria-pressed": E.value === w.id,
              onClick: ($) => Ze(w.id)
            }, N(w.text), 11, wl))), 128))
          ]),
          (O(!0), F(z, null, fe(a.value.clues, (w) => (O(), F("article", {
            key: w.id,
            class: Ye(["er-compare-row", { "er-compare-row-active": E.value === w.id }])
          }, [
            C("h4", null, N(w.text), 1),
            (O(!0), F(z, null, fe(Ne.value, ($) => {
              var Z, ue, c, f;
              return O(), F("div", {
                key: $.id,
                class: "er-proof er-compare-side"
              }, [
                C("div", Sl, [
                  C("span", Cl, N($.date), 1),
                  C("span", {
                    class: "er-tag",
                    "data-status": ((Z = Ae($.id, w.id)) == null ? void 0 : Z.status) ?? "unknown"
                  }, N(dt[((ue = Ae($.id, w.id)) == null ? void 0 : ue.status) ?? "unknown"]), 9, Tl)
                ]),
                (O(!0), F(z, null, fe(((c = Ae($.id, w.id)) == null ? void 0 : c.sources) ?? [], (p, v) => {
                  var g;
                  return O(), F("blockquote", { key: v }, [
                    C("span", {
                      class: "er-ink-quote",
                      "data-status": (g = Ae($.id, w.id)) == null ? void 0 : g.status
                    }, N(p.quote), 9, Ml),
                    C("cite", null, N(Ue(p.field)) + " · 已核对逐字引用", 1)
                  ]);
                }), 128)),
                (f = Ae($.id, w.id)) != null && f.sources.length ? ne("", !0) : (O(), F("p", El, "这条记录没有可引用的原文依据。")),
                C("button", {
                  class: "er-source-link",
                  type: "button",
                  "aria-label": `查看 ${$.date} ${$.title} 的原文`,
                  onClick: (p) => Lt($.id)
                }, [...T[8] || (T[8] = [
                  xt("查看原文 ", -1),
                  C("span", { "aria-hidden": "true" }, "→", -1)
                ])], 8, Il)
              ]);
            }), 128))
          ], 2))), 128))
        ], 512)), [
          [vi, I.value]
        ]) : ne("", !0),
        a.value ? (O(), F("div", Al, [
          C("aside", Ol, [
            T[11] || (T[11] = C("h3", null, "你的线索", -1)),
            T[12] || (T[12] = C("p", { class: "er-hint" }, "点选一条，查看候选与原文如何对应。", -1)),
            (O(!0), F(z, null, fe(a.value.clues, (w) => (O(), F("button", {
              key: w.id,
              class: Ye(["er-clue", { active: E.value === w.id }]),
              "aria-pressed": E.value === w.id,
              onClick: ($) => Ze(w.id)
            }, N(w.text), 11, Rl))), 128)),
            r.value.length ? (O(), F("div", Fl, [
              T[10] || (T[10] = C("h4", null, "本轮纠正", -1)),
              (O(!0), F(z, null, fe(r.value, (w, $) => (O(), F("p", { key: $ }, N(w), 1))), 128))
            ])) : ne("", !0)
          ]),
          C("section", Pl, [
            C("h3", null, [
              T[13] || (T[13] = xt("候选记忆 ", -1)),
              C("span", null, N(pe.value.length), 1)
            ]),
            pe.value.length ? ne("", !0) : (O(), F("p", $l, "没有读到可用候选。可以删除不确定的日期或换一个场景词。")),
            (O(!0), F(z, null, fe(pe.value, (w) => (O(), F("button", {
              key: w.memoryId,
              class: Ye(["er-memory", { active: y.value === w.memoryId }]),
              "aria-pressed": y.value === w.memoryId,
              onClick: ($) => pt(w.memoryId)
            }, [
              C("span", Ll, N(w.memory.date), 1),
              C("strong", null, N(w.memory.title), 1),
              C("span", Nl, N(w.supported) + " 条线索有支持 · " + N(w.conflicts) + " 条明确冲突", 1),
              (O(!0), F(z, null, fe(a.value.clues.filter(($) => !E.value || $.id === E.value), ($) => {
                var Z, ue;
                return O(), F("span", {
                  key: $.id,
                  class: "er-matrix"
                }, [
                  C("span", null, N($.text), 1),
                  C("span", {
                    class: "er-tag",
                    "data-status": ((Z = Ae(w.memoryId, $.id)) == null ? void 0 : Z.status) ?? "unknown"
                  }, N(dt[((ue = Ae(w.memoryId, $.id)) == null ? void 0 : ue.status) ?? "unknown"]), 9, jl)
                ]);
              }), 128))
            ], 10, Dl))), 128))
          ]),
          C("section", {
            ref_key: "originalPanel",
            ref: j,
            class: "er-panel er-evidence",
            tabindex: "-1"
          }, [
            T[16] || (T[16] = C("h3", null, "原始证据", -1)),
            le.value ? (O(), F(z, { key: 0 }, [
              C("p", kl, N(le.value.date) + " · " + N(le.value.id), 1),
              (O(!0), F(z, null, fe(is.value, (w) => {
                var $;
                return O(), F("article", {
                  key: w.clueId,
                  class: "er-proof"
                }, [
                  C("h4", null, N(($ = a.value.clues.find((Z) => Z.id === w.clueId)) == null ? void 0 : $.text), 1),
                  C("span", {
                    class: "er-tag",
                    "data-status": w.status
                  }, N(dt[w.status]), 9, Hl),
                  w.status === "unknown" ? (O(), F("p", Vl, "没有找到足够的原文依据。未提及，不代表没有发生。")) : ne("", !0),
                  (O(!0), F(z, null, fe(w.sources, (Z, ue) => (O(), F("blockquote", { key: ue }, [
                    C("span", null, N(Z.quote), 1),
                    C("cite", null, N(Ue(Z.field)) + " · 已核对逐字引用", 1)
                  ]))), 128))
                ]);
              }), 128)),
              C("details", {
                ref_key: "originalDetails",
                ref: X,
                class: "er-original"
              }, [
                T[15] || (T[15] = C("summary", null, "查看这条记录的完整来源", -1)),
                (O(!0), F(z, null, fe(le.value.sources, (w) => (O(), F("div", {
                  key: w.field
                }, [
                  C("h4", null, [
                    xt(N(Ue(w.field)) + " ", 1),
                    w.origin === "image_model" ? (O(), F("small", Bl, "未核对的 AI 观察")) : ne("", !0)
                  ]),
                  C("p", null, N(w.text), 1)
                ]))), 128)),
                le.value.generated ? (O(), F("div", Kl, [
                  T[14] || (T[14] = C("h4", null, [
                    xt("AI 整理 / 保存正文 "),
                    C("small", null, "不作为用户原话证据")
                  ], -1)),
                  C("p", null, N(le.value.generated), 1)
                ])) : ne("", !0),
                le.value.sources.some((w) => w.origin === "user") ? ne("", !0) : (O(), F("p", Ul, "此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。"))
              ], 512)
            ], 64)) : (O(), F("p", Wl, "选一条候选记录查看证据。"))
          ], 512)
        ])) : ne("", !0),
        a.value ? (O(), F("section", ql, [
          C("h3", null, N(((V = a.value.clarification) == null ? void 0 : V.question) || "有什么线索需要调整？"), 1),
          C("div", Gl, [
            (O(!0), F(z, null, fe(((se = a.value.clarification) == null ? void 0 : se.options) ?? [], (w, $) => (O(), F("button", {
              key: $,
              class: "er-option",
              disabled: i.value,
              onClick: (Z) => be(w.text)
            }, N(w.label), 9, Yl))), 128))
          ]),
          C("form", {
            onSubmit: T[4] || (T[4] = Cn((w) => n.value.trim() && be(n.value.trim()), ["prevent"]))
          }, [
            T[17] || (T[17] = C("label", { for: "er-correction" }, "补充或纠正线索", -1)),
            C("div", Jl, [
              hs(C("input", {
                id: "er-correction",
                "onUpdate:modelValue": T[3] || (T[3] = (w) => n.value = w),
                disabled: i.value,
                maxlength: "500",
                placeholder: "例如：更确定是小林，下雨这条先不算"
              }, null, 8, zl), [
                [Sn, n.value]
              ]),
              C("button", {
                class: "er-primary",
                disabled: i.value || !n.value.trim()
              }, "调整后重新查找", 8, Xl)
            ])
          ], 32),
          T[18] || (T[18] = C("p", { class: "er-hint" }, "每次调整都会重新执行检索；原始日记不会改变。", -1))
        ])) : ne("", !0),
        D.value.length ? (O(), F("details", Ql, [
          C("summary", null, "为什么这样判断 · 查看真实工具执行（" + N(D.value.length) + " 次）", 1),
          C("ol", null, [
            (O(!0), F(z, null, fe(D.value, (w, $) => (O(), F("li", { key: $ }, [
              C("strong", null, N(w.name), 1),
              C("span", null, N(w.result) + " · " + N(w.time) + "ms", 1),
              C("code", null, N(w.args), 1)
            ]))), 128))
          ]),
          T[19] || (T[19] = C("p", null, "轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。", -1))
        ])) : ne("", !0),
        o.value && !a.value && !i.value && !u.value ? (O(), F("p", Zl, "上次线索：" + N(o.value), 1)) : ne("", !0)
      ]);
    };
  }
}), Fn = document.getElementById("evidenceWorkspace");
Fn && (Ni(ec).mount(Fn), window.LuminaEvidence = { version: "0.1.0" });
