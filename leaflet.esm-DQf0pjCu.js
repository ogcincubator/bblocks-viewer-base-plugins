var Br = {}, pi = {}, ns;
function rh() {
  if (ns) return pi;
  ns = 1, pi.byteLength = a, pi.toByteArray = h, pi.fromByteArray = _;
  for (var e = [], t = [], i = typeof Uint8Array < "u" ? Uint8Array : Array, r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", n = 0, s = r.length; n < s; ++n)
    e[n] = r[n], t[r.charCodeAt(n)] = n;
  t[45] = 62, t[95] = 63;
  function o(m) {
    var p = m.length;
    if (p % 4 > 0)
      throw new Error("Invalid string. Length must be a multiple of 4");
    var w = m.indexOf("=");
    w === -1 && (w = p);
    var b = w === p ? 0 : 4 - w % 4;
    return [w, b];
  }
  function a(m) {
    var p = o(m), w = p[0], b = p[1];
    return (w + b) * 3 / 4 - b;
  }
  function l(m, p, w) {
    return (p + w) * 3 / 4 - w;
  }
  function h(m) {
    var p, w = o(m), b = w[0], g = w[1], E = new i(l(m, b, g)), v = 0, N = g > 0 ? b - 4 : b, M;
    for (M = 0; M < N; M += 4)
      p = t[m.charCodeAt(M)] << 18 | t[m.charCodeAt(M + 1)] << 12 | t[m.charCodeAt(M + 2)] << 6 | t[m.charCodeAt(M + 3)], E[v++] = p >> 16 & 255, E[v++] = p >> 8 & 255, E[v++] = p & 255;
    return g === 2 && (p = t[m.charCodeAt(M)] << 2 | t[m.charCodeAt(M + 1)] >> 4, E[v++] = p & 255), g === 1 && (p = t[m.charCodeAt(M)] << 10 | t[m.charCodeAt(M + 1)] << 4 | t[m.charCodeAt(M + 2)] >> 2, E[v++] = p >> 8 & 255, E[v++] = p & 255), E;
  }
  function d(m) {
    return e[m >> 18 & 63] + e[m >> 12 & 63] + e[m >> 6 & 63] + e[m & 63];
  }
  function u(m, p, w) {
    for (var b, g = [], E = p; E < w; E += 3)
      b = (m[E] << 16 & 16711680) + (m[E + 1] << 8 & 65280) + (m[E + 2] & 255), g.push(d(b));
    return g.join("");
  }
  function _(m) {
    for (var p, w = m.length, b = w % 3, g = [], E = 16383, v = 0, N = w - b; v < N; v += E)
      g.push(u(m, v, v + E > N ? N : v + E));
    return b === 1 ? (p = m[w - 1], g.push(
      e[p >> 2] + e[p << 4 & 63] + "=="
    )) : b === 2 && (p = (m[w - 2] << 8) + m[w - 1], g.push(
      e[p >> 10] + e[p >> 4 & 63] + e[p << 2 & 63] + "="
    )), g.join("");
  }
  return pi;
}
var er = {};
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
var ss;
function nh() {
  return ss || (ss = 1, er.read = function(e, t, i, r, n) {
    var s, o, a = n * 8 - r - 1, l = (1 << a) - 1, h = l >> 1, d = -7, u = i ? n - 1 : 0, _ = i ? -1 : 1, m = e[t + u];
    for (u += _, s = m & (1 << -d) - 1, m >>= -d, d += a; d > 0; s = s * 256 + e[t + u], u += _, d -= 8)
      ;
    for (o = s & (1 << -d) - 1, s >>= -d, d += r; d > 0; o = o * 256 + e[t + u], u += _, d -= 8)
      ;
    if (s === 0)
      s = 1 - h;
    else {
      if (s === l)
        return o ? NaN : (m ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, r), s = s - h;
    }
    return (m ? -1 : 1) * o * Math.pow(2, s - r);
  }, er.write = function(e, t, i, r, n, s) {
    var o, a, l, h = s * 8 - n - 1, d = (1 << h) - 1, u = d >> 1, _ = n === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, m = r ? 0 : s - 1, p = r ? 1 : -1, w = t < 0 || t === 0 && 1 / t < 0 ? 1 : 0;
    for (t = Math.abs(t), isNaN(t) || t === 1 / 0 ? (a = isNaN(t) ? 1 : 0, o = d) : (o = Math.floor(Math.log(t) / Math.LN2), t * (l = Math.pow(2, -o)) < 1 && (o--, l *= 2), o + u >= 1 ? t += _ / l : t += _ * Math.pow(2, 1 - u), t * l >= 2 && (o++, l /= 2), o + u >= d ? (a = 0, o = d) : o + u >= 1 ? (a = (t * l - 1) * Math.pow(2, n), o = o + u) : (a = t * Math.pow(2, u - 1) * Math.pow(2, n), o = 0)); n >= 8; e[i + m] = a & 255, m += p, a /= 256, n -= 8)
      ;
    for (o = o << n | a, h += n; h > 0; e[i + m] = o & 255, m += p, o /= 256, h -= 8)
      ;
    e[i + m - p] |= w * 128;
  }), er;
}
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
var as;
function me() {
  return as || (as = 1, (function(e) {
    const t = rh(), i = nh(), r = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
    e.Buffer = a, e.SlowBuffer = E, e.INSPECT_MAX_BYTES = 50;
    const n = 2147483647;
    e.kMaxLength = n, a.TYPED_ARRAY_SUPPORT = s(), !a.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error(
      "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
    );
    function s() {
      try {
        const y = new Uint8Array(1), f = { foo: function() {
          return 42;
        } };
        return Object.setPrototypeOf(f, Uint8Array.prototype), Object.setPrototypeOf(y, f), y.foo() === 42;
      } catch {
        return !1;
      }
    }
    Object.defineProperty(a.prototype, "parent", {
      enumerable: !0,
      get: function() {
        if (a.isBuffer(this))
          return this.buffer;
      }
    }), Object.defineProperty(a.prototype, "offset", {
      enumerable: !0,
      get: function() {
        if (a.isBuffer(this))
          return this.byteOffset;
      }
    });
    function o(y) {
      if (y > n)
        throw new RangeError('The value "' + y + '" is invalid for option "size"');
      const f = new Uint8Array(y);
      return Object.setPrototypeOf(f, a.prototype), f;
    }
    function a(y, f, c) {
      if (typeof y == "number") {
        if (typeof f == "string")
          throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
        return u(y);
      }
      return l(y, f, c);
    }
    a.poolSize = 8192;
    function l(y, f, c) {
      if (typeof y == "string")
        return _(y, f);
      if (ArrayBuffer.isView(y))
        return p(y);
      if (y == null)
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof y
        );
      if (H(y, ArrayBuffer) || y && H(y.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (H(y, SharedArrayBuffer) || y && H(y.buffer, SharedArrayBuffer)))
        return w(y, f, c);
      if (typeof y == "number")
        throw new TypeError(
          'The "value" argument must not be of type number. Received type number'
        );
      const S = y.valueOf && y.valueOf();
      if (S != null && S !== y)
        return a.from(S, f, c);
      const I = b(y);
      if (I) return I;
      if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof y[Symbol.toPrimitive] == "function")
        return a.from(y[Symbol.toPrimitive]("string"), f, c);
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof y
      );
    }
    a.from = function(y, f, c) {
      return l(y, f, c);
    }, Object.setPrototypeOf(a.prototype, Uint8Array.prototype), Object.setPrototypeOf(a, Uint8Array);
    function h(y) {
      if (typeof y != "number")
        throw new TypeError('"size" argument must be of type number');
      if (y < 0)
        throw new RangeError('The value "' + y + '" is invalid for option "size"');
    }
    function d(y, f, c) {
      return h(y), y <= 0 ? o(y) : f !== void 0 ? typeof c == "string" ? o(y).fill(f, c) : o(y).fill(f) : o(y);
    }
    a.alloc = function(y, f, c) {
      return d(y, f, c);
    };
    function u(y) {
      return h(y), o(y < 0 ? 0 : g(y) | 0);
    }
    a.allocUnsafe = function(y) {
      return u(y);
    }, a.allocUnsafeSlow = function(y) {
      return u(y);
    };
    function _(y, f) {
      if ((typeof f != "string" || f === "") && (f = "utf8"), !a.isEncoding(f))
        throw new TypeError("Unknown encoding: " + f);
      const c = v(y, f) | 0;
      let S = o(c);
      const I = S.write(y, f);
      return I !== c && (S = S.slice(0, I)), S;
    }
    function m(y) {
      const f = y.length < 0 ? 0 : g(y.length) | 0, c = o(f);
      for (let S = 0; S < f; S += 1)
        c[S] = y[S] & 255;
      return c;
    }
    function p(y) {
      if (H(y, Uint8Array)) {
        const f = new Uint8Array(y);
        return w(f.buffer, f.byteOffset, f.byteLength);
      }
      return m(y);
    }
    function w(y, f, c) {
      if (f < 0 || y.byteLength < f)
        throw new RangeError('"offset" is outside of buffer bounds');
      if (y.byteLength < f + (c || 0))
        throw new RangeError('"length" is outside of buffer bounds');
      let S;
      return f === void 0 && c === void 0 ? S = new Uint8Array(y) : c === void 0 ? S = new Uint8Array(y, f) : S = new Uint8Array(y, f, c), Object.setPrototypeOf(S, a.prototype), S;
    }
    function b(y) {
      if (a.isBuffer(y)) {
        const f = g(y.length) | 0, c = o(f);
        return c.length === 0 || y.copy(c, 0, 0, f), c;
      }
      if (y.length !== void 0)
        return typeof y.length != "number" || Pt(y.length) ? o(0) : m(y);
      if (y.type === "Buffer" && Array.isArray(y.data))
        return m(y.data);
    }
    function g(y) {
      if (y >= n)
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + n.toString(16) + " bytes");
      return y | 0;
    }
    function E(y) {
      return +y != y && (y = 0), a.alloc(+y);
    }
    a.isBuffer = function(f) {
      return f != null && f._isBuffer === !0 && f !== a.prototype;
    }, a.compare = function(f, c) {
      if (H(f, Uint8Array) && (f = a.from(f, f.offset, f.byteLength)), H(c, Uint8Array) && (c = a.from(c, c.offset, c.byteLength)), !a.isBuffer(f) || !a.isBuffer(c))
        throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
      if (f === c) return 0;
      let S = f.length, I = c.length;
      for (let q = 0, K = Math.min(S, I); q < K; ++q)
        if (f[q] !== c[q]) {
          S = f[q], I = c[q];
          break;
        }
      return S < I ? -1 : I < S ? 1 : 0;
    }, a.isEncoding = function(f) {
      switch (String(f).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return !0;
        default:
          return !1;
      }
    }, a.concat = function(f, c) {
      if (!Array.isArray(f))
        throw new TypeError('"list" argument must be an Array of Buffers');
      if (f.length === 0)
        return a.alloc(0);
      let S;
      if (c === void 0)
        for (c = 0, S = 0; S < f.length; ++S)
          c += f[S].length;
      const I = a.allocUnsafe(c);
      let q = 0;
      for (S = 0; S < f.length; ++S) {
        let K = f[S];
        if (H(K, Uint8Array))
          q + K.length > I.length ? (a.isBuffer(K) || (K = a.from(K)), K.copy(I, q)) : Uint8Array.prototype.set.call(
            I,
            K,
            q
          );
        else if (a.isBuffer(K))
          K.copy(I, q);
        else
          throw new TypeError('"list" argument must be an Array of Buffers');
        q += K.length;
      }
      return I;
    };
    function v(y, f) {
      if (a.isBuffer(y))
        return y.length;
      if (ArrayBuffer.isView(y) || H(y, ArrayBuffer))
        return y.byteLength;
      if (typeof y != "string")
        throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof y
        );
      const c = y.length, S = arguments.length > 2 && arguments[2] === !0;
      if (!S && c === 0) return 0;
      let I = !1;
      for (; ; )
        switch (f) {
          case "ascii":
          case "latin1":
          case "binary":
            return c;
          case "utf8":
          case "utf-8":
            return st(y).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return c * 2;
          case "hex":
            return c >>> 1;
          case "base64":
            return Y(y).length;
          default:
            if (I)
              return S ? -1 : st(y).length;
            f = ("" + f).toLowerCase(), I = !0;
        }
    }
    a.byteLength = v;
    function N(y, f, c) {
      let S = !1;
      if ((f === void 0 || f < 0) && (f = 0), f > this.length || ((c === void 0 || c > this.length) && (c = this.length), c <= 0) || (c >>>= 0, f >>>= 0, c <= f))
        return "";
      for (y || (y = "utf8"); ; )
        switch (y) {
          case "hex":
            return gt(this, f, c);
          case "utf8":
          case "utf-8":
            return at(this, f, c);
          case "ascii":
            return Et(this, f, c);
          case "latin1":
          case "binary":
            return V(this, f, c);
          case "base64":
            return L(this, f, c);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return R(this, f, c);
          default:
            if (S) throw new TypeError("Unknown encoding: " + y);
            y = (y + "").toLowerCase(), S = !0;
        }
    }
    a.prototype._isBuffer = !0;
    function M(y, f, c) {
      const S = y[f];
      y[f] = y[c], y[c] = S;
    }
    a.prototype.swap16 = function() {
      const f = this.length;
      if (f % 2 !== 0)
        throw new RangeError("Buffer size must be a multiple of 16-bits");
      for (let c = 0; c < f; c += 2)
        M(this, c, c + 1);
      return this;
    }, a.prototype.swap32 = function() {
      const f = this.length;
      if (f % 4 !== 0)
        throw new RangeError("Buffer size must be a multiple of 32-bits");
      for (let c = 0; c < f; c += 4)
        M(this, c, c + 3), M(this, c + 1, c + 2);
      return this;
    }, a.prototype.swap64 = function() {
      const f = this.length;
      if (f % 8 !== 0)
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let c = 0; c < f; c += 8)
        M(this, c, c + 7), M(this, c + 1, c + 6), M(this, c + 2, c + 5), M(this, c + 3, c + 4);
      return this;
    }, a.prototype.toString = function() {
      const f = this.length;
      return f === 0 ? "" : arguments.length === 0 ? at(this, 0, f) : N.apply(this, arguments);
    }, a.prototype.toLocaleString = a.prototype.toString, a.prototype.equals = function(f) {
      if (!a.isBuffer(f)) throw new TypeError("Argument must be a Buffer");
      return this === f ? !0 : a.compare(this, f) === 0;
    }, a.prototype.inspect = function() {
      let f = "";
      const c = e.INSPECT_MAX_BYTES;
      return f = this.toString("hex", 0, c).replace(/(.{2})/g, "$1 ").trim(), this.length > c && (f += " ... "), "<Buffer " + f + ">";
    }, r && (a.prototype[r] = a.prototype.inspect), a.prototype.compare = function(f, c, S, I, q) {
      if (H(f, Uint8Array) && (f = a.from(f, f.offset, f.byteLength)), !a.isBuffer(f))
        throw new TypeError(
          'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof f
        );
      if (c === void 0 && (c = 0), S === void 0 && (S = f ? f.length : 0), I === void 0 && (I = 0), q === void 0 && (q = this.length), c < 0 || S > f.length || I < 0 || q > this.length)
        throw new RangeError("out of range index");
      if (I >= q && c >= S)
        return 0;
      if (I >= q)
        return -1;
      if (c >= S)
        return 1;
      if (c >>>= 0, S >>>= 0, I >>>= 0, q >>>= 0, this === f) return 0;
      let K = q - I, xt = S - c;
      const Gt = Math.min(K, xt), Rt = this.slice(I, q), Tt = f.slice(c, S);
      for (let Nt = 0; Nt < Gt; ++Nt)
        if (Rt[Nt] !== Tt[Nt]) {
          K = Rt[Nt], xt = Tt[Nt];
          break;
        }
      return K < xt ? -1 : xt < K ? 1 : 0;
    };
    function D(y, f, c, S, I) {
      if (y.length === 0) return -1;
      if (typeof c == "string" ? (S = c, c = 0) : c > 2147483647 ? c = 2147483647 : c < -2147483648 && (c = -2147483648), c = +c, Pt(c) && (c = I ? 0 : y.length - 1), c < 0 && (c = y.length + c), c >= y.length) {
        if (I) return -1;
        c = y.length - 1;
      } else if (c < 0)
        if (I) c = 0;
        else return -1;
      if (typeof f == "string" && (f = a.from(f, S)), a.isBuffer(f))
        return f.length === 0 ? -1 : j(y, f, c, S, I);
      if (typeof f == "number")
        return f = f & 255, typeof Uint8Array.prototype.indexOf == "function" ? I ? Uint8Array.prototype.indexOf.call(y, f, c) : Uint8Array.prototype.lastIndexOf.call(y, f, c) : j(y, [f], c, S, I);
      throw new TypeError("val must be string, number or Buffer");
    }
    function j(y, f, c, S, I) {
      let q = 1, K = y.length, xt = f.length;
      if (S !== void 0 && (S = String(S).toLowerCase(), S === "ucs2" || S === "ucs-2" || S === "utf16le" || S === "utf-16le")) {
        if (y.length < 2 || f.length < 2)
          return -1;
        q = 2, K /= 2, xt /= 2, c /= 2;
      }
      function Gt(Tt, Nt) {
        return q === 1 ? Tt[Nt] : Tt.readUInt16BE(Nt * q);
      }
      let Rt;
      if (I) {
        let Tt = -1;
        for (Rt = c; Rt < K; Rt++)
          if (Gt(y, Rt) === Gt(f, Tt === -1 ? 0 : Rt - Tt)) {
            if (Tt === -1 && (Tt = Rt), Rt - Tt + 1 === xt) return Tt * q;
          } else
            Tt !== -1 && (Rt -= Rt - Tt), Tt = -1;
      } else
        for (c + xt > K && (c = K - xt), Rt = c; Rt >= 0; Rt--) {
          let Tt = !0;
          for (let Nt = 0; Nt < xt; Nt++)
            if (Gt(y, Rt + Nt) !== Gt(f, Nt)) {
              Tt = !1;
              break;
            }
          if (Tt) return Rt;
        }
      return -1;
    }
    a.prototype.includes = function(f, c, S) {
      return this.indexOf(f, c, S) !== -1;
    }, a.prototype.indexOf = function(f, c, S) {
      return D(this, f, c, S, !0);
    }, a.prototype.lastIndexOf = function(f, c, S) {
      return D(this, f, c, S, !1);
    };
    function B(y, f, c, S) {
      c = Number(c) || 0;
      const I = y.length - c;
      S ? (S = Number(S), S > I && (S = I)) : S = I;
      const q = f.length;
      S > q / 2 && (S = q / 2);
      let K;
      for (K = 0; K < S; ++K) {
        const xt = parseInt(f.substr(K * 2, 2), 16);
        if (Pt(xt)) return K;
        y[c + K] = xt;
      }
      return K;
    }
    function tt(y, f, c, S) {
      return it(st(f, y.length - c), y, c, S);
    }
    function F(y, f, c, S) {
      return it(rt(f), y, c, S);
    }
    function O(y, f, c, S) {
      return it(Y(f), y, c, S);
    }
    function J(y, f, c, S) {
      return it(C(f, y.length - c), y, c, S);
    }
    a.prototype.write = function(f, c, S, I) {
      if (c === void 0)
        I = "utf8", S = this.length, c = 0;
      else if (S === void 0 && typeof c == "string")
        I = c, S = this.length, c = 0;
      else if (isFinite(c))
        c = c >>> 0, isFinite(S) ? (S = S >>> 0, I === void 0 && (I = "utf8")) : (I = S, S = void 0);
      else
        throw new Error(
          "Buffer.write(string, encoding, offset[, length]) is no longer supported"
        );
      const q = this.length - c;
      if ((S === void 0 || S > q) && (S = q), f.length > 0 && (S < 0 || c < 0) || c > this.length)
        throw new RangeError("Attempt to write outside buffer bounds");
      I || (I = "utf8");
      let K = !1;
      for (; ; )
        switch (I) {
          case "hex":
            return B(this, f, c, S);
          case "utf8":
          case "utf-8":
            return tt(this, f, c, S);
          case "ascii":
          case "latin1":
          case "binary":
            return F(this, f, c, S);
          case "base64":
            return O(this, f, c, S);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return J(this, f, c, S);
          default:
            if (K) throw new TypeError("Unknown encoding: " + I);
            I = ("" + I).toLowerCase(), K = !0;
        }
    }, a.prototype.toJSON = function() {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function L(y, f, c) {
      return f === 0 && c === y.length ? t.fromByteArray(y) : t.fromByteArray(y.slice(f, c));
    }
    function at(y, f, c) {
      c = Math.min(y.length, c);
      const S = [];
      let I = f;
      for (; I < c; ) {
        const q = y[I];
        let K = null, xt = q > 239 ? 4 : q > 223 ? 3 : q > 191 ? 2 : 1;
        if (I + xt <= c) {
          let Gt, Rt, Tt, Nt;
          switch (xt) {
            case 1:
              q < 128 && (K = q);
              break;
            case 2:
              Gt = y[I + 1], (Gt & 192) === 128 && (Nt = (q & 31) << 6 | Gt & 63, Nt > 127 && (K = Nt));
              break;
            case 3:
              Gt = y[I + 1], Rt = y[I + 2], (Gt & 192) === 128 && (Rt & 192) === 128 && (Nt = (q & 15) << 12 | (Gt & 63) << 6 | Rt & 63, Nt > 2047 && (Nt < 55296 || Nt > 57343) && (K = Nt));
              break;
            case 4:
              Gt = y[I + 1], Rt = y[I + 2], Tt = y[I + 3], (Gt & 192) === 128 && (Rt & 192) === 128 && (Tt & 192) === 128 && (Nt = (q & 15) << 18 | (Gt & 63) << 12 | (Rt & 63) << 6 | Tt & 63, Nt > 65535 && Nt < 1114112 && (K = Nt));
          }
        }
        K === null ? (K = 65533, xt = 1) : K > 65535 && (K -= 65536, S.push(K >>> 10 & 1023 | 55296), K = 56320 | K & 1023), S.push(K), I += xt;
      }
      return ft(S);
    }
    const dt = 4096;
    function ft(y) {
      const f = y.length;
      if (f <= dt)
        return String.fromCharCode.apply(String, y);
      let c = "", S = 0;
      for (; S < f; )
        c += String.fromCharCode.apply(
          String,
          y.slice(S, S += dt)
        );
      return c;
    }
    function Et(y, f, c) {
      let S = "";
      c = Math.min(y.length, c);
      for (let I = f; I < c; ++I)
        S += String.fromCharCode(y[I] & 127);
      return S;
    }
    function V(y, f, c) {
      let S = "";
      c = Math.min(y.length, c);
      for (let I = f; I < c; ++I)
        S += String.fromCharCode(y[I]);
      return S;
    }
    function gt(y, f, c) {
      const S = y.length;
      (!f || f < 0) && (f = 0), (!c || c < 0 || c > S) && (c = S);
      let I = "";
      for (let q = f; q < c; ++q)
        I += Ut[y[q]];
      return I;
    }
    function R(y, f, c) {
      const S = y.slice(f, c);
      let I = "";
      for (let q = 0; q < S.length - 1; q += 2)
        I += String.fromCharCode(S[q] + S[q + 1] * 256);
      return I;
    }
    a.prototype.slice = function(f, c) {
      const S = this.length;
      f = ~~f, c = c === void 0 ? S : ~~c, f < 0 ? (f += S, f < 0 && (f = 0)) : f > S && (f = S), c < 0 ? (c += S, c < 0 && (c = 0)) : c > S && (c = S), c < f && (c = f);
      const I = this.subarray(f, c);
      return Object.setPrototypeOf(I, a.prototype), I;
    };
    function W(y, f, c) {
      if (y % 1 !== 0 || y < 0) throw new RangeError("offset is not uint");
      if (y + f > c) throw new RangeError("Trying to access beyond buffer length");
    }
    a.prototype.readUintLE = a.prototype.readUIntLE = function(f, c, S) {
      f = f >>> 0, c = c >>> 0, S || W(f, c, this.length);
      let I = this[f], q = 1, K = 0;
      for (; ++K < c && (q *= 256); )
        I += this[f + K] * q;
      return I;
    }, a.prototype.readUintBE = a.prototype.readUIntBE = function(f, c, S) {
      f = f >>> 0, c = c >>> 0, S || W(f, c, this.length);
      let I = this[f + --c], q = 1;
      for (; c > 0 && (q *= 256); )
        I += this[f + --c] * q;
      return I;
    }, a.prototype.readUint8 = a.prototype.readUInt8 = function(f, c) {
      return f = f >>> 0, c || W(f, 1, this.length), this[f];
    }, a.prototype.readUint16LE = a.prototype.readUInt16LE = function(f, c) {
      return f = f >>> 0, c || W(f, 2, this.length), this[f] | this[f + 1] << 8;
    }, a.prototype.readUint16BE = a.prototype.readUInt16BE = function(f, c) {
      return f = f >>> 0, c || W(f, 2, this.length), this[f] << 8 | this[f + 1];
    }, a.prototype.readUint32LE = a.prototype.readUInt32LE = function(f, c) {
      return f = f >>> 0, c || W(f, 4, this.length), (this[f] | this[f + 1] << 8 | this[f + 2] << 16) + this[f + 3] * 16777216;
    }, a.prototype.readUint32BE = a.prototype.readUInt32BE = function(f, c) {
      return f = f >>> 0, c || W(f, 4, this.length), this[f] * 16777216 + (this[f + 1] << 16 | this[f + 2] << 8 | this[f + 3]);
    }, a.prototype.readBigUInt64LE = St(function(f) {
      f = f >>> 0, T(f, "offset");
      const c = this[f], S = this[f + 7];
      (c === void 0 || S === void 0) && G(f, this.length - 8);
      const I = c + this[++f] * 2 ** 8 + this[++f] * 2 ** 16 + this[++f] * 2 ** 24, q = this[++f] + this[++f] * 2 ** 8 + this[++f] * 2 ** 16 + S * 2 ** 24;
      return BigInt(I) + (BigInt(q) << BigInt(32));
    }), a.prototype.readBigUInt64BE = St(function(f) {
      f = f >>> 0, T(f, "offset");
      const c = this[f], S = this[f + 7];
      (c === void 0 || S === void 0) && G(f, this.length - 8);
      const I = c * 2 ** 24 + this[++f] * 2 ** 16 + this[++f] * 2 ** 8 + this[++f], q = this[++f] * 2 ** 24 + this[++f] * 2 ** 16 + this[++f] * 2 ** 8 + S;
      return (BigInt(I) << BigInt(32)) + BigInt(q);
    }), a.prototype.readIntLE = function(f, c, S) {
      f = f >>> 0, c = c >>> 0, S || W(f, c, this.length);
      let I = this[f], q = 1, K = 0;
      for (; ++K < c && (q *= 256); )
        I += this[f + K] * q;
      return q *= 128, I >= q && (I -= Math.pow(2, 8 * c)), I;
    }, a.prototype.readIntBE = function(f, c, S) {
      f = f >>> 0, c = c >>> 0, S || W(f, c, this.length);
      let I = c, q = 1, K = this[f + --I];
      for (; I > 0 && (q *= 256); )
        K += this[f + --I] * q;
      return q *= 128, K >= q && (K -= Math.pow(2, 8 * c)), K;
    }, a.prototype.readInt8 = function(f, c) {
      return f = f >>> 0, c || W(f, 1, this.length), this[f] & 128 ? (255 - this[f] + 1) * -1 : this[f];
    }, a.prototype.readInt16LE = function(f, c) {
      f = f >>> 0, c || W(f, 2, this.length);
      const S = this[f] | this[f + 1] << 8;
      return S & 32768 ? S | 4294901760 : S;
    }, a.prototype.readInt16BE = function(f, c) {
      f = f >>> 0, c || W(f, 2, this.length);
      const S = this[f + 1] | this[f] << 8;
      return S & 32768 ? S | 4294901760 : S;
    }, a.prototype.readInt32LE = function(f, c) {
      return f = f >>> 0, c || W(f, 4, this.length), this[f] | this[f + 1] << 8 | this[f + 2] << 16 | this[f + 3] << 24;
    }, a.prototype.readInt32BE = function(f, c) {
      return f = f >>> 0, c || W(f, 4, this.length), this[f] << 24 | this[f + 1] << 16 | this[f + 2] << 8 | this[f + 3];
    }, a.prototype.readBigInt64LE = St(function(f) {
      f = f >>> 0, T(f, "offset");
      const c = this[f], S = this[f + 7];
      (c === void 0 || S === void 0) && G(f, this.length - 8);
      const I = this[f + 4] + this[f + 5] * 2 ** 8 + this[f + 6] * 2 ** 16 + (S << 24);
      return (BigInt(I) << BigInt(32)) + BigInt(c + this[++f] * 2 ** 8 + this[++f] * 2 ** 16 + this[++f] * 2 ** 24);
    }), a.prototype.readBigInt64BE = St(function(f) {
      f = f >>> 0, T(f, "offset");
      const c = this[f], S = this[f + 7];
      (c === void 0 || S === void 0) && G(f, this.length - 8);
      const I = (c << 24) + // Overflow
      this[++f] * 2 ** 16 + this[++f] * 2 ** 8 + this[++f];
      return (BigInt(I) << BigInt(32)) + BigInt(this[++f] * 2 ** 24 + this[++f] * 2 ** 16 + this[++f] * 2 ** 8 + S);
    }), a.prototype.readFloatLE = function(f, c) {
      return f = f >>> 0, c || W(f, 4, this.length), i.read(this, f, !0, 23, 4);
    }, a.prototype.readFloatBE = function(f, c) {
      return f = f >>> 0, c || W(f, 4, this.length), i.read(this, f, !1, 23, 4);
    }, a.prototype.readDoubleLE = function(f, c) {
      return f = f >>> 0, c || W(f, 8, this.length), i.read(this, f, !0, 52, 8);
    }, a.prototype.readDoubleBE = function(f, c) {
      return f = f >>> 0, c || W(f, 8, this.length), i.read(this, f, !1, 52, 8);
    };
    function nt(y, f, c, S, I, q) {
      if (!a.isBuffer(y)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (f > I || f < q) throw new RangeError('"value" argument is out of bounds');
      if (c + S > y.length) throw new RangeError("Index out of range");
    }
    a.prototype.writeUintLE = a.prototype.writeUIntLE = function(f, c, S, I) {
      if (f = +f, c = c >>> 0, S = S >>> 0, !I) {
        const xt = Math.pow(2, 8 * S) - 1;
        nt(this, f, c, S, xt, 0);
      }
      let q = 1, K = 0;
      for (this[c] = f & 255; ++K < S && (q *= 256); )
        this[c + K] = f / q & 255;
      return c + S;
    }, a.prototype.writeUintBE = a.prototype.writeUIntBE = function(f, c, S, I) {
      if (f = +f, c = c >>> 0, S = S >>> 0, !I) {
        const xt = Math.pow(2, 8 * S) - 1;
        nt(this, f, c, S, xt, 0);
      }
      let q = S - 1, K = 1;
      for (this[c + q] = f & 255; --q >= 0 && (K *= 256); )
        this[c + q] = f / K & 255;
      return c + S;
    }, a.prototype.writeUint8 = a.prototype.writeUInt8 = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 1, 255, 0), this[c] = f & 255, c + 1;
    }, a.prototype.writeUint16LE = a.prototype.writeUInt16LE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 2, 65535, 0), this[c] = f & 255, this[c + 1] = f >>> 8, c + 2;
    }, a.prototype.writeUint16BE = a.prototype.writeUInt16BE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 2, 65535, 0), this[c] = f >>> 8, this[c + 1] = f & 255, c + 2;
    }, a.prototype.writeUint32LE = a.prototype.writeUInt32LE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 4, 4294967295, 0), this[c + 3] = f >>> 24, this[c + 2] = f >>> 16, this[c + 1] = f >>> 8, this[c] = f & 255, c + 4;
    }, a.prototype.writeUint32BE = a.prototype.writeUInt32BE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 4, 4294967295, 0), this[c] = f >>> 24, this[c + 1] = f >>> 16, this[c + 2] = f >>> 8, this[c + 3] = f & 255, c + 4;
    };
    function Q(y, f, c, S, I) {
      bt(f, S, I, y, c, 7);
      let q = Number(f & BigInt(4294967295));
      y[c++] = q, q = q >> 8, y[c++] = q, q = q >> 8, y[c++] = q, q = q >> 8, y[c++] = q;
      let K = Number(f >> BigInt(32) & BigInt(4294967295));
      return y[c++] = K, K = K >> 8, y[c++] = K, K = K >> 8, y[c++] = K, K = K >> 8, y[c++] = K, c;
    }
    function _t(y, f, c, S, I) {
      bt(f, S, I, y, c, 7);
      let q = Number(f & BigInt(4294967295));
      y[c + 7] = q, q = q >> 8, y[c + 6] = q, q = q >> 8, y[c + 5] = q, q = q >> 8, y[c + 4] = q;
      let K = Number(f >> BigInt(32) & BigInt(4294967295));
      return y[c + 3] = K, K = K >> 8, y[c + 2] = K, K = K >> 8, y[c + 1] = K, K = K >> 8, y[c] = K, c + 8;
    }
    a.prototype.writeBigUInt64LE = St(function(f, c = 0) {
      return Q(this, f, c, BigInt(0), BigInt("0xffffffffffffffff"));
    }), a.prototype.writeBigUInt64BE = St(function(f, c = 0) {
      return _t(this, f, c, BigInt(0), BigInt("0xffffffffffffffff"));
    }), a.prototype.writeIntLE = function(f, c, S, I) {
      if (f = +f, c = c >>> 0, !I) {
        const Gt = Math.pow(2, 8 * S - 1);
        nt(this, f, c, S, Gt - 1, -Gt);
      }
      let q = 0, K = 1, xt = 0;
      for (this[c] = f & 255; ++q < S && (K *= 256); )
        f < 0 && xt === 0 && this[c + q - 1] !== 0 && (xt = 1), this[c + q] = (f / K >> 0) - xt & 255;
      return c + S;
    }, a.prototype.writeIntBE = function(f, c, S, I) {
      if (f = +f, c = c >>> 0, !I) {
        const Gt = Math.pow(2, 8 * S - 1);
        nt(this, f, c, S, Gt - 1, -Gt);
      }
      let q = S - 1, K = 1, xt = 0;
      for (this[c + q] = f & 255; --q >= 0 && (K *= 256); )
        f < 0 && xt === 0 && this[c + q + 1] !== 0 && (xt = 1), this[c + q] = (f / K >> 0) - xt & 255;
      return c + S;
    }, a.prototype.writeInt8 = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 1, 127, -128), f < 0 && (f = 255 + f + 1), this[c] = f & 255, c + 1;
    }, a.prototype.writeInt16LE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 2, 32767, -32768), this[c] = f & 255, this[c + 1] = f >>> 8, c + 2;
    }, a.prototype.writeInt16BE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 2, 32767, -32768), this[c] = f >>> 8, this[c + 1] = f & 255, c + 2;
    }, a.prototype.writeInt32LE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 4, 2147483647, -2147483648), this[c] = f & 255, this[c + 1] = f >>> 8, this[c + 2] = f >>> 16, this[c + 3] = f >>> 24, c + 4;
    }, a.prototype.writeInt32BE = function(f, c, S) {
      return f = +f, c = c >>> 0, S || nt(this, f, c, 4, 2147483647, -2147483648), f < 0 && (f = 4294967295 + f + 1), this[c] = f >>> 24, this[c + 1] = f >>> 16, this[c + 2] = f >>> 8, this[c + 3] = f & 255, c + 4;
    }, a.prototype.writeBigInt64LE = St(function(f, c = 0) {
      return Q(this, f, c, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }), a.prototype.writeBigInt64BE = St(function(f, c = 0) {
      return _t(this, f, c, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function mt(y, f, c, S, I, q) {
      if (c + S > y.length) throw new RangeError("Index out of range");
      if (c < 0) throw new RangeError("Index out of range");
    }
    function Mt(y, f, c, S, I) {
      return f = +f, c = c >>> 0, I || mt(y, f, c, 4), i.write(y, f, c, S, 23, 4), c + 4;
    }
    a.prototype.writeFloatLE = function(f, c, S) {
      return Mt(this, f, c, !0, S);
    }, a.prototype.writeFloatBE = function(f, c, S) {
      return Mt(this, f, c, !1, S);
    };
    function vt(y, f, c, S, I) {
      return f = +f, c = c >>> 0, I || mt(y, f, c, 8), i.write(y, f, c, S, 52, 8), c + 8;
    }
    a.prototype.writeDoubleLE = function(f, c, S) {
      return vt(this, f, c, !0, S);
    }, a.prototype.writeDoubleBE = function(f, c, S) {
      return vt(this, f, c, !1, S);
    }, a.prototype.copy = function(f, c, S, I) {
      if (!a.isBuffer(f)) throw new TypeError("argument should be a Buffer");
      if (S || (S = 0), !I && I !== 0 && (I = this.length), c >= f.length && (c = f.length), c || (c = 0), I > 0 && I < S && (I = S), I === S || f.length === 0 || this.length === 0) return 0;
      if (c < 0)
        throw new RangeError("targetStart out of bounds");
      if (S < 0 || S >= this.length) throw new RangeError("Index out of range");
      if (I < 0) throw new RangeError("sourceEnd out of bounds");
      I > this.length && (I = this.length), f.length - c < I - S && (I = f.length - c + S);
      const q = I - S;
      return this === f && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(c, S, I) : Uint8Array.prototype.set.call(
        f,
        this.subarray(S, I),
        c
      ), q;
    }, a.prototype.fill = function(f, c, S, I) {
      if (typeof f == "string") {
        if (typeof c == "string" ? (I = c, c = 0, S = this.length) : typeof S == "string" && (I = S, S = this.length), I !== void 0 && typeof I != "string")
          throw new TypeError("encoding must be a string");
        if (typeof I == "string" && !a.isEncoding(I))
          throw new TypeError("Unknown encoding: " + I);
        if (f.length === 1) {
          const K = f.charCodeAt(0);
          (I === "utf8" && K < 128 || I === "latin1") && (f = K);
        }
      } else typeof f == "number" ? f = f & 255 : typeof f == "boolean" && (f = Number(f));
      if (c < 0 || this.length < c || this.length < S)
        throw new RangeError("Out of range index");
      if (S <= c)
        return this;
      c = c >>> 0, S = S === void 0 ? this.length : S >>> 0, f || (f = 0);
      let q;
      if (typeof f == "number")
        for (q = c; q < S; ++q)
          this[q] = f;
      else {
        const K = a.isBuffer(f) ? f : a.from(f, I), xt = K.length;
        if (xt === 0)
          throw new TypeError('The value "' + f + '" is invalid for argument "value"');
        for (q = 0; q < S - c; ++q)
          this[q + c] = K[q % xt];
      }
      return this;
    };
    const z = {};
    function X(y, f, c) {
      z[y] = class extends c {
        constructor() {
          super(), Object.defineProperty(this, "message", {
            value: f.apply(this, arguments),
            writable: !0,
            configurable: !0
          }), this.name = `${this.name} [${y}]`, this.stack, delete this.name;
        }
        get code() {
          return y;
        }
        set code(I) {
          Object.defineProperty(this, "code", {
            configurable: !0,
            enumerable: !0,
            value: I,
            writable: !0
          });
        }
        toString() {
          return `${this.name} [${y}]: ${this.message}`;
        }
      };
    }
    X(
      "ERR_BUFFER_OUT_OF_BOUNDS",
      function(y) {
        return y ? `${y} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
      },
      RangeError
    ), X(
      "ERR_INVALID_ARG_TYPE",
      function(y, f) {
        return `The "${y}" argument must be of type number. Received type ${typeof f}`;
      },
      TypeError
    ), X(
      "ERR_OUT_OF_RANGE",
      function(y, f, c) {
        let S = `The value of "${y}" is out of range.`, I = c;
        return Number.isInteger(c) && Math.abs(c) > 2 ** 32 ? I = ct(String(c)) : typeof c == "bigint" && (I = String(c), (c > BigInt(2) ** BigInt(32) || c < -(BigInt(2) ** BigInt(32))) && (I = ct(I)), I += "n"), S += ` It must be ${f}. Received ${I}`, S;
      },
      RangeError
    );
    function ct(y) {
      let f = "", c = y.length;
      const S = y[0] === "-" ? 1 : 0;
      for (; c >= S + 4; c -= 3)
        f = `_${y.slice(c - 3, c)}${f}`;
      return `${y.slice(0, c)}${f}`;
    }
    function wt(y, f, c) {
      T(f, "offset"), (y[f] === void 0 || y[f + c] === void 0) && G(f, y.length - (c + 1));
    }
    function bt(y, f, c, S, I, q) {
      if (y > c || y < f) {
        const K = typeof f == "bigint" ? "n" : "";
        let xt;
        throw f === 0 || f === BigInt(0) ? xt = `>= 0${K} and < 2${K} ** ${(q + 1) * 8}${K}` : xt = `>= -(2${K} ** ${(q + 1) * 8 - 1}${K}) and < 2 ** ${(q + 1) * 8 - 1}${K}`, new z.ERR_OUT_OF_RANGE("value", xt, y);
      }
      wt(S, I, q);
    }
    function T(y, f) {
      if (typeof y != "number")
        throw new z.ERR_INVALID_ARG_TYPE(f, "number", y);
    }
    function G(y, f, c) {
      throw Math.floor(y) !== y ? (T(y, c), new z.ERR_OUT_OF_RANGE("offset", "an integer", y)) : f < 0 ? new z.ERR_BUFFER_OUT_OF_BOUNDS() : new z.ERR_OUT_OF_RANGE(
        "offset",
        `>= 0 and <= ${f}`,
        y
      );
    }
    const U = /[^+/0-9A-Za-z-_]/g;
    function et(y) {
      if (y = y.split("=")[0], y = y.trim().replace(U, ""), y.length < 2) return "";
      for (; y.length % 4 !== 0; )
        y = y + "=";
      return y;
    }
    function st(y, f) {
      f = f || 1 / 0;
      let c;
      const S = y.length;
      let I = null;
      const q = [];
      for (let K = 0; K < S; ++K) {
        if (c = y.charCodeAt(K), c > 55295 && c < 57344) {
          if (!I) {
            if (c > 56319) {
              (f -= 3) > -1 && q.push(239, 191, 189);
              continue;
            } else if (K + 1 === S) {
              (f -= 3) > -1 && q.push(239, 191, 189);
              continue;
            }
            I = c;
            continue;
          }
          if (c < 56320) {
            (f -= 3) > -1 && q.push(239, 191, 189), I = c;
            continue;
          }
          c = (I - 55296 << 10 | c - 56320) + 65536;
        } else I && (f -= 3) > -1 && q.push(239, 191, 189);
        if (I = null, c < 128) {
          if ((f -= 1) < 0) break;
          q.push(c);
        } else if (c < 2048) {
          if ((f -= 2) < 0) break;
          q.push(
            c >> 6 | 192,
            c & 63 | 128
          );
        } else if (c < 65536) {
          if ((f -= 3) < 0) break;
          q.push(
            c >> 12 | 224,
            c >> 6 & 63 | 128,
            c & 63 | 128
          );
        } else if (c < 1114112) {
          if ((f -= 4) < 0) break;
          q.push(
            c >> 18 | 240,
            c >> 12 & 63 | 128,
            c >> 6 & 63 | 128,
            c & 63 | 128
          );
        } else
          throw new Error("Invalid code point");
      }
      return q;
    }
    function rt(y) {
      const f = [];
      for (let c = 0; c < y.length; ++c)
        f.push(y.charCodeAt(c) & 255);
      return f;
    }
    function C(y, f) {
      let c, S, I;
      const q = [];
      for (let K = 0; K < y.length && !((f -= 2) < 0); ++K)
        c = y.charCodeAt(K), S = c >> 8, I = c % 256, q.push(I), q.push(S);
      return q;
    }
    function Y(y) {
      return t.toByteArray(et(y));
    }
    function it(y, f, c, S) {
      let I;
      for (I = 0; I < S && !(I + c >= f.length || I >= y.length); ++I)
        f[I + c] = y[I];
      return I;
    }
    function H(y, f) {
      return y instanceof f || y != null && y.constructor != null && y.constructor.name != null && y.constructor.name === f.name;
    }
    function Pt(y) {
      return y !== y;
    }
    const Ut = (function() {
      const y = "0123456789abcdef", f = new Array(256);
      for (let c = 0; c < 16; ++c) {
        const S = c * 16;
        for (let I = 0; I < 16; ++I)
          f[S + I] = y[c] + y[I];
      }
      return f;
    })();
    function St(y) {
      return typeof BigInt > "u" ? zt : y;
    }
    function zt() {
      throw new Error("BigInt not supported");
    }
  })(Br)), Br;
}
var sh = me();
const gi = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", yi = "http://www.w3.org/2001/XMLSchema#", ir = "http://www.w3.org/2000/10/swap/", Qt = {
  xsd: {
    decimal: `${yi}decimal`,
    boolean: `${yi}boolean`,
    double: `${yi}double`,
    integer: `${yi}integer`,
    string: `${yi}string`
  },
  rdf: {
    type: `${gi}type`,
    nil: `${gi}nil`,
    first: `${gi}first`,
    rest: `${gi}rest`,
    langString: `${gi}langString`
  },
  owl: {
    sameAs: "http://www.w3.org/2002/07/owl#sameAs"
  },
  r: {
    forSome: `${ir}reify#forSome`,
    forAll: `${ir}reify#forAll`
  },
  log: {
    implies: `${ir}log#implies`,
    isImpliedBy: `${ir}log#isImpliedBy`
  }
}, { xsd: rr } = Qt, ah = /\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{8})|\\([^])/g, os = {
  "\\": "\\",
  "'": "'",
  '"': '"',
  n: `
`,
  r: "\r",
  t: "	",
  f: "\f",
  b: "\b",
  _: "_",
  "~": "~",
  ".": ".",
  "-": "-",
  "!": "!",
  $: "$",
  "&": "&",
  "(": "(",
  ")": ")",
  "*": "*",
  "+": "+",
  ",": ",",
  ";": ";",
  "=": "=",
  "/": "/",
  "?": "?",
  "#": "#",
  "@": "@",
  "%": "%"
}, oh = /[\x00-\x20<>\\"\{\}\|\^\`]/, hh = {
  _iri: !0,
  _unescapedIri: !0,
  _simpleQuotedString: !0,
  _langcode: !0,
  _blank: !0,
  _newline: !0,
  _comment: !0,
  _whitespace: !0,
  _endOfFile: !0
}, lh = /$0^/;
class uh {
  constructor(t) {
    if (this._iri = /^<((?:[^ <>{}\\]|\\[uU])+)>[ \t]*/, this._unescapedIri = /^<([^\x00-\x20<>\\"\{\}\|\^\`]*)>[ \t]*/, this._simpleQuotedString = /^"([^"\\\r\n]*)"(?=[^"])/, this._simpleApostropheString = /^'([^'\\\r\n]*)'(?=[^'])/, this._langcode = /^@([a-z]+(?:-[a-z0-9]+)*)(?=[^a-z0-9\-])/i, this._prefix = /^((?:[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)?:(?=[#\s<])/, this._prefixed = /^((?:[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)?:((?:(?:[0-:A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~])(?:(?:[\.\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~])*(?:[\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff]|%[0-9a-fA-F]{2}|\\[!#-\/;=?\-@_~]))?)?)(?:[ \t]+|(?=\.?[,;!\^\s#()\[\]\{\}"'<>]))/, this._variable = /^\?(?:(?:[A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:[\-0-:A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?=[.,;!\^\s#()\[\]\{\}"'<>])/, this._blank = /^_:((?:[0-9A-Z_a-z\xc0-\xd6\xd8-\xf6\xf8-\u02ff\u0370-\u037d\u037f-\u1fff\u200c\u200d\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])(?:\.?[\-0-9A-Z_a-z\xb7\xc0-\xd6\xd8-\xf6\xf8-\u037d\u037f-\u1fff\u200c\u200d\u203f\u2040\u2070-\u218f\u2c00-\u2fef\u3001-\ud7ff\uf900-\ufdcf\ufdf0-\ufffd]|[\ud800-\udb7f][\udc00-\udfff])*)(?:[ \t]+|(?=\.?[,;:\s#()\[\]\{\}"'<>]))/, this._number = /^[\-+]?(?:(\d+\.\d*|\.?\d+)[eE][\-+]?|\d*(\.)?)\d+(?=\.?[,;:\s#()\[\]\{\}"'<>])/, this._boolean = /^(?:true|false)(?=[.,;\s#()\[\]\{\}"'<>])/, this._keyword = /^@[a-z]+(?=[\s#<:])/i, this._sparqlKeyword = /^(?:PREFIX|BASE|GRAPH)(?=[\s#<])/i, this._shortPredicates = /^a(?=[\s#()\[\]\{\}"'<>])/, this._newline = /^[ \t]*(?:#[^\n\r]*)?(?:\r\n|\n|\r)[ \t]*/, this._comment = /#([^\n\r]*)/, this._whitespace = /^[ \t]+/, this._endOfFile = /^(?:#[^\n\r]*)?$/, t = t || {}, this._isImpliedBy = t.isImpliedBy, this._lineMode = !!t.lineMode) {
      this._n3Mode = !1;
      for (const i in this)
        !(i in hh) && this[i] instanceof RegExp && (this[i] = lh);
    } else
      this._n3Mode = t.n3 !== !1;
    this.comments = !!t.comments, this._literalClosingPos = 0;
  }
  // ## Private methods
  // ### `_tokenizeToEnd` tokenizes as for as possible, emitting tokens through the callback
  _tokenizeToEnd(t, i) {
    let r = this._input, n = r.length;
    for (; ; ) {
      let a, l;
      for (; a = this._newline.exec(r); )
        this.comments && (l = this._comment.exec(a[0])) && s("comment", l[1], "", this._line, a[0].length), r = r.substr(a[0].length, r.length), n = r.length, this._line++;
      if (!a && (a = this._whitespace.exec(r)) && (r = r.substr(a[0].length, r.length)), this._endOfFile.test(r))
        return i && (this.comments && (l = this._comment.exec(r)) && s("comment", l[1], "", this._line, r.length), r = null, s("eof", "", "", this._line, 0)), this._input = r;
      const h = this._line, d = r[0];
      let u = "", _ = "", m = "", p = null, w = 0, b = !1;
      switch (d) {
        case "^":
          if (r.length < 3)
            break;
          if (r[1] === "^") {
            if (this._previousMarker = "^^", r = r.substr(2), r[0] !== "<") {
              b = !0;
              break;
            }
          } else {
            this._n3Mode && (w = 1, u = "^");
            break;
          }
        // Fall through in case the type is an IRI
        case "<":
          if (p = this._unescapedIri.exec(r))
            u = "IRI", _ = p[1];
          else if (p = this._iri.exec(r)) {
            if (_ = this._unescape(p[1]), _ === null || oh.test(_))
              return o(this);
            u = "IRI";
          } else r.length > 1 && r[1] === "<" ? (u = "<<", w = 2) : this._n3Mode && r.length > 1 && r[1] === "=" && (w = 2, this._isImpliedBy ? (u = "abbreviation", _ = "<") : (u = "inverse", _ = ">"));
          break;
        case ">":
          r.length > 1 && r[1] === ">" && (u = ">>", w = 2);
          break;
        case "_":
          ((p = this._blank.exec(r)) || i && (p = this._blank.exec(`${r} `))) && (u = "blank", m = "_", _ = p[1]);
          break;
        case '"':
          if (p = this._simpleQuotedString.exec(r))
            _ = p[1];
          else if ({ value: _, matchLength: w } = this._parseLiteral(r), _ === null)
            return o(this);
          (p !== null || w !== 0) && (u = "literal", this._literalClosingPos = 0);
          break;
        case "'":
          if (!this._lineMode) {
            if (p = this._simpleApostropheString.exec(r))
              _ = p[1];
            else if ({ value: _, matchLength: w } = this._parseLiteral(r), _ === null)
              return o(this);
            (p !== null || w !== 0) && (u = "literal", this._literalClosingPos = 0);
          }
          break;
        case "?":
          this._n3Mode && (p = this._variable.exec(r)) && (u = "var", _ = p[0]);
          break;
        case "@":
          this._previousMarker === "literal" && (p = this._langcode.exec(r)) ? (u = "langcode", _ = p[1]) : (p = this._keyword.exec(r)) && (u = p[0]);
          break;
        case ".":
          if (r.length === 1 ? i : r[1] < "0" || r[1] > "9") {
            u = ".", w = 1;
            break;
          }
        // Fall through to numerical case (could be a decimal dot)
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
        case "+":
        case "-":
          (p = this._number.exec(r) || i && (p = this._number.exec(`${r} `))) && (u = "literal", _ = p[0], m = typeof p[1] == "string" ? rr.double : typeof p[2] == "string" ? rr.decimal : rr.integer);
          break;
        case "B":
        case "b":
        case "p":
        case "P":
        case "G":
        case "g":
          (p = this._sparqlKeyword.exec(r)) ? u = p[0].toUpperCase() : b = !0;
          break;
        case "f":
        case "t":
          (p = this._boolean.exec(r)) ? (u = "literal", _ = p[0], m = rr.boolean) : b = !0;
          break;
        case "a":
          (p = this._shortPredicates.exec(r)) ? (u = "abbreviation", _ = "a") : b = !0;
          break;
        case "=":
          this._n3Mode && r.length > 1 && (u = "abbreviation", r[1] !== ">" ? (w = 1, _ = "=") : (w = 2, _ = ">"));
          break;
        case "!":
          if (!this._n3Mode)
            break;
        case ",":
        case ";":
        case "[":
        case "]":
        case "(":
        case ")":
        case "}":
          this._lineMode || (w = 1, u = d);
          break;
        case "{":
          !this._lineMode && r.length >= 2 && (r[1] === "|" ? (u = "{|", w = 2) : (u = d, w = 1));
          break;
        case "|":
          r.length >= 2 && r[1] === "}" && (u = "|}", w = 2);
          break;
        default:
          b = !0;
      }
      if (b && ((this._previousMarker === "@prefix" || this._previousMarker === "PREFIX") && (p = this._prefix.exec(r)) ? (u = "prefix", _ = p[1] || "") : ((p = this._prefixed.exec(r)) || i && (p = this._prefixed.exec(`${r} `))) && (u = "prefixed", m = p[1] || "", _ = this._unescape(p[2]))), this._previousMarker === "^^")
        switch (u) {
          case "prefixed":
            u = "type";
            break;
          case "IRI":
            u = "typeIRI";
            break;
          default:
            u = "";
        }
      if (!u)
        return i || !/^'''|^"""/.test(r) && /\n|\r/.test(r) ? o(this) : this._input = r;
      const g = w || p[0].length, E = s(u, _, m, h, g);
      this.previousToken = E, this._previousMarker = u, r = r.substr(g, r.length);
    }
    function s(a, l, h, d, u) {
      const _ = r ? n - r.length : n, m = _ + u, p = { type: a, value: l, prefix: h, line: d, start: _, end: m };
      return t(null, p), p;
    }
    function o(a) {
      t(a._syntaxError(/^\S*/.exec(r)[0]));
    }
  }
  // ### `_unescape` replaces N3 escape codes by their corresponding characters
  _unescape(t) {
    let i = !1;
    const r = t.replace(ah, (n, s, o, a) => {
      if (typeof s == "string")
        return String.fromCharCode(Number.parseInt(s, 16));
      if (typeof o == "string") {
        let l = Number.parseInt(o, 16);
        return l <= 65535 ? String.fromCharCode(Number.parseInt(o, 16)) : String.fromCharCode(55296 + ((l -= 65536) >> 10), 56320 + (l & 1023));
      }
      return a in os ? os[a] : (i = !0, "");
    });
    return i ? null : r;
  }
  // ### `_parseLiteral` parses a literal into an unescaped value
  _parseLiteral(t) {
    if (t.length >= 3) {
      const i = t.match(/^(?:"""|"|'''|'|)/)[0], r = i.length;
      let n = Math.max(this._literalClosingPos, r);
      for (; (n = t.indexOf(i, n)) > 0; ) {
        let s = 0;
        for (; t[n - s - 1] === "\\"; )
          s++;
        if (s % 2 === 0) {
          const o = t.substring(r, n), a = o.split(/\r\n|\r|\n/).length - 1, l = n + r;
          if (r === 1 && a !== 0 || r === 3 && this._lineMode)
            break;
          return this._line += a, { value: this._unescape(o), matchLength: l };
        }
        n++;
      }
      this._literalClosingPos = t.length - r + 1;
    }
    return { value: "", matchLength: 0 };
  }
  // ### `_syntaxError` creates a syntax error for the given issue
  _syntaxError(t) {
    this._input = null;
    const i = new Error(`Unexpected "${t}" on line ${this._line}.`);
    return i.context = {
      token: void 0,
      line: this._line,
      previousToken: this.previousToken
    }, i;
  }
  // ### Strips off any starting UTF BOM mark.
  _readStartingBom(t) {
    return t.startsWith("\uFEFF") ? t.substr(1) : t;
  }
  // ## Public methods
  // ### `tokenize` starts the transformation of an N3 document into an array of tokens.
  // The input can be a string or a stream.
  tokenize(t, i) {
    if (this._line = 1, typeof t == "string")
      if (this._input = this._readStartingBom(t), typeof i == "function")
        queueMicrotask(() => this._tokenizeToEnd(i, !0));
      else {
        const r = [];
        let n;
        if (this._tokenizeToEnd((s, o) => s ? n = s : r.push(o), !0), n) throw n;
        return r;
      }
    else
      this._pendingBuffer = null, typeof t.setEncoding == "function" && t.setEncoding("utf8"), t.on("data", (r) => {
        this._input !== null && r.length !== 0 && (this._pendingBuffer && (r = sh.Buffer.concat([this._pendingBuffer, r]), this._pendingBuffer = null), r[r.length - 1] & 128 ? this._pendingBuffer = r : (typeof this._input > "u" ? this._input = this._readStartingBom(typeof r == "string" ? r : r.toString()) : this._input += r, this._tokenizeToEnd(i, !1)));
      }), t.on("end", () => {
        typeof this._input == "string" && this._tokenizeToEnd(i, !0);
      }), t.on("error", i);
  }
}
const { rdf: fh, xsd: $e } = Qt;
let oi, ch = 0;
const Me = {
  namedNode: ka,
  blankNode: qa,
  variable: Wa,
  literal: Ua,
  defaultGraph: gh,
  quad: An,
  triple: An,
  fromTerm: Ci,
  fromQuad: za
};
class ue {
  constructor(t) {
    this.id = t;
  }
  // ### The value of this term
  get value() {
    return this.id;
  }
  // ### Returns whether this object represents the same term as the other
  equals(t) {
    return t instanceof ue ? this.id === t.id : !!t && this.termType === t.termType && this.value === t.value;
  }
  // ### Implement hashCode for Immutable.js, since we implement `equals`
  // https://immutable-js.com/docs/v4.0.0/ValueObject/#hashCode()
  hashCode() {
    return 0;
  }
  // ### Returns a plain object representation of this term
  toJSON() {
    return {
      termType: this.termType,
      value: this.value
    };
  }
}
let ja = class extends ue {
  // ### The term type of this term
  get termType() {
    return "NamedNode";
  }
}, gr = class $a extends ue {
  // ### The term type of this term
  get termType() {
    return "Literal";
  }
  // ### The text value of this literal
  get value() {
    return this.id.substring(1, this.id.lastIndexOf('"'));
  }
  // ### The language of this literal
  get language() {
    const t = this.id;
    let i = t.lastIndexOf('"') + 1;
    return i < t.length && t[i++] === "@" ? t.substr(i).toLowerCase() : "";
  }
  // ### The datatype IRI of this literal
  get datatype() {
    return new ja(this.datatypeString);
  }
  // ### The datatype string of this literal
  get datatypeString() {
    const t = this.id, i = t.lastIndexOf('"') + 1, r = i < t.length ? t[i] : "";
    return r === "^" ? t.substr(i + 2) : (
      // If "@" follows, return rdf:langString; xsd:string otherwise
      r !== "@" ? $e.string : fh.langString
    );
  }
  // ### Returns whether this object represents the same term as the other
  equals(t) {
    return t instanceof $a ? this.id === t.id : !!t && !!t.datatype && this.termType === t.termType && this.value === t.value && this.language === t.language && this.datatype.value === t.datatype.value;
  }
  toJSON() {
    return {
      termType: this.termType,
      value: this.value,
      language: this.language,
      datatype: { termType: "NamedNode", value: this.datatypeString }
    };
  }
}, dh = class extends ue {
  constructor(t) {
    super(`_:${t}`);
  }
  // ### The term type of this term
  get termType() {
    return "BlankNode";
  }
  // ### The name of this blank node
  get value() {
    return this.id.substr(2);
  }
}, _h = class extends ue {
  constructor(t) {
    super(`?${t}`);
  }
  // ### The term type of this term
  get termType() {
    return "Variable";
  }
  // ### The name of this variable
  get value() {
    return this.id.substr(1);
  }
}, ph = class extends ue {
  constructor() {
    return super(""), oi || this;
  }
  // ### The term type of this term
  get termType() {
    return "DefaultGraph";
  }
  // ### Returns whether this object represents the same term as the other
  equals(t) {
    return this === t || !!t && this.termType === t.termType;
  }
};
oi = new ph();
function Ii(e, t, i) {
  if (t = t || Me, !e)
    return t.defaultGraph();
  switch (e[0]) {
    case "?":
      return t.variable(e.substr(1));
    case "_":
      return t.blankNode(e.substr(2));
    case '"':
      if (t === Me)
        return new gr(e);
      if (e[e.length - 1] === '"')
        return t.literal(e.substr(1, e.length - 2));
      const r = e.lastIndexOf('"', e.length - 1);
      return t.literal(
        e.substr(1, r - 1),
        e[r + 1] === "@" ? e.substr(r + 2) : t.namedNode(e.substr(r + 3))
      );
    case "[":
      e = JSON.parse(e);
      break;
    default:
      if (!i || !Array.isArray(e))
        return t.namedNode(e);
  }
  return t.quad(
    Ii(e[0], t, !0),
    Ii(e[1], t, !0),
    Ii(e[2], t, !0),
    e[3] && Ii(e[3], t, !0)
  );
}
function Je(e, t) {
  if (typeof e == "string")
    return e;
  if (e instanceof ue && e.termType !== "Quad")
    return e.id;
  if (!e)
    return oi.id;
  switch (e.termType) {
    case "NamedNode":
      return e.value;
    case "BlankNode":
      return `_:${e.value}`;
    case "Variable":
      return `?${e.value}`;
    case "DefaultGraph":
      return "";
    case "Literal":
      return `"${e.value}"${e.language ? `@${e.language}` : e.datatype && e.datatype.value !== $e.string ? `^^${e.datatype.value}` : ""}`;
    case "Quad":
      const i = [
        Je(e.subject, !0),
        Je(e.predicate, !0),
        Je(e.object, !0)
      ];
      return e.graph && e.graph.termType !== "DefaultGraph" && i.push(Je(e.graph, !0)), t ? i : JSON.stringify(i);
    default:
      throw new Error(`Unexpected termType: ${e.termType}`);
  }
}
let Ba = class extends ue {
  constructor(t, i, r, n) {
    super(""), this._subject = t, this._predicate = i, this._object = r, this._graph = n || oi;
  }
  // ### The term type of this term
  get termType() {
    return "Quad";
  }
  get subject() {
    return this._subject;
  }
  get predicate() {
    return this._predicate;
  }
  get object() {
    return this._object;
  }
  get graph() {
    return this._graph;
  }
  // ### Returns a plain object representation of this quad
  toJSON() {
    return {
      termType: this.termType,
      subject: this._subject.toJSON(),
      predicate: this._predicate.toJSON(),
      object: this._object.toJSON(),
      graph: this._graph.toJSON()
    };
  }
  // ### Returns whether this object represents the same quad as the other
  equals(t) {
    return !!t && this._subject.equals(t.subject) && this._predicate.equals(t.predicate) && this._object.equals(t.object) && this._graph.equals(t.graph);
  }
};
function ka(e) {
  return new ja(e);
}
function qa(e) {
  return new dh(e || `n3-${ch++}`);
}
function Ua(e, t) {
  if (typeof t == "string")
    return new gr(`"${e}"@${t.toLowerCase()}`);
  let i = t ? t.value : "";
  return i === "" && (typeof e == "boolean" ? i = $e.boolean : typeof e == "number" && (Number.isFinite(e) ? i = Number.isInteger(e) ? $e.integer : $e.double : (i = $e.double, Number.isNaN(e) || (e = e > 0 ? "INF" : "-INF")))), i === "" || i === $e.string ? new gr(`"${e}"`) : new gr(`"${e}"^^${i}`);
}
function Wa(e) {
  return new _h(e);
}
function gh() {
  return oi;
}
function An(e, t, i, r) {
  return new Ba(e, t, i, r);
}
function Ci(e) {
  if (e instanceof ue)
    return e;
  switch (e.termType) {
    case "NamedNode":
      return ka(e.value);
    case "BlankNode":
      return qa(e.value);
    case "Variable":
      return Wa(e.value);
    case "DefaultGraph":
      return oi;
    case "Literal":
      return Ua(e.value, e.language || e.datatype);
    case "Quad":
      return za(e);
    default:
      throw new Error(`Unexpected termType: ${e.termType}`);
  }
}
function za(e) {
  if (e instanceof Ba)
    return e;
  if (e.termType !== "Quad")
    throw new Error(`Unexpected termType: ${e.termType}`);
  return An(Ci(e.subject), Ci(e.predicate), Ci(e.object), Ci(e.graph));
}
let hs = 0;
class Ha {
  constructor(t) {
    this._contextStack = [], this._graph = null, t = t || {}, this._setBase(t.baseIRI), t.factory && Qa(this, t.factory);
    const i = typeof t.format == "string" ? t.format.match(/\w*$/)[0].toLowerCase() : "", r = /turtle/.test(i), n = /trig/.test(i), s = /triple/.test(i), o = /quad/.test(i), a = this._n3Mode = /n3/.test(i), l = s || o;
    (this._supportsNamedGraphs = !(r || a)) || (this._readPredicateOrNamedGraph = this._readPredicate), this._supportsQuads = !(r || n || s || a), this._isImpliedBy = t.isImpliedBy, this._supportsRDFStar = i === "" || /star|\*$/.test(i), l && (this._resolveRelativeIRI = (h) => null), this._blankNodePrefix = typeof t.blankNodePrefix != "string" ? "" : t.blankNodePrefix.replace(/^(?!_:)/, "_:"), this._lexer = t.lexer || new uh({ lineMode: l, n3: a, isImpliedBy: this._isImpliedBy }), this._explicitQuantifiers = !!t.explicitQuantifiers;
  }
  // ## Static class methods
  // ### `_resetBlankNodePrefix` restarts blank node prefix identification
  static _resetBlankNodePrefix() {
    hs = 0;
  }
  // ## Private methods
  // ### `_setBase` sets the base IRI to resolve relative IRIs
  _setBase(t) {
    if (!t)
      this._base = "", this._basePath = "";
    else {
      const i = t.indexOf("#");
      i >= 0 && (t = t.substr(0, i)), this._base = t, this._basePath = t.indexOf("/") < 0 ? t : t.replace(/[^\/?]*(?:\?.*)?$/, ""), t = t.match(/^(?:([a-z][a-z0-9+.-]*:))?(?:\/\/[^\/]*)?/i), this._baseRoot = t[0], this._baseScheme = t[1];
    }
  }
  // ### `_saveContext` stores the current parsing context
  // when entering a new scope (list, blank node, formula)
  _saveContext(t, i, r, n, s) {
    const o = this._n3Mode;
    this._contextStack.push({
      type: t,
      subject: r,
      predicate: n,
      object: s,
      graph: i,
      inverse: o ? this._inversePredicate : !1,
      blankPrefix: o ? this._prefixes._ : "",
      quantified: o ? this._quantified : null
    }), o && (this._inversePredicate = !1, this._prefixes._ = this._graph ? `${this._graph.value}.` : ".", this._quantified = Object.create(this._quantified));
  }
  // ### `_restoreContext` restores the parent context
  // when leaving a scope (list, blank node, formula)
  _restoreContext(t, i) {
    const r = this._contextStack.pop();
    if (!r || r.type !== t)
      return this._error(`Unexpected ${i.type}`, i);
    this._subject = r.subject, this._predicate = r.predicate, this._object = r.object, this._graph = r.graph, this._n3Mode && (this._inversePredicate = r.inverse, this._prefixes._ = r.blankPrefix, this._quantified = r.quantified);
  }
  // ### `_readInTopContext` reads a token when in the top context
  _readInTopContext(t) {
    switch (t.type) {
      // If an EOF token arrives in the top context, signal that we're done
      case "eof":
        return this._graph !== null ? this._error("Unclosed graph", t) : (delete this._prefixes._, this._callback(null, null, this._prefixes));
      // It could be a prefix declaration
      case "PREFIX":
        this._sparqlStyle = !0;
      case "@prefix":
        return this._readPrefix;
      // It could be a base declaration
      case "BASE":
        this._sparqlStyle = !0;
      case "@base":
        return this._readBaseIRI;
      // It could be a graph
      case "{":
        if (this._supportsNamedGraphs)
          return this._graph = "", this._subject = null, this._readSubject;
      case "GRAPH":
        if (this._supportsNamedGraphs)
          return this._readNamedGraphLabel;
      // Otherwise, the next token must be a subject
      default:
        return this._readSubject(t);
    }
  }
  // ### `_readEntity` reads an IRI, prefixed name, blank node, or variable
  _readEntity(t, i) {
    let r;
    switch (t.type) {
      // Read a relative or absolute IRI
      case "IRI":
      case "typeIRI":
        const n = this._resolveIRI(t.value);
        if (n === null)
          return this._error("Invalid IRI", t);
        r = this._factory.namedNode(n);
        break;
      // Read a prefixed name
      case "type":
      case "prefixed":
        const s = this._prefixes[t.prefix];
        if (s === void 0)
          return this._error(`Undefined prefix "${t.prefix}:"`, t);
        r = this._factory.namedNode(s + t.value);
        break;
      // Read a blank node
      case "blank":
        r = this._factory.blankNode(this._prefixes[t.prefix] + t.value);
        break;
      // Read a variable
      case "var":
        r = this._factory.variable(t.value.substr(1));
        break;
      // Everything else is not an entity
      default:
        return this._error(`Expected entity but got ${t.type}`, t);
    }
    return !i && this._n3Mode && r.id in this._quantified && (r = this._quantified[r.id]), r;
  }
  // ### `_readSubject` reads a quad's subject
  _readSubject(t) {
    switch (this._predicate = null, t.type) {
      case "[":
        return this._saveContext(
          "blank",
          this._graph,
          this._subject = this._factory.blankNode(),
          null,
          null
        ), this._readBlankNodeHead;
      case "(":
        return this._saveContext("list", this._graph, this.RDF_NIL, null, null), this._subject = null, this._readListItem;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._graph = this._factory.blankNode(),
          null,
          null
        ), this._readSubject) : this._error("Unexpected graph", t);
      case "}":
        return this._readPunctuation(t);
      case "@forSome":
        return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORSOME, this._quantifier = "blankNode", this._readQuantifierList) : this._error('Unexpected "@forSome"', t);
      case "@forAll":
        return this._n3Mode ? (this._subject = null, this._predicate = this.N3_FORALL, this._quantifier = "variable", this._readQuantifierList) : this._error('Unexpected "@forAll"', t);
      case "literal":
        if (!this._n3Mode)
          return this._error("Unexpected literal", t);
        if (t.prefix.length === 0)
          return this._literalValue = t.value, this._completeSubjectLiteral;
        this._subject = this._factory.literal(t.value, this._factory.namedNode(t.prefix));
        break;
      case "<<":
        return this._supportsRDFStar ? (this._saveContext("<<", this._graph, null, null, null), this._graph = null, this._readSubject) : this._error("Unexpected RDF-star syntax", t);
      default:
        if ((this._subject = this._readEntity(t)) === void 0)
          return;
        if (this._n3Mode)
          return this._getPathReader(this._readPredicateOrNamedGraph);
    }
    return this._readPredicateOrNamedGraph;
  }
  // ### `_readPredicate` reads a quad's predicate
  _readPredicate(t) {
    const i = t.type;
    switch (i) {
      case "inverse":
        this._inversePredicate = !0;
      case "abbreviation":
        this._predicate = this.ABBREVIATIONS[t.value];
        break;
      case ".":
      case "]":
      case "}":
        return this._predicate === null ? this._error(`Unexpected ${i}`, t) : (this._subject = null, i === "]" ? this._readBlankNodeTail(t) : this._readPunctuation(t));
      case ";":
        return this._predicate !== null ? this._readPredicate : this._error("Expected predicate but got ;", t);
      case "[":
        if (this._n3Mode)
          return this._saveContext(
            "blank",
            this._graph,
            this._subject,
            this._subject = this._factory.blankNode(),
            null
          ), this._readBlankNodeHead;
      case "blank":
        if (!this._n3Mode)
          return this._error("Disallowed blank node as predicate", t);
      default:
        if ((this._predicate = this._readEntity(t)) === void 0)
          return;
    }
    return this._readObject;
  }
  // ### `_readObject` reads a quad's object
  _readObject(t) {
    switch (t.type) {
      case "literal":
        if (t.prefix.length === 0)
          return this._literalValue = t.value, this._readDataTypeOrLang;
        this._object = this._factory.literal(t.value, this._factory.namedNode(t.prefix));
        break;
      case "[":
        return this._saveContext(
          "blank",
          this._graph,
          this._subject,
          this._predicate,
          this._subject = this._factory.blankNode()
        ), this._readBlankNodeHead;
      case "(":
        return this._saveContext("list", this._graph, this._subject, this._predicate, this.RDF_NIL), this._subject = null, this._readListItem;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._subject,
          this._predicate,
          this._graph = this._factory.blankNode()
        ), this._readSubject) : this._error("Unexpected graph", t);
      case "<<":
        return this._supportsRDFStar ? (this._saveContext("<<", this._graph, this._subject, this._predicate, null), this._graph = null, this._readSubject) : this._error("Unexpected RDF-star syntax", t);
      default:
        if ((this._object = this._readEntity(t)) === void 0)
          return;
        if (this._n3Mode)
          return this._getPathReader(this._getContextEndReader());
    }
    return this._getContextEndReader();
  }
  // ### `_readPredicateOrNamedGraph` reads a quad's predicate, or a named graph
  _readPredicateOrNamedGraph(t) {
    return t.type === "{" ? this._readGraph(t) : this._readPredicate(t);
  }
  // ### `_readGraph` reads a graph
  _readGraph(t) {
    return t.type !== "{" ? this._error(`Expected graph but got ${t.type}`, t) : (this._graph = this._subject, this._subject = null, this._readSubject);
  }
  // ### `_readBlankNodeHead` reads the head of a blank node
  _readBlankNodeHead(t) {
    return t.type === "]" ? (this._subject = null, this._readBlankNodeTail(t)) : (this._predicate = null, this._readPredicate(t));
  }
  // ### `_readBlankNodeTail` reads the end of a blank node
  _readBlankNodeTail(t) {
    if (t.type !== "]")
      return this._readBlankNodePunctuation(t);
    this._subject !== null && this._emit(this._subject, this._predicate, this._object, this._graph);
    const i = this._predicate === null;
    return this._restoreContext("blank", t), this._object !== null ? this._getContextEndReader() : this._predicate !== null ? this._readObject : i ? this._readPredicateOrNamedGraph : this._readPredicateAfterBlank;
  }
  // ### `_readPredicateAfterBlank` reads a predicate after an anonymous blank node
  _readPredicateAfterBlank(t) {
    switch (t.type) {
      case ".":
      case "}":
        return this._subject = null, this._readPunctuation(t);
      default:
        return this._readPredicate(t);
    }
  }
  // ### `_readListItem` reads items from a list
  _readListItem(t) {
    let i = null, r = null, n = this._readListItem;
    const s = this._subject, o = this._contextStack, a = o[o.length - 1];
    switch (t.type) {
      case "[":
        this._saveContext(
          "blank",
          this._graph,
          r = this._factory.blankNode(),
          this.RDF_FIRST,
          this._subject = i = this._factory.blankNode()
        ), n = this._readBlankNodeHead;
        break;
      case "(":
        this._saveContext(
          "list",
          this._graph,
          r = this._factory.blankNode(),
          this.RDF_FIRST,
          this.RDF_NIL
        ), this._subject = null;
        break;
      case ")":
        if (this._restoreContext("list", t), o.length !== 0 && o[o.length - 1].type === "list" && this._emit(this._subject, this._predicate, this._object, this._graph), this._predicate === null) {
          if (n = this._readPredicate, this._subject === this.RDF_NIL)
            return n;
        } else if (n = this._getContextEndReader(), this._object === this.RDF_NIL)
          return n;
        r = this.RDF_NIL;
        break;
      case "literal":
        t.prefix.length === 0 ? (this._literalValue = t.value, n = this._readListItemDataTypeOrLang) : (i = this._factory.literal(t.value, this._factory.namedNode(t.prefix)), n = this._getContextEndReader());
        break;
      case "{":
        return this._n3Mode ? (this._saveContext(
          "formula",
          this._graph,
          this._subject,
          this._predicate,
          this._graph = this._factory.blankNode()
        ), this._readSubject) : this._error("Unexpected graph", t);
      default:
        if ((i = this._readEntity(t)) === void 0)
          return;
    }
    if (r === null && (this._subject = r = this._factory.blankNode()), s === null ? a.predicate === null ? a.subject = r : a.object = r : this._emit(s, this.RDF_REST, r, this._graph), i !== null) {
      if (this._n3Mode && (t.type === "IRI" || t.type === "prefixed"))
        return this._saveContext("item", this._graph, r, this.RDF_FIRST, i), this._subject = i, this._predicate = null, this._getPathReader(this._readListItem);
      this._emit(r, this.RDF_FIRST, i, this._graph);
    }
    return n;
  }
  // ### `_readDataTypeOrLang` reads an _optional_ datatype or language
  _readDataTypeOrLang(t) {
    return this._completeObjectLiteral(t, !1);
  }
  // ### `_readListItemDataTypeOrLang` reads an _optional_ datatype or language in a list
  _readListItemDataTypeOrLang(t) {
    return this._completeObjectLiteral(t, !0);
  }
  // ### `_completeLiteral` completes a literal with an optional datatype or language
  _completeLiteral(t) {
    let i = this._factory.literal(this._literalValue);
    switch (t.type) {
      // Create a datatyped literal
      case "type":
      case "typeIRI":
        const r = this._readEntity(t);
        if (r === void 0) return;
        i = this._factory.literal(this._literalValue, r), t = null;
        break;
      // Create a language-tagged string
      case "langcode":
        i = this._factory.literal(this._literalValue, t.value), t = null;
        break;
    }
    return { token: t, literal: i };
  }
  // Completes a literal in subject position
  _completeSubjectLiteral(t) {
    return this._subject = this._completeLiteral(t).literal, this._readPredicateOrNamedGraph;
  }
  // Completes a literal in object position
  _completeObjectLiteral(t, i) {
    const r = this._completeLiteral(t);
    if (r)
      return this._object = r.literal, i && this._emit(this._subject, this.RDF_FIRST, this._object, this._graph), r.token === null ? this._getContextEndReader() : (this._readCallback = this._getContextEndReader(), this._readCallback(r.token));
  }
  // ### `_readFormulaTail` reads the end of a formula
  _readFormulaTail(t) {
    return t.type !== "}" ? this._readPunctuation(t) : (this._subject !== null && this._emit(this._subject, this._predicate, this._object, this._graph), this._restoreContext("formula", t), this._object === null ? this._readPredicate : this._getContextEndReader());
  }
  // ### `_readPunctuation` reads punctuation between quads or quad parts
  _readPunctuation(t) {
    let i, r = this._graph;
    const n = this._subject, s = this._inversePredicate;
    switch (t.type) {
      // A closing brace ends a graph
      case "}":
        if (this._graph === null)
          return this._error("Unexpected graph closing", t);
        if (this._n3Mode)
          return this._readFormulaTail(t);
        this._graph = null;
      // A dot just ends the statement, without sharing anything with the next
      case ".":
        this._subject = null, i = this._contextStack.length ? this._readSubject : this._readInTopContext, s && (this._inversePredicate = !1);
        break;
      // Semicolon means the subject is shared; predicate and object are different
      case ";":
        i = this._readPredicate;
        break;
      // Comma means both the subject and predicate are shared; the object is different
      case ",":
        i = this._readObject;
        break;
      // {| means that the current triple is annotated with predicate-object pairs.
      case "{|":
        if (!this._supportsRDFStar)
          return this._error("Unexpected RDF-star syntax", t);
        const o = this._predicate, a = this._object;
        this._subject = this._factory.quad(n, o, a, this.DEFAULTGRAPH), i = this._readPredicate;
        break;
      // |} means that the current quoted triple in annotation syntax is finalized.
      case "|}":
        if (this._subject.termType !== "Quad")
          return this._error("Unexpected asserted triple closing", t);
        this._subject = null, i = this._readPunctuation;
        break;
      default:
        if (this._supportsQuads && this._graph === null && (r = this._readEntity(t)) !== void 0) {
          i = this._readQuadPunctuation;
          break;
        }
        return this._error(`Expected punctuation to follow "${this._object.id}"`, t);
    }
    if (n !== null) {
      const o = this._predicate, a = this._object;
      s ? this._emit(a, o, n, r) : this._emit(n, o, a, r);
    }
    return i;
  }
  // ### `_readBlankNodePunctuation` reads punctuation in a blank node
  _readBlankNodePunctuation(t) {
    let i;
    switch (t.type) {
      // Semicolon means the subject is shared; predicate and object are different
      case ";":
        i = this._readPredicate;
        break;
      // Comma means both the subject and predicate are shared; the object is different
      case ",":
        i = this._readObject;
        break;
      default:
        return this._error(`Expected punctuation to follow "${this._object.id}"`, t);
    }
    return this._emit(this._subject, this._predicate, this._object, this._graph), i;
  }
  // ### `_readQuadPunctuation` reads punctuation after a quad
  _readQuadPunctuation(t) {
    return t.type !== "." ? this._error("Expected dot to follow quad", t) : this._readInTopContext;
  }
  // ### `_readPrefix` reads the prefix of a prefix declaration
  _readPrefix(t) {
    return t.type !== "prefix" ? this._error("Expected prefix to follow @prefix", t) : (this._prefix = t.value, this._readPrefixIRI);
  }
  // ### `_readPrefixIRI` reads the IRI of a prefix declaration
  _readPrefixIRI(t) {
    if (t.type !== "IRI")
      return this._error(`Expected IRI to follow prefix "${this._prefix}:"`, t);
    const i = this._readEntity(t);
    return this._prefixes[this._prefix] = i.value, this._prefixCallback(this._prefix, i), this._readDeclarationPunctuation;
  }
  // ### `_readBaseIRI` reads the IRI of a base declaration
  _readBaseIRI(t) {
    const i = t.type === "IRI" && this._resolveIRI(t.value);
    return i ? (this._setBase(i), this._readDeclarationPunctuation) : this._error("Expected valid IRI to follow base declaration", t);
  }
  // ### `_readNamedGraphLabel` reads the label of a named graph
  _readNamedGraphLabel(t) {
    switch (t.type) {
      case "IRI":
      case "blank":
      case "prefixed":
        return this._readSubject(t), this._readGraph;
      case "[":
        return this._readNamedGraphBlankLabel;
      default:
        return this._error("Invalid graph label", t);
    }
  }
  // ### `_readNamedGraphLabel` reads a blank node label of a named graph
  _readNamedGraphBlankLabel(t) {
    return t.type !== "]" ? this._error("Invalid graph label", t) : (this._subject = this._factory.blankNode(), this._readGraph);
  }
  // ### `_readDeclarationPunctuation` reads the punctuation of a declaration
  _readDeclarationPunctuation(t) {
    return this._sparqlStyle ? (this._sparqlStyle = !1, this._readInTopContext(t)) : t.type !== "." ? this._error("Expected declaration to end with a dot", t) : this._readInTopContext;
  }
  // Reads a list of quantified symbols from a @forSome or @forAll statement
  _readQuantifierList(t) {
    let i;
    switch (t.type) {
      case "IRI":
      case "prefixed":
        if ((i = this._readEntity(t, !0)) !== void 0)
          break;
      default:
        return this._error(`Unexpected ${t.type}`, t);
    }
    return this._explicitQuantifiers ? (this._subject === null ? this._emit(
      this._graph || this.DEFAULTGRAPH,
      this._predicate,
      this._subject = this._factory.blankNode(),
      this.QUANTIFIERS_GRAPH
    ) : this._emit(
      this._subject,
      this.RDF_REST,
      this._subject = this._factory.blankNode(),
      this.QUANTIFIERS_GRAPH
    ), this._emit(this._subject, this.RDF_FIRST, i, this.QUANTIFIERS_GRAPH)) : this._quantified[i.id] = this._factory[this._quantifier](this._factory.blankNode().value), this._readQuantifierPunctuation;
  }
  // Reads punctuation from a @forSome or @forAll statement
  _readQuantifierPunctuation(t) {
    return t.type === "," ? this._readQuantifierList : (this._explicitQuantifiers && (this._emit(this._subject, this.RDF_REST, this.RDF_NIL, this.QUANTIFIERS_GRAPH), this._subject = null), this._readCallback = this._getContextEndReader(), this._readCallback(t));
  }
  // ### `_getPathReader` reads a potential path and then resumes with the given function
  _getPathReader(t) {
    return this._afterPath = t, this._readPath;
  }
  // ### `_readPath` reads a potential path
  _readPath(t) {
    switch (t.type) {
      // Forward path
      case "!":
        return this._readForwardPath;
      // Backward path
      case "^":
        return this._readBackwardPath;
      // Not a path; resume reading where we left off
      default:
        const i = this._contextStack, r = i.length && i[i.length - 1];
        if (r && r.type === "item") {
          const n = this._subject;
          this._restoreContext("item", t), this._emit(this._subject, this.RDF_FIRST, n, this._graph);
        }
        return this._afterPath(t);
    }
  }
  // ### `_readForwardPath` reads a '!' path
  _readForwardPath(t) {
    let i, r;
    const n = this._factory.blankNode();
    if ((r = this._readEntity(t)) !== void 0)
      return this._predicate === null ? (i = this._subject, this._subject = n) : (i = this._object, this._object = n), this._emit(i, r, n, this._graph), this._readPath;
  }
  // ### `_readBackwardPath` reads a '^' path
  _readBackwardPath(t) {
    const i = this._factory.blankNode();
    let r, n;
    if ((r = this._readEntity(t)) !== void 0)
      return this._predicate === null ? (n = this._subject, this._subject = i) : (n = this._object, this._object = i), this._emit(i, r, n, this._graph), this._readPath;
  }
  // ### `_readRDFStarTailOrGraph` reads the graph of a nested RDF-star quad or the end of a nested RDF-star triple
  _readRDFStarTailOrGraph(t) {
    return t.type !== ">>" ? this._supportsQuads && this._graph === null && (this._graph = this._readEntity(t)) !== void 0 ? this._readRDFStarTail : this._error(`Expected >> to follow "${this._object.id}"`, t) : this._readRDFStarTail(t);
  }
  // ### `_readRDFStarTail` reads the end of a nested RDF-star triple
  _readRDFStarTail(t) {
    if (t.type !== ">>")
      return this._error(`Expected >> but got ${t.type}`, t);
    const i = this._factory.quad(
      this._subject,
      this._predicate,
      this._object,
      this._graph || this.DEFAULTGRAPH
    );
    return this._restoreContext("<<", t), this._subject === null ? (this._subject = i, this._readPredicate) : (this._object = i, this._getContextEndReader());
  }
  // ### `_getContextEndReader` gets the next reader function at the end of a context
  _getContextEndReader() {
    const t = this._contextStack;
    if (!t.length)
      return this._readPunctuation;
    switch (t[t.length - 1].type) {
      case "blank":
        return this._readBlankNodeTail;
      case "list":
        return this._readListItem;
      case "formula":
        return this._readFormulaTail;
      case "<<":
        return this._readRDFStarTailOrGraph;
    }
  }
  // ### `_emit` sends a quad through the callback
  _emit(t, i, r, n) {
    this._callback(null, this._factory.quad(t, i, r, n || this.DEFAULTGRAPH));
  }
  // ### `_error` emits an error message through the callback
  _error(t, i) {
    const r = new Error(`${t} on line ${i.line}.`);
    r.context = {
      token: i,
      line: i.line,
      previousToken: this._lexer.previousToken
    }, this._callback(r), this._callback = nr;
  }
  // ### `_resolveIRI` resolves an IRI against the base path
  _resolveIRI(t) {
    return /^[a-z][a-z0-9+.-]*:/i.test(t) ? t : this._resolveRelativeIRI(t);
  }
  // ### `_resolveRelativeIRI` resolves an IRI against the base path,
  // assuming that a base path has been set and that the IRI is indeed relative
  _resolveRelativeIRI(t) {
    if (!t.length)
      return this._base;
    switch (t[0]) {
      // Resolve relative fragment IRIs against the base IRI
      case "#":
        return this._base + t;
      // Resolve relative query string IRIs by replacing the query string
      case "?":
        return this._base.replace(/(?:\?.*)?$/, t);
      // Resolve root-relative IRIs at the root of the base IRI
      case "/":
        return (t[1] === "/" ? this._baseScheme : this._baseRoot) + this._removeDotSegments(t);
      // Resolve all other IRIs at the base IRI's path
      default:
        return /^[^/:]*:/.test(t) ? null : this._removeDotSegments(this._basePath + t);
    }
  }
  // ### `_removeDotSegments` resolves './' and '../' path segments in an IRI as per RFC3986
  _removeDotSegments(t) {
    if (!/(^|\/)\.\.?($|[/#?])/.test(t))
      return t;
    const i = t.length;
    let r = "", n = -1, s = -1, o = 0, a = "/";
    for (; n < i; ) {
      switch (a) {
        // The path starts with the first slash after the authority
        case ":":
          if (s < 0 && t[++n] === "/" && t[++n] === "/")
            for (; (s = n + 1) < i && t[s] !== "/"; )
              n = s;
          break;
        // Don't modify a query string or fragment
        case "?":
        case "#":
          n = i;
          break;
        // Handle '/.' or '/..' path segments
        case "/":
          if (t[n + 1] === ".")
            switch (a = t[++n + 1], a) {
              // Remove a '/.' segment
              case "/":
                r += t.substring(o, n - 1), o = n + 1;
                break;
              // Remove a trailing '/.' segment
              case void 0:
              case "?":
              case "#":
                return r + t.substring(o, n) + t.substr(n + 1);
              // Remove a '/..' segment
              case ".":
                if (a = t[++n + 1], a === void 0 || a === "/" || a === "?" || a === "#") {
                  if (r += t.substring(o, n - 2), (o = r.lastIndexOf("/")) >= s && (r = r.substr(0, o)), a !== "/")
                    return `${r}/${t.substr(n + 1)}`;
                  o = n + 1;
                }
            }
      }
      a = t[++n];
    }
    return r + t.substring(o);
  }
  // ## Public methods
  // ### `parse` parses the N3 input and emits each parsed quad through the onQuad callback.
  parse(t, i, r) {
    let n, s, o;
    if (i && (i.onQuad || i.onPrefix || i.onComment) ? (n = i.onQuad, s = i.onPrefix, o = i.onComment) : (n = i, s = r), this._readCallback = this._readInTopContext, this._sparqlStyle = !1, this._prefixes = /* @__PURE__ */ Object.create(null), this._prefixes._ = this._blankNodePrefix ? this._blankNodePrefix.substr(2) : `b${hs++}_`, this._prefixCallback = s || nr, this._inversePredicate = !1, this._quantified = /* @__PURE__ */ Object.create(null), !n) {
      const l = [];
      let h;
      if (this._callback = (d, u) => {
        d ? h = d : u && l.push(u);
      }, this._lexer.tokenize(t).every((d) => this._readCallback = this._readCallback(d)), h) throw h;
      return l;
    }
    let a = (l, h) => {
      l !== null ? (this._callback(l), this._callback = nr) : this._readCallback && (this._readCallback = this._readCallback(h));
    };
    o && (this._lexer.comments = !0, a = (l, h) => {
      l !== null ? (this._callback(l), this._callback = nr) : this._readCallback && (h.type === "comment" ? o(h.value) : this._readCallback = this._readCallback(h));
    }), this._callback = n, this._lexer.tokenize(t, a);
  }
}
function nr() {
}
function Qa(e, t) {
  e._factory = t, e.DEFAULTGRAPH = t.defaultGraph(), e.RDF_FIRST = t.namedNode(Qt.rdf.first), e.RDF_REST = t.namedNode(Qt.rdf.rest), e.RDF_NIL = t.namedNode(Qt.rdf.nil), e.N3_FORALL = t.namedNode(Qt.r.forAll), e.N3_FORSOME = t.namedNode(Qt.r.forSome), e.ABBREVIATIONS = {
    a: t.namedNode(Qt.rdf.type),
    "=": t.namedNode(Qt.owl.sameAs),
    ">": t.namedNode(Qt.log.implies),
    "<": t.namedNode(Qt.log.isImpliedBy)
  }, e.QUANTIFIERS_GRAPH = t.namedNode("urn:n3:quantifiers");
}
Qa(Ha.prototype, Me);
function Nn(e) {
  return !!e && e.termType === "DefaultGraph";
}
function yr(e) {
  return e.replace(/[\]\/\(\)\*\+\?\.\\\$]/g, "\\$&");
}
const yh = /^:?[^:?#]*(?:[?#]|$)|^file:|^[^:]*:\/*[^?#]+?\/(?:\.\.?(?:\/|$)|\/)/i, mh = /^(?:(?:[^/?#]{3,}|\.?[^/?#.]\.?)(?:\/[^/?#]{3,}|\.?[^/?#.]\.?)*\/?)?(?:[?#]|$)/, ls = "./", bh = "../", kr = "?", us = "#";
class kn {
  constructor(t) {
    this.base = t, this._baseLength = 0, this._baseMatcher = null, this._pathReplacements = new Array(t.length + 1);
  }
  static supports(t) {
    return !yh.test(t);
  }
  _getBaseMatcher() {
    if (this._baseMatcher)
      return this._baseMatcher;
    if (!kn.supports(this.base))
      return this._baseMatcher = /.^/;
    const t = /^[^:]*:\/*/.exec(this.base)[0], i = ["^", yr(t)], r = [], n = [], s = /[^/?#]*([/?#])/y;
    let o, a = 0, l = 0, h = s.lastIndex = t.length;
    for (; !a && !l && (o = s.exec(this.base)); )
      o[1] === us ? l = s.lastIndex - 1 : (i.push(yr(o[0]), "(?:"), r.push(")?"), o[1] !== kr ? n.push(h = s.lastIndex) : (a = h = s.lastIndex, l = this.base.indexOf(us, a), this._pathReplacements[a] = kr));
    for (let d = 0; d < n.length; d++)
      this._pathReplacements[n[d]] = bh.repeat(n.length - d - 1);
    return this._pathReplacements[n[n.length - 1]] = ls, this._baseLength = l > 0 ? l : this.base.length, i.push(
      yr(this.base.substring(h, this._baseLength)),
      a ? "(?:#|$)" : "(?:[?#]|$)"
    ), this._baseMatcher = new RegExp([...i, ...r].join(""));
  }
  toRelative(t) {
    const i = this._getBaseMatcher().exec(t);
    if (!i)
      return t;
    const r = i[0].length;
    if (r === this._baseLength && r === t.length)
      return "";
    const n = this._pathReplacements[r];
    if (n) {
      const s = t.substring(r);
      return n !== kr && !mh.test(s) ? t : n === ls && /^[^?#]/.test(s) ? s : n + s;
    }
    return t.substring(r - 1);
  }
}
const mi = Me.defaultGraph(), { rdf: wh, xsd: Ve } = Qt, fs = /["\\\t\n\r\b\f\u0000-\u0019\ud800-\udbff]/, cs = /["\\\t\n\r\b\f\u0000-\u0019]|[\ud800-\udbff][\udc00-\udfff]/g, vh = {
  "\\": "\\\\",
  '"': '\\"',
  "	": "\\t",
  "\n": "\\n",
  "\r": "\\r",
  "\b": "\\b",
  "\f": "\\f"
};
class bi extends ue {
  // Pretty-printed nodes are not equal to any other node
  // (e.g., [] does not equal [])
  equals(t) {
    return t === this;
  }
}
class Va {
  constructor(t, i) {
    if (this._prefixRegex = /$0^/, t && typeof t.write != "function" && (i = t, t = null), i = i || {}, this._lists = i.lists, t)
      this._outputStream = t, this._endStream = i.end === void 0 ? !0 : !!i.end;
    else {
      let r = "";
      this._outputStream = {
        write(n, s, o) {
          r += n, o && o();
        },
        end: (n) => {
          n && n(null, r);
        }
      }, this._endStream = !0;
    }
    this._subject = null, /triple|quad/i.test(i.format) ? (this._lineMode = !0, this._writeQuad = this._writeQuadLine) : (this._lineMode = !1, this._graph = mi, this._prefixIRIs = /* @__PURE__ */ Object.create(null), i.prefixes && this.addPrefixes(i.prefixes), i.baseIRI && (this._baseIri = new kn(i.baseIRI)));
  }
  // ## Private methods
  // ### Whether the current graph is the default graph
  get _inDefaultGraph() {
    return mi.equals(this._graph);
  }
  // ### `_write` writes the argument to the output stream
  _write(t, i) {
    this._outputStream.write(t, "utf8", i);
  }
  // ### `_writeQuad` writes the quad to the output stream
  _writeQuad(t, i, r, n, s) {
    try {
      n.equals(this._graph) || (this._write((this._subject === null ? "" : this._inDefaultGraph ? `.
` : `
}
`) + (mi.equals(n) ? "" : `${this._encodeIriOrBlank(n)} {
`)), this._graph = n, this._subject = null), t.equals(this._subject) ? i.equals(this._predicate) ? this._write(`, ${this._encodeObject(r)}`, s) : this._write(`;
    ${this._encodePredicate(this._predicate = i)} ${this._encodeObject(r)}`, s) : this._write(`${(this._subject === null ? "" : `.
`) + this._encodeSubject(this._subject = t)} ${this._encodePredicate(this._predicate = i)} ${this._encodeObject(r)}`, s);
    } catch (o) {
      s && s(o);
    }
  }
  // ### `_writeQuadLine` writes the quad to the output stream as a single line
  _writeQuadLine(t, i, r, n, s) {
    delete this._prefixMatch, this._write(this.quadToString(t, i, r, n), s);
  }
  // ### `quadToString` serializes a quad as a string
  quadToString(t, i, r, n) {
    return `${this._encodeSubject(t)} ${this._encodeIriOrBlank(i)} ${this._encodeObject(r)}${n && n.value ? ` ${this._encodeIriOrBlank(n)} .
` : ` .
`}`;
  }
  // ### `quadsToString` serializes an array of quads as a string
  quadsToString(t) {
    let i = "";
    for (const r of t)
      i += this.quadToString(r.subject, r.predicate, r.object, r.graph);
    return i;
  }
  // ### `_encodeSubject` represents a subject
  _encodeSubject(t) {
    return t.termType === "Quad" ? this._encodeQuad(t) : this._encodeIriOrBlank(t);
  }
  // ### `_encodeIriOrBlank` represents an IRI or blank node
  _encodeIriOrBlank(t) {
    if (t.termType !== "NamedNode")
      return this._lists && t.value in this._lists && (t = this.list(this._lists[t.value])), "id" in t ? t.id : `_:${t.value}`;
    let i = t.value;
    this._baseIri && (i = this._baseIri.toRelative(i)), fs.test(i) && (i = i.replace(cs, ds));
    const r = this._prefixRegex.exec(i);
    return r ? r[1] ? this._prefixIRIs[r[1]] + r[2] : i : `<${i}>`;
  }
  // ### `_encodeLiteral` represents a literal
  _encodeLiteral(t) {
    let i = t.value;
    if (fs.test(i) && (i = i.replace(cs, ds)), t.language)
      return `"${i}"@${t.language}`;
    if (this._lineMode) {
      if (t.datatype.value === Ve.string)
        return `"${i}"`;
    } else
      switch (t.datatype.value) {
        case Ve.string:
          return `"${i}"`;
        case Ve.boolean:
          if (i === "true" || i === "false")
            return i;
          break;
        case Ve.integer:
          if (/^[+-]?\d+$/.test(i))
            return i;
          break;
        case Ve.decimal:
          if (/^[+-]?\d*\.\d+$/.test(i))
            return i;
          break;
        case Ve.double:
          if (/^[+-]?(?:\d+\.\d*|\.?\d+)[eE][+-]?\d+$/.test(i))
            return i;
          break;
      }
    return `"${i}"^^${this._encodeIriOrBlank(t.datatype)}`;
  }
  // ### `_encodePredicate` represents a predicate
  _encodePredicate(t) {
    return t.value === wh.type ? "a" : this._encodeIriOrBlank(t);
  }
  // ### `_encodeObject` represents an object
  _encodeObject(t) {
    switch (t.termType) {
      case "Quad":
        return this._encodeQuad(t);
      case "Literal":
        return this._encodeLiteral(t);
      default:
        return this._encodeIriOrBlank(t);
    }
  }
  // ### `_encodeQuad` encodes an RDF-star quad
  _encodeQuad({ subject: t, predicate: i, object: r, graph: n }) {
    return `<<${this._encodeSubject(t)} ${this._encodePredicate(i)} ${this._encodeObject(r)}${Nn(n) ? "" : ` ${this._encodeIriOrBlank(n)}`}>>`;
  }
  // ### `_blockedWrite` replaces `_write` after the writer has been closed
  _blockedWrite() {
    throw new Error("Cannot write because the writer has been closed.");
  }
  // ### `addQuad` adds the quad to the output stream
  addQuad(t, i, r, n, s) {
    r === void 0 ? this._writeQuad(t.subject, t.predicate, t.object, t.graph, i) : typeof n == "function" ? this._writeQuad(t, i, r, mi, n) : this._writeQuad(t, i, r, n || mi, s);
  }
  // ### `addQuads` adds the quads to the output stream
  addQuads(t) {
    for (let i = 0; i < t.length; i++)
      this.addQuad(t[i]);
  }
  // ### `addPrefix` adds the prefix to the output stream
  addPrefix(t, i, r) {
    const n = {};
    n[t] = i, this.addPrefixes(n, r);
  }
  // ### `addPrefixes` adds the prefixes to the output stream
  addPrefixes(t, i) {
    if (!this._prefixIRIs)
      return i && i();
    let r = !1;
    for (let n in t) {
      let s = t[n];
      typeof s != "string" && (s = s.value), r = !0, this._subject !== null && (this._write(this._inDefaultGraph ? `.
` : `
}
`), this._subject = null, this._graph = ""), this._prefixIRIs[s] = n += ":", this._write(`@prefix ${n} <${s}>.
`);
    }
    if (r) {
      let n = "", s = "";
      for (const o in this._prefixIRIs)
        n += n ? `|${o}` : o, s += (s ? "|" : "") + this._prefixIRIs[o];
      n = yr(n), this._prefixRegex = new RegExp(`^(?:${s})[^/]*$|^(${n})([_a-zA-Z0-9][\\-_a-zA-Z0-9]*)$`);
    }
    this._write(r ? `
` : "", i);
  }
  // ### `blank` creates a blank node with the given content
  blank(t, i) {
    let r = t, n, s;
    switch (t === void 0 ? r = [] : t.termType ? r = [{ predicate: t, object: i }] : "length" in t || (r = [t]), s = r.length) {
      // Generate an empty blank node
      case 0:
        return new bi("[]");
      // Generate a non-nested one-triple blank node
      case 1:
        if (n = r[0], !(n.object instanceof bi))
          return new bi(`[ ${this._encodePredicate(n.predicate)} ${this._encodeObject(n.object)} ]`);
      // Generate a multi-triple or nested blank node
      default:
        let o = "[";
        for (let a = 0; a < s; a++)
          n = r[a], n.predicate.equals(t) ? o += `, ${this._encodeObject(n.object)}` : (o += `${(a ? `;
  ` : `
  `) + this._encodePredicate(n.predicate)} ${this._encodeObject(n.object)}`, t = n.predicate);
        return new bi(`${o}
]`);
    }
  }
  // ### `list` creates a list node with the given content
  list(t) {
    const i = t && t.length || 0, r = new Array(i);
    for (let n = 0; n < i; n++)
      r[n] = this._encodeObject(t[n]);
    return new bi(`(${r.join(" ")})`);
  }
  // ### `end` signals the end of the output stream
  end(t) {
    this._subject !== null && (this._write(this._inDefaultGraph ? `.
` : `
}
`), this._subject = null), this._write = this._blockedWrite;
    let i = t && ((r, n) => {
      i = null, t(r, n);
    });
    if (this._endStream)
      try {
        return this._outputStream.end(i);
      } catch {
      }
    i && i();
  }
}
function ds(e) {
  let t = vh[e];
  return t === void 0 && (e.length === 1 ? (t = e.charCodeAt(0).toString(16), t = "\\u0000".substr(0, 6 - t.length) + t) : (t = ((e.charCodeAt(0) - 55296) * 1024 + e.charCodeAt(1) + 9216).toString(16), t = "\\U00000000".substr(0, 10 - t.length) + t)), t;
}
var qr = { exports: {} }, Ur = { exports: {} }, Wr, _s;
function Lt() {
  if (_s) return Wr;
  _s = 1;
  class e extends Error {
    constructor(i) {
      if (!Array.isArray(i))
        throw new TypeError(`Expected input to be an Array, got ${typeof i}`);
      let r = "";
      for (let n = 0; n < i.length; n++)
        r += `    ${i[n].stack}
`;
      super(r), this.name = "AggregateError", this.errors = i;
    }
  }
  return Wr = {
    AggregateError: e,
    ArrayIsArray(t) {
      return Array.isArray(t);
    },
    ArrayPrototypeIncludes(t, i) {
      return t.includes(i);
    },
    ArrayPrototypeIndexOf(t, i) {
      return t.indexOf(i);
    },
    ArrayPrototypeJoin(t, i) {
      return t.join(i);
    },
    ArrayPrototypeMap(t, i) {
      return t.map(i);
    },
    ArrayPrototypePop(t, i) {
      return t.pop(i);
    },
    ArrayPrototypePush(t, i) {
      return t.push(i);
    },
    ArrayPrototypeSlice(t, i, r) {
      return t.slice(i, r);
    },
    Error,
    FunctionPrototypeCall(t, i, ...r) {
      return t.call(i, ...r);
    },
    FunctionPrototypeSymbolHasInstance(t, i) {
      return Function.prototype[Symbol.hasInstance].call(t, i);
    },
    MathFloor: Math.floor,
    Number,
    NumberIsInteger: Number.isInteger,
    NumberIsNaN: Number.isNaN,
    NumberMAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER,
    NumberMIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER,
    NumberParseInt: Number.parseInt,
    ObjectDefineProperties(t, i) {
      return Object.defineProperties(t, i);
    },
    ObjectDefineProperty(t, i, r) {
      return Object.defineProperty(t, i, r);
    },
    ObjectGetOwnPropertyDescriptor(t, i) {
      return Object.getOwnPropertyDescriptor(t, i);
    },
    ObjectKeys(t) {
      return Object.keys(t);
    },
    ObjectSetPrototypeOf(t, i) {
      return Object.setPrototypeOf(t, i);
    },
    Promise,
    PromisePrototypeCatch(t, i) {
      return t.catch(i);
    },
    PromisePrototypeThen(t, i, r) {
      return t.then(i, r);
    },
    PromiseReject(t) {
      return Promise.reject(t);
    },
    PromiseResolve(t) {
      return Promise.resolve(t);
    },
    ReflectApply: Reflect.apply,
    RegExpPrototypeTest(t, i) {
      return t.test(i);
    },
    SafeSet: Set,
    String,
    StringPrototypeSlice(t, i, r) {
      return t.slice(i, r);
    },
    StringPrototypeToLowerCase(t) {
      return t.toLowerCase();
    },
    StringPrototypeToUpperCase(t) {
      return t.toUpperCase();
    },
    StringPrototypeTrim(t) {
      return t.trim();
    },
    Symbol,
    SymbolFor: Symbol.for,
    SymbolAsyncIterator: Symbol.asyncIterator,
    SymbolHasInstance: Symbol.hasInstance,
    SymbolIterator: Symbol.iterator,
    SymbolDispose: Symbol.dispose || Symbol("Symbol.dispose"),
    SymbolAsyncDispose: Symbol.asyncDispose || Symbol("Symbol.asyncDispose"),
    TypedArrayPrototypeSet(t, i, r) {
      return t.set(i, r);
    },
    Boolean,
    Uint8Array
  }, Wr;
}
var zr = { exports: {} }, Hr, ps;
function Xa() {
  return ps || (ps = 1, Hr = {
    format(e, ...t) {
      return e.replace(/%([sdifj])/g, function(...[i, r]) {
        const n = t.shift();
        return r === "f" ? n.toFixed(6) : r === "j" ? JSON.stringify(n) : r === "s" && typeof n == "object" ? `${n.constructor !== Object ? n.constructor.name : ""} {}`.trim() : n.toString();
      });
    },
    inspect(e) {
      switch (typeof e) {
        case "string":
          if (e.includes("'"))
            if (e.includes('"')) {
              if (!e.includes("`") && !e.includes("${"))
                return `\`${e}\``;
            } else return `"${e}"`;
          return `'${e}'`;
        case "number":
          return isNaN(e) ? "NaN" : Object.is(e, -0) ? String(e) : e;
        case "bigint":
          return `${String(e)}n`;
        case "boolean":
        case "undefined":
          return String(e);
        case "object":
          return "{}";
      }
    }
  }), Hr;
}
var Qr, gs;
function Zt() {
  if (gs) return Qr;
  gs = 1;
  const { format: e, inspect: t } = Xa(), { AggregateError: i } = Lt(), r = globalThis.AggregateError || i, n = Symbol("kIsNodeError"), s = [
    "string",
    "function",
    "number",
    "object",
    // Accept 'Function' and 'Object' as alternative to the lower cased version.
    "Function",
    "Object",
    "boolean",
    "bigint",
    "symbol"
  ], o = /^([A-Z][a-z0-9]*)+$/, a = "__node_internal_", l = {};
  function h(b, g) {
    if (!b)
      throw new l.ERR_INTERNAL_ASSERTION(g);
  }
  function d(b) {
    let g = "", E = b.length;
    const v = b[0] === "-" ? 1 : 0;
    for (; E >= v + 4; E -= 3)
      g = `_${b.slice(E - 3, E)}${g}`;
    return `${b.slice(0, E)}${g}`;
  }
  function u(b, g, E) {
    if (typeof g == "function")
      return h(
        g.length <= E.length,
        // Default options do not count.
        `Code: ${b}; The provided arguments length (${E.length}) does not match the required ones (${g.length}).`
      ), g(...E);
    const v = (g.match(/%[dfijoOs]/g) || []).length;
    return h(
      v === E.length,
      `Code: ${b}; The provided arguments length (${E.length}) does not match the required ones (${v}).`
    ), E.length === 0 ? g : e(g, ...E);
  }
  function _(b, g, E) {
    E || (E = Error);
    class v extends E {
      constructor(...M) {
        super(u(b, g, M));
      }
      toString() {
        return `${this.name} [${b}]: ${this.message}`;
      }
    }
    Object.defineProperties(v.prototype, {
      name: {
        value: E.name,
        writable: !0,
        enumerable: !1,
        configurable: !0
      },
      toString: {
        value() {
          return `${this.name} [${b}]: ${this.message}`;
        },
        writable: !0,
        enumerable: !1,
        configurable: !0
      }
    }), v.prototype.code = b, v.prototype[n] = !0, l[b] = v;
  }
  function m(b) {
    const g = a + b.name;
    return Object.defineProperty(b, "name", {
      value: g
    }), b;
  }
  function p(b, g) {
    if (b && g && b !== g) {
      if (Array.isArray(g.errors))
        return g.errors.push(b), g;
      const E = new r([g, b], g.message);
      return E.code = g.code, E;
    }
    return b || g;
  }
  class w extends Error {
    constructor(g = "The operation was aborted", E = void 0) {
      if (E !== void 0 && typeof E != "object")
        throw new l.ERR_INVALID_ARG_TYPE("options", "Object", E);
      super(g, E), this.code = "ABORT_ERR", this.name = "AbortError";
    }
  }
  return _("ERR_ASSERTION", "%s", Error), _(
    "ERR_INVALID_ARG_TYPE",
    (b, g, E) => {
      h(typeof b == "string", "'name' must be a string"), Array.isArray(g) || (g = [g]);
      let v = "The ";
      b.endsWith(" argument") ? v += `${b} ` : v += `"${b}" ${b.includes(".") ? "property" : "argument"} `, v += "must be ";
      const N = [], M = [], D = [];
      for (const B of g)
        h(typeof B == "string", "All expected entries have to be of type string"), s.includes(B) ? N.push(B.toLowerCase()) : o.test(B) ? M.push(B) : (h(B !== "object", 'The value "object" should be written as "Object"'), D.push(B));
      if (M.length > 0) {
        const B = N.indexOf("object");
        B !== -1 && (N.splice(N, B, 1), M.push("Object"));
      }
      if (N.length > 0) {
        switch (N.length) {
          case 1:
            v += `of type ${N[0]}`;
            break;
          case 2:
            v += `one of type ${N[0]} or ${N[1]}`;
            break;
          default: {
            const B = N.pop();
            v += `one of type ${N.join(", ")}, or ${B}`;
          }
        }
        (M.length > 0 || D.length > 0) && (v += " or ");
      }
      if (M.length > 0) {
        switch (M.length) {
          case 1:
            v += `an instance of ${M[0]}`;
            break;
          case 2:
            v += `an instance of ${M[0]} or ${M[1]}`;
            break;
          default: {
            const B = M.pop();
            v += `an instance of ${M.join(", ")}, or ${B}`;
          }
        }
        D.length > 0 && (v += " or ");
      }
      switch (D.length) {
        case 0:
          break;
        case 1:
          D[0].toLowerCase() !== D[0] && (v += "an "), v += `${D[0]}`;
          break;
        case 2:
          v += `one of ${D[0]} or ${D[1]}`;
          break;
        default: {
          const B = D.pop();
          v += `one of ${D.join(", ")}, or ${B}`;
        }
      }
      if (E == null)
        v += `. Received ${E}`;
      else if (typeof E == "function" && E.name)
        v += `. Received function ${E.name}`;
      else if (typeof E == "object") {
        var j;
        if ((j = E.constructor) !== null && j !== void 0 && j.name)
          v += `. Received an instance of ${E.constructor.name}`;
        else {
          const B = t(E, {
            depth: -1
          });
          v += `. Received ${B}`;
        }
      } else {
        let B = t(E, {
          colors: !1
        });
        B.length > 25 && (B = `${B.slice(0, 25)}...`), v += `. Received type ${typeof E} (${B})`;
      }
      return v;
    },
    TypeError
  ), _(
    "ERR_INVALID_ARG_VALUE",
    (b, g, E = "is invalid") => {
      let v = t(g);
      return v.length > 128 && (v = v.slice(0, 128) + "..."), `The ${b.includes(".") ? "property" : "argument"} '${b}' ${E}. Received ${v}`;
    },
    TypeError
  ), _(
    "ERR_INVALID_RETURN_VALUE",
    (b, g, E) => {
      var v;
      const N = E != null && (v = E.constructor) !== null && v !== void 0 && v.name ? `instance of ${E.constructor.name}` : `type ${typeof E}`;
      return `Expected ${b} to be returned from the "${g}" function but got ${N}.`;
    },
    TypeError
  ), _(
    "ERR_MISSING_ARGS",
    (...b) => {
      h(b.length > 0, "At least one arg needs to be specified");
      let g;
      const E = b.length;
      switch (b = (Array.isArray(b) ? b : [b]).map((v) => `"${v}"`).join(" or "), E) {
        case 1:
          g += `The ${b[0]} argument`;
          break;
        case 2:
          g += `The ${b[0]} and ${b[1]} arguments`;
          break;
        default:
          {
            const v = b.pop();
            g += `The ${b.join(", ")}, and ${v} arguments`;
          }
          break;
      }
      return `${g} must be specified`;
    },
    TypeError
  ), _(
    "ERR_OUT_OF_RANGE",
    (b, g, E) => {
      h(g, 'Missing "range" argument');
      let v;
      if (Number.isInteger(E) && Math.abs(E) > 2 ** 32)
        v = d(String(E));
      else if (typeof E == "bigint") {
        v = String(E);
        const N = BigInt(2) ** BigInt(32);
        (E > N || E < -N) && (v = d(v)), v += "n";
      } else
        v = t(E);
      return `The value of "${b}" is out of range. It must be ${g}. Received ${v}`;
    },
    RangeError
  ), _("ERR_MULTIPLE_CALLBACK", "Callback called multiple times", Error), _("ERR_METHOD_NOT_IMPLEMENTED", "The %s method is not implemented", Error), _("ERR_STREAM_ALREADY_FINISHED", "Cannot call %s after a stream was finished", Error), _("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable", Error), _("ERR_STREAM_DESTROYED", "Cannot call %s after a stream was destroyed", Error), _("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), _("ERR_STREAM_PREMATURE_CLOSE", "Premature close", Error), _("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF", Error), _("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event", Error), _("ERR_STREAM_WRITE_AFTER_END", "write after end", Error), _("ERR_UNKNOWN_ENCODING", "Unknown encoding: %s", TypeError), Qr = {
    AbortError: w,
    aggregateTwoErrors: m(p),
    hideStackFrames: m,
    codes: l
  }, Qr;
}
var wi = { exports: {} }, ys;
function ki() {
  if (ys) return wi.exports;
  ys = 1;
  const { AbortController: e, AbortSignal: t } = typeof self < "u" ? self : typeof window < "u" ? window : (
    /* otherwise */
    void 0
  );
  return wi.exports = e, wi.exports.AbortSignal = t, wi.exports.default = e, wi.exports;
}
var sr = { exports: {} }, ms;
function Dr() {
  if (ms) return sr.exports;
  ms = 1;
  var e = typeof Reflect == "object" ? Reflect : null, t = e && typeof e.apply == "function" ? e.apply : function(M, D, j) {
    return Function.prototype.apply.call(M, D, j);
  }, i;
  e && typeof e.ownKeys == "function" ? i = e.ownKeys : Object.getOwnPropertySymbols ? i = function(M) {
    return Object.getOwnPropertyNames(M).concat(Object.getOwnPropertySymbols(M));
  } : i = function(M) {
    return Object.getOwnPropertyNames(M);
  };
  function r(N) {
    console && console.warn && console.warn(N);
  }
  var n = Number.isNaN || function(M) {
    return M !== M;
  };
  function s() {
    s.init.call(this);
  }
  sr.exports = s, sr.exports.once = g, s.EventEmitter = s, s.prototype._events = void 0, s.prototype._eventsCount = 0, s.prototype._maxListeners = void 0;
  var o = 10;
  function a(N) {
    if (typeof N != "function")
      throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof N);
  }
  Object.defineProperty(s, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return o;
    },
    set: function(N) {
      if (typeof N != "number" || N < 0 || n(N))
        throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + N + ".");
      o = N;
    }
  }), s.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, s.prototype.setMaxListeners = function(M) {
    if (typeof M != "number" || M < 0 || n(M))
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + M + ".");
    return this._maxListeners = M, this;
  };
  function l(N) {
    return N._maxListeners === void 0 ? s.defaultMaxListeners : N._maxListeners;
  }
  s.prototype.getMaxListeners = function() {
    return l(this);
  }, s.prototype.emit = function(M) {
    for (var D = [], j = 1; j < arguments.length; j++) D.push(arguments[j]);
    var B = M === "error", tt = this._events;
    if (tt !== void 0)
      B = B && tt.error === void 0;
    else if (!B)
      return !1;
    if (B) {
      var F;
      if (D.length > 0 && (F = D[0]), F instanceof Error)
        throw F;
      var O = new Error("Unhandled error." + (F ? " (" + F.message + ")" : ""));
      throw O.context = F, O;
    }
    var J = tt[M];
    if (J === void 0)
      return !1;
    if (typeof J == "function")
      t(J, this, D);
    else
      for (var L = J.length, at = p(J, L), j = 0; j < L; ++j)
        t(at[j], this, D);
    return !0;
  };
  function h(N, M, D, j) {
    var B, tt, F;
    if (a(D), tt = N._events, tt === void 0 ? (tt = N._events = /* @__PURE__ */ Object.create(null), N._eventsCount = 0) : (tt.newListener !== void 0 && (N.emit(
      "newListener",
      M,
      D.listener ? D.listener : D
    ), tt = N._events), F = tt[M]), F === void 0)
      F = tt[M] = D, ++N._eventsCount;
    else if (typeof F == "function" ? F = tt[M] = j ? [D, F] : [F, D] : j ? F.unshift(D) : F.push(D), B = l(N), B > 0 && F.length > B && !F.warned) {
      F.warned = !0;
      var O = new Error("Possible EventEmitter memory leak detected. " + F.length + " " + String(M) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      O.name = "MaxListenersExceededWarning", O.emitter = N, O.type = M, O.count = F.length, r(O);
    }
    return N;
  }
  s.prototype.addListener = function(M, D) {
    return h(this, M, D, !1);
  }, s.prototype.on = s.prototype.addListener, s.prototype.prependListener = function(M, D) {
    return h(this, M, D, !0);
  };
  function d() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function u(N, M, D) {
    var j = { fired: !1, wrapFn: void 0, target: N, type: M, listener: D }, B = d.bind(j);
    return B.listener = D, j.wrapFn = B, B;
  }
  s.prototype.once = function(M, D) {
    return a(D), this.on(M, u(this, M, D)), this;
  }, s.prototype.prependOnceListener = function(M, D) {
    return a(D), this.prependListener(M, u(this, M, D)), this;
  }, s.prototype.removeListener = function(M, D) {
    var j, B, tt, F, O;
    if (a(D), B = this._events, B === void 0)
      return this;
    if (j = B[M], j === void 0)
      return this;
    if (j === D || j.listener === D)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete B[M], B.removeListener && this.emit("removeListener", M, j.listener || D));
    else if (typeof j != "function") {
      for (tt = -1, F = j.length - 1; F >= 0; F--)
        if (j[F] === D || j[F].listener === D) {
          O = j[F].listener, tt = F;
          break;
        }
      if (tt < 0)
        return this;
      tt === 0 ? j.shift() : w(j, tt), j.length === 1 && (B[M] = j[0]), B.removeListener !== void 0 && this.emit("removeListener", M, O || D);
    }
    return this;
  }, s.prototype.off = s.prototype.removeListener, s.prototype.removeAllListeners = function(M) {
    var D, j, B;
    if (j = this._events, j === void 0)
      return this;
    if (j.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : j[M] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete j[M]), this;
    if (arguments.length === 0) {
      var tt = Object.keys(j), F;
      for (B = 0; B < tt.length; ++B)
        F = tt[B], F !== "removeListener" && this.removeAllListeners(F);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (D = j[M], typeof D == "function")
      this.removeListener(M, D);
    else if (D !== void 0)
      for (B = D.length - 1; B >= 0; B--)
        this.removeListener(M, D[B]);
    return this;
  };
  function _(N, M, D) {
    var j = N._events;
    if (j === void 0)
      return [];
    var B = j[M];
    return B === void 0 ? [] : typeof B == "function" ? D ? [B.listener || B] : [B] : D ? b(B) : p(B, B.length);
  }
  s.prototype.listeners = function(M) {
    return _(this, M, !0);
  }, s.prototype.rawListeners = function(M) {
    return _(this, M, !1);
  }, s.listenerCount = function(N, M) {
    return typeof N.listenerCount == "function" ? N.listenerCount(M) : m.call(N, M);
  }, s.prototype.listenerCount = m;
  function m(N) {
    var M = this._events;
    if (M !== void 0) {
      var D = M[N];
      if (typeof D == "function")
        return 1;
      if (D !== void 0)
        return D.length;
    }
    return 0;
  }
  s.prototype.eventNames = function() {
    return this._eventsCount > 0 ? i(this._events) : [];
  };
  function p(N, M) {
    for (var D = new Array(M), j = 0; j < M; ++j)
      D[j] = N[j];
    return D;
  }
  function w(N, M) {
    for (; M + 1 < N.length; M++)
      N[M] = N[M + 1];
    N.pop();
  }
  function b(N) {
    for (var M = new Array(N.length), D = 0; D < M.length; ++D)
      M[D] = N[D].listener || N[D];
    return M;
  }
  function g(N, M) {
    return new Promise(function(D, j) {
      function B(F) {
        N.removeListener(M, tt), j(F);
      }
      function tt() {
        typeof N.removeListener == "function" && N.removeListener("error", B), D([].slice.call(arguments));
      }
      v(N, M, tt, { once: !0 }), M !== "error" && E(N, B, { once: !0 });
    });
  }
  function E(N, M, D) {
    typeof N.on == "function" && v(N, "error", M, D);
  }
  function v(N, M, D, j) {
    if (typeof N.on == "function")
      j.once ? N.once(M, D) : N.on(M, D);
    else if (typeof N.addEventListener == "function")
      N.addEventListener(M, function B(tt) {
        j.once && N.removeEventListener(M, B), D(tt);
      });
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof N);
  }
  return sr.exports;
}
var bs;
function re() {
  return bs || (bs = 1, (function(e) {
    const t = me(), { format: i, inspect: r } = Xa(), {
      codes: { ERR_INVALID_ARG_TYPE: n }
    } = Zt(), { kResistStopPropagation: s, AggregateError: o, SymbolDispose: a } = Lt(), l = globalThis.AbortSignal || ki().AbortSignal, h = globalThis.AbortController || ki().AbortController, d = Object.getPrototypeOf(async function() {
    }).constructor, u = globalThis.Blob || t.Blob, _ = typeof u < "u" ? function(b) {
      return b instanceof u;
    } : function(b) {
      return !1;
    }, m = (w, b) => {
      if (w !== void 0 && (w === null || typeof w != "object" || !("aborted" in w)))
        throw new n(b, "AbortSignal", w);
    }, p = (w, b) => {
      if (typeof w != "function")
        throw new n(b, "Function", w);
    };
    e.exports = {
      AggregateError: o,
      kEmptyObject: Object.freeze({}),
      once(w) {
        let b = !1;
        return function(...g) {
          b || (b = !0, w.apply(this, g));
        };
      },
      createDeferredPromise: function() {
        let w, b;
        return {
          promise: new Promise((E, v) => {
            w = E, b = v;
          }),
          resolve: w,
          reject: b
        };
      },
      promisify(w) {
        return new Promise((b, g) => {
          w((E, ...v) => E ? g(E) : b(...v));
        });
      },
      debuglog() {
        return function() {
        };
      },
      format: i,
      inspect: r,
      types: {
        isAsyncFunction(w) {
          return w instanceof d;
        },
        isArrayBufferView(w) {
          return ArrayBuffer.isView(w);
        }
      },
      isBlob: _,
      deprecate(w, b) {
        return w;
      },
      addAbortListener: Dr().addAbortListener || function(b, g) {
        if (b === void 0)
          throw new n("signal", "AbortSignal", b);
        m(b, "signal"), p(g, "listener");
        let E;
        return b.aborted ? queueMicrotask(() => g()) : (b.addEventListener("abort", g, {
          __proto__: null,
          once: !0,
          [s]: !0
        }), E = () => {
          b.removeEventListener("abort", g);
        }), {
          __proto__: null,
          [a]() {
            var v;
            (v = E) === null || v === void 0 || v();
          }
        };
      },
      AbortSignalAny: l.any || function(b) {
        if (b.length === 1)
          return b[0];
        const g = new h(), E = () => g.abort();
        return b.forEach((v) => {
          m(v, "signals"), v.addEventListener("abort", E, {
            once: !0
          });
        }), g.signal.addEventListener(
          "abort",
          () => {
            b.forEach((v) => v.removeEventListener("abort", E));
          },
          {
            once: !0
          }
        ), g.signal;
      }
    }, e.exports.promisify.custom = Symbol.for("nodejs.util.promisify.custom");
  })(zr)), zr.exports;
}
var ar = {}, Vr, ws;
function Hi() {
  if (ws) return Vr;
  ws = 1;
  const {
    ArrayIsArray: e,
    ArrayPrototypeIncludes: t,
    ArrayPrototypeJoin: i,
    ArrayPrototypeMap: r,
    NumberIsInteger: n,
    NumberIsNaN: s,
    NumberMAX_SAFE_INTEGER: o,
    NumberMIN_SAFE_INTEGER: a,
    NumberParseInt: l,
    ObjectPrototypeHasOwnProperty: h,
    RegExpPrototypeExec: d,
    String: u,
    StringPrototypeToUpperCase: _,
    StringPrototypeTrim: m
  } = Lt(), {
    hideStackFrames: p,
    codes: { ERR_SOCKET_BAD_PORT: w, ERR_INVALID_ARG_TYPE: b, ERR_INVALID_ARG_VALUE: g, ERR_OUT_OF_RANGE: E, ERR_UNKNOWN_SIGNAL: v }
  } = Zt(), { normalizeEncoding: N } = re(), { isAsyncFunction: M, isArrayBufferView: D } = re().types, j = {};
  function B(C) {
    return C === (C | 0);
  }
  function tt(C) {
    return C === C >>> 0;
  }
  const F = /^[0-7]+$/, O = "must be a 32-bit unsigned integer or an octal string";
  function J(C, Y, it) {
    if (typeof C > "u" && (C = it), typeof C == "string") {
      if (d(F, C) === null)
        throw new g(Y, C, O);
      C = l(C, 8);
    }
    return dt(C, Y), C;
  }
  const L = p((C, Y, it = a, H = o) => {
    if (typeof C != "number") throw new b(Y, "number", C);
    if (!n(C)) throw new E(Y, "an integer", C);
    if (C < it || C > H) throw new E(Y, `>= ${it} && <= ${H}`, C);
  }), at = p((C, Y, it = -2147483648, H = 2147483647) => {
    if (typeof C != "number")
      throw new b(Y, "number", C);
    if (!n(C))
      throw new E(Y, "an integer", C);
    if (C < it || C > H)
      throw new E(Y, `>= ${it} && <= ${H}`, C);
  }), dt = p((C, Y, it = !1) => {
    if (typeof C != "number")
      throw new b(Y, "number", C);
    if (!n(C))
      throw new E(Y, "an integer", C);
    const H = it ? 1 : 0, Pt = 4294967295;
    if (C < H || C > Pt)
      throw new E(Y, `>= ${H} && <= ${Pt}`, C);
  });
  function ft(C, Y) {
    if (typeof C != "string") throw new b(Y, "string", C);
  }
  function Et(C, Y, it = void 0, H) {
    if (typeof C != "number") throw new b(Y, "number", C);
    if (it != null && C < it || H != null && C > H || (it != null || H != null) && s(C))
      throw new E(
        Y,
        `${it != null ? `>= ${it}` : ""}${it != null && H != null ? " && " : ""}${H != null ? `<= ${H}` : ""}`,
        C
      );
  }
  const V = p((C, Y, it) => {
    if (!t(it, C)) {
      const Pt = "must be one of: " + i(
        r(it, (Ut) => typeof Ut == "string" ? `'${Ut}'` : u(Ut)),
        ", "
      );
      throw new g(Y, C, Pt);
    }
  });
  function gt(C, Y) {
    if (typeof C != "boolean") throw new b(Y, "boolean", C);
  }
  function R(C, Y, it) {
    return C == null || !h(C, Y) ? it : C[Y];
  }
  const W = p((C, Y, it = null) => {
    const H = R(it, "allowArray", !1), Pt = R(it, "allowFunction", !1);
    if (!R(it, "nullable", !1) && C === null || !H && e(C) || typeof C != "object" && (!Pt || typeof C != "function"))
      throw new b(Y, "Object", C);
  }), nt = p((C, Y) => {
    if (C != null && typeof C != "object" && typeof C != "function")
      throw new b(Y, "a dictionary", C);
  }), Q = p((C, Y, it = 0) => {
    if (!e(C))
      throw new b(Y, "Array", C);
    if (C.length < it) {
      const H = `must be longer than ${it}`;
      throw new g(Y, C, H);
    }
  });
  function _t(C, Y) {
    Q(C, Y);
    for (let it = 0; it < C.length; it++)
      ft(C[it], `${Y}[${it}]`);
  }
  function mt(C, Y) {
    Q(C, Y);
    for (let it = 0; it < C.length; it++)
      gt(C[it], `${Y}[${it}]`);
  }
  function Mt(C, Y) {
    Q(C, Y);
    for (let it = 0; it < C.length; it++) {
      const H = C[it], Pt = `${Y}[${it}]`;
      if (H == null)
        throw new b(Pt, "AbortSignal", H);
      wt(H, Pt);
    }
  }
  function vt(C, Y = "signal") {
    if (ft(C, Y), j[C] === void 0)
      throw j[_(C)] !== void 0 ? new v(C + " (signals must use all capital letters)") : new v(C);
  }
  const z = p((C, Y = "buffer") => {
    if (!D(C))
      throw new b(Y, ["Buffer", "TypedArray", "DataView"], C);
  });
  function X(C, Y) {
    const it = N(Y), H = C.length;
    if (it === "hex" && H % 2 !== 0)
      throw new g("encoding", Y, `is invalid for data of length ${H}`);
  }
  function ct(C, Y = "Port", it = !0) {
    if (typeof C != "number" && typeof C != "string" || typeof C == "string" && m(C).length === 0 || +C !== +C >>> 0 || C > 65535 || C === 0 && !it)
      throw new w(Y, C, it);
    return C | 0;
  }
  const wt = p((C, Y) => {
    if (C !== void 0 && (C === null || typeof C != "object" || !("aborted" in C)))
      throw new b(Y, "AbortSignal", C);
  }), bt = p((C, Y) => {
    if (typeof C != "function") throw new b(Y, "Function", C);
  }), T = p((C, Y) => {
    if (typeof C != "function" || M(C)) throw new b(Y, "Function", C);
  }), G = p((C, Y) => {
    if (C !== void 0) throw new b(Y, "undefined", C);
  });
  function U(C, Y, it) {
    if (!t(it, C))
      throw new b(Y, `('${i(it, "|")}')`, C);
  }
  const et = /^(?:<[^>]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;
  function st(C, Y) {
    if (typeof C > "u" || !d(et, C))
      throw new g(
        Y,
        C,
        'must be an array or string of format "</styles.css>; rel=preload; as=style"'
      );
  }
  function rt(C) {
    if (typeof C == "string")
      return st(C, "hints"), C;
    if (e(C)) {
      const Y = C.length;
      let it = "";
      if (Y === 0)
        return it;
      for (let H = 0; H < Y; H++) {
        const Pt = C[H];
        st(Pt, "hints"), it += Pt, H !== Y - 1 && (it += ", ");
      }
      return it;
    }
    throw new g(
      "hints",
      C,
      'must be an array or string of format "</styles.css>; rel=preload; as=style"'
    );
  }
  return Vr = {
    isInt32: B,
    isUint32: tt,
    parseFileMode: J,
    validateArray: Q,
    validateStringArray: _t,
    validateBooleanArray: mt,
    validateAbortSignalArray: Mt,
    validateBoolean: gt,
    validateBuffer: z,
    validateDictionary: nt,
    validateEncoding: X,
    validateFunction: bt,
    validateInt32: at,
    validateInteger: L,
    validateNumber: Et,
    validateObject: W,
    validateOneOf: V,
    validatePlainFunction: T,
    validatePort: ct,
    validateSignalName: vt,
    validateString: ft,
    validateUint32: dt,
    validateUndefined: G,
    validateUnion: U,
    validateAbortSignal: wt,
    validateLinkHeaderValue: rt
  }, Vr;
}
var or = { exports: {} }, Xr = { exports: {} }, vs;
function qe() {
  if (vs) return Xr.exports;
  vs = 1;
  var e = Xr.exports = {}, t, i;
  function r() {
    throw new Error("setTimeout has not been defined");
  }
  function n() {
    throw new Error("clearTimeout has not been defined");
  }
  (function() {
    try {
      typeof setTimeout == "function" ? t = setTimeout : t = r;
    } catch {
      t = r;
    }
    try {
      typeof clearTimeout == "function" ? i = clearTimeout : i = n;
    } catch {
      i = n;
    }
  })();
  function s(w) {
    if (t === setTimeout)
      return setTimeout(w, 0);
    if ((t === r || !t) && setTimeout)
      return t = setTimeout, setTimeout(w, 0);
    try {
      return t(w, 0);
    } catch {
      try {
        return t.call(null, w, 0);
      } catch {
        return t.call(this, w, 0);
      }
    }
  }
  function o(w) {
    if (i === clearTimeout)
      return clearTimeout(w);
    if ((i === n || !i) && clearTimeout)
      return i = clearTimeout, clearTimeout(w);
    try {
      return i(w);
    } catch {
      try {
        return i.call(null, w);
      } catch {
        return i.call(this, w);
      }
    }
  }
  var a = [], l = !1, h, d = -1;
  function u() {
    !l || !h || (l = !1, h.length ? a = h.concat(a) : d = -1, a.length && _());
  }
  function _() {
    if (!l) {
      var w = s(u);
      l = !0;
      for (var b = a.length; b; ) {
        for (h = a, a = []; ++d < b; )
          h && h[d].run();
        d = -1, b = a.length;
      }
      h = null, l = !1, o(w);
    }
  }
  e.nextTick = function(w) {
    var b = new Array(arguments.length - 1);
    if (arguments.length > 1)
      for (var g = 1; g < arguments.length; g++)
        b[g - 1] = arguments[g];
    a.push(new m(w, b)), a.length === 1 && !l && s(_);
  };
  function m(w, b) {
    this.fun = w, this.array = b;
  }
  m.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, e.title = "browser", e.browser = !0, e.env = {}, e.argv = [], e.version = "", e.versions = {};
  function p() {
  }
  return e.on = p, e.addListener = p, e.once = p, e.off = p, e.removeListener = p, e.removeAllListeners = p, e.emit = p, e.prependListener = p, e.prependOnceListener = p, e.listeners = function(w) {
    return [];
  }, e.binding = function(w) {
    throw new Error("process.binding is not supported");
  }, e.cwd = function() {
    return "/";
  }, e.chdir = function(w) {
    throw new Error("process.chdir is not supported");
  }, e.umask = function() {
    return 0;
  }, Xr.exports;
}
var Kr, Es;
function be() {
  if (Es) return Kr;
  Es = 1;
  const { SymbolAsyncIterator: e, SymbolIterator: t, SymbolFor: i } = Lt(), r = i("nodejs.stream.destroyed"), n = i("nodejs.stream.errored"), s = i("nodejs.stream.readable"), o = i("nodejs.stream.writable"), a = i("nodejs.stream.disturbed"), l = i("nodejs.webstream.isClosedPromise"), h = i("nodejs.webstream.controllerErrorFunction");
  function d(R, W = !1) {
    var nt;
    return !!(R && typeof R.pipe == "function" && typeof R.on == "function" && (!W || typeof R.pause == "function" && typeof R.resume == "function") && (!R._writableState || ((nt = R._readableState) === null || nt === void 0 ? void 0 : nt.readable) !== !1) && // Duplex
    (!R._writableState || R._readableState));
  }
  function u(R) {
    var W;
    return !!(R && typeof R.write == "function" && typeof R.on == "function" && (!R._readableState || ((W = R._writableState) === null || W === void 0 ? void 0 : W.writable) !== !1));
  }
  function _(R) {
    return !!(R && typeof R.pipe == "function" && R._readableState && typeof R.on == "function" && typeof R.write == "function");
  }
  function m(R) {
    return R && (R._readableState || R._writableState || typeof R.write == "function" && typeof R.on == "function" || typeof R.pipe == "function" && typeof R.on == "function");
  }
  function p(R) {
    return !!(R && !m(R) && typeof R.pipeThrough == "function" && typeof R.getReader == "function" && typeof R.cancel == "function");
  }
  function w(R) {
    return !!(R && !m(R) && typeof R.getWriter == "function" && typeof R.abort == "function");
  }
  function b(R) {
    return !!(R && !m(R) && typeof R.readable == "object" && typeof R.writable == "object");
  }
  function g(R) {
    return p(R) || w(R) || b(R);
  }
  function E(R, W) {
    return R == null ? !1 : W === !0 ? typeof R[e] == "function" : W === !1 ? typeof R[t] == "function" : typeof R[e] == "function" || typeof R[t] == "function";
  }
  function v(R) {
    if (!m(R)) return null;
    const W = R._writableState, nt = R._readableState, Q = W || nt;
    return !!(R.destroyed || R[r] || Q != null && Q.destroyed);
  }
  function N(R) {
    if (!u(R)) return null;
    if (R.writableEnded === !0) return !0;
    const W = R._writableState;
    return W != null && W.errored ? !1 : typeof (W == null ? void 0 : W.ended) != "boolean" ? null : W.ended;
  }
  function M(R, W) {
    if (!u(R)) return null;
    if (R.writableFinished === !0) return !0;
    const nt = R._writableState;
    return nt != null && nt.errored ? !1 : typeof (nt == null ? void 0 : nt.finished) != "boolean" ? null : !!(nt.finished || W === !1 && nt.ended === !0 && nt.length === 0);
  }
  function D(R) {
    if (!d(R)) return null;
    if (R.readableEnded === !0) return !0;
    const W = R._readableState;
    return !W || W.errored ? !1 : typeof (W == null ? void 0 : W.ended) != "boolean" ? null : W.ended;
  }
  function j(R, W) {
    if (!d(R)) return null;
    const nt = R._readableState;
    return nt != null && nt.errored ? !1 : typeof (nt == null ? void 0 : nt.endEmitted) != "boolean" ? null : !!(nt.endEmitted || W === !1 && nt.ended === !0 && nt.length === 0);
  }
  function B(R) {
    return R && R[s] != null ? R[s] : typeof (R == null ? void 0 : R.readable) != "boolean" ? null : v(R) ? !1 : d(R) && R.readable && !j(R);
  }
  function tt(R) {
    return R && R[o] != null ? R[o] : typeof (R == null ? void 0 : R.writable) != "boolean" ? null : v(R) ? !1 : u(R) && R.writable && !N(R);
  }
  function F(R, W) {
    return m(R) ? v(R) ? !0 : !((W == null ? void 0 : W.readable) !== !1 && B(R) || (W == null ? void 0 : W.writable) !== !1 && tt(R)) : null;
  }
  function O(R) {
    var W, nt;
    return m(R) ? R.writableErrored ? R.writableErrored : (W = (nt = R._writableState) === null || nt === void 0 ? void 0 : nt.errored) !== null && W !== void 0 ? W : null : null;
  }
  function J(R) {
    var W, nt;
    return m(R) ? R.readableErrored ? R.readableErrored : (W = (nt = R._readableState) === null || nt === void 0 ? void 0 : nt.errored) !== null && W !== void 0 ? W : null : null;
  }
  function L(R) {
    if (!m(R))
      return null;
    if (typeof R.closed == "boolean")
      return R.closed;
    const W = R._writableState, nt = R._readableState;
    return typeof (W == null ? void 0 : W.closed) == "boolean" || typeof (nt == null ? void 0 : nt.closed) == "boolean" ? (W == null ? void 0 : W.closed) || (nt == null ? void 0 : nt.closed) : typeof R._closed == "boolean" && at(R) ? R._closed : null;
  }
  function at(R) {
    return typeof R._closed == "boolean" && typeof R._defaultKeepAlive == "boolean" && typeof R._removedConnection == "boolean" && typeof R._removedContLen == "boolean";
  }
  function dt(R) {
    return typeof R._sent100 == "boolean" && at(R);
  }
  function ft(R) {
    var W;
    return typeof R._consuming == "boolean" && typeof R._dumped == "boolean" && ((W = R.req) === null || W === void 0 ? void 0 : W.upgradeOrConnect) === void 0;
  }
  function Et(R) {
    if (!m(R)) return null;
    const W = R._writableState, nt = R._readableState, Q = W || nt;
    return !Q && dt(R) || !!(Q && Q.autoDestroy && Q.emitClose && Q.closed === !1);
  }
  function V(R) {
    var W;
    return !!(R && ((W = R[a]) !== null && W !== void 0 ? W : R.readableDidRead || R.readableAborted));
  }
  function gt(R) {
    var W, nt, Q, _t, mt, Mt, vt, z, X, ct;
    return !!(R && ((W = (nt = (Q = (_t = (mt = (Mt = R[n]) !== null && Mt !== void 0 ? Mt : R.readableErrored) !== null && mt !== void 0 ? mt : R.writableErrored) !== null && _t !== void 0 ? _t : (vt = R._readableState) === null || vt === void 0 ? void 0 : vt.errorEmitted) !== null && Q !== void 0 ? Q : (z = R._writableState) === null || z === void 0 ? void 0 : z.errorEmitted) !== null && nt !== void 0 ? nt : (X = R._readableState) === null || X === void 0 ? void 0 : X.errored) !== null && W !== void 0 ? W : !((ct = R._writableState) === null || ct === void 0) && ct.errored));
  }
  return Kr = {
    isDestroyed: v,
    kIsDestroyed: r,
    isDisturbed: V,
    kIsDisturbed: a,
    isErrored: gt,
    kIsErrored: n,
    isReadable: B,
    kIsReadable: s,
    kIsClosedPromise: l,
    kControllerErrorFunction: h,
    kIsWritable: o,
    isClosed: L,
    isDuplexNodeStream: _,
    isFinished: F,
    isIterable: E,
    isReadableNodeStream: d,
    isReadableStream: p,
    isReadableEnded: D,
    isReadableFinished: j,
    isReadableErrored: J,
    isNodeStream: m,
    isWebStream: g,
    isWritable: tt,
    isWritableNodeStream: u,
    isWritableStream: w,
    isWritableEnded: N,
    isWritableFinished: M,
    isWritableErrored: O,
    isServerRequest: ft,
    isServerResponse: dt,
    willEmitClose: Et,
    isTransformStream: b
  }, Kr;
}
var xs;
function Ne() {
  if (xs) return or.exports;
  xs = 1;
  const e = qe(), { AbortError: t, codes: i } = Zt(), { ERR_INVALID_ARG_TYPE: r, ERR_STREAM_PREMATURE_CLOSE: n } = i, { kEmptyObject: s, once: o } = re(), { validateAbortSignal: a, validateFunction: l, validateObject: h, validateBoolean: d } = Hi(), { Promise: u, PromisePrototypeThen: _, SymbolDispose: m } = Lt(), {
    isClosed: p,
    isReadable: w,
    isReadableNodeStream: b,
    isReadableStream: g,
    isReadableFinished: E,
    isReadableErrored: v,
    isWritable: N,
    isWritableNodeStream: M,
    isWritableStream: D,
    isWritableFinished: j,
    isWritableErrored: B,
    isNodeStream: tt,
    willEmitClose: F,
    kIsClosedPromise: O
  } = be();
  let J;
  function L(V) {
    return V.setHeader && typeof V.abort == "function";
  }
  const at = () => {
  };
  function dt(V, gt, R) {
    var W, nt;
    if (arguments.length === 2 ? (R = gt, gt = s) : gt == null ? gt = s : h(gt, "options"), l(R, "callback"), a(gt.signal, "options.signal"), R = o(R), g(V) || D(V))
      return ft(V, gt, R);
    if (!tt(V))
      throw new r("stream", ["ReadableStream", "WritableStream", "Stream"], V);
    const Q = (W = gt.readable) !== null && W !== void 0 ? W : b(V), _t = (nt = gt.writable) !== null && nt !== void 0 ? nt : M(V), mt = V._writableState, Mt = V._readableState, vt = () => {
      V.writable || ct();
    };
    let z = F(V) && b(V) === Q && M(V) === _t, X = j(V, !1);
    const ct = () => {
      X = !0, V.destroyed && (z = !1), !(z && (!V.readable || Q)) && (!Q || wt) && R.call(V);
    };
    let wt = E(V, !1);
    const bt = () => {
      wt = !0, V.destroyed && (z = !1), !(z && (!V.writable || _t)) && (!_t || X) && R.call(V);
    }, T = (C) => {
      R.call(V, C);
    };
    let G = p(V);
    const U = () => {
      G = !0;
      const C = B(V) || v(V);
      if (C && typeof C != "boolean")
        return R.call(V, C);
      if (Q && !wt && b(V, !0) && !E(V, !1))
        return R.call(V, new n());
      if (_t && !X && !j(V, !1))
        return R.call(V, new n());
      R.call(V);
    }, et = () => {
      G = !0;
      const C = B(V) || v(V);
      if (C && typeof C != "boolean")
        return R.call(V, C);
      R.call(V);
    }, st = () => {
      V.req.on("finish", ct);
    };
    L(V) ? (V.on("complete", ct), z || V.on("abort", U), V.req ? st() : V.on("request", st)) : _t && !mt && (V.on("end", vt), V.on("close", vt)), !z && typeof V.aborted == "boolean" && V.on("aborted", U), V.on("end", bt), V.on("finish", ct), gt.error !== !1 && V.on("error", T), V.on("close", U), G ? e.nextTick(U) : mt != null && mt.errorEmitted || Mt != null && Mt.errorEmitted ? z || e.nextTick(et) : (!Q && (!z || w(V)) && (X || N(V) === !1) || !_t && (!z || N(V)) && (wt || w(V) === !1) || Mt && V.req && V.aborted) && e.nextTick(et);
    const rt = () => {
      R = at, V.removeListener("aborted", U), V.removeListener("complete", ct), V.removeListener("abort", U), V.removeListener("request", st), V.req && V.req.removeListener("finish", ct), V.removeListener("end", vt), V.removeListener("close", vt), V.removeListener("finish", ct), V.removeListener("end", bt), V.removeListener("error", T), V.removeListener("close", U);
    };
    if (gt.signal && !G) {
      const C = () => {
        const Y = R;
        rt(), Y.call(
          V,
          new t(void 0, {
            cause: gt.signal.reason
          })
        );
      };
      if (gt.signal.aborted)
        e.nextTick(C);
      else {
        J = J || re().addAbortListener;
        const Y = J(gt.signal, C), it = R;
        R = o((...H) => {
          Y[m](), it.apply(V, H);
        });
      }
    }
    return rt;
  }
  function ft(V, gt, R) {
    let W = !1, nt = at;
    if (gt.signal)
      if (nt = () => {
        W = !0, R.call(
          V,
          new t(void 0, {
            cause: gt.signal.reason
          })
        );
      }, gt.signal.aborted)
        e.nextTick(nt);
      else {
        J = J || re().addAbortListener;
        const _t = J(gt.signal, nt), mt = R;
        R = o((...Mt) => {
          _t[m](), mt.apply(V, Mt);
        });
      }
    const Q = (..._t) => {
      W || e.nextTick(() => R.apply(V, _t));
    };
    return _(V[O].promise, Q, Q), at;
  }
  function Et(V, gt) {
    var R;
    let W = !1;
    return gt === null && (gt = s), (R = gt) !== null && R !== void 0 && R.cleanup && (d(gt.cleanup, "cleanup"), W = gt.cleanup), new u((nt, Q) => {
      const _t = dt(V, gt, (mt) => {
        W && _t(), mt ? Q(mt) : nt();
      });
    });
  }
  return or.exports = dt, or.exports.finished = Et, or.exports;
}
var Jr, Ss;
function hi() {
  if (Ss) return Jr;
  Ss = 1;
  const e = qe(), {
    aggregateTwoErrors: t,
    codes: { ERR_MULTIPLE_CALLBACK: i },
    AbortError: r
  } = Zt(), { Symbol: n } = Lt(), { kIsDestroyed: s, isDestroyed: o, isFinished: a, isServerRequest: l } = be(), h = n("kDestroy"), d = n("kConstruct");
  function u(F, O, J) {
    F && (F.stack, O && !O.errored && (O.errored = F), J && !J.errored && (J.errored = F));
  }
  function _(F, O) {
    const J = this._readableState, L = this._writableState, at = L || J;
    return L != null && L.destroyed || J != null && J.destroyed ? (typeof O == "function" && O(), this) : (u(F, L, J), L && (L.destroyed = !0), J && (J.destroyed = !0), at.constructed ? m(this, F, O) : this.once(h, function(dt) {
      m(this, t(dt, F), O);
    }), this);
  }
  function m(F, O, J) {
    let L = !1;
    function at(dt) {
      if (L)
        return;
      L = !0;
      const ft = F._readableState, Et = F._writableState;
      u(dt, Et, ft), Et && (Et.closed = !0), ft && (ft.closed = !0), typeof J == "function" && J(dt), dt ? e.nextTick(p, F, dt) : e.nextTick(w, F);
    }
    try {
      F._destroy(O || null, at);
    } catch (dt) {
      at(dt);
    }
  }
  function p(F, O) {
    b(F, O), w(F);
  }
  function w(F) {
    const O = F._readableState, J = F._writableState;
    J && (J.closeEmitted = !0), O && (O.closeEmitted = !0), (J != null && J.emitClose || O != null && O.emitClose) && F.emit("close");
  }
  function b(F, O) {
    const J = F._readableState, L = F._writableState;
    L != null && L.errorEmitted || J != null && J.errorEmitted || (L && (L.errorEmitted = !0), J && (J.errorEmitted = !0), F.emit("error", O));
  }
  function g() {
    const F = this._readableState, O = this._writableState;
    F && (F.constructed = !0, F.closed = !1, F.closeEmitted = !1, F.destroyed = !1, F.errored = null, F.errorEmitted = !1, F.reading = !1, F.ended = F.readable === !1, F.endEmitted = F.readable === !1), O && (O.constructed = !0, O.destroyed = !1, O.closed = !1, O.closeEmitted = !1, O.errored = null, O.errorEmitted = !1, O.finalCalled = !1, O.prefinished = !1, O.ended = O.writable === !1, O.ending = O.writable === !1, O.finished = O.writable === !1);
  }
  function E(F, O, J) {
    const L = F._readableState, at = F._writableState;
    if (at != null && at.destroyed || L != null && L.destroyed)
      return this;
    L != null && L.autoDestroy || at != null && at.autoDestroy ? F.destroy(O) : O && (O.stack, at && !at.errored && (at.errored = O), L && !L.errored && (L.errored = O), J ? e.nextTick(b, F, O) : b(F, O));
  }
  function v(F, O) {
    if (typeof F._construct != "function")
      return;
    const J = F._readableState, L = F._writableState;
    J && (J.constructed = !1), L && (L.constructed = !1), F.once(d, O), !(F.listenerCount(d) > 1) && e.nextTick(N, F);
  }
  function N(F) {
    let O = !1;
    function J(L) {
      if (O) {
        E(F, L ?? new i());
        return;
      }
      O = !0;
      const at = F._readableState, dt = F._writableState, ft = dt || at;
      at && (at.constructed = !0), dt && (dt.constructed = !0), ft.destroyed ? F.emit(h, L) : L ? E(F, L, !0) : e.nextTick(M, F);
    }
    try {
      F._construct((L) => {
        e.nextTick(J, L);
      });
    } catch (L) {
      e.nextTick(J, L);
    }
  }
  function M(F) {
    F.emit(d);
  }
  function D(F) {
    return (F == null ? void 0 : F.setHeader) && typeof F.abort == "function";
  }
  function j(F) {
    F.emit("close");
  }
  function B(F, O) {
    F.emit("error", O), e.nextTick(j, F);
  }
  function tt(F, O) {
    !F || o(F) || (!O && !a(F) && (O = new r()), l(F) ? (F.socket = null, F.destroy(O)) : D(F) ? F.abort() : D(F.req) ? F.req.abort() : typeof F.destroy == "function" ? F.destroy(O) : typeof F.close == "function" ? F.close() : O ? e.nextTick(B, F, O) : e.nextTick(j, F), F.destroyed || (F[s] = !0));
  }
  return Jr = {
    construct: v,
    destroyer: tt,
    destroy: _,
    undestroy: g,
    errorOrDestroy: E
  }, Jr;
}
var Yr, Ms;
function qn() {
  if (Ms) return Yr;
  Ms = 1;
  const { ArrayIsArray: e, ObjectSetPrototypeOf: t } = Lt(), { EventEmitter: i } = Dr();
  function r(s) {
    i.call(this, s);
  }
  t(r.prototype, i.prototype), t(r, i), r.prototype.pipe = function(s, o) {
    const a = this;
    function l(w) {
      s.writable && s.write(w) === !1 && a.pause && a.pause();
    }
    a.on("data", l);
    function h() {
      a.readable && a.resume && a.resume();
    }
    s.on("drain", h), !s._isStdio && (!o || o.end !== !1) && (a.on("end", u), a.on("close", _));
    let d = !1;
    function u() {
      d || (d = !0, s.end());
    }
    function _() {
      d || (d = !0, typeof s.destroy == "function" && s.destroy());
    }
    function m(w) {
      p(), i.listenerCount(this, "error") === 0 && this.emit("error", w);
    }
    n(a, "error", m), n(s, "error", m);
    function p() {
      a.removeListener("data", l), s.removeListener("drain", h), a.removeListener("end", u), a.removeListener("close", _), a.removeListener("error", m), s.removeListener("error", m), a.removeListener("end", p), a.removeListener("close", p), s.removeListener("close", p);
    }
    return a.on("end", p), a.on("close", p), s.on("close", p), s.emit("pipe", a), s;
  };
  function n(s, o, a) {
    if (typeof s.prependListener == "function") return s.prependListener(o, a);
    !s._events || !s._events[o] ? s.on(o, a) : e(s._events[o]) ? s._events[o].unshift(a) : s._events[o] = [a, s._events[o]];
  }
  return Yr = {
    Stream: r,
    prependListener: n
  }, Yr;
}
var Zr = { exports: {} }, Ps;
function Or() {
  return Ps || (Ps = 1, (function(e) {
    const { SymbolDispose: t } = Lt(), { AbortError: i, codes: r } = Zt(), { isNodeStream: n, isWebStream: s, kControllerErrorFunction: o } = be(), a = Ne(), { ERR_INVALID_ARG_TYPE: l } = r;
    let h;
    const d = (u, _) => {
      if (typeof u != "object" || !("aborted" in u))
        throw new l(_, "AbortSignal", u);
    };
    e.exports.addAbortSignal = function(_, m) {
      if (d(_, "signal"), !n(m) && !s(m))
        throw new l("stream", ["ReadableStream", "WritableStream", "Stream"], m);
      return e.exports.addAbortSignalNoValidate(_, m);
    }, e.exports.addAbortSignalNoValidate = function(u, _) {
      if (typeof u != "object" || !("aborted" in u))
        return _;
      const m = n(_) ? () => {
        _.destroy(
          new i(void 0, {
            cause: u.reason
          })
        );
      } : () => {
        _[o](
          new i(void 0, {
            cause: u.reason
          })
        );
      };
      if (u.aborted)
        m();
      else {
        h = h || re().addAbortListener;
        const p = h(u, m);
        a(_, p[t]);
      }
      return _;
    };
  })(Zr)), Zr.exports;
}
var tn, As;
function Eh() {
  if (As) return tn;
  As = 1;
  const { StringPrototypeSlice: e, SymbolIterator: t, TypedArrayPrototypeSet: i, Uint8Array: r } = Lt(), { Buffer: n } = me(), { inspect: s } = re();
  return tn = class {
    constructor() {
      this.head = null, this.tail = null, this.length = 0;
    }
    push(a) {
      const l = {
        data: a,
        next: null
      };
      this.length > 0 ? this.tail.next = l : this.head = l, this.tail = l, ++this.length;
    }
    unshift(a) {
      const l = {
        data: a,
        next: this.head
      };
      this.length === 0 && (this.tail = l), this.head = l, ++this.length;
    }
    shift() {
      if (this.length === 0) return;
      const a = this.head.data;
      return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, a;
    }
    clear() {
      this.head = this.tail = null, this.length = 0;
    }
    join(a) {
      if (this.length === 0) return "";
      let l = this.head, h = "" + l.data;
      for (; (l = l.next) !== null; ) h += a + l.data;
      return h;
    }
    concat(a) {
      if (this.length === 0) return n.alloc(0);
      const l = n.allocUnsafe(a >>> 0);
      let h = this.head, d = 0;
      for (; h; )
        i(l, h.data, d), d += h.data.length, h = h.next;
      return l;
    }
    // Consumes a specified amount of bytes or characters from the buffered data.
    consume(a, l) {
      const h = this.head.data;
      if (a < h.length) {
        const d = h.slice(0, a);
        return this.head.data = h.slice(a), d;
      }
      return a === h.length ? this.shift() : l ? this._getString(a) : this._getBuffer(a);
    }
    first() {
      return this.head.data;
    }
    *[t]() {
      for (let a = this.head; a; a = a.next)
        yield a.data;
    }
    // Consumes a specified amount of characters from the buffered data.
    _getString(a) {
      let l = "", h = this.head, d = 0;
      do {
        const u = h.data;
        if (a > u.length)
          l += u, a -= u.length;
        else {
          a === u.length ? (l += u, ++d, h.next ? this.head = h.next : this.head = this.tail = null) : (l += e(u, 0, a), this.head = h, h.data = e(u, a));
          break;
        }
        ++d;
      } while ((h = h.next) !== null);
      return this.length -= d, l;
    }
    // Consumes a specified amount of bytes from the buffered data.
    _getBuffer(a) {
      const l = n.allocUnsafe(a), h = a;
      let d = this.head, u = 0;
      do {
        const _ = d.data;
        if (a > _.length)
          i(l, _, h - a), a -= _.length;
        else {
          a === _.length ? (i(l, _, h - a), ++u, d.next ? this.head = d.next : this.head = this.tail = null) : (i(l, new r(_.buffer, _.byteOffset, a), h - a), this.head = d, d.data = _.slice(a));
          break;
        }
        ++u;
      } while ((d = d.next) !== null);
      return this.length -= u, l;
    }
    // Make sure the linked list only shows the minimal necessary information.
    [Symbol.for("nodejs.util.inspect.custom")](a, l) {
      return s(this, {
        ...l,
        // Only inspect one level.
        depth: 0,
        // It should not recurse.
        customInspect: !1
      });
    }
  }, tn;
}
var en, Ns;
function Lr() {
  if (Ns) return en;
  Ns = 1;
  const { MathFloor: e, NumberIsInteger: t } = Lt(), { validateInteger: i } = Hi(), { ERR_INVALID_ARG_VALUE: r } = Zt().codes;
  let n = 16 * 1024, s = 16;
  function o(d, u, _) {
    return d.highWaterMark != null ? d.highWaterMark : u ? d[_] : null;
  }
  function a(d) {
    return d ? s : n;
  }
  function l(d, u) {
    i(u, "value", 0), d ? s = u : n = u;
  }
  function h(d, u, _, m) {
    const p = o(u, m, _);
    if (p != null) {
      if (!t(p) || p < 0) {
        const w = m ? `options.${_}` : "options.highWaterMark";
        throw new r(w, p);
      }
      return e(p);
    }
    return a(d.objectMode);
  }
  return en = {
    getHighWaterMark: h,
    getDefaultHighWaterMark: a,
    setDefaultHighWaterMark: l
  }, en;
}
var rn = {}, hr = { exports: {} };
/*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
var Rs;
function xh() {
  return Rs || (Rs = 1, (function(e, t) {
    var i = me(), r = i.Buffer;
    function n(o, a) {
      for (var l in o)
        a[l] = o[l];
    }
    r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow ? e.exports = i : (n(i, t), t.Buffer = s);
    function s(o, a, l) {
      return r(o, a, l);
    }
    s.prototype = Object.create(r.prototype), n(r, s), s.from = function(o, a, l) {
      if (typeof o == "number")
        throw new TypeError("Argument must not be a number");
      return r(o, a, l);
    }, s.alloc = function(o, a, l) {
      if (typeof o != "number")
        throw new TypeError("Argument must be a number");
      var h = r(o);
      return a !== void 0 ? typeof l == "string" ? h.fill(a, l) : h.fill(a) : h.fill(0), h;
    }, s.allocUnsafe = function(o) {
      if (typeof o != "number")
        throw new TypeError("Argument must be a number");
      return r(o);
    }, s.allocUnsafeSlow = function(o) {
      if (typeof o != "number")
        throw new TypeError("Argument must be a number");
      return i.SlowBuffer(o);
    };
  })(hr, hr.exports)), hr.exports;
}
var Is;
function Sh() {
  if (Is) return rn;
  Is = 1;
  var e = xh().Buffer, t = e.isEncoding || function(g) {
    switch (g = "" + g, g && g.toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
      case "raw":
        return !0;
      default:
        return !1;
    }
  };
  function i(g) {
    if (!g) return "utf8";
    for (var E; ; )
      switch (g) {
        case "utf8":
        case "utf-8":
          return "utf8";
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return "utf16le";
        case "latin1":
        case "binary":
          return "latin1";
        case "base64":
        case "ascii":
        case "hex":
          return g;
        default:
          if (E) return;
          g = ("" + g).toLowerCase(), E = !0;
      }
  }
  function r(g) {
    var E = i(g);
    if (typeof E != "string" && (e.isEncoding === t || !t(g))) throw new Error("Unknown encoding: " + g);
    return E || g;
  }
  rn.StringDecoder = n;
  function n(g) {
    this.encoding = r(g);
    var E;
    switch (this.encoding) {
      case "utf16le":
        this.text = u, this.end = _, E = 4;
        break;
      case "utf8":
        this.fillLast = l, E = 4;
        break;
      case "base64":
        this.text = m, this.end = p, E = 3;
        break;
      default:
        this.write = w, this.end = b;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = e.allocUnsafe(E);
  }
  n.prototype.write = function(g) {
    if (g.length === 0) return "";
    var E, v;
    if (this.lastNeed) {
      if (E = this.fillLast(g), E === void 0) return "";
      v = this.lastNeed, this.lastNeed = 0;
    } else
      v = 0;
    return v < g.length ? E ? E + this.text(g, v) : this.text(g, v) : E || "";
  }, n.prototype.end = d, n.prototype.text = h, n.prototype.fillLast = function(g) {
    if (this.lastNeed <= g.length)
      return g.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    g.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, g.length), this.lastNeed -= g.length;
  };
  function s(g) {
    return g <= 127 ? 0 : g >> 5 === 6 ? 2 : g >> 4 === 14 ? 3 : g >> 3 === 30 ? 4 : g >> 6 === 2 ? -1 : -2;
  }
  function o(g, E, v) {
    var N = E.length - 1;
    if (N < v) return 0;
    var M = s(E[N]);
    return M >= 0 ? (M > 0 && (g.lastNeed = M - 1), M) : --N < v || M === -2 ? 0 : (M = s(E[N]), M >= 0 ? (M > 0 && (g.lastNeed = M - 2), M) : --N < v || M === -2 ? 0 : (M = s(E[N]), M >= 0 ? (M > 0 && (M === 2 ? M = 0 : g.lastNeed = M - 3), M) : 0));
  }
  function a(g, E, v) {
    if ((E[0] & 192) !== 128)
      return g.lastNeed = 0, "�";
    if (g.lastNeed > 1 && E.length > 1) {
      if ((E[1] & 192) !== 128)
        return g.lastNeed = 1, "�";
      if (g.lastNeed > 2 && E.length > 2 && (E[2] & 192) !== 128)
        return g.lastNeed = 2, "�";
    }
  }
  function l(g) {
    var E = this.lastTotal - this.lastNeed, v = a(this, g);
    if (v !== void 0) return v;
    if (this.lastNeed <= g.length)
      return g.copy(this.lastChar, E, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    g.copy(this.lastChar, E, 0, g.length), this.lastNeed -= g.length;
  }
  function h(g, E) {
    var v = o(this, g, E);
    if (!this.lastNeed) return g.toString("utf8", E);
    this.lastTotal = v;
    var N = g.length - (v - this.lastNeed);
    return g.copy(this.lastChar, 0, N), g.toString("utf8", E, N);
  }
  function d(g) {
    var E = g && g.length ? this.write(g) : "";
    return this.lastNeed ? E + "�" : E;
  }
  function u(g, E) {
    if ((g.length - E) % 2 === 0) {
      var v = g.toString("utf16le", E);
      if (v) {
        var N = v.charCodeAt(v.length - 1);
        if (N >= 55296 && N <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = g[g.length - 2], this.lastChar[1] = g[g.length - 1], v.slice(0, -1);
      }
      return v;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = g[g.length - 1], g.toString("utf16le", E, g.length - 1);
  }
  function _(g) {
    var E = g && g.length ? this.write(g) : "";
    if (this.lastNeed) {
      var v = this.lastTotal - this.lastNeed;
      return E + this.lastChar.toString("utf16le", 0, v);
    }
    return E;
  }
  function m(g, E) {
    var v = (g.length - E) % 3;
    return v === 0 ? g.toString("base64", E) : (this.lastNeed = 3 - v, this.lastTotal = 3, v === 1 ? this.lastChar[0] = g[g.length - 1] : (this.lastChar[0] = g[g.length - 2], this.lastChar[1] = g[g.length - 1]), g.toString("base64", E, g.length - v));
  }
  function p(g) {
    var E = g && g.length ? this.write(g) : "";
    return this.lastNeed ? E + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : E;
  }
  function w(g) {
    return g.toString(this.encoding);
  }
  function b(g) {
    return g && g.length ? this.write(g) : "";
  }
  return rn;
}
var nn, Cs;
function Ka() {
  if (Cs) return nn;
  Cs = 1;
  const e = qe(), { PromisePrototypeThen: t, SymbolAsyncIterator: i, SymbolIterator: r } = Lt(), { Buffer: n } = me(), { ERR_INVALID_ARG_TYPE: s, ERR_STREAM_NULL_VALUES: o } = Zt().codes;
  function a(l, h, d) {
    let u;
    if (typeof h == "string" || h instanceof n)
      return new l({
        objectMode: !0,
        ...d,
        read() {
          this.push(h), this.push(null);
        }
      });
    let _;
    if (h && h[i])
      _ = !0, u = h[i]();
    else if (h && h[r])
      _ = !1, u = h[r]();
    else
      throw new s("iterable", ["Iterable"], h);
    const m = new l({
      objectMode: !0,
      highWaterMark: 1,
      // TODO(ronag): What options should be allowed?
      ...d
    });
    let p = !1;
    m._read = function() {
      p || (p = !0, b());
    }, m._destroy = function(g, E) {
      t(
        w(g),
        () => e.nextTick(E, g),
        // nextTick is here in case cb throws
        (v) => e.nextTick(E, v || g)
      );
    };
    async function w(g) {
      const E = g != null, v = typeof u.throw == "function";
      if (E && v) {
        const { value: N, done: M } = await u.throw(g);
        if (await N, M)
          return;
      }
      if (typeof u.return == "function") {
        const { value: N } = await u.return();
        await N;
      }
    }
    async function b() {
      for (; ; ) {
        try {
          const { value: g, done: E } = _ ? await u.next() : u.next();
          if (E)
            m.push(null);
          else {
            const v = g && typeof g.then == "function" ? await g : g;
            if (v === null)
              throw p = !1, new o();
            if (m.push(v))
              continue;
            p = !1;
          }
        } catch (g) {
          m.destroy(g);
        }
        break;
      }
    }
    return m;
  }
  return nn = a, nn;
}
var sn, Ts;
function jr() {
  if (Ts) return sn;
  Ts = 1;
  const e = qe(), {
    ArrayPrototypeIndexOf: t,
    NumberIsInteger: i,
    NumberIsNaN: r,
    NumberParseInt: n,
    ObjectDefineProperties: s,
    ObjectKeys: o,
    ObjectSetPrototypeOf: a,
    Promise: l,
    SafeSet: h,
    SymbolAsyncDispose: d,
    SymbolAsyncIterator: u,
    Symbol: _
  } = Lt();
  sn = H, H.ReadableState = it;
  const { EventEmitter: m } = Dr(), { Stream: p, prependListener: w } = qn(), { Buffer: b } = me(), { addAbortSignal: g } = Or(), E = Ne();
  let v = re().debuglog("stream", (x) => {
    v = x;
  });
  const N = Eh(), M = hi(), { getHighWaterMark: D, getDefaultHighWaterMark: j } = Lr(), {
    aggregateTwoErrors: B,
    codes: {
      ERR_INVALID_ARG_TYPE: tt,
      ERR_METHOD_NOT_IMPLEMENTED: F,
      ERR_OUT_OF_RANGE: O,
      ERR_STREAM_PUSH_AFTER_EOF: J,
      ERR_STREAM_UNSHIFT_AFTER_END_EVENT: L
    },
    AbortError: at
  } = Zt(), { validateObject: dt } = Hi(), ft = _("kPaused"), { StringDecoder: Et } = Sh(), V = Ka();
  a(H.prototype, p.prototype), a(H, p);
  const gt = () => {
  }, { errorOrDestroy: R } = M, W = 1, nt = 2, Q = 4, _t = 8, mt = 16, Mt = 32, vt = 64, z = 128, X = 256, ct = 512, wt = 1024, bt = 2048, T = 4096, G = 8192, U = 16384, et = 32768, st = 65536, rt = 1 << 17, C = 1 << 18;
  function Y(x) {
    return {
      enumerable: !1,
      get() {
        return (this.state & x) !== 0;
      },
      set(A) {
        A ? this.state |= x : this.state &= ~x;
      }
    };
  }
  s(it.prototype, {
    objectMode: Y(W),
    ended: Y(nt),
    endEmitted: Y(Q),
    reading: Y(_t),
    // Stream is still being constructed and cannot be
    // destroyed until construction finished or failed.
    // Async construction is opt in, therefore we start as
    // constructed.
    constructed: Y(mt),
    // A flag to be able to tell if the event 'readable'/'data' is emitted
    // immediately, or on a later tick.  We set this to true at first, because
    // any actions that shouldn't happen until "later" should generally also
    // not happen before the first read call.
    sync: Y(Mt),
    // Whenever we return null, then we set a flag to say
    // that we're awaiting a 'readable' event emission.
    needReadable: Y(vt),
    emittedReadable: Y(z),
    readableListening: Y(X),
    resumeScheduled: Y(ct),
    // True if the error was already emitted and should not be thrown again.
    errorEmitted: Y(wt),
    emitClose: Y(bt),
    autoDestroy: Y(T),
    // Has it been destroyed.
    destroyed: Y(G),
    // Indicates whether the stream has finished destroying.
    closed: Y(U),
    // True if close has been emitted or would have been emitted
    // depending on emitClose.
    closeEmitted: Y(et),
    multiAwaitDrain: Y(st),
    // If true, a maybeReadMore has been scheduled.
    readingMore: Y(rt),
    dataEmitted: Y(C)
  });
  function it(x, A, ot) {
    typeof ot != "boolean" && (ot = A instanceof ye()), this.state = bt | T | mt | Mt, x && x.objectMode && (this.state |= W), ot && x && x.readableObjectMode && (this.state |= W), this.highWaterMark = x ? D(this, x, "readableHighWaterMark", ot) : j(!1), this.buffer = new N(), this.length = 0, this.pipes = [], this.flowing = null, this[ft] = null, x && x.emitClose === !1 && (this.state &= ~bt), x && x.autoDestroy === !1 && (this.state &= ~T), this.errored = null, this.defaultEncoding = x && x.defaultEncoding || "utf8", this.awaitDrainWriters = null, this.decoder = null, this.encoding = null, x && x.encoding && (this.decoder = new Et(x.encoding), this.encoding = x.encoding);
  }
  function H(x) {
    if (!(this instanceof H)) return new H(x);
    const A = this instanceof ye();
    this._readableState = new it(x, this, A), x && (typeof x.read == "function" && (this._read = x.read), typeof x.destroy == "function" && (this._destroy = x.destroy), typeof x.construct == "function" && (this._construct = x.construct), x.signal && !A && g(x.signal, this)), p.call(this, x), M.construct(this, () => {
      this._readableState.needReadable && I(this, this._readableState);
    });
  }
  H.prototype.destroy = M.destroy, H.prototype._undestroy = M.undestroy, H.prototype._destroy = function(x, A) {
    A(x);
  }, H.prototype[m.captureRejectionSymbol] = function(x) {
    this.destroy(x);
  }, H.prototype[d] = function() {
    let x;
    return this.destroyed || (x = this.readableEnded ? null : new at(), this.destroy(x)), new l((A, ot) => E(this, (ht) => ht && ht !== x ? ot(ht) : A(null)));
  }, H.prototype.push = function(x, A) {
    return Pt(this, x, A, !1);
  }, H.prototype.unshift = function(x, A) {
    return Pt(this, x, A, !0);
  };
  function Pt(x, A, ot, ht) {
    v("readableAddChunk", A);
    const yt = x._readableState;
    let Wt;
    if ((yt.state & W) === 0 && (typeof A == "string" ? (ot = ot || yt.defaultEncoding, yt.encoding !== ot && (ht && yt.encoding ? A = b.from(A, ot).toString(yt.encoding) : (A = b.from(A, ot), ot = ""))) : A instanceof b ? ot = "" : p._isUint8Array(A) ? (A = p._uint8ArrayToBuffer(A), ot = "") : A != null && (Wt = new tt("chunk", ["string", "Buffer", "Uint8Array"], A))), Wt)
      R(x, Wt);
    else if (A === null)
      yt.state &= ~_t, f(x, yt);
    else if ((yt.state & W) !== 0 || A && A.length > 0)
      if (ht)
        if ((yt.state & Q) !== 0) R(x, new L());
        else {
          if (yt.destroyed || yt.errored) return !1;
          Ut(x, yt, A, !0);
        }
      else if (yt.ended)
        R(x, new J());
      else {
        if (yt.destroyed || yt.errored)
          return !1;
        yt.state &= ~_t, yt.decoder && !ot ? (A = yt.decoder.write(A), yt.objectMode || A.length !== 0 ? Ut(x, yt, A, !1) : I(x, yt)) : Ut(x, yt, A, !1);
      }
    else ht || (yt.state &= ~_t, I(x, yt));
    return !yt.ended && (yt.length < yt.highWaterMark || yt.length === 0);
  }
  function Ut(x, A, ot, ht) {
    A.flowing && A.length === 0 && !A.sync && x.listenerCount("data") > 0 ? ((A.state & st) !== 0 ? A.awaitDrainWriters.clear() : A.awaitDrainWriters = null, A.dataEmitted = !0, x.emit("data", ot)) : (A.length += A.objectMode ? 1 : ot.length, ht ? A.buffer.unshift(ot) : A.buffer.push(ot), (A.state & vt) !== 0 && c(x)), I(x, A);
  }
  H.prototype.isPaused = function() {
    const x = this._readableState;
    return x[ft] === !0 || x.flowing === !1;
  }, H.prototype.setEncoding = function(x) {
    const A = new Et(x);
    this._readableState.decoder = A, this._readableState.encoding = this._readableState.decoder.encoding;
    const ot = this._readableState.buffer;
    let ht = "";
    for (const yt of ot)
      ht += A.write(yt);
    return ot.clear(), ht !== "" && ot.push(ht), this._readableState.length = ht.length, this;
  };
  const St = 1073741824;
  function zt(x) {
    if (x > St)
      throw new O("size", "<= 1GiB", x);
    return x--, x |= x >>> 1, x |= x >>> 2, x |= x >>> 4, x |= x >>> 8, x |= x >>> 16, x++, x;
  }
  function y(x, A) {
    return x <= 0 || A.length === 0 && A.ended ? 0 : (A.state & W) !== 0 ? 1 : r(x) ? A.flowing && A.length ? A.buffer.first().length : A.length : x <= A.length ? x : A.ended ? A.length : 0;
  }
  H.prototype.read = function(x) {
    v("read", x), x === void 0 ? x = NaN : i(x) || (x = n(x, 10));
    const A = this._readableState, ot = x;
    if (x > A.highWaterMark && (A.highWaterMark = zt(x)), x !== 0 && (A.state &= ~z), x === 0 && A.needReadable && ((A.highWaterMark !== 0 ? A.length >= A.highWaterMark : A.length > 0) || A.ended))
      return v("read: emitReadable", A.length, A.ended), A.length === 0 && A.ended ? Bt(this) : c(this), null;
    if (x = y(x, A), x === 0 && A.ended)
      return A.length === 0 && Bt(this), null;
    let ht = (A.state & vt) !== 0;
    if (v("need readable", ht), (A.length === 0 || A.length - x < A.highWaterMark) && (ht = !0, v("length less than watermark", ht)), A.ended || A.reading || A.destroyed || A.errored || !A.constructed)
      ht = !1, v("reading, ended or constructing", ht);
    else if (ht) {
      v("do read"), A.state |= _t | Mt, A.length === 0 && (A.state |= vt);
      try {
        this._read(A.highWaterMark);
      } catch (Wt) {
        R(this, Wt);
      }
      A.state &= ~Mt, A.reading || (x = y(ot, A));
    }
    let yt;
    return x > 0 ? yt = jt(x, A) : yt = null, yt === null ? (A.needReadable = A.length <= A.highWaterMark, x = 0) : (A.length -= x, A.multiAwaitDrain ? A.awaitDrainWriters.clear() : A.awaitDrainWriters = null), A.length === 0 && (A.ended || (A.needReadable = !0), ot !== x && A.ended && Bt(this)), yt !== null && !A.errorEmitted && !A.closeEmitted && (A.dataEmitted = !0, this.emit("data", yt)), yt;
  };
  function f(x, A) {
    if (v("onEofChunk"), !A.ended) {
      if (A.decoder) {
        const ot = A.decoder.end();
        ot && ot.length && (A.buffer.push(ot), A.length += A.objectMode ? 1 : ot.length);
      }
      A.ended = !0, A.sync ? c(x) : (A.needReadable = !1, A.emittedReadable = !0, S(x));
    }
  }
  function c(x) {
    const A = x._readableState;
    v("emitReadable", A.needReadable, A.emittedReadable), A.needReadable = !1, A.emittedReadable || (v("emitReadable", A.flowing), A.emittedReadable = !0, e.nextTick(S, x));
  }
  function S(x) {
    const A = x._readableState;
    v("emitReadable_", A.destroyed, A.length, A.ended), !A.destroyed && !A.errored && (A.length || A.ended) && (x.emit("readable"), A.emittedReadable = !1), A.needReadable = !A.flowing && !A.ended && A.length <= A.highWaterMark, Nt(x);
  }
  function I(x, A) {
    !A.readingMore && A.constructed && (A.readingMore = !0, e.nextTick(q, x, A));
  }
  function q(x, A) {
    for (; !A.reading && !A.ended && (A.length < A.highWaterMark || A.flowing && A.length === 0); ) {
      const ot = A.length;
      if (v("maybeReadMore read 0"), x.read(0), ot === A.length)
        break;
    }
    A.readingMore = !1;
  }
  H.prototype._read = function(x) {
    throw new F("_read()");
  }, H.prototype.pipe = function(x, A) {
    const ot = this, ht = this._readableState;
    ht.pipes.length === 1 && (ht.multiAwaitDrain || (ht.multiAwaitDrain = !0, ht.awaitDrainWriters = new h(ht.awaitDrainWriters ? [ht.awaitDrainWriters] : []))), ht.pipes.push(x), v("pipe count=%d opts=%j", ht.pipes.length, A);
    const Wt = (!A || A.end !== !1) && x !== e.stdout && x !== e.stderr ? Zi : P;
    ht.endEmitted ? e.nextTick(Wt) : ot.once("end", Wt), x.on("unpipe", Vt);
    function Vt($, k) {
      v("onunpipe"), $ === ot && k && k.hasUnpiped === !1 && (k.hasUnpiped = !0, pe());
    }
    function Zi() {
      v("onend"), x.end();
    }
    let _e, tr = !1;
    function pe() {
      v("cleanup"), x.removeListener("close", di), x.removeListener("finish", qt), _e && x.removeListener("drain", _e), x.removeListener("error", ze), x.removeListener("unpipe", Vt), ot.removeListener("end", Zi), ot.removeListener("end", P), ot.removeListener("data", We), tr = !0, _e && ht.awaitDrainWriters && (!x._writableState || x._writableState.needDrain) && _e();
    }
    function ci() {
      tr || (ht.pipes.length === 1 && ht.pipes[0] === x ? (v("false write response, pause", 0), ht.awaitDrainWriters = x, ht.multiAwaitDrain = !1) : ht.pipes.length > 1 && ht.pipes.includes(x) && (v("false write response, pause", ht.awaitDrainWriters.size), ht.awaitDrainWriters.add(x)), ot.pause()), _e || (_e = K(ot, x), x.on("drain", _e));
    }
    ot.on("data", We);
    function We($) {
      v("ondata");
      const k = x.write($);
      v("dest.write", k), k === !1 && ci();
    }
    function ze($) {
      if (v("onerror", $), P(), x.removeListener("error", ze), x.listenerCount("error") === 0) {
        const k = x._writableState || x._readableState;
        k && !k.errorEmitted ? R(x, $) : x.emit("error", $);
      }
    }
    w(x, "error", ze);
    function di() {
      x.removeListener("finish", qt), P();
    }
    x.once("close", di);
    function qt() {
      v("onfinish"), x.removeListener("close", di), P();
    }
    x.once("finish", qt);
    function P() {
      v("unpipe"), ot.unpipe(x);
    }
    return x.emit("pipe", ot), x.writableNeedDrain === !0 ? ci() : ht.flowing || (v("pipe resume"), ot.resume()), x;
  };
  function K(x, A) {
    return function() {
      const ht = x._readableState;
      ht.awaitDrainWriters === A ? (v("pipeOnDrain", 1), ht.awaitDrainWriters = null) : ht.multiAwaitDrain && (v("pipeOnDrain", ht.awaitDrainWriters.size), ht.awaitDrainWriters.delete(A)), (!ht.awaitDrainWriters || ht.awaitDrainWriters.size === 0) && x.listenerCount("data") && x.resume();
    };
  }
  H.prototype.unpipe = function(x) {
    const A = this._readableState, ot = {
      hasUnpiped: !1
    };
    if (A.pipes.length === 0) return this;
    if (!x) {
      const yt = A.pipes;
      A.pipes = [], this.pause();
      for (let Wt = 0; Wt < yt.length; Wt++)
        yt[Wt].emit("unpipe", this, {
          hasUnpiped: !1
        });
      return this;
    }
    const ht = t(A.pipes, x);
    return ht === -1 ? this : (A.pipes.splice(ht, 1), A.pipes.length === 0 && this.pause(), x.emit("unpipe", this, ot), this);
  }, H.prototype.on = function(x, A) {
    const ot = p.prototype.on.call(this, x, A), ht = this._readableState;
    return x === "data" ? (ht.readableListening = this.listenerCount("readable") > 0, ht.flowing !== !1 && this.resume()) : x === "readable" && !ht.endEmitted && !ht.readableListening && (ht.readableListening = ht.needReadable = !0, ht.flowing = !1, ht.emittedReadable = !1, v("on readable", ht.length, ht.reading), ht.length ? c(this) : ht.reading || e.nextTick(Gt, this)), ot;
  }, H.prototype.addListener = H.prototype.on, H.prototype.removeListener = function(x, A) {
    const ot = p.prototype.removeListener.call(this, x, A);
    return x === "readable" && e.nextTick(xt, this), ot;
  }, H.prototype.off = H.prototype.removeListener, H.prototype.removeAllListeners = function(x) {
    const A = p.prototype.removeAllListeners.apply(this, arguments);
    return (x === "readable" || x === void 0) && e.nextTick(xt, this), A;
  };
  function xt(x) {
    const A = x._readableState;
    A.readableListening = x.listenerCount("readable") > 0, A.resumeScheduled && A[ft] === !1 ? A.flowing = !0 : x.listenerCount("data") > 0 ? x.resume() : A.readableListening || (A.flowing = null);
  }
  function Gt(x) {
    v("readable nexttick read 0"), x.read(0);
  }
  H.prototype.resume = function() {
    const x = this._readableState;
    return x.flowing || (v("resume"), x.flowing = !x.readableListening, Rt(this, x)), x[ft] = !1, this;
  };
  function Rt(x, A) {
    A.resumeScheduled || (A.resumeScheduled = !0, e.nextTick(Tt, x, A));
  }
  function Tt(x, A) {
    v("resume", A.reading), A.reading || x.read(0), A.resumeScheduled = !1, x.emit("resume"), Nt(x), A.flowing && !A.reading && x.read(0);
  }
  H.prototype.pause = function() {
    return v("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (v("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState[ft] = !0, this;
  };
  function Nt(x) {
    const A = x._readableState;
    for (v("flow", A.flowing); A.flowing && x.read() !== null; ) ;
  }
  H.prototype.wrap = function(x) {
    let A = !1;
    x.on("data", (ht) => {
      !this.push(ht) && x.pause && (A = !0, x.pause());
    }), x.on("end", () => {
      this.push(null);
    }), x.on("error", (ht) => {
      R(this, ht);
    }), x.on("close", () => {
      this.destroy();
    }), x.on("destroy", () => {
      this.destroy();
    }), this._read = () => {
      A && x.resume && (A = !1, x.resume());
    };
    const ot = o(x);
    for (let ht = 1; ht < ot.length; ht++) {
      const yt = ot[ht];
      this[yt] === void 0 && typeof x[yt] == "function" && (this[yt] = x[yt].bind(x));
    }
    return this;
  }, H.prototype[u] = function() {
    return he(this);
  }, H.prototype.iterator = function(x) {
    return x !== void 0 && dt(x, "options"), he(this, x);
  };
  function he(x, A) {
    typeof x.read != "function" && (x = H.wrap(x, {
      objectMode: !0
    }));
    const ot = ve(x, A);
    return ot.stream = x, ot;
  }
  async function* ve(x, A) {
    let ot = gt;
    function ht(Vt) {
      this === x ? (ot(), ot = gt) : ot = Vt;
    }
    x.on("readable", ht);
    let yt;
    const Wt = E(
      x,
      {
        writable: !1
      },
      (Vt) => {
        yt = Vt ? B(yt, Vt) : null, ot(), ot = gt;
      }
    );
    try {
      for (; ; ) {
        const Vt = x.destroyed ? null : x.read();
        if (Vt !== null)
          yield Vt;
        else {
          if (yt)
            throw yt;
          if (yt === null)
            return;
          await new l(ht);
        }
      }
    } catch (Vt) {
      throw yt = B(yt, Vt), yt;
    } finally {
      (yt || (A == null ? void 0 : A.destroyOnReturn) !== !1) && (yt === void 0 || x._readableState.autoDestroy) ? M.destroyer(x, null) : (x.off("readable", ht), Wt());
    }
  }
  s(H.prototype, {
    readable: {
      __proto__: null,
      get() {
        const x = this._readableState;
        return !!x && x.readable !== !1 && !x.destroyed && !x.errorEmitted && !x.endEmitted;
      },
      set(x) {
        this._readableState && (this._readableState.readable = !!x);
      }
    },
    readableDidRead: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.dataEmitted;
      }
    },
    readableAborted: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return !!(this._readableState.readable !== !1 && (this._readableState.destroyed || this._readableState.errored) && !this._readableState.endEmitted);
      }
    },
    readableHighWaterMark: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.highWaterMark;
      }
    },
    readableBuffer: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState && this._readableState.buffer;
      }
    },
    readableFlowing: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return this._readableState.flowing;
      },
      set: function(x) {
        this._readableState && (this._readableState.flowing = x);
      }
    },
    readableLength: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState.length;
      }
    },
    readableObjectMode: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.objectMode : !1;
      }
    },
    readableEncoding: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.encoding : null;
      }
    },
    errored: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.errored : null;
      }
    },
    closed: {
      __proto__: null,
      get() {
        return this._readableState ? this._readableState.closed : !1;
      }
    },
    destroyed: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.destroyed : !1;
      },
      set(x) {
        this._readableState && (this._readableState.destroyed = x);
      }
    },
    readableEnded: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._readableState ? this._readableState.endEmitted : !1;
      }
    }
  }), s(it.prototype, {
    // Legacy getter for `pipesCount`.
    pipesCount: {
      __proto__: null,
      get() {
        return this.pipes.length;
      }
    },
    // Legacy property for `paused`.
    paused: {
      __proto__: null,
      get() {
        return this[ft] !== !1;
      },
      set(x) {
        this[ft] = !!x;
      }
    }
  }), H._fromList = jt;
  function jt(x, A) {
    if (A.length === 0) return null;
    let ot;
    return A.objectMode ? ot = A.buffer.shift() : !x || x >= A.length ? (A.decoder ? ot = A.buffer.join("") : A.buffer.length === 1 ? ot = A.buffer.first() : ot = A.buffer.concat(A.length), A.buffer.clear()) : ot = A.buffer.consume(x, A.decoder), ot;
  }
  function Bt(x) {
    const A = x._readableState;
    v("endReadable", A.endEmitted), A.endEmitted || (A.ended = !0, e.nextTick(Yi, A, x));
  }
  function Yi(x, A) {
    if (v("endReadableNT", x.endEmitted, x.length), !x.errored && !x.closeEmitted && !x.endEmitted && x.length === 0) {
      if (x.endEmitted = !0, A.emit("end"), A.writable && A.allowHalfOpen === !1)
        e.nextTick(Ee, A);
      else if (x.autoDestroy) {
        const ot = A._writableState;
        (!ot || ot.autoDestroy && // We don't expect the writable to ever 'finish'
        // if writable is explicitly set to false.
        (ot.finished || ot.writable === !1)) && A.destroy();
      }
    }
  }
  function Ee(x) {
    x.writable && !x.writableEnded && !x.destroyed && x.end();
  }
  H.from = function(x, A) {
    return V(H, x, A);
  };
  let Ue;
  function fi() {
    return Ue === void 0 && (Ue = {}), Ue;
  }
  return H.fromWeb = function(x, A) {
    return fi().newStreamReadableFromReadableStream(x, A);
  }, H.toWeb = function(x, A) {
    return fi().newReadableStreamFromStreamReadable(x, A);
  }, H.wrap = function(x, A) {
    var ot, ht;
    return new H({
      objectMode: (ot = (ht = x.readableObjectMode) !== null && ht !== void 0 ? ht : x.objectMode) !== null && ot !== void 0 ? ot : !0,
      ...A,
      destroy(yt, Wt) {
        M.destroyer(x, yt), Wt(yt);
      }
    }).wrap(x);
  }, sn;
}
var an, Fs;
function Un() {
  if (Fs) return an;
  Fs = 1;
  const e = qe(), {
    ArrayPrototypeSlice: t,
    Error: i,
    FunctionPrototypeSymbolHasInstance: r,
    ObjectDefineProperty: n,
    ObjectDefineProperties: s,
    ObjectSetPrototypeOf: o,
    StringPrototypeToLowerCase: a,
    Symbol: l,
    SymbolHasInstance: h
  } = Lt();
  an = dt, dt.WritableState = L;
  const { EventEmitter: d } = Dr(), u = qn().Stream, { Buffer: _ } = me(), m = hi(), { addAbortSignal: p } = Or(), { getHighWaterMark: w, getDefaultHighWaterMark: b } = Lr(), {
    ERR_INVALID_ARG_TYPE: g,
    ERR_METHOD_NOT_IMPLEMENTED: E,
    ERR_MULTIPLE_CALLBACK: v,
    ERR_STREAM_CANNOT_PIPE: N,
    ERR_STREAM_DESTROYED: M,
    ERR_STREAM_ALREADY_FINISHED: D,
    ERR_STREAM_NULL_VALUES: j,
    ERR_STREAM_WRITE_AFTER_END: B,
    ERR_UNKNOWN_ENCODING: tt
  } = Zt().codes, { errorOrDestroy: F } = m;
  o(dt.prototype, u.prototype), o(dt, u);
  function O() {
  }
  const J = l("kOnFinished");
  function L(T, G, U) {
    typeof U != "boolean" && (U = G instanceof ye()), this.objectMode = !!(T && T.objectMode), U && (this.objectMode = this.objectMode || !!(T && T.writableObjectMode)), this.highWaterMark = T ? w(this, T, "writableHighWaterMark", U) : b(!1), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    const et = !!(T && T.decodeStrings === !1);
    this.decodeStrings = !et, this.defaultEncoding = T && T.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = R.bind(void 0, G), this.writecb = null, this.writelen = 0, this.afterWriteTickInfo = null, at(this), this.pendingcb = 0, this.constructed = !0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = !T || T.emitClose !== !1, this.autoDestroy = !T || T.autoDestroy !== !1, this.errored = null, this.closed = !1, this.closeEmitted = !1, this[J] = [];
  }
  function at(T) {
    T.buffered = [], T.bufferedIndex = 0, T.allBuffers = !0, T.allNoop = !0;
  }
  L.prototype.getBuffer = function() {
    return t(this.buffered, this.bufferedIndex);
  }, n(L.prototype, "bufferedRequestCount", {
    __proto__: null,
    get() {
      return this.buffered.length - this.bufferedIndex;
    }
  });
  function dt(T) {
    const G = this instanceof ye();
    if (!G && !r(dt, this)) return new dt(T);
    this._writableState = new L(T, this, G), T && (typeof T.write == "function" && (this._write = T.write), typeof T.writev == "function" && (this._writev = T.writev), typeof T.destroy == "function" && (this._destroy = T.destroy), typeof T.final == "function" && (this._final = T.final), typeof T.construct == "function" && (this._construct = T.construct), T.signal && p(T.signal, this)), u.call(this, T), m.construct(this, () => {
      const U = this._writableState;
      U.writing || _t(this, U), z(this, U);
    });
  }
  n(dt, h, {
    __proto__: null,
    value: function(T) {
      return r(this, T) ? !0 : this !== dt ? !1 : T && T._writableState instanceof L;
    }
  }), dt.prototype.pipe = function() {
    F(this, new N());
  };
  function ft(T, G, U, et) {
    const st = T._writableState;
    if (typeof U == "function")
      et = U, U = st.defaultEncoding;
    else {
      if (!U) U = st.defaultEncoding;
      else if (U !== "buffer" && !_.isEncoding(U)) throw new tt(U);
      typeof et != "function" && (et = O);
    }
    if (G === null)
      throw new j();
    if (!st.objectMode)
      if (typeof G == "string")
        st.decodeStrings !== !1 && (G = _.from(G, U), U = "buffer");
      else if (G instanceof _)
        U = "buffer";
      else if (u._isUint8Array(G))
        G = u._uint8ArrayToBuffer(G), U = "buffer";
      else
        throw new g("chunk", ["string", "Buffer", "Uint8Array"], G);
    let rt;
    return st.ending ? rt = new B() : st.destroyed && (rt = new M("write")), rt ? (e.nextTick(et, rt), F(T, rt, !0), rt) : (st.pendingcb++, Et(T, st, G, U, et));
  }
  dt.prototype.write = function(T, G, U) {
    return ft(this, T, G, U) === !0;
  }, dt.prototype.cork = function() {
    this._writableState.corked++;
  }, dt.prototype.uncork = function() {
    const T = this._writableState;
    T.corked && (T.corked--, T.writing || _t(this, T));
  }, dt.prototype.setDefaultEncoding = function(G) {
    if (typeof G == "string" && (G = a(G)), !_.isEncoding(G)) throw new tt(G);
    return this._writableState.defaultEncoding = G, this;
  };
  function Et(T, G, U, et, st) {
    const rt = G.objectMode ? 1 : U.length;
    G.length += rt;
    const C = G.length < G.highWaterMark;
    return C || (G.needDrain = !0), G.writing || G.corked || G.errored || !G.constructed ? (G.buffered.push({
      chunk: U,
      encoding: et,
      callback: st
    }), G.allBuffers && et !== "buffer" && (G.allBuffers = !1), G.allNoop && st !== O && (G.allNoop = !1)) : (G.writelen = rt, G.writecb = st, G.writing = !0, G.sync = !0, T._write(U, et, G.onwrite), G.sync = !1), C && !G.errored && !G.destroyed;
  }
  function V(T, G, U, et, st, rt, C) {
    G.writelen = et, G.writecb = C, G.writing = !0, G.sync = !0, G.destroyed ? G.onwrite(new M("write")) : U ? T._writev(st, G.onwrite) : T._write(st, rt, G.onwrite), G.sync = !1;
  }
  function gt(T, G, U, et) {
    --G.pendingcb, et(U), Q(G), F(T, U);
  }
  function R(T, G) {
    const U = T._writableState, et = U.sync, st = U.writecb;
    if (typeof st != "function") {
      F(T, new v());
      return;
    }
    U.writing = !1, U.writecb = null, U.length -= U.writelen, U.writelen = 0, G ? (G.stack, U.errored || (U.errored = G), T._readableState && !T._readableState.errored && (T._readableState.errored = G), et ? e.nextTick(gt, T, U, G, st) : gt(T, U, G, st)) : (U.buffered.length > U.bufferedIndex && _t(T, U), et ? U.afterWriteTickInfo !== null && U.afterWriteTickInfo.cb === st ? U.afterWriteTickInfo.count++ : (U.afterWriteTickInfo = {
      count: 1,
      cb: st,
      stream: T,
      state: U
    }, e.nextTick(W, U.afterWriteTickInfo)) : nt(T, U, 1, st));
  }
  function W({ stream: T, state: G, count: U, cb: et }) {
    return G.afterWriteTickInfo = null, nt(T, G, U, et);
  }
  function nt(T, G, U, et) {
    for (!G.ending && !T.destroyed && G.length === 0 && G.needDrain && (G.needDrain = !1, T.emit("drain")); U-- > 0; )
      G.pendingcb--, et();
    G.destroyed && Q(G), z(T, G);
  }
  function Q(T) {
    if (T.writing)
      return;
    for (let st = T.bufferedIndex; st < T.buffered.length; ++st) {
      var G;
      const { chunk: rt, callback: C } = T.buffered[st], Y = T.objectMode ? 1 : rt.length;
      T.length -= Y, C(
        (G = T.errored) !== null && G !== void 0 ? G : new M("write")
      );
    }
    const U = T[J].splice(0);
    for (let st = 0; st < U.length; st++) {
      var et;
      U[st](
        (et = T.errored) !== null && et !== void 0 ? et : new M("end")
      );
    }
    at(T);
  }
  function _t(T, G) {
    if (G.corked || G.bufferProcessing || G.destroyed || !G.constructed)
      return;
    const { buffered: U, bufferedIndex: et, objectMode: st } = G, rt = U.length - et;
    if (!rt)
      return;
    let C = et;
    if (G.bufferProcessing = !0, rt > 1 && T._writev) {
      G.pendingcb -= rt - 1;
      const Y = G.allNoop ? O : (H) => {
        for (let Pt = C; Pt < U.length; ++Pt)
          U[Pt].callback(H);
      }, it = G.allNoop && C === 0 ? U : t(U, C);
      it.allBuffers = G.allBuffers, V(T, G, !0, G.length, it, "", Y), at(G);
    } else {
      do {
        const { chunk: Y, encoding: it, callback: H } = U[C];
        U[C++] = null;
        const Pt = st ? 1 : Y.length;
        V(T, G, !1, Pt, Y, it, H);
      } while (C < U.length && !G.writing);
      C === U.length ? at(G) : C > 256 ? (U.splice(0, C), G.bufferedIndex = 0) : G.bufferedIndex = C;
    }
    G.bufferProcessing = !1;
  }
  dt.prototype._write = function(T, G, U) {
    if (this._writev)
      this._writev(
        [
          {
            chunk: T,
            encoding: G
          }
        ],
        U
      );
    else
      throw new E("_write()");
  }, dt.prototype._writev = null, dt.prototype.end = function(T, G, U) {
    const et = this._writableState;
    typeof T == "function" ? (U = T, T = null, G = null) : typeof G == "function" && (U = G, G = null);
    let st;
    if (T != null) {
      const rt = ft(this, T, G);
      rt instanceof i && (st = rt);
    }
    return et.corked && (et.corked = 1, this.uncork()), st || (!et.errored && !et.ending ? (et.ending = !0, z(this, et, !0), et.ended = !0) : et.finished ? st = new D("end") : et.destroyed && (st = new M("end"))), typeof U == "function" && (st || et.finished ? e.nextTick(U, st) : et[J].push(U)), this;
  };
  function mt(T) {
    return T.ending && !T.destroyed && T.constructed && T.length === 0 && !T.errored && T.buffered.length === 0 && !T.finished && !T.writing && !T.errorEmitted && !T.closeEmitted;
  }
  function Mt(T, G) {
    let U = !1;
    function et(st) {
      if (U) {
        F(T, st ?? v());
        return;
      }
      if (U = !0, G.pendingcb--, st) {
        const rt = G[J].splice(0);
        for (let C = 0; C < rt.length; C++)
          rt[C](st);
        F(T, st, G.sync);
      } else mt(G) && (G.prefinished = !0, T.emit("prefinish"), G.pendingcb++, e.nextTick(X, T, G));
    }
    G.sync = !0, G.pendingcb++;
    try {
      T._final(et);
    } catch (st) {
      et(st);
    }
    G.sync = !1;
  }
  function vt(T, G) {
    !G.prefinished && !G.finalCalled && (typeof T._final == "function" && !G.destroyed ? (G.finalCalled = !0, Mt(T, G)) : (G.prefinished = !0, T.emit("prefinish")));
  }
  function z(T, G, U) {
    mt(G) && (vt(T, G), G.pendingcb === 0 && (U ? (G.pendingcb++, e.nextTick(
      (et, st) => {
        mt(st) ? X(et, st) : st.pendingcb--;
      },
      T,
      G
    )) : mt(G) && (G.pendingcb++, X(T, G))));
  }
  function X(T, G) {
    G.pendingcb--, G.finished = !0;
    const U = G[J].splice(0);
    for (let et = 0; et < U.length; et++)
      U[et]();
    if (T.emit("finish"), G.autoDestroy) {
      const et = T._readableState;
      (!et || et.autoDestroy && // We don't expect the readable to ever 'end'
      // if readable is explicitly set to false.
      (et.endEmitted || et.readable === !1)) && T.destroy();
    }
  }
  s(dt.prototype, {
    closed: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.closed : !1;
      }
    },
    destroyed: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.destroyed : !1;
      },
      set(T) {
        this._writableState && (this._writableState.destroyed = T);
      }
    },
    writable: {
      __proto__: null,
      get() {
        const T = this._writableState;
        return !!T && T.writable !== !1 && !T.destroyed && !T.errored && !T.ending && !T.ended;
      },
      set(T) {
        this._writableState && (this._writableState.writable = !!T);
      }
    },
    writableFinished: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.finished : !1;
      }
    },
    writableObjectMode: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.objectMode : !1;
      }
    },
    writableBuffer: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.getBuffer();
      }
    },
    writableEnded: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.ending : !1;
      }
    },
    writableNeedDrain: {
      __proto__: null,
      get() {
        const T = this._writableState;
        return T ? !T.destroyed && !T.ending && T.needDrain : !1;
      }
    },
    writableHighWaterMark: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.highWaterMark;
      }
    },
    writableCorked: {
      __proto__: null,
      get() {
        return this._writableState ? this._writableState.corked : 0;
      }
    },
    writableLength: {
      __proto__: null,
      get() {
        return this._writableState && this._writableState.length;
      }
    },
    errored: {
      __proto__: null,
      enumerable: !1,
      get() {
        return this._writableState ? this._writableState.errored : null;
      }
    },
    writableAborted: {
      __proto__: null,
      enumerable: !1,
      get: function() {
        return !!(this._writableState.writable !== !1 && (this._writableState.destroyed || this._writableState.errored) && !this._writableState.finished);
      }
    }
  });
  const ct = m.destroy;
  dt.prototype.destroy = function(T, G) {
    const U = this._writableState;
    return !U.destroyed && (U.bufferedIndex < U.buffered.length || U[J].length) && e.nextTick(Q, U), ct.call(this, T, G), this;
  }, dt.prototype._undestroy = m.undestroy, dt.prototype._destroy = function(T, G) {
    G(T);
  }, dt.prototype[d.captureRejectionSymbol] = function(T) {
    this.destroy(T);
  };
  let wt;
  function bt() {
    return wt === void 0 && (wt = {}), wt;
  }
  return dt.fromWeb = function(T, G) {
    return bt().newStreamWritableFromWritableStream(T, G);
  }, dt.toWeb = function(T) {
    return bt().newWritableStreamFromStreamWritable(T);
  }, an;
}
var on, Gs;
function Mh() {
  if (Gs) return on;
  Gs = 1;
  const e = qe(), t = me(), {
    isReadable: i,
    isWritable: r,
    isIterable: n,
    isNodeStream: s,
    isReadableNodeStream: o,
    isWritableNodeStream: a,
    isDuplexNodeStream: l,
    isReadableStream: h,
    isWritableStream: d
  } = be(), u = Ne(), {
    AbortError: _,
    codes: { ERR_INVALID_ARG_TYPE: m, ERR_INVALID_RETURN_VALUE: p }
  } = Zt(), { destroyer: w } = hi(), b = ye(), g = jr(), E = Un(), { createDeferredPromise: v } = re(), N = Ka(), M = globalThis.Blob || t.Blob, D = typeof M < "u" ? function(L) {
    return L instanceof M;
  } : function(L) {
    return !1;
  }, j = globalThis.AbortController || ki().AbortController, { FunctionPrototypeCall: B } = Lt();
  class tt extends b {
    constructor(L) {
      super(L), (L == null ? void 0 : L.readable) === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), (L == null ? void 0 : L.writable) === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0);
    }
  }
  on = function J(L, at) {
    if (l(L))
      return L;
    if (o(L))
      return O({
        readable: L
      });
    if (a(L))
      return O({
        writable: L
      });
    if (s(L))
      return O({
        writable: !1,
        readable: !1
      });
    if (h(L))
      return O({
        readable: g.fromWeb(L)
      });
    if (d(L))
      return O({
        writable: E.fromWeb(L)
      });
    if (typeof L == "function") {
      const { value: ft, write: Et, final: V, destroy: gt } = F(L);
      if (n(ft))
        return N(tt, ft, {
          // TODO (ronag): highWaterMark?
          objectMode: !0,
          write: Et,
          final: V,
          destroy: gt
        });
      const R = ft == null ? void 0 : ft.then;
      if (typeof R == "function") {
        let W;
        const nt = B(
          R,
          ft,
          (Q) => {
            if (Q != null)
              throw new p("nully", "body", Q);
          },
          (Q) => {
            w(W, Q);
          }
        );
        return W = new tt({
          // TODO (ronag): highWaterMark?
          objectMode: !0,
          readable: !1,
          write: Et,
          final(Q) {
            V(async () => {
              try {
                await nt, e.nextTick(Q, null);
              } catch (_t) {
                e.nextTick(Q, _t);
              }
            });
          },
          destroy: gt
        });
      }
      throw new p("Iterable, AsyncIterable or AsyncFunction", at, ft);
    }
    if (D(L))
      return J(L.arrayBuffer());
    if (n(L))
      return N(tt, L, {
        // TODO (ronag): highWaterMark?
        objectMode: !0,
        writable: !1
      });
    if (h(L == null ? void 0 : L.readable) && d(L == null ? void 0 : L.writable))
      return tt.fromWeb(L);
    if (typeof (L == null ? void 0 : L.writable) == "object" || typeof (L == null ? void 0 : L.readable) == "object") {
      const ft = L != null && L.readable ? o(L == null ? void 0 : L.readable) ? L == null ? void 0 : L.readable : J(L.readable) : void 0, Et = L != null && L.writable ? a(L == null ? void 0 : L.writable) ? L == null ? void 0 : L.writable : J(L.writable) : void 0;
      return O({
        readable: ft,
        writable: Et
      });
    }
    const dt = L == null ? void 0 : L.then;
    if (typeof dt == "function") {
      let ft;
      return B(
        dt,
        L,
        (Et) => {
          Et != null && ft.push(Et), ft.push(null);
        },
        (Et) => {
          w(ft, Et);
        }
      ), ft = new tt({
        objectMode: !0,
        writable: !1,
        read() {
        }
      });
    }
    throw new m(
      at,
      [
        "Blob",
        "ReadableStream",
        "WritableStream",
        "Stream",
        "Iterable",
        "AsyncIterable",
        "Function",
        "{ readable, writable } pair",
        "Promise"
      ],
      L
    );
  };
  function F(J) {
    let { promise: L, resolve: at } = v();
    const dt = new j(), ft = dt.signal;
    return {
      value: J(
        (async function* () {
          for (; ; ) {
            const V = L;
            L = null;
            const { chunk: gt, done: R, cb: W } = await V;
            if (e.nextTick(W), R) return;
            if (ft.aborted)
              throw new _(void 0, {
                cause: ft.reason
              });
            ({ promise: L, resolve: at } = v()), yield gt;
          }
        })(),
        {
          signal: ft
        }
      ),
      write(V, gt, R) {
        const W = at;
        at = null, W({
          chunk: V,
          done: !1,
          cb: R
        });
      },
      final(V) {
        const gt = at;
        at = null, gt({
          done: !0,
          cb: V
        });
      },
      destroy(V, gt) {
        dt.abort(), gt(V);
      }
    };
  }
  function O(J) {
    const L = J.readable && typeof J.readable.read != "function" ? g.wrap(J.readable) : J.readable, at = J.writable;
    let dt = !!i(L), ft = !!r(at), Et, V, gt, R, W;
    function nt(Q) {
      const _t = R;
      R = null, _t ? _t(Q) : Q && W.destroy(Q);
    }
    return W = new tt({
      // TODO (ronag): highWaterMark?
      readableObjectMode: !!(L != null && L.readableObjectMode),
      writableObjectMode: !!(at != null && at.writableObjectMode),
      readable: dt,
      writable: ft
    }), ft && (u(at, (Q) => {
      ft = !1, Q && w(L, Q), nt(Q);
    }), W._write = function(Q, _t, mt) {
      at.write(Q, _t) ? mt() : Et = mt;
    }, W._final = function(Q) {
      at.end(), V = Q;
    }, at.on("drain", function() {
      if (Et) {
        const Q = Et;
        Et = null, Q();
      }
    }), at.on("finish", function() {
      if (V) {
        const Q = V;
        V = null, Q();
      }
    })), dt && (u(L, (Q) => {
      dt = !1, Q && w(L, Q), nt(Q);
    }), L.on("readable", function() {
      if (gt) {
        const Q = gt;
        gt = null, Q();
      }
    }), L.on("end", function() {
      W.push(null);
    }), W._read = function() {
      for (; ; ) {
        const Q = L.read();
        if (Q === null) {
          gt = W._read;
          return;
        }
        if (!W.push(Q))
          return;
      }
    }), W._destroy = function(Q, _t) {
      !Q && R !== null && (Q = new _()), gt = null, Et = null, V = null, R === null ? _t(Q) : (R = _t, w(at, Q), w(L, Q));
    }, W;
  }
  return on;
}
var hn, Ds;
function ye() {
  if (Ds) return hn;
  Ds = 1;
  const {
    ObjectDefineProperties: e,
    ObjectGetOwnPropertyDescriptor: t,
    ObjectKeys: i,
    ObjectSetPrototypeOf: r
  } = Lt();
  hn = o;
  const n = jr(), s = Un();
  r(o.prototype, n.prototype), r(o, n);
  {
    const d = i(s.prototype);
    for (let u = 0; u < d.length; u++) {
      const _ = d[u];
      o.prototype[_] || (o.prototype[_] = s.prototype[_]);
    }
  }
  function o(d) {
    if (!(this instanceof o)) return new o(d);
    n.call(this, d), s.call(this, d), d ? (this.allowHalfOpen = d.allowHalfOpen !== !1, d.readable === !1 && (this._readableState.readable = !1, this._readableState.ended = !0, this._readableState.endEmitted = !0), d.writable === !1 && (this._writableState.writable = !1, this._writableState.ending = !0, this._writableState.ended = !0, this._writableState.finished = !0)) : this.allowHalfOpen = !0;
  }
  e(o.prototype, {
    writable: {
      __proto__: null,
      ...t(s.prototype, "writable")
    },
    writableHighWaterMark: {
      __proto__: null,
      ...t(s.prototype, "writableHighWaterMark")
    },
    writableObjectMode: {
      __proto__: null,
      ...t(s.prototype, "writableObjectMode")
    },
    writableBuffer: {
      __proto__: null,
      ...t(s.prototype, "writableBuffer")
    },
    writableLength: {
      __proto__: null,
      ...t(s.prototype, "writableLength")
    },
    writableFinished: {
      __proto__: null,
      ...t(s.prototype, "writableFinished")
    },
    writableCorked: {
      __proto__: null,
      ...t(s.prototype, "writableCorked")
    },
    writableEnded: {
      __proto__: null,
      ...t(s.prototype, "writableEnded")
    },
    writableNeedDrain: {
      __proto__: null,
      ...t(s.prototype, "writableNeedDrain")
    },
    destroyed: {
      __proto__: null,
      get() {
        return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
      },
      set(d) {
        this._readableState && this._writableState && (this._readableState.destroyed = d, this._writableState.destroyed = d);
      }
    }
  });
  let a;
  function l() {
    return a === void 0 && (a = {}), a;
  }
  o.fromWeb = function(d, u) {
    return l().newStreamDuplexFromReadableWritablePair(d, u);
  }, o.toWeb = function(d) {
    return l().newReadableWritablePairFromDuplex(d);
  };
  let h;
  return o.from = function(d) {
    return h || (h = Mh()), h(d, "body");
  }, hn;
}
var ln, Os;
function Ja() {
  if (Os) return ln;
  Os = 1;
  const { ObjectSetPrototypeOf: e, Symbol: t } = Lt();
  ln = o;
  const { ERR_METHOD_NOT_IMPLEMENTED: i } = Zt().codes, r = ye(), { getHighWaterMark: n } = Lr();
  e(o.prototype, r.prototype), e(o, r);
  const s = t("kCallback");
  function o(h) {
    if (!(this instanceof o)) return new o(h);
    const d = h ? n(this, h, "readableHighWaterMark", !0) : null;
    d === 0 && (h = {
      ...h,
      highWaterMark: null,
      readableHighWaterMark: d,
      // TODO (ronag): 0 is not optimal since we have
      // a "bug" where we check needDrain before calling _write and not after.
      // Refs: https://github.com/nodejs/node/pull/32887
      // Refs: https://github.com/nodejs/node/pull/35941
      writableHighWaterMark: h.writableHighWaterMark || 0
    }), r.call(this, h), this._readableState.sync = !1, this[s] = null, h && (typeof h.transform == "function" && (this._transform = h.transform), typeof h.flush == "function" && (this._flush = h.flush)), this.on("prefinish", l);
  }
  function a(h) {
    typeof this._flush == "function" && !this.destroyed ? this._flush((d, u) => {
      if (d) {
        h ? h(d) : this.destroy(d);
        return;
      }
      u != null && this.push(u), this.push(null), h && h();
    }) : (this.push(null), h && h());
  }
  function l() {
    this._final !== a && a.call(this);
  }
  return o.prototype._final = a, o.prototype._transform = function(h, d, u) {
    throw new i("_transform()");
  }, o.prototype._write = function(h, d, u) {
    const _ = this._readableState, m = this._writableState, p = _.length;
    this._transform(h, d, (w, b) => {
      if (w) {
        u(w);
        return;
      }
      b != null && this.push(b), m.ended || // Backwards compat.
      p === _.length || // Backwards compat.
      _.length < _.highWaterMark ? u() : this[s] = u;
    });
  }, o.prototype._read = function() {
    if (this[s]) {
      const h = this[s];
      this[s] = null, h();
    }
  }, ln;
}
var un, Ls;
function Ya() {
  if (Ls) return un;
  Ls = 1;
  const { ObjectSetPrototypeOf: e } = Lt();
  un = i;
  const t = Ja();
  e(i.prototype, t.prototype), e(i, t);
  function i(r) {
    if (!(this instanceof i)) return new i(r);
    t.call(this, r);
  }
  return i.prototype._transform = function(r, n, s) {
    s(null, r);
  }, un;
}
var fn, js;
function Wn() {
  if (js) return fn;
  js = 1;
  const e = qe(), { ArrayIsArray: t, Promise: i, SymbolAsyncIterator: r, SymbolDispose: n } = Lt(), s = Ne(), { once: o } = re(), a = hi(), l = ye(), {
    aggregateTwoErrors: h,
    codes: {
      ERR_INVALID_ARG_TYPE: d,
      ERR_INVALID_RETURN_VALUE: u,
      ERR_MISSING_ARGS: _,
      ERR_STREAM_DESTROYED: m,
      ERR_STREAM_PREMATURE_CLOSE: p
    },
    AbortError: w
  } = Zt(), { validateFunction: b, validateAbortSignal: g } = Hi(), {
    isIterable: E,
    isReadable: v,
    isReadableNodeStream: N,
    isNodeStream: M,
    isTransformStream: D,
    isWebStream: j,
    isReadableStream: B,
    isReadableFinished: tt
  } = be(), F = globalThis.AbortController || ki().AbortController;
  let O, J, L;
  function at(Q, _t, mt) {
    let Mt = !1;
    Q.on("close", () => {
      Mt = !0;
    });
    const vt = s(
      Q,
      {
        readable: _t,
        writable: mt
      },
      (z) => {
        Mt = !z;
      }
    );
    return {
      destroy: (z) => {
        Mt || (Mt = !0, a.destroyer(Q, z || new m("pipe")));
      },
      cleanup: vt
    };
  }
  function dt(Q) {
    return b(Q[Q.length - 1], "streams[stream.length - 1]"), Q.pop();
  }
  function ft(Q) {
    if (E(Q))
      return Q;
    if (N(Q))
      return Et(Q);
    throw new d("val", ["Readable", "Iterable", "AsyncIterable"], Q);
  }
  async function* Et(Q) {
    J || (J = jr()), yield* J.prototype[r].call(Q);
  }
  async function V(Q, _t, mt, { end: Mt }) {
    let vt, z = null;
    const X = (bt) => {
      if (bt && (vt = bt), z) {
        const T = z;
        z = null, T();
      }
    }, ct = () => new i((bt, T) => {
      vt ? T(vt) : z = () => {
        vt ? T(vt) : bt();
      };
    });
    _t.on("drain", X);
    const wt = s(
      _t,
      {
        readable: !1
      },
      X
    );
    try {
      _t.writableNeedDrain && await ct();
      for await (const bt of Q)
        _t.write(bt) || await ct();
      Mt && (_t.end(), await ct()), mt();
    } catch (bt) {
      mt(vt !== bt ? h(vt, bt) : bt);
    } finally {
      wt(), _t.off("drain", X);
    }
  }
  async function gt(Q, _t, mt, { end: Mt }) {
    D(_t) && (_t = _t.writable);
    const vt = _t.getWriter();
    try {
      for await (const z of Q)
        await vt.ready, vt.write(z).catch(() => {
        });
      await vt.ready, Mt && await vt.close(), mt();
    } catch (z) {
      try {
        await vt.abort(z), mt(z);
      } catch (X) {
        mt(X);
      }
    }
  }
  function R(...Q) {
    return W(Q, o(dt(Q)));
  }
  function W(Q, _t, mt) {
    if (Q.length === 1 && t(Q[0]) && (Q = Q[0]), Q.length < 2)
      throw new _("streams");
    const Mt = new F(), vt = Mt.signal, z = mt == null ? void 0 : mt.signal, X = [];
    g(z, "options.signal");
    function ct() {
      st(new w());
    }
    L = L || re().addAbortListener;
    let wt;
    z && (wt = L(z, ct));
    let bt, T;
    const G = [];
    let U = 0;
    function et(it) {
      st(it, --U === 0);
    }
    function st(it, H) {
      var Pt;
      if (it && (!bt || bt.code === "ERR_STREAM_PREMATURE_CLOSE") && (bt = it), !(!bt && !H)) {
        for (; G.length; )
          G.shift()(bt);
        (Pt = wt) === null || Pt === void 0 || Pt[n](), Mt.abort(), H && (bt || X.forEach((Ut) => Ut()), e.nextTick(_t, bt, T));
      }
    }
    let rt;
    for (let it = 0; it < Q.length; it++) {
      const H = Q[it], Pt = it < Q.length - 1, Ut = it > 0, St = Pt || (mt == null ? void 0 : mt.end) !== !1, zt = it === Q.length - 1;
      if (M(H)) {
        let y = function(f) {
          f && f.name !== "AbortError" && f.code !== "ERR_STREAM_PREMATURE_CLOSE" && et(f);
        };
        if (St) {
          const { destroy: f, cleanup: c } = at(H, Pt, Ut);
          G.push(f), v(H) && zt && X.push(c);
        }
        H.on("error", y), v(H) && zt && X.push(() => {
          H.removeListener("error", y);
        });
      }
      if (it === 0)
        if (typeof H == "function") {
          if (rt = H({
            signal: vt
          }), !E(rt))
            throw new u("Iterable, AsyncIterable or Stream", "source", rt);
        } else E(H) || N(H) || D(H) ? rt = H : rt = l.from(H);
      else if (typeof H == "function") {
        if (D(rt)) {
          var C;
          rt = ft((C = rt) === null || C === void 0 ? void 0 : C.readable);
        } else
          rt = ft(rt);
        if (rt = H(rt, {
          signal: vt
        }), Pt) {
          if (!E(rt, !0))
            throw new u("AsyncIterable", `transform[${it - 1}]`, rt);
        } else {
          var Y;
          O || (O = Ya());
          const y = new O({
            objectMode: !0
          }), f = (Y = rt) === null || Y === void 0 ? void 0 : Y.then;
          if (typeof f == "function")
            U++, f.call(
              rt,
              (I) => {
                T = I, I != null && y.write(I), St && y.end(), e.nextTick(et);
              },
              (I) => {
                y.destroy(I), e.nextTick(et, I);
              }
            );
          else if (E(rt, !0))
            U++, V(rt, y, et, {
              end: St
            });
          else if (B(rt) || D(rt)) {
            const I = rt.readable || rt;
            U++, V(I, y, et, {
              end: St
            });
          } else
            throw new u("AsyncIterable or Promise", "destination", rt);
          rt = y;
          const { destroy: c, cleanup: S } = at(rt, !1, !0);
          G.push(c), zt && X.push(S);
        }
      } else if (M(H)) {
        if (N(rt)) {
          U += 2;
          const y = nt(rt, H, et, {
            end: St
          });
          v(H) && zt && X.push(y);
        } else if (D(rt) || B(rt)) {
          const y = rt.readable || rt;
          U++, V(y, H, et, {
            end: St
          });
        } else if (E(rt))
          U++, V(rt, H, et, {
            end: St
          });
        else
          throw new d(
            "val",
            ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"],
            rt
          );
        rt = H;
      } else if (j(H)) {
        if (N(rt))
          U++, gt(ft(rt), H, et, {
            end: St
          });
        else if (B(rt) || E(rt))
          U++, gt(rt, H, et, {
            end: St
          });
        else if (D(rt))
          U++, gt(rt.readable, H, et, {
            end: St
          });
        else
          throw new d(
            "val",
            ["Readable", "Iterable", "AsyncIterable", "ReadableStream", "TransformStream"],
            rt
          );
        rt = H;
      } else
        rt = l.from(H);
    }
    return (vt != null && vt.aborted || z != null && z.aborted) && e.nextTick(ct), rt;
  }
  function nt(Q, _t, mt, { end: Mt }) {
    let vt = !1;
    if (_t.on("close", () => {
      vt || mt(new p());
    }), Q.pipe(_t, {
      end: !1
    }), Mt) {
      let z = function() {
        vt = !0, _t.end();
      };
      tt(Q) ? e.nextTick(z) : Q.once("end", z);
    } else
      mt();
    return s(
      Q,
      {
        readable: !0,
        writable: !1
      },
      (z) => {
        const X = Q._readableState;
        z && z.code === "ERR_STREAM_PREMATURE_CLOSE" && X && X.ended && !X.errored && !X.errorEmitted ? Q.once("end", mt).once("error", mt) : mt(z);
      }
    ), s(
      _t,
      {
        readable: !1,
        writable: !0
      },
      mt
    );
  }
  return fn = {
    pipelineImpl: W,
    pipeline: R
  }, fn;
}
var cn, $s;
function Za() {
  if ($s) return cn;
  $s = 1;
  const { pipeline: e } = Wn(), t = ye(), { destroyer: i } = hi(), {
    isNodeStream: r,
    isReadable: n,
    isWritable: s,
    isWebStream: o,
    isTransformStream: a,
    isWritableStream: l,
    isReadableStream: h
  } = be(), {
    AbortError: d,
    codes: { ERR_INVALID_ARG_VALUE: u, ERR_MISSING_ARGS: _ }
  } = Zt(), m = Ne();
  return cn = function(...w) {
    if (w.length === 0)
      throw new _("streams");
    if (w.length === 1)
      return t.from(w[0]);
    const b = [...w];
    if (typeof w[0] == "function" && (w[0] = t.from(w[0])), typeof w[w.length - 1] == "function") {
      const O = w.length - 1;
      w[O] = t.from(w[O]);
    }
    for (let O = 0; O < w.length; ++O)
      if (!(!r(w[O]) && !o(w[O]))) {
        if (O < w.length - 1 && !(n(w[O]) || h(w[O]) || a(w[O])))
          throw new u(`streams[${O}]`, b[O], "must be readable");
        if (O > 0 && !(s(w[O]) || l(w[O]) || a(w[O])))
          throw new u(`streams[${O}]`, b[O], "must be writable");
      }
    let g, E, v, N, M;
    function D(O) {
      const J = N;
      N = null, J ? J(O) : O ? M.destroy(O) : !F && !tt && M.destroy();
    }
    const j = w[0], B = e(w, D), tt = !!(s(j) || l(j) || a(j)), F = !!(n(B) || h(B) || a(B));
    if (M = new t({
      // TODO (ronag): highWaterMark?
      writableObjectMode: !!(j != null && j.writableObjectMode),
      readableObjectMode: !!(B != null && B.readableObjectMode),
      writable: tt,
      readable: F
    }), tt) {
      if (r(j))
        M._write = function(J, L, at) {
          j.write(J, L) ? at() : g = at;
        }, M._final = function(J) {
          j.end(), E = J;
        }, j.on("drain", function() {
          if (g) {
            const J = g;
            g = null, J();
          }
        });
      else if (o(j)) {
        const L = (a(j) ? j.writable : j).getWriter();
        M._write = async function(at, dt, ft) {
          try {
            await L.ready, L.write(at).catch(() => {
            }), ft();
          } catch (Et) {
            ft(Et);
          }
        }, M._final = async function(at) {
          try {
            await L.ready, L.close().catch(() => {
            }), E = at;
          } catch (dt) {
            at(dt);
          }
        };
      }
      const O = a(B) ? B.readable : B;
      m(O, () => {
        if (E) {
          const J = E;
          E = null, J();
        }
      });
    }
    if (F) {
      if (r(B))
        B.on("readable", function() {
          if (v) {
            const O = v;
            v = null, O();
          }
        }), B.on("end", function() {
          M.push(null);
        }), M._read = function() {
          for (; ; ) {
            const O = B.read();
            if (O === null) {
              v = M._read;
              return;
            }
            if (!M.push(O))
              return;
          }
        };
      else if (o(B)) {
        const J = (a(B) ? B.readable : B).getReader();
        M._read = async function() {
          for (; ; )
            try {
              const { value: L, done: at } = await J.read();
              if (!M.push(L))
                return;
              if (at) {
                M.push(null);
                return;
              }
            } catch {
              return;
            }
        };
      }
    }
    return M._destroy = function(O, J) {
      !O && N !== null && (O = new d()), v = null, g = null, E = null, N === null ? J(O) : (N = J, r(B) && i(B, O));
    }, M;
  }, cn;
}
var Bs;
function Ph() {
  if (Bs) return ar;
  Bs = 1;
  const e = globalThis.AbortController || ki().AbortController, {
    codes: { ERR_INVALID_ARG_VALUE: t, ERR_INVALID_ARG_TYPE: i, ERR_MISSING_ARGS: r, ERR_OUT_OF_RANGE: n },
    AbortError: s
  } = Zt(), { validateAbortSignal: o, validateInteger: a, validateObject: l } = Hi(), h = Lt().Symbol("kWeak"), d = Lt().Symbol("kResistStopPropagation"), { finished: u } = Ne(), _ = Za(), { addAbortSignalNoValidate: m } = Or(), { isWritable: p, isNodeStream: w } = be(), { deprecate: b } = re(), {
    ArrayPrototypePush: g,
    Boolean: E,
    MathFloor: v,
    Number: N,
    NumberIsNaN: M,
    Promise: D,
    PromiseReject: j,
    PromiseResolve: B,
    PromisePrototypeThen: tt,
    Symbol: F
  } = Lt(), O = F("kEmpty"), J = F("kEof");
  function L(z, X) {
    if (X != null && l(X, "options"), (X == null ? void 0 : X.signal) != null && o(X.signal, "options.signal"), w(z) && !p(z))
      throw new t("stream", z, "must be writable");
    const ct = _(this, z);
    return X != null && X.signal && m(X.signal, ct), ct;
  }
  function at(z, X) {
    if (typeof z != "function")
      throw new i("fn", ["Function", "AsyncFunction"], z);
    X != null && l(X, "options"), (X == null ? void 0 : X.signal) != null && o(X.signal, "options.signal");
    let ct = 1;
    (X == null ? void 0 : X.concurrency) != null && (ct = v(X.concurrency));
    let wt = ct - 1;
    return (X == null ? void 0 : X.highWaterMark) != null && (wt = v(X.highWaterMark)), a(ct, "options.concurrency", 1), a(wt, "options.highWaterMark", 0), wt += ct, (async function* () {
      const T = re().AbortSignalAny(
        [X == null ? void 0 : X.signal].filter(E)
      ), G = this, U = [], et = {
        signal: T
      };
      let st, rt, C = !1, Y = 0;
      function it() {
        C = !0, H();
      }
      function H() {
        Y -= 1, Pt();
      }
      function Pt() {
        rt && !C && Y < ct && U.length < wt && (rt(), rt = null);
      }
      async function Ut() {
        try {
          for await (let St of G) {
            if (C)
              return;
            if (T.aborted)
              throw new s();
            try {
              if (St = z(St, et), St === O)
                continue;
              St = B(St);
            } catch (zt) {
              St = j(zt);
            }
            Y += 1, tt(St, H, it), U.push(St), st && (st(), st = null), !C && (U.length >= wt || Y >= ct) && await new D((zt) => {
              rt = zt;
            });
          }
          U.push(J);
        } catch (St) {
          const zt = j(St);
          tt(zt, H, it), U.push(zt);
        } finally {
          C = !0, st && (st(), st = null);
        }
      }
      Ut();
      try {
        for (; ; ) {
          for (; U.length > 0; ) {
            const St = await U[0];
            if (St === J)
              return;
            if (T.aborted)
              throw new s();
            St !== O && (yield St), U.shift(), Pt();
          }
          await new D((St) => {
            st = St;
          });
        }
      } finally {
        C = !0, rt && (rt(), rt = null);
      }
    }).call(this);
  }
  function dt(z = void 0) {
    return z != null && l(z, "options"), (z == null ? void 0 : z.signal) != null && o(z.signal, "options.signal"), (async function* () {
      let ct = 0;
      for await (const bt of this) {
        var wt;
        if (z != null && (wt = z.signal) !== null && wt !== void 0 && wt.aborted)
          throw new s({
            cause: z.signal.reason
          });
        yield [ct++, bt];
      }
    }).call(this);
  }
  async function ft(z, X = void 0) {
    for await (const ct of R.call(this, z, X))
      return !0;
    return !1;
  }
  async function Et(z, X = void 0) {
    if (typeof z != "function")
      throw new i("fn", ["Function", "AsyncFunction"], z);
    return !await ft.call(
      this,
      async (...ct) => !await z(...ct),
      X
    );
  }
  async function V(z, X) {
    for await (const ct of R.call(this, z, X))
      return ct;
  }
  async function gt(z, X) {
    if (typeof z != "function")
      throw new i("fn", ["Function", "AsyncFunction"], z);
    async function ct(wt, bt) {
      return await z(wt, bt), O;
    }
    for await (const wt of at.call(this, ct, X)) ;
  }
  function R(z, X) {
    if (typeof z != "function")
      throw new i("fn", ["Function", "AsyncFunction"], z);
    async function ct(wt, bt) {
      return await z(wt, bt) ? wt : O;
    }
    return at.call(this, ct, X);
  }
  class W extends r {
    constructor() {
      super("reduce"), this.message = "Reduce of an empty stream requires an initial value";
    }
  }
  async function nt(z, X, ct) {
    var wt;
    if (typeof z != "function")
      throw new i("reducer", ["Function", "AsyncFunction"], z);
    ct != null && l(ct, "options"), (ct == null ? void 0 : ct.signal) != null && o(ct.signal, "options.signal");
    let bt = arguments.length > 1;
    if (ct != null && (wt = ct.signal) !== null && wt !== void 0 && wt.aborted) {
      const st = new s(void 0, {
        cause: ct.signal.reason
      });
      throw this.once("error", () => {
      }), await u(this.destroy(st)), st;
    }
    const T = new e(), G = T.signal;
    if (ct != null && ct.signal) {
      const st = {
        once: !0,
        [h]: this,
        [d]: !0
      };
      ct.signal.addEventListener("abort", () => T.abort(), st);
    }
    let U = !1;
    try {
      for await (const st of this) {
        var et;
        if (U = !0, ct != null && (et = ct.signal) !== null && et !== void 0 && et.aborted)
          throw new s();
        bt ? X = await z(X, st, {
          signal: G
        }) : (X = st, bt = !0);
      }
      if (!U && !bt)
        throw new W();
    } finally {
      T.abort();
    }
    return X;
  }
  async function Q(z) {
    z != null && l(z, "options"), (z == null ? void 0 : z.signal) != null && o(z.signal, "options.signal");
    const X = [];
    for await (const wt of this) {
      var ct;
      if (z != null && (ct = z.signal) !== null && ct !== void 0 && ct.aborted)
        throw new s(void 0, {
          cause: z.signal.reason
        });
      g(X, wt);
    }
    return X;
  }
  function _t(z, X) {
    const ct = at.call(this, z, X);
    return (async function* () {
      for await (const bt of ct)
        yield* bt;
    }).call(this);
  }
  function mt(z) {
    if (z = N(z), M(z))
      return 0;
    if (z < 0)
      throw new n("number", ">= 0", z);
    return z;
  }
  function Mt(z, X = void 0) {
    return X != null && l(X, "options"), (X == null ? void 0 : X.signal) != null && o(X.signal, "options.signal"), z = mt(z), (async function* () {
      var wt;
      if (X != null && (wt = X.signal) !== null && wt !== void 0 && wt.aborted)
        throw new s();
      for await (const T of this) {
        var bt;
        if (X != null && (bt = X.signal) !== null && bt !== void 0 && bt.aborted)
          throw new s();
        z-- <= 0 && (yield T);
      }
    }).call(this);
  }
  function vt(z, X = void 0) {
    return X != null && l(X, "options"), (X == null ? void 0 : X.signal) != null && o(X.signal, "options.signal"), z = mt(z), (async function* () {
      var wt;
      if (X != null && (wt = X.signal) !== null && wt !== void 0 && wt.aborted)
        throw new s();
      for await (const T of this) {
        var bt;
        if (X != null && (bt = X.signal) !== null && bt !== void 0 && bt.aborted)
          throw new s();
        if (z-- > 0 && (yield T), z <= 0)
          return;
      }
    }).call(this);
  }
  return ar.streamReturningOperators = {
    asIndexedPairs: b(dt, "readable.asIndexedPairs will be removed in a future version."),
    drop: Mt,
    filter: R,
    flatMap: _t,
    map: at,
    take: vt,
    compose: L
  }, ar.promiseReturningOperators = {
    every: Et,
    forEach: gt,
    reduce: nt,
    toArray: Q,
    some: ft,
    find: V
  }, ar;
}
var dn, ks;
function to() {
  if (ks) return dn;
  ks = 1;
  const { ArrayPrototypePop: e, Promise: t } = Lt(), { isIterable: i, isNodeStream: r, isWebStream: n } = be(), { pipelineImpl: s } = Wn(), { finished: o } = Ne();
  eo();
  function a(...l) {
    return new t((h, d) => {
      let u, _;
      const m = l[l.length - 1];
      if (m && typeof m == "object" && !r(m) && !i(m) && !n(m)) {
        const p = e(l);
        u = p.signal, _ = p.end;
      }
      s(
        l,
        (p, w) => {
          p ? d(p) : h(w);
        },
        {
          signal: u,
          end: _
        }
      );
    });
  }
  return dn = {
    finished: o,
    pipeline: a
  }, dn;
}
var qs;
function eo() {
  if (qs) return Ur.exports;
  qs = 1;
  const { Buffer: e } = me(), { ObjectDefineProperty: t, ObjectKeys: i, ReflectApply: r } = Lt(), {
    promisify: { custom: n }
  } = re(), { streamReturningOperators: s, promiseReturningOperators: o } = Ph(), {
    codes: { ERR_ILLEGAL_CONSTRUCTOR: a }
  } = Zt(), l = Za(), { setDefaultHighWaterMark: h, getDefaultHighWaterMark: d } = Lr(), { pipeline: u } = Wn(), { destroyer: _ } = hi(), m = Ne(), p = to(), w = be(), b = Ur.exports = qn().Stream;
  b.isDestroyed = w.isDestroyed, b.isDisturbed = w.isDisturbed, b.isErrored = w.isErrored, b.isReadable = w.isReadable, b.isWritable = w.isWritable, b.Readable = jr();
  for (const E of i(s)) {
    let N = function(...M) {
      if (new.target)
        throw a();
      return b.Readable.from(r(v, this, M));
    };
    const v = s[E];
    t(N, "name", {
      __proto__: null,
      value: v.name
    }), t(N, "length", {
      __proto__: null,
      value: v.length
    }), t(b.Readable.prototype, E, {
      __proto__: null,
      value: N,
      enumerable: !1,
      configurable: !0,
      writable: !0
    });
  }
  for (const E of i(o)) {
    let N = function(...M) {
      if (new.target)
        throw a();
      return r(v, this, M);
    };
    const v = o[E];
    t(N, "name", {
      __proto__: null,
      value: v.name
    }), t(N, "length", {
      __proto__: null,
      value: v.length
    }), t(b.Readable.prototype, E, {
      __proto__: null,
      value: N,
      enumerable: !1,
      configurable: !0,
      writable: !0
    });
  }
  b.Writable = Un(), b.Duplex = ye(), b.Transform = Ja(), b.PassThrough = Ya(), b.pipeline = u;
  const { addAbortSignal: g } = Or();
  return b.addAbortSignal = g, b.finished = m, b.destroy = _, b.compose = l, b.setDefaultHighWaterMark = h, b.getDefaultHighWaterMark = d, t(b, "promises", {
    __proto__: null,
    configurable: !0,
    enumerable: !0,
    get() {
      return p;
    }
  }), t(u, n, {
    __proto__: null,
    enumerable: !0,
    get() {
      return p.pipeline;
    }
  }), t(m, n, {
    __proto__: null,
    enumerable: !0,
    get() {
      return p.finished;
    }
  }), b.Stream = b, b._isUint8Array = function(v) {
    return v instanceof Uint8Array;
  }, b._uint8ArrayToBuffer = function(v) {
    return e.from(v.buffer, v.byteOffset, v.byteLength);
  }, Ur.exports;
}
var Us;
function io() {
  return Us || (Us = 1, (function(e) {
    const t = eo(), i = to(), r = t.Readable.destroy;
    e.exports = t.Readable, e.exports._uint8ArrayToBuffer = t._uint8ArrayToBuffer, e.exports._isUint8Array = t._isUint8Array, e.exports.isDisturbed = t.isDisturbed, e.exports.isErrored = t.isErrored, e.exports.isReadable = t.isReadable, e.exports.Readable = t.Readable, e.exports.Writable = t.Writable, e.exports.Duplex = t.Duplex, e.exports.Transform = t.Transform, e.exports.PassThrough = t.PassThrough, e.exports.addAbortSignal = t.addAbortSignal, e.exports.finished = t.finished, e.exports.destroy = t.destroy, e.exports.destroy = r, e.exports.pipeline = t.pipeline, e.exports.compose = t.compose, Object.defineProperty(t, "promises", {
      configurable: !0,
      enumerable: !0,
      get() {
        return i;
      }
    }), e.exports.Stream = t.Stream, e.exports.default = e.exports;
  })(qr)), qr.exports;
}
var ro = io();
const _n = Symbol("iter");
function Di(e, t, i = 4) {
  if (i === 0)
    return Object.assign(e, t);
  for (const r in t)
    e[r] = Di(e[r] || /* @__PURE__ */ Object.create(null), t[r], i - 1);
  return e;
}
function no(e, t, i = 4) {
  let r = !1;
  for (const n in e)
    if (n in t) {
      const s = i === 0 ? null : no(e[n], t[n], i - 1);
      if (s !== !1)
        r = r || /* @__PURE__ */ Object.create(null), r[n] = s;
      else if (i === 3)
        return !1;
    }
  return r;
}
function so(e, t, i = 4) {
  let r = !1;
  for (const n in e)
    if (!(n in t))
      r = r || /* @__PURE__ */ Object.create(null), r[n] = i === 0 ? null : Di({}, e[n], i - 1);
    else if (i !== 0) {
      const s = so(e[n], t[n], i - 1);
      if (s !== !1)
        r = r || /* @__PURE__ */ Object.create(null), r[n] = s;
      else if (i === 3)
        return !1;
    }
  return r;
}
class Ah {
  constructor(t = {}) {
    this._id = 1, this._ids = /* @__PURE__ */ Object.create(null), this._ids[""] = 1, this._entities = /* @__PURE__ */ Object.create(null), this._entities[1] = "", this._blankNodeIndex = 0, this._factory = t.factory || Me;
  }
  _termFromId(t) {
    if (t[0] === ".") {
      const i = this._entities, r = t.split(".");
      return this._factory.quad(
        this._termFromId(i[r[1]]),
        this._termFromId(i[r[2]]),
        this._termFromId(i[r[3]]),
        r[4] && this._termFromId(i[r[4]])
      );
    }
    return Ii(t, this._factory);
  }
  _termToNumericId(t) {
    if (t.termType === "Quad") {
      const i = this._termToNumericId(t.subject), r = this._termToNumericId(t.predicate), n = this._termToNumericId(t.object);
      let s;
      return i && r && n && (Nn(t.graph) || (s = this._termToNumericId(t.graph))) && this._ids[s ? `.${i}.${r}.${n}.${s}` : `.${i}.${r}.${n}`];
    }
    return this._ids[Je(t)];
  }
  _termToNewNumericId(t) {
    const i = t && t.termType === "Quad" ? `.${this._termToNewNumericId(t.subject)}.${this._termToNewNumericId(t.predicate)}.${this._termToNewNumericId(t.object)}${Nn(t.graph) ? "" : `.${this._termToNewNumericId(t.graph)}`}` : Je(t);
    return this._ids[i] || (this._ids[this._entities[++this._id] = i] = this._id);
  }
  createBlankNode(t) {
    let i, r;
    if (t)
      for (i = t = `_:${t}`, r = 1; this._ids[i]; )
        i = t + r++;
    else
      do
        i = `_:b${this._blankNodeIndex++}`;
      while (this._ids[i]);
    return this._ids[i] = ++this._id, this._entities[this._id] = i, this._factory.blankNode(i.substr(2));
  }
}
class Jt {
  constructor(t, i) {
    this._size = 0, this._graphs = /* @__PURE__ */ Object.create(null), !i && t && !t[0] && typeof t.match != "function" && (i = t, t = null), i = i || {}, this._factory = i.factory || Me, this._entityIndex = i.entityIndex || new Ah({ factory: this._factory }), this._entities = this._entityIndex._entities, this._termFromId = this._entityIndex._termFromId.bind(this._entityIndex), this._termToNumericId = this._entityIndex._termToNumericId.bind(this._entityIndex), this._termToNewNumericId = this._entityIndex._termToNewNumericId.bind(this._entityIndex), t && this.addAll(t);
  }
  // ## Public properties
  // ### `size` returns the number of quads in the store
  get size() {
    let t = this._size;
    if (t !== null)
      return t;
    t = 0;
    const i = this._graphs;
    let r, n;
    for (const s in i)
      for (const o in r = i[s].subjects)
        for (const a in n = r[o])
          t += Object.keys(n[a]).length;
    return this._size = t;
  }
  // ## Private methods
  // ### `_addToIndex` adds a quad to a three-layered index.
  // Returns if the index has changed, if the entry did not already exist.
  _addToIndex(t, i, r, n) {
    const s = t[i] || (t[i] = {}), o = s[r] || (s[r] = {}), a = n in o;
    return a || (o[n] = null), !a;
  }
  // ### `_removeFromIndex` removes a quad from a three-layered index
  _removeFromIndex(t, i, r, n) {
    const s = t[i], o = s[r];
    delete o[n];
    for (const a in o) return;
    delete s[r];
    for (const a in s) return;
    delete t[i];
  }
  // ### `_findInIndex` finds a set of quads in a three-layered index.
  // The index base is `index0` and the keys at each level are `key0`, `key1`, and `key2`.
  // Any of these keys can be undefined, which is interpreted as a wildcard.
  // `name0`, `name1`, and `name2` are the names of the keys at each level,
  // used when reconstructing the resulting quad
  // (for instance: _subject_, _predicate_, and _object_).
  // Finally, `graphId` will be the graph of the created quads.
  *_findInIndex(t, i, r, n, s, o, a, l) {
    let h, d, u;
    const _ = this._entities, m = this._termFromId(_[l]), p = { subject: null, predicate: null, object: null };
    i && ((h = t, t = {})[i] = h[i]);
    for (const w in t)
      if (d = t[w]) {
        p[s] = this._termFromId(_[w]), r && ((h = d, d = {})[r] = h[r]);
        for (const b in d)
          if (u = d[b]) {
            p[o] = this._termFromId(_[b]);
            const g = n ? n in u ? [n] : [] : Object.keys(u);
            for (let E = 0; E < g.length; E++)
              p[a] = this._termFromId(_[g[E]]), yield this._factory.quad(p.subject, p.predicate, p.object, m);
          }
      }
  }
  // ### `_loop` executes the callback on all keys of index 0
  _loop(t, i) {
    for (const r in t)
      i(r);
  }
  // ### `_loopByKey0` executes the callback on all keys of a certain entry in index 0
  _loopByKey0(t, i, r) {
    let n, s;
    if (n = t[i])
      for (s in n)
        r(s);
  }
  // ### `_loopByKey1` executes the callback on given keys of all entries in index 0
  _loopByKey1(t, i, r) {
    let n, s;
    for (n in t)
      s = t[n], s[i] && r(n);
  }
  // ### `_loopBy2Keys` executes the callback on given keys of certain entries in index 2
  _loopBy2Keys(t, i, r, n) {
    let s, o, a;
    if ((s = t[i]) && (o = s[r]))
      for (a in o)
        n(a);
  }
  // ### `_countInIndex` counts matching quads in a three-layered index.
  // The index base is `index0` and the keys at each level are `key0`, `key1`, and `key2`.
  // Any of these keys can be undefined, which is interpreted as a wildcard.
  _countInIndex(t, i, r, n) {
    let s = 0, o, a, l;
    i && ((o = t, t = {})[i] = o[i]);
    for (const h in t)
      if (a = t[h]) {
        r && ((o = a, a = {})[r] = o[r]);
        for (const d in a)
          (l = a[d]) && (n ? n in l && s++ : s += Object.keys(l).length);
      }
    return s;
  }
  // ### `_getGraphs` returns an array with the given graph,
  // or all graphs if the argument is null or undefined.
  _getGraphs(t) {
    return t = t === "" ? 1 : t && (this._termToNumericId(t) || -1), typeof t != "number" ? this._graphs : { [t]: this._graphs[t] };
  }
  // ### `_uniqueEntities` returns a function that accepts an entity ID
  // and passes the corresponding entity to callback if it hasn't occurred before.
  _uniqueEntities(t) {
    const i = /* @__PURE__ */ Object.create(null);
    return (r) => {
      r in i || (i[r] = !0, t(this._termFromId(this._entities[r], this._factory)));
    };
  }
  // ## Public methods
  // ### `add` adds the specified quad to the dataset.
  // Returns the dataset instance it was called on.
  // Existing quads, as defined in Quad.equals, will be ignored.
  add(t) {
    return this.addQuad(t), this;
  }
  // ### `addQuad` adds a new quad to the store.
  // Returns if the quad index has changed, if the quad did not already exist.
  addQuad(t, i, r, n) {
    i || (n = t.graph, r = t.object, i = t.predicate, t = t.subject), n = n ? this._termToNewNumericId(n) : 1;
    let s = this._graphs[n];
    return s || (s = this._graphs[n] = { subjects: {}, predicates: {}, objects: {} }, Object.freeze(s)), t = this._termToNewNumericId(t), i = this._termToNewNumericId(i), r = this._termToNewNumericId(r), this._addToIndex(s.subjects, t, i, r) ? (this._addToIndex(s.predicates, i, r, t), this._addToIndex(s.objects, r, t, i), this._size = null, !0) : !1;
  }
  // ### `addQuads` adds multiple quads to the store
  addQuads(t) {
    for (let i = 0; i < t.length; i++)
      this.addQuad(t[i]);
  }
  // ### `delete` removes the specified quad from the dataset.
  // Returns the dataset instance it was called on.
  delete(t) {
    return this.removeQuad(t), this;
  }
  // ### `has` determines whether a dataset includes a certain quad or quad pattern.
  has(t, i, r, n) {
    return t && t.subject && ({ subject: t, predicate: i, object: r, graph: n } = t), !this.readQuads(t, i, r, n).next().done;
  }
  // ### `import` adds a stream of quads to the store
  import(t) {
    return t.on("data", (i) => {
      this.addQuad(i);
    }), t;
  }
  // ### `removeQuad` removes a quad from the store if it exists
  removeQuad(t, i, r, n) {
    i || ({ subject: t, predicate: i, object: r, graph: n } = t), n = n ? this._termToNumericId(n) : 1;
    const s = this._graphs;
    let o, a, l;
    if (!(t = t && this._termToNumericId(t)) || !(i = i && this._termToNumericId(i)) || !(r = r && this._termToNumericId(r)) || !(o = s[n]) || !(a = o.subjects[t]) || !(l = a[i]) || !(r in l))
      return !1;
    this._removeFromIndex(o.subjects, t, i, r), this._removeFromIndex(o.predicates, i, r, t), this._removeFromIndex(o.objects, r, t, i), this._size !== null && this._size--;
    for (t in o.subjects) return !0;
    return delete s[n], !0;
  }
  // ### `removeQuads` removes multiple quads from the store
  removeQuads(t) {
    for (let i = 0; i < t.length; i++)
      this.removeQuad(t[i]);
  }
  // ### `remove` removes a stream of quads from the store
  remove(t) {
    return t.on("data", (i) => {
      this.removeQuad(i);
    }), t;
  }
  // ### `removeMatches` removes all matching quads from the store
  // Setting any field to `undefined` or `null` indicates a wildcard.
  removeMatches(t, i, r, n) {
    const s = new ro.Readable({ objectMode: !0 }), o = this.readQuads(t, i, r, n);
    return s._read = (a) => {
      for (; --a >= 0; ) {
        const { done: l, value: h } = o.next();
        if (l) {
          s.push(null);
          return;
        }
        s.push(h);
      }
    }, this.remove(s);
  }
  // ### `deleteGraph` removes all triples with the given graph from the store
  deleteGraph(t) {
    return this.removeMatches(null, null, null, t);
  }
  // ### `getQuads` returns an array of quads matching a pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getQuads(t, i, r, n) {
    return [...this.readQuads(t, i, r, n)];
  }
  /**
   * `readQuads` returns a generator of quads matching a pattern.
   * Setting any field to `undefined` or `null` indicates a wildcard.
   * @deprecated Use `match` instead.
   */
  *readQuads(t, i, r, n) {
    const s = this._getGraphs(n);
    let o, a, l, h;
    if (!(t && !(a = this._termToNumericId(t)) || i && !(l = this._termToNumericId(i)) || r && !(h = this._termToNumericId(r))))
      for (const d in s)
        (o = s[d]) && (a ? h ? yield* this._findInIndex(
          o.objects,
          h,
          a,
          l,
          "object",
          "subject",
          "predicate",
          d
        ) : yield* this._findInIndex(
          o.subjects,
          a,
          l,
          null,
          "subject",
          "predicate",
          "object",
          d
        ) : l ? yield* this._findInIndex(
          o.predicates,
          l,
          h,
          null,
          "predicate",
          "object",
          "subject",
          d
        ) : h ? yield* this._findInIndex(
          o.objects,
          h,
          null,
          null,
          "object",
          "subject",
          "predicate",
          d
        ) : yield* this._findInIndex(
          o.subjects,
          null,
          null,
          null,
          "subject",
          "predicate",
          "object",
          d
        ));
  }
  // ### `match` returns a new dataset that is comprised of all quads in the current instance matching the given arguments.
  // The logic described in Quad Matching is applied for each quad in this dataset to check if it should be included in the output dataset.
  // Note: This method always returns a new DatasetCore, even if that dataset contains no quads.
  // Note: Since a DatasetCore is an unordered set, the order of the quads within the returned sequence is arbitrary.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  // For backwards compatibility, the object return also implements the Readable stream interface.
  match(t, i, r, n) {
    return new xe(this, t, i, r, n, { entityIndex: this._entityIndex });
  }
  // ### `countQuads` returns the number of quads matching a pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  countQuads(t, i, r, n) {
    const s = this._getGraphs(n);
    let o = 0, a, l, h, d;
    if (t && !(l = this._termToNumericId(t)) || i && !(h = this._termToNumericId(i)) || r && !(d = this._termToNumericId(r)))
      return 0;
    for (const u in s)
      (a = s[u]) && (t ? r ? o += this._countInIndex(a.objects, d, l, h) : o += this._countInIndex(a.subjects, l, h, d) : i ? o += this._countInIndex(a.predicates, h, d, l) : o += this._countInIndex(a.objects, d, l, h));
    return o;
  }
  // ### `forEach` executes the callback on all quads.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forEach(t, i, r, n, s) {
    this.some((o) => (t(o, this), !1), i, r, n, s);
  }
  // ### `every` executes the callback on all quads,
  // and returns `true` if it returns truthy for all them.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  every(t, i, r, n, s) {
    return !this.some((o) => !t(o, this), i, r, n, s);
  }
  // ### `some` executes the callback on all quads,
  // and returns `true` if it returns truthy for any of them.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  some(t, i, r, n, s) {
    for (const o of this.readQuads(i, r, n, s))
      if (t(o, this))
        return !0;
    return !1;
  }
  // ### `getSubjects` returns all subjects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getSubjects(t, i, r) {
    const n = [];
    return this.forSubjects((s) => {
      n.push(s);
    }, t, i, r), n;
  }
  // ### `forSubjects` executes the callback on all subjects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forSubjects(t, i, r, n) {
    const s = this._getGraphs(n);
    let o, a, l;
    if (t = this._uniqueEntities(t), !(i && !(a = this._termToNumericId(i)) || r && !(l = this._termToNumericId(r))))
      for (n in s)
        (o = s[n]) && (a ? l ? this._loopBy2Keys(o.predicates, a, l, t) : this._loopByKey1(o.subjects, a, t) : l ? this._loopByKey0(o.objects, l, t) : this._loop(o.subjects, t));
  }
  // ### `getPredicates` returns all predicates that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getPredicates(t, i, r) {
    const n = [];
    return this.forPredicates((s) => {
      n.push(s);
    }, t, i, r), n;
  }
  // ### `forPredicates` executes the callback on all predicates that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forPredicates(t, i, r, n) {
    const s = this._getGraphs(n);
    let o, a, l;
    if (t = this._uniqueEntities(t), !(i && !(a = this._termToNumericId(i)) || r && !(l = this._termToNumericId(r))))
      for (n in s)
        (o = s[n]) && (a ? l ? this._loopBy2Keys(o.objects, l, a, t) : this._loopByKey0(o.subjects, a, t) : l ? this._loopByKey1(o.predicates, l, t) : this._loop(o.predicates, t));
  }
  // ### `getObjects` returns all objects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getObjects(t, i, r) {
    const n = [];
    return this.forObjects((s) => {
      n.push(s);
    }, t, i, r), n;
  }
  // ### `forObjects` executes the callback on all objects that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forObjects(t, i, r, n) {
    const s = this._getGraphs(n);
    let o, a, l;
    if (t = this._uniqueEntities(t), !(i && !(a = this._termToNumericId(i)) || r && !(l = this._termToNumericId(r))))
      for (n in s)
        (o = s[n]) && (a ? l ? this._loopBy2Keys(o.subjects, a, l, t) : this._loopByKey1(o.objects, a, t) : l ? this._loopByKey0(o.predicates, l, t) : this._loop(o.objects, t));
  }
  // ### `getGraphs` returns all graphs that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  getGraphs(t, i, r) {
    const n = [];
    return this.forGraphs((s) => {
      n.push(s);
    }, t, i, r), n;
  }
  // ### `forGraphs` executes the callback on all graphs that match the pattern.
  // Setting any field to `undefined` or `null` indicates a wildcard.
  forGraphs(t, i, r, n) {
    for (const s in this._graphs)
      this.some((o) => (t(o.graph), !0), i, r, n, this._termFromId(this._entities[s]));
  }
  // ### `createBlankNode` creates a new blank node, returning its name
  createBlankNode(t) {
    return this._entityIndex.createBlankNode(t);
  }
  // ### `extractLists` finds and removes all list triples
  // and returns the items per list.
  extractLists({ remove: t = !1, ignoreErrors: i = !1 } = {}) {
    const r = {}, n = i ? (() => !0) : ((a, l) => {
      throw new Error(`${a.value} ${l}`);
    }), s = this.getQuads(null, Qt.rdf.rest, Qt.rdf.nil, null), o = t ? [...s] : [];
    return s.forEach((a) => {
      const l = [];
      let h = !1, d, u;
      const _ = a.graph;
      let m = a.subject;
      for (; m && !h; ) {
        const p = this.getQuads(null, null, m, null), w = this.getQuads(m, null, null, null);
        let b, g = null, E = null, v = null;
        for (let N = 0; N < w.length && !h; N++)
          b = w[N], b.graph.equals(_) ? d ? h = n(m, "has non-list arcs out") : b.predicate.value === Qt.rdf.first ? g ? h = n(m, "has multiple rdf:first arcs") : o.push(g = b) : b.predicate.value === Qt.rdf.rest ? E ? h = n(m, "has multiple rdf:rest arcs") : o.push(E = b) : p.length ? h = n(m, "can't be subject and object") : (d = b, u = "subject") : h = n(m, "not confined to single graph");
        for (let N = 0; N < p.length && !h; ++N)
          b = p[N], d ? h = n(m, "can't have coreferences") : b.predicate.value === Qt.rdf.rest ? v ? h = n(m, "has incoming rdf:rest arcs") : v = b : (d = b, u = "object");
        g ? l.unshift(g.object) : h = n(m, "has no list head"), m = v && v.subject;
      }
      h ? t = !1 : d && (r[d[u].value] = l);
    }), t && this.removeQuads(o), r;
  }
  /**
   * Returns `true` if the current dataset is a superset of the given dataset; in other words, returns `true` if
   * the given dataset is a subset of, i.e., is contained within, the current dataset.
   *
   * Blank Nodes will be normalized.
   */
  addAll(t) {
    if (t instanceof xe && (t = t.filtered), Array.isArray(t))
      this.addQuads(t);
    else if (t instanceof Jt && t._entityIndex === this._entityIndex)
      t._size !== 0 && (this._graphs = Di(this._graphs, t._graphs), this._size = null);
    else
      for (const i of t)
        this.add(i);
    return this;
  }
  /**
   * Returns `true` if the current dataset is a superset of the given dataset; in other words, returns `true` if
   * the given dataset is a subset of, i.e., is contained within, the current dataset.
   *
   * Blank Nodes will be normalized.
   */
  contains(t) {
    if (t instanceof xe && (t = t.filtered), t === this)
      return !0;
    if (!(t instanceof Jt) || this._entityIndex !== t._entityIndex)
      return t.every((h) => this.has(h));
    const i = this._graphs, r = t._graphs;
    let n, s, o, a, l;
    for (const h in r) {
      if (!(n = i[h])) return !1;
      n = n.subjects;
      for (const d in s = r[h].subjects) {
        if (!(o = n[d])) return !1;
        for (const u in a = s[d]) {
          if (!(l = o[u])) return !1;
          for (const _ in a[u])
            if (!(_ in l)) return !1;
        }
      }
    }
    return !0;
  }
  /**
   * This method removes the quads in the current dataset that match the given arguments.
   *
   * The logic described in {@link https://rdf.js.org/dataset-spec/#quad-matching|Quad Matching} is applied for each
   * quad in this dataset, to select the quads which will be deleted.
   *
   * @param subject   The optional exact subject to match.
   * @param predicate The optional exact predicate to match.
   * @param object    The optional exact object to match.
   * @param graph     The optional exact graph to match.
   */
  deleteMatches(t, i, r, n) {
    for (const s of this.match(t, i, r, n))
      this.removeQuad(s);
    return this;
  }
  /**
   * Returns a new dataset that contains all quads from the current dataset that are not included in the given dataset.
   */
  difference(t) {
    if (t && t instanceof xe && (t = t.filtered), t === this)
      return new Jt({ entityIndex: this._entityIndex });
    if (t instanceof Jt && t._entityIndex === this._entityIndex) {
      const i = new Jt({ entityIndex: this._entityIndex }), r = so(this._graphs, t._graphs);
      return r && (i._graphs = r, i._size = null), i;
    }
    return this.filter((i) => !t.has(i));
  }
  /**
   * Returns true if the current dataset contains the same graph structure as the given dataset.
   *
   * Blank Nodes will be normalized.
   */
  equals(t) {
    return t instanceof xe && (t = t.filtered), t === this || this.size === t.size && this.contains(t);
  }
  /**
   * Creates a new dataset with all the quads that pass the test implemented by the provided `iteratee`.
   *
   * This method is aligned with Array.prototype.filter() in ECMAScript-262.
   */
  filter(t) {
    const i = new Jt({ entityIndex: this._entityIndex });
    for (const r of this)
      t(r, this) && i.add(r);
    return i;
  }
  /**
   * Returns a new dataset containing all quads from the current dataset that are also included in the given dataset.
   */
  intersection(t) {
    if (t instanceof xe && (t = t.filtered), t === this) {
      const i = new Jt({ entityIndex: this._entityIndex });
      return i._graphs = Di(/* @__PURE__ */ Object.create(null), this._graphs), i._size = this._size, i;
    } else if (t instanceof Jt && this._entityIndex === t._entityIndex) {
      const i = new Jt({ entityIndex: this._entityIndex }), r = no(t._graphs, this._graphs);
      return r && (i._graphs = r, i._size = null), i;
    }
    return this.filter((i) => t.has(i));
  }
  /**
   * Returns a new dataset containing all quads returned by applying `iteratee` to each quad in the current dataset.
   */
  map(t) {
    const i = new Jt({ entityIndex: this._entityIndex });
    for (const r of this)
      i.add(t(r, this));
    return i;
  }
  /**
   * This method calls the `iteratee` method on each `quad` of the `Dataset`. The first time the `iteratee` method
   * is called, the `accumulator` value is the `initialValue`, or, if not given, equals the first quad of the `Dataset`.
   * The return value of each call to the `iteratee` method is used as the `accumulator` value for the next call.
   *
   * This method returns the return value of the last `iteratee` call.
   *
   * This method is aligned with `Array.prototype.reduce()` in ECMAScript-262.
   */
  reduce(t, i) {
    const r = this.readQuads();
    let n = i === void 0 ? r.next().value : i;
    for (const s of r)
      n = t(n, s, this);
    return n;
  }
  /**
   * Returns the set of quads within the dataset as a host-language-native sequence, for example an `Array` in
   * ECMAScript-262.
   *
   * Since a `Dataset` is an unordered set, the order of the quads within the returned sequence is arbitrary.
   */
  toArray() {
    return this.getQuads();
  }
  /**
   * Returns an N-Quads string representation of the dataset, preprocessed with the
   * {@link https://json-ld.github.io/normalization/spec/|RDF Dataset Normalization} algorithm.
   */
  toCanonical() {
    throw new Error("not implemented");
  }
  /**
   * Returns a stream that contains all quads of the dataset.
   */
  toStream() {
    return this.match();
  }
  /**
   * Returns an N-Quads string representation of the dataset.
   *
   * No prior normalization is required, therefore the results for the same quads may vary depending on the `Dataset`
   * implementation.
   */
  toString() {
    return new Va().quadsToString(this);
  }
  /**
   * Returns a new `Dataset` that is a concatenation of this dataset and the quads given as an argument.
   */
  union(t) {
    const i = new Jt({ entityIndex: this._entityIndex });
    return i._graphs = Di(/* @__PURE__ */ Object.create(null), this._graphs), i._size = this._size, i.addAll(t), i;
  }
  // ### Store is an iterable.
  // Can be used where iterables are expected: for...of loops, array spread operator,
  // `yield*`, and destructuring assignment (order is not guaranteed).
  *[Symbol.iterator]() {
    yield* this.readQuads();
  }
}
function fe(e, t, i = 0) {
  const r = t[i];
  if (r && !(r in e))
    return !1;
  let n = !1;
  for (const s in r ? { [r]: e[r] } : e) {
    const o = i === 2 ? null : fe(e[s], t, i + 1);
    o !== !1 && (n = n || /* @__PURE__ */ Object.create(null), n[s] = o);
  }
  return n;
}
class xe extends ro.Readable {
  constructor(t, i, r, n, s, o) {
    super({ objectMode: !0 }), Object.assign(this, { n3Store: t, subject: i, predicate: r, object: n, graph: s, options: o });
  }
  get filtered() {
    if (!this._filtered) {
      const { n3Store: t, graph: i, object: r, predicate: n, subject: s } = this, o = this._filtered = new Jt({ factory: t._factory, entityIndex: this.options.entityIndex });
      let a, l, h;
      if (s && !(a = o._termToNumericId(s)) || n && !(l = o._termToNumericId(n)) || r && !(h = o._termToNumericId(r)))
        return o;
      const d = t._getGraphs(i);
      for (const u in d) {
        let _, m, p, w;
        (w = d[u]) && (!a && l ? (m = fe(w.predicates, [l, h, a])) && (_ = fe(w.subjects, [a, l, h]), p = fe(w.objects, [h, a, l])) : h ? (p = fe(w.objects, [h, a, l])) && (_ = fe(w.subjects, [a, l, h]), m = fe(w.predicates, [l, h, a])) : (_ = fe(w.subjects, [a, l, h])) && (m = fe(w.predicates, [l, h, a]), p = fe(w.objects, [h, a, l])), _ && (o._graphs[u] = { subjects: _, predicates: m, objects: p }));
      }
      o._size = null;
    }
    return this._filtered;
  }
  get size() {
    return this.filtered.size;
  }
  _read(t) {
    t > 0 && !this[_n] && (this[_n] = this[Symbol.iterator]());
    const i = this[_n];
    for (; --t >= 0; ) {
      const { done: r, value: n } = i.next();
      if (r) {
        this.push(null);
        return;
      }
      this.push(n);
    }
  }
  addAll(t) {
    return this.filtered.addAll(t);
  }
  contains(t) {
    return this.filtered.contains(t);
  }
  deleteMatches(t, i, r, n) {
    return this.filtered.deleteMatches(t, i, r, n);
  }
  difference(t) {
    return this.filtered.difference(t);
  }
  equals(t) {
    return this.filtered.equals(t);
  }
  every(t, i, r, n, s) {
    return this.filtered.every(t, i, r, n, s);
  }
  filter(t) {
    return this.filtered.filter(t);
  }
  forEach(t, i, r, n, s) {
    return this.filtered.forEach(t, i, r, n, s);
  }
  import(t) {
    return this.filtered.import(t);
  }
  intersection(t) {
    return this.filtered.intersection(t);
  }
  map(t) {
    return this.filtered.map(t);
  }
  some(t, i, r, n, s) {
    return this.filtered.some(t, i, r, n, s);
  }
  toCanonical() {
    return this.filtered.toCanonical();
  }
  toStream() {
    return this._filtered ? this._filtered.toStream() : this.n3Store.match(this.subject, this.predicate, this.object, this.graph);
  }
  union(t) {
    return this._filtered ? this._filtered.union(t) : this.n3Store.match(this.subject, this.predicate, this.object, this.graph).addAll(t);
  }
  toArray() {
    return this._filtered ? this._filtered.toArray() : this.n3Store.getQuads(this.subject, this.predicate, this.object, this.graph);
  }
  reduce(t, i) {
    return this.filtered.reduce(t, i);
  }
  toString() {
    return new Va().quadsToString(this);
  }
  add(t) {
    return this.filtered.add(t);
  }
  delete(t) {
    return this.filtered.delete(t);
  }
  has(t) {
    return this.filtered.has(t);
  }
  match(t, i, r, n) {
    return new xe(this.filtered, t, i, r, n, this.options);
  }
  *[Symbol.iterator]() {
    yield* this._filtered || this.n3Store.readQuads(this.subject, this.predicate, this.object, this.graph);
  }
}
var Ie = {}, Ce = {}, Te = {}, ge = {}, Ws;
function Nh() {
  if (Ws) return ge;
  Ws = 1, Object.defineProperty(ge, "__esModule", { value: !0 }), ge.removeDotSegmentsOfPath = ge.removeDotSegments = ge.resolve = void 0;
  function e(n, s) {
    s = s || "";
    const o = s.indexOf("#");
    if (o > 0 && (s = s.substr(0, o)), !n.length) {
      if (s.indexOf(":") < 0)
        throw new Error(`Found invalid baseIRI '${s}' for value '${n}'`);
      return s;
    }
    if (n.startsWith("?")) {
      const m = s.indexOf("?");
      return m > 0 && (s = s.substr(0, m)), s + n;
    }
    if (n.startsWith("#"))
      return s + n;
    if (!s.length) {
      const m = n.indexOf(":");
      if (m < 0)
        throw new Error(`Found invalid relative IRI '${n}' for a missing baseIRI`);
      return i(n, m);
    }
    const a = n.indexOf(":");
    if (a >= 0) {
      const m = n.indexOf("/");
      if (m < 0 || a < m)
        return i(n, a);
    }
    const l = s.indexOf(":");
    if (l < 0)
      throw new Error(`Found invalid baseIRI '${s}' for value '${n}'`);
    const h = s.substr(0, l + 1);
    if (n.indexOf("//") === 0)
      return h + i(n, a);
    let d;
    if (s.indexOf("//", l) === l + 1) {
      if (d = s.indexOf("/", l + 3), d < 0)
        return s.length > l + 3 ? s + "/" + i(n, a) : h + i(n, a);
    } else if (d = s.indexOf("/", l + 1), d < 0)
      return h + i(n, a);
    if (n.indexOf("/") === 0)
      return s.substr(0, d) + t(n);
    let u = s.substr(d);
    const _ = u.lastIndexOf("/");
    return _ >= 0 && _ < u.length - 1 && (u = u.substr(0, _ + 1), n[0] === "." && n[1] !== "." && n[1] !== "/" && n[2] && (n = n.substr(1))), n = u + n, n = t(n), s.substr(0, d) + n;
  }
  ge.resolve = e;
  function t(n) {
    const s = [];
    let o = 0;
    for (; o < n.length; )
      switch (n[o]) {
        case "/":
          if (n[o + 1] === ".")
            if (n[o + 2] === ".") {
              if (!r(n[o + 3])) {
                s.push([]), o++;
                break;
              }
              s.pop(), n[o + 3] || s.push([]), o += 3;
            } else {
              if (!r(n[o + 2])) {
                s.push([]), o++;
                break;
              }
              n[o + 2] || s.push([]), o += 2;
            }
          else
            s.push([]), o++;
          break;
        case "#":
        case "?":
          s.length || s.push([]), s[s.length - 1].push(n.substr(o)), o = n.length;
          break;
        default:
          s.length || s.push([]), s[s.length - 1].push(n[o]), o++;
          break;
      }
    return "/" + s.map((a) => a.join("")).join("/");
  }
  ge.removeDotSegments = t;
  function i(n, s) {
    let o = s + 1;
    s >= 0 ? n[s + 1] === "/" && n[s + 2] === "/" && (o = s + 3) : n[0] === "/" && n[1] === "/" && (o = 2);
    const a = n.indexOf("/", o);
    if (a < 0)
      return n;
    const l = n.substr(0, a), h = n.substr(a);
    return l + t(h);
  }
  ge.removeDotSegmentsOfPath = i;
  function r(n) {
    return !n || n === "#" || n === "?" || n === "/";
  }
  return ge;
}
var zs;
function Rh() {
  return zs || (zs = 1, (function(e) {
    var t = Te && Te.__createBinding || (Object.create ? (function(r, n, s, o) {
      o === void 0 && (o = s);
      var a = Object.getOwnPropertyDescriptor(n, s);
      (!a || ("get" in a ? !n.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
        return n[s];
      } }), Object.defineProperty(r, o, a);
    }) : (function(r, n, s, o) {
      o === void 0 && (o = s), r[o] = n[s];
    })), i = Te && Te.__exportStar || function(r, n) {
      for (var s in r) s !== "default" && !Object.prototype.hasOwnProperty.call(n, s) && t(n, r, s);
    };
    Object.defineProperty(e, "__esModule", { value: !0 }), i(Nh(), e);
  })(Te)), Te;
}
var Fe = {}, pn = {}, Hs;
function Ih() {
  return Hs || (Hs = 1, (function(e) {
    /**
     * Character classes and associated utilities for the 5th edition of XML 1.0.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(e, "__esModule", { value: !0 }), e.CHAR = `	
\r -퟿-�𐀀-􏿿`, e.S = ` 	\r
`, e.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", e.NAME_CHAR = "-" + e.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", e.CHAR_RE = new RegExp("^[" + e.CHAR + "]$", "u"), e.S_RE = new RegExp("^[" + e.S + "]+$", "u"), e.NAME_START_CHAR_RE = new RegExp("^[" + e.NAME_START_CHAR + "]$", "u"), e.NAME_CHAR_RE = new RegExp("^[" + e.NAME_CHAR + "]$", "u"), e.NAME_RE = new RegExp("^[" + e.NAME_START_CHAR + "][" + e.NAME_CHAR + "]*$", "u"), e.NMTOKEN_RE = new RegExp("^[" + e.NAME_CHAR + "]+$", "u");
    var t = 9, i = 10, r = 13, n = 32;
    e.S_LIST = [n, i, r, t];
    function s(h) {
      return h >= n && h <= 55295 || h === i || h === r || h === t || h >= 57344 && h <= 65533 || h >= 65536 && h <= 1114111;
    }
    e.isChar = s;
    function o(h) {
      return h === n || h === i || h === r || h === t;
    }
    e.isS = o;
    function a(h) {
      return h >= 65 && h <= 90 || h >= 97 && h <= 122 || h === 58 || h === 95 || h === 8204 || h === 8205 || h >= 192 && h <= 214 || h >= 216 && h <= 246 || h >= 248 && h <= 767 || h >= 880 && h <= 893 || h >= 895 && h <= 8191 || h >= 8304 && h <= 8591 || h >= 11264 && h <= 12271 || h >= 12289 && h <= 55295 || h >= 63744 && h <= 64975 || h >= 65008 && h <= 65533 || h >= 65536 && h <= 983039;
    }
    e.isNameStartChar = a;
    function l(h) {
      return a(h) || h >= 48 && h <= 57 || h === 45 || h === 46 || h === 183 || h >= 768 && h <= 879 || h >= 8255 && h <= 8256;
    }
    e.isNameChar = l;
  })(pn)), pn;
}
var gn = {}, Qs;
function Ch() {
  return Qs || (Qs = 1, (function(e) {
    /**
     * Character classes and associated utilities for the 2nd edition of XML 1.1.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(e, "__esModule", { value: !0 }), e.CHAR = "-퟿-�𐀀-􏿿", e.RESTRICTED_CHAR = "-\b\v\f---", e.S = ` 	\r
`, e.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", e.NAME_CHAR = "-" + e.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", e.CHAR_RE = new RegExp("^[" + e.CHAR + "]$", "u"), e.RESTRICTED_CHAR_RE = new RegExp("^[" + e.RESTRICTED_CHAR + "]$", "u"), e.S_RE = new RegExp("^[" + e.S + "]+$", "u"), e.NAME_START_CHAR_RE = new RegExp("^[" + e.NAME_START_CHAR + "]$", "u"), e.NAME_CHAR_RE = new RegExp("^[" + e.NAME_CHAR + "]$", "u"), e.NAME_RE = new RegExp("^[" + e.NAME_START_CHAR + "][" + e.NAME_CHAR + "]*$", "u"), e.NMTOKEN_RE = new RegExp("^[" + e.NAME_CHAR + "]+$", "u");
    var t = 9, i = 10, r = 13, n = 32;
    e.S_LIST = [n, i, r, t];
    function s(u) {
      return u >= 1 && u <= 55295 || u >= 57344 && u <= 65533 || u >= 65536 && u <= 1114111;
    }
    e.isChar = s;
    function o(u) {
      return u >= 1 && u <= 8 || u === 11 || u === 12 || u >= 14 && u <= 31 || u >= 127 && u <= 132 || u >= 134 && u <= 159;
    }
    e.isRestrictedChar = o;
    function a(u) {
      return u === 9 || u === 10 || u === 13 || u > 31 && u < 127 || u === 133 || u > 159 && u <= 55295 || u >= 57344 && u <= 65533 || u >= 65536 && u <= 1114111;
    }
    e.isCharAndNotRestricted = a;
    function l(u) {
      return u === n || u === i || u === r || u === t;
    }
    e.isS = l;
    function h(u) {
      return u >= 65 && u <= 90 || u >= 97 && u <= 122 || u === 58 || u === 95 || u === 8204 || u === 8205 || u >= 192 && u <= 214 || u >= 216 && u <= 246 || u >= 248 && u <= 767 || u >= 880 && u <= 893 || u >= 895 && u <= 8191 || u >= 8304 && u <= 8591 || u >= 11264 && u <= 12271 || u >= 12289 && u <= 55295 || u >= 63744 && u <= 64975 || u >= 65008 && u <= 65533 || u >= 65536 && u <= 983039;
    }
    e.isNameStartChar = h;
    function d(u) {
      return h(u) || u >= 48 && u <= 57 || u === 45 || u === 46 || u === 183 || u >= 768 && u <= 879 || u >= 8255 && u <= 8256;
    }
    e.isNameChar = d;
  })(gn)), gn;
}
var yn = {}, Vs;
function Th() {
  return Vs || (Vs = 1, (function(e) {
    /**
     * Character class utilities for XML NS 1.0 edition 3.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(e, "__esModule", { value: !0 }), e.NC_NAME_START_CHAR = "A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿", e.NC_NAME_CHAR = "-" + e.NC_NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀", e.NC_NAME_START_CHAR_RE = new RegExp("^[" + e.NC_NAME_START_CHAR + "]$", "u"), e.NC_NAME_CHAR_RE = new RegExp("^[" + e.NC_NAME_CHAR + "]$", "u"), e.NC_NAME_RE = new RegExp("^[" + e.NC_NAME_START_CHAR + "][" + e.NC_NAME_CHAR + "]*$", "u");
    function t(r) {
      return r >= 65 && r <= 90 || r === 95 || r >= 97 && r <= 122 || r >= 192 && r <= 214 || r >= 216 && r <= 246 || r >= 248 && r <= 767 || r >= 880 && r <= 893 || r >= 895 && r <= 8191 || r >= 8204 && r <= 8205 || r >= 8304 && r <= 8591 || r >= 11264 && r <= 12271 || r >= 12289 && r <= 55295 || r >= 63744 && r <= 64975 || r >= 65008 && r <= 65533 || r >= 65536 && r <= 983039;
    }
    e.isNCNameStartChar = t;
    function i(r) {
      return t(r) || r === 45 || r === 46 || r >= 48 && r <= 57 || r === 183 || r >= 768 && r <= 879 || r >= 8255 && r <= 8256;
    }
    e.isNCNameChar = i;
  })(yn)), yn;
}
var Xs;
function Fh() {
  if (Xs) return Fe;
  Xs = 1, Object.defineProperty(Fe, "__esModule", { value: !0 }), Fe.SaxesParser = Fe.EVENTS = void 0;
  const e = Ih(), t = Ch(), i = Th();
  var r = e.isS, n = e.isChar, s = e.isNameStartChar, o = e.isNameChar, a = e.S_LIST, l = e.NAME_RE, h = t.isChar, d = i.isNCNameStartChar, u = i.isNCNameChar, _ = i.NC_NAME_RE;
  const m = "http://www.w3.org/XML/1998/namespace", p = "http://www.w3.org/2000/xmlns/", w = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
    __proto__: null,
    xml: m,
    xmlns: p
  }, b = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
    __proto__: null,
    amp: "&",
    gt: ">",
    lt: "<",
    quot: '"',
    apos: "'"
  }, g = -1, E = -2, v = 0, N = 1, M = 2, D = 3, j = 4, B = 5, tt = 6, F = 7, O = 8, J = 9, L = 10, at = 11, dt = 12, ft = 13, Et = 14, V = 15, gt = 16, R = 17, W = 18, nt = 19, Q = 20, _t = 21, mt = 22, Mt = 23, vt = 24, z = 25, X = 26, ct = 27, wt = 28, bt = 29, T = 30, G = 31, U = 32, et = 33, st = 34, rt = 35, C = 36, Y = 37, it = 38, H = 39, Pt = 40, Ut = 41, St = 42, zt = 43, y = 44, f = 9, c = 10, S = 13, I = 32, q = 33, K = 34, xt = 38, Gt = 39, Rt = 45, Tt = 47, Nt = 59, he = 60, ve = 61, jt = 62, Bt = 63, Yi = 91, Ee = 93, Ue = 133, fi = 8232, x = (qt) => qt === K || qt === Gt, A = [K, Gt], ot = [...A, Yi, jt], ht = [...A, he, Ee], yt = [ve, Bt, ...a], Wt = [...a, jt, xt, he];
  function Vt(qt, P, $) {
    switch (P) {
      case "xml":
        $ !== m && qt.fail(`xml prefix must be bound to ${m}.`);
        break;
      case "xmlns":
        $ !== p && qt.fail(`xmlns prefix must be bound to ${p}.`);
        break;
    }
    switch ($) {
      case p:
        qt.fail(P === "" ? `the default namespace may not be set to ${$}.` : `may not assign a prefix (even "xmlns") to the URI ${p}.`);
        break;
      case m:
        switch (P) {
          case "xml":
            break;
          case "":
            qt.fail(`the default namespace may not be set to ${$}.`);
            break;
          default:
            qt.fail("may not assign the xml namespace to another prefix.");
        }
        break;
    }
  }
  function Zi(qt, P) {
    for (const $ of Object.keys(P))
      Vt(qt, $, P[$]);
  }
  const _e = (qt) => _.test(qt), tr = (qt) => l.test(qt), pe = 0, ci = 1, We = 2;
  Fe.EVENTS = [
    "xmldecl",
    "text",
    "processinginstruction",
    "doctype",
    "comment",
    "opentagstart",
    "attribute",
    "opentag",
    "closetag",
    "cdata",
    "error",
    "end",
    "ready"
  ];
  const ze = {
    xmldecl: "xmldeclHandler",
    text: "textHandler",
    processinginstruction: "piHandler",
    doctype: "doctypeHandler",
    comment: "commentHandler",
    opentagstart: "openTagStartHandler",
    attribute: "attributeHandler",
    opentag: "openTagHandler",
    closetag: "closeTagHandler",
    cdata: "cdataHandler",
    error: "errorHandler",
    end: "endHandler",
    ready: "readyHandler"
  };
  class di {
    /**
     * Indicates whether or not the parser is closed. If ``true``, wait for
     * the ``ready`` event to write again.
     */
    get closed() {
      return this._closed;
    }
    /**
     * @param opt The parser options.
     */
    constructor(P) {
      this.opt = P ?? {}, this.fragmentOpt = !!this.opt.fragment;
      const $ = this.xmlnsOpt = !!this.opt.xmlns;
      if (this.trackPosition = this.opt.position !== !1, this.fileName = this.opt.fileName, $) {
        this.nameStartCheck = d, this.nameCheck = u, this.isName = _e, this.processAttribs = this.processAttribsNS, this.pushAttrib = this.pushAttribNS, this.ns = Object.assign({ __proto__: null }, w);
        const k = this.opt.additionalNamespaces;
        k != null && (Zi(this, k), Object.assign(this.ns, k));
      } else
        this.nameStartCheck = s, this.nameCheck = o, this.isName = tr, this.processAttribs = this.processAttribsPlain, this.pushAttrib = this.pushAttribPlain;
      this.stateTable = [
        /* eslint-disable @typescript-eslint/unbound-method */
        this.sBegin,
        this.sBeginWhitespace,
        this.sDoctype,
        this.sDoctypeQuote,
        this.sDTD,
        this.sDTDQuoted,
        this.sDTDOpenWaka,
        this.sDTDOpenWakaBang,
        this.sDTDComment,
        this.sDTDCommentEnding,
        this.sDTDCommentEnded,
        this.sDTDPI,
        this.sDTDPIEnding,
        this.sText,
        this.sEntity,
        this.sOpenWaka,
        this.sOpenWakaBang,
        this.sComment,
        this.sCommentEnding,
        this.sCommentEnded,
        this.sCData,
        this.sCDataEnding,
        this.sCDataEnding2,
        this.sPIFirstChar,
        this.sPIRest,
        this.sPIBody,
        this.sPIEnding,
        this.sXMLDeclNameStart,
        this.sXMLDeclName,
        this.sXMLDeclEq,
        this.sXMLDeclValueStart,
        this.sXMLDeclValue,
        this.sXMLDeclSeparator,
        this.sXMLDeclEnding,
        this.sOpenTag,
        this.sOpenTagSlash,
        this.sAttrib,
        this.sAttribName,
        this.sAttribNameSawWhite,
        this.sAttribValue,
        this.sAttribValueQuoted,
        this.sAttribValueClosed,
        this.sAttribValueUnquoted,
        this.sCloseTag,
        this.sCloseTagSawWhite
        /* eslint-enable @typescript-eslint/unbound-method */
      ], this._init();
    }
    _init() {
      var P;
      this.openWakaBang = "", this.text = "", this.name = "", this.piTarget = "", this.entity = "", this.q = null, this.tags = [], this.tag = null, this.topNS = null, this.chunk = "", this.chunkPosition = 0, this.i = 0, this.prevI = 0, this.carriedFromPrevious = void 0, this.forbiddenState = pe, this.attribList = [];
      const { fragmentOpt: $ } = this;
      this.state = $ ? ft : v, this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = $, this.xmlDeclPossible = !$, this.xmlDeclExpects = ["version"], this.entityReturnState = void 0;
      let { defaultXMLVersion: k } = this.opt;
      if (k === void 0) {
        if (this.opt.forceXMLVersion === !0)
          throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
        k = "1.0";
      }
      this.setXMLVersion(k), this.positionAtNewLine = 0, this.doctype = !1, this._closed = !1, this.xmlDecl = {
        version: void 0,
        encoding: void 0,
        standalone: void 0
      }, this.line = 1, this.column = 0, this.ENTITIES = Object.create(b), (P = this.readyHandler) === null || P === void 0 || P.call(this);
    }
    /**
     * The stream position the parser is currently looking at. This field is
     * zero-based.
     *
     * This field is not based on counting Unicode characters but is to be
     * interpreted as a plain index into a JavaScript string.
     */
    get position() {
      return this.chunkPosition + this.i;
    }
    /**
     * The column number of the next character to be read by the parser.  *
     * This field is zero-based. (The first column in a line is 0.)
     *
     * This field reports the index at which the next character would be in the
     * line if the line were represented as a JavaScript string.  Note that this
     * *can* be different to a count based on the number of *Unicode characters*
     * due to how JavaScript handles astral plane characters.
     *
     * See [[column]] for a number that corresponds to a count of Unicode
     * characters.
     */
    get columnIndex() {
      return this.position - this.positionAtNewLine;
    }
    /**
     * Set an event listener on an event. The parser supports one handler per
     * event type. If you try to set an event handler over an existing handler,
     * the old handler is silently overwritten.
     *
     * @param name The event to listen to.
     *
     * @param handler The handler to set.
     */
    on(P, $) {
      this[ze[P]] = $;
    }
    /**
     * Unset an event handler.
     *
     * @parma name The event to stop listening to.
     */
    off(P) {
      this[ze[P]] = void 0;
    }
    /**
     * Make an error object. The error object will have a message that contains
     * the ``fileName`` option passed at the creation of the parser. If position
     * tracking was turned on, it will also have line and column number
     * information.
     *
     * @param message The message describing the error to report.
     *
     * @returns An error object with a properly formatted message.
     */
    makeError(P) {
      var $;
      let k = ($ = this.fileName) !== null && $ !== void 0 ? $ : "";
      return this.trackPosition && (k.length > 0 && (k += ":"), k += `${this.line}:${this.column}`), k.length > 0 && (k += ": "), new Error(k + P);
    }
    /**
     * Report a parsing error. This method is made public so that client code may
     * check for issues that are outside the scope of this project and can report
     * errors.
     *
     * @param message The error to report.
     *
     * @returns this
     */
    fail(P) {
      const $ = this.makeError(P), k = this.errorHandler;
      if (k === void 0)
        throw $;
      return k($), this;
    }
    /**
     * Write a XML data to the parser.
     *
     * @param chunk The XML data to write.
     *
     * @returns this
     */
    // We do need object for the type here. Yes, it often causes problems
    // but not in this case.
    write(P) {
      if (this.closed)
        return this.fail("cannot write after close; assign an onready handler.");
      let $ = !1;
      P === null ? ($ = !0, P = "") : typeof P == "object" && (P = P.toString()), this.carriedFromPrevious !== void 0 && (P = `${this.carriedFromPrevious}${P}`, this.carriedFromPrevious = void 0);
      let k = P.length;
      const pt = P.charCodeAt(k - 1);
      !$ && // A trailing CR or surrogate must be carried over to the next
      // chunk.
      (pt === S || pt >= 55296 && pt <= 56319) && (this.carriedFromPrevious = P[k - 1], k--, P = P.slice(0, k));
      const { stateTable: At } = this;
      for (this.chunk = P, this.i = 0; this.i < k; )
        At[this.state].call(this);
      return this.chunkPosition += k, $ ? this.end() : this;
    }
    /**
     * Close the current stream. Perform final well-formedness checks and reset
     * the parser tstate.
     *
     * @returns this
     */
    close() {
      return this.write(null);
    }
    /**
     * Get a single code point out of the current chunk. This updates the current
     * position if we do position tracking.
     *
     * This is the algorithm to use for XML 1.0.
     *
     * @returns The character read.
     */
    getCode10() {
      const { chunk: P, i: $ } = this;
      if (this.prevI = $, this.i = $ + 1, $ >= P.length)
        return g;
      const k = P.charCodeAt($);
      if (this.column++, k < 55296) {
        if (k >= I || k === f)
          return k;
        switch (k) {
          case c:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, c;
          case S:
            return P.charCodeAt($ + 1) === c && (this.i = $ + 2), this.line++, this.column = 0, this.positionAtNewLine = this.position, E;
          default:
            return this.fail("disallowed character."), k;
        }
      }
      if (k > 56319)
        return k >= 57344 && k <= 65533 || this.fail("disallowed character."), k;
      const pt = 65536 + (k - 55296) * 1024 + (P.charCodeAt($ + 1) - 56320);
      return this.i = $ + 2, pt > 1114111 && this.fail("disallowed character."), pt;
    }
    /**
     * Get a single code point out of the current chunk. This updates the current
     * position if we do position tracking.
     *
     * This is the algorithm to use for XML 1.1.
     *
     * @returns {number} The character read.
     */
    getCode11() {
      const { chunk: P, i: $ } = this;
      if (this.prevI = $, this.i = $ + 1, $ >= P.length)
        return g;
      const k = P.charCodeAt($);
      if (this.column++, k < 55296) {
        if (k > 31 && k < 127 || k > 159 && k !== fi || k === f)
          return k;
        switch (k) {
          case c:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, c;
          case S: {
            const At = P.charCodeAt($ + 1);
            (At === c || At === Ue) && (this.i = $ + 2);
          }
          /* yes, fall through */
          case Ue:
          // 0x85
          case fi:
            return this.line++, this.column = 0, this.positionAtNewLine = this.position, E;
          default:
            return this.fail("disallowed character."), k;
        }
      }
      if (k > 56319)
        return k >= 57344 && k <= 65533 || this.fail("disallowed character."), k;
      const pt = 65536 + (k - 55296) * 1024 + (P.charCodeAt($ + 1) - 56320);
      return this.i = $ + 2, pt > 1114111 && this.fail("disallowed character."), pt;
    }
    /**
     * Like ``getCode`` but with the return value normalized so that ``NL`` is
     * returned for ``NL_LIKE``.
     */
    getCodeNorm() {
      const P = this.getCode();
      return P === E ? c : P;
    }
    unget() {
      this.i = this.prevI, this.column--;
    }
    /**
     * Capture characters into a buffer until encountering one of a set of
     * characters.
     *
     * @param chars An array of codepoints. Encountering a character in the array
     * ends the capture. (``chars`` may safely contain ``NL``.)
     *
     * @return The character code that made the capture end, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    captureTo(P) {
      let { i: $ } = this;
      const { chunk: k } = this;
      for (; ; ) {
        const pt = this.getCode(), At = pt === E, Ft = At ? c : pt;
        if (Ft === g || P.includes(Ft))
          return this.text += k.slice($, this.prevI), Ft;
        At && (this.text += `${k.slice($, this.prevI)}
`, $ = this.i);
      }
    }
    /**
     * Capture characters into a buffer until encountering a character.
     *
     * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
     * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
     *
     * @return ``true`` if we ran into the character. Otherwise, we ran into the
     * end of the current chunk.
     */
    captureToChar(P) {
      let { i: $ } = this;
      const { chunk: k } = this;
      for (; ; ) {
        let pt = this.getCode();
        switch (pt) {
          case E:
            this.text += `${k.slice($, this.prevI)}
`, $ = this.i, pt = c;
            break;
          case g:
            return this.text += k.slice($), !1;
        }
        if (pt === P)
          return this.text += k.slice($, this.prevI), !0;
      }
    }
    /**
     * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
     * this parser.
     *
     * @return The character code that made the test fail, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    captureNameChars() {
      const { chunk: P, i: $ } = this;
      for (; ; ) {
        const k = this.getCode();
        if (k === g)
          return this.name += P.slice($), g;
        if (!o(k))
          return this.name += P.slice($, this.prevI), k === E ? c : k;
      }
    }
    /**
     * Skip white spaces.
     *
     * @return The character that ended the skip, or ``EOC`` if we hit
     * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
     * instead.
     */
    skipSpaces() {
      for (; ; ) {
        const P = this.getCodeNorm();
        if (P === g || !r(P))
          return P;
      }
    }
    setXMLVersion(P) {
      this.currentXMLVersion = P, P === "1.0" ? (this.isChar = n, this.getCode = this.getCode10) : (this.isChar = h, this.getCode = this.getCode11);
    }
    // STATE ENGINE METHODS
    // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
    // to be sure never to come back to this state later.
    sBegin() {
      this.chunk.charCodeAt(0) === 65279 && (this.i++, this.column++), this.state = N;
    }
    sBeginWhitespace() {
      const P = this.i, $ = this.skipSpaces();
      switch (this.prevI !== P && (this.xmlDeclPossible = !1), $) {
        case he:
          if (this.state = V, this.text.length !== 0)
            throw new Error("no-empty text at start");
          break;
        case g:
          break;
        default:
          this.unget(), this.state = ft, this.xmlDeclPossible = !1;
      }
    }
    sDoctype() {
      var P;
      const $ = this.captureTo(ot);
      switch ($) {
        case jt: {
          (P = this.doctypeHandler) === null || P === void 0 || P.call(this, this.text), this.text = "", this.state = ft, this.doctype = !0;
          break;
        }
        case g:
          break;
        default:
          this.text += String.fromCodePoint($), $ === Yi ? this.state = j : x($) && (this.state = D, this.q = $);
      }
    }
    sDoctypeQuote() {
      const P = this.q;
      this.captureToChar(P) && (this.text += String.fromCodePoint(P), this.q = null, this.state = M);
    }
    sDTD() {
      const P = this.captureTo(ht);
      P !== g && (this.text += String.fromCodePoint(P), P === Ee ? this.state = M : P === he ? this.state = tt : x(P) && (this.state = B, this.q = P));
    }
    sDTDQuoted() {
      const P = this.q;
      this.captureToChar(P) && (this.text += String.fromCodePoint(P), this.state = j, this.q = null);
    }
    sDTDOpenWaka() {
      const P = this.getCodeNorm();
      switch (this.text += String.fromCodePoint(P), P) {
        case q:
          this.state = F, this.openWakaBang = "";
          break;
        case Bt:
          this.state = at;
          break;
        default:
          this.state = j;
      }
    }
    sDTDOpenWakaBang() {
      const P = String.fromCodePoint(this.getCodeNorm()), $ = this.openWakaBang += P;
      this.text += P, $ !== "-" && (this.state = $ === "--" ? O : j, this.openWakaBang = "");
    }
    sDTDComment() {
      this.captureToChar(Rt) && (this.text += "-", this.state = J);
    }
    sDTDCommentEnding() {
      const P = this.getCodeNorm();
      this.text += String.fromCodePoint(P), this.state = P === Rt ? L : O;
    }
    sDTDCommentEnded() {
      const P = this.getCodeNorm();
      this.text += String.fromCodePoint(P), P === jt ? this.state = j : (this.fail("malformed comment."), this.state = O);
    }
    sDTDPI() {
      this.captureToChar(Bt) && (this.text += "?", this.state = dt);
    }
    sDTDPIEnding() {
      const P = this.getCodeNorm();
      this.text += String.fromCodePoint(P), P === jt && (this.state = j);
    }
    sText() {
      this.tags.length !== 0 ? this.handleTextInRoot() : this.handleTextOutsideRoot();
    }
    sEntity() {
      let { i: P } = this;
      const { chunk: $ } = this;
      t:
        for (; ; )
          switch (this.getCode()) {
            case E:
              this.entity += `${$.slice(P, this.prevI)}
`, P = this.i;
              break;
            case Nt: {
              const { entityReturnState: k } = this, pt = this.entity + $.slice(P, this.prevI);
              this.state = k;
              let At;
              pt === "" ? (this.fail("empty entity name."), At = "&;") : (At = this.parseEntity(pt), this.entity = ""), (k !== ft || this.textHandler !== void 0) && (this.text += At);
              break t;
            }
            case g:
              this.entity += $.slice(P);
              break t;
          }
    }
    sOpenWaka() {
      const P = this.getCode();
      if (s(P))
        this.state = st, this.unget(), this.xmlDeclPossible = !1;
      else
        switch (P) {
          case Tt:
            this.state = zt, this.xmlDeclPossible = !1;
            break;
          case q:
            this.state = gt, this.openWakaBang = "", this.xmlDeclPossible = !1;
            break;
          case Bt:
            this.state = Mt;
            break;
          default:
            this.fail("disallowed character in tag name"), this.state = ft, this.xmlDeclPossible = !1;
        }
    }
    sOpenWakaBang() {
      switch (this.openWakaBang += String.fromCodePoint(this.getCodeNorm()), this.openWakaBang) {
        case "[CDATA[":
          !this.sawRoot && !this.reportedTextBeforeRoot && (this.fail("text data outside of root node."), this.reportedTextBeforeRoot = !0), this.closedRoot && !this.reportedTextAfterRoot && (this.fail("text data outside of root node."), this.reportedTextAfterRoot = !0), this.state = Q, this.openWakaBang = "";
          break;
        case "--":
          this.state = R, this.openWakaBang = "";
          break;
        case "DOCTYPE":
          this.state = M, (this.doctype || this.sawRoot) && this.fail("inappropriately located doctype declaration."), this.openWakaBang = "";
          break;
        default:
          this.openWakaBang.length >= 7 && this.fail("incorrect syntax.");
      }
    }
    sComment() {
      this.captureToChar(Rt) && (this.state = W);
    }
    sCommentEnding() {
      var P;
      const $ = this.getCodeNorm();
      $ === Rt ? (this.state = nt, (P = this.commentHandler) === null || P === void 0 || P.call(this, this.text), this.text = "") : (this.text += `-${String.fromCodePoint($)}`, this.state = R);
    }
    sCommentEnded() {
      const P = this.getCodeNorm();
      P !== jt ? (this.fail("malformed comment."), this.text += `--${String.fromCodePoint(P)}`, this.state = R) : this.state = ft;
    }
    sCData() {
      this.captureToChar(Ee) && (this.state = _t);
    }
    sCDataEnding() {
      const P = this.getCodeNorm();
      P === Ee ? this.state = mt : (this.text += `]${String.fromCodePoint(P)}`, this.state = Q);
    }
    sCDataEnding2() {
      var P;
      const $ = this.getCodeNorm();
      switch ($) {
        case jt: {
          (P = this.cdataHandler) === null || P === void 0 || P.call(this, this.text), this.text = "", this.state = ft;
          break;
        }
        case Ee:
          this.text += "]";
          break;
        default:
          this.text += `]]${String.fromCodePoint($)}`, this.state = Q;
      }
    }
    // We need this separate state to check the first character fo the pi target
    // with this.nameStartCheck which allows less characters than this.nameCheck.
    sPIFirstChar() {
      const P = this.getCodeNorm();
      this.nameStartCheck(P) ? (this.piTarget += String.fromCodePoint(P), this.state = vt) : P === Bt || r(P) ? (this.fail("processing instruction without a target."), this.state = P === Bt ? X : z) : (this.fail("disallowed character in processing instruction name."), this.piTarget += String.fromCodePoint(P), this.state = vt);
    }
    sPIRest() {
      const { chunk: P, i: $ } = this;
      for (; ; ) {
        const k = this.getCodeNorm();
        if (k === g) {
          this.piTarget += P.slice($);
          return;
        }
        if (!this.nameCheck(k)) {
          this.piTarget += P.slice($, this.prevI);
          const pt = k === Bt;
          pt || r(k) ? this.piTarget === "xml" ? (this.xmlDeclPossible || this.fail("an XML declaration must be at the start of the document."), this.state = pt ? et : ct) : this.state = pt ? X : z : (this.fail("disallowed character in processing instruction name."), this.piTarget += String.fromCodePoint(k));
          break;
        }
      }
    }
    sPIBody() {
      if (this.text.length === 0) {
        const P = this.getCodeNorm();
        P === Bt ? this.state = X : r(P) || (this.text = String.fromCodePoint(P));
      } else this.captureToChar(Bt) && (this.state = X);
    }
    sPIEnding() {
      var P;
      const $ = this.getCodeNorm();
      if ($ === jt) {
        const { piTarget: k } = this;
        k.toLowerCase() === "xml" && this.fail("the XML declaration must appear at the start of the document."), (P = this.piHandler) === null || P === void 0 || P.call(this, {
          target: k,
          body: this.text
        }), this.piTarget = this.text = "", this.state = ft;
      } else $ === Bt ? this.text += "?" : (this.text += `?${String.fromCodePoint($)}`, this.state = z);
      this.xmlDeclPossible = !1;
    }
    sXMLDeclNameStart() {
      const P = this.skipSpaces();
      if (P === Bt) {
        this.state = et;
        return;
      }
      P !== g && (this.state = wt, this.name = String.fromCodePoint(P));
    }
    sXMLDeclName() {
      const P = this.captureTo(yt);
      if (P === Bt) {
        this.state = et, this.name += this.text, this.text = "", this.fail("XML declaration is incomplete.");
        return;
      }
      if (r(P) || P === ve) {
        if (this.name += this.text, this.text = "", !this.xmlDeclExpects.includes(this.name))
          switch (this.name.length) {
            case 0:
              this.fail("did not expect any more name/value pairs.");
              break;
            case 1:
              this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
              break;
            default:
              this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
          }
        this.state = P === ve ? T : bt;
      }
    }
    sXMLDeclEq() {
      const P = this.getCodeNorm();
      if (P === Bt) {
        this.state = et, this.fail("XML declaration is incomplete.");
        return;
      }
      r(P) || (P !== ve && this.fail("value required."), this.state = T);
    }
    sXMLDeclValueStart() {
      const P = this.getCodeNorm();
      if (P === Bt) {
        this.state = et, this.fail("XML declaration is incomplete.");
        return;
      }
      r(P) || (x(P) ? this.q = P : (this.fail("value must be quoted."), this.q = I), this.state = G);
    }
    sXMLDeclValue() {
      const P = this.captureTo([this.q, Bt]);
      if (P === Bt) {
        this.state = et, this.text = "", this.fail("XML declaration is incomplete.");
        return;
      }
      if (P === g)
        return;
      const $ = this.text;
      switch (this.text = "", this.name) {
        case "version": {
          this.xmlDeclExpects = ["encoding", "standalone"];
          const k = $;
          this.xmlDecl.version = k, /^1\.[0-9]+$/.test(k) ? this.opt.forceXMLVersion || this.setXMLVersion(k) : this.fail("version number must match /^1\\.[0-9]+$/.");
          break;
        }
        case "encoding":
          /^[A-Za-z][A-Za-z0-9._-]*$/.test($) || this.fail("encoding value must match 	/^[A-Za-z0-9][A-Za-z0-9._-]*$/."), this.xmlDeclExpects = ["standalone"], this.xmlDecl.encoding = $;
          break;
        case "standalone":
          $ !== "yes" && $ !== "no" && this.fail('standalone value must match "yes" or "no".'), this.xmlDeclExpects = [], this.xmlDecl.standalone = $;
          break;
      }
      this.name = "", this.state = U;
    }
    sXMLDeclSeparator() {
      const P = this.getCodeNorm();
      if (P === Bt) {
        this.state = et;
        return;
      }
      r(P) || (this.fail("whitespace required."), this.unget()), this.state = ct;
    }
    sXMLDeclEnding() {
      var P;
      this.getCodeNorm() === jt ? (this.piTarget !== "xml" ? this.fail("processing instructions are not allowed before root.") : this.name !== "version" && this.xmlDeclExpects.includes("version") && this.fail("XML declaration must contain a version."), (P = this.xmldeclHandler) === null || P === void 0 || P.call(this, this.xmlDecl), this.name = "", this.piTarget = this.text = "", this.state = ft) : this.fail("The character ? is disallowed anywhere in XML declarations."), this.xmlDeclPossible = !1;
    }
    sOpenTag() {
      var P;
      const $ = this.captureNameChars();
      if ($ === g)
        return;
      const k = this.tag = {
        name: this.name,
        attributes: /* @__PURE__ */ Object.create(null)
      };
      switch (this.name = "", this.xmlnsOpt && (this.topNS = k.ns = /* @__PURE__ */ Object.create(null)), (P = this.openTagStartHandler) === null || P === void 0 || P.call(this, k), this.sawRoot = !0, !this.fragmentOpt && this.closedRoot && this.fail("documents may contain only one root."), $) {
        case jt:
          this.openTag();
          break;
        case Tt:
          this.state = rt;
          break;
        default:
          r($) || this.fail("disallowed character in tag name."), this.state = C;
      }
    }
    sOpenTagSlash() {
      this.getCode() === jt ? this.openSelfClosingTag() : (this.fail("forward-slash in opening tag not followed by >."), this.state = C);
    }
    sAttrib() {
      const P = this.skipSpaces();
      P !== g && (s(P) ? (this.unget(), this.state = Y) : P === jt ? this.openTag() : P === Tt ? this.state = rt : this.fail("disallowed character in attribute name."));
    }
    sAttribName() {
      const P = this.captureNameChars();
      P === ve ? this.state = H : r(P) ? this.state = it : P === jt ? (this.fail("attribute without value."), this.pushAttrib(this.name, this.name), this.name = this.text = "", this.openTag()) : P !== g && this.fail("disallowed character in attribute name.");
    }
    sAttribNameSawWhite() {
      const P = this.skipSpaces();
      switch (P) {
        case g:
          return;
        case ve:
          this.state = H;
          break;
        default:
          this.fail("attribute without value."), this.text = "", this.name = "", P === jt ? this.openTag() : s(P) ? (this.unget(), this.state = Y) : (this.fail("disallowed character in attribute name."), this.state = C);
      }
    }
    sAttribValue() {
      const P = this.getCodeNorm();
      x(P) ? (this.q = P, this.state = Pt) : r(P) || (this.fail("unquoted attribute value."), this.state = St, this.unget());
    }
    sAttribValueQuoted() {
      const { q: P, chunk: $ } = this;
      let { i: k } = this;
      for (; ; )
        switch (this.getCode()) {
          case P:
            this.pushAttrib(this.name, this.text + $.slice(k, this.prevI)), this.name = this.text = "", this.q = null, this.state = Ut;
            return;
          case xt:
            this.text += $.slice(k, this.prevI), this.state = Et, this.entityReturnState = Pt;
            return;
          case c:
          case E:
          case f:
            this.text += `${$.slice(k, this.prevI)} `, k = this.i;
            break;
          case he:
            this.text += $.slice(k, this.prevI), this.fail("disallowed character.");
            return;
          case g:
            this.text += $.slice(k);
            return;
        }
    }
    sAttribValueClosed() {
      const P = this.getCodeNorm();
      r(P) ? this.state = C : P === jt ? this.openTag() : P === Tt ? this.state = rt : s(P) ? (this.fail("no whitespace between attributes."), this.unget(), this.state = Y) : this.fail("disallowed character in attribute name.");
    }
    sAttribValueUnquoted() {
      const P = this.captureTo(Wt);
      switch (P) {
        case xt:
          this.state = Et, this.entityReturnState = St;
          break;
        case he:
          this.fail("disallowed character.");
          break;
        case g:
          break;
        default:
          this.text.includes("]]>") && this.fail('the string "]]>" is disallowed in char data.'), this.pushAttrib(this.name, this.text), this.name = this.text = "", P === jt ? this.openTag() : this.state = C;
      }
    }
    sCloseTag() {
      const P = this.captureNameChars();
      P === jt ? this.closeTag() : r(P) ? this.state = y : P !== g && this.fail("disallowed character in closing tag.");
    }
    sCloseTagSawWhite() {
      switch (this.skipSpaces()) {
        case jt:
          this.closeTag();
          break;
        case g:
          break;
        default:
          this.fail("disallowed character in closing tag.");
      }
    }
    // END OF STATE ENGINE METHODS
    handleTextInRoot() {
      let { i: P, forbiddenState: $ } = this;
      const { chunk: k, textHandler: pt } = this;
      t:
        for (; ; )
          switch (this.getCode()) {
            case he: {
              if (this.state = V, pt !== void 0) {
                const { text: At } = this, Ft = k.slice(P, this.prevI);
                At.length !== 0 ? (pt(At + Ft), this.text = "") : Ft.length !== 0 && pt(Ft);
              }
              $ = pe;
              break t;
            }
            case xt:
              this.state = Et, this.entityReturnState = ft, pt !== void 0 && (this.text += k.slice(P, this.prevI)), $ = pe;
              break t;
            case Ee:
              switch ($) {
                case pe:
                  $ = ci;
                  break;
                case ci:
                  $ = We;
                  break;
                case We:
                  break;
                default:
                  throw new Error("impossible state");
              }
              break;
            case jt:
              $ === We && this.fail('the string "]]>" is disallowed in char data.'), $ = pe;
              break;
            case E:
              pt !== void 0 && (this.text += `${k.slice(P, this.prevI)}
`), P = this.i, $ = pe;
              break;
            case g:
              pt !== void 0 && (this.text += k.slice(P));
              break t;
            default:
              $ = pe;
          }
      this.forbiddenState = $;
    }
    handleTextOutsideRoot() {
      let { i: P } = this;
      const { chunk: $, textHandler: k } = this;
      let pt = !1;
      t:
        for (; ; ) {
          const At = this.getCode();
          switch (At) {
            case he: {
              if (this.state = V, k !== void 0) {
                const { text: Ft } = this, Xt = $.slice(P, this.prevI);
                Ft.length !== 0 ? (k(Ft + Xt), this.text = "") : Xt.length !== 0 && k(Xt);
              }
              break t;
            }
            case xt:
              this.state = Et, this.entityReturnState = ft, k !== void 0 && (this.text += $.slice(P, this.prevI)), pt = !0;
              break t;
            case E:
              k !== void 0 && (this.text += `${$.slice(P, this.prevI)}
`), P = this.i;
              break;
            case g:
              k !== void 0 && (this.text += $.slice(P));
              break t;
            default:
              r(At) || (pt = !0);
          }
        }
      pt && (!this.sawRoot && !this.reportedTextBeforeRoot && (this.fail("text data outside of root node."), this.reportedTextBeforeRoot = !0), this.closedRoot && !this.reportedTextAfterRoot && (this.fail("text data outside of root node."), this.reportedTextAfterRoot = !0));
    }
    pushAttribNS(P, $) {
      var k;
      const { prefix: pt, local: At } = this.qname(P), Ft = { name: P, prefix: pt, local: At, value: $ };
      if (this.attribList.push(Ft), (k = this.attributeHandler) === null || k === void 0 || k.call(this, Ft), pt === "xmlns") {
        const Xt = $.trim();
        this.currentXMLVersion === "1.0" && Xt === "" && this.fail("invalid attempt to undefine prefix in XML 1.0"), this.topNS[At] = Xt, Vt(this, At, Xt);
      } else if (P === "xmlns") {
        const Xt = $.trim();
        this.topNS[""] = Xt, Vt(this, "", Xt);
      }
    }
    pushAttribPlain(P, $) {
      var k;
      const pt = { name: P, value: $ };
      this.attribList.push(pt), (k = this.attributeHandler) === null || k === void 0 || k.call(this, pt);
    }
    /**
     * End parsing. This performs final well-formedness checks and resets the
     * parser to a clean state.
     *
     * @returns this
     */
    end() {
      var P, $;
      this.sawRoot || this.fail("document must contain a root element.");
      const { tags: k } = this;
      for (; k.length > 0; ) {
        const At = k.pop();
        this.fail(`unclosed tag: ${At.name}`);
      }
      this.state !== v && this.state !== ft && this.fail("unexpected end.");
      const { text: pt } = this;
      return pt.length !== 0 && ((P = this.textHandler) === null || P === void 0 || P.call(this, pt), this.text = ""), this._closed = !0, ($ = this.endHandler) === null || $ === void 0 || $.call(this), this._init(), this;
    }
    /**
     * Resolve a namespace prefix.
     *
     * @param prefix The prefix to resolve.
     *
     * @returns The namespace URI or ``undefined`` if the prefix is not defined.
     */
    resolve(P) {
      var $, k;
      let pt = this.topNS[P];
      if (pt !== void 0)
        return pt;
      const { tags: At } = this;
      for (let Ft = At.length - 1; Ft >= 0; Ft--)
        if (pt = At[Ft].ns[P], pt !== void 0)
          return pt;
      return pt = this.ns[P], pt !== void 0 ? pt : (k = ($ = this.opt).resolvePrefix) === null || k === void 0 ? void 0 : k.call($, P);
    }
    /**
     * Parse a qname into its prefix and local name parts.
     *
     * @param name The name to parse
     *
     * @returns
     */
    qname(P) {
      const $ = P.indexOf(":");
      if ($ === -1)
        return { prefix: "", local: P };
      const k = P.slice($ + 1), pt = P.slice(0, $);
      return (pt === "" || k === "" || k.includes(":")) && this.fail(`malformed name: ${P}.`), { prefix: pt, local: k };
    }
    processAttribsNS() {
      var P;
      const { attribList: $ } = this, k = this.tag;
      {
        const { prefix: Ft, local: Xt } = this.qname(k.name);
        k.prefix = Ft, k.local = Xt;
        const He = k.uri = (P = this.resolve(Ft)) !== null && P !== void 0 ? P : "";
        Ft !== "" && (Ft === "xmlns" && this.fail('tags may not have "xmlns" as prefix.'), He === "" && (this.fail(`unbound namespace prefix: ${JSON.stringify(Ft)}.`), k.uri = Ft));
      }
      if ($.length === 0)
        return;
      const { attributes: pt } = k, At = /* @__PURE__ */ new Set();
      for (const Ft of $) {
        const { name: Xt, prefix: He, local: ih } = Ft;
        let Qe, _i;
        He === "" ? (Qe = Xt === "xmlns" ? p : "", _i = Xt) : (Qe = this.resolve(He), Qe === void 0 && (this.fail(`unbound namespace prefix: ${JSON.stringify(He)}.`), Qe = He), _i = `{${Qe}}${ih}`), At.has(_i) && this.fail(`duplicate attribute: ${_i}.`), At.add(_i), Ft.uri = Qe, pt[Xt] = Ft;
      }
      this.attribList = [];
    }
    processAttribsPlain() {
      const { attribList: P } = this, $ = this.tag.attributes;
      for (const { name: k, value: pt } of P)
        $[k] !== void 0 && this.fail(`duplicate attribute: ${k}.`), $[k] = pt;
      this.attribList = [];
    }
    /**
     * Handle a complete open tag. This parser code calls this once it has seen
     * the whole tag. This method checks for well-formeness and then emits
     * ``onopentag``.
     */
    openTag() {
      var P;
      this.processAttribs();
      const { tags: $ } = this, k = this.tag;
      k.isSelfClosing = !1, (P = this.openTagHandler) === null || P === void 0 || P.call(this, k), $.push(k), this.state = ft, this.name = "";
    }
    /**
     * Handle a complete self-closing tag. This parser code calls this once it has
     * seen the whole tag. This method checks for well-formeness and then emits
     * ``onopentag`` and ``onclosetag``.
     */
    openSelfClosingTag() {
      var P, $, k;
      this.processAttribs();
      const { tags: pt } = this, At = this.tag;
      At.isSelfClosing = !0, (P = this.openTagHandler) === null || P === void 0 || P.call(this, At), ($ = this.closeTagHandler) === null || $ === void 0 || $.call(this, At), (this.tag = (k = pt[pt.length - 1]) !== null && k !== void 0 ? k : null) === null && (this.closedRoot = !0), this.state = ft, this.name = "";
    }
    /**
     * Handle a complete close tag. This parser code calls this once it has seen
     * the whole tag. This method checks for well-formeness and then emits
     * ``onclosetag``.
     */
    closeTag() {
      const { tags: P, name: $ } = this;
      if (this.state = ft, this.name = "", $ === "") {
        this.fail("weird empty close tag."), this.text += "</>";
        return;
      }
      const k = this.closeTagHandler;
      let pt = P.length;
      for (; pt-- > 0; ) {
        const At = this.tag = P.pop();
        if (this.topNS = At.ns, k == null || k(At), At.name === $)
          break;
        this.fail("unexpected close tag.");
      }
      pt === 0 ? this.closedRoot = !0 : pt < 0 && (this.fail(`unmatched closing tag: ${$}.`), this.text += `</${$}>`);
    }
    /**
     * Resolves an entity. Makes any necessary well-formedness checks.
     *
     * @param entity The entity to resolve.
     *
     * @returns The parsed entity.
     */
    parseEntity(P) {
      if (P[0] !== "#") {
        const k = this.ENTITIES[P];
        return k !== void 0 ? k : (this.fail(this.isName(P) ? "undefined entity." : "disallowed character in entity name."), `&${P};`);
      }
      let $ = NaN;
      return P[1] === "x" && /^#x[0-9a-f]+$/i.test(P) ? $ = parseInt(P.slice(2), 16) : /^#[0-9]+$/.test(P) && ($ = parseInt(P.slice(1), 10)), this.isChar($) ? String.fromCodePoint($) : (this.fail("malformed character entity."), `&${P};`);
    }
  }
  return Fe.SaxesParser = di, Fe;
}
var vi = {}, Ks;
function Gh() {
  if (Ks) return vi;
  Ks = 1, Object.defineProperty(vi, "__esModule", { value: !0 }), vi.ParseError = void 0;
  let e = class extends Error {
    constructor(i, r) {
      const n = i.saxParser;
      super(i.trackPosition ? `Line ${n.line} column ${n.column + 1}: ${r}` : r);
    }
  };
  return vi.ParseError = e, vi;
}
var Ge = {}, Ei = {}, Js;
function ao() {
  if (Js) return Ei;
  Js = 1, Object.defineProperty(Ei, "__esModule", { value: !0 }), Ei.BlankNode = void 0;
  let e = class {
    constructor(i) {
      this.termType = "BlankNode", this.value = i;
    }
    equals(i) {
      return !!i && i.termType === "BlankNode" && i.value === this.value;
    }
  };
  return Ei.BlankNode = e, Ei;
}
var xi = {}, Si = {}, Ys;
function oo() {
  if (Ys) return Si;
  Ys = 1, Object.defineProperty(Si, "__esModule", { value: !0 }), Si.DefaultGraph = void 0;
  let e = class {
    constructor() {
      this.termType = "DefaultGraph", this.value = "";
    }
    equals(i) {
      return !!i && i.termType === "DefaultGraph";
    }
  };
  return Si.DefaultGraph = e, e.INSTANCE = new e(), Si;
}
var Mi = {}, Pi = {}, Zs;
function zn() {
  if (Zs) return Pi;
  Zs = 1, Object.defineProperty(Pi, "__esModule", { value: !0 }), Pi.NamedNode = void 0;
  let e = class {
    constructor(i) {
      this.termType = "NamedNode", this.value = i;
    }
    equals(i) {
      return !!i && i.termType === "NamedNode" && i.value === this.value;
    }
  };
  return Pi.NamedNode = e, Pi;
}
var ta;
function ho() {
  if (ta) return Mi;
  ta = 1, Object.defineProperty(Mi, "__esModule", { value: !0 }), Mi.Literal = void 0;
  const e = zn();
  let t = class Rn {
    constructor(r, n) {
      this.termType = "Literal", this.value = r, typeof n == "string" ? (this.language = n, this.datatype = Rn.RDF_LANGUAGE_STRING) : n ? (this.language = "", this.datatype = n) : (this.language = "", this.datatype = Rn.XSD_STRING);
    }
    equals(r) {
      return !!r && r.termType === "Literal" && r.value === this.value && r.language === this.language && this.datatype.equals(r.datatype);
    }
  };
  return Mi.Literal = t, t.RDF_LANGUAGE_STRING = new e.NamedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#langString"), t.XSD_STRING = new e.NamedNode("http://www.w3.org/2001/XMLSchema#string"), Mi;
}
var Ai = {}, ea;
function lo() {
  if (ea) return Ai;
  ea = 1, Object.defineProperty(Ai, "__esModule", { value: !0 }), Ai.Quad = void 0;
  let e = class {
    constructor(i, r, n, s) {
      this.termType = "Quad", this.value = "", this.subject = i, this.predicate = r, this.object = n, this.graph = s;
    }
    equals(i) {
      return !!i && (i.termType === "Quad" || !i.termType) && this.subject.equals(i.subject) && this.predicate.equals(i.predicate) && this.object.equals(i.object) && this.graph.equals(i.graph);
    }
  };
  return Ai.Quad = e, Ai;
}
var Ni = {}, ia;
function uo() {
  if (ia) return Ni;
  ia = 1, Object.defineProperty(Ni, "__esModule", { value: !0 }), Ni.Variable = void 0;
  let e = class {
    constructor(i) {
      this.termType = "Variable", this.value = i;
    }
    equals(i) {
      return !!i && i.termType === "Variable" && i.value === this.value;
    }
  };
  return Ni.Variable = e, Ni;
}
var ra;
function Dh() {
  if (ra) return xi;
  ra = 1, Object.defineProperty(xi, "__esModule", { value: !0 }), xi.DataFactory = void 0;
  const e = ao(), t = oo(), i = ho(), r = zn(), n = lo(), s = uo();
  let o = 0, a = class {
    constructor(h) {
      this.blankNodeCounter = 0, h = h || {}, this.blankNodePrefix = h.blankNodePrefix || `df_${o++}_`;
    }
    /**
     * @param value The IRI for the named node.
     * @return A new instance of NamedNode.
     * @see NamedNode
     */
    namedNode(h) {
      return new r.NamedNode(h);
    }
    /**
     * @param value The optional blank node identifier.
     * @return A new instance of BlankNode.
     *         If the `value` parameter is undefined a new identifier
     *         for the blank node is generated for each call.
     * @see BlankNode
     */
    blankNode(h) {
      return new e.BlankNode(h || `${this.blankNodePrefix}${this.blankNodeCounter++}`);
    }
    /**
     * @param value              The literal value.
     * @param languageOrDatatype The optional language or datatype.
     *                           If `languageOrDatatype` is a NamedNode,
     *                           then it is used for the value of `NamedNode.datatype`.
     *                           Otherwise `languageOrDatatype` is used for the value
     *                           of `NamedNode.language`.
     * @return A new instance of Literal.
     * @see Literal
     */
    literal(h, d) {
      return new i.Literal(h, d);
    }
    /**
     * This method is optional.
     * @param value The variable name
     * @return A new instance of Variable.
     * @see Variable
     */
    variable(h) {
      return new s.Variable(h);
    }
    /**
     * @return An instance of DefaultGraph.
     */
    defaultGraph() {
      return t.DefaultGraph.INSTANCE;
    }
    /**
     * @param subject   The quad subject term.
     * @param predicate The quad predicate term.
     * @param object    The quad object term.
     * @param graph     The quad graph term.
     * @return A new instance of Quad.
     * @see Quad
     */
    quad(h, d, u, _) {
      return new n.Quad(h, d, u, _ || this.defaultGraph());
    }
    /**
     * Create a deep copy of the given term using this data factory.
     * @param original An RDF term.
     * @return A deep copy of the given term.
     */
    fromTerm(h) {
      switch (h.termType) {
        case "NamedNode":
          return this.namedNode(h.value);
        case "BlankNode":
          return this.blankNode(h.value);
        case "Literal":
          return h.language ? this.literal(h.value, h.language) : h.datatype.equals(i.Literal.XSD_STRING) ? this.literal(h.value) : this.literal(h.value, this.fromTerm(h.datatype));
        case "Variable":
          return this.variable(h.value);
        case "DefaultGraph":
          return this.defaultGraph();
        case "Quad":
          return this.quad(this.fromTerm(h.subject), this.fromTerm(h.predicate), this.fromTerm(h.object), this.fromTerm(h.graph));
      }
    }
    /**
     * Create a deep copy of the given quad using this data factory.
     * @param original An RDF quad.
     * @return A deep copy of the given quad.
     */
    fromQuad(h) {
      return this.fromTerm(h);
    }
    /**
     * Reset the internal blank node counter.
     */
    resetBlankNodeCounter() {
      this.blankNodeCounter = 0;
    }
  };
  return xi.DataFactory = a, xi;
}
var na;
function Oh() {
  return na || (na = 1, (function(e) {
    var t = Ge && Ge.__createBinding || (Object.create ? (function(r, n, s, o) {
      o === void 0 && (o = s);
      var a = Object.getOwnPropertyDescriptor(n, s);
      (!a || ("get" in a ? !n.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
        return n[s];
      } }), Object.defineProperty(r, o, a);
    }) : (function(r, n, s, o) {
      o === void 0 && (o = s), r[o] = n[s];
    })), i = Ge && Ge.__exportStar || function(r, n) {
      for (var s in r) s !== "default" && !Object.prototype.hasOwnProperty.call(n, s) && t(n, r, s);
    };
    Object.defineProperty(e, "__esModule", { value: !0 }), i(ao(), e), i(Dh(), e), i(oo(), e), i(ho(), e), i(zn(), e), i(lo(), e), i(uo(), e);
  })(Ge)), Ge;
}
var De = {}, mn = {}, sa;
function Lh() {
  return sa || (sa = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.validateIri = e.IriValidationStrategy = void 0;
    function t() {
      const a = "[!$&'()*+,;=]", l = "%[a-fA-F0-9]{2}", h = "([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])", d = `${h}\\.${h}\\.${h}\\.${h}`, u = "[a-fA-F0-9]{1,4}", _ = `(${u}:${u}|${d})`, m = `((${u}:){6}${_}|::(${u}:){5}${_}|(${u})?::(${u}:){4}${_}|((${u}:){0,1}${u})?::(${u}:){3}${_}|((${u}:){0,2}${u})?::(${u}:){2}${_}|((${u}:){0,3}${u})?::${u}:${_}|((${u}:){0,4}${u})?::${_}|((${u}:){0,5}${u})?::${u}|((${u}:){0,6}${u})?::)`, p = `v[a-fA-F0-9]+\\.(${a}|${a}|":)+`, w = `\\[(${m}|${p})\\]`, b = "[0-9]*", g = "[a-zA-Z][a-zA-Z0-9+\\-.]*", v = "[-󰀀-󿿽􀀀-􏿽]", D = "[a-zA-Z0-9\\-._~ -퟿豈-﷏ﷰ-￯𐀀-🿽𠀀-𯿽𰀀-𿿽񀀀-񏿽񐀀-񟿽񠀀-񯿽񰀀-񿿽򀀀-򏿽򐀀-򟿽򠀀-򯿽򰀀-򿿽󀀀-󏿽󐀀-󟿽󡀀-󯿽]", j = `(${D}|${l}|${a}|[:@])*`, B = `(${j}|[\\/?])*`, tt = `(${j}|${v}|[\\/?])*`, F = `(${j})+`, O = `(${j})*`, J = "", L = `${F}(\\/${O})*`, at = `\\/(${F}(\\/${O})*)?`, dt = `(\\/${O})*`, ft = `(${D}|${l}|${a})*`, Et = `(${w}|${d}|${ft})`, R = `(\\/\\/${`(${`(${D}|${l}|${a}|:)*`}@)?${Et}(:${b})?`}${dt}|${at}|${L}|${J})`, W = `^${g}:${R}(\\?${tt})?(#${B})?$`;
      return new RegExp(W, "u");
    }
    const i = t(), r = /^[A-Za-z][\d+-.A-Za-z]*:[^\u0000-\u0020"<>\\^`{|}]*$/u;
    var n;
    (function(o) {
      o.Strict = "strict", o.Pragmatic = "pragmatic", o.None = "none";
    })(n = e.IriValidationStrategy || (e.IriValidationStrategy = {}));
    function s(o, a = n.Strict) {
      switch (a) {
        case n.Strict:
          return i.test(o) ? void 0 : new Error(`Invalid IRI according to RFC 3987: '${o}'`);
        case n.Pragmatic:
          return r.test(o) ? void 0 : new Error(`Invalid IRI according to RDF Turtle: '${o}'`);
        case n.None:
          return;
        default:
          return new Error(`Not supported validation strategy "${a}"`);
      }
    }
    e.validateIri = s;
  })(mn)), mn;
}
var aa;
function jh() {
  return aa || (aa = 1, (function(e) {
    var t = De && De.__createBinding || (Object.create ? (function(r, n, s, o) {
      o === void 0 && (o = s);
      var a = Object.getOwnPropertyDescriptor(n, s);
      (!a || ("get" in a ? !n.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
        return n[s];
      } }), Object.defineProperty(r, o, a);
    }) : (function(r, n, s, o) {
      o === void 0 && (o = s), r[o] = n[s];
    })), i = De && De.__exportStar || function(r, n) {
      for (var s in r) s !== "default" && !Object.prototype.hasOwnProperty.call(n, s) && t(n, r, s);
    };
    Object.defineProperty(e, "__esModule", { value: !0 }), i(Lh(), e);
  })(De)), De;
}
var oa;
function $h() {
  if (oa) return Ce;
  oa = 1, Object.defineProperty(Ce, "__esModule", { value: !0 }), Ce.ParseType = Ce.RdfXmlParser = void 0;
  const e = Rh(), t = Fh(), i = io(), r = /* @__PURE__ */ Gh(), n = Oh(), s = jh();
  let o = class Dt extends i.Transform {
    constructor(h) {
      super({ readableObjectMode: !0 }), this.activeTagStack = [], this.nodeIds = {}, h && (Object.assign(this, h), this.options = h), this.dataFactory || (this.dataFactory = new n.DataFactory()), this.baseIRI || (this.baseIRI = ""), this.defaultGraph || (this.defaultGraph = this.dataFactory.defaultGraph()), this.validateUri !== !1 && (this.validateUri = !0), this.iriValidationStrategy || (this.iriValidationStrategy = this.validateUri ? s.IriValidationStrategy.Pragmatic : s.IriValidationStrategy.None), this.saxParser = new t.SaxesParser({ xmlns: !0, position: this.trackPosition }), this.attachSaxListeners();
    }
    /**
     * Parses the given text stream into a quad stream.
     * @param {NodeJS.EventEmitter} stream A text stream.
     * @return {RDF.Stream} A quad stream.
     */
    import(h) {
      const d = new i.PassThrough({ readableObjectMode: !0 });
      h.on("error", (_) => u.emit("error", _)), h.on("data", (_) => d.push(_)), h.on("end", () => d.push(null));
      const u = d.pipe(new Dt(this.options));
      return u;
    }
    _transform(h, d, u) {
      try {
        this.saxParser.write(h);
      } catch (_) {
        return u(_);
      }
      u();
    }
    /**
     * Create a new parse error instance.
     * @param {string} message An error message.
     * @return {Error} An error instance.
     */
    newParseError(h) {
      return new r.ParseError(this, h);
    }
    /**
     * Convert the given value to a IRI by taking into account the baseIRI.
     *
     * This will follow the RDF/XML spec for converting values with baseIRIs to a IRI.
     *
     * @param {string} value The value to convert to an IRI.
     * @param {IActiveTag} activeTag The active tag.
     * @return {NamedNode} an IRI.
     */
    valueToUri(h, d) {
      return this.uriToNamedNode((0, e.resolve)(h, d.baseIRI));
    }
    /**
     * Convert the given value URI string to a named node.
     *
     * This throw an error if the URI is invalid.
     *
     * @param {string} uri A URI string.
     * @return {NamedNode} a named node.
     */
    uriToNamedNode(h) {
      const d = (0, s.validateIri)(h, this.iriValidationStrategy);
      if (d instanceof Error)
        throw this.newParseError(d.message);
      return this.dataFactory.namedNode(h);
    }
    /**
     * Validate the given value as an NCName: https://www.w3.org/TR/xml-names/#NT-NCName
     * If it is invalid, an error will thrown emitted.
     * @param {string} value A value.
     */
    validateNcname(h) {
      if (!Dt.NCNAME_MATCHER.test(h))
        throw this.newParseError(`Not a valid NCName: ${h}`);
    }
    attachSaxListeners() {
      this.saxParser.on("error", (h) => this.emit("error", h)), this.saxParser.on("opentag", this.onTag.bind(this)), this.saxParser.on("text", this.onText.bind(this)), this.saxParser.on("cdata", this.onText.bind(this)), this.saxParser.on("closetag", this.onCloseTag.bind(this)), this.saxParser.on("doctype", this.onDoctype.bind(this));
    }
    /**
     * Handle the given tag.
     * @param {SaxesTagNS} tag A SAX tag.
     */
    onTag(h) {
      const d = this.activeTagStack.length ? this.activeTagStack[this.activeTagStack.length - 1] : null;
      let u = a.RESOURCE;
      if (d && (d.hadChildren = !0, u = d.childrenParseType), d && d.childrenStringTags) {
        const m = h.name;
        let p = "";
        for (const E in h.attributes)
          p += ` ${E}="${h.attributes[E].value}"`;
        const b = `<${`${m}${p}`}>`;
        d.childrenStringTags.push(b);
        const g = { childrenStringTags: d.childrenStringTags };
        g.childrenStringEmitClosingTag = `</${m}>`, this.activeTagStack.push(g);
        return;
      }
      const _ = {};
      d ? (_.language = d.language, _.baseIRI = d.baseIRI) : _.baseIRI = this.baseIRI, this.activeTagStack.push(_), u === a.RESOURCE ? this.onTagResource(h, _, d, !d) : this.onTagProperty(h, _, d);
    }
    /**
     * Handle the given node element in resource-mode.
     * @param {SaxesTagNS} tag A SAX tag.
     * @param {IActiveTag} activeTag The currently active tag.
     * @param {IActiveTag} parentTag The parent tag or null.
     * @param {boolean} rootTag If we are currently processing the root tag.
     */
    onTagResource(h, d, u, _) {
      d.childrenParseType = a.PROPERTY;
      let m = !0;
      if (h.uri === Dt.RDF) {
        if (!_ && Dt.FORBIDDEN_NODE_ELEMENTS.indexOf(h.local) >= 0)
          throw this.newParseError(`Illegal node element name: ${h.local}`);
        switch (h.local) {
          case "RDF":
            d.childrenParseType = a.RESOURCE;
          case "Description":
            m = !1;
        }
      }
      const p = [], w = [];
      let b = null, g = !1, E = !1, v = null;
      for (const N in h.attributes) {
        const M = h.attributes[N];
        if (u && M.uri === Dt.RDF)
          switch (M.local) {
            case "about":
              if (b)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${M.value} and ${b} where found.`);
              b = M.value;
              continue;
            case "ID":
              if (b)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${M.value} and ${b} where found.`);
              this.validateNcname(M.value), b = "#" + M.value, g = !0;
              continue;
            case "nodeID":
              if (b)
                throw this.newParseError(`Only one of rdf:about, rdf:nodeID and rdf:ID can be present, while ${M.value} and ${b} where found.`);
              this.validateNcname(M.value), b = M.value, E = !0;
              continue;
            case "bagID":
              throw this.newParseError("rdf:bagID is not supported.");
            case "type":
              v = M.value;
              continue;
            case "aboutEach":
              throw this.newParseError("rdf:aboutEach is not supported.");
            case "aboutEachPrefix":
              throw this.newParseError("rdf:aboutEachPrefix is not supported.");
            case "li":
              throw this.newParseError("rdf:li on node elements are not supported.");
          }
        else if (M.uri === Dt.XML) {
          if (M.local === "lang") {
            d.language = M.value === "" ? null : M.value.toLowerCase();
            continue;
          } else if (M.local === "base") {
            d.baseIRI = (0, e.resolve)(M.value, d.baseIRI);
            continue;
          }
        }
        M.prefix !== "xml" && M.prefix !== "xmlns" && (M.prefix !== "" || M.local !== "xmlns") && M.uri && (p.push(this.uriToNamedNode(M.uri + M.local)), w.push(M.value));
      }
      if (b !== null && (d.subject = E ? this.dataFactory.blankNode(b) : this.valueToUri(b, d), g && this.claimNodeId(d.subject)), d.subject || (d.subject = this.dataFactory.blankNode()), m) {
        const N = this.uriToNamedNode(h.uri + h.local);
        this.emitTriple(d.subject, this.dataFactory.namedNode(Dt.RDF + "type"), N, u ? u.reifiedStatementId : null);
      }
      if (u) {
        if (u.predicate)
          if (u.childrenCollectionSubject) {
            const N = this.dataFactory.blankNode();
            this.emitTriple(u.childrenCollectionSubject, u.childrenCollectionPredicate, N, u.reifiedStatementId), this.emitTriple(N, this.dataFactory.namedNode(Dt.RDF + "first"), d.subject, d.reifiedStatementId), u.childrenCollectionSubject = N, u.childrenCollectionPredicate = this.dataFactory.namedNode(Dt.RDF + "rest");
          } else {
            this.emitTriple(u.subject, u.predicate, d.subject, u.reifiedStatementId);
            for (let N = 0; N < u.predicateSubPredicates.length; N++)
              this.emitTriple(d.subject, u.predicateSubPredicates[N], u.predicateSubObjects[N], null);
            u.predicateSubPredicates = [], u.predicateSubObjects = [], u.predicateEmitted = !0;
          }
        for (let N = 0; N < p.length; N++) {
          const M = this.dataFactory.literal(w[N], d.datatype || d.language);
          this.emitTriple(d.subject, p[N], M, u.reifiedStatementId);
        }
        v && this.emitTriple(d.subject, this.dataFactory.namedNode(Dt.RDF + "type"), this.uriToNamedNode(v), null);
      }
    }
    /**
     * Handle the given property element in property-mode.
     * @param {SaxesTagNS} tag A SAX tag.
     * @param {IActiveTag} activeTag The currently active tag.
     * @param {IActiveTag} parentTag The parent tag or null.
     */
    onTagProperty(h, d, u) {
      if (d.childrenParseType = a.RESOURCE, d.subject = u.subject, h.uri === Dt.RDF && h.local === "li" ? (u.listItemCounter || (u.listItemCounter = 1), d.predicate = this.uriToNamedNode(h.uri + "_" + u.listItemCounter++)) : d.predicate = this.uriToNamedNode(h.uri + h.local), h.uri === Dt.RDF && Dt.FORBIDDEN_PROPERTY_ELEMENTS.indexOf(h.local) >= 0)
        throw this.newParseError(`Illegal property element name: ${h.local}`);
      d.predicateSubPredicates = [], d.predicateSubObjects = [];
      let _ = !1, m = !1, p = null, w = !0;
      const b = [], g = [];
      for (const E in h.attributes) {
        const v = h.attributes[E];
        if (v.uri === Dt.RDF)
          switch (v.local) {
            case "resource":
              if (p)
                throw this.newParseError(`Found both rdf:resource (${v.value}) and rdf:nodeID (${p}).`);
              if (_)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:resource (${v.value})`);
              d.hadChildren = !0, p = v.value, w = !1;
              continue;
            case "datatype":
              if (m)
                throw this.newParseError(`Found both non-rdf:* property attributes and rdf:datatype (${v.value}).`);
              if (_)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:datatype (${v.value})`);
              d.datatype = this.valueToUri(v.value, d);
              continue;
            case "nodeID":
              if (m)
                throw this.newParseError(`Found both non-rdf:* property attributes and rdf:nodeID (${v.value}).`);
              if (d.hadChildren)
                throw this.newParseError(`Found both rdf:resource and rdf:nodeID (${v.value}).`);
              if (_)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:nodeID (${v.value})`);
              this.validateNcname(v.value), d.hadChildren = !0, p = v.value, w = !0;
              continue;
            case "bagID":
              throw this.newParseError("rdf:bagID is not supported.");
            case "parseType":
              if (m)
                throw this.newParseError("rdf:parseType is not allowed when non-rdf:* property attributes are present");
              if (d.datatype)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:datatype (${d.datatype.value})`);
              if (p)
                throw this.newParseError(`rdf:parseType is not allowed on property elements with rdf:nodeID or rdf:resource (${p})`);
              if (v.value === "Resource") {
                _ = !0, d.childrenParseType = a.PROPERTY;
                const N = this.dataFactory.blankNode();
                this.emitTriple(d.subject, d.predicate, N, d.reifiedStatementId), d.subject = N, d.predicate = null;
              } else v.value === "Collection" ? (_ = !0, d.hadChildren = !0, d.childrenCollectionSubject = d.subject, d.childrenCollectionPredicate = d.predicate, w = !1) : v.value === "Literal" && (_ = !0, d.childrenTagsToString = !0, d.childrenStringTags = []);
              continue;
            case "ID":
              this.validateNcname(v.value), d.reifiedStatementId = this.valueToUri("#" + v.value, d), this.claimNodeId(d.reifiedStatementId);
              continue;
          }
        else if (v.uri === Dt.XML && v.local === "lang") {
          d.language = v.value === "" ? null : v.value.toLowerCase();
          continue;
        }
        if (v.prefix !== "xml" && v.prefix !== "xmlns" && (v.prefix !== "" || v.local !== "xmlns") && v.uri) {
          if (_ || d.datatype)
            throw this.newParseError(`Found illegal rdf:* properties on property element with attribute: ${v.value}`);
          d.hadChildren = !0, m = !0, b.push(this.uriToNamedNode(v.uri + v.local)), g.push(this.dataFactory.literal(v.value, d.datatype || d.language));
        }
      }
      if (p !== null) {
        const E = d.subject;
        d.subject = w ? this.dataFactory.blankNode(p) : this.valueToUri(p, d), this.emitTriple(E, d.predicate, d.subject, d.reifiedStatementId);
        for (let v = 0; v < b.length; v++)
          this.emitTriple(d.subject, b[v], g[v], null);
        d.predicateEmitted = !0;
      } else w && (d.predicateSubPredicates = b, d.predicateSubObjects = g, d.predicateEmitted = !1);
    }
    /**
     * Emit the given triple to the stream.
     * @param {Term} subject A subject term.
     * @param {Term} predicate A predicate term.
     * @param {Term} object An object term.
     * @param {Term} statementId An optional resource that identifies the triple.
     *                           If truthy, then the given triple will also be emitted reified.
     */
    emitTriple(h, d, u, _) {
      this.push(this.dataFactory.quad(h, d, u, this.defaultGraph)), _ && (this.push(this.dataFactory.quad(_, this.dataFactory.namedNode(Dt.RDF + "type"), this.dataFactory.namedNode(Dt.RDF + "Statement"), this.defaultGraph)), this.push(this.dataFactory.quad(_, this.dataFactory.namedNode(Dt.RDF + "subject"), h, this.defaultGraph)), this.push(this.dataFactory.quad(_, this.dataFactory.namedNode(Dt.RDF + "predicate"), d, this.defaultGraph)), this.push(this.dataFactory.quad(_, this.dataFactory.namedNode(Dt.RDF + "object"), u, this.defaultGraph)));
    }
    /**
     * Register the given term as a node ID.
     * If one was already registered, this will emit an error.
     *
     * This is used to check duplicate occurrences of rdf:ID in scope of the baseIRI.
     * @param {Term} term An RDF term.
     */
    claimNodeId(h) {
      if (!this.allowDuplicateRdfIds) {
        if (this.nodeIds[h.value])
          throw this.newParseError(`Found multiple occurrences of rdf:ID='${h.value}'.`);
        this.nodeIds[h.value] = !0;
      }
    }
    /**
     * Handle the given text string.
     * @param {string} text A parsed text string.
     */
    onText(h) {
      const d = this.activeTagStack.length ? this.activeTagStack[this.activeTagStack.length - 1] : null;
      d && (d.childrenStringTags ? d.childrenStringTags.push(h) : d.predicate && (d.text = h));
    }
    /**
     * Handle the closing of the last tag.
     */
    onCloseTag() {
      const h = this.activeTagStack.pop();
      if (h.childrenStringEmitClosingTag && h.childrenStringTags.push(h.childrenStringEmitClosingTag), h.childrenTagsToString && (h.datatype = this.dataFactory.namedNode(Dt.RDF + "XMLLiteral"), h.text = h.childrenStringTags.join(""), h.hadChildren = !1), h.childrenCollectionSubject)
        this.emitTriple(h.childrenCollectionSubject, h.childrenCollectionPredicate, this.dataFactory.namedNode(Dt.RDF + "nil"), h.reifiedStatementId);
      else if (h.predicate) {
        if (!h.hadChildren && h.childrenParseType !== a.PROPERTY)
          this.emitTriple(h.subject, h.predicate, this.dataFactory.literal(h.text || "", h.datatype || h.language), h.reifiedStatementId);
        else if (!h.predicateEmitted) {
          const d = this.dataFactory.blankNode();
          this.emitTriple(h.subject, h.predicate, d, h.reifiedStatementId);
          for (let u = 0; u < h.predicateSubPredicates.length; u++)
            this.emitTriple(d, h.predicateSubPredicates[u], h.predicateSubObjects[u], null);
        }
      }
    }
    /**
     * Fetch local DOCTYPE ENTITY's and make the parser recognise them.
     * @param {string} doctype The read doctype.
     */
    onDoctype(h) {
      h.replace(/<!ENTITY\s+([^\s]+)\s+["']([^"']+)["']\s*>/g, (d, u, _) => (this.saxParser.ENTITIES[u] = _, ""));
    }
  };
  Ce.RdfXmlParser = o, o.MIME_TYPE = "application/rdf+xml", o.RDF = "http://www.w3.org/1999/02/22-rdf-syntax-ns#", o.XML = "http://www.w3.org/XML/1998/namespace", o.FORBIDDEN_NODE_ELEMENTS = [
    "RDF",
    "ID",
    "about",
    "bagID",
    "parseType",
    "resource",
    "nodeID",
    "li",
    "aboutEach",
    "aboutEachPrefix"
  ], o.FORBIDDEN_PROPERTY_ELEMENTS = [
    "Description",
    "RDF",
    "ID",
    "about",
    "bagID",
    "parseType",
    "resource",
    "nodeID",
    "aboutEach",
    "aboutEachPrefix"
  ], o.NCNAME_MATCHER = /^([A-Za-z\xC0-\xD6\xD8-\xF6\u{F8}-\u{2FF}\u{370}-\u{37D}\u{37F}-\u{1FFF}\u{200C}-\u{200D}\u{2070}-\u{218F}\u{2C00}-\u{2FEF}\u{3001}-\u{D7FF}\u{F900}-\u{FDCF}\u{FDF0}-\u{FFFD}\u{10000}-\u{EFFFF}_])([A-Za-z\xC0-\xD6\xD8-\xF6\u{F8}-\u{2FF}\u{370}-\u{37D}\u{37F}-\u{1FFF}\u{200C}-\u{200D}\u{2070}-\u{218F}\u{2C00}-\u{2FEF}\u{3001}-\u{D7FF}\u{F900}-\u{FDCF}\u{FDF0}-\u{FFFD}\u{10000}-\u{EFFFF}_\-.0-9#xB7\u{0300}-\u{036F}\u{203F}-\u{2040}])*$/u;
  var a;
  return (function(l) {
    l[l.RESOURCE = 0] = "RESOURCE", l[l.PROPERTY = 1] = "PROPERTY";
  })(a || (Ce.ParseType = a = {})), Ce;
}
var ha;
function Bh() {
  return ha || (ha = 1, (function(e) {
    var t = Ie && Ie.__createBinding || (Object.create ? (function(r, n, s, o) {
      o === void 0 && (o = s);
      var a = Object.getOwnPropertyDescriptor(n, s);
      (!a || ("get" in a ? !n.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
        return n[s];
      } }), Object.defineProperty(r, o, a);
    }) : (function(r, n, s, o) {
      o === void 0 && (o = s), r[o] = n[s];
    })), i = Ie && Ie.__exportStar || function(r, n) {
      for (var s in r) s !== "default" && !Object.prototype.hasOwnProperty.call(n, s) && t(n, r, s);
    };
    Object.defineProperty(e, "__esModule", { value: !0 }), i(/* @__PURE__ */ $h(), e);
  })(Ie)), Ie;
}
var kh = /* @__PURE__ */ Bh();
function qh(e) {
  e("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), e("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), e("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
  for (var t = 1; t <= 60; ++t)
    e("EPSG:" + (32600 + t), "+proj=utm +zone=" + t + " +datum=WGS84 +units=m"), e("EPSG:" + (32700 + t), "+proj=utm +zone=" + t + " +south +datum=WGS84 +units=m");
  e("EPSG:5041", "+title=WGS 84 / UPS North (E,N) +proj=stere +lat_0=90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"), e("EPSG:5042", "+title=WGS 84 / UPS South (E,N) +proj=stere +lat_0=-90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"), e.WGS84 = e["EPSG:4326"], e["EPSG:3785"] = e["EPSG:3857"], e.GOOGLE = e["EPSG:3857"], e["EPSG:900913"] = e["EPSG:3857"], e["EPSG:102113"] = e["EPSG:3857"];
}
var Be = 1, ke = 2, ii = 3, Uh = 4, In = 5, la = 6378137, Wh = 6356752314e-3, ua = 0.0066943799901413165, Oi = 484813681109536e-20, Z = Math.PI / 2, zh = 0.16666666666666666, Hh = 0.04722222222222222, Qh = 0.022156084656084655, lt = 1e-10, $t = 0.017453292519943295, ie = 57.29577951308232, It = Math.PI / 4, qi = Math.PI * 2, kt = 3.14159265359, ne = {};
ne.greenwich = 0;
ne.lisbon = -9.131906111111;
ne.paris = 2.337229166667;
ne.bogota = -74.080916666667;
ne.madrid = -3.687938888889;
ne.rome = 12.452333333333;
ne.bern = 7.439583333333;
ne.jakarta = 106.807719444444;
ne.ferro = -17.666666666667;
ne.brussels = 4.367975;
ne.stockholm = 18.058277777778;
ne.athens = 23.7163375;
ne.oslo = 10.722916666667;
const Vh = {
  mm: { to_meter: 1e-3 },
  cm: { to_meter: 0.01 },
  ft: { to_meter: 0.3048 },
  "us-ft": { to_meter: 1200 / 3937 },
  fath: { to_meter: 1.8288 },
  kmi: { to_meter: 1852 },
  "us-ch": { to_meter: 20.1168402336805 },
  "us-mi": { to_meter: 1609.34721869444 },
  km: { to_meter: 1e3 },
  "ind-ft": { to_meter: 0.30479841 },
  "ind-yd": { to_meter: 0.91439523 },
  mi: { to_meter: 1609.344 },
  yd: { to_meter: 0.9144 },
  ch: { to_meter: 20.1168 },
  link: { to_meter: 0.201168 },
  dm: { to_meter: 0.1 },
  in: { to_meter: 0.0254 },
  "ind-ch": { to_meter: 20.11669506 },
  "us-in": { to_meter: 0.025400050800101 },
  "us-yd": { to_meter: 0.914401828803658 }
};
var fa = /[\s_\-\/\(\)]/g;
function Pe(e, t) {
  if (e[t])
    return e[t];
  for (var i = Object.keys(e), r = t.toLowerCase().replace(fa, ""), n = -1, s, o; ++n < i.length; )
    if (s = i[n], o = s.toLowerCase().replace(fa, ""), o === r)
      return e[s];
}
function Cn(e) {
  var t = {}, i = e.split("+").map(function(a) {
    return a.trim();
  }).filter(function(a) {
    return a;
  }).reduce(function(a, l) {
    var h = l.split("=");
    return h.push(!0), a[h[0].toLowerCase()] = h[1], a;
  }, {}), r, n, s, o = {
    proj: "projName",
    datum: "datumCode",
    rf: function(a) {
      t.rf = parseFloat(a);
    },
    lat_0: function(a) {
      t.lat0 = a * $t;
    },
    lat_1: function(a) {
      t.lat1 = a * $t;
    },
    lat_2: function(a) {
      t.lat2 = a * $t;
    },
    lat_ts: function(a) {
      t.lat_ts = a * $t;
    },
    lon_0: function(a) {
      t.long0 = a * $t;
    },
    lon_1: function(a) {
      t.long1 = a * $t;
    },
    lon_2: function(a) {
      t.long2 = a * $t;
    },
    alpha: function(a) {
      t.alpha = parseFloat(a) * $t;
    },
    gamma: function(a) {
      t.rectified_grid_angle = parseFloat(a) * $t;
    },
    lonc: function(a) {
      t.longc = a * $t;
    },
    x_0: function(a) {
      t.x0 = parseFloat(a);
    },
    y_0: function(a) {
      t.y0 = parseFloat(a);
    },
    k_0: function(a) {
      t.k0 = parseFloat(a);
    },
    k: function(a) {
      t.k0 = parseFloat(a);
    },
    a: function(a) {
      t.a = parseFloat(a);
    },
    b: function(a) {
      t.b = parseFloat(a);
    },
    r: function(a) {
      t.a = t.b = parseFloat(a);
    },
    r_a: function() {
      t.R_A = !0;
    },
    zone: function(a) {
      t.zone = parseInt(a, 10);
    },
    south: function() {
      t.utmSouth = !0;
    },
    towgs84: function(a) {
      t.datum_params = a.split(",").map(function(l) {
        return parseFloat(l);
      });
    },
    to_meter: function(a) {
      t.to_meter = parseFloat(a);
    },
    units: function(a) {
      t.units = a;
      var l = Pe(Vh, a);
      l && (t.to_meter = l.to_meter);
    },
    from_greenwich: function(a) {
      t.from_greenwich = a * $t;
    },
    pm: function(a) {
      var l = Pe(ne, a);
      t.from_greenwich = (l || parseFloat(a)) * $t;
    },
    nadgrids: function(a) {
      a === "@null" ? t.datumCode = "none" : t.nadgrids = a;
    },
    axis: function(a) {
      var l = "ewnsud";
      a.length === 3 && l.indexOf(a.substr(0, 1)) !== -1 && l.indexOf(a.substr(1, 1)) !== -1 && l.indexOf(a.substr(2, 1)) !== -1 && (t.axis = a);
    },
    approx: function() {
      t.approx = !0;
    },
    over: function() {
      t.over = !0;
    }
  };
  for (r in i)
    n = i[r], r in o ? (s = o[r], typeof s == "function" ? s(n) : t[s] = n) : t[r] = n;
  return typeof t.datumCode == "string" && t.datumCode !== "WGS84" && (t.datumCode = t.datumCode.toLowerCase()), t.projStr = e, t;
}
class fo {
  static getId(t) {
    const i = t.find((r) => Array.isArray(r) && r[0] === "ID");
    return i && i.length >= 3 ? {
      authority: i[1],
      code: parseInt(i[2], 10)
    } : null;
  }
  static convertUnit(t, i = "unit") {
    if (!t || t.length < 3)
      return { type: i, name: "unknown", conversion_factor: null };
    const r = t[1], n = parseFloat(t[2]) || null, s = t.find((a) => Array.isArray(a) && a[0] === "ID"), o = s ? {
      authority: s[1],
      code: parseInt(s[2], 10)
    } : null;
    return {
      type: i,
      name: r,
      conversion_factor: n,
      id: o
    };
  }
  static convertAxis(t) {
    const i = t[1] || "Unknown";
    let r;
    const n = i.match(/^\((.)\)$/);
    if (n) {
      const h = n[1].toUpperCase();
      if (h === "E") r = "east";
      else if (h === "N") r = "north";
      else if (h === "U") r = "up";
      else if (t[2]) r = t[2];
      else throw new Error(`Unknown axis abbreviation: ${h}`);
    } else
      r = t[2] || "unknown";
    const s = t.find((h) => Array.isArray(h) && h[0] === "ORDER"), o = s ? parseInt(s[1], 10) : null, a = t.find(
      (h) => Array.isArray(h) && (h[0] === "LENGTHUNIT" || h[0] === "ANGLEUNIT" || h[0] === "SCALEUNIT")
    ), l = this.convertUnit(a);
    return {
      name: i,
      direction: r,
      // Use the valid PROJJSON direction value
      unit: l,
      order: o
    };
  }
  static extractAxes(t) {
    return t.filter((i) => Array.isArray(i) && i[0] === "AXIS").map((i) => this.convertAxis(i)).sort((i, r) => (i.order || 0) - (r.order || 0));
  }
  static convert(t, i = {}) {
    switch (t[0]) {
      case "PROJCRS":
        i.type = "ProjectedCRS", i.name = t[1], i.base_crs = t.find((_) => Array.isArray(_) && _[0] === "BASEGEOGCRS") ? this.convert(t.find((_) => Array.isArray(_) && _[0] === "BASEGEOGCRS")) : null, i.conversion = t.find((_) => Array.isArray(_) && _[0] === "CONVERSION") ? this.convert(t.find((_) => Array.isArray(_) && _[0] === "CONVERSION")) : null;
        const r = t.find((_) => Array.isArray(_) && _[0] === "CS");
        r && (i.coordinate_system = {
          type: r[1],
          axis: this.extractAxes(t)
        });
        const n = t.find((_) => Array.isArray(_) && _[0] === "LENGTHUNIT");
        if (n) {
          const _ = this.convertUnit(n);
          i.coordinate_system.unit = _;
        }
        i.id = this.getId(t);
        break;
      case "BASEGEOGCRS":
      case "GEOGCRS":
      case "GEODCRS":
        i.type = t[0] === "GEODCRS" ? "GeodeticCRS" : "GeographicCRS", i.name = t[1];
        const s = t.find(
          (_) => Array.isArray(_) && (_[0] === "DATUM" || _[0] === "ENSEMBLE")
        );
        if (s) {
          const _ = this.convert(s);
          s[0] === "ENSEMBLE" ? i.datum_ensemble = _ : i.datum = _;
          const m = t.find((p) => Array.isArray(p) && p[0] === "PRIMEM");
          m && m[1] !== "Greenwich" && (_.prime_meridian = {
            name: m[1],
            longitude: parseFloat(m[2])
          });
        }
        i.coordinate_system = {
          type: "ellipsoidal",
          axis: this.extractAxes(t)
        }, i.id = this.getId(t);
        break;
      case "DATUM":
        i.type = "GeodeticReferenceFrame", i.name = t[1], i.ellipsoid = t.find((_) => Array.isArray(_) && _[0] === "ELLIPSOID") ? this.convert(t.find((_) => Array.isArray(_) && _[0] === "ELLIPSOID")) : null;
        break;
      case "ENSEMBLE":
        i.type = "DatumEnsemble", i.name = t[1], i.members = t.filter((_) => Array.isArray(_) && _[0] === "MEMBER").map((_) => ({
          type: "DatumEnsembleMember",
          name: _[1],
          id: this.getId(_)
          // Extract ID as { authority, code }
        }));
        const o = t.find((_) => Array.isArray(_) && _[0] === "ENSEMBLEACCURACY");
        o && (i.accuracy = parseFloat(o[1]));
        const a = t.find((_) => Array.isArray(_) && _[0] === "ELLIPSOID");
        a && (i.ellipsoid = this.convert(a)), i.id = this.getId(t);
        break;
      case "ELLIPSOID":
        i.type = "Ellipsoid", i.name = t[1], i.semi_major_axis = parseFloat(t[2]), i.inverse_flattening = parseFloat(t[3]), t.find((_) => Array.isArray(_) && _[0] === "LENGTHUNIT") && this.convert(t.find((_) => Array.isArray(_) && _[0] === "LENGTHUNIT"), i);
        break;
      case "CONVERSION":
        i.type = "Conversion", i.name = t[1], i.method = t.find((_) => Array.isArray(_) && _[0] === "METHOD") ? this.convert(t.find((_) => Array.isArray(_) && _[0] === "METHOD")) : null, i.parameters = t.filter((_) => Array.isArray(_) && _[0] === "PARAMETER").map((_) => this.convert(_));
        break;
      case "METHOD":
        i.type = "Method", i.name = t[1], i.id = this.getId(t);
        break;
      case "PARAMETER":
        i.type = "Parameter", i.name = t[1], i.value = parseFloat(t[2]), i.unit = this.convertUnit(
          t.find(
            (_) => Array.isArray(_) && (_[0] === "LENGTHUNIT" || _[0] === "ANGLEUNIT" || _[0] === "SCALEUNIT")
          )
        ), i.id = this.getId(t);
        break;
      case "BOUNDCRS":
        i.type = "BoundCRS";
        const l = t.find((_) => Array.isArray(_) && _[0] === "SOURCECRS");
        if (l) {
          const _ = l.find((m) => Array.isArray(m));
          i.source_crs = _ ? this.convert(_) : null;
        }
        const h = t.find((_) => Array.isArray(_) && _[0] === "TARGETCRS");
        if (h) {
          const _ = h.find((m) => Array.isArray(m));
          i.target_crs = _ ? this.convert(_) : null;
        }
        const d = t.find((_) => Array.isArray(_) && _[0] === "ABRIDGEDTRANSFORMATION");
        d ? i.transformation = this.convert(d) : i.transformation = null;
        break;
      case "ABRIDGEDTRANSFORMATION":
        if (i.type = "Transformation", i.name = t[1], i.method = t.find((_) => Array.isArray(_) && _[0] === "METHOD") ? this.convert(t.find((_) => Array.isArray(_) && _[0] === "METHOD")) : null, i.parameters = t.filter((_) => Array.isArray(_) && (_[0] === "PARAMETER" || _[0] === "PARAMETERFILE")).map((_) => {
          if (_[0] === "PARAMETER")
            return this.convert(_);
          if (_[0] === "PARAMETERFILE")
            return {
              name: _[1],
              value: _[2],
              id: {
                authority: "EPSG",
                code: 8656
              }
            };
        }), i.parameters.length === 7) {
          const _ = i.parameters[6];
          _.name === "Scale difference" && (_.value = Math.round((_.value - 1) * 1e12) / 1e6);
        }
        i.id = this.getId(t);
        break;
      case "AXIS":
        i.coordinate_system || (i.coordinate_system = { type: "unspecified", axis: [] }), i.coordinate_system.axis.push(this.convertAxis(t));
        break;
      case "LENGTHUNIT":
        const u = this.convertUnit(t, "LinearUnit");
        i.coordinate_system && i.coordinate_system.axis && i.coordinate_system.axis.forEach((_) => {
          _.unit || (_.unit = u);
        }), u.conversion_factor && u.conversion_factor !== 1 && i.semi_major_axis && (i.semi_major_axis = {
          value: i.semi_major_axis,
          unit: u
        });
        break;
      default:
        i.keyword = t[0];
        break;
    }
    return i;
  }
}
class Xh extends fo {
  static convert(t, i = {}) {
    return super.convert(t, i), i.coordinate_system && i.coordinate_system.subtype === "Cartesian" && delete i.coordinate_system, i.usage && delete i.usage, i;
  }
}
class Kh extends fo {
  static convert(t, i = {}) {
    super.convert(t, i);
    const r = t.find((s) => Array.isArray(s) && s[0] === "CS");
    r && (i.coordinate_system = {
      subtype: r[1],
      axis: this.extractAxes(t)
    });
    const n = t.find((s) => Array.isArray(s) && s[0] === "USAGE");
    if (n) {
      const s = n.find((l) => Array.isArray(l) && l[0] === "SCOPE"), o = n.find((l) => Array.isArray(l) && l[0] === "AREA"), a = n.find((l) => Array.isArray(l) && l[0] === "BBOX");
      i.usage = {}, s && (i.usage.scope = s[1]), o && (i.usage.area = o[1]), a && (i.usage.bbox = a.slice(1));
    }
    return i;
  }
}
function Jh(e) {
  return e.find((t) => Array.isArray(t) && t[0] === "USAGE") ? "2019" : (e.find((t) => Array.isArray(t) && t[0] === "CS") || e[0] === "BOUNDCRS" || e[0] === "PROJCRS" || e[0] === "GEOGCRS", "2015");
}
function Yh(e) {
  return (Jh(e) === "2019" ? Kh : Xh).convert(e);
}
function Zh(e) {
  const t = e.toUpperCase();
  return t.includes("PROJCRS") || t.includes("GEOGCRS") || t.includes("BOUNDCRS") || t.includes("VERTCRS") || t.includes("LENGTHUNIT") || t.includes("ANGLEUNIT") || t.includes("SCALEUNIT") ? "WKT2" : (t.includes("PROJCS") || t.includes("GEOGCS") || t.includes("LOCAL_CS") || t.includes("VERT_CS") || t.includes("UNIT"), "WKT1");
}
var Ui = 1, co = 2, _o = 3, xr = 4, po = 5, Hn = -1, tl = /\s/, el = /[A-Za-z]/, il = /[A-Za-z84_]/, $r = /[,\]]/, go = /[\d\.E\-\+]/;
function we(e) {
  if (typeof e != "string")
    throw new Error("not a string");
  this.text = e.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = Ui;
}
we.prototype.readCharicter = function() {
  var e = this.text[this.place++];
  if (this.state !== xr)
    for (; tl.test(e); ) {
      if (this.place >= this.text.length)
        return;
      e = this.text[this.place++];
    }
  switch (this.state) {
    case Ui:
      return this.neutral(e);
    case co:
      return this.keyword(e);
    case xr:
      return this.quoted(e);
    case po:
      return this.afterquote(e);
    case _o:
      return this.number(e);
    case Hn:
      return;
  }
};
we.prototype.afterquote = function(e) {
  if (e === '"') {
    this.word += '"', this.state = xr;
    return;
  }
  if ($r.test(e)) {
    this.word = this.word.trim(), this.afterItem(e);
    return;
  }
  throw new Error(`havn't handled "` + e + '" in afterquote yet, index ' + this.place);
};
we.prototype.afterItem = function(e) {
  if (e === ",") {
    this.word !== null && this.currentObject.push(this.word), this.word = null, this.state = Ui;
    return;
  }
  if (e === "]") {
    this.level--, this.word !== null && (this.currentObject.push(this.word), this.word = null), this.state = Ui, this.currentObject = this.stack.pop(), this.currentObject || (this.state = Hn);
    return;
  }
};
we.prototype.number = function(e) {
  if (go.test(e)) {
    this.word += e;
    return;
  }
  if ($r.test(e)) {
    this.word = parseFloat(this.word), this.afterItem(e);
    return;
  }
  throw new Error(`havn't handled "` + e + '" in number yet, index ' + this.place);
};
we.prototype.quoted = function(e) {
  if (e === '"') {
    this.state = po;
    return;
  }
  this.word += e;
};
we.prototype.keyword = function(e) {
  if (il.test(e)) {
    this.word += e;
    return;
  }
  if (e === "[") {
    var t = [];
    t.push(this.word), this.level++, this.root === null ? this.root = t : this.currentObject.push(t), this.stack.push(this.currentObject), this.currentObject = t, this.state = Ui;
    return;
  }
  if ($r.test(e)) {
    this.afterItem(e);
    return;
  }
  throw new Error(`havn't handled "` + e + '" in keyword yet, index ' + this.place);
};
we.prototype.neutral = function(e) {
  if (el.test(e)) {
    this.word = e, this.state = co;
    return;
  }
  if (e === '"') {
    this.word = "", this.state = xr;
    return;
  }
  if (go.test(e)) {
    this.word = e, this.state = _o;
    return;
  }
  if ($r.test(e)) {
    this.afterItem(e);
    return;
  }
  throw new Error(`havn't handled "` + e + '" in neutral yet, index ' + this.place);
};
we.prototype.output = function() {
  for (; this.place < this.text.length; )
    this.readCharicter();
  if (this.state === Hn)
    return this.root;
  throw new Error('unable to parse string "' + this.text + '". State is ' + this.state);
};
function rl(e) {
  var t = new we(e);
  return t.output();
}
function bn(e, t, i) {
  Array.isArray(t) && (i.unshift(t), t = null);
  var r = t ? {} : e, n = i.reduce(function(s, o) {
    return Ye(o, s), s;
  }, r);
  t && (e[t] = n);
}
function Ye(e, t) {
  if (!Array.isArray(e)) {
    t[e] = !0;
    return;
  }
  var i = e.shift();
  if (i === "PARAMETER" && (i = e.shift()), e.length === 1) {
    if (Array.isArray(e[0])) {
      t[i] = {}, Ye(e[0], t[i]);
      return;
    }
    t[i] = e[0];
    return;
  }
  if (!e.length) {
    t[i] = !0;
    return;
  }
  if (i === "TOWGS84") {
    t[i] = e;
    return;
  }
  if (i === "AXIS") {
    i in t || (t[i] = []), t[i].push(e);
    return;
  }
  Array.isArray(i) || (t[i] = {});
  var r;
  switch (i) {
    case "UNIT":
    case "PRIMEM":
    case "VERT_DATUM":
      t[i] = {
        name: e[0].toLowerCase(),
        convert: e[1]
      }, e.length === 3 && Ye(e[2], t[i]);
      return;
    case "SPHEROID":
    case "ELLIPSOID":
      t[i] = {
        name: e[0],
        a: e[1],
        rf: e[2]
      }, e.length === 4 && Ye(e[3], t[i]);
      return;
    case "EDATUM":
    case "ENGINEERINGDATUM":
    case "LOCAL_DATUM":
    case "DATUM":
    case "VERT_CS":
    case "VERTCRS":
    case "VERTICALCRS":
      e[0] = ["name", e[0]], bn(t, i, e);
      return;
    case "COMPD_CS":
    case "COMPOUNDCRS":
    case "FITTED_CS":
    // the followings are the crs defined in
    // https://github.com/proj4js/proj4js/blob/1da4ed0b865d0fcb51c136090569210cdcc9019e/lib/parseCode.js#L11
    case "PROJECTEDCRS":
    case "PROJCRS":
    case "GEOGCS":
    case "GEOCCS":
    case "PROJCS":
    case "LOCAL_CS":
    case "GEODCRS":
    case "GEODETICCRS":
    case "GEODETICDATUM":
    case "ENGCRS":
    case "ENGINEERINGCRS":
      e[0] = ["name", e[0]], bn(t, i, e), t[i].type = i;
      return;
    default:
      for (r = -1; ++r < e.length; )
        if (!Array.isArray(e[r]))
          return Ye(e, t[i]);
      return bn(t, i, e);
  }
}
var nl = 0.017453292519943295;
function se(e) {
  return e * nl;
}
function yo(e) {
  const t = (e.projName || "").toLowerCase().replace(/_/g, " ");
  e.long0 === void 0 && e.longc !== void 0 && (e.long0 = e.longc), !e.lat_ts && e.lat1 && (t === "stereographic south pole" || t === "polar stereographic (variant b)") ? (e.lat0 = se(e.lat1 > 0 ? 90 : -90), e.lat_ts = e.lat1, delete e.lat1) : !e.lat_ts && e.lat0 && (t === "polar stereographic" || t === "polar stereographic (variant a)") && (e.lat_ts = e.lat0, e.lat0 = se(e.lat0 > 0 ? 90 : -90), delete e.lat1);
}
function ca(e) {
  let t = { units: null, to_meter: void 0 };
  return typeof e == "string" ? (t.units = e.toLowerCase(), t.units === "metre" && (t.units = "meter"), t.units === "meter" && (t.to_meter = 1)) : e && e.name && (t.units = e.name.toLowerCase(), t.units === "metre" && (t.units = "meter"), t.to_meter = e.conversion_factor), t;
}
function da(e) {
  return typeof e == "object" ? e.value * e.unit.conversion_factor : e;
}
function _a(e, t) {
  e.ellipsoid.radius ? (t.a = e.ellipsoid.radius, t.rf = 0) : (t.a = da(e.ellipsoid.semi_major_axis), e.ellipsoid.inverse_flattening !== void 0 ? t.rf = e.ellipsoid.inverse_flattening : e.ellipsoid.semi_major_axis !== void 0 && e.ellipsoid.semi_minor_axis !== void 0 && (t.rf = t.a / (t.a - da(e.ellipsoid.semi_minor_axis))));
}
function Sr(e, t = {}) {
  return !e || typeof e != "object" ? e : e.type === "BoundCRS" ? (Sr(e.source_crs, t), e.transformation && (e.transformation.method && e.transformation.method.name === "NTv2" ? t.nadgrids = e.transformation.parameters[0].value : t.datum_params = e.transformation.parameters.map((i) => i.value)), t) : (Object.keys(e).forEach((i) => {
    const r = e[i];
    if (r !== null)
      switch (i) {
        case "name":
          if (t.srsCode)
            break;
          t.name = r, t.srsCode = r;
          break;
        case "type":
          r === "GeographicCRS" ? t.projName = "longlat" : r === "GeodeticCRS" ? e.coordinate_system && e.coordinate_system.subtype === "Cartesian" ? t.projName = "geocent" : t.projName = "longlat" : r === "ProjectedCRS" && e.conversion && e.conversion.method && (t.projName = e.conversion.method.name);
          break;
        case "datum":
        case "datum_ensemble":
          r.ellipsoid && (t.ellps = r.ellipsoid.name, _a(r, t)), r.prime_meridian && (t.from_greenwich = r.prime_meridian.longitude * Math.PI / 180);
          break;
        case "ellipsoid":
          t.ellps = r.name, _a(r, t);
          break;
        case "prime_meridian":
          t.long0 = (r.longitude || 0) * Math.PI / 180;
          break;
        case "coordinate_system":
          if (r.axis) {
            const n = {
              east: "e",
              north: "n",
              west: "w",
              south: "s",
              up: "u",
              down: "d",
              geocentricx: "e",
              geocentricy: "n",
              geocentricz: "u"
            }, s = r.axis.map((o) => n[o.direction.toLowerCase()]);
            if (s.every(Boolean) && (t.axis = s.join(""), t.axis.length === 2 && (t.axis += "u")), r.unit) {
              const { units: o, to_meter: a } = ca(r.unit);
              t.units = o, t.to_meter = a;
            } else if (r.axis[0] && r.axis[0].unit) {
              const { units: o, to_meter: a } = ca(r.axis[0].unit);
              t.units = o, t.to_meter = a;
            }
          }
          break;
        case "id":
          r.authority && r.code && (t.title = r.authority + ":" + r.code);
          break;
        case "conversion":
          r.method && r.method.name && (t.projName = r.method.name), r.parameters && r.parameters.forEach((n) => {
            const s = n.name.toLowerCase().replace(/\s+/g, "_"), o = n.value;
            n.unit && n.unit.conversion_factor ? t[s] = o * n.unit.conversion_factor : n.unit === "degree" ? t[s] = o * Math.PI / 180 : t[s] = o;
          });
          break;
        case "unit":
          r.name && (t.units = r.name.toLowerCase(), t.units === "metre" && (t.units = "meter")), r.conversion_factor && (t.to_meter = r.conversion_factor);
          break;
        case "base_crs":
          Sr(r, t), t.datumCode = r.id ? r.id.authority + "_" + r.id.code : r.name;
          break;
      }
  }), t.latitude_of_false_origin !== void 0 && (t.lat0 = t.latitude_of_false_origin), t.longitude_of_false_origin !== void 0 && (t.long0 = t.longitude_of_false_origin), t.latitude_of_standard_parallel !== void 0 && (t.lat0 = t.latitude_of_standard_parallel, t.lat1 = t.latitude_of_standard_parallel), t.latitude_of_1st_standard_parallel !== void 0 && (t.lat1 = t.latitude_of_1st_standard_parallel), t.latitude_of_2nd_standard_parallel !== void 0 && (t.lat2 = t.latitude_of_2nd_standard_parallel), t.latitude_of_projection_centre !== void 0 && (t.lat0 = t.latitude_of_projection_centre), t.longitude_of_projection_centre !== void 0 && (t.longc = t.longitude_of_projection_centre), t.easting_at_false_origin !== void 0 && (t.x0 = t.easting_at_false_origin), t.northing_at_false_origin !== void 0 && (t.y0 = t.northing_at_false_origin), t.latitude_of_natural_origin !== void 0 && (t.lat0 = t.latitude_of_natural_origin), t.longitude_of_natural_origin !== void 0 && (t.long0 = t.longitude_of_natural_origin), t.longitude_of_origin !== void 0 && (t.long0 = t.longitude_of_origin), t.false_easting !== void 0 && (t.x0 = t.false_easting), t.easting_at_projection_centre && (t.x0 = t.easting_at_projection_centre), t.false_northing !== void 0 && (t.y0 = t.false_northing), t.northing_at_projection_centre && (t.y0 = t.northing_at_projection_centre), t.standard_parallel_1 !== void 0 && (t.lat1 = t.standard_parallel_1), t.standard_parallel_2 !== void 0 && (t.lat2 = t.standard_parallel_2), t.scale_factor_at_natural_origin !== void 0 && (t.k0 = t.scale_factor_at_natural_origin), t.scale_factor_at_projection_centre !== void 0 && (t.k0 = t.scale_factor_at_projection_centre), t.scale_factor_on_pseudo_standard_parallel !== void 0 && (t.k0 = t.scale_factor_on_pseudo_standard_parallel), t.azimuth !== void 0 && (t.alpha = t.azimuth), t.azimuth_at_projection_centre !== void 0 && (t.alpha = t.azimuth_at_projection_centre), t.angle_from_rectified_to_skew_grid && (t.rectified_grid_angle = t.angle_from_rectified_to_skew_grid), yo(t), t);
}
var sl = [
  "PROJECTEDCRS",
  "PROJCRS",
  "GEOGCS",
  "GEOCCS",
  "PROJCS",
  "LOCAL_CS",
  "GEODCRS",
  "GEODETICCRS",
  "GEODETICDATUM",
  "ENGCRS",
  "ENGINEERINGCRS"
];
function al(e, t) {
  var i = t[0], r = t[1];
  !(i in e) && r in e && (e[i] = e[r], t.length === 3 && (e[i] = t[2](e[i])));
}
function mo(e) {
  for (var t = Object.keys(e), i = 0, r = t.length; i < r; ++i) {
    var n = t[i];
    sl.indexOf(n) !== -1 && ol(e[n]), typeof e[n] == "object" && mo(e[n]);
  }
}
function ol(e) {
  if (e.AUTHORITY) {
    var t = Object.keys(e.AUTHORITY)[0];
    t && t in e.AUTHORITY && (e.title = t + ":" + e.AUTHORITY[t]);
  }
  if (e.type === "GEOGCS" ? e.projName = "longlat" : e.type === "LOCAL_CS" ? (e.projName = "identity", e.local = !0) : typeof e.PROJECTION == "object" ? e.projName = Object.keys(e.PROJECTION)[0] : e.projName = e.PROJECTION, e.AXIS) {
    for (var i = "", r = 0, n = e.AXIS.length; r < n; ++r) {
      var s = [e.AXIS[r][0].toLowerCase(), e.AXIS[r][1].toLowerCase()];
      s[0].indexOf("north") !== -1 || (s[0] === "y" || s[0] === "lat") && s[1] === "north" ? i += "n" : s[0].indexOf("south") !== -1 || (s[0] === "y" || s[0] === "lat") && s[1] === "south" ? i += "s" : s[0].indexOf("east") !== -1 || (s[0] === "x" || s[0] === "lon") && s[1] === "east" ? i += "e" : (s[0].indexOf("west") !== -1 || (s[0] === "x" || s[0] === "lon") && s[1] === "west") && (i += "w");
    }
    i.length === 2 && (i += "u"), i.length === 3 && (e.axis = i);
  }
  e.UNIT && (e.units = e.UNIT.name.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.UNIT.convert && (e.type === "GEOGCS" ? e.DATUM && e.DATUM.SPHEROID && (e.to_meter = e.UNIT.convert * e.DATUM.SPHEROID.a) : e.to_meter = e.UNIT.convert));
  var o = e.GEOGCS;
  e.type === "GEOGCS" && (o = e), o && (o.PRIMEM && o.PRIMEM.convert && (e.from_greenwich = se(o.PRIMEM.convert)), o.DATUM ? e.datumCode = o.DATUM.name.toLowerCase() : e.datumCode = o.name.toLowerCase(), e.datumCode.slice(0, 2) === "d_" && (e.datumCode = e.datumCode.slice(2)), e.datumCode === "new_zealand_1949" && (e.datumCode = "nzgd49"), (e.datumCode === "wgs_1984" || e.datumCode === "world_geodetic_system_1984") && (e.PROJECTION === "Mercator_Auxiliary_Sphere" && (e.sphere = !0), e.datumCode = "wgs84"), e.datumCode === "belge_1972" && (e.datumCode = "rnb72"), o.DATUM && o.DATUM.SPHEROID && (e.ellps = o.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), e.ellps.toLowerCase().slice(0, 13) === "international" && (e.ellps = "intl"), e.a = o.DATUM.SPHEROID.a, e.rf = parseFloat(o.DATUM.SPHEROID.rf)), o.DATUM && o.DATUM.TOWGS84 && (e.datum_params = o.DATUM.TOWGS84), ~e.datumCode.indexOf("osgb_1936") && (e.datumCode = "osgb36"), ~e.datumCode.indexOf("osni_1952") && (e.datumCode = "osni52"), (~e.datumCode.indexOf("tm65") || ~e.datumCode.indexOf("geodetic_datum_of_1965")) && (e.datumCode = "ire65"), e.datumCode === "ch1903+" && (e.datumCode = "ch1903"), ~e.datumCode.indexOf("israel") && (e.datumCode = "isr93")), e.b && !isFinite(e.b) && (e.b = e.a), e.rectified_grid_angle && (e.rectified_grid_angle = se(e.rectified_grid_angle));
  function a(d) {
    var u = e.to_meter || 1;
    return d * u;
  }
  var l = function(d) {
    return al(e, d);
  }, h = [
    ["standard_parallel_1", "Standard_Parallel_1"],
    ["standard_parallel_1", "Latitude of 1st standard parallel"],
    ["standard_parallel_2", "Standard_Parallel_2"],
    ["standard_parallel_2", "Latitude of 2nd standard parallel"],
    ["false_easting", "False_Easting"],
    ["false_easting", "False easting"],
    ["false-easting", "Easting at false origin"],
    ["false_northing", "False_Northing"],
    ["false_northing", "False northing"],
    ["false_northing", "Northing at false origin"],
    ["central_meridian", "Central_Meridian"],
    ["central_meridian", "Longitude of natural origin"],
    ["central_meridian", "Longitude of false origin"],
    ["latitude_of_origin", "Latitude_Of_Origin"],
    ["latitude_of_origin", "Central_Parallel"],
    ["latitude_of_origin", "Latitude of natural origin"],
    ["latitude_of_origin", "Latitude of false origin"],
    ["scale_factor", "Scale_Factor"],
    ["k0", "scale_factor"],
    ["latitude_of_center", "Latitude_Of_Center"],
    ["latitude_of_center", "Latitude_of_center"],
    ["lat0", "latitude_of_center", se],
    ["longitude_of_center", "Longitude_Of_Center"],
    ["longitude_of_center", "Longitude_of_center"],
    ["longc", "longitude_of_center", se],
    ["x0", "false_easting", a],
    ["y0", "false_northing", a],
    ["long0", "central_meridian", se],
    ["lat0", "latitude_of_origin", se],
    ["lat0", "standard_parallel_1", se],
    ["lat1", "standard_parallel_1", se],
    ["lat2", "standard_parallel_2", se],
    ["azimuth", "Azimuth"],
    ["alpha", "azimuth", se],
    ["srsCode", "name"]
  ];
  h.forEach(l), yo(e);
}
function Mr(e) {
  if (typeof e == "object")
    return Sr(e);
  const t = Zh(e);
  var i = rl(e);
  if (t === "WKT2") {
    const s = Yh(i);
    return Sr(s);
  }
  var r = i[0], n = {};
  return Ye(i, n), mo(n), n[r];
}
function Ht(e) {
  var t = this;
  if (arguments.length === 2) {
    var i = arguments[1];
    typeof i == "string" ? i.charAt(0) === "+" ? Ht[
      /** @type {string} */
      e
    ] = Cn(arguments[1]) : Ht[
      /** @type {string} */
      e
    ] = Mr(arguments[1]) : i && typeof i == "object" && !("projName" in i) ? Ht[
      /** @type {string} */
      e
    ] = Mr(arguments[1]) : (Ht[
      /** @type {string} */
      e
    ] = i, i || delete Ht[
      /** @type {string} */
      e
    ]);
  } else if (arguments.length === 1) {
    if (Array.isArray(e))
      return e.map(function(r) {
        return Array.isArray(r) ? Ht.apply(t, r) : Ht(r);
      });
    if (typeof e == "string") {
      if (e in Ht)
        return Ht[e];
    } else "EPSG" in e ? Ht["EPSG:" + e.EPSG] = e : "ESRI" in e ? Ht["ESRI:" + e.ESRI] = e : "IAU2000" in e ? Ht["IAU2000:" + e.IAU2000] = e : console.log(e);
    return;
  }
}
qh(Ht);
function hl(e) {
  return typeof e == "string";
}
function ll(e) {
  return e in Ht;
}
function ul(e) {
  return e.indexOf("+") !== 0 && e.indexOf("[") !== -1 || typeof e == "object" && !("srsCode" in e);
}
var pa = ["3857", "900913", "3785", "102113"];
function fl(e) {
  if (e.title)
    return e.title.toLowerCase().indexOf("epsg:") === 0 && pa.indexOf(e.title.substr(5)) > -1;
  var t = Pe(e, "authority");
  if (t) {
    var i = Pe(t, "epsg");
    return i && pa.indexOf(i) > -1;
  }
}
function cl(e) {
  var t = Pe(e, "extension");
  if (t)
    return Pe(t, "proj4");
}
function dl(e) {
  return e[0] === "+";
}
function _l(e) {
  let t;
  if (hl(e))
    if (ll(e))
      t = Ht[e];
    else if (ul(e)) {
      t = Mr(e);
      var i = cl(t);
      i && (t = Cn(i));
    } else dl(e) && (t = Cn(e));
  else "projName" in e ? t = e : t = Mr(e);
  return t && fl(t) ? Ht["EPSG:3857"] : t;
}
function ga(e, t) {
  e = e || {};
  var i, r;
  if (!t)
    return e;
  for (r in t)
    i = t[r], i !== void 0 && (e[r] = i);
  return e;
}
function de(e, t, i) {
  var r = e * t;
  return i / Math.sqrt(1 - r * r);
}
function Qi(e) {
  return e < 0 ? -1 : 1;
}
function ut(e, t) {
  return t || Math.abs(e) <= kt ? e : e - Qi(e) * qi;
}
function le(e, t, i) {
  var r = e * i, n = 0.5 * e;
  return r = Math.pow((1 - r) / (1 + r), n), Math.tan(0.5 * (Z - t)) / r;
}
function Wi(e, t) {
  for (var i = 0.5 * e, r, n, s = Z - 2 * Math.atan(t), o = 0; o <= 15; o++)
    if (r = e * Math.sin(s), n = Z - 2 * Math.atan(t * Math.pow((1 - r) / (1 + r), i)) - s, s += n, Math.abs(n) <= 1e-10)
      return s;
  return -9999;
}
function pl() {
  var e = this.b / this.a;
  this.es = 1 - e * e, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = de(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
}
function gl(e) {
  var t = e.x, i = e.y;
  if (i * ie > 90 && i * ie < -90 && t * ie > 180 && t * ie < -180)
    return null;
  var r, n;
  if (Math.abs(Math.abs(i) - Z) <= lt)
    return null;
  if (this.sphere)
    r = this.x0 + this.a * this.k0 * ut(t - this.long0, this.over), n = this.y0 + this.a * this.k0 * Math.log(Math.tan(It + 0.5 * i));
  else {
    var s = Math.sin(i), o = le(this.e, i, s);
    r = this.x0 + this.a * this.k0 * ut(t - this.long0, this.over), n = this.y0 - this.a * this.k0 * Math.log(o);
  }
  return e.x = r, e.y = n, e;
}
function yl(e) {
  var t = e.x - this.x0, i = e.y - this.y0, r, n;
  if (this.sphere)
    n = Z - 2 * Math.atan(Math.exp(-i / (this.a * this.k0)));
  else {
    var s = Math.exp(-i / (this.a * this.k0));
    if (n = Wi(this.e, s), n === -9999)
      return null;
  }
  return r = ut(this.long0 + t / (this.a * this.k0), this.over), e.x = r, e.y = n, e;
}
var ml = ["Mercator", "Popular Visualisation Pseudo Mercator", "Mercator_1SP", "Mercator_Auxiliary_Sphere", "Mercator_Variant_A", "merc"];
const bl = {
  init: pl,
  forward: gl,
  inverse: yl,
  names: ml
};
function wl() {
}
function ya(e) {
  return e;
}
var bo = ["longlat", "identity"];
const vl = {
  init: wl,
  forward: ya,
  inverse: ya,
  names: bo
};
var El = [bl, vl], Oe = {}, Ze = [];
function wo(e, t) {
  var i = Ze.length;
  return e.names ? (Ze[i] = e, e.names.forEach(function(r) {
    Oe[r.toLowerCase()] = i;
  }), this) : (console.log(t), !0);
}
function vo(e) {
  return e.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
}
function xl(e) {
  if (!e)
    return !1;
  var t = e.toLowerCase();
  if (typeof Oe[t] < "u" && Ze[Oe[t]] || (t = vo(t), t in Oe && Ze[Oe[t]]))
    return Ze[Oe[t]];
}
function Sl() {
  El.forEach(wo);
}
const Ml = {
  start: Sl,
  add: wo,
  get: xl
};
var Eo = {
  MERIT: {
    a: 6378137,
    rf: 298.257,
    ellipseName: "MERIT 1983"
  },
  SGS85: {
    a: 6378136,
    rf: 298.257,
    ellipseName: "Soviet Geodetic System 85"
  },
  GRS80: {
    a: 6378137,
    rf: 298.257222101,
    ellipseName: "GRS 1980(IUGG, 1980)"
  },
  IAU76: {
    a: 6378140,
    rf: 298.257,
    ellipseName: "IAU 1976"
  },
  airy: {
    a: 6377563396e-3,
    b: 635625691e-2,
    ellipseName: "Airy 1830"
  },
  APL4: {
    a: 6378137,
    rf: 298.25,
    ellipseName: "Appl. Physics. 1965"
  },
  NWL9D: {
    a: 6378145,
    rf: 298.25,
    ellipseName: "Naval Weapons Lab., 1965"
  },
  mod_airy: {
    a: 6377340189e-3,
    b: 6356034446e-3,
    ellipseName: "Modified Airy"
  },
  andrae: {
    a: 637710443e-2,
    rf: 300,
    ellipseName: "Andrae 1876 (Den., Iclnd.)"
  },
  aust_SA: {
    a: 6378160,
    rf: 298.25,
    ellipseName: "Australian Natl & S. Amer. 1969"
  },
  GRS67: {
    a: 6378160,
    rf: 298.247167427,
    ellipseName: "GRS 67(IUGG 1967)"
  },
  bessel: {
    a: 6377397155e-3,
    rf: 299.1528128,
    ellipseName: "Bessel 1841"
  },
  bess_nam: {
    a: 6377483865e-3,
    rf: 299.1528128,
    ellipseName: "Bessel 1841 (Namibia)"
  },
  clrk66: {
    a: 63782064e-1,
    b: 63565838e-1,
    ellipseName: "Clarke 1866"
  },
  clrk80: {
    a: 6378249145e-3,
    rf: 293.4663,
    ellipseName: "Clarke 1880 mod."
  },
  clrk80ign: {
    a: 63782492e-1,
    b: 6356515,
    rf: 293.4660213,
    ellipseName: "Clarke 1880 (IGN)"
  },
  clrk58: {
    a: 6378293645208759e-9,
    rf: 294.2606763692654,
    ellipseName: "Clarke 1858"
  },
  CPM: {
    a: 63757387e-1,
    rf: 334.29,
    ellipseName: "Comm. des Poids et Mesures 1799"
  },
  delmbr: {
    a: 6376428,
    rf: 311.5,
    ellipseName: "Delambre 1810 (Belgium)"
  },
  engelis: {
    a: 637813605e-2,
    rf: 298.2566,
    ellipseName: "Engelis 1985"
  },
  evrst30: {
    a: 6377276345e-3,
    rf: 300.8017,
    ellipseName: "Everest 1830"
  },
  evrst48: {
    a: 6377304063e-3,
    rf: 300.8017,
    ellipseName: "Everest 1948"
  },
  evrst56: {
    a: 6377301243e-3,
    rf: 300.8017,
    ellipseName: "Everest 1956"
  },
  evrst69: {
    a: 6377295664e-3,
    rf: 300.8017,
    ellipseName: "Everest 1969"
  },
  evrstSS: {
    a: 6377298556e-3,
    rf: 300.8017,
    ellipseName: "Everest (Sabah & Sarawak)"
  },
  fschr60: {
    a: 6378166,
    rf: 298.3,
    ellipseName: "Fischer (Mercury Datum) 1960"
  },
  fschr60m: {
    a: 6378155,
    rf: 298.3,
    ellipseName: "Fischer 1960"
  },
  fschr68: {
    a: 6378150,
    rf: 298.3,
    ellipseName: "Fischer 1968"
  },
  helmert: {
    a: 6378200,
    rf: 298.3,
    ellipseName: "Helmert 1906"
  },
  hough: {
    a: 6378270,
    rf: 297,
    ellipseName: "Hough"
  },
  intl: {
    a: 6378388,
    rf: 297,
    ellipseName: "International 1909 (Hayford)"
  },
  kaula: {
    a: 6378163,
    rf: 298.24,
    ellipseName: "Kaula 1961"
  },
  lerch: {
    a: 6378139,
    rf: 298.257,
    ellipseName: "Lerch 1979"
  },
  mprts: {
    a: 6397300,
    rf: 191,
    ellipseName: "Maupertius 1738"
  },
  new_intl: {
    a: 63781575e-1,
    b: 63567722e-1,
    ellipseName: "New International 1967"
  },
  plessis: {
    a: 6376523,
    rf: 6355863,
    ellipseName: "Plessis 1817 (France)"
  },
  krass: {
    a: 6378245,
    rf: 298.3,
    ellipseName: "Krassovsky, 1942"
  },
  SEasia: {
    a: 6378155,
    b: 63567733205e-4,
    ellipseName: "Southeast Asia"
  },
  walbeck: {
    a: 6376896,
    b: 63558348467e-4,
    ellipseName: "Walbeck"
  },
  WGS60: {
    a: 6378165,
    rf: 298.3,
    ellipseName: "WGS 60"
  },
  WGS66: {
    a: 6378145,
    rf: 298.25,
    ellipseName: "WGS 66"
  },
  WGS7: {
    a: 6378135,
    rf: 298.26,
    ellipseName: "WGS 72"
  },
  WGS84: {
    a: 6378137,
    rf: 298.257223563,
    ellipseName: "WGS 84"
  },
  sphere: {
    a: 6370997,
    b: 6370997,
    ellipseName: "Normal Sphere (r=6370997)"
  }
};
const Pl = Eo.WGS84;
function Al(e, t, i, r) {
  var n = e * e, s = t * t, o = (n - s) / n, a = 0;
  r ? (e *= 1 - o * (zh + o * (Hh + o * Qh)), n = e * e, o = 0) : a = Math.sqrt(o);
  var l = (n - s) / s;
  return {
    es: o,
    e: a,
    ep2: l
  };
}
function Nl(e, t, i, r, n) {
  if (!e) {
    var s = Pe(Eo, r);
    s || (s = Pl), e = s.a, t = s.b, i = s.rf;
  }
  return i && !t && (t = (1 - 1 / i) * e), (i === 0 || Math.abs(e - t) < lt) && (n = !0, t = e), {
    a: e,
    b: t,
    rf: i,
    sphere: n
  };
}
var mr = {
  wgs84: {
    towgs84: "0,0,0",
    ellipse: "WGS84",
    datumName: "WGS84"
  },
  ch1903: {
    towgs84: "674.374,15.056,405.346",
    ellipse: "bessel",
    datumName: "swiss"
  },
  ggrs87: {
    towgs84: "-199.87,74.79,246.62",
    ellipse: "GRS80",
    datumName: "Greek_Geodetic_Reference_System_1987"
  },
  nad83: {
    towgs84: "0,0,0",
    ellipse: "GRS80",
    datumName: "North_American_Datum_1983"
  },
  nad27: {
    nadgrids: "@conus,@alaska,@ntv2_0.gsb,@ntv1_can.dat",
    ellipse: "clrk66",
    datumName: "North_American_Datum_1927"
  },
  potsdam: {
    towgs84: "598.1,73.7,418.2,0.202,0.045,-2.455,6.7",
    ellipse: "bessel",
    datumName: "Potsdam Rauenberg 1950 DHDN"
  },
  carthage: {
    towgs84: "-263.0,6.0,431.0",
    ellipse: "clark80",
    datumName: "Carthage 1934 Tunisia"
  },
  hermannskogel: {
    towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
    ellipse: "bessel",
    datumName: "Hermannskogel"
  },
  mgi: {
    towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
    ellipse: "bessel",
    datumName: "Militar-Geographische Institut"
  },
  osni52: {
    towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
    ellipse: "airy",
    datumName: "Irish National"
  },
  ire65: {
    towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
    ellipse: "mod_airy",
    datumName: "Ireland 1965"
  },
  rassadiran: {
    towgs84: "-133.63,-157.5,-158.62",
    ellipse: "intl",
    datumName: "Rassadiran"
  },
  nzgd49: {
    towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993",
    ellipse: "intl",
    datumName: "New Zealand Geodetic Datum 1949"
  },
  osgb36: {
    towgs84: "446.448,-125.157,542.060,0.1502,0.2470,0.8421,-20.4894",
    ellipse: "airy",
    datumName: "Ordnance Survey of Great Britain 1936"
  },
  s_jtsk: {
    towgs84: "589,76,480",
    ellipse: "bessel",
    datumName: "S-JTSK (Ferro)"
  },
  beduaram: {
    towgs84: "-106,-87,188",
    ellipse: "clrk80",
    datumName: "Beduaram"
  },
  gunung_segara: {
    towgs84: "-403,684,41",
    ellipse: "bessel",
    datumName: "Gunung Segara Jakarta"
  },
  rnb72: {
    towgs84: "106.869,-52.2978,103.724,-0.33657,0.456955,-1.84218,1",
    ellipse: "intl",
    datumName: "Reseau National Belge 1972"
  },
  EPSG_5451: {
    towgs84: "6.41,-49.05,-11.28,1.5657,0.5242,6.9718,-5.7649"
  },
  IGNF_LURESG: {
    towgs84: "-192.986,13.673,-39.309,-0.4099,-2.9332,2.6881,0.43"
  },
  EPSG_4614: {
    towgs84: "-119.4248,-303.65872,-11.00061,1.164298,0.174458,1.096259,3.657065"
  },
  EPSG_4615: {
    towgs84: "-494.088,-312.129,279.877,-1.423,-1.013,1.59,-0.748"
  },
  ESRI_37241: {
    towgs84: "-76.822,257.457,-12.817,2.136,-0.033,-2.392,-0.031"
  },
  ESRI_37249: {
    towgs84: "-440.296,58.548,296.265,1.128,10.202,4.559,-0.438"
  },
  ESRI_37245: {
    towgs84: "-511.151,-181.269,139.609,1.05,2.703,1.798,3.071"
  },
  EPSG_4178: {
    towgs84: "24.9,-126.4,-93.2,-0.063,-0.247,-0.041,1.01"
  },
  EPSG_4622: {
    towgs84: "-472.29,-5.63,-304.12,0.4362,-0.8374,0.2563,1.8984"
  },
  EPSG_4625: {
    towgs84: "126.93,547.94,130.41,-2.7867,5.1612,-0.8584,13.8227"
  },
  EPSG_5252: {
    towgs84: "0.023,0.036,-0.068,0.00176,0.00912,-0.01136,0.00439"
  },
  EPSG_4314: {
    towgs84: "597.1,71.4,412.1,0.894,0.068,-1.563,7.58"
  },
  EPSG_4282: {
    towgs84: "-178.3,-316.7,-131.5,5.278,6.077,10.979,19.166"
  },
  EPSG_4231: {
    towgs84: "-83.11,-97.38,-117.22,0.005693,-0.044698,0.044285,0.1218"
  },
  EPSG_4274: {
    towgs84: "-230.994,102.591,25.199,0.633,-0.239,0.9,1.95"
  },
  EPSG_4134: {
    towgs84: "-180.624,-225.516,173.919,-0.81,-1.898,8.336,16.71006"
  },
  EPSG_4254: {
    towgs84: "18.38,192.45,96.82,0.056,-0.142,-0.2,-0.0013"
  },
  EPSG_4159: {
    towgs84: "-194.513,-63.978,-25.759,-3.4027,3.756,-3.352,-0.9175"
  },
  EPSG_4687: {
    towgs84: "0.072,-0.507,-0.245,0.0183,-0.0003,0.007,-0.0093"
  },
  EPSG_4227: {
    towgs84: "-83.58,-397.54,458.78,-17.595,-2.847,4.256,3.225"
  },
  EPSG_4746: {
    towgs84: "599.4,72.4,419.2,-0.062,-0.022,-2.723,6.46"
  },
  EPSG_4745: {
    towgs84: "612.4,77,440.2,-0.054,0.057,-2.797,2.55"
  },
  EPSG_6311: {
    towgs84: "8.846,-4.394,-1.122,-0.00237,-0.146528,0.130428,0.783926"
  },
  EPSG_4289: {
    towgs84: "565.7381,50.4018,465.2904,-0.395026,0.330772,-1.876073,4.07244"
  },
  EPSG_4230: {
    towgs84: "-68.863,-134.888,-111.49,-0.53,-0.14,0.57,-3.4"
  },
  EPSG_4154: {
    towgs84: "-123.02,-158.95,-168.47"
  },
  EPSG_4156: {
    towgs84: "570.8,85.7,462.8,4.998,1.587,5.261,3.56"
  },
  EPSG_4299: {
    towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15"
  },
  EPSG_4179: {
    towgs84: "33.4,-146.6,-76.3,-0.359,-0.053,0.844,-0.84"
  },
  EPSG_4313: {
    towgs84: "-106.8686,52.2978,-103.7239,0.3366,-0.457,1.8422,-1.2747"
  },
  EPSG_4194: {
    towgs84: "163.511,127.533,-159.789"
  },
  EPSG_4195: {
    towgs84: "105,326,-102.5"
  },
  EPSG_4196: {
    towgs84: "-45,417,-3.5"
  },
  EPSG_4611: {
    towgs84: "-162.619,-276.959,-161.764,0.067753,-2.243648,-1.158828,-1.094246"
  },
  EPSG_4633: {
    towgs84: "137.092,131.66,91.475,-1.9436,-11.5993,-4.3321,-7.4824"
  },
  EPSG_4641: {
    towgs84: "-408.809,366.856,-412.987,1.8842,-0.5308,2.1655,-121.0993"
  },
  EPSG_4643: {
    towgs84: "-480.26,-438.32,-643.429,16.3119,20.1721,-4.0349,-111.7002"
  },
  EPSG_4300: {
    towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15"
  },
  EPSG_4188: {
    towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15"
  },
  EPSG_4660: {
    towgs84: "982.6087,552.753,-540.873,6.681627,-31.611492,-19.848161,16.805"
  },
  EPSG_4662: {
    towgs84: "97.295,-263.247,310.882,-1.5999,0.8386,3.1409,13.3259"
  },
  EPSG_3906: {
    towgs84: "577.88891,165.22205,391.18289,4.9145,-0.94729,-13.05098,7.78664"
  },
  EPSG_4307: {
    towgs84: "-209.3622,-87.8162,404.6198,0.0046,3.4784,0.5805,-1.4547"
  },
  EPSG_6892: {
    towgs84: "-76.269,-16.683,68.562,-6.275,10.536,-4.286,-13.686"
  },
  EPSG_4690: {
    towgs84: "221.597,152.441,176.523,2.403,1.3893,0.884,11.4648"
  },
  EPSG_4691: {
    towgs84: "218.769,150.75,176.75,3.5231,2.0037,1.288,10.9817"
  },
  EPSG_4629: {
    towgs84: "72.51,345.411,79.241,-1.5862,-0.8826,-0.5495,1.3653"
  },
  EPSG_4630: {
    towgs84: "165.804,216.213,180.26,-0.6251,-0.4515,-0.0721,7.4111"
  },
  EPSG_4692: {
    towgs84: "217.109,86.452,23.711,0.0183,-0.0003,0.007,-0.0093"
  },
  EPSG_9333: {
    towgs84: "0,0,0,-0.008393,0.000749,-0.010276,0"
  },
  EPSG_9059: {
    towgs84: "0,0,0"
  },
  EPSG_4312: {
    towgs84: "601.705,84.263,485.227,4.7354,1.3145,5.393,-2.3887"
  },
  EPSG_4123: {
    towgs84: "-96.062,-82.428,-121.753,4.801,0.345,-1.376,1.496"
  },
  EPSG_4309: {
    towgs84: "-124.45,183.74,44.64,-0.4384,0.5446,-0.9706,-2.1365"
  },
  ESRI_104106: {
    towgs84: "-283.088,-70.693,117.445,-1.157,0.059,-0.652,-4.058"
  },
  EPSG_4281: {
    towgs84: "-219.247,-73.802,269.529"
  },
  EPSG_4322: {
    towgs84: "0,0,4.5"
  },
  EPSG_4324: {
    towgs84: "0,0,1.9"
  },
  EPSG_4284: {
    towgs84: "43.822,-108.842,-119.585,1.455,-0.761,0.737,0.549"
  },
  EPSG_4277: {
    towgs84: "446.448,-125.157,542.06,0.15,0.247,0.842,-20.489"
  },
  EPSG_4207: {
    towgs84: "-282.1,-72.2,120,-1.529,0.145,-0.89,-4.46"
  },
  EPSG_4688: {
    towgs84: "347.175,1077.618,2623.677,33.9058,-70.6776,9.4013,186.0647"
  },
  EPSG_4689: {
    towgs84: "410.793,54.542,80.501,-2.5596,-2.3517,-0.6594,17.3218"
  },
  EPSG_4720: {
    towgs84: "0,0,4.5"
  },
  EPSG_4273: {
    towgs84: "278.3,93,474.5,7.889,0.05,-6.61,6.21"
  },
  EPSG_4240: {
    towgs84: "204.64,834.74,293.8"
  },
  EPSG_4817: {
    towgs84: "278.3,93,474.5,7.889,0.05,-6.61,6.21"
  },
  ESRI_104131: {
    towgs84: "426.62,142.62,460.09,4.98,4.49,-12.42,-17.1"
  },
  EPSG_4265: {
    towgs84: "-104.1,-49.1,-9.9,0.971,-2.917,0.714,-11.68"
  },
  EPSG_4263: {
    towgs84: "-111.92,-87.85,114.5,1.875,0.202,0.219,0.032"
  },
  EPSG_4298: {
    towgs84: "-689.5937,623.84046,-65.93566,-0.02331,1.17094,-0.80054,5.88536"
  },
  EPSG_4270: {
    towgs84: "-253.4392,-148.452,386.5267,0.15605,0.43,-0.1013,-0.0424"
  },
  EPSG_4229: {
    towgs84: "-121.8,98.1,-10.7"
  },
  EPSG_4220: {
    towgs84: "-55.5,-348,-229.2"
  },
  EPSG_4214: {
    towgs84: "12.646,-155.176,-80.863"
  },
  EPSG_4232: {
    towgs84: "-345,3,223"
  },
  EPSG_4238: {
    towgs84: "-1.977,-13.06,-9.993,0.364,0.254,0.689,-1.037"
  },
  EPSG_4168: {
    towgs84: "-170,33,326"
  },
  EPSG_4131: {
    towgs84: "199,931,318.9"
  },
  EPSG_4152: {
    towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0"
  },
  EPSG_5228: {
    towgs84: "572.213,85.334,461.94,4.9732,1.529,5.2484,3.5378"
  },
  EPSG_8351: {
    towgs84: "485.021,169.465,483.839,7.786342,4.397554,4.102655,0"
  },
  EPSG_4683: {
    towgs84: "-127.62,-67.24,-47.04,-3.068,4.903,1.578,-1.06"
  },
  EPSG_4133: {
    towgs84: "0,0,0"
  },
  EPSG_7373: {
    towgs84: "0.819,-0.5762,-1.6446,-0.00378,-0.03317,0.00318,0.0693"
  },
  EPSG_9075: {
    towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0"
  },
  EPSG_9072: {
    towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0"
  },
  EPSG_9294: {
    towgs84: "1.16835,-1.42001,-2.24431,-0.00822,-0.05508,0.01818,0.23388"
  },
  EPSG_4212: {
    towgs84: "-267.434,173.496,181.814,-13.4704,8.7154,7.3926,14.7492"
  },
  EPSG_4191: {
    towgs84: "-44.183,-0.58,-38.489,2.3867,2.7072,-3.5196,-8.2703"
  },
  EPSG_4237: {
    towgs84: "52.684,-71.194,-13.975,-0.312,-0.1063,-0.3729,1.0191"
  },
  EPSG_4740: {
    towgs84: "-1.08,-0.27,-0.9"
  },
  EPSG_4124: {
    towgs84: "419.3836,99.3335,591.3451,0.850389,1.817277,-7.862238,-0.99496"
  },
  EPSG_5681: {
    towgs84: "584.9636,107.7175,413.8067,1.1155,0.2824,-3.1384,7.9922"
  },
  EPSG_4141: {
    towgs84: "23.772,17.49,17.859,-0.3132,-1.85274,1.67299,-5.4262"
  },
  EPSG_4204: {
    towgs84: "-85.645,-273.077,-79.708,2.289,-1.421,2.532,3.194"
  },
  EPSG_4319: {
    towgs84: "226.702,-193.337,-35.371,-2.229,-4.391,9.238,0.9798"
  },
  EPSG_4200: {
    towgs84: "24.82,-131.21,-82.66"
  },
  EPSG_4130: {
    towgs84: "0,0,0"
  },
  EPSG_4127: {
    towgs84: "-82.875,-57.097,-156.768,-2.158,1.524,-0.982,-0.359"
  },
  EPSG_4149: {
    towgs84: "674.374,15.056,405.346"
  },
  EPSG_4617: {
    towgs84: "-0.991,1.9072,0.5129,0.02579,0.00965,0.01166,0"
  },
  EPSG_4663: {
    towgs84: "-210.502,-66.902,-48.476,2.094,-15.067,-5.817,0.485"
  },
  EPSG_4664: {
    towgs84: "-211.939,137.626,58.3,-0.089,0.251,0.079,0.384"
  },
  EPSG_4665: {
    towgs84: "-105.854,165.589,-38.312,-0.003,-0.026,0.024,-0.048"
  },
  EPSG_4666: {
    towgs84: "631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43"
  },
  EPSG_4756: {
    towgs84: "-192.873,-39.382,-111.202,-0.00205,-0.0005,0.00335,0.0188"
  },
  EPSG_4723: {
    towgs84: "-179.483,-69.379,-27.584,-7.862,8.163,6.042,-13.925"
  },
  EPSG_4726: {
    towgs84: "8.853,-52.644,180.304,-0.393,-2.323,2.96,-24.081"
  },
  EPSG_4267: {
    towgs84: "-8.0,160.0,176.0"
  },
  EPSG_5365: {
    towgs84: "-0.16959,0.35312,0.51846,0.03385,-0.16325,0.03446,0.03693"
  },
  EPSG_4218: {
    towgs84: "304.5,306.5,-318.1"
  },
  EPSG_4242: {
    towgs84: "-33.722,153.789,94.959,-8.581,-4.478,4.54,8.95"
  },
  EPSG_4216: {
    towgs84: "-292.295,248.758,429.447,4.9971,2.99,6.6906,1.0289"
  },
  ESRI_104105: {
    towgs84: "631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43"
  },
  ESRI_104129: {
    towgs84: "0,0,0"
  },
  EPSG_4673: {
    towgs84: "174.05,-25.49,112.57"
  },
  EPSG_4202: {
    towgs84: "-124,-60,154"
  },
  EPSG_4203: {
    towgs84: "-117.763,-51.51,139.061,0.292,0.443,0.277,-0.191"
  },
  EPSG_3819: {
    towgs84: "595.48,121.69,515.35,4.115,-2.9383,0.853,-3.408"
  },
  EPSG_8694: {
    towgs84: "-93.799,-132.737,-219.073,-1.844,0.648,-6.37,-0.169"
  },
  EPSG_4145: {
    towgs84: "275.57,676.78,229.6"
  },
  EPSG_4283: {
    towgs84: "0.06155,-0.01087,-0.04019,0.039492,0.032722,0.032898,-0.009994"
  },
  EPSG_4317: {
    towgs84: "2.3287,-147.0425,-92.0802,-0.309248,0.324822,0.497299,5.689063"
  },
  EPSG_4272: {
    towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993"
  },
  EPSG_4248: {
    towgs84: "-307.7,265.3,-363.5"
  },
  EPSG_5561: {
    towgs84: "24,-121,-76"
  },
  EPSG_5233: {
    towgs84: "-0.293,766.95,87.713,0.195704,1.695068,3.473016,-0.039338"
  },
  ESRI_104130: {
    towgs84: "-86,-98,-119"
  },
  ESRI_104102: {
    towgs84: "682,-203,480"
  },
  ESRI_37207: {
    towgs84: "7,-10,-26"
  },
  EPSG_4675: {
    towgs84: "59.935,118.4,-10.871"
  },
  ESRI_104109: {
    towgs84: "-89.121,-348.182,260.871"
  },
  ESRI_104112: {
    towgs84: "-185.583,-230.096,281.361"
  },
  ESRI_104113: {
    towgs84: "25.1,-275.6,222.6"
  },
  IGNF_WGS72G: {
    towgs84: "0,12,6"
  },
  IGNF_NTFG: {
    towgs84: "-168,-60,320"
  },
  IGNF_EFATE57G: {
    towgs84: "-127,-769,472"
  },
  IGNF_PGP50G: {
    towgs84: "324.8,153.6,172.1"
  },
  IGNF_REUN47G: {
    towgs84: "94,-948,-1262"
  },
  IGNF_CSG67G: {
    towgs84: "-186,230,110"
  },
  IGNF_GUAD48G: {
    towgs84: "-467,-16,-300"
  },
  IGNF_TAHI51G: {
    towgs84: "162,117,154"
  },
  IGNF_TAHAAG: {
    towgs84: "65,342,77"
  },
  IGNF_NUKU72G: {
    towgs84: "84,274,65"
  },
  IGNF_PETRELS72G: {
    towgs84: "365,194,166"
  },
  IGNF_WALL78G: {
    towgs84: "253,-133,-127"
  },
  IGNF_MAYO50G: {
    towgs84: "-382,-59,-262"
  },
  IGNF_TANNAG: {
    towgs84: "-139,-967,436"
  },
  IGNF_IGN72G: {
    towgs84: "-13,-348,292"
  },
  IGNF_ATIGG: {
    towgs84: "1118,23,66"
  },
  IGNF_FANGA84G: {
    towgs84: "150.57,158.33,118.32"
  },
  IGNF_RUSAT84G: {
    towgs84: "202.13,174.6,-15.74"
  },
  IGNF_KAUE70G: {
    towgs84: "126.74,300.1,-75.49"
  },
  IGNF_MOP90G: {
    towgs84: "-10.8,-1.8,12.77"
  },
  IGNF_MHPF67G: {
    towgs84: "338.08,212.58,-296.17"
  },
  IGNF_TAHI79G: {
    towgs84: "160.61,116.05,153.69"
  },
  IGNF_ANAA92G: {
    towgs84: "1.5,3.84,4.81"
  },
  IGNF_MARQUI72G: {
    towgs84: "330.91,-13.92,58.56"
  },
  IGNF_APAT86G: {
    towgs84: "143.6,197.82,74.05"
  },
  IGNF_TUBU69G: {
    towgs84: "237.17,171.61,-77.84"
  },
  IGNF_STPM50G: {
    towgs84: "11.363,424.148,373.13"
  },
  EPSG_4150: {
    towgs84: "674.374,15.056,405.346"
  },
  EPSG_4754: {
    towgs84: "-208.4058,-109.8777,-2.5764"
  },
  ESRI_104101: {
    towgs84: "372.87,149.23,585.29"
  },
  EPSG_4693: {
    towgs84: "0,-0.15,0.68"
  },
  EPSG_6207: {
    towgs84: "293.17,726.18,245.36"
  },
  EPSG_4153: {
    towgs84: "-133.63,-157.5,-158.62"
  },
  EPSG_4132: {
    towgs84: "-241.54,-163.64,396.06"
  },
  EPSG_4221: {
    towgs84: "-154.5,150.7,100.4"
  },
  EPSG_4266: {
    towgs84: "-80.7,-132.5,41.1"
  },
  EPSG_4193: {
    towgs84: "-70.9,-151.8,-41.4"
  },
  EPSG_5340: {
    towgs84: "-0.41,0.46,-0.35"
  },
  EPSG_4246: {
    towgs84: "-294.7,-200.1,525.5"
  },
  EPSG_4318: {
    towgs84: "-3.2,-5.7,2.8"
  },
  EPSG_4121: {
    towgs84: "-199.87,74.79,246.62"
  },
  EPSG_4223: {
    towgs84: "-260.1,5.5,432.2"
  },
  EPSG_4158: {
    towgs84: "-0.465,372.095,171.736"
  },
  EPSG_4285: {
    towgs84: "-128.16,-282.42,21.93"
  },
  EPSG_4613: {
    towgs84: "-404.78,685.68,45.47"
  },
  EPSG_4607: {
    towgs84: "195.671,332.517,274.607"
  },
  EPSG_4475: {
    towgs84: "-381.788,-57.501,-256.673"
  },
  EPSG_4208: {
    towgs84: "-157.84,308.54,-146.6"
  },
  EPSG_4743: {
    towgs84: "70.995,-335.916,262.898"
  },
  EPSG_4710: {
    towgs84: "-323.65,551.39,-491.22"
  },
  EPSG_7881: {
    towgs84: "-0.077,0.079,0.086"
  },
  EPSG_4682: {
    towgs84: "283.729,735.942,261.143"
  },
  EPSG_4739: {
    towgs84: "-156,-271,-189"
  },
  EPSG_4679: {
    towgs84: "-80.01,253.26,291.19"
  },
  EPSG_4750: {
    towgs84: "-56.263,16.136,-22.856"
  },
  EPSG_4644: {
    towgs84: "-10.18,-350.43,291.37"
  },
  EPSG_4695: {
    towgs84: "-103.746,-9.614,-255.95"
  },
  EPSG_4292: {
    towgs84: "-355,21,72"
  },
  EPSG_4302: {
    towgs84: "-61.702,284.488,472.052"
  },
  EPSG_4143: {
    towgs84: "-124.76,53,466.79"
  },
  EPSG_4606: {
    towgs84: "-153,153,307"
  },
  EPSG_4699: {
    towgs84: "-770.1,158.4,-498.2"
  },
  EPSG_4247: {
    towgs84: "-273.5,110.6,-357.9"
  },
  EPSG_4160: {
    towgs84: "8.88,184.86,106.69"
  },
  EPSG_4161: {
    towgs84: "-233.43,6.65,173.64"
  },
  EPSG_9251: {
    towgs84: "-9.5,122.9,138.2"
  },
  EPSG_9253: {
    towgs84: "-78.1,101.6,133.3"
  },
  EPSG_4297: {
    towgs84: "-198.383,-240.517,-107.909"
  },
  EPSG_4269: {
    towgs84: "0,0,0"
  },
  EPSG_4301: {
    towgs84: "-147,506,687"
  },
  EPSG_4618: {
    towgs84: "-59,-11,-52"
  },
  EPSG_4612: {
    towgs84: "0,0,0"
  },
  EPSG_4678: {
    towgs84: "44.585,-131.212,-39.544"
  },
  EPSG_4250: {
    towgs84: "-130,29,364"
  },
  EPSG_4144: {
    towgs84: "214,804,268"
  },
  EPSG_4147: {
    towgs84: "-17.51,-108.32,-62.39"
  },
  EPSG_4259: {
    towgs84: "-254.1,-5.36,-100.29"
  },
  EPSG_4164: {
    towgs84: "-76,-138,67"
  },
  EPSG_4211: {
    towgs84: "-378.873,676.002,-46.255"
  },
  EPSG_4182: {
    towgs84: "-422.651,-172.995,84.02"
  },
  EPSG_4224: {
    towgs84: "-143.87,243.37,-33.52"
  },
  EPSG_4225: {
    towgs84: "-205.57,168.77,-4.12"
  },
  EPSG_5527: {
    towgs84: "-67.35,3.88,-38.22"
  },
  EPSG_4752: {
    towgs84: "98,390,-22"
  },
  EPSG_4310: {
    towgs84: "-30,190,89"
  },
  EPSG_9248: {
    towgs84: "-192.26,65.72,132.08"
  },
  EPSG_4680: {
    towgs84: "124.5,-63.5,-281"
  },
  EPSG_4701: {
    towgs84: "-79.9,-158,-168.9"
  },
  EPSG_4706: {
    towgs84: "-146.21,112.63,4.05"
  },
  EPSG_4805: {
    towgs84: "682,-203,480"
  },
  EPSG_4201: {
    towgs84: "-165,-11,206"
  },
  EPSG_4210: {
    towgs84: "-157,-2,-299"
  },
  EPSG_4183: {
    towgs84: "-104,167,-38"
  },
  EPSG_4139: {
    towgs84: "11,72,-101"
  },
  EPSG_4668: {
    towgs84: "-86,-98,-119"
  },
  EPSG_4717: {
    towgs84: "-2,151,181"
  },
  EPSG_4732: {
    towgs84: "102,52,-38"
  },
  EPSG_4280: {
    towgs84: "-377,681,-50"
  },
  EPSG_4209: {
    towgs84: "-138,-105,-289"
  },
  EPSG_4261: {
    towgs84: "31,146,47"
  },
  EPSG_4658: {
    towgs84: "-73,46,-86"
  },
  EPSG_4721: {
    towgs84: "265.025,384.929,-194.046"
  },
  EPSG_4222: {
    towgs84: "-136,-108,-292"
  },
  EPSG_4601: {
    towgs84: "-255,-15,71"
  },
  EPSG_4602: {
    towgs84: "725,685,536"
  },
  EPSG_4603: {
    towgs84: "72,213.7,93"
  },
  EPSG_4605: {
    towgs84: "9,183,236"
  },
  EPSG_4621: {
    towgs84: "137,248,-430"
  },
  EPSG_4657: {
    towgs84: "-28,199,5"
  },
  EPSG_4316: {
    towgs84: "103.25,-100.4,-307.19"
  },
  EPSG_4642: {
    towgs84: "-13,-348,292"
  },
  EPSG_4698: {
    towgs84: "145,-187,103"
  },
  EPSG_4192: {
    towgs84: "-206.1,-174.7,-87.7"
  },
  EPSG_4311: {
    towgs84: "-265,120,-358"
  },
  EPSG_4135: {
    towgs84: "58,-283,-182"
  },
  ESRI_104138: {
    towgs84: "198,-226,-347"
  },
  EPSG_4245: {
    towgs84: "-11,851,5"
  },
  EPSG_4142: {
    towgs84: "-125,53,467"
  },
  EPSG_4213: {
    towgs84: "-106,-87,188"
  },
  EPSG_4253: {
    towgs84: "-133,-77,-51"
  },
  EPSG_4129: {
    towgs84: "-132,-110,-335"
  },
  EPSG_4713: {
    towgs84: "-77,-128,142"
  },
  EPSG_4239: {
    towgs84: "217,823,299"
  },
  EPSG_4146: {
    towgs84: "295,736,257"
  },
  EPSG_4155: {
    towgs84: "-83,37,124"
  },
  EPSG_4165: {
    towgs84: "-173,253,27"
  },
  EPSG_4672: {
    towgs84: "175,-38,113"
  },
  EPSG_4236: {
    towgs84: "-637,-549,-203"
  },
  EPSG_4251: {
    towgs84: "-90,40,88"
  },
  EPSG_4271: {
    towgs84: "-2,374,172"
  },
  EPSG_4175: {
    towgs84: "-88,4,101"
  },
  EPSG_4716: {
    towgs84: "298,-304,-375"
  },
  EPSG_4315: {
    towgs84: "-23,259,-9"
  },
  EPSG_4744: {
    towgs84: "-242.2,-144.9,370.3"
  },
  EPSG_4244: {
    towgs84: "-97,787,86"
  },
  EPSG_4293: {
    towgs84: "616,97,-251"
  },
  EPSG_4714: {
    towgs84: "-127,-769,472"
  },
  EPSG_4736: {
    towgs84: "260,12,-147"
  },
  EPSG_6883: {
    towgs84: "-235,-110,393"
  },
  EPSG_6894: {
    towgs84: "-63,176,185"
  },
  EPSG_4205: {
    towgs84: "-43,-163,45"
  },
  EPSG_4256: {
    towgs84: "41,-220,-134"
  },
  EPSG_4262: {
    towgs84: "639,405,60"
  },
  EPSG_4604: {
    towgs84: "174,359,365"
  },
  EPSG_4169: {
    towgs84: "-115,118,426"
  },
  EPSG_4620: {
    towgs84: "-106,-129,165"
  },
  EPSG_4184: {
    towgs84: "-203,141,53"
  },
  EPSG_4616: {
    towgs84: "-289,-124,60"
  },
  EPSG_9403: {
    towgs84: "-307,-92,127"
  },
  EPSG_4684: {
    towgs84: "-133,-321,50"
  },
  EPSG_4708: {
    towgs84: "-491,-22,435"
  },
  EPSG_4707: {
    towgs84: "114,-116,-333"
  },
  EPSG_4709: {
    towgs84: "145,75,-272"
  },
  EPSG_4712: {
    towgs84: "-205,107,53"
  },
  EPSG_4711: {
    towgs84: "124,-234,-25"
  },
  EPSG_4718: {
    towgs84: "230,-199,-752"
  },
  EPSG_4719: {
    towgs84: "211,147,111"
  },
  EPSG_4724: {
    towgs84: "208,-435,-229"
  },
  EPSG_4725: {
    towgs84: "189,-79,-202"
  },
  EPSG_4735: {
    towgs84: "647,1777,-1124"
  },
  EPSG_4722: {
    towgs84: "-794,119,-298"
  },
  EPSG_4728: {
    towgs84: "-307,-92,127"
  },
  EPSG_4734: {
    towgs84: "-632,438,-609"
  },
  EPSG_4727: {
    towgs84: "912,-58,1227"
  },
  EPSG_4729: {
    towgs84: "185,165,42"
  },
  EPSG_4730: {
    towgs84: "170,42,84"
  },
  EPSG_4733: {
    towgs84: "276,-57,149"
  },
  ESRI_37218: {
    towgs84: "230,-199,-752"
  },
  ESRI_37240: {
    towgs84: "-7,215,225"
  },
  ESRI_37221: {
    towgs84: "252,-209,-751"
  },
  ESRI_4305: {
    towgs84: "-123,-206,219"
  },
  ESRI_104139: {
    towgs84: "-73,-247,227"
  },
  EPSG_4748: {
    towgs84: "51,391,-36"
  },
  EPSG_4219: {
    towgs84: "-384,664,-48"
  },
  EPSG_4255: {
    towgs84: "-333,-222,114"
  },
  EPSG_4257: {
    towgs84: "-587.8,519.75,145.76"
  },
  EPSG_4646: {
    towgs84: "-963,510,-359"
  },
  EPSG_6881: {
    towgs84: "-24,-203,268"
  },
  EPSG_6882: {
    towgs84: "-183,-15,273"
  },
  EPSG_4715: {
    towgs84: "-104,-129,239"
  },
  IGNF_RGF93GDD: {
    towgs84: "0,0,0"
  },
  IGNF_RGM04GDD: {
    towgs84: "0,0,0"
  },
  IGNF_RGSPM06GDD: {
    towgs84: "0,0,0"
  },
  IGNF_RGTAAF07GDD: {
    towgs84: "0,0,0"
  },
  IGNF_RGFG95GDD: {
    towgs84: "0,0,0"
  },
  IGNF_RGNCG: {
    towgs84: "0,0,0"
  },
  IGNF_RGPFGDD: {
    towgs84: "0,0,0"
  },
  IGNF_ETRS89G: {
    towgs84: "0,0,0"
  },
  IGNF_RGR92GDD: {
    towgs84: "0,0,0"
  },
  EPSG_4173: {
    towgs84: "0,0,0"
  },
  EPSG_4180: {
    towgs84: "0,0,0"
  },
  EPSG_4619: {
    towgs84: "0,0,0"
  },
  EPSG_4667: {
    towgs84: "0,0,0"
  },
  EPSG_4075: {
    towgs84: "0,0,0"
  },
  EPSG_6706: {
    towgs84: "0,0,0"
  },
  EPSG_7798: {
    towgs84: "0,0,0"
  },
  EPSG_4661: {
    towgs84: "0,0,0"
  },
  EPSG_4669: {
    towgs84: "0,0,0"
  },
  EPSG_8685: {
    towgs84: "0,0,0"
  },
  EPSG_4151: {
    towgs84: "0,0,0"
  },
  EPSG_9702: {
    towgs84: "0,0,0"
  },
  EPSG_4758: {
    towgs84: "0,0,0"
  },
  EPSG_4761: {
    towgs84: "0,0,0"
  },
  EPSG_4765: {
    towgs84: "0,0,0"
  },
  EPSG_8997: {
    towgs84: "0,0,0"
  },
  EPSG_4023: {
    towgs84: "0,0,0"
  },
  EPSG_4670: {
    towgs84: "0,0,0"
  },
  EPSG_4694: {
    towgs84: "0,0,0"
  },
  EPSG_4148: {
    towgs84: "0,0,0"
  },
  EPSG_4163: {
    towgs84: "0,0,0"
  },
  EPSG_4167: {
    towgs84: "0,0,0"
  },
  EPSG_4189: {
    towgs84: "0,0,0"
  },
  EPSG_4190: {
    towgs84: "0,0,0"
  },
  EPSG_4176: {
    towgs84: "0,0,0"
  },
  EPSG_4659: {
    towgs84: "0,0,0"
  },
  EPSG_3824: {
    towgs84: "0,0,0"
  },
  EPSG_3889: {
    towgs84: "0,0,0"
  },
  EPSG_4046: {
    towgs84: "0,0,0"
  },
  EPSG_4081: {
    towgs84: "0,0,0"
  },
  EPSG_4558: {
    towgs84: "0,0,0"
  },
  EPSG_4483: {
    towgs84: "0,0,0"
  },
  EPSG_5013: {
    towgs84: "0,0,0"
  },
  EPSG_5264: {
    towgs84: "0,0,0"
  },
  EPSG_5324: {
    towgs84: "0,0,0"
  },
  EPSG_5354: {
    towgs84: "0,0,0"
  },
  EPSG_5371: {
    towgs84: "0,0,0"
  },
  EPSG_5373: {
    towgs84: "0,0,0"
  },
  EPSG_5381: {
    towgs84: "0,0,0"
  },
  EPSG_5393: {
    towgs84: "0,0,0"
  },
  EPSG_5489: {
    towgs84: "0,0,0"
  },
  EPSG_5593: {
    towgs84: "0,0,0"
  },
  EPSG_6135: {
    towgs84: "0,0,0"
  },
  EPSG_6365: {
    towgs84: "0,0,0"
  },
  EPSG_5246: {
    towgs84: "0,0,0"
  },
  EPSG_7886: {
    towgs84: "0,0,0"
  },
  EPSG_8431: {
    towgs84: "0,0,0"
  },
  EPSG_8427: {
    towgs84: "0,0,0"
  },
  EPSG_8699: {
    towgs84: "0,0,0"
  },
  EPSG_8818: {
    towgs84: "0,0,0"
  },
  EPSG_4757: {
    towgs84: "0,0,0"
  },
  EPSG_9140: {
    towgs84: "0,0,0"
  },
  EPSG_8086: {
    towgs84: "0,0,0"
  },
  EPSG_4686: {
    towgs84: "0,0,0"
  },
  EPSG_4737: {
    towgs84: "0,0,0"
  },
  EPSG_4702: {
    towgs84: "0,0,0"
  },
  EPSG_4747: {
    towgs84: "0,0,0"
  },
  EPSG_4749: {
    towgs84: "0,0,0"
  },
  EPSG_4674: {
    towgs84: "0,0,0"
  },
  EPSG_4755: {
    towgs84: "0,0,0"
  },
  EPSG_4759: {
    towgs84: "0,0,0"
  },
  EPSG_4762: {
    towgs84: "0,0,0"
  },
  EPSG_4763: {
    towgs84: "0,0,0"
  },
  EPSG_4764: {
    towgs84: "0,0,0"
  },
  EPSG_4166: {
    towgs84: "0,0,0"
  },
  EPSG_4170: {
    towgs84: "0,0,0"
  },
  EPSG_5546: {
    towgs84: "0,0,0"
  },
  EPSG_7844: {
    towgs84: "0,0,0"
  },
  EPSG_4818: {
    towgs84: "589,76,480"
  },
  EPSG_10328: {
    towgs84: "0,0,0"
  },
  EPSG_9782: {
    towgs84: "0,0,0"
  },
  EPSG_9777: {
    towgs84: "0,0,0"
  },
  EPSG_10690: {
    towgs84: "0,0,0"
  },
  EPSG_10639: {
    towgs84: "0,0,0"
  },
  EPSG_10739: {
    towgs84: "0,0,0"
  },
  EPSG_7686: {
    towgs84: "0,0,0"
  },
  EPSG_8900: {
    towgs84: "0,0,0"
  },
  EPSG_5886: {
    towgs84: "0,0,0"
  },
  EPSG_7683: {
    towgs84: "0,0,0"
  },
  EPSG_6668: {
    towgs84: "0,0,0"
  },
  EPSG_20046: {
    towgs84: "0,0,0"
  },
  EPSG_10299: {
    towgs84: "0,0,0"
  },
  EPSG_10310: {
    towgs84: "0,0,0"
  },
  EPSG_10475: {
    towgs84: "0,0,0"
  },
  EPSG_4742: {
    towgs84: "0,0,0"
  },
  EPSG_10671: {
    towgs84: "0,0,0"
  },
  EPSG_10762: {
    towgs84: "0,0,0"
  },
  EPSG_10725: {
    towgs84: "0,0,0"
  },
  EPSG_10791: {
    towgs84: "0,0,0"
  },
  EPSG_10800: {
    towgs84: "0,0,0"
  },
  EPSG_10305: {
    towgs84: "0,0,0"
  },
  EPSG_10941: {
    towgs84: "0,0,0"
  },
  EPSG_10968: {
    towgs84: "0,0,0"
  },
  EPSG_10875: {
    towgs84: "0,0,0"
  },
  EPSG_6318: {
    towgs84: "0,0,0"
  },
  EPSG_10910: {
    towgs84: "0,0,0"
  }
};
for (var Rl in mr) {
  var wn = mr[Rl];
  wn.datumName && (mr[wn.datumName] = wn);
}
function Il(e, t, i, r, n, s, o) {
  var a = {};
  return a.datum_type = In, t && (a.datum_type = Uh, a.datum_params = t.map(parseFloat), (a.datum_params[0] !== 0 || a.datum_params[1] !== 0 || a.datum_params[2] !== 0) && (a.datum_type = Be), a.datum_params.length > 3 && (a.datum_params[3] !== 0 || a.datum_params[4] !== 0 || a.datum_params[5] !== 0 || a.datum_params[6] !== 0) && (a.datum_type = ke, a.datum_params[3] *= Oi, a.datum_params[4] *= Oi, a.datum_params[5] *= Oi, a.datum_params[6] = a.datum_params[6] / 1e6 + 1)), o && (a.datum_type = ii, a.grids = o), a.a = i, a.b = r, a.es = n, a.ep2 = s, a;
}
var Qn = {};
function Cl(e, t, i) {
  return t instanceof ArrayBuffer ? Tl(e, t, i) : { ready: Fl(e, t) };
}
function Tl(e, t, i) {
  var r = !0;
  i !== void 0 && i.includeErrorFields === !1 && (r = !1);
  var n = new DataView(t), s = Ol(n), o = Ll(n, s), a = jl(n, o, s, r), l = { header: o, subgrids: a };
  return Qn[e] = l, l;
}
async function Fl(e, t) {
  for (var i = [], r = await t.getImageCount(), n = r - 1; n >= 0; n--) {
    var s = await t.getImage(n), o = await s.readRasters(), a = o, l = [s.getWidth(), s.getHeight()], h = s.getBoundingBox().map(ma), d = typeof s.fileDirectory.getValue == "function" ? s.fileDirectory.getValue("ModelPixelScale") : (
      /** @type {any} */
      s.fileDirectory.ModelPixelScale
    ), u = [d[0], d[1]].map(ma), _ = h[0] + (l[0] - 1) * u[0], m = h[3] - (l[1] - 1) * u[1], p = a[0], w = a[1], b = [];
    for (let v = l[1] - 1; v >= 0; v--)
      for (let N = l[0] - 1; N >= 0; N--) {
        var g = v * l[0] + N;
        b.push([-Se(w[g]), Se(p[g])]);
      }
    i.push({
      del: u,
      lim: l,
      ll: [-_, m],
      cvs: b
    });
  }
  var E = {
    header: {
      nSubgrids: r
    },
    subgrids: i
  };
  return Qn[e] = E, E;
}
function Gl(e) {
  if (e === void 0)
    return null;
  var t = e.split(",");
  return t.map(Dl);
}
function Dl(e) {
  if (e.length === 0)
    return null;
  var t = e[0] === "@";
  return t && (e = e.slice(1)), e === "null" ? { name: "null", mandatory: !t, grid: null, isNull: !0 } : {
    name: e,
    mandatory: !t,
    grid: Qn[e] || null,
    isNull: !1
  };
}
function ma(e) {
  return e * Math.PI / 180;
}
function Se(e) {
  return e / 3600 * Math.PI / 180;
}
function Ol(e) {
  var t = e.getInt32(8, !1);
  return t === 11 ? !1 : (t = e.getInt32(8, !0), t !== 11 && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
}
function Ll(e, t) {
  return {
    nFields: e.getInt32(8, t),
    nSubgridFields: e.getInt32(24, t),
    nSubgrids: e.getInt32(40, t),
    shiftType: Tn(e, 56, 64).trim(),
    fromSemiMajorAxis: e.getFloat64(120, t),
    fromSemiMinorAxis: e.getFloat64(136, t),
    toSemiMajorAxis: e.getFloat64(152, t),
    toSemiMinorAxis: e.getFloat64(168, t)
  };
}
function Tn(e, t, i) {
  return String.fromCharCode.apply(null, new Uint8Array(e.buffer.slice(t, i)));
}
function jl(e, t, i, r) {
  for (var n = 176, s = [], o = 0; o < t.nSubgrids; o++) {
    var a = Bl(e, n, i), l = kl(e, n, a, i, r), h = Math.round(
      1 + (a.upperLongitude - a.lowerLongitude) / a.longitudeInterval
    ), d = Math.round(
      1 + (a.upperLatitude - a.lowerLatitude) / a.latitudeInterval
    );
    s.push({
      ll: [Se(a.lowerLongitude), Se(a.lowerLatitude)],
      del: [Se(a.longitudeInterval), Se(a.latitudeInterval)],
      lim: [h, d],
      count: a.gridNodeCount,
      cvs: $l(l)
    });
    var u = 16;
    r === !1 && (u = 8), n += 176 + a.gridNodeCount * u;
  }
  return s;
}
function $l(e) {
  return e.map(function(t) {
    return [Se(t.longitudeShift), Se(t.latitudeShift)];
  });
}
function Bl(e, t, i) {
  return {
    name: Tn(e, t + 8, t + 16).trim(),
    parent: Tn(e, t + 24, t + 24 + 8).trim(),
    lowerLatitude: e.getFloat64(t + 72, i),
    upperLatitude: e.getFloat64(t + 88, i),
    lowerLongitude: e.getFloat64(t + 104, i),
    upperLongitude: e.getFloat64(t + 120, i),
    latitudeInterval: e.getFloat64(t + 136, i),
    longitudeInterval: e.getFloat64(t + 152, i),
    gridNodeCount: e.getInt32(t + 168, i)
  };
}
function kl(e, t, i, r, n) {
  var s = t + 176, o = 16;
  n === !1 && (o = 8);
  for (var a = [], l = 0; l < i.gridNodeCount; l++) {
    var h = {
      latitudeShift: e.getFloat32(s + l * o, r),
      longitudeShift: e.getFloat32(s + l * o + 4, r)
    };
    n !== !1 && (h.latitudeAccuracy = e.getFloat32(s + l * o + 8, r), h.longitudeAccuracy = e.getFloat32(s + l * o + 12, r)), a.push(h);
  }
  return a;
}
function oe(e, t) {
  if (!(this instanceof oe))
    return new oe(e);
  this.forward = null, this.inverse = null, this.init = null, this.name, this.axis, this.names = null, this.title, t = t || function(h) {
    if (h)
      throw h;
  };
  var i = _l(e);
  if (typeof i != "object") {
    t("Could not parse to valid json: " + e);
    return;
  }
  var r = oe.projections.get(i.projName);
  if (!r) {
    t("Could not get projection name from: " + e);
    return;
  }
  if (i.datumCode && i.datumCode !== "none") {
    var n = Pe(mr, i.datumCode);
    n && (i.datum_params = i.datum_params || (n.towgs84 ? n.towgs84.split(",") : null), i.ellps = n.ellipse, i.datumName = n.datumName ? n.datumName : i.datumCode);
  }
  i.k0 = i.k0 || 1, i.axis = i.axis || "enu", i.ellps = i.ellps || "wgs84", i.lat1 = i.lat1 || i.lat0;
  var s = Nl(i.a, i.b, i.rf, i.ellps, i.sphere), o = Al(s.a, s.b, s.rf, i.R_A), a = Gl(i.nadgrids), l = i.datum || Il(
    i.datumCode,
    i.datum_params,
    s.a,
    s.b,
    o.es,
    o.ep2,
    a
  );
  ga(this, i), ga(this, r), this.a = s.a, this.b = s.b, this.rf = s.rf, this.sphere = s.sphere, this.es = o.es, this.e = o.e, this.ep2 = o.ep2, this.datum = l, "init" in this && typeof this.init == "function" && this.init(), t(null, this);
}
oe.projections = Ml;
oe.projections.start();
function ql(e, t) {
  return e.datum_type !== t.datum_type || e.a !== t.a || Math.abs(e.es - t.es) > 5e-11 ? !1 : e.datum_type === Be ? e.datum_params[0] === t.datum_params[0] && e.datum_params[1] === t.datum_params[1] && e.datum_params[2] === t.datum_params[2] : e.datum_type === ke ? e.datum_params[0] === t.datum_params[0] && e.datum_params[1] === t.datum_params[1] && e.datum_params[2] === t.datum_params[2] && e.datum_params[3] === t.datum_params[3] && e.datum_params[4] === t.datum_params[4] && e.datum_params[5] === t.datum_params[5] && e.datum_params[6] === t.datum_params[6] : !0;
}
function xo(e, t, i) {
  var r = e.x, n = e.y, s = e.z ? e.z : 0, o, a, l, h;
  if (n < -Z && n > -1.001 * Z)
    n = -Z;
  else if (n > Z && n < 1.001 * Z)
    n = Z;
  else {
    if (n < -Z)
      return { x: -1 / 0, y: -1 / 0, z: e.z };
    if (n > Z)
      return { x: 1 / 0, y: 1 / 0, z: e.z };
  }
  return r > Math.PI && (r -= 2 * Math.PI), a = Math.sin(n), h = Math.cos(n), l = a * a, o = i / Math.sqrt(1 - t * l), {
    x: (o + s) * h * Math.cos(r),
    y: (o + s) * h * Math.sin(r),
    z: (o * (1 - t) + s) * a
  };
}
function So(e, t, i, r) {
  var n = 1e-12, s = n * n, o = 30, a, l, h, d, u, _, m, p, w, b, g, E, v, N = e.x, M = e.y, D = e.z ? e.z : 0, j, B, tt;
  if (a = Math.sqrt(N * N + M * M), l = Math.sqrt(N * N + M * M + D * D), a / i < n) {
    if (j = 0, l / i < n)
      return B = Z, tt = -r, {
        x: e.x,
        y: e.y,
        z: e.z
      };
  } else
    j = Math.atan2(M, N);
  h = D / l, d = a / l, u = 1 / Math.sqrt(1 - t * (2 - t) * d * d), p = d * (1 - t) * u, w = h * u, v = 0;
  do
    v++, m = i / Math.sqrt(1 - t * w * w), tt = a * p + D * w - m * (1 - t * w * w), _ = t * m / (m + tt), u = 1 / Math.sqrt(1 - _ * (2 - _) * d * d), b = d * (1 - _) * u, g = h * u, E = g * p - b * w, p = b, w = g;
  while (E * E > s && v < o);
  return B = Math.atan(g / Math.abs(b)), {
    x: j,
    y: B,
    z: tt
  };
}
function Ul(e, t, i) {
  if (t === Be)
    return {
      x: e.x + i[0],
      y: e.y + i[1],
      z: e.z + i[2]
    };
  if (t === ke) {
    var r = i[0], n = i[1], s = i[2], o = i[3], a = i[4], l = i[5], h = i[6];
    return {
      x: h * (e.x - l * e.y + a * e.z) + r,
      y: h * (l * e.x + e.y - o * e.z) + n,
      z: h * (-a * e.x + o * e.y + e.z) + s
    };
  }
}
function Wl(e, t, i) {
  if (t === Be)
    return {
      x: e.x - i[0],
      y: e.y - i[1],
      z: e.z - i[2]
    };
  if (t === ke) {
    var r = i[0], n = i[1], s = i[2], o = i[3], a = i[4], l = i[5], h = i[6], d = (e.x - r) / h, u = (e.y - n) / h, _ = (e.z - s) / h;
    return {
      x: d + l * u - a * _,
      y: -l * d + u + o * _,
      z: a * d - o * u + _
    };
  }
}
function lr(e) {
  return e === Be || e === ke;
}
function zl(e, t, i) {
  if (ql(e, t) || e.datum_type === In || t.datum_type === In)
    return i;
  var r = e.a, n = e.es;
  if (e.datum_type === ii) {
    var s = ba(e, !1, i);
    if (s !== 0)
      return;
    r = la, n = ua;
  }
  var o = t.a, a = t.b, l = t.es;
  if (t.datum_type === ii && (o = la, a = Wh, l = ua), n === l && r === o && !lr(e.datum_type) && !lr(t.datum_type))
    return i;
  if (i = xo(i, n, r), lr(e.datum_type) && (i = Ul(i, e.datum_type, e.datum_params)), lr(t.datum_type) && (i = Wl(i, t.datum_type, t.datum_params)), i = So(i, l, o, a), t.datum_type === ii) {
    var h = ba(t, !0, i);
    if (h !== 0)
      return;
  }
  return i;
}
function ba(e, t, i) {
  if (e.grids === null || e.grids.length === 0)
    return console.log("Grid shift grids not found"), -1;
  var r = { x: -i.x, y: i.y }, n = { x: Number.NaN, y: Number.NaN }, s = [];
  t:
    for (var o = 0; o < e.grids.length; o++) {
      var a = e.grids[o];
      if (s.push(a.name), a.isNull) {
        n = r;
        break;
      }
      if (a.grid === null) {
        if (a.mandatory)
          return console.log("Unable to find mandatory grid '" + a.name + "'"), -1;
        continue;
      }
      for (var l = a.grid.subgrids, h = 0, d = l.length; h < d; h++) {
        var u = l[h], _ = (Math.abs(u.del[1]) + Math.abs(u.del[0])) / 1e4, m = u.ll[0] - _, p = u.ll[1] - _, w = u.ll[0] + (u.lim[0] - 1) * u.del[0] + _, b = u.ll[1] + (u.lim[1] - 1) * u.del[1] + _;
        if (!(p > r.y || m > r.x || b < r.y || w < r.x) && (n = Hl(r, t, u), !isNaN(n.x)))
          break t;
      }
    }
  return isNaN(n.x) ? (console.log("Failed to find a grid shift table for location '" + -r.x * ie + " " + r.y * ie + " tried: '" + s + "'"), -1) : (i.x = -n.x, i.y = n.y, 0);
}
function Hl(e, t, i) {
  var r = { x: Number.NaN, y: Number.NaN };
  if (isNaN(e.x))
    return r;
  var n = { x: e.x, y: e.y };
  n.x -= i.ll[0], n.y -= i.ll[1], n.x = ut(n.x - Math.PI) + Math.PI;
  var s = wa(n, i);
  if (t) {
    if (isNaN(s.x))
      return r;
    s.x = n.x - s.x, s.y = n.y - s.y;
    var o = 9, a = 1e-12, l, h;
    do {
      if (h = wa(s, i), isNaN(h.x)) {
        console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
        break;
      }
      l = { x: n.x - (h.x + s.x), y: n.y - (h.y + s.y) }, s.x += l.x, s.y += l.y;
    } while (o-- && Math.abs(l.x) > a && Math.abs(l.y) > a);
    if (o < 0)
      return console.log("Inverse grid shift iterator failed to converge."), r;
    r.x = ut(s.x + i.ll[0]), r.y = s.y + i.ll[1];
  } else
    isNaN(s.x) || (r.x = e.x + s.x, r.y = e.y + s.y);
  return r;
}
function wa(e, t) {
  var i = { x: e.x / t.del[0], y: e.y / t.del[1] }, r = { x: Math.floor(i.x), y: Math.floor(i.y) }, n = { x: i.x - 1 * r.x, y: i.y - 1 * r.y }, s = { x: Number.NaN, y: Number.NaN }, o;
  if (r.x < 0 || r.x >= t.lim[0] || r.y < 0 || r.y >= t.lim[1])
    return s;
  o = r.y * t.lim[0] + r.x;
  var a = { x: t.cvs[o][0], y: t.cvs[o][1] };
  o++;
  var l = { x: t.cvs[o][0], y: t.cvs[o][1] };
  o += t.lim[0];
  var h = { x: t.cvs[o][0], y: t.cvs[o][1] };
  o--;
  var d = { x: t.cvs[o][0], y: t.cvs[o][1] }, u = n.x * n.y, _ = n.x * (1 - n.y), m = (1 - n.x) * (1 - n.y), p = (1 - n.x) * n.y;
  return s.x = m * a.x + _ * l.x + p * d.x + u * h.x, s.y = m * a.y + _ * l.y + p * d.y + u * h.y, s;
}
var Le = ["x", "y", "z"];
function Ql(e, t) {
  const i = {};
  for (let r = 0, n = e.axis.length; r < n; r++) {
    if (r === 2 && t.z === void 0)
      continue;
    let s = t[Le[r]];
    switch (e.axis[r]) {
      case "e":
        i.x = s;
        break;
      case "w":
        i.x = -s;
        break;
      case "n":
        i.y = s;
        break;
      case "s":
        i.y = -s;
        break;
      case "u":
        i.z = s;
        break;
      case "d":
        i.z = -s;
        break;
      default:
        return null;
    }
  }
  return i;
}
function Vl(e, t) {
  const i = (
    /** @type {import("./core").InterfaceCoordinates} */
    {}
  );
  for (let r = 0, n = e.axis.length; r < n; r++)
    if (!(r === 2 && t.z === void 0))
      switch (e.axis[r]) {
        case "e":
          i[Le[r]] = t.x;
          break;
        case "w":
          i[Le[r]] = -t.x;
          break;
        case "n":
          i[Le[r]] = t.y;
          break;
        case "s":
          i[Le[r]] = -t.y;
          break;
        case "u":
          i[Le[r]] = t.z;
          break;
        case "d":
          i[Le[r]] = -t.z;
          break;
        default:
          return null;
      }
  return i;
}
function Vn(e) {
  var t = {
    x: e[0],
    y: e[1]
  };
  return e.length > 2 && (t.z = e[2]), e.length > 3 && (t.m = e[3]), t;
}
function Xl(e) {
  va(e.x), va(e.y);
}
function va(e) {
  if (typeof Number.isFinite == "function") {
    if (Number.isFinite(e))
      return;
    throw new TypeError("coordinates must be finite numbers");
  }
  if (typeof e != "number" || e !== e || !isFinite(e))
    throw new TypeError("coordinates must be finite numbers");
}
function Kl(e, t) {
  return (e.datum.datum_type === Be || e.datum.datum_type === ke || e.datum.datum_type === ii) && t.datumCode !== "WGS84" || (t.datum.datum_type === Be || t.datum.datum_type === ke || t.datum.datum_type === ii) && e.datumCode !== "WGS84";
}
function Pr(e, t, i, r) {
  var n, s = i.z !== void 0;
  if (Xl(i), e.datum && t.datum && Kl(e, t) && (n = new oe("WGS84"), i = Pr(e, n, i, r), e = n), r && e.axis !== "enu" && (i = Ql(e, i)), e.projName === "longlat")
    i = {
      x: i.x * $t,
      y: i.y * $t,
      z: i.z || 0
    };
  else if (e.to_meter && (i = {
    x: i.x * e.to_meter,
    y: i.y * e.to_meter,
    z: i.z || 0
  }), i = e.inverse(i), !i)
    return;
  if (e.from_greenwich && (i.x += e.from_greenwich), i = zl(e.datum, t.datum, i), !!i)
    return i = /** @type {import('./core').InterfaceCoordinates} */
    i, t.from_greenwich && (i = {
      x: i.x - t.from_greenwich,
      y: i.y,
      z: i.z || 0
    }), t.projName === "longlat" ? i = {
      x: i.x * ie,
      y: i.y * ie,
      z: i.z || 0
    } : (i = t.forward(i), t.to_meter && (i = {
      x: i.x / t.to_meter,
      y: i.y / t.to_meter,
      z: i.z || 0
    })), r && t.axis !== "enu" ? Vl(t, i) : (i && !s && t.projName !== "geocent" && delete i.z, i);
}
function Jl(e, t, i, r) {
  var n;
  return Array.isArray(i) ? n = Vn(i) : n = { x: i.x, y: i.y, z: i.z, m: i.m }, Pr(e, t, n, r);
}
var Ea = oe("WGS84");
function vn(e, t, i, r) {
  var n, s, o;
  return Array.isArray(i) ? (n = Pr(e, t, Vn(i), r) || { x: NaN, y: NaN }, i.length > 2 ? (s = typeof e.name < "u" && e.name === "geocent" || typeof t.name < "u" && t.name === "geocent", s ? typeof n.z == "number" ? (
    /** @type {T} */
    [n.x, n.y, n.z].concat(i.slice(3))
  ) : (
    /** @type {T} */
    [n.x, n.y, i[2]].concat(i.slice(3))
  ) : r && typeof n.z == "number" ? (
    /** @type {T} */
    [n.x, n.y, n.z].concat(i.slice(3))
  ) : (
    /** @type {T} */
    [n.x, n.y].concat(i.slice(2))
  )) : (
    /** @type {T} */
    [n.x, n.y]
  )) : (n = Pr(e, t, { x: i.x, y: i.y, z: i.z, m: i.m }, r) || { x: NaN, y: NaN }, o = Object.keys(i), o.length === 2 || (s = typeof e.name < "u" && e.name === "geocent" || typeof t.name < "u" && t.name === "geocent", o.forEach(function(a) {
    a === "x" || a === "y" || a === "z" && (s || r) || (n[a] = i[a]);
  })), /** @type {T} */
  n);
}
function ur(e) {
  return e instanceof oe ? e : typeof e == "object" && "oProj" in e ? e.oProj : oe(
    /** @type {string | PROJJSONDefinition} */
    e
  );
}
function Yl(e, t, i) {
  var r, n, s = !1, o;
  return typeof t > "u" ? (n = ur(e), r = Ea, s = !0) : (typeof /** @type {?} */
  t.x < "u" || Array.isArray(t)) && (i = /** @type {T} */
  /** @type {?} */
  t, n = ur(e), r = Ea, s = !0), r || (r = ur(e)), n || (n = ur(
    /** @type {string | PROJJSONDefinition | proj } */
    t
  )), i ? vn(r, n, i) : (o = {
    /**
     * @template {TemplateCoordinates} T
     * @param {T} coords
     * @param {boolean=} enforceAxis
     * @returns {T}
     */
    forward: function(a, l) {
      return vn(r, n, a, l);
    },
    /**
     * @template {TemplateCoordinates} T
     * @param {T} coords
     * @param {boolean=} enforceAxis
     * @returns {T}
     */
    inverse: function(a, l) {
      return vn(n, r, a, l);
    }
  }, s && (o.oProj = n), o);
}
var xa = 6, Mo = "AJSAJS", Po = "AFAFAF", ti = 65, te = 73, ae = 79, Ti = 86, Fi = 90;
const Zl = {
  forward: Ao,
  inverse: tu,
  toPoint: No
};
function Ao(e, t) {
  return t = t || 5, ru(eu({
    lat: e[1],
    lon: e[0]
  }), t);
}
function tu(e) {
  var t = Xn(Io(e.toUpperCase()));
  return t.lat && t.lon ? [t.lon, t.lat, t.lon, t.lat] : [t.left, t.bottom, t.right, t.top];
}
function No(e) {
  var t = Xn(Io(e.toUpperCase()));
  return t.lat && t.lon ? [t.lon, t.lat] : [(t.left + t.right) / 2, (t.top + t.bottom) / 2];
}
function En(e) {
  return e * (Math.PI / 180);
}
function Sa(e) {
  return 180 * (e / Math.PI);
}
function eu(e) {
  var t = e.lat, i = e.lon, r = 6378137, n = 669438e-8, s = 0.9996, o, a, l, h, d, u, _, m = En(t), p = En(i), w, b;
  b = Math.floor((i + 180) / 6) + 1, i === 180 && (b = 60), t >= 56 && t < 64 && i >= 3 && i < 12 && (b = 32), t >= 72 && t < 84 && (i >= 0 && i < 9 ? b = 31 : i >= 9 && i < 21 ? b = 33 : i >= 21 && i < 33 ? b = 35 : i >= 33 && i < 42 && (b = 37)), o = (b - 1) * 6 - 180 + 3, w = En(o), a = n / (1 - n), l = r / Math.sqrt(1 - n * Math.sin(m) * Math.sin(m)), h = Math.tan(m) * Math.tan(m), d = a * Math.cos(m) * Math.cos(m), u = Math.cos(m) * (p - w), _ = r * ((1 - n / 4 - 3 * n * n / 64 - 5 * n * n * n / 256) * m - (3 * n / 8 + 3 * n * n / 32 + 45 * n * n * n / 1024) * Math.sin(2 * m) + (15 * n * n / 256 + 45 * n * n * n / 1024) * Math.sin(4 * m) - 35 * n * n * n / 3072 * Math.sin(6 * m));
  var g = s * l * (u + (1 - h + d) * u * u * u / 6 + (5 - 18 * h + h * h + 72 * d - 58 * a) * u * u * u * u * u / 120) + 5e5, E = s * (_ + l * Math.tan(m) * (u * u / 2 + (5 - h + 9 * d + 4 * d * d) * u * u * u * u / 24 + (61 - 58 * h + h * h + 600 * d - 330 * a) * u * u * u * u * u * u / 720));
  return t < 0 && (E += 1e7), {
    northing: Math.round(E),
    easting: Math.round(g),
    zoneNumber: b,
    zoneLetter: iu(t)
  };
}
function Xn(e) {
  var t = e.northing, i = e.easting, r = e.zoneLetter, n = e.zoneNumber;
  if (n < 0 || n > 60)
    return null;
  var s = 0.9996, o = 6378137, a = 669438e-8, l, h = (1 - Math.sqrt(1 - a)) / (1 + Math.sqrt(1 - a)), d, u, _, m, p, w, b, g, E, v = i - 5e5, N = t;
  r < "N" && (N -= 1e7), b = (n - 1) * 6 - 180 + 3, l = a / (1 - a), w = N / s, g = w / (o * (1 - a / 4 - 3 * a * a / 64 - 5 * a * a * a / 256)), E = g + (3 * h / 2 - 27 * h * h * h / 32) * Math.sin(2 * g) + (21 * h * h / 16 - 55 * h * h * h * h / 32) * Math.sin(4 * g) + 151 * h * h * h / 96 * Math.sin(6 * g), d = o / Math.sqrt(1 - a * Math.sin(E) * Math.sin(E)), u = Math.tan(E) * Math.tan(E), _ = l * Math.cos(E) * Math.cos(E), m = o * (1 - a) / Math.pow(1 - a * Math.sin(E) * Math.sin(E), 1.5), p = v / (d * s);
  var M = E - d * Math.tan(E) / m * (p * p / 2 - (5 + 3 * u + 10 * _ - 4 * _ * _ - 9 * l) * p * p * p * p / 24 + (61 + 90 * u + 298 * _ + 45 * u * u - 252 * l - 3 * _ * _) * p * p * p * p * p * p / 720);
  M = Sa(M);
  var D = (p - (1 + 2 * u + _) * p * p * p / 6 + (5 - 2 * _ + 28 * u - 3 * _ * _ + 8 * l + 24 * u * u) * p * p * p * p * p / 120) / Math.cos(E);
  D = b + Sa(D);
  var j;
  if (e.accuracy) {
    var B = Xn({
      northing: e.northing + e.accuracy,
      easting: e.easting + e.accuracy,
      zoneLetter: e.zoneLetter,
      zoneNumber: e.zoneNumber
    });
    j = {
      top: B.lat,
      right: B.lon,
      bottom: M,
      left: D
    };
  } else
    j = {
      lat: M,
      lon: D
    };
  return j;
}
function iu(e) {
  var t = "Z";
  return 84 >= e && e >= 72 ? t = "X" : 72 > e && e >= 64 ? t = "W" : 64 > e && e >= 56 ? t = "V" : 56 > e && e >= 48 ? t = "U" : 48 > e && e >= 40 ? t = "T" : 40 > e && e >= 32 ? t = "S" : 32 > e && e >= 24 ? t = "R" : 24 > e && e >= 16 ? t = "Q" : 16 > e && e >= 8 ? t = "P" : 8 > e && e >= 0 ? t = "N" : 0 > e && e >= -8 ? t = "M" : -8 > e && e >= -16 ? t = "L" : -16 > e && e >= -24 ? t = "K" : -24 > e && e >= -32 ? t = "J" : -32 > e && e >= -40 ? t = "H" : -40 > e && e >= -48 ? t = "G" : -48 > e && e >= -56 ? t = "F" : -56 > e && e >= -64 ? t = "E" : -64 > e && e >= -72 ? t = "D" : -72 > e && e >= -80 && (t = "C"), t;
}
function ru(e, t) {
  var i = "00000" + e.easting, r = "00000" + e.northing;
  return e.zoneNumber + e.zoneLetter + nu(e.easting, e.northing, e.zoneNumber) + i.substr(i.length - 5, t) + r.substr(r.length - 5, t);
}
function nu(e, t, i) {
  var r = Ro(i), n = Math.floor(e / 1e5), s = Math.floor(t / 1e5) % 20;
  return su(n, s, r);
}
function Ro(e) {
  var t = e % xa;
  return t === 0 && (t = xa), t;
}
function su(e, t, i) {
  var r = i - 1, n = Mo.charCodeAt(r), s = Po.charCodeAt(r), o = n + e - 1, a = s + t, l = !1;
  o > Fi && (o = o - Fi + ti - 1, l = !0), (o === te || n < te && o > te || (o > te || n < te) && l) && o++, (o === ae || n < ae && o > ae || (o > ae || n < ae) && l) && (o++, o === te && o++), o > Fi && (o = o - Fi + ti - 1), a > Ti ? (a = a - Ti + ti - 1, l = !0) : l = !1, (a === te || s < te && a > te || (a > te || s < te) && l) && a++, (a === ae || s < ae && a > ae || (a > ae || s < ae) && l) && (a++, a === te && a++), a > Ti && (a = a - Ti + ti - 1);
  var h = String.fromCharCode(o) + String.fromCharCode(a);
  return h;
}
function Io(e) {
  if (e && e.length === 0)
    throw "MGRSPoint coverting from nothing";
  for (var t = e.length, i = null, r = "", n, s = 0; !/[A-Z]/.test(n = e.charAt(s)); ) {
    if (s >= 2)
      throw "MGRSPoint bad conversion from: " + e;
    r += n, s++;
  }
  var o = parseInt(r, 10);
  if (s === 0 || s + 3 > t)
    throw "MGRSPoint bad conversion from: " + e;
  var a = e.charAt(s++);
  if (a <= "A" || a === "B" || a === "Y" || a >= "Z" || a === "I" || a === "O")
    throw "MGRSPoint zone letter " + a + " not handled: " + e;
  i = e.substring(s, s += 2);
  for (var l = Ro(o), h = au(i.charAt(0), l), d = ou(i.charAt(1), l); d < hu(a); )
    d += 2e6;
  var u = t - s;
  if (u % 2 !== 0)
    throw `MGRSPoint has to have an even number 
of digits after the zone letter and two 100km letters - front 
half for easting meters, second half for 
northing meters` + e;
  var _ = u / 2, m = 0, p = 0, w, b, g, E, v;
  return _ > 0 && (w = 1e5 / Math.pow(10, _), b = e.substring(s, s + _), m = parseFloat(b) * w, g = e.substring(s + _), p = parseFloat(g) * w), E = m + h, v = p + d, {
    easting: E,
    northing: v,
    zoneLetter: a,
    zoneNumber: o,
    accuracy: w
  };
}
function au(e, t) {
  for (var i = Mo.charCodeAt(t - 1), r = 1e5, n = !1; i !== e.charCodeAt(0); ) {
    if (i++, i === te && i++, i === ae && i++, i > Fi) {
      if (n)
        throw "Bad character: " + e;
      i = ti, n = !0;
    }
    r += 1e5;
  }
  return r;
}
function ou(e, t) {
  if (e > "V")
    throw "MGRSPoint given invalid Northing " + e;
  for (var i = Po.charCodeAt(t - 1), r = 0, n = !1; i !== e.charCodeAt(0); ) {
    if (i++, i === te && i++, i === ae && i++, i > Ti) {
      if (n)
        throw "Bad character: " + e;
      i = ti, n = !0;
    }
    r += 1e5;
  }
  return r;
}
function hu(e) {
  var t;
  switch (e) {
    case "C":
      t = 11e5;
      break;
    case "D":
      t = 2e6;
      break;
    case "E":
      t = 28e5;
      break;
    case "F":
      t = 37e5;
      break;
    case "G":
      t = 46e5;
      break;
    case "H":
      t = 55e5;
      break;
    case "J":
      t = 64e5;
      break;
    case "K":
      t = 73e5;
      break;
    case "L":
      t = 82e5;
      break;
    case "M":
      t = 91e5;
      break;
    case "N":
      t = 0;
      break;
    case "P":
      t = 8e5;
      break;
    case "Q":
      t = 17e5;
      break;
    case "R":
      t = 26e5;
      break;
    case "S":
      t = 35e5;
      break;
    case "T":
      t = 44e5;
      break;
    case "U":
      t = 53e5;
      break;
    case "V":
      t = 62e5;
      break;
    case "W":
      t = 7e6;
      break;
    case "X":
      t = 79e5;
      break;
    default:
      t = -1;
  }
  if (t >= 0)
    return t;
  throw "Invalid zone letter: " + e;
}
function ai(e, t, i) {
  if (!(this instanceof ai))
    return new ai(e, t, i);
  if (Array.isArray(e))
    this.x = e[0], this.y = e[1], this.z = e[2] || 0;
  else if (typeof e == "object")
    this.x = e.x, this.y = e.y, this.z = e.z || 0;
  else if (typeof e == "string" && typeof t > "u") {
    var r = e.split(",");
    this.x = parseFloat(r[0]), this.y = parseFloat(r[1]), this.z = parseFloat(r[2]) || 0;
  } else
    this.x = e, this.y = t, this.z = i || 0;
  console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
}
ai.fromMGRS = function(e) {
  return new ai(No(e));
};
ai.prototype.toMGRS = function(e) {
  return Ao([this.x, this.y], e);
};
var lu = 1, uu = 0.25, Ma = 0.046875, Pa = 0.01953125, Aa = 0.01068115234375, fu = 0.75, cu = 0.46875, du = 0.013020833333333334, _u = 0.007120768229166667, pu = 0.3645833333333333, gu = 0.005696614583333333, yu = 0.3076171875;
function Kn(e) {
  var t = [];
  t[0] = lu - e * (uu + e * (Ma + e * (Pa + e * Aa))), t[1] = e * (fu - e * (Ma + e * (Pa + e * Aa)));
  var i = e * e;
  return t[2] = i * (cu - e * (du + e * _u)), i *= e, t[3] = i * (pu - e * gu), t[4] = i * e * yu, t;
}
function li(e, t, i, r) {
  return i *= t, t *= t, r[0] * e - i * (r[1] + t * (r[2] + t * (r[3] + t * r[4])));
}
var mu = 20;
function Jn(e, t, i) {
  for (var r = 1 / (1 - t), n = e, s = mu; s; --s) {
    var o = Math.sin(n), a = 1 - t * o * o;
    if (a = (li(n, o, Math.cos(n), i) - e) * (a * Math.sqrt(a)) * r, n -= a, Math.abs(a) < lt)
      return n;
  }
  return n;
}
function bu() {
  this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.es && (this.en = Kn(this.es), this.ml0 = li(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
}
function wu(e) {
  var t = e.x, i = e.y, r = ut(t - this.long0, this.over), n, s, o, a = Math.sin(i), l = Math.cos(i);
  if (this.es) {
    var d = l * r, u = Math.pow(d, 2), _ = this.ep2 * Math.pow(l, 2), m = Math.pow(_, 2), p = Math.abs(l) > lt ? Math.tan(i) : 0, w = Math.pow(p, 2), b = Math.pow(w, 2);
    n = 1 - this.es * Math.pow(a, 2), d = d / Math.sqrt(n);
    var g = li(i, a, l, this.en);
    s = this.a * (this.k0 * d * (1 + u / 6 * (1 - w + _ + u / 20 * (5 - 18 * w + b + 14 * _ - 58 * w * _ + u / 42 * (61 + 179 * b - b * w - 479 * w))))) + this.x0, o = this.a * (this.k0 * (g - this.ml0 + a * r * d / 2 * (1 + u / 12 * (5 - w + 9 * _ + 4 * m + u / 30 * (61 + b - 58 * w + 270 * _ - 330 * w * _ + u / 56 * (1385 + 543 * b - b * w - 3111 * w)))))) + this.y0;
  } else {
    var h = l * Math.sin(r);
    if (Math.abs(Math.abs(h) - 1) < lt)
      return 93;
    if (s = 0.5 * this.a * this.k0 * Math.log((1 + h) / (1 - h)) + this.x0, o = l * Math.cos(r) / Math.sqrt(1 - Math.pow(h, 2)), h = Math.abs(o), h >= 1) {
      if (h - 1 > lt)
        return 93;
      o = 0;
    } else
      o = Math.acos(o);
    i < 0 && (o = -o), o = this.a * this.k0 * (o - this.lat0) + this.y0;
  }
  return e.x = s, e.y = o, e;
}
function vu(e) {
  var t, i, r, n, s = (e.x - this.x0) * (1 / this.a), o = (e.y - this.y0) * (1 / this.a);
  if (this.es)
    if (t = this.ml0 + o / this.k0, i = Jn(t, this.es, this.en), Math.abs(i) < Z) {
      var u = Math.sin(i), _ = Math.cos(i), m = Math.abs(_) > lt ? Math.tan(i) : 0, p = this.ep2 * Math.pow(_, 2), w = Math.pow(p, 2), b = Math.pow(m, 2), g = Math.pow(b, 2);
      t = 1 - this.es * Math.pow(u, 2);
      var E = s * Math.sqrt(t) / this.k0, v = Math.pow(E, 2);
      t = t * m, r = i - t * v / (1 - this.es) * 0.5 * (1 - v / 12 * (5 + 3 * b - 9 * p * b + p - 4 * w - v / 30 * (61 + 90 * b - 252 * p * b + 45 * g + 46 * p - v / 56 * (1385 + 3633 * b + 4095 * g + 1574 * g * b)))), n = ut(this.long0 + E * (1 - v / 6 * (1 + 2 * b + p - v / 20 * (5 + 28 * b + 24 * g + 8 * p * b + 6 * p - v / 42 * (61 + 662 * b + 1320 * g + 720 * g * b)))) / _, this.over);
    } else
      r = Z * Qi(o), n = 0;
  else {
    var a = Math.exp(s / this.k0), l = 0.5 * (a - 1 / a), h = this.lat0 + o / this.k0, d = Math.cos(h);
    t = Math.sqrt((1 - Math.pow(d, 2)) / (1 + Math.pow(l, 2))), r = Math.asin(t), o < 0 && (r = -r), l === 0 && d === 0 ? n = 0 : n = ut(Math.atan2(l, d) + this.long0, this.over);
  }
  return e.x = n, e.y = r, e;
}
var Eu = ["Fast_Transverse_Mercator", "Fast Transverse Mercator"];
const br = {
  init: bu,
  forward: wu,
  inverse: vu,
  names: Eu
};
function Co(e) {
  var t = Math.exp(e);
  return t = (t - 1 / t) / 2, t;
}
function ee(e, t) {
  e = Math.abs(e), t = Math.abs(t);
  var i = Math.max(e, t), r = Math.min(e, t) / (i || 1);
  return i * Math.sqrt(1 + Math.pow(r, 2));
}
function xu(e) {
  var t = 1 + e, i = t - 1;
  return i === 0 ? e : e * Math.log(t) / i;
}
function Su(e) {
  var t = Math.abs(e);
  return t = xu(t * (1 + t / (ee(1, t) + 1))), e < 0 ? -t : t;
}
function Yn(e, t) {
  for (var i = 2 * Math.cos(2 * t), r = e.length - 1, n = e[r], s = 0, o; --r >= 0; )
    o = -s + i * n + e[r], s = n, n = o;
  return t + o * Math.sin(2 * t);
}
function Mu(e, t) {
  for (var i = 2 * Math.cos(t), r = e.length - 1, n = e[r], s = 0, o; --r >= 0; )
    o = -s + i * n + e[r], s = n, n = o;
  return Math.sin(t) * o;
}
function Pu(e) {
  var t = Math.exp(e);
  return t = (t + 1 / t) / 2, t;
}
function To(e, t, i) {
  for (var r = Math.sin(t), n = Math.cos(t), s = Co(i), o = Pu(i), a = 2 * n * o, l = -2 * r * s, h = e.length - 1, d = e[h], u = 0, _ = 0, m = 0, p, w; --h >= 0; )
    p = _, w = u, _ = d, u = m, d = -p + a * _ - l * u + e[h], m = -w + l * _ + a * u;
  return a = r * o, l = n * s, [a * d - l * m, a * m + l * d];
}
function Au() {
  if (!this.approx && (isNaN(this.es) || this.es <= 0))
    throw new Error('Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION["Fast_Transverse_Mercator"] in the WKT.');
  this.approx && (br.init.apply(this), this.forward = br.forward, this.inverse = br.inverse), this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
  var e = this.es / (1 + Math.sqrt(1 - this.es)), t = e / (2 - e), i = t;
  this.cgb[0] = t * (2 + t * (-2 / 3 + t * (-2 + t * (116 / 45 + t * (26 / 45 + t * (-2854 / 675)))))), this.cbg[0] = t * (-2 + t * (2 / 3 + t * (4 / 3 + t * (-82 / 45 + t * (32 / 45 + t * (4642 / 4725)))))), i = i * t, this.cgb[1] = i * (7 / 3 + t * (-8 / 5 + t * (-227 / 45 + t * (2704 / 315 + t * (2323 / 945))))), this.cbg[1] = i * (5 / 3 + t * (-16 / 15 + t * (-13 / 9 + t * (904 / 315 + t * (-1522 / 945))))), i = i * t, this.cgb[2] = i * (56 / 15 + t * (-136 / 35 + t * (-1262 / 105 + t * (73814 / 2835)))), this.cbg[2] = i * (-26 / 15 + t * (34 / 21 + t * (8 / 5 + t * (-12686 / 2835)))), i = i * t, this.cgb[3] = i * (4279 / 630 + t * (-332 / 35 + t * (-399572 / 14175))), this.cbg[3] = i * (1237 / 630 + t * (-12 / 5 + t * (-24832 / 14175))), i = i * t, this.cgb[4] = i * (4174 / 315 + t * (-144838 / 6237)), this.cbg[4] = i * (-734 / 315 + t * (109598 / 31185)), i = i * t, this.cgb[5] = i * (601676 / 22275), this.cbg[5] = i * (444337 / 155925), i = Math.pow(t, 2), this.Qn = this.k0 / (1 + t) * (1 + i * (1 / 4 + i * (1 / 64 + i / 256))), this.utg[0] = t * (-0.5 + t * (2 / 3 + t * (-37 / 96 + t * (1 / 360 + t * (81 / 512 + t * (-96199 / 604800)))))), this.gtu[0] = t * (0.5 + t * (-2 / 3 + t * (5 / 16 + t * (41 / 180 + t * (-127 / 288 + t * (7891 / 37800)))))), this.utg[1] = i * (-1 / 48 + t * (-1 / 15 + t * (437 / 1440 + t * (-46 / 105 + t * (1118711 / 3870720))))), this.gtu[1] = i * (13 / 48 + t * (-3 / 5 + t * (557 / 1440 + t * (281 / 630 + t * (-1983433 / 1935360))))), i = i * t, this.utg[2] = i * (-17 / 480 + t * (37 / 840 + t * (209 / 4480 + t * (-5569 / 90720)))), this.gtu[2] = i * (61 / 240 + t * (-103 / 140 + t * (15061 / 26880 + t * (167603 / 181440)))), i = i * t, this.utg[3] = i * (-4397 / 161280 + t * (11 / 504 + t * (830251 / 7257600))), this.gtu[3] = i * (49561 / 161280 + t * (-179 / 168 + t * (6601661 / 7257600))), i = i * t, this.utg[4] = i * (-4583 / 161280 + t * (108847 / 3991680)), this.gtu[4] = i * (34729 / 80640 + t * (-3418889 / 1995840)), i = i * t, this.utg[5] = i * (-20648693 / 638668800), this.gtu[5] = i * (212378941 / 319334400);
  var r = Yn(this.cbg, this.lat0);
  this.Zb = -this.Qn * (r + Mu(this.gtu, 2 * r));
}
function Nu(e) {
  var t = ut(e.x - this.long0, this.over), i = e.y;
  i = Yn(this.cbg, i);
  var r = Math.sin(i), n = Math.cos(i), s = Math.sin(t), o = Math.cos(t);
  i = Math.atan2(r, o * n), t = Math.atan2(s * n, ee(r, n * o)), t = Su(Math.tan(t));
  var a = To(this.gtu, 2 * i, 2 * t);
  i = i + a[0], t = t + a[1];
  var l, h;
  return Math.abs(t) <= 2.623395162778 ? (l = this.a * (this.Qn * t) + this.x0, h = this.a * (this.Qn * i + this.Zb) + this.y0) : (l = 1 / 0, h = 1 / 0), e.x = l, e.y = h, e;
}
function Ru(e) {
  var t = (e.x - this.x0) * (1 / this.a), i = (e.y - this.y0) * (1 / this.a);
  i = (i - this.Zb) / this.Qn, t = t / this.Qn;
  var r, n;
  if (Math.abs(t) <= 2.623395162778) {
    var s = To(this.utg, 2 * i, 2 * t);
    i = i + s[0], t = t + s[1], t = Math.atan(Co(t));
    var o = Math.sin(i), a = Math.cos(i), l = Math.sin(t), h = Math.cos(t);
    i = Math.atan2(o * h, ee(l, h * a)), t = Math.atan2(l, h * a), r = ut(t + this.long0, this.over), n = Yn(this.cgb, i);
  } else
    r = 1 / 0, n = 1 / 0;
  return e.x = r, e.y = n, e;
}
var Iu = ["Extended_Transverse_Mercator", "Extended Transverse Mercator", "etmerc", "Transverse_Mercator", "Transverse Mercator", "Gauss Kruger", "Gauss_Kruger", "tmerc"];
const wr = {
  init: Au,
  forward: Nu,
  inverse: Ru,
  names: Iu
};
function Cu(e, t) {
  if (e === void 0) {
    if (e = Math.floor((ut(t) + Math.PI) * 30 / Math.PI) + 1, e < 0)
      return 0;
    if (e > 60)
      return 60;
  }
  return e;
}
var Tu = "etmerc";
function Fu() {
  var e = Cu(this.zone, this.long0);
  if (e === void 0)
    throw new Error("unknown utm zone");
  this.lat0 = 0, this.long0 = (6 * Math.abs(e) - 183) * $t, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = 0.9996, wr.init.apply(this), this.forward = wr.forward, this.inverse = wr.inverse;
}
var Gu = ["Universal Transverse Mercator System", "utm"];
const Du = {
  init: Fu,
  names: Gu,
  dependsOn: Tu
};
function Zn(e, t) {
  return Math.pow((1 - e) / (1 + e), t);
}
var Ou = 20;
function Lu() {
  var e = Math.sin(this.lat0), t = Math.cos(this.lat0);
  t *= t, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * e * e), this.C = Math.sqrt(1 + this.es * t * t / (1 - this.es)), this.phic0 = Math.asin(e / this.C), this.ratexp = 0.5 * this.C * this.e, this.K = Math.tan(0.5 * this.phic0 + It) / (Math.pow(Math.tan(0.5 * this.lat0 + It), this.C) * Zn(this.e * e, this.ratexp));
}
function ju(e) {
  var t = e.x, i = e.y;
  return e.y = 2 * Math.atan(this.K * Math.pow(Math.tan(0.5 * i + It), this.C) * Zn(this.e * Math.sin(i), this.ratexp)) - Z, e.x = this.C * t, e;
}
function $u(e) {
  for (var t = 1e-14, i = e.x / this.C, r = e.y, n = Math.pow(Math.tan(0.5 * r + It) / this.K, 1 / this.C), s = Ou; s > 0 && (r = 2 * Math.atan(n * Zn(this.e * Math.sin(e.y), -0.5 * this.e)) - Z, !(Math.abs(r - e.y) < t)); --s)
    e.y = r;
  return s ? (e.x = i, e.y = r, e) : null;
}
const ts = {
  init: Lu,
  forward: ju,
  inverse: $u
};
function Bu() {
  ts.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
}
function ku(e) {
  var t, i, r, n;
  return e.x = ut(e.x - this.long0, this.over), ts.forward.apply(this, [e]), t = Math.sin(e.y), i = Math.cos(e.y), r = Math.cos(e.x), n = this.k0 * this.R2 / (1 + this.sinc0 * t + this.cosc0 * i * r), e.x = n * i * Math.sin(e.x), e.y = n * (this.cosc0 * t - this.sinc0 * i * r), e.x = this.a * e.x + this.x0, e.y = this.a * e.y + this.y0, e;
}
function qu(e) {
  var t, i, r, n, s;
  if (e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a, e.x /= this.k0, e.y /= this.k0, s = ee(e.x, e.y)) {
    var o = 2 * Math.atan2(s, this.R2);
    t = Math.sin(o), i = Math.cos(o), n = Math.asin(i * this.sinc0 + e.y * t * this.cosc0 / s), r = Math.atan2(e.x * t, s * this.cosc0 * i - e.y * this.sinc0 * t);
  } else
    n = this.phic0, r = 0;
  return e.x = r, e.y = n, ts.inverse.apply(this, [e]), e.x = ut(e.x + this.long0, this.over), e;
}
var Uu = ["Stereographic_North_Pole", "Oblique_Stereographic", "sterea", "Oblique Stereographic Alternative", "Double_Stereographic"];
const Wu = {
  init: Bu,
  forward: ku,
  inverse: qu,
  names: Uu
};
function es(e, t, i) {
  return t *= i, Math.tan(0.5 * (Z + e)) * Math.pow((1 - t) / (1 + t), 0.5 * i);
}
function zu() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= lt && (this.k0 = 0.5 * (1 + Qi(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= lt && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= lt && Math.abs(Math.cos(this.lat_ts)) > lt && (this.k0 = 0.5 * this.cons * de(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / le(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = de(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(es(this.lat0, this.sinlat0, this.e)) - Z, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
}
function Hu(e) {
  var t = e.x, i = e.y, r = Math.sin(i), n = Math.cos(i), s, o, a, l, h, d, u = ut(t - this.long0, this.over);
  return Math.abs(Math.abs(t - this.long0) - Math.PI) <= lt && Math.abs(i + this.lat0) <= lt ? (e.x = NaN, e.y = NaN, e) : this.sphere ? (s = 2 * this.k0 / (1 + this.sinlat0 * r + this.coslat0 * n * Math.cos(u)), e.x = this.a * s * n * Math.sin(u) + this.x0, e.y = this.a * s * (this.coslat0 * r - this.sinlat0 * n * Math.cos(u)) + this.y0, e) : (o = 2 * Math.atan(es(i, r, this.e)) - Z, l = Math.cos(o), a = Math.sin(o), Math.abs(this.coslat0) <= lt ? (h = le(this.e, i * this.con, this.con * r), d = 2 * this.a * this.k0 * h / this.cons, e.x = this.x0 + d * Math.sin(t - this.long0), e.y = this.y0 - this.con * d * Math.cos(t - this.long0), e) : (Math.abs(this.sinlat0) < lt ? (s = 2 * this.a * this.k0 / (1 + l * Math.cos(u)), e.y = s * a) : (s = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * a + this.cosX0 * l * Math.cos(u))), e.y = s * (this.cosX0 * a - this.sinX0 * l * Math.cos(u)) + this.y0), e.x = s * l * Math.sin(u) + this.x0, e));
}
function Qu(e) {
  e.x -= this.x0, e.y -= this.y0;
  var t, i, r, n, s, o = Math.sqrt(e.x * e.x + e.y * e.y);
  if (this.sphere) {
    var a = 2 * Math.atan(o / (2 * this.a * this.k0));
    return t = this.long0, i = this.lat0, o <= lt ? (e.x = t, e.y = i, e) : (i = Math.asin(Math.cos(a) * this.sinlat0 + e.y * Math.sin(a) * this.coslat0 / o), Math.abs(this.coslat0) < lt ? this.lat0 > 0 ? t = ut(this.long0 + Math.atan2(e.x, -1 * e.y), this.over) : t = ut(this.long0 + Math.atan2(e.x, e.y), this.over) : t = ut(this.long0 + Math.atan2(e.x * Math.sin(a), o * this.coslat0 * Math.cos(a) - e.y * this.sinlat0 * Math.sin(a)), this.over), e.x = t, e.y = i, e);
  } else if (Math.abs(this.coslat0) <= lt) {
    if (o <= lt)
      return i = this.lat0, t = this.long0, e.x = t, e.y = i, e;
    e.x *= this.con, e.y *= this.con, r = o * this.cons / (2 * this.a * this.k0), i = this.con * Wi(this.e, r), t = this.con * ut(this.con * this.long0 + Math.atan2(e.x, -1 * e.y), this.over);
  } else
    n = 2 * Math.atan(o * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), t = this.long0, o <= lt ? s = this.X0 : (s = Math.asin(Math.cos(n) * this.sinX0 + e.y * Math.sin(n) * this.cosX0 / o), t = ut(this.long0 + Math.atan2(e.x * Math.sin(n), o * this.cosX0 * Math.cos(n) - e.y * this.sinX0 * Math.sin(n)), this.over)), i = -1 * Wi(this.e, Math.tan(0.5 * (Z + s)));
  return e.x = t, e.y = i, e;
}
var Vu = ["stere", "Stereographic_South_Pole", "Polar_Stereographic_variant_A", "Polar_Stereographic_variant_B", "Polar_Stereographic"];
const Xu = {
  init: zu,
  forward: Hu,
  inverse: Qu,
  names: Vu,
  ssfn_: es
};
function Ku() {
  var e = this.lat0;
  this.lambda0 = this.long0;
  var t = Math.sin(e), i = this.a, r = this.rf, n = 1 / r, s = 2 * n - Math.pow(n, 2), o = this.e = Math.sqrt(s);
  this.R = this.k0 * i * Math.sqrt(1 - s) / (1 - s * Math.pow(t, 2)), this.alpha = Math.sqrt(1 + s / (1 - s) * Math.pow(Math.cos(e), 4)), this.b0 = Math.asin(t / this.alpha);
  var a = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), l = Math.log(Math.tan(Math.PI / 4 + e / 2)), h = Math.log((1 + o * t) / (1 - o * t));
  this.K = a - this.alpha * l + this.alpha * o / 2 * h;
}
function Ju(e) {
  var t = Math.log(Math.tan(Math.PI / 4 - e.y / 2)), i = this.e / 2 * Math.log((1 + this.e * Math.sin(e.y)) / (1 - this.e * Math.sin(e.y))), r = -this.alpha * (t + i) + this.K, n = 2 * (Math.atan(Math.exp(r)) - Math.PI / 4), s = this.alpha * (e.x - this.lambda0), o = Math.atan(Math.sin(s) / (Math.sin(this.b0) * Math.tan(n) + Math.cos(this.b0) * Math.cos(s))), a = Math.asin(Math.cos(this.b0) * Math.sin(n) - Math.sin(this.b0) * Math.cos(n) * Math.cos(s));
  return e.y = this.R / 2 * Math.log((1 + Math.sin(a)) / (1 - Math.sin(a))) + this.y0, e.x = this.R * o + this.x0, e;
}
function Yu(e) {
  for (var t = e.x - this.x0, i = e.y - this.y0, r = t / this.R, n = 2 * (Math.atan(Math.exp(i / this.R)) - Math.PI / 4), s = Math.asin(Math.cos(this.b0) * Math.sin(n) + Math.sin(this.b0) * Math.cos(n) * Math.cos(r)), o = Math.atan(Math.sin(r) / (Math.cos(this.b0) * Math.cos(r) - Math.sin(this.b0) * Math.tan(n))), a = this.lambda0 + o / this.alpha, l = 0, h = s, d = -1e3, u = 0; Math.abs(h - d) > 1e-7; ) {
    if (++u > 20)
      return;
    l = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + s / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(h)) / 2)), d = h, h = 2 * Math.atan(Math.exp(l)) - Math.PI / 2;
  }
  return e.x = a, e.y = h, e;
}
var Zu = ["somerc"];
const tf = {
  init: Ku,
  forward: Ju,
  inverse: Yu,
  names: Zu
};
var Xe = 1e-7;
function ef(e) {
  var t = ["Hotine_Oblique_Mercator", "Hotine_Oblique_Mercator_variant_A", "Hotine_Oblique_Mercator_Azimuth_Natural_Origin"], i = typeof e.projName == "object" ? Object.keys(e.projName)[0] : e.projName;
  return "no_uoff" in e || "no_off" in e || t.indexOf(i) !== -1 || t.indexOf(vo(i)) !== -1;
}
function rf() {
  var e, t, i, r, n, s, o, a, l, h, d = 0, u, _ = 0, m = 0, p = 0, w = 0, b = 0, g = 0;
  this.no_off = ef(this), this.no_rot = "no_rot" in this;
  var E = !1;
  "alpha" in this && (E = !0);
  var v = !1;
  if ("rectified_grid_angle" in this && (v = !0), E && (g = this.alpha), v && (d = this.rectified_grid_angle, E || (g = 0, E = !0)), E || v)
    _ = this.longc;
  else if (m = this.long1, w = this.lat1, p = this.long2, b = this.lat2, Math.abs(w - b) <= Xe || (e = Math.abs(w)) <= Xe || Math.abs(e - Z) <= Xe || Math.abs(Math.abs(this.lat0) - Z) <= Xe || Math.abs(Math.abs(b) - Z) <= Xe)
    throw new Error();
  var N = 1 - this.es;
  t = Math.sqrt(N), Math.abs(this.lat0) > lt ? (a = Math.sin(this.lat0), i = Math.cos(this.lat0), e = 1 - this.es * a * a, this.B = i * i, this.B = Math.sqrt(1 + this.es * this.B * this.B / N), this.A = this.B * this.k0 * t / e, r = this.B * t / (i * Math.sqrt(e)), n = r * r - 1, n <= 0 ? n = 0 : (n = Math.sqrt(n), this.lat0 < 0 && (n = -n)), this.E = n += r, this.E *= Math.pow(le(this.e, this.lat0, a), this.B)) : (this.B = 1 / t, this.A = this.k0, this.E = r = n = 1), E || v ? (E ? (u = Math.asin(Math.sin(g) / r), v || (d = g)) : (u = d, g = Math.asin(r * Math.sin(u))), this.lam0 = _ - Math.asin(0.5 * (n - 1 / n) * Math.tan(u)) / this.B) : (s = Math.pow(le(this.e, w, Math.sin(w)), this.B), o = Math.pow(le(this.e, b, Math.sin(b)), this.B), n = this.E / s, l = (o - s) / (o + s), h = this.E * this.E, h = (h - o * s) / (h + o * s), e = m - p, e < -Math.PI ? p -= qi : e > Math.PI && (p += qi), this.lam0 = ut(0.5 * (m + p) - Math.atan(h * Math.tan(0.5 * this.B * (m - p)) / l) / this.B, this.over), u = Math.atan(2 * Math.sin(this.B * ut(m - this.lam0, this.over)) / (n - 1 / n)), d = g = Math.asin(r * Math.sin(u))), this.singam = Math.sin(u), this.cosgam = Math.cos(u), this.sinrot = Math.sin(d), this.cosrot = Math.cos(d), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(r * r - 1) / Math.cos(g))), this.lat0 < 0 && (this.u_0 = -this.u_0)), n = 0.5 * u, this.v_pole_n = this.ArB * Math.log(Math.tan(It - n)), this.v_pole_s = this.ArB * Math.log(Math.tan(It + n));
}
function nf(e) {
  var t = {}, i, r, n, s, o, a, l, h;
  if (e.x = e.x - this.lam0, Math.abs(Math.abs(e.y) - Z) > lt) {
    if (o = this.E / Math.pow(le(this.e, e.y, Math.sin(e.y)), this.B), a = 1 / o, i = 0.5 * (o - a), r = 0.5 * (o + a), s = Math.sin(this.B * e.x), n = (i * this.singam - s * this.cosgam) / r, Math.abs(Math.abs(n) - 1) < lt)
      throw new Error();
    h = 0.5 * this.ArB * Math.log((1 - n) / (1 + n)), a = Math.cos(this.B * e.x), Math.abs(a) < Xe ? l = this.A * e.x : l = this.ArB * Math.atan2(i * this.cosgam + s * this.singam, a);
  } else
    h = e.y > 0 ? this.v_pole_n : this.v_pole_s, l = this.ArB * e.y;
  return this.no_rot ? (t.x = l, t.y = h) : (l -= this.u_0, t.x = h * this.cosrot + l * this.sinrot, t.y = l * this.cosrot - h * this.sinrot), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function sf(e) {
  var t, i, r, n, s, o, a, l = {};
  if (e.x = (e.x - this.x0) * (1 / this.a), e.y = (e.y - this.y0) * (1 / this.a), this.no_rot ? (i = e.y, t = e.x) : (i = e.x * this.cosrot - e.y * this.sinrot, t = e.y * this.cosrot + e.x * this.sinrot + this.u_0), r = Math.exp(-this.BrA * i), n = 0.5 * (r - 1 / r), s = 0.5 * (r + 1 / r), o = Math.sin(this.BrA * t), a = (o * this.cosgam + n * this.singam) / s, Math.abs(Math.abs(a) - 1) < lt)
    l.x = 0, l.y = a < 0 ? -Z : Z;
  else {
    if (l.y = this.E / Math.sqrt((1 + a) / (1 - a)), l.y = Wi(this.e, Math.pow(l.y, 1 / this.B)), l.y === 1 / 0)
      throw new Error();
    l.x = -this.rB * Math.atan2(n * this.cosgam - o * this.singam, Math.cos(this.BrA * t));
  }
  return l.x += this.lam0, l;
}
var af = ["Hotine_Oblique_Mercator", "Hotine Oblique Mercator", "Hotine_Oblique_Mercator_variant_A", "Hotine_Oblique_Mercator_Variant_B", "Hotine_Oblique_Mercator_Azimuth_Natural_Origin", "Hotine_Oblique_Mercator_Two_Point_Natural_Origin", "Hotine_Oblique_Mercator_Azimuth_Center", "Oblique_Mercator", "omerc"];
const of = {
  init: rf,
  forward: nf,
  inverse: sf,
  names: af
};
function hf() {
  if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < lt)) {
    var e = this.b / this.a;
    this.e = Math.sqrt(1 - e * e);
    var t = Math.sin(this.lat1), i = Math.cos(this.lat1), r = de(this.e, t, i), n = le(this.e, this.lat1, t), s = Math.sin(this.lat2), o = Math.cos(this.lat2), a = de(this.e, s, o), l = le(this.e, this.lat2, s), h = Math.abs(Math.abs(this.lat0) - Z) < lt ? 0 : le(this.e, this.lat0, Math.sin(this.lat0));
    Math.abs(this.lat1 - this.lat2) > lt ? this.ns = Math.log(r / a) / Math.log(n / l) : this.ns = t, isNaN(this.ns) && (this.ns = t), this.f0 = r / (this.ns * Math.pow(n, this.ns)), this.rh = this.a * this.f0 * Math.pow(h, this.ns), this.title || (this.title = "Lambert Conformal Conic");
  }
}
function lf(e) {
  var t = e.x, i = e.y;
  Math.abs(2 * Math.abs(i) - Math.PI) <= lt && (i = Qi(i) * (Z - 2 * lt));
  var r = Math.abs(Math.abs(i) - Z), n, s;
  if (r > lt)
    n = le(this.e, i, Math.sin(i)), s = this.a * this.f0 * Math.pow(n, this.ns);
  else {
    if (r = i * this.ns, r <= 0)
      return null;
    s = 0;
  }
  var o = this.ns * ut(t - this.long0, this.over);
  return e.x = this.k0 * (s * Math.sin(o)) + this.x0, e.y = this.k0 * (this.rh - s * Math.cos(o)) + this.y0, e;
}
function uf(e) {
  var t, i, r, n, s, o = (e.x - this.x0) / this.k0, a = this.rh - (e.y - this.y0) / this.k0;
  this.ns > 0 ? (t = Math.sqrt(o * o + a * a), i = 1) : (t = -Math.sqrt(o * o + a * a), i = -1);
  var l = 0;
  if (t !== 0 && (l = Math.atan2(i * o, i * a)), t !== 0 || this.ns > 0) {
    if (i = 1 / this.ns, r = Math.pow(t / (this.a * this.f0), i), n = Wi(this.e, r), n === -9999)
      return null;
  } else
    n = -Z;
  return s = ut(l / this.ns + this.long0, this.over), e.x = s, e.y = n, e;
}
var ff = [
  "Lambert Tangential Conformal Conic Projection",
  "Lambert_Conformal_Conic",
  "Lambert_Conformal_Conic_1SP",
  "Lambert_Conformal_Conic_2SP",
  "lcc",
  "Lambert Conic Conformal (1SP)",
  "Lambert Conic Conformal (2SP)"
];
const cf = {
  init: hf,
  forward: lf,
  inverse: uf,
  names: ff
};
function df() {
  this.a = 6377397155e-3, this.es = 0.006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = 0.863937979737193), this.long0 || (this.long0 = 0.7417649320975901 - 0.308341501185665), this.k0 || (this.k0 = 0.9999), this.s45 = 0.785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
}
function _f(e) {
  var t, i, r, n, s, o, a, l = e.x, h = e.y, d = ut(l - this.long0, this.over);
  return t = Math.pow((1 + this.e * Math.sin(h)) / (1 - this.e * Math.sin(h)), this.alfa * this.e / 2), i = 2 * (Math.atan(this.k * Math.pow(Math.tan(h / 2 + this.s45), this.alfa) / t) - this.s45), r = -d * this.alfa, n = Math.asin(Math.cos(this.ad) * Math.sin(i) + Math.sin(this.ad) * Math.cos(i) * Math.cos(r)), s = Math.asin(Math.cos(i) * Math.sin(r) / Math.cos(n)), o = this.n * s, a = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(n / 2 + this.s45), this.n), e.y = a * Math.cos(o) / 1, e.x = a * Math.sin(o) / 1, this.czech || (e.y *= -1, e.x *= -1), e;
}
function pf(e) {
  var t, i, r, n, s, o, a, l, h = e.x;
  e.x = e.y, e.y = h, this.czech || (e.y *= -1, e.x *= -1), o = Math.sqrt(e.x * e.x + e.y * e.y), s = Math.atan2(e.y, e.x), n = s / Math.sin(this.s0), r = 2 * (Math.atan(Math.pow(this.ro0 / o, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), t = Math.asin(Math.cos(this.ad) * Math.sin(r) - Math.sin(this.ad) * Math.cos(r) * Math.cos(n)), i = Math.asin(Math.cos(r) * Math.sin(n) / Math.cos(t)), e.x = this.long0 - i / this.alfa, a = t, l = 0;
  var d = 0;
  do
    e.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(t / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(a)) / (1 - this.e * Math.sin(a)), this.e / 2)) - this.s45), Math.abs(a - e.y) < 1e-10 && (l = 1), a = e.y, d += 1;
  while (l === 0 && d < 15);
  return d >= 15 ? null : e;
}
var gf = ["Krovak", "Krovak Modified", "Krovak (North Orientated)", "Krovak Modified (North Orientated)", "krovak"];
const yf = {
  init: df,
  forward: _f,
  inverse: pf,
  names: gf
};
function Yt(e, t, i, r, n) {
  return e * n - t * Math.sin(2 * n) + i * Math.sin(4 * n) - r * Math.sin(6 * n);
}
function Vi(e) {
  return 1 - 0.25 * e * (1 + e / 16 * (3 + 1.25 * e));
}
function Xi(e) {
  return 0.375 * e * (1 + 0.25 * e * (1 + 0.46875 * e));
}
function Ki(e) {
  return 0.05859375 * e * e * (1 + 0.75 * e);
}
function Ji(e) {
  return e * e * e * (35 / 3072);
}
function is(e, t, i) {
  var r = t * i;
  return e / Math.sqrt(1 - r * r);
}
function Re(e) {
  return Math.abs(e) < Z ? e : e - Qi(e) * Math.PI;
}
function Ar(e, t, i, r, n) {
  var s, o;
  s = e / t;
  for (var a = 0; a < 15; a++)
    if (o = (e - (t * s - i * Math.sin(2 * s) + r * Math.sin(4 * s) - n * Math.sin(6 * s))) / (t - 2 * i * Math.cos(2 * s) + 4 * r * Math.cos(4 * s) - 6 * n * Math.cos(6 * s)), s += o, Math.abs(o) <= 1e-10)
      return s;
  return NaN;
}
function mf() {
  this.sphere || (this.e0 = Vi(this.es), this.e1 = Xi(this.es), this.e2 = Ki(this.es), this.e3 = Ji(this.es), this.ml0 = this.a * Yt(this.e0, this.e1, this.e2, this.e3, this.lat0));
}
function bf(e) {
  var t, i, r = e.x, n = e.y;
  if (r = ut(r - this.long0, this.over), this.sphere)
    t = this.a * Math.asin(Math.cos(n) * Math.sin(r)), i = this.a * (Math.atan2(Math.tan(n), Math.cos(r)) - this.lat0);
  else {
    var s = Math.sin(n), o = Math.cos(n), a = is(this.a, this.e, s), l = Math.tan(n) * Math.tan(n), h = r * Math.cos(n), d = h * h, u = this.es * o * o / (1 - this.es), _ = this.a * Yt(this.e0, this.e1, this.e2, this.e3, n);
    t = a * h * (1 - d * l * (1 / 6 - (8 - l + 8 * u) * d / 120)), i = _ - this.ml0 + a * s / o * d * (0.5 + (5 - l + 6 * u) * d / 24);
  }
  return e.x = t + this.x0, e.y = i + this.y0, e;
}
function wf(e) {
  e.x -= this.x0, e.y -= this.y0;
  var t = e.x / this.a, i = e.y / this.a, r, n;
  if (this.sphere) {
    var s = i + this.lat0;
    r = Math.asin(Math.sin(s) * Math.cos(t)), n = Math.atan2(Math.tan(t), Math.cos(s));
  } else {
    var o = this.ml0 / this.a + i, a = Ar(o, this.e0, this.e1, this.e2, this.e3);
    if (Math.abs(Math.abs(a) - Z) <= lt)
      return e.x = this.long0, e.y = Z, i < 0 && (e.y *= -1), e;
    var l = is(this.a, this.e, Math.sin(a)), h = l * l * l / this.a / this.a * (1 - this.es), d = Math.pow(Math.tan(a), 2), u = t * this.a / l, _ = u * u;
    r = a - l * Math.tan(a) / h * u * u * (0.5 - (1 + 3 * d) * u * u / 24), n = u * (1 - _ * (d / 3 + (1 + 3 * d) * d * _ / 15)) / Math.cos(a);
  }
  return e.x = ut(n + this.long0, this.over), e.y = Re(r), e;
}
var vf = ["Cassini", "Cassini_Soldner", "cass"];
const Ef = {
  init: mf,
  forward: bf,
  inverse: wf,
  names: vf
};
function ce(e, t) {
  var i;
  return e > 1e-7 ? (i = e * t, (1 - e * e) * (t / (1 - i * i) - 0.5 / e * Math.log((1 - i) / (1 + i)))) : 2 * t;
}
var xf = 0.3333333333333333, Sf = 0.17222222222222222, Mf = 0.10257936507936508, Pf = 0.06388888888888888, Af = 0.0664021164021164, Nf = 0.016415012942191543;
function Fo(e) {
  var t, i = [];
  return i[0] = e * xf, t = e * e, i[0] += t * Sf, i[1] = t * Pf, t *= e, i[0] += t * Mf, i[1] += t * Af, i[2] = t * Nf, i;
}
function Go(e, t) {
  var i = e + e;
  return e + t[0] * Math.sin(i) + t[1] * Math.sin(i + i) + t[2] * Math.sin(i + i + i);
}
var Fn = 1, Gn = 2, Dn = 3, vr = 4;
function Rf() {
  var e = Math.abs(this.lat0);
  if (Math.abs(e - Z) < lt ? this.mode = this.lat0 < 0 ? Fn : Gn : Math.abs(e) < lt ? this.mode = Dn : this.mode = vr, this.es > 0) {
    var t;
    switch (this.qp = ce(this.e, 1), this.mmf = 0.5 / (1 - this.es), this.apa = Fo(this.es), this.mode) {
      case Gn:
        this.dd = 1;
        break;
      case Fn:
        this.dd = 1;
        break;
      case Dn:
        this.rq = Math.sqrt(0.5 * this.qp), this.dd = 1 / this.rq, this.xmf = 1, this.ymf = 0.5 * this.qp;
        break;
      case vr:
        this.rq = Math.sqrt(0.5 * this.qp), t = Math.sin(this.lat0), this.sinb1 = ce(this.e, t) / this.qp, this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1), this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * t * t) * this.rq * this.cosb1), this.ymf = (this.xmf = this.rq) / this.dd, this.xmf *= this.dd;
        break;
    }
  } else
    this.mode === vr && (this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0));
}
function If(e) {
  var t, i, r, n, s, o, a, l, h, d, u = e.x, _ = e.y;
  if (u = ut(u - this.long0, this.over), this.sphere) {
    if (s = Math.sin(_), d = Math.cos(_), r = Math.cos(u), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      if (i = this.mode === this.EQUIT ? 1 + d * r : 1 + this.sinph0 * s + this.cosph0 * d * r, i <= lt)
        return null;
      i = Math.sqrt(2 / i), t = i * d * Math.sin(u), i *= this.mode === this.EQUIT ? s : this.cosph0 * s - this.sinph0 * d * r;
    } else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
      if (this.mode === this.N_POLE && (r = -r), Math.abs(_ + this.lat0) < lt)
        return null;
      i = It - _ * 0.5, i = 2 * (this.mode === this.S_POLE ? Math.cos(i) : Math.sin(i)), t = i * Math.sin(u), i *= r;
    }
  } else {
    switch (a = 0, l = 0, h = 0, r = Math.cos(u), n = Math.sin(u), s = Math.sin(_), o = ce(this.e, s), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (a = o / this.qp, l = Math.sqrt(1 - a * a)), this.mode) {
      case this.OBLIQ:
        h = 1 + this.sinb1 * a + this.cosb1 * l * r;
        break;
      case this.EQUIT:
        h = 1 + l * r;
        break;
      case this.N_POLE:
        h = Z + _, o = this.qp - o;
        break;
      case this.S_POLE:
        h = _ - Z, o = this.qp + o;
        break;
    }
    if (Math.abs(h) < lt)
      return null;
    switch (this.mode) {
      case this.OBLIQ:
      case this.EQUIT:
        h = Math.sqrt(2 / h), this.mode === this.OBLIQ ? i = this.ymf * h * (this.cosb1 * a - this.sinb1 * l * r) : i = (h = Math.sqrt(2 / (1 + l * r))) * a * this.ymf, t = this.xmf * h * l * n;
        break;
      case this.N_POLE:
      case this.S_POLE:
        o >= 0 ? (t = (h = Math.sqrt(o)) * n, i = r * (this.mode === this.S_POLE ? h : -h)) : t = i = 0;
        break;
    }
  }
  return e.x = this.a * t + this.x0, e.y = this.a * i + this.y0, e;
}
function Cf(e) {
  e.x -= this.x0, e.y -= this.y0;
  var t = e.x / this.a, i = e.y / this.a, r, n, s, o, a, l, h;
  if (this.sphere) {
    var d = 0, u, _ = 0;
    if (u = Math.sqrt(t * t + i * i), n = u * 0.5, n > 1)
      return null;
    switch (n = 2 * Math.asin(n), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (_ = Math.sin(n), d = Math.cos(n)), this.mode) {
      case this.EQUIT:
        n = Math.abs(u) <= lt ? 0 : Math.asin(i * _ / u), t *= _, i = d * u;
        break;
      case this.OBLIQ:
        n = Math.abs(u) <= lt ? this.lat0 : Math.asin(d * this.sinph0 + i * _ * this.cosph0 / u), t *= _ * this.cosph0, i = (d - Math.sin(n) * this.sinph0) * u;
        break;
      case this.N_POLE:
        i = -i, n = Z - n;
        break;
      case this.S_POLE:
        n -= Z;
        break;
    }
    r = i === 0 && (this.mode === this.EQUIT || this.mode === this.OBLIQ) ? 0 : Math.atan2(t, i);
  } else {
    if (h = 0, this.mode === this.OBLIQ || this.mode === this.EQUIT) {
      if (t /= this.dd, i *= this.dd, l = Math.sqrt(t * t + i * i), l < lt)
        return e.x = this.long0, e.y = this.lat0, e;
      o = 2 * Math.asin(0.5 * l / this.rq), s = Math.cos(o), t *= o = Math.sin(o), this.mode === this.OBLIQ ? (h = s * this.sinb1 + i * o * this.cosb1 / l, a = this.qp * h, i = l * this.cosb1 * s - i * this.sinb1 * o) : (h = i * o / l, a = this.qp * h, i = l * s);
    } else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
      if (this.mode === this.N_POLE && (i = -i), a = t * t + i * i, !a)
        return e.x = this.long0, e.y = this.lat0, e;
      h = 1 - a / this.qp, this.mode === this.S_POLE && (h = -h);
    }
    r = Math.atan2(t, i), n = Go(Math.asin(h), this.apa);
  }
  return e.x = ut(this.long0 + r, this.over), e.y = n, e;
}
var Tf = ["Lambert Azimuthal Equal Area", "Lambert_Azimuthal_Equal_Area", "laea"];
const Ff = {
  init: Rf,
  forward: If,
  inverse: Cf,
  names: Tf,
  S_POLE: Fn,
  N_POLE: Gn,
  EQUIT: Dn,
  OBLIQ: vr
};
function Ae(e) {
  return Math.abs(e) > 1 && (e = e > 1 ? 1 : -1), Math.asin(e);
}
function Gf() {
  Math.abs(this.lat1 + this.lat2) < lt || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = de(this.e3, this.sin_po, this.cos_po), this.qs1 = ce(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = de(this.e3, this.sin_po, this.cos_po), this.qs2 = ce(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = ce(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > lt ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
}
function Df(e) {
  var t = e.x, i = e.y;
  this.sin_phi = Math.sin(i), this.cos_phi = Math.cos(i);
  var r = ce(this.e3, this.sin_phi), n = this.a * Math.sqrt(this.c - this.ns0 * r) / this.ns0, s = this.ns0 * ut(t - this.long0, this.over), o = n * Math.sin(s) + this.x0, a = this.rh - n * Math.cos(s) + this.y0;
  return e.x = o, e.y = a, e;
}
function Of(e) {
  var t, i, r, n, s, o;
  return e.x -= this.x0, e.y = this.rh - e.y + this.y0, this.ns0 >= 0 ? (t = Math.sqrt(e.x * e.x + e.y * e.y), r = 1) : (t = -Math.sqrt(e.x * e.x + e.y * e.y), r = -1), n = 0, t !== 0 && (n = Math.atan2(r * e.x, r * e.y)), r = t * this.ns0 / this.a, this.sphere ? o = Math.asin((this.c - r * r) / (2 * this.ns0)) : (i = (this.c - r * r) / this.ns0, o = this.phi1z(this.e3, i)), s = ut(n / this.ns0 + this.long0, this.over), e.x = s, e.y = o, e;
}
function Lf(e, t) {
  var i, r, n, s, o, a = Ae(0.5 * t);
  if (e < lt)
    return a;
  for (var l = e * e, h = 1; h <= 25; h++)
    if (i = Math.sin(a), r = Math.cos(a), n = e * i, s = 1 - n * n, o = 0.5 * s * s / r * (t / (1 - l) - i / s + 0.5 / e * Math.log((1 - n) / (1 + n))), a = a + o, Math.abs(o) <= 1e-7)
      return a;
  return null;
}
var jf = ["Albers_Conic_Equal_Area", "Albers_Equal_Area", "Albers", "aea"];
const $f = {
  init: Gf,
  forward: Df,
  inverse: Of,
  names: jf,
  phi1z: Lf
};
function Bf() {
  this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
}
function kf(e) {
  var t, i, r, n, s, o, a, l, h = e.x, d = e.y;
  return r = ut(h - this.long0, this.over), t = Math.sin(d), i = Math.cos(d), n = Math.cos(r), o = this.sin_p14 * t + this.cos_p14 * i * n, s = 1, o > 0 || Math.abs(o) <= lt ? (a = this.x0 + this.a * s * i * Math.sin(r) / o, l = this.y0 + this.a * s * (this.cos_p14 * t - this.sin_p14 * i * n) / o) : (a = this.x0 + this.infinity_dist * i * Math.sin(r), l = this.y0 + this.infinity_dist * (this.cos_p14 * t - this.sin_p14 * i * n)), e.x = a, e.y = l, e;
}
function qf(e) {
  var t, i, r, n, s, o;
  return e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a, e.x /= this.k0, e.y /= this.k0, (t = Math.sqrt(e.x * e.x + e.y * e.y)) ? (n = Math.atan2(t, this.rc), i = Math.sin(n), r = Math.cos(n), o = Ae(r * this.sin_p14 + e.y * i * this.cos_p14 / t), s = Math.atan2(e.x * i, t * this.cos_p14 * r - e.y * this.sin_p14 * i), s = ut(this.long0 + s, this.over)) : (o = this.phic0, s = 0), e.x = s, e.y = o, e;
}
var Uf = ["gnom"];
const Wf = {
  init: Bf,
  forward: kf,
  inverse: qf,
  names: Uf
};
function zf(e, t) {
  var i = 1 - (1 - e * e) / (2 * e) * Math.log((1 - e) / (1 + e));
  if (Math.abs(Math.abs(t) - i) < 1e-6)
    return t < 0 ? -1 * Z : Z;
  for (var r = Math.asin(0.5 * t), n, s, o, a, l = 0; l < 30; l++)
    if (s = Math.sin(r), o = Math.cos(r), a = e * s, n = Math.pow(1 - a * a, 2) / (2 * o) * (t / (1 - e * e) - s / (1 - a * a) + 0.5 / e * Math.log((1 - a) / (1 + a))), r += n, Math.abs(n) <= 1e-10)
      return r;
  return NaN;
}
function Hf() {
  this.sphere || (this.k0 = de(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
}
function Qf(e) {
  var t = e.x, i = e.y, r, n, s = ut(t - this.long0, this.over);
  if (this.sphere)
    r = this.x0 + this.a * s * Math.cos(this.lat_ts), n = this.y0 + this.a * Math.sin(i) / Math.cos(this.lat_ts);
  else {
    var o = ce(this.e, Math.sin(i));
    r = this.x0 + this.a * this.k0 * s, n = this.y0 + this.a * o * 0.5 / this.k0;
  }
  return e.x = r, e.y = n, e;
}
function Vf(e) {
  e.x -= this.x0, e.y -= this.y0;
  var t, i;
  return this.sphere ? (t = ut(this.long0 + e.x / this.a / Math.cos(this.lat_ts), this.over), i = Math.asin(e.y / this.a * Math.cos(this.lat_ts))) : (i = zf(this.e, 2 * e.y * this.k0 / this.a), t = ut(this.long0 + e.x / (this.a * this.k0), this.over)), e.x = t, e.y = i, e;
}
var Xf = ["cea"];
const Kf = {
  init: Hf,
  forward: Qf,
  inverse: Vf,
  names: Xf
};
function Jf() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
}
function Yf(e) {
  var t = e.x, i = e.y, r = ut(t - this.long0, this.over), n = Re(i - this.lat0);
  return e.x = this.x0 + this.a * r * this.rc, e.y = this.y0 + this.a * n, e;
}
function Zf(e) {
  var t = e.x, i = e.y;
  return e.x = ut(this.long0 + (t - this.x0) / (this.a * this.rc), this.over), e.y = Re(this.lat0 + (i - this.y0) / this.a), e;
}
var tc = ["Equirectangular", "Equidistant_Cylindrical", "Equidistant_Cylindrical_Spherical", "eqc"];
const ec = {
  init: Jf,
  forward: Yf,
  inverse: Zf,
  names: tc
};
var Na = 20;
function ic() {
  this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = Vi(this.es), this.e1 = Xi(this.es), this.e2 = Ki(this.es), this.e3 = Ji(this.es), this.ml0 = this.a * Yt(this.e0, this.e1, this.e2, this.e3, this.lat0);
}
function rc(e) {
  var t = e.x, i = e.y, r, n, s, o = ut(t - this.long0, this.over);
  if (s = o * Math.sin(i), this.sphere)
    Math.abs(i) <= lt ? (r = this.a * o, n = -1 * this.a * this.lat0) : (r = this.a * Math.sin(s) / Math.tan(i), n = this.a * (Re(i - this.lat0) + (1 - Math.cos(s)) / Math.tan(i)));
  else if (Math.abs(i) <= lt)
    r = this.a * o, n = -1 * this.ml0;
  else {
    var a = is(this.a, this.e, Math.sin(i)) / Math.tan(i);
    r = a * Math.sin(s), n = this.a * Yt(this.e0, this.e1, this.e2, this.e3, i) - this.ml0 + a * (1 - Math.cos(s));
  }
  return e.x = r + this.x0, e.y = n + this.y0, e;
}
function nc(e) {
  var t, i, r, n, s, o, a, l, h;
  if (r = e.x - this.x0, n = e.y - this.y0, this.sphere)
    if (Math.abs(n + this.a * this.lat0) <= lt)
      t = ut(r / this.a + this.long0, this.over), i = 0;
    else {
      o = this.lat0 + n / this.a, a = r * r / this.a / this.a + o * o, l = o;
      var d;
      for (s = Na; s; --s)
        if (d = Math.tan(l), h = -1 * (o * (l * d + 1) - l - 0.5 * (l * l + a) * d) / ((l - o) / d - 1), l += h, Math.abs(h) <= lt) {
          i = l;
          break;
        }
      t = ut(this.long0 + Math.asin(r * Math.tan(l) / this.a) / Math.sin(i), this.over);
    }
  else if (Math.abs(n + this.ml0) <= lt)
    i = 0, t = ut(this.long0 + r / this.a, this.over);
  else {
    o = (this.ml0 + n) / this.a, a = r * r / this.a / this.a + o * o, l = o;
    var u, _, m, p, w;
    for (s = Na; s; --s)
      if (w = this.e * Math.sin(l), u = Math.sqrt(1 - w * w) * Math.tan(l), _ = this.a * Yt(this.e0, this.e1, this.e2, this.e3, l), m = this.e0 - 2 * this.e1 * Math.cos(2 * l) + 4 * this.e2 * Math.cos(4 * l) - 6 * this.e3 * Math.cos(6 * l), p = _ / this.a, h = (o * (u * p + 1) - p - 0.5 * u * (p * p + a)) / (this.es * Math.sin(2 * l) * (p * p + a - 2 * o * p) / (4 * u) + (o - p) * (u * m - 2 / Math.sin(2 * l)) - m), l -= h, Math.abs(h) <= lt) {
        i = l;
        break;
      }
    u = Math.sqrt(1 - this.es * Math.pow(Math.sin(i), 2)) * Math.tan(i), t = ut(this.long0 + Math.asin(r * u / this.a) / Math.sin(i), this.over);
  }
  return e.x = t, e.y = i, e;
}
var sc = ["Polyconic", "American_Polyconic", "poly"];
const ac = {
  init: ic,
  forward: rc,
  inverse: nc,
  names: sc
};
function oc() {
  this.A = [], this.A[1] = 0.6399175073, this.A[2] = -0.1358797613, this.A[3] = 0.063294409, this.A[4] = -0.02526853, this.A[5] = 0.0117879, this.A[6] = -55161e-7, this.A[7] = 26906e-7, this.A[8] = -1333e-6, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = 0.7557853228, this.B_im[1] = 0, this.B_re[2] = 0.249204646, this.B_im[2] = 3371507e-9, this.B_re[3] = -1541739e-9, this.B_im[3] = 0.04105856, this.B_re[4] = -0.10162907, this.B_im[4] = 0.01727609, this.B_re[5] = -0.26623489, this.B_im[5] = -0.36249218, this.B_re[6] = -0.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -0.577245789, this.C_im[2] = -7809598e-9, this.C_re[3] = 0.508307513, this.C_im[3] = -0.112208952, this.C_re[4] = -0.15094762, this.C_im[4] = 0.18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = 0.5185406398, this.D[3] = -0.03333098, this.D[4] = -0.1052906, this.D[5] = -0.0368594, this.D[6] = 7317e-6, this.D[7] = 0.0122, this.D[8] = 394e-5, this.D[9] = -13e-4;
}
function hc(e) {
  var t, i = e.x, r = e.y, n = r - this.lat0, s = i - this.long0, o = n / Oi * 1e-5, a = s, l = 1, h = 0;
  for (t = 1; t <= 10; t++)
    l = l * o, h = h + this.A[t] * l;
  var d = h, u = a, _ = 1, m = 0, p, w, b = 0, g = 0;
  for (t = 1; t <= 6; t++)
    p = _ * d - m * u, w = m * d + _ * u, _ = p, m = w, b = b + this.B_re[t] * _ - this.B_im[t] * m, g = g + this.B_im[t] * _ + this.B_re[t] * m;
  return e.x = g * this.a + this.x0, e.y = b * this.a + this.y0, e;
}
function lc(e) {
  var t, i = e.x, r = e.y, n = i - this.x0, s = r - this.y0, o = s / this.a, a = n / this.a, l = 1, h = 0, d, u, _ = 0, m = 0;
  for (t = 1; t <= 6; t++)
    d = l * o - h * a, u = h * o + l * a, l = d, h = u, _ = _ + this.C_re[t] * l - this.C_im[t] * h, m = m + this.C_im[t] * l + this.C_re[t] * h;
  for (var p = 0; p < this.iterations; p++) {
    var w = _, b = m, g, E, v = o, N = a;
    for (t = 2; t <= 6; t++)
      g = w * _ - b * m, E = b * _ + w * m, w = g, b = E, v = v + (t - 1) * (this.B_re[t] * w - this.B_im[t] * b), N = N + (t - 1) * (this.B_im[t] * w + this.B_re[t] * b);
    w = 1, b = 0;
    var M = this.B_re[1], D = this.B_im[1];
    for (t = 2; t <= 6; t++)
      g = w * _ - b * m, E = b * _ + w * m, w = g, b = E, M = M + t * (this.B_re[t] * w - this.B_im[t] * b), D = D + t * (this.B_im[t] * w + this.B_re[t] * b);
    var j = M * M + D * D;
    _ = (v * M + N * D) / j, m = (N * M - v * D) / j;
  }
  var B = _, tt = m, F = 1, O = 0;
  for (t = 1; t <= 9; t++)
    F = F * B, O = O + this.D[t] * F;
  var J = this.lat0 + O * Oi * 1e5, L = this.long0 + tt;
  return e.x = L, e.y = J, e;
}
var uc = ["New_Zealand_Map_Grid", "nzmg"];
const fc = {
  init: oc,
  forward: hc,
  inverse: lc,
  names: uc
};
function cc() {
}
function dc(e) {
  var t = e.x, i = e.y, r = ut(t - this.long0, this.over), n = this.x0 + this.a * r, s = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + i / 2.5)) * 1.25;
  return e.x = n, e.y = s, e;
}
function _c(e) {
  e.x -= this.x0, e.y -= this.y0;
  var t = ut(this.long0 + e.x / this.a, this.over), i = 2.5 * (Math.atan(Math.exp(0.8 * e.y / this.a)) - Math.PI / 4);
  return e.x = t, e.y = i, e;
}
var pc = ["Miller_Cylindrical", "mill"];
const gc = {
  init: cc,
  forward: dc,
  inverse: _c,
  names: pc
};
var yc = 20;
function mc() {
  this.long0 = this.long0 || 0, this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = Kn(this.es);
}
function Do(e) {
  var t, i, r = e.x, n = e.y;
  if (r = ut(r - this.long0, this.over), this.sphere) {
    if (!this.m)
      n = this.n !== 1 ? Math.asin(this.n * Math.sin(n)) : n;
    else
      for (var s = this.n * Math.sin(n), o = yc; o; --o) {
        var a = (this.m * n + Math.sin(n) - s) / (this.m + Math.cos(n));
        if (n -= a, Math.abs(a) < lt)
          break;
      }
    t = this.a * this.C_x * r * (this.m + Math.cos(n)), i = this.a * this.C_y * n;
  } else {
    var l = Math.sin(n), h = Math.cos(n);
    i = this.a * li(n, l, h, this.en), t = this.a * r * h / Math.sqrt(1 - this.es * l * l);
  }
  return e.x = t, e.y = i, e;
}
function Oo(e) {
  var t, i, r, n;
  return e.x -= this.x0, r = e.x / this.a, e.y -= this.y0, t = e.y / this.a, this.sphere ? (t /= this.C_y, r = r / (this.C_x * (this.m + Math.cos(t))), this.m ? t = Ae((this.m * t + Math.sin(t)) / this.n) : this.n !== 1 && (t = Ae(Math.sin(t) / this.n)), r = ut(r + this.long0, this.over), t = Re(t)) : (t = Jn(e.y / this.a, this.es, this.en), n = Math.abs(t), n < Z ? (n = Math.sin(t), i = this.long0 + e.x * Math.sqrt(1 - this.es * n * n) / (this.a * Math.cos(t)), r = ut(i, this.over)) : n - lt < Z && (r = this.long0)), e.x = r, e.y = t, e;
}
var bc = ["Sinusoidal", "sinu"];
const wc = {
  init: mc,
  forward: Do,
  inverse: Oo,
  names: bc
};
function vc() {
  this.sphere = !0, this.b = this.a, this.m = 1, this.n = 2.5707963267948966, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1);
}
var Ec = Do, xc = Oo, Sc = ["Eckert_VI", "eck6"];
const Mc = {
  init: vc,
  forward: Ec,
  inverse: xc,
  names: Sc
};
function Pc() {
  this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0;
}
function Ac(e) {
  for (var t = e.x, i = e.y, r = ut(t - this.long0, this.over), n = i, s = Math.PI * Math.sin(i); ; ) {
    var o = -(n + Math.sin(n) - s) / (1 + Math.cos(n));
    if (n += o, Math.abs(o) < lt)
      break;
  }
  n /= 2, Math.PI / 2 - Math.abs(i) < lt && (r = 0);
  var a = 0.900316316158 * this.a * r * Math.cos(n) + this.x0, l = 1.4142135623731 * this.a * Math.sin(n) + this.y0;
  return e.x = a, e.y = l, e;
}
function Nc(e) {
  var t, i;
  e.x -= this.x0, e.y -= this.y0, i = e.y / (1.4142135623731 * this.a), Math.abs(i) > 0.999999999999 && (i = 0.999999999999), t = Math.asin(i);
  var r = ut(this.long0 + e.x / (0.900316316158 * this.a * Math.cos(t)), this.over);
  r < -Math.PI && (r = -Math.PI), r > Math.PI && (r = Math.PI), i = (2 * t + Math.sin(2 * t)) / Math.PI, Math.abs(i) > 1 && (i = 1);
  var n = Math.asin(i);
  return e.x = r, e.y = n, e;
}
var Rc = ["Mollweide", "moll"];
const Ic = {
  init: Pc,
  forward: Ac,
  inverse: Nc,
  names: Rc
};
function Cc() {
  Math.abs(this.lat1 + this.lat2) < lt || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = Vi(this.es), this.e1 = Xi(this.es), this.e2 = Ki(this.es), this.e3 = Ji(this.es), this.sin_phi = Math.sin(this.lat1), this.cos_phi = Math.cos(this.lat1), this.ms1 = de(this.e, this.sin_phi, this.cos_phi), this.ml1 = Yt(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < lt ? this.ns = this.sin_phi : (this.sin_phi = Math.sin(this.lat2), this.cos_phi = Math.cos(this.lat2), this.ms2 = de(this.e, this.sin_phi, this.cos_phi), this.ml2 = Yt(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = Yt(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
}
function Tc(e) {
  var t = e.x, i = e.y, r;
  if (this.sphere)
    r = this.a * (this.g - i);
  else {
    var n = Yt(this.e0, this.e1, this.e2, this.e3, i);
    r = this.a * (this.g - n);
  }
  var s = this.ns * ut(t - this.long0, this.over), o = this.x0 + r * Math.sin(s), a = this.y0 + this.rh - r * Math.cos(s);
  return e.x = o, e.y = a, e;
}
function Fc(e) {
  e.x -= this.x0, e.y = this.rh - e.y + this.y0;
  var t, i, r, n;
  this.ns >= 0 ? (i = Math.sqrt(e.x * e.x + e.y * e.y), t = 1) : (i = -Math.sqrt(e.x * e.x + e.y * e.y), t = -1);
  var s = 0;
  if (i !== 0 && (s = Math.atan2(t * e.x, t * e.y)), this.sphere)
    return n = ut(this.long0 + s / this.ns, this.over), r = Re(this.g - i / this.a), e.x = n, e.y = r, e;
  var o = this.g - i / this.a;
  return r = Ar(o, this.e0, this.e1, this.e2, this.e3), n = ut(this.long0 + s / this.ns, this.over), e.x = n, e.y = r, e;
}
var Gc = ["Equidistant_Conic", "eqdc"];
const Dc = {
  init: Cc,
  forward: Tc,
  inverse: Fc,
  names: Gc
};
function Oc() {
  this.R = this.a;
}
function Lc(e) {
  var t = e.x, i = e.y, r = ut(t - this.long0, this.over), n, s;
  Math.abs(i) <= lt && (n = this.x0 + this.R * r, s = this.y0);
  var o = Ae(2 * Math.abs(i / Math.PI));
  (Math.abs(r) <= lt || Math.abs(Math.abs(i) - Z) <= lt) && (n = this.x0, i >= 0 ? s = this.y0 + Math.PI * this.R * Math.tan(0.5 * o) : s = this.y0 + Math.PI * this.R * -Math.tan(0.5 * o));
  var a = 0.5 * Math.abs(Math.PI / r - r / Math.PI), l = a * a, h = Math.sin(o), d = Math.cos(o), u = d / (h + d - 1), _ = u * u, m = u * (2 / h - 1), p = m * m, w = Math.PI * this.R * (a * (u - p) + Math.sqrt(l * (u - p) * (u - p) - (p + l) * (_ - p))) / (p + l);
  r < 0 && (w = -w), n = this.x0 + w;
  var b = l + u;
  return w = Math.PI * this.R * (m * b - a * Math.sqrt((p + l) * (l + 1) - b * b)) / (p + l), i >= 0 ? s = this.y0 + w : s = this.y0 - w, e.x = n, e.y = s, e;
}
function jc(e) {
  var t, i, r, n, s, o, a, l, h, d, u, _, m;
  return e.x -= this.x0, e.y -= this.y0, u = Math.PI * this.R, r = e.x / u, n = e.y / u, s = r * r + n * n, o = -Math.abs(n) * (1 + s), a = o - 2 * n * n + r * r, l = -2 * o + 1 + 2 * n * n + s * s, m = n * n / l + (2 * a * a * a / l / l / l - 9 * o * a / l / l) / 27, h = (o - a * a / 3 / l) / l, d = 2 * Math.sqrt(-h / 3), u = 3 * m / h / d, Math.abs(u) > 1 && (u >= 0 ? u = 1 : u = -1), _ = Math.acos(u) / 3, e.y >= 0 ? i = (-d * Math.cos(_ + Math.PI / 3) - a / 3 / l) * Math.PI : i = -(-d * Math.cos(_ + Math.PI / 3) - a / 3 / l) * Math.PI, Math.abs(r) < lt ? t = this.long0 : t = ut(this.long0 + Math.PI * (s - 1 + Math.sqrt(1 + 2 * (r * r - n * n) + s * s)) / 2 / r, this.over), e.x = t, e.y = i, e;
}
var $c = ["Van_der_Grinten_I", "VanDerGrinten", "Van_der_Grinten", "vandg"];
const Bc = {
  init: Oc,
  forward: Lc,
  inverse: jc,
  names: $c
};
function kc(e, t, i, r, n, s) {
  const o = r - t, a = Math.atan((1 - s) * Math.tan(e)), l = Math.atan((1 - s) * Math.tan(i)), h = Math.sin(a), d = Math.cos(a), u = Math.sin(l), _ = Math.cos(l);
  let m = o, p, w = 100, b, g, E, v, N, M, D, j, B, tt, F, O, J, L;
  do {
    if (b = Math.sin(m), g = Math.cos(m), E = Math.sqrt(
      _ * b * (_ * b) + (d * u - h * _ * g) * (d * u - h * _ * g)
    ), E === 0)
      return { azi1: 0, s12: 0 };
    v = h * u + d * _ * g, N = Math.atan2(E, v), M = d * _ * b / E, D = 1 - M * M, j = D !== 0 ? v - 2 * h * u / D : 0, B = s / 16 * D * (4 + s * (4 - 3 * D)), p = m, m = o + (1 - B) * s * M * (N + B * E * (j + B * v * (-1 + 2 * j * j)));
  } while (Math.abs(m - p) > 1e-12 && --w > 0);
  return w === 0 ? { azi1: NaN, s12: NaN } : (tt = D * (n * n - n * (1 - s) * (n * (1 - s))) / (n * (1 - s) * (n * (1 - s))), F = 1 + tt / 16384 * (4096 + tt * (-768 + tt * (320 - 175 * tt))), O = tt / 1024 * (256 + tt * (-128 + tt * (74 - 47 * tt))), J = O * E * (j + O / 4 * (v * (-1 + 2 * j * j) - O / 6 * j * (-3 + 4 * E * E) * (-3 + 4 * j * j))), L = n * (1 - s) * F * (N - J), { azi1: Math.atan2(_ * b, d * u - h * _ * g), s12: L });
}
function qc(e, t, i, r, n, s) {
  const o = Math.atan((1 - s) * Math.tan(e)), a = Math.sin(o), l = Math.cos(o), h = Math.sin(i), d = Math.cos(i), u = Math.atan2(a, l * d), _ = l * h, m = 1 - _ * _, p = m * (n * n - n * (1 - s) * (n * (1 - s))) / (n * (1 - s) * (n * (1 - s))), w = 1 + p / 16384 * (4096 + p * (-768 + p * (320 - 175 * p))), b = p / 1024 * (256 + p * (-128 + p * (74 - 47 * p)));
  let g = r / (n * (1 - s) * w), E, v = 100, N, M, D, j;
  do
    N = Math.cos(2 * u + g), M = Math.sin(g), D = Math.cos(g), j = b * M * (N + b / 4 * (D * (-1 + 2 * N * N) - b / 6 * N * (-3 + 4 * M * M) * (-3 + 4 * N * N))), E = g, g = r / (n * (1 - s) * w) + j;
  while (Math.abs(g - E) > 1e-12 && --v > 0);
  if (v === 0)
    return { lat2: NaN, lon2: NaN };
  const B = a * M - l * D * d, tt = Math.atan2(
    a * D + l * M * d,
    (1 - s) * Math.sqrt(_ * _ + B * B)
  ), F = Math.atan2(
    M * h,
    l * D - a * M * d
  ), O = s / 16 * m * (4 + s * (4 - 3 * m)), J = F - (1 - O) * s * _ * (g + O * M * (N + O * D * (-1 + 2 * N * N))), L = t + J;
  return { lat2: tt, lon2: L };
}
function Uc() {
  this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0), this.f = this.es / (1 + Math.sqrt(1 - this.es));
}
function Wc(e) {
  var t = e.x, i = e.y, r = Math.sin(e.y), n = Math.cos(e.y), s = ut(t - this.long0, this.over), o, a, l, h, d, u, _, m, p, w, b;
  return this.sphere ? Math.abs(this.sin_p12 - 1) <= lt ? (e.x = this.x0 + this.a * (Z - i) * Math.sin(s), e.y = this.y0 - this.a * (Z - i) * Math.cos(s), e) : Math.abs(this.sin_p12 + 1) <= lt ? (e.x = this.x0 + this.a * (Z + i) * Math.sin(s), e.y = this.y0 + this.a * (Z + i) * Math.cos(s), e) : (p = this.sin_p12 * r + this.cos_p12 * n * Math.cos(s), _ = Math.acos(p), m = _ ? _ / Math.sin(_) : 1, e.x = this.x0 + this.a * m * n * Math.sin(s), e.y = this.y0 + this.a * m * (this.cos_p12 * r - this.sin_p12 * n * Math.cos(s)), e) : (o = Vi(this.es), a = Xi(this.es), l = Ki(this.es), h = Ji(this.es), Math.abs(this.sin_p12 - 1) <= lt ? (d = this.a * Yt(o, a, l, h, Z), u = this.a * Yt(o, a, l, h, i), e.x = this.x0 + (d - u) * Math.sin(s), e.y = this.y0 - (d - u) * Math.cos(s), e) : Math.abs(this.sin_p12 + 1) <= lt ? (d = this.a * Yt(o, a, l, h, Z), u = this.a * Yt(o, a, l, h, i), e.x = this.x0 + (d + u) * Math.sin(s), e.y = this.y0 + (d + u) * Math.cos(s), e) : Math.abs(t) < lt && Math.abs(i - this.lat0) < lt ? (e.x = e.y = 0, e) : (w = kc(this.lat0, this.long0, i, t, this.a, this.f), b = w.azi1, e.x = w.s12 * Math.sin(b), e.y = w.s12 * Math.cos(b), e));
}
function zc(e) {
  e.x -= this.x0, e.y -= this.y0;
  var t, i, r, n, s, o, a, l, h, d, u, _, m, p, w, b;
  return this.sphere ? (t = Math.sqrt(e.x * e.x + e.y * e.y), t > 2 * Z * this.a ? void 0 : (i = t / this.a, r = Math.sin(i), n = Math.cos(i), s = this.long0, Math.abs(t) <= lt ? o = this.lat0 : (o = Ae(n * this.sin_p12 + e.y * r * this.cos_p12 / t), a = Math.abs(this.lat0) - Z, Math.abs(a) <= lt ? this.lat0 >= 0 ? s = ut(this.long0 + Math.atan2(e.x, -e.y), this.over) : s = ut(this.long0 - Math.atan2(-e.x, e.y), this.over) : s = ut(this.long0 + Math.atan2(e.x * r, t * this.cos_p12 * n - e.y * this.sin_p12 * r), this.over)), e.x = s, e.y = o, e)) : (l = Vi(this.es), h = Xi(this.es), d = Ki(this.es), u = Ji(this.es), Math.abs(this.sin_p12 - 1) <= lt ? (_ = this.a * Yt(l, h, d, u, Z), t = Math.sqrt(e.x * e.x + e.y * e.y), m = _ - t, o = Ar(m / this.a, l, h, d, u), s = ut(this.long0 + Math.atan2(e.x, -1 * e.y), this.over), e.x = s, e.y = o, e) : Math.abs(this.sin_p12 + 1) <= lt ? (_ = this.a * Yt(l, h, d, u, Z), t = Math.sqrt(e.x * e.x + e.y * e.y), m = t - _, o = Ar(m / this.a, l, h, d, u), s = ut(this.long0 + Math.atan2(e.x, e.y), this.over), e.x = s, e.y = o, e) : (p = Math.atan2(e.x, e.y), w = Math.sqrt(e.x * e.x + e.y * e.y), b = qc(this.lat0, this.long0, p, w, this.a, this.f), e.x = b.lon2, e.y = b.lat2, e));
}
var Hc = ["Azimuthal_Equidistant", "aeqd"];
const Qc = {
  init: Uc,
  forward: Wc,
  inverse: zc,
  names: Hc
};
function Vc() {
  this.sin_p14 = Math.sin(this.lat0 || 0), this.cos_p14 = Math.cos(this.lat0 || 0);
}
function Xc(e) {
  var t, i, r, n, s, o, a, l, h = e.x, d = e.y;
  return r = ut(h - (this.long0 || 0), this.over), t = Math.sin(d), i = Math.cos(d), n = Math.cos(r), o = this.sin_p14 * t + this.cos_p14 * i * n, s = 1, (o > 0 || Math.abs(o) <= lt) && (a = this.a * s * i * Math.sin(r), l = (this.y0 || 0) + this.a * s * (this.cos_p14 * t - this.sin_p14 * i * n)), e.x = a, e.y = l, e;
}
function Kc(e) {
  var t, i, r, n, s, o, a, l, h;
  return e.x -= this.x0 || 0, e.y -= this.y0 || 0, t = Math.sqrt(e.x * e.x + e.y * e.y), i = Ae(t / this.a), r = Math.sin(i), n = Math.cos(i), l = this.long0 || 0, h = this.lat0 || 0, o = l, Math.abs(t) <= lt ? (a = h, e.x = o, e.y = a, e) : (a = Ae(n * this.sin_p14 + e.y * r * this.cos_p14 / t), s = Math.abs(h) - Z, Math.abs(s) <= lt ? (h >= 0 ? o = ut(l + Math.atan2(e.x, -e.y), this.over) : o = ut(l - Math.atan2(-e.x, e.y), this.over), e.x = o, e.y = a, e) : (o = ut(l + Math.atan2(e.x * r, t * this.cos_p14 * n - e.y * this.sin_p14 * r), this.over), e.x = o, e.y = a, e));
}
var Jc = ["ortho"];
const Yc = {
  init: Vc,
  forward: Xc,
  inverse: Kc,
  names: Jc
};
var Ot = {
  FRONT: 1,
  RIGHT: 2,
  BACK: 3,
  LEFT: 4,
  TOP: 5,
  BOTTOM: 6
}, Ct = {
  AREA_0: 1,
  AREA_1: 2,
  AREA_2: 3,
  AREA_3: 4
};
function Zc() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= Z - It / 2 ? this.face = Ot.TOP : this.lat0 <= -(Z - It / 2) ? this.face = Ot.BOTTOM : Math.abs(this.long0) <= It ? this.face = Ot.FRONT : Math.abs(this.long0) <= Z + It ? this.face = this.long0 > 0 ? Ot.RIGHT : Ot.LEFT : this.face = Ot.BACK, this.es !== 0 && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
}
function td(e) {
  var t = { x: 0, y: 0 }, i, r, n, s, o, a, l = { value: 0 };
  if (e.x -= this.long0, this.es !== 0 ? i = Math.atan(this.one_minus_f_squared * Math.tan(e.y)) : i = e.y, r = e.x, this.face === Ot.TOP)
    s = Z - i, r >= It && r <= Z + It ? (l.value = Ct.AREA_0, n = r - Z) : r > Z + It || r <= -(Z + It) ? (l.value = Ct.AREA_1, n = r > 0 ? r - kt : r + kt) : r > -(Z + It) && r <= -It ? (l.value = Ct.AREA_2, n = r + Z) : (l.value = Ct.AREA_3, n = r);
  else if (this.face === Ot.BOTTOM)
    s = Z + i, r >= It && r <= Z + It ? (l.value = Ct.AREA_0, n = -r + Z) : r < It && r >= -It ? (l.value = Ct.AREA_1, n = -r) : r < -It && r >= -(Z + It) ? (l.value = Ct.AREA_2, n = -r - Z) : (l.value = Ct.AREA_3, n = r > 0 ? -r + kt : -r - kt);
  else {
    var h, d, u, _, m, p, w;
    this.face === Ot.RIGHT ? r = ri(r, +Z) : this.face === Ot.BACK ? r = ri(r, +kt) : this.face === Ot.LEFT && (r = ri(r, -Z)), _ = Math.sin(i), m = Math.cos(i), p = Math.sin(r), w = Math.cos(r), h = m * w, d = m * p, u = _, this.face === Ot.FRONT ? (s = Math.acos(h), n = fr(s, u, d, l)) : this.face === Ot.RIGHT ? (s = Math.acos(d), n = fr(s, u, -h, l)) : this.face === Ot.BACK ? (s = Math.acos(-h), n = fr(s, u, -d, l)) : this.face === Ot.LEFT ? (s = Math.acos(-d), n = fr(s, u, h, l)) : (s = n = 0, l.value = Ct.AREA_0);
  }
  return a = Math.atan(12 / kt * (n + Math.acos(Math.sin(n) * Math.cos(It)) - Z)), o = Math.sqrt((1 - Math.cos(s)) / (Math.cos(a) * Math.cos(a)) / (1 - Math.cos(Math.atan(1 / Math.cos(n))))), l.value === Ct.AREA_1 ? a += Z : l.value === Ct.AREA_2 ? a += kt : l.value === Ct.AREA_3 && (a += 1.5 * kt), t.x = o * Math.cos(a), t.y = o * Math.sin(a), t.x = t.x * this.a + this.x0, t.y = t.y * this.a + this.y0, e.x = t.x, e.y = t.y, e;
}
function ed(e) {
  var t = { lam: 0, phi: 0 }, i, r, n, s, o, a, l, h, d, u = { value: 0 };
  if (e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a, r = Math.atan(Math.sqrt(e.x * e.x + e.y * e.y)), i = Math.atan2(e.y, e.x), e.x >= 0 && e.x >= Math.abs(e.y) ? u.value = Ct.AREA_0 : e.y >= 0 && e.y >= Math.abs(e.x) ? (u.value = Ct.AREA_1, i -= Z) : e.x < 0 && -e.x >= Math.abs(e.y) ? (u.value = Ct.AREA_2, i = i < 0 ? i + kt : i - kt) : (u.value = Ct.AREA_3, i += Z), d = kt / 12 * Math.tan(i), o = Math.sin(d) / (Math.cos(d) - 1 / Math.sqrt(2)), a = Math.atan(o), n = Math.cos(i), s = Math.tan(r), l = 1 - n * n * s * s * (1 - Math.cos(Math.atan(1 / Math.cos(a)))), l < -1 ? l = -1 : l > 1 && (l = 1), this.face === Ot.TOP)
    h = Math.acos(l), t.phi = Z - h, u.value === Ct.AREA_0 ? t.lam = a + Z : u.value === Ct.AREA_1 ? t.lam = a < 0 ? a + kt : a - kt : u.value === Ct.AREA_2 ? t.lam = a - Z : t.lam = a;
  else if (this.face === Ot.BOTTOM)
    h = Math.acos(l), t.phi = h - Z, u.value === Ct.AREA_0 ? t.lam = -a + Z : u.value === Ct.AREA_1 ? t.lam = -a : u.value === Ct.AREA_2 ? t.lam = -a - Z : t.lam = a < 0 ? -a - kt : -a + kt;
  else {
    var _, m, p;
    _ = l, d = _ * _, d >= 1 ? p = 0 : p = Math.sqrt(1 - d) * Math.sin(a), d += p * p, d >= 1 ? m = 0 : m = Math.sqrt(1 - d), u.value === Ct.AREA_1 ? (d = m, m = -p, p = d) : u.value === Ct.AREA_2 ? (m = -m, p = -p) : u.value === Ct.AREA_3 && (d = m, m = p, p = -d), this.face === Ot.RIGHT ? (d = _, _ = -m, m = d) : this.face === Ot.BACK ? (_ = -_, m = -m) : this.face === Ot.LEFT && (d = _, _ = m, m = -d), t.phi = Math.acos(-p) - Z, t.lam = Math.atan2(m, _), this.face === Ot.RIGHT ? t.lam = ri(t.lam, -Z) : this.face === Ot.BACK ? t.lam = ri(t.lam, -kt) : this.face === Ot.LEFT && (t.lam = ri(t.lam, +Z));
  }
  if (this.es !== 0) {
    var w, b, g;
    w = t.phi < 0 ? 1 : 0, b = Math.tan(t.phi), g = this.b / Math.sqrt(b * b + this.one_minus_f_squared), t.phi = Math.atan(Math.sqrt(this.a * this.a - g * g) / (this.one_minus_f * g)), w && (t.phi = -t.phi);
  }
  return t.lam += this.long0, e.x = t.lam, e.y = t.phi, e;
}
function fr(e, t, i, r) {
  var n;
  return e < lt ? (r.value = Ct.AREA_0, n = 0) : (n = Math.atan2(t, i), Math.abs(n) <= It ? r.value = Ct.AREA_0 : n > It && n <= Z + It ? (r.value = Ct.AREA_1, n -= Z) : n > Z + It || n <= -(Z + It) ? (r.value = Ct.AREA_2, n = n >= 0 ? n - kt : n + kt) : (r.value = Ct.AREA_3, n += Z)), n;
}
function ri(e, t) {
  var i = e + t;
  return i < -kt ? i += qi : i > +kt && (i -= qi), i;
}
var id = ["Quadrilateralized Spherical Cube", "Quadrilateralized_Spherical_Cube", "qsc"];
const rd = {
  init: Zc,
  forward: td,
  inverse: ed,
  names: id
};
var On = [
  [1, 22199e-21, -715515e-10, 31103e-10],
  [0.9986, -482243e-9, -24897e-9, -13309e-10],
  [0.9954, -83103e-8, -448605e-10, -986701e-12],
  [0.99, -135364e-8, -59661e-9, 36777e-10],
  [0.9822, -167442e-8, -449547e-11, -572411e-11],
  [0.973, -214868e-8, -903571e-10, 18736e-12],
  [0.96, -305085e-8, -900761e-10, 164917e-11],
  [0.9427, -382792e-8, -653386e-10, -26154e-10],
  [0.9216, -467746e-8, -10457e-8, 481243e-11],
  [0.8962, -536223e-8, -323831e-10, -543432e-11],
  [0.8679, -609363e-8, -113898e-9, 332484e-11],
  [0.835, -698325e-8, -640253e-10, 934959e-12],
  [0.7986, -755338e-8, -500009e-10, 935324e-12],
  [0.7597, -798324e-8, -35971e-9, -227626e-11],
  [0.7186, -851367e-8, -701149e-10, -86303e-10],
  [0.6732, -986209e-8, -199569e-9, 191974e-10],
  [0.6213, -0.010418, 883923e-10, 624051e-11],
  [0.5722, -906601e-8, 182e-6, 624051e-11],
  [0.5322, -677797e-8, 275608e-9, 624051e-11]
], Gi = [
  [-520417e-23, 0.0124, 121431e-23, -845284e-16],
  [0.062, 0.0124, -126793e-14, 422642e-15],
  [0.124, 0.0124, 507171e-14, -160604e-14],
  [0.186, 0.0123999, -190189e-13, 600152e-14],
  [0.248, 0.0124002, 710039e-13, -224e-10],
  [0.31, 0.0123992, -264997e-12, 835986e-13],
  [0.372, 0.0124029, 988983e-12, -311994e-12],
  [0.434, 0.0123893, -369093e-11, -435621e-12],
  [0.4958, 0.0123198, -102252e-10, -345523e-12],
  [0.5571, 0.0121916, -154081e-10, -582288e-12],
  [0.6176, 0.0119938, -241424e-10, -525327e-12],
  [0.6769, 0.011713, -320223e-10, -516405e-12],
  [0.7346, 0.0113541, -397684e-10, -609052e-12],
  [0.7903, 0.0109107, -489042e-10, -104739e-11],
  [0.8435, 0.0103431, -64615e-9, -140374e-14],
  [0.8936, 969686e-8, -64636e-9, -8547e-9],
  [0.9394, 840947e-8, -192841e-9, -42106e-10],
  [0.9761, 616527e-8, -256e-6, -42106e-10],
  [1, 328947e-8, -319159e-9, -42106e-10]
], Lo = 0.8487, jo = 1.3523, $o = ie / 5, nd = 1 / $o, ei = 18, Nr = function(e, t) {
  return e[0] + t * (e[1] + t * (e[2] + t * e[3]));
}, sd = function(e, t) {
  return e[1] + t * (2 * e[2] + t * 3 * e[3]);
};
function ad(e, t, i, r) {
  for (var n = t; r; --r) {
    var s = e(n);
    if (n -= s, Math.abs(s) < i)
      break;
  }
  return n;
}
function od() {
  this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
}
function hd(e) {
  var t = ut(e.x - this.long0, this.over), i = Math.abs(e.y), r = Math.floor(i * $o);
  r < 0 ? r = 0 : r >= ei && (r = ei - 1), i = ie * (i - nd * r);
  var n = {
    x: Nr(On[r], i) * t,
    y: Nr(Gi[r], i)
  };
  return e.y < 0 && (n.y = -n.y), n.x = n.x * this.a * Lo + this.x0, n.y = n.y * this.a * jo + this.y0, n;
}
function ld(e) {
  var t = {
    x: (e.x - this.x0) / (this.a * Lo),
    y: Math.abs(e.y - this.y0) / (this.a * jo)
  };
  if (t.y >= 1)
    t.x /= On[ei][0], t.y = e.y < 0 ? -Z : Z;
  else {
    var i = Math.floor(t.y * ei);
    for (i < 0 ? i = 0 : i >= ei && (i = ei - 1); ; )
      if (Gi[i][0] > t.y)
        --i;
      else if (Gi[i + 1][0] <= t.y)
        ++i;
      else
        break;
    var r = Gi[i], n = 5 * (t.y - r[0]) / (Gi[i + 1][0] - r[0]);
    n = ad(function(s) {
      return (Nr(r, s) - t.y) / sd(r, s);
    }, n, lt, 100), t.x /= Nr(On[i], n), t.y = (5 * i + n) * $t, e.y < 0 && (t.y = -t.y);
  }
  return t.x = ut(t.x + this.long0, this.over), t;
}
var ud = ["Robinson", "robin"];
const fd = {
  init: od,
  forward: hd,
  inverse: ld,
  names: ud
};
function cd() {
  this.name = "geocent";
}
function dd(e) {
  var t = xo(e, this.es, this.a);
  return t;
}
function _d(e) {
  var t = So(e, this.es, this.a, this.b);
  return t;
}
var pd = ["Geocentric", "geocentric", "geocent", "Geocent"];
const gd = {
  init: cd,
  forward: dd,
  inverse: _d,
  names: pd
};
var Kt = {
  N_POLE: 0,
  S_POLE: 1,
  EQUIT: 2,
  OBLIQ: 3
}, Ri = {
  h: { def: 1e5, num: !0 },
  // default is Karman line, no default in PROJ.7
  azi: { def: 0, num: !0, degrees: !0 },
  // default is North
  tilt: { def: 0, num: !0, degrees: !0 },
  // default is Nadir
  long0: { def: 0, num: !0 },
  // default is Greenwich, conversion to rad is automatic
  lat0: { def: 0, num: !0 }
  // default is Equator, conversion to rad is automatic
};
function yd() {
  if (Object.keys(Ri).forEach((function(i) {
    if (typeof this[i] > "u")
      this[i] = Ri[i].def;
    else {
      if (Ri[i].num && isNaN(this[i]))
        throw new Error("Invalid parameter value, must be numeric " + i + " = " + this[i]);
      Ri[i].num && (this[i] = parseFloat(this[i]));
    }
    Ri[i].degrees && (this[i] = this[i] * $t);
  }).bind(this)), Math.abs(Math.abs(this.lat0) - Z) < lt ? this.mode = this.lat0 < 0 ? Kt.S_POLE : Kt.N_POLE : Math.abs(this.lat0) < lt ? this.mode = Kt.EQUIT : (this.mode = Kt.OBLIQ, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10)
    throw new Error("Invalid height");
  this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
  var e = this.tilt, t = this.azi;
  this.cg = Math.cos(t), this.sg = Math.sin(t), this.cw = Math.cos(e), this.sw = Math.sin(e);
}
function md(e) {
  e.x -= this.long0;
  var t = Math.sin(e.y), i = Math.cos(e.y), r = Math.cos(e.x), n, s;
  switch (this.mode) {
    case Kt.OBLIQ:
      s = this.sinph0 * t + this.cosph0 * i * r;
      break;
    case Kt.EQUIT:
      s = i * r;
      break;
    case Kt.S_POLE:
      s = -t;
      break;
    case Kt.N_POLE:
      s = t;
      break;
  }
  switch (s = this.pn1 / (this.p - s), n = s * i * Math.sin(e.x), this.mode) {
    case Kt.OBLIQ:
      s *= this.cosph0 * t - this.sinph0 * i * r;
      break;
    case Kt.EQUIT:
      s *= t;
      break;
    case Kt.N_POLE:
      s *= -(i * r);
      break;
    case Kt.S_POLE:
      s *= i * r;
      break;
  }
  var o, a;
  return o = s * this.cg + n * this.sg, a = 1 / (o * this.sw * this.h1 + this.cw), n = (n * this.cg - s * this.sg) * this.cw * a, s = o * a, e.x = n * this.a, e.y = s * this.a, e;
}
function bd(e) {
  e.x /= this.a, e.y /= this.a;
  var t = { x: e.x, y: e.y }, i, r, n;
  n = 1 / (this.pn1 - e.y * this.sw), i = this.pn1 * e.x * n, r = this.pn1 * e.y * this.cw * n, e.x = i * this.cg + r * this.sg, e.y = r * this.cg - i * this.sg;
  var s = ee(e.x, e.y);
  if (Math.abs(s) < lt)
    t.x = 0, t.y = e.y;
  else {
    var o, a;
    switch (a = 1 - s * s * this.pfact, a = (this.p - Math.sqrt(a)) / (this.pn1 / s + s / this.pn1), o = Math.sqrt(1 - a * a), this.mode) {
      case Kt.OBLIQ:
        t.y = Math.asin(o * this.sinph0 + e.y * a * this.cosph0 / s), e.y = (o - this.sinph0 * Math.sin(t.y)) * s, e.x *= a * this.cosph0;
        break;
      case Kt.EQUIT:
        t.y = Math.asin(e.y * a / s), e.y = o * s, e.x *= a;
        break;
      case Kt.N_POLE:
        t.y = Math.asin(o), e.y = -e.y;
        break;
      case Kt.S_POLE:
        t.y = -Math.asin(o);
        break;
    }
    t.x = Math.atan2(e.x, e.y);
  }
  return e.x = t.x + this.long0, e.y = t.y, e;
}
var wd = ["Tilted_Perspective", "tpers"];
const vd = {
  init: yd,
  forward: md,
  inverse: bd,
  names: wd
};
function Ed() {
  if (this.flip_axis = this.sweep === "x" ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10)
    throw new Error();
  if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, this.es !== 0) {
    var e = 1 - this.es, t = 1 / e;
    this.radius_p = Math.sqrt(e), this.radius_p2 = e, this.radius_p_inv2 = t, this.shape = "ellipse";
  } else
    this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
  this.title || (this.title = "Geostationary Satellite View");
}
function xd(e) {
  var t = e.x, i = e.y, r, n, s, o;
  if (t = t - this.long0, this.shape === "ellipse") {
    i = Math.atan(this.radius_p2 * Math.tan(i));
    var a = this.radius_p / ee(this.radius_p * Math.cos(i), Math.sin(i));
    if (n = a * Math.cos(t) * Math.cos(i), s = a * Math.sin(t) * Math.cos(i), o = a * Math.sin(i), (this.radius_g - n) * n - s * s - o * o * this.radius_p_inv2 < 0)
      return e.x = Number.NaN, e.y = Number.NaN, e;
    r = this.radius_g - n, this.flip_axis ? (e.x = this.radius_g_1 * Math.atan(s / ee(o, r)), e.y = this.radius_g_1 * Math.atan(o / r)) : (e.x = this.radius_g_1 * Math.atan(s / r), e.y = this.radius_g_1 * Math.atan(o / ee(s, r)));
  } else this.shape === "sphere" && (r = Math.cos(i), n = Math.cos(t) * r, s = Math.sin(t) * r, o = Math.sin(i), r = this.radius_g - n, this.flip_axis ? (e.x = this.radius_g_1 * Math.atan(s / ee(o, r)), e.y = this.radius_g_1 * Math.atan(o / r)) : (e.x = this.radius_g_1 * Math.atan(s / r), e.y = this.radius_g_1 * Math.atan(o / ee(s, r))));
  return e.x = e.x * this.a, e.y = e.y * this.a, e;
}
function Sd(e) {
  var t = -1, i = 0, r = 0, n, s, o, a;
  if (e.x = e.x / this.a, e.y = e.y / this.a, this.shape === "ellipse") {
    this.flip_axis ? (r = Math.tan(e.y / this.radius_g_1), i = Math.tan(e.x / this.radius_g_1) * ee(1, r)) : (i = Math.tan(e.x / this.radius_g_1), r = Math.tan(e.y / this.radius_g_1) * ee(1, i));
    var l = r / this.radius_p;
    if (n = i * i + l * l + t * t, s = 2 * this.radius_g * t, o = s * s - 4 * n * this.C, o < 0)
      return e.x = Number.NaN, e.y = Number.NaN, e;
    a = (-s - Math.sqrt(o)) / (2 * n), t = this.radius_g + a * t, i *= a, r *= a, e.x = Math.atan2(i, t), e.y = Math.atan(r * Math.cos(e.x) / t), e.y = Math.atan(this.radius_p_inv2 * Math.tan(e.y));
  } else if (this.shape === "sphere") {
    if (this.flip_axis ? (r = Math.tan(e.y / this.radius_g_1), i = Math.tan(e.x / this.radius_g_1) * Math.sqrt(1 + r * r)) : (i = Math.tan(e.x / this.radius_g_1), r = Math.tan(e.y / this.radius_g_1) * Math.sqrt(1 + i * i)), n = i * i + r * r + t * t, s = 2 * this.radius_g * t, o = s * s - 4 * n * this.C, o < 0)
      return e.x = Number.NaN, e.y = Number.NaN, e;
    a = (-s - Math.sqrt(o)) / (2 * n), t = this.radius_g + a * t, i *= a, r *= a, e.x = Math.atan2(i, t), e.y = Math.atan(r * Math.cos(e.x) / t);
  }
  return e.x = e.x + this.long0, e;
}
var Md = ["Geostationary Satellite View", "Geostationary_Satellite", "geos"];
const Pd = {
  init: Ed,
  forward: xd,
  inverse: Sd,
  names: Md
};
var Li = 1.340264, ji = -0.081106, $i = 893e-6, Bi = 3796e-6, Rr = Math.sqrt(3) / 2;
function Ad() {
  this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.es !== 0 && (this.apa = Fo(this.es), this.qp = ce(this.e, 1), this.rqda = Math.sqrt(0.5 * this.qp));
}
function Nd(e) {
  var t = ut(e.x - this.long0, this.over), i = e.y, r = Math.sin(i);
  this.es !== 0 && (r = ce(this.e, r) / this.qp);
  var n = Math.asin(Rr * r), s = n * n, o = s * s * s;
  return e.x = t * Math.cos(n) / (Rr * (Li + 3 * ji * s + o * (7 * $i + 9 * Bi * s))), e.y = n * (Li + ji * s + o * ($i + Bi * s)), this.es !== 0 && (e.x *= this.rqda, e.y *= this.rqda), e.x = this.a * e.x + this.x0, e.y = this.a * e.y + this.y0, e;
}
function Rd(e) {
  e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a, this.es !== 0 && (e.x /= this.rqda, e.y /= this.rqda);
  var t = 1e-9, i = 12, r = e.y, n, s, o, a, l, h;
  for (h = 0; h < i && (n = r * r, s = n * n * n, o = r * (Li + ji * n + s * ($i + Bi * n)) - e.y, a = Li + 3 * ji * n + s * (7 * $i + 9 * Bi * n), r -= l = o / a, !(Math.abs(l) < t)); ++h)
    ;
  return n = r * r, s = n * n * n, e.x = Rr * e.x * (Li + 3 * ji * n + s * (7 * $i + 9 * Bi * n)) / Math.cos(r), e.y = Math.asin(Math.sin(r) / Rr), this.es !== 0 && (e.y = Go(e.y, this.apa)), e.x = ut(e.x + this.long0, this.over), e;
}
var Id = ["eqearth", "Equal Earth", "Equal_Earth"];
const Cd = {
  init: Ad,
  forward: Nd,
  inverse: Rd,
  names: Id
};
var zi = 1e-10;
function Td() {
  var e;
  if (this.phi1 = this.lat1, Math.abs(this.phi1) < zi)
    throw new Error();
  this.es ? (this.en = Kn(this.es), this.m1 = li(
    this.phi1,
    this.am1 = Math.sin(this.phi1),
    e = Math.cos(this.phi1),
    this.en
  ), this.am1 = e / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = Gd, this.forward = Fd) : (Math.abs(this.phi1) + zi >= Z ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = Od, this.forward = Dd);
}
function Fd(e) {
  var t = ut(e.x - (this.long0 || 0), this.over), i = e.y, r, n, s;
  return r = this.am1 + this.m1 - li(i, n = Math.sin(i), s = Math.cos(i), this.en), n = s * t / (r * Math.sqrt(1 - this.es * n * n)), e.x = r * Math.sin(n), e.y = this.am1 - r * Math.cos(n), e.x = this.a * e.x + (this.x0 || 0), e.y = this.a * e.y + (this.y0 || 0), e;
}
function Gd(e) {
  e.x = (e.x - (this.x0 || 0)) / this.a, e.y = (e.y - (this.y0 || 0)) / this.a;
  var t, i, r, n;
  if (i = ee(e.x, e.y = this.am1 - e.y), n = Jn(this.am1 + this.m1 - i, this.es, this.en), (t = Math.abs(n)) < Z)
    t = Math.sin(n), r = i * Math.atan2(e.x, e.y) * Math.sqrt(1 - this.es * t * t) / Math.cos(n);
  else if (Math.abs(t - Z) <= zi)
    r = 0;
  else
    throw new Error();
  return e.x = ut(r + (this.long0 || 0), this.over), e.y = Re(n), e;
}
function Dd(e) {
  var t = ut(e.x - (this.long0 || 0), this.over), i = e.y, r, n;
  return n = this.cphi1 + this.phi1 - i, Math.abs(n) > zi ? (e.x = n * Math.sin(r = t * Math.cos(i) / n), e.y = this.cphi1 - n * Math.cos(r)) : e.x = e.y = 0, e.x = this.a * e.x + (this.x0 || 0), e.y = this.a * e.y + (this.y0 || 0), e;
}
function Od(e) {
  e.x = (e.x - (this.x0 || 0)) / this.a, e.y = (e.y - (this.y0 || 0)) / this.a;
  var t, i, r = ee(e.x, e.y = this.cphi1 - e.y);
  if (i = this.cphi1 + this.phi1 - r, Math.abs(i) > Z)
    throw new Error();
  return Math.abs(Math.abs(i) - Z) <= zi ? t = 0 : t = r * Math.atan2(e.x, e.y) / Math.cos(i), e.x = ut(t + (this.long0 || 0), this.over), e.y = Re(i), e;
}
var Ld = ["bonne", "Bonne (Werner lat_1=90)"];
const jd = {
  init: Td,
  names: Ld
}, Ra = {
  OBLIQUE: {
    forward: Ud,
    inverse: zd
  },
  TRANSVERSE: {
    forward: Wd,
    inverse: Hd
  }
}, Ir = {
  ROTATE: {
    o_alpha: "oAlpha",
    o_lon_c: "oLongC",
    o_lat_c: "oLatC"
  },
  NEW_POLE: {
    o_lat_p: "oLatP",
    o_lon_p: "oLongP"
  },
  NEW_EQUATOR: {
    o_lon_1: "oLong1",
    o_lat_1: "oLat1",
    o_lon_2: "oLong2",
    o_lat_2: "oLat2"
  }
};
function $d() {
  if (this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.title = this.title || "General Oblique Transformation", this.isIdentity = bo.includes(this.o_proj), !this.o_proj)
    throw new Error("Missing parameter: o_proj");
  if (this.o_proj === "ob_tran")
    throw new Error("Invalid value for o_proj: " + this.o_proj);
  const e = this.projStr.replace("+proj=ob_tran", "").replace("+o_proj=", "+proj=").trim(), t = oe(e);
  if (!t)
    throw new Error("Invalid parameter: o_proj. Unknown projection " + this.o_proj);
  t.long0 = 0, this.obliqueProjection = t;
  let i;
  const r = Object.keys(Ir), n = (a) => {
    if (typeof this[a] > "u")
      return;
    const l = parseFloat(this[a]) * $t;
    if (isNaN(l))
      throw new Error("Invalid value for " + a + ": " + this[a]);
    return l;
  };
  for (let a = 0; a < r.length; a++) {
    const l = r[a], h = Ir[l], d = Object.entries(h);
    if (d.some(
      ([_]) => typeof this[_] < "u"
    )) {
      i = h;
      for (let _ = 0; _ < d.length; _++) {
        const [m, p] = d[_], w = n(m);
        if (typeof w > "u")
          throw new Error("Missing parameter: " + m + ".");
        this[p] = w;
      }
      break;
    }
  }
  if (!i)
    throw new Error("No valid parameters provided for ob_tran projection.");
  const { lamp: s, phip: o } = qd(this, i);
  this.lamp = s, Math.abs(o) > lt ? (this.cphip = Math.cos(o), this.sphip = Math.sin(o), this.projectionType = Ra.OBLIQUE) : this.projectionType = Ra.TRANSVERSE;
}
function Bd(e) {
  return this.projectionType.forward(this, e);
}
function kd(e) {
  return this.projectionType.inverse(this, e);
}
function qd(e, t) {
  let i, r;
  if (t === Ir.ROTATE) {
    let n = e.oLongC, s = e.oLatC, o = e.oAlpha;
    if (Math.abs(Math.abs(s) - Z) <= lt)
      throw new Error("Invalid value for o_lat_c: " + e.o_lat_c + " should be < 90°");
    r = n + Math.atan2(-1 * Math.cos(o), -1 * Math.sin(o) * Math.sin(s)), i = Math.asin(Math.cos(s) * Math.sin(o));
  } else if (t === Ir.NEW_POLE)
    r = e.oLongP, i = e.oLatP;
  else {
    let n = e.oLong1, s = e.oLat1, o = e.oLong2, a = e.oLat2, l = Math.abs(s);
    if (Math.abs(s) > Z - lt)
      throw new Error("Invalid value for o_lat_1: " + e.o_lat_1 + " should be < 90°");
    if (Math.abs(a) > Z - lt)
      throw new Error("Invalid value for o_lat_2: " + e.o_lat_2 + " should be < 90°");
    if (Math.abs(s - a) < lt)
      throw new Error("Invalid value for o_lat_1 and o_lat_2: o_lat_1 should be different from o_lat_2");
    if (l < lt)
      throw new Error("Invalid value for o_lat_1: o_lat_1 should be different from zero");
    r = Math.atan2(
      Math.cos(s) * Math.sin(a) * Math.cos(n) - Math.sin(s) * Math.cos(a) * Math.cos(o),
      Math.sin(s) * Math.cos(a) * Math.sin(o) - Math.cos(s) * Math.sin(a) * Math.sin(n)
    ), i = Math.atan(-1 * Math.cos(r - n) / Math.tan(s));
  }
  return { lamp: r, phip: i };
}
function Ud(e, t) {
  let { x: i, y: r } = t;
  i = ut(i - e.long0, e.over);
  const n = Math.cos(i), s = Math.sin(r), o = Math.cos(r);
  t.x = ut(
    Math.atan2(
      o * Math.sin(i),
      e.sphip * o * n + e.cphip * s
    ) + e.lamp
  ), t.y = Math.asin(
    e.sphip * s - e.cphip * o * n
  );
  const a = e.obliqueProjection.forward(t);
  return e.isIdentity && (a.x *= ie, a.y *= ie), a;
}
function Wd(e, t) {
  let { x: i, y: r } = t;
  i = ut(i - e.long0, e.over);
  const n = Math.cos(r), s = Math.cos(i);
  t.x = ut(
    Math.atan2(
      n * Math.sin(i),
      Math.sin(r)
    ) + e.lamp
  ), t.y = Math.asin(-1 * n * s);
  const o = e.obliqueProjection.forward(t);
  return e.isIdentity && (o.x *= ie, o.y *= ie), o;
}
function zd(e, t) {
  e.isIdentity && (t.x *= $t, t.y *= $t);
  const i = e.obliqueProjection.inverse(t);
  let { x: r, y: n } = i;
  if (r < Number.MAX_VALUE) {
    r -= e.lamp;
    const s = Math.cos(r), o = Math.sin(n), a = Math.cos(n);
    t.x = Math.atan2(
      a * Math.sin(r),
      e.sphip * a * s - e.cphip * o
    ), t.y = Math.asin(
      e.sphip * o + e.cphip * a * s
    );
  }
  return t.x = ut(t.x + e.long0), t;
}
function Hd(e, t) {
  e.isIdentity && (t.x *= $t, t.y *= $t);
  const i = e.obliqueProjection.inverse(t);
  let { x: r, y: n } = i;
  if (r < Number.MAX_VALUE) {
    const s = Math.cos(n);
    r -= e.lamp, t.x = Math.atan2(
      s * Math.sin(r),
      -1 * Math.sin(n)
    ), t.y = Math.asin(
      s * Math.cos(r)
    );
  }
  return t.x = ut(t.x + e.long0), t;
}
var Qd = ["General Oblique Transformation", "General_Oblique_Transformation", "ob_tran"];
const Vd = {
  init: $d,
  forward: Bd,
  inverse: kd,
  names: Qd
};
function Xd(e) {
  e.Proj.projections.add(br), e.Proj.projections.add(wr), e.Proj.projections.add(Du), e.Proj.projections.add(Wu), e.Proj.projections.add(Xu), e.Proj.projections.add(tf), e.Proj.projections.add(of), e.Proj.projections.add(cf), e.Proj.projections.add(yf), e.Proj.projections.add(Ef), e.Proj.projections.add(Ff), e.Proj.projections.add($f), e.Proj.projections.add(Wf), e.Proj.projections.add(Kf), e.Proj.projections.add(ec), e.Proj.projections.add(ac), e.Proj.projections.add(fc), e.Proj.projections.add(gc), e.Proj.projections.add(wc), e.Proj.projections.add(Mc), e.Proj.projections.add(Ic), e.Proj.projections.add(Dc), e.Proj.projections.add(Bc), e.Proj.projections.add(Qc), e.Proj.projections.add(Yc), e.Proj.projections.add(rd), e.Proj.projections.add(fd), e.Proj.projections.add(gd), e.Proj.projections.add(vd), e.Proj.projections.add(Pd), e.Proj.projections.add(Cd), e.Proj.projections.add(jd), e.Proj.projections.add(Vd);
}
const Bo = Object.assign(Yl, {
  defaultDatum: "WGS84",
  Proj: oe,
  WGS84: new oe("WGS84"),
  Point: ai,
  toPoint: Vn,
  defs: Ht,
  nadgrid: Cl,
  transform: Jl,
  mgrs: Zl,
  version: "__VERSION__"
});
Xd(Bo);
const Kd = async (e, t) => {
  const i = new AbortController(), r = setTimeout(() => i.abort(), t);
  try {
    const n = await fetch(e, {
      headers: { Accept: "application/json" },
      signal: i.signal
    });
    if (!n.ok)
      throw new Error(`HTTP error ${n.status} loading context ${e}`);
    return await n.json();
  } finally {
    clearTimeout(r);
  }
}, Jd = (e) => {
  const t = (r, n) => {
    if (!r || !Object.keys(r).length)
      return n;
    const s = { ...r };
    for (const [o, a] of Object.entries(n))
      s[o] = a;
    return s;
  };
  if (!e.length)
    return {};
  if (e.length === 1)
    return e[0];
  let i = e[0];
  for (let r = 1; r < e.length; r++)
    i = t(i, e[r]);
  return i;
}, cr = /* @__PURE__ */ new Map(), Yd = (e, t) => {
  try {
    return new URL(e, t).toString();
  } catch {
    return e;
  }
};
async function ko(e, t = {}) {
  const { requestTimeout: i = 1e4 } = t, r = async (s, o, a) => {
    for (const [l, h] of Object.entries(s))
      if (l === "@context") {
        const d = await n(h, o, a);
        s[l] = d.length === 1 ? d[0] : d;
      } else typeof h == "object" && h !== null && await r(h, o, a);
  }, n = async (s, o, a) => {
    if (s === void 0)
      return [];
    if (s === null)
      return [null];
    if (Array.isArray(s))
      return (await Promise.all(s.map((d) => n(d, o, a)))).flat();
    if (typeof s == "object")
      return await r(s, o, a), [s];
    const l = Yd(s, a);
    if (o != null && o.includes(l))
      throw new Error("Circular dependencies found: " + o.join(" -> ") + " -> " + l);
    const h = [...o ?? [], l];
    if (!cr.has(l)) {
      const d = Kd(l, i).then(async (u) => (await n(u["@context"], h, l)).map((m) => {
        if (!m)
          return m;
        const { "@base": p, ...w } = m;
        return w;
      }));
      d.catch(() => cr.delete(l)), cr.set(l, d);
    }
    return cr.get(l);
  };
  return n(e, void 0, t.baseUrl);
}
async function Zd(e, t = {}) {
  const i = typeof e == "object" && e !== null && "@context" in e ? e["@context"] : e, r = await ko(i, t);
  return Jd(r.map((n) => n ?? {}));
}
const ui = (e) => (t) => `${e}${t}`, qo = ui("http://www.w3.org/2004/02/skos/core#"), Uo = ui("http://www.w3.org/2000/01/rdf-schema#"), Wo = ui("http://purl.org/dc/terms/"), zo = ui("http://purl.org/dc/elements/1.1/"), t0 = ui("https://schema.org/"), e0 = ui("http://xmlns.com/foaf/0.1/"), i0 = [
  qo("prefLabel"),
  Wo("title"),
  zo("title"),
  t0("name"),
  e0("name"),
  Uo("label")
], r0 = [
  qo("definition"),
  Wo("description"),
  zo("description"),
  Uo("comment")
];
let Ln = 0;
const ni = [];
function Ia() {
  for (; ni.length && Ln < ni[0].limit; )
    Ln++, ni.shift().start();
}
async function n0(e, { limit: t, timeout: i, priority: r = !1 }) {
  await new Promise((o) => {
    const a = r ? ni.findIndex((l) => !l.priority) : -1;
    ni.splice(a < 0 ? ni.length : a, 0, { limit: Math.max(1, t), priority: r, start: o }), Ia();
  });
  const n = new AbortController(), s = setTimeout(() => n.abort(), i);
  try {
    return await e(n.signal);
  } finally {
    clearTimeout(s), Ln--, Ia();
  }
}
const s0 = 500, Cr = {};
let jn = 0, xn = !1;
function Ho() {
  xn || (xn = !0, setTimeout(() => {
    xn = !1, jn || Object.values(Cr).forEach((e) => e.send());
  }, 0));
}
async function a0(e) {
  jn++;
  try {
    return await e();
  } finally {
    jn--, Ho();
  }
}
const o0 = (e) => /^[a-z][a-z0-9+.-]*:[^\u0000- <>"{}|^`\\]*$/i.test(e);
function h0(e, t) {
  const i = [];
  let r;
  const n = new Promise((a) => r = a), s = {
    uris: i,
    result: n,
    send() {
      clearTimeout(o), delete Cr[e], r(t(`DESCRIBE ${i.map((a) => `<${a}>`).join(" ")}`));
    }
  }, o = setTimeout(s.send, s0);
  return s;
}
function l0(e, t, i, r) {
  var n;
  const s = (n = Cr[e]) !== null && n !== void 0 ? n : Cr[e] = h0(e, r);
  return s.uris.push(t), s.uris.length >= i ? s.send() : Ho(), s.result;
}
const Qo = {
  labelPredicates: i0,
  descriptionPredicates: r0,
  maxConcurrentRequests: 6,
  sparqlBatchSize: 50,
  requestTimeout: 1e4
}, Sn = {}, Mn = {}, u0 = /* @__PURE__ */ new Set([
  "text/turtle",
  "text/n3",
  "application/n-triples",
  "application/n-quads",
  "application/trig",
  "text/anot+turtle"
]), f0 = [
  "text/turtle",
  "application/n-triples",
  "application/n-quads",
  "application/trig",
  "application/ld+json",
  "application/rdf+xml"
].join(", ");
function c0() {
  var e;
  if (typeof navigator < "u" && (!((e = navigator.languages) === null || e === void 0) && e.length))
    return Array.from(navigator.languages);
  try {
    return [Intl.DateTimeFormat().resolvedOptions().locale];
  } catch {
    return [];
  }
}
function Ca(e, t, i, r = c0()) {
  const n = Me.namedNode(t);
  for (const s of i) {
    const o = e.getQuads(n, Me.namedNode(s), null, null).filter((h) => h.object.termType === "Literal");
    if (!o.length)
      continue;
    for (const h of r) {
      const d = h.split("-")[0].toLowerCase(), u = o.find((_) => {
        var m;
        const p = (m = _.object.language) === null || m === void 0 ? void 0 : m.toLowerCase();
        return p === h.toLowerCase() || (p == null ? void 0 : p.split("-")[0]) === d;
      });
      if (u)
        return u.object.value;
    }
    const a = o.find((h) => !h.object.language);
    if (a)
      return a.object.value;
    const l = o.find((h) => {
      var d;
      return ((d = h.object.language) === null || d === void 0 ? void 0 : d.toLowerCase()) === "en";
    });
    return (l ?? o[0]).object.value;
  }
  return null;
}
function Vo(e, t, i) {
  const r = new Jt(), n = i === "text/anot+turtle" ? "text/turtle" : i, s = new Ha({ baseIRI: t, format: n });
  return new Promise((o, a) => {
    s.parse(e, (l, h) => {
      if (l)
        return a(l);
      h ? r.addQuad(h) : o(r);
    });
  });
}
async function d0(e, t) {
  var i;
  const r = await import("./jsonld-ui-utils-CMYq8l3H.js"), n = (i = r.default) !== null && i !== void 0 ? i : r;
  if (!(n != null && n.toRDF))
    throw new Error("jsonld peer dependency is not available");
  const s = JSON.parse(e), o = await n.toRDF(s, { format: "application/n-quads", base: t });
  return Vo(o, t, "application/n-quads");
}
async function _0(e, t) {
  const i = new Jt();
  return new Promise((r, n) => {
    const s = new kh.RdfXmlParser({ baseIRI: t });
    s.on("data", (o) => i.addQuad(o)), s.on("error", n), s.on("end", () => r(i)), s.write(e), s.end();
  });
}
const Tr = (e) => e ? Array.isArray(e) ? e : [e] : [], Xo = async (e, t, i, r, n = !1) => {
  try {
    const s = await n0(async (l) => {
      var h;
      const d = await fetch(e, { ...t, signal: l });
      return d.ok ? {
        contentType: ((h = d.headers.get("content-type")) === null || h === void 0 ? void 0 : h.split(";")[0].trim()) || "text/turtle",
        text: await d.text()
      } : null;
    }, { limit: r.maxConcurrentRequests, timeout: r.requestTimeout, priority: n });
    if (!s)
      return null;
    const { contentType: o, text: a } = s;
    if (u0.has(o))
      return await Vo(a, i, o);
    if (o === "application/ld+json")
      return await d0(a, i);
    if (o === "application/rdf+xml")
      return await _0(a, i);
  } catch {
  }
  return null;
}, Pn = (e, t, i = e) => (e in Mn || (Mn[e] = Xo(e, { headers: { Accept: f0 } }, i, t)), Mn[e]), Ko = (e) => typeof location < "u" && location.protocol === "https:" && e.startsWith("http://") ? "https://" + e.slice(7) : null, Er = async (e, t, i) => {
  const r = await e;
  if (!r)
    return null;
  const n = Ko(t);
  for (const s of n ? [t, n] : [t]) {
    const o = Ca(r, s, i.labelPredicates);
    if (o)
      return { uri: t, label: o, description: Ca(r, s, i.descriptionPredicates) };
  }
  return null;
}, p0 = async (e, t) => {
  const i = e.includes("#") ? e.split("#")[0] : e;
  let r = null;
  if (/^https?:/i.test(e)) {
    const s = Ko(i);
    s && (r = await Er(Pn(s, t, i), e, t)), r || (r = await Er(Pn(i, t), e, t));
  }
  const n = e.includes("#");
  for (const s of [...Tr(t.fallbackRainbowInstances), ...Tr(t.fallbackRainbowInstance)]) {
    if (r || n)
      break;
    const o = new URL(s);
    o.searchParams.set("uri", e), r = await Er(Pn(o.toString(), t), e, t);
  }
  return r;
}, g0 = (e, t) => (i) => Xo(e, {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/turtle, application/n-triples" },
  body: new URLSearchParams({ query: i }).toString()
}, e, t, !0), y0 = async (e, t) => {
  let i = await a0(() => p0(e, t));
  for (const r of [...Tr(t.fallbackSparqlEndpoints), ...Tr(t.fallbackSparqlEndpoint)]) {
    if (i || !o0(e))
      break;
    i = await Er(l0(r, e, t.sparqlBatchSize, g0(r, t)), e, t);
  }
  if (!i)
    throw new Error(`No label data found for <${e}>`);
  return i;
};
async function m0(e, t = {}) {
  const i = { ...Qo, ...t };
  return e in Sn || (Sn[e] = y0(e, i)), Sn[e];
}
const Jo = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
function Ke(e, t) {
  return Array.isArray(t) ? t.reduce(Ke, e) : t === null ? [] : typeof t == "object" ? [...e, t] : e;
}
function b0(e, t) {
  return e.reduce((i, r) => {
    if (!Jo(r, "@base"))
      return i;
    const n = r["@base"];
    if (n === null)
      return null;
    try {
      return new URL(n, i ?? void 0).toString();
    } catch {
      return null;
    }
  }, t);
}
function Yo(e, t) {
  for (let i = e.length - 1; i >= 0; i--)
    if (Jo(e[i], t))
      return e[i][t];
}
function si(e, t) {
  const i = Yo(t, e);
  return typeof i == "string" ? { "@id": i } : i && typeof i == "object" ? i["@id"] === null ? null : i : i === null ? null : void 0;
}
function Ta(e, t) {
  var i;
  if (e.startsWith("@"))
    return e;
  const r = (i = si(e, t)) === null || i === void 0 ? void 0 : i["@id"];
  return r != null && r.startsWith("@") ? r : null;
}
function Fr(e, t, i, r = /* @__PURE__ */ new Set()) {
  var n, s, o;
  if (e.startsWith("@"))
    return e;
  const a = (h) => Fr(h, t, { vocab: !0 }, r);
  if (i.vocab && !r.has(e)) {
    const h = si(e, t);
    if (h === null)
      return null;
    const d = (n = h == null ? void 0 : h["@reverse"]) !== null && n !== void 0 ? n : h == null ? void 0 : h["@id"];
    if (d && d !== e)
      return r.add(e), a(d);
  }
  const l = e.indexOf(":");
  if (l > -1) {
    const h = e.substring(0, l), d = e.substring(l + 1);
    if (h === "_")
      return null;
    if (!d.startsWith("//") && !r.has(h) && si(h, t)) {
      const u = Fr(h, t, { vocab: !0 }, new Set(r));
      if (u)
        return `${u}${d}`;
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(e))
      return e;
  }
  if (i.vocab) {
    const h = Yo(t, "@vocab");
    if (h)
      return `${h.includes(":") ? h : (o = (s = si(h, t)) === null || s === void 0 ? void 0 : s["@id"]) !== null && o !== void 0 ? o : h}${e}`;
  }
  if (i.base) {
    const h = b0(t, i.baseUrl);
    try {
      return h ? new URL(e, h).toString() : null;
    } catch {
      return null;
    }
  }
  return null;
}
const w0 = {
  replaceElements: !0,
  ...Qo
}, v0 = {
  propertiesField: "properties",
  maxDepth: 15,
  maxElements: 100
}, Fa = /* @__PURE__ */ new Set(["@id", "@type", "id", "type"]), E0 = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type", dr = (e, t, i = `${t}s`) => `${e} ${e === 1 ? t : i}`, rs = (e) => e !== null && typeof e == "object" && !Array.isArray(e), x0 = (e) => {
  if (rs(e)) {
    const t = Object.keys(e);
    if (t.length === 1 && (t[0] === "@list" || t[0] === "@set"))
      return e[t[0]];
  }
  return e;
}, S0 = (e) => rs(e) && "@graph" in e && Object.keys(e).every((t) => t === "@graph" || t === "@context"), _r = (e, t, i) => {
  const r = document.createElement("span");
  return r.classList.add(t), r.textContent = i, e.appendChild(r), r;
}, $n = /* @__PURE__ */ new WeakMap();
function M0(e, t, i = {}) {
  const { propertiesField: r, maxDepth: n, maxElements: s } = { ...v0, ...i }, o = (l, h, d, u = !1, _ = []) => {
    const m = x0(h);
    if (S0(m)) {
      const j = "@context" in m ? [..._, m["@context"]] : _;
      o(l, m["@graph"], d, u, j);
      return;
    }
    if (rs(m) && "@value" in m) {
      o(l, m["@value"], d);
      for (const [j, B] of [["@language", "literal-language"], ["@type", "literal-datatype"]])
        j in m && _r(l, B, String(m[j]));
      return;
    }
    if (m === null || typeof m != "object") {
      _r(l, "literal-value", "" + m);
      return;
    }
    const p = Array.isArray(m), w = p ? m.map((j, B) => [String(B), j]) : Object.entries(m).filter(([j]) => j !== "@context");
    if (p && !w.length)
      return;
    if (d > n && w.length) {
      _r(l, "truncated-value", p ? dr(w.length, "item") : dr(w.length, "property", "properties"));
      return;
    }
    const b = document.createElement("table");
    b.classList.add(p ? "array-table" : "object-table");
    const g = !p && "@context" in m ? [..._, m["@context"]] : _;
    g.length && $n.set(b, g), u && !p && (b.innerHTML = "<thead><tr><th>Property</th><th>Value</th></tr></thead>");
    const E = document.createElement("tbody"), v = (j, ...B) => {
      const tt = document.createElement("td");
      return tt.classList.add(...B), j.appendChild(tt), tt;
    };
    let N = s - (p ? 0 : w.filter(([j]) => Fa.has(j)).length);
    const M = w.filter(([j]) => !p && Fa.has(j) || N-- > 0);
    for (const [j, B] of M) {
      const tt = document.createElement("tr");
      if (p)
        o(v(tt, "array-value", "array-entry"), B, d + 1);
      else {
        const F = v(tt, "object-property");
        F.setAttribute("data-property", j), F.textContent = j, o(v(tt, "object-value"), B, d + 1);
      }
      E.appendChild(tt);
    }
    const D = w.length - M.length;
    if (D) {
      const j = document.createElement("tr"), B = v(j, p ? "array-value" : "truncated-cell");
      p || (B.colSpan = 2), _r(B, "truncated-value", p ? dr(D, "more item") : dr(D, "more property", "more properties")), E.appendChild(j);
    }
    b.appendChild(E), l.appendChild(b);
  }, a = document.createElement("div");
  a.classList.add("object-properties"), t.appendChild(a), o(a, r ? e[r] : e, 1, !0);
}
async function P0(e, t, i = {}) {
  const r = { ...w0, ...i }, { baseUrl: n } = r, s = (p) => p.classList.contains("object-table") || $n.has(p), o = (p) => Array.from(p.children).flatMap((w) => s(w) ? [w] : o(w)), a = (p) => Array.from(p.children).flatMap((w) => w.classList.contains("literal-value") ? [w] : w.classList.contains("object-table") ? [] : a(w)), l = (p, w, b = !0) => {
    if (p.setAttribute("data-uri", w), p.classList.add("resource-loading"), m0(w, r).then((g) => {
      let E = p.querySelector(".resource-link") || p;
      g.label && (p.setAttribute("data-label", g.label), r.replaceElements && (E.textContent = g.label)), g.description && (p.setAttribute("data-description", g.description), r.replaceElements && (E.title = g.description)), p.classList.add("resource-resolved");
    }).catch((g) => {
      console.error(`Error resolving URI ${w}: ${g}`, { cause: g }), p.classList.add("resource-error");
    }).finally(() => {
      p.classList.remove("resource-loading");
    }), b) {
      const g = document.createElement("a");
      for (g.href = w, g.target = "_blank", g.classList.add("resource-link"); p.firstChild; )
        g.appendChild(p.firstChild);
      p.appendChild(g);
    }
  }, h = (p, w, b) => {
    for (const g of a(p)) {
      const E = Fr(g.textContent.trim(), w, { ...b, baseUrl: n });
      E && !E.startsWith("@") && l(g, E, r.replaceElements);
    }
  }, d = async (p, w) => {
    try {
      const b = JSON.parse(JSON.stringify(w));
      return (await ko(b, { baseUrl: n, requestTimeout: r.requestTimeout })).reduce(Ke, p);
    } catch (b) {
      return console.warn(`Error loading embedded context: ${b}`, { cause: b }), p;
    }
  }, u = async (p, w) => {
    var b;
    let g = w;
    for (const D of (b = $n.get(p)) !== null && b !== void 0 ? b : [])
      g = await d(g, D);
    if (p.classList.contains("array-table")) {
      await Promise.all(o(p).map((D) => u(D, g)));
      return;
    }
    const E = [], v = Array.from(p.querySelectorAll(":scope > tbody > tr")).flatMap((D) => {
      const j = D.querySelector(":scope > .object-property");
      return j ? [{
        propElem: j,
        valueElem: D.querySelector(":scope > .object-value"),
        name: j.getAttribute("data-property") || j.textContent.trim()
      }] : [];
    }), M = v.filter(({ name: D }) => Ta(D, g) === "@type").flatMap(({ valueElem: D }) => D ? a(D) : []).map((D) => D.textContent.trim()).sort().reduce((D, j) => {
      var B;
      const tt = (B = si(j, g)) === null || B === void 0 ? void 0 : B["@context"];
      return tt === void 0 ? D : Ke(D, tt);
    }, g);
    for (const { propElem: D, valueElem: j, name: B } of v) {
      const tt = Ta(B, M);
      let F = g;
      if (tt === "@type")
        j && h(j, g, { vocab: !0, base: !0 }), l(D, E0, r.replaceElements);
      else if (tt === "@id")
        j && h(j, M, { base: !0 });
      else if (tt)
        F = M;
      else {
        const O = si(B, M), J = Fr(B, M, { vocab: !0 });
        J && l(D, J, r.replaceElements), (O == null ? void 0 : O["@context"]) !== void 0 && (F = Ke(g, O["@context"]));
        const L = O == null ? void 0 : O["@type"];
        if (j && (L === "@id" || L === "@vocab")) {
          const at = (O == null ? void 0 : O["@context"]) === void 0 ? M : Ke(M, O["@context"]);
          h(j, at, { vocab: L === "@vocab", base: !0 });
        }
      }
      j && E.push(...o(j).map((O) => u(O, F)));
    }
    await Promise.all(E);
  }, _ = Ke([], t ?? {}), m = s(e) ? [e] : o(e);
  await Promise.all(m.map((p) => u(p, _)));
}
const A0 = /* @__PURE__ */ new Set([4326, 4979]), Ga = /* @__PURE__ */ new Map();
function Gr(e) {
  let t = e.match(/\/crs\/EPSG\/[^/]+\/(\d+)$/i);
  return t || (t = e.match(/urn:ogc:def:crs:EPSG::(\d+)$/i), t) || (t = e.match(/^EPSG:(\d+)$/), t) ? parseInt(t[1], 10) : null;
}
function Bn(e) {
  const t = Gr(e);
  return t !== null ? A0.has(t) : /\/OGC\/[^/]+\/CRS84h?$/i.test(e) || /urn:ogc:def:crs:OGC:[^:]*:CRS84h?$/i.test(e);
}
function Da(e) {
  if (typeof e == "string") {
    if (Bn(e))
      return null;
    const t = Gr(e);
    return t !== null ? { epsgCode: t } : null;
  }
  if (e !== null && typeof e == "object") {
    const t = e;
    if (t.type === "Reference" && typeof t.href == "string") {
      if (Bn(t.href))
        return null;
      const i = Gr(t.href);
      return i === null ? null : {
        epsgCode: i,
        epoch: typeof t.epoch == "number" ? t.epoch : void 0
      };
    }
  }
  return null;
}
function Zo(e) {
  if (Array.isArray(e)) {
    for (const t of e) {
      const i = Da(t);
      if (i !== null)
        return i;
    }
    return null;
  }
  return Da(e);
}
function th(e) {
  if (!e || typeof e != "object")
    return null;
  const t = e;
  if (t.type !== "name")
    return null;
  const i = t.properties;
  if (!i || typeof i != "object")
    return null;
  const r = i.name;
  if (typeof r != "string" || Bn(r))
    return null;
  const n = Gr(r);
  return n !== null ? { epsgCode: n } : null;
}
function N0(e) {
  if (!e || typeof e != "object")
    return null;
  const t = e;
  if ("coordRefSys" in t) {
    const i = Zo(t.coordRefSys);
    if (i !== null)
      return i;
  }
  if ("crs" in t) {
    const i = th(t.crs);
    if (i !== null)
      return i;
  }
  return null;
}
async function R0(e, t) {
  const i = `EPSG:${e.epsgCode}`;
  if (e.epoch !== void 0 && console.warn(`CRS epoch ${e.epoch} ignored — proj4js does not support coordinate epochs.`), !t.defs(i)) {
    let r = Ga.get(e.epsgCode);
    if (!r) {
      const n = await fetch(`https://epsg.io/${e.epsgCode}.proj4`);
      if (!n.ok)
        throw new Error(`Unknown CRS EPSG:${e.epsgCode} — could not retrieve a definition from epsg.io (HTTP ${n.status})`);
      if (r = (await n.text()).trim(), !r)
        throw new Error(`Unknown CRS EPSG:${e.epsgCode} — epsg.io returned an empty definition`);
      Ga.set(e.epsgCode, r);
    }
    t.defs(i, r);
  }
  return t(i, "WGS84");
}
function pr(e, t) {
  const i = t.forward(e.slice(0, 2));
  return e.length > 2 ? [i[0], i[1], e[2]] : [i[0], i[1]];
}
function eh(e, t) {
  if (!e)
    return e;
  switch (e.type) {
    case "Point":
      return { ...e, coordinates: pr(e.coordinates, t) };
    case "MultiPoint":
    case "LineString":
      return {
        ...e,
        coordinates: e.coordinates.map((i) => pr(i, t))
      };
    case "MultiLineString":
    case "Polygon":
      return {
        ...e,
        coordinates: e.coordinates.map((i) => i.map((r) => pr(r, t)))
      };
    case "MultiPolygon":
      return {
        ...e,
        coordinates: e.coordinates.map((i) => i.map((r) => r.map((n) => pr(n, t))))
      };
    case "GeometryCollection":
      return {
        ...e,
        geometries: e.geometries.map((i) => eh(i, t))
      };
    default:
      return e;
  }
}
const I0 = /* @__PURE__ */ new Set([
  "Point",
  "MultiPoint",
  "LineString",
  "MultiLineString",
  "Polygon",
  "MultiPolygon",
  "GeometryCollection"
]);
function C0(e) {
  return e !== null && typeof e == "object" && I0.has(e.type);
}
function Oa(e, t, i) {
  if (i)
    return { geometryCrs: i, placeCrs: i };
  let { geometryCrs: r, placeCrs: n } = t;
  return e && typeof e == "object" && ("coordRefSys" in e && (n = Zo(e.coordRefSys)), "crs" in e && (r = th(e.crs))), { geometryCrs: r, placeCrs: n };
}
async function T0(e, t = {}) {
  var i, r;
  const n = (i = t.override) !== null && i !== void 0 ? i : null, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a = async (u, _) => {
    if (_ === null)
      return u;
    if (!t.proj4)
      throw new Error('proj4js is required for CRS transformation — include it via <script src="..."> or install it as a dependency');
    let m = s.get(_.epsgCode);
    m || (m = R0(_, t.proj4), s.set(_.epsgCode, m));
    const p = eh(u, await m);
    return o.set(_.epsgCode, _), p;
  }, l = async (u, _) => {
    if (!u || typeof u != "object")
      return u;
    const m = Oa(u, _, n);
    return u.geometry != null ? { ...u, geometry: await a(u.geometry, m.geometryCrs) } : C0(u.place) ? { ...u, geometry: await a(u.place, m.placeCrs) } : u;
  }, h = Oa(e, { geometryCrs: null, placeCrs: null }, n);
  let d = e;
  return (e == null ? void 0 : e.type) === "FeatureCollection" ? d = {
    ...e,
    features: await Promise.all(((r = e.features) !== null && r !== void 0 ? r : []).map((u) => l(u, h)))
  } : (e == null ? void 0 : e.type) === "Feature" && (d = await l(e, { geometryCrs: null, placeCrs: null })), { data: d, sourceCrs: [...o.values()] };
}
const je = "jsonld-ui-popup", F0 = `
.${je} .leaflet-popup-content {
  overflow: auto;
  resize: both;
  box-sizing: border-box;
  min-width: 150px;
  min-height: 60px;
  max-width: var(--jsonld-popup-max-width, 90vw) !important;
  max-height: var(--jsonld-popup-max-height, 80vh) !important;
}
/* Keep cells readable: property names (often links once resolved) never wrap. Width limits apply
   to leaf text only, never to cells that hold nested tables (those must be free to grow, or the
   nested table overflows its cell). Selectors are deliberately specific to win over host page
   styles for the same classes (e.g. max-width / word-break: break-all on .object-value). */
.${je} .leaflet-popup-content .object-property {
  white-space: nowrap;
  word-break: normal;
  overflow-wrap: normal;
}
.${je} .leaflet-popup-content .object-value,
.${je} .leaflet-popup-content .array-value {
  min-width: 0;
  max-width: none;
  word-break: normal;
  overflow-wrap: normal;
}
.${je} .leaflet-popup-content .literal-value {
  display: inline-block;
  vertical-align: top;
  min-width: 10em;
  max-width: 30em;
  overflow-wrap: anywhere;
}
/* Let the popup content be the single scroll container (otherwise the table's own
   horizontal scrollbar ends up at the very bottom of a tall popup). */
.${je} .object-properties {
  overflow: visible;
  width: 100%;
}
`;
let La = !1;
function G0() {
  if (La || typeof document > "u")
    return;
  La = !0;
  const e = document.createElement("style");
  e.setAttribute("data-jsonld-ui-utils", "popup"), e.textContent = F0, document.head.appendChild(e);
}
function D0(e) {
  if (typeof ResizeObserver > "u")
    return;
  let t = null;
  e.on("add", () => {
    var i, r;
    const n = e._contentNode;
    if (!n)
      return;
    n.addEventListener("mousedown", () => {
      const u = (_) => {
        var m;
        !((m = e._container) === null || m === void 0) && m.contains(_.target) || _.stopPropagation();
      };
      document.addEventListener("click", u, !0), document.addEventListener("mouseup", () => {
        setTimeout(() => document.removeEventListener("click", u, !0), 0);
      }, { once: !0, capture: !0 });
    });
    const s = e._map, o = () => {
      var u;
      const _ = (u = s == null ? void 0 : s.getSize) === null || u === void 0 ? void 0 : u.call(s);
      _ && e._container && (e._container.style.setProperty("--jsonld-popup-max-width", `${Math.max(150, Math.min(_.x * 0.6, _.x - 60))}px`), e._container.style.setProperty("--jsonld-popup-max-height", `${Math.max(100, Math.min(_.y * 0.7, _.y - 110))}px`));
    };
    o(), e.update(), s == null || s.on("resize", o), e.once("remove", () => s == null ? void 0 : s.off("resize", o));
    const a = (i = e.getContent()) === null || i === void 0 ? void 0 : i.firstElementChild;
    let l = (r = a == null ? void 0 : a.offsetWidth) !== null && r !== void 0 ? r : 0, h = !1;
    const d = a ? new ResizeObserver(() => {
      h || Math.abs(a.offsetWidth - l) < 2 || (l = a.offsetWidth, h = !0, requestAnimationFrame(() => {
        h = !1, e._container && !n.style.height && (e.update(), l = a.offsetWidth);
      }));
    }) : null;
    a && d && (d.observe(a), e.once("remove", () => d.disconnect())), t = new ResizeObserver(() => {
      e._container && typeof e._updatePosition == "function" && (e._containerWidth = e._container.offsetWidth, e._updatePosition());
    }), t.observe(n);
  }), e.on("remove", () => {
    t == null || t.disconnect(), t = null;
  });
}
async function K0(e, t, i = {}) {
  const { ldContext: r, popupOptions: n = {}, augmentOptions: s = {}, baseUrl: o, maxDepth: a, maxElements: l, onEachFeature: h, coordRefSys: d, proj4: u, crsAttribution: _ = !0, ...m } = i, p = d ? N0({ coordRefSys: d }) : null, { data: w, sourceCrs: b } = await T0(t, {
    override: p,
    proj4: u ?? Bo
  }), g = _ && b.length ? `Original CRS: ${b.map((v) => `EPSG:${v.epsgCode}`).join(", ")}` : null, E = [m.attribution, g].filter(Boolean).join(" | ") || void 0;
  return e.geoJSON(w, {
    ...m,
    ...E !== void 0 ? { attribution: E } : {},
    onEachFeature(v, N) {
      if (h && h(v, N), v.id != null && N.bindTooltip(String(v.id), { permanent: !1 }), !v.properties || Object.keys(v.properties).length === 0)
        return;
      const M = document.createElement("div");
      M0(v, M, {
        ...a !== void 0 ? { maxDepth: a } : {},
        ...l !== void 0 ? { maxElements: l } : {}
      }), G0();
      const D = [je, n.className].filter(Boolean).join(" ");
      N.bindPopup(M, { maxWidth: 1e4, ...n, className: D }), D0(N.getPopup());
      const B = [t != null && typeof t == "object" && "@context" in t ? t["@context"] : null, r].filter((tt) => tt != null);
      if (B.length > 0) {
        const tt = B.length === 1 ? B[0] : B;
        Zd(tt, { baseUrl: o }).then((F) => {
          P0(M, F, { baseUrl: o, ...s });
        });
      }
    }
  });
}
export {
  K0 as createJsonLDGeoJSONLayer
};
