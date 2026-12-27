// 小闪 · 设计 ero fride
const Xiaoshan = {
 "moves": [
  {
   "id": "idle",
   "name": "待机",
   "count": 6,
   "delay": 220,
   "row": 0
  },
  {
   "id": "running-right",
   "name": "向右跑",
   "count": 8,
   "delay": 100,
   "row": 1
  },
  {
   "id": "running-left",
   "name": "向左跑",
   "count": 8,
   "delay": 100,
   "row": 2
  },
  {
   "id": "waving",
   "name": "挥手",
   "count": 4,
   "delay": 180,
   "row": 3
  },
  {
   "id": "jumping",
   "name": "跳跃",
   "count": 5,
   "delay": 150,
   "row": 4
  },
  {
   "id": "failed",
   "name": "失落",
   "count": 8,
   "delay": 165,
   "row": 5
  },
  {
   "id": "waiting",
   "name": "等你",
   "count": 6,
   "delay": 205,
   "row": 6
  },
  {
   "id": "running",
   "name": "忙碌",
   "count": 6,
   "delay": 145,
   "row": 7
  },
  {
   "id": "review",
   "name": "检查",
   "count": 6,
   "delay": 175,
   "row": 8
  },
  {
   "id": "look",
   "name": "环顾",
   "count": 16,
   "delay": 145,
   "row": 9
  }
 ],
 "faces": [
  {
   "id": "face-01",
   "name": "得意",
   "note": "今天也很有电。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M26 45L45 49L44 57L30 55ZM80 45L61 49L62 57L76 55Z\"/></g>\n <path d=\"M46 61Q53 69 60 61\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-02",
   "name": "眨眼",
   "note": "收到！",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M31 46h9v11h-9zM61 46l14 6-14 6v-4l7-2-7-2Z\"/></g>\n <path d=\"M46 60q6 7 12 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-03",
   "name": "开心",
   "note": "开工啦。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M29 55q8-19 16 0l-4 1q-4-10-8 0Zm31 0q8-19 16 0l-4 1q-4-10-8 0Z\"/></g>\n <path d=\"M45 59Q53 71 61 59Z\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-04",
   "name": "星星眼",
   "note": "这个我喜欢！",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"m36 42 2 6 7 1-5 4 1 7-5-4-6 4 2-7-6-4 7-1zm32 0 2 6 7 1-5 4 1 7-5-4-6 4 2-7-6-4 7-1Z\"/></g>\n <path d=\"M48 61q5 6 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-05",
   "name": "惊讶",
   "note": "咦，刚刚发生了什么？",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><ellipse cx=\"36\" cy=\"51\" rx=\"5\" ry=\"7\"/><ellipse cx=\"69\" cy=\"51\" rx=\"5\" ry=\"7\"/></g>\n <path d=\"M49 61a3 3 0 1 0 6 0a3 3 0 1 0-6 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-06",
   "name": "偷笑",
   "note": "我可没偷看。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"m29 45 16 7-16 6v-5l8-1-8-3zm47 0-16 7 16 6v-5l-8-1 8-3z\"/></g>\n <path d=\"M45 60q4 6 8 0q4 6 8 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-07",
   "name": "爱心",
   "note": "给你比个心。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path fill=\"#ff5795\" d=\"M36 47C28 39 21 50 36 59 51 50 44 39 36 47M69 47C61 39 54 50 69 59 84 50 77 39 69 47\"/></g>\n <path d=\"M48 60q5 6 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-08",
   "name": "专注",
   "note": "瞄准了。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M28 49h18v5H28zm32 0h18v5H60z\"/></g>\n <path d=\"M49 61h8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-09",
   "name": "困困",
   "note": "休息一会儿也挺好。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M29 48q8 9 16 0v5q-8 9-16 0Zm31 0q8 9 16 0v5q-8 9-16 0Z\"/></g>\n <path d=\"M51 62h3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-10",
   "name": "炸毛",
   "note": "电量充足！",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"m28 42 17 9v5l-15-2zm49 0-17 9v5l15-2z\"/></g>\n <path d=\"M46 63l4-4 3 3 3-3 4 4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-11",
   "name": "委屈",
   "note": "再试一次嘛。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M28 51q7 1 14-7l2 4q-6 8-16 8zm49 0q-7 1-14-7l-2 4q6 8 16 8z\"/><path fill=\"#64dfff\" d=\"M29 58q-5 7 0 7t0-7m47 0q-5 7 0 7t0-7\"/></g>\n <path d=\"M46 64q6-7 12 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-12",
   "name": "灵感",
   "note": "有办法了！",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M35 42h8l-6 8h6L31 61l3-8h-6zm32 0h8l-6 8h6L63 61l3-8h-6z\"/></g>\n <path d=\"M45 60q9 7 16-3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-13",
   "name": "疑惑",
   "note": "让我想想。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M29 51h15v4H29zM64 44h8v12h-8zM61 39h14v2H61z\"/></g>\n <path d=\"M49 62l8-2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-14",
   "name": "酷酷",
   "note": "稳。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M24 45h56l-6 13H60l-6-9h-4l-6 9H30Z\"/><path fill=\"#151226\" d=\"M29 48h16l-4 7h-9zm30 0h16l-4 7h-8z\"/><path fill=\"white\" d=\"M35 49h2l-3 5h-2zm32 0h2l-3 5h-2z\"/></g>\n <path d=\"M47 61q5 3 11-1\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-15",
   "name": "转圈",
   "note": "让我缓一缓。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path fill=\"none\" stroke=\"#d6ff00\" stroke-width=\"2.6\" d=\"M42 56a8 8 0 1 0-6 3c7 0 7-10 1-10a3 3 0 0 0 0 6M74 56a8 8 0 1 0-6 3c7 0 7-10 1-10a3 3 0 0 0 0 6\"/></g>\n <path d=\"M48 62q2-4 5 0t5 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  },
  {
   "id": "face-16",
   "name": "点赞",
   "note": "干得漂亮。",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#9060ff\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"m28 51 5 6 12-12-3-3-9 9-2-3zm33 0 5 6 12-12-3-3-9 9-2-3z\"/></g>\n <path d=\"M46 59q6 9 13 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#9060ff\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg>"
  }
 ],
 "classic": [
  {
   "id": "retro-smirk",
   "name": "招牌笑",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><path d=\"m30 44 14 6-2 7-10-3zm43 0-14 6 2 7 10-3z\" fill=\"#d6ff00\"/></g><path d=\"m46 61 5 3 6-4\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  },
  {
   "id": "retro-sleep",
   "name": "休眠",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><path d=\"M30 53h14m15 0h14\" stroke=\"#d6ff00\" stroke-width=\"4\"/></g><path d=\"m46 61 5 3 6-4\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  },
  {
   "id": "retro-cool",
   "name": "墨镜",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><path d=\"M25 43h56l-6 17H59l-6-8-6 8H31Z\" fill=\"#d6ff00\"/><path d=\"m36 46-5 8m37-8-6 10\" stroke=\"#090912\" stroke-width=\"3\"/></g><path d=\"m46 61 5 3 6-4\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  },
  {
   "id": "retro-wow",
   "name": "哇",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><path d=\"m36 38 3 9 9 3-9 3-3 9-3-9-9-3 9-3Zm30 0 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z\" fill=\"#d6ff00\"/></g><path d=\"M44 58q7 14 15 0Z\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  },
  {
   "id": "retro-wink",
   "name": "眨眼",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><path d=\"m32 46 11 6-11 5M63 46v10\" stroke=\"#d6ff00\" stroke-width=\"6\" fill=\"none\"/></g><path d=\"m46 61 5 3 6-4\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  },
  {
   "id": "retro-angry",
   "name": "气鼓鼓",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><path d=\"m28 42 18 8-3 8-12-3zm48 0-18 8 3 8 12-3z\" fill=\"#d6ff00\"/><path d=\"m73 27 1 6 6-1m-9 9-1-6-6 1\" stroke=\"white\" stroke-width=\"3\" fill=\"none\"/></g><path d=\"M45 64q6-7 12 0\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  },
  {
   "id": "retro-dizzy",
   "name": "晕晕",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><g stroke=\"#d6ff00\" fill=\"none\" stroke-width=\"2.3\"><path d=\"M36 51q2-4 4 0t-6 4q-8-6 1-11t10 10M65 51q2-4 4 0t-6 4q-8-6 1-11t10 10\"/></g><path fill=\"#ff5795\" d=\"M8 3l3 8 9 1-7 5 1 9-6-5-8 4 3-9-6-6 9 1zM89 0l4 9 10 1-8 6 2 9-8-5-8 5 3-9-8-6 10-1z\"/></g><path d=\"m46 61 5 3 6-4\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  },
  {
   "id": "retro-plead",
   "name": "拜托",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"mox\" viewBox=\"-8 -12 122 112\"><path d=\"M13 8 38 24 69 22 96 4 92 43 100 61 83 84 26 87 7 65 14 39Z\" fill=\"#0b0910\" stroke=\"white\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n <path d=\"m20 20 13 9-12 4Zm67-3-13 11 11 3Z\" fill=\"#ff5795\"/>\n <path d=\"m15 39 19-8 41-2 16 10-4 28-15 9-40 2-15-11z\" fill=\"#9060ff\"/>\n <path d=\"m22 41 12-5 39-2 10 7-2 21-11 7-36 2-11-9z\" fill=\"#0b0910\"/>\n <g class=\"blinkEyes\"><g fill=\"#d6ff00\"><circle cx=\"36\" cy=\"51\" r=\"9\"/><circle cx=\"67\" cy=\"51\" r=\"9\"/></g><g fill=\"#110f1a\"><circle cx=\"36\" cy=\"50\" r=\"7\"/><circle cx=\"67\" cy=\"50\" r=\"7\"/></g><g fill=\"white\"><circle cx=\"34\" cy=\"47\" r=\"3\"/><circle cx=\"65\" cy=\"47\" r=\"3\"/><circle cx=\"39\" cy=\"53\" r=\"1.7\"/><circle cx=\"70\" cy=\"53\" r=\"1.7\"/></g><path class=\"tears\" d=\"M29 56q-10 14 0 14t0-14m44 0q-10 14 0 14t0-14\" fill=\"#80eeff\" stroke=\"#18151c\" stroke-width=\"1.2\"/></g><path d=\"M45 64q6-7 12 0\" fill=\"none\" stroke=\"white\" stroke-width=\"2.8\"/>\n <path d=\"m52 2-11 16 10-1-3 11L65 9H54l6-7Z\" fill=\"#d6ff00\" stroke=\"#0b0910\" stroke-width=\"1.8\"/></svg>"
  }
 ],
 "avatars": [
  {
   "id": "electric",
   "name": "疾电",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect width=\"512\" height=\"512\" fill=\"#211737\"/><path d=\"M0 0H360L0 356ZM512 512H120L512 82Z\" fill=\"#7442ee\" opacity=\".32\"/><path d=\"m0 256 95-86-28 60 100-81L0 365ZM512 203l-92 109 48-20-132 131 176-104Z\" fill=\"#d6ff00\"/><path d=\"M35 395 176 252M348 206 501 41\" stroke=\"#ff5795\" stroke-width=\"9\"/><g transform=\"rotate(-7 256 256)\"><svg x=\"60\" y=\"54\" width=\"392\" height=\"392\" xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff5795\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#7442ee\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#d6ff00\"><path d=\"M26 45L45 49L44 57L30 55ZM80 45L61 49L62 57L76 55Z\"/></g>\n <path d=\"M46 61Q53 69 60 61\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#7442ee\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#d6ff00\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg></g></svg>"
  },
  {
   "id": "ocean",
   "name": "晴空",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect width=\"512\" height=\"512\" fill=\"#0c2341\"/><path d=\"M0 0H360L0 356ZM512 512H120L512 82Z\" fill=\"#365efa\" opacity=\".32\"/><path d=\"m0 256 95-86-28 60 100-81L0 365ZM512 203l-92 109 48-20-132 131 176-104Z\" fill=\"#42edf9\"/><path d=\"M35 395 176 252M348 206 501 41\" stroke=\"#ff68af\" stroke-width=\"9\"/><g transform=\"rotate(-7 256 256)\"><svg x=\"60\" y=\"54\" width=\"392\" height=\"392\" xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ff68af\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#365efa\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#42edf9\"><path d=\"M31 46h9v11h-9zM61 46l14 6-14 6v-4l7-2-7-2Z\"/></g>\n <path d=\"M46 60q6 7 12 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#365efa\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#42edf9\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg></g></svg>"
  },
  {
   "id": "rose",
   "name": "莓果",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect width=\"512\" height=\"512\" fill=\"#391636\"/><path d=\"M0 0H360L0 356ZM512 512H120L512 82Z\" fill=\"#ac56ed\" opacity=\".32\"/><path d=\"m0 256 95-86-28 60 100-81L0 365ZM512 203l-92 109 48-20-132 131 176-104Z\" fill=\"#ff88bd\"/><path d=\"M35 395 176 252M348 206 501 41\" stroke=\"#ffd8ab\" stroke-width=\"9\"/><g transform=\"rotate(-7 256 256)\"><svg x=\"60\" y=\"54\" width=\"392\" height=\"392\" xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#ffd8ab\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#ac56ed\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#ff88bd\"><path fill=\"#ffd8ab\" d=\"M36 47C28 39 21 50 36 59 51 50 44 39 36 47M69 47C61 39 54 50 69 59 84 50 77 39 69 47\"/></g>\n <path d=\"M48 60q5 6 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#ac56ed\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#ff88bd\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg></g></svg>"
  },
  {
   "id": "mint",
   "name": "薄荷",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect width=\"512\" height=\"512\" fill=\"#103b3e\"/><path d=\"M0 0H360L0 356ZM512 512H120L512 82Z\" fill=\"#24a3a5\" opacity=\".32\"/><path d=\"m0 256 95-86-28 60 100-81L0 365ZM512 203l-92 109 48-20-132 131 176-104Z\" fill=\"#6dffca\"/><path d=\"M35 395 176 252M348 206 501 41\" stroke=\"#f4afff\" stroke-width=\"9\"/><g transform=\"rotate(-7 256 256)\"><svg x=\"60\" y=\"54\" width=\"392\" height=\"392\" xmlns=\"http://www.w3.org/2000/svg\" class=\"mascot\" viewBox=\"-1 -7 108 108\">\n <g stroke-linejoin=\"round\" stroke-linecap=\"round\">\n \n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#0b071c\" stroke-width=\"8\" fill=\"#0b071c\"/>\n <path d=\"M7 13Q6 6 13 9L34 19Q52 16 72 19L93 9Q100 6 99 13L96 39Q104 46 102 63L99 72Q96 81 87 85L77 90Q68 94 53 94Q38 94 29 90L19 85Q10 81 7 72L4 63Q2 46 10 39Z\" stroke=\"#fbfaff\" stroke-width=\"4.4\" fill=\"#17132b\"/>\n <path d=\"M9 15L32 24L24 29L12 36Z M97 15L74 24L82 29L94 36Z\" fill=\"#373050\"/>\n <path d=\"M14 17L29 24L16 31Z M92 17L77 24L90 31Z\" fill=\"#f4afff\"/>\n <path d=\"M14 17L29 24L24 25L15 21Z M92 17L77 24L82 25L91 21Z\" fill=\"#fff\" opacity=\".52\"/>\n <path d=\"M8 52L14 67L29 79L43 82H63L77 79L92 67L98 52L98 65L93 76L76 87L67 90H39L30 87L13 76L8 65Z\" fill=\"#080615\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L94 61Q93 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q13 72 12 61Z\" fill=\"#24a3a5\"/>\n <path d=\"M11 44Q13 37 25 32L32 29Q37 27 53 27Q69 27 74 29L81 32Q93 37 95 44L80 36L71 32Q60 30 53 30Q38 30 32 33L21 38Z\" fill=\"#fff\" opacity=\".6\"/>\n <path d=\"M12 58L16 66L26 73L39 78H67L80 73L90 66L94 58Q94 72 84 76L73 81Q67 83 53 83Q39 83 33 81L22 76Q12 72 12 58\" fill=\"#1b0b61\" opacity=\".55\"/>\n <path d=\"M18 46Q19 42 26 39L34 36Q40 34 53 34Q66 34 72 36L80 39Q87 42 88 46L87 60Q86 66 80 69L71 73Q66 75 53 75Q40 75 35 73L26 69Q20 66 19 60Z\" fill=\"#09081a\"/>\n <path d=\"M20 47Q21 43 29 40L38 37H64L51 42L37 43L24 47L22 57Z\" fill=\"#7b74bc\" opacity=\".19\"/>\n <path d=\"M80 40L86 44L85 58L79 62L80 50Z\" fill=\"#423778\" opacity=\".28\"/>\n <g class=\"eyes\" fill=\"#6dffca\"><path d=\"m36 42 2 6 7 1-5 4 1 7-5-4-6 4 2-7-6-4 7-1zm32 0 2 6 7 1-5 4 1 7-5-4-6 4 2-7-6-4 7-1Z\"/></g>\n <path d=\"M48 61q5 6 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/>\n <path d=\"M41 87H65\" stroke=\"#24a3a5\" stroke-width=\"2.5\"/>\n <path d=\"M47 87H59\" stroke=\"#fff\" stroke-width=\"1.9\"/>\n <path d=\"M53-3H68L59 8L71 7L43 34L48 19L36 20Z\" fill=\"#6dffca\" stroke=\"#0b0919\" stroke-width=\"3.5\"/>\n <path d=\"M54-1H64L52 4L42 17Z\" fill=\"#fff\" opacity=\".62\"/>\n <path d=\"M47 29L64 11L68 10Z\" fill=\"#294022\" opacity=\".38\"/>\n </g></svg></g></svg>"
  }
 ],
 "tools": [
  {
   "id": "pin",
   "name": "屏幕贴图",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M8.5 4H15.5L15 10Q15 11 17 12L19 14V15H5V14L7 12Q9 11 9 10Z\"/><path d=\"M8.5 4H15.5L15 10Q15 11 17 12L19 14V15H5V14L7 12Q9 11 9 10Z\"/><path d=\"M7 4H17M12 15V21\"/></svg>"
  },
  {
   "id": "ocr",
   "name": "文字识别",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 8V5Q3 3 5 3H8M16 3H19Q21 3 21 5V8M21 16V19Q21 21 19 21H16M8 21H5Q3 21 3 19V16\"/><path d=\"M8 10V8H16V10M12 8V16M10 16H14\"/></svg>"
  },
  {
   "id": "table",
   "name": "表格识别",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"3.5\" width=\"19\" height=\"17\" rx=\"2.5\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M3 4H21V9H3Z\"/><path d=\"M3 9H21M3 14.5H21M9 9V20M15 9V20\"/></svg>"
  },
  {
   "id": "clip",
   "name": "剪贴板历史",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5H6Q4 5 4 7V19Q4 21 6 21H11M16 5H18Q20 5 20 7V9M8 10H13M8 14H10\"/><rect x=\"8\" y=\"2.5\" width=\"8\" height=\"5\" rx=\"1.6\" fill=\"currentColor\" fill-opacity=\".13\"/><circle cx=\"17.5\" cy=\"16.5\" r=\"4.5\"/><path d=\"M17.5 14.4V16.8L19 17.6\"/></svg>"
  },
  {
   "id": "video",
   "name": "屏幕录制",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"5\" width=\"15\" height=\"14\" rx=\"3\" fill=\"currentColor\" fill-opacity=\".13\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M17 10L22 7V17L17 14Z\"/><path d=\"M17 10L22 7V17L17 14Z\"/><circle cx=\"9.5\" cy=\"12\" r=\"2.65\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "qr",
   "name": "二维码",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"6.5\" height=\"6.5\" rx=\"1\"/><rect x=\"14.5\" y=\"3\" width=\"6.5\" height=\"6.5\" rx=\"1\"/><rect x=\"3\" y=\"14.5\" width=\"6.5\" height=\"6.5\" rx=\"1\"/><circle cx=\"6.25\" cy=\"6.25\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17.75\" cy=\"6.25\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6.25\" cy=\"17.75\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M13 13H16V16H13ZM18 13H21.5V18H18ZM13 18H16V21.5H13ZM18.5 20H21.5V22H18.5Z\"/></svg>"
  },
  {
   "id": "signature",
   "name": "签名抠图",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M3 15L5 7L13 4L17 8L14 16L6 18Z\"/><path d=\"M3 15L5 7L13 4L17 8L14 16L6 18Z\"/><path d=\"M4 17L9 12M12 4L14 2L19 7L17 9M7 21C13 18 18 23 22 18\"/><circle cx=\"10\" cy=\"11\" r=\"1.65\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "crop",
   "name": "图片裁剪",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2.5V16Q6 18 8 18H21.5M2.5 6H16Q18 6 18 8V21.5M6.5 17.5L10 14M14 10L17.5 6.5\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M6 6H18V18H6Z\"/></svg>"
  },
  {
   "id": "mark",
   "name": "批量水印",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M8 12Q9.5 10.5 8 8A4.5 4.5 0 1 1 16 8Q14.5 10.5 16 12H18Q21 12 21 16V17H3V16Q3 12 6 12Z\"/><path d=\"M8 12Q9.5 10.5 8 8A4.5 4.5 0 1 1 16 8Q14.5 10.5 16 12H18Q21 12 21 16V17H3V16Q3 12 6 12Z\"/><path d=\"M5 21H19\"/></svg>"
  },
  {
   "id": "geo",
   "name": "照片隐私",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 5Q2.5 8 4.5 12Q6.5 16 12 21Q14 19 15 17.7M8 3Q12 1 16.5 3.5Q22 7 19 13M10 9A2.8 2.8 0 0 0 13 12M2.5 2.5L21.5 21.5\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M5 6Q2 10 7 15L12 21L15 17Z\"/></svg>"
  },
  {
   "id": "calculator",
   "name": "计算器",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"2.5\" width=\"16\" height=\"19\" rx=\"2.7\"/><rect x=\"7\" y=\"5.5\" width=\"10\" height=\"4\" rx=\"1\" fill=\"currentColor\" fill-opacity=\".13\"/><circle cx=\"7.5\" cy=\"13.1\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"7.5\" cy=\"17.5\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"13.1\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"17.5\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"13.1\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"17.5\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "shot",
   "name": "屏幕截图",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 8V5Q3 3 5 3H8M16 3H19Q21 3 21 5V8M21 16V19Q21 21 19 21H16M8 21H5Q3 21 3 19V16\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M6 10H8L9.5 8H14.5L16 10H18V17H6Z\"/><path d=\"M6 10H8L9.5 8H14.5L16 10H18V17H6Z\"/><circle cx=\"12\" cy=\"13.3\" r=\"2.05\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "oil",
   "name": "石油换算",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M4.5 5Q4.5 2.5 12 2.5T19.5 5V19Q19.5 21.5 12 21.5T4.5 19Z\"/><path d=\"M4.5 5Q4.5 2.5 12 2.5T19.5 5V19Q19.5 21.5 12 21.5T4.5 19Z\"/><path d=\"M3 8H8M16 8H21M3 16H8M16 16H21\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 7C11 9 8.9 11.3 8.9 13.1A3.1 3.1 0 0 0 15.1 13.1C15.1 11.4 13 9 12 7Z\"/></svg>"
  },
  {
   "id": "dosing",
   "name": "加药量",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3H15M10 3V9L3.8 18Q2 21 5.5 21H18.5Q22 21 20.2 18L14 9V3M7 14Q10 13 12 14T17.5 14\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M7 14Q11 13 14 15L18 14L21 20H3Z\"/><circle cx=\"10\" cy=\"17.7\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M19.5 3Q16 8 19.5 8.8Q23 8 19.5 3\"/></svg>"
  },
  {
   "id": "book",
   "name": "密码簿",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4.5\" y=\"3\" width=\"16\" height=\"18\" rx=\"2.5\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M5 4H9V20H5Z\"/><path d=\"M2.5 7H6M2.5 12H6M2.5 17H6M14 12.5V16.5\"/><circle cx=\"14\" cy=\"10\" r=\"2.5\"/></svg>"
  },
  {
   "id": "phone",
   "name": "电话本",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4.5\" y=\"3\" width=\"16\" height=\"18\" rx=\"2.5\"/><path d=\"M2.5 7H6M2.5 12H6M2.5 17H6\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M9 6.5Q10 5 11 6L12.5 8.8Q13 9.6 11.8 10.6Q12.5 12.5 14.4 13.3L15.7 12.3L18 14.1Q19 15 17 16.8Q15.8 18 12.5 15.4Q7 10 9 6.5Z\"/></svg>"
  },
  {
   "id": "api",
   "name": "原油 API 度",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M12 2C10 5 4.5 10 4.5 14A7.5 7.5 0 0 0 19.5 14C19.5 10 14 5 12 2Z\"/><path d=\"M12 2C10 5 4.5 10 4.5 14A7.5 7.5 0 0 0 19.5 14C19.5 10 14 5 12 2Z\"/><path d=\"M8 14H16M12 11V17\"/><circle cx=\"19.7\" cy=\"4.2\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "fluid",
   "name": "动液面",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 4V20H12V4M2 3H14M4 12Q6 10 8 12T12 12M18.5 4V20M16 6.5L18.5 4L21 6.5M16 17.5L18.5 20L21 17.5\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M4 12H12V20H4Z\"/><path d=\"M7 16H9\"/></svg>"
  },
  {
   "id": "flow",
   "name": "流量换算",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 8H20.5L16.5 4M3 12Q5 10 7.5 12T12.5 12T17.5 12T21.5 12M21.5 16.5H3.5L7.5 20.5\"/></svg>"
  },
  {
   "id": "tank",
   "name": "罐容计算",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M3 8Q12-1.5 21 8V19Q21 21 19 21H5Q3 21 3 19Z\"/><path d=\"M3 8Q12-1.5 21 8V19Q21 21 19 21H5Q3 21 3 19Z\"/><path d=\"M3 8H21M3 14Q5 12 8 14T14 14M17 9V20M17 12H20M17 16H20\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M3.5 14H17V20H3.5Z\"/></svg>"
  },
  {
   "id": "meter",
   "name": "累计表读数",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M4 19A10 10 0 1 1 20 19Z\"/><path d=\"M4 19A10 10 0 1 1 20 19Z\"/><path d=\"M5 13H6M7 8L8 9M12 6V7M12 15L17 9M18 13H19\"/><circle cx=\"12\" cy=\"15\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "stock",
   "name": "药剂库存",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4.5\" y=\"2.5\" width=\"10\" height=\"4\" rx=\"1\" fill=\"currentColor\" fill-opacity=\".13\"/><path d=\"M6 6.5L3 10V19Q3 21 5 21H14Q16 21 16 19V10L13 6.5M3 11H16M6.5 15.5H12.5M9.5 13V18M20.5 7V21M19 8H21M19 14H21M19 20H21\"/></svg>"
  },
  {
   "id": "pipe",
   "name": "管内容积",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M3 5H11Q19 5 19 13V21H12V14Q12 12 10 12H3Z\"/><path d=\"M3 5H11Q19 5 19 13V21H12V14Q12 12 10 12H3Z\"/><path d=\"M3 3V14M6 5V12M10 21H21M12 18H19\"/></svg>"
  },
  {
   "id": "rota",
   "name": "轮班日历",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 10A9 9 0 0 1 19 6L21 9M21 4V9H16M21 14A9 9 0 0 1 5 18L3 15M3 20V15H8\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M14 8A4.5 4.5 0 1 0 16 14Q10 14 14 8Z\"/><path d=\"M14 8A4.5 4.5 0 1 0 16 14Q10 14 14 8Z\"/></svg>"
  },
  {
   "id": "diff",
   "name": "表格对比",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"4\" width=\"8\" height=\"16\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"8\" height=\"16\" rx=\"1.5\" fill=\"currentColor\" fill-opacity=\".13\"/><path d=\"M4.5 12H7.5M16.4 12H19.6M18 10.4V13.6\"/></svg>"
  },
  {
   "id": "group",
   "name": "分组汇总",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 4H20V7M9 20H20V17M9 4L16 12L9 20M3 5V19M3 8H6M3 16H6\"/></svg>"
  },
  {
   "id": "transpose",
   "name": "行列转置",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"12\" height=\"6\" rx=\"1\" fill=\"currentColor\" fill-opacity=\".13\"/><rect x=\"3\" y=\"9\" width=\"6\" height=\"12\" rx=\"1\"/><path d=\"M9 3V9M3 15H9M20 6V14Q20 18 16 18H13M16 15L13 18L16 21\"/></svg>"
  },
  {
   "id": "extract",
   "name": "文本提取",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 4H5Q3 4 3 6V18Q3 20 5 20H11M7 9H14M7 13H11M14 16H22L18.5 12.5M22 16L18.5 19.5\"/></svg>"
  },
  {
   "id": "report",
   "name": "日报模板",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2.5H14L20 8.5V19Q20 21.5 17.5 21.5H6.5Q4 21.5 4 19V5Q4 2.5 6 2.5Z\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M14 2.5V8.5H20\"/><path d=\"M14 2.5V8.5H20\"/><path d=\"M8 16V14M12 16V11M16 16V13\"/></svg>"
  },
  {
   "id": "memo",
   "name": "便签",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M3 6Q3 3 6 3H18Q21 3 21 6V14L14 21H6Q3 21 3 18Z\"/><path d=\"M3 6Q3 3 6 3H18Q21 3 21 6V14L14 21H6Q3 21 3 18Z\"/><path d=\"M14 21V16Q14 14 16 14H21M7 8H16M7 12H11\"/></svg>"
  },
  {
   "id": "links",
   "name": "常用网址",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 6L12 4A5.6 5.6 0 1 1 20 12L17 15M14 18L12 20A5.6 5.6 0 1 1 4 12L7 9M8 16L16 8\"/></svg>"
  },
  {
   "id": "todo",
   "name": "待办清单",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M6 8L7.5 9.5L10 6.5M13 8H17M6 15L7.5 16.5L10 13.5M13 15H17\"/></svg>"
  },
  {
   "id": "epoch",
   "name": "时间戳",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"8.5\"/><path d=\"M11 6V11L14 13M14 18H22M18 15V21\"/></svg>"
  },
  {
   "id": "keys",
   "name": "键盘检测",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2.5\" fill=\"currentColor\" fill-opacity=\".13\"/><path d=\"M8 15H16\"/><circle cx=\"5\" cy=\"9\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"5\" cy=\"12\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.5\" cy=\"9\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.5\" cy=\"12\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"9\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.5\" cy=\"9\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.5\" cy=\"12\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"19\" cy=\"9\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"19\" cy=\"12\" r=\"0.88\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "mouse",
   "name": "鼠标检测",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"7\"/><path d=\"M12 3V10M5.5 10H18.5\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M12 3A7 7 0 0 0 5 10H12Z\"/><circle cx=\"12\" cy=\"8\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "rename",
   "name": "批量重命名",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 5H5Q3 5 3 7V18Q3 20 5 20H17Q19 20 19 17V15M10 16L11 12L19 4L22 7L14 15ZM17 6L20 9\"/><circle cx=\"6.5\" cy=\"15\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "digest",
   "name": "文件校验",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M12 2L21 5V11Q21 18 12 22Q3 18 3 11V5Z\"/><path d=\"M12 2L21 5V11Q21 18 12 22Q3 18 3 11V5Z\"/><path d=\"M8 12L11 15L16.5 9\"/></svg>"
  },
  {
   "id": "stitch",
   "name": "图片拼接",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M12 3V7M12 10V14M12 17V21M3 16L7 11L9 14M15 13L17 10L21 15\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "pdf",
   "name": "图片转 PDF",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2.5H14L20 8.5V19Q20 21.5 17.5 21.5H6.5Q4 21.5 4 19V5Q4 2.5 6 2.5Z\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M14 2.5V8.5H20\"/><path d=\"M14 2.5V8.5H20\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M7 17L10 12L13 15L15 13L17 17Z\"/><path d=\"M7 17L10 12L13 15L15 13L17 17Z\"/><circle cx=\"8\" cy=\"8\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "redact",
   "name": "图片遮挡",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M9 3H15V9H9ZM3 9H9V15H3ZM15 9H21V15H15ZM9 15H15V21H9Z\"/></svg>"
  },
  {
   "id": "passgen",
   "name": "随机密码",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13 6A5.5 5.5 0 1 1 7.5 11.5L2.5 16.5V21H7V18H10L13.5 14.5M6 2V7M3.5 4.5H8.5\"/><circle cx=\"16.5\" cy=\"7.5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "dupes",
   "name": "重复文件",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"2.2\" fill=\"currentColor\" fill-opacity=\".13\"/><path d=\"M15 5V4Q15 2.5 13 2.5H5Q2.5 2.5 2.5 5V13Q2.5 15 5 15M11.5 14.5H17.5M11.5 17.5H17.5\"/></svg>"
  },
  {
   "id": "space",
   "name": "文件夹占用",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 6L9 3H5Q3 3 3 5V18Q3 20 5 20H10M12 6H19Q21 6 21 8V9\"/><circle cx=\"16.5\" cy=\"16\" r=\"5.5\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M16.5 10.5V16H22\"/><path d=\"M16.5 10.5V16H22\"/></svg>"
  },
  {
   "id": "calendar",
   "name": "日历",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"5\" width=\"19\" height=\"16\" rx=\"3\"/><path d=\"M7 3V7M17 3V7M3 10H21\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M3 10V6H21V10Z\"/><circle cx=\"7\" cy=\"13.4\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"7\" cy=\"17.3\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"13.4\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"17.3\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"13.4\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"17.3\" r=\"1.12\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "duration",
   "name": "工时计算",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M12 6V12L16 14\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M12 3A9 9 0 0 1 20 16L12 12Z\"/></svg>"
  },
  {
   "id": "statistics",
   "name": "数字统计",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3V19Q3 21 5 21H22M8 16V11M13 16V5M18 16V8\"/></svg>"
  },
  {
   "id": "percent",
   "name": "百分比",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"7\" cy=\"7\" r=\"3.3\"/><circle cx=\"17\" cy=\"17\" r=\"3.3\"/><path d=\"M5 19L19 5\"/></svg>"
  },
  {
   "id": "text",
   "name": "文本整理",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5H20M8 10H17M8 15H14M8 20H11M3 4V20M1 17L3 20L5 17\"/></svg>"
  },
  {
   "id": "squeeze",
   "name": "图片压缩",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M4 4L10 10M10 6V10H6M20 20L14 14M14 18V14H18\"/><circle cx=\"16.7\" cy=\"7.4\" r=\"1.55\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  },
  {
   "id": "picker",
   "name": "屏幕取色",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13 6L16 3A3.4 3.4 0 0 1 21 8L18 11M11 5L19 13M12 7L4 15V18L2.5 21.5L6 20H9L17 12M7 13H14\"/><path fill=\"currentColor\" fill-opacity=\".19\" stroke=\"none\" d=\"M7 13H14L7 20H4V16Z\"/></svg>"
  },
  {
   "id": "timer",
   "name": "秒表与倒计时",
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" color=\"#8150eb\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"14\" r=\"8\"/><path d=\"M9 2H15M12 2V6M18 8L20 6M12 14L15.5 10.5\"/><circle cx=\"12\" cy=\"14\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/></svg>"
  }
 ]
};
if(typeof module!=="undefined")module.exports=Xiaoshan;
