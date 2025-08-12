import type { Driver, Order, Route, SimulationResult, OrderResult } from './types';

interface SimulationSettings {
  driversToUse: number;
}

export function runSimulation(
  allDrivers: Driver[],
  allOrders: Order[],
  allRoutes: Route[],
  settings: SimulationSettings
): SimulationResult {
  const drivers = allDrivers.filter(d => d.status === 'available').slice(0, settings.driversToUse);
  const driverCount = drivers.length;

  if (driverCount === 0) {
    const notDispatchedOrders: OrderResult[] = allOrders.map(order => ({
      ...order,
      driverId: null,
      deliveryTime: 0,
      status: 'Not Dispatched',
      profit: -order.value, // Loss of order value
      fuelCost: 0,
    }));
    return {
      kpis: {
        totalProfit: notDispatchedOrders.reduce((acc, o) => acc + o.profit, 0),
        efficiencyScore: 0,
        onTimeCount: 0,
        lateCount: 0,
        fuelCostTotal: 0,
        totalOrders: allOrders.length,
      },
      orders: notDispatchedOrders,
    };
  }

  let onTimeCount = 0;
  let lateCount = 0;
  let fuelCostTotal = 0;

  const orderResults: OrderResult[] = allOrders.map((order, index) => {
    const driver = drivers[index % driverCount];
    const route = allRoutes.find(r => r.id === order.routeId);

    if (!driver || !route) {
      return {
        ...order,
        driverId: null,
        deliveryTime: 0,
        status: 'Not Dispatched',
        profit: 0,
        fuelCost: 0,
      };
    }

    // Rule: Drivers working > 8 hours previous day are 30% slower
    const isTired = driver.hoursWorkedPreviousDay > 8;
    const deliveryTime = isTired ? route.baseTime * 1.3 : route.baseTime;

    // Rule: Fuel cost = ₹5/km (+₹2 if traffic level is High)
    const fuelRate = route.traffic === 'High' ? 7 : 5;
    const fuelCost = route.distance * fuelRate;
    fuelCostTotal += fuelCost;

    // Rule: ₹50 penalty for late delivery (>10 min delay)
    const isLate = deliveryTime > order.maxTime + 10;
    let profit = order.value - fuelCost;
    if (isLate) {
      lateCount++;
      profit -= 50;
    } else {
      onTimeCount++;
      // Rule: 10% bonus for orders > ₹1000 delivered on time
      if (order.value > 1000) {
        profit += order.value * 0.1;
      }
    }

    return {
      ...order,
      driverId: driver.id,
      deliveryTime: Math.round(deliveryTime),
      status: isLate ? 'Late' : 'On Time',
      profit: Math.round(profit),
      fuelCost: Math.round(fuelCost),
    };
  });

  const totalProfit = orderResults.reduce((acc, o) => acc + o.profit, 0);
  const totalOrders = allOrders.length;
  const efficiencyScore = totalOrders > 0 ? (onTimeCount / totalOrders) * 100 : 0;

  return {
    kpis: {
      totalProfit: Math.round(totalProfit),
      efficiencyScore: Math.round(efficiencyScore),
      onTimeCount,
      lateCount,
      fuelCostTotal: Math.round(fuelCostTotal),
      totalOrders,
    },
    orders: orderResults,
  };
}
