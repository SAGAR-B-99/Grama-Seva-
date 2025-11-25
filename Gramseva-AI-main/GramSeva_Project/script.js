// --- DATASETS (Simulating Backend Data) ---

// 1. Language Dictionary
const translations = {
    en: {
        heroTitle: "Empowering Rural India",
        heroSubtitle: "Bridging the gap between government benefits and emergency health resources for every village.",
        btnScheme: "Find Schemes",
        btnHealth: "Emergency Help",
        schemeHeader: "Government Schemes",
        healthHeader: "Life Saver Tracker"
    },
    hi: {
        heroTitle: "ग्रामीण भारत का सशक्तिकरण",
        heroSubtitle: "हर गांव के लिए सरकारी लाभ और आपातकालीन स्वास्थ्य संसाधनों के बीच की खाई को पाटना।",
        btnScheme: "योजनाएं खोजें",
        btnHealth: "आपातकालीन सहायता",
        schemeHeader: "सरकारी योजनाएं",
        healthHeader: "जीवन रक्षक ट्रैकर"
    },
    ka: {
        heroTitle: "ಗ್ರಾಮೀಣ ಭಾರತದ ಸಬಲೀಕರಣ",
        heroSubtitle: "ಪ್ರತಿ ಹಳ್ಳಿಗೂ ಸರ್ಕಾರಿ ಸವಲತ್ತುಗಳು ಮತ್ತು ತುರ್ತು ಆರೋಗ್ಯ ಸಂಪನ್ಮೂಲಗಳನ್ನು ತಲುಪಿಸುವುದು.",
        btnScheme: "ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
        btnHealth: "ತುರ್ತು ಸಹಾಯ",
        schemeHeader: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
        healthHeader: "ಜೀವ ರಕ್ಷಕ ಟ್ರ್ಯಾಕರ್"
    }
};

