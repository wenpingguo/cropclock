/**
 * Growing tips for the seeded plants, keyed by English name: the things the
 * care fields can't say, such as seasonal shade, pests common in Sydney or when
 * a crop turns bitter. Each English tip has a Chinese tip at the same position.
 * The seed fills these in only where a plant's tips are still blank.
 */
export const CARE_NOTES: Record<string, { en: string[]; zh: string[] }> = {
  Tomato: {
    en: [
      "Queensland fruit fly is the main summer pest in Sydney: bag fruit or use exclusion netting, and pick at first blush to ripen indoors.",
      "Water at the base in the morning; wet leaves in humid weather spread blight and leaf spot.",
      "Stake or cage at planting, and feed with a potash-rich fertiliser once flowering starts.",
    ],
    zh: [
      "昆士兰果蝇是悉尼夏季的主要害虫：给果实套袋或罩防虫网，果实刚转色时就采下，放在室内催熟。",
      "早上在根部浇水；潮湿天气打湿叶片容易传播疫病和叶斑病。",
      "定植时就立支架或笼架，开花后追施高钾肥。",
    ],
  },
  Lettuce: {
    en: [
      "Can be sown all year, but summer crops often bolt and taste bitter.",
      "In summer, grow in afternoon shade, keep the soil moist and pick the leaves young.",
      "Sow a few seeds every 2-3 weeks for a steady supply.",
    ],
    zh: [
      "全年都可以播种，但夏季种的生菜容易抽薹、叶子发苦。",
      "夏天要种在午后有遮阴的地方，保持土壤湿润，趁叶子嫩时采摘。",
      "每隔 2–3 周少量播种一次，可持续收获。",
    ],
  },
  Basil: {
    en: [
      "Pinch out flower heads as soon as they appear to keep the leaves coming.",
      "Hates cold: wait until nights stay above 10°C before planting out, and expect it to die back in winter.",
    ],
    zh: [
      "花穗一出现就掐掉，叶子才会持续生长。",
      "怕冷：夜间气温稳定在 10°C 以上再移栽到户外，冬季会枯萎。",
    ],
  },
  Zucchini: {
    en: [
      "Powdery mildew is common in humid late summer: water at the base, give plants room and remove badly affected leaves.",
      "If young fruit rots from the tip, the flowers aren't being pollinated; hand-pollinate with a male flower in the morning.",
      "Pick at 15-20 cm. Left longer they turn into marrows and the plant slows down.",
    ],
    zh: [
      "夏末潮湿时容易发生白粉病：在根部浇水，留足株距，剪除严重感染的叶片。",
      "幼果从顶端开始腐烂，说明授粉不良；早上用雄花给雌花人工授粉。",
      "长到 15–20 厘米就采摘。留得太久会长成大瓜，植株结果也会变慢。",
    ],
  },
  Cucumber: {
    en: [
      "Grow up a trellis to keep fruit clean and improve airflow against powdery mildew.",
      "Keep watering steady; dry spells make fruit bitter and misshapen.",
      "Pick often and young; leaving mature fruit on the vine stops the plant producing.",
    ],
    zh: [
      "搭架让它攀爬，果实更干净，通风好也能减少白粉病。",
      "浇水要均匀；干旱会让果实发苦、畸形。",
      "勤摘嫩瓜；老瓜留在藤上，植株就不再结果。",
    ],
  },
  Carrot: {
    en: [
      "Sow directly, as carrots don't transplant well. Mix the fine seed with sand to sow it evenly.",
      "Keep the surface moist until seedlings come up, which can take 3 weeks; a board or hessian over the row helps in warm weather.",
      "Thin to 5 cm apart, and avoid fresh manure, which makes roots fork.",
    ],
    zh: [
      "直接播种，胡萝卜不耐移栽。种子很细，可以拌沙撒播，更均匀。",
      "出苗前保持表土湿润，可能需要 3 周；天热时在播种行上盖木板或麻布会有帮助。",
      "间苗至每 5 厘米一株；不要施新鲜粪肥，否则根会分叉。",
    ],
  },
  Capsicum: {
    en: [
      "Needs warm soil to get going; plant out once nights stay above 12°C.",
      "Fruit fly attacks ripening fruit: net the plants, or pick and use the fruit green.",
      "Stake plants once they carry fruit, as the branches snap easily.",
    ],
    zh: [
      "土温够高才长得好；夜温稳定在 12°C 以上再定植。",
      "果蝇会危害转色中的果实：给植株罩网，或在青果期采收食用。",
      "结果后要立支架，枝条容易折断。",
    ],
  },
  "Green Beans": {
    en: [
      "Sow straight into warm soil; seeds rot in cold, wet ground.",
      "Pick every few days while pods are young and snap cleanly. This keeps plants flowering.",
      "Go easy on nitrogen: beans make their own, and too much gives leaves instead of pods.",
    ],
    zh: [
      "直接播在已回暖的土里；土壤冷湿时种子容易烂。",
      "趁豆荚鲜嫩、一折就断时每隔几天采一次，植株会持续开花。",
      "少施氮肥：豆类能自己固氮，氮肥过多只长叶不结荚。",
    ],
  },
  Strawberry: {
    en: [
      "Mulch with straw to keep fruit off the soil and stop it rotting.",
      "Net against birds and watch for slugs; pick fruit as soon as it's fully red.",
      "Replace plants every 3-4 years with runners rooted from healthy plants.",
    ],
    zh: [
      "用稻草覆盖，让果实不接触土壤，防止腐烂。",
      "罩网防鸟，注意蛞蝓；果实全红立即采摘。",
      "每 3–4 年用健康植株的匍匐茎育苗更新。",
    ],
  },
  Chilli: {
    en: [
      "Fruit fly can attack ripe chillies; netting helps.",
      "Plants often survive Sydney winters. Cut them back by a third in early spring for a second season.",
      "Wear gloves when handling hot varieties.",
    ],
    zh: [
      "成熟的辣椒也会遭果蝇危害，罩网可以防护。",
      "在悉尼常能越冬。早春剪掉三分之一枝条，可再收一季。",
      "处理辣味重的品种时要戴手套。",
    ],
  },
  "Spring Onion": {
    en: [
      "Sow in small batches every few weeks for a steady supply.",
      "Cut leaves 2-3 cm above the base and they regrow several times.",
    ],
    zh: [
      "每隔几周少量播种，可持续供应。",
      "在离基部 2–3 厘米处剪割，可以再生多次。",
    ],
  },
  Parsley: {
    en: [
      "Seed is slow to germinate (3-4 weeks); soak it overnight in warm water before sowing.",
      "Harvest the outer stems first so the centre keeps growing.",
      "It's biennial: once it flowers in its second spring the leaves turn bitter, so sow again.",
    ],
    zh: [
      "种子发芽慢（3–4 周）；播种前用温水浸泡一夜。",
      "先采外层叶柄，让中心继续生长。",
      "它是二年生植物：第二年春天开花后叶子会变苦，需要重新播种。",
    ],
  },
  Silverbeet: {
    en: [
      "Pick outer leaves regularly and one planting can crop for months.",
      "Leaf spot shows up in humid weather; remove spotted leaves and water the soil, not the leaves.",
      "Plants run to seed in their second spring; pull them out and sow again.",
    ],
    zh: [
      "定期采外层叶片，一次种植可收获好几个月。",
      "潮湿天气容易出现叶斑病；摘除病叶，浇水时浇土不浇叶。",
      "第二年春天会抽薹结籽，这时拔掉重新播种。",
    ],
  },
  Peas: {
    en: [
      "Put the trellis up before sowing; peas climb with tendrils and need something thin to grip.",
      "Don't soak the seed or overwater before the shoots come up, as it rots in cold, wet soil.",
      "Powdery mildew often arrives in spring, so sow autumn crops early and most of the picking is done by then.",
    ],
    zh: [
      "播种前先搭好架子；豌豆靠卷须攀爬，需要细的支撑物。",
      "出苗前不要泡种或浇水过多，种子在冷湿的土里容易烂。",
      "春季常发白粉病，秋季早点播种，可以在发病前收完大部分。",
    ],
  },
  Broccoli: {
    en: [
      "Cabbage white caterpillars are the main pest; cover with fine netting or spray Bt (such as Dipel).",
      "Cut the main head while the buds are tight and green; side shoots follow for weeks.",
    ],
    zh: [
      "菜青虫（菜粉蝶幼虫）是主要害虫；罩细网，或喷洒苏云金杆菌（Bt）制剂。",
      "花蕾紧实、仍是绿色时割下主花球，之后几周还能采收侧枝花球。",
    ],
  },
  Radish: {
    en: [
      "Summer radishes turn hot and woody; grow them fast with steady water and give afternoon shade in hot months.",
      "Pull them as soon as they reach size; left in the ground they go pithy and split.",
    ],
    zh: [
      "夏天的小萝卜容易变辣、变柴；保持水分均匀让它快速生长，炎热月份午后遮阴。",
      "长到合适大小立即拔出；留在地里会空心、开裂。",
    ],
  },
  "Sweet Corn": {
    en: [
      "Plant in a block at least 4 rows deep rather than a single row; corn is pollinated by the wind.",
      "Harvest when the silks turn brown and a kernel pressed with a fingernail gives milky juice.",
      "Plant a new block every 3-4 weeks for a longer season.",
    ],
    zh: [
      "至少种成 4 行的方块，而不是单行；玉米靠风授粉。",
      "玉米须变褐、用指甲压籽粒流出乳白汁液时采收。",
      "每隔 3–4 周种一块，可延长收获期。",
    ],
  },
  Potato: {
    en: [
      "Plant certified seed potatoes; supermarket potatoes can carry disease or be treated to stop sprouting.",
      "Mound soil or mulch around the stems as they grow, so tubers aren't exposed to light and turn green.",
      "Dig new potatoes at flowering, or wait until the tops die back for potatoes to store.",
    ],
    zh: [
      "种认证种薯；超市的土豆可能带病，或经过抑芽处理。",
      "随着生长不断培土或覆盖，防止块茎见光变绿。",
      "开花时可以挖新土豆；要储存的土豆，等地上部分枯萎后再挖。",
    ],
  },
  Garlic: {
    en: [
      "Plant cloves pointy end up, 5 cm deep. Softneck varieties suit Sydney's mild winters best.",
      "Stop watering a few weeks before harvest, around November-December, once the lower leaves yellow.",
      "Dry bulbs somewhere airy and out of the sun for 2-3 weeks before storing.",
    ],
    zh: [
      "蒜瓣尖头朝上，种深约 5 厘米。悉尼冬季温和，最适合软颈品种。",
      "约 11–12 月下部叶片发黄后，收获前几周停止浇水。",
      "收获后放在通风、避光处晾 2–3 周再储存。",
    ],
  },
  Beetroot: {
    en: [
      "Each seed is a cluster that sprouts several seedlings; thin to one per spot.",
      "Pick between golf-ball and tennis-ball size, as bigger roots get woody. The young leaves are edible too.",
    ],
    zh: [
      "每粒“种子”其实是一个种球，会长出几株苗；间苗至每穴一株。",
      "长到高尔夫球到网球大小时采收，太大会变柴。嫩叶也可以吃。",
    ],
  },
  Kale: {
    en: [
      "Cabbage white caterpillars and aphids love it; net the plants or spray Bt.",
      "Pick the lower leaves regularly and it keeps cropping through winter.",
      "The flavour sweetens after cold nights.",
    ],
    zh: [
      "菜青虫和蚜虫很喜欢它；给植株罩网或喷 Bt。",
      "定期采下部叶片，整个冬季都能收获。",
      "经过寒冷的夜晚后味道更甜。",
    ],
  },
  Spinach: {
    en: [
      "Runs to seed quickly in warm weather, so grow it only in the cool months.",
      "Pick outer leaves young and often.",
      "For summer greens, grow warrigal greens or Malabar spinach instead.",
    ],
    zh: [
      "天气一热就很快抽薹，只适合在凉爽月份种植。",
      "外层叶片趁嫩勤采。",
      "夏季想吃绿叶菜，可以改种番杏（澳洲菠菜）或木耳菜。",
    ],
  },
  Eggplant: {
    en: [
      "Needs heat: plant out once nights are above 15°C, and expect slow growth until then.",
      "Pick while the skin is glossy; dull skin means it's overripe and seedy.",
      "Watch for 28-spotted ladybirds, which chew the leaves, and pick them off by hand.",
    ],
    zh: [
      "喜热：夜温高于 15°C 再定植，在此之前会长得很慢。",
      "果皮有光泽时采摘；失去光泽说明过熟、籽多。",
      "注意啃食叶片的二十八星瓢虫，见到就手工捕除。",
    ],
  },
  Pumpkin: {
    en: [
      "Needs a lot of room, as vines run 3-5 m. Grow it up a sturdy frame if space is short.",
      "If young fruit shrivels, hand-pollinate early in the morning.",
      "Harvest when the stem dries and cracks, then leave in the sun for a week or two so it stores for months.",
    ],
    zh: [
      "需要很大的空间，藤蔓可长 3–5 米。空间不够可以搭结实的架子。",
      "幼果萎缩时，清晨进行人工授粉。",
      "果柄干枯开裂时采收，再晒一两周，可以储存好几个月。",
    ],
  },
  Cabbage: {
    en: [
      "Net against cabbage white butterflies, or spray Bt.",
      "Steady watering stops heads splitting; harvest as soon as they feel firm.",
    ],
    zh: [
      "罩网防菜粉蝶，或喷 Bt。",
      "浇水均匀可防止叶球开裂；叶球摸起来紧实就收获。",
    ],
  },
  Coriander: {
    en: [
      "Runs to seed fast in heat; grow it in autumn and early spring, with afternoon shade.",
      "Sow directly every 3 weeks, as it dislikes transplanting.",
      "Let a few plants flower: the seeds are the coriander spice, and they self-sow.",
    ],
    zh: [
      "遇热很快抽薹；在秋季和早春种植，午后遮阴。",
      "每 3 周直接播种一次，它不喜欢移栽。",
      "留几株开花：种子就是芫荽籽香料，还会自播。",
    ],
  },
  Onion: {
    en: [
      "Choose short-day or intermediate-day varieties; long-day onions won't form bulbs in Sydney.",
      "Keep the bed weeded, as onions compete poorly.",
      "Harvest when the tops fall over and yellow, then dry for a few weeks before storing.",
    ],
    zh: [
      "选短日照或中日照品种；长日照洋葱在悉尼不会结球。",
      "保持苗床无杂草，洋葱竞争力弱。",
      "叶子倒伏发黄时收获，晾干几周后再储存。",
    ],
  },
  "Broad Beans": {
    en: [
      "Pinch out the growing tips once the first pods set; this helps pods fill and deters aphids.",
      "Stake or string up the plants, as they blow over in wind.",
      "Pick young to eat whole in the pod, or later and shell the beans.",
    ],
    zh: [
      "第一批豆荚结出后掐掉顶尖，有助豆荚饱满，也能减少蚜虫。",
      "立桩或拉绳支撑，植株容易被风吹倒。",
      "嫩时可以连荚吃，老一些就剥豆食用。",
    ],
  },
  Cauliflower: {
    en: [
      "Needs steady growth: any setback from drought or transplanting gives small, early heads.",
      "Fold leaves over the heads when they appear to keep them white.",
      "Net against cabbage white butterflies.",
    ],
    zh: [
      "需要持续稳定地生长：干旱或移栽受挫都会导致花球小、出得早。",
      "花球出现后，折叶盖住，保持洁白。",
      "罩网防菜粉蝶。",
    ],
  },
  Chives: {
    en: [
      "Cut to 2-3 cm above the ground and they regrow.",
      "Divide clumps every 2-3 years in spring.",
      "The flowers are edible; trim them off if you want more leaves.",
    ],
    zh: [
      "剪到离地 2–3 厘米，会重新长出。",
      "每 2–3 年在春季分株一次。",
      "花可以吃；想多收叶子就剪掉花。",
    ],
  },
  Thyme: {
    en: [
      "Hates wet roots and humidity; plant in gritty soil or a pot, and don't overwater.",
      "Trim lightly after flowering to stop it going woody, but don't cut into old bare stems.",
    ],
    zh: [
      "怕根部积水和潮湿；种在沙砾质土或花盆里，不要多浇水。",
      "花后轻剪，防止木质化，但不要剪到光秃的老枝。",
    ],
  },
  "Cherry Tomato": {
    en: [
      "Less troubled by fruit fly than large tomatoes, but netting still helps in late summer.",
      "Plants grow huge; use a tall stake or trellis.",
      "Pick often to keep it producing. Ripe fruit left on the vine splits after heavy rain.",
    ],
    zh: [
      "比大番茄少受果蝇危害，但夏末罩网仍有帮助。",
      "植株会长得很大；要用高支架或网架。",
      "勤采才能持续结果。熟果留在枝上，遇大雨容易裂。",
    ],
  },
  "Snow Peas": {
    en: [
      "Put up a 1.5-2 m trellis before sowing.",
      "Pick pods while they're flat, before the peas swell.",
      "Pick every couple of days; the more you pick, the more they flower.",
    ],
    zh: [
      "播种前搭好 1.5–2 米高的架子。",
      "豆荚还扁平、豆粒未鼓起时采摘。",
      "每隔一两天采一次；采得越勤，开花越多。",
    ],
  },
  "Sugar Snap Peas": {
    en: [
      "Climbing types need a trellis about 1.8 m tall.",
      "Pick when pods are plump and round, and eat them pod and all.",
      "Powdery mildew often ends the crop as spring warms up, so sow early in autumn.",
    ],
    zh: [
      "攀援品种需要约 1.8 米高的架子。",
      "豆荚饱满圆润时采摘，可以连荚吃。",
      "春季转暖时常因白粉病结束收获，所以秋季要早播。",
    ],
  },
  Rocket: {
    en: [
      "Turns hot and runs to seed quickly in summer; grow it in the cooler months or in shade.",
      "Sow small amounts every few weeks and pick the leaves young.",
      "The flowers are edible.",
    ],
    zh: [
      "夏季会变辣并很快抽薹；在凉爽月份或阴凉处种植。",
      "每隔几周少量播种，趁嫩采叶。",
      "花也可以吃。",
    ],
  },
  "Bok Choy": {
    en: [
      "Grows fast: harvest baby plants at 4-5 weeks, or whole heads at 6-8 weeks.",
      "Runs to seed in heat; spring crops need afternoon shade and steady water.",
      "Net against cabbage white caterpillars.",
    ],
    zh: [
      "生长快：4–5 周可收小苗，6–8 周可收整棵。",
      "遇热会抽薹；春季种植要午后遮阴并保持水分。",
      "罩网防菜青虫。",
    ],
  },
  "Sweet Potato": {
    en: [
      "Plant slips (rooted shoots), not seed.",
      "Vines spread widely. Too much nitrogen gives leaves, not tubers.",
      "Harvest when the leaves yellow in autumn, before the soil turns cold. Young leaves are edible too.",
    ],
    zh: [
      "用薯苗（带根的嫩枝）种植，而不是种子。",
      "藤蔓蔓延很广。氮肥太多只长叶不结薯。",
      "秋季叶子发黄、土温转冷前收获。嫩叶也可以吃。",
    ],
  },
  Leek: {
    en: [
      "Plant seedlings deep, or mound soil around the stems, for long white shanks.",
      "Slow growing: expect 4-5 months to harvest.",
    ],
    zh: [
      "幼苗要深栽或培土，才能长出长长的葱白。",
      "生长缓慢，约 4–5 个月才能收获。",
    ],
  },
  Watermelon: {
    en: [
      "Needs a long hot season and plenty of room; plant by December so fruit ripens before autumn.",
      "It's ripe when the curly tendril nearest the fruit dries and the patch underneath turns creamy yellow.",
      "Water less as the fruit ripens for sweeter melons.",
    ],
    zh: [
      "需要较长的炎热季节和大空间；12 月前种下，才能在秋季前成熟。",
      "离果实最近的卷须干枯、贴地一面变成奶黄色，就说明熟了。",
      "果实成熟期少浇水，瓜会更甜。",
    ],
  },
  Celery: {
    en: [
      "Very thirsty: never let the soil dry out, or stalks turn stringy and bitter.",
      "Feed regularly with liquid fertiliser.",
      "Wrap the stalks in newspaper or cardboard for 2-3 weeks before harvest for paler, milder stems.",
    ],
    zh: [
      "非常需水：土壤不能干，否则茎会多筋、发苦。",
      "定期追施液肥。",
      "收获前 2–3 周用报纸或纸板包住叶柄，茎会更白、味道更温和。",
    ],
  },
  Wombok: {
    en: [
      "Needs cool weather to form a head; sown too late in spring it runs to seed.",
      "Net against cabbage white caterpillars and check under the leaves for slugs.",
    ],
    zh: [
      "需要凉爽天气才能结球；春季播得太晚会抽薹。",
      "罩网防菜青虫，并检查叶底有没有蛞蝓。",
    ],
  },
  Rockmelon: {
    en: [
      "Grow on a trellis or mulch heavily to keep fruit off damp soil.",
      "It's ripe when the fruit slips easily off the stem and smells sweet.",
      "Water at the base; powdery mildew is common in humid weather.",
    ],
    zh: [
      "搭架或厚厚覆盖，让果实不接触潮湿的土壤。",
      "果实轻轻一碰就从果柄脱落、散发甜香时，就是熟了。",
      "在根部浇水；潮湿天气容易发生白粉病。",
    ],
  },
  "Choy Sum": {
    en: [
      "Harvest when the first flowers open; the stems and buds are the best part.",
      "In warm weather it flowers and toughens fast, so pick promptly and give afternoon shade.",
    ],
    zh: [
      "第一批花开时收获；嫩茎和花蕾最好吃。",
      "天暖时开花、变老都很快，要及时采收，并午后遮阴。",
    ],
  },
  "Gai Lan": {
    en: [
      "Cut the main stem when the first flower buds appear, before they open; side shoots follow.",
      "Net against cabbage white caterpillars.",
    ],
    zh: [
      "第一批花蕾出现、尚未开放时剪下主茎，之后会长出侧枝。",
      "罩网防菜青虫。",
    ],
  },
  Asparagus: {
    en: [
      "Don't harvest in the first year, and only lightly in the second, so the crowns grow strong.",
      "Cut spears at ground level when 15-20 cm tall; stop once the spears come up thin.",
      "Cut the ferns to the ground once they yellow in late autumn, and mulch well.",
    ],
    zh: [
      "第一年不采收，第二年少量采收，让根冠长壮。",
      "嫩茎长到 15–20 厘米时齐地割下；长出的嫩茎变细就停止采收。",
      "秋末茎叶发黄后齐地剪掉，并厚厚覆盖。",
    ],
  },
  "Climbing Beans": {
    en: [
      "Put up a 2 m trellis or teepee when you sow.",
      "Pick young pods every few days and plants keep producing for months.",
      "Bean fly can damage seedlings in late summer; healthy, well-watered plants cope better.",
    ],
    zh: [
      "播种时就搭好 2 米高的架子或三角架。",
      "每隔几天采嫩荚，植株可以连续结荚好几个月。",
      "夏末豆秆蝇会危害幼苗；健壮、水分充足的植株更能抵抗。",
    ],
  },
  Daikon: {
    en: [
      "Sow directly in deep, loose soil; roots fork in stony or compacted ground.",
      "Harvest promptly, as roots turn pithy and hot if left too long.",
    ],
    zh: [
      "直接播在深厚疏松的土里；土壤多石或板结时根会分叉。",
      "及时采收，留得太久会空心、变辣。",
    ],
  },
  "Brussels Sprouts": {
    en: [
      "Tricky in Sydney: they need a long cool spell to form tight sprouts, so sow by early autumn.",
      "Remove yellowing lower leaves, and pick sprouts from the bottom up once they're firm.",
      "Net against cabbage white caterpillars and aphids.",
    ],
    zh: [
      "在悉尼较难种：需要较长的凉爽期才能结出紧实的芽球，务必在早秋前播种。",
      "摘除下部黄叶，芽球结实后由下往上采摘。",
      "罩网防菜青虫和蚜虫。",
    ],
  },
  Shallots: {
    en: [
      "Plant bulbs with the tip just showing; each one multiplies into a clump.",
      "Harvest when the tops die back in late spring, and dry the bulbs before storing.",
    ],
    zh: [
      "种球栽下时尖端刚露出土面；每个种球会分生成一丛。",
      "春末叶子枯萎时收获，晾干后再储存。",
    ],
  },
  "Garlic Chives": {
    en: [
      "Cut leaves 3 cm above the ground and they regrow again and again.",
      "Remove flower heads before they set seed, or it self-sows everywhere.",
      "Divide clumps every few years.",
    ],
    zh: [
      "离地 3 厘米剪割，可以多次再生。",
      "结籽前剪掉花头，否则会到处自播。",
      "每隔几年分株一次。",
    ],
  },
  Ginger: {
    en: [
      "Plant fresh, plump rhizomes with visible buds in spring, once the soil is warm.",
      "Likes dappled shade and humidity. Keep it moist in summer and drier in winter while it's dormant.",
      "Dig from late autumn when the leaves yellow; young ginger can be dug earlier.",
    ],
    zh: [
      "春季土温回升后，种饱满、有芽眼的新鲜姜块。",
      "喜散射光和湿润。夏季保持湿润，冬季休眠时偏干。",
      "秋末叶子发黄后挖收；嫩姜可以早些挖。",
    ],
  },
  "Button Squash": {
    en: [
      "Pick at 5-8 cm across; they grow fast and toughen quickly.",
      "Water at the base and give plants room, as powdery mildew is common later in summer.",
    ],
    zh: [
      "直径 5–8 厘米时采摘；长得很快，也很快变老。",
      "在根部浇水并留足空间，夏末常发白粉病。",
    ],
  },
  Okra: {
    en: [
      "Needs real heat; don't sow until the soil is warm in late spring.",
      "Pick pods at 5-8 cm every day or two, as older pods turn woody fast.",
      "Wear gloves and long sleeves; the hairy plants can irritate skin.",
    ],
    zh: [
      "需要高温；等晚春土温回升后再播种。",
      "豆荚 5–8 厘米时每一两天采一次，老荚很快就会木质化。",
      "戴手套、穿长袖，植株上的毛会刺激皮肤。",
    ],
  },
  Kohlrabi: {
    en: [
      "Harvest the swollen stem at about tennis-ball size; bigger ones get woody.",
      "Net against cabbage white caterpillars.",
    ],
    zh: [
      "膨大的茎长到网球大小时采收，太大会变柴。",
      "罩网防菜青虫。",
    ],
  },
  Fennel: {
    en: [
      "Florence fennel runs to seed when stressed; keep it well watered and sow in the cool months.",
      "Mound soil around the bulb as it swells for a whiter, sweeter bulb.",
      "Don't let it go to seed: fennel self-sows and is a weed in parts of NSW.",
    ],
    zh: [
      "球茎茴香受旱等胁迫时会抽薹；保持水分充足，在凉爽月份播种。",
      "球茎膨大时培土，会更白、更甜。",
      "不要让它结籽：茴香会自播，在新州部分地区已成为杂草。",
    ],
  },
  "Snake Beans": {
    en: [
      "Loves heat and humidity; sow in late spring once nights are warm.",
      "Grow on a tall trellis, and pick pods at about pencil thickness, before the beans bulge.",
    ],
    zh: [
      "喜湿热；晚春夜温回暖后播种。",
      "用高架栽培，豆荚约铅笔粗细、豆粒未鼓起时采摘。",
    ],
  },
  Amaranth: {
    en: [
      "Pick young leaves and tips often; pinching makes plants bushier.",
      "Remove flower heads before they seed, unless you want it to self-sow.",
    ],
    zh: [
      "经常采嫩叶和嫩尖；摘心能促进分枝。",
      "除非想让它自播，否则结籽前剪掉花穗。",
    ],
  },
  Kangkong: {
    en: [
      "Loves water: grow in constantly wet soil, or in a pot standing in a tray of water.",
      "Cut stems 10 cm above the base and they regrow quickly.",
      "Keep it out of ponds and creeks; it's a declared pest in Queensland waterways.",
    ],
    zh: [
      "喜水：种在一直湿透的土里，或把花盆放在盛水的托盘里。",
      "在离基部 10 厘米处剪茎，很快就会再长。",
      "不要种进池塘或溪流；它在昆士兰水域是受管制的有害植物。",
    ],
  },
  Rhubarb: {
    en: [
      "Don't harvest in the first year. After that, pull (don't cut) the outer stalks.",
      "The leaves are poisonous; eat only the stalks.",
      "Remove flower stalks as soon as they appear.",
    ],
    zh: [
      "第一年不要采收。之后拔取（不要剪）外层叶柄。",
      "叶片有毒，只吃叶柄。",
      "花茎一出现就去掉。",
    ],
  },
  Turnip: {
    en: [
      "Grow quickly with steady water, and pick at 5-8 cm across for tender roots.",
      "The young tops are good to eat as greens.",
    ],
    zh: [
      "保持水分均匀让它快速生长，直径 5–8 厘米时采收最嫩。",
      "嫩叶可以当绿叶菜吃。",
    ],
  },
  Parsnip: {
    en: [
      "Always use fresh seed; it loses its viability within about a year.",
      "Sow directly and keep moist. Germination is slow, up to 3 weeks.",
      "The flavour sweetens in cool weather; harvest from about 4 months.",
    ],
    zh: [
      "一定要用新种子；种子放一年左右发芽率就会大降。",
      "直接播种并保持湿润。发芽慢，最长约 3 周。",
      "天凉后味道更甜；约 4 个月后可以收获。",
    ],
  },
  "Mustard Greens": {
    en: [
      "Grows fast, and gets hotter in warm weather; pick the leaves young.",
      "Runs to seed as the weather warms, so sow in autumn and late winter.",
    ],
    zh: [
      "生长快，天暖时会更辣；趁嫩采叶。",
      "天气转暖时会抽薹，所以在秋季和冬末播种。",
    ],
  },
  Edamame: {
    en: [
      "Harvest when the pods are plump and still bright green, before they yellow.",
      "The pods ripen almost all at once, so sow small batches a few weeks apart.",
    ],
    zh: [
      "豆荚饱满、仍是鲜绿色时收获，要在变黄前采完。",
      "豆荚几乎同时成熟，可以每隔几周少量分批播种。",
    ],
  },
  "Globe Artichoke": {
    en: [
      "Plants grow 1.5 m wide, so give them space.",
      "Cut the buds while tight, before the scales open.",
      "Cut plants down after harvest; divide offshoots every few years.",
    ],
    zh: [
      "植株可宽达 1.5 米，要留足空间。",
      "花蕾紧实、苞片未张开时剪下。",
      "采收后把植株剪低；每隔几年分出侧芽另种。",
    ],
  },
  "Bitter Melon": {
    en: [
      "Grow on a strong trellis, and pick fruit green and firm, before it yellows.",
      "Fruit fly can sting the fruit; bag young fruit in paper or mesh bags.",
    ],
    zh: [
      "用结实的架子栽培，果实青绿结实、未发黄时采摘。",
      "果蝇会叮果；用纸袋或网袋给幼果套袋。",
    ],
  },
  Tatsoi: {
    en: [
      "Pick outer leaves or cut the whole rosette; it handles light frost.",
      "Runs to seed in warm weather; it's best in autumn and winter.",
    ],
    zh: [
      "可以采外层叶片，也可以整棵收割；能耐轻霜。",
      "天暖容易抽薹；秋冬种最好。",
    ],
  },
  Mizuna: {
    en: [
      "Cut leaves at 10 cm and it regrows several times.",
      "Runs to seed in heat; grow it in the cool months, with shade in spring.",
    ],
    zh: [
      "叶长 10 厘米时剪割，可以再生多次。",
      "遇热抽薹；在凉爽月份种植，春季要遮阴。",
    ],
  },
  Luffa: {
    en: [
      "Needs a long, hot season and a strong trellis.",
      "Eat young fruit under 15 cm. For sponges, leave the fruit until it's brown and light.",
    ],
    zh: [
      "需要较长的炎热季节和结实的架子。",
      "15 厘米以下的嫩果可以吃。想做丝瓜络，就留到果实变褐、变轻。",
    ],
  },
  Turmeric: {
    en: [
      "Plant rhizomes in warm soil in spring, and keep moist through summer.",
      "The leaves die back in late autumn: that's the time to dig. Stop watering over winter.",
      "Likes part shade and a warm, sheltered spot.",
    ],
    zh: [
      "春季在温暖的土里种根茎，整个夏季保持湿润。",
      "秋末叶子枯萎就可以挖收。冬季停止浇水。",
      "喜半阴、温暖避风的地方。",
    ],
  },
  Choko: {
    en: [
      "Plant a whole sprouted fruit on its side, with the shoot end just above the soil.",
      "Very vigorous: it needs a strong fence or frame and can take over.",
      "Pick fruit young, about the size of an apple.",
    ],
    zh: [
      "把整个发芽的佛手瓜侧放种下，芽端略露出土面。",
      "生长非常旺盛：需要结实的围栏或架子，可能会蔓延成片。",
      "果实约苹果大小时趁嫩采摘。",
    ],
  },
  "Borlotti Beans": {
    en: [
      "For dried beans, leave pods on the plant until papery; for fresh shelling beans, pick when the pods are streaked red.",
      "Wet weather can rot drying pods, so bring them in to finish drying if rain is coming.",
    ],
    zh: [
      "想要干豆，就让豆荚在植株上干到纸质；鲜剥则在豆荚出现红色条纹时采。",
      "潮湿天气会让晾干中的豆荚腐烂，下雨前要收进室内晾干。",
    ],
  },
  "Winter Melon": {
    en: [
      "Needs a long hot season and a sturdy frame or plenty of ground space.",
      "On a trellis, support the heavy fruit with slings.",
      "Harvest when the skin develops a white, waxy bloom; it stores for months.",
    ],
    zh: [
      "需要较长的炎热季节，以及结实的架子或大片地面。",
      "在架上栽培时，用吊兜托住沉重的果实。",
      "果皮出现白色蜡粉时采收，可以储存好几个月。",
    ],
  },
  "Garland Chrysanthemum": {
    en: [
      "Pick young shoots at 15-20 cm; picking keeps new growth coming.",
      "Turns bitter and flowers in warm weather, so autumn sowing is best.",
    ],
    zh: [
      "嫩梢长到 15–20 厘米时采摘；越采新枝长得越多。",
      "天暖会开花、变苦，所以秋播最好。",
    ],
  },
  Peanut: {
    en: [
      "Needs light, sandy soil: the flower stalks push into the soil to form the nuts.",
      "Don't disturb the soil around the plants once flowering starts.",
      "Harvest when the leaves yellow in autumn, then dry the pods for a few weeks.",
    ],
    zh: [
      "需要疏松的沙质土：花柄会钻入土中结荚。",
      "开花后不要翻动植株周围的土。",
      "秋季叶子发黄时收获，再把荚果晾晒几周。",
    ],
  },
  "Warrigal Greens": {
    en: [
      "Blanch the leaves for a minute and throw the water away before eating, as they contain oxalates.",
      "A great summer stand-in for spinach; it handles heat and dry spells.",
      "Sprawls and self-sows; pick the tips often.",
    ],
    zh: [
      "食用前先焯水约一分钟并倒掉水，叶子含草酸。",
      "夏季替代菠菜的好选择，耐热也耐旱。",
      "会匍匐蔓延并自播；经常采摘嫩尖。",
    ],
  },
  Endive: {
    en: [
      "Turns bitter in heat, so grow it in the cool months.",
      "To blanch, tie the outer leaves over the heart for a week or two before harvest.",
    ],
    zh: [
      "天热会变苦，要在凉爽月份种植。",
      "收获前一两周把外叶束起包住菜心，进行软化。",
    ],
  },
  Radicchio: {
    en: [
      "Heads colour up and sweeten in cold weather; summer crops are very bitter.",
      "If a plant doesn't form a head, cut it back to 3 cm; it often regrows a better one.",
    ],
    zh: [
      "叶球在寒冷天气中着色、变甜；夏季种的非常苦。",
      "如果不结球，剪到 3 厘米，常能重新长出更好的叶球。",
    ],
  },
  Celeriac: {
    en: [
      "Slow (5-6 months) and thirsty; keep the soil constantly moist.",
      "Remove side shoots and lower leaves to help the root swell.",
    ],
    zh: [
      "生长慢（5–6 个月）且需水多；保持土壤持续湿润。",
      "去掉侧芽和下部叶片，有助块根膨大。",
    ],
  },
  "Cape Gooseberry": {
    en: [
      "Fruit is ripe when the papery husk turns golden and dry; it often drops on its own.",
      "Avoid rich soil, as too much fertiliser gives leaves instead of fruit.",
      "It self-sows freely.",
    ],
    zh: [
      "纸质外萼变得金黄干燥时果实成熟，常会自己掉落。",
      "避免太肥的土，施肥过多只长叶不结果。",
      "很容易自播。",
    ],
  },
  "Jerusalem Artichoke": {
    en: [
      "Very invasive: any tuber left in the ground regrows. Grow it in a contained bed.",
      "Plants reach 2-3 m; stake them in windy spots.",
      "Harvest after the tops die back in late autumn and winter.",
    ],
    zh: [
      "极易蔓延：留在土里的块茎都会重新长出。要种在有围挡的苗床里。",
      "植株可高达 2–3 米；多风处要立桩。",
      "秋末和冬季地上部分枯萎后收获。",
    ],
  },
  Watercress: {
    en: [
      "Grow in a pot standing in a tray of water, and change the water often.",
      "Don't pick wild watercress from creeks or drains; it can carry liver fluke and pollutants.",
      "Runs to seed in hot weather; give it shade in summer.",
    ],
    zh: [
      "种在放在水盘里的花盆中，并经常换水。",
      "不要采溪边或排水沟里的野生西洋菜，可能带有肝吸虫和污染物。",
      "炎热时会抽薹；夏季要遮阴。",
    ],
  },
  "A Choy": {
    en: [
      "Pick young leaves, or cut whole plants before they flower; the leaves turn bitter after that.",
      "Grows fast, so sow every few weeks.",
      "In summer, give afternoon shade.",
    ],
    zh: [
      "开花前采嫩叶或整棵收割，开花后叶子会变苦。",
      "生长快，可以每隔几周播种一次。",
      "夏季要午后遮阴。",
    ],
  },
  Celtuce: {
    en: [
      "Harvest the thick stem at 3-5 cm across, before it flowers, and peel it before cooking.",
      "Runs to seed in heat; grow it in the cool months.",
    ],
    zh: [
      "茎粗 3–5 厘米、开花前收获，去皮后再烹饪。",
      "遇热抽薹；在凉爽月份种植。",
    ],
  },
  "Malabar Spinach": {
    en: [
      "Needs heat and a trellis; it climbs 2-3 m.",
      "Pick tips and leaves often to keep it bushy.",
      "Dies back in cold weather, but often self-sows for next year.",
    ],
    zh: [
      "喜热，需要搭架；可以爬到 2–3 米高。",
      "经常采摘嫩尖和叶片，让它长得茂密。",
      "天冷会枯死，但常会自播到来年。",
    ],
  },
  "Hairy Melon": {
    en: [
      "Grow on a strong trellis and pick fruit young, at 15-20 cm.",
      "Fruit fly can sting the fruit; bag young fruit.",
      "Water at the base to limit powdery mildew.",
    ],
    zh: [
      "用结实的架子栽培，果实 15–20 厘米时趁嫩采摘。",
      "果蝇会叮果；给幼果套袋。",
      "在根部浇水，减少白粉病。",
    ],
  },
  "Hyacinth Bean": {
    en: [
      "A vigorous climber; give it a strong trellis or fence.",
      "Eat only young pods, and cook them well; raw or mature beans are toxic.",
    ],
    zh: [
      "攀援力强；需要结实的架子或围栏。",
      "只吃嫩荚，并且一定要煮熟；生的或老的豆子有毒。",
    ],
  },
  "Purple Choy Sum": {
    en: [
      "Pick the stems when the first flowers open; the colour is deepest in cool weather.",
      "Net against cabbage white caterpillars.",
    ],
    zh: [
      "第一批花开时采摘花茎；天凉时颜色最深。",
      "罩网防菜青虫。",
    ],
  },
  Yacon: {
    en: [
      "Plants grow 1.5-2 m tall; give them space and steady water.",
      "Harvest in late autumn when the tops die back, and keep the crown with its reddish buds to replant.",
      "Leave tubers in the sun for a few days after digging to sweeten them.",
    ],
    zh: [
      "植株可高达 1.5–2 米；要留足空间并保持水分均匀。",
      "秋末地上部分枯萎时收获，保留带红色芽的根冠用于重新种植。",
      "挖出后晒几天，块根会更甜。",
    ],
  },
  "Edible Lily": {
    en: [
      "Plant in free-draining soil, as the bulbs rot in wet ground.",
      "Plant large, healthy bulbs for the best crop, and harvest when the tops die back.",
      "Replant the smaller bulbs to grow on for next year.",
    ],
    zh: [
      "种在排水良好的土里，鳞茎在积水的地里容易烂。",
      "选大而健康的种球，收成最好；地上部分枯萎时收获。",
      "把较小的鳞茎重新种下，留到来年再收。",
    ],
  },
  "Pickling Melon": {
    en: [
      "Grow it like cucumber: on a trellis, with steady water.",
      "Pick firm, young fruit for pickling.",
    ],
    zh: [
      "种法和黄瓜一样：搭架，并保持水分均匀。",
      "采摘结实的嫩果用来腌制。",
    ],
  },
  Taro: {
    en: [
      "Needs constantly wet, rich soil and warmth; a spot near a tap or a pond edge suits it.",
      "Always cook the leaves and corms well; raw taro irritates the mouth.",
      "Harvest 7-10 months after planting, when the leaves yellow.",
    ],
    zh: [
      "需要一直湿润、肥沃的土壤和温暖的环境；水龙头旁或池塘边很合适。",
      "叶子和芋头一定要充分煮熟，生芋头会刺激口腔。",
      "种植 7–10 个月后、叶子发黄时收获。",
    ],
  },
  "Velvet Bean": {
    en: [
      "A very vigorous climber, often grown as green manure; give it a strong fence.",
      "The pods have itchy hairs, so wear gloves.",
      "Cook the beans thoroughly, changing the water, and eat only in moderation.",
    ],
    zh: [
      "攀援力极强，常用作绿肥；需要结实的围栏。",
      "豆荚上有让人发痒的毛，要戴手套。",
      "豆子要彻底煮熟（中途换水），而且不宜多吃。",
    ],
  },
  Mint: {
    en: [
      "Spreads aggressively; grow it in a pot or a container sunk into the ground.",
      "Likes moist soil and afternoon shade in summer.",
      "Cut back hard in late autumn; it regrows in spring.",
    ],
    zh: [
      "蔓延很猛；种在花盆里，或埋入地下的容器中。",
      "喜湿润土壤，夏季午后要遮阴。",
      "秋末重剪，来年春天会重新长出。",
    ],
  },
  Rosemary: {
    en: [
      "Needs sharp drainage; root rot in wet clay is the usual cause of death.",
      "Trim after flowering to keep it compact, but don't cut into old bare wood.",
    ],
    zh: [
      "需要排水极好；在湿黏土中烂根是最常见的死因。",
      "花后修剪保持紧凑，但不要剪到光秃的老枝。",
    ],
  },
  Oregano: {
    en: [
      "Thrives on neglect: poor soil and little water give the strongest flavour.",
      "Cut back by half after flowering for fresh growth.",
    ],
    zh: [
      "粗放管理反而长得好：土壤贫瘠、少浇水，风味最浓。",
      "开花后剪掉一半，促发新枝。",
    ],
  },
  Lemongrass: {
    en: [
      "Clumps grow to 1.5 m; divide them every year or two in spring.",
      "Harvest stems by twisting them off at the base once they're thumb-thick.",
      "Cut the leaves back in late winter to tidy the clump.",
    ],
    zh: [
      "株丛可长到 1.5 米；每一两年在春季分株。",
      "茎有拇指粗时，从基部扭下采收。",
      "冬末把叶子剪短，整理株丛。",
    ],
  },
  Dill: {
    en: [
      "Sow directly, as it hates transplanting.",
      "Runs to seed in heat; sow every few weeks for a steady supply.",
      "Keep it away from fennel, as the two cross-pollinate.",
    ],
    zh: [
      "直接播种，它不喜欢移栽。",
      "遇热抽薹；每隔几周播种，可以持续供应。",
      "不要和茴香种在一起，二者会杂交。",
    ],
  },
  Lavender: {
    en: [
      "Sydney's humidity is hard on English lavender; French and Italian lavenders cope better.",
      "Needs full sun and sharp drainage; don't overwater.",
      "Trim after flowering, but not into old bare wood.",
    ],
    zh: [
      "悉尼潮湿，英国薰衣草较难养；法国和意大利薰衣草更适应。",
      "需要全日照和排水极好的土壤；不要多浇水。",
      "花后修剪，但不要剪到光秃的老枝。",
    ],
  },
  Sage: {
    en: [
      "Dislikes humidity and wet roots; plant it in a raised, free-draining spot.",
      "Pinch tips to keep it bushy, and replace plants every 3-4 years as they get woody.",
    ],
    zh: [
      "怕潮湿和根部积水；种在高床或排水良好的地方。",
      "摘心促进分枝；植株木质化后，每 3–4 年更换一次。",
    ],
  },
  "Vietnamese Mint": {
    en: [
      "Loves wet soil and part shade; it even grows in boggy ground.",
      "Spreads quickly, so contain it like common mint.",
      "Dies back in cold winters and reshoots in spring.",
    ],
    zh: [
      "喜湿润土壤和半阴，甚至能长在泥泞的地里。",
      "蔓延很快，要像普通薄荷一样限制范围。",
      "冬季寒冷时会枯萎，春天重新发芽。",
    ],
  },
  "Thai Basil": {
    en: [
      "More heat tolerant than sweet basil, but still pinch out flowers to keep the leaves coming.",
      "Often lasts longer into autumn than sweet basil; cut it back hard to rejuvenate it.",
    ],
    zh: [
      "比甜罗勒更耐热，但仍要摘除花穗，让叶子持续生长。",
      "秋季通常比甜罗勒长得更久；重剪可以让它恢复长势。",
    ],
  },
  "Curry Leaf": {
    en: [
      "Frost tender; plant it in a warm, sheltered spot.",
      "Suckers freely: remove suckers to keep it in check, and avoid planting next to paths.",
      "Slow for the first few years, then grows steadily.",
    ],
    zh: [
      "不耐霜；种在温暖避风的地方。",
      "容易长根蘖：要及时去除，并避免种在小路旁。",
      "头几年生长缓慢，之后会稳定生长。",
    ],
  },
  Chamomile: {
    en: [
      "Scatter seed on the surface, as it needs light to germinate.",
      "Pick flowers when fully open and dry them in the shade for tea.",
    ],
    zh: [
      "把种子撒在土表即可，它需要光照才能发芽。",
      "花完全开放时采摘，阴干后泡茶。",
    ],
  },
  Borage: {
    en: [
      "Self-sows readily; pull unwanted seedlings while they're small.",
      "The flowers are edible and bring bees to the garden.",
    ],
    zh: [
      "很容易自播；趁小拔除多余的幼苗。",
      "花可以吃，还能吸引蜜蜂来花园。",
    ],
  },
  "Lemon Balm": {
    en: [
      "Self-sows and spreads; trim off flowers before they set seed.",
      "Likes afternoon shade in summer.",
    ],
    zh: [
      "会自播蔓延；结籽前剪掉花。",
      "夏季喜午后遮阴。",
    ],
  },
  Perilla: {
    en: [
      "Pinch the tips for bushier plants and more leaves.",
      "Self-sows heavily; remove flower spikes if you don't want it everywhere.",
    ],
    zh: [
      "摘心可以让植株更茂密、叶子更多。",
      "自播能力很强；不想到处都是，就剪掉花穗。",
    ],
  },
  Marjoram: {
    en: [
      "Like oregano but less hardy; it needs free-draining soil and dislikes wet winters.",
      "Trim regularly to stop it going woody.",
    ],
    zh: [
      "和牛至相似但没那么皮实；需要排水良好的土壤，怕冬季潮湿。",
      "定期修剪，防止木质化。",
    ],
  },
  Tarragon: {
    en: [
      "Grow French tarragon from cuttings or divisions; seed-grown Russian tarragon has little flavour.",
      "Dies back in winter; cut it to the ground and it reshoots in spring.",
      "Struggles in humidity, so give it good drainage and airflow.",
    ],
    zh: [
      "法国龙蒿用扦插或分株繁殖；用种子种的俄罗斯龙蒿味道很淡。",
      "冬季枯萎；齐地剪掉，春天会重新发芽。",
      "不耐潮湿，要保证排水和通风。",
    ],
  },
  "Bay Tree": {
    en: [
      "Slow growing, and does well in a large pot for years.",
      "Watch for scale insects and sooty mould on the leaves; wipe them off or use horticultural oil.",
      "Prune to shape in spring.",
    ],
    zh: [
      "生长缓慢，可以在大盆里种很多年。",
      "注意叶片上的介壳虫和煤污病；擦掉，或喷园艺油。",
      "春季修剪造型。",
    ],
  },
  Chervil: {
    en: [
      "Runs to seed fast in warm weather; grow it in the cool months in part shade.",
      "Sow directly, as it doesn't transplant well.",
    ],
    zh: [
      "天暖很快抽薹；在凉爽月份种在半阴处。",
      "直接播种，它不耐移栽。",
    ],
  },
  Sorrel: {
    en: [
      "Pick young leaves; older ones are tougher and more sour.",
      "Remove flower stalks to keep the leaves coming.",
      "High in oxalic acid, so eat it in moderation.",
    ],
    zh: [
      "采嫩叶；老叶更硬、更酸。",
      "剪掉花茎，叶子才会持续生长。",
      "草酸含量高，要适量食用。",
    ],
  },
  Sunflower: {
    en: [
      "Sow directly, as seedlings dislike transplanting.",
      "Stake tall varieties, and net or bag the heads if you want the seed before birds and cockatoos get it.",
    ],
    zh: [
      "直接播种，幼苗不喜欢移栽。",
      "高的品种要立桩；想收种子，就给花盘罩网或套袋，以免被鸟和凤头鹦鹉吃掉。",
    ],
  },
  Marigold: {
    en: [
      "Deadhead spent flowers to keep it blooming.",
      "Plant among vegetables to attract helpful insects such as hoverflies.",
    ],
    zh: [
      "及时剪掉残花，可以持续开花。",
      "种在蔬菜之间，能吸引食蚜蝇等益虫。",
    ],
  },
  Nasturtium: {
    en: [
      "Flowers best in poor soil; rich soil gives leaves instead of flowers.",
      "Leaves, flowers and young seed pods are all edible.",
      "Self-sows and sprawls; pull out the extras.",
    ],
    zh: [
      "在贫瘠的土里开花最好；土太肥只长叶不开花。",
      "叶、花和嫩种荚都可以吃。",
      "会自播并蔓延；多余的要拔掉。",
    ],
  },
  Calendula: {
    en: [
      "Deadhead to keep it flowering; the petals are edible.",
      "Powdery mildew is common in spring, so give it good airflow.",
    ],
    zh: [
      "剪掉残花可以持续开花；花瓣可以吃。",
      "春季常发白粉病，要保持通风。",
    ],
  },
  Viola: {
    en: [
      "The flowers are edible, and picking them brings more.",
      "Fades in summer heat, so treat it as a cool-season plant.",
    ],
    zh: [
      "花可以吃，而且越摘开得越多。",
      "夏季高温时会衰退，要当作冷季植物来种。",
    ],
  },
  Lemon: {
    en: [
      "Feed with citrus fertiliser in late winter and late summer, and water deeply while it flowers and sets fruit.",
      "Look for citrus gall wasp swellings on stems and prune them off before the end of winter.",
      "Bronze orange bugs suck new shoots; remove them wearing gloves and eye protection, as they squirt a stinging fluid.",
    ],
    zh: [
      "冬末和夏末施柑橘专用肥，开花坐果期要深浇水。",
      "检查枝条上柑橘瘿蜂造成的肿瘤，在冬季结束前剪掉。",
      "橙褐蝽会吸食嫩梢；戴手套和护目镜捕除，它们会喷出刺激性液体。",
    ],
  },
  Passionfruit: {
    en: [
      "Needs a strong, sunny frame, as the vines are vigorous.",
      "On grafted plants, remove any suckers from below the graft, or they take over.",
      "Fruit is ripe when it falls, so collect it daily.",
    ],
    zh: [
      "需要结实、向阳的架子，藤蔓长势很旺。",
      "嫁接苗要清除嫁接口以下长出的砧木芽，否则会喧宾夺主。",
      "果实自然掉落时就熟了，每天去捡。",
    ],
  },
  Blueberry: {
    en: [
      "Give full sun in winter and spring.",
      "In summer, give afternoon shade: Sydney's summer heat scorches the leaves and fruit.",
      "Choose southern highbush or rabbiteye varieties, which suit Sydney's mild winters.",
    ],
    zh: [
      "冬季和春季给予全日照。",
      "夏季需要午后遮阴，悉尼夏天的高温会晒伤叶片和果实。",
      "选南方高丛或兔眼品种，更适合悉尼温和的冬季。",
    ],
  },
  Avocado: {
    en: [
      "Needs excellent drainage: phytophthora root rot kills avocados in wet soil, so plant on a mound.",
      "Young trees sunburn easily; shade the trunk through the first summer.",
      "Grafted trees fruit in 3-4 years; trees grown from seed can take 10 or more.",
    ],
    zh: [
      "排水必须极好：在湿土中容易因疫霉根腐病死亡，所以要种在土丘上。",
      "幼树容易晒伤；第一个夏天要给树干遮阴。",
      "嫁接树 3–4 年结果；用种子种的树可能要 10 年以上。",
    ],
  },
  Lime: {
    en: [
      "Tahitian lime suits Sydney well and fruits for much of the year.",
      "Feed with citrus fertiliser in late winter and late summer.",
      "Prune off citrus gall wasp swellings before the end of winter.",
    ],
    zh: [
      "塔希提青柠很适合悉尼，一年中大部分时间都会结果。",
      "冬末和夏末施柑橘专用肥。",
      "冬季结束前剪掉柑橘瘿蜂造成的肿瘤。",
    ],
  },
  Fig: {
    en: [
      "Birds and fruit fly love ripe figs; net the tree or bag the fruit.",
      "Figs don't ripen after picking; harvest when they're soft and drooping.",
      "Prune in winter to keep the tree a manageable size.",
    ],
    zh: [
      "鸟和果蝇都爱吃熟无花果；给树罩网或给果实套袋。",
      "无花果摘下后不会再熟；果实变软、下垂时采收。",
      "冬季修剪，控制树的大小。",
    ],
  },
  Mandarin: {
    en: [
      "Tends to crop heavily one year and lightly the next; thin the fruit in heavy years.",
      "Feed with citrus fertiliser in late winter and late summer.",
      "Prune off citrus gall wasp swellings before the end of winter.",
    ],
    zh: [
      "容易出现大小年；丰收年要疏果。",
      "冬末和夏末施柑橘专用肥。",
      "冬季结束前剪掉柑橘瘿蜂造成的肿瘤。",
    ],
  },
  Raspberry: {
    en: [
      "Needs a trellis and some winter chill; choose low-chill varieties for Sydney.",
      "Cut out canes once they've fruited. Summer-fruiting types crop on last year's canes.",
      "Suckers spread, so keep them to a defined bed.",
    ],
    zh: [
      "需要搭架和一定的冬季低温；在悉尼要选低需冷量品种。",
      "剪掉已经结过果的枝条。夏果型品种在上一年的枝条上结果。",
      "根蘖会蔓延，要限定在固定的苗床里。",
    ],
  },
  Orange: {
    en: [
      "Navels and Valencias both grow well in Sydney; Valencias hold on the tree for months.",
      "Water deeply during flowering and fruit set to reduce fruit drop.",
      "Prune off citrus gall wasp swellings before the end of winter, and watch for bronze orange bugs.",
    ],
    zh: [
      "脐橙和伏令夏橙在悉尼都长得好；伏令夏橙可以在树上挂好几个月。",
      "开花坐果期深浇水，可以减少落果。",
      "冬季结束前剪掉柑橘瘿蜂造成的肿瘤，并注意橙褐蝽。",
    ],
  },
  Grape: {
    en: [
      "Prune hard in winter, as grapes fruit on the new season's growth.",
      "Downy and powdery mildew thrive in Sydney's humid summers; choose resistant varieties and keep the canopy open.",
      "Net the bunches against birds as they ripen.",
    ],
    zh: [
      "冬季重剪，葡萄在当年的新枝上结果。",
      "悉尼夏季潮湿，霜霉病和白粉病多发；选抗病品种，并保持枝叶通风。",
      "果串成熟时罩网防鸟。",
    ],
  },
  "Makrut Lime": {
    en: [
      "Grown mostly for its leaves; pick young leaves any time.",
      "Feed with citrus fertiliser and watch for gall wasp, as for other citrus.",
      "It's thorny, so wear gloves when pruning.",
    ],
    zh: [
      "主要用叶子；嫩叶随时可以采。",
      "和其他柑橘一样施柑橘肥，并注意瘿蜂。",
      "有刺，修剪时要戴手套。",
    ],
  },
  Mulberry: {
    en: [
      "The fruit stains everything; plant away from paths, cars and washing lines.",
      "Net against birds, or choose a dwarf variety that's easy to net.",
      "Prune after fruiting to control the size.",
    ],
    zh: [
      "果汁会染色；要远离小路、车位和晾衣绳。",
      "罩网防鸟，或选容易罩网的矮生品种。",
      "结果后修剪，控制树的大小。",
    ],
  },
  Apple: {
    en: [
      "Choose low-chill varieties such as Anna for Sydney; most apples need a second variety for pollination.",
      "Fruit fly and codling moth are the main pests; bag fruit or use exclusion netting.",
      "Thin to one fruit per cluster for bigger apples.",
    ],
    zh: [
      "在悉尼要选安娜（Anna）等低需冷量品种；大多数苹果需要另一个品种授粉。",
      "果蝇和苹果蠹蛾是主要害虫；给果实套袋或罩防虫网。",
      "每簇只留一个果，苹果会更大。",
    ],
  },
  "Finger Lime": {
    en: [
      "Thorny; wear gloves, and pick fruit when it comes away easily.",
      "Tolerates more shade than other citrus, but fruits best with morning sun.",
    ],
    zh: [
      "有刺；戴手套，果实一摘就掉时采收。",
      "比其他柑橘更耐阴，但有早晨阳光时结果最好。",
    ],
  },
  Banana: {
    en: [
      "Needs a warm, sunny, sheltered spot, as wind shreds the leaves.",
      "Keep one main stem and one or two followers; remove the other suckers.",
      "Buy disease-free plants from a nursery rather than suckers from a neighbour; NSW regulates bananas to stop bunchy top virus, so check NSW DPI's current rules.",
    ],
    zh: [
      "需要温暖、向阳、避风的地方，风会把叶子撕碎。",
      "保留一根主茎和一两根接替的吸芽，其余吸芽去掉。",
      "从苗圃购买无病苗，不要向邻居要吸芽；新州为防止香蕉束顶病对香蕉种植有管制，请查看新州初级产业部的最新规定。",
    ],
  },
  Peach: {
    en: [
      "Choose low-chill varieties for Sydney.",
      "Fruit fly is a serious pest; net the tree or bag the fruit from early on.",
      "Spray copper at bud swell in late winter to prevent leaf curl.",
    ],
    zh: [
      "在悉尼要选低需冷量品种。",
      "果蝇是严重害虫；尽早给树罩网或给果实套袋。",
      "冬末芽膨大时喷铜制剂，预防缩叶病。",
    ],
  },
  Feijoa: {
    en: [
      "Most varieties need a second variety nearby for a good crop.",
      "Fruit is ripe when it drops; collect it from under the tree.",
      "Tough and easy, and it makes a good hedge.",
    ],
    zh: [
      "大多数品种需要附近另有一个品种授粉，才能结果好。",
      "果实自然掉落就熟了，到树下去捡。",
      "皮实好养，也可以作绿篱。",
    ],
  },
  "Dragon Fruit": {
    en: [
      "A climbing cactus: it needs a strong post and frame to sprawl over.",
      "Many varieties need hand-pollinating; flowers open at night, so pollinate in the evening or early morning.",
      "Needs little water; keep it dry in winter.",
    ],
    zh: [
      "它是攀援仙人掌：需要结实的柱子和架子。",
      "许多品种需要人工授粉；花在夜间开放，要在傍晚或清晨授粉。",
      "需水少；冬季保持干燥。",
    ],
  },
  Macadamia: {
    en: [
      "Grafted trees crop in 4-5 years; seedlings take much longer.",
      "Grows into a large tree; choose a compact variety for small gardens.",
      "Collect nuts from the ground as they fall, and dry them in the shell.",
    ],
    zh: [
      "嫁接树 4–5 年结果；实生苗要久得多。",
      "会长成大树；小花园要选紧凑型品种。",
      "坚果落地后收集，带壳晾干。",
    ],
  },
  Pomegranate: {
    en: [
      "Ripe fruit splits after heavy rain; pick when the skin is fully coloured and sounds metallic when tapped.",
      "Remove suckers from the base to keep a single trunk or a few main stems.",
    ],
    zh: [
      "成熟的果实遇大雨会裂开；果皮完全着色、轻敲有金属声时采摘。",
      "去除基部的根蘖，保留单干或几根主枝。",
    ],
  },
  Olive: {
    en: [
      "Very hardy once established, though humid summers can reduce fruit set.",
      "Fresh olives are bitter and must be cured in brine before eating.",
      "Birds spread the seed, so pick up fallen fruit to keep it out of bushland.",
    ],
    zh: [
      "种活后非常皮实，但夏季潮湿可能影响坐果。",
      "新鲜橄榄很苦，必须用盐水腌制后才能吃。",
      "鸟会传播种子，要捡走落果，以免蔓延到野外丛林。",
    ],
  },
  Plum: {
    en: [
      "Japanese plums suit Sydney better than European plums; many need a second variety for pollination.",
      "Net or bag the fruit against fruit fly and birds.",
      "Thin heavy crops so the branches don't break.",
    ],
    zh: [
      "日本李比欧洲李更适合悉尼；很多品种需要另一个品种授粉。",
      "罩网或套袋，防果蝇和鸟。",
      "结果太多时要疏果，以免压断枝条。",
    ],
  },
  Nectarine: {
    en: [
      "Choose low-chill varieties for Sydney.",
      "Fruit fly is the biggest problem; net early, before the fruit colours.",
      "Spray copper at bud swell in late winter against leaf curl.",
    ],
    zh: [
      "在悉尼要选低需冷量品种。",
      "果蝇是最大的问题；在果实转色前就要罩网。",
      "冬末芽膨大时喷铜制剂，预防缩叶病。",
    ],
  },
  Loquat: {
    en: [
      "Fruits in late winter and spring; thin the clusters for bigger fruit.",
      "Fruit fly can attack ripening fruit; bag the clusters.",
    ],
    zh: [
      "冬末到春季结果；疏果可以让果实更大。",
      "果蝇会危害成熟中的果实；给果穗套袋。",
    ],
  },
  Persimmon: {
    en: [
      "Non-astringent types such as Fuyu can be eaten crisp; astringent types must be fully soft.",
      "Fruit fly can attack the fruit; net or bag it.",
      "Prune lightly in winter, as hard pruning removes fruiting wood.",
    ],
    zh: [
      "甜柿（如富有柿）可以脆着吃；涩柿要完全软熟才能吃。",
      "果蝇会危害果实；要罩网或套袋。",
      "冬季轻剪，重剪会剪掉结果枝。",
    ],
  },
  Tamarillo: {
    en: [
      "Short-lived (5-7 years) and shallow-rooted; stake it and shelter it from wind.",
      "Pinch the tip at 1-1.5 m so it branches lower down.",
      "Frost tender; plant it in a warm spot.",
    ],
    zh: [
      "寿命较短（5–7 年）且根浅；要立桩并避风。",
      "长到 1–1.5 米时摘心，让它在较低处分枝。",
      "不耐霜；种在温暖的地方。",
    ],
  },
};
