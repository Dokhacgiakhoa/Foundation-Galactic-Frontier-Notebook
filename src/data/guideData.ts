export type EnergyType = 'Beam' | 'Kinetic' | 'Ion';
export type TierRank = 'SSS' | 'S' | 'A' | 'B';

export interface RoadmapStep {
  id: string;
  title: string;
  priority: 'Critical' | 'High' | 'Recommended';
  summary: string;
  details: string[];
}

export interface EnergySystem {
  type: EnergyType;
  beats: EnergyType;
  weakTo: EnergyType;
  colorClass: string;
  badgeClass: string;
  borderClass: string;
  glowClass: string;
  tagline: string;
  mechanics: string;
  recommendedCore: string;
}

export interface Champion {
  id: string;
  name: string;
  tier: TierRank;
  rarity: 'Legendary' | 'Epic';
  energyTypes: EnergyType[];
  role: string;
  scaling: string;
  spaceCombat: string;
  groundCombat: string;
  verdict: string;
}

export interface CabinModule {
  order: number;
  name: string;
  category: 'Core' | 'Survival' | 'Utility' | 'Recruitment';
  priority: 'Priority #1' | 'Essential' | 'Mid-Game';
  description: string;
  tip: string;
}

export interface GiftCode {
  code: string;
  rewards: string;
  status: 'Active' | 'Event / Limited';
}

export interface GameEventGuide {
  id: string;
  name: string;
  category: 'Guild War' | 'PvE Co-op' | 'Solo / Leaderboard' | 'Seasonal';
  cadence: string;
  summary: string;
  tactics: string[];
}

export interface PatchHighlight {
  version: string;
  title: string;
  details: string[];
}

export const GOTG_GUILD = {
  tag: 'GOTG',
  name: 'GuardiansOfTheGalaxy',
  level: 4,
  xpProgress: '7,569 / 21,000',
  members: '129 / 129',
  power: '289,376,333',
  region: 'Border Region I',
  language: 'All Languages',
  leader: 'IceFiend',
  activeEvent: 'PORT RAID',
  features: ['Technology', 'Port', 'Rally', 'Gift', 'Help', 'Shop'],
};

export const GAME_OVERVIEW = {
  title: 'Foundation: Galactic Frontier',
  subtitle: 'Encyclopedia Galactica — Tactical Notebook',
  developer: 'FunPlus',
  license: "Isaac Asimov's Foundation & Apple TV+ / Skydance Series",
  platforms: ['iOS', 'Android', 'PC (Steam)'],
  releaseTimeline: 'Mobile: Oct 2025 · Steam PC: Nov 2026',
  price: 'Free-to-Play (Cross-Platform Multiplayer)',
};

export const BEGINNER_ROADMAP: RoadmapStep[] = [
  {
    id: 'bind-account',
    title: '1. Bind Your Account Immediately',
    priority: 'Critical',
    summary: 'Protect your progression before investing time or redeeming codes.',
    details: [
      'Open Settings → Account and link via Google, Apple, or FunPlus ID.',
      'Enables seamless cross-platform play between Mobile and PC (Steam).',
    ],
  },
  {
    id: 'energy-core-first',
    title: '2. Rush Energy Core Upgrades',
    priority: 'Critical',
    summary: 'The Energy Core is the primary progression gatekeeper for your entire mothership.',
    details: [
      'Unlocks essential internal rooms (Food Processing, Crew Cabins, Repair Cabin, Recruitment Hall).',
      'Raises level caps for both your Champions and Flagship.',
      'Increases rally troop capacity and determines which Planetary Ports you can claim as Home Base.',
    ],
  },
  {
    id: 'survival-before-firepower',
    title: '3. Survival Before Firepower',
    priority: 'High',
    summary: 'Stabilize life support before dumping resources into heavy offensive cannons.',
    details: [
      'Build Oxygen Farms, Water Recyclers, Food Processing Rooms, and Crew Cabins first.',
      'Prevent crew emergencies and construction bottlenecks early on.',
      'Stockpile Ice Shards (put out fires / rescue crew) and Metal Shards (fleet repairs & upgrades).',
    ],
  },
  {
    id: 'focus-core-squad',
    title: '4. Funnel Resources Into One Core Squad',
    priority: 'High',
    summary: 'Do not spread upgrade materials thin across your entire roster.',
    details: [
      'Build a balanced 3-Champion Ground Strike Team that includes a reliable healer (e.g., Klara early, Aliya later).',
      'Align your Champions with a single Flagship Energy Type (Beam, Kinetic, or Ion) to trigger resonance stat multipliers.',
    ],
  },
  {
    id: 'home-port-guild',
    title: '5. Settle a Home Port & Join a Commerce Guild',
    priority: 'High',
    summary: 'Solo play bottlenecks quickly; guilds unlock shared acceleration and territory.',
    details: [
      'Join an active Commerce Guild immediately for build/repair helps, shared resource packs, and rally mechanics.',
      'Establish a Home Port early for passive resource generation and safer trade route staging.',
    ],
  },
  {
    id: 'hoard-currencies',
    title: '6. Hoard Speed-Ups & Prismatic Cores for Events',
    priority: 'Recommended',
    summary: 'Maximize return on investment by spending rare items during rotating server events.',
    details: [
      'Save universal speed-ups, premium credits, and prismatic cores for event milestones.',
      'Participate in Trade Route Defense and Battle Trials to earn rare blueprints (e.g., Blueprint – Opportunity).',
    ],
  },
];

