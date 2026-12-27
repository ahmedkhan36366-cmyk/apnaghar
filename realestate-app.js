(function () {
  const TOKEN_KEY = "re_olx_token";
  const USER_KEY = "re_olx_user";

  const AREAS = [
    { id: "Defence", label: "Defence (DHA)", sub: "Phase 1 to 8 & Commercial" },
    { id: "Clifton", label: "Clifton", sub: "Block 1 to 9 & Sea View" },
    { id: "DHA City", label: "DHA City", sub: "All Sectors & Commercial" },
    { id: "Bahria Town", label: "Bahria Town Karachi", sub: "Precinct 1 to 35 & Midway" },
    { id: "PECHS", label: "PECHS", sub: "Block 2, 6 & Shahrah-e-Faisal" },
    { id: "Bahadurabad", label: "Bahadurabad", sub: "Main Bahadurabad & Surroundings" },
    { id: "Gulshan", label: "Gulshan-e-Iqbal", sub: "All Blocks & Rashid Minhas" },
    { id: "Johar", label: "Gulistan-e-Johar", sub: "All Blocks & Jauhar Chowrangi" },
    { id: "Scheme 33", label: "Scheme 33", sub: "Societies & Super Highway" },
    { id: "Nazimabad", label: "Nazimabad", sub: "Nazimabad Blocks 1 to 5" },
    { id: "North Nazimabad", label: "North Nazimabad", sub: "Blocks A to W & Hyderi" },
    { id: "Federal B Area", label: "Federal B Area (FB Area)", sub: "Blocks 1 to 22 & Water Pump" },
    { id: "Karachi Admin Society", label: "Karachi Admin Society (KAECHS)", sub: "Blocks 1 to 8 & Baloch Colony" },
    { id: "BMCHS", label: "BMCHS (Bihar Muslim Society)", sub: "Sharfabad & Bahadurabad" },
    { id: "SMCHS", label: "SMCHS (Sindhi Muslim Society)", sub: "Blocks A & B, Shahrah-e-Faisal" },
    { id: "MACHS", label: "MACHS (Muhammad Ali Society)", sub: "Karsaz & Tipu Sultan" },
    { id: "KCHS", label: "KCHS", sub: "Karachi Coop Housing Society" },
    { id: "DMCHS", label: "DMCHS (Delhi Mercantile Society)", sub: "Tariq Road & Shaheed-e-Millat" },
    { id: "CP & Berar Society", label: "CP & Berar Society", sub: "Dhoraji & Bahadurabad" },
    { id: "Adamjee Nagar", label: "Adamjee Nagar", sub: "Dhoraji & Tipu Sultan" },
    { id: "Kokan Society", label: "Kokan Society", sub: "Shaheed-e-Millat & Bahadurabad" },
    { id: "Al-Hamra Society", label: "Al-Hamra Society", sub: "Tipu Sultan & Shaheed-e-Millat" },
    { id: "Banglore Town", label: "Banglore Town", sub: "Shahrah-e-Faisal & Tipu Sultan" },
    { id: "Overseas Society", label: "Overseas Coop Housing Society", sub: "Near Bahadurabad & Karsaz" },
    { id: "KDA Scheme 1", label: "KDA Scheme 1", sub: "Karsaz & Stadium Road" },
    { id: "KDA Scheme 1-A", label: "KDA Scheme 1-A", sub: "Stadium Road & Karsaz" },
    { id: "Tariq Road", label: "Tariq Road", sub: "Commercial & Residential" },
    { id: "Shaheed-e-Millat", label: "Shaheed-e-Millat Road", sub: "Hill Park & Commercial" },
    { id: "Hill Park", label: "Hill Park", sub: "PECHS & Shaheed-e-Millat" },
    { id: "Tipu Sultan Road", label: "Tipu Sultan Road", sub: "Commercial & Societies" },
    { id: "Shahrah-e-Faisal", label: "Shahrah-e-Faisal", sub: "Main Corridor & Offices" },
    { id: "Shahrah-e-Quaideen", label: "Shahrah-e-Quaideen", sub: "PECHS & Nursery" },
    { id: "Khalid Bin Waleed Road", label: "Khalid Bin Waleed Road", sub: "PECHS Block 2 & Commercial" },
    { id: "Karsaz", label: "Karsaz", sub: "Karsaz Road & Navy Housing" },
    { id: "Navy Housing Scheme", label: "Navy Housing Scheme (NHS)", sub: "Karsaz & Zamzama" },
    { id: "Falcon Complex", label: "Falcon Complex", sub: "PAF Faisal & New Malir" },
    { id: "Nursery", label: "Nursery", sub: "Commercial & PECHS Block 6" },
    { id: "Dhoraji", label: "Dhoraji", sub: "Dhoraji Colony" },
    { id: "Sharfabad", label: "Sharfabad", sub: "Sharfabad & Jamaluddin Afghani" },
    { id: "Baloch Colony", label: "Baloch Colony", sub: "Shahrah-e-Faisal & KAECHS" },
    { id: "Gulshan-e-Jamal", label: "Gulshan-e-Jamal", sub: "Rashid Minhas & Stadium Road" },
    { id: "Dalmia", label: "Dalmia / Shanti Nagar", sub: "Stadium Road & Karsaz" },
    { id: "University Road", label: "University Road", sub: "Gulshan & Safari Park" },
    { id: "Abul Hasan Isphahani Road", label: "Abul Hasan Isphahani Road", sub: "Gulshan & Scheme 33" },
    { id: "Saadi Town", label: "Saadi Town", sub: "Scheme 33, Super Highway" },
    { id: "Saadi Garden", label: "Saadi Garden", sub: "Scheme 33, Near Malir Cantt" },
    { id: "Gulzar-e-Hijri", label: "Gulzar-e-Hijri", sub: "Scheme 33 Sectors" },
    { id: "Kaneez Fatima Society", label: "Kaneez Fatima Society", sub: "Scheme 33, Super Highway" },
    { id: "Punjabi Saudagaran", label: "Punjabi Saudagaran", sub: "Scheme 33, Phase 1 to 3" },
    { id: "Sachal Goth", label: "Sachal Goth", sub: "Near Johar & Scheme 33" },
    { id: "Pehlwan Goth", label: "Pehlwan Goth", sub: "Near Johar & Airport" },
    { id: "Mosamiyat", label: "Mosamiyat", sub: "University Road & Johar" },
    { id: "North Karachi", label: "North Karachi", sub: "All Sectors & Power House" },
    { id: "New Karachi", label: "New Karachi", sub: "Sectors 5 & 11, UP More" },
    { id: "Gulshan-e-Maymar", label: "Gulshan-e-Maymar", sub: "Sectors Q to Z" },
    { id: "Surjani Town", label: "Surjani Town", sub: "All Sectors & 4K Chowrangi" },
    { id: "Taiser Town", label: "Taiser Town", sub: "Scheme 45 & Surjani" },
    { id: "Ahsanabad", label: "Ahsanabad", sub: "Super Highway & Maymar" },
    { id: "Buffer Zone", label: "Buffer Zone", sub: "15-A & 15-B" },
    { id: "Shadman Town", label: "Shadman Town", sub: "Sector 14-A & 14-B" },
    { id: "Sakhi Hassan", label: "Sakhi Hassan", sub: "North Nazimabad" },
    { id: "Naya Nazimabad", label: "Naya Nazimabad", sub: "Blocks A to N" },
    { id: "Gulberg", label: "Gulberg", sub: "FB Area & Water Pump" },
    { id: "Ancholi", label: "Ancholi", sub: "FB Area Block 20" },
    { id: "Azizabad", label: "Azizabad", sub: "FB Area Block 8" },
    { id: "Karimabad", label: "Karimabad", sub: "FB Area Block 3 & 4" },
    { id: "Ayesha Manzil", label: "Ayesha Manzil", sub: "FB Area Block 7" },
    { id: "Sohrab Goth", label: "Sohrab Goth", sub: "Super Highway Entrance" },
    { id: "Liaquatabad", label: "Liaquatabad", sub: "Super Market & Blocks 1-10" },
    { id: "Paposh Nagar", label: "Paposh Nagar", sub: "Nazimabad & Orangi Link" },
    { id: "Gulbahar", label: "Gulbahar (Golimar)", sub: "Nazimabad & Lasbela" },
    { id: "Rizvia Society", label: "Rizvia Society", sub: "Nazimabad" },
    { id: "PIB Colony", label: "PIB Colony", sub: "Jamshed Town & Civic Centre" },
    { id: "Jamshed Road", label: "Jamshed Road", sub: "Jamshed Quarters & Guru Mandir" },
    { id: "Martin Quarters", label: "Martin Quarters", sub: "Jamshed Town & Teen Hatti" },
    { id: "Teen Hatti", label: "Teen Hatti", sub: "Lasbela & Jamshed Road" },
    { id: "Lasbela", label: "Lasbela", sub: "Garden & Patel Para" },
    { id: "Patel Para", label: "Patel Para", sub: "Guru Mandir & Lasbela" },
    { id: "Soldier Bazar", label: "Soldier Bazar", sub: "Soldier Bazar 1 to 3" },
    { id: "Garden", label: "Garden East & West", sub: "Garden & Numaish" },
    { id: "Numaish", label: "Numaish / MA Jinnah Road", sub: "Central Commercial" },
    { id: "Saddar", label: "Saddar", sub: "Commercial & Apartments" },
    { id: "Burns Road", label: "Burns Road", sub: "Saddar & Food Street" },
    { id: "Civil Lines", label: "Civil Lines", sub: "Prime Residential & Offices" },
    { id: "Bath Island", label: "Bath Island", sub: "Clifton & Teen Talwar" },
    { id: "Frere Town", label: "Frere Town", sub: "Clifton & Civil Lines" },
    { id: "Gizri", label: "Gizri", sub: "DHA Phase 4 & Clifton" },
    { id: "Delhi Colony", label: "Delhi Colony", sub: "Clifton & Punjab Colony" },
    { id: "Punjab Colony", label: "Punjab Colony", sub: "Clifton & Gizri" },
    { id: "Boat Basin", label: "Boat Basin", sub: "Clifton Block 5" },
    { id: "I.I. Chundrigar Road", label: "I.I. Chundrigar Road", sub: "Offices & Commercial" },
    { id: "Bolton Market", label: "Bolton Market / Jodia Bazar", sub: "Wholesale Commercial" },
    { id: "Kharadar", label: "Kharadar", sub: "Old City Commercial" },
    { id: "Mithadar", label: "Mithadar", sub: "Old City & Bolton Market" },
    { id: "Ranchore Line", label: "Ranchore Line", sub: "Old City Residential" },
    { id: "Lyari", label: "Lyari", sub: "Chakiwara, Baghdadi & Nayabad" },
    { id: "Kemari", label: "Kemari", sub: "Port Area & Jackson Market" },
    { id: "Hawksbay", label: "Hawksbay / Mauripur", sub: "Beach, Huts & Plots" },
    { id: "Shershah", label: "Shershah", sub: "Commercial & Industrial" },
    { id: "SITE Area", label: "SITE Area", sub: "Industrial & Warehouses" },
    { id: "Metroville", label: "Metroville", sub: "SITE Town" },
    { id: "Orangi Town", label: "Orangi Town", sub: "All Sectors & Banaras" },
    { id: "Baldia Town", label: "Baldia Town", sub: "Saeedabad & Ittehad Town" },
    { id: "Manghopir", label: "Manghopir", sub: "Northern Bypass & Surroundings" },
    { id: "Gadap Town", label: "Gadap Town", sub: "Farmhouses & Plots" },
    { id: "Malir", label: "Malir", sub: "Malir City, Halt & Kala Board" },
    { id: "Malir Cantt", label: "Malir Cantt", sub: "All Sectors & Askari 5" },
    { id: "Saudabad", label: "Saudabad", sub: "Malir & Khokhrapar" },
    { id: "Khokhrapar", label: "Khokhrapar", sub: "Malir & Saudabad" },
    { id: "Model Colony", label: "Model Colony", sub: "Residential & Commercial" },
    { id: "Shah Faisal Colony", label: "Shah Faisal Colony", sub: "Blocks 1 to 5 & Drigh Road" },
    { id: "Airport", label: "Airport / Star Gate", sub: "CAA Colony & Surroundings" },
    { id: "Quaidabad", label: "Quaidabad", sub: "Landhi & National Highway" },
    { id: "Korangi", label: "Korangi", sub: "Sectors, Crossing & Zaman Town" },
    { id: "Korangi Industrial Area", label: "Korangi Industrial Area", sub: "Factories & Warehouses" },
    { id: "Mehran Town", label: "Mehran Town", sub: "Korangi Industrial Area" },
    { id: "Landhi", label: "Landhi", sub: "All Sectors & Industrial" },
    { id: "Shah Latif Town", label: "Shah Latif Town", sub: "All Sectors, National Highway" },
    { id: "Gulshan-e-Hadeed", label: "Gulshan-e-Hadeed", sub: "Phase 1, 2 & 3" },
    { id: "Bin Qasim", label: "Bin Qasim / Steel Town", sub: "Industrial & Residential" },
    { id: "Port Qasim", label: "Port Qasim", sub: "Industrial Zone" },
    { id: "Ibrahim Hyderi", label: "Ibrahim Hyderi", sub: "Korangi Creek" },
    { id: "Qayyumabad", label: "Qayyumabad", sub: "Near DHA Phase 2" },
    { id: "Defence View", label: "Defence View", sub: "Phase 1 to 3" },
    { id: "Mehmoodabad", label: "Mehmoodabad", sub: "Mehmoodabad 1 to 6" },
    { id: "Akhtar Colony", label: "Akhtar Colony", sub: "Near DHA & Korangi Road" },
    { id: "Manzoor Colony", label: "Manzoor Colony", sub: "Sectors A to J" },
    { id: "Azam Basti", label: "Azam Basti", sub: "Near Mehmoodabad" },
    { id: "Askari", label: "Askari (1 to 5)", sub: "Askari 1, 2, 3, 4 & 5" },
    { id: "Super Highway", label: "Super Highway (M-9)", sub: "Societies, ASF City & Farmhouses" },
    { id: "ASF City", label: "ASF City Karachi", sub: "M-9 Motorway" },
    { id: "Commander City", label: "Commander City", sub: "M-9 Motorway" }
  ];

  const CATEGORIES = [
    { id: "Apartment", label: "Apartment", icon: "🏢" },
    { id: "Banglows", label: "Banglows", icon: "🏡" },
    { id: "Plots", label: "Plots", icon: "📐" },
    { id: "Portion", label: "Portion", icon: "🏠" },
    { id: "Commercial for Sale", label: "Commercial for Sale", icon: "🏢" },
    { id: "Flats", label: "Flats", icon: "🏬" },
    { id: "Shops", label: "Shops", icon: "🏪" },
    { id: "Offices", label: "Offices", icon: "💼" },
    { id: "Mezzanine", label: "Mezzanine", icon: "🏗️" }
  ];

  const AMENITIES = ["Corner", "West Open", "Park Facing", "Parking", "Lift / Elevator", "Standby Generator", "24/7 Security", "Gas & Water"];

  function getPageUrl(area, category) {
    const a = String(area || "").toLowerCase();
    const areaFileMap = {
      "defence": "Defence.html",
      "clifton": "Clifton.html",
      "dha city": "Dha City.html",
      "bahria town": "Bahria Town.html",
      "pechs": "Pechs.html",
      "bahadurabad": "Bahdurabad.html",
      "gulshan": "Gulshan.html",
      "johar": "Johar.html",
      "scheme 33": "Scheeme33.html",
      "nazimabad": "Niazmabad.html",
      "north nazimabad": "North Nazimabad.html",
      "federal b area": "Federal B Area.html",
      "karachi admin society": "Karachi Admin Society.html",
      "bmchs": "BMCHS.html",
      "smchs": "SMCHS.html",
      "machs": "MACHS.html",
      "kchs": "KCHS.html",
      "dmchs": "DMCHS.html",
      "cp & berar society": "CP & Berar Society.html",
      "adamjee nagar": "Adamjee Nagar.html",
      "kokan society": "Kokan Society.html",
      "al-hamra society": "Al-Hamra Society.html",
      "banglore town": "Banglore Town.html",
      "overseas society": "Overseas Society.html",
      "kda scheme 1": "KDA Scheme 1.html",
      "kda scheme 1-a": "KDA Scheme 1-A.html",
      "tariq road": "Tariq Road.html",
      "shaheed-e-millat": "Shaheed-e-Millat.html",
      "hill park": "Hill Park.html",
      "tipu sultan road": "Tipu Sultan Road.html",
      "shahrah-e-faisal": "Shahrah-e-Faisal.html",
      "shahrah-e-quaideen": "Shahrah-e-Quaideen.html",
      "khalid bin waleed road": "Khalid Bin Waleed Road.html",
      "karsaz": "Karsaz.html",
      "navy housing scheme": "Navy Housing Scheme.html",
      "falcon complex": "Falcon Complex.html",
      "nursery": "Nursery.html",
      "dhoraji": "Dhoraji.html",
      "sharfabad": "Sharfabad.html",
      "baloch colony": "Baloch Colony.html",
      "gulshan-e-jamal": "Gulshan-e-Jamal.html",
      "dalmia": "Dalmia.html",
      "university road": "University Road.html",
      "abul hasan isphahani road": "Abul Hasan Isphahani Road.html",
      "saadi town": "Saadi Town.html",
      "saadi garden": "Saadi Garden.html",
      "gulzar-e-hijri": "Gulzar-e-Hijri.html",
      "kaneez fatima society": "Kaneez Fatima Society.html",
      "punjabi saudagaran": "Punjabi Saudagaran.html",
      "sachal goth": "Sachal Goth.html",
      "pehlwan goth": "Pehlwan Goth.html",
      "mosamiyat": "Mosamiyat.html",
      "north karachi": "North Karachi.html",
      "new karachi": "New Karachi.html",
      "gulshan-e-maymar": "Gulshan-e-Maymar.html",
      "surjani town": "Surjani Town.html",
      "taiser town": "Taiser Town.html",
      "ahsanabad": "Ahsanabad.html",
      "buffer zone": "Buffer Zone.html",
      "shadman town": "Shadman Town.html",
      "sakhi hassan": "Sakhi Hassan.html",
      "naya nazimabad": "Naya Nazimabad.html",
      "gulberg": "Gulberg.html",
      "ancholi": "Ancholi.html",
      "azizabad": "Azizabad.html",
      "karimabad": "Karimabad.html",
      "ayesha manzil": "Ayesha Manzil.html",
      "sohrab goth": "Sohrab Goth.html",
      "liaquatabad": "Liaquatabad.html",
      "paposh nagar": "Paposh Nagar.html",
      "gulbahar": "Gulbahar.html",
      "rizvia society": "Rizvia Society.html",
      "pib colony": "PIB Colony.html",
      "jamshed road": "Jamshed Road.html",
      "martin quarters": "Martin Quarters.html",
      "teen hatti": "Teen Hatti.html",
      "lasbela": "Lasbela.html",
      "patel para": "Patel Para.html",
      "soldier bazar": "Soldier Bazar.html",
      "garden": "Garden.html",
      "numaish": "Numaish.html",
      "saddar": "Saddar.html",
      "burns road": "Burns Road.html",
      "civil lines": "Civil Lines.html",
      "bath island": "Bath Island.html",
      "frere town": "Frere Town.html",
      "gizri": "Gizri.html",
      "delhi colony": "Delhi Colony.html",
      "punjab colony": "Punjab Colony.html",
      "boat basin": "Boat Basin.html",
      "i.i. chundrigar road": "I.I. Chundrigar Road.html",
      "bolton market": "Bolton Market.html",
      "kharadar": "Kharadar.html",
      "mithadar": "Mithadar.html",
      "ranchore line": "Ranchore Line.html",
      "lyari": "Lyari.html",
      "kemari": "Kemari.html",
      "hawksbay": "Hawksbay.html",
      "shershah": "Shershah.html",
      "site area": "SITE Area.html",
      "metroville": "Metroville.html",
      "orangi town": "Orangi Town.html",
      "baldia town": "Baldia Town.html",
      "manghopir": "Manghopir.html",
      "gadap town": "Gadap Town.html",
      "malir": "Malir.html",
      "malir cantt": "Malir Cantt.html",
      "saudabad": "Saudabad.html",
      "khokhrapar": "Khokhrapar.html",
      "model colony": "Model Colony.html",
      "shah faisal colony": "Shah Faisal Colony.html",
      "airport": "Airport.html",
      "quaidabad": "Quaidabad.html",
      "korangi": "Korangi.html",
      "korangi industrial area": "Korangi Industrial Area.html",
      "mehran town": "Mehran Town.html",
      "landhi": "Landhi.html",
      "shah latif town": "Shah Latif Town.html",
      "gulshan-e-hadeed": "Gulshan-e-Hadeed.html",
      "bin qasim": "Bin Qasim.html",
      "port qasim": "Port Qasim.html",
      "ibrahim hyderi": "Ibrahim Hyderi.html",
      "qayyumabad": "Qayyumabad.html",
      "defence view": "Defence View.html",
      "mehmoodabad": "Mehmoodabad.html",
      "akhtar colony": "Akhtar Colony.html",
      "manzoor colony": "Manzoor Colony.html",
      "azam basti": "Azam Basti.html",
      "askari": "Askari.html",
      "super highway": "Super Highway.html",
      "asf city": "ASF City.html",
      "commander city": "Commander City.html"
    };
    const file = areaFileMap[a] || (area ? `${area}.html` : "index.html");
    return category ? `${file}?category=${encodeURIComponent(category)}` : file;
  }

  function detectPageContext() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("area") || params.get("category")) {
      return { area: params.get("area") || "All", category: params.get("category") || "All", isHome: false };
    }
    const rawFile = decodeURIComponent(window.location.pathname.split("/").pop() || "").toLowerCase();
    if (!rawFile || rawFile === "index.html") return { area: "All", category: "All", isHome: true };

    let area = "All";
    if (rawFile.includes("dha city") || rawFile.includes("dhacity")) area = "DHA City";
    else if (rawFile.includes("defence") || rawFile.includes("dha")) area = "Defence";
    else if (rawFile.includes("clifton")) area = "Clifton";
    else if (rawFile.includes("gulshan")) area = "Gulshan";
    else if (rawFile.includes("johar")) area = "Johar";
    else if (rawFile.includes("nazimabad") || rawFile.includes("niazmabad")) area = "Nazimabad";
    else if (rawFile.includes("pechs")) area = "PECHS";
    else if (rawFile.includes("bahdurabad") || rawFile.includes("bahadurabad")) area = "Bahadurabad";
    else if (rawFile.includes("bahria")) area = "Bahria Town";
    else if (rawFile.includes("scheme") || rawFile.includes("scheeme")) area = "Scheme 33";

    let category = "All";
    if (rawFile.includes("apartment")) category = "Apartment";
    else if (rawFile.includes("banglow") || rawFile.includes("bungalow")) category = "Banglows";
    else if (rawFile.includes("plot")) category = "Plots";
    else if (rawFile.includes("portion")) category = "Portion";
    else if (rawFile.includes("flat")) category = "Flats";
    else if (rawFile.includes("shop")) category = "Shops";
    else if (rawFile.includes("office")) category = "Offices";
    else if (rawFile.includes("mezzanine")) category = "Mezzanine";

    return { area, category, isHome: area === "All" && category === "All" };
  }

  const pageCtx = detectPageContext();
  let appConfig = { googleClientId: "", facebookAppId: "" };
  let pendingPostAfterLogin = false;
  let loadedAdsMap = {};
  let wizardState = { step: 1, area: "", category: "", images: [], editId: null };
  let myAdsCache = {};

  function getToken() { return localStorage.getItem(TOKEN_KEY) || ""; }
  function getUser() { try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch { return null; } }
  function setAuth(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    renderHeaderControls();
  }
  function clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    renderHeaderControls();
  }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  async function api(url, opts = {}) {
    const headers = { "Content-Type": "application/json", ...(opts.headers || {}) };
    const token = getToken();
    if (token) headers.Authorization = "Bearer " + token;
    const res = await fetch(url, { ...opts, headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  function showToast(msg) {
    let t = document.getElementById("zmToast");
    if (!t) { t = document.createElement("div"); t.id = "zmToast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._zmToastTimer);
    window._zmToastTimer = setTimeout(() => t.classList.remove("show"), 3500);
  }

  function injectStyles() {
    const style = document.createElement("style");
    style.textContent = `
      .navbar .nav-links, .zm-mob-menu-btn { display: none !important; }
      .zm-bar-actions {
        display:flex !important; align-items:center; justify-content:center;
        gap:10px; width:100%; flex-basis:100%; margin:8px 0 4px; flex-wrap:wrap;
      }
      .zm-login-link,
      .zm-add-btn,
      .zm-nav-btn {
        background: #141414 !important;
        color: #ffffff !important;
        border: 1.5px solid #141414 !important;
        padding: 7px 15px !important;
        border-radius: 6px !important;
        font-weight: 700 !important;
        font-size: 13.5px !important;
        text-decoration: none !important;
        cursor: pointer !important;
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
        white-space: nowrap !important;
        transition: background 0.15s, transform 0.15s !important;
      }
      .zm-login-link:hover,
      .zm-add-btn:hover,
      .zm-nav-btn:hover {
        background: #2c2c2c !important;
        transform: translateY(-1px) !important;
      }

      /* Mobile Hamburger Menu Drawer for .navbar .nav-links so 12+ areas never fill the screen */
      .zm-mob-menu-btn {
        display:none; background:#002f34; color:#fff; border:none;
        padding:8px 14px; border-radius:6px; font-weight:700; font-size:13.5px; cursor:pointer;
      }
      @media (max-width: 820px) {
        .zm-mob-menu-btn { display:inline-flex; align-items:center; gap:6px; }
        .navbar .nav-links:not(.zm-open) { display:none !important; }
        .navbar .nav-links.zm-open {
          display:grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 8px 12px !important;
          width: 100% !important;
          margin-top: 10px !important;
          padding: 12px !important;
          background: rgba(255,255,255,0.96) !important;
          border-radius: 10px !important;
          box-shadow: 0 10px 28px rgba(0,0,0,0.18) !important;
          max-height: 55vh !important;
          overflow-y: auto !important;
        }
      }
      .zm-nav-btn {
        background:rgba(255,255,255,0.16); color:#fff !important; border:1px solid rgba(255,255,255,0.35);
        padding:7px 12px; border-radius:6px; font-weight:600; font-size:12.5px; cursor:pointer; text-decoration:none;
      }
      .zm-nav-btn:hover { background:rgba(255,255,255,0.28); }

      /* Zameen Filter Bar */
      .zm-filter-bar {
        max-width:1240px; margin:18px auto 6px; padding:14px 16px;
        background:#ffffff; border-radius:10px; box-shadow:0 4px 16px rgba(0,0,0,0.09);
        display:flex; flex-wrap:wrap; gap:10px; align-items:center;
        font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif; color:#141414;
      }
      .zm-filter-bar select, .zm-filter-bar input {
        padding:8px 10px; border:1px solid #d0d7de; border-radius:6px; font-size:13px; background:#fff; color:#141414;
      }
      .zm-filter-bar button {
        background:#33a137; color:#fff; border:none; padding:9px 16px; border-radius:6px; font-weight:700; font-size:13px; cursor:pointer;
      }

      /* Zameen Property Card */
      .zm-card {
        background:#fff; color:#141414; border-radius:10px; overflow:hidden;
        box-shadow:0 6px 20px rgba(0,0,0,0.12); display:flex; flex-direction:column;
        text-align:left; font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
        border:1px solid #e6e8ea;
      }
      .zm-img-wrap { position:relative; width:100%; background:#fff; cursor:pointer; overflow:hidden; }
      .zm-img-wrap img { width:100%; height:auto; max-height:520px; object-fit:contain; display:block; background:#fff; }
      .zm-tag-row { position:absolute; top:9px; left:9px; display:flex; gap:6px; flex-wrap:wrap; }
      .zm-tag { font-size:10.5px; font-weight:800; padding:3px 8px; border-radius:4px; color:#fff; text-transform:uppercase; }
      .zm-tag-purpose { background:#141414; }
      .zm-tag-hot { background:#d32f2f; }
      .zm-tag-verified { background:#33a137; }
      .zm-photo-count {
        position:absolute; bottom:8px; left:8px; background:rgba(0,0,0,0.72); color:#fff;
        font-size:11px; font-weight:600; padding:3px 7px; border-radius:4px;
      }
      .zm-save-btn {
        position:absolute; top:8px; right:8px; width:32px; height:32px; border-radius:50%;
        border:none; background:rgba(255,255,255,0.92); color:#d32f2f; font-size:16px; cursor:pointer;
      }
      .zm-body { padding:14px; display:flex; flex-direction:column; gap:6px; flex:1; }
      .zm-price { font-size:20px; font-weight:800; color:#141414; }
      .zm-price span { font-size:12px; font-weight:600; color:#555; margin-right:3px; }
      .zm-title { font-size:15px; font-weight:700; color:#1c1e21; cursor:pointer; line-height:1.3; }
      .zm-title:hover { color:#33a137; }
      .zm-loc { font-size:12.5px; color:#5a5d60; }
      .zm-specs { display:flex; gap:12px; flex-wrap:wrap; font-size:12px; font-weight:600; color:#333; margin-top:2px; }
      .zm-footer {
        margin-top:auto; padding-top:10px; border-top:1px solid #eee;
        display:flex; gap:6px; align-items:center; justify-content:space-between;
      }
      .zm-agency { font-size:11.5px; color:#555; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:110px; }
      .zm-btns { display:flex; gap:6px; }
      .zm-btn-wa { background:#25d366; color:#fff !important; padding:6px 11px; border-radius:5px; font-size:12px; font-weight:700; text-decoration:none; }
      .zm-btn-call { background:#33a137; color:#fff !important; padding:6px 10px; border-radius:5px; font-size:12px; font-weight:700; text-decoration:none; }
      .zm-btn-view { background:#f0f2f5; color:#141414; border:none; padding:6px 10px; border-radius:5px; font-size:12px; font-weight:700; cursor:pointer; }

      .zm-home-section { max-width:1240px; margin:20px auto 32px; padding:0 16px; }
      .zm-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:20px; }

      /* Modals */
      .zm-modal-bg {
        display:none; position:fixed; inset:0; background:rgba(0,0,0,0.74); z-index:9999;
        align-items:center; justify-content:center; padding:16px; overflow-y:auto;
      }
      .zm-modal-bg.open { display:flex; }
      .zm-modal {
        background:#fff; color:#141414; width:100%; max-width:640px; border-radius:12px;
        padding:24px; position:relative; max-height:92vh; overflow-y:auto;
        box-shadow:0 24px 60px rgba(0,0,0,0.35);
        font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
      }
      .zm-modal.wide { max-width:860px; }
      .zm-close {
        position:absolute; top:12px; right:12px; width:34px; height:34px; border-radius:50%;
        border:none; background:#f0f0f0; font-size:20px; cursor:pointer;
      }
      .zm-oauth-btn {
        width:100%; padding:12px; border-radius:8px; font-size:15px; font-weight:700;
        cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px; margin-bottom:10px;
      }
      .zm-g { background:#fff; color:#222; border:1.5px solid #dadce0; }
      .zm-fb { background:#1877f2; color:#fff; border:none; }
      .zm-field { margin-bottom:11px; }
      .zm-field label { display:block; font-size:12px; font-weight:700; margin-bottom:4px; color:#222; }
      .zm-field input, .zm-field select, .zm-field textarea {
        width:100%; padding:9px 11px; border:1px solid #cbd2d9; border-radius:6px; font-size:13.5px; box-sizing:border-box;
      }
      .zm-row-2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
      .zm-row-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; }
      .zm-step-pills { display:flex; gap:8px; margin:14px 0 18px; }
      .zm-pill { flex:1; text-align:center; padding:7px; font-size:12px; font-weight:700; border-radius:6px; background:#eef1f4; color:#666; }
      .zm-pill.active { background:#33a137; color:#fff; }
      .zm-pill.done { background:#c8e6c9; color:#1b5e20; }
      .zm-pick-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:10px; }
      .zm-pick {
        border:2px solid #e0e4e8; border-radius:8px; padding:12px; background:#fff; text-align:left; cursor:pointer;
      }
      .zm-pick:hover, .zm-pick.selected { border-color:#33a137; background:#f2fbf2; }
      .zm-pick strong { display:block; font-size:14.5px; }
      .zm-pick span { font-size:11.5px; color:#666; }
      .zm-amenities-wrap { display:flex; flex-wrap:wrap; gap:8px; }
      .zm-chip {
        padding:6px 11px; border:1px solid #cfd3d7; border-radius:999px; font-size:12px;
        cursor:pointer; background:#fff; user-select:none;
      }
      .zm-chip.on { background:#33a137; color:#fff; border-color:#33a137; }
      .zm-thumbs { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
      .zm-thumbs img { width:72px; height:52px; object-fit:cover; border-radius:6px; border:1px solid #ddd; }
      .zm-primary { background:#33a137; color:#fff; border:none; padding:11px 18px; border-radius:7px; font-weight:700; font-size:14px; cursor:pointer; }
      .zm-ghost { background:#f0f2f5; color:#222; border:none; padding:9px 14px; border-radius:7px; font-weight:600; font-size:13px; cursor:pointer; }

      /* Detail Modal Gallery */
      .zm-detail-grid { display:grid; grid-template-columns:1.35fr 1fr; gap:20px; margin-top:12px; }
      .zm-main-img { width:100%; height:auto; max-height:75vh; object-fit:contain; border-radius:8px; background:#f8f9fa; display:block; }
      .zm-gallery-strip { display:flex; gap:8px; overflow-x:auto; margin-top:8px; }
      .zm-gallery-strip img { width:76px; height:54px; object-fit:cover; border-radius:5px; cursor:pointer; border:2px solid transparent; }
      .zm-gallery-strip img.active { border-color:#33a137; }
      .zm-tabs { display:flex; gap:8px; border-bottom:1px solid #eee; margin-bottom:14px; }
      .zm-tab { background:none; border:none; border-bottom:3px solid transparent; padding:8px 12px; font-weight:700; font-size:13.5px; color:#666; cursor:pointer; }
      .zm-tab.active { color:#141414; border-bottom-color:#33a137; }

      #zmToast {
        position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
        background:#141414; color:#fff; padding:11px 22px; border-radius:999px;
        font-size:13.5px; font-weight:600; z-index:10002; display:none;
      }
      #zmToast.show { display:block; }

      @media (max-width:760px) {
        .zm-detail-grid, .zm-row-3 { grid-template-columns:1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  function renderHeaderControls() {
    const bar = document.querySelector(".navbar") || document.querySelector(".sticky-bar") || document.querySelector("header") || document.body;
    const navLinks = document.querySelector(".navbar .nav-links");
    if (navLinks && !document.getElementById("zmMobMenuBtn")) {
      const mBtn = document.createElement("button");
      mBtn.type = "button";
      mBtn.id = "zmMobMenuBtn";
      mBtn.className = "zm-mob-menu-btn";
      mBtn.innerHTML = "&#9776; Areas";
      mBtn.onclick = () => navLinks.classList.toggle("zm-open");
      bar.insertBefore(mBtn, navLinks);
    }

    let wrap = document.getElementById("zmBarActions");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "zmBarActions";
      wrap.className = "zm-bar-actions";
      bar.appendChild(wrap);
    }
    const user = getUser();
    if (user) {
      wrap.innerHTML = `
        <button type="button" class="zm-nav-btn" id="zmAllAreasBtn">&#128205; All Karachi Areas</button>
        <button type="button" class="zm-nav-btn" id="zmDashBtn">${esc(user.agency_name || user.name)} (My Ads)</button>
        <button type="button" class="zm-add-btn" id="zmPostBtn">Post My Ad</button>
        ${user.is_admin ? '<a href="admin-realestate.html" class="zm-nav-btn">Admin Panel</a>' : ''}
        <button type="button" class="zm-nav-btn" id="zmLogoutBtn">Logout</button>
      `;
      document.getElementById("zmPostBtn").onclick = handlePostClick;
      const allBtn = document.getElementById("zmAllAreasBtn");
      if (allBtn) allBtn.onclick = openAllAreasModal;
      document.getElementById("zmDashBtn").onclick = () => openDashboard("myads");
      document.getElementById("zmLogoutBtn").onclick = () => { clearAuth(); showToast("Logged out."); };
    } else {
      wrap.innerHTML = `
        <button type="button" class="zm-nav-btn" id="zmAllAreasBtn">&#128205; All Karachi Areas</button>
        <button type="button" class="zm-login-link" id="zmLoginBtn">Login</button>
        <button type="button" class="zm-add-btn" id="zmPostBtn">Post My Ad</button>
      `;
      document.getElementById("zmPostBtn").onclick = handlePostClick;
      const allBtn = document.getElementById("zmAllAreasBtn");
      if (allBtn) allBtn.onclick = openAllAreasModal;
      document.getElementById("zmLoginBtn").onclick = () => { pendingPostAfterLogin = false; openModal("zmLoginModal"); };
    }
  }

  function handlePostClick() {
    if (!getToken() || !getUser()) {
      pendingPostAfterLogin = true;
      openModal("zmLoginModal");
      return;
    }
    wizardState = {
      step: 1,
      area: pageCtx.area !== "All" ? pageCtx.area : "",
      category: pageCtx.category !== "All" ? pageCtx.category : "",
      images: [],
      editId: null
    };
    const form = document.getElementById("zmPropForm");
    if (form) form.reset();
    const thumbs = document.getElementById("zmThumbs");
    if (thumbs) thumbs.innerHTML = "";
    document.querySelectorAll("[data-am].on").forEach(x => x.classList.remove("on"));
    const heading = document.getElementById("zmPostHeading");
    if (heading) heading.textContent = "Add Property Listing";
    const subBtn = document.getElementById("zmPropSubmitBtn");
    if (subBtn) subBtn.textContent = "Publish Property Listing";
    const photoHint = document.getElementById("zmPhotoHint");
    if (photoHint) photoHint.textContent = "";
    setStep(1);
    openModal("zmPostModal");
  }

  function openEditAd(ad) {
    if (!ad) return;
    closeModal("zmDashModal");
    wizardState = {
      step: 3,
      area: ad.area || "Defence",
      category: ad.category || "Apartment",
      images: [],
      editId: ad.id
    };
    const heading = document.getElementById("zmPostHeading");
    if (heading) heading.textContent = "Edit Property Listing";
    const subBtn = document.getElementById("zmPropSubmitBtn");
    if (subBtn) subBtn.textContent = "Save Changes";
    const photoHint = document.getElementById("zmPhotoHint");
    if (photoHint) photoHint.textContent = " (Leave empty to keep current photos)";

    document.getElementById("zmPurpose").value = ad.purpose || "For Sale";
    document.getElementById("zmPrice").value = (ad.price && ad.price !== "Call for Price") ? ad.price : "";
    document.getElementById("zmTitle").value = ad.title || "";
    document.getElementById("zmSize").value = ad.size || "";
    document.getElementById("zmUnit").value = ad.size_unit || "Sq. Yd.";
    document.getElementById("zmLocDetail").value = ad.location_detail || "";
    document.getElementById("zmBeds").value = ad.bedrooms || "";
    document.getElementById("zmBaths").value = ad.bathrooms || "";
    document.getElementById("zmPhone").value = ad.phone || "";
    document.getElementById("zmDesc").value = ad.description || "";
    document.getElementById("zmPhotos").value = "";

    const amList = Array.isArray(ad.amenities) ? ad.amenities : [];
    document.querySelectorAll("[data-am]").forEach(ch => {
      ch.classList.toggle("on", amList.includes(ch.getAttribute("data-am")));
    });

    const thumbs = document.getElementById("zmThumbs");
    const existingImgs = (ad.images && ad.images.length) ? ad.images : (ad.image_url ? [ad.image_url] : []);
    thumbs.innerHTML = existingImgs.map(u => `<img src="${esc(u)}" alt="" />`).join("");

    setStep(3);
    openModal("zmPostModal");
  }

  function openAllAreasModal() {
    const renderGrid = (q) => {
      const ql = String(q || "").trim().toLowerCase();
      const list = ql ? AREAS.filter(a => a.label.toLowerCase().includes(ql) || a.sub.toLowerCase().includes(ql) || a.id.toLowerCase().includes(ql)) : AREAS;
      const grid = document.getElementById("zmAllAreasGrid");
      grid.innerHTML = list.map(a => `
        <a href="${esc(getPageUrl(a.id, ""))}" class="zm-pick" style="text-decoration:none;color:inherit;display:block;">
          <strong>${esc(a.label)}</strong><span>${esc(a.sub)}</span>
        </a>`).join("") || `<p style="grid-column:1/-1;color:#666;text-align:center;padding:14px;">Koi area nahi mila.</p>`;
    };
    const inp = document.getElementById("zmAllAreasSearch");
    if (inp) {
      inp.value = "";
      inp.oninput = () => renderGrid(inp.value);
    }
    renderGrid("");
    openModal("zmAllAreasModal");
    setTimeout(() => { if (inp) inp.focus(); }, 100);
  }

  function openModal(id) { document.getElementById(id).classList.add("open"); }
  function closeModal(id) { document.getElementById(id).classList.remove("open"); }

  function injectModals() {
    const d = document.createElement("div");
    d.innerHTML = `
      <!-- LOGIN MODAL -->
      <div class="zm-modal-bg" id="zmLoginModal">
        <div class="zm-modal">
          <button class="zm-close" data-close="zmLoginModal">&times;</button>
          <h2 style="margin-bottom:4px;">Login / Sign Up</h2>
          <p style="font-size:13px;color:#555;margin-bottom:18px;">Sign in with Google or Facebook to post properties, save favorites &amp; manage buyer leads.</p>
          <div id="zmGoogleRenderedBtn" style="margin-bottom:10px;display:flex;justify-content:center;"></div>
          <button type="button" class="zm-oauth-btn zm-g" id="zmBtnGoogle">
            <svg width="19" height="19" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Continue with Google
          </button>
          <button type="button" class="zm-oauth-btn zm-fb" id="zmBtnFb">Continue with Facebook</button>

          <div id="zmQuickAuth" style="display:none;background:#f6f8fa;padding:14px;border-radius:8px;margin-top:10px;">
            <strong id="zmQuickAuthTitle" style="display:block;margin-bottom:10px;"></strong>
            <form id="zmAuthForm">
              <div class="zm-field"><label>Full Name</label><input type="text" id="zmAuthName" placeholder="e.g. Ahmed Khan" /></div>
              <div class="zm-field"><label>Agency / Estate Name (Optional for Dealers)</label><input type="text" id="zmAuthAgency" placeholder="e.g. Al-Madina Associates DHA" /></div>
              <div class="zm-field"><label>Email</label><input type="email" id="zmAuthEmail" placeholder="name@gmail.com" /></div>
              <button type="submit" class="zm-primary" style="width:100%;">Continue &rarr;</button>
            </form>
          </div>
        </div>
      </div>

      <!-- POST PROPERTY WIZARD (Zameen.com Style) -->
      <div class="zm-modal-bg" id="zmPostModal">
        <div class="zm-modal">
          <button class="zm-close" data-close="zmPostModal">&times;</button>
          <h2 id="zmPostHeading" style="margin-bottom:2px;">Add Property Listing</h2>
          <div class="zm-step-pills">
            <div class="zm-pill" id="zmP1">1. Area</div>
            <div class="zm-pill" id="zmP2">2. Category</div>
            <div class="zm-pill" id="zmP3">3. Property Details</div>
          </div>

          <div id="zmS1">
            <p style="font-weight:700;margin-bottom:8px;">Select Location / Area:</p>
            <input type="search" id="zmStep1Search" placeholder="Search Karachi area (e.g. Malir, FB Area, Saddar)..." style="width:100%;padding:9px 12px;border:1.5px solid #cbd2d9;border-radius:7px;margin-bottom:10px;font-size:13.5px;" />
            <div class="zm-pick-grid" id="zmAreaGrid" style="max-height:50vh;overflow-y:auto;padding-right:4px;"></div>
          </div>

          <div id="zmS2" style="display:none;">
            <p style="font-weight:700;margin-bottom:10px;">Select Category in <span id="zmAreaLbl" style="color:#33a137;"></span>:</p>
            <div class="zm-pick-grid" id="zmCatGrid"></div>
            <div style="margin-top:14px;"><button type="button" class="zm-ghost" id="zmBack1">&larr; Change Area</button></div>
          </div>

          <div id="zmS3" style="display:none;">
            <div style="background:#f2fbf2;border:1px solid #b7e4c7;padding:8px 12px;border-radius:6px;margin-bottom:12px;font-size:13px;">
              Location: <strong id="zmPathLbl"></strong>
              <button type="button" id="zmBack2" style="float:right;background:none;border:none;color:#33a137;font-weight:700;cursor:pointer;">Change</button>
            </div>
            <form id="zmPropForm" novalidate>
              <div class="zm-row-2">
                <div class="zm-field">
                  <label>Purpose</label>
                  <select id="zmPurpose"><option value="For Sale">For Sale (Buy)</option><option value="For Rent">For Rent</option></select>
                </div>
                <div class="zm-field">
                  <label>Price (PKR)</label>
                  <input type="text" id="zmPrice" placeholder="e.g. 2.5 Crore or 85,000" />
                </div>
              </div>
              <div class="zm-field">
                <label>Property Title</label>
                <input type="text" id="zmTitle" placeholder="e.g. 500 Sq Yd Brand New Bungalow DHA Phase 6" />
              </div>
              <div class="zm-row-3">
                <div class="zm-field">
                  <label>Area Size</label>
                  <input type="text" id="zmSize" placeholder="e.g. 500 or 2000" />
                </div>
                <div class="zm-field">
                  <label>Unit</label>
                  <select id="zmUnit"><option>Sq. Yd.</option><option>Sq. Ft.</option><option>Marla</option><option>Kanal</option></select>
                </div>
                <div class="zm-field">
                  <label>Exact Phase / Block</label>
                  <input type="text" id="zmLocDetail" placeholder="e.g. Phase 6, Lane 4" />
                </div>
              </div>
              <div class="zm-row-3">
                <div class="zm-field">
                  <label>Bedrooms</label>
                  <select id="zmBeds"><option value="">N/A</option><option>Studio</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
                </div>
                <div class="zm-field">
                  <label>Bathrooms</label>
                  <select id="zmBaths"><option value="">N/A</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
                </div>
                <div class="zm-field">
                  <label>WhatsApp Number</label>
                  <input type="text" id="zmPhone" placeholder="03219336636" />
                </div>
              </div>
              <div class="zm-field">
                <label>Features / Amenities</label>
                <div class="zm-amenities-wrap" id="zmAmenities"></div>
              </div>
              <div class="zm-field">
                <label>Upload Photos (Up to 6 Photos)<span id="zmPhotoHint" style="font-weight:400;color:#666;"></span></label>
                <input type="file" id="zmPhotos" accept="image/*" multiple />
                <div class="zm-thumbs" id="zmThumbs"></div>
              </div>
              <div class="zm-field">
                <label>Description</label>
                <textarea id="zmDesc" rows="3" placeholder="Full property details, demand, floor, lease status..."></textarea>
              </div>
              <button type="submit" id="zmPropSubmitBtn" class="zm-primary" style="width:100%;">Publish Property Listing</button>
            </form>
          </div>
        </div>
      </div>

      <!-- PROPERTY DETAIL + INQUIRY MODAL -->
      <div class="zm-modal-bg" id="zmDetailModal">
        <div class="zm-modal wide">
          <button class="zm-close" data-close="zmDetailModal">&times;</button>
          <div id="zmDetailBody"></div>
        </div>
      </div>

      <!-- DEALER DASHBOARD MODAL (My Ads / Saved / Buyer Leads) -->
      <div class="zm-modal-bg" id="zmDashModal">
        <div class="zm-modal wide">
          <button class="zm-close" data-close="zmDashModal">&times;</button>
          <h2 style="margin-bottom:10px;">My Property Dashboard</h2>
          <div class="zm-tabs">
            <button class="zm-tab active" data-dtab="myads">My Listings</button>
            <button class="zm-tab" data-dtab="saved">Saved Properties</button>
            <button class="zm-tab" data-dtab="leads">Buyer Leads / Inquiries</button>
          </div>
          <div id="zmDashContent"></div>
        </div>
      </div>

      <!-- ALL KARACHI AREAS MODAL (Clean & Searchable) -->
      <div class="zm-modal-bg" id="zmAllAreasModal">
        <div class="zm-modal">
          <button class="zm-close" data-close="zmAllAreasModal">&times;</button>
          <h2 style="margin-bottom:4px;">&#128205; All Karachi Areas (132+)</h2>
          <p style="font-size:13px;color:#555;margin-bottom:12px;">Kisi bhi area ka naam search karein ya select karein:</p>
          <input type="search" id="zmAllAreasSearch" placeholder="Search area (e.g. Malir, FB Area, North Nazimabad, Saddar)..." style="width:100%;padding:10px 12px;border:1.5px solid #33a137;border-radius:8px;margin-bottom:12px;font-size:14px;" />
          <div class="zm-pick-grid" id="zmAllAreasGrid" style="max-height:55vh;overflow-y:auto;padding-right:4px;"></div>
        </div>
      </div>
    `;
    document.body.appendChild(d);

    document.querySelectorAll("[data-close]").forEach(b => { b.onclick = () => closeModal(b.getAttribute("data-close")); });
    ["zmLoginModal", "zmPostModal", "zmDetailModal", "zmDashModal", "zmAllAreasModal"].forEach(id => {
      document.getElementById(id).addEventListener("click", e => { if (e.target.id === id) closeModal(id); });
    });

    // Amenities toggle
    document.getElementById("zmAmenities").innerHTML = AMENITIES.map(a => `<span class="zm-chip" data-am="${esc(a)}">${esc(a)}</span>`).join("");
    document.querySelectorAll("[data-am]").forEach(ch => { ch.onclick = () => ch.classList.toggle("on"); });

    // OAuth buttons
    let provider = "google";
    document.getElementById("zmBtnGoogle").onclick = () => {
      provider = "google";
      if (appConfig.googleClientId && window.google && window.google.accounts) { window.google.accounts.id.prompt(); return; }
      document.getElementById("zmQuickAuthTitle").textContent = "Continue with Google";
      document.getElementById("zmQuickAuth").style.display = "block";
    };
    document.getElementById("zmBtnFb").onclick = () => {
      provider = "facebook";
      if (appConfig.facebookAppId && window.FB) {
        window.FB.login(r => {
          if (r.authResponse) {
            api("/api/auth/facebook", { method: "POST", body: JSON.stringify({ accessToken: r.authResponse.accessToken, userID: r.authResponse.userID }) })
              .then(finishLogin).catch(err => showToast(err.message));
          }
        }, { scope: "public_profile,email" });
        return;
      }
      document.getElementById("zmQuickAuthTitle").textContent = "Continue with Facebook";
      document.getElementById("zmQuickAuth").style.display = "block";
    };
    document.getElementById("zmAuthForm").addEventListener("submit", async e => {
      e.preventDefault();
      try {
        const res = await api(`/api/auth/${provider}`, {
          method: "POST",
          body: JSON.stringify({
            name: document.getElementById("zmAuthName").value,
            agency_name: document.getElementById("zmAuthAgency").value,
            email: document.getElementById("zmAuthEmail").value
          })
        });
        finishLogin(res);
      } catch (err) { showToast(err.message); }
    });

    document.getElementById("zmBack1").onclick = () => setStep(1);
    document.getElementById("zmBack2").onclick = () => setStep(2);

    // Multi-photo reader
    document.getElementById("zmPhotos").addEventListener("change", async e => {
      const files = Array.from(e.target.files || []).slice(0, 6);
      wizardState.images = [];
      const thumbs = document.getElementById("zmThumbs");
      thumbs.innerHTML = "";
      for (const f of files) {
        const data = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });
        wizardState.images.push({ name: f.name, data });
        thumbs.insertAdjacentHTML("beforeend", `<img src="${data}" alt="" />`);
      }
    });

    document.getElementById("zmPropForm").addEventListener("submit", async e => {
      e.preventDefault();
      try {
        const selectedAm = Array.from(document.querySelectorAll("[data-am].on")).map(x => x.getAttribute("data-am"));
        const isEdit = Boolean(wizardState.editId);
        const payload = {
          area: wizardState.area,
          category: wizardState.category,
          purpose: document.getElementById("zmPurpose").value,
          price: document.getElementById("zmPrice").value,
          title: document.getElementById("zmTitle").value,
          size: document.getElementById("zmSize").value,
          size_unit: document.getElementById("zmUnit").value,
          location_detail: document.getElementById("zmLocDetail").value,
          bedrooms: document.getElementById("zmBeds").value,
          bathrooms: document.getElementById("zmBaths").value,
          phone: document.getElementById("zmPhone").value,
          description: document.getElementById("zmDesc").value,
          amenities: selectedAm
        };
        if (wizardState.images.length || !isEdit) {
          payload.images = wizardState.images;
        }
        const res = await api(isEdit ? `/api/ads/${wizardState.editId}` : "/api/ads", {
          method: isEdit ? "PUT" : "POST",
          body: JSON.stringify(payload)
        });
        const editedArea = wizardState.area;
        const editedCat = wizardState.category;
        wizardState.editId = null;
        wizardState.images = [];
        e.target.reset();
        document.getElementById("zmThumbs").innerHTML = "";
        document.querySelectorAll("[data-am].on").forEach(x => x.classList.remove("on"));
        closeModal("zmPostModal");
        if (isEdit) {
          showToast("Property updated successfully!");
          if (typeof window.refreshListings === "function") window.refreshListings();
          else loadAds();
        } else {
          showToast(res.status === "pending" ? "Ad submitted for Admin approval!" : `Property live in ${editedArea} -> ${editedCat}!`);
          const same = pageCtx.area.toLowerCase() === editedArea.toLowerCase() && pageCtx.category.toLowerCase() === editedCat.toLowerCase();
          if (typeof window.refreshListings === "function" && pageCtx.area.toLowerCase() === editedArea.toLowerCase()) {
            window.refreshListings(editedCat);
          } else {
            window.location.href = getPageUrl(editedArea, editedCat);
          }
        }
      } catch (err) { showToast(err.message); }
    });

    document.querySelectorAll("[data-dtab]").forEach(btn => {
      btn.onclick = () => openDashboard(btn.getAttribute("data-dtab"));
    });
  }

  function finishLogin(res) {
    setAuth(res.token, res.user);
    closeModal("zmLoginModal");
    showToast(`Welcome, ${res.user.agency_name || res.user.name}!`);
    if (pendingPostAfterLogin) { pendingPostAfterLogin = false; handlePostClick(); }
  }

  function setStep(s) {
    wizardState.step = s;
    ["zmS1", "zmS2", "zmS3"].forEach((id, i) => { document.getElementById(id).style.display = (i + 1 === s) ? "block" : "none"; });
    ["zmP1", "zmP2", "zmP3"].forEach((id, i) => { document.getElementById(id).className = "zm-pill " + (i + 1 === s ? "active" : (i + 1 < s ? "done" : "")); });
    if (s === 1) {
      const renderStep1Grid = (q) => {
        const ql = String(q || "").trim().toLowerCase();
        const list = ql ? AREAS.filter(a => a.label.toLowerCase().includes(ql) || a.sub.toLowerCase().includes(ql) || a.id.toLowerCase().includes(ql)) : AREAS;
        document.getElementById("zmAreaGrid").innerHTML = list.map(a => `
          <button type="button" class="zm-pick ${wizardState.area === a.id ? 'selected' : ''}" data-za="${esc(a.id)}">
            <strong>${esc(a.label)}</strong><span>${esc(a.sub)}</span>
          </button>`).join("") || `<p style="grid-column:1/-1;color:#666;text-align:center;padding:12px;">No area found.</p>`;
        document.querySelectorAll("[data-za]").forEach(b => { b.onclick = () => { wizardState.area = b.getAttribute("data-za"); setStep(2); }; });
      };
      const s1Input = document.getElementById("zmStep1Search");
      if (s1Input) {
        s1Input.value = "";
        s1Input.oninput = () => renderStep1Grid(s1Input.value);
      }
      renderStep1Grid("");
    } else if (s === 2) {
      document.getElementById("zmAreaLbl").textContent = wizardState.area;
      document.getElementById("zmCatGrid").innerHTML = CATEGORIES.map(c => `
        <button type="button" class="zm-pick ${wizardState.category === c.id ? 'selected' : ''}" data-zc="${c.id}">
          <strong>${c.icon} ${esc(c.label)}</strong><span>${esc(wizardState.area)} ${esc(c.label)}</span>
        </button>`).join("");
      document.querySelectorAll("[data-zc]").forEach(b => { b.onclick = () => { wizardState.category = b.getAttribute("data-zc"); setStep(3); }; });
    } else {
      document.getElementById("zmPathLbl").textContent = `${wizardState.area}  >  ${wizardState.category}`;
    }
  }

  // ==================== FILTER BAR & LISTINGS ====================
  function injectFilterBar() {
    if (document.body.getAttribute("data-zameen-home") === "1") return;
    if (document.getElementById("zmFilterBar")) return;
    const bar = document.createElement("div");
    bar.id = "zmFilterBar";
    bar.className = "zm-filter-bar";
    bar.innerHTML = `
      <select id="zmFPurpose"><option value="All">Buy &amp; Rent</option><option value="For Sale">Buy (For Sale)</option><option value="For Rent">Rent</option></select>
      ${pageCtx.isHome ? `<select id="zmFArea"><option value="All">All Areas</option>${AREAS.map(a => `<option value="${a.id}">${a.label}</option>`).join("")}</select>` : ""}
      ${pageCtx.isHome ? `<select id="zmFCat"><option value="All">All Categories</option>${CATEGORIES.map(c => `<option value="${c.id}">${c.label}</option>`).join("")}</select>` : ""}
      <select id="zmFBeds"><option value="All">Any Beds</option><option>Studio</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
      <select id="zmFSort"><option value="newest">Sort: Featured / Newest</option><option value="price_asc">Price: Low to High</option><option value="price_desc">Price: High to Low</option></select>
      <input type="search" id="zmFQ" placeholder="Search phase, block, agency..." style="flex:1;min-width:170px;" />
      <button type="button" id="zmFApply">Search</button>
    `;
    const anchor = document.querySelector(".container") || document.body;
    anchor.parentNode.insertBefore(bar, anchor);
    document.getElementById("zmFApply").onclick = loadAds;
    ["zmFPurpose", "zmFArea", "zmFCat", "zmFBeds", "zmFSort"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.onchange = loadAds;
    });
  }

  function renderVideoPlayer(url, compact) {
    let raw = String(url || "").trim();
    if (!raw) return "";
    if (raw.includes("<")) {
      const m = raw.match(/src=["']([^"']+)["']/i);
      if (m && m[1]) raw = m[1].trim();
    }
    const h = compact ? "260px" : "340px";

    // Direct local or remote video file
    if (/^\/?images\//i.test(raw) || /\.(mp4|webm|mov|m4v|ogg|mkv)(\?|$)/i.test(raw)) {
      const srcUrl = raw.startsWith("images/") ? "/" + raw : raw;
      return `<video controls playsinline preload="metadata" style="width:100%;max-height:${compact ? '360px' : '480px'};border-radius:8px;background:#000;display:block;"><source src="${esc(srcUrl)}"></video>`;
    }

    // YouTube (watch, youtu.be, shorts, embed)
    const ytMatch = raw.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
      return `<iframe src="https://www.youtube.com/embed/${ytMatch[1]}" style="width:100%;height:${h};border:0;border-radius:8px;display:block;background:#000;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }

    // Facebook Video / Reel / Watch
    if (/facebook\.com|fb\.watch/i.test(raw)) {
      return `
        <div>
          <iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(raw)}&show_text=false&width=560" style="width:100%;height:${h};border:0;border-radius:8px;display:block;background:#000;" scrolling="no" frameborder="0" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
          <a href="${esc(raw)}" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;font-size:12px;font-weight:700;color:#1877f2;">Open Video on Facebook &rarr;</a>
        </div>`;
    }

    // Instagram Reel / Post
    const igMatch = raw.match(/instagram\.com\/(reel|p|tv)\/([^/?#]+)/i);
    if (igMatch) {
      return `
        <div>
          <iframe src="https://www.instagram.com/${igMatch[1].toLowerCase()}/${igMatch[2]}/embed/" style="width:100%;height:${compact ? '380px' : '460px'};border:0;border-radius:8px;display:block;background:#fff;" scrolling="no" frameborder="0" allowfullscreen></iframe>
          <a href="${esc(raw)}" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;font-size:12px;font-weight:700;color:#e1306c;">Open Video on Instagram &rarr;</a>
        </div>`;
    }

    // Generic external video link
    return `<a href="${esc(raw)}" target="_blank" rel="noopener" class="zm-primary" style="display:block;text-align:center;text-decoration:none;">&#9654; Watch Property Video</a>`;
  }

  function cardHtml(a) {
    loadedAdsMap[a.id] = a;
    const realPrice = (a.display_price && a.display_price !== "Call for Price") ? a.display_price : "";
    return `
      <div class="card zm-card" data-zm-ad="1">
        ${a.image_url ? `<div class="zm-img-wrap" data-open-ad="${a.id}">
          <img src="${esc(a.image_url)}" alt="${esc(a.title)}" loading="lazy" />
          ${a.badge || a.video_url ? `<div class="zm-tag-row">${a.badge ? `<span class="zm-tag zm-tag-hot">${esc(a.badge)}</span>` : ""}${a.video_url ? `<span class="zm-tag zm-tag-purpose">&#9654; VIDEO</span>` : ""}</div>` : ""}
        </div>` : (a.video_url ? `<div style="padding:8px 8px 0;">${renderVideoPlayer(a.video_url, true)}</div>` : (a.badge ? `<div style="padding:10px 12px 0;"><span class="zm-tag zm-tag-hot">${esc(a.badge)}</span></div>` : ""))}
        <div class="zm-body" style="padding:10px 12px;gap:6px;">
          ${realPrice ? `<div class="zm-price"><span>PKR</span>${esc(realPrice)}</div>` : ""}
          <div class="zm-title" data-open-ad="${a.id}">${esc(a.title)}</div>
          <div class="zm-footer" style="border-top:none;padding-top:6px;">
            <div class="zm-btns" style="width:100%;display:flex;gap:8px;">
              <button type="button" class="zm-btn-view" style="flex:1;" data-open-ad="${a.id}">View</button>
              ${a.wa_link ? `<a href="${esc(a.wa_link)}" class="zm-btn-wa" style="flex:1;text-align:center;" target="_blank" rel="noopener">WhatsApp</a>` : ""}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  async function loadAds() {
    try {
      const p = new URLSearchParams();
      const area = pageCtx.isHome ? (document.getElementById("zmFArea")?.value || "All") : pageCtx.area;
      const cat = pageCtx.isHome ? (document.getElementById("zmFCat")?.value || "All") : pageCtx.category;
      if (area !== "All") p.set("area", area);
      if (cat !== "All") p.set("category", cat);
      const purpose = document.getElementById("zmFPurpose")?.value;
      const beds = document.getElementById("zmFBeds")?.value;
      const sort = document.getElementById("zmFSort")?.value;
      const q = document.getElementById("zmFQ")?.value;
      if (purpose && purpose !== "All") p.set("purpose", purpose);
      if (beds && beds !== "All") p.set("beds", beds);
      if (sort) p.set("sort", sort);
      if (q && q.trim()) p.set("q", q.trim());

      const ads = await api("/api/ads?" + p.toString());
      if (pageCtx.isHome || pageCtx.area === "All" || pageCtx.category === "All") {
        const oldSec = document.getElementById("zmHomeSec");
        if (oldSec) oldSec.remove();
        document.querySelectorAll('[data-zm-ad="1"]').forEach(el => el.remove());
        return;
      } else {
        const container = document.querySelector(".container");
        if (container) {
          container.querySelectorAll('[data-zm-ad="1"]').forEach(el => el.remove());
          if (ads.length) container.insertAdjacentHTML("beforeend", ads.map(cardHtml).join(""));
        } else {
          let sec = document.getElementById("zmHomeSec");
          if (!ads.length) { if (sec) sec.remove(); return; }
          if (!sec) {
            sec = document.createElement("section");
            sec.id = "zmHomeSec";
            sec.className = "zm-home-section";
            sec.innerHTML = `<div class="zm-grid" id="zmHomeGrid"></div>`;
            const anchor = document.querySelector(".navbar") || document.body;
            if (anchor === document.body) document.body.appendChild(sec);
            else anchor.parentNode.insertBefore(sec, anchor.nextSibling);
          }
          document.getElementById("zmHomeGrid").innerHTML = ads.map(cardHtml).join("");
        }
      }
      bindCardEvents();
    } catch (e) {}
  }

  function bindCardEvents() {
    document.querySelectorAll("[data-open-ad]").forEach(el => {
      el.onclick = (e) => {
        if (e.target.closest("[data-save-ad]")) return;
        openDetail(Number(el.getAttribute("data-open-ad")));
      };
    });
    document.querySelectorAll("[data-save-ad]").forEach(btn => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        if (!getToken()) { openModal("zmLoginModal"); return; }
        const res = await api("/api/favorites/" + btn.getAttribute("data-save-ad"), { method: "POST" });
        btn.innerHTML = res.saved ? "&#9829;" : "&#9825;";
        showToast(res.saved ? "Saved to Favorites!" : "Removed from Favorites.");
      };
    });
  }

  function openDetail(id) {
    const a = loadedAdsMap[id];
    if (!a) return;
    const imgs = (a.images && a.images.length) ? a.images : [a.image_url];
    document.getElementById("zmDetailBody").innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <span class="zm-tag zm-tag-purpose">${esc(a.purpose)}</span>
        ${a.badge ? `<span class="zm-tag zm-tag-hot">${esc(a.badge)}</span>` : ""}
        ${a.seller_verified ? `<span class="zm-tag zm-tag-verified">&#10003; Verified Agency</span>` : ""}
      </div>
      <h2 style="font-size:22px;margin-bottom:4px;">${esc(a.title)}</h2>
      ${a.location_detail ? `<p style="font-size:13px;color:#555;">${esc(a.location_detail)}</p>` : ""}

      <div class="zm-detail-grid">
        <div>
          ${imgs[0] ? `<img id="zmMainPhoto" class="zm-main-img" src="${esc(imgs[0])}" alt="" />` : ""}
          ${imgs.length > 1 ? `<div class="zm-gallery-strip">${imgs.map((u, i) => `<img src="${esc(u)}" class="${i === 0 ? 'active' : ''}" data-gimg="${esc(u)}" />`).join("")}</div>` : ""}
          ${a.video_url ? `<div style="margin-top:12px;">${renderVideoPlayer(a.video_url, false)}</div>` : ""}
          <div style="margin-top:14px;">
            ${a.display_price && a.display_price !== "Call for Price" ? `<div class="zm-price" style="font-size:24px;"><span>PKR</span>${esc(a.display_price)}</div>` : ""}
            <div class="zm-specs" style="margin:10px 0;">
              ${a.bedrooms ? `<span>&#128716; ${esc(a.bedrooms)} Bedrooms</span>` : ""}
              ${a.bathrooms ? `<span>&#128705; ${esc(a.bathrooms)} Bathrooms</span>` : ""}
              ${a.size ? `<span>&#128208; ${esc(a.size)} ${esc(a.size_unit || '')}</span>` : ""}
            </div>
            ${a.amenities && a.amenities.length ? `<div class="zm-amenities-wrap" style="margin:10px 0;">${a.amenities.map(x => `<span class="zm-chip on">${esc(x)}</span>`).join("")}</div>` : ""}
            <p style="font-size:14px;color:#333;line-height:1.6;margin-top:10px;">${esc(a.description || "Contact the dealer for full property details and visit schedule.")}</p>
          </div>
        </div>
        <div style="background:#f6f8fa;padding:16px;border-radius:10px;border:1px solid #e2e6ea;">
          <strong style="font-size:15px;display:block;">${esc(a.agency_name || a.seller_name || 'Property Dealer')}</strong>
          <span style="font-size:12px;color:#555;display:block;margin-bottom:8px;">${a.seller_verified ? 'Verified Agency' : 'Property Dealer'}</span>
          ${a.phone ? `<div style="font-size:15px;font-weight:800;color:#141414;margin-bottom:10px;">&#128222; ${esc(a.phone)}</div>` : ""}
          ${a.wa_link ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;">
            <a href="${esc(a.wa_link)}" target="_blank" rel="noopener" class="zm-btn-wa" style="text-align:center;padding:10px;">WhatsApp</a>
            <a href="${esc(a.tel_link)}" class="zm-btn-call" style="text-align:center;padding:10px;">Call Now</a>
          </div>` : `<p style="font-size:12.5px;color:#666;margin-bottom:14px;">No WhatsApp number listed on this ad.</p>`}
          <hr style="border:none;border-top:1px solid #dde2e7;margin:12px 0;" />
          <strong style="font-size:13.5px;display:block;margin-bottom:8px;">Request a Call Back / Inquiry</strong>
          <form id="zmInqForm">
            <div class="zm-field"><input type="text" id="zmInqName" placeholder="Your Name" /></div>
            <div class="zm-field"><input type="text" id="zmInqPhone" placeholder="Your Phone / WhatsApp" /></div>
            <div class="zm-field"><textarea id="zmInqMsg" rows="2" placeholder="I am interested in this property..."></textarea></div>
            <button type="submit" class="zm-primary" style="width:100%;">Send Inquiry to Dealer</button>
          </form>
        </div>
      </div>
    `;
    document.querySelectorAll("[data-gimg]").forEach(img => {
      img.onclick = () => {
        document.getElementById("zmMainPhoto").src = img.getAttribute("data-gimg");
        document.querySelectorAll("[data-gimg]").forEach(x => x.classList.remove("active"));
        img.classList.add("active");
      };
    });
    document.getElementById("zmInqForm").onsubmit = async e => {
      e.preventDefault();
      try {
        await api("/api/inquiries", {
          method: "POST",
          body: JSON.stringify({
            ad_id: a.id,
            buyer_name: document.getElementById("zmInqName").value,
            buyer_phone: document.getElementById("zmInqPhone").value,
            message: document.getElementById("zmInqMsg").value
          })
        });
        e.target.reset();
        showToast("Inquiry sent to dealer!");
      } catch (err) { showToast(err.message); }
    };
    openModal("zmDetailModal");
  }

  async function openDashboard(tab) {
    openModal("zmDashModal");
    document.querySelectorAll("[data-dtab]").forEach(b => b.classList.toggle("active", b.getAttribute("data-dtab") === tab));
    const box = document.getElementById("zmDashContent");
    box.innerHTML = "<p style='color:#666;'>Loading...</p>";
    try {
      if (tab === "myads") {
        const ads = await api("/api/my-ads");
        myAdsCache = {};
        ads.forEach(a => { myAdsCache[a.id] = a; });
        box.innerHTML = ads.length ? ads.map(a => {
          const pricePart = (a.display_price && a.display_price !== "Call for Price") ? ` &bull; PKR ${esc(a.display_price)}` : "";
          return `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #eee;">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${a.image_url ? `<img src="${esc(a.image_url)}" style="width:68px;height:48px;object-fit:cover;border-radius:6px;flex-shrink:0;" />` : ""}
              <div style="min-width:0;">
                <strong>${esc(a.title)}</strong>
                <div style="font-size:12px;color:#555;">${esc(a.area)} &bull; ${esc(a.category)}${pricePart} &bull; Status: <strong>${esc(a.status)}</strong></div>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button class="zm-ghost" style="background:#141414;color:#fff;" data-edit-my="${a.id}">Edit</button>
              <button class="zm-ghost" style="color:#c62828;" data-del-my="${a.id}">Delete</button>
            </div>
          </div>
        `;
        }).join("") : "<p style='color:#666;'>No properties posted yet.</p>";
        document.querySelectorAll("[data-edit-my]").forEach(b => {
          b.onclick = () => openEditAd(myAdsCache[Number(b.getAttribute("data-edit-my"))]);
        });
        document.querySelectorAll("[data-del-my]").forEach(b => {
          b.onclick = async () => {
            if (!confirm("Delete this property?")) return;
            await api("/api/ads/" + b.getAttribute("data-del-my"), { method: "DELETE" });
            showToast("Property deleted.");
            openDashboard("myads");
            if (typeof window.refreshListings === "function") window.refreshListings();
            else loadAds();
          };
        });
      } else if (tab === "saved") {
        const favs = await api("/api/favorites");
        box.innerHTML = favs.length ? `<div class="zm-grid">${favs.map(cardHtml).join("")}</div>` : "<p style='color:#666;'>No saved properties yet.</p>";
        bindCardEvents();
      } else {
        const leads = await api("/api/my-leads");
        box.innerHTML = leads.length ? leads.map(l => `
          <div style="padding:10px 0;border-bottom:1px solid #eee;">
            <strong>${esc(l.buyer_name)}</strong> &bull; <a href="tel:${esc(l.buyer_phone)}" style="color:#33a137;font-weight:700;">${esc(l.buyer_phone)}</a>
            <div style="font-size:12.5px;color:#555;">Property: ${esc(l.ad_title)} (${esc(l.area)} - ${esc(l.category)})</div>
            ${l.message ? `<div style="font-size:13px;margin-top:4px;">"${esc(l.message)}"</div>` : ""}
          </div>
        `).join("") : "<p style='color:#666;'>No buyer inquiries received yet.</p>";
      }
    } catch (err) {
      box.innerHTML = `<p style='color:#c62828;'>${esc(err.message)}</p>`;
    }
  }

  async function initOAuth() {
    try {
      appConfig = await api("/api/config");
      if (appConfig.googleClientId) {
        const s = document.createElement("script");
        s.src = "https://accounts.google.com/gsi/client"; s.async = true;
        s.onload = () => {
          window.google.accounts.id.initialize({
            client_id: appConfig.googleClientId,
            callback: r => api("/api/auth/google", { method: "POST", body: JSON.stringify({ credential: r.credential }) }).then(finishLogin)
          });
          const gWrap = document.getElementById("zmGoogleRenderedBtn");
          if (gWrap) {
            window.google.accounts.id.renderButton(gWrap, { theme: "outline", size: "large", width: 340, text: "continue_with" });
            const fallbackG = document.getElementById("zmBtnGoogle");
            if (fallbackG) fallbackG.style.display = "none";
          }
          if (!getToken()) {
            try { window.google.accounts.id.prompt(); } catch (e) {}
          }
        };
        document.head.appendChild(s);
      }
      if (appConfig.facebookAppId) {
        const s = document.createElement("script");
        s.src = "https://connect.facebook.net/en_US/sdk.js"; s.async = true;
        s.onload = () => window.FB.init({ appId: appConfig.facebookAppId, cookie: true, version: "v19.0" });
        document.head.appendChild(s);
      }
    } catch (e) {}
  }

  window.ZameenPortal = {
    loadCustomHomeAds: async function (opts = {}) {
      try {
        const p = new URLSearchParams();
        if (opts.area && opts.area !== "All") p.set("area", opts.area);
        if (opts.category && opts.category !== "All") p.set("category", opts.category);
        if (opts.purpose && opts.purpose !== "All") p.set("purpose", opts.purpose);
        if (opts.beds && opts.beds !== "All") p.set("beds", opts.beds);
        if (opts.sort) p.set("sort", opts.sort);
        if (opts.q && opts.q.trim()) p.set("q", opts.q.trim());
        const ads = await api("/api/ads?" + p.toString());
        const grid = document.getElementById("zmHomeGrid");
        if (!grid) return;
        grid.innerHTML = ads.length
          ? ads.map(cardHtml).join("")
          : `<div style="grid-column:1/-1;background:#fff;padding:28px;border-radius:10px;border:1px solid #e3e7ec;text-align:center;">
               <p style="font-size:15px;color:#444;margin-bottom:12px;">No properties posted in this filter yet.</p>
               <button type="button" class="zm-primary" onclick="document.getElementById('zmPostBtn').click()">Post My Ad</button>
             </div>`;
        bindCardEvents();
      } catch (e) {}
    }
  };

  function boot() {
    injectStyles();
    injectModals();
    renderHeaderControls();
    initOAuth();
    if (document.body.getAttribute("data-zameen-home") !== "1") {
      loadAds();
    } else if (typeof window.runHomeListings === "function") {
      window.runHomeListings();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();