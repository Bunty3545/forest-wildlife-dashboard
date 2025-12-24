import mongoose from "mongoose";
import dotenv from "dotenv";
import Observation from "./models/Observation.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/forestDB";

const fakeData = [
    // --- ENDANGERED ---
    {
        species: "Bengal Tiger",
        description: "A dominant male walking across the jeep track.",
        location: "Bandhavgarh National Park",
        coordinates: { lat: 23.6847, lng: 81.0416 },
        image: "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Asiatic Lion",
        description: "Pride of lions resting under the shade of an Acacia tree.",
        location: "Gir National Park",
        coordinates: { lat: 21.1243, lng: 70.8242 },
        image: "https://plus.unsplash.com/premium_photo-1664302706067-947bee391a58?q=80&w=985&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Red Panda",
        description: "Hidden among the bamboo thickets, very elusive.",
        location: "Singalila National Park",
        coordinates: { lat: 27.1070, lng: 88.0820 },
        image: "https://plus.unsplash.com/premium_photo-1695717076798-404f76f121da?q=80&w=1191&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Nilgiri Tahr",
        description: "Scaling the steep cliffs of the Western Ghats.",
        location: "Eravikulam National Park",
        coordinates: { lat: 10.2000, lng: 77.0500 },
        image: "https://plus.unsplash.com/premium_photo-1664302728159-60aaaab63653?q=80&w=982&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Lion-tailed Macaque",
        description: "A troop moving through the canopy.",
        location: "Silent Valley National Park",
        coordinates: { lat: 11.1333, lng: 76.4333 },
        image: "https://plus.unsplash.com/premium_photo-1664302819780-381ca2453c44?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Great Indian Bustard",
        description: "Walking majestically in the desert grasslands.",
        location: "Desert National Park",
        coordinates: { lat: 26.9157, lng: 70.9083 },
        image: "https://media.istockphoto.com/id/2172634946/photo/great-indian-bustard-male-captured-at-thar-desert-rajasthan.jpg?s=1024x1024&w=is&k=20&c=UrUBWh7t74aUW5WNqll7my53tyYmo1kndKfY4_lfWb4=",
        status: "pending",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Wild Water Buffalo",
        description: "Wallowing in the muddy waters.",
        location: "Kaziranga National Park",
        coordinates: { lat: 26.5775, lng: 93.1711 },
        image: "https://plus.unsplash.com/premium_photo-1664304428436-111eca44df32?q=80&w=1185&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Gangetic Dolphin",
        description: "Surfaced briefly in the river Ganges.",
        location: "Vikramshila Gangetic Dolphin Sanctuary",
        coordinates: { lat: 25.2600, lng: 87.0200 },
        image: "https://images.unsplash.com/photo-1711600927260-401430c10888?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "pending",
        conservationStatus: "Endangered",
        userId: new mongoose.Types.ObjectId(),
    },

    // --- VULNERABLE ---
    {
        species: "Snow Leopard",
        description: "The ghost of the mountains, sighted near a kill.",
        location: "Hemis National Park",
        coordinates: { lat: 33.7700, lng: 77.4000 },
        image: "https://plus.unsplash.com/premium_photo-1664303899642-88b294481198?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "one-horned-rhino",
        description: "Huge male guarding its territory.",
        location: "Manas National Park",
        coordinates: { lat: 26.6594, lng: 91.0011 },
        image: "https://plus.unsplash.com/premium_photo-1661828159832-19d8340f8e09?q=80&w=1164&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Indian Leopard",
        description: "Camouflaged perfectly in the dry deciduous forest.",
        location: "Sariska Tiger Reserve",
        coordinates: { lat: 27.3200, lng: 76.4300 },
        image: "https://plus.unsplash.com/premium_photo-1661906061070-876e73beed12?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Gaur (Indian Bison)",
        description: "A large herd grazing in the meadow.",
        location: "Nagarhole National Park",
        coordinates: { lat: 12.0314, lng: 76.1207 },
        image: "https://plus.unsplash.com/premium_photo-1664302664234-cb05f1252fb5?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Sloth Bear",
        description: "Busy digging for termites near a mound.",
        location: "Satpura National Park",
        coordinates: { lat: 22.4500, lng: 78.1000 },
        image: "https://plus.unsplash.com/premium_photo-1661963596392-23c9c11ad53c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Sambar Deer",
        description: "Alert female warning the herd.",
        location: "Ranthambore National Park",
        coordinates: { lat: 26.0173, lng: 76.5026 },
        image: "https://plus.unsplash.com/premium_photo-1664299912412-96ea5993ff6f?q=80&w=724&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "King Cobra",
        description: "A massive King Cobra crossing the trail.",
        location: "Agumbe Rainforest",
        coordinates: { lat: 13.5000, lng: 75.0800 },
        image: "https://plus.unsplash.com/premium_photo-1661897154120-5b27cd6a0bd5?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "pending",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Barasingha",
        description: "Swamp deer spotted in the wetlands.",
        location: "Kanha National Park",
        coordinates: { lat: 22.3333, lng: 80.6000 },
        image: "https://images.unsplash.com/photo-1641437316042-2e1e65fa84f3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Vulnerable",
        userId: new mongoose.Types.ObjectId(),
    },

    // --- PROTECTED / LEAST CONCERN ---
    {
        species: "Indian Elephant",
        description: "Elephant calf playing in the water.",
        location: "Periyar National Park",
        coordinates: { lat: 9.6031, lng: 77.1615 },
        image: "https://plus.unsplash.com/premium_photo-1661836203112-2e401575c0af?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "pending",
        conservationStatus: "Protected",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Indian Peafowl",
        description: "Male peacock dancing in the rain.",
        location: "Sariska Tiger Reserve",
        coordinates: { lat: 27.3200, lng: 76.4300 },
        image: "https://plus.unsplash.com/premium_photo-1694270553677-22680efa4d56?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Protected",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Spotted Deer (Chital)",
        description: "Large herd grazing peacefully.",
        location: "Jim Corbett National Park",
        coordinates: { lat: 29.5300, lng: 78.7747 },
        image: "https://images.unsplash.com/photo-1761627067698-c7538633d4b6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Protected",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Blackbuck",
        description: "Fast-moving antelopes in the open plains.",
        location: "Velavadar National Park",
        coordinates: { lat: 22.0300, lng: 72.0300 },
        image: "https://plus.unsplash.com/premium_photo-1668941763692-2e6a145b2910?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Protected",
        userId: new mongoose.Types.ObjectId(),
    },
    {
        species: "Langur",
        description: "Sitting on a temple ruin.",
        location: "Ranthambore National Park",
        coordinates: { lat: 26.0173, lng: 76.5026 },
        image: "https://images.unsplash.com/photo-1669908057654-bac6cdbbcb43?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        status: "approved",
        conservationStatus: "Protected",
        userId: new mongoose.Types.ObjectId(),
    }
];

mongoose.connect(MONGO_URI)
    .then(async () => {
        console.log("✅ Connected to Local DB");

        // Optional: Clear snippets if you want fresh data every time
        await Observation.deleteMany({});
        console.log("🗑️ Cleared old data");

        // Insert Fake Data
        const result = await Observation.insertMany(fakeData);
        console.log(`🎉 Successfully added ${result.length} new observations (20+ Items)!`);

        process.exit();
    })
    .catch(err => {
        console.error("❌ Error:", err);
        process.exit(1);
    });