export const ENERGY_SYSTEMS: Record<EnergyType, EnergySystem> = {
  Beam: {
    type: 'Beam',
    beats: 'Kinetic',
    weakTo: 'Ion',
    colorClass: 'text-purple-400',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    borderClass: 'border-purple-500/40',
    glowClass: 'shadow-purple-500/10',
    tagline: 'Sustained High-Intensity Laser & INT Scaling',
    mechanics:
      'Excels in prolonged space engagements with high sustained damage. Deals +5% bonus damage against Kinetic fleets.',
    recommendedCore: 'Evan Rogers (SSS DPS) + Aliya (S Healer / Beam Sync) + Lily (SSS)',
  },
  Kinetic: {
    type: 'Kinetic',
    beats: 'Ion',
    weakTo: 'Beam',
    colorClass: 'text-rose-400',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    borderClass: 'border-rose-500/40',
    glowClass: 'shadow-rose-500/10',
    tagline: 'Heavy Projectile & Missile AoE Burst',
    mechanics:
      'Fires solid projectiles and thermal swarmers for devastating burst and wide-area AoE damage. Deals +5% bonus damage against Ion fleets.',
    recommendedCore: 'Zora Domini (SSS Carry) + Eva von Trier (S) + Doug Rockwell (S)',
  },
  Ion: {
    type: 'Ion',
    beats: 'Beam',
    weakTo: 'Kinetic',
    colorClass: 'text-sky-400',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    borderClass: 'border-sky-500/40',
    glowClass: 'shadow-sky-500/10',
    tagline: 'Charged Particle Disruption & Control',
    mechanics:
      'Uses charged particles to disrupt enemy flagship systems and reduce their combat potential. Deals +5% bonus damage against Beam fleets.',
    recommendedCore: 'Ajita (SSS) + Lily (SSS) + Jodie Béart (S)',
  },
};

