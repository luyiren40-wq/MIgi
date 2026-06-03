const asset = (name) => `../GameResources/${name}.png`;

const tabs = {
  character: "角色",
  attributes: "属性",
  equipment: "装备",
  fairy: "精灵",
  map: "地图",
  activity: "活动",
  boxes: "宝箱",
  lottery: "抽奖"
};

const WALK_SECONDS = 1.0;
const HERO_ATTACK_INTERVAL = 1.0;
const MONSTER_ATTACK_INTERVAL = 1.5;
const BOSS_ATTACK_INTERVAL = 3.0;
const FIRST_MONSTER_DELAY = 2.0;
const FIRST_HERO_ATTACK_DELAY = 0.9;
const VICTORY_PAUSE = 1.05;
const NORMAL_TIME_LIMIT = 26;
const BOSS_TIME_LIMIT = 38;
const ANIMATION_SPEED = 20;
const FAIL_HP_RECOVERY_RATIO = 0.7;
const MAX_STAGE = 1000;

const BG_SCROLL_SPEED = 12;
const GROUND_SCROLL_SPEED = 64;

const MID_SCROLL_SPEED = 32;

const ACTIVITY_RIFTS = [
  {
    id: "gold",
    name: "金币秘境",
    shortName: "金币",
    icon: "activity_rift_icon",
    unlockStage: 1,
    description: "怪物生命略高，通关时金币大量提高。",
    entryText: "下一场战斗进入金币秘境。",
    completeText: "金币秘境结算",
    multipliers: {
      gold: 2.6,
      shard: 1.0,
      dropBonus: 0.03,
      legendaryBonus: 0,
      monsterHp: 1.20,
      monsterAttack: 1.04
    },
    bonusBoxes: {}
  },
  {
    id: "spirit",
    name: "精灵秘境",
    shortName: "精灵",
    icon: "activity_rift_icon",
    unlockStage: 10,
    description: "精灵碎片提高，BOSS额外掉召唤石。",
    entryText: "下一场战斗进入精灵秘境。",
    completeText: "精灵秘境结算",
    multipliers: {
      gold: 1.15,
      shard: 2.7,
      dropBonus: 0.06,
      legendaryBonus: 0.004,
      monsterHp: 1.26,
      monsterAttack: 1.08
    },
    bonusBoxes: { fairy_stone: 1 }
  },
  {
    id: "equipment",
    name: "装备秘境",
    shortName: "装备",
    icon: "activity_rift_icon",
    unlockStage: 20,
    description: "装备掉率和高稀有概率提高，怪物防御更高。",
    entryText: "下一场战斗进入装备秘境。",
    completeText: "装备秘境结算",
    multipliers: {
      gold: 1.25,
      shard: 1.0,
      dropBonus: 0.28,
      legendaryBonus: 0.030,
      monsterHp: 1.18,
      monsterAttack: 1.10,
      monsterDefense: 1.18
    },
    bonusBoxes: { equipment_rare: 1 }
  }
];

const DAILY_DROP_EVENTS = [
  {
    id: "gold_fever",
    name: "招财祭",
    text: "金币收益 +20%",
    multipliers: { gold: 1.20, shard: 1, dropBonus: 0.02, legendaryBonus: 0 }
  },
  {
    id: "spirit_moon",
    name: "狐火月见",
    text: "精灵碎片 +35%",
    multipliers: { gold: 1.05, shard: 1.35, dropBonus: 0.03, legendaryBonus: 0.002 }
  },
  {
    id: "gear_rain",
    name: "神装雨",
    text: "装备掉率 +12%",
    multipliers: { gold: 1.08, shard: 1, dropBonus: 0.12, legendaryBonus: 0.010 }
  }
];

const BOUNTY_BOSS = {
  id: "moon_bounty",
  name: "月影悬赏",
  bossName: "悬赏九尾",
  icon: "bounty_order_icon",
  unlockStage: 30,
  description: "召出强化悬赏 BOSS。胜利后获得钻石、金币和宝箱。",
  multipliers: {
    gold: 1.8,
    shard: 1.4,
    dropBonus: 0.22,
    legendaryBonus: 0.018,
    monsterHp: 1.42,
    monsterAttack: 1.22,
    monsterDefense: 1.12
  },
  reward: {
    diamonds: 80,
    boxes: { equipment_epic: 1, fairy_stone: 1 }
  }
};

const AREA_SCENES = [
  {
    id: "sakura",
    name: "樱舞神社",
    startStage: 1,
    far: "battle_background_far.png",
    mid: "battle_midground.png",
    ground: "ground_tile_long.png",
    monsterName: "樱影魔物",
    bossName: "樱舞首领",
    traitTitle: "平衡区域",
    traitText: "标准金币、标准掉落、标准怪物强度。",
    traits: {
      goldMultiplier: 1.00,
      shardMultiplier: 1.00,
      shardDropChance: 0.00,
      dropBonus: 0.00,
      legendaryBonus: 0.00,
      monsterHpMultiplier: 1.00,
      monsterAttackMultiplier: 1.00,
      monsterDefenseMultiplier: 1.00
    }
  },
  {
    id: "bamboo",
    name: "幽竹夜林",
    startStage: 101,
    far: "battle_bg_bamboo_far.png",
    mid: "battle_midground_bamboo.png",
    ground: "ground_tile_long.png",
    monsterName: "幽竹妖影",
    bossName: "幽竹守卫",
    traitTitle: "精灵区域",
    traitText: "精灵碎片收益提高，怪物生命略高。",
    traits: {
      goldMultiplier: 1.08,
      shardMultiplier: 1.60,
      shardDropChance: 0.08,
      dropBonus: 0.04,
      legendaryBonus: 0.004,
      monsterHpMultiplier: 1.08,
      monsterAttackMultiplier: 1.04,
      monsterDefenseMultiplier: 1.03
    }
  },
  {
    id: "maple",
    name: "红枫古道",
    startStage: 201,
    far: "battle_background_far_maple.png",
    mid: "battle_midground_maple.png",
    ground: "ground_tile_long.png",
    monsterName: "红枫荒灵",
    bossName: "红枫古道首领",
    traitTitle: "装备区域",
    traitText: "装备掉率提高，金币略高，但怪物攻击更强。",
    traits: {
      goldMultiplier: 1.18,
      shardMultiplier: 1.20,
      shardDropChance: 0.05,
      dropBonus: 0.18,
      legendaryBonus: 0.010,
      monsterHpMultiplier: 1.12,
      monsterAttackMultiplier: 1.15,
      monsterDefenseMultiplier: 1.06
    }
  },
  {
    id: "moon",
    name: "月影狐道",
    startStage: 401,
    far: "battle_background_far.png",
    mid: "battle_midground.png",
    ground: "ground_tile_long.png",
    monsterName: "月影狐灵",
    bossName: "月影九尾",
    traitTitle: "高收益区域",
    traitText: "金币、碎片和传说掉率提高，怪物整体更强。",
    traits: {
      goldMultiplier: 1.34,
      shardMultiplier: 1.45,
      shardDropChance: 0.08,
      dropBonus: 0.23,
      legendaryBonus: 0.016,
      monsterHpMultiplier: 1.22,
      monsterAttackMultiplier: 1.22,
      monsterDefenseMultiplier: 1.10
    }
  },
  {
    id: "crimson",
    name: "朱印天桥",
    startStage: 601,
    far: "battle_background_far_maple.png",
    mid: "battle_midground_maple.png",
    ground: "ground_tile_long.png",
    monsterName: "朱印荒魂",
    bossName: "朱印天狐",
    traitTitle: "突破区域",
    traitText: "金币和装备掉落进一步提高，适合强化后推进。",
    traits: {
      goldMultiplier: 1.55,
      shardMultiplier: 1.65,
      shardDropChance: 0.10,
      dropBonus: 0.30,
      legendaryBonus: 0.024,
      monsterHpMultiplier: 1.34,
      monsterAttackMultiplier: 1.32,
      monsterDefenseMultiplier: 1.16
    }
  },
  {
    id: "celestial",
    name: "天照神域",
    startStage: 801,
    far: "battle_bg_bamboo_far.png",
    mid: "battle_midground_bamboo.png",
    ground: "ground_tile_long.png",
    monsterName: "天照神使",
    bossName: "天照终狐",
    traitTitle: "终盘区域",
    traitText: "高层收益区域。面向时装、精灵、永恒装备后的900层推进。",
    traits: {
      goldMultiplier: 1.82,
      shardMultiplier: 2.00,
      shardDropChance: 0.13,
      dropBonus: 0.38,
      legendaryBonus: 0.035,
      monsterHpMultiplier: 1.48,
      monsterAttackMultiplier: 1.45,
      monsterDefenseMultiplier: 1.24
    }
  },
  {
    id: "starfrost",
    name: "星霜狐原",
    startStage: 901,
    far: "battle_background_far_starfrost.png",
    mid: "battle_midground_starfrost.png",
    ground: "ground_tile_long.png",
    monsterName: "星霜妖影",
    bossName: "星霜九尾",
    monsterSpritePrefix: "monster_starfrost_idle",
    monsterHitSpritePrefix: "monster_starfrost_hit",
    bossSpritePrefix: "boss_starfrost_idle",
    bossAttackSpritePrefix: "boss_starfrost_attack",
    traitTitle: "星霜区域",
    traitText: "最终高层区域。传说掉率和碎片收益提高，怪物生命与防御更强。",
    traits: {
      goldMultiplier: 1.95,
      shardMultiplier: 2.25,
      shardDropChance: 0.16,
      dropBonus: 0.44,
      legendaryBonus: 0.050,
      monsterHpMultiplier: 1.58,
      monsterAttackMultiplier: 1.52,
      monsterDefenseMultiplier: 1.34
    }
  }
];




const REBIRTH_UPGRADES = [
  { id: "attackSoul", name: "攻击之魂", desc: "全局攻击 +5% / Lv", perLevel: 0.05 },
  { id: "guardianSoul", name: "守护之魂", desc: "全局生命 +5% / Lv", perLevel: 0.05 },
  { id: "fortuneSoul", name: "财运之魂", desc: "金币获得 +5% / Lv", perLevel: 0.05 },
  { id: "foxfireSoul", name: "狐火之魂", desc: "狐火伤害 +8% / Lv", perLevel: 0.08 },
  { id: "exploreSoul", name: "探索之魂", desc: "装备掉率 +3% / Lv", perLevel: 0.03 }
];

const DEFAULT_STRATEGIES = {
  autoOpenCommonBox: false,
  autoOpenRareBox: false,
  autoLottery: false,
  autoEnhanceEquipment: false,
  autoRetryFailedStage: true,
  keepEpicOnly: false
};

const BOX_TYPES = [
  {
    id: "equipment_common",
    name: "普通装备箱",
    shortName: "普通箱",
    kind: "equipment",
    rarity: "common",
    description: "开启后获得1件普通装备。"
  },
  {
    id: "equipment_rare",
    name: "稀有装备箱",
    shortName: "稀有箱",
    kind: "equipment",
    rarity: "rare",
    description: "开启后获得1件稀有装备。"
  },
  {
    id: "equipment_epic",
    name: "史诗装备箱",
    shortName: "史诗箱",
    kind: "equipment",
    rarity: "epic",
    description: "开启后获得1件史诗装备。"
  },
  {
    id: "equipment_legendary",
    name: "传说装备箱",
    shortName: "传说箱",
    kind: "equipment",
    rarity: "legendary",
    description: "开启后获得1件传说装备。"
  },
  {
    id: "fairy_stone",
    name: "精灵召唤石",
    shortName: "召唤石",
    kind: "fairy",
    description: "开启后召唤1只精灵，传说概率较高。"
  }
];

const LOTTERY_COST = 80;
const LOTTERY_PITY_MAX = 100;
const LOTTERY_BASE_LEGENDARY_CHANCE = 0.05;
const LOTTERY_MAX_LEGENDARY_CHANCE = 0.5;
const FAIRY_PITY_MAX = 100;
const FAIRY_BASE_LEGENDARY_CHANCE = 0.05;
const FAIRY_MAX_LEGENDARY_CHANCE = 0.5;

const CRIT_RATE_MAX = 0.5;
const CRIT_RATE_STEP = 0.02;
const CRIT_MULTIPLIER_MIN = 1.8;
const CRIT_MULTIPLIER_MAX = 4.2;
const CRIT_MULTIPLIER_STEP = 0.2;

const EQUIPMENT_BREAKTHROUGH_MAX_PLUS = 3;
const EQUIPMENT_ENHANCE_STAT_RATE = 0.07;

const QUESTS = [
  { id: "attack10", title: "升级攻击10次", stat: "attackUpgrades", target: 10, reward: 30 },
  { id: "enhance10", title: "强化装备10次", stat: "equipmentEnhances", target: 10, reward: 40 },
  { id: "break1", title: "装备突破1次", stat: "equipmentBreakthroughs", target: 1, reward: 100 },
  { id: "clear50", title: "通过50关", stat: "maxStageCleared", target: 50, reward: 300 },
  { id: "clear100", title: "通过100关", stat: "maxStageCleared", target: 100, reward: 800 },
  { id: "clear200", title: "通过200关", stat: "maxStageCleared", target: 200, reward: 2000 }
];


const ACHIEVEMENTS = [
  { id: "defeat50", title: "击败怪物50只", stat: "monstersDefeated", target: 50, reward: 60 },
  { id: "boss10", title: "击败BOSS10只", stat: "bossesDefeated", target: 10, reward: 120 },
  { id: "stage50", title: "最高关卡达到50", stat: "maxStageCleared", target: 50, reward: 150 },
  { id: "lottery30", title: "抽奖30次", stat: "lotteryDraws", target: 30, reward: 80 },
  { id: "enhance20", title: "强化装备20次", stat: "equipmentEnhances", target: 20, reward: 90 },
  { id: "break3", title: "装备突破3次", stat: "equipmentBreakthroughs", target: 3, reward: 160 },
  { id: "fairy10", title: "精灵升级10次", stat: "fairyUpgrades", target: 10, reward: 110 }
];


const MILESTONE_REWARDS = [
  {
    id: "stage100",
    stage: 100,
    title: "突破第100关：幽竹夜林开放",
    diamonds: 500,
    effects: ["结界强化上限提高到 Lv.12"]
  },
  {
    id: "stage200",
    stage: 200,
    title: "突破第200关：红枫古道开放",
    diamonds: 800,
    grantEquipmentRarity: "legendary",
    bonusBoxes: { equipment_legendary: 1, fairy_stone: 2 },
    effects: ["获得传说装备箱", "解锁精灵进化"]
  },
  {
    id: "stage400",
    stage: 400,
    title: "突破第400关：月影狐道开放",
    diamonds: 1200,
    bonusBoxes: { equipment_epic: 2, equipment_rare: 3, fairy_stone: 3 },
    effects: ["高收益区域开放"]
  },
  {
    id: "stage600",
    stage: 600,
    title: "突破第600关：朱印天桥开放",
    diamonds: 1800,
    grantEquipmentRarity: "legendary",
    bonusBoxes: { equipment_legendary: 1, equipment_epic: 2, fairy_stone: 4 },
    effects: ["突破区域开放"]
  },
  {
    id: "stage800",
    stage: 800,
    title: "突破第800关：天照神域开放",
    diamonds: 2500,
    bonusBoxes: { equipment_legendary: 2, equipment_epic: 3, fairy_stone: 6 },
    effects: ["终盘区域开放"]
  },
  {
    id: "stage900",
    stage: 900,
    title: "突破第900关：星霜狐原开放",
    diamonds: 3200,
    bonusBoxes: { equipment_legendary: 2, equipment_epic: 4, fairy_stone: 7 },
    effects: ["星霜区域开放", "星霜妖影与星霜九尾出现"]
  },
  {
    id: "stage1000",
    stage: 1000,
    title: "突破第1000关：最终层达成",
    diamonds: 5000,
    grantEquipmentRarity: "eternal",
    bonusBoxes: { equipment_legendary: 3, fairy_stone: 8 },
    effects: ["达到当前最高地图层数"]
  }
];

const EQUIPMENT_AFFIX_TYPES = [
  "attackPercent",
  "hpPercent",
  "critDamagePercent",
  "goldPercent",
  "bossDamagePercent",
  "skillCooldownPercent",
  "lifeStealPercent",
  "foxfireDamagePercent"
];

const SKILL_IDS = ["foxfire", "barrier", "kagura"];
const SKILL_MAX_LEVEL = 10;
const SKILL_FLASH_DURATION = 0.9;
const SKILL_FRAME_COUNT = 4;

const SKILL_STATUS_LABELS = {
  foxfire: "狐火",
  barrier: "结界",
  kagura: "神乐"
};


const DODGE_RATE_MAX = 0.25;
const DODGE_RATE_STEP = 0.01;
const LIFESTEAL_RATE_MAX = 0.12;
const LIFESTEAL_RATE_STEP = 0.005;
const GOLD_BONUS_MAX = 0.6;
const GOLD_BONUS_STEP = 0.03;

const defaultState = () => ({
  selectedTab: "character",
  equipmentSort: "scoreDesc",
  stage: 1,
  phase: "walking",
  walkProgress: 0,
  combatTimer: 0,
  canManualAdvance: false,
  lastFailedStage: null,
  lastSavedAt: Date.now(),
  hero: {
    name: "角色",
    level: 1,
    maxHP: 130,
    hp: 130,
    attack: 24,
    defense: 5,
    critRate: 0.12,
    critMultiplier: CRIT_MULTIPLIER_MIN,
    diamonds: 0,
    dodgeRate: 0,
    lifeStealRate: 0,
    goldBonus: 0,
    gold: 0,
    spiritShards: 0
  },
  monster: null,
  fairyLevel: 0,
  inventory: starterItems(),
  equippedIDs: {
    weapon: "starter-weapon",
    armor: "starter-armor",
    accessory: "starter-accessory"
  },
  latestLotteryResult: "奖池已经开放。",
  boxes: starterBoxes(),
  claimedBoxMilestones: {},
  claimedAreaRewards: {},
  codex: starterCodex(),
  claimedCodexRewards: {},
  rebirth: starterRebirth(),
  strategies: starterStrategies(),
  activity: starterActivityState(),
  limitedActivity: starterLimitedActivityState(),
  nextBattleModifier: null,
  areaEventStage: 0,
  lotteryMode: "equipment",
  lotteryPity: 0,
  fairyPity: 0,
  sellRarities: {
    common: true,
    rare: true,
    epic: false,
    legendary: false
  },
  sellBelowEquipped: false,
  fairyReleaseRarities: {
    common: true,
    rare: true,
    epic: false,
    legendary: false
  },
  releaseBelowEquippedFairy: false,
  fairies: starterFairies(),
  equippedFairyID: "starter-fairy",
  questStats: {
    attackUpgrades: 0,
    equipmentEnhances: 0,
    equipmentBreakthroughs: 0,
    maxStageCleared: 0,
    monstersDefeated: 0,
    bossesDefeated: 0,
    lotteryDraws: 0,
    fairyUpgrades: 0
  },
  claimedQuestIDs: [],
  claimedQuestCounts: {},
  claimedAchievementCounts: {},
  skills: starterSkills(),
  eventLog: ["冒险开始，角色会自动前进。"]
});

function starterSkills() {
  return {
    foxfire: {
      level: 1,
      unlocked: false
    },
    barrier: {
      level: 1,
      unlocked: false
    },
    kagura: {
      level: 1,
      unlocked: false
    }
  };
}

function starterItems() {
  return [
    {
      id: "starter-weapon",
      name: "训练短剑",
      slot: "weapon",
      rarity: "common",
      attack: 4,
      defense: 0,
      maxHP: 0,
      critRate: 0,
      stageFound: 1
    },
    {
      id: "starter-armor",
      name: "旅行披风",
      slot: "armor",
      rarity: "common",
      attack: 0,
      defense: 2,
      maxHP: 20,
      critRate: 0,
      stageFound: 1
    },
    {
      id: "starter-accessory",
      name: "铃铛护符",
      slot: "accessory",
      rarity: "common",
      attack: 0,
      defense: 0,
      maxHP: 0,
      critRate: 0.02,
      stageFound: 1
    }
  ];
}

function starterFairies() {
  return [
    {
      id: "starter-fairy",
      name: "小灯狐",
      rarity: "common",
      level: 1,
      quality: 100,
      attack: 2,
      defense: 1,
      maxHP: 12,
      critRate: 0,
      passive: fairyPassiveByRarity("common"),
      source: "starter"
    }
  ];
}




function starterCodex() {
  return {
    equipmentRarities: {},
    equipmentNames: {},
    fairyNames: {},
    fairyPassives: {},
    bossTypes: {},
    areas: {},
    boxes: {}
  };
}

function starterRebirth() {
  return {
    count: 0,
    soulPoints: 0,
    totalSoulPoints: 0,
    upgrades: {
      attackSoul: 0,
      guardianSoul: 0,
      fortuneSoul: 0,
      foxfireSoul: 0,
      exploreSoul: 0
    }
  };
}

function starterStrategies() {
  return { ...DEFAULT_STRATEGIES };
}

function starterActivityState() {
  return {
    activeRun: null,
    completedToday: {},
    lastDayKey: "",
    totalRiftsCleared: 0,
    totalBountiesCleared: 0
  };
}

function starterLimitedActivityState() {
  return {
    lastDayKey: "",
    claimed: {},
    dailyClaimed: {}
  };
}

function starterBoxes() {
  return {
    equipment_common: 0,
    equipment_rare: 0,
    equipment_epic: 0,
    equipment_legendary: 0,
    fairy_stone: 0
  };
}

function activityDayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function ensureActivityState() {
  state.activity = {
    ...starterActivityState(),
    ...(state.activity || {})
  };

  const today = activityDayKey();
  if (state.activity.lastDayKey !== today) {
    state.activity.completedToday = {};
    state.activity.lastDayKey = today;
  }

  if (state.activity.activeRun && !["rift", "bounty"].includes(state.activity.activeRun.kind)) {
    state.activity.activeRun = null;
  }
}

const LIMITED_ACTIVITY_EVENTS = [
  {
    id: "summer_festival",
    tag: "夏日祭",
    title: "夏日祭讨伐令",
    subtitle: "今日完成 2 次秘境或 1 次悬赏",
    target: 2,
    reward: { diamonds: 120, boxes: { equipment_epic: 1, fairy_stone: 1 } },
    icon: "activity_rift_icon.png"
  },
  {
    id: "summer_boss",
    tag: "限时",
    title: "海灯悬赏 BOSS",
    subtitle: "累计击败 3 次悬赏 BOSS",
    target: 3,
    reward: { diamonds: 180, boxes: { equipment_legendary: 1, fairy_stone: 2 } },
    icon: "bounty_order_icon.png",
    once: true
  },
  {
    id: "daily_chest",
    tag: "每日",
    title: "日常宝箱",
    subtitle: "每日登录即可领取",
    target: 1,
    reward: { diamonds: 60, boxes: { equipment_rare: 1, fairy_stone: 1 } },
    icon: "daily_chest_icon.png",
    daily: true
  },
  {
    id: "charge_30",
    tag: "累充",
    title: "累充 ¥30 返礼",
    subtitle: "领取任意礼包累计达到 ¥30",
    target: 30,
    reward: { diamonds: 220, boxes: { equipment_epic: 2, fairy_stone: 2 } },
    icon: "activity_icon.png",
    charge: true,
    once: true
  },
  {
    id: "charge_68",
    tag: "豪礼",
    title: "累充 ¥68 返礼",
    subtitle: "领取礼包累计达到 ¥68",
    target: 68,
    reward: { diamonds: 420, boxes: { equipment_legendary: 1, fairy_stone: 4 } },
    icon: "activity_icon.png",
    charge: true,
    once: true
  }
];

function ensureLimitedActivityState() {
  state.limitedActivity = {
    ...starterLimitedActivityState(),
    ...(state.limitedActivity || {})
  };

  const today = activityDayKey();
  if (state.limitedActivity.lastDayKey !== today) {
    state.limitedActivity.dailyClaimed = {};
    state.limitedActivity.lastDayKey = today;
  }
}

function premiumTotalSpent() {
  ensureFirstChargeState();
  return PREMIUM_PACKS.reduce((sum, pack) => sum + (premiumPackClaimed(pack.id) ? pack.price : 0), 0);
}

function limitedActivityProgress(event) {
  ensureActivityState();
  ensureLimitedActivityState();

  if (event.daily) return state.limitedActivity.dailyClaimed[event.id] ? 1 : 1;
  if (event.charge) return Math.min(event.target, premiumTotalSpent());
  if (event.id === "summer_boss") return Math.min(event.target, Number(state.activity.totalBountiesCleared) || 0);

  const today = state.activity.completedToday || {};
  const riftCount = ACTIVITY_RIFTS.reduce((sum, rift) => sum + (Number(today[rift.id]) || 0), 0);
  const bountyCount = Number(today.bounty) || 0;
  return Math.min(event.target, riftCount + bountyCount * 2);
}

function limitedActivityClaimed(event) {
  ensureLimitedActivityState();
  const bucket = event.daily ? state.limitedActivity.dailyClaimed : state.limitedActivity.claimed;
  return Boolean(bucket?.[event.id]);
}

function limitedActivityCanClaim(event) {
  return !limitedActivityClaimed(event) && limitedActivityProgress(event) >= event.target;
}

function limitedActivityClaimableCount() {
  ensureLimitedActivityState();
  return LIMITED_ACTIVITY_EVENTS.filter(limitedActivityCanClaim).length;
}

function rewardSummary(reward = {}) {
  const parts = [];
  if (reward.diamonds) parts.push(`钻石 x${reward.diamonds}`);
  Object.entries(reward.boxes || {}).forEach(([id, count]) => {
    parts.push(`${boxName(id)} x${count}`);
  });
  return parts.join("、") || "奖励";
}

function grantLimitedActivityReward(eventId) {
  const event = LIMITED_ACTIVITY_EVENTS.find((entry) => entry.id === eventId);
  if (!event) return false;
  ensureLimitedActivityState();

  if (limitedActivityClaimed(event)) {
    pushLog("这个福利奖励已经领取过了。");
    return false;
  }

  if (!limitedActivityCanClaim(event)) {
    pushLog("活动目标还没有完成。");
    return false;
  }

  const bucket = event.daily ? state.limitedActivity.dailyClaimed : state.limitedActivity.claimed;
  bucket[event.id] = true;

  const reward = event.reward || {};
  state.hero.diamonds = Math.max(0, Number(state.hero.diamonds) || 0) + (Number(reward.diamonds) || 0);
  const boxText = grantBoxesAndText(reward.boxes || {}, 1);
  const rewardText = [reward.diamonds ? `钻石 x${reward.diamonds}` : "", boxText].filter(Boolean).join("、");

  pushLog(`${event.title}领取成功：${rewardText || "获得奖励"}。`);
  saveState();
  render();
  renderLimitedActivityModal();
  return true;
}

function dailyDropEvent() {
  const key = activityDayKey();
  const value = key.split("-").join("");
  const index = Number(value) % DAILY_DROP_EVENTS.length;
  return DAILY_DROP_EVENTS[index] || DAILY_DROP_EVENTS[0];
}

function activityRunConfig(run = state.activity?.activeRun) {
  if (!run) return null;
  if (run.kind === "rift") return ACTIVITY_RIFTS.find((rift) => rift.id === run.id) || null;
  if (run.kind === "bounty") return BOUNTY_BOSS;
  return null;
}

function currentActivityMultipliers(stageValue = state.monster?.stage || state.stage) {
  ensureActivityState();
  const daily = dailyDropEvent()?.multipliers || {};
  const activeRun = Number(state.activity?.activeRun?.stage) === Number(stageValue)
    ? state.activity.activeRun
    : null;
  const run = activityRunConfig(activeRun)?.multipliers || {};

  return {
    gold: (Number(daily.gold) || 1) * (Number(run.gold) || 1),
    shard: (Number(daily.shard) || 1) * (Number(run.shard) || 1),
    dropBonus: (Number(daily.dropBonus) || 0) + (Number(run.dropBonus) || 0),
    legendaryBonus: (Number(daily.legendaryBonus) || 0) + (Number(run.legendaryBonus) || 0),
    monsterHp: Number(run.monsterHp) || 1,
    monsterAttack: Number(run.monsterAttack) || 1,
    monsterDefense: Number(run.monsterDefense) || 1
  };
}

function activityRunLabel(run = state.activity?.activeRun) {
  const config = activityRunConfig(run);
  if (!config) return "";
  return run?.kind === "bounty" ? "悬赏 BOSS" : config.name;
}

function activityUnlocked(unlockStage = 1) {
  return Math.max(Number(state.questStats?.maxStageCleared) || 0, Number(state.stage) || 1) >= unlockStage;
}

function showActivityNotice(text, type = "normal") {
  activityNoticeText = text;
  activityNoticeType = type;
  activityNoticeTimer = 2.6;
}

function updateActivityNotice(delta) {
  if (activityNoticeTimer <= 0) return;
  activityNoticeTimer = Math.max(0, activityNoticeTimer - delta);
}



const els = {
  stageLabel: document.getElementById("stageLabel"),
  statusText: document.getElementById("statusText"),
  manualAdvance: document.getElementById("manualAdvance"),
  goldText: document.getElementById("goldText"),
  offlineBanner: document.getElementById("offlineBanner"),
  offlineText: document.getElementById("offlineText"),
  closeOffline: document.getElementById("closeOffline"),
  battlefield: document.querySelector(".battlefield"),
  ground: document.querySelector(".ground"),
  heroSprite: document.getElementById("heroSprite"),
  monsterSprite: document.getElementById("monsterSprite"),
  hitSprite: document.getElementById("hitSprite"),
  failOverlay: document.getElementById("failOverlay"),
  heroName: document.getElementById("heroName"),
  heroHp: document.getElementById("heroHp"),
  heroHpFill: document.getElementById("heroHpFill"),
  monsterName: document.getElementById("monsterName"),
  monsterHp: document.getElementById("monsterHp"),
  monsterHpFill: document.getElementById("monsterHpFill"),
  eventLog: document.getElementById("eventLog"),
  panelContent: document.getElementById("panelContent")
};

// PREMIUM_SYSTEM_BEGIN
const PREMIUM_PACKS = [
  {
    id: "pack6",
    price: 6,
    shortLabel: "首充",
    badge: "首充限定",
    title: "首充 ¥6",
    valueText: "获得 1000% 价值奖励",
    subtitle: "传说三件套 · 自动装备 · 自动锁定"
  },
  {
    id: "pack30",
    price: 30,
    shortLabel: "¥30",
    badge: "进阶礼包",
    title: "进阶 ¥30",
    valueText: "九尾狐灵与限定时装",
    subtitle: "特别九尾狐精灵 · 限定时装"
  },
  {
    id: "pack68",
    price: 68,
    shortLabel: "¥68",
    badge: "永恒锻造",
    title: "永恒 ¥68",
    valueText: "永恒锻造石与限定时装",
    subtitle: "1块永恒锻造石 · 限定时装"
  },
  {
    id: "pack128",
    price: 128,
    shortLabel: "¥128",
    badge: "终极神装",
    title: "终极 ¥128",
    valueText: "2块永恒锻造石与限定时装",
    subtitle: "2块永恒锻造石 · 限定时装"
  }
];

const FASHION_ITEMS = [
  {
    id: "fashion_red_miko",
    name: "狐灵学院制服",
    rarity: "legendary",
    sourcePack: "pack30",
    description: "藏蓝JK制服风格的限定时装。偏向生存、暴击和金币收益。",
    stats: {
      attackPercent: 0.12,
      hpPercent: 0.18,
      critRate: 0.03,
      goldPercent: 0.20
    }
  },
  {
    id: "fashion_moon_kitsune",
    name: "月读狐火羽织",
    rarity: "mythic",
    sourcePack: "pack68",
    description: "蓝色狐火缠绕的月夜羽织。偏向技能、暴伤和吸血。",
    stats: {
      attackPercent: 0.18,
      hpPercent: 0.18,
      critDamagePercent: 0.35,
      skillCooldownPercent: 0.12,
      lifeStealRate: 0.03,
      foxfireDamagePercent: 0.18
    }
  },
  {
    id: "fashion_golden_ninetails",
    name: "九尾金焰神装",
    rarity: "eternal",
    sourcePack: "pack128",
    description: "金色传说感的最终限定时装。偏向全局输出和高层推进。",
    stats: {
      attackPercent: 0.28,
      hpPercent: 0.28,
      critRate: 0.05,
      critDamagePercent: 0.50,
      goldPercent: 0.35,
      bossDamagePercent: 0.25,
      lifeStealRate: 0.035
    }
  }
];

const ETERNAL_FORGE_TARGET_ENHANCE_LEVEL = 30;

function ensureFashionState() {
  const legacyForge = Math.max(0, Number(state["mythicForgeStones"]) || 0);

  state.ownedFashionIDs = state.ownedFashionIDs || {};
  state.equippedFashionID = state.equippedFashionID || null;
  state.eternalForgeStones = Math.max(0, Number(state.eternalForgeStones) || 0, legacyForge);

  if ("mythicForgeStones" in state) {
    delete state["mythicForgeStones"];
  }

  if (state.equippedFashionID && !state.ownedFashionIDs[state.equippedFashionID]) {
    state.equippedFashionID = null;
  }
}





function fashionById(id) {
  return FASHION_ITEMS.find((item) => item.id === id) || null;
}

function fashionOwned(id) {
  ensureFashionState();
  return Boolean(state.ownedFashionIDs[id]);
}

function equippedFashion() {
  ensureFashionState();
  return fashionById(state.equippedFashionID);
}

function fashionStatBonus() {
  const fashion = equippedFashion();
  const base = {
    attackFlat: 0,
    defenseFlat: 0,
    maxHPFlat: 0,
    attackPercent: 0,
    hpPercent: 0,
    critRate: 0,
    critDamagePercent: 0,
    dodgeRate: 0,
    lifeStealRate: 0,
    goldPercent: 0,
    bossDamagePercent: 0,
    skillCooldownPercent: 0,
    foxfireDamagePercent: 0
  };

  return {
    ...base,
    ...(fashion?.stats || {})
  };
}

function fashionAttackPercentBonus() {
  return Math.max(0, Number(fashionStatBonus().attackPercent) || 0);
}

function fashionHpPercentBonus() {
  return Math.max(0, Number(fashionStatBonus().hpPercent) || 0);
}

function fashionCritRateBonus() {
  return Math.max(0, Number(fashionStatBonus().critRate) || 0);
}

function fashionCritDamageBonus() {
  return Math.max(0, Number(fashionStatBonus().critDamagePercent) || 0);
}

function fashionDodgeBonus() {
  return Math.max(0, Number(fashionStatBonus().dodgeRate) || 0);
}

function fashionLifeStealBonus() {
  return Math.max(0, Number(fashionStatBonus().lifeStealRate) || 0);
}

function fashionGoldBonus() {
  return Math.max(0, Number(fashionStatBonus().goldPercent) || 0);
}

function fashionBossDamageBonus() {
  return Math.max(0, Number(fashionStatBonus().bossDamagePercent) || 0);
}

function fashionSkillCooldownReduction() {
  return Math.max(0, Number(fashionStatBonus().skillCooldownPercent) || 0);
}

function fashionFoxfireDamageBonus() {
  return Math.max(0, Number(fashionStatBonus().foxfireDamagePercent) || 0);
}

function fashionStatLine(fashion) {
  const stats = fashion?.stats || {};
  const parts = [];

  if (stats.attackFlat) parts.push(`攻击 +${stats.attackFlat}`);
  if (stats.defenseFlat) parts.push(`防御 +${stats.defenseFlat}`);
  if (stats.maxHPFlat) parts.push(`生命 +${stats.maxHPFlat}`);
  if (stats.attackPercent) parts.push(`攻击 +${Math.round(stats.attackPercent * 100)}%`);
  if (stats.hpPercent) parts.push(`生命 +${Math.round(stats.hpPercent * 100)}%`);
  if (stats.critRate) parts.push(`暴击 +${Math.round(stats.critRate * 100)}%`);
  if (stats.critDamagePercent) parts.push(`暴伤 +${Math.round(stats.critDamagePercent * 100)}%`);
  if (stats.lifeStealRate) parts.push(`吸血 +${Math.round(stats.lifeStealRate * 100)}%`);
  if (stats.goldPercent) parts.push(`金币 +${Math.round(stats.goldPercent * 100)}%`);
  if (stats.bossDamagePercent) parts.push(`BOSS伤害 +${Math.round(stats.bossDamagePercent * 100)}%`);
  if (stats.skillCooldownPercent) parts.push(`技能冷却 -${Math.round(stats.skillCooldownPercent * 100)}%`);
  if (stats.foxfireDamagePercent) parts.push(`狐火伤害 +${Math.round(stats.foxfireDamagePercent * 100)}%`);

  return parts.join("  ") || "无属性";
}

function grantFashion(id) {
  ensureFashionState();

  const fashion = fashionById(id);
  if (!fashion) return false;

  state.ownedFashionIDs[id] = true;

  if (!state.equippedFashionID) {
    state.equippedFashionID = id;
  }

  return true;
}

function equipFashion(id) {
  ensureFashionState();

  const fashion = fashionById(id);
  if (!fashion) return false;

  if (!fashionOwned(id)) {
    pushLog("该时装尚未获得。");
    return false;
  }

  state.equippedFashionID = id;
  pushLog(`已穿戴时装：${fashion.name}。`);
  saveState();
  render();
  return true;
}

