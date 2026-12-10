const sampleListings = [
  {
    title: "Luxury Beachfront Villa in North Goa",
    description:
      "Escape to this breezy beachfront villa in Candolim with private pool access, ocean views, and sunset decks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 4500,
    location: "Candolim, Goa",
    country: "India",
    geometry: { type: "Point", coordinates: [73.7625, 15.5181] },
    category: "Trending",
  },
  {
    title: "Sea-Facing Designer Loft in Bandra",
    description:
      "Stay in the heart of Bandra West in this stylish loft apartment with Arabian Sea views and vibrant cafes nearby.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 3800,
    location: "Mumbai, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [72.8777, 19.076] },
    category: "Iconic cities",
  },
  {
    title: "Himalayan Cedar Cabin in Manali",
    description:
      "Unplug and unwind in this peaceful wooden mountain cabin surrounded by pine forests and snow-capped peaks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2400,
    location: "Manali, Himachal Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.1892, 32.2432] },
    category: "Mountains",
  },
  {
    title: "Royal Heritage Haveli in Jaipur",
    description:
      "Experience the royal charm of Rajasthan in this restored heritage haveli with courtyard dining and frescoed walls.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 5200,
    location: "Jaipur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [75.7873, 26.9124] },
    category: "Castles",
  },
  {
    title: "Misty Tea Estate Treehouse in Munnar",
    description:
      "Live among the treetops overlooking lush tea plantations in this unique eco-treehouse retreat in Kerala.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2900,
    location: "Munnar, Kerala",
    country: "India",
    geometry: { type: "Point", coordinates: [77.0595, 10.0889] },
    category: "Farms",
  },
  {
    title: "Infinity Pool Resort Villa in Lonavala",
    description:
      "Step out onto a private infinity pool overlooking the Sahyadri valleys. Perfect for weekend getaways.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 4800,
    location: "Lonavala, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [73.4062, 18.7557] },
    category: "Amazing Pools",
  },
  {
    title: "Serene Lakeview Cabin in Nainital",
    description:
      "Spend your mornings overlooking misty Himalayan lakes and pine-covered hills in this cozy lakeside stay.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2100,
    location: "Nainital, Uttarakhand",
    country: "India",
    geometry: { type: "Point", coordinates: [79.4636, 29.3919] },
    category: "Mountains",
  },
  {
    title: "Luxury Skyline Penthouse in Bengaluru",
    description:
      "Indulge in modern living with panoramic skyline views from this sunlit penthouse in Indiranagar.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 3600,
    location: "Bengaluru, Karnataka",
    country: "India",
    geometry: { type: "Point", coordinates: [77.5946, 12.9716] },
    category: "Iconic cities",
  },
  {
    title: "Snowy Chalet Retreat in Gulmarg",
    description:
      "Wake up to pristine snowfields right outside your door in this cozy alpine chalet in Gulmarg.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 4200,
    location: "Gulmarg, Jammu and Kashmir",
    country: "India",
    geometry: { type: "Point", coordinates: [74.3805, 34.0484] },
    category: "Arctic",
  },
  {
    title: "Riverside Glamping Camp in Rishikesh",
    description:
      "Experience luxury camping beside the Ganges with bonfires, yoga decks, and thrilling rafting nearby.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 1600,
    location: "Rishikesh, Uttarakhand",
    country: "India",
    geometry: { type: "Point", coordinates: [78.2676, 30.0869] },
    category: "Camping",
  },
  {
    title: "Geodesic Starlight Dome in Leh",
    description:
      "Sleep under the Milky Way in a heated geodesic dome overlooking the dramatic valleys of Ladakh.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 3900,
    location: "Leh, Ladakh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.5771, 34.1526] },
    category: "Domes",
  },
  {
    title: "Lakeside Palace Suite in Udaipur",
    description:
      "Live like royalty in this heritage suite overlooking Lake Pichola with rooftop dining and arched balconies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 6500,
    location: "Udaipur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [73.7125, 24.5854] },
    category: "Castles",
  },
  {
    title: "Coffee Plantation Homestay in Coorg",
    description:
      "Wake up to the aroma of fresh Arabica coffee in this serene plantation cottage nestled in Kodagu.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2200,
    location: "Coorg, Karnataka",
    country: "India",
    geometry: { type: "Point", coordinates: [75.8069, 12.3375] },
    category: "Farms",
  },
  {
    title: "French Quarter Heritage Room in Puducherry",
    description:
      "Stay in a sunlit yellow colonial room in White Town, steps away from Promenade Beach and boulangeries.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 1900,
    location: "Puducherry, Tamil Nadu",
    country: "India",
    geometry: { type: "Point", coordinates: [79.8083, 11.9416] },
    category: "Room",
  },
  {
    title: "Backwater Pool Villa in Alleppey",
    description:
      "Relax beside Kerala's tranquil backwaters in a private plunge-pool villa surrounded by coconut palms.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 3400,
    location: "Alleppey, Kerala",
    country: "India",
    geometry: { type: "Point", coordinates: [76.3388, 9.4981] },
    category: "Amazing Pools",
  },
  {
    title: "Himalayan Ridge Lodge in Darjeeling",
    description:
      "Enjoy breathtaking views of Kanchenjunga from this warm hillside lodge near Darjeeling's tea gardens.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2300,
    location: "Darjeeling, West Bengal",
    country: "India",
    geometry: { type: "Point", coordinates: [88.2663, 27.041] },
    category: "Mountains",
  },
  {
    title: "Boutique Studio in Hauz Khas, Delhi",
    description:
      "Modern, sunlit boutique room overlooking Deer Park in South Delhi, close to art galleries and metro.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2600,
    location: "New Delhi, Delhi",
    country: "India",
    geometry: { type: "Point", coordinates: [77.209, 28.6139] },
    category: "Room",
  },
  {
    title: "White Desert Mud Dome in Kutch",
    description:
      "Experience traditional Kutchi Bhunga dome architecture near the Great Rann of Kutch salt desert.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2800,
    location: "Kutch, Gujarat",
    country: "India",
    geometry: { type: "Point", coordinates: [69.8597, 23.7337] },
    category: "Domes",
  },
  {
    title: "Ghat-Side Heritage Room in Varanasi",
    description:
      "Watch morning aarti and boats along the Ganga from this peaceful heritage room near Dashashwamedh Ghat.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 1750,
    location: "Varanasi, Uttar Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [82.9739, 25.3176] },
    category: "Trending",
  },
  {
    title: "Pine Forest Camp in Shillong",
    description:
      "Cozy hillside glamping tents surrounded by clouds, waterfalls, and Khasi hills in Meghalaya.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 1850,
    location: "Shillong, Meghalaya",
    country: "India",
    geometry: { type: "Point", coordinates: [91.8933, 25.5788] },
    category: "Camping",
  },
  {
    title: "Nilgiri Hills Cottage in Ooty",
    description:
      "Charming English-style hill cottage in Ooty with a private garden, fireplace, and eucalyptus forest views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2500,
    location: "Ooty, Tamil Nadu",
    country: "India",
    geometry: { type: "Point", coordinates: [76.695, 11.4102] },
    category: "Mountains",
  },
  {
    title: "Organic Mustard Farmstay in Amritsar",
    description:
      "Experience authentic Punjabi hospitality, tractor rides, and farm-to-table meals on a lush green farm.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 1650,
    location: "Amritsar, Punjab",
    country: "India",
    geometry: { type: "Point", coordinates: [74.8723, 31.634] },
    category: "Farms",
  },
  {
    title: "Jubilee Hills Pool Villa in Hyderabad",
    description:
      "Spacious contemporary villa in Jubilee Hills featuring a heated courtyard pool and home theater.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 4900,
    location: "Hyderabad, Telangana",
    country: "India",
    geometry: { type: "Point", coordinates: [78.4867, 17.385] },
    category: "Amazing Pools",
  },
  {
    title: "Alpine Snow Lodge in Gangtok",
    description:
      "Warm Sikkimese mountain lodge near Tsomgo Lake with panoramic Himalayan snow views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2700,
    location: "Gangtok, Sikkim",
    country: "India",
    geometry: { type: "Point", coordinates: [88.6138, 27.3314] },
    category: "Arctic",
  },
  {
    title: "Upper Lake Heritage Stay in Bhopal",
    description:
      "Peaceful lakeside room overlooking Bhojtal in Bhopal with private balcony and traditional decor.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 1800,
    location: "Bhopal, Madhya Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.4126, 23.2599] },
    category: "Room",
  },
  {
    title: "Puri Golden Beach House",
    description:
      "Wake up to the sound of Bay of Bengal waves in this airy beachfront home in Puri.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2100,
    location: "Puri, Odisha",
    country: "India",
    geometry: { type: "Point", coordinates: [85.8312, 19.8135] },
    category: "Trending",
  },
  {
    title: "Park Street Heritage Apartment in Kolkata",
    description:
      "Classic high-ceiling apartment in the cultural heart of Kolkata, steps from iconic cafes and museums.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2400,
    location: "Kolkata, West Bengal",
    country: "India",
    geometry: { type: "Point", coordinates: [88.3639, 22.5726] },
    category: "Iconic cities",
  },
  {
    title: "Brahmaputra Riverside Eco-Lodge in Guwahati",
    description:
      "Tranquil Assam-type wooden bungalow overlooking the mighty Brahmaputra river and lush hills.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 2200,
    location: "Guwahati, Assam",
    country: "India",
    geometry: { type: "Point", coordinates: [91.7362, 26.1445] },
    category: "Trending",
  },
  {
    title: "Jodhpur Blue City Fort View Haveli",
    description:
      "Panoramic views of Mehrangarh Fort from the rooftop terrace of this restored sandstone haveli.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 3100,
    location: "Jodhpur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [73.0243, 26.2389] },
    category: "Castles",
  },
  {
    title: "Luxury Glass Dome in Spiti Valley",
    description:
      "Stargaze in comfort from a solar-heated glass dome surrounded by the dramatic peaks of Spiti.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=60",
    },
    images: [
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60" },
      { filename: "listingimage", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=60" },
    ],
    price: 3700,
    location: "Spiti Valley, Himachal Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [78.0349, 32.2461] },
    category: "Domes",
  },
];