export const CHAMPIONS: Champion[] = [
  {
    id: 'evan-rogers',
    name: 'Evan Rogers',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Beam'],
    role: 'Balanced Attacker / Beam Specialist',
    scaling: 'ATK & Beam Amplification',
    spaceCombat:
      'Active "High-Energy Lasers" deals heavy sustained beam damage over time. Passives "Beam Amplification" and "Glacial Hunt" ramp his attack power in longer fights.',
    groundCombat:
      '"Killing Machine" converts normal attacks into heavy multi-hit melee strikes with continuously scaling output.',
    verdict: 'Premier DPS anchor for any Beam-focused flagship fleet.',
  },
  {
    id: 'zora-domini',
    name: 'Zora Domini',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Kinetic'],
    role: 'Kinetic DPS / Missile Strategist',
    scaling: 'INT & Missile AoE',
    spaceCombat:
      '"Unyielding Decree" launches thermal swarmers for massive wide-area AoE damage; "Vengeful Gaze" amplifies kinetic/missile flagship stats.',
    groundCombat:
      '"Vortex of Order" pulls grouped enemies together before detonating for heavy INT-based burst.',
    verdict: 'Mandatory core carry for Kinetic fleets and mob-clearing ground missions.',
  },
  {
    id: 'ajita',
    name: 'Ajita',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Ion'],
    role: 'Ion Fleet Commander / Disruptor',
    scaling: 'Ion Resonance & System Disruption',
    spaceCombat:
      'Top-meta Ion powerhouse capable of crippling Beam-heavy enemy formations through sustained particle disruption.',
    groundCombat:
      'High-impact tactical skills that control enemy waves during landing incursions.',
    verdict: 'Cornerstone Legendary for endgame Ion fleets.',
  },
  {
    id: 'lily',
    name: 'Lily',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Ion', 'Beam'],
    role: 'Dual-Synergy Hypercarry',
    scaling: 'Multi-Fleet Versatility',
    spaceCombat:
      'Rare dual-affinity versatility fitting seamlessly into both top-tier Ion and Beam compositions.',
    groundCombat:
      'High burst and reliable skill uptime across both single-target and wave encounters.',
    verdict: 'One of the highest-value pulls in the game due to dual-type flexibility.',
  },
  {
    id: 'aliya',
    name: 'Aliya',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Hybrid Defender / Healer & Buffer',
    scaling: 'ATK + DEF Hybrid & Beam Sync',
    spaceCombat:
      'Deals damage while healing friendly targets. "Beam Sync" boosts team-wide beam ability damage by 10% for a critical burst window.',
    groundCombat:
      '"Reinforced Kick" delivers multi-stage AoE melee damage scaling off both ATK and DEF.',
    verdict: 'Essential sustain-tank hybrid; pairs best with Evan Rogers in Beam fleets.',
  },
  {
    id: 'jodie-beart',
    name: 'Jodie Béart',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Ion'],
    role: 'Ion Support / Tactician',
    scaling: 'Ion Fleet Synergy',
    spaceCombat:
      'Strong Ion enabler who pairs reliably with Ajita and Lily to maintain pressure against Beam opponents.',
    groundCombat:
      'Consistent ranged utility for 3-champion landing squads.',
    verdict: 'Reliable S-tier staple for Ion-focused accounts.',
  },
  {
    id: 'doug-rockwell',
    name: 'Doug Rockwell',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Fleet Striker',
    scaling: 'Offensive Pressure',
    spaceCombat:
      'Flexible offensive commander who slots cleanly into either Beam or Kinetic setups.',
    groundCombat:
      'Solid frontline/midline damage output during story and exploration landings.',
    verdict: 'Great secondary DPS if you are missing one of the SSS carries.',
  },
  {
    id: 'eva-von-trier',
    name: 'Eva von Trier',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Kinetic', 'Beam'],
    role: 'Tactical Support / Sub-DPS',
    scaling: 'Kinetic & Beam Support',
    spaceCombat:
      'Frequently paired with Zora Domini to round out Kinetic missile fleets with extra utility and damage.',
    groundCombat:
      'Dependable crowd control and steady damage in prolonged landing stages.',
    verdict: 'Strong S-tier support-striker for Kinetic and hybrid fleets.',
  },
  {
    id: 'cocoon',
    name: 'Cocoon',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Ion', 'Beam'],
    role: 'Utility Specialist',
    scaling: 'Budget Fleet Filler',
    spaceCombat:
      'Bridges early-to-mid-game Ion or Beam rosters before full Legendary lineups are unlocked.',
    groundCombat:
      'Serviceable utility skills for early planetary exploration.',
    verdict: 'Solid A-tier bridge champion for mid-game progression.',
  },
  {
    id: 'lucius-pullo',
    name: 'Lucius Pullo',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Frontline Brawler',
    scaling: 'Balanced Stats',
    spaceCombat:
      'Provides steady stats for early Beam or Kinetic flagships.',
    groundCombat:
      'Durable enough to absorb early ground pressure while your carry deals damage.',
    verdict: 'Dependable A-tier early/mid-game filler.',
  },
  {
    id: 'kama-moai',
    name: 'Kama Moai',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Kinetic'],
    role: 'Kinetic Bruiser',
    scaling: 'Kinetic Synergy',
    spaceCombat:
      'Helps trigger Kinetic flagship resonance bonuses before you acquire full S/SSS Kinetic heroes.',
    groundCombat:
      'Respectable single-target and skirmish presence in early sectors.',
    verdict: 'Good budget Kinetic option.',
  },
  {
    id: 'klara',
    name: 'Klara',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Early-Game Healer / Support',
    scaling: 'INT–INT–Normal DMG Buff',
    spaceCombat:
      'Budget-friendly sustain and standard attack cycle buff for early Beam flagship builds.',
    groundCombat:
      'Crucial early-game healer to keep your 3-champion strike team alive through tough landing incursions.',
    verdict: 'Use temporarily for early sustain, then replace with Aliya or higher-tier Legendaries.',
  },
  {
    id: 'phade',
    name: 'Phade',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Beam'],
    role: 'Starter Beam Support',
    scaling: 'Early Beam Synergy',
    spaceCombat:
      'Fills an empty Beam flagship slot early on.',
    groundCombat:
      'Basic ranged support until replaced by A/S-tier units.',
    verdict: 'Early-game placeholder only.',
  },
  {
    id: 'lani-verita',
    name: 'Lani Verita',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Ion', 'Kinetic'],
    role: 'Starter Tactician',
    scaling: 'Early Utility',
    spaceCombat:
      'Entry-level option for filling early Ion or Kinetic slots.',
    groundCombat:
      'Adequate for Chapter 1–3 landing missions; do not over-invest shards.',
    verdict: 'Temporary stepping stone.',
  },
  {
    id: 'riian-dessos',
    name: 'Riian Dessos',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Ion'],
    role: 'Starter Ion Unit',
    scaling: 'Early Ion Resonance',
    spaceCombat:
      'Helps activate basic Ion resonance early.',
    groundCombat:
      'Outscaled quickly by Ajita, Lily, and Jodie Béart.',
    verdict: 'Replace as soon as you pull A-tier or higher Ion champions.',
  },
];

