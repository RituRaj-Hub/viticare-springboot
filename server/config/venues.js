// Venue locations for offline sessions
export const VENUES = {
  patna: {
    name: 'Patna',
    address: 'Community Hall, Patna Central, Near Gandhi Maidan, Patna - 800001',
    location: 'Patna, Bihar',
  },
  delhi: {
    name: 'Delhi',
    address: 'Wellness Center, Connaught Place, Block A, New Delhi - 110001',
    location: 'New Delhi, Delhi',
  },
  pune: {
    name: 'Pune',
    address: 'Healing Space, Koregaon Park, Lane 5, Pune - 411001',
    location: 'Pune, Maharashtra',
  },
  bangalore: {
    name: 'Bangalore',
    address: 'Support Center, Indiranagar, 100 Feet Road, Bangalore - 560038',
    location: 'Bangalore, Karnataka',
  },
};

// Get venue details by key
export const getVenueDetails = (venueKey) => {
  return VENUES[venueKey] || null;
};

// Get all venue options for dropdown
export const getVenueOptions = () => {
  return Object.keys(VENUES).map((key) => ({
    key,
    ...VENUES[key],
  }));
};

