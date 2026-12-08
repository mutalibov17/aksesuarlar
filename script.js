/* =========================================================
   TECHZONE — Complete Vanilla JavaScript Storefront Engine
   Includes 60 Unique Products across 10 Categories, Search,
   Filters, Sorting, Pagination, Cart & Wishlist Persistence
   ========================================================= */

// Reliable curated product photography pools per accessory domain
const IMG_POOLS = {
  cases: [
    'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
  ],
  chargers: [
    'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=80'
  ],
  wireless: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=800&q=80'
  ],
  headphones: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
  ],
  earbuds: [
    'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1631867675167-90a456a90863?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=800&q=80'
  ],
  powerbanks: [
    'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1594549181132-9045fed330ce?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1619441207978-3d326c46e2c9?auto=format&fit=crop&w=800&q=80'
  ],
  protectors: [
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=800&q=80'
  ],
  cables: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80'
  ],
  holders: [
    'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80'
  ],
  smart: [
    'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80'
  ]
};

// 10 Product Categories Metadata
const CATEGORIES = [
  { name: 'Phone Cases', count: 12, image: IMG_POOLS.cases[0] },
  { name: 'Chargers', count: 8, image: IMG_POOLS.chargers[0] },
  { name: 'Wireless Chargers', count: 6, image: IMG_POOLS.wireless[0] },
  { name: 'Headphones', count: 4, image: IMG_POOLS.headphones[0] },
  { name: 'Earbuds', count: 4, image: IMG_POOLS.earbuds[0] },
  { name: 'Power Banks', count: 6, image: IMG_POOLS.powerbanks[0] },
  { name: 'Screen Protectors', count: 6, image: IMG_POOLS.protectors[0] },
  { name: 'Cables', count: 5, image: IMG_POOLS.cables[0] },
  { name: 'Phone Holders', count: 4, image: IMG_POOLS.holders[0] },
  { name: 'Smart Accessories', count: 5, image: IMG_POOLS.smart[0] }
];

