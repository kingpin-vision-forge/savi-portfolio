type SiteLocation = {
  query: string;
  label?: string;
  listingUrl?: string;
};

// IDs are stable even when the collection is shuffled.
export const heritageLocations: Partial<Record<number, SiteLocation>> = {
  1: { query: '16.833333,75.715556' },
  2: { query: '16.830236,75.736103' },
  3: {
    query: 'Shree Laxmi Narasimha Temple, Toravi, Vijayapura',
    listingUrl: 'https://yandex.com/maps/org/shree_laxmi_narasimha_temple_toravi/123779949662/',
    label: 'Toravi temple listing',
  },
  4: { query: '16.827044,75.702025' },
  5: { query: '16.818629,75.756293' },
  6: { query: '16.830691,75.718333' },
  8: { query: '16.832000,75.709000' },
  9: { query: 'HXFG+565, Basavana Bagewadi, Karnataka' },
  10: { query: '16.826900,75.718400' },
  12: { query: '16.822080,75.728770' },
  14: { query: '16.832400,75.711500' },
  16: { query: '16.823181,75.722140' },
  18: { query: '16.825405,75.709833' },
  20: { query: '16.826029,75.722602' },
  22: { query: '16.816477,75.723311', label: 'Suggested arrival point: Fateh Darwaza (south gate)' },
  24: { query: '16.834500,75.711110' },
  25: { query: '16.825278,75.712222' },
  26: { query: 'Shri Kapileshwar Temple, BLDEA Road, Sholapur, Vijayapura', label: 'Address search · exact pin unconfirmed' },
  27: { query: '16.828823,75.733309' },
  28: { query: '16.826506,75.719216' },
  30: { query: '16.331000,75.888000', label: 'Dam landmark pin' },
  32: { query: '16.828210,75.658269' },
  35: { query: '16.338054,76.135912', label: 'Reported fort location · pin unconfirmed' },
};
