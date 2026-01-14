const buildProductMap = (products) => {
  return products.reduce((map, product) => {
    map[product.productId] = product;
    return map;
  }, {});
};

const calculateGrossSales = (items, productMap) => {
  return items.reduce((total, item) => {
    const product = productMap[item.productId];
    const quantity = Number(item.Quantity || item.quantity || 0);
    if (!product || quantity === 0) return total;
    return total + product.unitPrice * quantity;
  }, 0);
};

const calculateTotalCOGS = (items, productMap) => {
  return items.reduce((total, item) => {
    const product = productMap[item.productId];
    const quantity = Number(item.Quantity || item.quantity || 0);
    if (!product || quantity === 0) return total;
    return total + product.cogs * quantity;
  }, 0);
};

const calculateSales = (grossSales, taxes, discounts, shipping) => {
  return grossSales + (taxes || 0) - (discounts || 0) + (shipping || 0);
};

const calculateGrossProfit = (sales, totalCOGS) => {
  return sales - totalCOGS;
};

const calculateGrossMargin = (grossProfit, sales) => {
  if (!sales) return 0;
  return (grossProfit / sales) * 100;
};

const roundTo1Decimal = (value) => {
  return Math.round((value || 0) * 10) / 10;
};

const calculateOrderAnalytics = (order, products) => {
  const productMap = buildProductMap(products);

  const totalTaxes = order.productLineItems.reduce(
    (sum, item) => sum + (item.taxes || 0),
    0
  );

  const totalDiscounts = order.productLineItems.reduce(
    (sum, item) => sum + (item.discounts || 0),
    0
  );

  const grossSales = calculateGrossSales(order.productLineItems, productMap);
  const totalCOGS = calculateTotalCOGS(order.productLineItems, productMap);
  const sales = calculateSales(grossSales, totalTaxes, totalDiscounts, order.shipping);
  const grossProfit = calculateGrossProfit(sales, totalCOGS);
  const grossMargin = calculateGrossMargin(grossProfit, sales);

  return {
    orderNumber: order.orderNumber,
    grossSales: roundTo1Decimal(grossSales),
    discounts: roundTo1Decimal(totalDiscounts),
    taxes: roundTo1Decimal(totalTaxes),
    shipping: roundTo1Decimal(order.shipping),
    sales: roundTo1Decimal(sales),
    totalCOGS: roundTo1Decimal(totalCOGS),
    grossProfit: roundTo1Decimal(grossProfit),
    grossMargin: roundTo1Decimal(grossMargin)
  };
};

module.exports = {
  calculateGrossSales,
  calculateTotalCOGS,
  calculateSales,
  calculateGrossProfit,
  calculateGrossMargin,
  roundTo1Decimal,
  calculateOrderAnalytics
};
