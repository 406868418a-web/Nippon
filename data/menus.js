/**
 * Nippon 旅行行程清单 · 共享餐厅翻译菜单数据 (data/menus.js)
 * ------------------------------------------------------------
 * 维护指南：
 * 1. 全局汇率：修改 jpyToCny（例如 0.048 表示 1 日元 ≈ 0.048 人民币）。
 * 2. 新增一家餐厅菜单：在 menus 对象下增加一个唯一键（如 'tokyo_afuri'），
 *    然后在行程的饭店卡片上设置 "menuId": "tokyo_afuri" 即可挂载。
 * 3. 多时段菜单：periods 放 1 项时不显示切换条；放 2 项（如 dinner / lunch）自动显示切换。
 * 4. 菜单原图：在 images 中填入 [{ url: './images/menu1.jpg', caption: '翻译图' }] 即可点击放大对照。
 * 5. 备选菜品：菜品对象加上 shortlist: true，打开菜单即自动置顶在「⭐ 备选 / 想吃清单」。
 */
window.NIPPON_MENUS = {
  jpyToCny: 0.048,
  menus: {
    jojoen_shinjuku: {
      title: '叙々苑 游玄亭（新宿店）',
      jpTitle: '叙々苑 游玄亭 新宿',
      diningInfo: {
        hours: '11:30–翌3:00（午市：平日至16:00，周末至14:30）',
        payment: '可刷卡 / 现金（晚市收10%服务费）',
        paymentType: 'card',
        ordering: '入座人工点单',
        reservation: '已预约 19:00 · 窗边席',
        reserveUrl: 'https://www.jojoen.co.jp/shop/yugentei/shinjuku/',
        budget: '午市 ¥4,000+ / 晚市 ¥12,000+'
      },
      note: '晚市点单为主，如需中午去吃可切换上方「☀️ 午市套餐」查看高性价比定食。',
      images: [],
      periods: [
        {
          id: 'dinner',
          label: '🌙 晚市单点',
          timeHint: '全天单点 / 晚市另收10%服务费',
          categories: [
            {
              name: '🥩 招牌烤肉',
              items: [
                {
                  id: 'jj_tan',
                  cn: '特选盐葱牛舌',
                  jp: 'タン塩焼',
                  price: 3600,
                  desc: '裹住葱花轻烤单面即可，脆嫩鲜香，几乎桌桌必点',
                  tags: ['必点', '招牌'],
                  shortlist: true
                },
                {
                  id: 'jj_tsubo',
                  cn: '秘制壶渍牛肋排',
                  jp: '壺漬カルビ焼',
                  price: 4000,
                  desc: '整条牛肋排泡在果味秘制酱汁陶壶中，配大虾与蔬菜剪开烤制',
                  tags: ['必点', '招牌'],
                  shortlist: true
                },
                {
                  id: 'jj_rosu',
                  cn: '特选和牛里脊',
                  jp: '特選ロース焼',
                  price: 4800,
                  desc: '雪花纹理细腻均匀，入口柔软化汁',
                  tags: ['严选和牛']
                }
              ]
            },
            {
              name: '🍚 主食与汤品',
              items: [
                {
                  id: 'jj_bibimbap',
                  cn: '石锅拌饭',
                  jp: '石焼ビビンバ',
                  price: 1900,
                  desc: '锅巴香脆，可请店员帮忙拌匀分装',
                  tags: ['主食']
                },
                {
                  id: 'jj_reimen',
                  cn: '爽口冷面',
                  jp: '冷麺',
                  price: 1600,
                  desc: '烤肉后收尾极佳，酸甜冰凉解腻',
                  tags: ['解腻']
                }
              ]
            },
            {
              name: '🍺 饮品',
              items: [
                {
                  id: 'jj_beer',
                  cn: '生啤酒（中杯）',
                  jp: '生ビール',
                  price: 950,
                  desc: '冰爽现打生啤',
                  tags: ['酒精']
                },
                {
                  id: 'jj_oolong',
                  cn: '乌龙茶',
                  jp: 'ウーロン茶',
                  price: 600,
                  desc: '解腻无糖茶饮',
                  tags: []
                }
              ]
            }
          ]
        },
        {
          id: 'lunch',
          label: '☀️ 午市套餐',
          timeHint: '平日 11:30–16:00 / 周末 11:30–14:30',
          categories: [
            {
              name: '🍱 午间烧肉套餐',
              items: [
                {
                  id: 'jj_lunch_yakiniku',
                  cn: '经典烧肉午市套餐',
                  jp: '焼肉ランチ',
                  price: 3800,
                  desc: '含牛五花+里脊拼盘、叙々苑沙拉、泡菜、小菜、米饭、汤与餐后甜品饮品',
                  tags: ['高性价比', '招牌']
                },
                {
                  id: 'jj_lunch_salad',
                  cn: '叙々苑招牌麻油沙拉',
                  jp: '叙々苑サラダ',
                  price: 950,
                  desc: '去皮黄瓜与爽脆生菜拌芝麻香油，非常开胃',
                  tags: ['招牌配菜']
                }
              ]
            }
          ]
        }
      ]
    },

    rokkasen_shinjuku: {
      title: '六歌仙 西口本店（烤肉自助）',
      jpTitle: 'やきにく亭 六歌仙 西口本店',
      diningInfo: {
        hours: '11:00–23:00（L.O. 22:30，无休）',
        payment: '可刷卡 / 现金',
        paymentType: 'card',
        ordering: '入座平板/人工点单（120分钟放题）',
        reservation: '建议提前预约或错峰到店',
        reserveUrl: 'https://rokkasen.co.jp/',
        budget: '¥9,000–16,000/人'
      },
      note: '自助时间约 120 分钟（90 分钟最后加单），点套餐即可无限续点对应肉类与部分海鲜。',
      images: [],
      periods: [
        {
          id: 'allday',
          label: '放题与单点',
          timeHint: '11:00–23:00',
          categories: [
            {
              name: '🥩 放题套餐（自助）',
              items: [
                {
                  id: 'rk_yuki',
                  cn: '雪之宴（黑毛和牛+帝王蟹等放题）',
                  jp: '雪の宴（食べ放題）',
                  price: 9350,
                  desc: '高性价比人气档位，含黑毛和牛五花/里脊、盐烤牛舌、大虾扇贝及部分蟹类',
                  tags: ['高性价比', '招牌'],
                  shortlist: true
                },
                {
                  id: 'rk_tsuki',
                  cn: '月之宴（松阪牛+特上黑毛和牛放题）',
                  jp: '月の宴（食べ放題）',
                  price: 13200,
                  desc: '升级松阪牛、上等牛舌与更多高阶海鲜部位',
                  tags: ['豪华档']
                }
              ]
            },
            {
              name: '🦀 单点加菜 / 特色菜',
              items: [
                {
                  id: 'rk_crab',
                  cn: '烤帝王蟹腿',
                  jp: 'タラバガニ焼き',
                  price: 3800,
                  desc: '肉质饱满鲜甜，烤至微焦最香',
                  tags: ['海鲜']
                },
                {
                  id: 'rk_fugu',
                  cn: '河豚刺身',
                  jp: 'ふぐ刺し',
                  price: 2800,
                  desc: '薄切透亮河豚刺身，配酸橙醋蘸汁',
                  tags: ['刺身']
                }
              ]
            }
          ]
        }
      ]
    },

    imahan_asakusa: {
      title: '浅草今半 国际通本店（寿喜烧）',
      jpTitle: '浅草今半 国際通り本店',
      diningInfo: {
        hours: '11:30–21:30（L.O. 20:30；14:30–16:00 午晚切换可能暂歇）',
        payment: '可刷卡 / 现金',
        paymentType: 'card',
        ordering: '入座人工点单（女将现场涮煮）',
        reservation: '建议官网预约，未约上 11:15 前排队',
        reserveUrl: 'https://www.asakusaimahan.co.jp/',
        budget: '午市 ¥4,500+ / 晚市 ¥13,000+'
      },
      note: '明治 28 年创立老字号，全程有穿和服的服务员现场控制火候帮煮；午市套餐性价比明显高于晚市。',
      images: [],
      periods: [
        {
          id: 'lunch',
          label: '☀️ 午市套餐',
          timeHint: '平日 11:30–16:00 / 周末 11:30–14:30',
          categories: [
            {
              name: '🍲 午间限定寿喜烧 & 牛丼',
              items: [
                {
                  id: 'im_lunch_sukiyaki',
                  cn: '午间寿喜烧御膳',
                  jp: 'すき焼昼膳',
                  price: 5500,
                  desc: '招牌黑毛和牛寿喜烧+京葱蔬菜拼盘、生鸡蛋蘸液、前菜、米饭、味噌汤',
                  tags: ['招牌', '必点'],
                  shortlist: true
                },
                {
                  id: 'im_lunch_tokujo',
                  cn: '特上霜降寿喜烧御膳',
                  jp: '特上すき焼昼膳',
                  price: 7700,
                  desc: '升级更高油花等级的黑毛和牛，入口即化感更强',
                  tags: ['严选和牛']
                },
                {
                  id: 'im_lunch_gyudon',
                  cn: '百年牛丼（限量招牌）',
                  jp: '百年牛丼',
                  price: 2200,
                  desc: '秘制寿喜烧酱汁慢炖黑毛和牛，预算友好且风味浓郁',
                  tags: ['限量', '高性价比']
                }
              ]
            }
          ]
        },
        {
          id: 'dinner',
          label: '🌙 晚市会席',
          timeHint: '15:00–20:30',
          categories: [
            {
              name: '🥩 晚市正餐套餐',
              items: [
                {
                  id: 'im_dinner_course',
                  cn: '特选黑毛和牛寿喜烧套餐',
                  jp: '特選すき焼コース',
                  price: 14300,
                  desc: '含前菜、刺身、特选黑毛和牛寿喜烧全程桌边料理、主食及甜点',
                  tags: ['正式会席']
                }
              ]
            }
          ]
        }
      ]
    },

    irokawa_asakusa: {
      title: '浅草 鳗鱼饭 色川',
      jpTitle: 'うなぎ 色川',
      diningInfo: {
        hours: '11:30–14:00（卖完即止；周日及节假日公休）',
        payment: '仅收现金（Cash Only）',
        paymentType: 'cash',
        ordering: '排队时提前确认点单 / 入座口头点单',
        reservation: '不可预约，仅现场排队',
        reserveUrl: '',
        budget: '¥4,000–5,500'
      },
      note: '百年江户前炭烤鳗鱼老店，只营业中午短短两小时且卖完就收摊！务必提前备好充足日元现金。',
      images: [],
      periods: [
        {
          id: 'allday',
          label: '午间菜单',
          timeHint: '11:30–14:00',
          categories: [
            {
              name: '🍱 招牌炭烤鳗鱼饭',
              items: [
                {
                  id: 'ir_unaju_reg',
                  cn: '鳗重（常规份）',
                  jp: 'うな重',
                  price: 4200,
                  desc: '外皮微酥焦香、内里松软，酱汁咸鲜不甜腻，附酱菜',
                  tags: ['招牌', '必点'],
                  shortlist: true
                },
                {
                  id: 'ir_unaju_large',
                  cn: '鳗重（大份鳗鱼）',
                  jp: 'うな重（大）',
                  price: 5200,
                  desc: '鳗鱼分量加倍，胃口大的伙伴可选',
                  tags: ['加量']
                },
                {
                  id: 'ir_kimosui',
                  cn: '鳗肝清汤',
                  jp: '肝吸い',
                  price: 300,
                  desc: '清鲜解腻的传统日式鳗肝汤（默认不含，需单点）',
                  tags: ['汤品']
                }
              ]
            }
          ]
        }
      ]
    },

    ichiran_shibuya: {
      title: '一兰拉面 涩谷店',
      jpTitle: '一蘭 渋谷店',
      diningInfo: {
        hours: '24 小时营业',
        payment: '现金 / 交通卡 / 信用卡（食券机）',
        paymentType: 'card',
        ordering: '门口食券机购票 + 填写中文口味纸',
        reservation: '无需预约，现场排队',
        reserveUrl: '',
        budget: '¥1,100–1,800'
      },
      note: '入座前店员会给中文口味定制纸：首次吃推荐「汤浓度：基本 / 油腻度：基本 / 蒜泥：1/2片 / 秘制辣酱：1/2倍 / 面硬度：偏硬」。',
      images: [],
      periods: [
        {
          id: 'allday',
          label: '全天菜单',
          timeHint: '24小时营业',
          categories: [
            {
              name: '🍜 招牌拉面与配料',
              items: [
                {
                  id: 'ic_ramen',
                  cn: '天然豚骨拉面',
                  jp: '天然とんこつラーメン',
                  price: 1180,
                  desc: '经典浓厚猪骨汤配超细直面与秘制赤红辣酱',
                  tags: ['招牌', '必点'],
                  shortlist: true
                },
                {
                  id: 'ic_egg',
                  cn: '半熟盐煮蛋',
                  jp: '半熟塩ゆでたまご',
                  price: 160,
                  desc: '自带一包小盐，剥壳后直接放进拉面里吃刚好',
                  tags: ['人气配菜'],
                  shortlist: true
                },
                {
                  id: 'ic_kaedama',
                  cn: '替玉（追加一份面）',
                  jp: '替玉',
                  price: 210,
                  desc: '汤别喝完！吃剩面汤时把金属牌放桌上按下呼叫铃即可加面',
                  tags: ['加面']
                },
                {
                  id: 'ic_chashu',
                  cn: '追加叉烧（4片）',
                  jp: '追加チャーシュー',
                  price: 260,
                  desc: '想多吃肉可以单加一份瘦肉叉烧',
                  tags: ['加料']
                }
              ]
            },
            {
              name: '🍮 甜品',
              items: [
                {
                  id: 'ic_matcha',
                  cn: '抹茶杏仁豆腐',
                  jp: '抹茶杏仁豆腐',
                  price: 390,
                  desc: '饭后解腻小甜品，淋有黑蜜与抹茶粉',
                  tags: ['甜品']
                }
              ]
            }
          ]
        }
      ]
    },

    bills_shichirigahama: {
      title: 'Bills 七里滨店（海景松饼）',
      jpTitle: 'bills 七里ヶ浜',
      diningInfo: {
        hours: '周二–周日 07:00–21:00 / 周一 07:00–17:00',
        payment: '可刷卡 / 无现金（无现金友好）',
        paymentType: 'card',
        ordering: '入座人工点单',
        reservation: '已预约 12:30 · 露台海景位',
        reserveUrl: 'https://billsjapan.com/jp/七里ヶ浜',
        budget: '¥2,500–4,000'
      },
      note: '号称“世界第一早餐”，坐在露台可以直接远眺湘南海岸与江之岛。松饼现点现做大约需等 15–20 分钟。',
      images: [],
      periods: [
        {
          id: 'allday',
          label: '全天餐单',
          timeHint: '周二–周日 07:00–21:00 / 周一 07:00–17:00',
          categories: [
            {
              name: '🥞 招牌早午餐',
              items: [
                {
                  id: 'bl_pancake',
                  cn: 'Ricotta 芝士香蕉松饼',
                  jp: 'リコッタパンケーキ',
                  price: 2000,
                  desc: '蓬松云朵般空气感松饼，配新鲜香蕉与蜂巢黄油、枫糖浆',
                  tags: ['招牌', '必点'],
                  shortlist: true
                },
                {
                  id: 'bl_eggs',
                  cn: '澳式有机炒蛋配酸种吐司',
                  jp: 'スクランブルエッグ＆トースト',
                  price: 1800,
                  desc: '奶油炒蛋滑嫩无比，搭配烤脆酸面包很顶饱',
                  tags: ['招牌'],
                  shortlist: true
                },
                {
                  id: 'bl_burger',
                  cn: '和牛芝士汉堡配薯条',
                  jp: '和牛バーガー',
                  price: 2600,
                  desc: '偏咸口主食选择，两人分享一份松饼+一份汉堡刚好甜咸搭配',
                  tags: ['咸口']
                }
              ]
            },
            {
              name: '☕ 饮品',
              items: [
                {
                  id: 'bl_flatwhite',
                  cn: '澳白咖啡（Flat White）',
                  jp: 'フラットホワイト',
                  price: 750,
                  desc: '来自悉尼品牌的招牌浓缩奶咖',
                  tags: ['咖啡']
                }
              ]
            }
          ]
        }
      ]
    }
  }
};
