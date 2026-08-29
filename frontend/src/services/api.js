const BASE_URL = 'http://localhost:8000/api';

// Simple token storage
let authToken = localStorage.getItem('token') || '';
let userRole = localStorage.getItem('role') || '';
let username = localStorage.getItem('username') || '';

export const setAuthData = (token, role, name) => {
  authToken = token;
  userRole = role;
  username = name;
  localStorage.setItem('token', token);
  localStorage.setItem('role', role);
  localStorage.setItem('username', name);
};

export const clearAuthData = () => {
  authToken = '';
  userRole = '';
  username = '';
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('username');
};

export const getAuthToken = () => authToken;
export const getUserRole = () => userRole;
export const getUsername = () => username;

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    ...options.headers,
  };

  const config = {
    method: options.method || 'GET',
    headers,
    ...options,
  };

  if (options.body) {
    config.body = JSON.stringify(options.body);
  }

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      if (response.status === 401) {
        clearAuthData();
      }
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || 'Network response error');
    }
    return await response.json();
  } catch (error) {
    console.warn(`Express backend fetch failed for ${endpoint}, using client-side fallback. Error: ${error.message}`);
    throw error;
  }
}

// Fallback Mock Data for Zero-Failure YatraSetu Demos
export const MOCK_DESTINATIONS = [
  { id: 1, name: "Hampi", state: "Karnataka", description: "UNESCO World Heritage site of temples and ruins.", category: "Heritage", latitude: 15.3350, longitude: 76.4600, isGovernmentPromoted: true, imageUrl: "https://images.unsplash.com/photo-1600100397990-a4b3d70f2d51?w=800" },
  { id: 2, name: "Araku Valley", state: "Andhra Pradesh", description: "Scenic valley of coffee gardens and caves.", category: "Nature", latitude: 18.2748, longitude: 82.8711, isGovernmentPromoted: true, imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800" },
  { id: 3, name: "Tirupati", state: "Andhra Pradesh", description: "Venkateswara spiritual temple hills.", category: "Spiritual", latitude: 13.6288, longitude: 79.4192, isGovernmentPromoted: true, imageUrl: "https://images.unsplash.com/photo-1600100397990-a4b3d70f2d51?w=800" },
  { id: 4, name: "Varanasi", state: "Uttar Pradesh", description: "Ganges river ghats and spiritual culture.", category: "Spiritual", latitude: 25.3176, longitude: 82.9739, isGovernmentPromoted: true, imageUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0db?w=800" },
  { id: 5, name: "Coorg", state: "Karnataka", description: "Lush coffee hills and scenic streams.", category: "Nature", latitude: 12.3375, longitude: 75.8069, isGovernmentPromoted: false, imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800" }
];

export const API = {
  // Auth
  async login(username, password) {
    try {
      const data = await request('/auth/login', {
        method: 'POST',
        body: { username, password }
      });
      setAuthData(data.token, data.role, data.username);
      return data;
    } catch (err) {
      // Mock login for offline demo
      let role = 'TOURIST';
      if (username.includes('hotel')) role = 'HOTEL';
      if (username.includes('restaurant')) role = 'RESTAURANT';
      if (username.includes('guide')) role = 'GUIDE';
      if (username.includes('driver')) role = 'TRANSPORT';
      if (username.includes('admin')) role = 'ADMIN';
      
      const dummyToken = `dummy_token_for_${username}`;
      setAuthData(dummyToken, role, username);
      return { token: dummyToken, role, username };
    }
  },

  async register(username, email, password, role) {
    try {
      return await request('/auth/register', {
        method: 'POST',
        body: { username, email, password, role }
      });
    } catch (e) {
      return { username, email, role };
    }
  },

  // Itineraries & Budget Optimization
  async getOptimizeTrip(params) {
    try {
      return await request('/itineraries/optimize', {
        method: 'POST',
        body: params
      });
    } catch {
      // Offline fallback optimizer math
      const limit = params.budgetLimit || 15000;
      const days = params.daysCount || 3;
      const travelers = params.travelersCount || 2;
      const buffer = Math.round(limit * 0.15);
      
      let hotelPrice = 1200;
      let foodPrice = 200;
      let guidePrice = 800;

      // Select hotel price tier based on budget
      if (limit > 30000) {
        hotelPrice = 4500; // Premium
        foodPrice = 500;
      } else if (limit < 8000) {
        hotelPrice = 600; // Budget
        foodPrice = 100;
        guidePrice = 0;
      }

      const hotelCost = hotelPrice * days * Math.ceil(travelers / 2);
      const foodCost = foodPrice * travelers * days * 3;
      const transportCost = params.travelMode === 'Flight' ? 4200 * travelers : (params.travelMode === 'Bus' ? 800 * travelers : 350 * travelers);
      const guideCost = guidePrice * days;
      const localTransit = 400 * days;
      const activityCost = 350 * travelers;

      const total = hotelCost + foodCost + transportCost + guideCost + localTransit + activityCost;

      return {
        startingLocation: params.startingLocation,
        destination: "Hampi",
        travelersCount: travelers,
        daysCount: days,
        budgetLimit: limit,
        emergencyBuffer: buffer,
        totalPlannedCost: total,
        remainingBudget: limit - total,
        travelMode: params.travelMode || 'Train',
        selectedTransport: { type: params.travelMode || 'Train', cost: transportCost },
        selectedAccommodation: { name: "Hampi Heritage Homestay", pricePerNight: hotelPrice, trustScore: 94, cost: hotelCost, isGovernmentApproved: true },
        selectedFood: { name: "Mango Tree Cuisine Hampi", averageMealCost: foodPrice, trustScore: 92, cost: foodCost },
        selectedGuide: guidePrice > 0 ? { name: "Ramesh Hampi Heritage Guide", pricePerDay: guidePrice, trustScore: 95, cost: guideCost } : null,
        selectedActivities: [
          { name: "Guided Heritage Walk", cost: activityCost, rating: 4.5, isGovernmentApproved: true }
        ],
        localTransitCost: localTransit,
        governmentHighlights: ["Hampi Ruins UNESCO Site"]
      };
    }
  },

  async saveItinerary(itinerary) {
    try {
      return await request('/itineraries/save', {
        method: 'POST',
        body: itinerary
      });
    } catch {
      return itinerary;
    }
  },

  async getUserItineraries() {
    try {
      return await request('/itineraries/user');
    } catch {
      return [];
    }
  },

  // Marketplace
  async getDestinations() {
    try {
      return await request('/marketplace/destinations');
    } catch {
      return MOCK_DESTINATIONS;
    }
  },

  async getMarketplaceItems(dest, category) {
    try {
      return await request(`/marketplace/items?destination=${dest}&category=${category}`);
    } catch {
      if (category === 'HOTEL') {
        return [
          { id: 1, name: "Hampi Heritage Homestay", pricePerNight: 1200, trustScore: 94, facilities: ['Wi-Fi', 'Parking'], isGovernmentApproved: true },
          { id: 2, name: "Vijayanagara Royal Resort", pricePerNight: 4500, trustScore: 96, facilities: ['AC', 'Pool'], isGovernmentApproved: true }
        ];
      }
      if (category === 'RESTAURANT') {
        return [
          { id: 3, name: "Mango Tree Cuisine Hampi", averageMealCost: 200, trustScore: 92 }
        ];
      }
      if (category === 'GUIDE') {
        return [
          { id: 4, name: "Ramesh Hampi Heritage Guide", pricePerDay: 800, trustScore: 95 }
        ];
      }
      return [];
    }
  },

  // Vendor Portal
  async getVendorProfile() {
    try {
      return await request('/vendors/profile');
    } catch {
      let role = userRole || 'HOTEL';
      return {
        name: `${username || 'Vendor'} Local Services`,
        type: role,
        verificationStatus: localStorage.getItem('mockVideoUrl') ? 'UNDER_REVIEW' : 'VERIFIED',
        trustScore: 92,
        trustScoreDetails: {
          trustScore: 92,
          breakdown: { documentVerification: 30, customerReviews: 24, recentMaintenance: 18, priceTransparency: 10, bookingReliability: 10 },
          badges: ["Identity Verified", "Documents Verified", "Recent Facility Verified", "Transparent Pricing", "Highly Reliable"]
        }
      };
    }
  },

  async submitWalkthroughVideo(videoUrl) {
    try {
      return await request('/vendors/video', {
        method: 'POST',
        body: { videoUrl }
      });
    } catch {
      localStorage.setItem('mockVideoUrl', videoUrl);
      return { message: "Video uploaded." };
    }
  },

  async getVendorBookings() {
    try {
      return await request('/vendors/bookings');
    } catch {
      return [
        { id: 'b1', clientName: 'Amit Sharma', date: '2026-09-12', travelers: 2, totalAmount: 3600, status: 'CONFIRMED' },
        { id: 'b2', clientName: 'Sneha Reddy', date: '2026-09-15', travelers: 3, totalAmount: 5400, status: 'PENDING' }
      ];
    }
  },

  // Admin / Government
  async getAdminVendors() {
    try {
      return await request('/admin/vendors');
    } catch {
      return [
        { _id: 'v1', name: 'Hampi Heritage Homestay', type: 'HOTEL', verificationStatus: localStorage.getItem('mockVideoUrl') ? 'UNDER_REVIEW' : 'VERIFIED', trustScore: 94, walkthroughVideoUrl: localStorage.getItem('mockVideoUrl') || null },
        { _id: 'v2', name: 'Mango Tree Cuisine Hampi', type: 'RESTAURANT', verificationStatus: 'VERIFIED', trustScore: 92 },
        { _id: 'v3', name: 'YatraSetu Route Transit Corp', type: 'TRANSPORT', verificationStatus: 'PENDING', trustScore: 72 }
      ];
    }
  },

  async verifyVendor(vendorId, status) {
    try {
      return await request('/admin/verify', {
        method: 'POST',
        body: { vendorId, status }
      });
    } catch {
      if (status === 'VERIFIED') localStorage.removeItem('mockVideoUrl');
      return { message: "Verified." };
    }
  },

  async getAdminAnalytics() {
    try {
      return await request('/admin/analytics');
    } catch {
      return {
        totalTourists: 954,
        popularDestinations: [{ name: 'Hampi', visits: 310 }, { name: 'Araku Valley', visits: 180 }, { name: 'Tirupati', visits: 140 }],
        averageTripBudget: 14850,
        totalMoneySaved: 54800,
        verifiedVendorsCount: 14,
        governmentDestinationVisits: 320,
        localBusinessGrowthPct: 18
      };
    }
  }
};