function fashionCard(fashion) {
  const owned = fashionOwned(fashion.id);
  const equipped = state.equippedFashionID === fashion.id;

  return `
    <div class="fashion-card ${owned ? "owned" : "locked"} ${equipped ? "equipped" : ""}">
      <div class="fashion-avatar rarity-badge-${fashion.rarity}">
        <span>${owned ? "衣" : "锁"}</span>
      </div>

      <div class="fashion-body">
        <div class="rarity-card-head">
          <span>${owned ? "已获得" : "充值限定"} · ${rarityName(fashion.rarity)}</span>
          <em class="rarity-badge rarity-badge-${fashion.rarity}">${equipped ? "穿戴中" : rarityName(fashion.rarity)}</em>
        </div>

        <strong>${escapeHTML(fashion.name)}</strong>
        <span>${escapeHTML(fashion.description)}</span>
        <span class="fashion-stat-line">${fashionStatLine(fashion)}</span>

        <button class="mini-action" data-equip-fashion="${fashion.id}" ${owned && !equipped ? "" : "disabled"}>
          ${equipped ? "穿戴中" : owned ? "穿戴" : "充值获得"}
        </button>
      </div>
    </div>
  `;
}

function renderFashionPanel() {
  ensureFashionState();

  const ownedCount = FASHION_ITEMS.filter((item) => fashionOwned(item.id)).length;
  const equipped = equippedFashion();

  return `
    <div class="fashion-panel">
      <div class="panel-title fashion-panel-title">
        <h2>时装</h2>
        <span>${ownedCount}/${FASHION_ITEMS.length}｜${eternalForgeStoneIconHTML("tiny")} ${state.eternalForgeStones}</span>
      </div>

      <div class="fashion-summary">
        <strong>${equipped ? `当前：${escapeHTML(equipped.name)}` : "当前：未穿戴"}</strong>
        <span>${equipped ? fashionStatLine(equipped) : "时装只能通过充值获得，属性会直接计入角色总属性。"}</span>
      </div>

      <div class="forge-stone-panel">
        <div class="forge-stone-head">
          ${eternalForgeStoneIconHTML("large")}
          <div>
            <strong>永恒锻造石 x${state.eternalForgeStones}</strong>
            <span>点击普通装备卡片里的「使用永恒锻造石」，可把一件装备强化到 Lv.${ETERNAL_FORGE_TARGET_ENHANCE_LEVEL}，并提升为永恒级。</span>
          </div>
        </div>
      </div>

      <div class="fashion-list">
        ${FASHION_ITEMS.map(fashionCard).join("")}
      </div>
    </div>
  `;
}



function addEternalForgeStones(amount = 1) {
  ensureFashionState();
  const count = Math.max(0, Math.floor(Number(amount) || 0));
  state.eternalForgeStones += count;
  return count;
}





function useEternalForgeStone(id) {
  ensureFashionState();

  const item = state.inventory.find((entry) => entry.id === id);
  if (!item) return false;

  if (isEternalEquipment(item)) {
    pushLog(`${item.name} 已经是永恒级装备，无法继续使用永恒锻造石。`);
    saveState();
    render();
    return false;
  }

  if (forgeStoneCount() <= 0) {
    pushLog("永恒锻造石不足。");
    return false;
  }

  state.eternalForgeStones -= 1;

  item.rarity = "eternal";
  item.enhanceLevel = Math.max(Number(item.enhanceLevel) || 0, ETERNAL_FORGE_TARGET_ENHANCE_LEVEL);
  item.breakthrough = Math.max(Number(item.breakthrough) || 0, EQUIPMENT_BREAKTHROUGH_MAX_PLUS);
  item.quality = Math.max(Number(item.quality) || 100, 150);
  item.eternalAwakenLevel = Math.max(0, Number(item.eternalAwakenLevel) || 0);
  item.locked = true;
  item.source = item.source || "eternal_forge";

  if (typeof normalizeEquipment === "function") normalizeEquipment(item);
  if (typeof recordCodexEquipment === "function") recordCodexEquipment(item);

  // 永恒锻造视为一次装备突破，用来解锁神乐技能
  if (typeof addQuestProgress === "function") {
    addQuestProgress("equipmentBreakthroughs", 1);
  } else {
    state.questStats = state.questStats || {};
    state.questStats.equipmentBreakthroughs = (Number(state.questStats.equipmentBreakthroughs) || 0) + 1;
  }

  if (typeof syncSkillUnlocks === "function") syncSkillUnlocks();
  if (typeof skillState === "function") skillState("kagura").unlocked = true;

  state.hero.hp = Math.min(totalMaxHP(), totalMaxHP());

  pushLog(`使用永恒锻造石：${item.name} 已提升为永恒级，并解锁神乐祝福。`);
  saveState();
  render();

  return true;
}

// 兼容旧调用名
function useMythicForgeStone(id) {
  return useEternalForgeStone(id);
}





function premiumPackClaimed(id) {
  ensureFirstChargeState();
  return Boolean(state.paidPackClaims?.[id]);
}

function currentPremiumPack() {
  ensureFirstChargeState();
  return PREMIUM_PACKS.find((pack) => !premiumPackClaimed(pack.id)) || null;
}

function premiumPackById(id) {
  return PREMIUM_PACKS.find((pack) => pack.id === id) || null;
}

// PREMIUM_ASSET_USE_BEGIN
function gameResourcePath(fileName) {
  return `../GameResources/${fileName}`;
}

function eternalForgeStoneIconHTML(extraClass = "") {
  return `
    <img
      class="eternal-forge-stone-icon ${extraClass}"
      src="${gameResourcePath("eternal_forge_stone.png")}"
      alt="永恒锻造石"
      loading="lazy"
    >
  `;
}

function premiumRewardImageHTML(fileName, title, desc, extraClass = "") {
  return `
    <div class="first-charge-reward-icon premium-reward-image-card ${extraClass}">
      <div class="first-charge-red-ring"></div>
      <img src="${gameResourcePath(fileName)}" alt="${escapeHTML(title)}" loading="lazy">
      <span>${escapeHTML(title)}</span>
      <small>${escapeHTML(desc)}</small>
    </div>
  `;
}

function premiumNinetailsFrameIndex() {
  return Math.floor((performance.now() / 220) % 4);
}

function premiumNinetailsIdleSrc() {
  return gameResourcePath(`premium_ninetails_idle_${premiumNinetailsFrameIndex()}.png`);
}

function isPremiumNinetailsFairy(fairy) {
  if (!fairy) return false;

  const id = String(fairy.id || "");
  const source = String(fairy.source || "");
  const name = String(fairy.name || "");

  return id.startsWith("premium-nine-tail-")
    || source === "premium_pack30"
    || name.includes("九尾狐灵")
    || name.includes("九尾狐");
}

function equippedPremiumNinetailsFairy() {
  if (typeof ensurePetState === "function") ensurePetState();
  if (!state.pets?.ninetails?.owned || state.equippedPetID !== "ninetails") return null;

  const list = Array.isArray(state.fairies) ? state.fairies : [];
  const fairy = list.find((entry) => entry.id === state.equippedFairyID);

  return isPremiumNinetailsFairy(fairy) ? fairy : { name: "九尾狐灵", id: "premium-ninetails-pet" };
}



function findBattlePetContainer() {
  return document.querySelector(".battle-scene")
    || document.querySelector(".battle-stage")
    || document.querySelector(".battlefield")
    || document.querySelector(".battle-visual")
    || document.querySelector(".battle-arena")
    || document.querySelector("#battle")
    || document.querySelector(".scene")
    || null;
}

function ensurePremiumNinetailsBattlePet(heroLeftOverride = null) {
  let pet = document.getElementById("premiumNinetailsBattlePet");
  const fairy = equippedPremiumNinetailsFairy();

  if (!fairy || state.phase === "title") {
    if (pet) pet.remove();
    return;
  }

  const container = findBattlePetContainer();

  if (!container) {
    if (pet) pet.remove();
    return;
  }

  if (!pet) {
    pet = document.createElement("img");
    pet.id = "premiumNinetailsBattlePet";
    pet.className = "premium-ninetails-battle-pet";
    pet.alt = "九尾狐灵";
    pet.loading = "eager";
    container.appendChild(pet);
  } else if (pet.parentElement !== container) {
    container.appendChild(pet);
  }

  container.classList.add("premium-pet-position-context");

  const fallbackHeroLeft = state.phase === "walking"
    ? 18 + Math.min(1, Number(state.walkProgress) || 0) * 16
    : 32;

  const heroLeft = Number.isFinite(Number(heroLeftOverride))
    ? Number(heroLeftOverride)
    : fallbackHeroLeft;

  // 跟随逻辑：宠物在主角左后方一点点，和主角一起移动
  const petLeft = Math.max(8, Math.min(38, heroLeft - 8.5));

  // 位置调低，贴近地面；战斗时稍微靠上，避免和主角脚部完全重叠
  const petBottom = state.phase === "walking" ? 9 : 11;

  pet.src = premiumNinetailsIdleSrc();
  pet.style.setProperty("--pet-left", `${petLeft}%`);
  pet.style.setProperty("--pet-bottom", `${petBottom}%`);
  pet.dataset.phase = state.phase;
  pet.classList.toggle("walking", state.phase === "walking");
  pet.classList.toggle("fighting", state.phase === "fighting" || state.phase === "victory");

  pet.style.display = "";
}



if (!window.__premiumNinetailsPetTimer) {
  window.__premiumNinetailsPetTimer = setInterval(() => {
    try {
      ensurePremiumNinetailsBattlePet();
    } catch (error) {
      // ignore render timing errors
    }
  }, 220);
}
// PREMIUM_ASSET_USE_END

// PET_SYSTEM_BEGIN
const PET_DEFINITIONS = {
  ninetails: {
    id: "ninetails",
    name: "九尾狐灵",
    title: "充值限定宠物",
    skillName: "九尾狐火",
    description: "每隔一段时间自动释放狐火追击敌人，并提供攻击、生命、金币和BOSS伤害加成。"
  }
};

function starterPetState(id = "ninetails") {
  return {
    id,
    owned: false,
    equipped: false,
    level: 1,
    stars: 1,
    affection: 0,
    totalFeeds: 0
  };
}

function ensurePetState() {
  state.pets = state.pets || {};
  state.pets.ninetails = {
    ...starterPetState("ninetails"),
    ...(state.pets.ninetails || {})
  };

  const hasPremiumPack = Boolean(state.paidPackClaims?.pack30);
  const hasPremiumFairy = Array.isArray(state.fairies) && state.fairies.some(isPremiumNinetailsFairy);

  if (hasPremiumPack || hasPremiumFairy) {
    state.pets.ninetails.owned = true;
    if (!state.equippedPetID) state.equippedPetID = "ninetails";
  }

  state.pets.ninetails.level = Math.max(1, Math.min(50, Math.floor(Number(state.pets.ninetails.level) || 1)));
  state.pets.ninetails.stars = Math.max(1, Math.min(5, Math.floor(Number(state.pets.ninetails.stars) || 1)));
  state.pets.ninetails.affection = Math.max(0, Math.floor(Number(state.pets.ninetails.affection) || 0));
  state.pets.ninetails.totalFeeds = Math.max(0, Math.floor(Number(state.pets.ninetails.totalFeeds) || 0));

  if (state.equippedPetID && !state.pets[state.equippedPetID]?.owned) {
    state.equippedPetID = null;
  }
}

function grantPremiumNinetailsPet() {
  ensurePetState();
  state.pets.ninetails.owned = true;
  state.pets.ninetails.equipped = true;
  state.equippedPetID = "ninetails";
  return state.pets.ninetails;
}

function equippedPet() {
  ensurePetState();
  return state.equippedPetID ? state.pets[state.equippedPetID] : null;
}

function equippedNinetailsPet() {
  const pet = equippedPet();
  return pet?.id === "ninetails" && pet.owned ? pet : null;
}

function petAttackPercentBonus() {
  const pet = equippedNinetailsPet();
  if (!pet) return 0;
  return 0.03 + pet.level * 0.003 + pet.stars * 0.018;
}

function petHpPercentBonus() {
  const pet = equippedNinetailsPet();
  if (!pet) return 0;
  return 0.03 + pet.level * 0.002 + pet.stars * 0.015;
}

function petGoldBonus() {
  const pet = equippedNinetailsPet();
  if (!pet) return 0;
  return 0.04 + pet.stars * 0.025;
}

function petBossDamageBonus() {
  const pet = equippedNinetailsPet();
  if (!pet) return 0;
  return 0.04 + pet.level * 0.002 + pet.stars * 0.018;
}

function petSkillCooldownMax() {
  const pet = equippedNinetailsPet();
  if (!pet) return Infinity;
  return Math.max(5.2, 8.2 - pet.stars * 0.45 - pet.level * 0.025);
}

function petSkillMultiplier() {
  const pet = equippedNinetailsPet();
  if (!pet) return 0;
  return 1.80 + pet.level * 0.075 + pet.stars * 0.35;
}

function resetPetCombatRuntime() {
  petSkillCooldown = equippedNinetailsPet() ? 1.3 : 0;
}

function updatePetCombat(delta) {
  const pet = equippedNinetailsPet();
  if (!pet || state.phase !== "fighting" || !state.monster || state.monster.hp <= 0) return;

  petSkillCooldown -= delta;
  if (petSkillCooldown > 0) return;

  petSkillCooldown = petSkillCooldownMax();

  const reduction = typeof bossDamageTakenReduction === "function" ? bossDamageTakenReduction(state.monster) : 0;
  const rawDamage = Math.max(1, Math.floor(totalAttack() * petSkillMultiplier() * (1 - reduction)));
  const damage = applyOutgoingDamageBonuses(rawDamage, {
    boss: Boolean(state.monster?.isBoss),
    skill: true,
    pet: true,
    foxfire: true
  });

  const before = state.monster.hp;
  state.monster.hp = Math.max(0, state.monster.hp - damage);
  const actual = Math.min(before, damage);

  spawnFloatingText(`九尾狐火 -${actual}`, "skill", "monster");
  triggerCombatFeedback({ skill: true, boss: Boolean(state.monster?.isBoss), heroAttack: false });
}

function petFeedCost() {
  const pet = state.pets?.ninetails || starterPetState("ninetails");
  return 35 + pet.level * 12 + pet.stars * 20;
}

function feedNinetailsPet() {
  ensurePetState();
  const pet = state.pets.ninetails;

  if (!pet.owned) return false;

  if (pet.level >= 50) {
    pushLog("九尾狐灵已达到最高等级。");
    return false;
  }

  const cost = petFeedCost();

  if ((Number(state.hero.spiritShards) || 0) < cost) {
    pushLog("精灵碎片不足，无法喂养九尾狐灵。");
    return false;
  }

  state.hero.spiritShards -= cost;
  pet.level += 1;
  pet.affection += 5 + pet.stars;
  pet.totalFeeds += 1;

  pushLog(`九尾狐灵提升到 Lv.${pet.level}。`);
  saveState();
  render();

  return true;
}

function petStarCost() {
  const pet = state.pets?.ninetails || starterPetState("ninetails");
  return 350 + pet.stars * 450;
}

function starUpNinetailsPet() {
  ensurePetState();
  const pet = state.pets.ninetails;

  if (!pet.owned) return false;

  if (pet.stars >= 5) {
    pushLog("九尾狐灵已达到最高星级。");
    return false;
  }

  const cost = petStarCost();

  if ((Number(state.hero.diamonds) || 0) < cost) {
    pushLog("钻石不足，无法给九尾狐灵升星。");
    return false;
  }

  state.hero.diamonds -= cost;
  pet.stars += 1;
  pet.affection += 20;

  pushLog(`九尾狐灵升到 ${pet.stars} 星。`);
  saveState();
  render();

  return true;
}

function toggleNinetailsPetEquip() {
  ensurePetState();
  const pet = state.pets.ninetails;

  if (!pet.owned) return false;

  if (state.equippedPetID === "ninetails") {
    state.equippedPetID = null;
    pet.equipped = false;
    pushLog("九尾狐灵已取消跟随。");
  } else {
    state.equippedPetID = "ninetails";
    pet.equipped = true;
    pushLog("九尾狐灵开始跟随。");
  }

  saveState();
  render();

  return true;
}

function petBonusLine() {
  const pet = state.pets?.ninetails;

  if (!pet?.owned) return "未获得。通过 ¥30 礼包获得。";

  return `攻击 +${Math.round(petAttackPercentBonus() * 100)}%｜生命 +${Math.round(petHpPercentBonus() * 100)}%｜金币 +${Math.round(petGoldBonus() * 100)}%｜BOSS伤害 +${Math.round(petBossDamageBonus() * 100)}%｜技能 ${petSkillCooldownMax().toFixed(1)}s`;
}

function renderPetPanel() {
  ensurePetState();

  const pet = state.pets.ninetails;
  const owned = Boolean(pet.owned);
  const equipped = state.equippedPetID === "ninetails";

  return `
    <div class="pet-panel ${owned ? "owned" : "locked"}">
      <div class="panel-title pet-panel-title">
        <h2>宠物</h2>
        <span>${owned ? "九尾狐灵" : "未获得"}</span>
      </div>

      <div class="pet-card">
        <div class="pet-preview-wrap">
          <img class="pet-preview-img" src="${gameResourcePath(owned ? "premium_ninetails_idle_0.png" : "premium_ninetails_idle_charge.png")}" alt="九尾狐灵" loading="lazy">
        </div>

        <div class="pet-info">
          <strong>${PET_DEFINITIONS.ninetails.name} ${owned ? `Lv.${pet.level} / ${pet.stars}星` : ""}</strong>
          <span>${PET_DEFINITIONS.ninetails.description}</span>
          <span class="pet-bonus-line">${petBonusLine()}</span>
          <span>亲密度 ${pet.affection || 0}</span>

          <div class="pet-action-row">
            <button class="mini-action" data-pet-action="feed" ${owned && pet.level < 50 ? "" : "disabled"}>喂养：${petFeedCost()} 碎片</button>
            <button class="mini-action" data-pet-action="star" ${owned && pet.stars < 5 ? "" : "disabled"}>升星：${petStarCost()} 钻石</button>
            <button class="mini-action" data-pet-action="equip" ${owned ? "" : "disabled"}>${equipped ? "取消跟随" : "出战跟随"}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindPetPanelActions(root = document) {
  root.querySelectorAll("[data-pet-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.petAction === "feed") feedNinetailsPet();
      if (button.dataset.petAction === "star") starUpNinetailsPet();
      if (button.dataset.petAction === "equip") toggleNinetailsPetEquip();
    });
  });
}
// PET_SYSTEM_END


function premiumRewardBadge(text, title, desc, type = "") {
  return `
    <div class="first-charge-reward-icon premium-reward-badge ${type}">
      <div class="first-charge-red-ring"></div>
      <div class="premium-reward-symbol">${escapeHTML(text)}</div>
      <span>${escapeHTML(title)}</span>
      <small>${escapeHTML(desc)}</small>
    </div>
  `;
}

function premiumRewardHTML(pack) {
  if (!pack) {
    return `<div class="premium-all-claimed">已领取所有充值奖励礼包。</div>`;
  }

  if (pack.id === "pack6") {
    return `
      ${firstChargeIconHTML("weapon", "武器")}
      ${firstChargeIconHTML("armor", "护甲")}
      ${firstChargeIconHTML("accessory", "饰品")}
    `;
  }

  if (pack.id === "pack30") {
    return `
      ${premiumRewardImageHTML("premium_ninetails_idle_charge.png", "九尾狐灵", "充值限定精灵", "premium-ninetails-charge-card")}
      ${premiumRewardBadge("衣", "狐灵学院制服", "限定时装", "fashion")}
    `;
  }

  if (pack.id === "pack68") {
    return `
      ${premiumRewardImageHTML("eternal_forge_stone.png", "永恒锻造石", "装备永恒化", "eternal-forge-charge-card")}
      ${premiumRewardBadge("衣", "月读狐火羽织", "限定时装", "fashion")}
    `;
  }

  return `
    ${premiumRewardBadge("衣", "九尾金焰神装", "限定时装", "fashion")}
    ${premiumRewardImageHTML("eternal_forge_stone.png", "永恒锻造石 x2", "装备永恒化", "eternal-forge-charge-card")}
  `;
}



function premiumDetailHTML(pack) {
  if (!pack) {
    return `
      <strong>领取完成</strong>
      <span>已经领取所有充值档位奖励。</span>
    `;
  }

  if (pack.id === "pack6") {
    return `
      <strong>奖励内容</strong>
      <span>狐火御神剑：攻击、狐火伤害、BOSS伤害</span>
      <span>红白神乐战袍：生命、冷却缩短、吸血</span>
      <span>金狐御守：暴击伤害、金币获得、吸血</span>
    `;
  }

  if (pack.id === "pack30") {
    return `
      <strong>奖励内容</strong>
      <span>特别九尾狐精灵：永恒级、Lv.10、技能追加伤害被动</span>
      <span>狐灵学院制服：攻击、生命、暴击、金币收益提高</span>
    `;
  }

  if (pack.id === "pack68") {
    return `
      <strong>奖励内容</strong>
      <span>永恒锻造石 x1：把一件装备强化到 Lv.${ETERNAL_FORGE_TARGET_ENHANCE_LEVEL}，并提升到永恒级</span>
      <span>月读狐火羽织：技能冷却、暴伤、吸血、狐火伤害提高</span>
    `;
  }

  return `
    <strong>奖励内容</strong>
    <span>九尾金焰神装：攻击、生命、暴击、暴伤、金币、BOSS伤害提高</span>
    <span>永恒锻造石 x2：可强化两件核心装备</span>
  `;
}

function makePremiumNineTailFairy() {
  const stage = Math.max(300, Number(state.stage) || 1);
  const fairy = {
    id: `premium-nine-tail-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: "充值限定·九尾狐灵",
    rarity: "eternal",
    level: 6,
    quality: 135,
    attack: Math.ceil(90 + stage * 0.35),
    defense: Math.ceil(28 + stage * 0.08),
    maxHP: Math.ceil(420 + stage * 1.55),
    critRate: 0.06,
    passive: {
      type: "skillEcho",
      name: "九尾狐火",
      text: "技能命中时追加高额狐火伤害"
    },
    source: "premium_pack30",
    locked: true
  };

  if (typeof normalizeFairy === "function") normalizeFairy(fairy);
  if (typeof recordCodexFairy === "function") recordCodexFairy(fairy);

  return fairy;
}

function grantPremiumNineTailFairy() {
  state.fairies = Array.isArray(state.fairies) ? state.fairies : [];
  const existing = state.fairies.find((fairy) => fairy.source === "premium_pack30" || fairy.id?.startsWith("premium-nine-tail-"));

  if (existing) {
    existing.locked = true;
    existing.rarity = rarityRank(existing.rarity) >= rarityRank("eternal") ? existing.rarity : "eternal";
    state.equippedFairyID = existing.id;
    grantPremiumNinetailsPet();
    return existing;
  }

  const fairy = makePremiumNineTailFairy();
  state.fairies.unshift(fairy);
  state.equippedFairyID = fairy.id;
  grantPremiumNinetailsPet();

  return fairy;
}



function grantPremiumPackReward(packId) {
  ensureFirstChargeState();

  if (premiumPackClaimed(packId)) {
    pushLog("这个礼包已经领取过了。");
    return false;
  }

  state.paidPackClaims[packId] = true;

  if (packId === "pack6") {
    state.inventory = Array.isArray(state.inventory) ? state.inventory : [];
    state.equippedIDs = state.equippedIDs || {};

    const items = [
      makeFirstChargeEquipment("weapon"),
      makeFirstChargeEquipment("armor"),
      makeFirstChargeEquipment("accessory")
    ];

    items.forEach((item) => {
      state.inventory.unshift(item);
      state.equippedIDs[item.slot] = item.id;
    });

    state.firstChargeClaimed = true;
    pushLog(" 首充礼包领取成功：获得传说三件套，并已自动装备。");
  }

  if (packId === "pack30") {
    const fairy = grantPremiumNineTailFairy();
    grantFashion("fashion_red_miko");
    pushLog(` ¥30 礼包领取成功：获得 ${fairy.name} 与狐灵学院制服。`);
  }

  if (packId === "pack68") {
    addEternalForgeStones(1);
    grantFashion("fashion_moon_kitsune");
    pushLog(" ¥68 礼包领取成功：获得永恒锻造石 x1 与月读狐火羽织。");
  }

  if (packId === "pack128") {
    addEternalForgeStones(2);
    grantFashion("fashion_golden_ninetails");
    pushLog(" ¥128 礼包领取成功：获得九尾金焰神装与永恒锻造石 x2。");
  }

  state.hero.hp = Math.min(totalMaxHP(), totalMaxHP());

  saveState();
  render();

  if (currentPremiumPack()) {
    showFirstChargeModal(true);
  } else {
    hideFirstChargeModal();
    ensureFirstChargeUI();
  }

  return true;
}
// PREMIUM_SYSTEM_END

// PREMIUM_PERMANENT_HELPERS_BEGIN
function premiumClone(value) {
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return value;
  }
}

function isPremiumEquipment(item) {
  if (!item) return false;

  const source = String(item.source || "");
  const id = String(item.id || "");

  return source === "first_charge"
    || source === "eternal_forge"
    || source === "mythic_forge"
    || source.startsWith("premium")
    || id.startsWith("first-charge-");
}

function isPremiumFairy(fairy) {
  if (!fairy) return false;

  const source = String(fairy.source || "");
  const id = String(fairy.id || "");

  return source === "premium_pack30"
    || source.startsWith("premium")
    || id.startsWith("premium-nine-tail-");
}

