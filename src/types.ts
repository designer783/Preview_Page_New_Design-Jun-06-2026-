export interface Review {
  id: number;
  author: string;
  rating: number; // 1 to 5
  date: string;
  text: string;
  location: string;
}

export interface Plan {
  id: 'single' | 'four' | 'five';
  name: string;
  reportsCount: number;
  price: number;
  originalPrice?: number;
  badge?: string;
  badgeColor?: string;
  savings?: string;
}

export interface SpecItem {
  label: string;
  value: string;
}

export interface RecordCheckItem {
  id: string;
  title: string;
  status: 'ok' | 'warning' | 'alert' | 'loading' | 'hidden';
  details?: string;
}
