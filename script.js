// Bengaluru Landmarks Explorer
// CSE 310 - Module 3: GIS Mapping

// Define a different colour for each landmark category
const categoryColors = {
    park: "#16a34a",
    museum: "#2563eb",
    temple: "#ea580c",
    historical: "#9333ea"
};

// Bengaluru city center coordinates
const bengaluruLatitude = 12.9716;
const bengaluruLongitude = 77.5946;

// Create and initialize the interactive map
const map = L.map("map").setView(
    [bengaluruLatitude, bengaluruLongitude],
    12
);

// Add OpenStreetMap tiles to the map
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Bengaluru landmark dataset
// Each landmark contains a name, coordinates,
// category and a short description.

const landmarks = [

    // Parks
    {
        name: "Cubbon Park",
        latitude: 12.9763,
        longitude: 77.5929,
        category: "park",
        description: "A large green park in central Bengaluru."
    },
    {
        name: "Lalbagh Botanical Garden",
        latitude: 12.9507,
        longitude: 77.5848,
        category: "park",
        description: "A botanical garden famous for its glasshouse."
    },
    {
        name: "Freedom Park",
        latitude: 12.9787,
        longitude: 77.5803,
        category: "park",
        description: "A public park developed from a former prison."
    },
    {
        name: "Bugle Rock Park",
        latitude: 12.9437,
        longitude: 77.5694,
        category: "park",
        description: "A park known for its ancient rock formations."
    },
    {
        name: "JP Park",
        latitude: 13.0396,
        longitude: 77.5550,
        category: "park",
        description: "A recreational park with gardens and walking paths."
    },

    // Museums
    {
        name: "Visvesvaraya Museum",
        latitude: 12.9755,
        longitude: 77.5963,
        category: "museum",
        description: "A museum dedicated to science and technology."
    },
    {
        name: "Government Museum",
        latitude: 12.9747,
        longitude: 77.5962,
        category: "museum",
        description: "A museum displaying historical and archaeological objects."
    },
    {
        name: "HAL Aerospace Museum",
        latitude: 12.9548,
        longitude: 77.6805,
        category: "museum",
        description: "A museum showcasing Indian aviation history."
    },
    {
        name: "National Gallery of Modern Art",
        latitude: 12.9898,
        longitude: 77.5881,
        category: "museum",
        description: "A gallery featuring modern Indian artwork."
    },
    {
        name: "Museum of Art and Photography",
        latitude: 12.9749,
        longitude: 77.5968,
        category: "museum",
        description: "A museum featuring art, photography and culture."
    },

    // Temples
    {
        name: "ISKCON Temple",
        latitude: 13.0098,
        longitude: 77.5511,
        category: "temple",
        description: "A famous temple dedicated to Lord Krishna."
    },
    {
        name: "Bull Temple",
        latitude: 12.9433,
        longitude: 77.5687,
        category: "temple",
        description: "A historic temple famous for its large Nandi statue."
    },
    {
        name: "Gavi Gangadhareshwara Temple",
        latitude: 12.9482,
        longitude: 77.5627,
        category: "temple",
        description: "An ancient rock-cut cave temple."
    },
    {
        name: "Banashankari Temple",
        latitude: 12.9173,
        longitude: 77.5735,
        category: "temple",
        description: "A well-known temple dedicated to Goddess Banashankari."
    },
    {
        name: "Ragigudda Anjaneya Temple",
        latitude: 12.9165,
        longitude: 77.5924,
        category: "temple",
        description: "A popular hilltop temple dedicated to Lord Hanuman."
    },

    // Historical places
    {
        name: "Bangalore Palace",
        latitude: 12.9987,
        longitude: 77.5920,
        category: "historical",
        description: "A royal palace known for its impressive architecture."
    },
    {
        name: "Tipu Sultan's Summer Palace",
        latitude: 12.9594,
        longitude: 77.5737,
        category: "historical",
        description: "A historic palace associated with Tipu Sultan."
    },
    {
        name: "Bangalore Fort",
        latitude: 12.9622,
        longitude: 77.5761,
        category: "historical",
        description: "A surviving historic fort in Bengaluru."
    },
    {
        name: "Vidhana Soudha",
        latitude: 12.9797,
        longitude: 77.5906,
        category: "historical",
        description: "An important government building in Karnataka."
    },
    {
        name: "Attara Kacheri",
        latitude: 12.9779,
        longitude: 77.5921,
        category: "historical",
        description: "A historic red building housing the Karnataka High Court."
    }
];

// Store all landmark markers in a layer group
const markerLayer = L.layerGroup().addTo(map);

// Display landmarks based on the selected category
function displayLandmarks(selectedCategory = "all") {

    // Remove previously displayed markers
    markerLayer.clearLayers();

    // Loop through the landmark dataset
    for (const landmark of landmarks) {

        // Check whether the landmark matches the category
        if (
            selectedCategory === "all" ||
            landmark.category === selectedCategory
        ) {

            /// Create a coloured marker based on the landmark category
            const marker = L.circleMarker([
                landmark.latitude,
                landmark.longitude
            ], {
                radius: 9,
                color: "#ffffff",
                weight: 2,
                fillColor: categoryColors[landmark.category],
                fillOpacity: 0.9
            });

            // Add an information popup to the marker
            marker.bindPopup(`
                <h3>${landmark.name}</h3>
                <p><strong>Category:</strong> ${landmark.category}</p>
                <p>${landmark.description}</p>
            `);

            // Add the marker to the map
            marker.addTo(markerLayer);
        }
    }
}

// Display all landmarks when the website loads
displayLandmarks();
// Get the category dropdown from the HTML page
const categoryDropdown = document.getElementById("category");

// Update the map when the user selects a category
function handleCategoryChange() {

    // Get the selected category
    const selectedCategory = categoryDropdown.value;

    // Display only the matching landmarks
    displayLandmarks(selectedCategory);
}

// Listen for changes in the category dropdown
categoryDropdown.addEventListener(
    "change",
    handleCategoryChange
);
