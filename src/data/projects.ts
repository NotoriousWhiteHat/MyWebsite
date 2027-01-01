export interface Project {
  title: string;
  image: string;
  universeId: string;
  /** Static fallback for visits, e.g. "69.0M" */
  visits: string;
  /** Baseline peak CCU */
  peakCcu: number;
  role: string;
  gameLink: string;
  groupLink?: string;
}

export const workedWith = [
  { name: "Misfits", url: "https://misfitsgaming.gg/" },
  { name: "Chartis", url: "https://www.chartis.gg/" },
  { name: "Indigo", url: "https://www.indg.vc/" },
  { name: "Voldex", url: "https://voldex.com/" },
  { name: "Cruz", url: "https://www.youtube.com/@Cruz" },
];

/** The game's own thumbnail, straight from Roblox. Nothing to upload, and it follows the game when it changes. */
const robloxArt = (universeId: string) => `/.netlify/functions/game-art?id=${universeId}`;

export const projects: Project[] = [
  {
    title: "TNT Sandbox",
    image: "https://i.imgur.com/hY6DXgY.png",
    universeId: "10278375047",
    visits: "2.3B",
    peakCcu: 7400,
    role: "Worked as main scripter",
    gameLink: "https://www.roblox.com/games/117430576240550/TNT-Sandbox",
    groupLink: "https://www.roblox.com/communities/275883088/Toes-on-Fire-Games"
  },
  {
    title: "+1 Tongue Swing👅",
    image: "https://files.catbox.moe/mu4uhr.png",
    universeId: "10769548457",
    visits: "2.3B",
    peakCcu: 2500,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/126818665690549/1-Tongue-Swing",
    groupLink: "https://www.roblox.com/communities/260417653/Spinning-Top-Games"
  },
  {
    title: "PlaneNG",
    image: "https://files.catbox.moe/uqqswh.png",
    universeId: "10778253508",
    visits: "2.3B",
    peakCcu: 4400,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/137950688280108/PlaneNG",
    groupLink: "https://www.roblox.com/communities/599717344/pull-up-terrain-terrain"
  },
  {
    title: "Lucky Islands",
    image: "https://i.imgur.com/s478CUs.png",
    universeId: "6147671296",
    visits: "2.3B",
    peakCcu: 22000,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/18134283205/Lucky-Islands",
    groupLink: "https://www.roblox.com/communities/34486264/We-Love-Game-s"
  },
  {
    title: "Throw Key for Cars",
    image: "https://i.imgur.com/k6P8vUt.png",
    universeId: "10773711031",
    visits: "2.3B",
    peakCcu: 17000,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/115599018087832/Throw-Key-for-Cars",
    groupLink: "https://www.roblox.com/communities/362399052/VEGA-TRUTH"
  },
  {
    title: "Dino Playground",
    image: "https://i.imgur.com/vDAS9PZ.png",
    universeId: "10775916991",
    visits: "2.3B",
    peakCcu: 1100,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/105224082851276/Dino-Playground",
    groupLink: "https://www.roblox.com/communities/948396541/Dino-Playground"
  },
  {
    title: "They Remember You",
    image: "https://i.imgur.com/iI7K9ra.png",
    universeId: "10774498904",
    visits: "—",
    peakCcu: 16700,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/82741672823049/They-remember-you",
    groupLink: "https://www.roblox.com/communities/387970534/Horror-Birds#!/about"
  },
  {
    title: "Fishing Deeper",
    image: robloxArt("10789829779"),
    universeId: "10789829779",
    visits: "770.7K",
    peakCcu: 2452,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/108135871122210/Fishing-Deeper",
    groupLink: "https://www.roblox.com/communities/890870294/Fishing-so-Deep"
  },
  {
    title: "Survive A Hurricane",
    image: robloxArt("10778910269"),
    universeId: "10778910269",
    visits: "818.3K",
    peakCcu: 3642,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/104669486167024/Survive-A-Hurricane",
    groupLink: "https://www.roblox.com/communities/551220955/fun-destructive-stuff"
  },
  {
    title: "Build a Mechanic Shop",
    image: robloxArt("10780881474"),
    universeId: "10780881474",
    visits: "1.0M",
    peakCcu: 2222,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/124722876362347/Build-a-Mechanic-Shop",
    groupLink: "https://www.roblox.com/communities/396385228/Red-Sea-Games"
  },
  {
    title: "Destroy Planets for Powers",
    image: "https://i.imgur.com/57nPid1.png",
    universeId: "10778768941",
    visits: "—",
    peakCcu: 19300,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/77455314188256/Destroy-Planets-for-Powers",
    groupLink: "https://www.roblox.com/communities/252738393/Busted-Bricks-Studios#!/about"
  },
  {
    title: "THE WOODS",
    image: "https://i.imgur.com/j23EwrG.png",
    universeId: "10773549401",
    visits: "—",
    peakCcu: 3500,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/96893966526758/THE-WOODS",
    groupLink: "https://www.roblox.com/communities/132546517/Indaru-Interactive#!/about"
  },
  {
    title: "Backrooms: 1000 Levels",
    image: "https://i.imgur.com/OUXwoea.png",
    universeId: "10773746053",
    visits: "—",
    peakCcu: 2800,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/72100677148649/Backrooms-1000-Levels",
    groupLink: "https://www.roblox.com/communities/413492975/D-B-P-Studios#!/about"
  },
  {
    title: "Throw Bananas for Lethal Apes",
    image: "https://i.imgur.com/Vbf4KLt.png",
    universeId: "10780081938",
    visits: "—",
    peakCcu: 735,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/75952057452380/Throw-Bananas-for-Lethal-Apes",
    groupLink: "https://www.roblox.com/communities/878909550/Anime-Throw-games#!/about"
  },
  {
    title: "Build an AI",
    image: "https://i.imgur.com/jSmglDW.png",
    universeId: "10776505075",
    visits: "—",
    peakCcu: 86000,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/125668991074299/Build-an-AI",
    groupLink: "https://www.roblox.com/communities/462910444/dog-go-brrrrr#!/about"
  },
  {
    title: "Steal with Spider Arms🕷️",
    image: "https://i.imgur.com/nZEB9uv.png",
    universeId: "10776408857",
    visits: "2.3B",
    peakCcu: 180000,
    role: "Live Ops",
    gameLink: "https://www.roblox.com/games/120413462077800/Steal-with-Spider-Arms",
    groupLink: "https://www.roblox.com/communities/223039393/Myth-Records"
  },
  {
    title: "Dungeon Quest",
    image: "https://i.imgur.com/CJPIgJZ.png",
    universeId: "848145103",
    visits: "2.3B",
    peakCcu: 60000,
    role: "Whitehat work - anti-exploit",
    gameLink: "https://www.roblox.com/games/2414851778/Dungeon-Quest-RPG-Adventure",
    groupLink: "https://www.roblox.com/communities/4788489/Dungeon-Quest-by-Voldex#!/about"
  },
  {
    title: "Shoot A Brainrot",
    image: "https://i.imgur.com/AUfyBxw.png",
    universeId: "8220738785",
    visits: "69.0M",
    peakCcu: 74700,
    role: "Worked as a scripter doing regular updates",
    gameLink: "https://www.roblox.com/games/78949013360566/Shoot-a-Brainrot",
    groupLink: "https://www.roblox.com/communities/503910868/Chefs-Special-Games#!/about"
  },
  {
    title: "Blind Shot",
    image: "https://i.imgur.com/ZdijnLu.png",
    universeId: "9277195104",
    visits: "115.0M",
    peakCcu: 52800,
    role: "Worked as a scripter doing regular updates",
    gameLink: "https://www.roblox.com/games/118614517739521/Blind-Shot",
    groupLink: "https://www.roblox.com/communities/699920026/Blind-Shot-Group#!/about"
  },
  {
    title: "Don't Get Crushed By 67",
    image: "https://i.imgur.com/hqx6BnZ.png",
    universeId: "8620685718",
    visits: "127.7M",
    peakCcu: 47900,
    role: "Worked as a scripter doing regular updates",
    gameLink: "https://www.roblox.com/games/124082555806669/Dont-Get-Crushed-By-67",
    groupLink: "https://www.roblox.com/communities/934390337/Dig-A-Tunnel-Studios#!/about"
  },
  {
    title: "Escape Maze For Brainrots",
    image: "https://i.imgur.com/noqG3c1.png",
    universeId: "9684648839",
    visits: "10.9M",
    peakCcu: 31600,
    role: "Former Scripter - I coded the entire game",
    gameLink: "https://www.roblox.com/games/136255418982514/Escape-Maze-For-Brainrots",
    groupLink: "https://www.roblox.com/communities/1027641927/67-Cheese#!/about"
  },
  {
    title: "The Lost Front",
    image: "https://i.imgur.com/ZeAKHA8.png",
    universeId: "7935634976",
    visits: "29.5M",
    peakCcu: 22600,
    role: "Worked on anti-cheat helping patch multiple exploits.",
    gameLink: "https://www.roblox.com/games/102871156420149/The-Lost-Front",
    groupLink: "https://www.roblox.com/communities/9255939/Type-Productions#!/about"
  },
  {
    title: "Slap Duels",
    image: "https://i.imgur.com/wVOBLOh.png",
    universeId: "8080863905",
    visits: "11.9M",
    peakCcu: 13600,
    role: "Anticheat - patching autofarms, fly hack, speedhack",
    gameLink: "https://www.roblox.com/games/139766023909499/Slap-DUELS",
    groupLink: "https://www.roblox.com/communities/1053386149/Bye-Bye-Games#!/about"
  },
  {
    title: "Survive Lava For Anime Fruits",
    image: "https://i.imgur.com/BN2EXg4.png",
    universeId: "9722798126",
    visits: "9.9M",
    peakCcu: 11600,
    role: "Lead developer/Manager",
    gameLink: "https://www.roblox.com/games/102904142607789/Survive-LAVA-for-Anime-Fruits",
    groupLink: "https://www.roblox.com/communities/640554863/MaxLevel-Games#!/about"
  },
  {
    title: "Climb Staircase For Brainrots",
    image: "https://i.imgur.com/CmaM9hz.png",
    universeId: "9619579678",
    visits: "9.7M",
    peakCcu: 9400,
    role: "Lead developer/Manager",
    gameLink: "https://www.roblox.com/games/118175543018675/Climb-Staircase-For-Brainrots",
    groupLink: "https://www.roblox.com/communities/528995834/Pocket-Change#!/about"
  },
  {
    title: "Arcane Conquest",
    image: "https://i.imgur.com/jUKGCfs.png",
    universeId: "7093527744",
    visits: "8.10M",
    peakCcu: 8000,
    role: "Worked as a scripter doing mainly anti-cheat",
    gameLink: "https://www.roblox.com/games/125503319883299/ABYSS-COSMETICS-Arcane-Conquest",
    groupLink: "https://www.roblox.com/communities/14436378/Arcane-Conquest#!/about"
  },
  {
    title: "The Mexican Border | RP",
    image: "https://i.imgur.com/0xZkI8x.png",
    universeId: "7645013075",
    visits: "13.0M",
    peakCcu: 7400,
    role: "Lead developer - scripting, building, UI",
    gameLink: "https://www.roblox.com/games/87615892291241/BANK-The-Mexican-Border-RP",
    groupLink: "https://www.roblox.com/communities/35952306/The-Mexican-Border-RP#!/about"
  },
  {
    title: "Build a Mini Golf",
    image: "https://i.imgur.com/7kurgnM.png",
    universeId: "9046316249",
    visits: "2.1M",
    peakCcu: 5600,
    role: "Worked as a scripter doing regular updates",
    gameLink: "https://www.roblox.com/games/113508814820816/Build-a-Mini-Golf",
    groupLink: "https://www.roblox.com/communities/5142143/A-S-c#!/about"
  },
  {
    title: "Climb And ZIP",
    image: "https://i.imgur.com/8dlxLXt.png",
    universeId: "8606799872",
    visits: "12.5M",
    peakCcu: 4700,
    role: "Worked as a scripter doing regular updates",
    gameLink: "https://www.roblox.com/games/79605710125811/Climb-And-Zip",
    groupLink: "https://www.roblox.com/communities/675364330/Muscle-Rabbit-Studio#!/about"
  },
  {
    title: "Super Soldiers",
    image: "https://i.imgur.com/kxGb3xT.jpeg",
    universeId: "7920020824",
    visits: "6.6M",
    peakCcu: 4100,
    role: "Worked on anti-cheat helped patch multiple exploits.",
    gameLink: "https://www.roblox.com/games/119441025136387/Super-Soldiers",
    groupLink: "https://www.roblox.com/communities/32461765/Casix-Interactive#!/about"
  },
  {
    title: "Dungeon Quest Reborn",
    image: "https://i.imgur.com/ez5Gn89.png",
    universeId: "9931749389",
    visits: "12M",
    peakCcu: 60000,
    role: "Former Developer",
    gameLink: "https://www.roblox.com/games/77649408247578/Dungeon-Quest-Reborn",
    groupLink: "https://www.roblox.com/communities/496909722/Delta-Quarters-OG#!/about"
  },
  {
    title: "+1 Speed Dragon Escape",
    image: "https://i.imgur.com/3KIHrkt.png",
    universeId: "9762224678",
    visits: "3.3M",
    peakCcu: 3300,
    role: "Worked as a scripter doing monetization updates",
    gameLink: "https://www.roblox.com/games/118333806535904/1-Speed-Dragon-Escape",
    groupLink: "https://www.roblox.com/communities/34374281/1-Every-Second-Games-Glorious-Games#!/about"
  },
  {
    title: "Lone Survival",
    image: "https://i.imgur.com/dUOSZDm.png",
    universeId: "4712109542",
    visits: "28.4M",
    peakCcu: 3000,
    role: "Worked on anti-cheat helped patch multiple exploits.",
    gameLink: "https://www.roblox.com/games/13559584718/Lone-Survival",
    groupLink: "https://www.roblox.com/communities/32062143/High-Table-Studio"
  },
  {
    title: "Virus Border Roleplay",
    image: "https://i.imgur.com/t3pyxcm.png",
    universeId: "1668757602",
    visits: "36.6M",
    peakCcu: 2400,
    role: "Whitehat/exploit fixes - kill all, gunmods, silent aim etc",
    gameLink: "https://www.roblox.com/games/4888877755/Virus-Border-Roleplay",
    groupLink: "https://www.roblox.com/communities/5855434/CBRN#!/about"
  },
  {
    title: "The Robine",
    image: "https://i.imgur.com/zEbgoMY.png",
    universeId: "197306872",
    visits: "18.4M",
    peakCcu: 800,
    role: "Lead dev for city systems, lead scripter, manager, whitehat/exploit fixes",
    gameLink: "https://www.roblox.com/games/509062192/JEWELRY-HEIST-Project-Realism",
    groupLink: "https://www.roblox.com/communities/2808906/The-Robine#!/about"
  },
  {
    title: "Half Life: City 8",
    image: "https://i.imgur.com/nO7Ubx1.jpeg",
    universeId: "3365197759",
    visits: "13.0M",
    peakCcu: 800,
    role: "Whitehat - kill all, auto complete job, gun mods",
    gameLink: "https://www.roblox.com/games/8906378074/BACK-Half-Life-City-8",
    groupLink: "https://www.roblox.com/communities/13426157/Half-Life-World"
  },
];