// 2. Schemes Data
const schemesData = [
    {
        id: 1,
        title: { en: "Pradhan Mantri Awas Yojana", hi: "प्रधानमंत्री आवास योजना", ka: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ" },
        desc: { en: "Housing for all by 2025. Subsidies for building pucca houses.", hi: "2025 तक सभी के लिए आवास। पक्के मकान बनाने के लिए सब्सिडी।", ka: "2025 ರ ವೇಳೆಗೆ ಎಲ್ಲರಿಗೂ ವಸತಿ. ಪಕ್ಕಾ ಮನೆಗಳನ್ನು ನಿರ್ಮಿಸಲು ಸಹಾಯಧನ." },
        link: "https://pmaymis.gov.in/"
    },
    {
        id: 2,
        title: { en: "Kisan Credit Card", hi: "किसान क्रेडिट कार्ड", ka: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್" },
        desc: { en: "Low interest loans for farmers to buy seeds and fertilizers.", hi: "किसानों को बीज और खाद खरीदने के लिए कम ब्याज पर ऋण।", ka: "ರೈತರಿಗೆ ಬೀಜ ಮತ್ತು ರಸಗೊಬ್ಬರ ಖರೀದಿಸಲು ಕಡಿಮೆ ಬಡ್ಡಿ ಸಾಲ." },
        link: "https://www.myscheme.gov.in/"
    },
    {
        id: 3,
        title: { en: "Ayushman Bharat", hi: "आयुष्मान भारत", ka: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್" },
        desc: { en: "Free health insurance coverage up to ₹5 Lakhs per family.", hi: "प्रति परिवार ₹5 लाख तक का मुफ्त स्वास्थ्य बीमा कवरेज।", ka: "ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ಆರೋಗ್ಯ ವಿಮೆ." },
        link: "https://pmjay.gov.in/"
    }
];

// 3. Health Resources Data
const resourcesData = [
    { name: "Community Health Center", type: "Blood", group: "O+", units: 5, location: "Village North, Dist 4", contact: "9876543210", lat: 12.97, lng: 77.59 },
    { name: "Rural District Hospital", type: "Oxygen", group: "N/A", units: 12, location: "Main Market, Zone 2", contact: "9123456789", lat: 13.00, lng: 77.60 },
    { name: "Seva Trust Blood Bank", type: "Blood", group: "AB-", units: 2, location: "Old Road, Near Temple", contact: "8888888888", lat: 12.90, lng: 77.50 },
    { name: "Emergency Oxygen Depot", type: "Oxygen", group: "N/A", units: 50, location: "Highway Junction", contact: "7777777777", lat: 12.95, lng: 77.65 },
    { name: "Govt Clinic", type: "Blood", group: "B+", units: 8, location: "East Block", contact: "9999911111", lat: 12.98, lng: 77.55 }
];

// --- LOGIC FUNCTIONS ---

// 1. Render Schemes based on Language
function renderSchemes(lang) {
    const container = document.getElementById('schemesContainer');
    container.innerHTML = ''; // Clear current content

    schemesData.forEach(scheme => {
        const card = `
            <div class="bg-white p-6 rounded-xl shadow hover:shadow-lg transition border-l-4 border-green-500 fade-in">
                <h3 class="text-xl font-bold text-green-900 mb-2">${scheme.title[lang]}</h3>
                <p class="text-gray-600 mb-4">${scheme.desc[lang]}</p>
                <a href="${scheme.link}" target="_blank" class="text-green-600 font-semibold hover:underline">
                    Check Eligibility <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        container.innerHTML += card;
    });
}

// 2. Render Health Resources
function renderResources(data) {
    const container = document.getElementById('resourcesContainer');
    container.innerHTML = '';

    if(data.length === 0) {
        container.innerHTML = `<div class="text-center col-span-2 text-gray-500 p-4">No resources found matching your criteria.</div>`;
        return;
    }

    data.forEach(item => {
        // Create Google Maps Link using coordinates
        const mapLink = `https://www.google.com/maps/search/?api=1&query=${item.lat},${item.lng}`;
        
        const badgeColor = item.type === 'Blood' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800';

        const card = `
            <div class="bg-white p-5 rounded-xl shadow border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 fade-in">
                <div>
                    <div class="flex items-center gap-2 mb-1">
                        <span class="px-2 py-1 rounded text-xs font-bold ${badgeColor}">${item.type}</span>
                        ${item.group !== 'N/A' ? `<span class="px-2 py-1 rounded text-xs font-bold bg-gray-200">${item.group}</span>` : ''}
                    </div>
                    <h4 class="text-lg font-bold text-gray-800">${item.name}</h4>
                    <p class="text-sm text-gray-500"><i class="fas fa-map-marker-alt"></i> ${item.location}</p>
                    <p class="text-sm font-bold text-green-600 mt-1">Available: ${item.units} Units</p>
                </div>
                <div class="flex flex-col gap-2 w-full md:w-auto">
                    <a href="tel:${item.contact}" class="bg-gray-800 text-white px-4 py-2 rounded text-center hover:bg-gray-900 transition text-sm">
                        <i class="fas fa-phone"></i> Call
                    </a>
                    <a href="${mapLink}" target="_blank" class="bg-red-600 text-white px-4 py-2 rounded text-center hover:bg-red-700 transition text-sm">
                        <i class="fas fa-location-arrow"></i> Track
                    </a>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

// 3. Filtering Logic
function filterResources() {
    const typeVal = document.getElementById('resourceType').value;
    const groupVal = document.getElementById('bloodGroup').value;

    const filtered = resourcesData.filter(item => {
        const typeMatch = typeVal === 'all' || item.type === typeVal;
        // If searching for oxygen, ignore blood group. If blood, check group.
        const groupMatch = typeVal === 'Oxygen' || groupVal === '' || item.group === groupVal;
        return typeMatch && groupMatch;
    });

    renderResources(filtered);
}

// --- EVENT LISTENERS ---

// Language Switcher
document.getElementById('languageSelect').addEventListener('change', (e) => {
    const lang = e.target.value;
    
    // Update Static Text in UI
    document.getElementById('heroTitle').innerText = translations[lang].heroTitle;
    document.getElementById('heroSubtitle').innerText = translations[lang].heroSubtitle;
    document.getElementById('btnScheme').innerText = translations[lang].btnScheme;
    document.getElementById('btnHealth').innerText = translations[lang].btnHealth;
    document.getElementById('schemeHeader').innerText = translations[lang].schemeHeader;
    document.getElementById('healthHeader').innerText = translations[lang].healthHeader;

    // Re-render Schemes with new language
    renderSchemes(lang);
});

// Search Button Click
document.getElementById('searchBtn').addEventListener('click', filterResources);

// --- INITIALIZATION ---
// Run on load
renderSchemes('en');
renderResources(resourcesData);