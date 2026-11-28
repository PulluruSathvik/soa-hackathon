export const initialMockStations = [
  {
    id: 1,
    stationName: "VoltGrid Metro Hub #1",
    location: "Downtown Central, Bay Area",
    totalChargers: 4,
    availableChargers: 3,
    status: "ACTIVE",
    maxPowerCapacityKw: 150.0,
    currentLoadKw: 50.0,
    pricePerKwh: 0.28,
    chargerType: "DC_FAST",
  },
  {
    id: 2,
    stationName: "VoltGrid Express Station #2",
    location: "Highway 101, Exit 24",
    totalChargers: 6,
    availableChargers: 5,
    status: "ACTIVE",
    maxPowerCapacityKw: 120.0,
    currentLoadKw: 22.0,
    pricePerKwh: 0.22,
    chargerType: "AC_LEVEL_2",
  },
  {
    id: 3,
    stationName: "VoltGrid Silicon Oasis Supercharger",
    location: "Tech Boulevard, Silicon Valley",
    totalChargers: 8,
    availableChargers: 6,
    status: "ACTIVE",
    maxPowerCapacityKw: 250.0,
    currentLoadKw: 96.4,
    pricePerKwh: 0.32,
    chargerType: "DC_FAST",
  },
  {
    id: 4,
    stationName: "VoltGrid Green Port Terminal",
    location: "Harbor Boulevard, Pier 39",
    totalChargers: 4,
    availableChargers: 0,
    status: "MAINTENANCE",
    maxPowerCapacityKw: 100.0,
    currentLoadKw: 0.0,
    pricePerKwh: 0.25,
    chargerType: "DC_FAST",
  }
];

export const initialMockUser = {
  id: 1,
  name: "Alex Driver",
  email: "alex.driver@voltgrid.com",
  phone: "+1-555-0199",
  role: "ROLE_CUSTOMER",
  token: "mock-jwt-token-alex-voltgrid"
};

export const initialMockAdmin = {
  id: 2,
  name: "Sarah Grid Admin",
  email: "sarah.admin@voltgrid.com",
  phone: "+1-555-0188",
  role: "ROLE_ADMIN",
  token: "mock-jwt-token-sarah-voltgrid"
};

export const initialMockBookings = [
  {
    id: 101,
    userId: 1,
    stationId: 1,
    chargerSlotId: 1,
    bookingTime: new Date(Date.now() - 3600000).toISOString(),
    startTime: new Date(Date.now() - 1800000).toISOString(),
    endTime: null,
    durationMinutes: 30,
    requestedPowerKw: 50.0,
    energyConsumedKwh: 24.5,
    currentChargingRateKw: 48.8,
    batterySoCPercentage: 68.0,
    status: "CHARGING",
    cost: 6.86,
  },
  {
    id: 100,
    userId: 1,
    stationId: 2,
    chargerSlotId: 3,
    bookingTime: new Date(Date.now() - 86400000).toISOString(),
    startTime: new Date(Date.now() - 86400000).toISOString(),
    endTime: new Date(Date.now() - 82800000).toISOString(),
    durationMinutes: 60,
    requestedPowerKw: 22.0,
    energyConsumedKwh: 22.0,
    currentChargingRateKw: 0.0,
    batterySoCPercentage: 100.0,
    status: "COMPLETED",
    cost: 5.34,
  }
];

export const initialMockBills = [
  {
    id: 1,
    sessionId: 100,
    userId: 1,
    stationId: 2,
    energyConsumedKwh: 22.0,
    baseRatePerKwh: 0.22,
    energyCost: 4.84,
    peakSurcharge: 0.50,
    totalAmount: 5.34,
    paymentStatus: "PAID",
    issuedAt: new Date(Date.now() - 82800000).toISOString(),
    paidAt: new Date(Date.now() - 82500000).toISOString(),
  }
];
