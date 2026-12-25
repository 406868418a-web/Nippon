/**
 * Nippon 旅行行程清单 · 周边门店快捷搜索数据 (data/nearby.js)
 * ------------------------------------------------------------
 * 维护指南：
 * 1. 一级分类共有 3 项：supermarket（超市）/ convenience（便利店）/ restaurant（餐厅）。
 * 2. region 取值：'all'（全国通用）、'kanto'（关东）、'kansai'（关西）。
 * 3. 若某连锁餐厅已在 data/menus.js 录入了翻译菜单，在品牌上配置 menuId（如 'ichiran_shibuya'），
 *    卡片会自动出现「📖 看翻译菜单」按钮。
 * 4. query 会直接拼接到 Google Maps 周边搜索中，优先使用精准日文词以过滤无关小店。
 */
window.NIPPON_NEARBY = {
  categories: [
    {
      id: 'supermarket',
      label: '超市',
      icon: '🛒',
      subtitle: '主打可买肉类 / 和牛 / 刺身的生鲜超市',
      allItem: {
        name: '全部生鲜超市',
        jp: 'スーパーマーケット',
        desc: '在地图上查看附近全部生鲜 / 买肉超市',
        query: 'スーパーマーケット'
      },
      brands: [
        {
          id: 'life',
          name: 'Life ライフ',
          jp: 'ライフ',
          region: 'all',
          desc: '关东关西门店极多，肉类生鲜与晚间半价便当都很稳',
          query: 'ライフ スーパー'
        },
        {
          id: 'aeon',
          name: '永旺 AEON',
          jp: 'イオンスタイル / イオン',
          region: 'all',
          desc: '大型综合超市，和牛/生鲜肉类品类齐全（已过滤迷你小店）',
          query: 'イオン スーパー'
        },
        {
          id: 'lopia',
          name: 'Lopia ロピア',
          jp: 'ロピア',
          region: 'all',
          desc: '肉铺起家的日本版平价山姆，和牛与大份肉极划算（多仅现金）',
          query: 'ロピア スーパー'
        },
        {
          id: 'ok_store',
          name: 'OK Store オーケー',
          jp: 'オーケー',
          region: 'kanto',
          desc: '东京圈公认性价比生鲜王，黑毛和牛与猪牛肉便宜新鲜',
          query: 'オーケー スーパー'
        },
        {
          id: 'gyomu',
          name: '业务超市 業務スーパー',
          jp: '業務スーパー',
          region: 'all',
          desc: '大份量冷冻肉、调料与食材性价比极高',
          query: '業務スーパー'
        },
        {
          id: 'summit',
          name: 'Summit サミット',
          jp: 'サミットストア',
          region: 'kanto',
          desc: '东京住宅区高口碑超市，牛肉、刺身与熟食品质出色',
          query: 'サミットストア'
        },
        {
          id: 'maruetsu',
          name: 'Maruetsu マルエツ',
          jp: 'マルエツ',
          region: 'kanto',
          desc: '东京市区高密度分布，不少门店营业至深夜/24h',
          query: 'マルエツ スーパー'
        },
        {
          id: 'tamade',
          name: '玉出 スーパー玉出',
          jp: 'スーパー玉出',
          region: 'kansai',
          desc: '大阪经典平价生鲜与熟食超市，多为 24 小时营业',
          query: 'スーパー玉出'
        },
        {
          id: 'hankyu_oasis',
          name: '阪急 Oasis',
          jp: '阪急オアシス',
          region: 'kansai',
          desc: '大阪/京都核心区高颜值生鲜超市，和牛与果蔬品质佳',
          query: '阪急オアシス'
        },
        {
          id: 'kohyo',
          name: 'KOHYO コーヨー',
          jp: 'KOHYO',
          region: 'kansai',
          desc: '关西永旺系高品质都市生鲜超市，位置便利',
          query: 'KOHYO スーパー'
        },
        {
          id: 'seijoishii',
          name: '成城石井',
          jp: '成城石井',
          region: 'all',
          desc: '车站/商圈精品超市，进口食材、熟食与甜品品质佳',
          query: '成城石井'
        },
        {
          id: 'sugimoto',
          name: '杉本精肉店（スギモト）',
          jp: 'スギモト',
          region: 'chubu',
          desc: '名古屋百年和牛精肉老字号，高岛屋B2/荣松坂屋B1，19:00后常打折',
          query: 'スギモト 精肉店 名古屋'
        },
        {
          id: 'tsuruya',
          name: 'TSURUYA ツルヤ',
          jp: 'ツルヤ',
          region: 'chubu',
          desc: '长野/松本封神级本地超市，信州生鲜肉类、苹果汁与烘焙必逛',
          query: 'ツルヤ スーパー'
        },
        {
          id: 'valor',
          name: 'Valor バロー',
          jp: 'バロー',
          region: 'chubu',
          desc: '日本中部最大平价生鲜连锁超市，名古屋/岐阜/富山门店密集',
          query: 'バロー スーパー'
        },
        {
          id: 'albis',
          name: 'Albis アルビス',
          jp: 'アルビス',
          region: 'chubu',
          desc: '富山/北陆高口碑本地生鲜超市，海鲜刺身与肉类非常新鲜',
          query: 'アルビス スーパー'
        },
        {
          id: 'feel',
          name: 'Feel フィール',
          jp: 'フィール',
          region: 'chubu',
          desc: '名古屋市区常见生鲜与熟食超市，买肉买菜便捷',
          query: 'フィール スーパー 名古屋'
        }
      ]
    },
    {
      id: 'convenience',
      label: '便利店',
      icon: '🏪',
      subtitle: '24 小时零食饮品、热食便当与取现',
      allItem: {
        name: '全部便利店',
        jp: 'コンビニ',
        desc: '在地图上查看附近全部便利店',
        query: 'コンビニ'
      },
      brands: [
        {
          id: 'seven',
          name: '7-Eleven (711)',
          jp: 'セブン-イレブン',
          region: 'all',
          desc: '饭团/便当/现磨咖啡综合最强，ATM 支持银联/外卡取现',
          query: 'セブン-イレブン'
        },
        {
          id: 'familymart',
          name: '全家 FamilyMart',
          jp: 'ファミリーマート',
          region: 'all',
          desc: '招牌 Famichiki 脆皮炸鸡与甜品人气极高',
          query: 'ファミリーマート'
        },
        {
          id: 'lawson',
          name: '罗森 Lawson',
          jp: 'ローソン',
          region: 'all',
          desc: '炸鸡君与 Uchi Café 瑞士卷甜品天花板',
          query: 'ローソン'
        },
        {
          id: 'natural_lawson',
          name: 'Natural Lawson',
          jp: 'ナチュラルローソン',
          region: 'kanto',
          desc: '东京圈主打健康低卡轻食、烘焙面包与特色饮品',
          query: 'ナチュラルローソン'
        },
        {
          id: 'ministop',
          name: 'Ministop',
          jp: 'ミニストップ',
          region: 'all',
          desc: '现做北海道牛奶霜淇淋与现炸热食口碑极佳',
          query: 'ミニストップ'
        }
      ]
    },
    {
      id: 'restaurant',
      label: '餐厅',
      icon: '🍽️',
      subtitle: '高口碑连锁随时不踩雷，已录菜单可直接点菜',
      allItem: {
        name: '全部周边餐厅',
        jp: 'レストラン',
        desc: '在地图上查看附近全部营业中餐厅',
        query: 'レストラン'
      },
      brands: [
        {
          id: 'torikizoku',
          name: '鸟贵族',
          jp: '鳥貴族',
          region: 'all',
          desc: '全品均一价平价烤串居酒屋，宵夜小酌首选',
          query: '鳥貴族'
        },
        {
          id: 'katsu_midori',
          name: '回し寿司 活（活美登利）',
          jp: '回し寿司活 / Mawashizushi Katsu',
          region: 'kanto',
          desc: '东京/横滨高性价比现握回转寿司（与「梅丘寿司の美登利」为不同公司，请认准「回し寿司活」）',
          query: '回し寿司活'
        },
        {
          id: 'sushiro',
          name: '寿司郎',
          jp: 'スシロー',
          region: 'all',
          desc: '日本第一人气平价回转寿司，平板点单友好',
          query: 'スシロー'
        },
        {
          id: 'kura',
          name: '藏寿司',
          jp: 'くら寿司',
          region: 'all',
          desc: '每满 5 盘可抽扭蛋，全自助点单轻松无压力',
          query: 'くら寿司'
        },
        {
          id: 'hamasushi',
          name: '滨寿司',
          jp: 'はま寿司',
          region: 'all',
          desc: '平价大盘回转寿司，提供中文点单界面',
          query: 'はま寿司'
        },
        {
          id: 'isomaru',
          name: '矶丸水产',
          jp: '磯丸水産',
          region: 'all',
          desc: '多数 24 小时营业，桌边现烤蟹味噌甲罗烧与海鲜',
          query: '磯丸水産'
        },
        {
          id: 'yakiniku_like',
          name: '烧肉 Like',
          jp: '焼肉ライク',
          region: 'all',
          desc: '一人一炉快速烧肉，社恐友好且出餐快',
          query: '焼肉ライク'
        },
        {
          id: 'ichiran',
          name: '一兰拉面',
          jp: '一蘭',
          region: 'all',
          desc: '单人隔间豚骨拉面，深夜营业救星',
          query: '一蘭',
          menuId: 'ichiran_shibuya'
        },
        {
          id: 'jojoen',
          name: '叙々苑',
          jp: '叙々苑',
          region: 'all',
          desc: '经典高档日式烧肉，午市套餐性价比高',
          query: '叙々苑',
          menuId: 'jojoen_shinjuku'
        },
        {
          id: 'matsuya',
          name: '松屋',
          jp: '松屋',
          region: 'all',
          desc: '24 小时平价牛肉饭与烧肉定食，食券机点单',
          query: '松屋'
        },
        {
          id: 'sukiya',
          name: '食其家',
          jp: 'すき家',
          region: 'all',
          desc: '招牌芝士牛肉饭与鳗鱼牛丼，全天随时可吃',
          query: 'すき家'
        },
        {
          id: 'ootoya',
          name: '大户屋',
          jp: '大戸屋',
          region: 'all',
          desc: '现点现做健康家常日式定食，烤鱼炸鸡都很稳',
          query: '大戸屋'
        },
        {
          id: 'yayoiken',
          name: '弥生轩',
          jp: 'やよい軒',
          region: 'all',
          desc: '平价热乎日式定食，白米饭通常可免费续碗',
          query: 'やよい軒'
        },
        {
          id: 'saizeriya',
          name: '萨莉亚',
          jp: 'サイゼリヤ',
          region: 'all',
          desc: '日本超平价意餐，吃腻日料随时换口味',
          query: 'サイゼリヤ'
        },
        {
          id: 'yabaton',
          name: '矢场味噌猪排（矢場とん）',
          jp: '矢場とん',
          region: 'chubu',
          desc: '名古屋灵魂美食，浓郁赤味噌炸猪排定食',
          query: '矢場とん'
        },
        {
          id: 'horaiken',
          name: '蓬莱轩 鳗鱼饭三吃',
          jp: 'あつた蓬莱軒',
          region: 'chubu',
          desc: '名古屋鳗鱼饭三吃百年老字号，炭烤焦香外脆内嫩',
          query: 'あつた蓬莱軒',
          menuId: 'nagoya_hitsumabushi'
        },
        {
          id: 'yamachan',
          name: '世界的山将（世界の山ちゃん）',
          jp: '世界の山ちゃん',
          region: 'chubu',
          desc: '名古屋名物胡椒炸鸡翅居酒屋，宵夜配生啤超赞',
          query: '世界の山ちゃん'
        }
      ],
      quickGenres: [
        { id: 'g_ramen', icon: '🍜', name: '附近拉面', jp: 'ラーメン', query: 'ラーメン' },
        { id: 'g_yakiniku', icon: '🥩', name: '附近烤肉', jp: '焼肉', query: '焼肉' },
        { id: 'g_sushi', icon: '🍣', name: '附近寿司', jp: '寿司', query: '寿司' },
        { id: 'g_izakaya', icon: '🏮', name: '附近居酒屋', jp: '居酒屋', query: '居酒屋' }
      ]
    }
  ],
  nagoyaShopping: [
    {
      id: 'ns_sugimoto',
      cat: '买肉自炊',
      name: '杉本精肉店（スギモト）',
      area: 'JR名古屋高岛屋 B2 / 荣松坂屋本馆 B1',
      highlights: '名古屋百年肉铺老字号，顶级松阪牛、黑毛和牛寿喜烧薄片与厚切牛排，品质极稳',
      tips: '营业至20:00，19:00后常有折扣，可刷卡',
      query: 'スギモト ジェイアール名古屋タカシマヤ'
    },
    {
      id: 'ns_lopia',
      cat: '买肉自炊',
      name: 'Lopia（ロピア）千种店',
      area: '地铁东山线千种站旁（距荣仅2站）',
      highlights: '精肉专门店起家，肉类柜台体量极大、性价比天花板，招牌みなもと牛极划算',
      tips: '基本仅收现金！推车需100日元硬币押金',
      query: 'ロピア 千種店 名古屋'
    },
    {
      id: 'ns_aeon_noritake',
      cat: '综合商超',
      name: 'AEON STYLE（则武花园店）',
      area: '名古屋站步行约12分，紧邻丰田产业技术纪念馆',
      highlights: '和牛、海鲜、蔬果、寿喜烧汁、生食蛋与酒水一站配齐，逛完博物馆顺路买',
      tips: '08:00-22:00，可刷卡',
      query: 'イオンスタイル 名古屋則武'
    },
    {
      id: 'ns_maxvalu',
      cat: '深夜补货',
      name: 'MaxValu（24小时超市）',
      area: '名古屋站西侧（太阁通口）周边',
      highlights: '晚归补买食材、宵夜与次日早餐非常方便',
      tips: '24小时营业',
      query: 'マックスバリュ 名古屋駅'
    },
    {
      id: 'ns_meieki',
      cat: '购物片区',
      name: '名古屋站片区（高岛屋 / Gate Tower Mall / Midland Square / Bic Camera）',
      area: '名古屋站无缝直连',
      highlights: '高岛屋美妆/服饰/户外/伴手礼极全；Midland Square安静逛一线精品；西口Bic Camera买电器药妆',
      tips: '注意：名铁百货本店与近铁Passe已于2026年2月底闭店，勿跑空',
      query: 'ジェイアール名古屋タカシマヤ'
    },
    {
      id: 'ns_sakae',
      cat: '购物片区',
      name: '荣商圈（松坂屋 / 名古屋荣三越 / LACHIC）',
      area: '地铁东山线荣站（距名站2站5分）',
      highlights: '街道宽敞人少，松坂屋体量大，LACHIC适合日系选物与生活器物',
      tips: '注意：原松坂屋南馆Yodobashi已撤出，买家电留给名站Bic Camera',
      query: '松坂屋 名古屋店'
    }
  ]
};
