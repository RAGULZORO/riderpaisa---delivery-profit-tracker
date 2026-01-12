
export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  bikeModel: string;
  averageMileage: number; // km per litre
  petrolPrice: number; // current rate in city
}

export interface DailyEntry {
  id: string;
  date: string;
  earnings: number; // Gross payout from Swiggy/Zomato
  kmsDriven: number;
  orders: number;
  hours_worked?: number; // legacy
  hoursWorked: number;
  petrolCost?: number; // Calculated or manual
  netProfit?: number; // Calculated
}

export interface AppState {
  user: UserProfile | null;
  entries: DailyEntry[];
}

export enum View {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  ADD_ENTRY = 'ADD_ENTRY',
  REPORTS = 'REPORTS',
  PROFILE = 'PROFILE'
}