// EXACTLY 60 UNIQUE PRODUCTS:
// 12 Phone Cases + 8 Fast Chargers + 6 Wireless Chargers + 8 Headphones/Earbuds (4+4)
// + 6 Power Banks + 6 Screen Protectors + 5 Cables + 4 Phone Holders + 5 Smart Accessories = 60
const PRODUCTS = [
  // --- 12 PREMIUM PHONE CASES ---
  { id: 1, name: 'AeroCarbon 600D Aramid MagSafe Case', category: 'Phone Cases', price: 420000, oldPrice: 520000, rating: 4.9, popularity: 99, isNew: true, image: IMG_POOLS.cases[0], desc: 'Ultra-thin 0.85mm aerospace aramid fiber shell with embedded N52 MagSafe ring.' },
  { id: 2, name: 'CrystalShield Anti-Yellowing Clear Case', category: 'Phone Cases', price: 240000, oldPrice: 300000, rating: 4.8, popularity: 95, isNew: false, image: IMG_POOLS.cases[1], desc: 'Optical-grade Bayer TPU with blue-resin molecular UV resistance and air-cushioned corners.' },
  { id: 3, name: 'Titanium Frost Matte Armor Case', category: 'Phone Cases', price: 350000, oldPrice: null, rating: 4.9, popularity: 94, isNew: true, image: IMG_POOLS.cases[2], desc: 'Translucent frosted backplate paired with machined aluminum camera bezel and tactile buttons.' },
  { id: 4, name: 'Nappa Full-Grain Leather MagSafe Case', category: 'Phone Cases', price: 490000, oldPrice: 590000, rating: 4.8, popularity: 91, isNew: false, image: IMG_POOLS.cases[3], desc: 'Handcrafted European full-grain leather with microfiber lining and metallic volume keys.' },
  { id: 5, name: 'Liquid Silicone Soft-Touch Case — Midnight', category: 'Phone Cases', price: 210000, oldPrice: 260000, rating: 4.7, popularity: 92, isNew: false, image: IMG_POOLS.cases[4], desc: 'Silky matte triple-layer silicone finish offering effortless pocket slide and grip.' },
  { id: 6, name: 'ShockProof 4M Drop-Tested Tactical Case', category: 'Phone Cases', price: 330000, oldPrice: null, rating: 4.8, popularity: 87, isNew: false, image: IMG_POOLS.cases[5], desc: 'MIL-STD-810H certified honeycomb impact frame built for extreme outdoor protection.' },
  { id: 7, name: 'Kickstand Pro Titanium Ring Case', category: 'Phone Cases', price: 390000, oldPrice: 460000, rating: 4.9, popularity: 93, isNew: true, image: IMG_POOLS.cases[0], desc: 'Flush 360-degree aerospace alloy kickstand integrated seamlessly into the MagSafe array.' },
  { id: 8, name: 'Alcantara Suede Luxury Edition Case', category: 'Phone Cases', price: 460000, oldPrice: null, rating: 4.8, popularity: 85, isNew: true, image: IMG_POOLS.cases[3], desc: 'Italian Alcantara wrap with raised sapphire-style camera lip and magnetic wallet compatibility.' },
  { id: 9, name: 'UltraSlim 0.4mm Zero-Bulk Feather Case', category: 'Phone Cases', price: 185000, oldPrice: 230000, rating: 4.6, popularity: 84, isNew: false, image: IMG_POOLS.cases[2], desc: 'Bare-phone feel polypropylene shell engineered to prevent micro-scratches without added weight.' },
  { id: 10, name: 'Electric Blue Gradient Glass Back Case', category: 'Phone Cases', price: 295000, oldPrice: 350000, rating: 4.7, popularity: 88, isNew: false, image: IMG_POOLS.cases[1], desc: '9H tempered glass backplate with deep cobalt-to-obsidian anodized gradient finish.' },
  { id: 11, name: 'MagSafe Wallet-Grip Hybrid Case', category: 'Phone Cases', price: 375000, oldPrice: null, rating: 4.7, popularity: 82, isNew: false, image: IMG_POOLS.cases[4], desc: 'Reinforced dual-layer polycarbonate chassis optimized for magnetic accessories.' },
  { id: 12, name: 'ProCamera Lens-Guard Slider Case', category: 'Phone Cases', price: 310000, oldPrice: 380000, rating: 4.8, popularity: 89, isNew: true, image: IMG_POOLS.cases[5], desc: 'Precision ball-bearing sliding camera cover shields pro telephoto lenses from dust and impact.' },

  // --- 8 FAST CHARGERS ---
  { id: 13, name: 'GaNPrime 140W PD 3.1 4-Port Wall Charger', category: 'Chargers', price: 780000, oldPrice: 920000, rating: 5.0, popularity: 98, isNew: true, image: IMG_POOLS.chargers[0], desc: 'Next-gen Gallium Nitride power brick capable of fast-charging laptops and phones simultaneously.' },
  { id: 14, name: 'NanoPro 35W Dual USB-C Compact Adapter', category: 'Chargers', price: 320000, oldPrice: 390000, rating: 4.9, popularity: 97, isNew: false, image: IMG_POOLS.chargers[1], desc: 'Pocket-sized 35W dual-port PD charger with ActiveShield thermal monitoring.' },
  { id: 15, name: 'VoltCube 65W 3-Port GaN Travel Charger', category: 'Chargers', price: 480000, oldPrice: 560000, rating: 4.9, popularity: 95, isNew: false, image: IMG_POOLS.chargers[2], desc: 'Foldable prongs with international EU/US/UK adapters and intelligent power allocation.' },
  { id: 16, name: 'HyperCharge 100W Desktop GaN Station', category: 'Chargers', price: 690000, oldPrice: null, rating: 4.8, popularity: 90, isNew: true, image: IMG_POOLS.chargers[3], desc: 'Sleek matte-black desktop hub featuring 3x USB-C PD ports and 1x QC 4.0 USB-A port.' },
  { id: 17, name: 'MiniBolt 20W USB-C PD Fast Wall Plug', category: 'Chargers', price: 195000, oldPrice: 240000, rating: 4.8, popularity: 94, isNew: false, image: IMG_POOLS.chargers[1], desc: 'Certified 20W fast charging brings flagship smartphones from 0% to 55% in 30 minutes.' },
  { id: 18, name: 'TurboDrive 75W Dual USB-C Car Charger', category: 'Chargers', price: 290000, oldPrice: 340000, rating: 4.7, popularity: 86, isNew: false, image: IMG_POOLS.chargers[2], desc: 'CNC aluminum flush-fit 12V/24V vehicle charger with blue LED halo ring.' },
  { id: 19, name: 'PowerCore 45W PPS Super-Fast Adapter', category: 'Chargers', price: 360000, oldPrice: null, rating: 4.8, popularity: 88, isNew: true, image: IMG_POOLS.chargers[0], desc: 'Full Samsung Super Fast Charging 2.0 & iPhone PD compatibility in a cool-running body.' },
  { id: 20, name: 'OmniDock 200W 6-Port Pro Charging Hub', category: 'Chargers', price: 1150000, oldPrice: 1350000, rating: 4.9, popularity: 91, isNew: true, image: IMG_POOLS.chargers[3], desc: 'Real-time OLED wattage display with 6 high-output ports for complete workstation power.' },

  // --- 6 WIRELESS CHARGERS ---
  { id: 21, name: 'MagDock 3-in-1 Qi2 Foldable Charging Stand', category: 'Wireless Chargers', price: 890000, oldPrice: 1080000, rating: 4.9, popularity: 97, isNew: true, image: IMG_POOLS.wireless[0], desc: '15W certified Qi2 magnetic stand charges phone, smartwatch, and earbuds simultaneously.' },
  { id: 22, name: 'AeroPad 15W Ultra-Thin Magnetic Puck', category: 'Wireless Chargers', price: 290000, oldPrice: 350000, rating: 4.8, popularity: 93, isNew: false, image: IMG_POOLS.wireless[1], desc: 'Anodized aluminum 6mm magnetic pad with integrated 1.5m braided USB-C cable.' },
  { id: 23, name: 'CryoBoost 15W Cooling Wireless Stand', category: 'Wireless Chargers', price: 470000, oldPrice: 550000, rating: 4.8, popularity: 89, isNew: true, image: IMG_POOLS.wireless[2], desc: 'Whisper-quiet semiconductor cooling fan keeps phone temperatures low during peak charging.' },
  { id: 24, name: 'ValetTray Leather & Aluminum Qi2 Charger', category: 'Wireless Chargers', price: 640000, oldPrice: null, rating: 4.7, popularity: 85, isNew: false, image: IMG_POOLS.wireless[0], desc: 'Architectural nightstand organizer combining dual wireless coils with an accessory tray.' },
  { id: 25, name: 'CubeFold Travel 3-in-1 Magnetic Cube', category: 'Wireless Chargers', price: 760000, oldPrice: 890000, rating: 4.9, popularity: 92, isNew: true, image: IMG_POOLS.wireless[1], desc: 'Transforms from a compact travel cube into a multi-device StandBy mode bedside dock.' },
  { id: 26, name: 'DuoCharge Dual-Device 30W Glass Pad', category: 'Wireless Chargers', price: 430000, oldPrice: null, rating: 4.6, popularity: 81, isNew: false, image: IMG_POOLS.wireless[2], desc: 'Tempered obsidian glass dual charging mat with foreign-object detection.' },

  // --- 8 WIRELESS HEADPHONES AND EARBUDS (4 HEADPHONES + 4 EARBUDS) ---
  { id: 27, name: 'StudioMax Pro Hybrid ANC Over-Ear Headphones', category: 'Headphones', price: 1650000, oldPrice: 1950000, rating: 5.0, popularity: 98, isNew: true, image: IMG_POOLS.headphones[0], desc: '40mm custom bio-cellulose drivers, -45dB adaptive noise cancellation, and 50-hour battery.' },
  { id: 28, name: 'AuraAcoustic Lossless Spatial Headphones', category: 'Headphones', price: 1390000, oldPrice: 1590000, rating: 4.9, popularity: 93, isNew: false, image: IMG_POOLS.headphones[1], desc: 'Memory-foam protein leather earcups with LDAC Hi-Res Audio and multipoint Bluetooth 5.4.' },
  { id: 29, name: 'Zenith Lite Foldable Travel ANC Headphones', category: 'Headphones', price: 890000, oldPrice: null, rating: 4.7, popularity: 87, isNew: false, image: IMG_POOLS.headphones[2], desc: 'Ultra-light 220g aluminum headband design with transparency mode and hard travel case.' },
  { id: 30, name: 'BassPulse Carbon Edition Wireless Studio', category: 'Headphones', price: 1120000, oldPrice: 1320000, rating: 4.8, popularity: 89, isNew: true, image: IMG_POOLS.headphones[3], desc: 'Tactile rotary volume dial, 6-mic AI call clarity, and 5-minute fast charge for 5 hours playback.' },
  { id: 31, name: 'AirPods-Style SonicBuds Pro 2 ANC', category: 'Earbuds', price: 790000, oldPrice: 950000, rating: 4.9, popularity: 99, isNew: true, image: IMG_POOLS.earbuds[0], desc: 'Adaptive Transparency, personalized spatial audio, and MagSafe wireless charging case.' },
  { id: 32, name: 'PulseFit Sport Ear-Hook IP68 Earbuds', category: 'Earbuds', price: 540000, oldPrice: 640000, rating: 4.8, popularity: 90, isNew: false, image: IMG_POOLS.earbuds[1], desc: 'Sweatproof ergonomic secure-fit hooks engineered for intense gym and running sessions.' },
  { id: 33, name: 'Obsidian Buds X1 Hi-Fi Dual-Driver TWS', category: 'Earbuds', price: 680000, oldPrice: null, rating: 4.8, popularity: 88, isNew: true, image: IMG_POOLS.earbuds[2], desc: 'Coaxial 11mm woofer + planar tweeter delivering studio-accurate soundstage.' },
  { id: 34, name: 'NanoBuds Featherweight Pocket Earbuds', category: 'Earbuds', price: 390000, oldPrice: 470000, rating: 4.7, popularity: 86, isNew: false, image: IMG_POOLS.earbuds[3], desc: 'Ultra-compact pebble case with 32-hour total playtime and low-latency gaming mode.' },

  // --- 6 POWER BANKS ---
  { id: 35, name: 'MagSlim 10,000mAh Qi2 Magnetic Power Bank', category: 'Power Banks', price: 590000, oldPrice: 690000, rating: 4.9, popularity: 97, isNew: true, image: IMG_POOLS.powerbanks[0], desc: 'Snap-on 15W wireless + 30W USB-C wired charging with built-in alloy kickstand.' },
  { id: 36, name: 'TitanVault 24,000mAh 140W Laptop Power Bank', category: 'Power Banks', price: 1190000, oldPrice: 1390000, rating: 5.0, popularity: 95, isNew: true, image: IMG_POOLS.powerbanks[1], desc: 'Airline-safe high-density cells with smart TFT telemetry screen showing real-time wattage.' },
  { id: 37, name: 'PocketCore 5,000mAh Ultra-Thin MagSafe Pack', category: 'Power Banks', price: 390000, oldPrice: 460000, rating: 4.8, popularity: 91, isNew: false, image: IMG_POOLS.powerbanks[2], desc: 'Only 8.6mm thin brushed aluminum body that snaps invisibly onto the back of your phone.' },
  { id: 38, name: 'VoltMax 20,000mAh 65W PD Fast Power Bank', category: 'Power Banks', price: 680000, oldPrice: null, rating: 4.8, popularity: 89, isNew: false, image: IMG_POOLS.powerbanks[0], desc: 'Dual USB-C ports capable of recharging two devices at peak speed simultaneously.' },
  { id: 39, name: 'CapsulePlug 5,000mAh Built-In USB-C Mini Bank', category: 'Power Banks', price: 270000, oldPrice: 320000, rating: 4.7, popularity: 87, isNew: false, image: IMG_POOLS.powerbanks[2], desc: 'Cordless direct-plug lipstick-sized emergency charger with 22.5W fast output.' },
  { id: 40, name: 'Expedition 30,000mAh Rugged Solar-Ready Bank', category: 'Power Banks', price: 850000, oldPrice: 990000, rating: 4.7, popularity: 83, isNew: false, image: IMG_POOLS.powerbanks[1], desc: 'Weather-sealed shockproof housing with integrated ambient LED lantern for travel.' },

  // --- 6 SCREEN PROTECTORS ---
  { id: 41, name: 'SapphireArmor Anti-Reflective 9H Glass (2-Pack)', category: 'Screen Protectors', price: 220000, oldPrice: 270000, rating: 4.9, popularity: 96, isNew: true, image: IMG_POOLS.protectors[0], desc: 'AR optical coating cuts glare by 75% while preserving true-tone OLED contrast.' },
  { id: 42, name: 'PrivacyGuard 28° Anti-Spy Tempered Glass', category: 'Screen Protectors', price: 190000, oldPrice: 240000, rating: 4.8, popularity: 94, isNew: false, image: IMG_POOLS.protectors[1], desc: 'Micro-louver privacy filter keeps messages invisible to side glances in public.' },
  { id: 43, name: 'AutoAlign Dust-Free Installation Kit Glass', category: 'Screen Protectors', price: 175000, oldPrice: null, rating: 4.9, popularity: 93, isNew: true, image: IMG_POOLS.protectors[2], desc: 'Pull-tab static dust removal tray guarantees zero-bubble alignment in 10 seconds.' },
  { id: 44, name: 'PaperFeel Matte Gaming & Anti-Fingerprint Film', category: 'Screen Protectors', price: 150000, oldPrice: 185000, rating: 4.7, popularity: 86, isNew: false, image: IMG_POOLS.protectors[0], desc: 'Silky micro-etched matte glass eliminates smudges and friction for competitive mobile gaming.' },
  { id: 45, name: 'Titanium-Rim Sapphire Camera Lens Rings', category: 'Screen Protectors', price: 165000, oldPrice: 210000, rating: 4.8, popularity: 90, isNew: false, image: IMG_POOLS.protectors[1], desc: 'Individual PVD-coated metal rings with AR sapphire glass to protect pro camera lenses.' },
  { id: 46, name: 'Edge-to-Edge Ceramic Hybrid Impact Shield', category: 'Screen Protectors', price: 140000, oldPrice: null, rating: 4.6, popularity: 82, isNew: false, image: IMG_POOLS.protectors[2], desc: 'Unbreakable PMMA-ceramic composite film that never chips around curved bezels.' },

  // --- 5 USB AND TYPE-C CABLES ---
  { id: 47, name: 'KevlarBraid 240W USB-C to USB-C 2M Cable', category: 'Cables', price: 195000, oldPrice: 240000, rating: 4.9, popularity: 96, isNew: true, image: IMG_POOLS.cables[0], desc: 'E-Marker smart chip, 240W PD 3.1 power, and 30,000-bend tested aramid-braided jacket.' },
  { id: 48, name: 'WattMeter LED Display 100W USB-C Cable', category: 'Cables', price: 210000, oldPrice: 250000, rating: 4.9, popularity: 94, isNew: true, image: IMG_POOLS.cables[1], desc: 'Zinc-alloy connector housing with live digital wattage readout during charging.' },
  { id: 49, name: 'ThunderSpeed 40Gbps USB4 Pro Data Cable', category: 'Cables', price: 340000, oldPrice: null, rating: 4.8, popularity: 88, isNew: false, image: IMG_POOLS.cables[2], desc: 'Supports 8K video output, ProRes external SSD recording, and 240W fast power delivery.' },
  { id: 50, name: 'MagCoil Self-Winding Silicone USB-C Cable', category: 'Cables', price: 165000, oldPrice: 200000, rating: 4.8, popularity: 90, isNew: false, image: IMG_POOLS.cables[0], desc: 'Integrated magnetic sheathing snaps neatly into coils with zero tangles in your bag.' },
  { id: 51, name: 'TriLink 3-in-1 Braided Universal Travel Cable', category: 'Cables', price: 180000, oldPrice: null, rating: 4.7, popularity: 85, isNew: false, image: IMG_POOLS.cables[1], desc: 'Single 100W USB-C input splits into USB-C, Lightning, and Micro-USB connectors.' },

  // --- 4 CAR PHONE HOLDERS ---
  { id: 52, name: 'MagLock Cryo-Vent 15W Wireless Car Mount', category: 'Phone Holders', price: 380000, oldPrice: 450000, rating: 4.9, popularity: 95, isNew: true, image: IMG_POOLS.holders[0], desc: '20-magnet N52 array with steel hook vent clamp holds firmly over rough roads.' },
  { id: 53, name: 'AeroDash CNC Aluminum Magnetic Car Holder', category: 'Phone Holders', price: 240000, oldPrice: 290000, rating: 4.8, popularity: 91, isNew: false, image: IMG_POOLS.holders[1], desc: '360-degree ball-joint dashboard and windshield mount with 3M VHB adhesive base.' },
  { id: 54, name: 'AutoClamp Gravity Sensor Smart Car Mount', category: 'Phone Holders', price: 215000, oldPrice: null, rating: 4.7, popularity: 84, isNew: false, image: IMG_POOLS.holders[0], desc: 'Motorized infrared arms open automatically on approach and lock securely.' },
  { id: 55, name: 'CupHolder Pro Telescopic Long-Arm Mount', category: 'Phone Holders', price: 260000, oldPrice: 310000, rating: 4.7, popularity: 82, isNew: false, image: IMG_POOLS.holders[1], desc: 'Expandable anti-vibration base fits any vehicle cup holder with adjustable gooseneck.' },

  // --- 5 SMART ACCESSORIES ---
  { id: 56, name: 'SmartTag Pro Global Item Tracker (Find My)', category: 'Smart Accessories', price: 280000, oldPrice: 340000, rating: 4.9, popularity: 95, isNew: true, image: IMG_POOLS.smart[0], desc: 'IP67 waterproof anodized tracker with replaceable battery and loud 95dB chime.' },
  { id: 57, name: 'MagWallet Find-My Leather Card Holder Stand', category: 'Smart Accessories', price: 360000, oldPrice: 430000, rating: 4.8, popularity: 92, isNew: true, image: IMG_POOLS.smart[1], desc: 'Holds 3 RFID-shielded cards, doubles as a portrait/landscape stand, and tracks location.' },
  { id: 58, name: 'PixelStylus Pro Palm-Rejection Capacitive Pen', category: 'Smart Accessories', price: 330000, oldPrice: null, rating: 4.8, popularity: 87, isNew: false, image: IMG_POOLS.smart[2], desc: 'Tilt-sensitive fine POM tip with magnetic side attachment and 15-minute fast charge.' },
  { id: 59, name: 'ProGrip Bluetooth Camera Shutter & Tripod Handle', category: 'Smart Accessories', price: 310000, oldPrice: 370000, rating: 4.8, popularity: 89, isNew: true, image: IMG_POOLS.smart[0], desc: 'Ergonomic DSLR-style magnetic camera grip with detachable wireless remote shutter.' },
  { id: 60, name: 'CleanPod 7-in-1 Electronics & Earbud Care Kit', category: 'Smart Accessories', price: 145000, oldPrice: 180000, rating: 4.9, popularity: 93, isNew: false, image: IMG_POOLS.smart[1], desc: 'Precision flocking sponge, metal nib, keycap puller, and optical screen mist spray.' }
];

