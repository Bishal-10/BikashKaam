export const COUNTRIES = [
  {
    id: 'NP',
    name: 'Nepal',
    nepaliName: 'नेपाल',
    flag: '🇳🇵',
    currency: 'NPR',
    currencySymbol: 'NPR',
    cities: [
      'Kathmandu',
      'Lalitpur',
      'Bhaktapur',
      'Pokhara',
      'Chitwan',
      'Butwal',
      'Biratnagar',
      'Dharan',
      'Hetauda',
      'Nepalgunj',
    ],
  },
  {
    id: 'CA',
    name: 'Canada',
    nepaliName: 'क्यानाडा',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'CAD $',
    cities: ['Toronto', 'Halifax', 'Vancouver', 'Calgary'],
  },
  {
    id: 'US',
    name: 'United States',
    nepaliName: 'अमेरिका',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: 'USD $',
    cities: ['New York', 'Dallas', 'Chicago'],
  },
  {
    id: 'GB',
    name: 'United Kingdom',
    nepaliName: 'बेलायत',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: 'GBP £',
    cities: ['London', 'Manchester'],
  },
  {
    id: 'AU',
    name: 'Australia',
    nepaliName: 'अस्ट्रेलिया',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'AUD $',
    cities: ['Sydney', 'Melbourne', 'Brisbane'],
  },
];

export const getCountryByCode = (code) =>
  COUNTRIES.find((c) => c.id === code) || COUNTRIES[0];

export const getCountryByName = (name) =>
  COUNTRIES.find((c) => c.name === name) || COUNTRIES[0];