function uniqueById(list) {
  const seen = new Set();

  return (list || []).filter((item) => {
    if (!item?.id || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

function capturePremiumStateForRebirth() {
  if (typeof ensureFirstChargeState === "function") ensureFirstChargeState();
  if (typeof ensureFashionState === "function") ensureFashionState();

  const premiumInventory = (state.inventory || []).filter(isPremiumEquipment).map(premiumClone);
  const premiumFairies = (state.fairies || []).filter(isPremiumFairy).map(premiumClone);

  const premiumEquippedIDs = {};

  ["weapon", "armor", "accessory"].forEach((slot) => {
    const id = state.equippedIDs?.[slot];
    const item = (state.inventory || []).find((entry) => entry.id === id);

    if (isPremiumEquipment(item)) {
      premiumEquippedIDs[slot] = id;
    }
  });

  const equippedFairy = (state.fairies || []).find((fairy) => fairy.id === state.equippedFairyID);

  return {
    paidPackClaims: premiumClone(state.paidPackClaims || {}),
    firstChargeClaimed: Boolean(state.firstChargeClaimed),
    ownedFashionIDs: premiumClone(state.ownedFashionIDs || {}),
    equippedFashionID: state.equippedFashionID || null,
    eternalForgeStones: Math.max(0, Number(state.eternalForgeStones) || 0),
    premiumInventory,
    premiumEquippedIDs,
    premiumFairies,
    equippedPremiumFairyID: isPremiumFairy(equippedFairy) ? equippedFairy.id : null,
    equipmentViewMode: state.equipmentViewMode === "fashion" ? "fashion" : "gear"
  };
}

function restorePremiumStateAfterRebirth(saved) {
  if (!saved) return;

  state.paidPackClaims = { ...(saved.paidPackClaims || {}) };

  if (saved.firstChargeClaimed) {
    state.paidPackClaims.pack6 = true;
  }

  state.firstChargeClaimed = Boolean(state.paidPackClaims.pack6);

  state.ownedFashionIDs = { ...(saved.ownedFashionIDs || {}) };
  state.equippedFashionID = saved.equippedFashionID && state.ownedFashionIDs[saved.equippedFashionID]
    ? saved.equippedFashionID
    : null;

  state.eternalForgeStones = Math.max(0, Number(saved.eternalForgeStones) || 0);
  state.equipmentViewMode = saved.equipmentViewMode === "fashion" ? "fashion" : "gear";

  const premiumInventory = (saved.premiumInventory || []).map(premiumClone);
  state.inventory = uniqueById([...premiumInventory, ...(state.inventory || [])]);

  const validItemIDs = new Set((state.inventory || []).map((item) => item.id));
  state.equippedIDs = { ...(state.equippedIDs || {}) };

  ["weapon", "armor", "accessory"].forEach((slot) => {
    const savedID = saved.premiumEquippedIDs?.[slot];

    if (savedID && validItemIDs.has(savedID)) {
      state.equippedIDs[slot] = savedID;
      return;
    }

    const candidate = premiumInventory.find((item) => item.slot === slot);

    if (candidate?.id && validItemIDs.has(candidate.id)) {
      state.equippedIDs[slot] = candidate.id;
    }
  });

  const premiumFairies = (saved.premiumFairies || []).map(premiumClone);
  state.fairies = uniqueById([...premiumFairies, ...(state.fairies || [])]);

  const validFairyIDs = new Set((state.fairies || []).map((fairy) => fairy.id));

  if (saved.equippedPremiumFairyID && validFairyIDs.has(saved.equippedPremiumFairyID)) {
    state.equippedFairyID = saved.equippedPremiumFairyID;
  } else if (premiumFairies[0]?.id && validFairyIDs.has(premiumFairies[0].id)) {
    state.equippedFairyID = premiumFairies[0].id;
  }

  if (typeof ensureFirstChargeState === "function") {
    ensureFirstChargeState();
  }
}
// PREMIUM_PERMANENT_HELPERS_END


// REBIRTH_RUN_FIX_BEGIN
const RESET_BUGGED_REBIRTH_POINTS = true;

function rebirthGainForClearedStage(clearedStage) {
  const cleared = Math.max(0, Math.floor(Number(clearedStage) || 0));

  if (cleared < 300) return 0;
  if (cleared < 400) return 1;
  if (cleared < 500) return 3;
  if (cleared < 600) return 7;
  if (cleared < 700) return 13;
  if (cleared < 800) return 21;
  if (cleared < 900) return 31;
  if (cleared < 999) return 43;

  return 55;
}

function repairRebirthRunProgress() {
  state.questStats = state.questStats || {};
  state.rebirth = state.rebirth || starterRebirth();

  const stage = Math.max(1, Number(state.stage) || 1);
  const savedMax = Math.max(0, Number(state.questStats.maxStageCleared) || 0);
  const rebirthCount = Math.max(0, Number(state.rebirth.count) || 0);

  let currentRunMax = Number(state.currentRunMaxStageCleared);

  const looksLikeOldCarryOverBug =
    rebirthCount > 0
    && stage < 300
    && savedMax >= 300
    && !state.__rebirthRunFixApplied;

  if (!Number.isFinite(currentRunMax)) {
    currentRunMax = looksLikeOldCarryOverBug
      ? Math.max(0, stage - 1)
      : savedMax;
  }

  if (looksLikeOldCarryOverBug) {
    currentRunMax = Math.max(0, stage - 1);

    if (RESET_BUGGED_REBIRTH_POINTS) {
      state.rebirth = starterRebirth();
      state.eventLog = Array.isArray(state.eventLog) ? state.eventLog : [];
      state.eventLog.unshift("已修复轮回点异常：当前周回最高关卡和错误御魂点已重置。");
    }

    state.__rebirthRunFixApplied = true;
  }

  state.currentRunMaxStageCleared = Math.max(0, Math.floor(currentRunMax));
  state.questStats.maxStageCleared = state.currentRunMaxStageCleared;
}
// REBIRTH_RUN_FIX_END

// ETERNAL_EQUIPMENT_GROWTH_BEGIN
const ETERNAL_AWAKEN_MAX = 5;

function forgeStoneCount() {
  if (typeof ensureFashionState === "function") ensureFashionState();
  return Math.max(0, Number(state.eternalForgeStones) || 0);
}

function isEternalEquipment(item) {
  return rarityRank(item?.rarity) >= rarityRank("eternal");
}

function eternalAwakenLevel(item) {
  if (!item || !isEternalEquipment(item)) return 0;
  return Math.max(0, Math.min(ETERNAL_AWAKEN_MAX, Number(item.eternalAwakenLevel) || 0));
}

function eternalAwakenStatMultiplier(item) {
  if (!isEternalEquipment(item)) return 1;
  return 1 + eternalAwakenLevel(item) * 0.08;
}

function eternalAwakenCritBonus(item) {
  if (!isEternalEquipment(item)) return 0;
  return eternalAwakenLevel(item) * 0.006;
}

function eternalAwakenCost(item) {
  const level = eternalAwakenLevel(item);
  const slotWeight = item?.slot === "weapon" ? 1.15 : item?.slot === "armor" ? 1.0 : 1.08;

  return {
    gold: Math.floor((45000 + level * 35000 + Math.pow(level + 1, 2) * 12000) * slotWeight),
    diamonds: Math.floor((260 + level * 180) * slotWeight),
    shards: Math.floor((220 + level * 150) * slotWeight)
  };
}

function eternalAwakenLine(item) {
  if (!isEternalEquipment(item)) return "";

  const level = eternalAwakenLevel(item);
  const statBonus = Math.round((eternalAwakenStatMultiplier(item) - 1) * 100);
  const critBonus = Math.round(eternalAwakenCritBonus(item) * 1000) / 10;

  return `永恒觉醒 Lv.${level}/${ETERNAL_AWAKEN_MAX}｜装备基础属性 +${statBonus}%｜暴击 +${critBonus}%`;
}

function eternalEquippedItems() {
  return equippedItems().filter(isEternalEquipment);
}

function eternalResonanceCount() {
  return eternalEquippedItems().length;
}

function eternalAwakenTotalLevel() {
  return eternalEquippedItems().reduce((sum, item) => sum + eternalAwakenLevel(item), 0);
}

function eternalResonanceAttackBonus() {
  const count = eternalResonanceCount();
  const awaken = eternalAwakenTotalLevel();

  if (count >= 3) return 0.12 + awaken * 0.01;
  if (count >= 2) return 0.07 + awaken * 0.006;
  if (count >= 1) return 0.04 + awaken * 0.004;

  return 0;
}

function eternalResonanceHpBonus() {
  const count = eternalResonanceCount();
  const awaken = eternalAwakenTotalLevel();

  if (count >= 3) return 0.16 + awaken * 0.012;
  if (count >= 2) return 0.09 + awaken * 0.007;
  if (count >= 1) return 0.04 + awaken * 0.004;

  return 0;
}

function eternalResonanceBossDamageBonus() {
  const count = eternalResonanceCount();
  const awaken = eternalAwakenTotalLevel();

  if (count >= 3) return 0.20 + awaken * 0.01;
  if (count >= 2) return 0.10 + awaken * 0.006;

  return 0;
}

function eternalResonanceSkillCooldownReduction() {
  const count = eternalResonanceCount();
  const awaken = eternalAwakenTotalLevel();

  if (count >= 3) return Math.min(0.20, 0.08 + awaken * 0.004);
  if (count >= 2) return Math.min(0.10, 0.04 + awaken * 0.002);

  return 0;
}

function eternalResonanceGoldBonus() {
  const count = eternalResonanceCount();
  if (count >= 3) return 0.16;
  if (count >= 2) return 0.08;
  return 0;
}

function eternalSetBonusName() {
  return "天照狐火共鸣";
}

function eternalPercent(value) {
  return `${Math.round((Number(value) || 0) * 100)}%`;
}

function eternalResonanceSummary() {
  const count = eternalResonanceCount();
  const awaken = eternalAwakenTotalLevel();

  if (count <= 0) {
    return `永恒三件套：${eternalSetBonusName()} 0/3｜未激活`;
  }

  return [
    `永恒三件套：${eternalSetBonusName()} ${count}/3`,
    `觉醒共振 Lv.${awaken}`,
    `攻击 +${eternalPercent(eternalResonanceAttackBonus())}`,
    `生命 +${eternalPercent(eternalResonanceHpBonus())}`,
    eternalResonanceBossDamageBonus() > 0 ? `BOSS +${eternalPercent(eternalResonanceBossDamageBonus())}` : "",
    eternalResonanceGoldBonus() > 0 ? `金币 +${eternalPercent(eternalResonanceGoldBonus())}` : "",
    eternalResonanceSkillCooldownReduction() > 0 ? `冷却 -${eternalPercent(eternalResonanceSkillCooldownReduction())}` : ""
  ].filter(Boolean).join("｜");
}

function eternalSetBonusPanelHTML() {
  const count = eternalResonanceCount();
  const awaken = eternalAwakenTotalLevel();

  const active1 = count >= 1;
  const active2 = count >= 2;
  const active3 = count >= 3;

  return `
    <div class="eternal-set-panel ${count >= 3 ? "complete" : count > 0 ? "active" : "locked"}">
      <div class="eternal-set-head">
        <div class="eternal-set-emblem">
          <span>永</span>
        </div>

        <div class="eternal-set-title">
          <strong>永恒三件套：${eternalSetBonusName()}</strong>
          <span>${count}/3 件已装备｜觉醒共振 Lv.${awaken}</span>
        </div>
      </div>

      <div class="eternal-set-progress">
        <span class="${count >= 1 ? "on" : ""}">1</span>
        <i></i>
        <span class="${count >= 2 ? "on" : ""}">2</span>
        <i></i>
        <span class="${count >= 3 ? "on" : ""}">3</span>
      </div>

      <div class="eternal-set-grid">
        <div class="eternal-set-row ${active1 ? "active" : "locked"}">
          <strong>1件套</strong>
          <span>天照余烬：攻击 +${eternalPercent(active1 ? eternalResonanceAttackBonus() : 0.04)}，生命 +${eternalPercent(active1 ? eternalResonanceHpBonus() : 0.04)}</span>
        </div>

        <div class="eternal-set-row ${active2 ? "active" : "locked"}">
          <strong>2件套</strong>
          <span>狐火连锁：BOSS伤害 +${eternalPercent(active2 ? eternalResonanceBossDamageBonus() : 0.10)}，金币 +8%，技能冷却最多 -10%</span>
        </div>

        <div class="eternal-set-row ${active3 ? "active" : "locked"}">
          <strong>3件套</strong>
          <span>天照狐火共鸣：攻击、生命、BOSS伤害、金币、技能冷却全部强化。当前冷却 -${eternalPercent(eternalResonanceSkillCooldownReduction())}</span>
        </div>
      </div>

      <div class="eternal-set-note">
        觉醒共振：已装备永恒装备的觉醒等级合计越高，攻击、生命、BOSS伤害和冷却效果越强。
      </div>
    </div>
  `;
}



function awakenEternalEquipment(id) {
  const item = state.inventory.find((entry) => entry.id === id);
  if (!item) return false;

  if (!isEternalEquipment(item)) {
    pushLog("只有永恒装备可以觉醒。");
    return false;
  }

  const level = eternalAwakenLevel(item);

  if (level >= ETERNAL_AWAKEN_MAX) {
    pushLog(`${item.name} 已达到永恒觉醒最高等级。`);
    return false;
  }

  const cost = eternalAwakenCost(item);

  if ((Number(state.hero.gold) || 0) < cost.gold) {
    pushLog("金币不足，无法进行永恒觉醒。");
    return false;
  }

  if ((Number(state.hero.diamonds) || 0) < cost.diamonds) {
    pushLog("钻石不足，无法进行永恒觉醒。");
    return false;
  }

  if ((Number(state.hero.spiritShards) || 0) < cost.shards) {
    pushLog("精灵碎片不足，无法进行永恒觉醒。");
    return false;
  }

  state.hero.gold -= cost.gold;
  state.hero.diamonds -= cost.diamonds;
  state.hero.spiritShards -= cost.shards;

  item.eternalAwakenLevel = level + 1;
  item.locked = true;

  if (typeof recordCodexEquipment === "function") recordCodexEquipment(item);

  state.hero.hp = Math.min(totalMaxHP(), totalMaxHP());

  pushLog(`${item.name} 永恒觉醒到 Lv.${item.eternalAwakenLevel}。`);
  saveState();
  render();

  return true;
}
// ETERNAL_EQUIPMENT_GROWTH_END

let state = loadState();
let heroCooldown = 0;
let monsterCooldown = 0;
let lastFrame = performance.now();
let autosave = 0;
let anim = 0;
let victoryTimer = 0;
let skillCooldowns = {};
let skillEffects = {};
let skillFlashTimer = 0;
let skillFlashText = "";
let skillFlashType = "";
let skillFlashes = {};
let bgScrollX = 0;
let midScrollX = 0;
let groundScrollX = 0;
let devResetArmedUntil = 0;
let floatingTexts = [];
let floatingTextSeq = 0;
let strategyTimer = 0;
let monsterHitShakeTimer = 0;
let monsterHitShakeBoss = false;
let heroAttackPulseTimer = 0;
let battleShakeTimer = 0;
let battleShakeStrong = false;
let petSkillCooldown = 0;
let activityNoticeTimer = 0;
let activityNoticeText = "";
let activityNoticeType = "normal";

repairState();
repairRebirthRunProgress();
settleOfflineRewards();

if (state.phase !== "walking" && state.phase !== "fighting") {
  enterWalking(null, false);
}

ensureQuestUI();
bindEvents();
render();
setupTitleScreen();

// firstChargeStartupFallback
setTimeout(() => {
  if (typeof ensureFirstChargeUI === "function") ensureFirstChargeUI();
  if (typeof maybeAutoShowFirstChargeModal === "function") maybeAutoShowFirstChargeModal();
}, 1200);

requestAnimationFrame(loop);





function ensureAdvancedSystems() {
  state.codex = {
    ...starterCodex(),
    ...(state.codex || {})
  };

  Object.keys(starterCodex()).forEach((key) => {
    state.codex[key] = state.codex[key] || {};
  });

  state.claimedCodexRewards = state.claimedCodexRewards || {};

  state.rebirth = {
    ...starterRebirth(),
    ...(state.rebirth || {})
  };

  state.rebirth.upgrades = {
    ...starterRebirth().upgrades,
    ...(state.rebirth.upgrades || {})
  };

  state.strategies = {
    ...DEFAULT_STRATEGIES,
    ...(state.strategies || {})
  };

  ensureActivityState();
}

function rebirthUpgradeLevel(id) {
  ensureAdvancedSystems();
  return Math.max(0, Number(state.rebirth.upgrades[id]) || 0);
}

function rebirthUpgradeCost(id) {
  return 1 + rebirthUpgradeLevel(id) * 2;
}

function rebirthBonus(id, perLevel) {
  return rebirthUpgradeLevel(id) * perLevel;
}

function codexAttackBonus() {
  ensureAdvancedSystems();
  return state.claimedCodexRewards.equipmentRarity4 ? 0.02 : 0;
}

function codexShardBonus() {
  ensureAdvancedSystems();
  return state.claimedCodexRewards.fairyNames5 ? 0.05 : 0;
}

function codexBossDamageBonus() {
  ensureAdvancedSystems();
  return state.claimedCodexRewards.bossTypes4 ? 0.03 : 0;
}

function recordCodexEquipment(item) {
  if (!item) return;
  ensureAdvancedSystems();
  state.codex.equipmentRarities[item.rarity || "common"] = true;
  state.codex.equipmentNames[item.name || "未知装备"] = true;
}

function recordCodexFairy(fairy) {
  if (!fairy) return;
  ensureAdvancedSystems();
  state.codex.fairyNames[fairy.name || "未知精灵"] = true;
  const passive = normalizeFairyPassive(fairy);
  if (passive?.name) state.codex.fairyPassives[passive.name] = true;
}

function recordCodexBoss(monster) {
  if (!monster?.isBoss) return;
  ensureAdvancedSystems();
  const key = bossMechanicName(monster) || "首领";
  state.codex.bossTypes[key] = true;
}

function recordCodexArea(area = currentAreaScene()) {
  if (!area) return;
  ensureAdvancedSystems();
  state.codex.areas[area.name || area.id] = true;
}

function recordCodexBox(id) {
  if (!id) return;
  ensureAdvancedSystems();
  state.codex.boxes[boxName(id)] = true;
}

function codexCount(section) {
  ensureAdvancedSystems();
  return Object.keys(state.codex?.[section] || {}).length;
}

function claimCodexReward(id) {
  ensureAdvancedSystems();

  if (state.claimedCodexRewards[id]) return;
  if (id === "equipmentRarity4" && codexCount("equipmentRarities") < 4) return;
  if (id === "fairyNames5" && codexCount("fairyNames") < 5) return;
  if (id === "bossTypes4" && codexCount("bossTypes") < 4) return;

  state.claimedCodexRewards[id] = true;

  if (id === "bossTypes4") {
    state.hero.diamonds = (Number(state.hero.diamonds) || 0) + 300;
    pushLog("图鉴奖励：击败全部BOSS类型，获得300钻石，对BOSS伤害+3%。");
  } else if (id === "equipmentRarity4") {
    pushLog("图鉴奖励：收集4种装备稀有度，全局攻击+2%。");
  } else if (id === "fairyNames5") {
    pushLog("图鉴奖励：收集5种精灵，精灵碎片收益+5%。");
  }

  saveState();
  render();
}

function isEquipmentLocked(item) {
  return Boolean(item?.locked);
}

function isFairyLocked(fairy) {
  return Boolean(fairy?.locked);
}

function toggleEquipmentLock(id) {
  const item = state.inventory.find((entry) => entry.id === id);
  if (!item) return;

  item.locked = !item.locked;
  pushLog(`${item.locked ? "已锁定" : "已解锁"}装备：${item.name}。`);
  saveState();
  render();
}

function toggleFairyLock(id) {
  const fairy = (state.fairies || []).find((entry) => entry.id === id);
  if (!fairy) return;

  fairy.locked = !fairy.locked;
  pushLog(`${fairy.locked ? "已锁定" : "已解锁"}精灵：${fairy.name}。`);
  saveState();
  render();
}

function signedNumber(value, suffix = "") {
  const num = Number(value) || 0;
  if (num > 0) return `+${num}${suffix}`;
  if (num < 0) return `${num}${suffix}`;
  return `0${suffix}`;
}

function diffClass(value) {
  const num = Number(value) || 0;
  if (num > 0) return "positive";
  if (num < 0) return "negative";
  return "neutral";
}

function equipmentComparableStats(item) {
  if (!item) {
    return {
      attack: 0,
      defense: 0,
      maxHP: 0,
      critRate: 0,
      score: 0,
      attackPercent: 0,
      hpPercent: 0,
      critDamagePercent: 0,
      goldPercent: 0,
      bossDamagePercent: 0,
      skillCooldownPercent: 0,
      lifeStealPercent: 0,
      foxfireDamagePercent: 0
    };
  }

  const stats = {
    attack: itemAttack(item),
    defense: itemDefense(item),
    maxHP: itemMaxHP(item),
    critRate: itemCritRate(item),
    score: score(item),
    attackPercent: 0,
    hpPercent: 0,
    critDamagePercent: 0,
    goldPercent: 0,
    bossDamagePercent: 0,
    skillCooldownPercent: 0,
    lifeStealPercent: 0,
    foxfireDamagePercent: 0
  };

  normalizeEquipmentAffixes(item).forEach((affix) => {
    stats[affix.type] = (stats[affix.type] || 0) + (Number(affix.value) || 0);
  });

  return stats;
}

function equipmentCompareHTML(item, equipped) {
  if (!item || equipped) return `<span class="compare-line current">当前装备</span>`;

  const current = state.inventory.find((entry) => entry.id === state.equippedIDs?.[item.slot]) || null;
  if (!current) return `<span class="compare-line neutral">该部位当前为空</span>`;

  const a = equipmentComparableStats(item);
  const b = equipmentComparableStats(current);

  const rows = [
    ["战力", a.score - b.score, ""],
    ["攻击", a.attack - b.attack, ""],
    ["生命", a.maxHP - b.maxHP, ""],
    ["防御", a.defense - b.defense, ""],
    ["暴击", Math.round((a.critRate - b.critRate) * 100), "%"],
    ["暴伤", Math.round((a.critDamagePercent - b.critDamagePercent) * 100), "%"],
    ["金币", Math.round((a.goldPercent - b.goldPercent) * 100), "%"],
    ["BOSS", Math.round((a.bossDamagePercent - b.bossDamagePercent) * 100), "%"],
    ["冷却", Math.round((a.skillCooldownPercent - b.skillCooldownPercent) * 100), "%"]
  ];

  return `
    <div class="equipment-compare">
      <strong>与当前装备相比</strong>
      <div class="compare-grid">
        ${rows.map(([label, value, suffix]) => `
          <span class="${diffClass(value)}">${label} ${signedNumber(value, suffix)}</span>
        `).join("")}
      </div>
    </div>
  `;
}

function renderCodexPanel() {
  ensureAdvancedSystems();

  const equipmentRarities = codexCount("equipmentRarities");
  const fairyNames = codexCount("fairyNames");
  const bossTypes = codexCount("bossTypes");
  const areas = codexCount("areas");
  const boxes = codexCount("boxes");

  return `
    <div class="advanced-panel codex-panel">
      <div class="panel-title"><h2>图鉴 / 收集</h2><span>永久奖励</span></div>

      <div class="codex-grid">
        <div class="codex-card"><strong>装备图鉴</strong><span>稀有度 ${equipmentRarities}/9｜装备名 ${codexCount("equipmentNames")}</span></div>
        <div class="codex-card"><strong>精灵图鉴</strong><span>精灵 ${fairyNames}｜被动 ${codexCount("fairyPassives")}</span></div>
        <div class="codex-card"><strong>BOSS图鉴</strong><span>机制 ${bossTypes}/4</span></div>
        <div class="codex-card"><strong>区域 / 宝箱</strong><span>区域 ${areas}/6｜宝箱 ${boxes}/5</span></div>
      </div>

      <div class="codex-rewards">
        <button class="mini-action ${state.claimedCodexRewards.equipmentRarity4 ? "claimed" : ""}" data-claim-codex="equipmentRarity4" ${equipmentRarities >= 4 && !state.claimedCodexRewards.equipmentRarity4 ? "" : "disabled"}>装备稀有度4种：攻击+2%</button>
        <button class="mini-action ${state.claimedCodexRewards.fairyNames5 ? "claimed" : ""}" data-claim-codex="fairyNames5" ${fairyNames >= 5 && !state.claimedCodexRewards.fairyNames5 ? "" : "disabled"}>精灵5种：碎片+5%</button>
        <button class="mini-action ${state.claimedCodexRewards.bossTypes4 ? "claimed" : ""}" data-claim-codex="bossTypes4" ${bossTypes >= 4 && !state.claimedCodexRewards.bossTypes4 ? "" : "disabled"}>BOSS机制4种：300钻石+BOSS伤害</button>
      </div>
    </div>
  `;
}

function maxClearedStage() {
  repairRebirthRunProgress();
  return Math.max(0, Number(state.currentRunMaxStageCleared) || 0);
}



function rebirthAvailable() {
  return maxClearedStage() >= 300;
}



function rebirthGainPreview() {
  return rebirthGainForClearedStage(maxClearedStage());
}





function doRebirth() {
  ensureAdvancedSystems();
  repairRebirthRunProgress();

  if (!rebirthAvailable()) {
    pushLog("需要当前周回最高关达到300后才能轮回。");
    return false;
  }

  const gained = rebirthGainPreview();
  const keepDiamonds = Math.floor((Number(state.hero.diamonds) || 0) * 0.5);
  const keepCodex = JSON.parse(JSON.stringify(state.codex));
  const keepCodexRewards = { ...(state.claimedCodexRewards || {}) };
  const keepRebirth = JSON.parse(JSON.stringify(state.rebirth));
  const keepStrategies = { ...state.strategies };
  const keepQuestStats = { ...(state.questStats || {}) };
  const keepClaimedAchievements = { ...(state.claimedAchievementCounts || {}) };
  const keepPremium = typeof capturePremiumStateForRebirth === "function"
    ? capturePremiumStateForRebirth()
    : null;

  state = defaultState();
  state.selectedTab = "character";
  state.hero.diamonds = keepDiamonds;
  state.codex = keepCodex;
  state.claimedCodexRewards = keepCodexRewards;

  state.rebirth = keepRebirth;
  state.rebirth.count = (Number(state.rebirth.count) || 0) + 1;
  state.rebirth.soulPoints = Math.max(0, Number(state.rebirth.soulPoints) || 0) + gained;
  state.rebirth.totalSoulPoints = Math.max(0, Number(state.rebirth.totalSoulPoints) || 0) + gained;

  state.strategies = keepStrategies;

  state.questStats = {
    ...state.questStats,
    ...keepQuestStats,
    maxStageCleared: 0
  };

  state.currentRunMaxStageCleared = 0;
  state.claimedAchievementCounts = keepClaimedAchievements;

  if (keepPremium && typeof restorePremiumStateAfterRebirth === "function") {
    restorePremiumStateAfterRebirth(keepPremium);
  }

  repairState();
  repairRebirthRunProgress();

  enterWalking(`完成轮回，获得 ${gained} 御魂点。当前周回最高关已重置。`, false);
  saveState();
  render();

  return true;
}





function upgradeRebirthSoul(id) {
  ensureAdvancedSystems();

  const entry = REBIRTH_UPGRADES.find((item) => item.id === id);
  if (!entry) return false;

  const cost = rebirthUpgradeCost(id);
  if ((Number(state.rebirth.soulPoints) || 0) < cost) {
    pushLog("御魂点不足。");
    return false;
  }

  state.rebirth.soulPoints -= cost;
  state.rebirth.upgrades[id] = rebirthUpgradeLevel(id) + 1;
  pushLog(`${entry.name} 提升到 Lv.${state.rebirth.upgrades[id]}。`);
  saveState();
  render();
  return true;
}

function renderRebirthPanel() {
  ensureAdvancedSystems();
  repairRebirthRunProgress();

  const cleared = maxClearedStage();
  const gain = rebirthGainPreview();

  return `
    <div class="advanced-panel rebirth-panel">
      <div class="panel-title"><h2>轮回 / 神社重修</h2><span>御魂点 ${state.rebirth.soulPoints || 0}</span></div>

      <div class="rebirth-summary">
        <span>轮回次数 ${state.rebirth.count || 0}</span>
        <span>当前周回最高关 ${cleared}</span>
        <span>本次可获得 ${gain} 御魂点</span>
      </div>

      <button class="action compact-action rebirth-button" data-action="doRebirth" ${rebirthAvailable() ? "" : "disabled"}>
        ${rebirthAvailable() ? `进行轮回：获得 ${gain} 御魂点` : "当前周回最高关300解锁轮回"}
      </button>

      <div class="hint-line">
        轮回点：300层=1，400层=3，500层=7，600层=13，700层=21，800层=31，900层=43，999层=55。
      </div>

      <div class="soul-grid">
        ${REBIRTH_UPGRADES.map((entry) => `
          <div class="soul-card">
            <strong>${entry.name} Lv.${rebirthUpgradeLevel(entry.id)}</strong>
            <span>${entry.desc}</span>
            <button class="mini-action" data-upgrade-soul="${entry.id}">升级：${rebirthUpgradeCost(entry.id)} 御魂点</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}



function toggleStrategy(key) {
  ensureAdvancedSystems();

  if (!(key in DEFAULT_STRATEGIES)) return;

  state.strategies[key] = !state.strategies[key];
  pushLog(`自动策略：${strategyLabel(key)} ${state.strategies[key] ? "ON" : "OFF"}。`);
  saveState();
  render();
}

function strategyLabel(key) {
  return {
    autoOpenCommonBox: "自动开启普通装备箱",
    autoOpenRareBox: "自动开启稀有装备箱",
    autoLottery: "自动抽奖",
    autoEnhanceEquipment: "自动强化装备",
    autoRetryFailedStage: "失败后自动挑战",
    keepEpicOnly: "只保留史诗以上装备"
  }[key] || key;
}

function renderStrategyPanel() {
  ensureAdvancedSystems();

  return `
    <div class="advanced-panel strategy-panel">
      <div class="panel-title"><h2>自动策略</h2><span>Idle 设置</span></div>

      <div class="strategy-grid">
        ${Object.keys(DEFAULT_STRATEGIES).map((key) => `
          <button class="strategy-toggle ${state.strategies[key] ? "active" : ""}" data-toggle-strategy="${key}">
            <strong>${strategyLabel(key)}</strong>
            <span>${state.strategies[key] ? "ON" : "OFF"}</span>
          </button>
        `).join("")}
      </div>

      <div class="hint-line">自动策略每约1.2秒检查一次；锁定装备和锁定精灵不会被自动出售或放生。</div>
    </div>
  `;
}

function strategySellLowRarityEquipment() {
  if (!state.strategies?.keepEpicOnly) return false;

  let sold = 0;
  let gold = 0;
  const keepIds = new Set(Object.values(state.equippedIDs || {}));

  state.inventory = (state.inventory || []).filter((item) => {
    if (keepIds.has(item.id) || isEquipmentLocked(item)) return true;
    if (rarityRank(item.rarity) >= rarityRank("epic")) return true;

    sold += 1;
    gold += sellValue(item);
    return false;
  });

  if (sold > 0) {
    state.hero.gold += gold;
    pushLog(`自动策略出售 ${sold} 件低稀有度装备，获得 ${gold} 金币。`);
    return true;
  }

  return false;
}

function runAutoStrategies(delta) {
  ensureAdvancedSystems();

  strategyTimer += delta;
  if (strategyTimer < 1.2) return;
  strategyTimer = 0;

  if (state.strategies.autoRetryFailedStage && state.phase === "walking" && state.canManualAdvance && state.lastFailedStage) {
    manualAdvance();
    return;
  }

  if (state.strategies.autoOpenCommonBox && boxCount("equipment_common") > 0) {
    openBox("equipment_common");
    return;
  }

  if (state.strategies.autoOpenRareBox && boxCount("equipment_rare") > 0) {
    openBox("equipment_rare");
    return;
  }

  if (strategySellLowRarityEquipment()) {
    saveState();
    render();
    return;
  }

  if (state.strategies.autoEnhanceEquipment) {
    const candidates = equippedItems().sort((a, b) => enhanceEquipmentCost(a) - enhanceEquipmentCost(b));
    const target = candidates.find((item) => state.hero.gold >= enhanceEquipmentCost(item));
    if (target) {
      enhanceEquipment(target.id);
      return;
    }
  }

  if (state.strategies.autoLottery && state.hero.gold >= LOTTERY_COST) {
    const result = drawOneLottery({ silent: true });
    if (result) {
      state.latestLotteryResult = `自动抽奖：${rarityName(result.rarity)} ${result.name}`;
      pushLog(state.latestLotteryResult);
      saveState();
      render();
    }
  }
}

function maybeTriggerAreaEvent() {
  const stage = Math.max(1, Number(state.stage) || 1);

  if (state.areaEventStage === stage) return;
  state.areaEventStage = stage;

  if (stage < 3 || Math.random() > 0.18) return;

  const area = currentAreaScene();
  const roll = Math.random();

  if (roll < 0.24) {
    const gold = Math.floor(40 + stage * 3.5);
    state.hero.gold += gold;
    pushLog(`区域事件：遇到神社供奉，获得 ${gold} 金币。`);
    return;
  }

  if (roll < 0.44) {
    const shards = Math.max(1, Math.floor(stage / 90) + 1);
    state.hero.spiritShards += shards;
    pushLog(`区域事件：发现狐火残光，获得 ${shards} 个精灵碎片。`);
    return;
  }

  if (roll < 0.62) {
    const cost = Math.floor(80 + stage * 2.2);
    const boxId = stage >= 200 ? "equipment_epic" : "equipment_rare";

    if (state.hero.gold >= cost) {
      state.hero.gold -= cost;
      addBox(boxId, 1);
      pushLog(`区域事件：遇到行商人，花费 ${cost} 金币购入${boxName(boxId)} x1。`);
    } else {
      const gold = Math.floor(cost * 0.35);
      state.hero.gold += gold;
      pushLog(`区域事件：行商人留下路费，获得 ${gold} 金币。`);
    }
    return;
  }

  if (roll < 0.82) {
    const boxId = area?.id === "maple" ? "equipment_epic" : "equipment_rare";
    addBox(boxId, 1);
    pushLog(`区域事件：在${area.name}发现隐藏宝箱，获得${boxName(boxId)} x1。`);
    return;
  }

  state.nextBattleModifier = {
    stage,
    id: "curse",
    name: "诅咒地带",
    monsterAttackMultiplier: 1.15,
    monsterHpMultiplier: 1.10,
    dropBonus: 0.20
  };

  pushLog("区域事件：进入诅咒地带。下一场怪物更强，但装备掉落率提高。");
}



function applyNextBattleModifier(monster) {
  if (!monster || !state.nextBattleModifier) return;

  const mod = state.nextBattleModifier;
  if (Number(mod.stage) !== Number(monster.stage)) return;

  monster.maxHP = Math.max(1, Math.floor(monster.maxHP * (Number(mod.monsterHpMultiplier) || 1)));
  monster.hp = monster.maxHP;
  monster.attack = Math.max(1, Math.floor(monster.attack * (Number(mod.monsterAttackMultiplier) || 1)));
  monster.eventModifier = mod;

  pushLog(`区域事件生效：${mod.name}，本场怪物增强。`);
}

function currentDropEventBonus() {
  const mod = state.monster?.eventModifier;
  return (Number(mod?.dropBonus) || 0) + (Number(state.monster?.specialStage?.dropBonus) || 0);
}

function currentLegendaryEventBonus() {
  return Number(state.monster?.specialStage?.legendaryBonus) || 0;
}

function grantSpecialStageRewards(monster) {
  const special = monster?.specialStage;
  if (!special) return "";

  const texts = [];

  if (special.diamonds) {
    state.hero.diamonds = Math.max(0, Number(state.hero.diamonds) || 0) + special.diamonds;
    texts.push(`钻石 x${special.diamonds}`);
  }

  const boxText = grantBoxesAndText(special.boxes || {}, 1);
  if (boxText) texts.push(boxText);

  return texts.length
    ? `${special.name}奖励：${texts.join("、")}。`
    : `${special.name}奖励：金币收益提高。`;
}

function grantActivityClearRewards(clearedStage, wasBoss) {
  ensureActivityState();
  const run = Number(state.activity.activeRun?.stage) === Number(clearedStage)
    ? state.activity.activeRun
    : null;
  const config = activityRunConfig(run);
  if (!run || !config) return "";

  const texts = [];

  if (run.kind === "rift") {
    const bonusGold = Math.floor(32 + clearedStage * 4.2);
    state.hero.gold += bonusGold;
    texts.push(`${bonusGold} 金币`);

    if (config.id === "spirit") {
      const shards = Math.max(2, Math.floor(clearedStage / 60) + 2);
      state.hero.spiritShards += shards;
      texts.push(`${shards} 碎片`);
    }

    if (wasBoss && config.bonusBoxes) {
      const boxText = grantBoxesAndText(config.bonusBoxes, 1);
      if (boxText) texts.push(boxText);
    }

    state.activity.totalRiftsCleared = (Number(state.activity.totalRiftsCleared) || 0) + 1;
    state.activity.completedToday[run.id] = (Number(state.activity.completedToday[run.id]) || 0) + 1;
  }

  if (run.kind === "bounty") {
    const diamonds = Math.max(40, Number(config.reward?.diamonds) || 0);
    const gold = Math.floor(120 + clearedStage * 10);
    state.hero.diamonds = (Number(state.hero.diamonds) || 0) + diamonds;
    state.hero.gold += gold;
    texts.push(`${diamonds} 钻石`, `${gold} 金币`);

    const boxText = grantBoxesAndText(config.reward?.boxes || {}, 1);
    if (boxText) texts.push(boxText);

    state.activity.totalBountiesCleared = (Number(state.activity.totalBountiesCleared) || 0) + 1;
    state.activity.completedToday.bounty = (Number(state.activity.completedToday.bounty) || 0) + 1;
  }

  const title = run.kind === "bounty" ? config.name : config.completeText || config.name;
  state.activity.activeRun = null;
  showActivityNotice(`${title}完成`, run.kind === "bounty" ? "danger" : "event");

  return texts.length ? `${title}：${texts.join("、")}` : `${title}完成`;
}

function bossStatusItems(monster = state.monster) {
  if (!monster?.isBoss || !monster.bossMechanic) return [];

  const items = [];
  const reduction = bossDamageTakenReduction(monster);

  if (reduction > 0) items.push({ type: "shield", text: `护盾 -${Math.round(reduction * 100)}%` });
  if (bossRageActive(monster)) items.push({ type: "rage", text: "狂暴中" });

  if (monster.bossMechanic.heavyEvery) {
    const count = Number(monster.attackCount) || 0;
    const remain = monster.bossMechanic.heavyEvery - (count % monster.bossMechanic.heavyEvery);
    items.push({
      type: remain === 1 ? "heavy ready" : "heavy",
      text: remain === 1 ? "下一击重击" : `重击准备 ${remain}`
    });
  }

  if (!items.length && bossMechanicName(monster)) {
    items.push({ type: "normal", text: bossMechanicName(monster) });
  }

  return items;
}

function renderBossStatusUI() {
  const node = els.bossStatusPanel || document.getElementById("bossStatusPanel");
  if (!node) return;

  const items = bossStatusItems(state.monster);
  node.classList.toggle("hidden", !items.length || state.phase === "walking");
  node.innerHTML = items
    .map((item) => `<span class="boss-state ${item.type.replace(/\s+/g, "-")}">${escapeHTML(item.text)}</span>`)
    .join("");
}


function triggerCombatFeedback(options = {}) {
  const boss = Boolean(options.boss || state.monster?.isBoss);
  const critical = Boolean(options.critical);
  const skill = Boolean(options.skill);
  const heroAttack = options.heroAttack !== false;

  monsterHitShakeTimer = boss ? 0.24 : 0.16;
  monsterHitShakeBoss = boss;

  if (heroAttack) {
    heroAttackPulseTimer = 0.18;
  }

  if (critical || boss || skill) {
    battleShakeTimer = boss ? 0.22 : 0.14;
    battleShakeStrong = boss || (critical && skill);
  }
}

function updateCombatFeedback(delta) {
  monsterHitShakeTimer = Math.max(0, monsterHitShakeTimer - delta);
  heroAttackPulseTimer = Math.max(0, heroAttackPulseTimer - delta);
  battleShakeTimer = Math.max(0, battleShakeTimer - delta);

  if (monsterHitShakeTimer <= 0) monsterHitShakeBoss = false;
  if (battleShakeTimer <= 0) battleShakeStrong = false;
}

function applyCombatFeedbackClasses() {
  els.battlefield?.classList.toggle("screen-shake", battleShakeTimer > 0);
  els.battlefield?.classList.toggle("screen-shake-strong", battleShakeTimer > 0 && battleShakeStrong);

  els.heroSprite?.classList.toggle("attack-lunge", heroAttackPulseTimer > 0);

  els.monsterSprite?.classList.toggle("hit-shake", monsterHitShakeTimer > 0);
  els.monsterSprite?.classList.toggle("hit-shake-boss", monsterHitShakeTimer > 0 && monsterHitShakeBoss);
}

function spawnFloatingText(text, type = "damage", target = "monster") {
  if (!text) return;

  const isBoss = Boolean(state.monster?.isBoss);

  let x = 50;
  let y = 50;

  if (target === "monster") {
    x = isBoss ? 70 : 76;
    y = isBoss ? 43 : 48;
  } else if (target === "hero") {
    x = state.phase === "walking"
      ? 18 + Math.min(1, state.walkProgress || 0) * 16
      : 32;
    y = 52;
  } else if (target === "center") {
    x = 50;
    y = 45;
  }

  const jitterX = (Math.random() - 0.5) * 7;
  const jitterY = (Math.random() - 0.5) * 5;

  floatingTexts.push({
    id: ++floatingTextSeq,
    text: String(text),
    type,
    x: x + jitterX,
    y: y + jitterY,
    age: 0,
    duration: type === "crit" ? 1.05 : 0.9
  });

  if (floatingTexts.length > 36) {
    floatingTexts = floatingTexts.slice(-36);
  }
}

function updateFloatingTexts(delta) {
  if (!floatingTexts.length) return;

  floatingTexts = floatingTexts
    .map((entry) => ({
      ...entry,
      age: entry.age + delta
    }))
    .filter((entry) => entry.age < entry.duration);
}

function renderFloatingTexts() {
  if (!els.damageLayer) return;

  if (!floatingTexts.length) {
    els.damageLayer.innerHTML = "";
    return;
  }

  els.damageLayer.innerHTML = floatingTexts.map((entry) => {
    const progress = Math.max(0, Math.min(1, entry.age / entry.duration));
    const floatY = -34 * progress;
    const opacity = progress < 0.72 ? 1 : Math.max(0, 1 - (progress - 0.72) / 0.28);
    const scale = entry.type === "crit"
      ? 1.25 - progress * 0.12
      : 1.0 - progress * 0.04;

    return `
      <span
        class="damage-number ${entry.type}"
        style="
          --x:${entry.x}%;
          --y:${entry.y}%;
          --float-y:${floatY}px;
          --opacity:${opacity};
          --scale:${scale};
        "
      >${escapeHTML(entry.text)}</span>
    `;
  }).join("");
}

function setupTitleScreen() {
  const startScreen = document.getElementById("startScreen");
  const app = document.getElementById("app");

  if (!startScreen || !app) return;

  document.body.classList.add("title-screen-open");

  let entered = false;

  const enterGame = (event) => {
    if (event) {
      event.preventDefault?.();
      event.stopPropagation?.();
    }

    if (entered) return;
    entered = true;

    startScreen.classList.add("is-leaving");
    app.classList.remove("game-root--hidden");
    document.body.classList.remove("title-screen-open");

    setTimeout(() => {
      startScreen.remove();

      // firstChargeAfterStartScreen
      if (typeof ensureFirstChargeUI === "function") ensureFirstChargeUI();
      if (typeof maybeAutoShowFirstChargeModal === "function") maybeAutoShowFirstChargeModal();
    }, 380);
  };

  startScreen.style.pointerEvents = "auto";
  startScreen.addEventListener("pointerdown", enterGame);
  startScreen.addEventListener("click", enterGame);
  startScreen.addEventListener("touchend", enterGame, { passive: false });
}






function ensureFirstChargeState() {
  state.paidPackClaims = state.paidPackClaims || {};

  if (state.firstChargeClaimed) {
    state.paidPackClaims.pack6 = true;
  }

  state.firstChargeClaimed = Boolean(state.paidPackClaims.pack6);

  if (typeof ensureFashionState === "function") {
    ensureFashionState();
  }

  if (typeof ensurePetState === "function") {
    ensurePetState();
  }
}





function firstChargeEscape(value) {
  if (typeof escapeHTML === "function") return escapeHTML(value);
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function firstChargeIconHTML(slot, title) {
  const file = {
    weapon: "equip_weapon_icon.png",
    armor: "equip_armor_icon.png",
    accessory: "equip_accessory_icon.png"
  }[slot];

  if (!file) {
    return `<span class="first-charge-icon-fallback">${firstChargeEscape(title)}</span>`;
  }

  return `
    <div class="first-charge-reward-icon first-charge-reward-${slot}">
      <div class="first-charge-red-ring"></div>
      <img src="../GameResources/${file}" alt="${firstChargeEscape(title)}" loading="lazy">
      <span>${firstChargeEscape(title)}</span>
    </div>
  `;
}

function makeFirstChargeEquipment(slot) {
  const rarity = "legendary";
  const stage = Math.max(100, Number(state.stage) || 1);
  const quality = 112;
  const qualityRate = quality / 100;
  const mult = typeof rarityMultiplier === "function" ? rarityMultiplier(rarity) : 4.8;

  const names = {
    weapon: "狐火御神剑",
    armor: "红白神乐战袍",
    accessory: "金狐御守"
  };

  const item = {
    id: `first-charge-${slot}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: names[slot] || "首充装备",
    slot,
    rarity,
    quality,
    attack: 0,
    defense: 0,
    maxHP: 0,
    critRate: 0,
    stageFound: stage,
    enhanceLevel: 3,
    breakthrough: 1,
    source: "first_charge",
    locked: true,
    affixes: []
  };

  if (slot === "weapon") {
    item.attack = Math.ceil((15 * mult + stage * 0.95) * qualityRate);
    item.critRate = 0.035;
    item.affixes = [
      { type: "attackPercent", value: 0.12 },
      { type: "foxfireDamagePercent", value: 0.16 },
      { type: "bossDamagePercent", value: 0.10 }
    ];
  }

  if (slot === "armor") {
    item.defense = Math.ceil((8 * mult + stage * 0.42) * qualityRate);
    item.maxHP = Math.ceil((72 * mult + stage * 4.0) * qualityRate);
    item.affixes = [
      { type: "hpPercent", value: 0.16 },
      { type: "skillCooldownPercent", value: 0.07 },
      { type: "lifeStealPercent", value: 0.012 }
    ];
  }

  if (slot === "accessory") {
    item.attack = Math.ceil((8 * mult + stage * 0.42) * qualityRate);
    item.maxHP = Math.ceil((42 * mult + stage * 2.25) * qualityRate);
    item.critRate = 0.05;
    item.affixes = [
      { type: "critDamagePercent", value: 0.18 },
      { type: "goldPercent", value: 0.14 },
      { type: "lifeStealPercent", value: 0.014 }
    ];
  }

  if (typeof normalizeEquipment === "function") normalizeEquipment(item);
  if (typeof recordCodexEquipment === "function") recordCodexEquipment(item);

  return item;
}

function claimFirstChargeReward() {
  const pack = currentPremiumPack();

  if (!pack) {
    hideFirstChargeModal();
    ensureFirstChargeUI();
    return false;
  }

  return grantPremiumPackReward(pack.id);
}





function firstChargeModalHTML() {
  ensureFirstChargeState();

  const pack = currentPremiumPack();
  const claimedAll = !pack;

  return `
    <div class="first-charge-backdrop" data-first-charge-close></div>

    <div class="first-charge-card premium-charge-card">
      <button class="first-charge-close" type="button" data-first-charge-close>×</button>

      <div class="first-charge-badge">${pack ? pack.badge : "领取完成"}</div>

      <div class="first-charge-title">
        <strong>${pack ? pack.title : "礼包已领取"}</strong>
        <span>${pack ? pack.valueText : "已领取所有充值奖励"}</span>
      </div>

      <div class="first-charge-subtitle">
        ${pack ? pack.subtitle : "感谢支持"}
      </div>

      <div class="first-charge-pack-list">
        ${PREMIUM_PACKS.map((entry) => `
          <span class="${premiumPackClaimed(entry.id) ? "claimed" : pack?.id === entry.id ? "current" : ""}">
            ${entry.shortLabel}
          </span>
        `).join("")}
      </div>

      <div class="first-charge-reward-row premium-reward-row ${pack?.id || "all-claimed"}">
        ${premiumRewardHTML(pack)}
      </div>

      <div class="first-charge-detail">
        ${premiumDetailHTML(pack)}
      </div>

      <button class="first-charge-buy-button" type="button" data-first-charge-buy ${claimedAll ? "disabled" : ""}>
        ${claimedAll ? "已全部领取" : `¥${pack.price} `}
      </button>

    </div>
  `;
}



function ensureFirstChargeUI() {
  ensureFirstChargeState();

  const pack = currentPremiumPack();
  const titleScreenVisible = Boolean(document.getElementById("startScreen"));

  let openButton = document.getElementById("firstChargeOpenButton");
  let modal = document.getElementById("firstChargeModal");
  const quickActions = document.getElementById("battleQuickActions");

  if (!pack) {
    if (openButton) openButton.remove();
    if (modal) modal.remove();
    return;
  }

  if (!openButton) {
    openButton = document.createElement("button");
    openButton.id = "firstChargeOpenButton";
    openButton.className = "first-charge-open-button";
    openButton.type = "button";
    openButton.addEventListener("click", () => showFirstChargeModal(true));
    (quickActions || document.body).appendChild(openButton);
  } else if (quickActions && openButton.parentElement !== quickActions) {
    quickActions.appendChild(openButton);
  }

  openButton.textContent = pack.shortLabel;
  openButton.classList.remove("claimed");
  openButton.classList.toggle("hidden", titleScreenVisible);

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "firstChargeModal";
    modal.className = "first-charge-modal hidden";
    document.body.appendChild(modal);
  }
}





function showFirstChargeModal(force = true) {
  ensureFirstChargeState();

  if (!currentPremiumPack()) {
    hideFirstChargeModal();
    ensureFirstChargeUI();
    return;
  }

  ensureFirstChargeUI();

  const modal = document.getElementById("firstChargeModal");
  if (!modal) return;

  modal.innerHTML = firstChargeModalHTML();
  modal.classList.remove("hidden");

  modal.querySelectorAll("[data-first-charge-close]").forEach((node) => {
    node.addEventListener("click", hideFirstChargeModal);
  });

  const buyButton = modal.querySelector("[data-first-charge-buy]");
  if (buyButton) {
    buyButton.addEventListener("click", claimFirstChargeReward);
  }
}





function hideFirstChargeModal() {
  const modal = document.getElementById("firstChargeModal");
  if (!modal) return;
  modal.classList.add("hidden");
}

function limitedActivityCardHTML(event) {
  const progress = limitedActivityProgress(event);
  const claimed = limitedActivityClaimed(event);
  const canClaim = !claimed && progress >= event.target;
  const progressText = event.charge
    ? `¥${progress} / ¥${event.target}`
    : `${progress} / ${event.target}`;

  return `
    <div class="limited-activity-card ${canClaim ? "ready" : ""} ${claimed ? "claimed" : ""}">
      <div class="limited-activity-icon">
        <img src="../GameResources/${event.icon}" alt="${firstChargeEscape(event.title)}" loading="lazy">
      </div>
      <div class="limited-activity-info">
        <div class="limited-activity-title">
          <span>${firstChargeEscape(event.tag)}</span>
          <strong>${firstChargeEscape(event.title)}</strong>
        </div>
        <em>${firstChargeEscape(event.subtitle)}</em>
        <div class="limited-activity-progress">
          <i style="width:${Math.min(100, Math.max(0, progress / event.target * 100))}%"></i>
          <b>${firstChargeEscape(progressText)}</b>
        </div>
        <small>${firstChargeEscape(rewardSummary(event.reward))}</small>
      </div>
      <button class="limited-activity-claim" type="button" data-limited-claim="${event.id}" ${canClaim ? "" : "disabled"}>
        ${claimed ? "已领" : canClaim ? "领取" : "未达成"}
      </button>
    </div>
  `;
}

function limitedActivityModalHTML() {
  ensureLimitedActivityState();
  const count = limitedActivityClaimableCount();

  return `
    <div class="limited-activity-backdrop" data-limited-close></div>
    <div class="limited-activity-panel">
      <button class="limited-activity-close" type="button" data-limited-close>×</button>
      <div class="limited-activity-head">
        <span>${count ? `${count} 项可领取` : "限时福利"}</span>
        <strong>夏日祭活动</strong>
        <em>秘境、悬赏、累充奖励集中领取</em>
      </div>

      <div class="limited-activity-list">
        ${LIMITED_ACTIVITY_EVENTS.map(limitedActivityCardHTML).join("")}
      </div>

      <button class="limited-activity-charge-button" type="button" data-limited-open-charge>
        前往充值礼包
      </button>
    </div>
  `;
}

function ensureLimitedActivityUI() {
  ensureLimitedActivityState();
  if (!document.getElementById("limitedActivityModal")) {
    const modal = document.createElement("div");
    modal.id = "limitedActivityModal";
    modal.className = "limited-activity-modal hidden";
    document.body.appendChild(modal);
  }

  els.limitedActivityModal = document.getElementById("limitedActivityModal");
}

function renderLimitedActivityModal() {
  ensureLimitedActivityUI();
  const modal = els.limitedActivityModal;
  if (!modal || modal.classList.contains("hidden")) return;

  modal.innerHTML = limitedActivityModalHTML();

  modal.querySelectorAll("[data-limited-close]").forEach((node) => {
    node.addEventListener("click", closeLimitedActivityModal);
  });

  modal.querySelectorAll("[data-limited-claim]").forEach((button) => {
    button.addEventListener("click", () => grantLimitedActivityReward(button.dataset.limitedClaim));
  });

  modal.querySelector("[data-limited-open-charge]")?.addEventListener("click", () => {
    closeLimitedActivityModal();
    showFirstChargeModal(true);
  });
}

function openLimitedActivityModal() {
  ensureLimitedActivityUI();
  const modal = els.limitedActivityModal;
  if (!modal) return;
  modal.classList.remove("hidden");
  renderLimitedActivityModal();
}

function closeLimitedActivityModal() {
  const modal = document.getElementById("limitedActivityModal");
  if (!modal) return;
  modal.classList.add("hidden");
}

function maybeAutoShowFirstChargeModal() {
  ensureFirstChargeState();

  const pack = currentPremiumPack();
  if (!pack) return;

  const key = `__premiumAutoShown_${pack.id}`;
  if (window[key]) return;

  const startScreen = document.getElementById("startScreen");

  if (startScreen) {
    setTimeout(maybeAutoShowFirstChargeModal, 650);
    return;
  }

  window[key] = true;

  setTimeout(() => {
    if (currentPremiumPack()?.id === pack.id) showFirstChargeModal(false);
  }, 550);
}




function ensureQuestUI() {
  const battlefield = document.querySelector(".battlefield");

  if (battlefield && !document.getElementById("areaNameText")) {
    const areaName = document.createElement("div");
    areaName.id = "areaNameText";
    areaName.className = "area-name-text";
    areaName.textContent = "樱舞神社";
    battlefield.appendChild(areaName);
  }

  if (battlefield && !document.getElementById("battleQuickActions")) {
    const actions = document.createElement("div");
    actions.id = "battleQuickActions";
    actions.className = "battle-quick-actions";
    battlefield.appendChild(actions);
  }

  const quickActions = document.getElementById("battleQuickActions") || battlefield;

  if (battlefield && !document.getElementById("questButton")) {
    const button = document.createElement("button");
    button.id = "questButton";
    button.className = "quest-button";
    button.type = "button";
    button.textContent = "任务";
    quickActions.appendChild(button);
  }

  if (battlefield && !document.getElementById("activityButton")) {
    const button = document.createElement("button");
    button.id = "activityButton";
    button.className = "activity-button";
    button.type = "button";
    button.textContent = "福利";
    quickActions.appendChild(button);
  }

  ["questButton", "activityButton", "firstChargeOpenButton"].forEach((id) => {
    const node = document.getElementById(id);
    if (quickActions && node && node.parentElement !== quickActions) quickActions.appendChild(node);
  });

  if (battlefield && !document.getElementById("activityHud")) {
    const hud = document.createElement("div");
    hud.id = "activityHud";
    hud.className = "activity-hud";
    battlefield.appendChild(hud);
  }

  if (battlefield && !document.getElementById("activityNotice")) {
    const notice = document.createElement("div");
    notice.id = "activityNotice";
    notice.className = "activity-notice hidden";
    battlefield.appendChild(notice);
  }

  if (!document.getElementById("questModal")) {
    const modal = document.createElement("div");
    modal.id = "questModal";
    modal.className = "quest-modal hidden";
    modal.innerHTML = `
      <div class="quest-card">
        <div class="quest-head">
          <strong>任务</strong>
          <button id="closeQuestModal" type="button">×</button>
        </div>
        <div id="questList" class="quest-list"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  if (!document.getElementById("diamondWallet")) {
    const idleInfo = document.querySelector(".idle-info") || document.querySelector(".topbar");
    if (idleInfo) {
      const wallet = document.createElement("div");
      wallet.id = "diamondWallet";
      wallet.className = "diamond-wallet";
      wallet.innerHTML = `<img src="../GameResources/diamond_icon.png" alt="diamond"><span id="diamondText">0</span>`;
      idleInfo.appendChild(wallet);
      els.diamondText = document.getElementById("diamondText");
    }
  }

  els.questButton = document.getElementById("questButton");
  els.activityButton = document.getElementById("activityButton");
  els.limitedActivityModal = document.getElementById("limitedActivityModal");
  els.activityHud = document.getElementById("activityHud");
  els.activityNotice = document.getElementById("activityNotice");
  els.questModal = document.getElementById("questModal");
  els.questList = document.getElementById("questList");

  if (battlefield && !document.getElementById("bossStatusPanel")) {
    const bossPanel = document.createElement("div");
    bossPanel.id = "bossStatusPanel";
    bossPanel.className = "boss-status-panel hidden";
    battlefield.appendChild(bossPanel);
  }

  els.bossStatusPanel = document.getElementById("bossStatusPanel");

  if (battlefield && !document.getElementById("damageLayer")) {
    const damageLayer = document.createElement("div");
    damageLayer.id = "damageLayer";
    damageLayer.className = "damage-layer";
    battlefield.appendChild(damageLayer);
  }

  els.damageLayer = document.getElementById("damageLayer");
  if (battlefield && !document.getElementById("skillStatusBar")) {
    const skillStatusBar = document.createElement("div");
    skillStatusBar.id = "skillStatusBar";
    skillStatusBar.className = "skill-status-bar";
    battlefield.appendChild(skillStatusBar);
  }

  els.skillStatusBar = document.getElementById("skillStatusBar");

  SKILL_IDS.forEach((id) => {
    if (battlefield && !document.getElementById(`skillEffect_${id}`)) {
      const skillEffect = document.createElement("div");
      skillEffect.id = `skillEffect_${id}`;
      skillEffect.className = `skill-effect-sprite ${id} hidden`;
      skillEffect.innerHTML = `<img id="skillEffectSprite_${id}" src="" alt="">`;
      battlefield.appendChild(skillEffect);
    }
  });

  els.closeQuestModal = document.getElementById("closeQuestModal");
  ensureLimitedActivityUI();
  els.skillEffectNodes = {};
  els.skillEffectSprites = {};
  SKILL_IDS.forEach((id) => {
    els.skillEffectNodes[id] = document.getElementById(`skillEffect_${id}`);
    els.skillEffectSprites[id] = document.getElementById(`skillEffectSprite_${id}`);
  });
}

function bindEvents() {
  els.manualAdvance.addEventListener("click", manualAdvance);
  els.closeOffline.addEventListener("click", () => els.offlineBanner.classList.add("hidden"));
  els.questButton?.addEventListener("click", openQuestModal);
  els.activityButton?.addEventListener("click", openLimitedActivityModal);
  els.closeQuestModal?.addEventListener("click", closeQuestModal);
  els.questModal?.addEventListener("click", (event) => {
    if (event.target === els.questModal) closeQuestModal();
  });

  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedTab = button.dataset.tab;
      saveState();
      renderPanel();
      updateTabs();
    });
  });

  window.addEventListener("pagehide", saveState);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      saveState();
    } else {
      settleOfflineRewards();
      render();
    }
  });
}

