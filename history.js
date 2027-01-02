// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Beyond 'Nice to Meet You': Mastering First Impressions in English",
    "date": "2026-10-16T03:49:03.752971",
    "duration_sec": 1382.64,
    "duration_min": 23.04,
    "video_file": "podcast_ep1_20261016_032719.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "From 'Bored' to 'Buzzing': Upgrading Your 'I'm Bored' English",
    "date": "2026-10-16T09:15:02.461069",
    "duration_sec": 1411.22,
    "duration_min": 23.52,
    "video_file": "podcast_ep2_20261016_085544.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Ditch the 'Sorry': Polite Ways to Disagree & Express Doubt in English",
    "date": "2026-10-17T08:39:50.307760",
    "duration_sec": 1442.26,
    "duration_min": 24.04,
    "video_file": "podcast_ep3_20261017_082719.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "From 'Thanks' to 'You're a Lifesaver': Elevating Your Gratitude Game",
    "date": "2026-10-18T09:05:08.675970",
    "duration_sec": 1396.41,
    "duration_min": 23.27,
    "video_file": "podcast_ep4_20261018_084555.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "From 'It's Okay' to 'Piece of Cake': Effortless Ways to Talk About Ease & Difficulty",
    "date": "2026-10-19T10:03:05.411396",
    "duration_sec": 1350.19,
    "duration_min": 22.5,
    "video_file": "podcast_ep5_20261019_094625.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Beyond 'Good Job': Praising & Congratulating Like a Native Speaker",
    "date": "2026-10-20T09:36:18.388730",
    "duration_sec": 1414.13,
    "duration_min": 23.57,
    "video_file": "podcast_ep6_20261020_092011.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Spill the Tea: From 'Gossip' to 'Insider Info' - Navigating Juicy Conversations",
    "date": "2026-10-21T09:33:51.976488",
    "duration_sec": 1365.86,
    "duration_min": 22.76,
    "video_file": "podcast_ep7_20261021_091608.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "From 'Let's Go' to 'I'm Game': Mastering Enthusiasm & Spontaneity in English",
    "date": "2026-10-22T09:37:40.050571",
    "duration_sec": 1398.36,
    "duration_min": 23.31,
    "video_file": "podcast_ep8_20261022_091853.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "From 'Feeling Down' to 'Riding the Wave': Navigating Tough Times with Style",
    "date": "2026-10-23T09:27:13.145899",
    "duration_sec": 1327.7,
    "duration_min": 22.13,
    "video_file": "podcast_ep9_20261023_091420.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "From 'What's Up?' to 'Spill the Beans': Mastering Casual Greetings & Catch-Ups",
    "date": "2026-10-24T09:17:08.192215",
    "duration_sec": 1456.2,
    "duration_min": 24.27,
    "video_file": "podcast_ep10_20261024_084753.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "From 'Annoyed' to 'Miffed': Navigating Everyday Irritations with Flair",
    "date": "2026-10-25T09:29:54.725783",
    "duration_sec": 1377.98,
    "duration_min": 22.97,
    "video_file": "podcast_ep11_20261025_090324.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "From 'Can You Help?' to 'Lend Me a Hand': Mastering Requests & Offers Like a Pro",
    "date": "2026-10-26T10:26:45.352881",
    "duration_sec": 1434.41,
    "duration_min": 23.91,
    "video_file": "podcast_ep12_20261026_095911.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Ditching Boring English Words",
    "date": "2026-10-27T10:37:36.602771",
    "duration_sec": 1340.42,
    "duration_min": 22.34,
    "video_file": "podcast_ep13_20261027_101202.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "From 'I Think' to 'I'm Convinced': Expressing Certainty & Doubt Like a Boss",
    "date": "2026-10-28T10:55:11.364510",
    "duration_sec": 1389.86,
    "duration_min": 23.16,
    "video_file": "podcast_ep14_20261028_102853.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "From 'Stuck' to 'Swamped': Navigating Busy-ness & Overwhelm Like a Pro",
    "date": "2026-10-29T11:03:57.536145",
    "duration_sec": 1276.87,
    "duration_min": 21.28,
    "video_file": "podcast_ep15_20261029_104838.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "From 'Tell Me More' to 'Give Me the Lowdown': Unpacking Intrigue & Curiosity in Conversation",
    "date": "2026-10-30T11:07:55.913595",
    "duration_sec": 1321.73,
    "duration_min": 22.03,
    "video_file": "podcast_ep16_20261030_104831.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Beyond 'I'm Tired': Mastering Energy Levels from 'Wiped Out' to 'Revved Up'",
    "date": "2026-10-31T10:28:40.840539",
    "duration_sec": 1289.59,
    "duration_min": 21.49,
    "video_file": "podcast_ep17_20261031_101655.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "From 'It's a Surprise' to 'The Plot Twist': Navigating Unexpected News & Events",
    "date": "2026-11-01T11:29:27.991627",
    "duration_sec": 1291.89,
    "duration_min": 21.53,
    "video_file": "podcast_ep18_20261101_111020.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "From 'My Bad' to 'A Genuine Apology': Mastering Sincere Remorse in English",
    "date": "2026-11-02T12:27:40.298533",
    "duration_sec": 1351.68,
    "duration_min": 22.53,
    "video_file": "podcast_ep19_20261102_121211.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "From 'Just Okay' to 'Spot On': Mastering Compliments That Actually Land",
    "date": "2026-11-03T12:05:43.289084",
    "duration_sec": 1385.3,
    "duration_min": 23.09,
    "video_file": "podcast_ep20_20261103_114645.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "From 'What Are You Doing?' to 'What's the Plan?' - Mastering Future Intentions & Spontaneity",
    "date": "2026-11-04T12:16:25.531842",
    "duration_sec": 1490.49,
    "duration_min": 24.84,
    "video_file": "podcast_ep21_20261104_115833.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "From 'It's Good' to 'It's a Vibe': Describing Feelings & Atmospheres Like a Native",
    "date": "2026-11-05T12:19:10.241231",
    "duration_sec": 1325.16,
    "duration_min": 22.09,
    "video_file": "podcast_ep22_20261105_120326.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "From 'Okay' to 'Chef's Kiss': Elevating Your Food & Drink Descriptions",
    "date": "2026-11-06T12:17:19.906713",
    "duration_sec": 1371.48,
    "duration_min": 22.86,
    "video_file": "podcast_ep23_20261106_115747.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "From 'It's Boring' to 'A Real Snoozefest': Mastering the Art of Describing Tedium",
    "date": "2026-11-07T11:17:24.431739",
    "duration_sec": 1375.8,
    "duration_min": 22.93,
    "video_file": "podcast_ep24_20261107_105747.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "From 'I'm Broke' to 'Feeling the Pinch': Navigating Money Talk with Confidence",
    "date": "2026-11-08T11:27:45.497207",
    "duration_sec": 1312.63,
    "duration_min": 21.88,
    "video_file": "podcast_ep25_20261108_111106.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "From 'Just Okay' to 'A Real Gem': Praising Things You Genuinely Adore",
    "date": "2026-11-09T12:58:05.531610",
    "duration_sec": 1327.25,
    "duration_min": 22.12,
    "video_file": "podcast_ep26_20261109_124233.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "From 'I'm Confused' to 'Lost in the Sauce': Navigating Bewilderment with Banter",
    "date": "2026-11-10T12:36:48.168575",
    "duration_sec": 1396.7,
    "duration_min": 23.28,
    "video_file": "podcast_ep27_20261110_122418.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "From 'I'm Stressed' to 'Burning the Candle at Both Ends': Mastering the Art of Describing Overwhelm",
    "date": "2026-11-11T12:05:09.581362",
    "duration_sec": 1282.75,
    "duration_min": 21.38,
    "video_file": "podcast_ep28_20261111_114647.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "From 'It's Fine' to 'It's a Mood': Expressing Subtle Feelings & Vibes",
    "date": "2026-11-12T12:48:16.976605",
    "duration_sec": 1356.34,
    "duration_min": 22.61,
    "video_file": "podcast_ep29_20261112_122628.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "From 'What's the Big Deal?' to 'It's a Whole Thing': Mastering Nuanced Reactions to Problems",
    "date": "2026-11-13T12:21:05.420228",
    "duration_sec": 1317.05,
    "duration_min": 21.95,
    "video_file": "podcast_ep30_20261113_120120.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "From 'Awkward Silence' to 'Comfortable Quiet': Mastering Conversational Pacing & Pauses",
    "date": "2026-11-14T11:39:22.575791",
    "duration_sec": 1316.54,
    "duration_min": 21.94,
    "video_file": "podcast_ep31_20261114_111954.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "From 'Just Okay' to 'Mind-Blowing': Level Up Your Reactions!",
    "date": "2026-11-15T12:06:57.138755",
    "duration_sec": 1317.17,
    "duration_min": 21.95,
    "video_file": "podcast_ep32_20261115_115159.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "From 'It's Late' to 'Burning Midnight Oil': Mastering Time & Punctuality Talk",
    "date": "2026-11-16T12:49:48.356660",
    "duration_sec": 1259.66,
    "duration_min": 20.99,
    "video_file": "podcast_ep33_20261116_123444.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "From 'I'm Bored' to 'Staring at the Walls': Bantering About Blah Moments",
    "date": "2026-11-17T13:18:46.856606",
    "duration_sec": 1330.25,
    "duration_min": 22.17,
    "video_file": "podcast_ep34_20261117_125916.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "From 'That's Weird' to 'That's Quirky': Embracing Oddities & Unique Personalities",
    "date": "2026-11-18T13:04:58.680121",
    "duration_sec": 1365.93,
    "duration_min": 22.77,
    "video_file": "podcast_ep35_20261118_125233.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "From 'It's Difficult' to 'A Real Head-Scratcher': Navigating Challenges with Witty Vocabulary",
    "date": "2026-11-19T12:56:39.071362",
    "duration_sec": 1323.05,
    "duration_min": 22.05,
    "video_file": "podcast_ep36_20261119_124400.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "From 'So-So' to 'Smashed It': Mastering High-Energy Praise & Success Language",
    "date": "2026-11-20T13:01:37.465333",
    "duration_sec": 1420.46,
    "duration_min": 23.67,
    "video_file": "podcast_ep37_20261120_124115.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "From 'Pretty Good' to 'Slam Dunk': Elevating Your Everyday Compliments",
    "date": "2026-11-21T12:42:21.038957",
    "duration_sec": 1334.95,
    "duration_min": 22.25,
    "video_file": "podcast_ep38_20261121_122228.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "From 'So Tired' to 'Running on Fumes': Bantering About Burnout & Recharge",
    "date": "2026-11-22T12:44:35.612881",
    "duration_sec": 1352.3,
    "duration_min": 22.54,
    "video_file": "podcast_ep39_20261122_122500.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "From 'I Miss You' to 'Longing for Your Banter': Expressing Affection & Connection Beyond the Basics",
    "date": "2026-11-23T14:36:03.083308",
    "duration_sec": 1300.56,
    "duration_min": 21.68,
    "video_file": "podcast_ep40_20261123_141711.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "From 'It's Okay' to 'A Real Game Changer': Elevating Your Opinions & Impact",
    "date": "2026-11-24T15:01:42.514656",
    "duration_sec": 1321.87,
    "duration_min": 22.03,
    "video_file": "podcast_ep41_20261124_144151.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "From 'That's Cool' to 'It's a Whole Mood': Elevating Your Enthusiasm & Appreciation",
    "date": "2026-11-25T14:22:16.077041",
    "duration_sec": 1239.98,
    "duration_min": 20.67,
    "video_file": "podcast_ep42_20261125_140436.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "From 'I'm Annoyed' to 'Riled Up': Bantering About Pet Peeves & Irritations",
    "date": "2026-11-26T13:57:12.178813",
    "duration_sec": 1220.73,
    "duration_min": 20.35,
    "video_file": "podcast_ep43_20261126_134230.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "From 'He's Late' to 'He's Fashionably Late': Mastering Excuses & Explanations Like a Diplomat",
    "date": "2026-11-27T13:57:34.843797",
    "duration_sec": 1260.29,
    "duration_min": 21.0,
    "video_file": "podcast_ep44_20261127_133947.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "From 'No Big Deal' to 'A Whole Mood': Mastering Understated Reactions & Subtle Vibes",
    "date": "2026-11-28T13:08:15.822416",
    "duration_sec": 1302.1,
    "duration_min": 21.7,
    "video_file": "podcast_ep45_20261128_125002.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "From 'I'm Busy' to 'Swamped': Mastering the Art of Expressing Workload & Multitasking",
    "date": "2026-11-29T13:26:35.956222",
    "duration_sec": 1304.59,
    "duration_min": 21.74,
    "video_file": "podcast_ep46_20261129_130821.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "From 'Can You Hear Me?' to 'Am I Breaking Up?' - Mastering Tech Glitches with Grace & Wit",
    "date": "2026-11-30T15:21:35.257027",
    "duration_sec": 1318.87,
    "duration_min": 21.98,
    "video_file": "podcast_ep47_20261130_150620.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "From 'I'm Not Sure' to 'On the Fence': Navigating Indecision with Flair",
    "date": "2026-12-01T22:38:24.132889",
    "duration_sec": 1195.78,
    "duration_min": 19.93,
    "video_file": "podcast_ep48_20261201_222759.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "Weekend Adventures and Epic Fails",
    "date": "2026-12-03T03:50:25.950303",
    "duration_sec": 1275.6,
    "duration_min": 21.26,
    "video_file": "podcast_ep49_20261203_033633.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "The Secret to Never Running Out of Words",
    "date": "2026-12-04T05:24:01.240210",
    "duration_sec": 1275.98,
    "duration_min": 21.27,
    "video_file": "podcast_ep50_20261204_050623.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "From 'I'm Stuck' to 'Hitting a Wall': Navigating Creative Blocks & Problem-Solving Like a Pro",
    "date": "2026-12-05T13:24:47.732974",
    "duration_sec": 1279.92,
    "duration_min": 21.33,
    "video_file": "podcast_ep51_20261205_131016.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "From 'I'm Tired' to 'Running on Fumes': Bantering About Burnout & Recharge",
    "date": "2026-12-06T13:19:10.902434",
    "duration_sec": 1313.42,
    "duration_min": 21.89,
    "video_file": "podcast_ep52_20261206_130751.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "From 'That's Obvious' to 'A No-Brainer': Mastering the Art of the Foregone Conclusion",
    "date": "2026-12-07T15:12:10.754695",
    "duration_sec": 1240.73,
    "duration_min": 20.68,
    "video_file": "podcast_ep53_20261207_145736.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "From 'It's Okay' to 'That's a Whole Vibe': Elevating Your Approval and Enthusiasm",
    "date": "2026-12-08T15:42:07.936278",
    "duration_sec": 1217.97,
    "duration_min": 20.3,
    "video_file": "podcast_ep54_20261208_152350.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "From 'You're Wrong' to 'I See Your Point, BUT...': Navigating Disagreements with Diplomatic Banter",
    "date": "2026-12-09T18:02:56.792433",
    "duration_sec": 1308.31,
    "duration_min": 21.81,
    "video_file": "podcast_ep55_20261209_174636.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "From 'It's Okay' to 'That's a Vibe': Mastering Subtle Approval & Appreciation",
    "date": "2026-12-10T19:41:01.772705",
    "duration_sec": 1253.86,
    "duration_min": 20.9,
    "video_file": "podcast_ep56_20261210_192646.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "From 'I'm Broke' to 'My Wallet's on a Diet': Bantering About Being Cash-Strapped",
    "date": "2026-12-11T20:57:36.312025",
    "duration_sec": 1285.41,
    "duration_min": 21.42,
    "video_file": "podcast_ep57_20261211_203906.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "From 'I'm Confused' to 'My Brain's Doing the Macarena': Witty Ways to Express Bewilderment",
    "date": "2026-12-12T19:37:24.972984",
    "duration_sec": 1199.28,
    "duration_min": 19.99,
    "video_file": "podcast_ep58_20261212_192624.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "From 'Just Hanging Out' to 'Soaking Up the Vibes': Elevating Casual Hangouts",
    "date": "2026-12-13T19:15:07.491779",
    "duration_sec": 1180.54,
    "duration_min": 19.68,
    "video_file": "podcast_ep59_20261213_185654.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "From 'Just a Little' to 'A Smidgen': Mastering the Art of Understated Quantities",
    "date": "2026-12-14T20:53:06.027820",
    "duration_sec": 1268.02,
    "duration_min": 21.13,
    "video_file": "podcast_ep60_20261214_203801.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "From 'Good Job' to 'Nailed It!': Mastering High-Five Vocabulary",
    "date": "2026-12-16T00:27:09.935417",
    "duration_sec": 1311.89,
    "duration_min": 21.86,
    "video_file": "podcast_ep61_20261216_000939.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "From 'I'm Annoyed' to 'My Pet Peeve Alert!': Mastering Polite (and Not-So-Polite) Gripes",
    "date": "2026-12-16T15:29:35.741749",
    "duration_sec": 1320.62,
    "duration_min": 22.01,
    "video_file": "podcast_ep62_20261216_151452.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "From 'I'm Listening' to 'Spill the Tea': Mastering Engaged Conversation & Juicy Gossip",
    "date": "2026-12-17T11:07:12.703791",
    "duration_sec": 1263.34,
    "duration_min": 21.06,
    "video_file": "podcast_ep63_20261217_105225.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "From 'I'm Free' to 'My Schedule's Wide Open': Bantering About Availability & Spontaneity",
    "date": "2026-12-18T10:40:14.917644",
    "duration_sec": 1199.04,
    "duration_min": 19.98,
    "video_file": "podcast_ep64_20261218_102621.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "From 'I'm Bored' to 'This is a Vibe Killer': Bantering About Dull Moments & Finding Spark",
    "date": "2026-12-19T10:09:42.038487",
    "duration_sec": 1205.3,
    "duration_min": 20.09,
    "video_file": "podcast_ep65_20261219_095641.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "Coffee Culture Debates",
    "date": "2026-12-20T10:13:47.744746",
    "duration_sec": 1268.04,
    "duration_min": 21.13,
    "video_file": "podcast_ep66_20261220_100002.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "From 'I'm Sick' to 'Under the Weather': Bantering About Ailments & Recovery",
    "date": "2026-12-21T11:53:11.093788",
    "duration_sec": 1204.85,
    "duration_min": 20.08,
    "video_file": "podcast_ep67_20261221_113952.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "From 'Let's Go!' to 'Time to Seize the Day': Bantering About Motivation & Getting Things Done",
    "date": "2026-12-22T11:31:06.344681",
    "duration_sec": 1194.93,
    "duration_min": 19.92,
    "video_file": "podcast_ep68_20261222_111450.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "From 'Let's Chat' to 'Let's Spill the Tea': Mastering Casual Conversation & Juicy Gossip",
    "date": "2026-12-23T11:32:52.714491",
    "duration_sec": 1232.3,
    "duration_min": 20.54,
    "video_file": "podcast_ep69_20261223_111922.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "Modern Social Media Obsessions",
    "date": "2026-12-24T11:36:37.627626",
    "duration_sec": 1284.65,
    "duration_min": 21.41,
    "video_file": "podcast_ep70_20261224_111753.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "From 'I'm Stressed' to 'Swamped and Sentient': Bantering About Overwhelm with Humour",
    "date": "2026-12-25T11:44:08.591673",
    "duration_sec": 1291.75,
    "duration_min": 21.53,
    "video_file": "podcast_ep71_20261225_112545.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "Foodie Confessions & Kitchen Disasters",
    "date": "2026-12-26T11:08:29.899537",
    "duration_sec": 1265.95,
    "duration_min": 21.1,
    "video_file": "podcast_ep72_20261226_105318.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "From 'I'm Bored' to 'This Vibe is a Bit Flat': Elevating Your Vocabulary for Mundane Moments",
    "date": "2026-12-27T11:15:46.226381",
    "duration_sec": 1213.7,
    "duration_min": 20.23,
    "video_file": "podcast_ep73_20261227_110155.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "From 'I'm Annoyed' to 'This is Giving Me the Ick': Decoding Modern Pet Peeves & Dislikes",
    "date": "2026-12-28T13:09:41.584398",
    "duration_sec": 1239.31,
    "duration_min": 20.66,
    "video_file": "podcast_ep74_20261228_125600.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "From 'That's Cool' to 'That Slaps': Unpacking Modern Approval & Genuine Enthusiasm",
    "date": "2026-12-29T12:27:39.078696",
    "duration_sec": 1341.02,
    "duration_min": 22.35,
    "video_file": "podcast_ep75_20261229_121242.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "From 'I'm So Happy' to 'On Cloud Nine': Expressing Pure Joy & Euphoria",
    "date": "2026-12-30T11:55:46.755802",
    "duration_sec": 1319.71,
    "duration_min": 22.0,
    "video_file": "podcast_ep76_20261230_114127.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "From 'It's Late' to 'Burning the Midnight Oil': Bantering About Late Nights & Early Mornings",
    "date": "2026-12-31T12:19:56.277794",
    "duration_sec": 1319.47,
    "duration_min": 21.99,
    "video_file": "podcast_ep77_20261231_120332.mp4",
    "platform": "None"
  },
  {
    "episode": 78,
    "topic": "From 'I'm Busy' to 'Swamped and Juggling': Mastering the Art of the Overwhelmed but Coping",
    "date": "2027-01-01T12:44:04.468811",
    "duration_sec": 1318.56,
    "duration_min": 21.98,
    "video_file": "podcast_ep78_20270101_122612.mp4",
    "platform": "None"
  },
  {
    "episode": 79,
    "topic": "From 'I'm Stressed' to 'My Brain's on Fire': Mastering the Art of Feeling Overwhelmed",
    "date": "2027-01-02T11:27:50.866443",
    "duration_sec": 1195.03,
    "duration_min": 19.92,
    "video_file": "podcast_ep79_20270102_111450.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
