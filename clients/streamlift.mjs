// Streamliftsmm API v2 client (Node 18+). Server-side only: never ship your key to a browser.
export class StreamliftError extends Error {}

const ids = (list) => {
  if (!Array.isArray(list) || list.length < 1 || list.length > 100) throw new RangeError('Send 1 to 100 order IDs');
  return list.join(',');
};

export class Streamlift {
  constructor(key, { url = 'https://streamliftsmm.com/api/v2', timeoutMs = 30000 } = {}) {
    Object.assign(this, { key, url, timeoutMs });
  }

  async call(action, params = {}) {
    const response = await fetch(this.url, {
      method: 'POST',
      body: new URLSearchParams({ key: this.key, action, ...params }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!response.ok) throw new StreamliftError(`HTTP ${response.status}`);
    let result;
    try { result = await response.json(); } catch { throw new StreamliftError('Response was not JSON'); }
    if (result && !Array.isArray(result) && result.error) throw new StreamliftError(result.error);
    return result;
  }

  services() { return this.call('services'); }
  // Give quantity, or comments (array) for Custom Comments services.
  // Do not retry blindly after a timeout: the order may already exist.
  async add({ service, link, quantity, comments }) {
    if ((quantity === undefined) === (comments === undefined)) throw new TypeError('Give exactly one of quantity or comments');
    const extra = comments === undefined ? { quantity } : { comments: comments.join('\n') };
    return this.call('add', { service, link, ...extra });
  }
  status(order) { return this.call('status', { order }); }
  async statuses(orders) { return this.call('status', { orders: ids(orders) }); }
  refill(order) { return this.call('refill', { order }); }
  refillStatus(refill) { return this.call('refill_status', { refill }); }
  async cancel(orders) { return this.call('cancel', { orders: ids(orders) }); }
  balance() { return this.call('balance'); }
}
