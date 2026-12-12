/**
 * Nippon 日本旅行地图 · 地点与翻译菜单数据文件
 * ------------------------------------------------------------
 * 维护指南：
 * 1. 全局配置：在 meta 中修改标题、副标题和日元汇率 (jpyToCny)。
 * 2. 城市筛选：在每个地点的 city 字段填写城市（如 '东京'、'京都'、'大阪'），
 *    超过 1 个城市时页面顶部会自动出现城市筛选条。
 * 3. 分类取值 (cat)：
 *    - 'food'    🍜 餐厅
 *    - 'scenic'  🏞️ 景点
 *    - 'shop'    🛍️ 购物
 *    - 'hotel'   🏨 住宿
 *    - 'transit' 🚉 交通
 * 4. 翻译菜单 (menu)：
 *    - menu.images: 可放入翻译好的菜单原图 [{ url: './images/xxx.jpg', caption: '菜单翻译' }]
 *    - menu.periods: 仅放 1 项时不显示时段切换条；放 2 项（如 lunch / dinner）自动显示午/晚市切换
 *    - 菜品 shortlist: true 表示默认置顶到「⭐ 备选 / 想吃清单」中
 */
window.NIPPON_DATA = {
  meta: {
    title: 'Nippon · 日本旅行地图',
    subtitle: '翻译菜单 · 备选点单 · Google 导航',
    jpyToCny: 0.048
  },
  places: [
    {
      id: 'tokyo_afuri_harajuku',
      city: '东京',
      name: 'AFURI 原宿店（柚子盐拉面）',
      jpName: 'AFURI 原宿',
      cat: 'food',
      area: '原宿 · 明治神宫前',
      address: '東京都渋谷区千駄ヶ谷3-63-1 グランデフォレスタ 1F',
      lat: 35.67166,
      lng: 139.70394,
      summary: '东京人气柚子系淡丽拉面代表店，鸡汤清澈带清新柚子果香，搭配炭火现烤叉烧与细直面，逛完原宿表参道或明治神宫正好顺路来一碗。',
      previewTags: ['柚子盐拉面', '炙烤叉烧饭', '仅无现金'],
      pros: [
        '柚子盐汤底清爽不腻，相比浓厚豚骨更适合连吃几顿大餐后换口味',
        '从上午 10:30 营业到深夜 23:00，避开 12:00–13:30 饭点几乎不用久等',
        '吧台整洁明亮，一人食或两三人同行都很自在'
      ],
      cons: [
        '门店完全不收现金（完全キャッシュレス），必须准备信用卡、Suica 西瓜卡或手机扫码支付',
        '食券机点单选好后，店员会再口头确认鸡油选「淡丽」还是「醇厚（まろ味）」'
      ],
      diningInfo: {
        hours: '10:30–23:00（无休）',
        payment: '仅无现金（刷卡/Suica/扫码）',
        paymentType: 'cashless',
        ordering: '门口食券机自助点单',
        reservation: '无需预约，现场排队',
        reserveUrl: '',
        budget: '¥1,300–2,000'
      },
      photos: [],
      photoHint: '可在实拍区直接从相册贴入原宿店面、食券机或拉面打卡照片。',
      reviewLink: 'https://www.google.com/maps/search/?api=1&query=AFURI+Harajuku+Tokyo',
      menu: {
        note: '点单时鸡油推荐选「淡丽（たんれい）」更清爽；喜欢浓郁口感可选「まろ味（浓厚）」。全店仅支持无现金支付。',
        images: [],
        periods: [
          {
            id: 'allday',
            label: '全天菜单',
            timeHint: '10:30–23:00',
            categories: [
              {
                name: '🍜 招牌拉面',
                items: [
                  {
                    id: 'afuri_yuzu_shio',
                    cn: '柚子盐拉面（招牌必点）',
                    jp: '柚子塩らーめん',
                    price: 1390,
                    desc: '清澈鸡汤融合天然柚子汁，配炙烤猪肩叉烧与半熟溏心蛋',
                    tags: ['招牌', '必点'],
                    shortlist: true
                  },
                  {
                    id: 'afuri_yuzu_shoyu',
                    cn: '柚子酱油拉面',
                    jp: '柚子醤油らーめん',
                    price: 1390,
                    desc: '酱油醇香更明显，尾调依然带有柚子清香',
                    tags: ['人气']
                  },
                  {
                    id: 'afuri_yuzu_tsuyu',
                    cn: '柚子露沾面',
                    jp: '柚子露つけ麺',
                    price: 1490,
                    desc: '冷面配温热酸甜柚子酱油沾汁，面条更有嚼劲',
                    tags: ['沾面']
                  },
                  {
                    id: 'afuri_yuzu_ratan',
                    cn: '柚子辣汤面',
                    jp: '柚子辣湯麺',
                    price: 1580,
                    desc: '微辣香麻风味，适合想吃点辣口的伙伴',
                    tags: ['微辣']
                  }
                ]
              },
              {
                name: '🍚 饭类与配菜',
                items: [
                  {
                    id: 'afuri_chashu_rice',
                    cn: '炙烤切块叉烧饭',
                    jp: '炙りコロチャーシュー飯',
                    price: 680,
                    desc: '炭火现烤切丁叉烧铺满热米饭，配萝卜泥与特调酱汁，强烈推荐加点',
                    tags: ['必点配角'],
                    shortlist: true
                  },
                  {
                    id: 'afuri_ajitama',
                    cn: '单加半熟溏心蛋',
                    jp: '味玉',
                    price: 200,
                    desc: '入味流心蛋，想吃双倍蛋可加',
                    tags: ['加料']
                  }
                ]
              },
              {
                name: '🍺 饮品',
                items: [
                  {
                    id: 'afuri_yuzu_beer',
                    cn: '柚子艾尔精酿啤酒',
                    jp: 'ゆずエールビール',
                    price: 780,
                    desc: '果香清爽的 AFURI 限定款精酿',
                    tags: ['酒精']
                  },
                  {
                    id: 'afuri_oolong',
                    cn: '冰乌龙茶',
                    jp: 'ウーロン茶',
                    price: 380,
                    desc: '解腻无糖茶饮',
                    tags: []
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: 'tokyo_jojoen_shinjuku',
      city: '东京',
      name: '叙々苑 游玄亭（新宿店）',
      jpName: '叙々苑 游玄亭 新宿',
      cat: 'food',
      area: '新宿 · 歌舞伎町',
      address: '東京都新宿区歌舞伎町1-10-7 叙々苑ビル',
      lat: 35.69482,
      lng: 139.70163,
      summary: '叙々苑旗下的高端品牌「游玄亭」，和风庭院式雅致包厢环境与细致服务兼备。午市套餐性价比极高，晚市则适合慢慢单点招牌盐葱牛舌与壶渍牛肋排。',
      previewTags: ['午市超值套餐', '特选盐葱牛舌', '建议预约'],
      pros: [
        '11:30–15:00 午市套餐价格不到晚市一半，就能吃到招牌黑毛和牛、沙拉、泡菜和甜品',
        '包厢与半包厢私密性好，抽风系统强，吃完身上基本不留油烟味',
        '新宿站东口步行约 5 分钟即达，晚上逛街后顺道安排很省心'
      ],
      cons: [
        '非常热门，无论午市还是晚市都建议提前上官网预约，直接 Walk-in 容易没位',
        '晚市时段通常加收 10% 服务费，且部分顶级部位单价较高'
      ],
      diningInfo: {
        hours: '11:30–22:00（午市至15:00）',
        payment: '可刷卡 / 现金（晚市收10%服务费）',
        paymentType: 'card',
        ordering: '入座人工点单',
        reservation: '强烈建议官网提前预约',
        reserveUrl: 'https://www.jojoen.co.jp/shop/yugentei/shinjuku/',
        budget: '午市 ¥4,000+ / 晚市 ¥12,000+'
      },
      photos: [],
      photoHint: '可补充门头和风庭院或烤肉实拍图，到店对照打卡。',
      reviewLink: 'https://www.jojoen.co.jp/shop/yugentei/shinjuku/',
      menu: {
        note: '午市 (11:30–15:00) 主打性价比套餐，可点上方标签切换「午市套餐」或「晚市单点」。',
        images: [],
        periods: [
          {
            id: 'lunch',
            label: '☀️ 午市套餐',
            timeHint: '11:30–15:00',
            categories: [
              {
                name: '🍱 午间烧肉套餐',
                items: [
                  {
                    id: 'jj_lunch_yakiniku',
                    cn: '游玄亭经典烧肉午市套餐',
                    jp: '焼肉ランチ',
                    price: 3800,
                    desc: '含牛五花+里脊拼盘、叙々苑沙拉、泡菜、小菜、米饭、汤与餐后甜品饮品',
                    tags: ['高性价比', '招牌'],
                    shortlist: true
                  },
                  {
                    id: 'jj_lunch_ginmi',
                    cn: '吟味精选和牛午市套餐',
                    jp: '吟味ランチ',
                    price: 6800,
                    desc: '升级特选牛五花、特选里脊与厚切牛舌三拼，肉质油脂更绵密',
                    tags: ['严选和牛']
                  }
                ]
              },
              {
                name: '🥗 加点配菜',
                items: [
                  {
                    id: 'jj_lunch_salad',
                    cn: '叙々苑招牌麻油沙拉（加点）',
                    jp: '叙々苑サラダ',
                    price: 950,
                    desc: '去皮黄瓜与爽脆生菜拌芝麻香油，非常开胃解腻',
                    tags: ['招牌配菜'],
                    shortlist: true
                  }
                ]
              }
            ]
          },
          {
            id: 'dinner',
            label: '🌙 晚市单点',
            timeHint: '15:00–22:00（另收10%服务费）',
            categories: [
              {
                name: '🥩 招牌烤肉',
                items: [
                  {
                    id: 'jj_dinner_tan',
                    cn: '特选盐葱牛舌',
                    jp: 'タン塩焼',
                    price: 3600,
                    desc: '裹住葱花轻烤一面即可，脆嫩鲜香，几乎桌桌必点',
                    tags: ['必点', '招牌'],
                    shortlist: true
                  },
                  {
                    id: 'jj_dinner_tsubo',
                    cn: '秘制壶渍牛肋排',
                    jp: '壺漬カルビ焼',
                    price: 4000,
                    desc: '整条牛肋排泡在果味秘制酱汁小陶壶里，配大虾与蔬菜剪开烤制',
                    tags: ['必点', '招牌'],
                    shortlist: true
                  },
                  {
                    id: 'jj_dinner_rosu',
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
                    id: 'jj_dinner_bibimbap',
                    cn: '石锅拌饭',
                    jp: '石焼ビビンバ',
                    price: 1900,
                    desc: '锅巴香脆，店员可协助现场拌好分装',
                    tags: ['主食']
                  },
                  {
                    id: 'jj_dinner_reimen',
                    cn: '爽口冷面',
                    jp: '冷麺',
                    price: 1600,
                    desc: '烤肉后收尾极佳，汤底冰凉酸甜解腻',
                    tags: ['解腻']
                  }
                ]
              },
              {
                name: '🍺 饮品',
                items: [
                  {
                    id: 'jj_dinner_beer',
                    cn: '生啤酒（中杯）',
                    jp: '生ビール',
                    price: 950,
                    desc: '冰爽现打生啤，配烤肉绝配',
                    tags: ['酒精']
                  },
                  {
                    id: 'jj_dinner_oolong',
                    cn: '乌龙茶',
                    jp: 'ウーロン茶',
                    price: 600,
                    desc: '解腻无糖茶饮',
                    tags: []
                  }
                ]
              }
            ]
          }
        ]
      }
    }
  ]
};
