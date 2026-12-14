/* ==========================================================================
   IELTS PREP — data/questions.js
   Original educational content. No copyrighted exam material is reproduced.

   Question types:
     mcq          — multiple choice, `correct` is the index into `options`
     tfng         — True / False / Not Given, `correct` is 'true'|'false'|'not given'
     fill-blank   — one word/phrase per blank, `accepted` is a list of valid answers
     short-answer — like fill-blank but for longer answers
   ========================================================================== */
window.IELTS_DATA = {

  /* ==================================================================== *
   *  LISTENING
   * ==================================================================== */
  listening: [
    {
      id: 'L1',
      title: 'Campus Library Orientation',
      subtitle: 'A student receives a tour of the university library.',
      duration: 300,
      transcript:
        "Good morning, and welcome to the university library. My name is Sarah and I'll be giving you a quick tour of the facilities. " +
        "We are standing now in the main entrance hall. To your left is the information desk, where you can ask staff for help with finding books or using the online catalogue. " +
        "The catalogue computers are just behind the desk — you will need your student card to log in. " +
        "The main reading room is straight ahead. It is open from eight in the morning until ten at night on weekdays, and from nine until six on Saturdays. On Sundays we close at four. " +
        "Please note that the reading room is a silent zone, so if you need to make a phone call, please step outside into the corridor. " +
        "If you turn right from the entrance, you will find the borrowing desk. Standard loans are for three weeks, and you can renew up to two times online unless another student has reserved the item. " +
        "The fine for a late return is fifty pence per day per item. Postgraduate students can borrow up to fifteen books at a time; undergraduates can borrow up to eight. " +
        "The basement level houses our special collections, including rare books and old newspapers. Access to the basement requires a special permission slip from the head librarian — please see the information desk to arrange this. " +
        "Finally, on the second floor you will find the group study rooms. There are six rooms available, and you can book them online for up to two hours per session. Each room has a whiteboard and a projector.",
      questions: [
        {
          id: 'L1Q1', type: 'mcq',
          question: 'Where should students go to use the online catalogue?',
          options: ['Main reading room', 'Information desk area', 'Borrowing desk', 'Second floor'],
          correct: 1,
          explanation: 'The speaker says the catalogue computers are "just behind the desk" of the information desk.'
        },
        {
          id: 'L1Q2', type: 'fill-blank',
          question: 'What time does the reading room close on Sundays?',
          accepted: ['4', '4pm', '4 pm', 'four', 'four pm', '16:00'],
          explanation: 'The speaker says: "On Sundays we close at four."'
        },
        {
          id: 'L1Q3', type: 'fill-blank',
          question: 'The reading room is a ______ zone.',
          accepted: ['silent'],
          explanation: 'The speaker describes the reading room as "a silent zone".'
        },
        {
          id: 'L1Q4', type: 'mcq',
          question: 'How long is a standard loan period?',
          options: ['One week', 'Two weeks', 'Three weeks', 'Four weeks'],
          correct: 2,
          explanation: 'The speaker says "Standard loans are for three weeks".'
        },
        {
          id: 'L1Q5', type: 'fill-blank',
          question: 'How many times can you renew a book online?',
          accepted: ['2', 'two', 'twice'],
          explanation: 'The speaker says "you can renew up to two times online".'
        },
        {
          id: 'L1Q6', type: 'fill-blank',
          question: 'What is the daily fine for a late return? (in pence)',
          accepted: ['50', '50p', '50 pence', 'fifty', 'fifty pence'],
          explanation: 'The speaker says "the fine for a late return is fifty pence per day".'
        },
        {
          id: 'L1Q7', type: 'mcq',
          question: 'How many books can postgraduate students borrow?',
          options: ['8', '10', '12', '15'],
          correct: 3,
          explanation: 'The speaker says "Postgraduate students can borrow up to fifteen books".'
        },
        {
          id: 'L1Q8', type: 'fill-blank',
          question: 'Group study rooms can be booked for up to ______ hours per session.',
          accepted: ['2', 'two'],
          explanation: 'The speaker says "you can book them online for up to two hours per session".'
        }
      ]
    },

    {
      id: 'L2',
      title: 'Weekend Market Tour',
      subtitle: 'A guide describes a Saturday farmers\u2019 market.',
      duration: 300,
      transcript:
        "Welcome to the Saturday farmers' market at Riverside Park. We are open every Saturday from seven in the morning until one in the afternoon, rain or shine. " +
        "Today we have twenty-two stalls selling local produce, baked goods, and handmade crafts. " +
        "As you walk in, on your right is the cheese stall. They sell award-winning goat's cheese and a mature cheddar that is aged for eighteen months. " +
        "Next to it is the bakery, which opens at six thirty — an hour before the rest of the market — so you can grab a warm croissant for breakfast. " +
        "Further down, you will find our seasonal fruit and vegetable section. Everything here is grown within thirty miles of the park. The apples are especially popular in autumn — try the Cox's Orange Pippin, which is a local favourite. " +
        "If you are hungry, head to the food court at the far end. Today we have a wood-fired pizza van, a Vietnamese noodle stand, and a vegan burger stall. The pizza van usually sells out by noon, so we recommend visiting it early. " +
        "Finally, at the centre of the market is the music stage. From ten o'clock onwards, we have live performances from local musicians. Today the Celtic band Silverthorn will be playing from eleven until twelve thirty. Please remember to tip the performers if you enjoy their music.",
      questions: [
        {
          id: 'L2Q1', type: 'fill-blank',
          question: 'What time does the market open?',
          accepted: ['7', '7am', '7 am', 'seven', 'seven am'],
          explanation: 'The guide says the market is "open every Saturday from seven in the morning".'
        },
        {
          id: 'L2Q2', type: 'mcq',
          question: 'How many stalls are there today?',
          options: ['18', '20', '22', '25'],
          correct: 2,
          explanation: 'The guide says "Today we have twenty-two stalls".'
        },
        {
          id: 'L2Q3', type: 'fill-blank',
          question: 'How long is the cheddar aged? (in months)',
          accepted: ['18', '18 months', 'eighteen', 'eighteen months'],
          explanation: 'The guide says the cheddar "is aged for eighteen months".'
        },
        {
          id: 'L2Q4', type: 'fill-blank',
          question: 'The bakery opens at ______ .',
          accepted: ['6:30', '6.30', 'six thirty', 'six-thirty', '6:30am', '6:30 am'],
          explanation: 'The guide says the bakery "opens at six thirty".'
        },
        {
          id: 'L2Q5', type: 'mcq',
          question: 'Where is the food court located?',
          options: ['At the entrance', 'On the right', 'At the far end', 'Near the music stage'],
          correct: 2,
          explanation: 'The guide says "head to the food court at the far end".'
        },
        {
          id: 'L2Q6', type: 'mcq',
          question: 'Which food stall often sells out?',
          options: ['Noodle stand', 'Vegan burger', 'Pizza van', 'Cheese stall'],
          correct: 2,
          explanation: 'The guide says "The pizza van usually sells out by noon".'
        },
        {
          id: 'L2Q7', type: 'fill-blank',
          question: 'The band Silverthorn plays from 11:00 until ______ .',
          accepted: ['12:30', '12.30', 'twelve thirty', '12:30pm', '12:30 pm'],
          explanation: 'The guide says Silverthorn "will be playing from eleven until twelve thirty".'
        },
        {
          id: 'L2Q8', type: 'fill-blank',
          question: 'Live music starts at ______ o\u2019clock.',
          accepted: ['10', 'ten', '10am', '10 am'],
          explanation: 'The guide says "From ten o\u2019clock onwards, we have live performances".'
        }
      ]
    }
  ],

  /* ==================================================================== *
   *  READING
   * ==================================================================== */
  reading: [
    {
      id: 'R1',
      title: 'The History of Tea',
      duration: 1200,
      passage:
        "Tea is the second most consumed beverage in the world after water, with an estimated two billion cups drunk every day. " +
        "Yet the story of how this humble leaf became a global phenomenon spans nearly five thousand years and several continents.\n\n" +

        "According to Chinese legend, tea was discovered in 2737 BCE by the mythical Emperor Shen Nong. As the story goes, the emperor was resting beneath a tree while his servant boiled drinking water. " +
        "A few leaves from the tree fell into the pot, and the resulting infusion was so appealing that the emperor declared it a gift from heaven. " +
        "Historians generally regard this tale as legend rather than fact, but archaeological evidence does confirm that tea was being cultivated in China by the time of the Han Dynasty, roughly two thousand years ago.\n\n" +

        "The earliest written records of tea drinking in China appear in texts from the third century CE, where it is described as a medicinal beverage used to treat a variety of ailments. " +
        "By the Tang Dynasty (618\u2013907 CE), tea had evolved from medicine into a daily habit. It was during this period that the scholar Lu Yu wrote the \u2018Classic of Tea\u2019 (Cha Jing), a comprehensive treatise covering the cultivation, preparation, and cultural significance of tea. " +
        "Lu Yu\u2019s work is regarded as the first book ever written on the subject and remains influential in tea culture to this day.\n\n" +

        "From China, tea spread to Japan, where Buddhist monks who had studied in China brought back tea seeds in the early ninth century. " +
        "By the twelfth century, the Japanese tea ceremony had begun to take shape, emphasising harmony, respect, and spiritual contemplation. " +
        "Meanwhile, overland trade routes carried tea westward through Central Asia and eventually into the Middle East.\n\n" +

        "Tea arrived in Europe in the early seventeenth century, brought by Dutch and Portuguese traders. Initially it was an expensive luxury, available only to the wealthiest members of society. " +
        "By the eighteenth century, however, falling prices and increased trade made tea a common household item in Britain. " +
        "The British appetite for tea had far-reaching consequences: to satisfy demand and end a costly trade imbalance with China, the East India Company began cultivating tea in India in the 1830s, fundamentally reshaping the economic and agricultural landscape of South Asia.\n\n" +

        "Today, tea is produced in more than sixty countries, with China, India, and Kenya among the largest producers. " +
        "From the tea houses of Morocco to the samovars of Russia, the beverage has woven itself into the cultural fabric of nearly every continent \u2014 a journey from a legendary emperor\u2019s garden to a truly global ritual.",

      questions: [
        {
          id: 'R1Q1', type: 'mcq',
          question: 'What is the main purpose of the first paragraph?',
          options: [
            'To explain how tea is produced',
            'To introduce tea as a global beverage',
            'To describe the health benefits of tea',
            'To criticise tea consumption'
          ],
          correct: 1,
          explanation: 'The first paragraph gives a global statistic ("two billion cups") and introduces the scope of the article (5000 years, several continents).'
        },
        {
          id: 'R1Q2', type: 'mcq',
          question: 'According to the legend, how was tea discovered?',
          options: [
            'By a farmer planting tea seeds',
            'By a Chinese monk meditating',
            'By leaves falling into boiling water',
            'By an emperor trading with India'
          ],
          correct: 2,
          explanation: 'The legend states that leaves from a tree fell into the emperor\u2019s servant\u2019s pot of boiling water.'
        },
        {
          id: 'R1Q3', type: 'mcq',
          question: 'Why did the East India Company begin growing tea in India?',
          options: [
            'Because Chinese tea was banned in Britain',
            'To satisfy British demand and fix a trade imbalance',
            'Because Indian soil was better suited to tea',
            'To expand the British Empire'
          ],
          correct: 1,
          explanation: 'The passage says the company acted "to satisfy demand and end a costly trade imbalance with China".'
        },
        {
          id: 'R1Q4', type: 'tfng',
          question: 'Historians believe the story of Shen Nong discovering tea is factually accurate.',
          correct: 'false',
          explanation: 'The passage says "Historians generally regard this tale as legend rather than fact".'
        },
        {
          id: 'R1Q5', type: 'tfng',
          question: 'Lu Yu\u2019s \u2018Classic of Tea\u2019 was the first book written about tea.',
          correct: 'true',
          explanation: 'The passage states his work "is regarded as the first book ever written on the subject".'
        },
        {
          id: 'R1Q6', type: 'tfng',
          question: 'Japanese monks brought tea seeds back from China.',
          correct: 'true',
          explanation: 'The passage states monks "who had studied in China brought back tea seeds in the early ninth century".'
        },
        {
          id: 'R1Q7', type: 'fill-blank',
          question: 'The Tang Dynasty lasted from 618 to ______ CE.',
          accepted: ['907'],
          explanation: 'The passage gives the Tang Dynasty as "(618\u2013907 CE)".'
        },
        {
          id: 'R1Q8', type: 'fill-blank',
          question: 'Tea arrived in Europe in the early ______ century.',
          accepted: ['17th', 'seventeenth', '17'],
          explanation: 'The passage says "Tea arrived in Europe in the early seventeenth century".'
        },
        {
          id: 'R1Q9', type: 'fill-blank',
          question: 'Today, tea is produced in more than ______ countries.',
          accepted: ['60', 'sixty'],
          explanation: 'The passage says tea is produced "in more than sixty countries".'
        }
      ]
    },

    {
      id: 'R2',
      title: 'Urban Green Spaces',
      duration: 1200,
      passage:
        "More than half of the world\u2019s population now lives in cities, a proportion that the United Nations projects will rise to sixty-eight percent by 2050. " +
        "As urban areas expand, the role of green spaces \u2014 parks, gardens, street trees, and green roofs \u2014 has attracted growing attention from urban planners, public health researchers, and economists alike.\n\n" +

        "One of the most consistently documented benefits of urban greenery is its effect on air quality. " +
        "Trees and other plants trap particulate matter on their leaves, removing pollutants such as nitrogen dioxide and fine dust from the air. " +
        "A single mature tree, for example, can absorb up to twenty-two kilograms of carbon dioxide per year. " +
        "Green roofs and living walls can cool the surrounding air through a process known as evapotranspiration, reducing the urban heat island effect by several degrees during summer.\n\n" +

        "Mental health is another area of intense study. " +
        "A landmark 2019 study in Denmark, following over nine hundred thousand residents of Copenhagen, found that people living within three hundred metres of a green space were less likely to experience stress-related illness. " +
        "Access to greenery has also been linked to improved concentration in schoolchildren and faster recovery times for hospital patients.\n\n" +

        "Despite these benefits, the distribution of green space is often unequal. " +
        "In many cities, wealthy neighbourhoods enjoy significantly more parkland per capita than poorer ones. " +
        "Researchers refer to this as the \u2018equity gap in urban greening\u2019 \u2014 a pattern driven by historical planning decisions, land prices, and property investment. " +
        "Some cities, such as Singapore and Medell\u00edn in Colombia, have attempted to address this directly through policies that require green infrastructure in new developments, no matter the income level of the neighbourhood.\n\n" +

        "Critics point out that green space is not a universal solution to urban problems. " +
        "A poorly designed park, for example, may fail to attract visitors, or worse, may be perceived as unsafe. " +
        "Maintenance costs can also be significant, and in cities facing budget constraints, parks are often the first services to be cut. " +
        "Moreover, the argument that green space \u2018pays for itself\u2019 through improved health is difficult to quantify in monetary terms, making it a harder sell to politicians looking for quick returns.\n\n" +

        "Even so, most researchers agree that urban green space represents one of the most cost-effective interventions available to city governments. " +
        "From climate resilience to community cohesion, the evidence is mounting that greener cities are healthier, more liveable, and more sustainable \u2014 qualities that will matter increasingly as global urbanisation continues.",

      questions: [
        {
          id: 'R2Q1', type: 'mcq',
          question: 'What does the passage mainly discuss?',
          options: [
            'The economic cost of urban green spaces',
            'The benefits and challenges of urban green spaces',
            'The history of city parks in Europe',
            'How to build a green roof'
          ],
          correct: 1,
          explanation: 'The passage covers benefits (paragraphs 2\u20133), equity issues (paragraph 4) and criticisms (paragraph 5).'
        },
        {
          id: 'R2Q2', type: 'mcq',
          question: 'What is \u2018evapotranspiration\u2019?',
          options: [
            'A type of tree disease',
            'A process that cools the air through plants',
            'A method of pollution measurement',
            'A style of urban architecture'
          ],
          correct: 1,
          explanation: 'The passage says green roofs "can cool the surrounding air through a process known as evapotranspiration".'
        },
        {
          id: 'R2Q3', type: 'mcq',
          question: 'What does the Danish study suggest about green spaces?',
          options: [
            'They reduce stress-related illness',
            'They increase property values',
            'They lower air pollution in Copenhagen',
            'They improve school performance for girls'
          ],
          correct: 0,
          explanation: 'The study found residents near green spaces "were less likely to experience stress-related illness".'
        },
        {
          id: 'R2Q4', type: 'tfng',
          question: 'In most cities, poorer neighbourhoods have more green space per person than wealthy ones.',
          correct: 'false',
          explanation: 'The passage says the opposite: "wealthy neighbourhoods enjoy significantly more parkland per capita than poorer ones".'
        },
        {
          id: 'R2Q5', type: 'tfng',
          question: 'Medell\u00edn has introduced policies requiring green infrastructure regardless of income.',
          correct: 'true',
          explanation: 'The passage cites "policies that require green infrastructure in new developments, no matter the income level".'
        },
        {
          id: 'R2Q6', type: 'tfng',
          question: 'Critics argue that the financial benefits of green spaces are easy to quantify.',
          correct: 'false',
          explanation: 'The passage says the monetary argument "is difficult to quantify in monetary terms".'
        },
        {
          id: 'R2Q7', type: 'mcq',
          question: 'Which paragraph mentions a specific tree\u2019s carbon absorption?',
          options: ['Paragraph 2', 'Paragraph 3', 'Paragraph 4', 'Paragraph 5'],
          correct: 0,
          explanation: 'Paragraph 2 states a mature tree "can absorb up to twenty-two kilograms of carbon dioxide per year".'
        },
        {
          id: 'R2Q8', type: 'mcq',
          question: 'Which paragraph discusses inequality in green space distribution?',
          options: ['Paragraph 2', 'Paragraph 3', 'Paragraph 4', 'Paragraph 5'],
          correct: 2,
          explanation: 'Paragraph 4 discusses the "equity gap in urban greening".'
        },
        {
          id: 'R2Q9', type: 'mcq',
          question: 'Which paragraph presents counter-arguments?',
          options: ['Paragraph 2', 'Paragraph 3', 'Paragraph 4', 'Paragraph 5'],
          correct: 3,
          explanation: 'Paragraph 5 begins "Critics point out that green space is not a universal solution".'
        }
      ]
    }
  ],

  /* ==================================================================== *
   *  WRITING
   * ==================================================================== */
  writing: {
    task1: [
      {
        id: 'W1T1',
        title: 'International Students by Faculty',
        duration: 1200,
        prompt:
          "The table below shows the number of international students enrolled at a UK university in four different faculties, in 2015 and 2022.\n\n" +
          "Faculty              | 2015 | 2022\n" +
          "---------------------|------|------\n" +
          "Business             | 1,200 | 2,400\n" +
          "Engineering          | 800   | 1,500\n" +
          "Arts & Humanities    | 950   | 1,100\n" +
          "Medicine             | 400   | 750\n\n" +
          "Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        sample:
          "The table illustrates the number of international students enrolled in four faculties at a UK university in 2015 and 2022.\n\n" +
          "Overall, international enrolment increased in every faculty over the seven-year period. Business remained the most popular faculty throughout, while Medicine recorded the smallest numbers but the fastest relative growth.\n\n" +
          "In 2015, Business had 1,200 international students. By 2022 this figure had doubled to 2,400, the largest absolute increase of any faculty. Engineering also saw substantial growth, rising from 800 to 1,500 \u2014 an increase of almost 90%. Arts and Humanities recorded a more modest rise, from 950 to 1,100 students (an increase of around 16%). Medicine, despite having the lowest starting figure, grew from 400 to 750 \u2014 a rise of nearly 88%, the second-fastest growth rate.\n\n" +
          "In summary, although Business maintained its position as the leading faculty for international students, the most dramatic proportional gains occurred in Engineering and Medicine.",
        checklist: [
          'Write a clear overview paragraph (do not include specific numbers here).',
          'Group related data logically (e.g. by growth rate or by size).',
          'Use a range of comparison language ("doubled", "modest", "dramatic").',
          'Use accurate numbers and avoid misrepresenting the data.',
          'Stay within the time limit: 20 minutes.'
        ]
      },
      {
        id: 'W1T2',
        title: 'Renewable Electricity Generation',
        duration: 1200,
        prompt:
          "The table below shows the proportion of electricity generated from renewable sources in three countries, in 2010 and 2020.\n\n" +
          "Country  | 2010 | 2020\n" +
          "---------|------|------\n" +
          "Denmark  | 22%  | 55%\n" +
          "Germany  | 17%  | 46%\n" +
          "UK       | 8%   | 43%\n\n" +
          "Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        sample:
          "The table compares the proportion of electricity generated from renewable sources in Denmark, Germany, and the United Kingdom in 2010 and 2020.\n\n" +
          "The most striking feature is that all three countries increased their share of renewable electricity dramatically over the decade. Denmark maintained the highest proportion throughout, while the United Kingdom recorded the largest relative increase.\n\n" +
          "In 2010, Denmark already generated 22% of its electricity from renewable sources \u2014 more than double the UK\u2019s 8% and 5 percentage points higher than Germany\u2019s 17%. By 2020, all three had risen sharply. Denmark\u2019s share more than doubled to 55%. Germany\u2019s grew to 46% (a rise of 29 percentage points), and the UK\u2019s reached 43%, having nearly quintupled from its 2010 starting point.\n\n" +
          "Interestingly, the gap between Germany and the UK narrowed substantially over the period: from 9 percentage points in 2010 to just 3 in 2020, suggesting that the UK was catching up quickly.",
        checklist: [
          'State the overall trend in the overview.',
          'Compare across countries as well as over time.',
          'Avoid listing every number \u2014 pick the most striking.',
          'Use precise vocabulary for percentages and changes.',
          'Keep the report at least 150 words and under 20 minutes.'
        ]
      }
    ],
    task2: [
      {
        id: 'W2T1',
        title: 'Early Formal Education',
        duration: 2400,
        prompt:
          "Some people believe that children should begin formal education as early as possible, while others argue that young children should spend their early years playing and exploring. Discuss both views and give your own opinion.\n\nWrite at least 250 words.",
        sample:
          "There is considerable debate about the optimal age at which formal schooling should begin. While some parents and educators advocate for structured learning from as early as three or four, others maintain that the early years should be devoted to free play and exploration. This essay will examine both perspectives before arguing that a balanced approach, combining guided learning with unstructured play, is most beneficial.\n\n" +
          "Supporters of early formal education point to the concept of \u2018critical periods\u2019 in cognitive development. Neuroscience suggests that the brain is particularly receptive to language acquisition and pattern recognition during the first five years of life. In some countries, such as the United Kingdom, children begin formal schooling at four, and advocates argue that this gives them a head start, especially in literacy. Moreover, structured early education can help close developmental gaps that arise from disadvantaged home environments, providing all children with a more equal starting point.\n\n" +
          "On the other hand, opponents argue that premature formalisation can be counterproductive. A large body of research, particularly from Scandinavian countries where formal schooling typically starts at six or seven, indicates that delayed formal education is not associated with lower academic outcomes later in life. Play-based learning, they argue, develops essential skills such as problem-solving, creativity, and social cooperation \u2014 capabilities that formal academic instruction often neglects. Too much pressure too early may, according to this view, harm children\u2019s motivation and wellbeing.\n\n" +
          "In my opinion, the most effective approach is neither extreme. Very young children benefit from a rich environment that includes guided learning \u2014 reading, singing, simple counting games \u2014 alongside ample opportunities for unstructured play. This balanced model is well-established in several high-performing education systems and appears to offer the advantages of both approaches without their drawbacks.\n\n" +
          "In conclusion, while structured education has clear benefits, these do not depend on an early start. A hybrid approach that respects the developmental needs of young children is likely to produce the best long-term results.",
        checklist: [
          'Address BOTH views with equal depth.',
          'State your own opinion clearly in the introduction and conclusion.',
          'Develop each view with an example or piece of evidence.',
          'Use appropriate discourse markers ("on the other hand", "moreover").',
          'Aim for 270\u2013300 words within 40 minutes.'
        ]
      },
      {
        id: 'W2T2',
        title: 'Economic Inequality',
        duration: 2400,
        prompt:
          "In many countries, the gap between the richest and poorest members of society is widening. Some argue this is an inevitable result of economic growth, while others believe governments should take active steps to reduce inequality. Discuss both views and give your own opinion.\n\nWrite at least 250 words.",
        sample:
          "The growing divide between the wealthiest and poorest citizens has become one of the most pressing issues of our time. Some argue that inequality is an unavoidable by-product of economic growth, while others insist that governments have a duty to intervene. This essay will discuss both positions before explaining why I believe active state intervention is necessary.\n\n" +
          "Those who see inequality as inevitable point to the mechanics of market economies. Growth, they argue, rewards innovation and risk-taking, and the rewards naturally concentrate at the top. Attempts to redistribute wealth, on this view, can stifle the very incentives that drive economic progress. They also note that absolute poverty has declined dramatically over recent decades, suggesting that a rising tide does lift all boats \u2014 even if the largest boats rise fastest.\n\n" +
          "Critics of this position argue that extreme inequality is not merely unfair but actively harmful. High levels of inequality are associated with poorer health outcomes, higher crime rates, and reduced social mobility, as studies such as those by Wilkinson and Pickett have shown. When the poorest in society cannot afford education, healthcare, or housing, the economy itself suffers over the long term. Furthermore, inequality that results from tax avoidance, inheritance, and financial speculation is not the product of genuine merit \u2014 it is the product of policy choices that governments can and should change.\n\n" +
          "In my opinion, some inequality is both inevitable and desirable in a market economy, but the extreme levels seen in many countries today are neither. Governments should use progressive taxation, investment in public education, and support for low-income workers to reduce the gap \u2014 not merely for moral reasons, but for long-term economic stability.\n\n" +
          "In conclusion, while complete equality is neither achievable nor desirable, societies that allow inequality to widen unchecked risk long-term damage. A measured programme of government intervention is the most responsible path.",
        checklist: [
          'Present both views fairly, with evidence.',
          'Make your own position unmistakable.',
          'Use a range of grammar (conditionals, modals, passive).',
          'Avoid informal language ("a lot", "stuff").',
          'Aim for 270\u2013300 words within 40 minutes.'
        ]
      }
    ]
  },

  /* ==================================================================== *
   *  SPEAKING
   * ==================================================================== */
  speaking: {
    part1: [
      { q: 'Where are you from?', sample: 'I\u2019m from a small town in the north of the country. It\u2019s not very big, but it\u2019s known for its old castle and its weekly market.' },
      { q: 'What do you do \u2014 do you work or study?', sample: 'I\u2019m currently a final-year student of computer science at university. I also work part-time as a junior developer.' },
      { q: 'Do you enjoy your work or studies? Why?', sample: 'Yes, very much. I enjoy problem-solving, and there is a real sense of achievement when something finally works after hours of debugging.' },
      { q: 'Do you live in a house or an apartment?', sample: 'I live in a small apartment on the fourth floor. It\u2019s not large, but it has a lovely view over the park.' },
      { q: 'What do you like about your home?', sample: 'The best thing is the balcony. I love sitting there in the morning with a cup of coffee and a book.' },
      { q: 'Do you prefer spending time indoors or outdoors?', sample: 'That depends on the season. In summer I\u2019m definitely an outdoor person, but I have to admit I spend a lot of time indoors in winter.' },
      { q: 'What do you do in your free time?', sample: 'I read a lot, mostly non-fiction, and I play the guitar in a small band. We meet once a week to practise.' },
      { q: 'Do you like reading? Why or why not?', sample: 'I do. Reading helps me slow down and think. It also gives me new vocabulary and perspectives I would never encounter otherwise.' },
      { q: 'How often do you use the internet?', sample: 'Constantly, to be honest. Probably several hours a day, both for work and for entertainment. I try to disconnect in the evenings.' },
      { q: 'Do you enjoy cooking? Why or why not?', sample: 'I do enjoy cooking, though I\u2019m not very good at it. I find it relaxing \u2014 it\u2019s a nice break from screens.' },
      { q: 'What kind of music do you like?', sample: 'I have fairly eclectic taste \u2014 jazz, classical, and a lot of indie rock. It depends on my mood.' },
      { q: 'Do you prefer to spend time with family or friends?', sample: 'Both, but differently. I have long, quiet evenings with my family and more energetic weekends with friends.' },
      { q: 'What is your hometown like?', sample: 'It\u2019s quite quiet. Everyone knows everyone, which is charming in some ways and frustrating in others.' },
      { q: 'Do you prefer to take public transport or drive?', sample: 'Public transport, definitely. It\u2019s cheaper, better for the environment, and I can read on the way.' },
      { q: 'Do you like to travel? Why?', sample: 'Very much. Travelling changes your perspective \u2014 you realise how differently people live, and that\u2019s always valuable.' }
    ],

    part2: [
      {
        topic: 'Describe a book that you have read recently that you enjoyed.',
        points: ['what the book was about', 'why you chose to read it', 'what you liked most about it'],
        ending: 'and explain whether you would recommend it to others.',
        sample: 'I\u2019d like to talk about a book called "Sapiens" by Yuval Noah Harari. It\u2019s a history of humankind, from the earliest humans to the present day. I chose it because a friend recommended it and I had heard a lot of praise. What I liked most was the way Harari questions things we take for granted \u2014 money, religion, nations. I would definitely recommend it, though it\u2019s quite dense.'
      },
      {
        topic: 'Describe a place you would like to visit in the future.',
        points: ['where the place is', 'how you know about it', 'who you would go with'],
        ending: 'and explain why you would like to visit it.',
        sample: 'I\u2019ve always wanted to visit Kyoto in Japan. I first learned about it from a documentary about its temples and gardens. I\u2019d like to go with my sister, who is as fascinated by Japanese culture as I am. I want to visit it because it seems to combine ancient tradition with modern life in a way that is very rare.'
      },
      {
        topic: 'Describe a person who has influenced you.',
        points: ['who this person is', 'how you know them', 'what qualities they have'],
        ending: 'and explain how they have influenced you.',
        sample: 'The person who has influenced me most is my grandmother. She grew up in a very difficult period but never complained. She has a remarkable calmness and patience. Her example has taught me to be more patient with myself and with other people.'
      },
      {
        topic: 'Describe a skill you learned that you find useful.',
        points: ['what the skill is', 'when and where you learned it', 'how you learned it'],
        ending: 'and explain why it is useful.',
        sample: 'A skill I learned is touch typing. I learned it in secondary school during a computer class. It took months of practice. It\u2019s useful because it saves me enormous amounts of time when writing essays or code \u2014 I no longer have to look at the keyboard.'
      },
      {
        topic: 'Describe a meal you have had that you particularly enjoyed.',
        points: ['where you had it', 'who was with you', 'what you ate'],
        ending: 'and explain why you enjoyed it.',
        sample: 'I had an unforgettable meal on a rooftop restaurant in Istanbul. I was with my parents and my brother. We ate grilled fish, fresh bread, and a salad with pomegranate. I enjoyed it mostly because of the atmosphere \u2014 the sunset over the city and the call to prayer in the distance.'
      },
      {
        topic: 'Describe a piece of technology you use every day.',
        points: ['what the piece of technology is', 'how you got it', 'what you use it for'],
        ending: 'and explain why it is important to you.',
        sample: 'The piece of technology I use most is my smartphone. I bought it three years ago, and I use it for almost everything \u2014 messaging, navigation, banking, reading. It\u2019s important because it\u2019s essentially my main tool for staying organised and connected.'
      }
    ],

    part3: [
      { q: 'Why do you think people read less than they used to?', sample: 'I think attention spans have shortened because of social media. Also, people are simply bombarded with information all day, so sitting with a book can feel like too much.' },
      { q: 'Should governments invest more in public libraries? Why or why not?', sample: 'Yes, absolutely. Libraries are one of the last places where people can access information without being sold something. They are especially important for children and for people who can\u2019t afford books.' },
      { q: 'How has technology changed the way people learn?', sample: 'It has made information accessible anywhere, anytime, which is a huge advance. But it has also shortened attention spans and made deep, sustained study harder for many people.' },
      { q: 'Do you think online education will replace traditional classrooms?', sample: 'I don\u2019t think it will replace them, but it will supplement them. Online learning is great for flexibility, but it lacks the social dimension that makes real classrooms irreplaceable.' },
      { q: 'What are the advantages and disadvantages of living in a big city?', sample: 'Advantages are job opportunities, culture, and public services. Disadvantages are cost of living, pollution, and the sense of anonymity that can make people feel isolated.' },
      { q: 'How can cities be made more sustainable?', sample: 'Invest in public transport, expand green spaces, incentivise renewable energy, and design neighbourhoods that don\u2019t require a car. It\u2019s mostly a matter of political will.' },
      { q: 'Do you think children should be encouraged to play outside more?', sample: 'Definitely. Outdoor play develops physical health, social skills, and independence. The trend toward indoor, screen-based play is concerning.' },
      { q: 'What role should schools play in teaching life skills?', sample: 'Schools should teach financial literacy, cooking, basic first aid, and communication. These are as essential as academic subjects, yet they are often neglected.' }
    ]
  },

  /* ==================================================================== *
   *  MOCK TESTS
   * ==================================================================== */
  mock: [
    {
      id: 'M1',
      title: 'Mock Test 1 — Listening + Reading',
      description: 'One listening exercise and one reading passage, combined under a single 30-minute timer.',
      duration: 1800,
      sections: [
        { type: 'listening', refId: 'L1' },
        { type: 'reading',   refId: 'R1' }
      ]
    }
  ],

  /* ==================================================================== *
   *  RESOURCES
   * ==================================================================== */
  resources: {
    tips: [
      {
        title: 'Time management in the Reading test',
        body: 'You have 60 minutes for 40 questions, which is 1.5 minutes per question on average. Do not spend more than 2\u20133 minutes on any single question. If a question takes longer, mark it and come back. Answer all questions \u2014 there is no penalty for wrong answers.'
      },
      {
        title: 'Paraphrase before you answer',
        body: 'IELTS questions rarely use the exact wording of the passage. Look for synonyms, opposites, and reworded ideas. When you find them, you know you have located the relevant part of the text.'
      },
      {
        title: 'Listening: read the questions first',
        body: 'You are given time before each section to read the questions. Use it to underline keywords and predict the type of answer \u2014 a number, a name, a place, a date.'
      },
      {
        title: 'Writing Task 2: plan before you write',
        body: 'Spend 3\u20135 minutes planning. Write the position you will take, your two main arguments, and an example for each. A planned essay is almost always better than one written \u2018off the cuff\u2019.'
      },
      {
        title: 'Speaking: it is a communication test, not a knowledge test',
        body: 'You are not judged on whether your opinions are correct. You are judged on whether you can communicate fluently, coherently, and accurately. If you don\u2019t know something, say so \u2014 and keep talking.'
      },
      {
        title: 'Manage the 90 seconds in Speaking Part 2',
        body: 'Spend the first minute using the cue card to make notes \u2014 key words only. Use the second minute to speak. A structured answer (point, detail, example) is better than a long, unstructured one.'
      }
    ],

    vocabulary: [
      {
        topic: 'Environment',
        words: [
          'sustainable (adj.) \u2014 able to continue without damaging the environment',
          'emissions (n.) \u2014 gases released into the air, especially CO\u2082',
          'biodiversity (n.) \u2014 the variety of plant and animal life in an area',
          'deforestation (n.) \u2014 the removal of forests on a large scale',
          'renewable (adj.) \u2014 naturally replenished (solar, wind, water)',
          'contaminate (v.) \u2014 to make something impure or unsafe'
        ]
      },
      {
        topic: 'Technology',
        words: [
          'automate (v.) \u2014 to make a process operate by machine',
          'innovate (v.) \u2014 to introduce new methods or ideas',
          'disruptive (adj.) \u2014 radically changing an existing industry',
          'obsolete (adj.) \u2014 no longer used because something newer exists',
          'connectivity (n.) \u2014 the state of being connected, especially digitally',
          'algorithm (n.) \u2014 a set of rules followed by a computer'
        ]
      },
      {
        topic: 'Health',
        words: [
          'sedentary (adj.) \u2014 involving a lot of sitting and little exercise',
          'chronic (adj.) \u2014 lasting for a long time (chronic illness)',
          'nutritious (adj.) \u2014 containing substances the body needs',
          'sedentary lifestyle \u2014 a way of living with little physical activity',
          'wellbeing (n.) \u2014 the state of being comfortable, healthy, and happy',
          'preventive (adj.) \u2014 intended to stop something before it happens'
        ]
      },
      {
        topic: 'Education',
        words: [
          'curriculum (n.) \u2014 the subjects taught in a school',
          'literacy (n.) \u2014 the ability to read and write',
          'vocational (adj.) \u2014 relating to practical skills for a job',
          'critical thinking \u2014 the ability to reason clearly and evaluate ideas',
          'rote learning \u2014 memorisation without understanding',
          'compulsory (adj.) \u2014 required by rules (compulsory education)'
        ]
      },
      {
        topic: 'Crime & Society',
        words: [
          'deterrent (n.) \u2014 something that discourages criminal behaviour',
          'rehabilitate (v.) \u2014 to help a criminal return to normal life',
          'penalty (n.) \u2014 a punishment imposed for breaking a law',
          'surveillance (n.) \u2014 close observation, often by cameras',
          'offender (n.) \u2014 a person who commits a crime',
          'corruption (n.) \u2014 dishonest behaviour by those in power'
        ]
      }
    ],

    grammar: [
      {
        topic: 'Conditionals',
        body: 'Zero (facts): If you heat water to 100\u00b0C, it boils.\nFirst (real future): If I study harder, I will pass.\nSecond (hypothetical present): If I had more time, I would travel more.\nThird (hypothetical past): If I had studied, I would have passed.\nMixed: If I had studied medicine, I would be a doctor now.'
      },
      {
        topic: 'Passive voice',
        body: 'Useful for Academic writing because it sounds impersonal: "The results were analysed" (not "We analysed the results"). Also used to focus on the action, not the doer: "The bridge was built in 1890."'
      },
      {
        topic: 'Relative clauses',
        body: 'Defining (essential information, no commas): "The book that I read was excellent."\nNon-defining (extra information, commas required): "The book, which I read last year, was excellent."\nUsing "whose": "The author, whose work I admire, is British."'
      },
      {
        topic: 'Articles',
        body: 'a / an \u2014 first mention, or one of many.\nthe \u2014 specific, unique, or previously mentioned.\nNo article \u2014 plural or uncountable nouns used generally ("Water is essential", "Students need sleep").'
      },
      {
        topic: 'Modals of speculation',
        body: '"The bridge may have been built in 1890." (possibility)\n"The bridge must have been built before 1900." (strong deduction)\n"The bridge cannot have been built in 1850." (impossible)\nUseful for Task 1 when data is unclear.'
      }
    ],

    studyPlans: [
      {
        title: '4-week study plan',
        schedule: [
          { week: 'Week 1', focus: 'Diagnostic + Listening + Reading', tasks: ['Take one full mock test', 'Daily: 1 listening + 1 reading set', 'Review every mistake with explanations'] },
          { week: 'Week 2', focus: 'Writing + Speaking', tasks: ['Write one Task 1 and one Task 2 essay', 'Record one Speaking Part 2 answer daily', 'Learn 20 topic vocabulary items'] },
          { week: 'Week 3', focus: 'Integrated practice', tasks: ['Daily timed sections', 'Focus on your weakest skill', 'Rewrite two old essays'] },
          { week: 'Week 4', focus: 'Full mocks + review', tasks: ['Two full mocks under exam conditions', 'Review every error', 'Consolidate vocabulary and grammar'] }
        ]
      },
      {
        title: 'Daily 60-minute routine',
        schedule: [
          { week: '0\u201315 min', focus: 'Vocabulary', tasks: ['Review 10 words from your list'] },
          { week: '15\u201335 min', focus: 'Listening or Reading', tasks: ['Do one timed section'] },
          { week: '35\u201350 min', focus: 'Writing or Speaking', tasks: ['Write one paragraph or record one answer'] },
          { week: '50\u201360 min', focus: 'Review', tasks: ['Check every answer you got wrong; note the reason'] }
        ]
      }
    ],

    commonMistakes: [
      { title: 'Writing: overusing "I think"', fix: 'In Task 2, use variety: "In my view", "I would argue that", "It seems to me that". In Task 1, avoid "I think" entirely \u2014 you are describing, not opining.' },
      { title: 'Speaking: memorising full answers', fix: 'Examiners can detect memorised answers instantly, and they will mark you down for unnatural speech. Memorise phrases and structures, not scripts.' },
      { title: 'Reading: spending too long on one question', fix: 'If you cannot find the answer in 2 minutes, mark it and move on. Come back later. The next question may be easier and faster.' },
      { title: 'Listening: waiting for a keyword', fix: 'Listen for the meaning. Speakers frequently paraphrase; if you wait for the exact word, you may miss the answer entirely.' },
      { title: 'Writing: ignoring the overview', fix: 'Task 1 requires a clear overview paragraph without specific numbers. Missing it caps your score for Task Achievement.' }
    ],

    practice: [
      { label: 'IELTS official site', url: 'https://www.ielts.org', note: 'Official free sample papers (read the copyright carefully).' },
      { label: 'British Council', url: 'https://www.britishcouncil.org', note: 'Free practice tests and videos.' },
      { label: 'IDP IELTS', url: 'https://www.ieltsessentials.com', note: 'Free practice materials and webinars.' },
      { label: 'Note', url: null, note: 'Always prefer original practice you write yourself, or freely licensed materials. Reproducing paid or copyrighted exam papers is a violation of copyright and will not help your long-term progress.' }
    ]
  }
};