// Application State
const state = {
  cart: JSON.parse(localStorage.getItem('techzone_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('techzone_wishlist')) || [],
  search: '',
  category: 'All',
  sort: 'popular',
  discountOnly: false,
  page: 1,
  perPage: 12,
  heroIndex: 0
};

const FREE_DELIVERY_THRESHOLD = 500000;
const STANDARD_DELIVERY_FEE = 30000;

// Format currency in Uzbek so'm (UZS)
function formatUZS(amount) {
  return `${Math.round(amount).toLocaleString('en-US')} UZS`;
}

// Save Cart & Wishlist to localStorage
function saveState() {
  localStorage.setItem('techzone_cart', JSON.stringify(state.cart));
  localStorage.setItem('techzone_wishlist', JSON.stringify(state.wishlist));
  updateBadges();
}

function updateBadges() {
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalCartItems;
  document.getElementById('drawerCartCount').textContent = totalCartItems;
  document.getElementById('wishlistCount').textContent = state.wishlist.length;
  document.getElementById('drawerWishCount').textContent = state.wishlist.length;
}

// Toast Notification Helper
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-bolt';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(30px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Render Categories Grid (10 Categories)
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card">
      <div class="category-img-wrap">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
      </div>
      <div class="category-body">
        <div>
          <h3>${cat.name}</h3>
          <span class="category-count">${cat.count} Premium Items</span>
        </div>
        <button class="category-btn" data-select-cat="${cat.name}">
          <span>Explore</span>
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  `).join('');

  // Quick Category Pills in Catalog
  const pillsWrap = document.getElementById('categoryPills');
  const allCats = ['All', ...CATEGORIES.map(c => c.name)];
  pillsWrap.innerHTML = allCats.map(cat => `
    <button class="cat-pill ${state.category === cat ? 'active' : ''}" data-pill-cat="${cat}">
      ${cat}
    </button>
  `).join('');
}

// Create Reusable Product Card HTML
function createProductCardHTML(product) {
  const isWished = state.wishlist.includes(product.id);
  const discountPct = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="product-badges">
          ${discountPct > 0 ? `<span class="badge-pill badge-discount">-${discountPct}%</span>` : ''}
          ${product.isNew ? `<span class="badge-pill badge-new">NEW</span>` : ''}
        </div>
        <div class="product-hover-actions">
          <button class="card-icon-btn ${isWished ? 'wish-active' : ''}" data-wish-id="${product.id}" title="Add to Wishlist" aria-label="Add to Wishlist">
            <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <button class="card-icon-btn" data-qv-id="${product.id}" title="Quick View" aria-label="Quick View">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-body">
        <div class="product-meta-top">
          <span class="product-cat-label">${product.category}</span>
          <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}</span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <div class="price-block">
            ${product.oldPrice ? `<span class="old-price">${formatUZS(product.oldPrice)}</span>` : ''}
            <span class="product-price">${formatUZS(product.price)}</span>
          </div>
          <button class="add-cart-btn" data-add-id="${product.id}">
            <i class="fa-solid fa-bag-shopping"></i> Add
          </button>
        </div>
      </div>
    </article>
  `;
}

// Filter & Sort Logic for the 60-Product Catalog
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.category !== 'All') {
    list = list.filter(p => p.category === state.category);
  }

  if (state.discountOnly) {
    list = list.filter(p => p.oldPrice !== null);
  }

  if (state.search.trim() !== '') {
    const q = state.search.toLowerCase().trim();
    list = list.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    );
  }

  switch (state.sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      list.sort((a, b) => (b.isNew === a.isNew ? b.id - a.id : b.isNew ? 1 : -1));
      break;
    case 'rating':
      list.sort((a, b) => b.rating - a.rating);
      break;
    case 'popular':
    default:
      list.sort((a, b) => b.popularity - a.popularity);
      break;
  }

  return list;
}

