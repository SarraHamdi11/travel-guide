const destinations = [
  // ASIA (7 destinations)
  {
    id: 1,
    name: "Bali, Indonesia",
    country: "Indonesia",
    region: "Asia",
    climate: "Tropical",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    rating: 4.8,
    description: "Beautiful tropical paradise with stunning beaches, lush rice terraces, and vibrant culture. Perfect for relaxation, adventure, and spiritual experiences.",
    bestTime: "April to October",
    temperature: "26-28°C",
    pricePerDay: "$30-50",
    attractions: [
      "Ubud Rice Terraces",
      "Tegallalang Waterfall",
      "Mount Batur",
      "Uluwatu Temple",
      "Seminyak Beach",
      "Sacred Monkey Forest"
    ],
    whatToPack: [
      "Light clothing",
      "Sunscreen SPF 50+",
      "Comfortable walking shoes",
      "Swimwear",
      "Insect repellent"
    ],
    tips: [
      "Learn a few Indonesian phrases",
      "Respect local customs at temples",
      "Bargain at local markets",
      "Stay hydrated in the tropical heat"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400",
      "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?w=400",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=400",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=400"
    ]
  },
  {
    id: 2,
    name: "Tokyo, Japan",
    country: "Japan",
    region: "Asia",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    rating: 4.9,
    description: "A dazzling metropolis where ancient traditions meet cutting-edge technology. Experience world-class cuisine, shopping, and cultural sites.",
    bestTime: "March to May, October to November",
    temperature: "15-20°C",
    pricePerDay: "$80-120",
    attractions: [
      "Senso-ji Temple",
      "Tokyo Tower",
      "Shibuya Crossing",
      "Meiji Shrine",
      "Tsukiji Fish Market",
      "Akihabara Electric Town"
    ],
    whatToPack: [
      "Comfortable walking shoes",
      "Layered clothing",
      "Umbrella or raincoat",
      "Portable WiFi device",
      "Cash (many places don't accept cards)"
    ],
    tips: [
      "Get a JR Pass for train travel",
      "Learn basic Japanese etiquette",
      "Try convenience store food",
      "Visit during cherry blossom season"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400",
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=400",
      "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=400",
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400",
      "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=400"
    ]
  },
  {
    id: 3,
    name: "Bangkok, Thailand",
    country: "Thailand",
    region: "Asia",
    climate: "Tropical",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7e579dd2?w=800",
    rating: 4.6,
    description: "Vibrant city known for ornate temples, bustling street life, and incredible street food. A perfect blend of tradition and modernity.",
    bestTime: "November to February",
    temperature: "28-32°C",
    pricePerDay: "$25-40",
    attractions: [
      "Grand Palace",
      "Wat Arun",
      "Chatuchak Weekend Market",
      "Khao San Road",
      "Floating Markets",
      "Wat Pho Temple"
    ],
    whatToPack: [
      "Light, breathable clothing",
      "Modest clothes for temples",
      "Sunscreen",
      "Comfortable sandals",
      "Reusable water bottle"
    ],
    tips: [
      "Use BTS/MRT for easy transport",
      "Try street food but be careful",
      "Bargain at markets",
      "Stay hydrated"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=400",
      "https://images.unsplash.com/photo-1528181304800-259b08848526?w=400",
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400",
      "https://images.unsplash.com/photo-1555212697-194d092e3b8f?w=400",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400"
    ]
  },
  {
    id: 4,
    name: "Kyoto, Japan",
    country: "Japan",
    region: "Asia",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    rating: 4.8,
    description: "Japan's cultural capital with thousands of temples, shrines, and traditional gardens. Experience authentic Japanese culture and history.",
    bestTime: "March to May, October to November",
    temperature: "12-18°C",
    pricePerDay: "$70-100",
    attractions: [
      "Kinkaku-ji (Golden Pavilion)",
      "Fushimi Inari Shrine",
      "Arashiyama Bamboo Grove",
      "Kiyomizu-dera",
      "Gion District",
      "Philosopher's Path"
    ],
    whatToPack: [
      "Comfortable walking shoes",
      "Layered clothing",
      "Umbrella",
      "Modest clothing for temples",
      "Camera"
    ],
    tips: [
      "Get a Kyoto City Bus Pass",
      "Wake up early to avoid crowds",
      "Try traditional kaiseki dining",
      "Visit during autumn for colours"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1528360983277-13d9cdc69dc3?w=400",
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400",
      "https://images.unsplash.com/photo-1624253321171-1be53e12f5f4?w=400",
      "https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=400",
      "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=400"
    ]
  },
  {
    id: 5,
    name: "Angkor Wat, Cambodia",
    country: "Cambodia",
    region: "Asia",
    climate: "Tropical",
    image: "https://images.unsplash.com/photo-1600662803684-1920b90277da?w=800",
    rating: 4.9,
    description: "The world's largest religious monument and UNESCO World Heritage site. Marvel at ancient Khmer architecture and intricate stone carvings.",
    bestTime: "November to March",
    temperature: "25-30°C",
    pricePerDay: "$20-35",
    attractions: [
      "Angkor Wat Temple",
      "Bayon Temple",
      "Ta Prohm",
      "Angkor Thom",
      "Banteay Srei",
      "Preah Khan"
    ],
    whatToPack: [
      "Light cotton clothing",
      "Sun hat",
      "Sunscreen",
      "Comfortable walking shoes",
      "Water bottle"
    ],
    tips: [
      "Buy a multi-day pass for better value",
      "Hire a tuk-tuk driver",
      "Visit sunrise at Angkor Wat",
      "Bring insect repellent"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1569668723622-63e559b2f751?w=400",
      "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400",
      "https://images.unsplash.com/photo-1606220837715-20b5159822bf?w=400",
      "https://images.unsplash.com/photo-1553603227-2358c3e5a7c1?w=400",
      "https://images.unsplash.com/photo-1578328810364-a3f95f7c30c3?w=400"
    ]
  },
  {
    id: 6,
    name: "Maldives",
    country: "Maldives",
    region: "Asia",
    climate: "Tropical",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800",
    rating: 4.8,
    description: "Paradise on Earth with crystal-clear waters, white sand beaches, and overwater bungalows. Perfect for honeymooners and beach lovers.",
    bestTime: "November to April",
    temperature: "27-30°C",
    pricePerDay: "$150-300",
    attractions: [
      "Overwater Bungalows",
      "Coral Reefs",
      "Male City",
      "Bioluminescent Beach",
      "Snorkeling Spots",
      "Sunset Cruises"
    ],
    whatToPack: [
      "Swimwear",
      "Reef-safe sunscreen",
      "Underwater camera",
      "Light cover-ups",
      "Snorkeling gear"
    ],
    tips: [
      "Book resorts in advance",
      "Consider all-inclusive packages",
      "Respect marine life",
      "Bring enough cash for tips"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400",
      "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?w=400",
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=400",
      "https://images.unsplash.com/photo-1589979481223-deb89304a225?w=400",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=400"
    ]
  },
  {
    id: 7,
    name: "Dubai, UAE",
    country: "UAE",
    region: "Asia",
    climate: "Desert",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    rating: 4.5,
    description: "Luxury city in the desert with stunning architecture, world-class shopping, and unique experiences. Where tradition meets ultra-modern.",
    bestTime: "November to March",
    temperature: "20-35°C",
    pricePerDay: "$100-200",
    attractions: [
      "Burj Khalifa",
      "Dubai Mall",
      "Palm Jumeirah",
      "Dubai Marina",
      "Desert Safari",
      "Gold Souk"
    ],
    whatToPack: [
      "Modest clothing for public areas",
      "Swimwear for beaches/pools",
      "Sunscreen",
      "Sunglasses",
      "Comfortable walking shoes"
    ],
    tips: [
      "Respect local dress codes",
      "Use metro for easy transport",
      "Book Burj Khalifa tickets early",
      "Try desert safari at sunset"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=400",
      "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=400",
      "https://images.unsplash.com/photo-1546412414-e1885259563a?w=400",
      "https://images.unsplash.com/photo-1582673565962-5268b369f351?w=400",
      "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?w=400"
    ]
  },

  // EUROPE (7 destinations)
  {
    id: 8,
    name: "Paris, France",
    country: "France",
    region: "Europe",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    rating: 4.8,
    description: "The City of Light offers world-class art, fashion, gastronomy, and culture. Iconic landmarks and charming neighborhoods await.",
    bestTime: "April to June, September to November",
    temperature: "15-20°C",
    pricePerDay: "$80-150",
    attractions: [
      "Eiffel Tower",
      "Louvre Museum",
      "Notre-Dame Cathedral",
      "Montmartre",
      "Champs-Élysées",
      "Seine River Cruise"
    ],
    whatToPack: [
      "Stylish casual wear",
      "Comfortable walking shoes",
      "Light jacket",
      "Umbrella",
      "Scarf for chic look"
    ],
    tips: [
      "Learn basic French phrases",
      "Get Paris Museum Pass",
      "Book restaurants in advance",
      "Use metro day passes"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?w=400",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400",
      "https://images.unsplash.com/photo-1503917988258-f87a78e3c995?w=400",
      "https://images.unsplash.com/photo-1549144511-f099e773c147?w=400",
      "https://images.unsplash.com/photo-1500316124030-4cffa46f10f0?w=400"
    ]
  },
  {
    id: 9,
    name: "Barcelona, Spain",
    country: "Spain",
    region: "Europe",
    climate: "Mediterranean",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800",
    rating: 4.7,
    description: "Vibrant city known for unique architecture, beautiful beaches, and lively culture. Home to Gaudí's masterpieces and fantastic food.",
    bestTime: "May to June, September to October",
    temperature: "20-25°C",
    pricePerDay: "$60-100",
    attractions: [
      "Sagrada Familia",
      "Park Güell",
      "Gothic Quarter",
      "La Rambla",
      "Casa Batlló",
      "Barceloneta Beach"
    ],
    whatToPack: [
      "Comfortable walking shoes",
      "Casual summer clothes",
      "Light jacket for evenings",
      "Beachwear",
      "Sunscreen"
    ],
    tips: [
      "Book Sagrada Familia tickets early",
      "Try tapas and local wines",
      "Watch for pickpockets",
      "Visit during Festa Major"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=400",
      "https://images.unsplash.com/photo-1558642084-fd07fae5282e?w=400",
      "https://images.unsplash.com/photo-1562883676-8d7ab60730f1?w=400",
      "https://images.unsplash.com/photo-1549945676-4c1f33d7f5b8?w=400",
      "https://images.unsplash.com/photo-1511527661048-738dc4394a3e?w=400"
    ]
  },
  {
    id: 10,
    name: "Amsterdam, Netherlands",
    country: "Netherlands",
    region: "Europe",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a2?w=800",
    rating: 4.6,
    description: "Charming canal city with rich history, world-class museums, and unique culture. Perfect for walking, cycling, and art lovers.",
    bestTime: "April to May, September to November",
    temperature: "12-18°C",
    pricePerDay: "$70-120",
    attractions: [
      "Rijksmuseum",
      "Anne Frank House",
      "Van Gogh Museum",
      "Canal Cruise",
      "Jordaan District",
      "Vondelpark"
    ],
    whatToPack: [
      "Comfortable walking shoes",
      "Rain jacket",
      "Layered clothing",
      "Bike-friendly clothes",
      "Umbrella"
    ],
    tips: [
      "Book Anne Frank House way in advance",
      "Rent a bike to explore",
      "Get I Amsterdam Card",
      "Try Dutch cheese and stroopwafels"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1585409677983-2f91f7b8ad1a?w=400",
      "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400",
      "https://images.unsplash.com/photo-1518568819330-497bb06b8a88?w=400",
      "https://images.unsplash.com/photo-1559925813-4c0270818a15?w=400",
      "https://images.unsplash.com/photo-1571537223214-2fa61bedb81d?w=400"
    ]
  },
  {
    id: 11,
    name: "Swiss Alps, Switzerland",
    country: "Switzerland",
    region: "Europe",
    climate: "Mountain",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
    rating: 4.9,
    description: "Breathtaking mountain landscapes with pristine lakes, charming villages, and world-class skiing. Nature at its finest.",
    bestTime: "June to September (hiking), December to March (skiing)",
    temperature: "5-20°C (summer), -5 to 5°C (winter)",
    pricePerDay: "$120-200",
    attractions: [
      "Matterhorn",
      "Jungfraujoch",
      "Lake Geneva",
      "Interlaken",
      "Zermatt",
      "Lake Lucerne"
    ],
    whatToPack: [
      "Layered clothing",
      "Hiking boots",
      "Warm jacket",
      "Sunglasses",
      "Sunscreen"
    ],
    tips: [
      "Get Swiss Travel Pass",
      "Book mountain trains early",
      "Try Swiss chocolate and cheese",
      "Learn a few German/French phrases"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1491555103949-a79520d23d25?w=400",
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=400",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400"
    ]
  },
  {
    id: 12,
    name: "Santorini, Greece",
    country: "Greece",
    region: "Europe",
    climate: "Mediterranean",
    image: "https://images.unsplash.com/photo-1613395877344-13d4c79e4284?w=800",
    rating: 4.8,
    description: "Iconic white-washed buildings with blue domes overlooking the Aegean Sea. Romantic sunsets and stunning caldera views.",
    bestTime: "April to October",
    temperature: "22-28°C",
    pricePerDay: "$80-150",
    attractions: [
      "Oia Sunset",
      "Red Beach",
      "Fira Town",
      "Ancient Akrotiri",
      "Wine Tasting",
      "Caldera Cruise"
    ],
    whatToPack: [
      "Light summer clothes",
      "Swimwear",
      "Sun hat",
      "Sunscreen",
      "Comfortable walking shoes"
    ],
    tips: [
      "Book sunset dinner in Oia early",
      "Rent an ATV to explore",
      "Try local wines and fava",
      "Watch sunset from multiple spots"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400",
      "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed2a?w=400",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400"
    ]
  },
  {
    id: 13,
    name: "Venice, Italy",
    country: "Italy",
    region: "Europe",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=800",
    rating: 4.7,
    description: "Unique canal city with historic architecture, romantic gondola rides, and rich artistic heritage. A floating masterpiece.",
    bestTime: "April to June, September to November",
    temperature: "15-22°C",
    pricePerDay: "$70-120",
    attractions: [
      "St. Mark's Basilica",
      "Doge's Palace",
      "Rialto Bridge",
      "Grand Canal",
      "Murano Island",
      "Burano Island"
    ],
    whatToPack: [
      "Comfortable walking shoes",
      "Light clothing",
      "Waterproof shoes (acqua alta)",
      "Sunscreen",
      "Cross-body bag"
    ],
    tips: [
      "Get Venice Card for transport",
      "Explore early morning or late evening",
      "Try cicchetti (Venetian tapas)",
      "Book gondola ride in advance"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400",
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400",
      "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=400",
      "https://images.unsplash.com/photo-1505576391880-b3f9d713dc4f?w=400",
      "https://images.unsplash.com/photo-1534113414509-0cb2d2838e42?w=400"
    ]
  },
  {
    id: 14,
    name: "Iceland",
    country: "Iceland",
    region: "Europe",
    climate: "Mountain",
    image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800",
    rating: 4.9,
    description: "Land of fire and ice with dramatic landscapes, volcanoes, glaciers, and Northern Lights. Unspoiled natural beauty.",
    bestTime: "June to August (midnight sun), September to March (Northern Lights)",
    temperature: "5-15°C",
    pricePerDay: "$100-180",
    attractions: [
      "Blue Lagoon",
      "Golden Circle",
      "Reykjavik",
      "Northern Lights",
      "Skógafoss Waterfall",
      "Jökulsárlón Glacier Lagoon"
    ],
    whatToPack: [
      "Waterproof clothing",
      "Warm layers",
      "Hiking boots",
      "Swimwear for hot springs",
      "Camera for Northern Lights"
    ],
    tips: [
      "Rent a car for flexibility",
      "Book Blue Lagoon in advance",
      "Download offline maps",
      "Bring waterproof everything"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1520769945061-0a448c463865?w=400",
      "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400",
      "https://images.unsplash.com/photo-1531168556467-80aace0d0144?w=400",
      "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400",
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=400"
    ]
  },

  // AMERICAS (5 destinations)
  {
    id: 15,
    name: "New York, USA",
    country: "USA",
    region: "Americas",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800",
    rating: 4.7,
    description: "The city that never sleeps offers world-class entertainment, dining, culture, and iconic landmarks. Urban energy at its finest.",
    bestTime: "April to June, September to November",
    temperature: "15-25°C",
    pricePerDay: "$100-200",
    attractions: [
      "Statue of Liberty",
      "Central Park",
      "Times Square",
      "Empire State Building",
      "Brooklyn Bridge",
      "Metropolitan Museum"
    ],
    whatToPack: [
      "Comfortable walking shoes",
      "Layered clothing",
      "Umbrella",
      "Cross-body bag",
      "MetroCard money"
    ],
    tips: [
      "Get NYC City Pass",
      "Walk as much as possible",
      "Try diverse food in Queens",
      "Visit free museums on certain days"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400",
      "https://images.unsplash.com/photo-1522083165195-3424ed129720?w=400",
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
      "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=400",
      "https://images.unsplash.com/photo-1523374228107-872e6e2f8e3f?w=400"
    ]
  },
  {
    id: 16,
    name: "Los Angeles, USA",
    country: "USA",
    region: "Americas",
    climate: "Mediterranean",
    image: "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=800",
    rating: 4.5,
    description: "City of angels with Hollywood glamour, beautiful beaches, diverse neighborhoods, and year-round sunshine. Entertainment capital.",
    bestTime: "March to May, September to November",
    temperature: "18-25°C",
    pricePerDay: "$80-150",
    attractions: [
      "Hollywood Walk of Fame",
      "Santa Monica Pier",
      "Griffith Observatory",
      "Venice Beach",
      "Rodeo Drive",
      "Universal Studios"
    ],
    whatToPack: [
      "Casual clothing",
      "Swimwear",
      "Sunscreen",
      "Sunglasses",
      "Comfortable shoes"
    ],
    tips: [
      "Rent a car - LA is spread out",
      "Try food trucks",
      "Visit during pilot season",
      "Check celebrity homes tours"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1444723121867-c61267f381cd?w=400",
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=400",
      "https://images.unsplash.com/photo-1515896769750-31548aa180ed?w=400",
      "https://images.unsplash.com/photo-1506126279637-5d1d5b20c4f5?w=400",
      "https://images.unsplash.com/photo-1534068731687-3d83b5c86238?w=400"
    ]
  },
  {
    id: 17,
    name: "Machu Picchu, Peru",
    country: "Peru",
    region: "Americas",
    climate: "Mountain",
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800",
    rating: 4.9,
    description: "Ancient Incan citadel set high in the Andes Mountains. A mystical archaeological wonder and bucket-list destination.",
    bestTime: "May to October",
    temperature: "12-20°C",
    pricePerDay: "$50-100",
    attractions: [
      "Machu Picchu Citadel",
      "Inca Trail",
      "Sun Gate",
      "Temple of the Sun",
      "Huayna Picchu",
      "Sacred Valley"
    ],
    whatToPack: [
      "Hiking boots",
      "Layered clothing",
      "Rain jacket",
      "Sun hat",
      "Coca leaves for altitude"
    ],
    tips: [
      "Acclimatize in Cusco first",
      "Book Inca Trail months ahead",
      "Start hiking early morning",
      "Bring passport for stamp"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400",
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400",
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400"
    ]
  },
  {
    id: 18,
    name: "Costa Rica",
    country: "Costa Rica",
    region: "Americas",
    climate: "Tropical",
    image: "https://images.unsplash.com/photo-1518259102261-b40117eabbc9?w=800",
    rating: 4.8,
    description: "Biodiversity paradise with rainforests, volcanoes, and pristine beaches. Perfect for eco-tourism and adventure seekers.",
    bestTime: "December to April",
    temperature: "25-30°C",
    pricePerDay: "$60-100",
    attractions: [
      "Arenal Volcano",
      "Monteverde Cloud Forest",
      "Manuel Antonio Park",
      "Tortuguero",
      "Corcovado",
      "Montezuma Waterfall"
    ],
    whatToPack: [
      "Quick-dry clothing",
      "Hiking boots",
      "Insect repellent",
      "Binoculars",
      "Waterproof bag"
    ],
    tips: [
      "Rent a 4x4 for remote areas",
      "Book wildlife tours early",
      "Learn some Spanish",
      "Bring cash for small towns"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1518259102261-b40117eabbc9?w=400",
      "https://images.unsplash.com/photo-1575351881846-9744e0f26429?w=400",
      "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=400",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400",
      "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?w=400"
    ]
  },
  {
    id: 19,
    name: "Cancun, Mexico",
    country: "Mexico",
    region: "Americas",
    climate: "Tropical",
    image: "https://images.unsplash.com/photo-1552074291-1a001901bf09?w=800",
    rating: 4.4,
    description: "Premier beach destination with turquoise waters, white sand, and ancient Mayan ruins. Perfect for relaxation and exploration.",
    bestTime: "December to April",
    temperature: "26-32°C",
    pricePerDay: "$50-100",
    attractions: [
      "Chichen Itza",
      "Hotel Zone Beaches",
      "Isla Mujeres",
      "Xcaret Park",
      "Cenote Diving",
      "Coco Bongo"
    ],
    whatToPack: [
      "Swimwear",
      "Sunscreen",
      "Beach cover-ups",
      "Water shoes",
      "Waterproof phone case"
    ],
    tips: [
      "Use pesos for better rates",
      "Book Chichen Itza early",
      "Stay hydrated",
      "Try authentic tacos al pastor"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1552074291-1a001901bf09?w=400",
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
      "https://images.unsplash.com/photo-1596394516093-4cffa46f10f0?w=400"
    ]
  },

  // AFRICA (4 destinations)
  {
    id: 20,
    name: "Marrakech, Morocco",
    country: "Morocco",
    region: "Africa",
    climate: "Desert",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800",
    rating: 4.6,
    description: "Vibrant city with colourful souks, stunning palaces, and rich culture. A sensory feast in the heart of Morocco.",
    bestTime: "March to May, September to November",
    temperature: "20-28°C",
    pricePerDay: "$40-80",
    attractions: [
      "Jemaa el-Fnaa",
      "Majorelle Garden",
      "Bahia Palace",
      "Koutoubia Mosque",
      "Medina Souks",
      "Saadian Tombs"
    ],
    whatToPack: [
      "Modest clothing",
      "Comfortable walking shoes",
      "Sun hat",
      "Sunscreen",
      "Cash for souks"
    ],
    tips: [
      "Bargain hard in souks",
      "Get lost in the medina",
      "Try tagine and mint tea",
      "Stay in a traditional riad"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=400",
      "https://images.unsplash.com/photo-1512958789358-4dac0f6a3c86?w=400",
      "https://images.unsplash.com/photo-1534234828563-0254173e26cd?w=400",
      "https://images.unsplash.com/photo-1571624436279-b272aff752b5?w=400",
      "https://images.unsplash.com/photo-1512470876302-972faa2aa9a2?w=400"
    ]
  },
  {
    id: 21,
    name: "Safari, Kenya",
    country: "Kenya",
    region: "Africa",
    climate: "Desert",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800",
    rating: 4.9,
    description: "Ultimate safari destination with the Big Five, Maasai culture, and incredible landscapes. Wildlife adventure of a lifetime.",
    bestTime: "June to October",
    temperature: "20-28°C",
    pricePerDay: "$150-300",
    attractions: [
      "Maasai Mara",
      "Amboseli National Park",
      "Great Migration",
      "Big Five Safari",
      "Lake Nakuru",
      "Samburu Reserve"
    ],
    whatToPack: [
      "Neutral-coloured clothing",
      "Binoculars",
      "Camera with zoom lens",
      "Sun hat",
      "Insect repellent"
    ],
    tips: [
      "Book during Great Migration",
      "Bring patience for wildlife",
      "Respect Maasai culture",
      "Take malaria precautions"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400",
      "https://images.unsplash.com/photo-1504173010664-32509aee0a3a?w=400",
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400"
    ]
  },
  {
    id: 22,
    name: "Cape Town, South Africa",
    country: "South Africa",
    region: "Africa",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e27?w=800",
    rating: 4.8,
    description: "Stunning coastal city with dramatic mountains, beautiful beaches, and rich history. Gateway to African adventure.",
    bestTime: "October to March",
    temperature: "18-26°C",
    pricePerDay: "$60-120",
    attractions: [
      "Table Mountain",
      "Robben Island",
      "Cape of Good Hope",
      "Kirstenbosch Gardens",
      "Boulders Beach",
      "V&A Waterfront"
    ],
    whatToPack: [
      "Layered clothing",
      "Comfortable walking shoes",
      "Sunscreen",
      "Swimwear",
      "Windbreaker"
    ],
    tips: [
      "Book Table Mountain cable car early",
      "Try local wine in Stellenbosch",
      "Use Uber for safe transport",
      "Visit penguins at Boulders Beach"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e27?w=400",
      "https://images.unsplash.com/photo-1576485290812-9414700b1a1c?w=400",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400",
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e27?w=400",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400"
    ]
  },
  {
    id: 23,
    name: "Egypt (Pyramids)",
    country: "Egypt",
    region: "Africa",
    climate: "Desert",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800",
    rating: 4.7,
    description: "Land of ancient wonders with pyramids, sphinx, and rich history. Walk in the footsteps of pharaohs.",
    bestTime: "October to April",
    temperature: "20-30°C",
    pricePerDay: "$40-80",
    attractions: [
      "Giza Pyramids",
      "Great Sphinx",
      "Egyptian Museum",
      "Luxor Temple",
      "Valley of Kings",
 "Nile Cruise"
    ],
    whatToPack: [
      "Light, loose clothing",
      "Sun hat",
      "Sunscreen",
      "Comfortable walking shoes",
      "Water bottle"
    ],
    tips: [
      "Hire an Egyptologist guide",
      "Visit pyramids at sunrise",
      "Bargain for souvenirs",
      "Stay hydrated in the heat"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=400",
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=400",
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=400",
      "https://images.unsplash.com/photo-1539650116455-251d9a063595?w=400",
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=400"
    ]
  },

  // OCEANIA (3 destinations)
  {
    id: 24,
    name: "Sydney, Australia",
    country: "Australia",
    region: "Oceania",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800",
    rating: 4.7,
    description: "Harbor city with iconic Opera House, Harbour Bridge, and beautiful beaches. Vibrant culture and outdoor lifestyle.",
    bestTime: "September to November, March to May",
    temperature: "18-25°C",
    pricePerDay: "$80-150",
    attractions: [
      "Sydney Opera House",
      "Sydney Harbour Bridge",
      "Bondi Beach",
      "Taronga Zoo",
      "Royal Botanic Garden",
      "The Rocks"
    ],
    whatToPack: [
      "Comfortable walking shoes",
      "Swimwear",
      "Sunscreen",
      "Light jacket",
      "Casual wear"
    ],
    tips: [
      "Walk across Harbour Bridge",
      "Take ferry to Manly",
      "Try flat white coffee",
      "Visit Opera House tour"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400",
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400",
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400",
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400",
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400"
    ]
  },
  {
    id: 25,
    name: "New Zealand",
    country: "New Zealand",
    region: "Oceania",
    climate: "Temperate",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    rating: 4.9,
    description: "Adventure capital with stunning landscapes from mountains to fjords. Perfect for outdoor enthusiasts and nature lovers.",
    bestTime: "December to February",
    temperature: "15-25°C",
    pricePerDay: "$80-150",
    attractions: [
      "Milford Sound",
      "Queenstown",
      "Rotorua",
      "Hobbiton",
      "Franz Josef Glacier",
      "Abel Tasman National Park"
    ],
    whatToPack: [
      "Layered clothing",
      "Hiking boots",
      "Rain jacket",
      "Swimwear",
      "Sunscreen"
    ],
    tips: [
      "Rent a campervan for road trip",
      "Book Milford Sound cruise early",
      "Try bungee jumping in Queenstown",
      "Watch LOTR filming locations"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400",
      "https://images.unsplash.com/photo-1507699622177-f888f103af13?w=400",
      "https://images.unsplash.com/photo-1507699622177-f888f103af13?w=400",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400",
      "https://images.unsplash.com/photo-1507699622177-f888f103af13?w=400"
    ]
  },
  {
    id: 26,
    name: "Fiji",
    country: "Fiji",
    region: "Oceania",
    climate: "Tropical",
    image: "https://images.unsplash.com/photo-1542259681-d4cd3839ae33?w=800",
    rating: 4.6,
    description: "Tropical paradise with crystal-clear waters, coral reefs, and warm hospitality. Perfect for island hopping and relaxation.",
    bestTime: "May to October",
    temperature: "25-30°C",
    pricePerDay: "$80-150",
    attractions: [
      "Mamanuca Islands",
      "Yasawa Islands",
      "Coral Coast",
      "Nadi",
      "Suva",
      "Taveuni"
    ],
    whatToPack: [
      "Swimwear",
      "Reef-safe sunscreen",
      "Snorkeling gear",
      "Light clothing",
      "Waterproof bag"
    ],
    tips: [
      "Learn 'Bula' (hello)",
      "Respect local customs",
      "Try kava ceremony",
      "Book island hopping tours"
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1542259681-d4cd3839ae33?w=400",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400",
      "https://images.unsplash.com/photo-1542259681-d4cd3839ae33?w=400",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400",
      "https://images.unsplash.com/photo-1542259681-d4cd3839ae33?w=400"
    ]
  }
];

export const regions = ["All", "Asia", "Europe", "Americas", "Africa", "Oceania"];
export const climates = ["All", "Tropical", "Desert", "Temperate", "Mountain", "Mediterranean"];

export default destinations;
