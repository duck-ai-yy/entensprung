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
    ['ment', 'das'], ['chen', 'das'], ['um', 'das'],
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
das|Hemd|shirt|衬衫
der|Mann|man|男人
der|Vater|father|父亲
der|Sohn|son|儿子
der|Freund|friend|朋友
der|Arzt|doctor|医生
der|Lehrer|teacher|老师
der|Tag|day|天
der|Abend|evening|晚上
der|Monat|month|月
der|Brief|letter|信
der|Computer|computer|电脑
der|Supermarkt|supermarket|超市
der|Park|park|公园
der|Garten|garden|花园
der|Hund|dog|狗
der|Fisch|fish|鱼
der|Kuchen|cake|蛋糕
der|Tee|tea|茶
der|Zucker|sugar|糖
der|Kopf|head|头
die|Frau|woman|女人
die|Mutter|mother|母亲
die|Tochter|daughter|女儿
die|Schwester|sister|姐妹
die|Familie|family|家庭
die|Woche|week|星期
die|Stunde|hour|小时
die|Nacht|night|夜晚
die|Arbeit|work|工作
die|Sprache|language|语言
die|Frage|question|问题
die|Antwort|answer|回答
die|Karte|card, map|卡片；地图
die|Tasche|bag|包
die|Lampe|lamp|灯
die|Blume|flower|花
die|Katze|cat|猫
die|Suppe|soup|汤
die|Kartoffel|potato|土豆
die|Flasche|bottle|瓶子
die|Jacke|jacket|夹克
das|Jahr|year|年
das|Land|country|国家
das|Wetter|weather|天气
das|Geld|money|钱
das|Foto|photo|照片
das|Handy|mobile phone|手机
das|Telefon|telephone|电话
das|Bild|picture|图片
das|Wort|word|词
das|Hotel|hotel|酒店
das|Restaurant|restaurant|餐厅
das|Kino|cinema|电影院
das|Flugzeug|aeroplane|飞机
das|Bad|bathroom|浴室
das|Fleisch|meat|肉
das|Obst|fruit|水果
das|Salz|salt|盐
das|Bier|beer|啤酒
das|Kleid|dress|连衣裙`,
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
das|Angebot|offer|优惠；报价
der|Ausflug|outing|郊游
der|Fahrer|driver|司机
der|Nachbar|neighbour|邻居|n
der|Gast|guest|客人
der|Chef|boss|老板
der|Beruf|profession|职业
der|Fehler|mistake|错误
der|Preis|price; prize|价格；奖
der|Teller|plate|盘子
der|Topf|pot|锅
der|Spiegel|mirror|镜子
der|Teppich|carpet|地毯
der|Regenschirm|umbrella|雨伞
der|Koffer|suitcase|行李箱
der|Wald|forest|森林
der|Berg|mountain|山
der|Himmel|sky|天空
der|Schnee|snow|雪
der|Anzug|suit|西装
der|Rucksack|backpack|双肩包
die|Haltestelle|stop (bus, tram)|车站
die|Ampel|traffic light|红绿灯
die|Apotheke|pharmacy|药店
die|Krankheit|illness|疾病
die|Erkältung|cold|感冒
die|Kasse|checkout|收银台
die|Quittung|receipt|收据
die|Größe|size|尺寸
die|Hose|trousers|裤子
die|Brille|glasses|眼镜
die|Reise|trip|旅行
die|Grenze|border|边境
die|Landschaft|landscape|风景
die|Heizung|heating|暖气
die|Miete|rent|房租
die|Ausbildung|vocational training|职业培训
die|Firma|company|公司
die|Einladung|invitation|邀请
die|Hochzeit|wedding|婚礼
die|Sendung|programme; parcel|节目；包裹
das|Gespräch|conversation|谈话
das|Gesicht|face|脸
das|Ohr|ear|耳朵
das|Bein|leg|腿
das|Herz|heart|心
das|Medikament|medicine|药
das|Rezept|recipe; prescription|菜谱；处方
das|Konto|account|账户
das|Paket|parcel|包裹
das|Gebäude|building|建筑
das|Dorf|village|村庄
das|Meer|sea|大海
das|Schiff|ship|船
das|Museum|museum|博物馆
das|Fest|celebration|节日
das|Spiel|game|游戏
das|Zeugnis|report, certificate|成绩单；证书
das|Gerät|device|设备
das|Dach|roof|屋顶
das|Werkzeug|tool|工具`,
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
das|Missverständnis|misunderstanding|误会
der|Nachteil|disadvantage|缺点
der|Anspruch|claim, entitlement|要求；权利
der|Antrag|application (formal)|申请
der|Aufwand|effort, expense|花费的精力
der|Bedarf|need|需求
der|Begriff|term, concept|概念
der|Bereich|area, field|领域
der|Einfluss|influence|影响
der|Glaube|belief|信念|n
der|Grund|reason|原因
der|Inhalt|content|内容
der|Konflikt|conflict|冲突
der|Lärm|noise|噪音
der|Rat|advice|建议
der|Schaden|damage|损失
der|Unterschied|difference|区别
der|Verlust|loss|损失；丧失
der|Versuch|attempt|尝试
der|Vorschlag|suggestion|提议
der|Widerspruch|contradiction; objection|矛盾；异议
die|Absicht|intention|意图
die|Aufmerksamkeit|attention|注意力
die|Bedeutung|meaning|意义
die|Behörde|public authority|政府机关
die|Bedingung|condition|条件
die|Eigenschaft|quality, trait|特性
die|Entwicklung|development|发展
die|Folge|consequence|后果
die|Freiheit|freedom|自由
die|Forschung|research|研究
die|Gefahr|danger|危险
die|Gelegenheit|opportunity|机会
die|Gerechtigkeit|justice|公正
die|Herausforderung|challenge|挑战
die|Kenntnis|knowledge|知识；了解
die|Leistung|performance, achievement|成绩；效能
die|Politik|politics|政治
die|Rücksicht|consideration|体谅
die|Veranstaltung|event|活动
die|Voraussetzung|requirement|前提
die|Wirtschaft|economy|经济
das|Argument|argument, reason|论据
das|Bedürfnis|need|需要
das|Beispiel|example|例子
das|Bewusstsein|consciousness|意识|inf
das|Gebiet|area, territory|地区
das|Gewissen|conscience|良心
das|Interesse|interest|兴趣
das|Klima|climate|气候
das|Lob|praise|表扬
das|Merkmal|feature|特征
das|Misstrauen|distrust|不信任|inf
das|Mitglied|member|成员
das|Recht|right; law|权利；法律
das|Selbstbewusstsein|self-confidence|自信|inf
das|Thema|topic|话题
das|Urteil|judgement|判断；判决
das|Verbot|ban|禁令
das|Vorbild|role model|榜样
das|Wissen|knowledge|知识|inf`
  }
};