function loop(now) {
  const delta = Math.min(0.25, (now - lastFrame) / 1000);
  lastFrame = now;
  anim += delta * ANIMATION_SPEED;
  autosave += delta;
  updateFloatingTexts(delta);
  updateCombatFeedback(delta);
  updateSkillFlashTimers(delta);
  updateBackgroundScroll(delta);
  updateActivityNotice(delta);
  runAutoStrategies(delta);

  if (state.phase === "walking") {
    regenerate(delta);
    state.walkProgress += delta / WALK_SECONDS;
    if (state.walkProgress >= 1) beginEncounter();
  } else if (state.phase === "fighting") {
    runCombat(delta);
  } else if (state.phase === "victory") {
    victoryTimer -= delta;
    if (victoryTimer <= 0) completeStage();
  }

  if (autosave >= 15) {
    autosave = 0;
    saveState();
  }

  renderBattle();
  requestAnimationFrame(loop);
}

function updateBackgroundScroll(delta) {
  if (state.phase !== "walking") return;

  bgScrollX -= BG_SCROLL_SPEED * delta;
  midScrollX -= MID_SCROLL_SPEED * delta;
  groundScrollX -= GROUND_SCROLL_SPEED * delta;

  if (bgScrollX <= -10000) bgScrollX = 0;
  if (midScrollX <= -10000) midScrollX = 0;
  if (groundScrollX <= -10000) groundScrollX = 0;
}

function areaSceneForStage(stageValue) {
  const stage = Math.max(1, Number(stageValue) || 1);
  return [...AREA_SCENES]
    .sort((a, b) => b.startStage - a.startStage)
    .find((area) => stage >= area.startStage) || AREA_SCENES[0];
}

function currentAreaScene() {
  return areaSceneForStage(Math.max(1, Number(state.stage) || 1));
}

function areaIndex(area) {
  return Math.max(0, AREA_SCENES.findIndex((entry) => entry.id === area?.id));
}

function nextAreaScene(area = currentAreaScene()) {
  return AREA_SCENES[areaIndex(area) + 1] || null;
}

function areaEndStage(area) {
  const next = nextAreaScene(area);
  return next ? next.startStage - 1 : MAX_STAGE;
}

function areaProgress(area = currentAreaScene()) {
  const start = Number(area?.startStage) || 1;
  const end = areaEndStage(area);
  const cleared = Math.max(0, Number(state.questStats?.maxStageCleared) || 0);
  const current = Math.max(start, Math.min(end, Math.max(cleared, Number(state.stage) || 1)));
  const total = Math.max(1, end - start + 1);
  return {
    start,
    end,
    current,
    total,
    cleared,
    rate: Math.max(0, Math.min(1, (current - start + 1) / total))
  };
}

function areaReward(area) {
  const rank = areaIndex(area);
  return {
    diamonds: 80 + rank * 45,
    boxes: rank >= 5
      ? { equipment_legendary: 1, fairy_stone: 3 }
      : rank >= 2
        ? { equipment_epic: 1, fairy_stone: 2 }
        : { equipment_rare: 1, fairy_stone: 1 }
  };
}

function areaRewardReady(area) {
  return areaProgress(area).cleared >= areaEndStage(area);
}

function areaRewardClaimed(area) {
  state.claimedAreaRewards = state.claimedAreaRewards || {};
  return Boolean(state.claimedAreaRewards[area.id]);
}

function grantAreaClearReward(clearedStage) {
  state.claimedAreaRewards = state.claimedAreaRewards || {};

  AREA_SCENES.forEach((area) => {
    if (state.claimedAreaRewards[area.id]) return;
    if (clearedStage < areaEndStage(area)) return;

    const reward = areaReward(area);
    state.claimedAreaRewards[area.id] = true;
    state.hero.diamonds = Math.max(0, Number(state.hero.diamonds) || 0) + reward.diamonds;
    const boxText = grantBoxesAndText(reward.boxes, 1);
    pushLog(`区域突破：${area.name} 完成，获得钻石 x${reward.diamonds}${boxText ? `、${boxText}` : ""}。`);
  });
}

function areaTraitNumber(area, key, fallback = 0) {
  const value = Number(area?.traits?.[key]);
  return Number.isFinite(value) ? value : fallback;
}

function areaTraitSummary(area = currentAreaScene()) {
  return `${area.name}｜${area.traitTitle}`;
}

function specialStageConfig(stageValue) {
  const stage = Math.max(1, Number(stageValue) || 1);
  if (stage % 10 === 0 || stage < 8) return null;

  if (stage % 30 === 15) {
    return {
      id: "treasure",
      name: "宝箱怪",
      label: "宝箱关",
      text: "生命较低、攻击较低，通关获得额外金币和宝箱。",
      monsterName: "藏宝狐箱",
      hpMultiplier: 0.78,
      attackMultiplier: 0.65,
      defenseMultiplier: 0.70,
      timeLimit: 18,
      goldMultiplier: 2.25,
      dropBonus: 0.18,
      boxes: { equipment_rare: 1 }
    };
  }

  if (stage % 25 === 5) {
    return {
      id: "thief",
      name: "盗宝狐",
      label: "追击关",
      text: "限时更短，击败后获得钻石和金币。",
      monsterName: "盗宝狐影",
      hpMultiplier: 0.92,
      attackMultiplier: 1.10,
      defenseMultiplier: 0.88,
      timeLimit: 16,
      goldMultiplier: 1.70,
      diamonds: 8 + Math.floor(stage / 120) * 4,
      dropBonus: 0.08
    };
  }

  if (stage % 20 === 7) {
    return {
      id: "elite",
      name: "精英妖影",
      label: "精英关",
      text: "生命、攻击和防御提高，通关更容易掉高品质装备。",
      monsterName: "精英妖影",
      hpMultiplier: 1.55,
      attackMultiplier: 1.26,
      defenseMultiplier: 1.16,
      timeLimit: 34,
      goldMultiplier: 1.45,
      dropBonus: 0.16,
      legendaryBonus: 0.012,
      boxes: { equipment_common: 1 }
    };
  }

  return null;
}

function nextSpecialStage(stageValue = state.stage) {
  const start = Math.max(1, Number(stageValue) || 1);
  for (let stage = start + 1; stage <= Math.min(MAX_STAGE, start + 80); stage += 1) {
    const config = specialStageConfig(stage);
    if (config) return { stage, config };
  }
  return null;
}

function applyCurrentAreaScene() {
  const area = currentAreaScene();
  recordCodexArea(area);
  if (!els.battlefield || !area) return;

  const farUrl = `url("../GameResources/${area.far}")`;
  const midUrl = `url("../GameResources/${area.mid}")`;
  const groundUrl = `url("../GameResources/${area.ground}")`;

  els.battlefield.style.setProperty("--battle-bg-far", farUrl);
  els.battlefield.style.setProperty("--battle-bg-mid", midUrl);
  els.battlefield.style.setProperty("--battle-bg-ground", groundUrl);
  els.battlefield.dataset.area = area.id;

  const areaName = document.getElementById("areaNameText");
  if (areaName) {
    areaName.textContent = areaTraitSummary(area);
    areaName.title = area.traitText || "";
  }
}

function bossMechanicForStage(stageValue) {
  const stage = Math.max(1, Number(stageValue) || 1);

  if (stage % 100 === 0) {
    return {
      id: "guardian",
      name: "守门",
      text: "前半血受到伤害降低30%，半血以下进入狂暴。",
      shieldReduction: 0.30,
      shieldUntilHpRate: 0.50,
      rageHpRate: 0.50,
      rageAttackMultiplier: 1.35,
      hpMultiplier: 1.18
    };
  }

  if (stage % 50 === 0) {
    return {
      id: "rage",
      name: "狂暴",
      text: "生命低于50%后攻击力提高40%。",
      rageHpRate: 0.50,
      rageAttackMultiplier: 1.40,
      hpMultiplier: 1.10
    };
  }

  if (stage % 30 === 0) {
    return {
      id: "heavy",
      name: "重击",
      text: "每3次攻击会发动一次1.8倍重击。",
      heavyEvery: 3,
      heavyMultiplier: 1.80,
      hpMultiplier: 1.06
    };
  }

  if (stage % 10 === 0) {
    return {
      id: "normal",
      name: "首领",
      text: "普通首领，属性较高。",
      hpMultiplier: 1.00
    };
  }

  return null;
}

function bossMechanicName(monster) {
  return monster?.bossMechanic?.name || "";
}

function bossMechanicText(monster) {
  return monster?.bossMechanic?.text || "";
}

function bossHpRate(monster) {
  if (!monster || !monster.maxHP) return 1;
  return Math.max(0, Math.min(1, monster.hp / monster.maxHP));
}

function bossDamageTakenReduction(monster) {
  if (!monster?.isBoss || !monster.bossMechanic) return 0;
  const mechanic = monster.bossMechanic;

  if (mechanic.shieldReduction && bossHpRate(monster) > (mechanic.shieldUntilHpRate || 0.5)) {
    return Math.max(0, Math.min(0.8, Number(mechanic.shieldReduction) || 0));
  }

  return 0;
}

function bossRageActive(monster) {
  if (!monster?.isBoss || !monster.bossMechanic?.rageAttackMultiplier) return false;
  return bossHpRate(monster) <= (monster.bossMechanic.rageHpRate || 0.5);
}

function bossAttackPowerMultiplier(monster) {
  if (!monster?.isBoss || !monster.bossMechanic) return 1;
  return bossRageActive(monster)
    ? Number(monster.bossMechanic.rageAttackMultiplier) || 1
    : 1;
}

function bossHeavyStrikeActive(monster) {
  if (!monster?.isBoss || !monster.bossMechanic?.heavyEvery) return false;
  const count = Number(monster.attackCount) || 0;
  return count > 0 && count % monster.bossMechanic.heavyEvery === 0;
}

function bossHeavyStrikeMultiplier(monster) {
  return bossHeavyStrikeActive(monster)
    ? Number(monster.bossMechanic.heavyMultiplier) || 1
    : 1;
}

function announceBossState(monster) {
  if (!monster?.isBoss || !monster.bossMechanic) return;

  const reduction = bossDamageTakenReduction(monster);
  if (reduction > 0 && !monster.shieldAnnounced) {
    monster.shieldAnnounced = true;
    pushLog(`${monster.name} 展开护盾，受到伤害降低 ${Math.round(reduction * 100)}%。`);
  }

  if (bossRageActive(monster) && !monster.rageAnnounced) {
    monster.rageAnnounced = true;
    pushLog(`${monster.name} 进入狂暴状态，攻击力提升。`);
  }
}


function makeMonster(stage) {
  const maxStage = typeof MAX_STAGE === "number" ? MAX_STAGE : 1000;
  stage = Math.max(1, Math.min(maxStage, Number(stage) || 1));

  const activeRun = Number(state.activity?.activeRun?.stage) === Number(stage)
    ? state.activity.activeRun
    : null;
  const bountyActive = activeRun?.kind === "bounty";
  const boss = bountyActive || stage % 10 === 0;
  const area = areaSceneForStage(stage);
  const specialStage = boss ? null : specialStageConfig(stage);
  const traits = area.traits || {};
  const bossMechanic = bountyActive
    ? {
      id: "bounty",
      name: "悬赏",
      text: "悬赏目标生命、攻击提高，胜利后获得额外宝箱和钻石。",
      rageHpRate: 0.45,
      rageAttackMultiplier: 1.30,
      heavyEvery: 4,
      heavyMultiplier: 1.55,
      hpMultiplier: 1.12
    }
    : boss ? bossMechanicForStage(stage) : null;
  const activityMultipliers = currentActivityMultipliers(stage);

  const band = Math.floor((stage - 1) / 200);
  const late = Math.max(0, stage - 400);
  const endgame = Math.max(0, stage - 800);

  const growthHP = Math.floor(Math.pow(stage, boss ? 1.35 : 1.29) * (boss ? 6.4 : 2.75));
  const growthATK = Math.floor(Math.pow(stage, boss ? 1.17 : 1.13) * (boss ? 1.25 : 0.86));
  const growthDEF = Math.floor(Math.pow(stage, boss ? 1.08 : 1.04) * (boss ? 0.86 : 0.55));

  const rawMaxHP = boss
    ? 500 + stage * 46 + growthHP + late * 16 + endgame * 26
    : 90 + stage * 18 + growthHP + late * 7 + endgame * 13;

  const hpMultiplier =
    areaTraitNumber(area, "monsterHpMultiplier", 1)
    * (Number(bossMechanic?.hpMultiplier) || 1)
    * (1 + band * 0.050)
    * (Number(activityMultipliers.monsterHp) || 1);

  const attackMultiplier =
    areaTraitNumber(area, "monsterAttackMultiplier", 1)
    * (1 + band * 0.040)
    * (Number(activityMultipliers.monsterAttack) || 1);

  const defenseMultiplier =
    areaTraitNumber(area, "monsterDefenseMultiplier", 1)
    * (1 + band * 0.018)
    * (Number(activityMultipliers.monsterDefense) || 1);

  const maxHP = Math.max(1, Math.floor(rawMaxHP * hpMultiplier));

  const baseAttack = boss
    ? 28 + Math.floor(stage * 4.30) + growthATK + Math.floor(late * 0.62)
    : 11 + Math.floor(stage * 2.70) + growthATK + Math.floor(late * 0.30);

  const baseDefense = boss
    ? 8 + Math.floor(stage / 2.35) + growthDEF
    : Math.floor(stage / 3.45) + growthDEF;

  const specialHpMultiplier = Number(specialStage?.hpMultiplier) || 1;
  const specialAttackMultiplier = Number(specialStage?.attackMultiplier) || 1;
  const specialDefenseMultiplier = Number(specialStage?.defenseMultiplier) || 1;
  const finalMaxHP = Math.max(1, Math.floor(maxHP * specialHpMultiplier));

  return {
    stage,
    areaId: area.id,
    areaName: area.name,
    name: boss
      ? `${bountyActive ? BOUNTY_BOSS.bossName : area.bossName || `${area.name}首领`} Lv.${stage}`
      : `${specialStage?.monsterName || area.monsterName || "荒原魔物"} Lv.${stage}`,
    isBoss: boss,
    bossMechanic,
    specialStage,
    attackCount: 0,
    shieldAnnounced: false,
    rageAnnounced: false,
    maxHP: finalMaxHP,
    hp: finalMaxHP,
    attack: Math.max(1, Math.floor(baseAttack * attackMultiplier * specialAttackMultiplier)),
    defense: Math.max(0, Math.floor(baseDefense * defenseMultiplier * specialDefenseMultiplier)),
    timeLimit: Number(specialStage?.timeLimit) || (boss ? BOSS_TIME_LIMIT : NORMAL_TIME_LIMIT)
  };
}





function beginEncounter() {
  state.monster = makeMonster(state.stage);
  applyNextBattleModifier(state.monster);
  state.phase = "fighting";
  state.walkProgress = 1;
  state.combatTimer = 0;
  heroCooldown = FIRST_HERO_ATTACK_DELAY;
  monsterCooldown = FIRST_MONSTER_DELAY;
  resetSkillRuntime();
  if (typeof resetPetCombatRuntime === "function") resetPetCombatRuntime();
  pushLog(`遇到 ${state.monster.name}。`);

  const activityLabel = Number(state.activity?.activeRun?.stage) === Number(state.monster.stage)
    ? activityRunLabel()
    : "";
  if (activityLabel) {
    pushLog(`活动战斗：${activityLabel} 已开始。`);
    showActivityNotice(activityLabel, state.activity?.activeRun?.kind === "bounty" ? "danger" : "event");
  }

  if (state.monster.isBoss && bossMechanicText(state.monster)) {
    pushLog(`BOSS机制：${bossMechanicName(state.monster)}｜${bossMechanicText(state.monster)}`);
  }

  if (state.monster.specialStage) {
    pushLog(`特殊关卡：${state.monster.specialStage.label}｜${state.monster.specialStage.text}`);
  }

  triggerFairyBattleStartPassive();
  saveState();
}







function runCombat(delta) {
  state.combatTimer += delta;
  heroCooldown -= delta;
  monsterCooldown -= delta;

  updateActiveSkills(delta);
  if (typeof updatePetCombat === "function") updatePetCombat(delta);
  if (typeof announceBossState === "function") announceBossState(state.monster);

  if (state.monster.hp <= 0) {
    startVictory();
    return;
  }

  if (heroCooldown <= 0) {
    heroCooldown = HERO_ATTACK_INTERVAL;
    const critical = Math.random() < currentBattleCritRate();
    const multiplier = critical ? totalCritMultiplier() : 1;
    const rawDamage = Math.max(1, Math.floor((totalAttack() - state.monster.defense) * multiplier));
    const reduction = typeof bossDamageTakenReduction === "function" ? bossDamageTakenReduction(state.monster) : 0;
    const damage = applyOutgoingDamageBonuses(Math.floor(rawDamage * (1 - reduction)), {
      boss: Boolean(state.monster?.isBoss),
      skill: false
    });

    const beforeMonsterHP = state.monster.hp;
    state.monster.hp = Math.max(0, state.monster.hp - damage);

    spawnFloatingText(
      `${critical ? "CRIT " : ""}-${damage}`,
      critical ? "crit" : "damage",
      "monster"
    );

    triggerCombatFeedback({ critical, boss: Boolean(state.monster?.isBoss), heroAttack: true });

    const actualDamage = Math.min(beforeMonsterHP, damage);
    const heal = Math.floor(actualDamage * totalLifeStealRate());
    if (heal > 0) {
      state.hero.hp = Math.min(totalMaxHP(), state.hero.hp + heal);
      spawnFloatingText(`+${heal}`, "heal", "hero");
    }

    if (critical) pushLog(`暴击 x${totalCritMultiplier().toFixed(1)}，造成 ${damage} 点伤害。`);
  }

  if (state.monster.hp <= 0) {
    startVictory();
    return;
  }

  if (monsterCooldown <= 0) {
    monsterCooldown = state.monster.isBoss ? BOSS_ATTACK_INTERVAL : MONSTER_ATTACK_INTERVAL;
    state.monster.attackCount = (Number(state.monster.attackCount) || 0) + 1;

    if (Math.random() < totalDodgeRate()) {
      pushLog("闪避了敌人的攻击。");
      spawnFloatingText("闪避", "miss", "hero");
    } else {
      const bossMultiplier =
        (typeof bossAttackPowerMultiplier === "function" ? bossAttackPowerMultiplier(state.monster) : 1)
        * (typeof bossHeavyStrikeMultiplier === "function" ? bossHeavyStrikeMultiplier(state.monster) : 1);

      let damage = Math.max(1, Math.floor(state.monster.attack * bossMultiplier) - totalDefense());
      damage = Math.max(1, Math.floor(damage * (1 - activeBarrierDamageReduction())));
      state.hero.hp = Math.max(0, state.hero.hp - damage);

      if (typeof bossHeavyStrikeActive === "function" && bossHeavyStrikeActive(state.monster)) {
        pushLog(`${state.monster.name} 发动重击，造成 ${damage} 点伤害。`);
        spawnFloatingText(`重击 -${damage}`, "crit", "hero");
      } else {
        spawnFloatingText(`-${damage}`, "hero-damage", "hero");
      }
    }
  }

  if (state.hero.hp <= 0 || state.combatTimer >= state.monster.timeLimit) {
    failStage();
  }
}





function startVictory() {
  if (state.phase === "victory") return;
  state.phase = "victory";
  victoryTimer = VICTORY_PAUSE;
  pushLog(`${state.monster.name} 已被击败。`);
}


function completeStage() {
  const maxStage = typeof MAX_STAGE === "number" ? MAX_STAGE : 1000;
  const clearedStage = Number(state.monster?.stage) || Number(state.stage) || 1;
  const area = typeof areaSceneForStage === "function" ? areaSceneForStage(clearedStage) : currentAreaScene();

  recordQuestProgress("maxStageCleared", clearedStage);

  // rebirthRunProgressUpdate
  state.currentRunMaxStageCleared = Math.max(
    Number(state.currentRunMaxStageCleared) || 0,
    clearedStage
  );
  state.questStats.maxStageCleared = state.currentRunMaxStageCleared;
  recordCodexArea(area);
  recordCodexBoss(state.monster);

  if (typeof addQuestProgress === "function") {
    addQuestProgress("monstersDefeated", 1);
    if (state.monster.isBoss) addQuestProgress("bossesDefeated", 1);
  }

  syncSkillUnlocks();

  const baseReward = state.monster.isBoss
    ? 78 + clearedStage * 8 + Math.floor(Math.max(0, clearedStage - 500) * 2.2)
    : 18 + clearedStage * 3.4 + Math.floor(Math.max(0, clearedStage - 500) * 0.85);

  const specialStage = state.monster.specialStage || null;
  const areaGoldMultiplier = typeof areaTraitNumber === "function" ? areaTraitNumber(area, "goldMultiplier", 1) : 1;
  const activityMultipliers = currentActivityMultipliers(clearedStage);
  const bossGold = state.monster.isBoss ? fairyBossGoldBonus() : 0;
  const fortune = rebirthBonus("fortuneSoul", 0.05);
  const reward = Math.floor(baseReward * areaGoldMultiplier * activityMultipliers.gold * (Number(specialStage?.goldMultiplier) || 1) * (1 + totalGoldBonus() + bossGold + fortune));

  state.hero.gold += reward;

  let shardReward = 0;

  if (state.monster.isBoss) {
    const areaShardMultiplier = typeof areaTraitNumber === "function" ? areaTraitNumber(area, "shardMultiplier", 1) : 1;
    shardReward += Math.max(1, Math.floor((3 + clearedStage / 300) * areaShardMultiplier * activityMultipliers.shard * (1 + codexShardBonus())));
  } else if (typeof areaTraitNumber === "function" && Math.random() < areaTraitNumber(area, "shardDropChance", 0)) {
    shardReward += Math.max(1, Math.floor(1 * activityMultipliers.shard * (1 + codexShardBonus())));
  }

  if (shardReward > 0) state.hero.spiritShards += shardReward;

  maybeDropEquipment(state.monster.isBoss);
  maybeGrantBoxRewardsOnClear(
    Number(state.monster?.stage) || Number(state.stage) || 1,
    Boolean(state.monster?.isBoss)
  );

  const activityRewardText = grantActivityClearRewards(clearedStage, Boolean(state.monster?.isBoss));
  const specialRewardText = grantSpecialStageRewards(state.monster);

  pushLog(`击败敌人，获得 ${reward} 金币${shardReward > 0 ? `，${shardReward} 个精灵碎片` : ""}。`);
  if (specialRewardText) pushLog(specialRewardText);
  if (activityRewardText) pushLog(activityRewardText);
  if (activityRewardText && state.selectedTab === "activity") renderPanel();

  applyMilestoneRewards(clearedStage);
  grantAreaClearReward(clearedStage);
  state.nextBattleModifier = null;

  if (state.canManualAdvance && state.lastFailedStage && state.stage < state.lastFailedStage) {
    enterWalking(`第 ${state.stage} 关通关，继续挂机。`, true, true);
    return;
  }

  if (clearedStage >= maxStage) {
    state.stage = maxStage;
    enterWalking(`已达到第 ${maxStage} 层，继续挑战最终层刷取奖励。`, true);
    return;
  }

  state.stage = Math.min(maxStage, state.stage + 1);
  enterWalking(`进入第 ${state.stage} 关。`, true);
}









function failStage() {
  const failedStage = state.stage;
  const fallbackStage = Math.max(1, failedStage - 1);

  state.stage = fallbackStage;
  state.lastFailedStage = failedStage;
  state.canManualAdvance = true;
  state.hero.hp = Math.max(1, Math.floor(totalMaxHP() * FAIL_HP_RECOVERY_RATIO));

  enterWalking(`挑战第 ${failedStage} 关失败，退回第 ${fallbackStage} 关。`, true, true);
}

function enterWalking(message, shouldSave, keepRetry = false) {
  const maxStage = typeof MAX_STAGE === "number" ? MAX_STAGE : 1000;

  state.stage = Math.max(1, Math.min(maxStage, Number(state.stage) || 1));
  state.hero.hp = totalMaxHP();
  state.phase = "walking";
  state.walkProgress = 0;
  state.combatTimer = 0;
  state.monster = makeMonster(state.stage);

  if (!keepRetry) {
    state.canManualAdvance = false;
    state.lastFailedStage = null;
  }

  if (message) pushLog(message);
  if (!keepRetry) maybeTriggerAreaEvent();
  if (shouldSave) saveState();
}





function manualAdvance() {
  const maxStage = typeof MAX_STAGE === "number" ? MAX_STAGE : 1000;
  state.stage = Math.max(1, Math.min(maxStage, state.lastFailedStage || state.stage + 1));
  enterWalking(`手动进入第 ${state.stage} 关。`, true);
}




function upgradeAttack() {
  const cost = attackCost();
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }
  state.hero.gold -= cost;
  state.hero.attack += 4;
  state.hero.level += 1;
  addQuestProgress("attackUpgrades", 1);
  pushLog(`攻击提升到 ${state.hero.attack}。`);
  saveState();
  render();
  return true;
}


function upgradeHealth() {
  const cost = healthCost();
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }
  state.hero.gold -= cost;
  state.hero.maxHP += 25;
  state.hero.hp = totalMaxHP();
  state.hero.level += 1;
  pushLog(`生命提升到 ${state.hero.maxHP}。`);
  saveState();
  render();
  return true;
}

function upgradeCrit() {
  if (state.hero.critRate >= CRIT_RATE_MAX - 1e-9) {
    pushLog("暴击几率已达到上限。");
    return false;
  }

  const cost = critCost();
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }

  state.hero.gold -= cost;
  state.hero.critRate = Math.min(CRIT_RATE_MAX, state.hero.critRate + CRIT_RATE_STEP);
  state.hero.level += 1;
  pushLog(`暴击几率提升到 ${Math.round(totalCritRate() * 100)}%。`);
  saveState();
  render();
  return true;
}

function upgradeCritMultiplier() {
  if (!isCritRateMaxed()) {
    pushLog("暴击几率达到 50% 后才能提升暴击倍率。");
    return false;
  }

  if (state.hero.critMultiplier >= CRIT_MULTIPLIER_MAX - 1e-9) {
    pushLog("暴击倍率已达到上限。");
    return false;
  }

  const cost = critMultiplierCost();
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }

  state.hero.gold -= cost;
  state.hero.critMultiplier = Math.min(CRIT_MULTIPLIER_MAX, state.hero.critMultiplier + CRIT_MULTIPLIER_STEP);
  state.hero.level += 1;
  pushLog(`暴击倍率提升到 ${Math.round(totalCritMultiplier() * 100)}%。`);
  saveState();
  render();
  return true;
}


function upgradeDodge() {
  if (totalDodgeRate() >= DODGE_RATE_MAX - 1e-9) {
    pushLog("闪避已达到上限。");
    return false;
  }

  const cost = dodgeCost();
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }

  state.hero.gold -= cost;
  state.hero.dodgeRate = Math.min(DODGE_RATE_MAX, totalDodgeRate() + DODGE_RATE_STEP);
  state.hero.level += 1;
  pushLog(`闪避提升到 ${Math.round(totalDodgeRate() * 100)}%。`);
  saveState();
  render();
  return true;
}

