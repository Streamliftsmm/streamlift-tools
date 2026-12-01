// Pure calculation logic, shared by the pages and the tests.
(function (root) {
  const valid = (...n) => n.every((x) => Number.isFinite(x) && x >= 0);
  function engagement({ followers, likes = 0, comments = 0, shares = 0, saves = 0, views = 0 }) {
    if (!valid(followers, likes, comments, shares, saves, views)) return null;
    const total = likes + comments + shares + saves;
    return { total, byFollowers: followers ? (total / followers) * 100 : null, byViews: views ? (total / views) * 100 : null };
  }
  function profit({ cost, price, quantity, orders, feePct = 0, fixed = 0 }) {
    if (!valid(cost, price, quantity, orders, feePct, fixed) || feePct > 100) return null;
    const revenue = (price / 1000) * quantity * orders;
    const serviceCost = (cost / 1000) * quantity * orders;
    const fees = revenue * (feePct / 100);
    const net = revenue - serviceCost - fees - fixed;
    const perOrder = (quantity / 1000) * (price * (1 - feePct / 100) - cost);
    return {
      revenue, serviceCost, fees, net,
      margin: revenue ? (net / revenue) * 100 : null,
      breakEven: perOrder > 0 ? Math.ceil(fixed / perOrder - 1e-9) : null,
    };
  }
  const api = { engagement, profit };
  if (typeof module !== 'undefined') module.exports = api; else root.calc = api;
})(this);
