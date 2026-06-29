import { Review, Plan, SpecItem, RecordCheckItem } from './types';

export const CAR_SPECS: SpecItem[] = [
  { label: 'Code', value: 'QBX' },
  { label: 'Engine size', value: '2.5' },
  { label: 'Cylinders configuration', value: 'H-4' },
  { label: 'Displacement', value: '2500' },
  { label: 'Drivetype', value: 'AWD' },
  { label: 'Engine location', value: 'Front' },
  { label: 'Valves', value: '16' },
];

export const PLANS: Plan[] = [
  {
    id: 'single',
    name: '1 Report',
    reportsCount: 1,
    price: 19.99,
    savings: '44% cheaper than Carfax',
  },
  {
    id: 'four',
    name: '4 Reports',
    reportsCount: 4,
    price: 29.99,
  },
  {
    id: 'five',
    name: '5 Reports',
    reportsCount: 5,
    price: 59.99,
    badge: 'Most popular',
  },
];

export const RECORD_CATEGORIES: { id: string; title: string; count: string; type: string }[] = [
  { id: 'sales', title: 'Sales History', count: '4 Sale Records Found', type: 'warning' },
  { id: 'auction', title: 'Auction Records', count: '2 Logs Located', type: 'warning' },
  { id: 'odometer', title: 'Odometer Checks', count: '9 Mileage Logs Verified', type: 'ok' },
  { id: 'damage', title: 'Damage Records', count: 'No Major Incidents Reported', type: 'ok' },
  { id: 'title', title: 'Title Check', count: 'Clean Title Found', type: 'ok' },
  { id: 'theft', title: 'Theft Records', count: '0 Theft Records Reported', type: 'ok' },
  { id: 'lien', title: 'Lien/Loan Records', count: 'No Active Liens Identified', type: 'ok' },
  { id: 'msrp', title: 'MSRP & Specs', count: 'Original Window Sticker & Spec Sheet', type: 'ok' },
];

export const WE_CHECK_FOR: string[] = [
  'Ownership History',
  'Junk & Salvage',
  'Vehicle Specifications',
  'Odometer Readings',
  'Total Loss History',
  'Accident History',
  'Structural Damage',
  'Recalls & Defects',
  'Title Information',
  '60+ Problem Checks',
  'Taxi, Lease, Police Use',
  'Loan Verifications',
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: 'Brian Striemer',
    rating: 5,
    date: 'June 15, 2026',
    location: 'United States',
    text: 'They did a fabulous job with GREAT customer service. Once I entered the VIN number and after only a few minutes my report was in my inbox. The next day I had a follow-up call to ensure I had received everything I ordered and was happy with their service. A very customer-oriented business. I only wish there were more companies like this.',
  },
  {
    id: 2,
    author: 'Elena Rostova',
    rating: 5,
    date: 'May 28, 2026',
    location: 'Canada',
    text: 'Extremely detailed vehicle history. Saved me from buying a flooded car that had a "clean title" in another state. The odometer analysis was very detailed, and getting the original window sticker spec sheet was an amazing bonus. Truly worth every penny!',
  },
  {
    id: 3,
    author: 'Marcus Vance',
    rating: 5,
    date: 'April 12, 2026',
    location: 'United Kingdom',
    text: 'Fast, secure, and accurate. I compared the single report price with other market leaders and this is indeed 44% cheaper while offering identical or even more comprehensive historical databases. Highly recommended for any car buyer.',
  },
  {
    id: 4,
    author: 'Sarah Jenkins',
    rating: 5,
    date: 'March 2, 2026',
    location: 'Australia',
    text: 'Outstanding report structure! The PDF download looks beautiful and contains exhaustive logs, recalls, title histories, and past auction photos of the vehicle. Excellent customer support too when I had a quick billing question.',
  },
];

// Rich mock data representing a fully parsed VIN check report for the 2012 Subaru Forester.
// Users can actually unlock this when they complete the checkout or click "View Sample"!
export const SAMPLE_REPORT_DATA = {
  vin: 'JF2SHABC6CH402568',
  vehicle: '2012 Subaru Forester 2.5X Premium',
  engine: '2.5L H4 DOHC 16V',
  drivetrain: 'All-Wheel Drive (AWD)',
  bodyType: 'SUV Crossover',
  transmission: '4-Speed Automatic',
  assembly: 'Gunma, Japan',
  recordsSummary: {
    totalRecords: 38,
    owners: 2,
    serviceHistory: 14,
    recalls: 2,
    accidents: 0,
    lemonHistory: 0,
    floodDamage: 0,
  },
  ownersTimeline: [
    {
      year: '2012 - 2018',
      title: 'Owner 1 (Personal Use)',
      state: 'New Jersey',
      mileage: '42,100 mi',
      details: 'Vehicle purchased brand new. Serviced regularly at Subaru authorized dealers in Newark. Clean title, regular oil changes and safety inspections passed.',
    },
    {
      year: '2018 - 2024',
      title: 'Owner 2 (Personal Use)',
      state: 'Pennsylvania',
      mileage: '65,991 mi',
      details: 'Purchased as certified pre-owned. Meticulously maintained. Service records indicate replacement of spark plugs, front brakes, and tire rotations. Odometer is authentic.',
    },
  ],
  serviceHistory: [
    { date: '11/14/2023', mileage: '65,120 mi', facility: 'Joe And J Associates (Somerville, NJ)', service: 'Pre-sale multi-point inspection, fluids flushed, detailed, tires balanced.' },
    { date: '04/22/2023', mileage: '60,500 mi', facility: 'Subaru Service Center', service: 'Scheduled 60,000-mile maintenance, cabin air filter replaced, spark plugs replaced.' },
    { date: '09/08/2021', mileage: '48,200 mi', facility: 'Subaru Service Center', service: 'Wheel alignment performed, front brake pads and rotors replaced.' },
    { date: '02/10/2020', mileage: '39,150 mi', facility: 'Express Lube Service', service: 'Engine oil and filter changed, tire rotation, windshield wiper fluid topped up.' },
  ],
  safetyRecalls: [
    { Campaign: 'WUW-08', Component: 'Passenger Airbag Inflator', Status: 'Remedy Available & Executed (05/12/2019)', Details: 'Takata Passenger Airbag Inflator recall. Subaru dealer completed repair under warranty.' },
    { Campaign: 'WTY-84', Component: 'Brake Light Switch', Status: 'Remedy Available & Executed (10/18/2020)', Details: 'Brake light switch might fail leading to issues starting or brake lights staying off. Repaired by dealer.' },
  ],
  auctionLogs: [
    { date: '03/12/2024', mileage: '65,991 mi', price: '$11,800', state: 'Pennsylvania', notes: 'Listed at Dealer-only auto auction. Light mechanical wear, outstanding overall structural rating.' }
  ]
};
