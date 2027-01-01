// Language pack. One word per line:  article|noun|English|中文|note
// note (optional): n = weak masculine (n-Deklination), inf = infinitive used as a noun
// To make another language, change ARTICLES, COLORS, SPEECH, RULES and WORDS.
window.PACK = {
  ARTICLES: ['der', 'die', 'das'],
  COLORS: ['#3f8cff', '#ff5d6c', '#2fb872'],
  SPEECH: 'de-DE',
  // A rule is shown only if the noun has this ending AND this article.
  RULES: [
    ['ung', 'die'], ['heit', 'die'], ['keit', 'die'], ['schaft', 'die'], ['ik', 'die'],
    ['chen', 'das'], ['um', 'das'],
    ['nis', 'das', 'mostly das, sometimes die', '多为 das，少数为 die'],
    ['e', 'die', 'most -e nouns are die', '大多数 -e 结尾是 die']
  ],
  NOTES: {
    n: ['Weak noun: adds -(e)n outside the nominative singular', '弱变化名词：除单数第一格外都加 -(e)n'],
    inf: ['A verb used as a noun is always das', '动词原形作名词，一律 das']
  },
  WORDS: {
    A1: `der|Tisch|table|桌子
der|Stuhl|chair|椅子
der|Apfel|apple|苹果
der|Bahnhof|train station|火车站
der|Zug|train|火车
der|Schlüssel|key|钥匙
der|Kaffee|coffee|咖啡
der|Termin|appointment|预约
der|Bruder|brother|兄弟
der|Löffel|spoon|勺子
der|Junge|boy|男孩|n
der|Käse|cheese|奶酪
der|Name|name|名字|n
die|Tür|door|门
die|Straße|street|街道
die|Wohnung|flat|公寓
die|Uhr|clock, watch|钟表
die|Stadt|city|城市
die|Milch|milk|牛奶
die|Schule|school|学校
die|Zeitung|newspaper|报纸
die|Hand|hand|手
die|Fahrkarte|ticket|车票
die|Küche|kitchen|厨房
die|Butter|butter|黄油
die|Gabel|fork|叉子
das|Buch|book|书
das|Haus|house|房子
das|Fenster|window|窗户
das|Mädchen|girl|女孩
das|Brot|bread|面包
das|Wasser|water|水
das|Kind|child|孩子
das|Auto|car|汽车
das|Bett|bed|床
das|Zimmer|room|房间
das|Messer|knife|刀
das|Ei|egg|鸡蛋
das|Gemüse|vegetables|蔬菜
das|Hemd|shirt|衬衫`,
    A2: `der|Kunde|customer|顾客|n
der|Flughafen|airport|机场
der|Urlaub|holiday|休假
der|Unfall|accident|事故
der|Ausweis|ID card|证件
der|Vertrag|contract|合同
der|Schrank|cupboard|柜子
der|Kollege|colleague|同事|n
der|Strand|beach|海滩
der|Kühlschrank|fridge|冰箱
der|Mantel|coat|大衣
der|Geburtstag|birthday|生日
der|Herbst|autumn|秋天
die|Gesundheit|health|健康
die|Rechnung|bill, invoice|账单
die|Prüfung|exam|考试
die|Treppe|stairs|楼梯
die|Versicherung|insurance|保险
die|Brücke|bridge|桥
die|Kreuzung|crossing|十字路口
die|Meinung|opinion|看法
die|Bewerbung|application|申请
die|Wand|wall|墙
die|Nachricht|message|消息
die|Insel|island|岛
die|Farbe|colour|颜色
das|Geschenk|present|礼物
das|Gepäck|luggage|行李
das|Formular|form|表格
das|Krankenhaus|hospital|医院
das|Gehalt|salary|工资
das|Rathaus|town hall|市政厅
das|Gewitter|thunderstorm|雷雨
das|Ergebnis|result|结果
das|Fahrrad|bicycle|自行车
das|Kissen|pillow|枕头
das|Päckchen|small parcel|小包裹
das|Gericht|dish; court|菜肴；法院
das|Essen|food, meal|饭菜|inf
das|Angebot|offer|优惠；报价`,
    B1: `der|Eindruck|impression|印象
der|Vorteil|advantage|优点
der|Zweifel|doubt|怀疑
der|Mut|courage|勇气
der|Beweis|proof|证据
der|Erfolg|success|成功
der|Umzug|move (house)|搬家
der|Verkehr|traffic|交通
der|Gedanke|thought|想法|n
der|Fortschritt|progress|进步
der|Ärger|trouble, anger|恼火
der|Zeuge|witness|证人|n
der|Streit|argument|争吵
die|Erfahrung|experience|经验
die|Entscheidung|decision|决定
die|Umwelt|environment|环境
die|Gesellschaft|society|社会
die|Geduld|patience|耐心
die|Angst|fear|恐惧
die|Verantwortung|responsibility|责任
die|Lösung|solution|解决办法
die|Fähigkeit|ability|能力
die|Beziehung|relationship|关系
die|Gewohnheit|habit|习惯
die|Ursache|cause|原因
die|Kritik|criticism|批评
die|Zukunft|future|未来
das|Verhalten|behaviour|行为|inf
das|Ereignis|event|事件
das|Verständnis|understanding|理解
das|Risiko|risk|风险
das|Gefühl|feeling|感觉
das|Ziel|goal|目标
das|Vertrauen|trust|信任|inf
das|Studium|university studies|大学学业
das|Geheimnis|secret|秘密
das|Gesetz|law|法律
das|Gedächtnis|memory|记忆力
das|Vorurteil|prejudice|偏见
das|Missverständnis|misunderstanding|误会`
  }
};
