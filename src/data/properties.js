export const propertiesData = [
  {
    id: 1,
    title: "Serene Horizon Modern Villa",
    type: "villa",
    purpose: "sale",
    price: 3450000,
    location: "Beverly Hills, Los Angeles, CA",
    bedrooms: 5,
    bathrooms: 6,
    area: 6200,
    featured: true,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Welcome to Serene Horizon, an architectural masterpiece offering unparalleled views of the city. This ultra-modern villa is designed for seamless indoor-outdoor living, featuring double-height ceilings, a state-of-the-art chef's kitchen, a private cinema, and a breathtaking infinity pool hanging over the canyon.",
    amenities: ["Infinity Pool", "Private Cinema", "Smart Home System", "Wine Cellar", "Chef's Kitchen", "Elevator", "3-Car Garage", "Security Gates"],
    agent: {
      name: "Marcus Vance",
      role: "Luxury Property Consultant",
      phone: "+1 (555) 019-2834",
      email: "marcus@luxeestate.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 2,
    title: "High-Rise Sky Penthouse",
    type: "apartment",
    purpose: "sale",
    price: 1850000,
    location: "Manhattan, New York City, NY",
    bedrooms: 3,
    bathrooms: 3.5,
    area: 2850,
    featured: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Suspended in the sky, this penthouse in the heart of Manhattan offers majestic panoramic views of Central Park and the city skyline. Features floor-to-ceiling windows, custom Italian marble finishes, premium Gaggenau appliances, and exclusive access to 24/7 concierge, spa, and rooftop lounge.",
    amenities: ["24/7 Concierge", "Central Park Views", "Gym Access", "Private Elevator", "Marble Baths", "Valet Parking", "Penthouse Deck"],
    agent: {
      name: "Sophia Sterling",
      role: "Premier Urban Agent",
      phone: "+1 (555) 014-9821",
      email: "sophia@luxeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 3,
    title: "The Golden Crest Commercial Complex",
    type: "commercial",
    purpose: "sale",
    price: 8900000,
    location: "Financial District, San Francisco, CA",
    bedrooms: 0,
    bathrooms: 12,
    area: 14500,
    featured: false,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An exceptional commercial real estate investment. Located in the bustling Financial District, this architectural marvel spans multiple floors of collaborative workspaces, conference rooms, fiber-optic networking, luxury boardrooms, and a lobby with double-height windows.",
    amenities: ["High-speed Fiber", "Underground Parking", "Conference Center", "Cafe Lobby", "Solar Array", "Security Patrol", "HVAC Climate Control"],
    agent: {
      name: "Marcus Vance",
      role: "Luxury Property Consultant",
      phone: "+1 (555) 019-2834",
      email: "marcus@luxeestate.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 4,
    title: "Eco-Luxe Forest Land",
    type: "land",
    purpose: "sale",
    price: 850000,
    location: "Aspen, Pitkin County, CO",
    bedrooms: 0,
    bathrooms: 0,
    area: 871200, // 20 acres
    featured: false,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An extraordinary opportunity to own 20 acres of absolute pristine mountain forest in Aspen. Perfectly zoned for a private luxury ranch, eco-resort, or divided estates. Features direct stream access, mature pine groves, and panoramic views of the Rocky Mountains.",
    amenities: ["Mountain Views", "Water Stream Access", "Zoned for Residential", "Private Trail Access", "Mature Forestry"],
    agent: {
      name: "Elena Rostova",
      role: "Land & Estate Specialist",
      phone: "+1 (555) 011-4752",
      email: "elena@luxeestate.com",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 5,
    title: "Chic Minimalist Urban Loft",
    type: "apartment",
    purpose: "rent",
    price: 4500,
    location: "SoHo, New York City, NY",
    bedrooms: 1,
    bathrooms: 1.5,
    area: 1400,
    featured: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
    ],
    description: "This iconic SoHo loft showcases true industrial beauty with exposed brick walls, original heavy timber columns, and massive multi-pane windows. Fully updated with modern utilities, bespoke light fixtures, custom kitchen, and a loft bedroom overlooking the main living area.",
    amenities: ["Exposed Brick", "Industrial Windows", "Laundry In-Unit", "Bespoke Lighting", "Pets Allowed", "Rooftop Access"],
    agent: {
      name: "Sophia Sterling",
      role: "Premier Urban Agent",
      phone: "+1 (555) 014-9821",
      email: "sophia@luxeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 6,
    title: "Villa Vista Hermosa",
    type: "villa",
    purpose: "sale",
    price: 4950000,
    location: "Miami Beach, Miami, FL",
    bedrooms: 6,
    bathrooms: 7,
    area: 7800,
    featured: true,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Positioned directly on the waterfront of Miami Beach, Villa Vista Hermosa represents the absolute pinnacle of coastal luxury. Live in paradise with 100 feet of prime water frontage, a private superyacht dock, a resort-style saltwater pool, rooftop sundeck, and custom smart-automation systems.",
    amenities: ["Oceanfront Access", "Saltwater Pool", "Superyacht Dock", "Outdoor Bar", "Spa & Sauna", "Home Office", "Private Gate", "Smart Security"],
    agent: {
      name: "Elena Rostova",
      role: "Land & Estate Specialist",
      phone: "+1 (555) 011-4752",
      email: "elena@luxeestate.com",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 7,
    title: "Contemporary Lakeside Haven",
    type: "villa",
    purpose: "rent",
    price: 12000,
    location: "Lake Tahoe, NV",
    bedrooms: 4,
    bathrooms: 4.5,
    area: 4200,
    featured: false,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Nestled quietly along the premium shores of Lake Tahoe, this magnificent home blends organic elements with modern luxury. Vaulted timber ceilings, massive stone fireplaces, and a private dock make this the perfect getaway. Complete with hot tub, game room, and heated floors.",
    amenities: ["Lake Views", "Private Dock", "Outdoor Hot Tub", "Game Room", "Stone Fireplace", "Heated Floors", "BBQ Patio"],
    agent: {
      name: "Marcus Vance",
      role: "Luxury Property Consultant",
      phone: "+1 (555) 019-2834",
      email: "marcus@luxeestate.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 8,
    title: "Premium Modern Retail Showroom",
    type: "commercial",
    purpose: "rent",
    price: 8500,
    location: "Melrose Avenue, West Hollywood, CA",
    bedrooms: 0,
    bathrooms: 2,
    area: 3200,
    featured: false,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A highly visible retail showroom on Melrose Avenue. Boasts polished concrete floors, tall ceilings, museum-grade track lighting, and a large floor-to-ceiling glass display facing heavy pedestrian and vehicular traffic. Equipped with back office and storage room.",
    amenities: ["Prime High Street Frontage", "Glass Display Windows", "Museum Lighting", "Polished Concrete Floors", "Loading Access", "Alarm System"],
    agent: {
      name: "Sophia Sterling",
      role: "Premier Urban Agent",
      phone: "+1 (555) 014-9821",
      email: "sophia@luxeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 9,
    title: "Ocean Breeze Luxury Studio",
    type: "apartment",
    purpose: "rent",
    price: 3200,
    location: "Santa Monica, CA",
    bedrooms: 1,
    bathrooms: 1,
    area: 950,
    featured: false,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Wake up to fresh ocean air in this stylish Santa Monica apartment. Just steps from the beach and third-street promenade, this home features modern quartz countertops, top-tier stainless steel appliances, a private balcony, and secure underground parking.",
    amenities: ["Walk to Beach", "Balcony", "Quartz Countertops", "Stainless Steel Appliances", "Secure Parking", "Bike Storage"],
    agent: {
      name: "Sophia Sterling",
      role: "Premier Urban Agent",
      phone: "+1 (555) 014-9821",
      email: "sophia@luxeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 10,
    title: "Emerald Estate Development Land",
    type: "land",
    purpose: "sale",
    price: 2100000,
    location: "Austin Ridge, Austin, TX",
    bedrooms: 0,
    bathrooms: 0,
    area: 217800, // 5 acres
    featured: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Zoned for premium residential development. Overlooks the rolling Austin hills, providing a pristine canvas for custom estate design or a sub-divided luxury enclave. Fully connected with public utilities at the property line and access via a newly paved road.",
    amenities: ["Hill Country Views", "Utility Ready", "Road Infrastructure", "Subdivision Potential", "Gated Entry Allowed"],
    agent: {
      name: "Elena Rostova",
      role: "Land & Estate Specialist",
      phone: "+1 (555) 011-4752",
      email: "elena@luxeestate.com",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 11,
    title: "Royal Oak Classic Manor",
    type: "villa",
    purpose: "sale",
    price: 5200000,
    location: "Greenwich, CT",
    bedrooms: 7,
    bathrooms: 8.5,
    area: 9400,
    featured: false,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An elegant, traditional brick manor situated on 4 lush acres of manicured lawn and English gardens. The estate features custom millwork, detailed moldings, a double-staircase entry foyer, wood-paneled library, professional wine vault, and a separate guesthouse.",
    amenities: ["Manicured Gardens", "Guesthouse", "Wine Vault", "Library", "Swimming Pool", "Classic Brick Finish", "Tennis Court"],
    agent: {
      name: "Elena Rostova",
      role: "Land & Estate Specialist",
      phone: "+1 (555) 011-4752",
      email: "elena@luxeestate.com",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
    }
  },
  {
    id: 12,
    title: "Mountain View Chalet",
    type: "villa",
    purpose: "rent",
    price: 8000,
    location: "Park City, UT",
    bedrooms: 4,
    bathrooms: 4,
    area: 3600,
    featured: false,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Experience the ultimate ski-in, ski-out getaway in this custom Park City chalet. Featuring spectacular mountain views, direct slope access, high open-beam architecture, a steaming outdoor spa, and heated ski storage. Relax by the massive floor-to-ceiling stone fireplace.",
    amenities: ["Ski-in / Ski-out", "Mountain Views", "Outdoor Hot Tub", "Heated Ski Locker", "Stone Fireplace", "Heated Driveway"],
    agent: {
      name: "Marcus Vance",
      role: "Luxury Property Consultant",
      phone: "+1 (555) 019-2834",
      email: "marcus@luxeestate.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    }
  }
];
