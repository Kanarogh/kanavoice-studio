// Ponte entre o KanaVoice Studio (Dart) e o ffmpeg.wasm.
// Os arquivos vêm do jsDelivr numa versão fixa, e cada um é conferido
// pelo SHA-256 antes de rodar (se mudar uma vírgula, não carrega).
// Versão de uma thread só: não precisa de cabeçalhos especiais no site.
(function () {
  const CDN = 'https://cdn.jsdelivr.net/npm/';
  const ARQUIVOS = {
    principal: ['@ffmpeg/ffmpeg@0.12.15/dist/umd/ffmpeg.js', 'rUz+lXWJmV3qA/yN4f1en1y0VYpygpExciAwgqZbv6o=', 'text/javascript'],
    worker: ['@ffmpeg/ffmpeg@0.12.15/dist/umd/814.ffmpeg.js', 'l29BdK59qAwNT5Uj7m3ePsvOfcLuOSsqUyIEmrubhic=', 'worker'],
    core: ['@ffmpeg/core@0.12.10/dist/umd/ffmpeg-core.js', 'smarW5UlVYgd1jEGY5hplKGCrLK3/yXPEKJfejesKyE=', 'text/javascript'],
    wasm: ['@ffmpeg/core@0.12.10/dist/umd/ffmpeg-core.wasm', 'n1eUelvVMNjwDFs/LLKjSS+qfl2CMxU0LWqGVtCmt7c=', 'application/wasm'],
  };

  let carregando = null;
  let ffmpeg = null;
  let fila = Promise.resolve();
  const log = [];

  async function baixarConferido([caminho, sha256, tipo]) {
    const r = await fetch(CDN + caminho, { cache: 'force-cache' });
    if (!r.ok) throw new Error('ffmpeg: não baixou ' + caminho + ' (' + r.status + ')');
    const dados = await r.arrayBuffer();
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', dados));
    const b64 = btoa(String.fromCharCode(...h));
    if (b64 !== sha256) throw new Error('ffmpeg: ' + caminho + ' veio diferente do esperado');
    return URL.createObjectURL(new Blob(tipo === 'worker' ? [IMPORT_SCRIPTS, dados] : [dados], { type: tipo === 'worker' ? 'text/javascript' : tipo }));
  }

  // O worker do ffmpeg.wasm roda como módulo, onde importScripts não existe;
  // sem ele, o worker tenta um import() que não acha endereços blob:. Este
  // importScripts lê o ffmpeg-core.js (já conferido) e roda no escopo global.
  const IMPORT_SCRIPTS =
    'self.importScripts = function () { for (const u of arguments) {' +
    ' const x = new XMLHttpRequest(); x.open("GET", u, false); x.send();' +
    ' if (x.status !== 200 && x.status !== 0) throw new Error("importScripts: " + u);' +
    ' (0, eval)(x.responseText); } };\n';

  function rodarScript(url) {
    return new Promise((ok, erro) => {
      const s = document.createElement('script');
      s.src = url;
      s.onload = ok;
      s.onerror = () => erro(new Error('ffmpeg: o script não carregou'));
      document.head.appendChild(s);
    });
  }

  async function carregar() {
    const [principal, worker, core, wasm] = await Promise.all(
      [ARQUIVOS.principal, ARQUIVOS.worker, ARQUIVOS.core, ARQUIVOS.wasm].map(baixarConferido),
    );
    if (!window.FFmpegWASM) await rodarScript(principal);
    const f = new window.FFmpegWASM.FFmpeg();
    f.on('log', (e) => {
      log.push(e.message);
      if (log.length > 40) log.shift();
    });
    await f.load({ classWorkerURL: worker, coreURL: core, wasmURL: wasm });
    ffmpeg = f;
  }

  async function rodar(args, nomes, dados, saida) {
    log.length = 0;
    // Cópia: o writeFile transfere o buffer pro worker e deixaria o original
    // (o áudio do take, no Dart) vazio.
    for (let i = 0; i < nomes.length; i++) await ffmpeg.writeFile(nomes[i], dados[i].slice());
    let codigo;
    let out = null;
    try {
      codigo = await ffmpeg.exec(args);
      if (codigo === 0) out = await ffmpeg.readFile(saida);
    } finally {
      for (const n of [...nomes, saida]) {
        try {
          await ffmpeg.deleteFile(n);
        } catch (_) {}
      }
    }
    if (codigo !== 0) throw new Error(log.slice(-6).join('\n') || 'ffmpeg saiu com código ' + codigo);
    return out;
  }

  window.kvFfmpeg = {
    carregar() {
      if (!carregando) carregando = carregar().catch((e) => {
        carregando = null;
        throw e;
      });
      return carregando;
    },
    // Um de cada vez: o ffmpeg.wasm só tem um lugar de trabalho.
    rodar(args, nomes, dados, saida) {
      const p = fila.then(() => rodar(args, nomes, dados, saida));
      fila = p.catch(() => {});
      return p;
    },
  };
})();