// Render Main Catalog Grid + Pagination
function renderCatalog() {
  const filtered = getFilteredProducts();
  const total = filtered.length;
  const maxVisible = state.page * state.perPage;
  const visibleItems = filtered.slice(0, maxVisible);

  const grid = document.getElementById('productsGrid');
  const counter = document.getElementById('catalogCounter');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const pagesWrap = document.getElementById('paginationPages');

  if (total === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>No matching accessories found</h3>
        <p>Try clearing your search term or switching to All Categories.</p>
      </div>
    `;
    counter.textContent = '0 products found';
    loadMoreBtn.style.display = 'none';
    pagesWrap.innerHTML = '';
    return;
  }

  grid.innerHTML = visibleItems.map(createProductCardHTML).join('');
  counter.textContent = `Showing ${visibleItems.length} of ${total} products`;

  // Load More button visibility
  if (visibleItems.length < total) {
    loadMoreBtn.style.display = 'inline-flex';
  } else {
    loadMoreBtn.style.display = 'none';
  }

  // Page indicator buttons
  const totalPages = Math.ceil(total / state.perPage);
  pagesWrap.innerHTML = Array.from({ length: totalPages }, (_, idx) => {
    const pageNum = idx + 1;
    return `<button class="page-btn ${state.page === pageNum ? 'active' : ''}" data-page="${pageNum}">${pageNum}</button>`;
  }).join('');

  // Sync category pills & select
  document.getElementById('categorySelect').value = state.category;
  document.querySelectorAll('.cat-pill').forEach(pill => {
    pill.classList.toggle('active', pill.dataset.pillCat === state.category);
  });
  document.getElementById('discountOnlyBtn').classList.toggle('active', state.discountOnly);
}

// Render Special Sections (Best Sellers, Special Offers, New Arrivals)
function renderSpecialSections() {
  const bestSellers = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  document.getElementById('bestSellersCarousel').innerHTML = bestSellers.map(createProductCardHTML).join('');

  const specialOffers = PRODUCTS.filter(p => p.oldPrice !== null).slice(0, 4);
  document.getElementById('specialOffersGrid').innerHTML = specialOffers.map(createProductCardHTML).join('');

  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 8);
  document.getElementById('newArrivalsGrid').innerHTML = newArrivals.map(createProductCardHTML).join('');
}

// Cart Operations
function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += quantity;
  } else {
    state.cart.push({ id: product.id, qty: quantity });
  }

  saveState();
  renderCartDrawer();
  showToast(`Added "${product.name}" to cart`, 'success');
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== productId);
  }
  saveState();
  renderCartDrawer();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  saveState();
  renderCartDrawer();
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsContainer');
  const subtotalEl = document.getElementById('cartSubtotal');
  const deliveryEl = document.getElementById('cartDelivery');
  const totalEl = document.getElementById('cartTotal');
  const noteEl = document.getElementById('freeShipNote');
  const checkoutBtn = document.getElementById('openCheckoutBtn');

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4>Your cart is empty</h4>
        <p>Explore our 60 premium tech accessories and add your favorites.</p>
      </div>
    `;
    subtotalEl.textContent = '0 UZS';
    deliveryEl.textContent = '0 UZS';
    totalEl.textContent = '0 UZS';
    noteEl.textContent = 'Free delivery on orders over 500,000 UZS';
    checkoutBtn.disabled = true;
    return;
  }

  let subtotal = 0;
  container.innerHTML = state.cart
    .map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return '';
      subtotal += product.price * item.qty;

      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <h4>${product.name}</h4>
            <div class="drawer-item-price">${formatUZS(product.price)}</div>
            <div class="qty-controls">
              <button class="qty-btn" data-qty-dec="${product.id}">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-qty-inc="${product.id}">+</button>
            </div>
          </div>
          <button class="remove-item-btn" data-remove-cart="${product.id}" title="Remove">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `;
    })
    .join('');

  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  subtotalEl.textContent = formatUZS(subtotal);
  deliveryEl.textContent = deliveryFee === 0 ? 'FREE' : formatUZS(deliveryFee);
  totalEl.textContent = formatUZS(total);

  if (deliveryFee === 0) {
    noteEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> You unlocked FREE Express Delivery!';
  } else {
    const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
    noteEl.textContent = `Add ${formatUZS(remaining)} more for FREE delivery`;
  }

  checkoutBtn.disabled = false;
}

// Wishlist Operations
function toggleWishlist(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast(`Saved "${product.name}" to wishlist`, 'success');
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`Removed from wishlist`);
  }

  saveState();
  renderCatalog();
  renderSpecialSections();
  renderWishlistDrawer();
}

function renderWishlistDrawer() {
  const container = document.getElementById('wishlistItemsContainer');
  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-heart"></i>
        <h4>No saved items yet</h4>
        <p>Tap the heart icon on any accessory to save it for later.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map(id => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return '';
      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <h4>${product.name}</h4>
            <div class="drawer-item-price">${formatUZS(product.price)}</div>
            <button class="add-cart-btn" data-add-id="${product.id}">
              <i class="fa-solid fa-bag-shopping"></i> Move to Cart
            </button>
          </div>
          <button class="remove-item-btn" data-wish-id="${product.id}" title="Remove">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      `;
    })
    .join('');
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const discountPct = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const content = document.getElementById('quickViewContent');
  content.innerHTML = `
    <div class="qv-image">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="qv-details">
      <span class="product-cat-label">${product.category}</span>
      <h2>${product.name}</h2>
      <div class="product-rating" style="margin-bottom: 12px;">
        <i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)} <span>• Official TECHZONE Certified</span>
      </div>
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
        <span style="font-size:1.5rem; font-weight:800;">${formatUZS(product.price)}</span>
        ${product.oldPrice ? `<span class="old-price" style="font-size:1rem;">${formatUZS(product.oldPrice)}</span>` : ''}
        ${discountPct > 0 ? `<span class="badge-pill badge-discount">Save ${discountPct}%</span>` : ''}
      </div>
      <p style="color:var(--text-muted); font-size:0.95rem;">${product.desc}</p>
      <ul class="qv-specs">
        <li><i class="fa-solid fa-check"></i> 12-Month Official TECHZONE Replacement Warranty</li>
        <li><i class="fa-solid fa-check"></i> Same-day express delivery in Tashkent</li>
        <li><i class="fa-solid fa-check"></i> Original sealed packaging with authenticity QR code</li>
      </ul>
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <button class="btn btn-primary" data-add-id="${product.id}">
          <i class="fa-solid fa-bag-shopping"></i> Add to Cart
        </button>
        <button class="btn" style="background:var(--bg-secondary);" data-wish-id="${product.id}">
          <i class="fa-regular fa-heart"></i> Wishlist
        </button>
      </div>
    </div>
  `;

  openModal('quickViewModal');
}

