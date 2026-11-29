/**
 * MZG Connect — business, developer and contact data.
 * Replace placeholder phone numbers, social links and emails with real ones.
 */

export const SITE_CONTACT = {
  "email": "contact@mzgconnect.example",
  "emailHref": "mailto:contact@mzgconnect.example?subject=Website%20Inquiry%20via%20MZG%20Connect",
  "whatsappDisplay": "+92 3XX-XXXXXXX",
  "whatsappHref": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20building%20a%20website%20for%20my%20business%20in%20Muzaffargarh.",
  "linkedinDisplay": "linkedin.com/company/mzg-connect",
  "linkedinHref": "https://www.linkedin.com/company/mzg-connect-placeholder",
  "instagramDisplay": "@mzgconnect.pk",
  "instagramHref": "https://www.instagram.com/mzgconnect.placeholder"
};

export const CATEGORY_FILTERS = [
  {
    "key": "all",
    "label": "All Businesses"
  },
  {
    "key": "food",
    "label": "Food & Grocery"
  },
  {
    "key": "lifestyle",
    "label": "Fashion & Beauty"
  },
  {
    "key": "home",
    "label": "Home & Electronics"
  },
  {
    "key": "services",
    "label": "Services & Education"
  }
];

export const DEVELOPERS = [
  {
    "id": "malik-abdullah",
    "image": "assets/developers/malik-abdullah.jpg",
    "name": "Malik Abdullah",
    "role": "Lead Web Architect",
    "bio": "Plans the site structure and brings Muzaffargarh businesses on board, one shop at a time.",
    "instagram": "https://www.instagram.com/malik.abdullah.placeholder",
    "linkedin": "https://www.linkedin.com/in/malik-abdullah-placeholder",
    "email": "malik.abdullah@mzgconnect.example"
  },
  {
    "id": "m-ahmad",
    "image": "assets/developers/m-ahmad.jpg",
    "name": "Muhammad Ahmad",
    "role": "UI/UX Designer",
    "bio": "Designed the colors, type and layout so the site feels like the city: loud, warm and welcoming.",
    "instagram": "https://www.instagram.com/m.ahmad.placeholder",
    "linkedin": "https://www.linkedin.com/in/m-ahmad-placeholder",
    "email": "m.ahmad@mzgconnect.example"
  },
  {
    "id": "m-hussain",
    "image": "assets/developers/m-hussain.jpg",
    "name": "Muhammad Hussain",
    "role": "Frontend Engineer",
    "bio": "Builds the interactions: filtering, galleries and everything that moves on every page.",
    "instagram": "https://www.instagram.com/m.hussain.placeholder",
    "linkedin": "https://www.linkedin.com/in/m-hussain-placeholder",
    "email": "m.hussain@mzgconnect.example"
  }
];