function upgradeLifeSteal() {
  if (totalLifeStealRate() >= LIFESTEAL_RATE_MAX - 1e-9) {
    pushLog("吸血已达到上限。");
    return false;
  }

  const cost = lifeStealCost();
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }

  state.hero.gold -= cost;
  state.hero.lifeStealRate = Math.min(LIFESTEAL_RATE_MAX, totalLifeStealRate() + LIFESTEAL_RATE_STEP);
  state.hero.level += 1;
  pushLog(`吸血提升到 ${Math.round(totalLifeStealRate() * 100)}%。`);
  saveState();
  render();
  return true;
}

function upgradeGoldBonus() {
  if (totalGoldBonus() >= GOLD_BONUS_MAX - 1e-9) {
    pushLog("金币加成已达到上限。");
    return false;
  }

  const cost = goldBonusCost();
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }

  state.hero.gold -= cost;
  state.hero.goldBonus = Math.min(GOLD_BONUS_MAX, totalGoldBonus() + GOLD_BONUS_STEP);
  state.hero.level += 1;
  pushLog(`金币加成提升到 ${Math.round(totalGoldBonus() * 100)}%。`);
  saveState();
  render();
  return true;
}

function recover() {
  state.hero.hp = totalMaxHP();
  pushLog("进入新关时会自动恢复满生命。");
  saveState();
  render();
}

function upgradeFairy() {
  const fairy = equippedFairy();
  if (!fairy) {
    pushLog("没有可升级的精灵。");
    return false;
  }

  const cost = fairyCost();
  if (state.hero.spiritShards < cost) {
    pushLog("精灵碎片不足。");
    return false;
  }

  state.hero.spiritShards -= cost;
  fairy.level = (fairy.level || 1) + 1;
  state.fairyLevel = Math.max(Number(state.fairyLevel) || 0, fairy.level - 1);
  state.hero.hp = Math.min(totalMaxHP(), state.hero.hp + 18);
  addQuestProgress("fairyUpgrades", 1);
  pushLog(`${fairy.name} 升到 Lv.${fairy.level}。`);
  saveState();
  render();
  return true;
}

function drawLottery() {
  const result = drawOneLottery({ silent: false });
  if (!result) return false;

  saveState();
  render();
  return true;
}

function drawOneLottery(options = {}) {
  const silent = Boolean(options.silent);

  if (state.hero.gold < LOTTERY_COST) {
    if (!silent) pushLog("金币不足，无法抽奖。");
    return null;
  }

  state.hero.gold -= LOTTERY_COST;
  addQuestProgress("lotteryDraws", 1);

  if ((state.lotteryMode || "equipment") === "fairy") {
    state.fairyPity = Math.min(FAIRY_PITY_MAX, fairyPityCount() + 1);

    const fairy = generateFairy({
      legendaryChance: fairyLegendaryChance(),
      source: "lottery"
    });

    state.fairies.unshift(fairy);

    const message = fairy.rarity === "legendary"
      ? `传说精灵降临：${fairy.name}（${fairyBonusLine(fairy)}）`
      : `获得 ${rarityName(fairy.rarity)}精灵：${fairy.name}`;

    if (fairy.rarity === "legendary") {
      state.fairyPity = 0;
    }

    if (!silent) {
      state.latestLotteryResult = message;
      pushLog(message);
    }

    return {
      type: "fairy",
      rarity: fairy.rarity,
      name: fairy.name,
      score: fairyScore(fairy),
      entry: fairy
    };
  }

  state.lotteryPity = Math.min(LOTTERY_PITY_MAX, lotteryPityCount() + 1);

  const item = generateEquipment({
    guaranteedRare: true,
    legendaryChance: lotteryLegendaryChance(),
    source: "lottery"
  });

  state.inventory.unshift(item);

  const message = item.rarity === "legendary"
    ? `传说装备降临：${item.name}（${statLine(item)}）`
    : `获得 ${rarityName(item.rarity)}装备：${item.name}`;

  if (item.rarity === "legendary") {
    state.lotteryPity = 0;
  }

  if (!silent) {
    state.latestLotteryResult = message;
    pushLog(message);
  }

  return {
    type: "equipment",
    rarity: item.rarity,
    name: item.name,
    score: score(item),
    entry: item
  };
}

function drawLotteryTen() {
  const totalCost = LOTTERY_COST * 10;

  if (state.hero.gold < totalCost) {
    pushLog(`金币不足。`);
    return false;
  }

  const mode = state.lotteryMode || "equipment";
  const results = [];

  for (let i = 0; i < 10; i += 1) {
    const result = drawOneLottery({ silent: true });
    if (result) results.push(result);
  }

  const message = lotteryResultSummary(results, mode);
  state.latestLotteryResult = message;
  pushLog(message);
  saveState();
  render();
  return true;
}

function lotteryResultSummary(results, mode) {
  if (!results.length) return "没有获得任何结果。";

  const counts = { eternal: 0, divine: 0, stellar: 0, ancient: 0, mythic: 0, legendary: 0, epic: 0, rare: 0, common: 0 };
  results.forEach((result) => {
    if (counts[result.rarity] !== undefined) counts[result.rarity] += 1;
  });

  const countText = ["eternal", "divine", "stellar", "ancient", "mythic", "legendary", "epic", "rare", "common"]
    .filter((rarity) => counts[rarity] > 0)
    .map((rarity) => `${rarityName(rarity)} ${counts[rarity]}`)
    .join("｜");

  const best = [...results].sort((a, b) => {
    const rarityDiff = rarityRank(b.rarity) - rarityRank(a.rarity);
    if (rarityDiff !== 0) return rarityDiff;
    return b.score - a.score;
  })[0];

  const title = mode === "fairy" ? "精灵10连" : "装备10连";
  return `${title}：${countText}｜最佳：${rarityName(best.rarity)} ${best.name}`;
}

function bindHoldLottery() {
  const button = els.panelContent.querySelector("[data-hold-lottery]");
  if (!button) return;

  let holdTimer = null;
  let repeatTimer = null;

  const clearTimers = () => {
    if (holdTimer) clearTimeout(holdTimer);
    if (repeatTimer) clearInterval(repeatTimer);
    holdTimer = null;
    repeatTimer = null;
    window.removeEventListener("pointerup", clearTimers);
    window.removeEventListener("pointercancel", clearTimers);
  };

  const runOnce = () => {
    const result = drawLottery();
    if (result === false) clearTimers();
  };

  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    clearTimers();

    window.addEventListener("pointerup", clearTimers);
    window.addEventListener("pointercancel", clearTimers);

    runOnce();

    holdTimer = setTimeout(() => {
      repeatTimer = setInterval(runOnce, 220);
    }, 420);
  });
}


function maybeDropEquipment(isBoss) {
  const clearedStage = Number(state.monster?.stage) || Number(state.stage) || 1;
  const area = typeof areaSceneForStage === "function" ? areaSceneForStage(clearedStage) : currentAreaScene();

  const areaDropBonus = typeof areaTraitNumber === "function" ? areaTraitNumber(area, "dropBonus", 0) : 0;
  const areaLegendaryBonus = typeof areaTraitNumber === "function" ? areaTraitNumber(area, "legendaryBonus", 0) : 0;
  const fairyDrop = isBoss ? fairyBossDropBonus() : 0;
  const rebirthDrop = rebirthBonus("exploreSoul", 0.03);
  const eventDrop = currentDropEventBonus();
  const eventLegendary = currentLegendaryEventBonus();
  const activityMultipliers = currentActivityMultipliers(clearedStage);

  const baseChance = isBoss ? 1.0 : 0.35;
  const chance = Math.min(isBoss ? 1.0 : 0.97, baseChance + areaDropBonus + fairyDrop + rebirthDrop + eventDrop + activityMultipliers.dropBonus);

  if (Math.random() > chance) return;

  const item = generateEquipment({
    guaranteedRare: isBoss,
    legendaryChance: (isBoss ? 0.06 : 0.008) + areaLegendaryBonus + eventLegendary + activityMultipliers.legendaryBonus + (isBoss ? fairyDrop * 0.05 : 0),
    source: "drop"
  });

  state.inventory.unshift(item);
  recordCodexEquipment(item);
  pushLog(`${area?.name || "区域"} 掉落 ${rarityName(item.rarity)}装备：${item.name}`);
}








function generateEquipment(options = {}) {
  const config = typeof options === "boolean"
    ? { guaranteedRare: options, legendaryChance: options ? 0.02 : 0.005, source: "drop" }
    : options;

  const slot = pick(["weapon", "armor", "accessory"]);
  const rarity = config.forcedRarity || rollRarity(Boolean(config.guaranteedRare), Number(config.legendaryChance) || 0);
  const mult = rarityMultiplier(rarity);
  const stage = Math.max(1, state.stage);
  const quality = 85 + Math.floor(Math.random() * 31);
  const qualityRate = quality / 100;

  const baseName = {
    weapon: ["短剑", "灵杖", "御币", "铃杖", "符刃", "狐火弓", "月牙枪", "星砂法器"],
    armor: ["羽织", "护衣", "结界衣", "旅人披风", "樱纹狩衣", "月白法袍", "狐灵护甲"],
    accessory: ["护符", "发饰", "铃铛", "勾玉", "蓝晶坠", "星砂戒", "花枝符"]
  }[slot];

  const prefix = {
    common: ["旧式", "练习用", "素纹", "旅人"],
    rare: ["灵纹", "月影", "朱印", "樱纹", "青焰"],
    epic: ["狐火", "星霜", "御神", "苍月", "灵狐"],
    legendary: ["九尾", "天照", "神乐", "白狐王", "星见"],
    mythic: ["神话", "天狐", "日轮"],
    ancient: ["远古", "荒魂", "古神"],
    stellar: ["星耀", "星河", "月读"],
    divine: ["神圣", "御灵", "天津"],
    eternal: ["永恒", "终焉", "创世"]
  }[rarity] || ["无名"];

  const item = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: `${pick(prefix)}${pick(baseName)}`,
    slot,
    rarity,
    quality,
    attack: 0,
    defense: 0,
    maxHP: 0,
    critRate: 0,
    stageFound: stage,
    enhanceLevel: 0,
    breakthrough: 0,
    source: config.source || "drop",
    affixes: []
  };

  if (slot === "weapon") {
    item.attack = Math.ceil((6 * mult + stage * 0.70) * qualityRate);
    if (rarityRank(rarity) >= rarityRank("epic")) item.critRate = 0.012 * mult;
  }

  if (slot === "armor") {
    item.defense = Math.ceil((3 * mult + stage * 0.25) * qualityRate);
    item.maxHP = Math.ceil((24 * mult + stage * 2.8) * qualityRate);
  }

  if (slot === "accessory") {
    item.attack = Math.ceil((3 * mult + stage * 0.20) * qualityRate);
    item.critRate = 0.018 * mult;
    if (rarityRank(rarity) >= rarityRank("legendary")) item.maxHP = Math.ceil((28 + stage * 2.4) * qualityRate);
  }

  item.affixes = generateEquipmentAffixes(slot, rarity, stage);
  recordCodexEquipment(item);
  return item;
}



function equip(id) {
  const item = state.inventory.find((entry) => entry.id === id);
  if (!item) return;

  const previous =
    state.inventory.find((entry) => entry.id === state.equippedIDs?.[item.slot] && entry.slot === item.slot) || null;

  inheritEquipmentProgress(previous, item);

  state.equippedIDs[item.slot] = item.id;
  state.hero.hp = Math.min(state.hero.hp, totalMaxHP());
  pushLog(`已装备 ${item.name}，并继承原装备强化进度。`);
  saveState();
  render();
}


function equipmentRarities() {
  return ["common", "rare", "epic", "legendary", "mythic", "ancient", "stellar", "divine", "eternal"];
}

function nextEquipmentRarity(rarity) {
  const list = equipmentRarities();
  const index = list.indexOf(rarity);
  return index >= 0 && index < list.length - 1 ? list[index + 1] : null;
}

function equipmentPlusText(item) {
  const plus = Number(item?.breakthrough) || 0;
  return plus > 0 ? `+${plus}` : "+0";
}


function rarityPowerBonus(rarity) {
  return {
    common: 1,
    rare: 1.08,
    epic: 1.22,
    legendary: 1.45,
    mythic: 1.75,
    ancient: 2.15,
    stellar: 2.65,
    divine: 3.25,
    eternal: 4.0
  }[rarity] || 1;
}





function equipmentStatMultiplier(item) {
  const enhance = Number(item?.enhanceLevel) || 0;
  const plus = Number(item?.breakthrough) || 0;

  return rarityPowerBonus(item?.rarity)
    * (1 + enhance * EQUIPMENT_ENHANCE_STAT_RATE)
    * (1 + plus * 0.12)
    * eternalAwakenStatMultiplier(item);
}



function itemAttack(item) {
  return Math.floor((Number(item?.attack) || 0) * equipmentStatMultiplier(item));
}

function itemDefense(item) {
  return Math.floor((Number(item?.defense) || 0) * equipmentStatMultiplier(item));
}

function itemMaxHP(item) {
  return Math.floor((Number(item?.maxHP) || 0) * equipmentStatMultiplier(item));
}

function itemCritRate(item) {
  return ((Number(item?.critRate) || 0) * (1 + (Number(item?.breakthrough) || 0) * 0.06))
    + eternalAwakenCritBonus(item);
}




function enhanceEquipmentCost(item) {
  const level = Number(item?.enhanceLevel) || 0;
  return 100 + rarityRank(item?.rarity) * 75 + level * 55 + Math.floor(Math.pow(level, 1.25) * 15);
}


function breakthroughDiamondCost(item) {
  const rank = rarityRank(item?.rarity);
  const plus = Number(item?.breakthrough) || 0;
  if (plus >= EQUIPMENT_BREAKTHROUGH_MAX_PLUS) return 95 + rank * 55;
  return 30 + rank * 14 + plus * 22;
}


function breakthroughSuccessRate(item) {
  const rank = rarityRank(item?.rarity);
  const plus = Number(item?.breakthrough) || 0;

  if (plus < EQUIPMENT_BREAKTHROUGH_MAX_PLUS) {
    return Math.max(0.42, 0.96 - plus * 0.13 - rank * 0.03);
  }

  return Math.max(0.22, 0.84 - rank * 0.065);
}

function enhanceEquipment(id) {
  const item = state.inventory.find((entry) => entry.id === id);
  if (!item) return false;

  const cost = enhanceEquipmentCost(item);
  if (state.hero.gold < cost) {
    pushLog("金币不足。");
    return false;
  }

  state.hero.gold -= cost;
  item.enhanceLevel = (Number(item.enhanceLevel) || 0) + 1;
  addQuestProgress("equipmentEnhances", 1);
  pushLog(`${item.name} 强化到 Lv.${item.enhanceLevel}。`);
  saveState();
  render();
  return true;
}

function breakthroughEquipment(id) {
  const item = state.inventory.find((entry) => entry.id === id);
  if (!item) return false;

  const cost = breakthroughDiamondCost(item);
  if ((state.hero.diamonds || 0) < cost) {
    pushLog("钻石不足。");
    return false;
  }

  state.hero.diamonds -= cost;

  const chance = breakthroughSuccessRate(item);
  const success = Math.random() < chance;

  if (!success) {
    pushLog(`${item.name} 突破失败，成功率 ${Math.round(chance * 100)}%。`);
    saveState();
    render();
    return false;
  }

  item.breakthrough = Number(item.breakthrough) || 0;

  if (item.breakthrough < EQUIPMENT_BREAKTHROUGH_MAX_PLUS) {
    item.breakthrough += 1;
    pushLog(`${item.name} 突破成功，当前 ${equipmentPlusText(item)}。`);
  } else {
    const next = nextEquipmentRarity(item.rarity);
    if (!next) {
      pushLog(`${item.name} 已达到最高级别。`);
      state.hero.diamonds += cost;
      saveState();
      render();
      return false;
    }

    item.rarity = next;
    item.breakthrough = 0;
    item.quality = Math.min(130, (Number(item.quality) || 100) + 3);
    pushLog(`${item.name} 晋升为${rarityName(item.rarity)}级别。`);
  }

  addQuestProgress("equipmentBreakthroughs", 1);
  syncSkillUnlocks();
  saveState();
  render();
  return true;
}


function rarityAffixCount(rarity) {
  const rank = rarityRank(rarity);
  if (rank >= 8) return 4;
  if (rank >= 5) return 3;
  if (rank >= 3) return 2;
  return 1;
}

function affixBaseRange(type) {
  return {
    attackPercent: [0.04, 0.12],
    hpPercent: [0.05, 0.16],
    critDamagePercent: [0.08, 0.24],
    goldPercent: [0.05, 0.18],
    bossDamagePercent: [0.06, 0.22],
    skillCooldownPercent: [0.03, 0.12],
    lifeStealPercent: [0.006, 0.025],
    foxfireDamagePercent: [0.08, 0.28]
  }[type] || [0.03, 0.10];
}

function affixAllowedTypes(slot) {
  if (slot === "weapon") {
    return ["attackPercent", "critDamagePercent", "bossDamagePercent", "foxfireDamagePercent", "skillCooldownPercent", "lifeStealPercent"];
  }

  if (slot === "armor") {
    return ["hpPercent", "goldPercent", "skillCooldownPercent", "lifeStealPercent", "bossDamagePercent"];
  }

  return ["attackPercent", "hpPercent", "critDamagePercent", "goldPercent", "bossDamagePercent", "skillCooldownPercent", "lifeStealPercent"];
}

function generateEquipmentAffixes(slot, rarity, stage) {
  const count = rarityAffixCount(rarity);
  const rankScale = 1 + Math.max(0, rarityRank(rarity) - 1) * 0.13;
  const stageScale = 1 + Math.min(0.75, Math.max(0, Number(stage) || 1) / 650);
  const pool = [...affixAllowedTypes(slot)];
  const affixes = [];

  for (let i = 0; i < count && pool.length; i += 1) {
    const index = Math.floor(Math.random() * pool.length);
    const type = pool.splice(index, 1)[0];
    const [min, max] = affixBaseRange(type);
    const rolled = min + Math.random() * (max - min);
    const value = Math.round(rolled * rankScale * stageScale * 1000) / 1000;
    affixes.push({ type, value });
  }

  return affixes;
}

function normalizeEquipmentAffixes(item) {
  if (!item) return [];

  if (Array.isArray(item.affixes)) {
    return item.affixes
      .filter((affix) => affix && EQUIPMENT_AFFIX_TYPES.includes(affix.type))
      .map((affix) => ({
        type: affix.type,
        value: Math.max(0, Number(affix.value) || 0)
      }));
  }

  return [];
}

function affixName(type) {
  return {
    attackPercent: "攻击",
    hpPercent: "生命",
    critDamagePercent: "暴击伤害",
    goldPercent: "金币获得",
    bossDamagePercent: "对BOSS伤害",
    skillCooldownPercent: "技能冷却缩短",
    lifeStealPercent: "吸血",
    foxfireDamagePercent: "狐火伤害"
  }[type] || type;
}

function affixValueText(type, value) {
  return `${affixName(type)} +${Math.round((Number(value) || 0) * 100)}%`;
}

function equipmentAffixLine(item) {
  const affixes = normalizeEquipmentAffixes(item);
  if (!affixes.length) return "词条：无";
  return `词条：${affixes.map((affix) => affixValueText(affix.type, affix.value)).join("｜")}`;
}

function totalEquipmentAffixValue(type) {
  return equippedItems().reduce((sum, item) => {
    return sum + normalizeEquipmentAffixes(item)
      .filter((affix) => affix.type === type)
      .reduce((inner, affix) => inner + (Number(affix.value) || 0), 0);
  }, 0);
}

function equipmentAttackPercentBonus() {
  return Math.min(0.85, totalEquipmentAffixValue("attackPercent"));
}

function equipmentHpPercentBonus() {
  return Math.min(1.05, totalEquipmentAffixValue("hpPercent"));
}

function equipmentCritDamageBonus() {
  return Math.min(1.10, totalEquipmentAffixValue("critDamagePercent"));
}

function equipmentGoldBonus() {
  return Math.min(0.90, totalEquipmentAffixValue("goldPercent"));
}

function equipmentBossDamageBonus() {
  return Math.min(1.00, totalEquipmentAffixValue("bossDamagePercent") + codexBossDamageBonus());
}



function equipmentSkillCooldownReduction() {
  return Math.min(0.32, totalEquipmentAffixValue("skillCooldownPercent"));
}

function equipmentLifeStealBonus() {
  return Math.min(0.07, totalEquipmentAffixValue("lifeStealPercent"));
}

function equipmentFoxfireDamageBonus() {
  return Math.min(1.45, totalEquipmentAffixValue("foxfireDamagePercent") + rebirthBonus("foxfireSoul", 0.08));
}



function fairyPassiveByRarity(rarity) {
  return {
    common: { type: "startDamage", name: "小狐火", text: "每场战斗开始造成一次小伤害" },
    rare: { type: "foxfireCooldown", name: "蓝狐火", text: "缩短狐火冷却" },
    epic: { type: "critAura", name: "紫狐火", text: "提高战斗暴击率" },
    legendary: { type: "bossHunter", name: "金狐火", text: "BOSS战金币和掉落提高" },
    mythic: { type: "skillEcho", name: "神话狐火", text: "技能命中时追加伤害" },
    ancient: { type: "skillEcho", name: "古狐灵炎", text: "技能命中时追加伤害" },
    stellar: { type: "skillEcho", name: "星狐灵炎", text: "技能命中时追加伤害" },
    divine: { type: "skillEcho", name: "神圣狐火", text: "技能命中时追加伤害" },
    eternal: { type: "skillEcho", name: "永恒狐火", text: "技能命中时追加伤害" }
  }[rarity] || { type: "startDamage", name: "小狐火", text: "每场战斗开始造成一次小伤害" };
}

function normalizeFairyPassive(fairy) {
  if (!fairy) return null;
  const fallback = fairyPassiveByRarity(fairy.rarity);
  if (!fairy.passive || !fairy.passive.type) return fallback;

  return {
    ...fallback,
    ...fairy.passive
  };
}

function fairyPassivePower(fairy = equippedFairy()) {
  if (!fairy) return 1;
  return 1 + Math.max(0, (Number(fairy.level) || 1) - 1) * 0.035;
}

function fairyStartDamageRate() {
  const fairy = equippedFairy();
  const passive = normalizeFairyPassive(fairy);
  if (!fairy || passive?.type !== "startDamage") return 0;
  return Math.min(1.2, (0.34 + rarityRank(fairy.rarity) * 0.04) * fairyPassivePower(fairy));
}

function fairyFoxfireCooldownReduction() {
  const fairy = equippedFairy();
  const passive = normalizeFairyPassive(fairy);
  if (!fairy || passive?.type !== "foxfireCooldown") return 0;
  return Math.min(0.28, (0.10 + rarityRank(fairy.rarity) * 0.018) * fairyPassivePower(fairy));
}

function fairyCritRateBonus() {
  const fairy = equippedFairy();
  const passive = normalizeFairyPassive(fairy);
  if (!fairy || passive?.type !== "critAura") return 0;
  return Math.min(0.18, (0.045 + rarityRank(fairy.rarity) * 0.012) * fairyPassivePower(fairy));
}

function fairyBossGoldBonus() {
  const fairy = equippedFairy();
  const passive = normalizeFairyPassive(fairy);
  if (!fairy || passive?.type !== "bossHunter") return 0;
  return Math.min(0.65, (0.18 + rarityRank(fairy.rarity) * 0.035) * fairyPassivePower(fairy));
}

function fairyBossDropBonus() {
  const fairy = equippedFairy();
  const passive = normalizeFairyPassive(fairy);
  if (!fairy || passive?.type !== "bossHunter") return 0;
  return Math.min(0.30, (0.08 + rarityRank(fairy.rarity) * 0.015) * fairyPassivePower(fairy));
}

function fairySkillEchoRate() {
  const fairy = equippedFairy();
  const passive = normalizeFairyPassive(fairy);
  if (!fairy || passive?.type !== "skillEcho") return 0;
  return Math.min(0.32, (0.12 + rarityRank(fairy.rarity) * 0.018) * fairyPassivePower(fairy));
}

function fairyPassiveText(fairy) {
  const passive = normalizeFairyPassive(fairy);
  if (!passive) return "被动：无";

  if (passive.type === "startDamage") {
    const rate = fairy === equippedFairy() ? fairyStartDamageRate() : 0.34 + rarityRank(fairy.rarity) * 0.04;
    return `被动：${passive.name}｜战斗开始造成攻击力 ${Math.round(rate * 100)}% 伤害`;
  }

  if (passive.type === "foxfireCooldown") {
    const value = fairy === equippedFairy() ? fairyFoxfireCooldownReduction() : 0.10 + rarityRank(fairy.rarity) * 0.018;
    return `被动：${passive.name}｜狐火冷却 -${Math.round(value * 100)}%`;
  }

  if (passive.type === "critAura") {
    const value = fairy === equippedFairy() ? fairyCritRateBonus() : 0.045 + rarityRank(fairy.rarity) * 0.012;
    return `被动：${passive.name}｜战斗暴击 +${Math.round(value * 100)}%`;
  }

  if (passive.type === "bossHunter") {
    const value = fairy === equippedFairy() ? fairyBossGoldBonus() : 0.18 + rarityRank(fairy.rarity) * 0.035;
    return `被动：${passive.name}｜BOSS金币 +${Math.round(value * 100)}%，掉落率提高`;
  }

  const value = fairy === equippedFairy() ? fairySkillEchoRate() : 0.18 + rarityRank(fairy.rarity) * 0.025;
  return `被动：${passive.name}｜技能追加 ${Math.round(value * 100)}% 伤害`;
}

function applySkillCooldownReduction(seconds, id) {
  const equipmentReduction = typeof equipmentSkillCooldownReduction === "function" ? equipmentSkillCooldownReduction() : 0;
  const fairyReduction = id === "foxfire" && typeof fairyFoxfireCooldownReduction === "function" ? fairyFoxfireCooldownReduction() : 0;
  const fashionReduction = typeof fashionSkillCooldownReduction === "function" ? fashionSkillCooldownReduction() : 0;
  const eternalReduction = eternalResonanceSkillCooldownReduction();
  const reduction = Math.min(0.72, equipmentReduction + fairyReduction + fashionReduction + eternalReduction);
  return Math.max(0.60, seconds * (1 - reduction));
}





function applyOutgoingDamageBonuses(damage, options = {}) {
  let result = Math.max(1, Number(damage) || 1);

  if (options.boss) {
    result *= 1
      + (typeof equipmentBossDamageBonus === "function" ? equipmentBossDamageBonus() : 0)
      + (typeof fashionBossDamageBonus === "function" ? fashionBossDamageBonus() : 0)
      + (typeof petBossDamageBonus === "function" ? petBossDamageBonus() : 0)
      + eternalResonanceBossDamageBonus();
  }

  if (options.foxfire) {
    result *= 1
      + (typeof equipmentFoxfireDamageBonus === "function" ? equipmentFoxfireDamageBonus() : 0)
      + (typeof fashionFoxfireDamageBonus === "function" ? fashionFoxfireDamageBonus() : 0);
  }

  return Math.max(1, Math.floor(result));
}







function triggerFairyBattleStartPassive() {
  if (!state.monster || state.monster.hp <= 0) return;

  const rate = fairyStartDamageRate();
  if (rate <= 0) return;

  const fairy = equippedFairy();
  const damage = Math.max(1, Math.floor(totalAttack() * rate));
  const before = state.monster.hp;

  state.monster.hp = Math.max(0, state.monster.hp - damage);
  const actual = Math.min(before, damage);

  spawnFloatingText(`狐灵 -${actual}`, "skill", "monster");
  triggerCombatFeedback({ skill: true, boss: Boolean(state.monster?.isBoss), heroAttack: false });
  pushLog(`${fairy?.name || "精灵"} 的被动发动，造成 ${actual} 点伤害。`);
}

function skillLevelCap(id) {
  if (id === "barrier" && state?.milestoneBonuses?.barrierLimitUnlocked) return 12;
  return SKILL_MAX_LEVEL;
}

function ensureMilestoneState() {
  state.claimedMilestones = state.claimedMilestones || {};
  state.milestoneBonuses = state.milestoneBonuses || {};
}

function grantMilestoneEquipment(rarity = "legendary") {
  const item = generateEquipment({
    guaranteedRare: true,
    forcedRarity: rarity,
    legendaryChance: 1,
    source: "milestone"
  });

  state.inventory.unshift(item);
  return item;
}

function applyMilestoneRewards(clearedStage) {
  ensureMilestoneState();

  MILESTONE_REWARDS.forEach((milestone) => {
    if (clearedStage < milestone.stage || state.claimedMilestones[milestone.id]) return;

    state.claimedMilestones[milestone.id] = true;
    state.hero.diamonds = (Number(state.hero.diamonds) || 0) + milestone.diamonds;

    const rewardTexts = [`${milestone.diamonds} 钻石`];

    if (milestone.id === "stage100") {
      state.milestoneBonuses.barrierLimitUnlocked = true;
      rewardTexts.push("结界最高等级提升到 Lv.12");
    }

    if (milestone.id === "stage200") {
      state.milestoneBonuses.fairyEvolutionUnlocked = true;
      rewardTexts.push("精灵进化已解锁");
    }

    if (milestone.grantEquipmentRarity) {
      const item = grantMilestoneEquipment(milestone.grantEquipmentRarity);
      rewardTexts.push(`${rarityName(item.rarity)}装备：${item.name}`);
    }

    if (milestone.bonusBoxes && typeof grantBoxesAndText === "function") {
      const boxText = grantBoxesAndText(milestone.bonusBoxes, 1);
      if (boxText) rewardTexts.push(boxText);
    }

    if (milestone.forgeStones && typeof addEternalForgeStones === "function") {
      addEternalForgeStones(milestone.forgeStones);
      rewardTexts.push(`永恒锻造石 x${milestone.forgeStones}`);
    }

    if (Array.isArray(milestone.effects)) {
      rewardTexts.push(...milestone.effects);
    }

    pushLog(`${milestone.title}｜获得 ${rewardTexts.join("、")}。`);
  });
}



function fairyEvolutionUnlocked() {
  return Boolean(state?.milestoneBonuses?.fairyEvolutionUnlocked);
}

function fairyEvolutionCost(fairy) {
  if (!fairy) return 999999;
  return 90 + rarityRank(fairy.rarity) * 55 + Math.floor((Number(fairy.level) || 1) * 4);
}

function canEvolveFairy(fairy) {
  if (!fairyEvolutionUnlocked() || !fairy) return false;
  return (Number(fairy.level) || 1) >= 10 && Boolean(nextEquipmentRarity(fairy.rarity));
}

function evolveEquippedFairy() {
  const fairy = equippedFairy();
  if (!fairy) return false;

  if (!fairyEvolutionUnlocked()) {
    pushLog("通过第200关后解锁精灵进化。");
    return false;
  }

  if ((Number(fairy.level) || 1) < 10) {
    pushLog("精灵达到 Lv.10 后才能进化。");
    return false;
  }

  const next = nextEquipmentRarity(fairy.rarity);
  if (!next) {
    pushLog("该精灵已经达到最高稀有度。");
    return false;
  }

  const cost = fairyEvolutionCost(fairy);
  if ((Number(state.hero.diamonds) || 0) < cost) {
    pushLog("钻石不足，无法进化精灵。");
    return false;
  }

  state.hero.diamonds -= cost;
  fairy.rarity = next;
  fairy.quality = Math.min(150, (Number(fairy.quality) || 100) + 5);
  fairy.attack = Math.ceil((Number(fairy.attack) || 0) * 1.22 + 2);
  fairy.defense = Math.ceil((Number(fairy.defense) || 0) * 1.18 + 1);
  fairy.maxHP = Math.ceil((Number(fairy.maxHP) || 0) * 1.20 + 8);
  fairy.critRate = (Number(fairy.critRate) || 0) * 1.12 + 0.004;
  fairy.passive = fairyPassiveByRarity(fairy.rarity);
  fairy.initialScore = fairyBaseScore(fairy);

  pushLog(`${fairy.name} 进化为${rarityName(fairy.rarity)}，被动变为「${fairy.passive.name}」。`);
  saveState();
  render();
  return true;
}

function totalAttack() {
  const fashion = typeof fashionStatBonus === "function" ? fashionStatBonus() : {};
  const base = state.hero.attack
    + equippedItems().reduce((sum, item) => sum + itemAttack(item), 0)
    + equippedFairyBonus().attack
    + (Number(fashion.attackFlat) || 0);

  return Math.max(1, Math.floor(base * (
    1
    + (typeof equipmentAttackPercentBonus === "function" ? equipmentAttackPercentBonus() : 0)
    + (typeof fashionAttackPercentBonus === "function" ? fashionAttackPercentBonus() : 0)
    + (typeof petAttackPercentBonus === "function" ? petAttackPercentBonus() : 0)
    + eternalResonanceAttackBonus()
    + (typeof codexAttackBonus === "function" ? codexAttackBonus() : 0)
    + (typeof rebirthBonus === "function" ? rebirthBonus("attackSoul", 0.05) : 0)
  )));
}











function totalDefense() {
  const fashion = fashionStatBonus();
  return state.hero.defense
    + equippedItems().reduce((sum, item) => sum + itemDefense(item), 0)
    + equippedFairyBonus().defense
    + (Number(fashion.defenseFlat) || 0);
}



function totalMaxHP() {
  const fashion = typeof fashionStatBonus === "function" ? fashionStatBonus() : {};
  const base = state.hero.maxHP
    + equippedItems().reduce((sum, item) => sum + itemMaxHP(item), 0)
    + equippedFairyBonus().maxHP
    + (Number(fashion.maxHPFlat) || 0);

  return Math.max(1, Math.floor(base * (
    1
    + (typeof equipmentHpPercentBonus === "function" ? equipmentHpPercentBonus() : 0)
    + (typeof fashionHpPercentBonus === "function" ? fashionHpPercentBonus() : 0)
    + (typeof petHpPercentBonus === "function" ? petHpPercentBonus() : 0)
    + eternalResonanceHpBonus()
    + (typeof rebirthBonus === "function" ? rebirthBonus("guardianSoul", 0.05) : 0)
  )));
}











function totalCritRate() {
  return Math.min(
    CRIT_RATE_MAX + 0.06,
    state.hero.critRate
      + equippedItems().reduce((sum, item) => sum + itemCritRate(item), 0)
      + equippedFairyBonus().critRate
      + fairyCritRateBonus()
      + fashionCritRateBonus()
  );
}





function totalCritMultiplier() {
  const base = Number(state.hero.critMultiplier) || CRIT_MULTIPLIER_MIN;
  return Math.min(CRIT_MULTIPLIER_MAX + 1.25, base + equipmentCritDamageBonus() + fashionCritDamageBonus());
}





function isCritRateMaxed() {
  return totalCritRate() >= CRIT_RATE_MAX - 1e-9;
}

function totalDodgeRate() {
  return Math.min(DODGE_RATE_MAX + 0.08, Math.max(0, Number(state.hero.dodgeRate) || 0) + fashionDodgeBonus());
}



function totalLifeStealRate() {
  return Math.min(
    LIFESTEAL_RATE_MAX + 0.08,
    Math.max(0, Number(state.hero.lifeStealRate) || 0) + equipmentLifeStealBonus() + fashionLifeStealBonus()
  );
}





function totalGoldBonus() {
  return Math.min(
    GOLD_BONUS_MAX + 1.40,
    Math.max(0, Number(state.hero.goldBonus) || 0)
      + (typeof equipmentGoldBonus === "function" ? equipmentGoldBonus() : 0)
      + (typeof fashionGoldBonus === "function" ? fashionGoldBonus() : 0)
      + (typeof petGoldBonus === "function" ? petGoldBonus() : 0)
      + eternalResonanceGoldBonus()
  );
}










function heroPower() {
  return totalAttack() * 5
    + totalDefense() * 3
    + Math.floor(totalMaxHP() / 2)
    + Math.floor(totalCritRate() * 120)
    + Math.floor((totalCritMultiplier() - 1) * 45)
    + Math.floor(totalDodgeRate() * 160)
    + Math.floor(totalLifeStealRate() * 180)
    + Math.floor(totalGoldBonus() * 80);
}

function equippedItems() {
  return ["weapon", "armor", "accessory"]
    .map((slot) => state.inventory.find((item) => item.id === state.equippedIDs[slot]))
    .filter(Boolean);
}


function attackCost() {
  return 90 + state.hero.attack * 4 + state.hero.level * 12;
}


function healthCost() {
  return 100 + Math.floor(state.hero.maxHP * 0.65) + state.hero.level * 10;
}


function critCost() {
  return 850 + Math.floor(state.hero.critRate * 12000) + state.hero.level * 45;
}


function critMultiplierCost() {
  const multiplier = totalCritMultiplier();
  return 2400 + Math.floor((multiplier - CRIT_MULTIPLIER_MIN) * 5200) + state.hero.level * 70;
}


function dodgeCost() {
  return 950 + Math.floor(totalDodgeRate() * 16000) + state.hero.level * 58;
}


function lifeStealCost() {
  return 1150 + Math.floor(totalLifeStealRate() * 26000) + state.hero.level * 64;
}


function goldBonusCost() {
  return 1500 + Math.floor(totalGoldBonus() * 11000) + state.hero.level * 72;
}


function fairyCost() {
  const fairy = equippedFairy();
  if (!fairy) return 2;
  return 2 + Math.ceil((fairy.level || 1) * 1.4) + (rarityRank(fairy.rarity) - 1) * 2;
}

function regenerate(delta) {
  if (state.hero.hp >= totalMaxHP()) return;
  state.hero.hp = Math.min(totalMaxHP(), state.hero.hp + Math.max(1, Math.floor(delta * 5)));
}