export const MOTHERSHIP_CABINS: CabinModule[] = [
  {
    order: 1,
    name: 'Energy Core',
    category: 'Core',
    priority: 'Priority #1',
    description:
      'The spine of your entire mothership. Gates every other room, raises Champion & Flagship level caps, expands rally capacity, and unlocks higher-tier Planetary Ports.',
    tip: 'Follow your main quest line—it paces Energy Core upgrades alongside Metal & Water income.',
  },
  {
    order: 2,
    name: 'Oxygen Farm & Water Recycler',
    category: 'Survival',
    priority: 'Essential',
    description:
      'Maintains deep-space life support for your crew. Neglecting life support causes onboard emergencies and stalls construction.',
    tip: 'Keep Oxygen and Water production ahead of your crew population growth.',
  },
  {
    order: 3,
    name: 'Food Processing & Crew Cabins',
    category: 'Survival',
    priority: 'Essential',
    description:
      'Houses your workforce and Champions while boosting construction efficiency and Champion leveling.',
    tip: 'Upgrade Crew Cabins right after Energy Core thresholds to avoid workforce bottlenecks.',
  },
  {
    order: 4,
    name: 'Repair Cabin',
    category: 'Utility',
    priority: 'Essential',
    description:
      'Fixes hull damage and recovers combat craft between hazardous space exploration and fleet battles.',
    tip: 'Always keep Metal Shards stocked for rapid fleet repairs.',
  },
  {
    order: 5,
    name: 'Recruitment Hall',
    category: 'Recruitment',
    priority: 'Mid-Game',
    description:
      'Unlocks and manages Star Crew recruitment, allowing you to pull Epic & Legendary Champions and collect shards.',
    tip: 'Save recruitment tickets/cores for targeted banners or server events.',
  },
];

export const GIFT_CODES: GiftCode[] = [
  {
    code: 'FOUNDATION',
    rewards: '30m Universal Speedups ×3, 10,000 Water ×3, 10,000 Metal ×3',
    status: 'Active',
  },
  {
    code: 'FURTHERFUTURE',
    rewards: '30m Universal Speedups ×3, 10,000 Water ×3, 10,000 Metal ×3',
    status: 'Active',
  },
  {
    code: 'PLAYONPC2026',
    rewards: 'PC / Steam Launch Celebration Pack & Resources',
    status: 'Event / Limited',
  },
  {
    code: 'FGFAnnivCheers',
    rewards: 'Anniversary Celebration Pack & Resources',
    status: 'Event / Limited',
  },
  {
    code: 'FNDBOO26',
    rewards: 'Seasonal Event Pack & Resources',
    status: 'Event / Limited',
  },
  {
    code: 'CHAMPIONSPIRIT',
    rewards: 'Champion Progression Pack & Resources',
    status: 'Event / Limited',
  },
];

export const REDEMPTION_STEPS = [
  'Launch Foundation: Galactic Frontier on Mobile or PC (Steam).',
  'Tap your Profile Icon in the upper-left corner of the main screen.',
  'Open the Settings menu and navigate to the Account tab.',
  'Scroll down and tap the Redeem Gift Code button.',
  'Paste the active code (case-sensitive) and confirm Exchange.',
  'Open your in-game Mail to claim your rewards.',
];

