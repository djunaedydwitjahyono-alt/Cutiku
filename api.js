// Pengganti google.script.run untuk halaman di luar Apps Script
window.google = { script: { get run() {
  let ok = () => {}, gagal = () => {};
  const p = new Proxy({}, { get(_, nama) {
    if (nama === 'withSuccessHandler') return f => (ok = f, p);
    if (nama === 'withFailureHandler') return f => (gagal = f, p);
    return (...args) => fetch(API_URL, { method: 'POST', body: JSON.stringify({ fn: nama, args }) })
      .then(r => r.json())
      .catch(() => { throw new Error('Tidak bisa terhubung ke server. Cek internet dan config.js.'); })
      .then(j => { if (!j.ok) throw new Error(j.error); ok(j.data); })
      .catch(gagal);
  } });
  return p;
} } };
