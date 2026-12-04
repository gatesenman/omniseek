'use strict';

function assertHttpUrl(url, { allowPlaceholders = false } = {}) {
  const raw = String(url ?? '').trim();
  if (!raw) throw new Error('url 不能为空');
  const candidate = allowPlaceholders ? raw.replace(/\{[^{}]+\}/g, 'x') : raw;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('url 格式不正确');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('url 须以 http(s):// 开头');
  }
  if (!parsed.hostname) {
    throw new Error('url 格式不正确');
  }
  return raw;
}

module.exports = { assertHttpUrl };
