// =====================================================================
// SPONSORED / DISPLAY ADS FILE (Har Area aur Har Category ke 4 Slots)
// =====================================================================
// USE KAISE KARNA HAI:
// 1. Apni photo ko 'images' folder mein daalein (jaise photo1.jpg).
// 2. Jis area aur category mein ad lagana hai, wahan image: "" ke andar
//    bas "images/photo1.jpg" likh dein aur Ctrl + S daba dein.
// 3. Jahan image: "" khali hoga, wahan koi ad ya khali dabba nahi aayega.
// =====================================================================

const sponsoredAds = [

  // ==================== DEFENCE ====================+-+
  // --- Defence -> All ---
  { area: "Defence", category: "All", image: "images/Apartment of Defence Display/Estate Plus.JPG" },
  { area: "Defence", category: "All", image: "images/Apartment of Defence Display/Hayat Enterprises.JPG" },
  { area: "Defence", category: "All", image: "images/Apartment of Defence Display/Nasim Enterprises.JPG" },
  { area: "Defence", category: "All", image: "images/Apartment of Defence Display/Usman Real Estate.JPG" },
  // --- Defence -> Bungalow ---
  { area: "Defence", category: "Bungalow", image: "images/Banglows Of Defence Display/A.Kaleem Associates.JPG" },
  { area: "Defence", category: "Bungalow", image: "images/Banglows Of Defence Display/Darwesh Enterprises.JPG" },
  { area: "Defence", category: "Bungalow", image: "images/Banglows Of Defence Display/Equity Estate.JPG" },
  { area: "Defence", category: "Bungalow", image: "images/Banglows Of Defence Display/Evergreen Associates.JPG" },
  // --- Defence -> Plot ---
  { area: "Defence", category: "Plot", image: "images/Banglows Of Defence Display/Gul Property.JPG" },
  { area: "Defence", category: "Plot", image: "images/Banglows Of Defence Display/Hamdard Estate.JPG" },
  { area: "Defence", category: "Plot", image: "images/Banglows Of Defence Display/Hunza Estate.JPG" },
  { area: "Defence", category: "Plot", image: "images/Banglows Of Defence Display/Jhangir Estate.JPG" },
  // --- Defence -> Apartment ---
  { area: "Defence", category: "Apartment", image: "images/Apartment of Defence Display/AK Associates.JPG" },
  { area: "Defence", category: "Apartment", image: "images/Apartment of Defence Display/Ar Rehman Associates.JPG" },
  { area: "Defence", category: "Apartment", image: "images/Apartment of Defence Display/Askari Property Networks.JPG" },
  { area: "Defence", category: "Apartment", image: "images/Apartment of Defence Display/Aslam Brothers.JPG" },
  // --- Defence -> Office ---
  { area: "Defence", category: "Office", image: "images/Mezzanine of Defence Display/Land Chaser.JPG" },
  { area: "Defence", category: "Office", image: "images/Mezzanine of Defence Display/Real Property Time.JPG" },
  { area: "Defence", category: "Office", image: "images/Mezzanine of Defence Display/Saeed Brothers.JPG" },
  { area: "Defence", category: "Office", image: "images/Mezzanine of Defence Display/Sial Real Estate.JPG" },
  // --- Defence -> Shop ---
  { area: "Defence", category: "Shop", image: "images/Shops Of Defence Display/Al-Amnah Estate.JPG" },
  { area: "Defence", category: "Shop", image: "images/Shops Of Defence Display/Bukhari Properties.JPG" },
  { area: "Defence", category: "Shop", image: "images/Shops Of Defence Display/Geo Real Estate.JPG" },
  { area: "Defence", category: "Shop", image: "images/Shops Of Defence Display/Home key Real Estate.JPG" },
  // --- Defence -> Mezzanine ---
  { area: "Defence", category: "Mezzanine", image: "images/Shops Of Defence Display/Huzefa Properties.JPG" },
  { area: "Defence", category: "Mezzanine", image: "images/Shops Of Defence Display/Naveena Steel.JPG" },
  { area: "Defence", category: "Mezzanine", image: "images/Shops Of Defence Display/Prime Properties.JPG" },
  { area: "Defence", category: "Mezzanine", image: "images/Shops Of Defence Display/ZM Properties.JPG" },
  // --- Defence -> Requirement ---
  { area: "Defence", category: "Requirement", image: "images/Mezzanine of Defence Display/Al Zehara Associates.JPG" },
  { area: "Defence", category: "Requirement", image: "images/Mezzanine of Defence Display/Dream Land Associates.JPG" },
  { area: "Defence", category: "Requirement", image: "images/Mezzanine of Defence Display/Estate Centre.JPG" },
  { area: "Defence", category: "Requirement", image: "images/Mezzanine of Defence Display/Home Space Real Estate.JPG" },

  // ==================== CLIFTON ====================
  // --- Clifton -> All ---
  { area: "Clifton", category: "All", image: "images/Apartment Of Clifton/Lasani Estate.JPG" },
  { area: "Clifton", category: "All", image: "images/Apartment Of Clifton/NK Associates.JPG" },
  { area: "Clifton", category: "All", image: "images/Apartment Of Clifton/Shafi & Sons.JPG" },
  { area: "Clifton", category: "All", image: "images/Apartment Of Clifton/Vohra Estate.JPG" },
  // --- Clifton -> Bungalow ---
  { area: "Clifton", category: "Bungalow", image: "images/Plots of Clifton Display/Real Estate Gallery.JPG" },
  { area: "Clifton", category: "Bungalow", image: "images/Plots of Clifton Display/The Investor Zone.JPG" },
  { area: "Clifton", category: "Bungalow", image: "images/Plots of Clifton Display/Trust Mark Real Estate.JPG" },
  { area: "Clifton", category: "Bungalow", image: "images/Plots of Clifton Display/Zahid Brothers.JPG" },
  // --- Clifton -> Plot ---
  { area: "Clifton", category: "Plot", image: "images/Plots of Clifton Display/Ahmed Enterprises.JPG" },
  { area: "Clifton", category: "Plot", image: "images/Plots of Clifton Display/MI Associates.JPG" },
  { area: "Clifton", category: "Plot", image: "images/Plots of Clifton Display/Onyx Real Estate.JPG" },
  { area: "Clifton", category: "Plot", image: "images/Plots of Clifton Display/Property Planet.JPG" },
  
  // --- Clifton -> Apartment ---
  { area: "Clifton", category: "Apartment", image: "images/Apartment Of Clifton/Al-Siddiq Real Estate.JPG" },
  { area: "Clifton", category: "Apartment", image: "images/Apartment Of Clifton/Asif Associates.JPG" },
  { area: "Clifton", category: "Apartment", image: "images/Apartment Of Clifton/Estate Exchange.JPG" },
  { area: "Clifton", category: "Apartment", image: "images/Apartment Of Clifton/jagir Real Estate.JPG" },
  // --- Clifton -> Office ---
  { area: "Clifton", category: "Office", image: "" },
  { area: "Clifton", category: "Office", image: "" },
  { area: "Clifton", category: "Office", image: "" },
  { area: "Clifton", category: "Office", image: "" },
  // --- Clifton -> Shop ---
  { area: "Clifton", category: "Shop", image: "" },
  { area: "Clifton", category: "Shop", image: "" },
  { area: "Clifton", category: "Shop", image: "" },
  { area: "Clifton", category: "Shop", image: "" },
  // --- Clifton -> Mezzanine ---
  { area: "Clifton", category: "Mezzanine", image: "" },
  { area: "Clifton", category: "Mezzanine", image: "" },
  { area: "Clifton", category: "Mezzanine", image: "" },
  { area: "Clifton", category: "Mezzanine", image: "" },
  // --- Clifton -> Requirement ---
  { area: "Clifton", category: "Requirement", image: "" },
  { area: "Clifton", category: "Requirement", image: "" },
  { area: "Clifton", category: "Requirement", image: "" },
  { area: "Clifton", category: "Requirement", image: "" },

  // ==================== DHA CITY ====================
  // --- DHA City -> All ---
  { area: "DHA City", category: "All", image: "" },
  { area: "DHA City", category: "All", image: "" },
  { area: "DHA City", category: "All", image: "" },
  { area: "DHA City", category: "All", image: "" },
  // --- DHA City -> Bungalow ---
  { area: "DHA City", category: "Bungalow", image: "" },
  { area: "DHA City", category: "Bungalow", image: "" },
  { area: "DHA City", category: "Bungalow", image: "" },
  { area: "DHA City", category: "Bungalow", image: "" },
  // --- DHA City -> Plot ---
  { area: "DHA City", category: "Plot", image: "" },
  { area: "DHA City", category: "Plot", image: "" },
  { area: "DHA City", category: "Plot", image: "" },
  { area: "DHA City", category: "Plot", image: "" },
  // --- DHA City -> Apartment ---
  { area: "DHA City", category: "Apartment", image: "" },
  { area: "DHA City", category: "Apartment", image: "" },
  { area: "DHA City", category: "Apartment", image: "" },
  { area: "DHA City", category: "Apartment", image: "" },
  // --- DHA City -> Office ---
  { area: "DHA City", category: "Office", image: "" },
  { area: "DHA City", category: "Office", image: "" },
  { area: "DHA City", category: "Office", image: "" },
  { area: "DHA City", category: "Office", image: "" },
  // --- DHA City -> Shop ---
  { area: "DHA City", category: "Shop", image: "" },
  { area: "DHA City", category: "Shop", image: "" },
  { area: "DHA City", category: "Shop", image: "" },
  { area: "DHA City", category: "Shop", image: "" },
  // --- DHA City -> Mezzanine ---
  { area: "DHA City", category: "Mezzanine", image: "" },
  { area: "DHA City", category: "Mezzanine", image: "" },
  { area: "DHA City", category: "Mezzanine", image: "" },
  { area: "DHA City", category: "Mezzanine", image: "" },
  // --- DHA City -> Requirement ---
  { area: "DHA City", category: "Requirement", image: "" },
  { area: "DHA City", category: "Requirement", image: "" },
  { area: "DHA City", category: "Requirement", image: "" },
  { area: "DHA City", category: "Requirement", image: "" },

  // ==================== BAHRIA TOWN ====================
  // --- Bahria Town -> All ---
  { area: "Bahria Town", category: "All", image: "" },
  { area: "Bahria Town", category: "All", image: "" },
  { area: "Bahria Town", category: "All", image: "" },
  { area: "Bahria Town", category: "All", image: "" },
  // --- Bahria Town -> Bungalow ---
  { area: "Bahria Town", category: "Bungalow", image: "" },
  { area: "Bahria Town", category: "Bungalow", image: "" },
  { area: "Bahria Town", category: "Bungalow", image: "" },
  { area: "Bahria Town", category: "Bungalow", image: "" },
  // --- Bahria Town -> Plot ---
  { area: "Bahria Town", category: "Plot", image: "" },
  { area: "Bahria Town", category: "Plot", image: "" },
  { area: "Bahria Town", category: "Plot", image: "" },
  { area: "Bahria Town", category: "Plot", image: "" },
  // --- Bahria Town -> Apartment ---
  { area: "Bahria Town", category: "Apartment", image: "" },
  { area: "Bahria Town", category: "Apartment", image: "" },
  { area: "Bahria Town", category: "Apartment", image: "" },
  { area: "Bahria Town", category: "Apartment", image: "" },
  // --- Bahria Town -> Office ---
  { area: "Bahria Town", category: "Office", image: "" },
  { area: "Bahria Town", category: "Office", image: "" },
  { area: "Bahria Town", category: "Office", image: "" },
  { area: "Bahria Town", category: "Office", image: "" },
  // --- Bahria Town -> Shop ---
  { area: "Bahria Town", category: "Shop", image: "" },
  { area: "Bahria Town", category: "Shop", image: "" },
  { area: "Bahria Town", category: "Shop", image: "" },
  { area: "Bahria Town", category: "Shop", image: "" },
  // --- Bahria Town -> Mezzanine ---
  { area: "Bahria Town", category: "Mezzanine", image: "" },
  { area: "Bahria Town", category: "Mezzanine", image: "" },
  { area: "Bahria Town", category: "Mezzanine", image: "" },
  { area: "Bahria Town", category: "Mezzanine", image: "" },
  // --- Bahria Town -> Requirement ---
  { area: "Bahria Town", category: "Requirement", image: "" },
  { area: "Bahria Town", category: "Requirement", image: "" },
  { area: "Bahria Town", category: "Requirement", image: "" },
  { area: "Bahria Town", category: "Requirement", image: "" },

  // ==================== PECHS ====================
  // --- PECHS -> All ---
  { area: "PECHS", category: "All", image: "" },
  { area: "PECHS", category: "All", image: "" },
  { area: "PECHS", category: "All", image: "" },
  { area: "PECHS", category: "All", image: "" },
  // --- PECHS -> Bungalow ---
  { area: "PECHS", category: "Bungalow", image: "" },
  { area: "PECHS", category: "Bungalow", image: "" },
  { area: "PECHS", category: "Bungalow", image: "" },
  { area: "PECHS", category: "Bungalow", image: "" },
  // --- PECHS -> Plot ---
  { area: "PECHS", category: "Plot", image: "" },
  { area: "PECHS", category: "Plot", image: "" },
  { area: "PECHS", category: "Plot", image: "" },
  { area: "PECHS", category: "Plot", image: "" },
  // --- PECHS -> Apartment ---
  { area: "PECHS", category: "Apartment", image: "" },
  { area: "PECHS", category: "Apartment", image: "" },
  { area: "PECHS", category: "Apartment", image: "" },
  { area: "PECHS", category: "Apartment", image: "" },
  // --- PECHS -> Office ---
  { area: "PECHS", category: "Office", image: "" },
  { area: "PECHS", category: "Office", image: "" },
  { area: "PECHS", category: "Office", image: "" },
  { area: "PECHS", category: "Office", image: "" },
  // --- PECHS -> Shop ---
  { area: "PECHS", category: "Shop", image: "" },
  { area: "PECHS", category: "Shop", image: "" },
  { area: "PECHS", category: "Shop", image: "" },
  { area: "PECHS", category: "Shop", image: "" },
  // --- PECHS -> Mezzanine ---
  { area: "PECHS", category: "Mezzanine", image: "" },
  { area: "PECHS", category: "Mezzanine", image: "" },
  { area: "PECHS", category: "Mezzanine", image: "" },
  { area: "PECHS", category: "Mezzanine", image: "" },
  // --- PECHS -> Requirement ---
  { area: "PECHS", category: "Requirement", image: "" },
  { area: "PECHS", category: "Requirement", image: "" },
  { area: "PECHS", category: "Requirement", image: "" },
  { area: "PECHS", category: "Requirement", image: "" },

  // ==================== BAHADURABAD ====================
  // --- Bahadurabad -> All ---
  { area: "Bahadurabad", category: "All", image: "" },
  { area: "Bahadurabad", category: "All", image: "" },
  { area: "Bahadurabad", category: "All", image: "" },
  { area: "Bahadurabad", category: "All", image: "" },
  // --- Bahadurabad -> Bungalow ---
  { area: "Bahadurabad", category: "Bungalow", image: "" },
  { area: "Bahadurabad", category: "Bungalow", image: "" },
  { area: "Bahadurabad", category: "Bungalow", image: "" },
  { area: "Bahadurabad", category: "Bungalow", image: "" },
  // --- Bahadurabad -> Plot ---
  { area: "Bahadurabad", category: "Plot", image: "" },
  { area: "Bahadurabad", category: "Plot", image: "" },
  { area: "Bahadurabad", category: "Plot", image: "" },
  { area: "Bahadurabad", category: "Plot", image: "" },
  // --- Bahadurabad -> Apartment ---
  { area: "Bahadurabad", category: "Apartment", image: "" },
  { area: "Bahadurabad", category: "Apartment", image: "" },
  { area: "Bahadurabad", category: "Apartment", image: "" },
  { area: "Bahadurabad", category: "Apartment", image: "" },
  // --- Bahadurabad -> Office ---
  { area: "Bahadurabad", category: "Office", image: "" },
  { area: "Bahadurabad", category: "Office", image: "" },
  { area: "Bahadurabad", category: "Office", image: "" },
  { area: "Bahadurabad", category: "Office", image: "" },
  // --- Bahadurabad -> Shop ---
  { area: "Bahadurabad", category: "Shop", image: "" },
  { area: "Bahadurabad", category: "Shop", image: "" },
  { area: "Bahadurabad", category: "Shop", image: "" },
  { area: "Bahadurabad", category: "Shop", image: "" },
  // --- Bahadurabad -> Mezzanine ---
  { area: "Bahadurabad", category: "Mezzanine", image: "" },
  { area: "Bahadurabad", category: "Mezzanine", image: "" },
  { area: "Bahadurabad", category: "Mezzanine", image: "" },
  { area: "Bahadurabad", category: "Mezzanine", image: "" },
  // --- Bahadurabad -> Requirement ---
  { area: "Bahadurabad", category: "Requirement", image: "" },
  { area: "Bahadurabad", category: "Requirement", image: "" },
  { area: "Bahadurabad", category: "Requirement", image: "" },
  { area: "Bahadurabad", category: "Requirement", image: "" },

  // ==================== GULSHAN ====================
  // --- Gulshan -> All ---
  { area: "Gulshan", category: "All", image: "" },
  { area: "Gulshan", category: "All", image: "" },
  { area: "Gulshan", category: "All", image: "" },
  { area: "Gulshan", category: "All", image: "" },
  // --- Gulshan -> Bungalow ---
  { area: "Gulshan", category: "Bungalow", image: "" },
  { area: "Gulshan", category: "Bungalow", image: "" },
  { area: "Gulshan", category: "Bungalow", image: "" },
  { area: "Gulshan", category: "Bungalow", image: "" },
  // --- Gulshan -> Plot ---
  { area: "Gulshan", category: "Plot", image: "" },
  { area: "Gulshan", category: "Plot", image: "" },
  { area: "Gulshan", category: "Plot", image: "" },
  { area: "Gulshan", category: "Plot", image: "" },
  // --- Gulshan -> Apartment ---
  { area: "Gulshan", category: "Apartment", image: "" },
  { area: "Gulshan", category: "Apartment", image: "" },
  { area: "Gulshan", category: "Apartment", image: "" },
  { area: "Gulshan", category: "Apartment", image: "" },
  // --- Gulshan -> Office ---
  { area: "Gulshan", category: "Office", image: "" },
  { area: "Gulshan", category: "Office", image: "" },
  { area: "Gulshan", category: "Office", image: "" },
  { area: "Gulshan", category: "Office", image: "" },
  // --- Gulshan -> Shop ---
  { area: "Gulshan", category: "Shop", image: "" },
  { area: "Gulshan", category: "Shop", image: "" },
  { area: "Gulshan", category: "Shop", image: "" },
  { area: "Gulshan", category: "Shop", image: "" },
  // --- Gulshan -> Mezzanine ---
  { area: "Gulshan", category: "Mezzanine", image: "" },
  { area: "Gulshan", category: "Mezzanine", image: "" },
  { area: "Gulshan", category: "Mezzanine", image: "" },
  { area: "Gulshan", category: "Mezzanine", image: "" },
  // --- Gulshan -> Requirement ---
  { area: "Gulshan", category: "Requirement", image: "" },
  { area: "Gulshan", category: "Requirement", image: "" },
  { area: "Gulshan", category: "Requirement", image: "" },
  { area: "Gulshan", category: "Requirement", image: "" },

  // ==================== JOHAR ====================
  // --- Johar -> All ---
  { area: "Johar", category: "All", image: "" },
  { area: "Johar", category: "All", image: "" },
  { area: "Johar", category: "All", image: "" },
  { area: "Johar", category: "All", image: "" },
  // --- Johar -> Bungalow ---
  { area: "Johar", category: "Bungalow", image: "" },
  { area: "Johar", category: "Bungalow", image: "" },
  { area: "Johar", category: "Bungalow", image: "" },
  { area: "Johar", category: "Bungalow", image: "" },
  // --- Johar -> Plot ---
  { area: "Johar", category: "Plot", image: "" },
  { area: "Johar", category: "Plot", image: "" },
  { area: "Johar", category: "Plot", image: "" },
  { area: "Johar", category: "Plot", image: "" },
  // --- Johar -> Apartment ---
  { area: "Johar", category: "Apartment", image: "" },
  { area: "Johar", category: "Apartment", image: "" },
  { area: "Johar", category: "Apartment", image: "" },
  { area: "Johar", category: "Apartment", image: "" },
  // --- Johar -> Office ---
  { area: "Johar", category: "Office", image: "" },
  { area: "Johar", category: "Office", image: "" },
  { area: "Johar", category: "Office", image: "" },
  { area: "Johar", category: "Office", image: "" },
  // --- Johar -> Shop ---
  { area: "Johar", category: "Shop", image: "" },
  { area: "Johar", category: "Shop", image: "" },
  { area: "Johar", category: "Shop", image: "" },
  { area: "Johar", category: "Shop", image: "" },
  // --- Johar -> Mezzanine ---
  { area: "Johar", category: "Mezzanine", image: "" },
  { area: "Johar", category: "Mezzanine", image: "" },
  { area: "Johar", category: "Mezzanine", image: "" },
  { area: "Johar", category: "Mezzanine", image: "" },
  // --- Johar -> Requirement ---
  { area: "Johar", category: "Requirement", image: "" },
  { area: "Johar", category: "Requirement", image: "" },
  { area: "Johar", category: "Requirement", image: "" },
  { area: "Johar", category: "Requirement", image: "" },

  // ==================== SCHEME 33 ====================
  // --- Scheme 33 -> All ---
  { area: "Scheme 33", category: "All", image: "" },
  { area: "Scheme 33", category: "All", image: "" },
  { area: "Scheme 33", category: "All", image: "" },
  { area: "Scheme 33", category: "All", image: "" },
  // --- Scheme 33 -> Bungalow ---
  { area: "Scheme 33", category: "Bungalow", image: "" },
  { area: "Scheme 33", category: "Bungalow", image: "" },
  { area: "Scheme 33", category: "Bungalow", image: "" },
  { area: "Scheme 33", category: "Bungalow", image: "" },
  // --- Scheme 33 -> Plot ---
  { area: "Scheme 33", category: "Plot", image: "" },
  { area: "Scheme 33", category: "Plot", image: "" },
  { area: "Scheme 33", category: "Plot", image: "" },
  { area: "Scheme 33", category: "Plot", image: "" },
  // --- Scheme 33 -> Apartment ---
  { area: "Scheme 33", category: "Apartment", image: "" },
  { area: "Scheme 33", category: "Apartment", image: "" },
  { area: "Scheme 33", category: "Apartment", image: "" },
  { area: "Scheme 33", category: "Apartment", image: "" },
  // --- Scheme 33 -> Office ---
  { area: "Scheme 33", category: "Office", image: "" },
  { area: "Scheme 33", category: "Office", image: "" },
  { area: "Scheme 33", category: "Office", image: "" },
  { area: "Scheme 33", category: "Office", image: "" },
  // --- Scheme 33 -> Shop ---
  { area: "Scheme 33", category: "Shop", image: "" },
  { area: "Scheme 33", category: "Shop", image: "" },
  { area: "Scheme 33", category: "Shop", image: "" },
  { area: "Scheme 33", category: "Shop", image: "" },
  // --- Scheme 33 -> Mezzanine ---
  { area: "Scheme 33", category: "Mezzanine", image: "" },
  { area: "Scheme 33", category: "Mezzanine", image: "" },
  { area: "Scheme 33", category: "Mezzanine", image: "" },
  { area: "Scheme 33", category: "Mezzanine", image: "" },
  // --- Scheme 33 -> Requirement ---
  { area: "Scheme 33", category: "Requirement", image: "" },
  { area: "Scheme 33", category: "Requirement", image: "" },
  { area: "Scheme 33", category: "Requirement", image: "" },
  { area: "Scheme 33", category: "Requirement", image: "" },

  // ==================== NAZIMABAD ====================
  // --- Nazimabad -> All ---
  { area: "Nazimabad", category: "All", image: "" },
  { area: "Nazimabad", category: "All", image: "" },
  { area: "Nazimabad", category: "All", image: "" },
  { area: "Nazimabad", category: "All", image: "" },
  // --- Nazimabad -> Bungalow ---
  { area: "Nazimabad", category: "Bungalow", image: "" },
  { area: "Nazimabad", category: "Bungalow", image: "" },
  { area: "Nazimabad", category: "Bungalow", image: "" },
  { area: "Nazimabad", category: "Bungalow", image: "" },
  // --- Nazimabad -> Plot ---
  { area: "Nazimabad", category: "Plot", image: "" },
  { area: "Nazimabad", category: "Plot", image: "" },
  { area: "Nazimabad", category: "Plot", image: "" },
  { area: "Nazimabad", category: "Plot", image: "" },
  // --- Nazimabad -> Apartment ---
  { area: "Nazimabad", category: "Apartment", image: "" },
  { area: "Nazimabad", category: "Apartment", image: "" },
  { area: "Nazimabad", category: "Apartment", image: "" },
  { area: "Nazimabad", category: "Apartment", image: "" },
  // --- Nazimabad -> Office ---
  { area: "Nazimabad", category: "Office", image: "" },
  { area: "Nazimabad", category: "Office", image: "" },
  { area: "Nazimabad", category: "Office", image: "" },
  { area: "Nazimabad", category: "Office", image: "" },
  // --- Nazimabad -> Shop ---
  { area: "Nazimabad", category: "Shop", image: "" },
  { area: "Nazimabad", category: "Shop", image: "" },
  { area: "Nazimabad", category: "Shop", image: "" },
  { area: "Nazimabad", category: "Shop", image: "" },
  // --- Nazimabad -> Mezzanine ---
  { area: "Nazimabad", category: "Mezzanine", image: "" },
  { area: "Nazimabad", category: "Mezzanine", image: "" },
  { area: "Nazimabad", category: "Mezzanine", image: "" },
  { area: "Nazimabad", category: "Mezzanine", image: "" },
  // --- Nazimabad -> Requirement ---
  { area: "Nazimabad", category: "Requirement", image: "" },
  { area: "Nazimabad", category: "Requirement", image: "" },
  { area: "Nazimabad", category: "Requirement", image: "" },
  { area: "Nazimabad", category: "Requirement", image: "" }
];



  
 

 




