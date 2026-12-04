'use strict';
const { assertHttpUrl } = require('./httpurl');

function sleep(ms, signal) {
  return new Promise((res, rej) => {
    if (signal?.aborted) return rej(Object.assign(new Error('已取消'), { name: 'AbortError' }));
    const t = setTimeout(res, ms);
    const on = () => { clearTimeout(t); rej(Object.assign(new Error('已取消'), { name: 'AbortError' })); };
    signal?.addEventListener('abort', on, { once: true });
  });
}

async function fetchText(url, opt, timeout, signal) {
  assertHttpUrl(url);
  const ac = new AbortController();
  const onParent = () => ac.abort();
  if (signal) {
    if (signal.aborted) throw Object.assign(new Error('已取消'), { name: 'AbortError' });
    signal.addEventListener('abort', onParent, { once: true });
  }
  const t = setTimeout(() => ac.abort(), timeout);
  try {
    const res = await fetch(url, { ...opt, signal: ac.signal, redirect: 'follow' });
    if (!res.ok) {
      const err = new Error('HTTP ' + res.status);
      err.status = res.status;
      throw err;
    }
    return { text: await res.text(), finalUrl: res.url, status: res.status };
  } finally {
    clearTimeout(t);
    signal?.removeEventListener('abort', onParent);
  }
}

/** 429/503 退避重试；其它错误直接抛出 */
async function fetchWithRetry(url, opt, timeout, signal, retries = 2) {
  let last;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fetchText(url, opt, timeout, signal);
    } catch (e) {
      last = e;
      if (e.name === 'AbortError') throw e;
      const retryable = e.status === 429 || e.status === 503 || e.status === 502 || /ECONNRESET|ETIMEDOUT|fetch failed/i.test(e.message || '');
      if (!retryable || i === retries) throw e;
      const wait = Math.min(4000, 400 * Math.pow(2, i)) + Math.random() * 200;
      await sleep(wait, signal);
    }
  }
  throw last;
}

module.exports = { sleep, fetchText, fetchWithRetry };