function settleOfflineRewards() {
  const now = Date.now();
  const elapsed = Math.floor((now - state.lastSavedAt) / 1000);
  if (elapsed < 60) return;

  const capped = Math.min(elapsed, 8 * 3600);
  const minutes = Math.max(1, Math.floor(capped / 60));
  const goldPerMinute = Math.max(4, Math.floor(state.stage * 1.2) + Math.floor(totalAttack() / 10) + fairyProgressLevel());
  const gold = minutes * goldPerMinute;
  const shards = state.stage >= 10 ? Math.floor(capped / 2700) : 0;
  state.hero.gold += gold;
  state.hero.spiritShards += shards;

  els.offlineText.textContent = `离线 ${durationText(capped)}，获得 ${gold} 金币${shards > 0 ? `，${shards} 个精灵碎片` : ""}`;
  els.offlineBanner.classList.remove("hidden");
  pushLog(`离线 ${durationText(capped)}，获得离线收益。`);
  saveState();
}

// DEV_PANEL_BEGIN
function ensureDevPanelUI() {
  document.getElementById("devPanelButton")?.remove();

  let modal = document.getElementById("devPanelModal");

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "devPanelModal";
    modal.className = "dev-panel-modal hidden";
    document.body.appendChild(modal);
  }
}

function openDevPanel() {
  ensureDevPanelUI();

  const modal = document.getElementById("devPanelModal");
  modal.innerHTML = renderDevPanelHTML();
  modal.classList.remove("hidden");

  bindDevPanelActions(modal);
}

function closeDevPanel() {
  document.getElementById("devPanelModal")?.classList.add("hidden");
}

function devSaveText() {
  try {
    return JSON.stringify(state, null, 2);
  } catch {
    return "{}";
  }
}

function renderDevPanelHTML() {
  return `
    <div class="dev-panel-backdrop" data-dev-action="close"></div>

    <div class="dev-panel-card">
      <div class="dev-panel-head">
        <strong>开发测试面板</strong>
        <button type="button" data-dev-action="close">×</button>
      </div>

      <div class="dev-grid">
        <button data-dev-action="addGold">金币 +100000</button>
        <button data-dev-action="addDiamonds">钻石 +5000</button>
        <button data-dev-action="addShards">精灵碎片 +3000</button>
        <button data-dev-action="addForge">永恒锻造石 +3</button>
        <button data-dev-action="grantPremium">领取全部充值奖励</button>
        <button data-dev-action="grantPet">给予九尾狐宠物</button>
        <button data-dev-action="grantFashion">给予全部时装</button>
        <button data-dev-action="grantBoxes">宝箱补充</button>
        <button data-dev-action="jumpStage">跳到指定关卡</button>
        <button data-dev-action="heal">角色满血</button>
        <button data-dev-action="softReset">软重置保留充值</button>
        <button data-dev-action="clearSave">清空本地存档</button>
      </div>

      <label class="dev-save-label">当前存档 JSON</label>
      <textarea id="devSaveText" spellcheck="false">${escapeHTML(devSaveText())}</textarea>

      <div class="dev-row">
        <button data-dev-action="refreshExport">刷新导出</button>
        <button data-dev-action="copyExport">复制导出</button>
        <button data-dev-action="importSave">从文本框导入</button>
      </div>
    </div>
  `;
}

function bindDevPanelActions(root) {
  root.querySelectorAll("[data-dev-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const action = button.dataset.devAction;

      if (action === "close") return closeDevPanel();
      if (action === "addGold") state.hero.gold += 100000;
      if (action === "addDiamonds") state.hero.diamonds = (Number(state.hero.diamonds) || 0) + 5000;
      if (action === "addShards") state.hero.spiritShards = (Number(state.hero.spiritShards) || 0) + 3000;
      if (action === "addForge") addEternalForgeStones(3);
      if (action === "grantPet") {
        grantPremiumNineTailFairy();
        grantPremiumNinetailsPet();
      }
      if (action === "grantFashion") {
        FASHION_ITEMS.forEach((item) => grantFashion(item.id));
      }
      if (action === "grantBoxes") {
        grantBoxesAndText({ equipment_legendary: 3, equipment_epic: 5, fairy_stone: 5 }, 1);
      }
      if (action === "grantPremium") {
        PREMIUM_PACKS.forEach((pack) => {
          if (!premiumPackClaimed(pack.id)) grantPremiumPackReward(pack.id);
        });
      }
      if (action === "jumpStage") {
        const input = window.prompt("跳到第几关？", String(state.stage || 1));
        const value = Math.max(1, Math.min(MAX_STAGE, Math.floor(Number(input) || 1)));
        state.stage = value;
        enterWalking(`开发测试：跳到第 ${value} 关。`, false);
      }
      if (action === "heal") {
        state.hero.hp = totalMaxHP();
      }
      if (action === "softReset") {
        if (!window.confirm("软重置会重置普通进度，但保留充值、时装、宠物和轮回。继续？")) return;

        const keepPremium = capturePremiumStateForRebirth();
        const keepRebirth = premiumClone(state.rebirth || starterRebirth());

        state = defaultState();
        state.rebirth = keepRebirth;

        restorePremiumStateAfterRebirth(keepPremium);
        repairState();
        enterWalking("开发测试：已软重置。", false);
      }
      if (action === "clearSave") {
        if (!window.confirm("确定清空本地存档？这个操作不可恢复。")) return;

        window.localStorage?.removeItem("IdleQuest.WebSave.v1");
        state = defaultState();
        repairState();
        enterWalking("开发测试：已清空存档。", false);
      }
      if (action === "refreshExport") {
        document.getElementById("devSaveText").value = devSaveText();
        return;
      }
      if (action === "copyExport") {
        const text = document.getElementById("devSaveText")?.value || devSaveText();

        try {
          await navigator.clipboard.writeText(text);
          pushLog("开发测试：存档已复制。");
        } catch {
          pushLog("开发测试：复制失败。");
        }
      }
      if (action === "importSave") {
        const text = document.getElementById("devSaveText")?.value || "";

        try {
          const imported = JSON.parse(text);
          state = { ...defaultState(), ...imported };
          repairState();
          saveState();
          pushLog("开发测试：存档导入成功。");
        } catch {
          window.alert("导入失败：JSON 格式错误。");
          return;
        }
      }

      saveState();
      render();
      openDevPanel();
    });
  });
}
// DEV_PANEL_END

function render() {
  if (typeof ensureDevPanelUI === "function") ensureDevPanelUI();
  renderBattle();
  renderPanel();
  updateTabs();
}


function skillCooldownMax(id) {
  const level = skillState(id).level;

  if (id === "foxfire") {
    return applySkillCooldownReduction(Math.max(1.9, 3.8 - (level - 1) * 0.16), "foxfire");
  }

  if (id === "barrier") {
    return applySkillCooldownReduction(Math.max(3.2, 5.6 - (level - 1) * 0.22), "barrier");
  }

  return applySkillCooldownReduction(Math.max(3.4, 6.0 - (level - 1) * 0.24), "kagura");
}



function skillStatusInfo(id) {
  const skill = skillState(id);
  const name = SKILL_STATUS_LABELS[id] || id;

  if (!skill.unlocked) {
    return {
      name,
      state: "locked",
      text: "未解锁",
      detail: `Lv.${skill.level}/${skillLevelCap(id)}`,
      progress: 0
    };
  }

  if (id === "barrier" && (Number(skillEffects.barrier) || 0) > 0) {
    return {
      name,
      state: "active",
      text: `发动中 ${Number(skillEffects.barrier).toFixed(1)}s`,
      detail: `Lv.${skill.level}/${skillLevelCap(id)}`,
      progress: 1
    };
  }

  if (id === "kagura" && (Number(skillEffects.kagura) || 0) > 0) {
    return {
      name,
      state: "active",
      text: `发动中 ${Number(skillEffects.kagura).toFixed(1)}s`,
      detail: `Lv.${skill.level}/${skillLevelCap(id)}`,
      progress: 1
    };
  }

  const cd = Math.max(0, Number(skillCooldowns[id]) || 0);

  if (cd <= 0.05) {
    return {
      name,
      state: "ready",
      text: "准备",
      detail: `Lv.${skill.level}/${skillLevelCap(id)}`,
      progress: 1
    };
  }

  const maxCd = Math.max(0.1, skillCooldownMax(id));
  const progress = Math.max(0, Math.min(1, 1 - cd / maxCd));

  return {
    name,
    state: "cooldown",
    text: `CD ${cd.toFixed(1)}s`,
    detail: `Lv.${skill.level}/${skillLevelCap(id)}`,
    progress
  };
}

function renderSkillStatusUI() {
  if (!els.skillStatusBar) return;

  syncSkillUnlocks();

  els.skillStatusBar.innerHTML = SKILL_IDS.map((id) => {
    const info = skillStatusInfo(id);
    const icon = asset(`skill_${id}_0`);

    return `
      <div class="skill-status-chip ${info.state}" style="--skill-progress:${info.progress}">
        <img src="${icon}" alt="" onerror="this.style.display='none'">
        <div class="skill-status-text">
          <strong>${escapeHTML(info.name)}</strong>
          <span>${escapeHTML(info.text)}</span>
        </div>
        <em>${escapeHTML(info.detail)}</em>
        <i></i>
      </div>
    `;
  }).join("");
}

function animationFrameIndex(speedDivisor, frameCount) {
  const raw = Math.floor(anim / Math.max(1, speedDivisor));
  return ((raw % frameCount) + frameCount) % frameCount;
}

function renderActivityHUD() {
  if (!els.activityHud) return;
  ensureActivityState();

  const daily = dailyDropEvent();
  const active = state.activity.activeRun;
  const activeLabel = activityRunLabel(active);
  const multipliers = currentActivityMultipliers();

  els.activityButton?.classList.toggle("armed", limitedActivityClaimableCount() > 0);

  els.activityHud.innerHTML = `
    <span class="activity-hud-chip daily">${escapeHTML(daily.name)}</span>
    ${activeLabel ? `<span class="activity-hud-chip active">${escapeHTML(activeLabel)}</span>` : ""}
    <span class="activity-hud-chip rate">金 x${multipliers.gold.toFixed(1)}｜掉 +${Math.round(multipliers.dropBonus * 100)}%</span>
  `;
}

function renderActivityNotice() {
  if (!els.activityNotice) return;

  els.activityNotice.classList.toggle("hidden", activityNoticeTimer <= 0 || !activityNoticeText);
  els.activityNotice.classList.toggle("danger", activityNoticeType === "danger");
  els.activityNotice.classList.toggle("event", activityNoticeType === "event");
  els.activityNotice.textContent = activityNoticeText;
}


function activeFashionSpritePrefix(motion) {
  if (typeof ensureFashionState === "function") {
    ensureFashionState();
  }

  const sprites = {
    fashion_red_miko: { walk: "fashion_jk" },
    fashion_moon_kitsune: { walk: "fashion_moon", attack: "fashion_moon" }
  }[state.equippedFashionID];

  return sprites?.[motion] || "";
}

function heroSpriteFrameName(motion, frameIndex) {
  const fashionPrefix = activeFashionSpritePrefix(motion);

  if (fashionPrefix) {
    return `${fashionPrefix}_${motion}_${frameIndex}`;
  }

  return motion === "attack"
    ? `hero_attack_${frameIndex}`
    : `hero_walk_${frameIndex}`;
}


function renderBattle() {
  applyCombatFeedbackClasses();
  applyCurrentAreaScene();
  els.battlefield?.style.setProperty("--bg-x", `${bgScrollX}px`);
  els.battlefield?.style.setProperty("--mid-x", `${midScrollX}px`);
  els.ground?.style.setProperty("--ground-x", `${groundScrollX}px`);

  const isBoss = state.stage % 10 === 0;
  const specialStage = specialStageConfig(state.stage);
  els.stageLabel.textContent = isBoss
    ? `第 ${state.stage} 关 BOSS`
    : specialStage
      ? `第 ${state.stage} 关 ${specialStage.label}`
      : `第 ${state.stage} 关`;
  els.statusText.textContent = statusText();
  els.manualAdvance.textContent = state.lastFailedStage ? `挑战 ${state.lastFailedStage}` : "下一关";
  els.manualAdvance.classList.toggle("hidden", !state.canManualAdvance);
  els.goldText.textContent = state.hero.gold;
  if (els.diamondText) els.diamondText.textContent = state.hero.diamonds || 0;

  const isBattleVisual = state.phase === "fighting" || state.phase === "victory";

  const heroFrameIndex = animationFrameIndex(2, 4);
  const heroMotion = isBattleVisual ? "attack" : "walk";
  const heroFrame = heroSpriteFrameName(heroMotion, heroFrameIndex);

  els.heroSprite.src = asset(heroFrame);
  els.heroSprite.dataset.motion = heroMotion;
  els.heroSprite.dataset.frame = String(heroFrameIndex);
  els.heroSprite.classList.toggle("attack", state.phase === "fighting");
  const heroLeft = state.phase === "walking"
    ? 18 + Math.min(1, state.walkProgress) * 16
    : 32;
  els.heroSprite.style.setProperty("--hero-left", `${heroLeft}%`);
  els.battlefield?.style.setProperty("--hero-left", `${heroLeft}%`);

  if (typeof ensurePremiumNinetailsBattlePet === "function") {
    ensurePremiumNinetailsBattlePet(heroLeft);
  }

  const showMonster = state.phase === "fighting" || state.phase === "victory" || state.phase === "defeated";
  els.monsterSprite.classList.toggle("hidden", !showMonster);
  if (showMonster) {
    const monster = state.monster || makeMonster(state.stage);
    const monsterArea = areaSceneForStage(monster.stage || state.stage);
    const bossIdlePrefix = monsterArea.bossSpritePrefix || "boss_idle";
    const bossAttackPrefix = monsterArea.bossAttackSpritePrefix || "boss_attack";
    const monsterIdlePrefix = monsterArea.monsterSpritePrefix || "monster_idle";
    const monsterHitPrefix = monsterArea.monsterHitSpritePrefix || "monster_hit";
    const prefix = monster.isBoss
      ? (state.phase === "fighting" && anim % 12 >= 6 ? bossAttackPrefix : bossIdlePrefix)
      : (state.phase === "fighting" && anim % 8 < 2 ? monsterHitPrefix : monsterIdlePrefix);
    els.monsterSprite.src = asset(`${prefix}_${animationFrameIndex(4, 2)}`);
    els.monsterSprite.classList.toggle("boss", monster.isBoss);
  }

  const hitMonster = state.monster || makeMonster(state.stage);
  els.hitSprite.src = asset(`hit_effect_${animationFrameIndex(2, 4)}`);
  els.hitSprite.classList.toggle("boss", hitMonster.isBoss);
  els.hitSprite.classList.toggle("hidden", !(state.phase === "fighting" && anim % 8 < 4));
  els.failOverlay.classList.toggle("hidden", state.phase !== "defeated");
  displaySkillEffect();
  renderSkillStatusUI();
  renderActivityHUD();
  renderActivityNotice();
  renderBossStatusUI();
  renderFloatingTexts();

  els.heroName.textContent = `${state.hero.name} Lv.${state.hero.level}`;
  els.heroHp.textContent = `${state.hero.hp}/${totalMaxHP()}`;
  els.heroHpFill.style.width = `${percent(state.hero.hp, totalMaxHP())}%`;

  if (state.phase === "walking") {
    els.monsterName.textContent = "寻找敌人";
    els.monsterHp.textContent = "--";
    els.monsterHpFill.style.width = "0%";
  } else {
    els.monsterName.textContent = state.monster.specialStage
      ? `${state.monster.name}【${state.monster.specialStage.label}】`
      : state.monster.isBoss && bossMechanicName(state.monster)
      ? `${state.monster.name}【${bossMechanicName(state.monster)}】`
      : state.monster.name;
    els.monsterHp.textContent = `${state.monster.hp}/${state.monster.maxHP}`;
    els.monsterHpFill.style.width = `${percent(state.monster.hp, state.monster.maxHP)}%`;
  }

  els.eventLog.innerHTML = state.eventLog.map((entry) => `<li>${escapeHTML(entry)}</li>`).join("");
}

function renderPanel() {
  if (state.selectedTab === "character") renderCharacter();
  if (state.selectedTab === "attributes") renderAttributes();
  if (state.selectedTab === "equipment") renderEquipment();
  if (state.selectedTab === "fairy") renderFairy();
  if (state.selectedTab === "map") renderMap();
  if (state.selectedTab === "activity") renderActivity();
  if (state.selectedTab === "boxes") renderBoxes();
  if (state.selectedTab === "lottery") renderLottery();
}

function startActivityRun(kind, id) {
  ensureActivityState();

  if (state.activity.activeRun) {
    pushLog("已有活动战斗待进行。");
    showActivityNotice("已有活动战斗", "event");
    return;
  }

  const config = kind === "bounty"
    ? BOUNTY_BOSS
    : ACTIVITY_RIFTS.find((rift) => rift.id === id);

  if (!config) return;

  if (!activityUnlocked(config.unlockStage)) {
    pushLog(`${config.name} 需要通关第 ${config.unlockStage} 关后开放。`);
    showActivityNotice("活动未解锁", "danger");
    return;
  }

  const targetStage = state.phase === "walking"
    ? Math.max(1, Number(state.stage) || 1)
    : Math.min(MAX_STAGE, Math.max(1, Number(state.stage) || 1) + 1);

  state.activity.activeRun = {
    kind,
    id: kind === "bounty" ? BOUNTY_BOSS.id : id,
    stage: targetStage
  };
  if (state.phase === "walking") state.walkProgress = 0;

  pushLog(kind === "bounty" ? `悬赏令已点燃，第 ${targetStage} 关召出悬赏 BOSS。` : `${config.entryText} 目标第 ${targetStage} 关。`);
  showActivityNotice(kind === "bounty" ? "悬赏 BOSS 已准备" : config.name, kind === "bounty" ? "danger" : "event");
  saveState();
  render();
}

function cancelActivityRun() {
  ensureActivityState();
  if (!state.activity.activeRun) return;
  const label = activityRunLabel();
  state.activity.activeRun = null;
  pushLog(`${label || "活动战斗"} 已取消。`);
  showActivityNotice("活动已取消", "normal");
  saveState();
  render();
}

function activityMultiplierLine(config) {
  const m = config?.multipliers || {};
  const parts = [];
  if (Number(m.gold) && Number(m.gold) !== 1) parts.push(`金币 x${Number(m.gold).toFixed(1)}`);
  if (Number(m.shard) && Number(m.shard) !== 1) parts.push(`碎片 x${Number(m.shard).toFixed(1)}`);
  if (Number(m.dropBonus)) parts.push(`掉率 +${Math.round(Number(m.dropBonus) * 100)}%`);
  if (Number(m.legendaryBonus)) parts.push(`传说 +${Math.round(Number(m.legendaryBonus) * 1000) / 10}%`);
  return parts.join("｜") || "基础收益";
}

function renderActivity() {
  ensureActivityState();

  const daily = dailyDropEvent();
  const activeLabel = activityRunLabel();
  const active = state.activity.activeRun;

  const riftRows = ACTIVITY_RIFTS.map((rift) => {
    const unlocked = activityUnlocked(rift.unlockStage);
    const cleared = Number(state.activity.completedToday?.[rift.id]) || 0;
    const disabled = !unlocked || Boolean(active);

    return `
      <div class="activity-card rift-card">
        <div class="activity-card-icon"><img src="${asset(rift.icon)}" alt=""></div>
        <div class="activity-card-main">
          <div class="activity-card-head">
            <strong>${escapeHTML(rift.name)}</strong>
            <span>${unlocked ? `今日 ${cleared} 次` : `第 ${rift.unlockStage} 关开放`}</span>
          </div>
          <p>${escapeHTML(rift.description)}</p>
          <em>${escapeHTML(activityMultiplierLine(rift))}</em>
        </div>
        <button type="button" data-start-rift="${rift.id}" ${disabled ? "disabled" : ""}>
          ${unlocked ? "开启" : "未解锁"}
        </button>
      </div>
    `;
  }).join("");

  const bountyUnlocked = activityUnlocked(BOUNTY_BOSS.unlockStage);
  const bountyCleared = Number(state.activity.completedToday?.bounty) || 0;
  const bountyDisabled = !bountyUnlocked || Boolean(active);

  els.panelContent.innerHTML = `
    <div class="panel-page activity-page">
      <div class="panel-title">
        <h2>活动中心</h2>
        <span>${activeLabel ? `待战：${escapeHTML(activeLabel)}` : "今日加成开放中"}</span>
      </div>

      <div class="activity-daily-banner">
        <img class="activity-daily-icon" src="${asset("daily_chest_icon")}" alt="">
        <div>
          <strong>${escapeHTML(daily.name)}</strong>
          <span>${escapeHTML(daily.text)}｜${escapeHTML(activityMultiplierLine(daily))}</span>
        </div>
        <em>每日刷新</em>
      </div>

      ${activeLabel ? `
        <div class="activity-active-run">
          <strong>${escapeHTML(activeLabel)}</strong>
          <span>下一场战斗会套用活动规则和奖励。</span>
          <button type="button" data-cancel-activity>取消</button>
        </div>
      ` : ""}

      <div class="activity-section-title">秘境挑战</div>
      <div class="activity-list">${riftRows}</div>

      <div class="activity-section-title">悬赏 BOSS</div>
      <div class="activity-card bounty-card">
        <div class="activity-card-icon boss-icon"><img src="${asset(BOUNTY_BOSS.icon)}" alt=""></div>
        <div class="activity-card-main">
          <div class="activity-card-head">
            <strong>${escapeHTML(BOUNTY_BOSS.name)}</strong>
            <span>${bountyUnlocked ? `今日 ${bountyCleared} 次` : `第 ${BOUNTY_BOSS.unlockStage} 关开放`}</span>
          </div>
          <p>${escapeHTML(BOUNTY_BOSS.description)}</p>
          <em>${escapeHTML(activityMultiplierLine(BOUNTY_BOSS))}｜奖励 ${BOUNTY_BOSS.reward.diamonds} 钻石</em>
        </div>
        <button type="button" data-start-bounty ${bountyDisabled ? "disabled" : ""}>
          ${bountyUnlocked ? "挑战" : "未解锁"}
        </button>
      </div>

      <div class="hint-line">活动会复用当前关卡强度，不消耗主线进度；通关后正常进入下一关。</div>
    </div>
  `;

  els.panelContent.querySelectorAll("[data-start-rift]").forEach((button) => {
    button.addEventListener("click", () => startActivityRun("rift", button.dataset.startRift));
  });

  els.panelContent.querySelector("[data-start-bounty]")?.addEventListener("click", () => {
    startActivityRun("bounty", BOUNTY_BOSS.id);
  });

  els.panelContent.querySelector("[data-cancel-activity]")?.addEventListener("click", cancelActivityRun);
}

function mapTraitBadges(area) {
  const traits = area?.traits || {};
  const badges = [];
  if (traits.goldMultiplier && traits.goldMultiplier !== 1) badges.push(`金币 x${Number(traits.goldMultiplier).toFixed(2)}`);
  if (traits.shardMultiplier && traits.shardMultiplier !== 1) badges.push(`碎片 x${Number(traits.shardMultiplier).toFixed(2)}`);
  if (traits.dropBonus) badges.push(`掉落 +${Math.round(Number(traits.dropBonus) * 100)}%`);
  if (traits.legendaryBonus) badges.push(`传说 +${Math.round(Number(traits.legendaryBonus) * 1000) / 10}%`);
  if (traits.monsterHpMultiplier && traits.monsterHpMultiplier !== 1) badges.push(`怪物生命 x${Number(traits.monsterHpMultiplier).toFixed(2)}`);
  return badges;
}

function renderMapAreaCard(area) {
  const current = area.id === currentAreaScene().id;
  const progress = areaProgress(area);
  const reward = areaReward(area);
  const ready = areaRewardReady(area);
  const claimed = areaRewardClaimed(area);
  const unlocked = progress.cleared >= area.startStage - 1 || current;
  const next = nextAreaScene(area);
  const range = `${area.startStage}-${areaEndStage(area)}`;
  const badges = mapTraitBadges(area);

  return `
    <div class="map-area-card ${current ? "current" : ""} ${unlocked ? "" : "locked"}">
      <div class="map-area-head">
        <strong>${escapeHTML(area.name)}</strong>
        <span>${escapeHTML(range)}</span>
      </div>
      <div class="map-progress-line">
        <i style="width:${Math.round(progress.rate * 100)}%"></i>
      </div>
      <div class="map-area-meta">
        <span>${escapeHTML(area.traitTitle || "区域")}</span>
        <span>${claimed ? "首通已领" : ready ? "首通已完成" : next ? `通向 ${escapeHTML(next.name)}` : "最终区域"}</span>
      </div>
      <p>${escapeHTML(area.traitText || "")}</p>
      <div class="map-badge-row">
        ${badges.map((badge) => `<span>${escapeHTML(badge)}</span>`).join("")}
      </div>
      <div class="map-reward-line">
        <em>首通奖励</em>
        <b>${escapeHTML(rewardSummary(reward))}</b>
      </div>
    </div>
  `;
}

