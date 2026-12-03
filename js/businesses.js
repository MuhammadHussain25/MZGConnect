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
    "logo": "assets/icons/al-khair-shawarma-logo.jpg",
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
    "id": "flavor-bazzar",
    "slug": "flavor-bazzar",
    "logo": "assets/icons/flavor-bazzar-logo.png",
    "url": "businesses/flavor-bazzar.html",
    "filterGroup": "food",
    "accentColor": "#B0121A",
    "name": "Flavor Bazzar",
    "category": "Fast Food",
    "shortDesc": "Pizza, zinger and beef burgers, paratha rolls, pasta, broast and family platters served late at Mall of Muzaffargarh.",
    "location": "Mall of Muzaffargarh, opposite Total Pump, Alipur Road, Muzaffargarh",
    "hours": "Daily · 12:00 PM – 2:00 AM",
    "specialty": "Chicago-Style Pizza, Zinger Burgers & Paratha Rolls",
    "about": [
      "Flavor Bazzar is the late-night fast-food stop at Mall of Muzaffargarh on Alipur Road, serving students, friends and families until 2:00 AM.",
      "The menu spans Chicago-style and stuffed-crust pizza, zinger and beef burgers, paratha rolls, pasta, broast and sizzling platters, with single combos, double deals and family feasts. Orders are placed in one WhatsApp message for pickup, with free delivery on Rs. 1,000+ within 3 km."
    ],
    "coverImage": "assets/images/flavor-bazzar-cover.jpg",
    "coverAlt": "Crispy zinger burger and chicken tikka pizza on a rustic wooden table",
    "gallery": [
      {
        "src": "assets/images/flavor-bazzar-cover.jpg",
        "alt": "Zinger burger with melted cheese beside a chicken tikka pizza",
        "caption": "Signature Zinger Burger & Chicken Tikka Pizza"
      },
      {
        "src": "assets/images/flavor-bazzar-pizza.jpg",
        "alt": "Overhead view of a chicken tikka pizza with peppers and onions",
        "caption": "Chicken Tikka Pizza, Baked Fresh to Order"
      },
      {
        "src": "assets/images/flavor-bazzar-broast.jpg",
        "alt": "Crispy broast chicken pieces with fries, bun and dip sauce",
        "caption": "Crispy Broast Basket with Fries & Dip"
      },
      {
        "src": "assets/images/flavor-bazzar-rolls.jpg",
        "alt": "Paratha rolls stuffed with grilled chicken and salad on a plate",
        "caption": "Paratha Rolls & Arabic Grill Wraps"
      }
    ],
    "whatsapp": "https://wa.me/923260861111?text=Assalam-o-Alaikum%20Flavor%20Bazzar%2C%20I%20would%20like%20to%20place%20an%20order.",
    "phoneDisplay": "+92 326-0861111",
    "reviews": [
      {
        "author": "Haris Nadeem",
        "text": "The zinger burger was properly crispy and the tikka pizza arrived hot even on a late-night delivery."
      },
      {
        "author": "Momina Iftikhar",
        "text": "Ordered the family feast for a small get-together—rolls, broast and fries all came packed neatly with dips."
      },
      {
        "author": "Zohaib Anwar",
        "text": "Open till 2 AM, which is a lifesaver after university. Placing the order on WhatsApp took a minute."
      }
    ]
  },
  {
    "id": "almani-vegetable-shop",
    "slug": "almani-vegetable-shop",
    "logo": "assets/icons/almani-vegetable-shop-logo.svg",
    "url": "businesses/almani-vegetable-shop.html",
    "filterGroup": "food",
    "accentColor": "#43A81F",
    "name": "Almani Vegetable Shop",
    "category": "Grocery",
    "shortDesc": "Farm-fresh seasonal vegetables, crisp greens, ripe fruit and daily kitchen essentials restocked every morning.",
    "location": "Shaheed Chowk, Multan Road, Muzaffargarh",
    "hours": "Daily · 8:00 AM – 11:00 PM",
    "specialty": "Seasonal Vegetables & Daily Kitchen Essentials",
    "about": [
      "Almani Vegetable Shop brings orchard-fresh seasonal produce—including Muzaffargarh’s famous summer Chaunsa and Anwar Ratol mangoes—together with clean, clearly priced household groceries.",
      "Wide aisles, daily restocked vegetable crates, and whole-grain spice selections make daily and monthly grocery runs calm and dependable for local households."
    ],
    "coverImage": "assets/images/almani-vegetable-shop-cover.jpg",
    "coverAlt": "Clean grocery aisle stocked with Pakistani mangoes, green vegetables, and neatly shelved pantry goods",
    "gallery": [
      {
        "src": "assets/images/almani-vegetable-shop-cover.jpg",
        "alt": "Fresh produce wooden crates with Chaunsa mangoes and stocked aisles",
        "caption": "Orchard-Fresh Seasonal Produce & Pantry Aisles"
      },
      {
        "src": "assets/images/almani-vegetable-shop-work.jpg",
        "alt": "Woven baskets of mangoes, tomatoes, chilies, whole grains, and spices",
        "caption": "Daily Restocked Vegetables, Grains & Whole Spices"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Almani%20Vegetable%20Shop%2C%20I%20would%20like%20to%20inquire%20about%20today%27s%20produce%20availability.",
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
  },
  {
    "id": "butt-brothers-electric-store",
    "slug": "butt-brothers-electric-store",
    "logo": "assets/icons/but-brothers-logo.jpg",
    "url": "businesses/butt-brothers-electric-store.html",
    "filterGroup": "home",
    "accentColor": "#0F5E54",
    "name": "Butt Brothers Electric Store",
    "category": "Electrical Supplies",
    "shortDesc": "Electric cables, switch boards, pipes, wiring accessories and general electrical supplies for homes and workshops.",
    "location": "Old Dhandra No. 2, Muzaffargarh",
    "hours": "Mon – Sat · 9:00 AM – 9:00 PM",
    "specialty": "GM Cables, Pipes & OPAL Switch Gear",
    "about": [
      "Butt Brothers Electric Store keeps Muzaffargarh homes, shops and workshops supplied with cables, conduits, switch boards and everyday electrical fittings.",
      "The counter stocks trusted brands such as GM Cables & Pipes and OPAL switches in a wide range of sizes, with practical guidance on load requirements, wiring gauges and fittings for new construction or repair work."
    ],
    "coverImage": "assets/images/but-brothers-cover.jpg",
    "coverAlt": "Butt Brothers Electric Store shopfront with GM Cables & Pipes signage",
    "gallery": [
      {
        "src": "assets/images/but-brothers-cover.jpg",
        "alt": "Storefront of Butt Brothers Electric Store displaying GM Cables and Pipes boards",
        "caption": "GM Cables, Pipes & Opal Switches on Display"
      },
      {
        "src": "assets/images/but-brothers-work.jpg",
        "alt": "Butt Brothers Electric Store front with green Pakistan Cables awning on Old Dhandra Road",
        "caption": "Butt Brothers Electric Store Front, Old Dhandra No. 2"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Butt%20Brothers%20Electric%20Store%2C%20I%20would%20like%20to%20inquire%20about%20cables%20and%20switches.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Asif Mehmood",
        "text": "Found the exact cable gauge and breakers for our new wiring in one trip. Clear pricing and genuine brands."
      },
      {
        "author": "Rashid Ali",
        "text": "Staff explained the difference between the switch ranges and helped pick the right boards for our shop."
      },
      {
        "author": "Naveed Anjum",
        "text": "Reliable stock of GM pipes and fittings—much easier than hunting across the bazaar."
      }
    ]
  },
  {
    "id": "safdar-hardware-store",
    "slug": "safdar-hardware-store",
    "logo": "",
    "url": "businesses/safdar-hardware-store.html",
    "filterGroup": "home",
    "accentColor": "#C22A1B",
    "name": "Safdar Hardware Store",
    "category": "Hardware & Paints",
    "shortDesc": "Household hardware, crockery, plastic ware, cleaning supplies and Berger paints for home and shop projects.",
    "location": "Jhang Road, Muzaffargarh",
    "hours": "Daily · 8:00 AM – 9:00 PM",
    "specialty": "Berger Paints & Household Hardware",
    "about": [
      "Safdar Hardware Store is a neighbourhood general store stacked with the everyday hardware families reach for—buckets, brooms, ropes, plastic ware, crockery and cleaning supplies.",
      "Inside, neatly shelved Berger paint cans cover interior and exterior finishes, while the counter team helps match shades, quantities and the right tools for small repairs and full renovation jobs."
    ],
    "coverImage": "assets/images/safdar-hardware-cover.jpg",
    "coverAlt": "Safdar Hardware Store shop front stocked with buckets, brooms and household goods",
    "gallery": [
      {
        "src": "assets/images/safdar-hardware-cover.jpg",
        "alt": "Safdar Hardware Store entrance with hanging brooms, buckets and plastic ware",
        "caption": "Household Hardware, Crockery & Cleaning Supplies"
      },
      {
        "src": "assets/images/safdar-hardware-work.jpg",
        "alt": "Shelves stacked with Berger paint cans in a range of colours and sizes",
        "caption": "Berger Paints & Surface Coating Shelf"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Safdar%20Hardware%20Store%2C%20I%20would%20like%20to%20ask%20about%20paint%20and%20hardware%20availability.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Shahid Iqbal",
        "text": "Picked up paint, brushes and buckets in one stop. The shade matching advice saved us a second trip."
      },
      {
        "author": "Ayesha Noor",
        "text": "Good range of kitchen plastic ware and cleaning items at fair prices."
      },
      {
        "author": "Mudassar Hayat",
        "text": "Store stays well stocked even in the evening and the owner knows exactly where everything is."
      }
    ]
  },
  {
    "id": "jameel-electronics-store",
    "slug": "jameel-electronics-store",
    "logo": "",
    "url": "businesses/jameel-electronics-store.html",
    "filterGroup": "home",
    "accentColor": "#1565D8",
    "name": "Jameel Electronics Store",
    "category": "Electronics",
    "shortDesc": "Home appliances, electric fans, water pumps, cables, solar panels and daily-use electrical goods on Railway Road.",
    "location": "Railway Road, Muzaffargarh",
    "hours": "Mon – Sat · 9:30 AM – 9:00 PM",
    "specialty": "Electric Fans, Water Pumps & Solar Panels",
    "about": [
      "Jameel Electronics Store on Railway Road carries the electrical goods Muzaffargarh households rely on: ceiling and pedestal fans, water pumps, energy savers, cables and small home appliances.",
      "Shelves stay packed with switches, sockets, plugs and accessories, while the shop also displays solar panels and backup kits for families looking to manage load-shedding through the summer."
    ],
    "coverImage": "assets/images/jameel-electronics-cover.jpg",
    "coverAlt": "Jameel Electronics storefront on Railway Road with solar panel and fan signage",
    "gallery": [
      {
        "src": "assets/images/jameel-electronics-cover.jpg",
        "alt": "Jameel Electronics shopfront with a large solar panel and appliance signboard",
        "caption": "Railway Road Storefront & Solar Display"
      },
      {
        "src": "assets/images/jameel-electronics-work.jpg",
        "alt": "Interior shelves of Jameel Electronics filled with switches, cables and electrical accessories",
        "caption": "Switches, Cables & Electrical Accessories In-Store"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Jameel%20Electronics%20Store%2C%20I%20would%20like%20to%20ask%20about%20fans%2C%20pumps%20and%20solar%20panels.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Imran Shah",
        "text": "Bought a ceiling fan and water pump here—both sealed pieces, and the shop helped arrange delivery the same day."
      },
      {
        "author": "Kashif Raza",
        "text": "Handy for small electrical parts. They found the exact socket type I needed for an old wiring point."
      },
      {
        "author": "Bilal Ahmad",
        "text": "Good advice on a small solar backup kit for home lighting during load-shedding."
      }
    ]
  },
  {
    "id": "friends-photostate",
    "slug": "friends-photostate",
    "logo": "",
    "url": "businesses/friends-photostate.html",
    "filterGroup": "services",
    "accentColor": "#1E7F4F",
    "name": "Friends Photostate",
    "category": "Printing & Photocopy",
    "shortDesc": "Photocopying, printing, composing, lamination, ID cards and bill-payment services at a quick neighbourhood centre.",
    "location": "Main Bazar, Muzaffargarh",
    "hours": "Mon – Sat · 9:00 AM – 9:30 PM",
    "specialty": "Photocopy, Composing & Lamination",
    "about": [
      "Friends Photostate is a long-standing photostat and composing centre where students, shopkeepers and families get documents copied, printed and prepared in minutes.",
      "The counter handles composing, lamination, ID-card work and utility bill payments, keeping queues short and turnaround quick for everyday paperwork in Muzaffargarh."
    ],
    "coverImage": "assets/images/friends-photostate-cover.jpg",
    "coverAlt": "Friends Photostate shop front with green and blue signboards",
    "gallery": [
      {
        "src": "assets/images/friends-photostate-cover.jpg",
        "alt": "Friends Photostat and Composing Centre entrance with bilingual signboards",
        "caption": "Photostat & Composing Centre Shopfront"
      },
      {
        "src": "assets/images/friends-photostate-work.jpg",
        "alt": "Interior counter and shelving at Friends Photostate printing centre",
        "caption": "Printing, Composing & Counter Workstation"
      }
    ],
    "whatsapp": "https://wa.me/923XXXXXXXXX?text=Assalam-o-Alaikum%20Friends%20Photostate%2C%20I%20would%20like%20to%20ask%20about%20printing%20and%20photocopy%20services.",
    "phoneDisplay": "+92 3XX-XXXXXXX",
    "reviews": [
      {
        "author": "Usman Tariq",
        "text": "Got a stack of admissions documents copied and laminated in under ten minutes."
      },
      {
        "author": "Sadia Riaz",
        "text": "They fixed the alignment on my ID-card print without extra charges—quick and polite service."
      },
      {
        "author": "Adeel Hussain",
        "text": "Convenient for bill payment and composing at the same counter, which saves a lot of running around."
      }
    ]
  }
];

export function getBusinessById(id) {
  return BUSINESSES.find((b) => b.id === id || b.slug === id);
}
