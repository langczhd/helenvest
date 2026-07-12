import type { Battle } from "@/types";

// 中国历史 24 场经典战役数据（夏商周 ~ 清）
// 坐标范围：x∈[0,800], y∈[0,500]

export const battles: Battle[] = [
  // ==================== 1. 牧野之战 ====================
  {
    id: "battle-muye",
    name: "牧野之战",
    dynasty: "夏商周",
    date: "约公元前1046年",
    factions: [
      { name: "周联军", color: "#d4af37", leader: "周武王姬发", army: 50000 },
      { name: "商朝", color: "#8b0000", leader: "商纣王帝辛", army: 170000 },
    ],
    places: [
      { name: "牧野", x: 400, y: 250, desc: "主战场" },
      { name: "朝歌", x: 600, y: 200, desc: "商都" },
      { name: "镐京", x: 170, y: 290, desc: "周都" },
      { name: "孟津", x: 280, y: 330, desc: "渡河处" },
    ],
    figures: [
      { name: "周武王", role: "周军统帅", faction: 0, desc: "姬发，周文王之子，率军伐商" },
      { name: "姜子牙", role: "周军师", faction: 0, desc: "吕尚，字子牙，辅佐武王伐纣" },
      { name: "商纣王", role: "商朝君主", faction: 1, desc: "帝辛，商末代君主，兵败自焚" },
    ],
    regions: [
      { name: "周军阵地", faction: 0, points: [[150, 200], [300, 200], [300, 350], [150, 350]] },
      { name: "商军阵地", faction: 1, points: [[450, 170], [630, 170], [630, 340], [450, 340]] },
      { name: "牧野战场", faction: 1, points: [[330, 220], [430, 220], [430, 300], [330, 300]] },
    ],
    units: [
      { id: "muye-g1", type: "general", faction: 0, name: "周武王", count: 5000, position: [220, 270] },
      { id: "muye-c1", type: "cavalry", faction: 0, name: "周战车", count: 3000, position: [200, 230] },
      { id: "muye-i1", type: "infantry", faction: 0, name: "虎贲军", count: 20000, position: [240, 310] },
      { id: "muye-g2", type: "general", faction: 1, name: "商纣王", count: 20000, position: [540, 250] },
      { id: "muye-i2", type: "infantry", faction: 1, name: "商禁卫", count: 50000, position: [560, 300] },
      { id: "muye-i3", type: "infantry", faction: 1, name: "奴隶战俘", count: 100000, position: [580, 210] },
    ],
    moves: [
      { step: 0, title: "周军东进", desc: "武王率军渡孟津，会合八百诸侯，向朝歌推进", unitMoves: [
        { unitId: "muye-g1", to: [320, 270] }, { unitId: "muye-c1", to: [310, 235] }, { unitId: "muye-i1", to: [330, 310] },
      ] },
      { step: 1, title: "牧野誓师", desc: "周军列阵牧野，作《牧誓》告谕三军", unitMoves: [
        { unitId: "muye-g2", to: [500, 250] }, { unitId: "muye-i2", to: [520, 300] }, { unitId: "muye-i3", to: [510, 215] },
      ] },
      { step: 2, title: "前徒倒戈", desc: "商军中奴隶战俘临阵倒戈，为周军开路", unitMoves: [
        { unitId: "muye-c1", to: [400, 230] }, { unitId: "muye-i3", to: [470, 220] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "纣王自焚", desc: "商军大溃，纣王逃回朝歌，登鹿台自焚，商亡", unitMoves: [
        { unitId: "muye-g2", to: [600, 200] }, { unitId: "muye-i2", to: [570, 290] }, { unitId: "muye-g1", to: [430, 260] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "孟津之誓", desc: "武王在孟津大会诸侯，诸侯不期而会者八百" },
      { step: 1, title: "牧野誓师", desc: "武王作《牧誓》，列数纣王罪状，激励三军" },
      { step: 2, title: "前徒倒戈", desc: "商军前排奴隶战俘倒戈反攻，商阵大乱" },
      { step: 3, title: "鹿台自焚", desc: "纣王败归朝歌，登鹿台自焚而死，商朝灭亡" },
    ],
    analysis: {
      strengthCompare: "周军约5万，商军号称17万（多为奴隶战俘），数量上周居劣势",
      terrain: "牧野地处朝歌南郊，地势开阔，利于车战",
      tactics: "姜子牙以精锐突击，利用商军内部矛盾促成倒戈",
      keyPoint: "奴隶战俘临阵倒戈是周军以少胜多的关键",
      result: "周军大胜，商纣王自焚，西周建立，开启八百年周朝",
    },
  },

  // ==================== 2. 城濮之战 ====================
  {
    id: "battle-chengpu",
    name: "城濮之战",
    dynasty: "春秋战国",
    date: "公元前632年",
    factions: [
      { name: "晋军", color: "#d4af37", leader: "晋文公重耳", army: 70000 },
      { name: "楚军", color: "#8b0000", leader: "令尹成得臣", army: 100000 },
    ],
    places: [
      { name: "城濮", x: 380, y: 230, desc: "主战场" },
      { name: "陶丘", x: 520, y: 200, desc: "楚军来路" },
      { name: "晋营", x: 220, y: 260, desc: "晋军驻地" },
      { name: "楚营", x: 560, y: 250, desc: "楚军驻地" },
    ],
    figures: [
      { name: "晋文公", role: "晋军统帅", faction: 0, desc: "重耳，春秋五霸之一" },
      { name: "先轸", role: "晋中军将", faction: 0, desc: "晋军实际指挥，谋略过人" },
      { name: "成得臣", role: "楚令尹", faction: 1, desc: "字子玉，刚愎自用，兵败自杀" },
    ],
    regions: [
      { name: "晋军阵地", faction: 0, points: [[160, 200], [320, 200], [320, 320], [160, 320]] },
      { name: "楚军阵地", faction: 1, points: [[440, 180], [620, 180], [620, 310], [440, 310]] },
      { name: "城濮战场", faction: 1, points: [[340, 210], [420, 210], [420, 290], [340, 290]] },
    ],
    units: [
      { id: "chpu-g1", type: "general", faction: 0, name: "晋文公", count: 7000, position: [230, 260] },
      { id: "chpu-c1", type: "cavalry", faction: 0, name: "晋车骑", count: 15000, position: [210, 225] },
      { id: "chpu-i1", type: "infantry", faction: 0, name: "晋中军", count: 48000, position: [250, 295] },
      { id: "chpu-g2", type: "general", faction: 1, name: "成得臣", count: 10000, position: [540, 240] },
      { id: "chpu-i2", type: "infantry", faction: 1, name: "楚左军", count: 40000, position: [510, 290] },
      { id: "chpu-i3", type: "infantry", faction: 1, name: "楚右军", count: 50000, position: [570, 200] },
    ],
    moves: [
      { step: 0, title: "退避三舍", desc: "晋文公履行诺言，退避三舍以报楚恩，实则诱敌", unitMoves: [
        { unitId: "chpu-g1", to: [280, 260] }, { unitId: "chpu-c1", to: [270, 225] }, { unitId: "chpu-i1", to: [295, 295] },
      ] },
      { step: 1, title: "诱敌深入", desc: "胥臣以虎皮蒙马突击楚右军，楚军追击中伏", unitMoves: [
        { unitId: "chpu-c1", to: [330, 240] }, { unitId: "chpu-i3", to: [490, 210] },
      ] },
      { step: 2, title: "击溃右翼", desc: "晋军夹击楚右军，楚右军溃败，楚阵动摇", unitMoves: [
        { unitId: "chpu-c1", to: [450, 215] }, { unitId: "chpu-i1", to: [390, 285] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "楚军溃败", desc: "成得臣见大势已去，下令撤退，退至连谷自杀", unitMoves: [
        { unitId: "chpu-g2", to: [580, 250] }, { unitId: "chpu-i2", to: [560, 290] }, { unitId: "chpu-i3", to: [600, 200] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "退避三舍", desc: "晋文公以信义为名后退九十里，实为诱敌之计" },
      { step: 1, title: "胥臣蒙马", desc: "胥臣以虎皮蒙战马突击，楚右军惊溃" },
      { step: 2, title: "夹击右翼", desc: "晋上中下三军配合，先歼楚右军陈蔡之师" },
      { step: 3, title: "子玉自杀", desc: "成得臣兵败退守，受楚王责问，自刎于连谷" },
    ],
    analysis: {
      strengthCompare: "晋军约7万，楚军约10万，晋处劣势",
      terrain: "城濮地处卫地，平原利于车骑机动",
      tactics: "退避三舍诱敌，集中兵力各个击破，先弱后强",
      keyPoint: "先击溃由陈蔡组成的楚右翼弱军，动摇楚军整体",
      result: "晋军大胜，晋文公称霸，开启晋国百年霸业",
    },
  },

  // ==================== 3. 长平之战 ====================
  {
    id: "battle-changping",
    name: "长平之战",
    dynasty: "春秋战国",
    date: "公元前260年",
    factions: [
      { name: "秦军", color: "#8b0000", leader: "武安君白起", army: 600000 },
      { name: "赵军", color: "#d4af37", leader: "将军赵括", army: 450000 },
    ],
    places: [
      { name: "长平", x: 380, y: 240, desc: "主战场" },
      { name: "丹河", x: 300, y: 250, desc: "天然防线" },
      { name: "赵壁", x: 220, y: 230, desc: "赵军营垒" },
      { name: "秦营", x: 540, y: 250, desc: "秦军大营" },
    ],
    figures: [
      { name: "白起", role: "秦军主将", faction: 0, desc: "秦国名将，封武安君，战神之称" },
      { name: "王龁", role: "秦军副将", faction: 0, desc: "前期主将，后辅佐白起" },
      { name: "赵括", role: "赵军主将", faction: 1, desc: "赵奢之子，纸上谈兵，战死长平" },
      { name: "廉颇", role: "赵军前将", faction: 1, desc: "前期固守长平，后被替换" },
    ],
    regions: [
      { name: "秦军阵地", faction: 0, points: [[460, 180], [620, 180], [620, 320], [460, 320]] },
      { name: "赵军阵地", faction: 1, points: [[150, 190], [310, 190], [310, 330], [150, 330]] },
      { name: "长平战场", faction: 1, points: [[320, 210], [440, 210], [440, 300], [320, 300]] },
    ],
    units: [
      { id: "chpg-g1", type: "general", faction: 0, name: "白起", count: 60000, position: [530, 250] },
      { id: "chpg-c1", type: "cavalry", faction: 0, name: "秦轻骑", count: 100000, position: [510, 210] },
      { id: "chpg-i1", type: "infantry", faction: 0, name: "秦主力", count: 440000, position: [550, 290] },
      { id: "chpg-g2", type: "general", faction: 1, name: "赵括", count: 45000, position: [230, 250] },
      { id: "chpg-i2", type: "infantry", faction: 1, name: "赵军", count: 405000, position: [250, 290] },
      { id: "chpg-i3", type: "infantry", faction: 1, name: "赵壁守军", count: 100000, position: [200, 210] },
    ],
    moves: [
      { step: 0, title: "赵括出击", desc: "赵括代廉颇，弃壁垒主动出击，渡丹河攻秦", unitMoves: [
        { unitId: "chpg-g2", to: [320, 250] }, { unitId: "chpg-i2", to: [340, 285] }, { unitId: "chpg-i3", to: [260, 215] },
      ] },
      { step: 1, title: "秦军迂回", desc: "白起以轻骑穿插至赵军后方，断其粮道归路", unitMoves: [
        { unitId: "chpg-c1", to: [260, 200] }, { unitId: "chpg-i1", to: [480, 290] },
      ] },
      { step: 2, title: "分割包围", desc: "秦军完成合围，赵括被围于长平，粮尽援绝", unitMoves: [
        { unitId: "chpg-g1", to: [420, 250] }, { unitId: "chpg-i1", to: [420, 290] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "坑杀赵卒", desc: "赵括突围战死，四十万赵军降后被坑杀，赵衰", unitMoves: [
        { unitId: "chpg-g2", to: [360, 250] }, { unitId: "chpg-i2", to: [370, 290] }, { unitId: "chpg-i3", to: [300, 215] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "廉颇固守", desc: "廉颇筑垒坚守，秦军久攻不下，行反间计" },
      { step: 1, title: "赵括代将", desc: "赵王中计，以赵括代廉颇，赵括改守为攻" },
      { step: 2, title: "白起包围", desc: "白起以奇兵断赵归路，分割包围赵军" },
      { step: 3, title: "坑杀降卒", desc: "赵括战死，四十万赵卒被坑杀，赵国元气大伤" },
    ],
    analysis: {
      strengthCompare: "秦军约60万，赵军约45万，秦略占优",
      terrain: "长平多山，丹河为天然屏障，利于围歼",
      tactics: "白起以佯败诱敌，轻骑迂回断后，分割包围",
      keyPoint: "断赵军粮道归路，使四十万赵军被困断粮",
      result: "秦军全歼赵军，赵国元气大伤，六国再难抗秦",
    },
  },

  // ==================== 4. 巨鹿之战 ====================
  {
    id: "battle-julu",
    name: "巨鹿之战",
    dynasty: "秦",
    date: "公元前207年",
    factions: [
      { name: "楚军", color: "#d4af37", leader: "上将军项羽", army: 50000 },
      { name: "秦军", color: "#8b0000", leader: "将军王离", army: 400000 },
    ],
    places: [
      { name: "巨鹿", x: 380, y: 220, desc: "被围之城" },
      { name: "漳河", x: 250, y: 240, desc: "渡河处" },
      { name: "秦营", x: 540, y: 230, desc: "王离军营" },
      { name: "棘原", x: 600, y: 290, desc: "章邯驻军" },
    ],
    figures: [
      { name: "项羽", role: "楚军统帅", faction: 0, desc: "楚国贵族，破釜沉舟大破秦军" },
      { name: "章邯", role: "秦军主将", faction: 1, desc: "秦末名将，后降楚" },
      { name: "王离", role: "秦军将领", faction: 1, desc: "率长城军围巨鹿，兵败被俘" },
    ],
    regions: [
      { name: "楚军阵地", faction: 0, points: [[150, 200], [300, 200], [300, 320], [150, 320]] },
      { name: "秦军阵地", faction: 1, points: [[440, 180], [630, 180], [630, 320], [440, 320]] },
      { name: "巨鹿城", faction: 1, points: [[350, 200], [420, 200], [420, 250], [350, 250]] },
    ],
    units: [
      { id: "julu-g1", type: "general", faction: 0, name: "项羽", count: 30000, position: [230, 240] },
      { id: "julu-c1", type: "cavalry", faction: 0, name: "楚骑兵", count: 10000, position: [210, 210] },
      { id: "julu-i1", type: "infantry", faction: 0, name: "楚步卒", count: 10000, position: [250, 275] },
      { id: "julu-g2", type: "general", faction: 1, name: "王离", count: 200000, position: [490, 260] },
      { id: "julu-i2", type: "infantry", faction: 1, name: "长城军", count: 200000, position: [530, 230] },
      { id: "julu-i3", type: "infantry", faction: 1, name: "章邯军", count: 200000, position: [580, 290] },
    ],
    moves: [
      { step: 0, title: "破釜沉舟", desc: "项羽渡漳水，沉船破釜，示士卒必死决心", unitMoves: [
        { unitId: "julu-g1", to: [290, 240] }, { unitId: "julu-c1", to: [280, 215] }, { unitId: "julu-i1", to: [300, 275] },
      ] },
      { step: 1, title: "九战九捷", desc: "楚军无不以一当十，九战大破秦军，解巨鹿之围", unitMoves: [
        { unitId: "julu-g1", to: [400, 235] }, { unitId: "julu-c1", to: [420, 220] }, { unitId: "julu-i1", to: [380, 275] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 2, title: "围困王离", desc: "楚军猛攻王离军，诸侯军亦从壁上出击", unitMoves: [
        { unitId: "julu-g1", to: [480, 255] }, { unitId: "julu-i1", to: [450, 275] }, { unitId: "julu-c1", to: [460, 225] },
      ] },
      { step: 3, title: "秦军覆灭", desc: "王离被俘，长城军覆灭，章邯退守后降", unitMoves: [
        { unitId: "julu-g2", to: [530, 250] }, { unitId: "julu-i2", to: [560, 230] }, { unitId: "julu-i3", to: [590, 290] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "破釜沉舟", desc: "项羽渡河后沉船破釜，带三日粮，示必死之心" },
      { step: 1, title: "作壁上观", desc: "诸侯军惧秦，皆作壁上观，楚军独战秦师" },
      { step: 2, title: "一以当十", desc: "楚军呼声动天，无不以一当十，秦军九战九败" },
      { step: 3, title: "王离被俘", desc: "王离兵败被俘，长城军覆灭，秦主力尽丧" },
    ],
    analysis: {
      strengthCompare: "楚军约5万，秦军约40万，楚处绝对劣势",
      terrain: "巨鹿城下平原，漳水为楚军进兵通道",
      tactics: "破釜沉舟激发死战之心，集中兵力猛攻一点",
      keyPoint: "置之死地而后生，激发士卒以一当十的战力",
      result: "楚军大胜，秦主力尽丧，秦朝名存实亡",
    },
  },

  // ==================== 5. 垓下之战 ====================
  {
    id: "battle-chu-han",
    name: "垓下之战",
    dynasty: "汉",
    date: "公元前202年",
    factions: [
      { name: "汉军", color: "#d4af37", leader: "汉王刘邦", army: 600000 },
      { name: "楚军", color: "#8b0000", leader: "西楚霸王项羽", army: 100000 },
    ],
    places: [
      { name: "垓下", x: 380, y: 230, desc: "最后战场" },
      { name: "乌江", x: 640, y: 260, desc: "项羽自刎处" },
      { name: "汉营", x: 230, y: 250, desc: "汉军大营" },
      { name: "楚营", x: 450, y: 240, desc: "楚军营垒" },
    ],
    figures: [
      { name: "刘邦", role: "汉王", faction: 0, desc: "汉军统帅，后建立汉朝" },
      { name: "韩信", role: "汉军主将", faction: 0, desc: "兵仙，设十面埋伏围项羽" },
      { name: "项羽", role: "西楚霸王", faction: 1, desc: "楚军统帅，乌江自刎" },
    ],
    regions: [
      { name: "汉军阵地", faction: 0, points: [[160, 200], [320, 200], [320, 320], [160, 320]] },
      { name: "楚军阵地", faction: 1, points: [[400, 200], [520, 200], [520, 310], [400, 310]] },
      { name: "垓下战场", faction: 1, points: [[340, 215], [430, 215], [430, 290], [340, 290]] },
    ],
    units: [
      { id: "gaxia-g1", type: "general", faction: 0, name: "韩信", count: 100000, position: [240, 250] },
      { id: "gaxia-c1", type: "cavalry", faction: 0, name: "汉骑", count: 50000, position: [220, 215] },
      { id: "gaxia-i1", type: "infantry", faction: 0, name: "汉军", count: 450000, position: [260, 290] },
      { id: "gaxia-g2", type: "general", faction: 1, name: "项羽", count: 30000, position: [450, 240] },
      { id: "gaxia-c2", type: "cavalry", faction: 1, name: "楚骑", count: 20000, position: [470, 210] },
      { id: "gaxia-i2", type: "infantry", faction: 1, name: "楚军", count: 50000, position: [460, 280] },
    ],
    moves: [
      { step: 0, title: "十面埋伏", desc: "韩信设十面埋伏，层层诱击楚军", unitMoves: [
        { unitId: "gaxia-g1", to: [300, 250] }, { unitId: "gaxia-c1", to: [300, 220] }, { unitId: "gaxia-i1", to: [310, 290] },
      ] },
      { step: 1, title: "四面楚歌", desc: "汉军夜唱楚歌，瓦解楚军斗志，楚卒皆泣", unitMoves: [
        { unitId: "gaxia-i1", to: [380, 290] }, { unitId: "gaxia-c1", to: [400, 225] }, { unitId: "gaxia-g1", to: [360, 250] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 2, title: "霸王突围", desc: "项羽率八百骑趁夜突围，汉军骑兵追击", unitMoves: [
        { unitId: "gaxia-g2", to: [540, 245] }, { unitId: "gaxia-c2", to: [560, 225] }, { unitId: "gaxia-i2", to: [400, 285] },
      ] },
      { step: 3, title: "乌江自刎", desc: "项羽至乌江，自刎而死，楚汉战争结束", unitMoves: [
        { unitId: "gaxia-g2", to: [640, 260] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "十面埋伏", desc: "韩信布下十面埋伏阵，层层设伏诱击楚军" },
      { step: 1, title: "四面楚歌", desc: "张良教汉军夜唱楚歌，楚军思乡，斗志瓦解" },
      { step: 2, title: "垓下突围", desc: "项羽率八百骑突围，迷路陷大泽，仅余二十八骑" },
      { step: 3, title: "乌江自刎", desc: "项羽拒渡乌江，自刎而死，楚汉战争终结" },
    ],
    analysis: {
      strengthCompare: "汉军约60万，楚军约10万，汉占绝对优势",
      terrain: "垓下平原，利于汉军大兵团合围",
      tactics: "十面埋伏层层设伏，四面楚歌攻心瓦解",
      keyPoint: "以心理战瓦解楚军斗志，使项羽军心崩溃",
      result: "汉军全胜，项羽自刎，刘邦建立西汉",
    },
  },

  // ==================== 6. 官渡之战 ====================
  {
    id: "battle-guandu",
    name: "官渡之战",
    dynasty: "魏晋南北朝",
    date: "建安五年（200年）",
    factions: [
      { name: "曹军", color: "#d4af37", leader: "司空曹操", army: 30000 },
      { name: "袁军", color: "#8b0000", leader: "大将军袁绍", army: 110000 },
    ],
    places: [
      { name: "官渡", x: 360, y: 230, desc: "主战场" },
      { name: "乌巢", x: 540, y: 200, desc: "袁军粮仓" },
      { name: "曹营", x: 230, y: 250, desc: "曹军大营" },
      { name: "袁营", x: 460, y: 250, desc: "袁军大营" },
    ],
    figures: [
      { name: "曹操", role: "曹军统帅", faction: 0, desc: "迎汉献帝，挟天子以令诸侯" },
      { name: "荀攸", role: "曹军谋士", faction: 0, desc: "献奇袭乌巢之计" },
      { name: "袁绍", role: "袁军统帅", faction: 1, desc: "四世三公，兵多而不用命" },
      { name: "淳于琼", role: "袁军守将", faction: 1, desc: "守乌巢粮仓，嗜酒误事" },
    ],
    regions: [
      { name: "曹军阵地", faction: 0, points: [[150, 200], [310, 200], [310, 320], [150, 320]] },
      { name: "袁军阵地", faction: 1, points: [[410, 190], [600, 190], [600, 310], [410, 310]] },
      { name: "乌巢粮仓", faction: 1, points: [[500, 180], [580, 180], [580, 230], [500, 230]] },
    ],
    units: [
      { id: "guandu-g1", type: "general", faction: 0, name: "曹操", count: 8000, position: [240, 250] },
      { id: "guandu-c1", type: "cavalry", faction: 0, name: "曹骑", count: 5000, position: [220, 220] },
      { id: "guandu-i1", type: "infantry", faction: 0, name: "曹军", count: 17000, position: [260, 285] },
      { id: "guandu-g2", type: "general", faction: 1, name: "袁绍", count: 30000, position: [470, 250] },
      { id: "guandu-i2", type: "infantry", faction: 1, name: "袁军", count: 70000, position: [450, 290] },
      { id: "guandu-i3", type: "infantry", faction: 1, name: "乌巢守军", count: 10000, position: [540, 205] },
    ],
    moves: [
      { step: 0, title: "相持官渡", desc: "两军对峙官渡，曹操粮乏，欲退被劝止", unitMoves: [
        { unitId: "guandu-g1", to: [300, 250] }, { unitId: "guandu-i1", to: [320, 285] }, { unitId: "guandu-i2", to: [400, 290] },
      ] },
      { step: 1, title: "奇袭乌巢", desc: "许攸来降献计，曹操亲率精骑夜袭乌巢", unitMoves: [
        { unitId: "guandu-c1", to: [520, 210] }, { unitId: "guandu-g1", to: [330, 250] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 2, title: "焚毁粮草", desc: "曹军焚尽乌巢粮草，淳于琼被俘斩", unitMoves: [
        { unitId: "guandu-i3", to: [570, 195] }, { unitId: "guandu-c1", to: [540, 210] },
      ] },
      { step: 3, title: "袁军崩溃", desc: "张郃高览降曹，袁军大溃，袁绍仅以身免", unitMoves: [
        { unitId: "guandu-g2", to: [500, 250] }, { unitId: "guandu-i2", to: [470, 295] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "白马延津", desc: "关羽斩颜良诛文丑，挫袁军锐气" },
      { step: 1, title: "许攸来投", desc: "许攸因家事叛袁投曹，献奇袭乌巢之计" },
      { step: 2, title: "乌巢劫粮", desc: "曹操亲率步骑夜袭乌巢，焚尽袁军粮草" },
      { step: 3, title: "张郃倒戈", desc: "张郃高览惧罪降曹，袁军全线崩溃" },
    ],
    analysis: {
      strengthCompare: "曹军约3万，袁军约11万，曹处劣势",
      terrain: "官渡临黄河，营垒相持，利于坚守",
      tactics: "奇袭粮仓断其根本，里应外合促成瓦解",
      keyPoint: "焚毁乌巢粮草，使袁军军心瓦解",
      result: "曹军大胜，袁绍从此一蹶不振，曹操统一北方",
    },
  },

  // ==================== 7. 赤壁之战 ====================
  {
    id: "battle-chibi",
    name: "赤壁之战",
    dynasty: "魏晋南北朝",
    date: "建安十三年（208年）",
    factions: [
      { name: "孙刘联军", color: "#d4af37", leader: "都督周瑜", army: 50000 },
      { name: "曹军", color: "#8b0000", leader: "丞相曹操", army: 200000 },
    ],
    places: [
      { name: "赤壁", x: 340, y: 250, desc: "主战场" },
      { name: "乌林", x: 440, y: 230, desc: "曹军驻地" },
      { name: "夏口", x: 270, y: 220, desc: "联军侧翼" },
      { name: "樊口", x: 210, y: 280, desc: "刘备驻军" },
    ],
    figures: [
      { name: "周瑜", role: "联军统帅", faction: 0, desc: "东吴大都督，主持赤壁之战" },
      { name: "黄盖", role: "吴军老将", faction: 0, desc: "献苦肉计，率火船冲阵" },
      { name: "诸葛亮", role: "刘备军师", faction: 0, desc: "促成孙刘联盟，借东风" },
      { name: "曹操", role: "曹军统帅", faction: 1, desc: "率大军南下，败走华容" },
    ],
    regions: [
      { name: "联军水域", faction: 0, points: [[180, 220], [320, 220], [320, 300], [180, 300]] },
      { name: "曹军营地", faction: 1, points: [[400, 200], [560, 200], [560, 300], [400, 300]] },
      { name: "赤壁江面", faction: 1, points: [[330, 230], [410, 230], [410, 280], [330, 280]] },
    ],
    units: [
      { id: "chibi-g1", type: "general", faction: 0, name: "周瑜", count: 30000, position: [240, 250] },
      { id: "chibi-c1", type: "cavalry", faction: 0, name: "黄盖船队", count: 10000, position: [260, 230] },
      { id: "chibi-i1", type: "infantry", faction: 0, name: "联军", count: 10000, position: [220, 280] },
      { id: "chibi-g2", type: "general", faction: 1, name: "曹操", count: 200000, position: [440, 230] },
      { id: "chibi-i2", type: "infantry", faction: 1, name: "曹军北军", count: 150000, position: [460, 270] },
      { id: "chibi-i3", type: "infantry", faction: 1, name: "荆州水军", count: 50000, position: [420, 210] },
    ],
    moves: [
      { step: 0, title: "隔江对峙", desc: "两军隔江对峙，曹操以铁索连舟，庞统献连环计", unitMoves: [
        { unitId: "chibi-g1", to: [300, 250] }, { unitId: "chibi-c1", to: [290, 235] }, { unitId: "chibi-i1", to: [260, 280] },
      ] },
      { step: 1, title: "黄盖诈降", desc: "黄盖受苦肉计诈降曹操，率火船借东风接近", unitMoves: [
        { unitId: "chibi-c1", to: [380, 235] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 2, title: "火烧赤壁", desc: "东南风起，火船冲入曹军连环船，火势冲天", unitMoves: [
        { unitId: "chibi-c1", to: [430, 230] }, { unitId: "chibi-g1", to: [340, 250] }, { unitId: "chibi-i1", to: [300, 275] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "曹军败走", desc: "曹操率残兵败走华容道，孙刘联军追击", unitMoves: [
        { unitId: "chibi-g2", to: [500, 220] }, { unitId: "chibi-i2", to: [480, 270] }, { unitId: "chibi-i3", to: [450, 210] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "蒋干中计", desc: "周瑜借蒋干传假信，使曹操杀水军都督蔡瑁张允" },
      { step: 1, title: "草船借箭", desc: "诸葛亮趁大雾以草船向曹军借箭十万支" },
      { step: 2, title: "苦肉计", desc: "黄盖受杖刑诈降，庞统骗曹操以铁索连舟" },
      { step: 3, title: "火烧连环", desc: "东南风起，黄盖火船冲阵，曹军连环船尽焚" },
    ],
    analysis: {
      strengthCompare: "联军约5万，曹军号称80万（实约20万），联军处劣势",
      terrain: "长江江面水战，曹军不习水战，以铁索连舟",
      tactics: "火攻破连环船，苦肉计诈降，借东风放大火势",
      keyPoint: "以火攻破曹军连环船，发挥联军水战优势",
      result: "联军大胜，曹操北退，三国鼎立格局奠定",
    },
  },

  // ==================== 8. 夷陵之战 ====================
  {
    id: "battle-yiling",
    name: "夷陵之战",
    dynasty: "魏晋南北朝",
    date: "章武二年（222年）",
    factions: [
      { name: "蜀汉", color: "#d4af37", leader: "汉帝刘备", army: 70000 },
      { name: "东吴", color: "#8b0000", leader: "都督陆逊", army: 50000 },
    ],
    places: [
      { name: "夷陵", x: 380, y: 230, desc: "主战场" },
      { name: "猇亭", x: 440, y: 250, desc: "蜀军连营处" },
      { name: "蜀营", x: 230, y: 250, desc: "刘备大营" },
      { name: "吴营", x: 510, y: 250, desc: "陆逊驻地" },
    ],
    figures: [
      { name: "刘备", role: "蜀汉皇帝", faction: 0, desc: "为关羽报仇，亲征东吴" },
      { name: "陆逊", role: "吴军都督", faction: 1, desc: "年轻书生，坚忍后发，火烧连营" },
      { name: "赵云", role: "蜀军后援", faction: 0, desc: "谏阻东征，后接应刘备" },
    ],
    regions: [
      { name: "蜀军连营", faction: 0, points: [[200, 210], [400, 210], [400, 290], [200, 290]] },
      { name: "吴军阵地", faction: 1, points: [[450, 210], [570, 210], [570, 300], [450, 300]] },
      { name: "猇亭战场", faction: 0, points: [[410, 225], [470, 225], [470, 280], [410, 280]] },
    ],
    units: [
      { id: "yiling-g1", type: "general", faction: 0, name: "刘备", count: 20000, position: [230, 250] },
      { id: "yiling-i1", type: "infantry", faction: 0, name: "蜀军前锋", count: 30000, position: [260, 225] },
      { id: "yiling-i2", type: "infantry", faction: 0, name: "蜀军后队", count: 20000, position: [220, 280] },
      { id: "yiling-g2", type: "general", faction: 1, name: "陆逊", count: 15000, position: [510, 250] },
      { id: "yiling-c1", type: "cavalry", faction: 1, name: "吴锐卒", count: 10000, position: [530, 225] },
      { id: "yiling-i3", type: "infantry", faction: 1, name: "吴军", count: 25000, position: [490, 285] },
    ],
    moves: [
      { step: 0, title: "七百里连营", desc: "刘备沿江结营七百余里，树栅连绵，犯兵家大忌", unitMoves: [
        { unitId: "yiling-g1", to: [280, 250] }, { unitId: "yiling-i1", to: [330, 225] }, { unitId: "yiling-i2", to: [260, 280] },
      ] },
      { step: 1, title: "陆逊坚守", desc: "吴军诸将请战，陆逊坚忍不发，待蜀军疲弊", unitMoves: [
        { unitId: "yiling-g2", to: [490, 250] },
      ] },
      { step: 2, title: "火烧连营", desc: "陆逊夜袭，顺风放火，蜀军连营尽焚，大溃", unitMoves: [
        { unitId: "yiling-c1", to: [360, 225] }, { unitId: "yiling-g2", to: [420, 250] }, { unitId: "yiling-i3", to: [400, 285] },
      ], regionChanges: [{ regionIndex: 2, faction: 1 }] },
      { step: 3, title: "蜀军溃败", desc: "刘备退守白帝城，蜀军死伤惨重，次年托孤", unitMoves: [
        { unitId: "yiling-g1", to: [200, 255] }, { unitId: "yiling-i1", to: [280, 225] }, { unitId: "yiling-i2", to: [240, 290] },
      ], regionChanges: [{ regionIndex: 0, faction: 1 }] },
    ],
    events: [
      { step: 0, title: "张飞遇害", desc: "伐吴前夕，张飞为部下所害，蜀军失一猛将" },
      { step: 1, title: "连营七百里", desc: "刘备沿江树栅连营，被曹丕讥为兵家大忌" },
      { step: 2, title: "火烧连营", desc: "陆逊乘夜顺风放火，蜀军四十余营尽焚" },
      { step: 3, title: "白帝托孤", desc: "刘备败退白帝城，次年病重，托孤于诸葛亮" },
    ],
    analysis: {
      strengthCompare: "蜀军约7万，吴军约5万，蜀略占优",
      terrain: "沿长江山地，林木茂密，利于火攻",
      tactics: "陆逊坚忍后发，乘顺风以火攻破连营",
      keyPoint: "蜀军连营七百里分散兵力，被火攻一举击破",
      result: "吴军大胜，蜀汉元气大伤，三国鼎立延续",
    },
  },

  // ==================== 9. 淝水之战 ====================
  {
    id: "battle-feishui",
    name: "淝水之战",
    dynasty: "魏晋南北朝",
    date: "太元八年（383年）",
    factions: [
      { name: "东晋", color: "#d4af37", leader: "都督谢玄", army: 80000 },
      { name: "前秦", color: "#8b0000", leader: "天王苻坚", army: 800000 },
    ],
    places: [
      { name: "淝水", x: 340, y: 250, desc: "主战场" },
      { name: "八公山", x: 280, y: 210, desc: "晋军侧翼" },
      { name: "寿阳", x: 440, y: 230, desc: "秦军驻地" },
      { name: "晋营", x: 230, y: 270, desc: "晋军大营" },
    ],
    figures: [
      { name: "谢玄", role: "晋军都督", faction: 0, desc: "北府兵统帅，大破前秦" },
      { name: "谢安", role: "东晋宰相", faction: 0, desc: "镇定从容，主持抗秦大局" },
      { name: "苻坚", role: "前秦天王", faction: 1, desc: "骄狂轻敌，败归后帝国分裂" },
      { name: "苻融", role: "秦军主将", faction: 1, desc: "苻坚之弟，阵前战死" },
    ],
    regions: [
      { name: "晋军阵地", faction: 0, points: [[170, 220], [310, 220], [310, 310], [170, 310]] },
      { name: "秦军阵地", faction: 1, points: [[400, 200], [570, 200], [570, 320], [400, 320]] },
      { name: "淝水战场", faction: 1, points: [[320, 230], [400, 230], [400, 290], [320, 290]] },
    ],
    units: [
      { id: "feishui-g1", type: "general", faction: 0, name: "谢玄", count: 50000, position: [240, 270] },
      { id: "feishui-c1", type: "cavalry", faction: 0, name: "北府兵", count: 30000, position: [220, 240] },
      { id: "feishui-g2", type: "general", faction: 1, name: "苻融", count: 200000, position: [440, 250] },
      { id: "feishui-i2", type: "infantry", faction: 1, name: "秦军主力", count: 500000, position: [460, 290] },
      { id: "feishui-i3", type: "infantry", faction: 1, name: "秦军后队", count: 100000, position: [480, 215] },
    ],
    moves: [
      { step: 0, title: "秦军压境", desc: "苻坚率百万大军南下，号称投鞭断流", unitMoves: [
        { unitId: "feishui-g2", to: [400, 250] }, { unitId: "feishui-i2", to: [420, 290] }, { unitId: "feishui-i3", to: [440, 215] },
      ] },
      { step: 1, title: "晋军请战", desc: "谢玄遣使请秦军稍退，愿渡水决战，苻坚许之", unitMoves: [
        { unitId: "feishui-g1", to: [300, 270] }, { unitId: "feishui-c1", to: [320, 245] },
      ] },
      { step: 2, title: "阵后骚动", desc: "秦军后撤即大乱，朱序在阵后呼秦军已败", unitMoves: [
        { unitId: "feishui-i2", to: [400, 290] }, { unitId: "feishui-i3", to: [420, 215] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "秦军大溃", desc: "苻融战死，秦军风声鹤唳，苻坚中箭败归", unitMoves: [
        { unitId: "feishui-g2", to: [470, 250] }, { unitId: "feishui-i2", to: [460, 295] }, { unitId: "feishui-i3", to: [480, 215] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "投鞭断流", desc: "苻坚骄狂，称百万大军投鞭可断长江" },
      { step: 1, title: "草木皆兵", desc: "苻坚望八公山，以为晋军遍布，始有惧色" },
      { step: 2, title: "风声鹤唳", desc: "秦军溃兵闻风声鹤唳，皆以为追兵" },
      { step: 3, title: "苻融战死", desc: "苻融阵前战死，苻坚中箭，前秦由此衰亡" },
    ],
    analysis: {
      strengthCompare: "晋军约8万，前秦号称百万（实约87万），晋处绝对劣势",
      terrain: "淝水沿岸，前秦背水列阵，自陷困境",
      tactics: "诱敌后撤致乱，乘势突击，里应外合瓦解",
      keyPoint: "诱使秦军后撤引发自乱，朱序阵后呼败致命一击",
      result: "东晋大胜，前秦崩溃，南北对峙格局延续",
    },
  },

  // ==================== 10. 虎牢关之战 ====================
  {
    id: "battle-hulao",
    name: "虎牢关之战",
    dynasty: "唐",
    date: "武德四年（621年）",
    factions: [
      { name: "唐军", color: "#d4af37", leader: "秦王李世民", army: 35000 },
      { name: "夏军", color: "#8b0000", leader: "夏王窦建德", army: 100000 },
    ],
    places: [
      { name: "虎牢关", x: 340, y: 230, desc: "天险关隘" },
      { name: "洛阳", x: 210, y: 250, desc: "王世充所据" },
      { name: "汜水", x: 400, y: 240, desc: "夏军进兵" },
      { name: "夏营", x: 510, y: 250, desc: "窦建德大营" },
    ],
    figures: [
      { name: "李世民", role: "唐秦王", faction: 0, desc: "围洛打援，据虎牢破夏" },
      { name: "尉迟敬德", role: "唐将", faction: 0, desc: "玄甲军猛将，冲锋陷阵" },
      { name: "窦建德", role: "夏王", faction: 1, desc: "援郑抗唐，兵败被俘" },
    ],
    regions: [
      { name: "唐军阵地", faction: 0, points: [[200, 200], [340, 200], [340, 300], [200, 300]] },
      { name: "夏军阵地", faction: 1, points: [[440, 200], [590, 200], [590, 310], [440, 310]] },
      { name: "虎牢关", faction: 0, points: [[320, 215], [380, 215], [380, 260], [320, 260]] },
    ],
    units: [
      { id: "hulao-g1", type: "general", faction: 0, name: "李世民", count: 10000, position: [300, 240] },
      { id: "hulao-c1", type: "cavalry", faction: 0, name: "玄甲军", count: 5000, position: [280, 215] },
      { id: "hulao-i1", type: "infantry", faction: 0, name: "唐军", count: 20000, position: [290, 275] },
      { id: "hulao-g2", type: "general", faction: 1, name: "窦建德", count: 30000, position: [510, 250] },
      { id: "hulao-i2", type: "infantry", faction: 1, name: "夏军", count: 60000, position: [490, 290] },
      { id: "hulao-c2", type: "cavalry", faction: 1, name: "夏骑", count: 10000, position: [530, 220] },
    ],
    moves: [
      { step: 0, title: "据关坚守", desc: "李世民据虎牢天险，与窦建德相持不战", unitMoves: [
        { unitId: "hulao-g1", to: [340, 240] }, { unitId: "hulao-i1", to: [300, 275] },
      ] },
      { step: 1, title: "相持诱敌", desc: "唐军小股诱敌，夏军列阵汜水，久候士疲", unitMoves: [
        { unitId: "hulao-c1", to: [370, 225] }, { unitId: "hulao-g2", to: [460, 250] },
      ] },
      { step: 2, title: "玄甲突击", desc: "李世民率玄甲军直冲夏军中阵，夏阵大乱", unitMoves: [
        { unitId: "hulao-c1", to: [460, 230] }, { unitId: "hulao-g1", to: [400, 245] }, { unitId: "hulao-i1", to: [370, 275] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
      { step: 3, title: "夏军覆灭", desc: "窦建德受伤被俘，夏军溃败，王世充降唐", unitMoves: [
        { unitId: "hulao-g2", to: [540, 250] }, { unitId: "hulao-i2", to: [510, 290] }, { unitId: "hulao-c2", to: [520, 220] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "围城打援", desc: "李世民围洛阳王世充，窦建德率军援郑" },
      { step: 1, title: "据关不战", desc: "唐军据虎牢天险，与夏军相持月余不战" },
      { step: 2, title: "玄甲冲阵", desc: "李世民率玄甲军直捣夏军中军，夏阵瓦解" },
      { step: 3, title: "窦建德被俘", desc: "窦建德受伤被俘，王世充绝望出降" },
    ],
    analysis: {
      strengthCompare: "唐军约3.5万，夏军约10万，唐处劣势",
      terrain: "虎牢关天险，易守难攻，唐军据险而守",
      tactics: "围城打援，据险相持，以精骑直冲中军",
      keyPoint: "玄甲军直冲夏军中阵，擒贼先擒王",
      result: "唐军大胜，窦建德被俘，李世民一战定天下",
    },
  },

  // ==================== 11. 玄武门之变 ====================
  {
    id: "battle-xuanwu",
    name: "玄武门之变",
    dynasty: "唐",
    date: "武德九年（626年）",
    factions: [
      { name: "秦王府", color: "#d4af37", leader: "秦王李世民", army: 800 },
      { name: "太子府", color: "#8b0000", leader: "太子李建成", army: 1000 },
    ],
    places: [
      { name: "玄武门", x: 380, y: 230, desc: "伏击处" },
      { name: "临湖殿", x: 340, y: 250, desc: "伏兵所在" },
      { name: "东宫", x: 230, y: 250, desc: "太子府" },
      { name: "秦王府", x: 540, y: 250, desc: "秦王府邸" },
    ],
    figures: [
      { name: "李世民", role: "秦王", faction: 0, desc: "发动政变，后即帝位为唐太宗" },
      { name: "尉迟敬德", role: "秦王府将", faction: 0, desc: "射杀李元吉，请旨控制局面" },
      { name: "李建成", role: "太子", faction: 1, desc: "高祖长子，为李世民所杀" },
      { name: "李元吉", role: "齐王", faction: 1, desc: "高祖四子，与建成同死" },
    ],
    regions: [
      { name: "太子势力", faction: 1, points: [[180, 210], [330, 210], [330, 290], [180, 290]] },
      { name: "秦王府", faction: 0, points: [[490, 210], [600, 210], [600, 290], [490, 290]] },
      { name: "玄武门", faction: 1, points: [[350, 215], [410, 215], [410, 260], [350, 260]] },
    ],
    units: [
      { id: "xuanwu-g1", type: "general", faction: 0, name: "李世民", count: 80, position: [360, 250] },
      { id: "xuanwu-c1", type: "cavalry", faction: 0, name: "尉迟敬德", count: 50, position: [350, 235] },
      { id: "xuanwu-i1", type: "infantry", faction: 0, name: "秦王府卫", count: 200, position: [370, 270] },
      { id: "xuanwu-g2", type: "general", faction: 1, name: "李建成", count: 100, position: [390, 240] },
      { id: "xuanwu-i2", type: "infantry", faction: 1, name: "东宫卫", count: 600, position: [410, 260] },
      { id: "xuanwu-i3", type: "infantry", faction: 1, name: "齐府卫", count: 300, position: [400, 225] },
    ],
    moves: [
      { step: 0, title: "设伏玄武门", desc: "李世民率亲信伏于玄武门临湖殿", unitMoves: [
        { unitId: "xuanwu-g1", to: [380, 245] }, { unitId: "xuanwu-c1", to: [365, 235] }, { unitId: "xuanwu-i1", to: [375, 265] },
      ] },
      { step: 1, title: "太子入朝", desc: "建成元吉入朝经玄武门，察觉异变", unitMoves: [
        { unitId: "xuanwu-g2", to: [395, 240] }, { unitId: "xuanwu-i3", to: [400, 225] },
      ] },
      { step: 2, title: "伏兵骤起", desc: "李世民射杀建成，尉迟敬德射杀元吉", unitMoves: [
        { unitId: "xuanwu-g1", to: [385, 245] }, { unitId: "xuanwu-c1", to: [385, 240] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "控制局面", desc: "尉迟敬德入宫请旨，东宫齐府兵溃散", unitMoves: [
        { unitId: "xuanwu-i1", to: [390, 265] }, { unitId: "xuanwu-c1", to: [430, 250] }, { unitId: "xuanwu-i2", to: [400, 260] },
      ], regionChanges: [{ regionIndex: 0, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "星变预言", desc: "太史令傅奕密奏太白见秦分，李世民决意先发" },
      { step: 1, title: "玄武设伏", desc: "李世民率尉迟敬德等九人伏于玄武门" },
      { step: 2, title: "射杀建成元吉", desc: "李世民射杀李建成，尉迟敬德射杀李元吉" },
      { step: 3, title: "敬德请旨", desc: "尉迟敬德披甲入宫，高祖授李世民军政大权" },
    ],
    analysis: {
      strengthCompare: "秦王府约800人，太子齐王府约1000人，双方相当",
      terrain: "玄武门为宫城要冲，伏击以少制多",
      tactics: "设伏要冲，先发制人，擒贼擒王速决",
      keyPoint: "控制玄武门要冲，先发制人诛杀建成元吉",
      result: "秦王府胜，李世民得为太子，旋即登基为帝",
    },
  },

  // ==================== 12. 怛罗斯之战 ====================
  {
    id: "battle-talas",
    name: "怛罗斯之战",
    dynasty: "唐",
    date: "天宝十年（751年）",
    factions: [
      { name: "唐军", color: "#d4af37", leader: "安西节度使高仙芝", army: 30000 },
      { name: "阿拉伯", color: "#8b0000", leader: "将军齐雅德", army: 100000 },
    ],
    places: [
      { name: "怛罗斯", x: 380, y: 230, desc: "主战场" },
      { name: "葛逻禄部", x: 420, y: 200, desc: "叛变之部" },
      { name: "唐营", x: 230, y: 250, desc: "唐军驻地" },
      { name: "阿营", x: 510, y: 250, desc: "阿军大营" },
    ],
    figures: [
      { name: "高仙芝", role: "唐安西节度使", faction: 0, desc: "率安西军远征中亚" },
      { name: "李嗣业", role: "唐将", faction: 0, desc: "断后力战，护唐军撤退" },
      { name: "齐雅德", role: "阿军将领", faction: 1, desc: "率黑衣大食军与唐交锋" },
    ],
    regions: [
      { name: "唐军阵地", faction: 0, points: [[170, 210], [320, 210], [320, 300], [170, 300]] },
      { name: "阿军阵地", faction: 1, points: [[440, 200], [580, 200], [580, 310], [440, 310]] },
      { name: "怛罗斯战场", faction: 0, points: [[340, 220], [430, 220], [430, 280], [340, 280]] },
    ],
    units: [
      { id: "talas-g1", type: "general", faction: 0, name: "高仙芝", count: 10000, position: [240, 250] },
      { id: "talas-c1", type: "cavalry", faction: 0, name: "葛逻禄骑", count: 5000, position: [260, 225] },
      { id: "talas-i1", type: "infantry", faction: 0, name: "唐军", count: 15000, position: [250, 280] },
      { id: "talas-g2", type: "general", faction: 1, name: "齐雅德", count: 30000, position: [510, 250] },
      { id: "talas-i2", type: "infantry", faction: 1, name: "阿军", count: 60000, position: [490, 290] },
      { id: "talas-i3", type: "infantry", faction: 1, name: "中亚联军", count: 10000, position: [530, 220] },
    ],
    moves: [
      { step: 0, title: "唐军远征", desc: "高仙芝率安西军及葛逻禄部远征怛罗斯", unitMoves: [
        { unitId: "talas-g1", to: [320, 250] }, { unitId: "talas-c1", to: [340, 225] }, { unitId: "talas-i1", to: [330, 280] },
      ] },
      { step: 1, title: "两军交锋", desc: "唐军与阿拉伯军激战五日，不分胜负", unitMoves: [
        { unitId: "talas-g2", to: [440, 250] }, { unitId: "talas-i2", to: [420, 290] },
      ] },
      { step: 2, title: "葛逻禄叛", desc: "葛逻禄部临阵叛变，唐军阵脚大乱", unitMoves: [
        { unitId: "talas-c1", to: [430, 230] },
      ], regionChanges: [{ regionIndex: 2, faction: 1 }] },
      { step: 3, title: "唐军败退", desc: "李嗣业断后，高仙芝率残兵退回安西", unitMoves: [
        { unitId: "talas-g1", to: [200, 255] }, { unitId: "talas-i1", to: [240, 285] },
      ], regionChanges: [{ regionIndex: 0, faction: 1 }] },
    ],
    events: [
      { step: 0, title: "石国之争", desc: "高仙芝伐石国，石国王子求援于阿拉伯" },
      { step: 1, title: "五日激战", desc: "唐军与阿军在怛罗斯激战五日，互有胜负" },
      { step: 2, title: "葛逻禄反戈", desc: "葛逻禄部临阵叛变，从背后冲击唐军" },
      { step: 3, title: "造纸术西传", desc: "被俘唐军工匠将造纸术传入阿拉伯与欧洲" },
    ],
    analysis: {
      strengthCompare: "唐军约3万，阿拉伯约10万，唐处劣势",
      terrain: "中亚草原旷野，利于骑兵包抄",
      tactics: "唐军以强弩步阵据守，遭盟友背叛阵乱",
      keyPoint: "葛逻禄部临阵叛变，使唐军腹背受敌",
      result: "阿拉伯惨胜，唐军退出中亚，造纸术由此西传",
    },
  },

  // ==================== 13. 汴京之战（靖康） ====================
  {
    id: "battle-jingkang",
    name: "汴京之战",
    dynasty: "宋",
    date: "靖康元年至二年（1126—1127年）",
    factions: [
      { name: "北宋", color: "#d4af37", leader: "宋钦宗赵桓", army: 100000 },
      { name: "金军", color: "#8b0000", leader: "左副元帅完颜宗翰", army: 120000 },
    ],
    places: [
      { name: "汴京", x: 360, y: 230, desc: "北宋都城" },
      { name: "城墙", x: 340, y: 200, desc: "城防工事" },
      { name: "金营", x: 510, y: 250, desc: "金军大营" },
      { name: "城门", x: 400, y: 250, desc: "被破之城门" },
    ],
    figures: [
      { name: "宋钦宗", role: "北宋皇帝", faction: 0, desc: "和战不定，终被掳北上" },
      { name: "李纲", role: "宋尚书右丞", faction: 0, desc: "力主抗金，坚守汴京" },
      { name: "完颜宗翰", role: "金军统帅", faction: 1, desc: "率金军围攻汴京" },
      { name: "郭京", role: "神棍", faction: 0, desc: "自称六甲神兵，开门误国" },
    ],
    regions: [
      { name: "汴京城", faction: 0, points: [[300, 195], [420, 195], [420, 270], [300, 270]] },
      { name: "金军阵地", faction: 1, points: [[450, 210], [590, 210], [590, 300], [450, 300]] },
      { name: "城外战场", faction: 0, points: [[420, 230], [470, 230], [470, 280], [420, 280]] },
    ],
    units: [
      { id: "jingkang-g1", type: "general", faction: 0, name: "李纲", count: 30000, position: [360, 235] },
      { id: "jingkang-i1", type: "infantry", faction: 0, name: "禁军", count: 50000, position: [340, 255] },
      { id: "jingkang-i2", type: "infantry", faction: 0, name: "六甲神兵", count: 7000, position: [390, 250] },
      { id: "jingkang-g2", type: "general", faction: 1, name: "完颜宗翰", count: 40000, position: [510, 250] },
      { id: "jingkang-i3", type: "infantry", faction: 1, name: "金军", count: 70000, position: [490, 285] },
      { id: "jingkang-c1", type: "cavalry", faction: 1, name: "金骑", count: 10000, position: [530, 220] },
    ],
    moves: [
      { step: 0, title: "金军围城", desc: "金军渡河围困汴京，勤王之师不至", unitMoves: [
        { unitId: "jingkang-g2", to: [440, 250] }, { unitId: "jingkang-i3", to: [430, 285] }, { unitId: "jingkang-c1", to: [450, 220] },
      ] },
      { step: 1, title: "李纲坚守", desc: "李纲督战，数次击退金军攻城", unitMoves: [
        { unitId: "jingkang-g1", to: [370, 235] }, { unitId: "jingkang-i1", to: [350, 255] },
      ] },
      { step: 2, title: "郭京开门", desc: "神棍郭京开宣化门出击，神兵大败，金军登城", unitMoves: [
        { unitId: "jingkang-i2", to: [430, 250] },
      ], regionChanges: [{ regionIndex: 2, faction: 1 }] },
      { step: 3, title: "城破被掳", desc: "汴京城破，徽钦二帝被掳，北宋灭亡", unitMoves: [
        { unitId: "jingkang-i3", to: [400, 265] }, { unitId: "jingkang-g1", to: [360, 240] },
      ], regionChanges: [{ regionIndex: 0, faction: 1 }] },
    ],
    events: [
      { step: 0, title: "李纲主战", desc: "李纲力排众议，誓死守卫汴京" },
      { step: 1, title: "勤王不至", desc: "各路勤王军观望不前，汴京孤立无援" },
      { step: 2, title: "神兵误国", desc: "郭京自称六甲神兵，开门迎敌致城防崩溃" },
      { step: 3, title: "徽钦北狩", desc: "徽钦二帝及宗室被掳北上，北宋灭亡" },
    ],
    analysis: {
      strengthCompare: "宋军约10万（守城），金军约12万，双方相当",
      terrain: "汴京坚城，本利于守，但援绝粮尽",
      tactics: "金军围城断援，诱宋开城门一举破城",
      keyPoint: "郭京神兵开门迎敌，使城防瞬间崩溃",
      result: "金军破城，徽钦二帝被掳，北宋灭亡",
    },
  },

  // ==================== 14. 雁门关之战 ====================
  {
    id: "battle-yanmen",
    name: "雁门关之战",
    dynasty: "宋",
    date: "太平兴国五年（980年）",
    factions: [
      { name: "北宋", color: "#d4af37", leader: "代州刺史杨业", army: 30000 },
      { name: "辽军", color: "#8b0000", leader: "节度使耶律斜轸", army: 100000 },
    ],
    places: [
      { name: "雁门关", x: 360, y: 220, desc: "长城关隘" },
      { name: "西陉", x: 300, y: 250, desc: "杨业伏兵" },
      { name: "代州", x: 210, y: 250, desc: "宋军驻地" },
      { name: "辽营", x: 510, y: 240, desc: "辽军大营" },
    ],
    figures: [
      { name: "杨业", role: "代州刺史", faction: 0, desc: "杨老令公，大破辽军，号杨无敌" },
      { name: "潘美", role: "宋将", faction: 0, desc: "三交都部署，与杨业分兵" },
      { name: "耶律斜轸", role: "辽将", faction: 1, desc: "率辽军南侵雁门" },
      { name: "萧咄李", role: "辽驸马", faction: 1, desc: "辽军主将，阵前被斩" },
    ],
    regions: [
      { name: "宋军阵地", faction: 0, points: [[170, 210], [330, 210], [330, 290], [170, 290]] },
      { name: "辽军阵地", faction: 1, points: [[440, 200], [580, 200], [580, 290], [440, 290]] },
      { name: "雁门关", faction: 0, points: [[330, 210], [390, 210], [390, 250], [330, 250]] },
    ],
    units: [
      { id: "yanmen-g1", type: "general", faction: 0, name: "杨业", count: 5000, position: [300, 250] },
      { id: "yanmen-c1", type: "cavalry", faction: 0, name: "宋骑", count: 8000, position: [280, 225] },
      { id: "yanmen-i1", type: "infantry", faction: 0, name: "宋军", count: 17000, position: [220, 270] },
      { id: "yanmen-g2", type: "general", faction: 1, name: "萧咄李", count: 30000, position: [510, 240] },
      { id: "yanmen-i2", type: "infantry", faction: 1, name: "辽军", count: 50000, position: [490, 280] },
      { id: "yanmen-c2", type: "cavalry", faction: 1, name: "辽骑", count: 20000, position: [530, 215] },
    ],
    moves: [
      { step: 0, title: "辽军南下", desc: "辽军十万南下攻雁门，宋军兵力寡弱", unitMoves: [
        { unitId: "yanmen-g2", to: [440, 240] }, { unitId: "yanmen-i2", to: [420, 280] }, { unitId: "yanmen-c2", to: [440, 215] },
      ] },
      { step: 1, title: "据关坚守", desc: "潘美守关正面，杨业率精骑迂回敌后", unitMoves: [
        { unitId: "yanmen-g1", to: [360, 230] }, { unitId: "yanmen-i1", to: [300, 270] },
      ] },
      { step: 2, title: "杨业迂回", desc: "杨业率数千骑出西陉，绕至辽军背后突袭", unitMoves: [
        { unitId: "yanmen-c1", to: [390, 200] }, { unitId: "yanmen-g1", to: [400, 235] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
      { step: 3, title: "辽军大败", desc: "萧咄李阵前被斩，辽军腹背受敌大溃", unitMoves: [
        { unitId: "yanmen-g2", to: [520, 240] }, { unitId: "yanmen-i2", to: [480, 285] }, { unitId: "yanmen-c2", to: [500, 215] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "辽军南侵", desc: "辽景宗遣军十万攻雁门，欲南下中原" },
      { step: 1, title: "潘杨分兵", desc: "潘美正面守关，杨业率精骑迂回敌后" },
      { step: 2, title: "关后突袭", desc: "杨业率骑出西陉，自辽军背后突然杀出" },
      { step: 3, title: "萧咄李战死", desc: "辽驸马萧咄李被斩，辽军大败北退" },
    ],
    analysis: {
      strengthCompare: "宋军约3万，辽军约10万，宋处劣势",
      terrain: "雁门关天险，两山夹峙，利于伏击",
      tactics: "正面据关，精骑迂回敌后，腹背夹击",
      keyPoint: "杨业出西陉绕后突袭，使辽军腹背受敌",
      result: "宋军大胜，杨业威震边陲，号称杨无敌",
    },
  },

  // ==================== 15. 襄阳之战 ====================
  {
    id: "battle-xiangyang",
    name: "襄阳之战",
    dynasty: "宋",
    date: "咸淳三年至九年（1267—1273年）",
    factions: [
      { name: "南宋", color: "#d4af37", leader: "襄阳守将吕文焕", army: 30000 },
      { name: "蒙元", color: "#8b0000", leader: "都元帅阿术", army: 200000 },
    ],
    places: [
      { name: "襄阳", x: 340, y: 230, desc: "宋军主城" },
      { name: "樊城", x: 290, y: 210, desc: "江北屏障" },
      { name: "汉水", x: 320, y: 250, desc: "襄樊之间" },
      { name: "元营", x: 510, y: 250, desc: "元军大营" },
    ],
    figures: [
      { name: "吕文焕", role: "襄阳守将", faction: 0, desc: "坚守六年，力尽降元" },
      { name: "吕文德", role: "宋京湖安抚使", faction: 0, desc: "早期主持襄樊防务" },
      { name: "阿术", role: "元都元帅", faction: 1, desc: "主持围攻襄樊" },
      { name: "忽必烈", role: "元帝", faction: 1, desc: "命筑长围断援，调回回炮" },
    ],
    regions: [
      { name: "襄樊城", faction: 0, points: [[260, 200], [390, 200], [390, 270], [260, 270]] },
      { name: "元军阵地", faction: 1, points: [[430, 210], [580, 210], [580, 300], [430, 300]] },
      { name: "汉水防线", faction: 0, points: [[300, 270], [380, 270], [380, 300], [300, 300]] },
    ],
    units: [
      { id: "xiangyang-g1", type: "general", faction: 0, name: "吕文焕", count: 10000, position: [340, 230] },
      { id: "xiangyang-i1", type: "infantry", faction: 0, name: "襄阳守军", count: 15000, position: [330, 250] },
      { id: "xiangyang-i2", type: "infantry", faction: 0, name: "樊城守军", count: 8000, position: [290, 210] },
      { id: "xiangyang-g2", type: "general", faction: 1, name: "阿术", count: 50000, position: [510, 250] },
      { id: "xiangyang-i3", type: "infantry", faction: 1, name: "元军", count: 100000, position: [490, 285] },
      { id: "xiangyang-c1", type: "cavalry", faction: 1, name: "元骑", count: 20000, position: [530, 220] },
    ],
    moves: [
      { step: 0, title: "长期围困", desc: "元军筑长围困襄樊，断绝外援六年", unitMoves: [
        { unitId: "xiangyang-g2", to: [440, 250] }, { unitId: "xiangyang-i3", to: [420, 285] }, { unitId: "xiangyang-c1", to: [440, 220] },
      ] },
      { step: 1, title: "樊城陷落", desc: "元军以回回炮破樊城，樊城守军覆灭", unitMoves: [
        { unitId: "xiangyang-i2", to: [320, 215] }, { unitId: "xiangyang-c1", to: [290, 210] },
      ], regionChanges: [{ regionIndex: 2, faction: 1 }] },
      { step: 2, title: "回回炮轰城", desc: "元军以回回炮轰击襄阳城垣，守军震恐", unitMoves: [
        { unitId: "xiangyang-i3", to: [400, 265] }, { unitId: "xiangyang-g2", to: [420, 250] },
      ] },
      { step: 3, title: "襄阳降元", desc: "吕文焕力尽出降，襄樊陷落，南宋门户洞开", unitMoves: [
        { unitId: "xiangyang-g1", to: [370, 235] },
      ], regionChanges: [{ regionIndex: 0, faction: 1 }] },
    ],
    events: [
      { step: 0, title: "六年围困", desc: "元军筑长围连寨，长期围困襄樊" },
      { step: 1, title: "断绝外援", desc: "元军水陆封锁，宋援军屡屡失败" },
      { step: 2, title: "回回炮", desc: "忽必烈调西域回回炮轰城，城防崩坏" },
      { step: 3, title: "樊城屠城", desc: "樊城先破被屠，吕文焕绝望献襄阳降" },
    ],
    analysis: {
      strengthCompare: "宋守军约3万，元军约20万，宋处劣势",
      terrain: "襄樊夹汉水互为犄角，城坚难下",
      tactics: "元军长围断援，以回回炮破城防",
      keyPoint: "回回炮轰毁城防，樊城先破致襄阳孤绝",
      result: "元军取胜，南宋门户洞开，数年后亡国",
    },
  },

  // ==================== 16. 钓鱼城之战 ====================
  {
    id: "battle-钓鱼城",
    name: "钓鱼城之战",
    dynasty: "宋/元",
    date: "开庆元年（1259年）",
    factions: [
      { name: "南宋", color: "#d4af37", leader: "合州守将王坚", army: 30000 },
      { name: "蒙元", color: "#8b0000", leader: "蒙哥汗", army: 100000 },
    ],
    places: [
      { name: "钓鱼城", x: 360, y: 220, desc: "山城要塞" },
      { name: "嘉陵江", x: 270, y: 250, desc: "城下江流" },
      { name: "马军寨", x: 410, y: 250, desc: "前沿阵地" },
      { name: "蒙哥大营", x: 510, y: 240, desc: "蒙军主营" },
    ],
    figures: [
      { name: "王坚", role: "合州知州", faction: 0, desc: "坚守钓鱼城，重创蒙军" },
      { name: "张珏", role: "宋将", faction: 0, desc: "继守钓鱼城，屡败元军" },
      { name: "蒙哥汗", role: "元宪宗", faction: 1, desc: "率军攻城，殒命城下" },
    ],
    regions: [
      { name: "钓鱼城", faction: 0, points: [[310, 200], [410, 200], [410, 250], [310, 250]] },
      { name: "蒙军阵地", faction: 1, points: [[440, 210], [580, 210], [580, 300], [440, 300]] },
      { name: "城下战场", faction: 1, points: [[330, 250], [410, 250], [410, 290], [330, 290]] },
    ],
    units: [
      { id: "diaoyu-g1", type: "general", faction: 0, name: "王坚", count: 8000, position: [360, 220] },
      { id: "diaoyu-i1", type: "infantry", faction: 0, name: "守军", count: 15000, position: [340, 235] },
      { id: "diaoyu-c1", type: "cavalry", faction: 0, name: "突骑", count: 7000, position: [390, 240] },
      { id: "diaoyu-g2", type: "general", faction: 1, name: "蒙哥", count: 30000, position: [510, 240] },
      { id: "diaoyu-i2", type: "infantry", faction: 1, name: "蒙军", count: 60000, position: [490, 275] },
      { id: "diaoyu-c2", type: "cavalry", faction: 1, name: "蒙骑", count: 10000, position: [530, 215] },
    ],
    moves: [
      { step: 0, title: "蒙军围攻", desc: "蒙哥汗亲率大军围攻钓鱼城，久攻不下", unitMoves: [
        { unitId: "diaoyu-g2", to: [440, 240] }, { unitId: "diaoyu-i2", to: [420, 275] }, { unitId: "diaoyu-c2", to: [440, 215] },
      ] },
      { step: 1, title: "王坚坚守", desc: "钓鱼城据山临江，王坚率军民据守", unitMoves: [
        { unitId: "diaoyu-g1", to: [360, 225] }, { unitId: "diaoyu-i1", to: [345, 235] },
      ] },
      { step: 2, title: "夜袭蒙营", desc: "宋军趁夜雨偷袭蒙军大营，蒙军惊扰", unitMoves: [
        { unitId: "diaoyu-c1", to: [430, 240] }, { unitId: "diaoyu-i1", to: [370, 245] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "蒙哥殒命", desc: "蒙哥攻城受创而死，蒙军撤退，钓鱼城得保", unitMoves: [
        { unitId: "diaoyu-g2", to: [520, 240] }, { unitId: "diaoyu-i2", to: [480, 275] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "山城防御", desc: "钓鱼城三面环水，据山而建，易守难攻" },
      { step: 1, title: "鲜鱼面饼", desc: "宋军抛鲜鱼面饼示有余裕，瓦解蒙军斗志" },
      { step: 2, title: "夜袭蒙营", desc: "王坚趁夜雨劫营，蒙军大扰，死伤甚众" },
      { step: 3, title: "蒙哥战死", desc: "蒙哥攻城受创而亡，蒙军北撤，西征中止" },
    ],
    analysis: {
      strengthCompare: "宋军约3万，蒙军约10万，宋处劣势",
      terrain: "钓鱼城据山临江，三面环水，易守难攻",
      tactics: "据山城坚守，夜袭扰敌，持久耗退蒙军",
      keyPoint: "山城地形使蒙军骑兵优势无从发挥",
      result: "宋军坚守，蒙哥殒命，改变世界历史走向",
    },
  },

  // ==================== 17. 崖山之战 ====================
  {
    id: "battle-yashan",
    name: "崖山之战",
    dynasty: "宋/元",
    date: "祥兴二年（1279年）",
    factions: [
      { name: "南宋残部", color: "#d4af37", leader: "枢密副使张世杰", army: 200000 },
      { name: "元军", color: "#8b0000", leader: "汉将张弘范", army: 20000 },
    ],
    places: [
      { name: "崖山", x: 380, y: 230, desc: "最后战场" },
      { name: "崖门", x: 330, y: 250, desc: "出海口" },
      { name: "宋船阵", x: 290, y: 240, desc: "宋军船阵" },
      { name: "元船阵", x: 510, y: 250, desc: "元军船阵" },
    ],
    figures: [
      { name: "张世杰", role: "宋枢密副使", faction: 0, desc: "率宋军残部据守崖山" },
      { name: "陆秀夫", role: "宋丞相", faction: 0, desc: "负幼帝赵昺投海殉国" },
      { name: "赵昺", role: "宋帝", faction: 0, desc: "宋末帝，年八岁，投海而死" },
      { name: "张弘范", role: "元将", faction: 1, desc: "率元军灭宋于崖山" },
    ],
    regions: [
      { name: "宋船阵", faction: 0, points: [[230, 220], [340, 220], [340, 290], [230, 290]] },
      { name: "元船阵", faction: 1, points: [[440, 220], [570, 220], [570, 290], [440, 290]] },
      { name: "崖山海域", faction: 0, points: [[340, 230], [440, 230], [440, 290], [340, 290]] },
    ],
    units: [
      { id: "yashan-g1", type: "general", faction: 0, name: "张世杰", count: 10000, position: [290, 240] },
      { id: "yashan-i1", type: "infantry", faction: 0, name: "宋军", count: 20000, position: [280, 265] },
      { id: "yashan-i2", type: "infantry", faction: 0, name: "宋军民", count: 170000, position: [310, 225] },
      { id: "yashan-g2", type: "general", faction: 1, name: "张弘范", count: 10000, position: [510, 250] },
      { id: "yashan-c1", type: "cavalry", faction: 1, name: "元水军", count: 10000, position: [490, 225] },
    ],
    moves: [
      { step: 0, title: "铁索连舟", desc: "张世杰以铁索连千船为堡，据崖山海域", unitMoves: [
        { unitId: "yashan-g1", to: [300, 240] }, { unitId: "yashan-i1", to: [290, 265] }, { unitId: "yashan-i2", to: [310, 225] },
      ] },
      { step: 1, title: "元军围攻", desc: "张弘范率水军四面围攻宋船阵", unitMoves: [
        { unitId: "yashan-g2", to: [440, 250] }, { unitId: "yashan-c1", to: [420, 225] },
      ] },
      { step: 2, title: "火船突击", desc: "元军以火船冲阵，宋船阵火起大乱", unitMoves: [
        { unitId: "yashan-c1", to: [360, 230] }, { unitId: "yashan-g2", to: [400, 250] },
      ], regionChanges: [{ regionIndex: 2, faction: 1 }] },
      { step: 3, title: "崖山覆灭", desc: "陆秀夫负幼帝投海，十万军民殉国，宋亡", unitMoves: [
        { unitId: "yashan-g1", to: [340, 240] }, { unitId: "yashan-i2", to: [330, 225] },
      ], regionChanges: [{ regionIndex: 0, faction: 1 }] },
    ],
    events: [
      { step: 0, title: "铁索连船", desc: "张世杰以铁索连千余艘船为水上堡垒" },
      { step: 1, title: "元军围攻", desc: "张弘范水陆夹攻，宋军粮淡水竭" },
      { step: 2, title: "火船冲阵", desc: "元军乘潮以火船冲阵，宋船阵大乱" },
      { step: 3, title: "负帝投海", desc: "陆秀夫负幼帝投海，十万军民殉国" },
    ],
    analysis: {
      strengthCompare: "宋军民约20万（多平民），元军约2万，宋兵多但战力弱",
      terrain: "崖山海面，宋军船阵被围于海湾",
      tactics: "宋军铁索连船自困，元军火船水陆夹击",
      keyPoint: "宋军铁索连船失去机动，被火攻一举击破",
      result: "元军全胜，南宋灭亡，元朝统一全国",
    },
  },

  // ==================== 18. 鄱阳湖之战 ====================
  {
    id: "battle-ezhounhi",
    name: "鄱阳湖之战",
    dynasty: "明",
    date: "至正二十三年（1363年）",
    factions: [
      { name: "朱元璋军", color: "#d4af37", leader: "吴国公朱元璋", army: 200000 },
      { name: "陈友谅军", color: "#8b0000", leader: "汉帝陈友谅", army: 600000 },
    ],
    places: [
      { name: "鄱阳湖", x: 380, y: 230, desc: "主战场" },
      { name: "康郎山", x: 300, y: 220, desc: "朱军据点" },
      { name: "樵舍", x: 500, y: 240, desc: "陈军驻地" },
      { name: "陈水寨", x: 540, y: 250, desc: "陈军水寨" },
    ],
    figures: [
      { name: "朱元璋", role: "吴国公", faction: 0, desc: "以少胜多，奠定帝业" },
      { name: "徐达", role: "朱军大将", faction: 0, desc: "水陆并进，力战陈军" },
      { name: "陈友谅", role: "汉帝", faction: 1, desc: "率巨舰水师，中箭而死" },
      { name: "张定边", role: "汉将", faction: 1, desc: "猛将，单船冲阵直逼朱元璋" },
    ],
    regions: [
      { name: "朱军水域", faction: 0, points: [[220, 220], [340, 220], [340, 290], [220, 290]] },
      { name: "陈军水域", faction: 1, points: [[450, 210], [590, 210], [590, 300], [450, 300]] },
      { name: "鄱阳湖", faction: 1, points: [[340, 225], [440, 225], [440, 285], [340, 285]] },
    ],
    units: [
      { id: "poyang-g1", type: "general", faction: 0, name: "朱元璋", count: 50000, position: [300, 240] },
      { id: "poyang-c1", type: "cavalry", faction: 0, name: "朱水师", count: 70000, position: [280, 225] },
      { id: "poyang-i1", type: "infantry", faction: 0, name: "朱军", count: 80000, position: [320, 270] },
      { id: "poyang-g2", type: "general", faction: 1, name: "陈友谅", count: 200000, position: [540, 250] },
      { id: "poyang-i2", type: "infantry", faction: 1, name: "汉军", count: 400000, position: [520, 285] },
      { id: "poyang-c2", type: "cavalry", faction: 1, name: "汉水师", count: 100000, position: [510, 220] },
    ],
    moves: [
      { step: 0, title: "陈军东进", desc: "陈友谅率巨舰六十万东进，围洪都", unitMoves: [
        { unitId: "poyang-g2", to: [460, 250] }, { unitId: "poyang-i2", to: [440, 285] }, { unitId: "poyang-c2", to: [440, 220] },
      ] },
      { step: 1, title: "火攻巨舰", desc: "朱元璋以火船冲陈军巨舰，火势冲天", unitMoves: [
        { unitId: "poyang-c1", to: [400, 225] }, { unitId: "poyang-g1", to: [340, 240] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 2, title: "张定边冲阵", desc: "张定边单船直冲朱军，欲取朱元璋，被常遇春射退", unitMoves: [
        { unitId: "poyang-c2", to: [360, 235] }, { unitId: "poyang-g1", to: [320, 240] },
      ] },
      { step: 3, title: "陈友谅败亡", desc: "陈友谅中箭身亡，汉军溃败，朱定帝业", unitMoves: [
        { unitId: "poyang-g2", to: [560, 250] }, { unitId: "poyang-i2", to: [520, 290] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "洪都之围", desc: "陈友谅围洪都八十五日，朱文正坚守待援" },
      { step: 1, title: "火攻连环", desc: "朱元璋以火船冲陈军巨舰，焚毁数百艘" },
      { step: 2, title: "张定边冲阵", desc: "张定边单船冲阵直逼朱元璋，常遇春射之退" },
      { step: 3, title: "陈友谅中箭", desc: "陈友谅从船窗探头指挥，中箭身亡，汉军溃" },
    ],
    analysis: {
      strengthCompare: "朱军约20万，陈军约60万，朱处劣势",
      terrain: "鄱阳湖水战，陈军巨舰高大但笨重",
      tactics: "以小船火攻巨舰，集中火力各个击破",
      keyPoint: "火攻破陈军巨舰水寨，扭转兵力劣势",
      result: "朱军大胜，陈友谅战死，朱元璋奠定帝业",
    },
  },

  // ==================== 19. 宁远之战 ====================
  {
    id: "battle-ningyuan",
    name: "宁远之战",
    dynasty: "明",
    date: "天启六年（1626年）",
    factions: [
      { name: "明军", color: "#d4af37", leader: "宁前道袁崇焕", army: 10000 },
      { name: "后金", color: "#8b0000", leader: "天命汗努尔哈赤", army: 130000 },
    ],
    places: [
      { name: "宁远", x: 360, y: 230, desc: "孤城" },
      { name: "宁远城", x: 360, y: 205, desc: "城防核心" },
      { name: "觉华岛", x: 270, y: 270, desc: "明军粮屯" },
      { name: "金营", x: 510, y: 250, desc: "后金大营" },
    ],
    figures: [
      { name: "袁崇焕", role: "宁前道", faction: 0, desc: "凭城坚守，重创后金" },
      { name: "祖大寿", role: "明将", faction: 0, desc: "协守宁远，力战却敌" },
      { name: "努尔哈赤", role: "后金天命汗", faction: 1, desc: "起兵以来首败，负伤而退" },
    ],
    regions: [
      { name: "宁远城", faction: 0, points: [[320, 195], [400, 195], [400, 260], [320, 260]] },
      { name: "后金阵地", faction: 1, points: [[440, 210], [580, 210], [580, 300], [440, 300]] },
      { name: "城下战场", faction: 1, points: [[400, 230], [450, 230], [450, 280], [400, 280]] },
    ],
    units: [
      { id: "ningyuan-g1", type: "general", faction: 0, name: "袁崇焕", count: 3000, position: [360, 225] },
      { id: "ningyuan-i1", type: "infantry", faction: 0, name: "宁远守军", count: 7000, position: [345, 245] },
      { id: "ningyuan-i2", type: "infantry", faction: 0, name: "红夷炮兵", count: 500, position: [375, 225] },
      { id: "ningyuan-g2", type: "general", faction: 1, name: "努尔哈赤", count: 30000, position: [510, 250] },
      { id: "ningyuan-c1", type: "cavalry", faction: 1, name: "后金骑兵", count: 50000, position: [490, 220] },
      { id: "ningyuan-i3", type: "infantry", faction: 1, name: "后金步军", count: 50000, position: [490, 285] },
    ],
    moves: [
      { step: 0, title: "后金围城", desc: "努尔哈赤率十三万军围宁远，明军孤立", unitMoves: [
        { unitId: "ningyuan-g2", to: [440, 250] }, { unitId: "ningyuan-c1", to: [420, 220] }, { unitId: "ningyuan-i3", to: [420, 285] },
      ] },
      { step: 1, title: "凭城用炮", desc: "袁崇焕凭城以红夷大炮轰击后金", unitMoves: [
        { unitId: "ningyuan-i2", to: [370, 225] }, { unitId: "ningyuan-g1", to: [360, 225] },
      ] },
      { step: 2, title: "击退冲锋", desc: "后金数次冲锋皆被炮火击退，死伤惨重", unitMoves: [
        { unitId: "ningyuan-c1", to: [410, 235] }, { unitId: "ningyuan-i3", to: [410, 275] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "努尔哈赤负伤", desc: "努尔哈赤中炮负伤，被迫撤围", unitMoves: [
        { unitId: "ningyuan-g2", to: [510, 250] }, { unitId: "ningyuan-c1", to: [480, 225] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "孤城宁远", desc: "后金陷辽东诸城，唯宁远孤悬坚守" },
      { step: 1, title: "红夷大炮", desc: "袁崇焕以红夷大炮凭城轰击，炮火猛烈" },
      { step: 2, title: "血战却敌", desc: "后金数日猛攻不克，尸填城下" },
      { step: 3, title: "努尔哈赤负伤", desc: "努尔哈赤中炮负伤，愤懑撤围，不久病死" },
    ],
    analysis: {
      strengthCompare: "明军约1万，后金约13万，明处绝对劣势",
      terrain: "宁远坚城，凭城用炮以守制攻",
      tactics: "凭城坚守，以红夷大炮克制后金骑兵",
      keyPoint: "红夷大炮发挥火力，破后金野战优势",
      result: "明军大胜，努尔哈赤负伤，后金首次受挫",
    },
  },

  // ==================== 20. 萨尔浒之战 ====================
  {
    id: "battle-saru",
    name: "萨尔浒之战",
    dynasty: "明/清",
    date: "万历四十七年（1619年）",
    factions: [
      { name: "明军", color: "#d4af37", leader: "辽东经略杨镐", army: 88000 },
      { name: "后金", color: "#8b0000", leader: "天命汗努尔哈赤", army: 60000 },
    ],
    places: [
      { name: "萨尔浒", x: 380, y: 230, desc: "主战场" },
      { name: "界凡", x: 420, y: 205, desc: "后金据点" },
      { name: "抚顺", x: 210, y: 250, desc: "明军来路" },
      { name: "赫图阿拉", x: 540, y: 240, desc: "后金都城" },
    ],
    figures: [
      { name: "杨镐", role: "辽东经略", faction: 0, desc: "四路围攻，指挥失当" },
      { name: "杜松", role: "明西路主将", faction: 0, desc: "冒进萨尔浒，兵败战死" },
      { name: "努尔哈赤", role: "后金天命汗", faction: 1, desc: "凭尔几路来，我只一路去" },
      { name: "代善", role: "后金大贝勒", faction: 1, desc: "率军迎击明军西路" },
    ],
    regions: [
      { name: "明军四路", faction: 0, points: [[170, 200], [380, 200], [380, 220], [170, 220]] },
      { name: "后金本土", faction: 1, points: [[400, 200], [580, 200], [580, 300], [400, 300]] },
      { name: "萨尔浒战场", faction: 0, points: [[350, 215], [430, 215], [430, 280], [350, 280]] },
    ],
    units: [
      { id: "sarhu-g1", type: "general", faction: 0, name: "杜松", count: 20000, position: [300, 250] },
      { id: "sarhu-i1", type: "infantry", faction: 0, name: "明西路军", count: 30000, position: [280, 275] },
      { id: "sarhu-i2", type: "infantry", faction: 0, name: "明北路军", count: 18000, position: [340, 210] },
      { id: "sarhu-g2", type: "general", faction: 1, name: "努尔哈赤", count: 20000, position: [540, 240] },
      { id: "sarhu-c1", type: "cavalry", faction: 1, name: "后金骑兵", count: 20000, position: [510, 225] },
      { id: "sarhu-i3", type: "infantry", faction: 1, name: "后金军", count: 20000, position: [520, 275] },
    ],
    moves: [
      { step: 0, title: "明军分进", desc: "明军四路分进合围赫图阿拉，兵力分散", unitMoves: [
        { unitId: "sarhu-g1", to: [370, 250] }, { unitId: "sarhu-i1", to: [350, 275] }, { unitId: "sarhu-i2", to: [390, 215] },
      ] },
      { step: 1, title: "集中击弱", desc: "努尔哈赤集中兵力，先击杜松西路军", unitMoves: [
        { unitId: "sarhu-g2", to: [440, 240] }, { unitId: "sarhu-c1", to: [410, 225] },
      ] },
      { step: 2, title: "杜松覆灭", desc: "后金聚歼杜松军于萨尔浒，杜松战死", unitMoves: [
        { unitId: "sarhu-g2", to: [390, 245] }, { unitId: "sarhu-c1", to: [380, 230] }, { unitId: "sarhu-g1", to: [370, 255] },
      ], regionChanges: [{ regionIndex: 2, faction: 1 }] },
      { step: 3, title: "各路溃败", desc: "后金各个击破，明军四路皆败，辽东危殆", unitMoves: [
        { unitId: "sarhu-i1", to: [300, 275] }, { unitId: "sarhu-i2", to: [350, 210] }, { unitId: "sarhu-i3", to: [470, 265] },
      ], regionChanges: [{ regionIndex: 0, faction: 1 }] },
    ],
    events: [
      { step: 0, title: "四路围攻", desc: "杨镐分兵四路合围后金都城赫图阿拉" },
      { step: 1, title: "任尔几路来", desc: "努尔哈赤集中兵力，专攻冒进的杜松军" },
      { step: 2, title: "各个击破", desc: "后金先灭杜松，再破马林、刘綎各路" },
      { step: 3, title: "杜松战死", desc: "杜松冒进中伏战死，明军五日内全线溃败" },
    ],
    analysis: {
      strengthCompare: "明军约8.8万，后金约6万，明略占优但分兵",
      terrain: "辽东山地，利于后金骑兵机动",
      tactics: "后金集中兵力各个击破，破明军分进合击",
      keyPoint: "明军分兵四路，被后金集中兵力逐个歼灭",
      result: "后金大胜，明军辽东主力尽丧，明清易势",
    },
  },

  // ==================== 21. 山海关之战 ====================
  {
    id: "battle-shanhaiguan",
    name: "山海关之战",
    dynasty: "明/清",
    date: "崇祯十七年（1644年）",
    factions: [
      { name: "清吴联军", color: "#d4af37", leader: "摄政王多尔衮", army: 120000 },
      { name: "大顺军", color: "#8b0000", leader: "大顺帝李自成", army: 200000 },
    ],
    places: [
      { name: "山海关", x: 360, y: 230, desc: "天下第一关" },
      { name: "一片石", x: 320, y: 250, desc: "关外要地" },
      { name: "关城", x: 370, y: 205, desc: "吴三桂驻地" },
      { name: "大顺营", x: 500, y: 250, desc: "李自成大营" },
    ],
    figures: [
      { name: "多尔衮", role: "清摄政王", faction: 0, desc: "率清军入关，定鼎中原" },
      { name: "吴三桂", role: "明平西伯", faction: 0, desc: "引清兵入关，共击李自成" },
      { name: "李自成", role: "大顺帝", faction: 1, desc: "亲征山海关，败退北京" },
      { name: "刘宗敏", role: "大顺权将军", faction: 1, desc: "率军冲阵，负伤而退" },
    ],
    regions: [
      { name: "清吴联军", faction: 0, points: [[230, 200], [380, 200], [380, 290], [230, 290]] },
      { name: "大顺军", faction: 1, points: [[420, 210], [570, 210], [570, 300], [420, 300]] },
      { name: "山海关", faction: 0, points: [[330, 215], [400, 215], [400, 255], [330, 255]] },
    ],
    units: [
      { id: "shanhai-g1", type: "general", faction: 0, name: "吴三桂", count: 40000, position: [360, 235] },
      { id: "shanhai-c1", type: "cavalry", faction: 0, name: "清八旗", count: 50000, position: [340, 215] },
      { id: "shanhai-i1", type: "infantry", faction: 0, name: "联军", count: 30000, position: [350, 270] },
      { id: "shanhai-g2", type: "general", faction: 1, name: "李自成", count: 60000, position: [500, 250] },
      { id: "shanhai-i2", type: "infantry", faction: 1, name: "大顺军", count: 100000, position: [480, 285] },
      { id: "shanhai-c2", type: "cavalry", faction: 1, name: "大顺骑", count: 40000, position: [520, 225] },
    ],
    moves: [
      { step: 0, title: "大顺东征", desc: "李自成率二十万军东征山海关，讨吴三桂", unitMoves: [
        { unitId: "shanhai-g2", to: [440, 250] }, { unitId: "shanhai-i2", to: [420, 285] }, { unitId: "shanhai-c2", to: [440, 225] },
      ] },
      { step: 1, title: "吴三桂乞师", desc: "吴三桂剃发乞师，多尔衮率清军入关", unitMoves: [
        { unitId: "shanhai-g1", to: [360, 235] }, { unitId: "shanhai-c1", to: [330, 215] },
      ] },
      { step: 2, title: "一片石决战", desc: "清吴联军突袭，大风扬沙，大顺军大乱", unitMoves: [
        { unitId: "shanhai-c1", to: [410, 225] }, { unitId: "shanhai-g1", to: [410, 245] }, { unitId: "shanhai-g2", to: [430, 250] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
      { step: 3, title: "大顺溃败", desc: "刘宗敏负伤，大顺军溃退，李自成败回北京", unitMoves: [
        { unitId: "shanhai-g2", to: [510, 250] }, { unitId: "shanhai-i2", to: [490, 290] }, { unitId: "shanhai-c2", to: [500, 225] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "引清入关", desc: "吴三桂因爱妾被夺，开关乞师于清" },
      { step: 1, title: "一片石之战", desc: "清吴联军与大顺军战于一片石" },
      { step: 2, title: "大风扬沙", desc: "突起大风扬沙，清军趁势突袭，大顺军乱" },
      { step: 3, title: "刘宗敏负伤", desc: "刘宗敏负伤，大顺军溃退北京" },
    ],
    analysis: {
      strengthCompare: "清吴联军约12万，大顺军约20万，联军略少",
      terrain: "山海关坚城关隘，联军据关而战",
      tactics: "联军据关坚守，以逸待劳，乘风沙突袭",
      keyPoint: "清八旗骑兵突袭，乘风沙一举击溃大顺军",
      result: "联军大胜，李自成败退，清军入主中原",
    },
  },

  // ==================== 22. 雅克萨之战 ====================
  {
    id: "battle-雅克萨",
    name: "雅克萨之战",
    dynasty: "清",
    date: "康熙二十四至二十五年（1685—1686年）",
    factions: [
      { name: "清军", color: "#d4af37", leader: "都统彭春/萨布素", army: 3000 },
      { name: "沙俄", color: "#8b0000", leader: "头领托尔布津", army: 800 },
    ],
    places: [
      { name: "雅克萨城", x: 380, y: 220, desc: "俄军所筑城" },
      { name: "黑龙江", x: 270, y: 250, desc: "清军进兵" },
      { name: "清营", x: 220, y: 250, desc: "清军大营" },
      { name: "俄堡", x: 390, y: 230, desc: "俄军城堡" },
    ],
    figures: [
      { name: "康熙", role: "清圣祖", faction: 0, desc: "决策两次征讨雅克萨" },
      { name: "萨布素", role: "黑龙江将军", faction: 0, desc: "率军围攻雅克萨" },
      { name: "托尔布津", role: "俄军头领", faction: 1, desc: "据雅克萨城，受创后投降" },
    ],
    regions: [
      { name: "清军阵地", faction: 0, points: [[170, 220], [310, 220], [310, 290], [170, 290]] },
      { name: "沙俄城堡", faction: 1, points: [[350, 200], [420, 200], [420, 250], [350, 250]] },
      { name: "雅克萨", faction: 1, points: [[340, 215], [420, 215], [420, 245], [340, 245]] },
    ],
    units: [
      { id: "yaksa-g1", type: "general", faction: 0, name: "萨布素", count: 1500, position: [240, 250] },
      { id: "yaksa-c1", type: "cavalry", faction: 0, name: "清骑兵", count: 1000, position: [220, 225] },
      { id: "yaksa-i1", type: "infantry", faction: 0, name: "清军", count: 500, position: [260, 275] },
      { id: "yaksa-g2", type: "general", faction: 1, name: "托尔布津", count: 300, position: [390, 225] },
      { id: "yaksa-i2", type: "infantry", faction: 1, name: "俄军", count: 500, position: [380, 235] },
    ],
    moves: [
      { step: 0, title: "清军围城", desc: "清军水陆并进，围困雅克萨城", unitMoves: [
        { unitId: "yaksa-g1", to: [300, 250] }, { unitId: "yaksa-c1", to: [280, 225] }, { unitId: "yaksa-i1", to: [290, 275] },
      ] },
      { step: 1, title: "炮击俄堡", desc: "清军以红衣大炮轰击俄军城堡", unitMoves: [
        { unitId: "yaksa-i1", to: [330, 275] }, { unitId: "yaksa-g1", to: [340, 250] },
      ] },
      { step: 2, title: "俄军投降", desc: "托尔布津受创投降，清军允其撤退", unitMoves: [
        { unitId: "yaksa-g2", to: [390, 225] }, { unitId: "yaksa-i2", to: [380, 235] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "复攻定约", desc: "俄军复返，清军再围，最终签订尼布楚条约", unitMoves: [
        { unitId: "yaksa-i1", to: [360, 275] }, { unitId: "yaksa-c1", to: [340, 225] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "康熙决策", desc: "康熙下令驱逐盘踞雅克萨的沙俄侵略军" },
      { step: 1, title: "首战告捷", desc: "清军首次围攻，俄军投降后被允撤退" },
      { step: 2, title: "沙俄复返", desc: "托尔布津背信复据雅克萨，清军再征" },
      { step: 3, title: "尼布楚条约", desc: "中俄签订尼布楚条约，划定东段边界" },
    ],
    analysis: {
      strengthCompare: "清军约3000，俄军约800，清占优",
      terrain: "雅克萨城据黑龙江岸，清军水陆围困",
      tactics: "水陆围城断援，以炮火破城",
      keyPoint: "长期围困断绝俄军外援，迫其投降",
      result: "清军取胜，签订尼布楚条约，划定中俄东界",
    },
  },

  // ==================== 23. 金门之战 ====================
  {
    id: "battle-jinmen",
    name: "金门之战",
    dynasty: "清",
    date: "康熙十九年（1680年）",
    factions: [
      { name: "清军", color: "#d4af37", leader: "福建水师提督施琅", army: 20000 },
      { name: "明郑", color: "#8b0000", leader: "延平王郑经", army: 30000 },
    ],
    places: [
      { name: "金门", x: 360, y: 230, desc: "海防要地" },
      { name: "料罗湾", x: 410, y: 250, desc: "海上战场" },
      { name: "厦门门户", x: 270, y: 240, desc: "清军来路" },
      { name: "郑军水寨", x: 510, y: 250, desc: "郑军驻地" },
    ],
    figures: [
      { name: "施琅", role: "清水师提督", faction: 0, desc: "原郑氏旧将，率清军攻金门" },
      { name: "姚启圣", role: "清闽浙总督", faction: 0, desc: "主持平台大计" },
      { name: "郑经", role: "明延平王", faction: 1, desc: "郑成功之子，守台澎金厦" },
      { name: "刘国轩", role: "郑军主将", faction: 1, desc: "率水师抵御清军" },
    ],
    regions: [
      { name: "清军水域", faction: 0, points: [[210, 220], [330, 220], [330, 290], [210, 290]] },
      { name: "郑军水域", faction: 1, points: [[440, 220], [570, 220], [570, 290], [440, 290]] },
      { name: "金门海域", faction: 1, points: [[330, 230], [430, 230], [430, 285], [330, 285]] },
    ],
    units: [
      { id: "jinmen-g1", type: "general", faction: 0, name: "施琅", count: 5000, position: [280, 240] },
      { id: "jinmen-c1", type: "cavalry", faction: 0, name: "清水师", count: 10000, position: [260, 225] },
      { id: "jinmen-i1", type: "infantry", faction: 0, name: "清军", count: 5000, position: [300, 275] },
      { id: "jinmen-g2", type: "general", faction: 1, name: "刘国轩", count: 10000, position: [510, 250] },
      { id: "jinmen-i2", type: "infantry", faction: 1, name: "郑军", count: 20000, position: [490, 285] },
      { id: "jinmen-c2", type: "cavalry", faction: 1, name: "郑水师", count: 10000, position: [520, 220] },
    ],
    moves: [
      { step: 0, title: "郑军列阵", desc: "刘国轩率水师于金门料罗湾列阵拒清", unitMoves: [
        { unitId: "jinmen-g2", to: [440, 250] }, { unitId: "jinmen-i2", to: [420, 285] }, { unitId: "jinmen-c2", to: [440, 220] },
      ] },
      { step: 1, title: "清军出击", desc: "施琅率福建水师出厦门，直扑金门", unitMoves: [
        { unitId: "jinmen-g1", to: [340, 245] }, { unitId: "jinmen-c1", to: [330, 225] },
      ] },
      { step: 2, title: "海上鏖战", desc: "两军于料罗湾激战，施琅身先士卒", unitMoves: [
        { unitId: "jinmen-c1", to: [400, 225] }, { unitId: "jinmen-g1", to: [400, 245] },
      ], regionChanges: [{ regionIndex: 2, faction: 0 }] },
      { step: 3, title: "郑军败退", desc: "郑军不敌，败退台湾，清取金厦", unitMoves: [
        { unitId: "jinmen-g2", to: [530, 250] }, { unitId: "jinmen-i2", to: [500, 285] }, { unitId: "jinmen-c2", to: [510, 220] },
      ], regionChanges: [{ regionIndex: 1, faction: 0 }] },
    ],
    events: [
      { step: 0, title: "姚启圣治闽", desc: "姚启圣总督闽浙，练兵筹饷图平台" },
      { step: 1, title: "施琅练兵", desc: "施琅于厦门编练福建水师" },
      { step: 2, title: "料罗湾海战", desc: "清郑两军激战料罗湾，施琅亲冒矢石" },
      { step: 3, title: "郑经退台", desc: "郑军败退，金门厦门入清，郑氏仅余台澎" },
    ],
    analysis: {
      strengthCompare: "清军约2万，郑军约3万，清略少",
      terrain: "金门料罗湾海域，以水战为主",
      tactics: "清军集中水师突击，以近战破郑军船阵",
      keyPoint: "施琅重建水师，海上决胜夺金厦",
      result: "清军取胜，郑氏失金厦退守台湾，三年后亡",
    },
  },

  // ==================== 24. 定海之战 ====================
  {
    id: "battle-dinghai",
    name: "定海之战",
    dynasty: "清",
    date: "道光二十一年（1841年）",
    factions: [
      { name: "清军", color: "#d4af37", leader: "总兵葛云飞", army: 5000 },
      { name: "英军", color: "#8b0000", leader: "钦差璞鼎查", army: 3000 },
    ],
    places: [
      { name: "定海", x: 360, y: 230, desc: "海防重镇" },
      { name: "舟山", x: 330, y: 205, desc: "定海所在" },
      { name: "竹山门", x: 390, y: 250, desc: "前沿阵地" },
      { name: "英舰锚地", x: 510, y: 240, desc: "英军舰队" },
    ],
    figures: [
      { name: "葛云飞", role: "定海总兵", faction: 0, desc: "率军守土，力战殉国" },
      { name: "王锡朋", role: "处州镇总兵", faction: 0, desc: "守晓峰岭，战死殉国" },
      { name: "郑国鸿", role: "寿春镇总兵", faction: 0, desc: "守竹山门，战死殉国" },
      { name: "璞鼎查", role: "英军司令", faction: 1, desc: "率英军攻定海，后任港督" },
    ],
    regions: [
      { name: "定海城", faction: 0, points: [[310, 205], [410, 205], [410, 250], [310, 250]] },
      { name: "英军阵地", faction: 1, points: [[450, 215], [570, 215], [570, 290], [450, 290]] },
      { name: "竹山阵地", faction: 0, points: [[370, 240], [430, 240], [430, 280], [370, 280]] },
    ],
    units: [
      { id: "dinghai-g1", type: "general", faction: 0, name: "葛云飞", count: 1500, position: [390, 245] },
      { id: "dinghai-i1", type: "infantry", faction: 0, name: "清守军", count: 2000, position: [360, 250] },
      { id: "dinghai-i2", type: "infantry", faction: 0, name: "乡勇", count: 1500, position: [340, 235] },
      { id: "dinghai-g2", type: "general", faction: 1, name: "璞鼎查", count: 500, position: [510, 240] },
      { id: "dinghai-c1", type: "cavalry", faction: 1, name: "英海军", count: 1500, position: [490, 225] },
      { id: "dinghai-i3", type: "infantry", faction: 1, name: "英陆战队", count: 1000, position: [500, 270] },
    ],
    moves: [
      { step: 0, title: "英舰进犯", desc: "英舰舰队进犯定海，三总兵据守待敌", unitMoves: [
        { unitId: "dinghai-g2", to: [440, 240] }, { unitId: "dinghai-c1", to: [420, 225] }, { unitId: "dinghai-i3", to: [430, 270] },
      ] },
      { step: 1, title: "三总兵据守", desc: "葛云飞守半塘，王锡朋守晓峰，郑国鸿守竹山", unitMoves: [
        { unitId: "dinghai-g1", to: [390, 245] }, { unitId: "dinghai-i1", to: [365, 250] }, { unitId: "dinghai-i2", to: [345, 235] },
      ] },
      { step: 2, title: "竹山激战", desc: "英军登陆强攻竹山门，郑国鸿战死", unitMoves: [
        { unitId: "dinghai-c1", to: [400, 235] }, { unitId: "dinghai-i3", to: [410, 265] },
      ], regionChanges: [{ regionIndex: 2, faction: 1 }] },
      { step: 3, title: "定海陷落", desc: "三总兵先后殉国，定海陷落", unitMoves: [
        { unitId: "dinghai-g1", to: [390, 245] }, { unitId: "dinghai-i1", to: [370, 255] }, { unitId: "dinghai-i2", to: [340, 235] },
      ], regionChanges: [{ regionIndex: 0, faction: 1 }] },
    ],
    events: [
      { step: 0, title: "英军再犯", desc: "英军为扩大战果，再次进犯定海" },
      { step: 1, title: "三总兵守土", desc: "葛云飞、王锡朋、郑国鸿分守要地" },
      { step: 2, title: "竹山血战", desc: "英军登陆强攻，郑国鸿于竹山门战死" },
      { step: 3, title: "三总兵殉国", desc: "葛云飞、王锡朋、郑国鸿皆力战殉国" },
    ],
    analysis: {
      strengthCompare: "清军约5000，英军约3000，清略多但装备落后",
      terrain: "定海依山临海，三面环水，城防薄弱",
      tactics: "三总兵分守要地，以血肉之躯御坚船利炮",
      keyPoint: "英军坚船利炮压制清军，武器代差决定胜负",
      result: "英军取胜，三总兵殉国，定海陷落",
    },
  },
];

// ============ 朝代列表（按历史顺序，去重） ============
export const battleDynasties: string[] = [
  "夏商周",
  "春秋战国",
  "秦",
  "汉",
  "魏晋南北朝",
  "唐",
  "宋",
  "宋/元",
  "明",
  "明/清",
  "清",
];

// ============ 按 id 查询战役 ============
export function getBattleById(id: string): Battle | undefined {
  return battles.find((b) => b.id === id);
}