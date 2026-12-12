// Each row contains pointed Hebrew, a pronunciation guide, an English gloss, and optionally an example pair and a common spelling.
const decks=[
['Everyday essentials','message-circle',`שָׁלוֹם|shalom|Hello, goodbye, peace|שָׁלוֹם, מַה שְּׁלוֹמְךָ?|Hello, how are you?
תּוֹדָה|toda|Thank you|תּוֹדָה רַבָּה!|Thank you very much!
בְּבַקָּשָׁה|bevakasha|Please, you’re welcome|מַיִם, בְּבַקָּשָׁה.|Water, please.
סְלִיחָה|slikha|Excuse me, sorry|סְלִיחָה, מַה הַשָּׁעָה?|Excuse me, what time is it?
כֵּן|ken|Yes|כֵּן, בְּבַקָּשָׁה.|Yes, please.
לֹא|lo|No, not|לֹא, תּוֹדָה.|No, thanks.
בֹּקֶר טוֹב|boker tov|Good morning|בֹּקֶר טוֹב, דָּנָה!|Good morning, Dana!|בוקר טוב
עֶרֶב טוֹב|erev tov|Good evening|עֶרֶב טוֹב לְכֻלָּם.|Good evening, everyone.
לַיְלָה טוֹב|layla tov|Good night|לַיְלָה טוֹב, אִמָּא.|Good night, Mom.|לילה טוב
לְהִתְרָאוֹת|lehitra'ot|Goodbye, see you|לְהִתְרָאוֹת מָחָר!|See you tomorrow!
בְּסֵדֶר|beseder|All right, okay|הַכֹּל בְּסֵדֶר.|Everything is fine.
מַה נִּשְׁמָע|ma nishma|How’s it going?
נָעִים מְאֹד|na'im me'od|Nice to meet you|||נעים מאוד
מַזָּל טוֹב|mazal tov|Congratulations
לְחַיִּים|lekhayim|Cheers!|||לחיים
בְּהַצְלָחָה|behatzlakha|Good luck
כָּמוּבָן|kamuvan|Of course
אוּלַי|ulay|Maybe
עִבְרִית|ivrit|Hebrew|אֲנִי לוֹמֵד עִבְרִית.|I’m learning Hebrew.
אַנְגְּלִית|anglit|English`],
['People & family','users',`אֲנִי|ani|I, me|אֲנִי כָּאן.|I’m here.
אַתָּה|ata|You (masculine singular)
אַתְּ|at|You (feminine singular)
הוּא|hu|He, it
הִיא|hi|She, it
אֲנַחְנוּ|anakhnu|We
אַתֶּם|atem|You (masculine plural)
אַתֶּן|aten|You (feminine plural)
הֵם|hem|They (masculine)
הֵן|hen|They (feminine)
מִשְׁפָּחָה|mishpakha|Family|זֹאת הַמִּשְׁפָּחָה שֶׁלִּי.|This is my family.
אַבָּא|aba|Dad, father
אִמָּא|ima|Mom, mother|||אימא
אָח|akh|Brother
אָחוֹת|akhot|Sister, nurse
בֵּן|ben|Son
בַּת|bat|Daughter
יֶלֶד|yeled|Boy, child
יַלְדָּה|yalda|Girl
חָבֵר|khaver|Friend (male), boyfriend
חֲבֵרָה|khavera|Friend (female), girlfriend
אִישׁ|ish|Man
אִשָּׁה|isha|Woman|||אישה
שֵׁם|shem|Name
אַהֲבָה|ahava|Love|זֹאת אַהֲבָה.|This is love.`],
['Food & drink','coffee',`מַיִם|mayim|Water|אֲנִי שׁוֹתֶה מַיִם.|I’m drinking water.
לֶחֶם|lekhem|Bread|יֵשׁ לֶחֶם בַּבַּיִת.|There’s bread at home.
קָפֶה|kafe|Coffee|קָפֶה עִם חָלָב, בְּבַקָּשָׁה.|Coffee with milk, please.
תֵּה|te|Tea
חָלָב|khalav|Milk
סֻכָּר|sukar|Sugar|||סוכר
מֶלַח|melakh|Salt
תַּפּוּחַ|tapuakh|Apple
תַּפּוּז|tapuz|Orange (fruit)
בָּנָנָה|banana|Banana
בֵּיצָה|beitza|Egg
גְּבִינָה|gvina|Cheese
סָלָט|salat|Salad
עַגְבָנִיָּה|agvaniya|Tomato|||עגבנייה
מְלָפְפוֹן|melafefon|Cucumber
אוֹרֶז|orez|Rice
מָרָק|marak|Soup
דָּג|dag|Fish
בָּשָׂר|basar|Meat
דְּבַשׁ|dvash|Honey
עוּגָה|uga|Cake
מִיץ|mitz|Juice
אֹכֶל|okhel|Food|||אוכל
מִסְעָדָה|mis'ada|Restaurant
חֶשְׁבּוֹן|kheshbon|Bill, account`],
['Time & numbers','clock',`יוֹם|yom|Day|אֵיזֶה יוֹם הַיּוֹם?|What day is it today?
לַיְלָה|layla|Night|||לילה
בֹּקֶר|boker|Morning|||בוקר
עֶרֶב|erev|Evening
הַיּוֹם|hayom|Today
מָחָר|makhar|Tomorrow|מָחָר יוֹם חָדָשׁ.|Tomorrow is a new day.
אֶתְמוֹל|etmol|Yesterday
עַכְשָׁו|akhshav|Now|||עכשיו
שָׁעָה|sha'a|Hour
דַּקָּה|daka|Minute
שָׁבוּעַ|shavua|Week
חֹדֶשׁ|khodesh|Month|||חודש
שָׁנָה|shana|Year
שַׁבָּת|shabat|Saturday, Sabbath
אֶפֶס|efes|Zero
אַחַת|akhat|One (feminine)
שְׁתַּיִם|shtayim|Two (feminine)|||שתיים
שָׁלֹשׁ|shalosh|Three (feminine)|||שלוש
אַרְבַּע|arba|Four (feminine)
חָמֵשׁ|khamesh|Five (feminine)
שֵׁשׁ|shesh|Six (feminine)
שֶׁבַע|sheva|Seven (feminine)
שְׁמוֹנֶה|shmone|Eight (feminine)
תֵּשַׁע|tesha|Nine (feminine)
עֶשֶׂר|eser|Ten (feminine)`],
['Home & city','house',`בַּיִת|bayit|House, home|זֶה הַבַּיִת שֶׁלִּי.|This is my house.
חֶדֶר|kheder|Room
חַלּוֹן|khalon|Window
דֶּלֶת|delet|Door
מִטְבָּח|mitbakh|Kitchen
שֻׁלְחָן|shulkhan|Table|||שולחן
כִּסֵּא|kise|Chair|||כיסא
מִטָּה|mita|Bed|||מיטה
מַפְתֵּחַ|mafte'akh|Key
סֵפֶר|sefer|Book|הַסֵּפֶר עַל הַשֻּׁלְחָן.|The book is on the table.
עֵט|et|Pen
מַחְשֵׁב|makhshev|Computer
טֶלֶפוֹן|telefon|Telephone
עִיר|ir|City
רְחוֹב|rekhov|Street
דֶּרֶךְ|derekh|Road, way
תַּחֲנָה|takhana|Station
רַכֶּבֶת|rakevet|Train
אוֹטוֹבּוּס|otobus|Bus
מְכוֹנִית|mekhonit|Car
שׁוּק|shuk|Market
חֲנוּת|khanut|Shop, store
בֵּית סֵפֶר|beit sefer|School
אוּנִיבֶרְסִיטָה|universita|University
כֶּסֶף|kesef|Money, silver`],
['Everyday verbs','pencil',`לִלְמֹד|lilmod|To study, to learn|אֲנִי רוֹצֶה לִלְמֹד.|I want to study.|ללמוד
לְדַבֵּר|ledaber|To speak
לִקְרֹא|likro|To read, to call|||לקרוא
לִכְתֹּב|likhtov|To write|||לכתוב
לֶאֱכֹל|le'ekhol|To eat|||לאכול
לִשְׁתּוֹת|lishtot|To drink
לִשְׁמֹעַ|lishmoa|To hear|||לשמוע
לִרְאוֹת|lir'ot|To see
לָלֶכֶת|lalekhet|To go, to walk
לָבוֹא|lavo|To come
לִישֹׁן|lishon|To sleep|||לישון
לַעֲבֹד|la'avod|To work|||לעבוד
לָשִׁיר|lashir|To sing
לְנַגֵּן|lenagen|To play an instrument
לָרוּץ|larutz|To run
לַעֲשׂוֹת|la'asot|To do, to make
לִהְיוֹת|lihyot|To be
לָתֵת|latet|To give
לָקַחַת|lakakhat|To take
לֶאֱהֹב|le'ehov|To love|||לאהוב
לִרְצוֹת|lirtzot|To want
לָדַעַת|lada'at|To know
לְהָבִין|lehavin|To understand
לִשְׁאֹל|lish'ol|To ask|||לשאול
לַעֲנוֹת|la'anot|To answer`],
['Nature & colors','tree-palm',`יָם|yam|Sea|הַיָּם כָּחֹל.|The sea is blue.
שֶׁמֶשׁ|shemesh|Sun|הַשֶּׁמֶשׁ זוֹרַחַת.|The sun is shining.
אוֹר|or|Light|יֵשׁ אוֹר בַּחֶדֶר.|There’s light in the room.
יָרֵחַ|yare'akh|Moon
כּוֹכָב|kokhav|Star
שָׁמַיִם|shamayim|Sky|||שמיים
גֶּשֶׁם|geshem|Rain
רוּחַ|ruakh|Wind, spirit
עֵץ|etz|Tree, wood
פֶּרַח|perakh|Flower
הַר|har|Mountain
חוֹף|khof|Beach, coast
כֶּלֶב|kelev|Dog
חָתוּל|khatul|Cat
צִפּוֹר|tzipor|Bird|||ציפור
צֶבַע|tzeva|Color
כָּחֹל|kakhol|Blue|||כחול
לָבָן|lavan|White
שָׁחֹר|shakhor|Black|||שחור
אָדֹם|adom|Red|||אדום
יָרֹק|yarok|Green|||ירוק
צָהֹב|tzahov|Yellow|||צהוב
כָּתֹם|katom|Orange (color)|||כתום
וָרֹד|varod|Pink|||ורוד
סָגֹל|sagol|Purple|||סגול`],
['Building sentences','languages',`מָה|ma|What
מִי|mi|Who
אֵיפֹה|eifo|Where
לָמָּה|lama|Why
מָתַי|matay|When
אֵיךְ|eikh|How
כַּמָּה|kama|How much, how many
זֶה|ze|This (masculine)
זֹאת|zot|This (feminine)
אֵלֶּה|ele|These
פֹּה|po|Here
שָׁם|sham|There
יֵשׁ|yesh|There is, there are
אֵין|ein|There isn’t, there aren’t
שֶׁל|shel|Of, belonging to
שֶׁלִּי|sheli|My, mine
עִם|im|With
בְּלִי|bli|Without
עַל|al|On, about
לִפְנֵי|lifnei|Before
אַחֲרֵי|akharei|After
גַּם|gam|Also, too
אֲבָל|aval|But
אוֹ|o|Or
כִּי|ki|Because`],
['Describing things','sparkles',`טוֹב|tov|Good|זֶה רַעְיוֹן טוֹב.|That’s a good idea.
רַע|ra|Bad
גָּדוֹל|gadol|Big, large
קָטָן|katan|Small
יָפֶה|yafe|Beautiful
חָדָשׁ|khadash|New
יָשָׁן|yashan|Old (object)
חַם|kham|Hot, warm
קַר|kar|Cold
שָׂמֵחַ|same'akh|Happy
עָצוּב|atzuv|Sad
עָיֵף|ayef|Tired|||עייף
רָעֵב|ra'ev|Hungry
צָמֵא|tzame|Thirsty
מָהִיר|mahir|Fast
אִטִּי|iti|Slow|||איטי
קַל|kal|Easy, light
קָשֶׁה|kashe|Hard, difficult
מָתוֹק|matok|Sweet
טָעִים|ta'im|Delicious`]
];
const alphabet=`א|Alef|Usually silent or a catch in the throat|אוֹר|or|light
ב|Bet / Vet|b with a dot בּ, v without ב|בַּיִת|bayit|house
ג|Gimel|g as in go|גֶּשֶׁם|geshem|rain
ד|Dalet|d as in door|דֶּלֶת|delet|door
ה|He|h as in hello, often silent at the end|הַר|har|mountain
ו|Vav|v as in voice, also marks o or u|וָרֹד|varod|pink
ז|Zayin|z as in zoo|זֶה|ze|this
ח|Het|kh as in Scottish loch|חָלָב|khalav|milk
ט|Tet|t as in ten|טוֹב|tov|good
י|Yod|y as in yes, also marks vowels such as i|יָם|yam|sea
כ|Kaf / Khaf|k with a dot כּ, kh without כ|כֶּלֶב|kelev|dog|ך|דֶּרֶךְ|derekh|road
ל|Lamed|l as in light|לֶחֶם|lekhem|bread
מ|Mem|m as in milk|מַיִם|mayim|water|ם|שָׁלוֹם|shalom|hello
נ|Nun|n as in name|נֵר|ner|candle|ן|חַלּוֹן|khalon|window
ס|Samekh|s as in sea|סֵפֶר|sefer|book
ע|Ayin|Often silent or a catch in the throat|עֵץ|etz|tree
פ|Pe / Fe|p with a dot פּ, f without פ|פֶּרַח|perakh|flower|ף|חוֹף|khof|beach
צ|Tsadi|ts as in cats|צֶבַע|tzeva|color|ץ|עֵץ|etz|tree
ק|Qof|k as in key|קָפֶה|kafe|coffee
ר|Resh|r, often made in the back of the throat|רוּחַ|ruakh|wind
ש|Shin / Sin|sh with a right dot שׁ, s with a left dot שׂ|שֶׁמֶשׁ|shemesh|sun
ת|Tav|t as in tea|תּוֹדָה|toda|thanks`.split('\n').map(s=>s.split('|'));
const vowels=`בַּ|a|Pataḥ|a in father
בָּ|a|Kamatz|usually a, sometimes o
בֶּ|e|Segol|e in bed
בֵּ|e|Tsere|e as in café, sometimes ey
בִּ|i|Hirik|ee in see
בּוֹ|o|Holam|o in more
בּוּ|u|Shuruk|oo in food
בֻּ|u|Kubutz|oo in food
בְּ|e or silent|Shva|depends on its position`.split('\n').map(s=>s.split('|'));
// Title, key idea, teaching note, examples, practice prompt, choices (correct first), explanation.
const lessons=[
['The Hebrew alphabet','Read from right to left','Hebrew has 22 letters. Read each word from its right edge. In שלום the first letter is ש and the last is ם. Five letters change shape at the end of a word. Compare כ ך, מ ם, נ ן, פ ף and צ ץ. The final shape is still the same letter.',[
['שָׁלוֹם','shalom','Hello · ends in final Mem'],['מַיִם','mayim','Water · starts and ends with Mem'],['עֵץ','etz','Tree · ends in final Tsadi']],'Which letter ends the word שָׁלוֹם?',['ם','ש','ל'],'Read toward the left. The closed square is the final form of מ.'],
['Vowels & niqqud','Read the little marks','Niqqud are marks around the letters that guide pronunciation. Modern Hebrew has five main vowel sounds. Several marks can represent the same sound. Most everyday writing leaves them out, so learn to recognize words both ways. In our sound guides, kh is the sound in Scottish “loch” and tz sounds like the end of “cats”.',[
['שִׁיר','shir','Song · the dot below gives i'],['שָׁר','shar','He sings · the mark below gives a'],['שׁוּק','shuk','Market · the dotted Vav gives u']],'How do you read שִׁיר?',['shir','shar','shur'],'The single dot below the Shin is a hirik. Say ee, as in “see.”'],
['Personal pronouns','Choose the right “you”','I and we stay the same regardless of gender. When speaking to one person, use ata for a man and at for a woman. To address a group, use atem for men or a mixed group and aten for women. You’ll also hear atem used more broadly in everyday speech.',[
['אֲנִי · אֲנַחְנוּ','ani · anakhnu','I · we'],['אַתָּה · אַתְּ','ata · at','You · masculine and feminine singular'],['הוּא · הִיא','hu · hi','He · she'],['אַתֶּם · אַתֶּן','atem · aten','You · masculine and feminine plural'],['הֵם · הֵן','hem · hen','They · masculine and feminine plural']],'Which pronoun would you use to address one woman?',['אַתְּ','אַתָּה','הִיא'],'At addresses her directly. Hi means “she.”'],
['Your first sentences','Leave out “am,” “is” and “are”','In a simple present-tense description, put the subject next to the description. There is no separate word for “a” or “an.” Put lo before a description to make it negative. This pattern also works for locations.',[
['אֲנִי סְטוּדֶנְט.','ani student','I’m a student. (male speaker)'],['הִיא כָּאן.','hi kan','She’s here.'],['הִיא לֹא כָּאן.','hi lo kan','She isn’t here.']],'How do you say “I’m here”?',['אֲנִי כָּאן','הִיא כָּאן','אֲנִי לֹא כָּאן'],'Ani means “I” and kan means “here.” No extra verb is needed.'],
['Noun gender & plurals','Learn each noun with its plural','Hebrew nouns have grammatical gender. Many feminine nouns end in ה or ת. Plurals often end in im for masculine nouns and ot for feminine nouns. The ending alone can mislead you. Shulkhan is masculine even though its plural ends in ot.',[
['יֶלֶד · יְלָדִים','yeled · yeladim','Boy · boys'],['יַלְדָּה · יְלָדוֹת','yalda · yeladot','Girl · girls'],['שֻׁלְחָן · שֻׁלְחָנוֹת','shulkhan · shulkhanot','Table · tables']],'Which word means “girls”?',['יְלָדוֹת','יַלְדָּה','יְלָדִים'],'The feminine singular ending in yalda changes to ot in yeladot.'],
['The definite article','Attach ha to the noun','For a specific thing, add ה directly to the beginning of the word. It is usually pronounced ha. Compare “a book” with “the book.” The following consonant often gets a dot called a dagesh. With some letters, the vowel under ה changes.',[
['סֵפֶר','sefer','A book'],['הַסֵּפֶר','hasefer','The book'],['הַבַּיִת','habayit','The house']],'Which is “the book”?',['הַסֵּפֶר','סֵפֶר','סְפָרִים'],'The attached ה makes this a particular book.'],
['Adjective agreement','Put the description after the noun','An adjective usually follows its noun and agrees in gender and number. When you mean “the good book,” mark both words with ha. Leave the adjective without ha to say “the book is good.”',[
['סֵפֶר טוֹב','sefer tov','A good book'],['יַלְדָּה טוֹבָה','yalda tova','A good girl'],['הַסֵּפֶר הַטּוֹב','hasefer hatov','The good book'],['הַסֵּפֶר טוֹב.','hasefer tov','The book is good.']],'How do you say “the good book”?',['הַסֵּפֶר הַטּוֹב','הַסֵּפֶר טוֹב','סֵפֶר טוֹב'],'Both the noun and its describing adjective take the article.'],
['Asking questions','Keep the ordinary word order','Turn a statement into a yes-or-no question with rising intonation. For more information, start with a question word. Ma asks about things, mi asks about people, and eifo asks about places. Kama asks about quantity or price.',[
['אַתָּה כָּאן?','ata kan?','Are you here?'],['מַה זֶּה?','ma ze?','What’s this?'],['מִי זֹאת?','mi zot?','Who is she?'],['אֵיפֹה הַבַּיִת?','eifo habayit?','Where is the house?']],'Which word asks about a place?',['אֵיפֹה','מִי','מָה'],'Eifo means “where.”'],
['Possession with shel','Say who something belongs to','Place shel between an object and its owner. Add a person ending to shel for “my,” “his” or “her.” A particular object generally takes ha. To say what you have, use yesh li, literally “there is to me.” Its negative is ein li.',[
['הַסֵּפֶר שֶׁל דָּנָה','hasefer shel Dana','Dana’s book'],['הַסֵּפֶר שֶׁלִּי','hasefer sheli','My book'],['יֵשׁ לִי סֵפֶר.','yesh li sefer','I have a book.'],['אֵין לִי זְמַן.','ein li zman','I don’t have time.']],'Which phrase means “my book”?',['הַסֵּפֶר שֶׁלִּי','יֵשׁ לִי סֵפֶר','הַסֵּפֶר שֶׁל דָּנָה'],'Sheli follows the noun and means “my” or “mine.”'],
['Prepositions & prefixes','Read a short word inside a longer one','The prefixes ב (in or at), ל (to or for) and מ (from) attach directly to the next word. When ב or ל meets the article ha, the ה drops and its vowel moves to the prefix. Listen for the difference between be and ba.',[
['בְּבַיִת','bevayit','In a house'],['בַּבַּיִת','babayit','In the house, at home'],['לַיָּם','layam','To the sea'],['מִתֵּל אָבִיב','miTel Aviv','From Tel Aviv']],'What does בַּבַּיִת mean?',['In the house','From the house','To the sea'],'The ba sound contains both the preposition and the article.'],
['Present-tense verbs','Match the speaker or subject','Present-tense verbs have forms for gender and number. The same form works for “I,” “you” and “he” when each refers to one male. Hebrew uses the same present form for habits and actions happening right now.',[
['אֲנִי לוֹמֵד.','ani lomed','I study. (male speaker)'],['הִיא לוֹמֶדֶת.','hi lomedet','She is studying.'],['הֵם לוֹמְדִים.','hem lomdim','They study. (masculine plural)'],['הֵן לוֹמְדוֹת.','hen lomdot','They study. (feminine plural)']],'Complete “She studies Hebrew.”',['הִיא לוֹמֶדֶת עִבְרִית','הִיא לוֹמֵד עִבְרִית','הִיא לוֹמְדִים עִבְרִית'],'Lomedet is the feminine singular form.'],
['Direct objects with et','Mark a specific direct object','Use et before a definite direct object, including a name or a noun with ha. There is no separate English translation. If you mean any book, leave it out. If you mean the book you both know, include it.',[
['אֲנִי קוֹרֵא סֵפֶר.','ani kore sefer','I’m reading a book.'],['אֲנִי קוֹרֵא אֶת הַסֵּפֶר.','ani kore et hasefer','I’m reading the book.'],['אֲנִי מַכִּיר אֶת דָּנָה.','ani makir et Dana','I know Dana.']],'What follows “ani kore” for “I’m reading the book”?',['אֶת הַסֵּפֶר','אֶת סֵפֶר','סֵפֶר'],'The book is definite and receives the action, so put et before it.']
];