function renderMap() {
  const area = currentAreaScene();
  const progress = areaProgress(area);
  const nextArea = nextAreaScene(area);
  const special = specialStageConfig(state.stage);
  const upcomingSpecial = special ? { stage: state.stage, config: special } : nextSpecialStage(state.stage);

  els.panelContent.innerHTML = `
    <div class="panel-page map-page">
      <div class="panel-title">
        <h2>地图</h2>
        <span>${escapeHTML(area.name)} ${progress.start}-${progress.end}</span>
      </div>

      <div class="map-current-card">
        <div class="map-current-title">
          <strong>${escapeHTML(area.name)}</strong>
          <span>${Math.round(progress.rate * 100)}%</span>
        </div>
        <div class="map-progress-line large">
          <i style="width:${Math.round(progress.rate * 100)}%"></i>
        </div>
        <div class="map-current-grid">
          <span>当前关卡 <b>${state.stage}</b></span>
          <span>区域目标 <b>${progress.end}</b></span>
          <span>下一章节 <b>${nextArea ? nextArea.name : "最终层"}</b></span>
          <span>特殊关 <b>${upcomingSpecial ? `${upcomingSpecial.stage} ${upcomingSpecial.config.label}` : "无"}</b></span>
        </div>
        <p>${escapeHTML(area.traitText || "")}</p>
      </div>

      <div class="special-stage-panel">
        <div class="panel-title mini-title">
          <h2>特殊关卡</h2>
          <span>推进中自动出现</span>
        </div>
        <div class="special-stage-grid">
          ${[
            { label: "宝箱关", text: "低压战斗，额外金币和宝箱。" },
            { label: "追击关", text: "限时更短，击败盗宝狐拿钻石。" },
            { label: "精英关", text: "更强敌人，提高装备掉落。" }
          ].map((entry) => `
            <div>
              <strong>${entry.label}</strong>
              <span>${entry.text}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="map-area-list">
        ${AREA_SCENES.map(renderMapAreaCard).join("")}
      </div>
    </div>
  `;
}

function renderCharacter() {
  ensureAdvancedSystems();

  els.panelContent.innerHTML = `
    <div class="panel-page character-page">
      <div class="panel-title">
        <h2>角色</h2>
        <span>战力 ${heroPower()}</span>
      </div>

      <div class="character-status-line">
        <span>Lv.${state.hero.level}</span>
        <span>生命 ${state.hero.hp}/${totalMaxHP()}</span>
        <span>攻击 ${totalAttack()}</span>
        <span>防御 ${totalDefense()}</span>
        <span>暴击 ${Math.round(totalCritRate() * 100)}%</span>
        <span>暴击倍率 ${Math.round(totalCritMultiplier() * 100)}%</span>
        <span>闪避 ${Math.round(totalDodgeRate() * 100)}%</span>
        <span>吸血 ${Math.round(totalLifeStealRate() * 100)}%</span>
        <span>金币加成 +${Math.round(totalGoldBonus() * 100)}%</span>
        <span>金币 ${state.hero.gold}</span>
        <span>钻石 ${state.hero.diamonds || 0}</span>
        <span>碎片 ${state.hero.spiritShards}</span>
      </div>

      ${renderCodexPanel()}
      ${renderRebirthPanel()}
      ${renderStrategyPanel()}
    </div>
  `;

  bindAction("doRebirth", doRebirth);

  els.panelContent.querySelectorAll("[data-upgrade-soul]").forEach((button) => {
    button.addEventListener("click", () => upgradeRebirthSoul(button.dataset.upgradeSoul));
  });

  els.panelContent.querySelectorAll("[data-toggle-strategy]").forEach((button) => {
    button.addEventListener("click", () => toggleStrategy(button.dataset.toggleStrategy));
  });

  els.panelContent.querySelectorAll("[data-claim-codex]").forEach((button) => {
    button.addEventListener("click", () => claimCodexReward(button.dataset.claimCodex));
  });
}




function renderAttributes() {
  const critRateFull = state.hero.critRate >= CRIT_RATE_MAX - 1e-9;
  const critMultiplierLocked = !isCritRateMaxed();
  const critMultiplierFull = totalCritMultiplier() >= CRIT_MULTIPLIER_MAX - 1e-9;

  const critRateLabel = critRateFull ? "已满级" : `${critCost()} 金币`;
  const critMultiplierLabel = critMultiplierLocked
    ? "需暴击50%"
    : critMultiplierFull
      ? "已满级"
      : `${critMultiplierCost()} 金币`;

  const dodgeFull = totalDodgeRate() >= DODGE_RATE_MAX - 1e-9;
  const lifeStealFull = totalLifeStealRate() >= LIFESTEAL_RATE_MAX - 1e-9;
  const goldBonusFull = totalGoldBonus() >= GOLD_BONUS_MAX - 1e-9;

  const dodgeLabel = dodgeFull ? "已满级" : `${dodgeCost()} 金币`;
  const lifeStealLabel = lifeStealFull ? "已满级" : `${lifeStealCost()} 金币`;
  const goldBonusLabel = goldBonusFull ? "已满级" : `${goldBonusCost()} 金币`;

  els.panelContent.innerHTML = `
    <div class="panel-page">
      <div class="panel-title"><h2>属性</h2><span>金币 ${state.hero.gold}</span></div>

      <div class="upgrade-list">
        <div class="upgrade-card">
          <button class="action upgrade-main" data-hold-upgrade="attack">攻击 +4<br>${attackCost()} 金币</button>
          <button class="mini-action" data-max-upgrade="attack">金币用完</button>
        </div>

        <div class="upgrade-card">
          <button class="action upgrade-main" data-hold-upgrade="health">生命 +25<br>${healthCost()} 金币</button>
          <button class="mini-action" data-max-upgrade="health">金币用完</button>
        </div>

        <div class="upgrade-card">
          <button class="action upgrade-main" data-hold-upgrade="dodge" ${dodgeFull ? "disabled" : ""}>
            ${dodgeFull ? "闪避" : `闪避 +${Math.round(DODGE_RATE_STEP * 100)}%`}<br>
            ${dodgeLabel}
          </button>
          <button class="mini-action" data-max-upgrade="dodge" ${dodgeFull ? "disabled" : ""}>
            ${dodgeFull ? "已满级" : "金币用完"}
          </button>
        </div>

        <div class="upgrade-card">
          <button class="action upgrade-main" data-hold-upgrade="lifeSteal" ${lifeStealFull ? "disabled" : ""}>
            ${lifeStealFull ? "吸血" : `吸血 +${Math.round(LIFESTEAL_RATE_STEP * 100)}%`}<br>
            ${lifeStealLabel}
          </button>
          <button class="mini-action" data-max-upgrade="lifeSteal" ${lifeStealFull ? "disabled" : ""}>
            ${lifeStealFull ? "已满级" : "金币用完"}
          </button>
        </div>

        <div class="upgrade-card">
          <button class="action upgrade-main" data-hold-upgrade="goldBonus" ${goldBonusFull ? "disabled" : ""}>
            ${goldBonusFull ? "金币加成" : `金币加成 +${Math.round(GOLD_BONUS_STEP * 100)}%`}<br>
            ${goldBonusLabel}
          </button>
          <button class="mini-action" data-max-upgrade="goldBonus" ${goldBonusFull ? "disabled" : ""}>
            ${goldBonusFull ? "已满级" : "金币用完"}
          </button>
        </div>

        <div class="upgrade-card">
          <button class="action upgrade-main" data-hold-upgrade="crit" ${critRateFull ? "disabled" : ""}>
            ${critRateFull ? "暴击几率" : `暴击几率 +${Math.round(CRIT_RATE_STEP * 100)}%`}<br>
            ${critRateLabel}
          </button>
          <button class="mini-action" data-max-upgrade="crit" ${critRateFull ? "disabled" : ""}>
            ${critRateFull ? "已满级" : "金币用完"}
          </button>
        </div>

        <div class="upgrade-card">
          <button class="action upgrade-main" data-hold-upgrade="critMultiplier" ${(critMultiplierLocked || critMultiplierFull) ? "disabled" : ""}>
            ${critMultiplierFull ? "暴击倍率" : `暴击倍率 +${Math.round(CRIT_MULTIPLIER_STEP * 100)}%`}<br>
            ${critMultiplierLabel}
          </button>
          <button class="mini-action" data-max-upgrade="critMultiplier" ${(critMultiplierLocked || critMultiplierFull) ? "disabled" : ""}>
            ${critMultiplierFull ? "已满级" : critMultiplierLocked ? "未解锁" : "金币用完"}
          </button>
        </div>

      </div>

      ${renderSkillCards()}

      <div class="hint-line">进入新关自动回满生命；吸血仍会在战斗中生效。闪避上限 25%；吸血上限 12%；金币加成上限 60%。</div>
    </div>
  `;

  bindHoldUpgrade("attack", upgradeAttack, maxUpgradeAttack);
  bindHoldUpgrade("health", upgradeHealth, maxUpgradeHealth);
  bindHoldUpgrade("dodge", upgradeDodge, maxUpgradeDodge);
  bindHoldUpgrade("lifeSteal", upgradeLifeSteal, maxUpgradeLifeSteal);
  bindHoldUpgrade("goldBonus", upgradeGoldBonus, maxUpgradeGoldBonus);
  bindHoldUpgrade("crit", upgradeCrit, maxUpgradeCrit);
  bindHoldUpgrade("critMultiplier", upgradeCritMultiplier, maxUpgradeCritMultiplier);
  bindSkillButtons();
}


function equipmentBaseScore(item) {
  if (!item) return -1;
  return Math.floor(
    (Number(item.attack) || 0) * 6
    + (Number(item.defense) || 0) * 5
    + Math.floor((Number(item.maxHP) || 0) / 6)
    + Math.floor((Number(item.critRate) || 0) * 180)
    + rarityRank(item.rarity) * 3
  );
}

function bestEquipmentForSlot(slot) {
  return [...(state.inventory || [])]
    .filter((item) => item.slot === slot)
    .sort((a, b) => {
      const baseDiff = equipmentBaseScore(b) - equipmentBaseScore(a);
      if (baseDiff !== 0) return baseDiff;

      const rarityDiff = rarityRank(b.rarity) - rarityRank(a.rarity);
      if (rarityDiff !== 0) return rarityDiff;

      return score(b) - score(a);
    })[0] || null;
}

function inheritEquipmentProgress(fromItem, toItem) {
  if (!fromItem || !toItem || fromItem.id === toItem.id) return;

  const fromEnhance = Number(fromItem.enhanceLevel) || 0;
  const toEnhance = Number(toItem.enhanceLevel) || 0;
  toItem.enhanceLevel = Math.max(toEnhance, fromEnhance);

  const fromBreak = Number(fromItem.breakthrough) || 0;
  const toBreak = Number(toItem.breakthrough) || 0;
  toItem.breakthrough = Math.max(toBreak, fromBreak);

  if (rarityRank(fromItem.rarity) > rarityRank(toItem.rarity)) {
    toItem.rarity = fromItem.rarity;
  }
}

function autoEquipBestGearAndSellRest() {
  const slots = ["weapon", "armor", "accessory"];
  const previousEquipped = {};
  const chosenIDs = new Set();
  let changed = 0;

  slots.forEach((slot) => {
    previousEquipped[slot] =
      state.inventory.find((item) => item.id === state.equippedIDs?.[slot] && item.slot === slot) || null;
  });

  slots.forEach((slot) => {
    const best = bestEquipmentForSlot(slot);
    if (!best) return;

    inheritEquipmentProgress(previousEquipped[slot], best);

    if (state.equippedIDs[slot] !== best.id) {
      changed += 1;
    }

    state.equippedIDs[slot] = best.id;
    chosenIDs.add(best.id);
  });

  let sold = 0;
  let keptLocked = 0;
  let gold = 0;

  state.inventory = (state.inventory || []).filter((item) => {
    if (chosenIDs.has(item.id)) return true;

    if (isEquipmentLocked(item)) {
      keptLocked += 1;
      return true;
    }

    sold += 1;
    gold += sellValue(item);
    return false;
  });

  state.hero.gold += gold;
  state.hero.hp = Math.min(state.hero.hp, totalMaxHP());

  pushLog(`一键穿搭完成：换上 ${changed} 件最佳装备，出售 ${sold} 件，保留锁定 ${keptLocked} 件，获得 ${gold} 金币。`);
  saveState();
  render();
}



function bestFairyByInitialScore() {
  return [...(state.fairies || [])]
    .sort((a, b) => {
      const baseDiff = fairyInitialScore(b) - fairyInitialScore(a);
      if (baseDiff !== 0) return baseDiff;

      const rarityDiff = rarityRank(b.rarity) - rarityRank(a.rarity);
      if (rarityDiff !== 0) return rarityDiff;

      return fairyScore(b) - fairyScore(a);
    })[0] || null;
}

function inheritFairyProgress(fromFairy, toFairy) {
  if (!fromFairy || !toFairy || fromFairy.id === toFairy.id) return;

  toFairy.level = Math.max(Number(toFairy.level) || 1, Number(fromFairy.level) || 1);

  if (rarityRank(fromFairy.rarity) > rarityRank(toFairy.rarity)) {
    toFairy.rarity = fromFairy.rarity;
  }

  if (Number.isFinite(Number(fromFairy.quality)) && Number(fromFairy.quality) > Number(toFairy.quality || 0)) {
    toFairy.quality = Number(fromFairy.quality);
  }
}

function autoEquipBestFairyAndReleaseRest() {
  const current = equippedFairy();
  const best = bestFairyByInitialScore();

  if (!best) {
    pushLog("没有可上场的精灵。");
    return;
  }

  inheritFairyProgress(current, best);

  const changed = state.equippedFairyID !== best.id;
  state.equippedFairyID = best.id;

  let released = 0;
  let keptLocked = 0;
  let shards = 0;

  state.fairies = (state.fairies || []).filter((fairy) => {
    if (fairy.id === best.id) return true;

    if (isFairyLocked(fairy)) {
      keptLocked += 1;
      return true;
    }

    released += 1;
    shards += fairyReleaseValue(fairy);
    return false;
  });

  state.hero.spiritShards += shards;
  state.hero.hp = Math.min(state.hero.hp, totalMaxHP());

  pushLog(`一键出战完成：${changed ? `换上 ${best.name}` : `${best.name} 保持出战`}，放生 ${released} 只，保留锁定 ${keptLocked} 只，获得 ${shards} 碎片。`);
  saveState();
  render();
}



function setEquipmentViewMode(mode) {
  state.equipmentViewMode = mode === "fashion" ? "fashion" : "gear";
  saveState();
  renderEquipment();
}

function equipmentModeSwitchHTML(mode) {
  return `
    <div class="equipment-mode-switch">
      <button type="button" data-equipment-view-mode="gear" class="${mode === "gear" ? "active" : ""}">装备</button>
      <button type="button" data-equipment-view-mode="fashion" class="${mode === "fashion" ? "active" : ""}">时装</button>
    </div>
  `;
}

function renderEquipment() {
  ensureFirstChargeState();

  const mode = state.equipmentViewMode === "fashion" ? "fashion" : "gear";

  if (mode === "fashion") {
    els.panelContent.innerHTML = `
      <div class="panel-page equipment-page equipment-single-view">
        <div class="panel-title">
          <h2>装备 / 时装</h2>
          <span>当前显示：时装</span>
        </div>

        ${equipmentModeSwitchHTML(mode)}
        ${renderFashionPanel()}
      </div>
    `;

    els.panelContent.querySelectorAll("[data-equipment-view-mode]").forEach((button) => {
      button.addEventListener("click", () => setEquipmentViewMode(button.dataset.equipmentViewMode));
    });

    els.panelContent.querySelectorAll("[data-equip-fashion]").forEach((button) => {
      button.addEventListener("click", () => equipFashion(button.dataset.equipFashion));
    });

    return;
  }

  const equipped = ["weapon", "armor", "accessory"].map((slot) => {
    const item = state.inventory.find((entry) => entry.id === state.equippedIDs[slot]);
    return itemCard(item, true);
  }).join("");

  const inventory = [...(state.inventory || [])]
    .filter((item) => !Object.values(state.equippedIDs || {}).includes(item.id))
    .slice(0, 18)
    .map((item) => itemCard(item, false))
    .join("");

  const lockedCount = (state.inventory || []).filter(isEquipmentLocked).length;

  els.panelContent.innerHTML = `
    <div class="panel-page equipment-page equipment-single-view">
      <div class="panel-title">
        <h2>装备 / 时装</h2>
        <span>${state.inventory.length} 件｜锁定 ${lockedCount}｜锻造石 ${state.eternalForgeStones || 0}</span>
      </div>

      ${equipmentModeSwitchHTML(mode)}

      <div class="equipment-summary">${equipmentSummary()}</div>\n\n      ${typeof eternalSetBonusPanelHTML === "function" ? eternalSetBonusPanelHTML() : ""}

      <div class="batch-panel">
        <strong>普通装备</strong>
        <span>自动选择每个部位基础评分最高的装备；继承原装备强化/突破/稀有度；锁定装备不会被出售。</span>
        <button class="action compact-action" data-action="autoEquipBestGear">一键穿上最佳装备并出售剩余</button>
      </div>

      <div class="panel-title compact-title"><h2>当前装备</h2><span>武器 / 护甲 / 饰品</span></div>
      <div class="grid equipment-grid">${equipped}</div>

      <div class="panel-title compact-title"><h2>背包预览</h2><span>未装备前18件</span></div>
      <div class="grid equipment-grid">${inventory}</div>
    </div>
  `;

  els.panelContent.querySelectorAll("[data-equipment-view-mode]").forEach((button) => {
    button.addEventListener("click", () => setEquipmentViewMode(button.dataset.equipmentViewMode));
  });

  bindAction("autoEquipBestGear", autoEquipBestGearAndSellRest);

  els.panelContent.querySelectorAll("[data-lock-item]").forEach((button) => {
    button.addEventListener("click", () => toggleEquipmentLock(button.dataset.lockItem));
  });

  els.panelContent.querySelectorAll("[data-enhance-item]").forEach((button) => {
    button.addEventListener("click", () => enhanceEquipment(button.dataset.enhanceItem));
  });

  els.panelContent.querySelectorAll("[data-break-item]").forEach((button) => {
    button.addEventListener("click", () => breakthroughEquipment(button.dataset.breakItem));
  });

  els.panelContent.querySelectorAll("[data-use-forge-stone]").forEach((button) => {
    button.addEventListener("click", () => useEternalForgeStone(button.dataset.useForgeStone));
  });

  els.panelContent.querySelectorAll("[data-awaken-eternal]").forEach((button) => {
    button.addEventListener("click", () => awakenEternalEquipment(button.dataset.awakenEternal));
  });
}








function renderFairy() {
  const fairy = equippedFairy();
  const current = fairyCard(fairy, true);
  const list = (state.fairies || [])
    .filter((entry) => entry.id !== state.equippedFairyID)
    .slice(0, 18)
    .map((entry) => fairyCard(entry, false))
    .join("");

  const evolveUnlocked = fairyEvolutionUnlocked();
  const evolveReady = canEvolveFairy(fairy);
  const evolveLabel = !evolveUnlocked
    ? "通过200关解锁"
    : !fairy
      ? "没有出战精灵"
      : !nextEquipmentRarity(fairy.rarity)
        ? "已达最高稀有度"
        : (Number(fairy.level) || 1) < 10
          ? "需要 Lv.10"
          : `${fairyEvolutionCost(fairy)} 钻石`;

  const lockedCount = (state.fairies || []).filter(isFairyLocked).length;

  els.panelContent.innerHTML = `
    <div class="panel-page">
      <div class="panel-title"><h2>精灵</h2><span>碎片 ${state.hero.spiritShards}｜锁定 ${lockedCount}</span></div>
      <div class="equipment-summary">${fairySummary()}</div>

      ${renderPetPanel()}

      <div class="grid">${current}</div>

      <div class="upgrade-card">
        <button class="action upgrade-main" data-hold-upgrade="fairy">升级当前精灵：${fairyCost()} 碎片</button>
        <button class="mini-action" data-max-upgrade="fairy">碎片用完</button>
      </div>

      <div class="upgrade-card evolution-card">
        <button class="action upgrade-main" data-action="evolveFairy" ${evolveReady ? "" : "disabled"}>精灵进化<br>${evolveLabel}</button>
        <button class="mini-action" disabled>${evolveUnlocked ? "Lv.10后可进化" : "区域里程碑"}</button>
      </div>

      <div class="hint-line">短按升级一次，长按连续升级。锁定精灵不会被一键放生。</div>

      <div class="batch-panel">
        <strong>一键出战</strong>
        <span>自动选择基础评分最高的精灵；继承原出战精灵等级和稀有度；锁定精灵不会被放生。</span>
        <button class="action compact-action" data-action="autoEquipBestFairy">一键换上最佳精灵并放生剩余</button>
      </div>

      <div class="panel-title"><h2>精灵背包预览</h2><span>只显示未出战前18只</span></div>
      <div class="grid">${list}</div>
    </div>
  `;

  bindHoldUpgrade("fairy", upgradeFairy, maxUpgradeFairy);
  bindPetPanelActions(els.panelContent);
  bindAction("evolveFairy", evolveEquippedFairy);
  bindAction("autoEquipBestFairy", autoEquipBestFairyAndReleaseRest);

  els.panelContent.querySelectorAll("[data-lock-fairy]").forEach((button) => {
    button.addEventListener("click", () => toggleFairyLock(button.dataset.lockFairy));
  });
}







function ensureBoxes() {
  const oldAreaChest = Math.max(0, Number(state.boxes?.area_chest) || 0);

  state.boxes = {
    ...starterBoxes(),
    ...(state.boxes || {})
  };

  // 现在宝箱改为5种。旧存档里的区域宝箱自动换成稀有装备箱。
  if (oldAreaChest > 0) {
    state.boxes.equipment_rare = Math.max(0, Number(state.boxes.equipment_rare) || 0) + oldAreaChest;
  }

  delete state.boxes.area_chest;

  return state.boxes;
}



function boxDefinition(id) {
  return BOX_TYPES.find((box) => box.id === id) || null;
}

function boxName(id) {
  return boxDefinition(id)?.name || id;
}

function boxCount(id) {
  return Math.max(0, Number(ensureBoxes()[id]) || 0);
}

function addBox(id, amount = 1) {
  const box = boxDefinition(id);
  if (!box) return 0;

  const count = Math.max(0, Math.floor(Number(amount) || 0));
  if (count <= 0) return 0;

  ensureBoxes();
  state.boxes[id] = boxCount(id) + count;
  recordCodexBox(id);
  return count;
}

function grantBoxesAndText(rewards = {}, multiplier = 1) {
  ensureBoxes();

  const texts = [];
  Object.entries(rewards || {}).forEach(([id, amount]) => {
    const count = Math.max(0, Math.floor((Number(amount) || 0) * multiplier));
    if (count <= 0) return;

    addBox(id, count);
    texts.push(`${boxName(id)} x${count}`);
  });

  return texts.join("、");
}

function grantQuestBoxReward(questId, claimable = 1) {
  const rewards = {
    attack10: { equipment_common: 1 },
    enhance10: { equipment_common: 1 },
    break1: { equipment_rare: 1 },
    clear50: { equipment_rare: 1 },
    clear100: { equipment_rare: 1, fairy_stone: 1 },
    clear200: { equipment_epic: 1, fairy_stone: 1 }
  }[questId];

  return grantBoxesAndText(rewards, claimable);
}



function grantAchievementBoxReward(achievementId, claimable = 1) {
  const rewards = {
    defeat50: { equipment_common: 1 },
    boss10: { equipment_rare: 1, fairy_stone: 1 },
    stage50: { equipment_rare: 1 },
    lottery30: { equipment_rare: 1 },
    enhance20: { equipment_rare: 1 },
    break3: { equipment_epic: 1 },
    fairy10: { fairy_stone: 2 }
  }[achievementId];

  return grantBoxesAndText(rewards, claimable);
}



function bossBoxRewardsForStage(stageValue) {
  const stage = Math.max(1, Number(stageValue) || 1);
  const rewards = {};

  if (stage % 100 === 0) {
    rewards.equipment_legendary = 1;
    rewards.fairy_stone = 2;
  } else if (stage % 50 === 0) {
    rewards.equipment_epic = 1;
    rewards.fairy_stone = 1;
  } else if (stage % 30 === 0) {
    rewards.equipment_rare = 1;
  } else {
    rewards.equipment_common = 1;
  }

  if (Math.random() < 0.22) {
    rewards.fairy_stone = (rewards.fairy_stone || 0) + 1;
  }

  return rewards;
}



function grantBoxMilestoneRewards(clearedStage) {
  ensureBoxes();

  const milestones = [
    {
      id: "box-stage100",
      stage: 100,
      title: "第100关区域突破奖励",
      rewards: {
        equipment_epic: 1,
        equipment_rare: 2,
        fairy_stone: 3
      }
    },
    {
      id: "box-stage200",
      stage: 200,
      title: "第200关区域突破奖励",
      rewards: {
        equipment_legendary: 1,
        equipment_epic: 2,
        fairy_stone: 5
      }
    }
  ];

  milestones.forEach((milestone) => {
    if (clearedStage < milestone.stage || state.claimedBoxMilestones[milestone.id]) return;

    state.claimedBoxMilestones[milestone.id] = true;
    const text = grantBoxesAndText(milestone.rewards, 1);
    if (text) pushLog(`${milestone.title}：获得 ${text}。`);
  });
}



function maybeGrantBoxRewardsOnClear(clearedStage, isBoss) {
  const stage = Math.max(1, Number(clearedStage) || Number(state.stage) || 1);

  if (isBoss) {
    const text = grantBoxesAndText(bossBoxRewardsForStage(stage), 1);
    if (text) pushLog(`BOSS掉落：${text}。`);
  }

  grantBoxMilestoneRewards(stage);
}

function openEquipmentBox(id) {
  const box = boxDefinition(id);
  if (!box || box.kind !== "equipment") return false;

  ensureBoxes();

  if (boxCount(id) <= 0) {
    pushLog(`${box.name} 不足。`);
    return false;
  }

  state.boxes[id] -= 1;

  const item = generateEquipment({
    guaranteedRare: box.rarity !== "common",
    forcedRarity: box.rarity,
    legendaryChance: box.rarity === "legendary" ? 1 : 0,
    source: "box"
  });

  state.inventory.unshift(item);

  const message = `开启${box.name}，获得 ${rarityName(item.rarity)}装备：${item.name}`;
  state.latestLotteryResult = message;
  pushLog(message);

  saveState();
  render();
  return true;
}

function openFairyStone() {
  const id = "fairy_stone";

  ensureBoxes();

  if (boxCount(id) <= 0) {
    pushLog("精灵召唤石不足。");
    return false;
  }

  state.boxes[id] -= 1;

  const fairy = generateFairy({
    legendaryChance: 0.12,
    source: "fairy_stone"
  });

  state.fairies.unshift(fairy);

  const message = `使用精灵召唤石，召唤 ${rarityName(fairy.rarity)}精灵：${fairy.name}`;
  state.latestLotteryResult = message;
  pushLog(message);

  saveState();
  render();
  return true;
}

function openAreaChest() {
  pushLog("区域宝箱已合并到装备箱奖励中。");
  return false;
}



function openBox(id) {
  const box = boxDefinition(id);
  if (!box) return false;

  if (box.kind === "equipment") return openEquipmentBox(id);
  if (box.kind === "fairy") return openFairyStone();

  return false;
}



function renderBoxPanel() {
  ensureBoxes();

  const total = BOX_TYPES.reduce((sum, box) => sum + boxCount(box.id), 0);

  return `
    <section class="box-panel box-panel-fixed">
      <div class="panel-title box-panel-title">
        <h2>宝箱</h2>
        <span>持有 ${total}</span>
      </div>

      <div class="box-grid">
        ${BOX_TYPES.map((box) => {
          const count = boxCount(box.id);
          return `
            <div class="box-card box-card-${box.id}">
              <div class="box-icon">${boxIconHTML(box.id)}</div>
              <div class="box-main">
                <strong>${box.name}</strong>
                <span>${box.description}</span>
                <em>持有 ${count}</em>
              </div>
              <button data-open-box="${box.id}" ${count > 0 ? "" : "disabled"}>
                ${count > 0 ? "开启" : "没有"}
              </button>
            </div>
          `;
        }).join("")}
      </div>

      <div class="hint-line">第10关起每个 BOSS 都会掉落宝箱；宝箱关、悬赏、任务和区域突破也会额外获得。</div>
    </section>
  `;
}

function renderBoxes() {
  ensureBoxes();

  els.panelContent.innerHTML = `
    <div class="panel-page boxes-page">
      ${renderBoxPanel()}
    </div>
  `;

  bindBoxButtons();
}




function boxIconImageName(id) {
  return {
    equipment_common: "box_equipment_common.png",
    equipment_rare: "box_equipment_rare.png",
    equipment_epic: "box_equipment_epic.png",
    equipment_legendary: "box_equipment_legendary.png",
    fairy_stone: "box_fairy_stone.png"
  }[id] || "";
}

function boxIconHTML(id) {
  const imageName = boxIconImageName(id);

  if (!imageName) {
    return `<span class="box-icon-fallback">${boxIconText(id)}</span>`;
  }

  return `<img src="../GameResources/${imageName}" alt="${escapeHTML(boxName(id))}" loading="lazy">`;
}

function boxIconText(id) {
  return {
    equipment_common: "箱",
    equipment_rare: "稀",
    equipment_epic: "史",
    equipment_legendary: "传",
    fairy_stone: "灵"
  }[id] || "箱";
}



function bindBoxButtons() {
  els.panelContent.querySelectorAll("[data-open-box]").forEach((button) => {
    button.addEventListener("click", () => openBox(button.dataset.openBox));
  });
}

function renderLottery() {
  const mode = state.lotteryMode || "equipment";
  const equipmentPity = lotteryPityCount();
  const fairyPity = fairyPityCount();
  const equipmentRate = Math.round(lotteryLegendaryChance() * 100);
  const fairyRate = Math.round(fairyLegendaryChance() * 100);
  const pity = mode === "fairy" ? fairyPity : equipmentPity;
  const pityMax = mode === "fairy" ? FAIRY_PITY_MAX : LOTTERY_PITY_MAX;
  const rate = mode === "fairy" ? fairyRate : equipmentRate;
  const title = mode === "fairy" ? "精灵召唤" : "装备抽奖";
  const oneText = mode === "fairy" ? "召唤一次" : "抽一次装备";
  const tenText = mode === "fairy" ? "10连召唤" : "装备10连";

  ensureBoxes();

  els.panelContent.innerHTML = `
    <div class="panel-page lottery-page">
      <div class="panel-title"><h2>抽奖</h2><span>${LOTTERY_COST} 金币/次</span></div>

      <div class="mode-tabs lottery-mode-tabs">
        <button class="mode-button ${mode === "equipment" ? "active" : ""}" data-lottery-mode="equipment">抽装备</button>
        <button class="mode-button ${mode === "fairy" ? "active" : ""}" data-lottery-mode="fairy">抽精灵</button>
      </div>

      <section class="lottery-card">
        <strong class="lottery-result-text">${escapeHTML(state.latestLotteryResult)}</strong>

        <span class="lottery-desc">${title}：短按抽一次，长按连续抽。10连抽固定消耗 ${LOTTERY_COST * 10} 金币。</span>

        <div class="lottery-meter">
          <div class="lottery-meter-head">
            <span>${mode === "fairy" ? "精灵" : "装备"}传说蓄能</span>
            <strong>${pity}/${pityMax}</strong>
          </div>
          <div class="bar"><i style="width: ${Math.round((pity / pityMax) * 100)}%"></i></div>
          <span>当前传说率 ${rate}%｜其他稀有度合计 ${100 - rate}%｜最高传说率 50%</span>
        </div>

        <span class="lottery-pool-text">${mode === "fairy" ? fairyPoolSummary() : lotteryPoolSummary()}</span>

        <div class="lottery-action-row">
          <button class="lottery-main-button" data-hold-lottery>${oneText}</button>
          <button class="lottery-ten-button" data-action="lottery10">${tenText}</button>
        </div>
      </section>

      <div class="lottery-box-separator"></div>

      ${renderBoxPanel()}
    </div>
  `;

  els.panelContent.querySelectorAll("[data-lottery-mode]").forEach((button) => {
    button.addEventListener("click", () => setLotteryMode(button.dataset.lotteryMode));
  });

  bindHoldLottery();
  bindAction("lottery10", drawLotteryTen);
  bindBoxButtons();
}





function updateTabs() {
  document.querySelectorAll(".tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === state.selectedTab);
  });
}

function stat(label, value) {
  return `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`;
}


function rarityCardClass(rarity) {
  return `rarity-card rarity-card-${rarity || "common"}`;
}

function fairyAvatarText(rarity) {
  return {
    common: "火",
    rare: "狐",
    epic: "灵",
    legendary: "★",
    mythic: "神",
    ancient: "古",
    stellar: "星",
    divine: "光",
    eternal: "∞"
  }[rarity] || "火";
}







function itemCard(item, equipped) {
  if (!item) return `<div class="item rarity-card rarity-card-empty"><span>空位</span><strong>未装备</strong></div>`;

  const enhanceLevel = Number(item.enhanceLevel) || 0;
  const breakCost = breakthroughDiamondCost(item);
  const breakRate = Math.round(breakthroughSuccessRate(item) * 100);
  const nextRarity = item.breakthrough >= EQUIPMENT_BREAKTHROUGH_MAX_PLUS ? nextEquipmentRarity(item.rarity) : null;
  const baseScore = typeof equipmentBaseScore === "function" ? equipmentBaseScore(item) : score(item);
  const locked = isEquipmentLocked(item);

  const forgeCount = forgeStoneCount();
  const eternal = isEternalEquipment(item);
  const fullBreakthrough = eternal && (Number(item.breakthrough) || 0) >= EQUIPMENT_BREAKTHROUGH_MAX_PLUS && !nextEquipmentRarity(item.rarity);

  const awakenLevel = eternalAwakenLevel(item);
  const awakenCost = eternalAwakenCost(item);
  const awakenReady = equipped
    && eternal
    && awakenLevel < ETERNAL_AWAKEN_MAX
    && (Number(state.hero.gold) || 0) >= awakenCost.gold
    && (Number(state.hero.diamonds) || 0) >= awakenCost.diamonds
    && (Number(state.hero.spiritShards) || 0) >= awakenCost.shards;

  return `
    <div class="item ${rarityCardClass(item.rarity)} ${equipped ? "equipped-card" : ""} ${locked ? "locked-card" : ""} ${eternal ? "eternal-equipment-card" : ""}">
      <div class="rarity-card-head">
        <span>${slotName(item.slot)} · ${equipmentPlusText(item)} · 强化 Lv.${enhanceLevel}${eternal ? ` · 觉醒 Lv.${awakenLevel}` : ""}</span>
        <em class="rarity-badge rarity-badge-${item.rarity}">${rarityName(item.rarity)}</em>
      </div>

      <div class="card-title-row">
        <strong>${escapeHTML(item.name)}</strong>
        <button class="lock-button ${locked ? "locked" : ""}" data-lock-item="${item.id}" type="button">${locked ? "锁定" : "未锁"}</button>
      </div>

      <span>${statLine(item)}</span>
      <span class="affix-line">${equipmentAffixLine(item)}</span>
      ${eternal ? `<span class="eternal-awaken-line">套装部件：天照狐火共鸣｜${eternalAwakenLine(item)}</span>` : ""}
      <span>基础评分 ${baseScore} · 当前评分 ${score(item)}</span>
      <span>品质 ${item.quality || 100}% · 售价 ${sellValue(item)} 金币</span>
      ${equipmentCompareHTML(item, equipped)}

      ${equipped ? `
        <button data-enhance-item="${item.id}">强化：${enhanceEquipmentCost(item)} 金币</button>

        ${fullBreakthrough
          ? `<button disabled>已达到最高级别</button>`
          : `<button data-break-item="${item.id}">${nextRarity ? `晋升${rarityName(nextRarity)}` : "突破"}：${breakCost} 钻石｜${breakRate}%</button>`
        }

        ${!eternal ? `
          <button class="forge-button" data-use-forge-stone="${item.id}" ${forgeCount > 0 ? "" : "disabled"}>
            ${eternalForgeStoneIconHTML("button")} 使用永恒锻造石 x${forgeCount}
          </button>
        ` : `
          <button class="eternal-awaken-button" data-awaken-eternal="${item.id}" ${awakenReady ? "" : "disabled"}>
            永恒觉醒：${awakenLevel}/${ETERNAL_AWAKEN_MAX}
            <small>${awakenCost.gold}金币 / ${awakenCost.diamonds}钻石 / ${awakenCost.shards}碎片</small>
          </button>
        `}
      ` : `<span>${locked ? "已锁定｜不会被一键出售" : "未装备｜一键穿搭会自动判断是否保留"}</span>`}
    </div>
  `;
}









function maxUpgradeAttack() {
  let count = 0;
  while (state.hero.gold >= attackCost() && count < 10000) {
    state.hero.gold -= attackCost();
    state.hero.attack += 4;
    state.hero.level += 1;
    count += 1;
  }

  if (count === 0) return pushLog("金币不足，无法提升攻击。");
  addQuestProgress("attackUpgrades", count);
  pushLog(`攻击连续提升 ${count} 次，当前攻击 ${state.hero.attack}。`);
  saveState();
  render();
}


function maxUpgradeHealth() {
  let count = 0;
  while (state.hero.gold >= healthCost() && count < 10000) {
    state.hero.gold -= healthCost();
    state.hero.maxHP += 25;
    state.hero.level += 1;
    count += 1;
  }

  if (count === 0) return pushLog("金币不足，无法提升生命。");
  state.hero.hp = totalMaxHP();
  pushLog(`生命连续提升 ${count} 次，当前基础生命 ${state.hero.maxHP}。`);
  saveState();
  render();
}

function maxUpgradeCrit() {
  let count = 0;
  while (state.hero.critRate < CRIT_RATE_MAX - 1e-9 && state.hero.gold >= critCost() && count < 10000) {
    state.hero.gold -= critCost();
    state.hero.critRate = Math.min(CRIT_RATE_MAX, state.hero.critRate + CRIT_RATE_STEP);
    state.hero.level += 1;
    count += 1;
  }

  if (count === 0) {
    return pushLog(state.hero.critRate >= CRIT_RATE_MAX - 1e-9 ? "暴击几率已达到上限。" : "金币不足。");
  }

  pushLog(`暴击几率连续提升 ${count} 次，当前暴击 ${Math.round(totalCritRate() * 100)}%。`);
  saveState();
  render();
}

function maxUpgradeCritMultiplier() {
  if (!isCritRateMaxed()) return pushLog("暴击几率达到 50% 后才能提升暴击倍率。");

  let count = 0;
  while (state.hero.critMultiplier < CRIT_MULTIPLIER_MAX - 1e-9 && state.hero.gold >= critMultiplierCost() && count < 10000) {
    state.hero.gold -= critMultiplierCost();
    state.hero.critMultiplier = Math.min(CRIT_MULTIPLIER_MAX, state.hero.critMultiplier + CRIT_MULTIPLIER_STEP);
    state.hero.level += 1;
    count += 1;
  }

  if (count === 0) {
    return pushLog(state.hero.critMultiplier >= CRIT_MULTIPLIER_MAX - 1e-9 ? "暴击倍率已达到上限。" : "金币不足。");
  }

  pushLog(`暴击倍率连续提升 ${count} 次，当前倍率 ${Math.round(totalCritMultiplier() * 100)}%。`);
  saveState();
  render();
}


function maxUpgradeDodge() {
  let count = 0;
  while (totalDodgeRate() < DODGE_RATE_MAX - 1e-9 && state.hero.gold >= dodgeCost() && count < 10000) {
    state.hero.gold -= dodgeCost();
    state.hero.dodgeRate = Math.min(DODGE_RATE_MAX, totalDodgeRate() + DODGE_RATE_STEP);
    state.hero.level += 1;
    count += 1;
  }

  if (count === 0) {
    return pushLog(totalDodgeRate() >= DODGE_RATE_MAX - 1e-9 ? "闪避已达到上限。" : "金币不足。");
  }

  pushLog(`闪避连续提升 ${count} 次，当前闪避 ${Math.round(totalDodgeRate() * 100)}%。`);
  saveState();
  render();
}

function maxUpgradeLifeSteal() {
  let count = 0;
  while (totalLifeStealRate() < LIFESTEAL_RATE_MAX - 1e-9 && state.hero.gold >= lifeStealCost() && count < 10000) {
    state.hero.gold -= lifeStealCost();
    state.hero.lifeStealRate = Math.min(LIFESTEAL_RATE_MAX, totalLifeStealRate() + LIFESTEAL_RATE_STEP);
    state.hero.level += 1;
    count += 1;
  }

  if (count === 0) {
    return pushLog(totalLifeStealRate() >= LIFESTEAL_RATE_MAX - 1e-9 ? "吸血已达到上限。" : "金币不足。");
  }

  pushLog(`吸血连续提升 ${count} 次，当前吸血 ${Math.round(totalLifeStealRate() * 100)}%。`);
  saveState();
  render();
}

function maxUpgradeGoldBonus() {
  let count = 0;
  while (totalGoldBonus() < GOLD_BONUS_MAX - 1e-9 && state.hero.gold >= goldBonusCost() && count < 10000) {
    state.hero.gold -= goldBonusCost();
    state.hero.goldBonus = Math.min(GOLD_BONUS_MAX, totalGoldBonus() + GOLD_BONUS_STEP);
    state.hero.level += 1;
    count += 1;
  }

  if (count === 0) {
    return pushLog(totalGoldBonus() >= GOLD_BONUS_MAX - 1e-9 ? "金币加成已达到上限。" : "金币不足。");
  }

  pushLog(`金币加成连续提升 ${count} 次，当前金币加成 ${Math.round(totalGoldBonus() * 100)}%。`);
  saveState();
  render();
}

function maxUpgradeFairy() {
  const fairy = equippedFairy();
  if (!fairy) return pushLog("没有可升级的精灵。");

  let count = 0;
  while (state.hero.spiritShards >= fairyCost() && count < 10000) {
    state.hero.spiritShards -= fairyCost();
    fairy.level = (fairy.level || 1) + 1;
    state.fairyLevel = Math.max(Number(state.fairyLevel) || 0, fairy.level - 1);
    count += 1;
  }

  if (count === 0) return pushLog("精灵碎片不足。");
  state.hero.hp = Math.min(totalMaxHP(), state.hero.hp + count * 18);
  pushLog(`${fairy.name} 连续提升 ${count} 次，当前 Lv.${fairy.level}。`);
  saveState();
  render();
}

function bindHoldUpgrade(action, handler, maxHandler) {
  const button = els.panelContent.querySelector(`[data-hold-upgrade="${action}"]`);
  const maxButton = els.panelContent.querySelector(`[data-max-upgrade="${action}"]`);

  if (maxButton) {
    maxButton.addEventListener("click", maxHandler);
  }

  if (!button) return;

  let holdTimer = null;
  let repeatTimer = null;

  const clearTimers = () => {
    if (holdTimer) clearTimeout(holdTimer);
    if (repeatTimer) clearInterval(repeatTimer);
    holdTimer = null;
    repeatTimer = null;
    window.removeEventListener("pointerup", clearTimers);
    window.removeEventListener("pointercancel", clearTimers);
  };

  const runOnce = () => {
    const result = handler();
    if (result === false) clearTimers();
  };

  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    clearTimers();

    window.addEventListener("pointerup", clearTimers);
    window.addEventListener("pointercancel", clearTimers);

    runOnce();

    holdTimer = setTimeout(() => {
      repeatTimer = setInterval(runOnce, 180);
    }, 380);
  });
}

function skillDefinition(id) {
  return {
    foxfire: {
      name: "狐火",
      unlockText: "来源：通过10关",
      source: "关卡",
      effectText: "造成攻击力550%起的伤害",
      type: "damage"
    },
    barrier: {
      name: "结界",
      unlockText: "来源：领取通过50关任务奖励",
      source: "任务",
      effectText: "5秒内减少受到伤害",
      type: "defense"
    },
    kagura: {
      name: "神乐祝福",
      unlockText: "来源：装备突破1次",
      source: "装备突破",
      effectText: "短时间提高暴击率",
      type: "buff"
    }
  }[id];
}


function clampSkillLevel(value, id = null) {
  return Math.max(1, Math.min(skillLevelCap(id), Math.floor(Number(value) || 1)));
}



function skillLevelProgressText(id, skill) {
  return `Lv.${skill.level}/${skillLevelCap(id)}`;
}



function skillNextLevelText(id) {
  const skill = skillState(id);
  if (skill.level >= skillLevelCap(id)) return "已满级";

  const current = skillEffectPreview(id, skill.level);
  const next = skillEffectPreview(id, skill.level + 1);

  if (id === "foxfire") {
    return `${current.main} → ${next.main}｜CD ${current.cd}s → ${next.cd}s`;
  }

  if (id === "barrier") {
    return `减伤 ${current.main} → ${next.main}｜持续 ${current.duration}s → ${next.duration}s`;
  }

  return `暴击 ${current.main} → ${next.main}｜持续 ${current.duration}s → ${next.duration}s`;
}

function skillEffectPreview(id, levelValue) {
  const level = clampSkillLevel(levelValue);

  if (id === "foxfire") {
    const multiplier = Math.round((3.4 + (level - 1) * 0.42) * 100);
    const cd = Math.max(1.9, 3.8 - (level - 1) * 0.16).toFixed(1);
    return {
      main: `${multiplier}%`,
      cd
    };
  }

  if (id === "barrier") {
    const reduce = Math.round(Math.min(0.58, 0.24 + (level - 1) * 0.038) * 100);
    const duration = (2.6 + (level - 1) * 0.28).toFixed(1);
    const cd = Math.max(3.2, 5.6 - (level - 1) * 0.22).toFixed(1);
    return {
      main: `${reduce}%`,
      duration,
      cd
    };
  }

  const crit = Math.round(Math.min(0.42, 0.16 + (level - 1) * 0.029) * 100);
  const duration = (2.8 + (level - 1) * 0.30).toFixed(1);
  const cd = Math.max(3.4, 6.0 - (level - 1) * 0.24).toFixed(1);
  return {
    main: `+${crit}%`,
    duration,
    cd
  };
}

function skillState(id) {
  const base = starterSkills();

  state.skills = state.skills || {};

  state.skills[id] = {
    ...(base[id] || { level: 1, unlocked: false }),
    ...(state.skills[id] || {})
  };

  state.skills[id].level = clampSkillLevel(state.skills[id].level, id);
  state.skills[id].unlocked = Boolean(state.skills[id].unlocked);

  return state.skills[id];
}

function syncSkillUnlocks() {
  state.skills = state.skills || starterSkills();
  const stats = state.questStats || {};
  const oldClaimed = Array.isArray(state.claimedQuestIDs) ? state.claimedQuestIDs : [];
  const claimedCounts = state.claimedQuestCounts || {};
  const maxStage = Math.max(Number(stats.maxStageCleared) || 0, Number(state.stage) || 1);

  if (maxStage >= 10) {
    skillState("foxfire").unlocked = true;
  }

  if ((Number(claimedCounts.clear50) || 0) > 0 || oldClaimed.includes("clear50")) {
    skillState("barrier").unlocked = true;
  }

  if ((Number(stats.equipmentBreakthroughs) || 0) >= 1) {
    skillState("kagura").unlocked = true;
  }
}

function resetSkillRuntime() {
  // Entering a new battle resets all active-skill cooldowns.
  // 0 means the skill is ready immediately at the start of each encounter.
  skillCooldowns = {
    foxfire: 0,
    barrier: 0,
    kagura: 0
  };

  skillEffects = {
    barrier: 0,
    kagura: 0
  };

  skillFlashes = {};
  SKILL_IDS.forEach((id) => {
    skillFlashes[id] = {
      timer: 0,
      text: "",
      type: id
    };
  });

  skillFlashTimer = 0;
  skillFlashText = "";
  skillFlashType = "";
}

function updateActiveSkills(delta) {
  syncSkillUnlocks();

  SKILL_IDS.forEach((id) => {
    skillCooldowns[id] = Math.max(0, (Number(skillCooldowns[id]) || 0) - delta);
  });

  Object.keys(skillEffects).forEach((id) => {
    skillEffects[id] = Math.max(0, (Number(skillEffects[id]) || 0) - delta);
  });

  if (!state.monster || state.monster.hp <= 0) return;

  tryAutoCastSkill("barrier");
  tryAutoCastSkill("kagura");
  tryAutoCastSkill("foxfire");
}

function tryAutoCastSkill(id) {
  const skill = skillState(id);
  if (!skill.unlocked) return;
  if ((Number(skillCooldowns[id]) || 0) > 0) return;

  if (id === "foxfire") return castFoxfire();
  if (id === "barrier") return castBarrier();
  if (id === "kagura") return castKagura();
}


function castFoxfire() {
  const level = skillState("foxfire").level;
  const multiplier = 2.6 + (level - 1) * 0.32;
  const reduction = typeof bossDamageTakenReduction === "function" ? bossDamageTakenReduction(state.monster) : 0;
  const rawDamage = Math.max(1, Math.floor(totalAttack() * multiplier * (1 - reduction)));
  const damage = applyOutgoingDamageBonuses(rawDamage, {
    boss: Boolean(state.monster?.isBoss),
    skill: true,
    foxfire: true
  });

  const beforeMonsterHP = state.monster.hp;
  state.monster.hp = Math.max(0, state.monster.hp - damage);

  const actualDamage = Math.min(beforeMonsterHP, damage);
  if (typeof spawnFloatingText === "function") {
    spawnFloatingText(`狐火 -${actualDamage}`, "skill", "monster");
    triggerCombatFeedback({ skill: true, boss: Boolean(state.monster?.isBoss), heroAttack: false });
  }

  const echoRate = fairySkillEchoRate();
  if (echoRate > 0 && state.monster.hp > 0) {
    const echo = Math.max(1, Math.floor(actualDamage * echoRate));
    const beforeEcho = state.monster.hp;
    state.monster.hp = Math.max(0, state.monster.hp - echo);
    const actualEcho = Math.min(beforeEcho, echo);
    spawnFloatingText(`追击 -${actualEcho}`, "skill", "monster");
    pushLog(`精灵被动追加 ${actualEcho} 点技能伤害。`);
  }

  skillCooldowns.foxfire = applySkillCooldownReduction(Math.max(1.9, 3.8 - (level - 1) * 0.16), "foxfire");
  triggerSkillFlash("狐火", "foxfire");
  pushLog(`狐火 Lv.${level} 造成 ${actualDamage} 点伤害。`);
}





function castBarrier() {
  const level = skillState("barrier").level;
  skillEffects.barrier = barrierDuration();
  skillCooldowns.barrier = applySkillCooldownReduction(Math.max(3.2, 5.6 - (level - 1) * 0.22), "barrier");
  triggerSkillFlash("结界", "barrier");
  pushLog(`结界 Lv.${level} 展开，减伤 ${Math.round(activeBarrierDamageReduction() * 100)}%。`);
}



function castKagura() {
  const level = skillState("kagura").level;
  skillEffects.kagura = kaguraDuration();
  skillCooldowns.kagura = applySkillCooldownReduction(Math.max(3.4, 6.0 - (level - 1) * 0.24), "kagura");
  triggerSkillFlash("神乐祝福", "kagura");
  pushLog(`神乐祝福 Lv.${level} 发动，暴击提升 ${Math.round(activeKaguraCritBonus() * 100)}%。`);
}



function barrierDuration() {
  const level = skillState("barrier").level;
  return 2.2 + (level - 1) * 0.22;
}

function kaguraDuration() {
  const level = skillState("kagura").level;
  return 2.4 + (level - 1) * 0.24;
}

function activeBarrierDamageReduction() {
  if ((Number(skillEffects.barrier) || 0) <= 0) return 0;
  const level = skillState("barrier").level;
  return Math.min(0.46, 0.18 + (level - 1) * 0.028);
}

function activeKaguraCritBonus() {
  if ((Number(skillEffects.kagura) || 0) <= 0) return 0;
  const level = skillState("kagura").level;
  return Math.min(0.30, 0.12 + (level - 1) * 0.022);
}

function currentBattleCritRate() {
  return Math.min(CRIT_RATE_MAX, totalCritRate() + activeKaguraCritBonus());
}

function triggerSkillFlash(text, type) {
  skillFlashes = skillFlashes || {};
  skillFlashes[type] = {
    timer: SKILL_FLASH_DURATION,
    text,
    type
  };

  // Keep these for compatibility with older save/runtime code, but display is now per-skill.
  skillFlashText = text;
  skillFlashType = type;
  skillFlashTimer = SKILL_FLASH_DURATION;
}

function updateSkillFlashTimers(delta) {
  skillFlashes = skillFlashes || {};
  SKILL_IDS.forEach((id) => {
    if (!skillFlashes[id]) {
      skillFlashes[id] = { timer: 0, text: "", type: id };
    }
    skillFlashes[id].timer = Math.max(0, (Number(skillFlashes[id].timer) || 0) - delta);
  });

  skillFlashTimer = Math.max(0, (Number(skillFlashTimer) || 0) - delta);
}

function displaySkillEffect() {
  SKILL_IDS.forEach((id) => {
    const node = els.skillEffectNodes?.[id];
    const img = els.skillEffectSprites?.[id];
    if (!node || !img) return;

    const flash = skillFlashes?.[id] || { timer: 0, text: "", type: id };
    const visible = (state.phase === "fighting" || state.phase === "victory") && flash.timer > 0;

    const bossClass = id === "foxfire" && state.monster?.isBoss ? "boss" : "";
    node.className = `skill-effect-sprite ${id} ${bossClass} ${visible ? "" : "hidden"}`;

    if (!visible) {
      img.removeAttribute("src");
      return;
    }

    const elapsed = Math.max(0, SKILL_FLASH_DURATION - flash.timer);
    const progress = Math.max(0, Math.min(0.999, elapsed / SKILL_FLASH_DURATION));
    const frame = Math.max(0, Math.min(SKILL_FRAME_COUNT - 1, Math.floor(progress * SKILL_FRAME_COUNT)));

    img.src = asset(`skill_${id}_${frame}`);
    img.alt = flash.text || id;
  });
}


function skillUpgradeCost(id) {
  const level = skillState(id).level;

  if (level >= SKILL_MAX_LEVEL) {
    return {
      currency: id === "foxfire" ? "gold" : "diamonds",
      amount: 0
    };
  }

  if (id === "foxfire") {
    return {
      currency: "gold",
      amount: 1600 + level * 850 + Math.floor(Math.pow(level, 1.65) * 420)
    };
  }

  if (id === "barrier") {
    return {
      currency: "diamonds",
      amount: 45 + level * 22 + Math.floor(Math.pow(level, 1.45) * 8)
    };
  }

  return {
    currency: "diamonds",
    amount: 55 + level * 26 + Math.floor(Math.pow(level, 1.48) * 10)
  };
}

function skillCostText(id) {
  const skill = skillState(id);
  if (skill.level >= skillLevelCap(id)) return "已满级";

  const cost = skillUpgradeCost(id);
  return `${cost.amount} ${cost.currency === "gold" ? "金币" : "钻石"}`;
}

function upgradeSkill(id) {
  const skill = skillState(id);
  const def = skillDefinition(id);

  if (!skill.unlocked) {
    pushLog(`${def.name} 尚未解锁。`);
    return false;
  }

  const currentLevel = clampSkillLevel(skill.level);

  if (currentLevel >= skillLevelCap(id)) {
    state.skills[id].level = skillLevelCap(id);
    pushLog(`${def.name} 已达到最高等级。`);
    saveState();
    render();
    return false;
  }

  const cost = skillUpgradeCost(id);

  if (cost.currency === "gold") {
    if (state.hero.gold < cost.amount) {
      pushLog("金币不足。");
      return false;
    }
    state.hero.gold -= cost.amount;
  } else {
    if ((state.hero.diamonds || 0) < cost.amount) {
      pushLog("钻石不足。");
      return false;
    }
    state.hero.diamonds -= cost.amount;
  }

  state.skills[id].level = Math.min(skillLevelCap(id), currentLevel + 1);
  state.skills[id].unlocked = true;

  pushLog(`${def.name} 升到 Lv.${state.skills[id].level}。`);

  saveState();

  // 强制刷新当前面板，修复日志升级但属性页仍显示旧等级的问题。
  renderBattle();
  renderPanel();
  updateTabs();

  return true;
}

function skillDetailText(id) {
  const level = skillState(id).level;
  const preview = skillEffectPreview(id, level);

  if (id === "foxfire") {
    return `伤害 ${preview.main} 攻击力｜CD ${preview.cd}s`;
  }

  if (id === "barrier") {
    return `减伤 ${preview.main}｜持续 ${preview.duration}s｜CD ${preview.cd}s`;
  }

  return `暴击 ${preview.main}｜持续 ${preview.duration}s｜CD ${preview.cd}s`;
}

function renderSkillCards() {
  syncSkillUnlocks();

  return `
    <div class="skill-panel">
      <div class="panel-title"><h2>主动技能</h2><span>最高 Lv.${SKILL_MAX_LEVEL}｜结界突破后 Lv.12</span></div>
      <div class="skill-grid">
        ${SKILL_IDS.map((id) => {
          const def = skillDefinition(id);
          const skill = skillState(id);
          const locked = !skill.unlocked;
          const maxed = skill.level >= skillLevelCap(id);

          return `
            <div class="skill-card ${locked ? "locked" : ""}" data-skill-card="${id}" data-skill-level="${skill.level}">
              <strong>${def.name} ${skillLevelProgressText(id, skill)}</strong>
              <span>${locked ? def.unlockText : skillDetailText(id)}</span>
              <span>${locked ? def.effectText : maxed ? "已达到最高等级" : `下一级：${skillNextLevelText(id)}`}</span>
              <button data-upgrade-skill="${id}" ${locked || maxed ? "disabled" : ""}>
                ${locked ? "未解锁" : maxed ? "已满级" : `升级：${skillCostText(id)}`}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function bindSkillButtons() {
  els.panelContent.querySelectorAll("[data-upgrade-skill]").forEach((button) => {
    const run = (event) => {
      event.preventDefault?.();
      event.stopPropagation?.();
      upgradeSkill(button.dataset.upgradeSkill);
    };

    button.addEventListener("pointerdown", run);
  });
}

function devResetProgress() {
  const now = Date.now();
  const button = els.panelContent?.querySelector('[data-action="devResetProgress"]');
  const hint = els.panelContent?.querySelector("#devResetHint");

  if (now > devResetArmedUntil) {
    devResetArmedUntil = now + 3500;

    if (button) {
      button.textContent = "再按一次确认重置";
      button.classList.add("armed");
    }

    if (hint) {
      hint.textContent = "已进入确认状态。3.5秒内再按一次会真正清空进度。";
    }

    pushLog("开发者重置：再次点击确认。");
    renderBattle();
    return;
  }

  try {
    window.localStorage?.removeItem("IdleQuest.WebSave.v1");
  } catch {
    // Storage may be unavailable in some preview contexts.
  }

  state = defaultState();
  state.selectedTab = "character";
  repairState();

  heroCooldown = 0;
  monsterCooldown = 0;
  victoryTimer = 0;
  autosave = 0;
  anim = 0;
  devResetArmedUntil = 0;

  if (typeof bgScrollX !== "undefined") bgScrollX = 0;
  if (typeof midScrollX !== "undefined") midScrollX = 0;
  if (typeof groundScrollX !== "undefined") groundScrollX = 0;

  if (typeof resetSkillRuntime === "function") {
    resetSkillRuntime();
  } else {
    skillCooldowns = {};
    skillEffects = {};
    skillFlashes = {};
    skillFlashTimer = 0;
    skillFlashText = "";
    skillFlashType = "";
  }

  enterWalking("开发者重置：进度已回到初始状态。", false);
  saveState();
  render();
}


function bindAction(action, handler) {
  const button = els.panelContent.querySelector(`[data-action="${action}"]`);
  if (button) button.addEventListener("click", handler);
}

function addQuestProgress(stat, amount = 1) {
  state.questStats = state.questStats || {};
  state.questStats[stat] = Math.max(0, (Number(state.questStats[stat]) || 0) + amount);
}

function recordQuestProgress(stat, value) {
  state.questStats = state.questStats || {};
  state.questStats[stat] = Math.max(Number(state.questStats[stat]) || 0, Number(value) || 0);
}

function questRawProgress(quest) {
  state.questStats = state.questStats || {};

  if (quest.stat === "maxStageCleared") {
    // Use the current reached stage as progress too.
    // Example: if the player is at stage 400, clear100 can be claimed 4 times.
    return Math.max(Number(state.questStats.maxStageCleared) || 0, Number(state.stage) || 1);
  }

  return Math.max(0, Number(state.questStats[quest.stat]) || 0);
}

function questCompletedCount(quest) {
  return Math.floor(questRawProgress(quest) / quest.target);
}

function questClaimedCount(quest) {
  state.claimedQuestCounts = state.claimedQuestCounts || {};
  return Math.max(0, Number(state.claimedQuestCounts[quest.id]) || 0);
}

function questClaimableCount(quest) {
  return Math.max(0, questCompletedCount(quest) - questClaimedCount(quest));
}

function questProgressText(quest) {
  const raw = questRawProgress(quest);
  const claimable = questClaimableCount(quest);
  const current = raw % quest.target;
  const shown = claimable > 0 ? quest.target : current;
  return `${shown}/${quest.target}`;
}

function questCanClaim(quest) {
  return questClaimableCount(quest) > 0;
}


function achievementRawProgress(achievement) {
  state.questStats = state.questStats || {};

  if (achievement.stat === "maxStageCleared") {
    return Math.max(
      Number(state.questStats.maxStageCleared) || 0,
      Math.max(1, Number(state.stage) || 1) - 1
    );
  }

  return Math.max(0, Number(state.questStats[achievement.stat]) || 0);
}

function achievementCompletedCount(achievement) {
  return Math.floor(achievementRawProgress(achievement) / achievement.target);
}

function achievementClaimedCount(achievement) {
  state.claimedAchievementCounts = state.claimedAchievementCounts || {};
  return Math.max(0, Number(state.claimedAchievementCounts[achievement.id]) || 0);
}

function achievementClaimableCount(achievement) {
  return Math.max(0, achievementCompletedCount(achievement) - achievementClaimedCount(achievement));
}

function achievementProgressText(achievement) {
  const raw = achievementRawProgress(achievement);
  const claimable = achievementClaimableCount(achievement);
  const current = raw % achievement.target;
  const shown = claimable > 0 ? achievement.target : current;
  return `${shown}/${achievement.target}`;
}

function openQuestModal() {
  renderQuestModal();
  els.questModal?.classList.remove("hidden");
}

function closeQuestModal() {
  els.questModal?.classList.add("hidden");
}

function renderQuestModal() {
  if (!els.questList) return;

  const questRows = QUESTS.map((quest) => {
    const completed = questCompletedCount(quest);
    const claimed = questClaimedCount(quest);
    const claimable = questClaimableCount(quest);
    const canClaim = claimable > 0;

    return `
      <div class="quest-row">
        <div>
          <strong>${quest.title}</strong>
          <span>进度 ${questProgressText(quest)}｜已完成 ${completed} 次｜已领取 ${claimed} 次｜奖励 ${quest.reward} 钻石</span>
        </div>
        <button data-claim-quest="${quest.id}" ${canClaim ? "" : "disabled"}>
          ${canClaim ? `领取 x${claimable}` : "未完成"}
        </button>
      </div>
    `;
  }).join("");

  const achievementRows = ACHIEVEMENTS.map((achievement) => {
    const completed = achievementCompletedCount(achievement);
    const claimed = achievementClaimedCount(achievement);
    const claimable = achievementClaimableCount(achievement);
    const canClaim = claimable > 0;

    return `
      <div class="quest-row achievement-row">
        <div>
          <strong>${achievement.title}</strong>
          <span>进度 ${achievementProgressText(achievement)}｜累计完成 ${completed} 次｜已领取 ${claimed} 次｜奖励 ${achievement.reward} 钻石</span>
        </div>
        <button data-claim-achievement="${achievement.id}" ${canClaim ? "" : "disabled"}>
          ${canClaim ? `领取 x${claimable}` : "未完成"}
        </button>
      </div>
    `;
  }).join("");

  els.questList.innerHTML = `
    <div class="quest-section-title">任务</div>
    ${questRows}
    <div class="quest-section-title achievement-title">成就</div>
    ${achievementRows}
  `;

  els.questList.querySelectorAll("[data-claim-quest]").forEach((button) => {
    button.addEventListener("click", () => claimQuest(button.dataset.claimQuest));
  });

  els.questList.querySelectorAll("[data-claim-achievement]").forEach((button) => {
    button.addEventListener("click", () => claimAchievement(button.dataset.claimAchievement));
  });
}



function claimQuest(id) {
  const quest = QUESTS.find((entry) => entry.id === id);
  if (!quest) return;

  const claimable = questClaimableCount(quest);
  if (claimable <= 0) return;

  state.claimedQuestCounts = state.claimedQuestCounts || {};
  state.claimedQuestCounts[quest.id] = questClaimedCount(quest) + claimable;

  const reward = quest.reward * claimable;
  state.hero.diamonds = (Number(state.hero.diamonds) || 0) + reward;
  const extraBoxText = grantQuestBoxReward(quest.id, claimable);

  // Keep old array for backward compatibility with existing unlock code / saves.
  state.claimedQuestIDs = Array.isArray(state.claimedQuestIDs) ? state.claimedQuestIDs : [];
  if (!state.claimedQuestIDs.includes(quest.id)) state.claimedQuestIDs.push(quest.id);

  syncSkillUnlocks();
  pushLog(`完成任务：${quest.title} x${claimable}，获得 ${reward} 钻石${extraBoxText ? `，${extraBoxText}` : ""}。`);
  saveState();
  renderQuestModal();
  renderBattle();
}

function claimAchievement(id) {
  const achievement = ACHIEVEMENTS.find((entry) => entry.id === id);
  if (!achievement) return;

  const claimable = achievementClaimableCount(achievement);
  if (claimable <= 0) return;

  state.claimedAchievementCounts = state.claimedAchievementCounts || {};
  state.claimedAchievementCounts[achievement.id] = achievementClaimedCount(achievement) + claimable;

  const reward = achievement.reward * claimable;
  state.hero.diamonds = (Number(state.hero.diamonds) || 0) + reward;
  const extraBoxText = grantAchievementBoxReward(achievement.id, claimable);

  pushLog(`达成成就：${achievement.title} x${claimable}，获得 ${reward} 钻石${extraBoxText ? `，${extraBoxText}` : ""}。`);
  saveState();
  renderQuestModal();
  renderBattle();
}



function statusText() {
  if (state.phase === "walking" && state.canManualAdvance && state.lastFailedStage) {
    return `挂机第 ${state.stage} 关`;
  }
  if (state.phase === "walking") return "挂机中";
  if (state.phase === "fighting") return `战斗 ${Math.max(0, Math.ceil(state.monster.timeLimit - state.combatTimer))}s`;
  if (state.phase === "victory") return "敌人已击败";
  return "已退回";
}

function repairState() {
  // eternalGrowthRepairState
  if (typeof ensureFashionState === "function") ensureFashionState();
  if (Array.isArray(state.inventory)) {
    state.inventory.forEach((item) => {
      if (item?.rarity === "eternal") {
        item.eternalAwakenLevel = Math.max(0, Math.min(5, Number(item.eternalAwakenLevel) || 0));
        item.locked = item.locked ?? true;
      }
    });
  }
  // petSystemRepairState
  if (typeof ensurePetState === "function") ensurePetState();
  // premiumOptimizationRepairState
  state.equipmentViewMode = state.equipmentViewMode === "fashion" ? "fashion" : "gear";
  if (typeof ensureFirstChargeState === "function") ensureFirstChargeState();
  if (typeof ensureLimitedActivityState === "function") ensureLimitedActivityState();
  // premiumFashionRepairState
  if (typeof ensureFirstChargeState === "function") ensureFirstChargeState();
  ensureAdvancedSystems();
  if (!state.inventory || state.inventory.length === 0) state.inventory = starterItems();
  state.inventory.forEach(normalizeEquipment);

  if (!state.equippedIDs) state.equippedIDs = {};
  ["weapon", "armor", "accessory"].forEach((slot) => {
    const exists = state.inventory.some((item) => item.id === state.equippedIDs[slot] && item.slot === slot);
    if (!exists) {
      const best = state.inventory.filter((item) => item.slot === slot).sort((a, b) => score(b) - score(a))[0];
      if (best) state.equippedIDs[slot] = best.id;
    }
  });

  if (!Array.isArray(state.fairies) || state.fairies.length === 0) state.fairies = starterFairies();
  state.fairies.forEach(normalizeFairy);
  if (!state.equippedFairyID || !state.fairies.some((fairy) => fairy.id === state.equippedFairyID)) {
    state.equippedFairyID = state.fairies[0]?.id || "starter-fairy";
  }

  state.sellRarities = { common: true, rare: true, epic: false, legendary: false, ...(state.sellRarities || {}) };
  state.sellBelowEquipped = Boolean(state.sellBelowEquipped);
  state.claimedAreaRewards = { ...(state.claimedAreaRewards || {}) };
  state.fairyReleaseRarities = { common: true, rare: true, epic: false, legendary: false, ...(state.fairyReleaseRarities || {}) };
  state.releaseBelowEquippedFairy = Boolean(state.releaseBelowEquippedFairy);
  if (!["equipment", "fairy"].includes(state.lotteryMode)) state.lotteryMode = "equipment";
  if (!["scoreDesc", "newest"].includes(state.equipmentSort)) state.equipmentSort = "scoreDesc";

  state.inventory = Array.isArray(state.inventory) ? state.inventory : starterItems();
  state.inventory.forEach((item) => {
    normalizeEquipment(item);
    item.locked = Boolean(item.locked);
    recordCodexEquipment(item);
  });

  state.fairies = Array.isArray(state.fairies) ? state.fairies : starterFairies();
  state.fairies.forEach((fairy) => {
    normalizeFairy(fairy);
    fairy.locked = Boolean(fairy.locked);
    recordCodexFairy(fairy);
  });

  state.hero.critRate = Math.max(0, Math.min(CRIT_RATE_MAX, Number(state.hero.critRate) || 0));
  state.hero.critMultiplier = Math.max(
    CRIT_MULTIPLIER_MIN,
    Math.min(CRIT_MULTIPLIER_MAX, Number(state.hero.critMultiplier) || CRIT_MULTIPLIER_MIN)
  );

  state.stage = Math.max(1, Number(state.stage) || 1);
  if (!tabs[state.selectedTab]) state.selectedTab = "character";
  state.monster = makeMonster(state.stage);

  if (!Number.isFinite(state.walkProgress)) state.walkProgress = 0;
  if (!Number.isFinite(state.combatTimer)) state.combatTimer = 0;
  if (!Number.isFinite(state.lotteryPity)) state.lotteryPity = 0;
  if (!Number.isFinite(state.fairyPity)) state.fairyPity = 0;
  if (!Number.isFinite(state.fairyLevel)) state.fairyLevel = fairyProgressLevel();
  if (!["walking", "fighting", "victory"].includes(state.phase)) state.phase = "walking";
  if ((state.phase === "fighting" || state.phase === "victory") && !state.monster) state.monster = makeMonster(state.stage);

  state.hero.hp = Math.min(Math.max(1, state.hero.hp || state.hero.maxHP), totalMaxHP());
}

function loadState() {
  try {
    const data = window.localStorage?.getItem("IdleQuest.WebSave.v1");
    return data ? { ...defaultState(), ...JSON.parse(data) } : defaultState();
  } catch {
    return defaultState();
  }
}

function saveState() {
  state.lastSavedAt = Date.now();
  try {
    window.localStorage?.setItem("IdleQuest.WebSave.v1", JSON.stringify(state));
  } catch {
    // Some preview contexts disable storage; the game should keep running.
  }
}

function pushLog(message) {
  state.eventLog.unshift(message);
  state.eventLog = state.eventLog.slice(0, 4);
}

function slotName(slot) {
  return {
    weapon: "武器",
    armor: "护甲",
    accessory: "饰品"
  }[slot] || slot;
}

function rarityName(rarity) {
  return {
    common: "普通",
    rare: "稀有",
    epic: "史诗",
    legendary: "传说",
    mythic: "神话",
    ancient: "远古",
    stellar: "星耀",
    divine: "神圣",
    eternal: "永恒"
  }[rarity] || rarity;
}

function rollRarity(guaranteedRare, legendaryChance = 0) {
  const safeLegendaryChance = Math.max(0, Math.min(LOTTERY_MAX_LEGENDARY_CHANCE, legendaryChance));
  if (Math.random() < safeLegendaryChance) return "legendary";

  const roll = Math.random();
  if (guaranteedRare) {
    if (roll < 0.25) return "epic";
    return "rare";
  }

  if (roll < 0.08) return "epic";
  if (roll < 0.35) return "rare";
  return "common";
}

function rarityMultiplier(rarity) {
  return {
    common: 1,
    rare: 2,
    epic: 4,
    legendary: 7,
    mythic: 11,
    ancient: 16,
    stellar: 22,
    divine: 30,
    eternal: 40
  }[rarity] || 1;
}

function lotteryPityCount() {
  return Math.max(0, Math.min(LOTTERY_PITY_MAX, Number(state.lotteryPity) || 0));
}

function lotteryLegendaryChance() {
  const progress = lotteryPityCount() / LOTTERY_PITY_MAX;
  return Math.min(
    LOTTERY_MAX_LEGENDARY_CHANCE,
    LOTTERY_BASE_LEGENDARY_CHANCE + (LOTTERY_MAX_LEGENDARY_CHANCE - LOTTERY_BASE_LEGENDARY_CHANCE) * progress
  );
}

function raritySummary(items) {
  const counts = { eternal: 0, divine: 0, stellar: 0, ancient: 0, mythic: 0, legendary: 0, epic: 0, rare: 0, common: 0 };
  items.forEach((item) => {
    if (counts[item.rarity] !== undefined) counts[item.rarity] += 1;
  });
  return ["eternal", "divine", "stellar", "ancient", "mythic", "legendary", "epic", "rare", "common"]
    .filter((rarity) => counts[rarity] > 0)
    .map((rarity) => `${rarityName(rarity)} ${counts[rarity]}`)
    .join("｜") || "暂无装备";
}


function sortedInventoryForDisplay() {
  const equippedIDs = new Set(Object.values(state.equippedIDs || {}));
  const list = [...state.inventory];

  if (state.equipmentSort === "newest") {
    return list;
  }

  return list.sort((a, b) => {
    const equippedA = equippedIDs.has(a.id) ? 1 : 0;
    const equippedB = equippedIDs.has(b.id) ? 1 : 0;

    if (equippedA !== equippedB) return equippedB - equippedA;

    const scoreDiff = score(b) - score(a);
    if (scoreDiff !== 0) return scoreDiff;

    const rarityDiff = rarityRank(b.rarity) - rarityRank(a.rarity);
    if (rarityDiff !== 0) return rarityDiff;

    return String(b.id).localeCompare(String(a.id));
  });
}

function setEquipmentSort(sortMode) {
  state.equipmentSort = sortMode === "newest" ? "newest" : "scoreDesc";
  saveState();
  renderPanel();
}

function equipmentSummary() {
  const equipped = equippedItems();
  return `当前装备 ${equipped.length}/3｜${raritySummary(equipped)}｜装备战力 ${equipped.reduce((sum, item) => sum + score(item), 0)}｜${eternalResonanceSummary()}`;
}



function lotteryPoolSummary() {
  const legendaryRate = Math.round(lotteryLegendaryChance() * 100);
  return `传说 ${legendaryRate}% / 史诗、稀有、普通合计 ${100 - legendaryRate}%`;
}

function rarityRank(rarity) {
  return {
    common: 1,
    rare: 2,
    epic: 3,
    legendary: 4,
    mythic: 5,
    ancient: 6,
    stellar: 7,
    divine: 8,
    eternal: 9
  }[rarity] || 1;
}

function fairyPityCount() {
  return Math.max(0, Math.min(FAIRY_PITY_MAX, Number(state.fairyPity) || 0));
}

function fairyLegendaryChance() {
  const progress = fairyPityCount() / FAIRY_PITY_MAX;
  return Math.min(
    FAIRY_MAX_LEGENDARY_CHANCE,
    FAIRY_BASE_LEGENDARY_CHANCE + (FAIRY_MAX_LEGENDARY_CHANCE - FAIRY_BASE_LEGENDARY_CHANCE) * progress
  );
}

function setLotteryMode(mode) {
  state.lotteryMode = mode === "fairy" ? "fairy" : "equipment";
  saveState();
  renderPanel();
}

function rarityFilterButtons(filters, dataName) {
  return ["common", "rare", "epic", "legendary"].map((rarity) => {
    const active = filters?.[rarity];
    const attr = dataName === "sell-rarity" ? "data-sell-rarity" : "data-fairy-release-rarity";
    return `<button class="filter-pill ${active ? "active" : ""}" ${attr}="${rarity}">${rarityName(rarity)}</button>`;
  }).join("");
}

function fairyPoolSummary() {
  const legendaryRate = Math.round(fairyLegendaryChance() * 100);
  return `精灵奖池：传说 ${legendaryRate}% / 史诗、稀有、普通合计 ${100 - legendaryRate}%`;
}

function toggleSellBelowEquipped() {
  state.sellBelowEquipped = !state.sellBelowEquipped;
  saveState();
  renderPanel();
}

function toggleReleaseBelowEquippedFairy() {
  state.releaseBelowEquippedFairy = !state.releaseBelowEquippedFairy;
  saveState();
  renderPanel();
}

function equippedItemForSlot(slot) {
  return state.inventory.find((item) => item.id === state.equippedIDs?.[slot]) || null;
}

function isBelowCurrentEquippedItem(item) {
  const current = equippedItemForSlot(item.slot);
  if (!current) return false;
  return score(item) < score(current);
}

function isBelowEquippedFairy(fairy) {
  const current = equippedFairy();
  if (!current) return false;
  return fairyInitialScore(fairy) < fairyInitialScore(current);
}

function sellValue(item) {
  return Math.max(3, Math.floor(score(item) * 1.2 + rarityRank(item.rarity) * 8));
}

function toggleSellRarity(rarity) {
  state.sellRarities[rarity] = !state.sellRarities[rarity];
  saveState();
  renderPanel();
}

function sellFilteredEquipment() {
  autoEquipBestGearAndSellRest();
}


function generateFairy(options = {}) {
  const rarity = rollRarity(true, Number(options.legendaryChance) || 0);
  const mult = rarityMultiplier(rarity);
  const quality = 85 + Math.floor(Math.random() * 31);
  const qualityRate = quality / 100;
  const archetype = pick([
    { name: "灯狐", attack: 4, defense: 1, maxHP: 12, critRate: 0.005 },
    { name: "青焰灵", attack: 6, defense: 0, maxHP: 8, critRate: 0.012 },
    { name: "月兔精", attack: 2, defense: 2, maxHP: 24, critRate: 0.004 },
    { name: "樱羽灵", attack: 3, defense: 3, maxHP: 18, critRate: 0.006 },
    { name: "星砂童子", attack: 5, defense: 1, maxHP: 14, critRate: 0.009 }
  ]);

  const prefix = {
    common: ["小", "白", "新生"],
    rare: ["灵纹", "月影", "青焰"],
    epic: ["狐火", "星霜", "御神"],
    legendary: ["九尾", "天照", "神乐", "星见"],
    mythic: ["神话", "天狐", "日轮"],
    ancient: ["远古", "荒魂", "古神"],
    stellar: ["星耀", "星河", "月读"],
    divine: ["神圣", "御灵", "天津"],
    eternal: ["永恒", "终焉", "创世"]
  }[rarity] || ["小"];

  const fairy = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: `${pick(prefix)}${archetype.name}`,
    rarity,
    level: 1,
    quality,
    attack: Math.ceil(archetype.attack * mult * qualityRate),
    defense: Math.ceil(archetype.defense * mult * qualityRate),
    maxHP: Math.ceil(archetype.maxHP * mult * qualityRate),
    critRate: archetype.critRate * mult,
    passive: fairyPassiveByRarity(rarity),
    source: options.source || "lottery"
  };

  fairy.initialScore = fairyBaseScore(fairy);
  recordCodexFairy(fairy);
  return fairy;
}



function normalizeEquipment(item) {
  item.rarity = item.rarity || "common";
  item.quality = item.quality || 100;
  item.attack = Number(item.attack) || 0;
  item.defense = Number(item.defense) || 0;
  item.maxHP = Number(item.maxHP) || 0;
  item.critRate = Number(item.critRate) || 0;
  item.stageFound = item.stageFound || 1;
  item.source = item.source || "drop";
  item.affixes = normalizeEquipmentAffixes(item);
}



function normalizeFairy(fairy) {
  fairy.rarity = fairy.rarity || "common";
  fairy.level = Math.max(1, Number(fairy.level) || 1);
  fairy.quality = fairy.quality || 100;
  fairy.attack = Number(fairy.attack) || 0;
  fairy.defense = Number(fairy.defense) || 0;
  fairy.maxHP = Number(fairy.maxHP) || 0;
  fairy.critRate = Number(fairy.critRate) || 0;
  fairy.source = fairy.source || "lottery";
  fairy.passive = normalizeFairyPassive(fairy);

  if (!Number.isFinite(Number(fairy.initialScore))) {
    fairy.initialScore = fairyBaseScore(fairy);
  }
}



function equippedFairy() {
  return (state.fairies || []).find((fairy) => fairy.id === state.equippedFairyID) || null;
}


function fairyLevelRate(fairy) {
  return 1 + ((fairy?.level || 1) - 1) * 0.24;
}

function equippedFairyBonus() {
  const fairy = equippedFairy();
  if (!fairy) return { attack: 0, defense: 0, maxHP: 0, critRate: 0 };
  const rate = fairyLevelRate(fairy);
  return {
    attack: Math.floor((fairy.attack || 0) * rate),
    defense: Math.floor((fairy.defense || 0) * rate),
    maxHP: Math.floor((fairy.maxHP || 0) * rate),
    critRate: (fairy.critRate || 0) * rate
  };
}

function fairyBonusLine(fairy) {
  if (!fairy) return "无加成";
  const rate = fairyLevelRate(fairy);
  const parts = [];
  const attack = Math.floor((fairy.attack || 0) * rate);
  const defense = Math.floor((fairy.defense || 0) * rate);
  const maxHP = Math.floor((fairy.maxHP || 0) * rate);
  const critRate = (fairy.critRate || 0) * rate;
  if (attack > 0) parts.push(`攻击 +${attack}`);
  if (defense > 0) parts.push(`防御 +${defense}`);
  if (maxHP > 0) parts.push(`生命 +${maxHP}`);
  if (critRate > 0) parts.push(`暴击 +${Math.round(critRate * 100)}%`);
  return parts.join("  ") || "无加成";
}

function fairyBaseScore(fairy) {
  return Math.floor(
    (fairy.attack || 0) * 6
    + (fairy.defense || 0) * 5
    + Math.floor((fairy.maxHP || 0) / 4)
    + Math.floor((fairy.critRate || 0) * 220)
    + 8
  );
}

function fairyInitialScore(fairy) {
  const saved = Number(fairy?.initialScore);
  return Number.isFinite(saved) ? saved : fairyBaseScore(fairy);
}

function fairyScore(fairy) {
  return fairyInitialScore(fairy)
    + Math.max(0, (fairy.level || 1) - 1) * 8
    + rarityRank(fairy.rarity) * 4;
}



function fairySummary() {
  const fairy = equippedFairy();
  if (!fairy) return "当前没有出战精灵";
  return `出战：${fairy.name} Lv.${fairy.level || 1}｜${rarityName(fairy.rarity)}｜${fairyBonusLine(fairy)}｜${fairyPassiveText(fairy)}｜精灵战力 ${fairyScore(fairy)}`;
}



function fairyProgressLevel() {
  return Math.max(0, (equippedFairy()?.level || 1) - 1);
}

function fairyReleaseValue(fairy) {
  return Math.max(1, rarityRank(fairy.rarity) * 2 + (fairy.level || 1) - 1 + Math.floor((fairy.quality || 100) / 50));
}

function fairyCard(fairy, equipped) {
  if (!fairy) return `<div class="item rarity-card rarity-card-empty"><span>空位</span><strong>未召唤</strong></div>`;

  const locked = isFairyLocked(fairy);

  return `
    <div class="item fairy-item ${rarityCardClass(fairy.rarity)} ${equipped ? "equipped-card" : ""} ${locked ? "locked-card" : ""}">
      <div class="fairy-top">
        <div class="fairy-avatar fairy-avatar-${fairy.rarity}">
          <span>${fairyAvatarText(fairy.rarity)}</span>
        </div>
        <div class="fairy-main">
          <div class="rarity-card-head">
            <span>Lv.${fairy.level || 1} · 评分 ${fairyScore(fairy)} · 初始 ${fairyInitialScore(fairy)}</span>
            <em class="rarity-badge rarity-badge-${fairy.rarity}">${rarityName(fairy.rarity)}</em>
          </div>
          <div class="card-title-row">
            <strong>${escapeHTML(fairy.name)}</strong>
            <button class="lock-button ${locked ? "locked" : ""}" data-lock-fairy="${fairy.id}" type="button">${locked ? "锁定" : "未锁"}</button>
          </div>
        </div>
      </div>

      <span>${fairyBonusLine(fairy)}</span>
      <span class="fairy-passive-line">${fairyPassiveText(fairy)}</span>
      <span>品质 ${fairy.quality || 100}% · 放生 ${fairyReleaseValue(fairy)} 碎片</span>
      ${equipped ? `<span class="equipped-label">当前出战</span>` : `<span>${locked ? "已锁定｜不会被一键放生" : "未出战｜一键出战会自动判断是否保留"}</span>`}
    </div>
  `;
}





function equipFairy(id) {
  const fairy = (state.fairies || []).find((entry) => entry.id === id);
  if (!fairy) return;

  const previous = equippedFairy();
  inheritFairyProgress(previous, fairy);

  state.equippedFairyID = fairy.id;
  state.hero.hp = Math.min(state.hero.hp, totalMaxHP());
  pushLog(`${fairy.name} 开始出战，并继承原精灵等级。`);
  saveState();
  render();
}


function releaseFairy(id) {
  const fairy = (state.fairies || []).find((entry) => entry.id === id);
  if (!fairy || fairy.id === state.equippedFairyID) return pushLog("出战精灵不能放生。");
  const shards = fairyReleaseValue(fairy);
  state.fairies = state.fairies.filter((entry) => entry.id !== id);
  state.hero.spiritShards += shards;
  pushLog(`放生 ${fairy.name}，获得 ${shards} 个精灵碎片。`);
  saveState();
  render();
}

function toggleFairyReleaseRarity(rarity) {
  state.fairyReleaseRarities[rarity] = !state.fairyReleaseRarities[rarity];
  saveState();
  renderPanel();
}

function releaseFilteredFairies() {
  autoEquipBestFairyAndReleaseRest();
}


function statLine(item) {
  const parts = [];
  const attack = itemAttack(item);
  const defense = itemDefense(item);
  const maxHP = itemMaxHP(item);
  const critRate = itemCritRate(item);

  if (attack > 0) parts.push(`攻击 +${attack}`);
  if (defense > 0) parts.push(`防御 +${defense}`);
  if (maxHP > 0) parts.push(`生命 +${maxHP}`);
  if (critRate > 0) parts.push(`暴击 +${Math.round(critRate * 100)}%`);
  return parts.join("  ") || "无属性";
}

function score(item) {
  const affixScore = normalizeEquipmentAffixes(item).reduce((sum, affix) => {
    const weight = {
      attackPercent: 120,
      hpPercent: 90,
      critDamagePercent: 110,
      goldPercent: 70,
      bossDamagePercent: 100,
      skillCooldownPercent: 130,
      lifeStealPercent: 260,
      foxfireDamagePercent: 100
    }[affix.type] || 80;

    return sum + Math.floor((Number(affix.value) || 0) * weight);
  }, 0);

  return itemAttack(item) * 6
    + itemDefense(item) * 5
    + Math.floor(itemMaxHP(item) / 6)
    + Math.floor(itemCritRate(item) * 180)
    + affixScore;
}



function percent(current, max) {
  return Math.max(0, Math.min(100, (current / Math.max(1, max)) * 100));
}

function durationText(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}小时${minutes}分钟` : `${Math.max(1, minutes)}分钟`;
}

function pick(values) {
  return values[Math.floor(Math.random() * values.length)];
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