export const GAME_EVENTS: GameEventGuide[] = [
  {
    id: 'port-raid',
    name: 'Port Raid / Port Occupation',
    category: 'Guild War',
    cadence: 'Scheduled Guild War',
    summary:
      'Guild-level warfare to capture Star Ports and Planet Ports—the lifeblood of trade networks, regional influence, and passive resource income.',
    tactics: [
      'Only Commerce Guild Chairmen and Executive Managers can declare a Port War. Once the countdown hits zero, a strict 1-hour assault window opens.',
      'To attack a Planet Port, your guild must control a Star Port in the same or an adjacent star system (Level 1 Planet Ports are exempt as entry points). To attack a Star Port, you must hold at least one Planet Port in that system.',
      'Sync fleet arrivals with GOTG leadership for coordinated final-hit burst damage and match your flagship energy type against static port defenses.',
    ],
  },
  {
    id: 'trade-route-defense',
    name: 'Trade Route Defense',
    category: 'PvE Co-op',
    cadence: 'Rotating Guild PvE',
    summary:
      'A 3-phase convoy escort event where your guild defends a massive dreadnought against escalating waves for rare blueprints (e.g., Blueprint – Opportunity).',
    tactics: [
      'Phase 1 (Swarm): Clear fast-moving small ships quickly with high-DPS setups.',
      'Phase 2 (Shrine Chaos): Balance escort duty while managing spread-out peripheral threats.',
      'Phase 3 (Flagship Boss): Pool server/guild damage on the massive flagship boss.',
      'Pro Secret (Semi-AFK): Manually position your fleet at an optimal choke point before the wave spawns, then toggle Auto-Battle—the AI snaps to new spawns faster than manual tapping.',
    ],
  },
  {
    id: 'battle-trials',
    name: 'Battle Trials & Arena',
    category: 'Solo / Leaderboard',
    cadence: 'Daily / Weekly',
    summary:
      'Solo prowess-based combat trials testing your individual fleet composition, counter-picking, and flagship-champion synergy.',
    tactics: [
      'Always scout the enemy energy type before locking your lineup to secure the +5% counter damage bonus (Beam > Kinetic > Ion > Beam).',
      'Pure synergy outperforms raw power score—keep Champions matched to your Flagship style.',
    ],
  },
  {
    id: 'calamity-shadowfront',
    name: 'Calamity, Shadowfront & Operation Blackout',
    category: 'PvE Co-op',
    cadence: 'Periodic Rotating Events',
    summary:
      'Coordinated guild PvE and vault-control challenges alongside Top 100 Galactic Traders (tracking construction, research, and champion breakthroughs).',
    tactics: [
      'Hoard universal speed-ups, research boosts, and prismatic cores specifically for Top 100 Galactic Traders & Guild Mobilization milestones.',
      'Coordinate Calamity boss rallies in guild chat so every member claims participation rewards.',
    ],
  },
  {
    id: 'seasonal-arcs',
    name: 'Astral Alignment, Reignite the Stars & Port Parade Race',
    category: 'Seasonal',
    cadence: 'Seasonal / Milestone Arcs',
    summary:
      'Major celebration and catch-up arcs (including Reunion Among the Stars for returners) offering energy cores, blueprints, and limited cosmetics.',
    tactics: [
      'Complete daily celebration missions first to unlock milestone chests without spending premium credits.',
      'Watch official Foundation: Galactic Frontier channels during these arcs for time-limited gift codes.',
    ],
  },
];

export const LATEST_UPDATES: PatchHighlight[] = [
  {
    version: 'Season 2',
    title: 'Season 2 Rollout & Endgame Magnetic Resistance',
    details: [
      'Newer server batches advancing into Season 2 introduce higher-tier progression checks, including ~6,000 magnetic resistance requirements for endgame system vessels.',
      'Weekly rotating crew and weapon passes provide targeted progression paths.',
    ],
  },
  {
    version: 'Epoch of Fusion',
    title: 'LV35 Buildings, 4th Battle Queue & Steam PC Launch',
    details: [
      'Expanded late-game cap with Level 35 Mothership buildings and a 4th Battle Queue for multi-front fleet operations.',
      'Official PC client launched on Steam with full cross-platform progression.',
    ],
  },
  {
    version: 'Crew Meta',
    title: 'Economy & Commission Specialists',
    details: [
      'Holly Nico: Boosts Galactic Coins and shipment optimization.',
      'Boca Lopa: Scales research time reduction for faster tech trees.',
      'Murphy Riley: Enhances trader commissions and bonus chest triggers.',
    ],
  },
];
