import type { Driver, Route, Order } from './types';

export const mockDrivers: Driver[] = [
  { id: 'd1', name: 'Arjun Kumar', vehicle: 'Tata Ace', hoursWorkedPreviousDay: 7, status: 'available' },
  { id: 'd2', name: 'Priya Sharma', vehicle: 'Mahindra Bolero', hoursWorkedPreviousDay: 9, status: 'available' },
  { id: 'd3', name: 'Rohan Patel', vehicle: 'Maruti Eeco', hoursWorkedPreviousDay: 6, status: 'available' },
  { id: 'd4', name: 'Sneha Reddy', vehicle: 'Ashok Leyland Dost', hoursWorkedPreviousDay: 8, status: 'available' },
  { id: 'd5', name: 'Vikram Singh', vehicle: 'Force Urbania', hoursWorkedPreviousDay: 10, status: 'off-duty' },
  { id: 'd6', name: 'Anita Desai', vehicle: 'Tata Ace', hoursWorkedPreviousDay: 4, status: 'available' },
];

export const mockRoutes: Route[] = [
  { id: 'r1', origin: 'Warehouse A', destination: 'Koramangala', distance: 15, baseTime: 35, traffic: 'High' },
  { id: 'r2', origin: 'Warehouse A', destination: 'Indiranagar', distance: 12, baseTime: 25, traffic: 'Medium' },
  { id: 'r3', origin: 'Warehouse B', destination: 'Whitefield', distance: 25, baseTime: 50, traffic: 'High' },
  { id: 'r4', origin: 'Warehouse B', destination: 'HSR Layout', distance: 18, baseTime: 30, traffic: 'Medium' },
  { id: 'r5', origin: 'Warehouse A', destination: 'Jayanagar', distance: 20, baseTime: 40, traffic: 'Low' },
  { id: 'r6', origin: 'Warehouse B', destination: 'Marathahalli', distance: 22, baseTime: 45, traffic: 'High' },
];

export const mockOrders: Order[] = [
  { id: 'o1', customerName: 'Flipkart Hub', value: 1200, maxTime: 45, routeId: 'r1' },
  { id: 'o2', customerName: 'Local Kirana', value: 500, maxTime: 30, routeId: 'r2' },
  { id: 'o3', customerName: 'BigBasket DC', value: 2500, maxTime: 60, routeId: 'r3' },
  { id: 'o4', customerName: 'Startup Office', value: 800, maxTime: 40, routeId: 'r4' },
  { id: 'o5', customerName: 'Reliance Mart', value: 1500, maxTime: 50, routeId: 'r5' },
  { id: 'o6', customerName: 'Pharma Distributor', value: 3000, maxTime: 55, routeId: 'r6' },
  { id: 'o7', customerName: 'Electronics Store', value: 950, maxTime: 35, routeId: 'r2' },
  { id: 'o8', customerName: 'Textile Factory', value: 1800, maxTime: 50, routeId: 'r1' },
];