const HALL_IMAGES = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=75",
];

const KITCHEN_IMAGES = [
  "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d31ef?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1000&q=75",
];

const BEDROOM_IMAGES = [
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=75",
];

const BATHROOM_IMAGES = [
  "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=75",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=75",
];

function toPanoUrl(url) {
  const base = url.split("?")[0];
  return `${base}?auto=format&fit=crop&w=2048&h=1024&q=80`;
}

const enrichedListings = sampleListings.map((listing, idx) => {
  const exteriorUrl = listing.image.url;
  const hallUrl = HALL_IMAGES[idx % HALL_IMAGES.length];
  const kitchenUrl = KITCHEN_IMAGES[idx % KITCHEN_IMAGES.length];
  const bedroomUrl = BEDROOM_IMAGES[idx % BEDROOM_IMAGES.length];
  const bathroomUrl = BATHROOM_IMAGES[idx % BATHROOM_IMAGES.length];

  const orderedRooms = [
    { room: "exterior", label: "Exterior & Surrounding", url: exteriorUrl },
    { room: "hall", label: "Hall / Living Room", url: hallUrl },
    { room: "kitchen", label: "Kitchen", url: kitchenUrl },
    { room: "bedroom", label: "Bedroom", url: bedroomUrl },
    { room: "bathroom", label: "Bathroom", url: bathroomUrl },
  ];

  return {
    ...listing,
    images: orderedRooms.map((r) => ({
      filename: "listingimage",
      url: r.url,
      room: r.room,
      label: r.label,
    })),
    panoramaImages: orderedRooms.map((r) => ({
      filename: "listingpanorama",
      url: toPanoUrl(r.url),
      room: r.room,
      label: r.label,
    })),
  };
});

module.exports = { data: enrichedListings };
