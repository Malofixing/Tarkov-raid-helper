// Game data. Checked 2027-01-02, patch 1.4.0.1.
// Hideout levels and map names: json.tarkov.dev. Collector: json.tarkov.dev, cross-checked with public item lists.
// Season task names and order: tarkov-changes.com/season. See docs/ for details.
const MAPS = ["Customs", "Woods", "Interchange", "Reserve", "Shoreline", "Lighthouse", "Streets of Tarkov", "Ground Zero", "Factory", "The Lab", "The Labyrinth", "Icebreaker", "Terminal", "End of the Line"];

const SEASON = {
  name: "UNTAR Control",
  tasks: ["Peace Begins with Me", "Lay the Cable", "Rerouting...", "Decapitate the Hydra", "In and Out (Skier)", "Full Disclosure", "Vanguard", "Radio Silence", "Roll Call", "Battlefield Grapevine - Part 1", "Battlefield Grapevine - Part 2", "Crisis of Confidence", "Counterattack", "Winter Fishing", "Field Tribunal", "Damage Control"]
};

const HIDEOUT = { "Air Filtering Unit": 1, "Bitcoin Farm": 3, "Booze Generator": 1, "Cultist Circle": 1, "Defective Wall": 6, "Gear Rack": 3, "Generator": 3, "Gym": 1, "Hall of Fame": 3, "Heating": 3, "Illumination": 3, "Intelligence Center": 3, "Lavatory": 3, "Library": 1, "Medstation": 3, "Nutrition Unit": 3, "Rest Space": 3, "Scav Case": 1, "Security": 3, "Shooting Range": 3, "Solar Power": 1, "Stash": 4, "Vents": 3, "Water Collector": 3, "Weapon Rack": 3, "Workbench": 3 };

const COLLECTOR = ["#FireKlean gun lube", "42 Signature Blend English Tea", "Antique axe", "Axel parrot figurine", "Baddie's red beard", "BakeEzy cook book", "Battered antique book", "BEAR Buddy plush toy", "Bottle of YMXC water", "Can of Dr. Lupo's coffee beans", "Can of GigaBeef meat", "Can of RatCola soda", "Deadlyslob's beard oil", "DesmondPilak CD", "Domontovich ushanka hat", "DRD body armor", "Dunduk floppy disk", "Fake mustache", "French bakery baguette", "Gingy keychain", "Glorious E mask", "Golden 1GPhone smartphone", "Golden egg", "Inseq gas pipe wrench", "JohnB Liquid DNB glasses", "LM KC-130 model aircraft", "Loot Lord plushie", "LVNDMARK's rat poison", "Mazoni golden dumbbell", "Missam forklift key", "Nut Sack balaclava", "Pestily plague mask", "Press pass (issued for NoiceGuy)", "Raven figurine", "SheefGG piggy bank", "Shroud half-mask", "Silver Badge", "Smoke balaclava", "Tamatthi kunai knife replica", "Tigzresq splint", "Veritas guitar pick", "Video cassette with the Cyborg Killer movie", "Viibiin sneaker", "WZ Wallet"];

// First public version stored ticks by position. Used only to convert those saves and exports.
const V1 = {
  tasks: ["Peace Begins with Me", "Lay the Cable", "Rerouting...", "Decapitate the Hydra", "In and Out (Skier)", "Full Disclosure", "Vanguard"],
  hideout: ["Stash", "Generator", "Medstation", "Nutrition Unit", "Lavatory", "Workbench", "Shooting Range", "Bitcoin Farm", "Scav Case", "Library"],
  collector: [null, "Antique axe", "Battered antique book", "#FireKlean gun lube", null, "Silver Badge", "Deadlyslob's beard oil", "Golden 1GPhone smartphone", null, null, "Fake mustache", null, null, "Press pass (issued for NoiceGuy)", null, null, null, "JohnB Liquid DNB glasses", "Baddie's red beard", "Can of Dr. Lupo's coffee beans", "Glorious E mask", null]
};
