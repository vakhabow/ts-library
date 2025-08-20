function s(n) {
  return (e) => {
    const t = {};
    for (const r of e) {
      const o = n(r);
      t[o] ? t[o].push(r) : t[o] = [r];
    }
    return t;
  };
}
const c = [1.3, 2.1, 2.4, 3.5, 1.2], i = s(Math.floor);
i(c);
function l(n) {
  return (e) => e[n];
}
function a(n) {
  return (e) => {
    const t = [], r = {};
    for (let o = 0; o < e.length; o++) {
      const u = n(e[o]);
      u in r || (t.push(e[o]), r[u] = !0);
    }
    return t;
  };
}
const f = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 1, name: "Apple" },
  // дубликат
  { id: 3, name: "Orange" }
], p = a(l("id")), g = p(f);
console.log(g);
function d(n) {
  return (e) => e.filter(n);
}
const m = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 21 },
  { name: "Charlie", age: 18 }
];
d((n) => n.age >= 18)(m);