// Drawer & Modal Helpers
function openDrawer(drawerId) {
  closeAllDrawers();
  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById(drawerId).classList.add('open');
}

function closeAllDrawers() {
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('wishlistDrawer').classList.remove('open');
}

function openModal(modalId) {
  document.getElementById(modalId).classList.add('open');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('open');
}

// Populate Checkout Summary
function openCheckoutModal() {
  if (state.cart.length === 0) return;
  closeAllDrawers();

  let subtotal = 0;
  const listEl = document.getElementById('checkoutItemsList');
  listEl.innerHTML = state.cart
    .map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return '';
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;
      return `
        <div class="co-item">
          <span>${product.name} <strong>×${item.qty}</strong></span>
          <span>${formatUZS(lineTotal)}</span>
        </div>
      `;
    })
    .join('');

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  document.getElementById('coSubtotal').textContent = formatUZS(subtotal);
  document.getElementById('coDelivery').textContent = delivery === 0 ? 'FREE' : formatUZS(delivery);
  document.getElementById('coTotal').textContent = formatUZS(subtotal + delivery);

  openModal('checkoutModal');
}

// Hero Automatic Carousel
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');

  function goToSlide(index) {
    state.heroIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === state.heroIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === state.heroIndex));
  }

  let timer = setInterval(() => goToSlide(state.heroIndex + 1), 5500);

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goToSlide(state.heroIndex + 1), 5500);
  }

  document.getElementById('heroPrev').addEventListener('click', () => {
    goToSlide(state.heroIndex - 1);
    resetTimer();
  });

  document.getElementById('heroNext').addEventListener('click', () => {
    goToSlide(state.heroIndex + 1);
    resetTimer();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.slide));
      resetTimer();
    });
  });
}