export const BUSINESSES = [
  {
    "id": "al-khair-shawarma",
    "slug": "al-khair-shawarma",
    "logo": "assets/icons/al-khair-shawarma-logo.svg",
    "url": "businesses/al-khair-shawarma.html",
    "filterGroup": "food",
    "accentColor": "#E4381F",
    "name": "Al-Khair Shawarma",
    "category": "Fast Food",
    "shortDesc": "Charcoal-grilled chicken shawarma wraps, fresh pita platters, and house garlic sauces served fresh every evening.",
    "location": "Jhang Road, near Yadgar Chowk, Muzaffargarh",
    "hours": "Daily · 4:00 PM – 1:00 AM",
    "specialty": "Charcoal Zinger & Garlic Platter Shawarma",
    "about": [
      "Al-Khair Shawarma is a neighborhood fast-food favorite along Jhang Road, known for slow-roasted spiced chicken carved fresh to order and wrapped in warm flatbread baked in-house.",
      "Every order pairs grilled cuts with crisp pickled turnips, fresh greens, and signature whipped garlic sauce, offering quick takeaway and relaxed family seating for evening diners in Muzaffargarh."
    ],
    "coverImage": "assets/images/al-khair-shawarma-cover.jpg",
    "coverAlt": "Sliced charcoal-grilled chicken shawarma wraps with garlic sauce on a wooden board",
    "gallery": [
      {
        "src": "assets/images/al-khair-shawarma-cover.jpg",
        "alt": "Signature Al-Khair Shawarma platter with fresh pita and dips",
        "caption": "Signature Charcoal Chicken Shawarma & Garlic Dip"
      },
      {
        "src": "assets/images/al-khair-shawarma-work.jpg",
        "alt": "Marinated chicken roasting on a vertical shawarma spit grill",
        "caption": "Freshly Roasted Vertical Spit Preparation"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Al-Khair%20Shawarma%2C%20I%20would%20like%20to%20place%20an%20inquiry.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Hamza Tariq",
        "text": "Consistent charcoal flavor and very clean counter setup. The garlic platter is always fresh even late at night."
      },
      {
        "author": "Sanaullah Khan",
        "text": "Quick takeaway service when picking up dinner for the family near Yadgar Chowk."
      },
      {
        "author": "Bilal Raza",
        "text": "Generous portions and soft warm bread—one of the best evening fast-food stops on Jhang Road."
      }
    ]
  },
  {
    "id": "madina-bakers",
    "slug": "madina-bakers",
    "logo": "assets/icons/madina-bakers-logo.svg",
    "url": "businesses/madina-bakers.html",
    "filterGroup": "food",
    "accentColor": "#F2A100",
    "name": "Madina Bakers",
    "category": "Bakery",
    "shortDesc": "Warm morning breads, almond tea biscuits, puff pastries, and custom celebration cakes baked daily.",
    "location": "Multan Road, near Committee Chowk, Muzaffargarh",
    "hours": "Daily · 7:00 AM – 11:00 PM",
    "specialty": "Badam Tea Biscuits & Custom Celebration Cakes",
    "about": [
      "Madina Bakers starts its ovens before sunrise on Multan Road, filling display shelves with golden puff patties, braided milk loaves, almond biscuits, and layered sponge cakes.",
      "Whether families need morning breakfast essentials or custom-decorated cakes for weddings and birthdays, every batch emphasizes pure butter, cardamom, and reliable freshness."
    ],
    "coverImage": "assets/images/madina-bakers-cover.jpg",
    "coverAlt": "Warm wooden bakery shelves stocked with almond biscuits, puff pastries, and cakes",
    "gallery": [
      {
        "src": "assets/images/madina-bakers-cover.jpg",
        "alt": "Freshly baked bakery display with breads and badam biscuits",
        "caption": "Daily Fresh Breads, Puff Pastries & Almond Biscuits"
      },
      {
        "src": "assets/images/madina-bakers-work.jpg",
        "alt": "Pistachio cream celebration cake alongside flaky croissants",
        "caption": "Pistachio Cream Cakes & Tea-Time Pastries"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Madina%20Bakers%2C%20I%20would%20like%20to%20inquire%20about%20a%20cake%20order.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Ayesha Siddiqui",
        "text": "Ordered a pistachio birthday cake two days ahead—light sponge, balanced sweetness, and neat lettering."
      },
      {
        "author": "Zafar Iqbal",
        "text": "Their warm badam biscuits and evening chicken patties are a staple whenever guests visit home."
      },
      {
        "author": "Nadia Mahmood",
        "text": "Clean packaging and polite counter staff even during busy weekend hours."
      }
    ]
  },
  {
    "id": "al-noor-garments",
    "slug": "al-noor-garments",
    "logo": "assets/icons/al-noor-garments-logo.svg",
    "url": "businesses/al-noor-garments.html",
    "filterGroup": "lifestyle",
    "accentColor": "#D6246E",
    "name": "Al-Noor Garments",
    "category": "Clothing",
    "shortDesc": "Stitched menswear kurtas, embroidered seasonal lawn and khaddar collections, and tailored family wear.",
    "location": "Railway Road, Main Bazar, Muzaffargarh",
    "hours": "Mon – Sun · 10:00 AM – 10:00 PM (Fri Break 1–2:30 PM)",
    "specialty": "Stitched Cotton Kurta & Seasonal Embroidered Suits",
    "about": [
      "Situated in the heart of Railway Road Bazar, Al-Noor Garments curates breathable summer cottons, embroidered festive wear, and durable winter khaddar for men, women, and children.",
      "Focused on neat stitching finishes and honest fabric quality, the shop makes seasonal shopping straightforward for Muzaffargarh families preparing for Eid, weddings, and daily wear."
    ],
    "coverImage": "assets/images/al-noor-garments-cover.jpg",
    "coverAlt": "Stitched Pakistani embroidered kurtas and menswear hanging neatly in a sunlit boutique",
    "gallery": [
      {
        "src": "assets/images/al-noor-garments-cover.jpg",
        "alt": "Ready-to-wear embroidered kurtas and men’s cotton shalwar kameez rack",
        "caption": "Ready-to-Wear Festive & Everyday Collection"
      },
      {
        "src": "assets/images/al-noor-garments-work.jpg",
        "alt": "Folded stacks of green, gold, and ivory khaddar and cotton fabrics",
        "caption": "Handpicked Seasonal Khaddar & Fine Cotton Fabrics"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Al-Noor%20Garments%2C%20I%20would%20like%20to%20ask%20about%20available%20sizes.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Farhan Gillani",
        "text": "Bought two cotton kurtas for Eid—fabric stayed crisp after washing and the collar stitching is very neat."
      },
      {
        "author": "Hina Yasir",
        "text": "Well-organized racks by size and season, so finding matching family outfits did not take hours."
      },
      {
        "author": "Kamran Malik",
        "text": "Fair fixed-price approach with courteous guidance on fabric weight for South Punjab summers."
      }
    ]
  },
  {
    "id": "royal-beauty-salon",
    "slug": "royal-beauty-salon",
    "logo": "assets/icons/royal-beauty-salon-logo.svg",
    "url": "businesses/royal-beauty-salon.html",
    "filterGroup": "lifestyle",
    "accentColor": "#8E2BB0",
    "name": "Royal Beauty Salon",
    "category": "Beauty",
    "shortDesc": "Bridal makeup, botanical skincare facials, and modern hair styling in a calm private studio.",
    "location": "Model Town, Street 2, Muzaffargarh",
    "hours": "Tue – Sun · 11:00 AM – 8:00 PM",
    "specialty": "Soft-Glam Bridal Makeup & Hydrating Skin Care",
    "about": [
      "Royal Beauty Salon offers a serene, appointment-friendly studio in Model Town designed for comfort, privacy, and attentive personal care.",
      "From signature nikah and walima bridal looks to nourishing hair treatments and gentle facials, every service uses dermatologically tested products tailored to local climate needs."
    ],
    "coverImage": "assets/images/royal-beauty-salon-cover.jpg",
    "coverAlt": "Calm sunlit beauty salon interior with brass arched mirrors and styling chairs",
    "gallery": [
      {
        "src": "assets/images/royal-beauty-salon-cover.jpg",
        "alt": "Modern arched mirrors and private styling stations inside Royal Beauty Salon",
        "caption": "Calm Styling Stations & Private Consultation Lounge"
      },
      {
        "src": "assets/images/royal-beauty-salon-work.jpg",
        "alt": "Makeup brushes, skincare serums, and neutral palettes on a marble counter",
        "caption": "Curated Bridal Cosmetics & Botanical Skincare"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Royal%20Beauty%20Salon%2C%20I%20would%20like%20to%20check%20appointment%20availability.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Maham Fatima",
        "text": "Booked my sister’s nikah look—natural skin finish without heavy caking, and the appointment started right on time."
      },
      {
        "author": "Zainab Waheed",
        "text": "Very hygienic tools and calm atmosphere. Their soothing facial left my skin refreshed for days."
      },
      {
        "author": "Rida Bukhari",
        "text": "Appreciated the consultation beforehand so hair styling matched the dupatta setting properly."
      }
    ]
  },
  {
    "id": "rehman-electronics",
    "slug": "rehman-electronics",
    "logo": "assets/icons/rehman-electronics-logo.svg",
    "url": "businesses/rehman-electronics.html",
    "filterGroup": "home",
    "accentColor": "#1565D8",
    "name": "Rehman Electronics",
    "category": "Electronics",
    "shortDesc": "Solar hybrid inverters, smart LED TVs, energy-efficient home appliances, and genuine warranty support.",
    "location": "Thermal Colony Road, near Chowk Sarwar Shaheed Link, Muzaffargarh",
    "hours": "Mon – Sat · 9:30 AM – 9:30 PM",
    "specialty": "Solar Hybrid Inverters & Inverter Air Conditioners",
    "about": [
      "Rehman Electronics helps households and offices across Muzaffargarh choose dependable appliances built for high summer temperatures and voltage stability.",
      "From hybrid solar inverters and lithium backup systems to smart televisions and refrigerators, customers receive clear specification guidance and official brand warranty documentation."
    ],
    "coverImage": "assets/images/rehman-electronics-cover.jpg",
    "coverAlt": "Bright electronics showroom displaying smart LED TVs, laptops, and solar inverters",
    "gallery": [
      {
        "src": "assets/images/rehman-electronics-cover.jpg",
        "alt": "Modern electronics retail floor with televisions and solar units",
        "caption": "Smart Display & Home Appliance Showroom"
      },
      {
        "src": "assets/images/rehman-electronics-work.jpg",
        "alt": "Solar hybrid inverter and home audio setup on display",
        "caption": "Hybrid Solar Inverter & Audio Solutions"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Rehman%20Electronics%2C%20I%20would%20like%20to%20ask%20for%20solar%20inverter%20details.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Engr. Salman Qureshi",
        "text": "They calculated our exact home load before suggesting a 5kW hybrid inverter—no unnecessary upselling."
      },
      {
        "author": "Nadeem Akram",
        "text": "Received sealed company warranty cards and prompt home delivery the very same afternoon."
      },
      {
        "author": "Faisal Abbas",
        "text": "Knowledgeable staff who explain energy star ratings and inverter power consumption clearly."
      }
    ]
  },
  {
    "id": "the-smart-academy",
    "slug": "the-smart-academy",
    "logo": "assets/icons/the-smart-academy-logo.svg",
    "url": "businesses/the-smart-academy.html",
    "filterGroup": "services",
    "accentColor": "#0B8F8A",
    "name": "The Smart Academy",
    "category": "Education",
    "shortDesc": "Concept-focused Matric, FSc, and foundational digital skills coaching with small-batch mentorship.",
    "location": "College Road, opposite District Public School, Muzaffargarh",
    "hours": "Mon – Sat · 2:00 PM – 8:30 PM",
    "specialty": "Science Board Preparation & Practical IT Literacy",
    "about": [
      "The Smart Academy provides structured afternoon and evening coaching on College Road, emphasizing conceptual understanding over rote memorization for Matric and Intermediate students.",
      "Alongside science and mathematics test series, the academy hosts weekend workshops in spoken English, presentation confidence, and foundational computer literacy."
    ],
    "coverImage": "assets/images/the-smart-academy-cover.jpg",
    "coverAlt": "Sunlit modern classroom with clean oak desks, textbooks, and glass whiteboard",
    "gallery": [
      {
        "src": "assets/images/the-smart-academy-cover.jpg",
        "alt": "Interactive small-batch classroom lecture session",
        "caption": "Small-Batch Concept Coaching Classroom"
      },
      {
        "src": "assets/images/the-smart-academy-work.jpg",
        "alt": "Quiet study library desk with science and computer science books",
        "caption": "Guided Reference Library & Weekly Test Prep"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20The%20Smart%20Academy%2C%20I%20would%20like%20information%20about%20admissions%20and%20timings.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Prof. Tariq Mahmood (Parent)",
        "text": "Weekly progress reports kept us informed, and my son gained real confidence in Physics numericals."
      },
      {
        "author": "Amna Rasheed",
        "text": "Small class size meant every student could ask questions without hesitation."
      },
      {
        "author": "Usama Javed",
        "text": "The weekend computer basics module helped me build strong habits before starting college."
      }
    ]
  },
  {
    "id": "al-madina-furniture",
    "slug": "al-madina-furniture",
    "logo": "assets/icons/al-madina-furniture-logo.svg",
    "url": "businesses/al-madina-furniture.html",
    "filterGroup": "home",
    "accentColor": "#C4501B",
    "name": "Al-Madina Furniture",
    "category": "Furniture",
    "shortDesc": "Handcrafted solid sheesham wood bedroom sets, carved dining tables, and custom living room sofas.",
    "location": "Dera Ghazi Khan Road, near Bypass Chowk, Muzaffargarh",
    "hours": "Mon – Sun · 10:00 AM – 9:00 PM",
    "specialty": "Seasoned Sheesham Wood Bridal & Living Furniture",
    "about": [
      "Al-Madina Furniture blends traditional South Punjab woodworking craft with clean modern proportions using seasoned solid sheesham and walnut timber.",
      "Customers can inspect raw timber joinery before polishing and customize upholstery fabrics, stain finishes, and dimensions to fit contemporary homes across Muzaffargarh."
    ],
    "coverImage": "assets/images/al-madina-furniture-cover.jpg",
    "coverAlt": "Handcrafted solid sheesham wood sofa set and coffee table in a sunlit living room",
    "gallery": [
      {
        "src": "assets/images/al-madina-furniture-cover.jpg",
        "alt": "Carved wooden sofa set with linen cushions",
        "caption": "Hand-Carved Solid Sheesham Living Room Set"
      },
      {
        "src": "assets/images/al-madina-furniture-work.jpg",
        "alt": "Polished walnut dining table with upholstered chairs in showroom",
        "caption": "Custom Six-Seater Dining Table & Joinery Craft"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Al-Madina%20Furniture%2C%20I%20would%20like%20to%20inquire%20about%20custom%20furniture%20sets.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Chaudhry Aslam",
        "text": "We inspected the seasoned sheesham frame in the workshop before polish—solid weight and smooth finishing."
      },
      {
        "author": "Sadia Nawaz",
        "text": "Matched our dining chairs with neutral linen upholstery and delivered safely without a single scratch."
      },
      {
        "author": "Imran Haider",
        "text": "Honest timeline estimates for custom bridal bedroom orders."
      }
    ]
  },
  {
    "id": "mz-photography",
    "slug": "mz-photography",
    "logo": "assets/icons/mz-photography-logo.svg",
    "url": "businesses/mz-photography.html",
    "filterGroup": "services",
    "accentColor": "#5B3DE0",
    "name": "MZ Photography Studio",
    "category": "Photography",
    "shortDesc": "Wedding storytelling, studio portraits, event films, and commercial product photography.",
    "location": "Sargodha Mor, Canal View Plaza, Muzaffargarh",
    "hours": "Mon – Sun · 11:00 AM – 9:00 PM",
    "specialty": "Editorial Wedding Coverage & Fine-Art Prints",
    "about": [
      "MZ Photography Studio pairs natural editorial storytelling with calibrated studio lighting at Canal View Plaza, capturing family milestones, portraits, and local brand visuals.",
      "Every wedding and commercial assignment includes careful color grading, archival hardcover album printing, and timely digital gallery delivery."
    ],
    "coverImage": "assets/images/mz-photography-cover.jpg",
    "coverAlt": "Photography studio setup with softbox lighting, DSLR on tripod, and framed portraits",
    "gallery": [
      {
        "src": "assets/images/mz-photography-cover.jpg",
        "alt": "Indoor portrait studio with neutral canvas backdrop and softbox",
        "caption": "Calibrated Indoor Portrait & Product Studio"
      },
      {
        "src": "assets/images/mz-photography-work.jpg",
        "alt": "Mirrorless cameras, prime lenses, and printed wedding album spread",
        "caption": "Full-Frame Optics & Hardcover Wedding Albums"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20MZ%20Photography%20Studio%2C%20I%20would%20like%20to%20ask%20about%20event%20packages.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Waqas Ahmad",
        "text": "Calm and respectful crew during our family wedding events—the candid portraits felt genuine and timeless."
      },
      {
        "author": "Dr. Maria Khalid",
        "text": "Clean studio portrait session with fast turnaround for our clinic website team profiles."
      },
      {
        "author": "Saad Humayun",
        "text": "The printed matte album quality exceeded expectations—colors matched the digital proofs closely."
      }
    ]
  },
  {
    "id": "usman-auto-workshop",
    "slug": "usman-auto-workshop",
    "logo": "assets/icons/usman-auto-workshop-logo.svg",
    "url": "businesses/usman-auto-workshop.html",
    "filterGroup": "services",
    "accentColor": "#0E6B47",
    "name": "Usman Auto Workshop",
    "category": "Automotive",
    "shortDesc": "Computerized EFI diagnostics, routine oil & brake servicing, AC repair, and suspension care.",
    "location": "Khanpur Adda, near Shell Fuel Station, Muzaffargarh",
    "hours": "Sat – Thu · 8:30 AM – 8:00 PM",
    "specialty": "OBD-II Computer Diagnostics & Car AC Maintenance",
    "about": [
      "Usman Auto Workshop combines experienced mechanical hands with modern OBD-II diagnostic scanners so vehicle owners get accurate fault readings before any part is replaced.",
      "From scheduled synthetic oil changes and brake pad inspections to highway AC performance checks, the workshop prioritizes transparent estimates and clean bay organization."
    ],
    "coverImage": "assets/images/usman-auto-workshop-cover.jpg",
    "coverAlt": "Clean organized automotive service bay with car lift and mechanic inspecting engine",
    "gallery": [
      {
        "src": "assets/images/usman-auto-workshop-cover.jpg",
        "alt": "Modern hydraulic lift and tidy tool storage at Usman Auto Workshop",
        "caption": "Organized Inspection Bay & Hydraulic Lift"
      },
      {
        "src": "assets/images/usman-auto-workshop-work.jpg",
        "alt": "OBD diagnostic scanner tablet and precision wrench set on service bench",
        "caption": "Electronic Diagnostics & Precision Oil Service"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Usman%20Auto%20Workshop%2C%20I%20would%20like%20to%20book%20a%20car%20inspection.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Mian Jahangir",
        "text": "Found a minor sensor fault via computer scan in 15 minutes instead of guessing—saved me unnecessary expenses."
      },
      {
        "author": "Rizwan Haq",
        "text": "Very clean workshop floor and they always return replaced old parts for transparency."
      },
      {
        "author": "Kashif Mehmood",
        "text": "Got car AC servicing done before peak June heat—cooling improved noticeably."
      }
    ]
  },
  {
    "id": "fresh-mart",
    "slug": "fresh-mart",
    "logo": "assets/icons/fresh-mart-logo.svg",
    "url": "businesses/fresh-mart.html",
    "filterGroup": "food",
    "accentColor": "#43A81F",
    "name": "Fresh Mart",
    "category": "Grocery",
    "shortDesc": "Farm-fresh Muzaffargarh seasonal fruits, crisp vegetables, dairy, and organized household pantry staples.",
    "location": "Shaheed Chowk, Multan Road, Muzaffargarh",
    "hours": "Daily · 8:00 AM – 11:00 PM",
    "specialty": "Seasonal Orchard Mangoes & Daily Kitchen Essentials",
    "about": [
      "Fresh Mart brings orchard-fresh seasonal produce—including Muzaffargarh’s famous summer Chaunsa and Anwar Ratol mangoes—together with clean, clearly priced household groceries.",
      "Wide aisles, daily restocked vegetable crates, and whole-grain spice selections make daily and monthly grocery runs calm and dependable for local households."
    ],
    "coverImage": "assets/images/fresh-mart-cover.jpg",
    "coverAlt": "Clean grocery aisle stocked with Pakistani mangoes, green vegetables, and neatly shelved pantry goods",
    "gallery": [
      {
        "src": "assets/images/fresh-mart-cover.jpg",
        "alt": "Fresh produce wooden crates with Chaunsa mangoes and stocked aisles",
        "caption": "Orchard-Fresh Seasonal Produce & Pantry Aisles"
      },
      {
        "src": "assets/images/fresh-mart-work.jpg",
        "alt": "Woven baskets of mangoes, tomatoes, chilies, whole grains, and spices",
        "caption": "Daily Restocked Vegetables, Grains & Whole Spices"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Fresh%20Mart%2C%20I%20would%20like%20to%20inquire%20about%20today%27s%20produce%20availability.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Rubina Kausar",
        "text": "Vegetables are crisp every morning and price tags on every shelf make budgeting effortless."
      },
      {
        "author": "Tariq Aziz",
        "text": "Their seasonal Chaunsa mangoes in June and July are hand-sorted and always sweet."
      },
      {
        "author": "Shoaib Akhtar",
        "text": "Fast billing counter and neat aisles—much easier than navigating crowded lanes for monthly groceries."
      }
    ]
  }
];

export function getBusinessById(id) {
  return BUSINESSES.find((b) => b.id === id || b.slug === id);
}
