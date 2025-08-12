export interface Driver {
  id: string;
  name: string;
  vehicle: string;
  hoursWorkedPreviousDay: number;
  status: 'available' | 'on-route' | 'off-duty';
}

export interface Route {
  id: string;
  origin: string;
  destination: string;
  distance: number; // in km
  baseTime: number; // in minutes
  traffic: 'Low' | 'Medium' | 'High';
}

export interface Order {
  id: string;
  customerName: string;
  value: number; // in INR
  maxTime: number; // max delivery time in minutes
  routeId: string;
}

export interface KPIs {
  totalProfit: number;
  efficiencyScore: number;
  onTimeCount: number;
  lateCount: number;
  fuelCostTotal: number;
  totalOrders: number;
}

export interface OrderResult extends Order {
  driverId: string | null;
  deliveryTime: number;
  status: 'On Time' | 'Late' | 'Not Dispatched';
  profit: number;
  fuelCost: number;
}

export interface SimulationResult {
  kpis: KPIs;
  orders: OrderResult[];
}