// Flash Deals Live Countdown
function initCountdown() {
  let secondsLeft = 2 * 86400 + 14 * 3600 + 38 * 60 + 45;
  setInterval(() => {
    if (secondsLeft > 0) secondsLeft--;
    const d = Math.floor(secondsLeft / 86400);
    const h = Math.floor((secondsLeft % 86400) / 3600);
    const m = Math.floor((secondsLeft % 3600) / 60);
    const s = secondsLeft % 60;

    document.getElementById('cdDays').textContent = String(d).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
  }, 1000);
}

// Scroll Reveal Observer
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Initialize All Event Listeners
function bindEvents() {
  // Delegated clicks across product cards, drawers, categories & modals
  document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addId));
      return;
    }

    const wishBtn = e.target.closest('[data-wish-id]');
    if (wishBtn) {
      toggleWishlist(Number(wishBtn.dataset.wishId));
      return;
    }

    const qvBtn = e.target.closest('[data-qv-id]');
    if (qvBtn) {
      openQuickView(Number(qvBtn.dataset.qvId));
      return;
    }

    const decBtn = e.target.closest('[data-qty-dec]');
    if (decBtn) {
      updateCartQty(Number(decBtn.dataset.qtyDec), -1);
      return;
    }

    const incBtn = e.target.closest('[data-qty-inc]');
    if (incBtn) {
      updateCartQty(Number(incBtn.dataset.qtyInc), 1);
      return;
    }

    const remCartBtn = e.target.closest('[data-remove-cart]');
    if (remCartBtn) {
      removeFromCart(Number(remCartBtn.dataset.removeCart));
      return;
    }

    const catSelectBtn = e.target.closest('[data-select-cat], [data-pill-cat], [data-footer-cat], [data-hero-cat]');
    if (catSelectBtn) {
      const selected =
        catSelectBtn.dataset.selectCat ||
        catSelectBtn.dataset.pillCat ||
        catSelectBtn.dataset.footerCat ||
        catSelectBtn.dataset.heroCat;
      state.category = selected;
      state.page = 1;
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const pageBtn = e.target.closest('[data-page]');
    if (pageBtn) {
      state.page = Number(pageBtn.dataset.page);
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const closeModalBtn = e.target.closest('[data-close-modal]');
    if (closeModalBtn) {
      closeModal(closeModalBtn.dataset.closeModal);
    }
  });

  // Search Inputs (Catalog & Navbar)
  const catalogSearch = document.getElementById('catalogSearch');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const navSearchInput = document.getElementById('navSearchInput');

  catalogSearch.addEventListener('input', e => {
    state.search = e.target.value;
    state.page = 1;
    clearSearchBtn.classList.toggle('visible', state.search.length > 0);
    renderCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    state.search = '';
    catalogSearch.value = '';
    navSearchInput.value = '';
    clearSearchBtn.classList.remove('visible');
    renderCatalog();
  });

  navSearchInput.addEventListener('input', e => {
    state.search = e.target.value;
    catalogSearch.value = state.search;
    state.page = 1;
    clearSearchBtn.classList.toggle('visible', state.search.length > 0);
    renderCatalog();
  });

  navSearchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      document.getElementById('navSearchBar').classList.remove('open');
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Category & Sort Dropdowns
  document.getElementById('categorySelect').addEventListener('change', e => {
    state.category = e.target.value;
    state.page = 1;
    renderCatalog();
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    state.page = 1;
    renderCatalog();
  });

  // Discount Filter & Reset
  document.getElementById('discountOnlyBtn').addEventListener('click', () => {
    state.discountOnly = !state.discountOnly;
    state.page = 1;
    renderCatalog();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.search = '';
    state.category = 'All';
    state.sort = 'popular';
    state.discountOnly = false;
    state.page = 1;
    catalogSearch.value = '';
    navSearchInput.value = '';
    document.getElementById('sortSelect').value = 'popular';
    clearSearchBtn.classList.remove('visible');
    renderCatalog();
  });

  // View All Deals / New Arrivals shortcut buttons
  document.getElementById('viewAllDealsBtn').addEventListener('click', () => {
    state.category = 'All';
    state.discountOnly = true;
    state.page = 1;
    renderCatalog();
  });

  document.getElementById('seeAllNewBtn').addEventListener('click', () => {
    state.category = 'All';
    state.discountOnly = false;
    state.sort = 'newest';
    document.getElementById('sortSelect').value = 'newest';
    state.page = 1;
    renderCatalog();
  });

  // Load More Pagination
  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    state.page += 1;
    renderCatalog();
  });

  // Navbar Toggles (Search, Mobile Menu, Cart, Wishlist)
  document.getElementById('searchToggleBtn').addEventListener('click', () => {
    const bar = document.getElementById('navSearchBar');
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) navSearchInput.focus();
  });

  document.getElementById('navSearchClose').addEventListener('click', () => {
    document.getElementById('navSearchBar').classList.remove('open');
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('open');
    });
  });

  document.getElementById('cartBtn').addEventListener('click', () => {
    renderCartDrawer();
    openDrawer('cartDrawer');
  });

  document.getElementById('wishlistBtn').addEventListener('click', () => {
    renderWishlistDrawer();
    openDrawer('wishlistDrawer');
  });

  document.getElementById('closeCartBtn').addEventListener('click', closeAllDrawers);
  document.getElementById('closeWishBtn').addEventListener('click', closeAllDrawers);
  document.getElementById('drawerOverlay').addEventListener('click', closeAllDrawers);

  // Horizontal Carousels (Best Sellers & Reviews)
  const bestCarousel = document.getElementById('bestSellersCarousel');
  document.getElementById('bestPrev').addEventListener('click', () => {
    bestCarousel.scrollBy({ left: -340, behavior: 'smooth' });
  });
  document.getElementById('bestNext').addEventListener('click', () => {
    bestCarousel.scrollBy({ left: 340, behavior: 'smooth' });
  });

  const revTrack = document.getElementById('reviewsTrack');
  document.getElementById('revPrev').addEventListener('click', () => {
    revTrack.scrollBy({ left: -380, behavior: 'smooth' });
  });
  document.getElementById('revNext').addEventListener('click', () => {
    revTrack.scrollBy({ left: 380, behavior: 'smooth' });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  // Newsletter Form
  document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    showToast(`Subscribed ${email}! Use code TECH10 at checkout.`, 'success');
    e.target.reset();
  });

  // Checkout Flow
  document.getElementById('openCheckoutBtn').addEventListener('click', openCheckoutModal);

  document.getElementById('checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const orderNum = 'TZ-' + Math.floor(100000 + Math.random() * 900000);

    state.cart = [];
    saveState();
    renderCartDrawer();
    closeModal('checkoutModal');
    e.target.reset();

    showToast(`Order ${orderNum} confirmed for ${name}! Our courier will contact you shortly.`, 'success');
  });

  // Back to Top visibility
  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backBtn.classList.toggle('visible', window.scrollY > 500);
  });
  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Boot Application
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderSpecialSections();
  renderCatalog();
  updateBadges();
  renderCartDrawer();
  renderWishlistDrawer();
  initHeroCarousel();
  initCountdown();
  initScrollReveal();
  bindEvents();

  // Hide Page Loader smoothly
  setTimeout(() => {
    document.getElementById('pageLoader').classList.add('hidden');
  }, 450);
});