// One unit per string. Markup is parsed by grammar.js.
const grammarText = [
`@Reading the word|How can the same three letters describe a book, a barber or an action?
:Read in two layers
Hebrew runs from right to left. Identify the consonants first. Five have a distinct word-final shape, כ ך, מ ם, נ ן, פ ף and צ ץ. The final shape marks a boundary, not a new sound. A suffix can therefore change the appearance of the stem. Compare מֶלֶךְ (melekh, king) with מְלָכִים (melakhim, kings). The vowel changes too. Treat spelling, pronunciation and grammatical form as three related observations.
Niqqud is a system of vowel signs and other marks. In ordinary print most are absent. The letters ו and י often help indicate vowels but they can also represent consonants. Full unpointed spelling may add letters, as in כִּתָּה and כיתה (class). Removing the marks from a pointed word does not always produce its usual everyday spelling.
|Vowel|Common signs|Examples
|a|בַּ · בָּ|אַתָּה • ata
|e|בֶּ · בֵּ|סֵפֶר • sefer
|i|בִּ|שִׁיר • shir
|o|בֹּ · בּוֹ|טוֹב • tov
|u|בֻּ · בּוּ|שׁוּק • shuk
:Let grammar supply the vowels
A dot distinguishes בּ כּ פּ (b, k, p) from ב כ פ (v, kh, f) in pointed text. שׁ is sh and שׂ is s. A sheva can represent a short e or no vowel. Compare the start of מְדִינָה (medina, country) with the first syllable of מִכְתָּב (mikhtav, letter). Kamatz usually gives a, but כָּל before a noun is normally kol. Learn stress with each word. Compare final stress in כָּתַב (kaTAV) and earlier stress in כָּתַבְתִּי (kaTAVti).
=זה סֵפֶר.|ze sefer|This is a book.|A noun identifies the object.
=הוא סַפָּר.|hu sapar|He is a barber.|A profession is also a noun.
=הוא סָפַר עד עשר.|hu safar ad eser|He counted to ten.|The following phrase and meaning favor an action. Everyday print spells all three target words ספר.
?Write the final form of כ.|ך|The final shape has a descender.
?Write “kings” in ordinary spelling.|מלכים|The medial kaf replaces final kaf and plural mem is final.
!Explain two possible readings of ספר in isolation. What resolves the ambiguity in הוא ספר עד עשר?|Sefer names a book. Safar means “he counted.” Here “to ten” favors safar.|A sound cannot be recovered from every bare consonant sequence without syntax and meaning.
@Nouns, gender and number|Which properties of a noun can you actually predict from its ending?
:The lexical entry
A noun is a word that can head a naming expression. Give each entry three fields, its singular, grammatical gender and plural. Gender determines the form of words agreeing with the noun. It belongs to inanimate nouns too. A table need not have a natural sex to trigger masculine agreement.
The endings pronounced a and it often point to feminine nouns. They are clues. The word לילה (layla, night) is masculine and עיר (ir, city) is feminine. With people, related forms may distinguish gender. Compare תלמיד (talmid, male student) and תלמידה (talmida, female student).
|Singular|Plural|Gender|Evidence
|יֶלֶד • yeled|יְלָדִים • yeladim|m.|ילדים טובים
|יַלְדָּה • yalda|יְלָדוֹת • yeladot|f.|ילדות טובות
|שֻׁלְחָן • shulchan|שֻׁלְחָנוֹת • shulchanot|m.|שולחנות גדולים
|עִיר • ir|עָרִים • arim|f.|ערים גדולות
|בַּיִת • bayit|בָּתִּים • batim|m.|בתים גדולים
:Separate number from gender
The plural endings im and ot express number. A noun can take an unexpected plural ending while its modifiers keep the expected gender. Stems can change internally, too. A form like ספרים (sfarim) loses the first full vowel of sefer. Memorizing just the ending misses this change.
A restricted dual ending ayim occurs in pairs and measures. In שעתיים it counts exactly two hours. In משקפיים it names glasses as an ordinary plural. Do not invent a dual for every pair.
=שתי ערים עתיקות.|shtey arim atikot|Two ancient cities.|Both the numeral and the adjective reveal feminine gender.
=המשקפיים יקרים.|hamishkafayim yekarim|The glasses are expensive.|The paired object takes plural agreement.
?Pluralize “house” בית.|בתים|Bayit changes its stem before im.
?Complete שולחנות ___ with “large” from גדול.|גדולים|Masculine plural despite the noun ending in ot.
?Write “two hours” as one word from שעה.|שעתיים|This measure has a conventional dual.
!A friend analyzes ערים as masculine because of im. Refute the analysis using a phrase.|ערים גדולות|The adjective gives independent evidence. Its feminine plural form shows the noun’s gender.
@The architecture of a noun phrase|How does one missing letter turn a description into a complete sentence?
:Build outward from the head
The head is the noun that determines the phrase’s basic reference. Hebrew usually places an attributive adjective after its head. The adjective agrees in gender and number. When the noun is made definite with ה, the attributive adjective normally carries ה as well. Definite means identifiable in context. A particular book the listener cannot yet identify can still be indefinite.
|Feature|Indefinite|Definite|With “this” or “these”
|m. sg.|ספר חדש|הספר החדש|הספר החדש הזה
|f. sg.|מחברת חדשה|המחברת החדשה|המחברת החדשה הזאת
|m. pl.|ספרים חדשים|הספרים החדשים|הספרים החדשים האלה
|f. pl.|מחברות חדשות|המחברות החדשות|המחברות החדשות האלה
:A property inside or outside the phrase
When the adjective predicates a property of an already identified subject, it does not inherit the subject’s article. The article test distinguishes the two structures even when an English translation would require adding a verb. The test is less useful with two indefinite words. Prosody and context then matter.
=הספר החדש נעלם.|hasefer hechadash ne’elam|The new book disappeared.|The two definite words form one subject.
=הספר חדש.|hasefer chadash|The book is new.|The second word supplies the claim.
=זה הספר החדש.|ze hasefer hechadash|This is the new book.|Initial זה stands alone. Final הזה in הספר החדש הזה modifies a noun.
In conversation זאת and זו both occur for “this” with feminine nouns. Compare הילדה הזאת and הילדה הזו. A distant demonstrative works similarly, הבית ההוא (that house) and הבתים ההם (those houses).
?Write “the new notebook” using מחברת.|המחברת החדשה|Both noun and modifier are definite and feminine.
?Now say “the notebook is new.”|המחברת חדשה|The predicate adjective is bare.
?Write “these new books.”|הספרים החדשים האלה|The demonstrative follows the adjective.
!Contrast העיר הגדולה הזאת with העיר הזאת גדולה. Label the head and predicate.|The first is “this big city.” The second is “this city is big.”|Both heads are עיר. Only the second makes an assertion, with גדולה outside the subject.
@Pronouns and present predication|Why is “is” sometimes silent and sometimes represented by a pronoun?
:Who is being talked about?
The subject is the expression about which a clause makes a claim. The predicate supplies that claim. First-person forms do not distinguish gender. Second and third person distinguish it, including in the plural in the standard paradigm. A mixed group normally takes masculine plural agreement. In casual speech אתם and הם often extend to all-female groups, while careful writing can maintain the distinction.
|Person|Singular|Plural
|Speaker|אני • ani|אנחנו • anachnu
|Addressee m.|אתה • ata|אתם • atem
|Addressee f.|את • at|אתן • aten
|Third m.|הוא • hu|הם • hem
|Third f.|היא • hi|הן • hen
:Three kinds of predicate
A present description can consist of a noun phrase followed by another noun phrase, an adjective or a location. No ordinary finite present form of להיות (to be) is needed. Keep a pronoun when it is the subject. Removing היא from “she’s here” removes the person we are talking about.
=אני סטודנטית.|ani studentit|I am a student.|A woman names her role. The pronoun itself gives no gender.
=הן כאן.|hen kan|They are here.|An adverb gives the location.
=ירושלים היא עיר עתיקה.|Yerushalayim hi ir atika|Jerusalem is an ancient city.|A linking pronoun, or copula, separates the subject from a classifying noun phrase.
=העיר עתיקה.|ha’ir atika|The city is ancient.|A simple adjective needs no linking pronoun.
The linking form is particularly useful in definitions and identity statements. In הספר הזה הוא מתנה (this book is a gift), masculine הוא follows ספר even though מתנה is feminine. Do not translate every English “is” with הוא.
?Write the standard pronoun for “you” addressing several women.|אתן|The second person plural has a distinct feminine form.
?Fill הספר הזה ___ מתנה with a linking pronoun.|הוא|The subject is masculine singular.
?Write “they are here” about women with the distinct feminine pronoun.|הן כאן|The predicate is a location.
!Say “We are students” for two women, then for a mixed group. Identify the change.|אנחנו סטודנטיות. אנחנו סטודנטים.|The pronoun stays constant. The noun shows the different agreement.
@Questions and the scope of negation|How do speakers turn a claim into a question, a denial or a request for information?
:Ask about the whole proposition
A polar question invites yes or no. Everyday Hebrew can preserve statement order and use intonation alone. In formal prose האם makes the question explicit. Neither construction needs an English-style auxiliary. Place לא before the predicate to negate the claim. A pause after לא instead allows it to answer a previous question.
=את בבית?|at babayit|Are you at home?|The speaker addresses one woman.
=האם היא בבית?|ha’im hi babayit|Is she at home?|A marked yes-or-no question.
=היא לא בבית.|hi lo babayit|She is not home.|The location is denied.
=לא, היא בבית.|lo, hi babayit|No, she is home.|The whole sentence after the pause is affirmative.
:Ask for a missing constituent
A constituent is a group that behaves as a unit. Substitute a question word for the missing unit. Often it comes first, with any preposition it needs. In conversation a question can remain in place, especially to express surprise. Compare מי כאן (who is here) with דנה כאן (Dana is here). מי replaces the subject itself.
|Target|Question|Meaning
|Person|מי שם?|Who is there?
|Identification|מה זה?|What is this?
|Place|איפה התחנה?|Where is the station?
|Time|מתי השיעור?|When is the class?
|Reason|למה היא כאן?|Why is she here?
|Selection|איזה ספר? איזו עיר? אילו ספרים?|Which book, city, books?
An English negative can pass through several grammatical constructions. Use לא for ordinary verbal and descriptive predicates. Lack of existence or possession typically needs אין, treated in chapter 14.
?Ask “Where is the station?” using איפה.|איפה התחנה|The location is the missing predicate.
?Negate היא בבית.|היא לא בבית|Negation precedes the location.
?Complete ___ עיר using the standard feminine word for “which.”|איזו|The form agrees with עיר.
!Turn דנה כאן into two different questions, one asking for confirmation and one for a person.|דנה כאן? מי כאן?|The first questions the whole claim. The second asks for the identity of the subject.
@Reading I · A room in Haifa|Read once without a dictionary. Sketch the room and label the objects before opening the analysis.
:At the door
>אני יעל. אני סטודנטית בחיפה. זה החדר שלי. החדר קטן, אבל החלונות גדולים. על השולחן שתי מחברות חדשות. איפה המחברת הישנה? היא לא כאן. רגע, מה זה? המחברת הישנה בתיק!
*חדר • room / חלון • window (m.) / על • on / אבל • but / שלי • my / ישן • old / תיק • bag / רגע • one moment
~I’m Yael. I’m a student in Haifa. This is my room. The room is small, but the windows are big. Two new notebooks are on the table. Where’s the old notebook? It isn’t here. Wait, what’s this? The old notebook is in the bag!
:Reconstruct the grammar
!Find two clues to gender that the pronoun אני cannot supply.|סטודנטית identifies the speaker as female. The name יעל provides a contextual clue.|Only the first is morphological evidence. Names are not an agreement rule.
?Copy the two words that mean “the windows are big.”|החלונות גדולים|The noun is masculine despite ot. Bare גדולים is a predicate.
?Replace “the old notebook” with “the old notebooks.”|המחברות הישנות|Both words require the article and feminine plural morphology.
!Explain why היא in the middle does not refer to Yael.|The question has just introduced the old notebook as the topic. The pronoun refers back to it.|A feminine pronoun can pick up an inanimate feminine noun.
!Write four lines about your own room. Include one contrast, a question and a negative answer.|זה החדר שלי. השולחן גדול אבל המיטה קטנה. הספר כאן? הוא לא כאן.|Check agreement separately in both clauses. Keep the article off the two predicate adjectives. Use a pronoun matching the missing item.`,
`@Articles and attached prepositions|Where did the article go in בבית?
:One written word, several functions
Hebrew has no obligatory indefinite article. ספר can mean “a book.” Add ה to identify the book. The usual pronunciation ha may change before a guttural, as in הָעִיר (ha’ir) and הֶהָרִים (heharim, the mountains). In pointed forms, the article normally doubles a following consonant that permits doubling. In ordinary Israeli speech the doubled consonant is rarely held longer, but a stop can replace a fricative, as in בְּבַיִת versus בַּבַּיִת.
|Relation|Indefinite|Definite
|In|בְּבַיִת • bevayit|בַּבַּיִת • babayit
|To|לְבַיִת • levayit|לַבַּיִת • labayit
|Like|כְּיֶלֶד • keyeled|כַּיֶּלֶד • kayeled
|From|מִבַּיִת • mibayit|מֵהַבַּיִת • mehabayit
:Work backwards from the whole phrase
Before the article, ב ל כ absorb its vowel and the written ה disappears. The prefix מ and the conjunction ו do not swallow the article. This is a structural difference. The consonants בבית alone can describe an unspecified house or a familiar one. A following modifier can help you recover the missing contrast.
=אנחנו בבית חדש.|anakhnu be-vayit chadash|We are in a new house.|The bare adjective favors the indefinite reading.
=אנחנו בבית החדש.|anakhnu babayit hechadash|We are in the new house.|The adjective preserves the article.
=מהבית לתחנה.|mehabayit latachana|From the house to the station.|The first article survives visibly. The second fuses.
?Join מ and העיר to mean “from the city.”|מהעיר|The prefix for origin preserves ה.
?Write “in the new city.”|בעיר החדשה|The first article fuses and the second stays visible.
?Write “and the book.”|והספר|The conjunction keeps the article intact.
!Give two readings of בבית. Add an adjective to force each reading.|בבית גדול means in a big house. בבית הגדול means in the big house.|Read the first bevayit and the second babayit. The adjective supplies visible evidence.
@Ownership and personal endings|What changes when the owner changes, and what changes when the object changes?
:Two independent sets of features
של links an item to a possessor. In הספר של דנה the article identifies a book belonging to Dana. ספר של דנה is one of her books. The owner’s name alone does not force the first noun to be definite in this construction. Replace the owner with a pronoun by inflecting של. Choose its ending from the owner alone.
|Owner|Singular|Plural
|First|שלי • sheli|שלנו • shelanu
|Second m.|שלך • shelkha|שלכם • shelakhem
|Second f.|שלך • shelakh|שלכן • shelakhen
|Third m.|שלו • shelo|שלהם • shelahem
|Third f.|שלה • shela|שלהן • shelahen
=הספר שלה חדש.|hasefer shela chadash|Her book is new.|She is the owner. The book controls the predicate.
=המחברות שלה חדשות.|hamachbarot shela chadashot|Her notebooks are new.|The same owner now has a feminine plural subject.
=הספר הזה שלי.|hasefer haze sheli|This book is mine.|The possessive itself can form a predicate.
:Bound possession
Some nouns take an ending directly. A bound form is definite without ה. Compare אחי (achi, my brother), אחותי (achoti, my sister) and ביתנו (beiteinu, our home). Kinship forms are common in speech. A dense string of suffixes on ordinary objects tends to sound literary or administrative. In unpointed print ספרי can be sifri (my book), sfarai (my books) or sifrei (books of). Ask whether an owner follows and whether the predicate is singular.
?Write “their notebook” for male owners, using של and the article.|המחברת שלהם|The notebook is feminine. The owners are masculine plural.
?Replace דנה in הספר של דנה with the correct pronominal possessive. Write the whole phrase.|הספר שלה|The owner supplies feminine singular.
?Complete המחברות שלו ___ with “new.”|חדשות|The notebooks control the predicate.
!Explain the distinction between מכתב שלי and המכתב שלי.|A letter of mine versus my letter, identifiable in context.|The same possessive can occur with different degrees of identifiability.
@Construct chains · סמיכות|Why is the school בית הספר and why is the article on the second word?
:Identify the head and the dependent
In a construct chain the first noun is the head. The second restricts it by naming a possessor, type, material or purpose. The grammatical link needs no של. The head may change form. Compare בַּיִת (bayit) with בֵּית (beit). Although these are written identically without points, the sound signals the construction.
|Free form|Construct|Example
|בית • house|בֵּית|בית ספר • school
|תחנה • station|תַּחֲנַת|תחנת רכבת • train station
|ספרים • books|סִפְרֵי|ספרי ילדים • children’s books
|תחנות • stations|תַּחֲנוֹת|תחנות רכבת • train stations
:Mark the chain as a unit
In the standard construction the first noun cannot carry its own article. The dependent supplies definiteness. בית ספר is a school and בית הספר is the school. A proper name also makes the chain definite, as in ספרי דנה (Dana’s books). A modifying adjective follows the entire chain. Its gender and number indicate which noun it describes when the two differ.
=מנהל המחלקה החדש הגיע.|menahel hamachlaka hechadash higia|The new director of the department arrived.|Masculine חדש describes מנהל.
=מנהל המחלקה החדשה הגיע.|menahel hamachlaka hachadasha higia|The director of the new department arrived.|Feminine חדשה describes מחלקה.
Where agreement cannot disambiguate, a של phrase can bring a modifier beside its head. Lexical compounds also resist literal translation. בית הספר is an institution, while הבית של הספר would be “the book’s house.”
?Write “the train station” as a construct chain.|תחנת הרכבת|Final ה of תחנה becomes ת and the railway receives the article.
?Pluralize בית הספר.|בתי הספר|Only the head becomes plural, in construct form.
?Translate “the new schools.”|בתי הספר החדשים|The masculine plural head controls the final adjective.
!Turn מנהל המחלקה החדש into a של phrase that keeps the same meaning.|המנהל החדש של המחלקה|The adjective now sits immediately beside the person it describes.
@Quantity, distribution and partitives|Does כל mean “each,” “the whole” or “all”?
:Read the noun that follows
A quantifier specifies how much of a set is relevant. A bare singular after כל normally distributes over individuals. A definite singular can describe an entire entity. A definite plural typically picks out all the members. The verb tracks the grammatical subject rather than the English interpretation.
=כל תלמיד קיבל מכתב.|kol talmid kibel mikhtav|Every student received a letter.|One student at a time gives singular agreement.
=כל הכיתה חיכתה.|kol hakita chikta|The entire class waited.|The collective noun is grammatically singular.
=כל התלמידים חיכו.|kol hatalmidim chiku|All the students waited.|Plural head, plural verb.
:Build a subset
A partitive takes an identifiable set and selects a subset. Use מ or מן for “of” when selecting one or several members. In אחד מהילדים the selected individual is singular. Contrast אחד הילדים, an equally useful compact construction. The gender of the selected member determines אחד or אחת.
|Quantity|Expression|Interpretation
|Countable|הרבה ספרים|many books
|Mass|הרבה מים|much water
|Small amount|מעט זמן|little time
|Subset|כמה מהספרים|some of the books
|Remainder|שאר הספרים|the rest of the books
כמה is either interrogative “how many” or indefinite “several.” Before the noun it does not vary for gender. In כמה ספרים קנית? a quantity is requested. In קניתי כמה ספרים a quantity is deliberately left vague.
?Write “every day” with כל.|כל יום|A bare singular distributes.
?Now write “the whole day.”|כל היום|The definite singular gives the whole interval.
?Fill ___ מהתלמידות using “one.”|אחת|The selected student is feminine.
!Translate “All the students arrived” and “Every student arrived” using הגיע.|כל התלמידים הגיעו. כל תלמיד הגיע.|Despite nearly equivalent meanings, only the second takes a singular verb.
@Counting, dates and measurement|Why is it שלושה ספרים but שלוש מחברות?
:Count the head, not its ending
One follows its noun and agrees with it. Two uses a special form before a noun. From three to ten, the longer form ending in a usually counts masculine nouns. This is the reverse of a common adjective cue. Careful speech and edited prose retain the distinction even where conversation levels it.
|Value|Masculine|Feminine
|1|ספר אחד|מחברת אחת
|2|שני ספרים|שתי מחברות
|3|שלושה|שלוש
|4|ארבעה|ארבע
|5|חמישה|חמש
|6|שישה|שש
|7|שבעה|שבע
|8|שְׁמוֹנָה|שְׁמוֹנֶה
|9|תשעה|תשע
|10|עשרה|עשר
|11|אחד עשר|אחת עשרה
|12|שנים עשר|שתים עשרה
|13|שלושה עשר|שלוש עשרה
:Change the construction when the set is identified
For 13–19 add עשר to the masculine unit and עשרה to the feminine. In compounds above twenty the last unit carries the distinction. Tens such as עשרים and שלושים are unchanged. For “the three books” use the bound numeral שלושת before הספרים. Compare שלוש המחברות. Phone numbers and bus numbers normally use the feminine counting series.
=יש כאן עשרים ושלוש מחברות.|yesh kan esrim veshalosh machbarot|There are twenty-three notebooks here.|The final unit agrees with the counted noun.
=היום שלושה במאי.|hayom shlosha bemai|Today is May third.|Calendar dates use masculine cardinals. Clock hours are feminine, as in השעה שלוש.
Ordinal numbers behave like adjectives, as in הפרק הראשון (the first chapter) and הקומה השנייה (the second floor). Above ten, the cardinal is normally used after the noun, as in הפרק האחד עשר. In שלושה וחצי שקלים the fraction follows the whole number.
:Larger quantities and rates
|Value|Form|Example
|100 / 200|מאה / מאתיים|מאתיים עמודים • two hundred pages
|300|שלוש מאות|שלוש מאות ספרים • three hundred books
|1,000 / 2,000|אלף / אלפיים|אלפיים שקל • two thousand shekels
|3,000|שלושת אלפים|שלושת אלפים נשים • three thousand women
|Percent|אחוז|חמישה אחוזים • five percent
In שלוש מאות ספרים the immediate counted unit is מאה, feminine, even though ספר is masculine. In שלושת אלפים נשים the unit is masculine אלף, with the numeral in construct. Work outwards in groups. In מאה ועשרים ואחת תלמידות (121 female students), the final אחת agrees directly with תלמידות. With money, time and measures, singular unit nouns are common after larger numbers. Compare שני שקלים and עשרים שקל.
?Write “three tables” in words.|שלושה שולחנות|Table is masculine even with plural ot.
?Write “the two cities.”|שתי הערים|Use feminine construct two with a definite set.
?Write “the three books.”|שלושת הספרים|Use the bound masculine numeral.
!Write “the second train” and “two trains.” Explain the difference.|הרכבת השנייה. שתי רכבות.|An ordinal follows and agrees like an adjective. A cardinal above one normally comes first.
@Reading II · The last train|Track who owns each ticket and which route the passengers need.
:At the station
>אנחנו בתחנת הרכבת החדשה. על הלוח שלושה זמנים שונים. הרכבת הראשונה לחיפה, השנייה לעכו והשלישית לנהרייה. לדנה שני כרטיסים. הכרטיס שלה בתיק שלי והכרטיס שלי בתיק שלה. כל הנוסעים כבר ברכבת. רק אנחנו עדיין בחוץ.
*לוח • board / זמן • time / שונה • different / כרטיס • ticket / נוסעים • passengers / כבר • already / עדיין • still / בחוץ • outside
~We’re at the new railway station. The board shows three different times. The first train is for Haifa, the second for Acre and the third for Nahariya. Dana has two tickets. Her ticket is in my bag and mine is in hers. All the passengers are already on the train. Only we’re still outside.
:Three ways to organize information
!Which word makes the station definite? Could החדשה be ambiguous?|The article on הרכבת determines the chain. Both תחנה and רכבת are feminine singular.|The natural reading is a new station. Agreement alone cannot exclude reference to a new train. Rephrase with התחנה החדשה to isolate the head.
?Write “two new tickets.”|שני כרטיסים חדשים|Both modifiers follow the masculine gender of כרטיס.
?Replace כל הנוסעים with “every passenger.”|כל נוסע|Use the bare singular.
!Explain why בתיק שלי can describe a definite bag without a visible article.|Read it batik sheli. The article fuses with ב.|The unpointed spelling also permits betik sheli, “in a bag of mine.” Context favors the familiar bag.
!Write a lost-property note naming two items, one owner and one location. Include a construct chain.|בתחנת הרכבת שני תיקים קטנים. התיק השחור של דנה. התיק השני שלי.|Check the count, the position of the definite article and the distinction between an attributive adjective and a possessive predicate.`,
`@The present tense and the participle|Why does the present sound like an adjective even when it describes an action?
:Four forms, independent of person
A finite verb normally locates an event in time and may identify the participants. The ordinary present uses the participle, called בינוני (beinoni). It distinguishes gender and number but has no separate first-person or second-person ending. Supply the subject when its identity is not established. The same form can describe a habit or an ongoing event. Time expressions generally do the disambiguating.
|Subject|Write|Study|Work
|אני / הוא • m.|כּוֹתֵב|לוֹמֵד|עוֹבֵד
|אני / היא • f.|כּוֹתֶבֶת|לוֹמֶדֶת|עוֹבֶדֶת
|אנחנו / הם • m.|כּוֹתְבִים|לוֹמְדִים|עוֹבְדִים
|אנחנו / הן • f.|כּוֹתְבוֹת|לוֹמְדוֹת|עוֹבְדוֹת
:Roots and patterns
In כותב the consonants כ ת ב carry a recurring association with writing. The vowels and additional letters show a pattern. A verbal pattern family is a בניין (binyan). The table illustrates one common present pattern in Pa’al. Other patterns use different internal vowels or prefixes. A root is a tool for relating known words, not a guarantee of meaning.
=אני כותבת עכשיו.|ani kotevet akhshav|I’m writing now.|A woman describes the present moment.
=היא כותבת כל יום.|hi kotevet kol yom|She writes every day.|The same participle has habitual force.
=הכותבת גרה בחיפה.|hakotevet gara beKheifa|The writer lives in Haifa.|The article and subject position make this a noun denoting a person.
?Complete הן ___ כל יום with the present of לכתוב.|כותבות|Feminine plural, regardless of time phrase.
?Write “I study” as a male speaker.|אני לומד|The participle cannot supply “I” by itself.
?A mixed group says “we work.”|אנחנו עובדים|The standard mixed plural uses the masculine form.
!Give two interpretations of דנה עובדת and make each unambiguous.|דנה עובדת עכשיו. דנה עובדת כל בוקר.|English chooses “is working” or “works.” Hebrew can keep the verb unchanged.
@Direct objects and את|Why does a name trigger את in one sentence and exclude it in the next?
:First establish the grammatical role
A direct object is a participant selected by a transitive verb without a lexical preposition such as על or ל. In the basic active clause, the subject controls verb agreement. The direct object does not. Hebrew usually puts אֶת before a definite direct object. Being human is irrelevant, as is simply being important to the speaker.
=דנה קוראת ספר.|Dana koret sefer|Dana is reading a book.|A bare indefinite object.
=דנה קוראת את הספר שלי.|Dana koret et hasefer sheli|Dana is reading my book.|A definite object, with a possessive phrase.
=דנה רואה את יעל.|Dana ro’a et Yael|Dana sees Yael.|A personal name is intrinsically definite.
=יעל רואה את דנה.|Yael ro’a et Dana|Yael sees Dana.|The names exchange roles. את follows the role.
:Apply the definiteness test to the whole phrase
The marker precedes בית הספר because the entire construct chain is definite. It does not precede בית ספר in the ordinary indefinite reading. With a coordinated pair of definite objects, repeating את makes their parallel roles clear. Never put it on a subject simply because the subject contains ה.
|Role|Example|Diagnostic
|Subject|הספר נפל|The book fell. No object.
|Direct object|מצאתי את הספר|I found the book.
|Prepositional complement|חשבתי על הספר|I thought about the book.
|Pronoun|מצאתי אותו|I found it. The marker inflects.
In the written sequence את רואה את דנה the first את is אַתְּ (you, feminine) and the second is אֶת. Their positions and pronunciations distinguish them.
?Supply the whole object “the school” after אני רואה.|את בית הספר|The final noun identifies the chain.
?Replace ספר with “a new book” in דנה קוראת ספר. Write the sentence.|דנה קוראת ספר חדש|An adjective does not force definiteness.
?Ask “whom do you see?” addressing one woman with את מי.|את מי את רואה|The interrogative retains the object marker.
!Correct את הילד קרא את הספר if the boy did the reading.|הילד קרא את הספר.|Only the second phrase is the direct object. The first is the subject.
@Inflected prepositions and object pronouns|How do “her,” “to her” and “with her” differ?
:Select the relation before the ending
English uses an object pronoun after a verb or preposition. Hebrew often attaches a person ending to the relation itself. The resulting words are units. Start with the verb’s required construction, substitute a pronoun for the noun phrase, then choose the appropriate form from that column. Read rows aloud because unpointed spelling masks several distinctions.
|Person|Direct object|To|With|On or about
|אני|אותי • oti|לי • li|איתי • iti|עליי • alai
|אתה|אותך • otkha|לך • lekha|איתך • itkha|עליך • alekha
|את|אותך • otakh|לך • lakh|איתך • itakh|עלייך • alayikh
|הוא|אותו • oto|לו • lo|איתו • ito|עליו • alav
|היא|אותה • ota|לה • la|איתה • ita|עליה • aleha
|אנחנו|אותנו|לנו|איתנו|עלינו
|אתם / אתן|אתכם / אתכן|לכם / לכן|איתכם / איתכן|עליכם / עליכן
|הם / הן|אותם / אותן|להם / להן|איתם / איתן|עליהם / עליהן
:Do not stack two relations
=ראיתי אותה.|ra’iti ota|I saw her.|ראה selects a direct object. אותה already does the work of את and a pronoun.
=כתבתי לה.|katavti la|I wrote to her.|The addressee is marked by ל.
=דיברתי איתה עליו.|dibarti ita alav|I spoke with her about him.|Two participants carry distinct relations.
Some prepositions have special stems. Compare מן (from) with ממני, ממנו and ממנה. Direction toward a person often uses אל, giving אליי, אליו and אליה. The form אליו points toward him, while עליו normally means on or about him.
:Two more families of endings
|Person|In|From|Toward|Like
|אני|בי|ממני|אליי|כמוני
|אתה / את|בך • bekha / bakh|ממך • mimkha / mimekh|אליך / אלייך|כמוך • kamokha / kamokh
|הוא / היא|בו / בה|ממנו / ממנה|אליו / אליה|כמוהו / כמוה
|אנחנו|בנו|מאיתנו|אלינו|כמונו
|אתם / אתן|בכם / בכן|מכם / מכן|אליכם / אליכן|כמוכם / כמוכן
|הם / הן|בהם / בהן|מהם / מהן|אליהם / אליהן|כמוהם / כמוהן
Notice the parallel between אליהם and עליהם. Both contain the yod seen in endings on plural nouns, even though the preposition itself has no grammatical number. By contrast, בו and לו rhyme. The forms of מן and כמו deserve separate practice. Say the complete clause, for example קיבלתי ממנה מכתב (I received a letter from her), then switch the sender to “them.”
?Replace את דנה in ראיתי את דנה. Write the whole sentence.|ראיתי אותה|Do not repeat את.
?Write “with us” using the אית series.|איתנו|The plural ending represents the speaker’s group.
?Write “about them” for a group of women.|עליהן|Use the third-person feminine plural.
!Translate “I spoke with him about her” and swap the participants.|דיברתי איתו עליה. דיברתי איתה עליו.|The role markers remain fixed. Each suffix must change independently.
@Existence, location and possession|What is the grammatical difference between a missing book and a book you do not own?
:Introduce a referent or locate a known one
Use יש to introduce existence. Its ordinary present negative counterpart is אין. Neither changes with the number of things introduced. For a known subject and its location, a simple nonverbal clause is usually sufficient. The information being requested determines the choice.
=יש ספרים על השולחן.|yesh sfarim al hashulchan|There are books on the table.|What is there?
=הספרים על השולחן.|hasfarim al hashulchan|The books are on the table.|Where are the books?
=אין ספרים על השולחן.|en sfarim al hashulchan|There are no books on the table.|Existence in that location is denied.
=הספרים לא על השולחן.|hasfarim lo al hashulchan|The books are not on the table.|The books may be somewhere else.
:Add a possessor with ל
Possession follows the same pattern. Place the possessor after יש or אין with ל. In the past and future, standard agreement is with the possessed item. Speech often uses an invariant singular, especially with a definite object marked by את. In formal writing prefer the agreeing model below with indefinite items.
|Time|Affirmative|Negative
|Now|יש לי מכונית|אין לי מכונית
|Past|הייתה לי מכונית|לא הייתה לי מכונית
|Future|יהיו לנו מכוניות|לא יהיו לנו מכוניות
Spoken יש לי את הספר means “I have the book,” often a particular known copy. This construction is one reason a rule learned for ordinary transitive verbs cannot simply be extended to every occurrence of את.
?Write “I have no time.”|אין לי זמן|Possession is negated with אין in the present.
?Write “she has two books.”|יש לה שני ספרים|The possessor is feminine, the counted noun masculine.
?Use standard agreement for “we had a car.”|הייתה לנו מכונית/היתה לנו מכונית|The car controls feminine singular.
!Ask whether a key exists in the room, then ask where the known key is.|יש מפתח בחדר? איפה המפתח?|The first introduces an indefinite item. The second presupposes it.
@Infinitives, obligation and possibility|Who is expected to act in a sentence with two verbs?
:The understood subject
An infinitive such as לכתוב (likhtov, to write) identifies an event without encoding its subject, tense or agreement. In a sequence with רוצה (wants), יכול (can) or צריך (needs), inflect the first word for the person described. The infinitive stays the same. Its object still follows the ordinary rules.
=היא רוצה לקרוא את הספר.|hi rotsa likro et hasefer|She wants to read the book.|She is both the person who wants and the person who reads.
=הם יכולים לבוא.|hem yekholim lavo|They can come.|Number is expressed on the modal.
=ביקשתי מדנה לחכות.|bikashti miDana lechakot|I asked Dana to wait.|Here the person asked is the one expected to wait. The governing verb matters.
:Personal and impersonal constructions
|Meaning|Personal|Impersonal
|Necessity|היא צריכה לצאת|צריך לצאת
|Possibility|היא יכולה להיכנס|אפשר להיכנס
|Permission|מותר לה להיכנס|מותר להיכנס
|Prohibition|אסור לה לצאת|אסור לצאת
The second pair of rows illustrates an important alternative. A person can be introduced by ל while מותר or אסור stays fixed. The two adjacent ל sounds in מותר לה לצאת belong to separate words. One marks a person and one starts the infinitive.
Compare לא צריך ללכת (there is no need to go) with אסור ללכת (one must not go). Negating necessity removes an obligation. Prohibiting an action creates one. A further contrast is רוצה לא ללכת (wants not to go) versus לא רוצה ללכת (does not want to go).
?Complete הן ___ לצאת using צריך.|צריכות|A personal predicate agrees in feminine plural.
?Write “one may enter” with מותר and להיכנס.|מותר להיכנס/מותר להכנס|No specified agent is required.
?Write “she is forbidden to leave” with אסור.|אסור לה לצאת|The person is introduced by ל.
!Translate “I want Dana to write” using a finite clause, then contrast “I want to write.” Use a female speaker.|אני רוצה שדנה תכתוב. אני רוצה לכתוב.|The first has an independent subject after ש. The second shares its subject with רוצה. Chapter 31 develops this contrast.
@Reading III · The rehearsal|Follow the pronouns through a change of plan.
:A room for the band
>לנועה יש להקה קטנה. היא מחפשת חדר לחזרה. לדני יש מפתח לאולם, אבל הוא לא מוצא אותו. נועה מתקשרת אליו. ״אפשר לבוא עכשיו?״ דני עונה, ״עוד לא. אין לי מפתח, אבל אני יכול לדבר עם המנהלת. היא מכירה אותי.״
*להקה • band / חזרה • rehearsal / אולם • hall / מחפשת • looks for / מתקשרת • calls / מכירה • knows, is acquainted with
~Noa has a small band. She’s looking for a rehearsal room. Dani has a key to the hall, but he can’t find it. Noa calls him. “Can we come now?” Dani answers, “Not yet. I don’t have a key, but I can speak with the manager. She knows me.”
:Resolve each relation
?Replace עם המנהלת with one word using the אית series.|איתה|The manager is the person spoken with.
?Make חדר definite in היא מחפשת חדר. Write the complete clause.|היא מחפשת את החדר|The direct object now needs את as well as the article.
!What does אותו refer to? Give a grammatical clue and a contextual clue.|The key. Both מפתח and אולם are masculine, but the lost item that would let everyone in is the key.|Gender alone leaves two candidates. The following dialogue resolves the reference.
!Why can “we” appear in the translation of אפשר לבוא עכשיו although it is absent in Hebrew?|The construction is impersonal. Noa is asking on behalf of the band.|“Can I come now?” is also a reasonable translation if she is coming alone.
!Rewrite Dani’s response as a message from two women. Retain the manager as the final subject.|עוד לא. אין לנו מפתח, אבל אנחנו יכולות לדבר עם המנהלת. היא מכירה אותנו.|Check לנו, אנחנו, יכולות and אותנו. The infinitive and the manager’s agreement remain unchanged.`,
`@Past tense · person in the ending|How can one Hebrew word express “we wrote”?
:A stem plus an ending
Start with the third-person masculine singular past, the citation form used in many Hebrew dictionaries. For כתב (katav, he wrote), the consonants identify the root. Add personal endings to the past stem. Before vowel-initial endings the last stem vowel often disappears, as in katva. Before ti it remains, as in katavti. The forms below use everyday pronunciation. More formal pronunciation may shift stress and reduce a vowel before tem and ten.
|Person|Singular|Plural
|First|כתבתי • katavti|כתבנו • katavnu
|Second m.|כתבת • katavta|כתבתם • katavtem
|Second f.|כתבת • katavt|כתבתן • katavten
|Third m.|כתב • katav|כתבו • katvu
|Third f.|כתבה • katva|כתבו • katvu
:Pronouns, tense and discourse
The first- and second-person endings often allow the subject pronoun to be omitted. Restore it for contrast, emphasis or clarity. In third person an explicit subject is common, especially when introducing a new person. A continuing subject may be omitted in coordinated predicates. Past tense also covers many English present perfect translations.
=כבר כתבתי לו.|kvar katavti lo|I’ve already written to him.|The ending identifies the writer. לו identifies the recipient.
=אני כתבתי, ואת ערכת.|ani katavti, ve’at arakht|I wrote, and you edited.|Two overt pronouns establish a contrast.
=דנה קראה את המכתב וענתה מיד.|Dana kar’a et hamikhtav ve’anta miyad|Dana read the letter and replied immediately.|The two past predicates share Dana as their subject.
With an unpointed word such as כתבה, consider both a verb (katva, she wrote) and a noun (katava, article). In היא כתבה כתבה, both readings appear in sequence.
?Write “we wrote” without a pronoun.|כתבנו|The ending נו carries first plural.
?Write “you wrote” to several women, without a pronoun.|כתבתן|The careful feminine plural ending is תן.
?Change הוא למד to “they studied” with הם.|הם למדו|The common third plural ending is ו.
!Read כתבת aloud twice and describe the difference. Can plain spelling decide between the two?|Katavta addresses one man. Katavt addresses one woman.|The vowel under the last consonant distinguishes them in pointed writing. An overt subject or context resolves the bare form.
@Future tense · prefixes and endings|Who will write if all we see is תכתוב?
:Use both edges
The personal prefixes are א for first singular, נ for first plural, י for third masculine singular and ordinary third plural, and ת in the remaining common forms. Memorize the entire grid. Prefixes alone cannot tell you whether תכתוב addresses one man or describes one woman. Suffixes distinguish feminine singular addressees and plural groups.
|Person|Singular|Plural
|First|אכתוב • ekhtov|נכתוב • nikhtov
|Second m.|תכתוב • tikhtov|תכתבו • tikhtevu
|Second f.|תכתבי • tikhtevi|תכתבו • tikhtevu
|Third m.|יכתוב • yikhtov|יכתבו • yikhtevu
|Third f.|תכתוב • tikhtov|יכתבו • yikhtevu
:One pattern, more than one vowel
Pa’al includes an o class such as יכתוב and an a class such as ילמד (yilmad, he will learn). The infinitives לכתוב and ללמוד both have o, so do not predict the future from that vowel alone. Learn a future citation form with each new verb. In both classes, forms with suffixes often lose the stem vowel. Compare ילמד with ילמדו (yilmedu).
=מחר תכתוב דנה את הסיכום.|machar tikhtov Dana et hasikum|Tomorrow Dana will write the summary.|The postverbal subject rules out “you.”
=אתה תכתוב את הסיכום?|ata tikhtov et hasikum|Will you write the summary?|A masculine addressee is explicit.
=אני אכתוב לך בערב.|ani ekhtov lekha ba’erev|I’ll write to you tonight.|Use א for first singular in standard writing, even where speech sounds like י.
Older or elevated texts can distinguish a feminine plural with נה, as in תכתובנה. Ordinary Israeli Hebrew generally uses the plural forms in the table.
:Within Pa’al, learn the vowel class
|Infinitive|Past|Present|Future|Meaning
|לכתוב|כָּתַב|כּוֹתֵב|יִכְתֹּב|write
|ללמוד|לָמַד|לוֹמֵד|יִלְמַד|learn
|לישון|יָשַׁן|יָשֵׁן|יִישַׁן|sleep
Two verbs can share a past and present pattern but differ in the future. Compare yikhtov and yilmad. Do not infer the future vowel from the infinitive alone. The adjective-like present יָשֵׁן (yashen) is also distinct from the past יָשַׁן (yashan). Record four principal forms per new verb, then apply the person endings. For weak roots consult unit 6 before extending the pattern.
?Write “we will learn” as one word.|נלמד|First plural has נ and the stem vowel is a.
?Ask one woman “will you write?” using a single verb.|תכתבי|The second feminine singular combines ת and י.
?Complete הם ___ מחר with לכתוב.|יכתבו|The outer letters mark third plural.
!Give two different subjects for תדבר and translate each sentence.|היא תדבר means she will speak. אתה תדבר means you will speak.|The ambiguity recurs across binyanim. A subject phrase supplies the missing features.
@Commands, prohibitions and invitations|How do you ask someone to act without predicting the future?
:Choose the force as well as the form
An imperative directly addresses a listener. A future form can function as an instruction too. The choice depends on the verb, social situation and tone. Short imperatives such as בוא (come), קח (take) and שב (sit) are extremely common. A full positive imperative may sound more formal than the future with other verbs. בבקשה softens either construction.
|Audience|Imperative|Future as request|Negative request
|One man|כתוב|תכתוב|אל תכתוב
|One woman|כתבי|תכתבי|אל תכתבי
|Several people|כתבו|תכתבו|אל תכתבו
:Negate a directive correctly
Use אַל followed by the relevant future form for a direct prohibition. לא with the future usually denies a prediction, although a speaker with authority can use it to issue a stern order. Public signs often use a different construction, אין plus the infinitive. A first-person plural future can suggest joint action.
=אל תפתחי את החלון.|al tiftekhi et hachalon|Don’t open the window.|One female addressee.
=אין להיכנס.|en lehikanes|No entry.|The rule applies to anyone who sees the notice.
=בואו נתחיל.|bo’u natchil|Let’s begin.|The audience is plural. The next verb includes the speaker.
Some infinitives supply neutral instructions in recipes or notices, as in להוסיף מים (add water). The past plural כתבו (katvu) and the positive imperative כתבו (kitvu) look alike. A time expression or a vocative helps distinguish them.
?Turn תכתבי into a negative request.|אל תכתבי|Keep the future form after אל.
?Write “come!” to several people using the short command.|בואו|The plural ending is ו.
?Write the standard impersonal “no entry” sign.|אין להיכנס/אין להכנס|אין plus the infinitive makes a public prohibition.
!Give three versions of “sit down” for one woman, including an invitation rather than an order.|שבי. תשבי בבקשה. את רוצה לשבת?|Imperative, future softened with please, and a question about willingness. Politeness also depends on delivery.
@Time, aspect and להיות|How do you distinguish “she wrote,” “she was writing” and “she used to write”?
:Anchor descriptions in time
Present nonverbal clauses often lack an overt verb. Past and future normally require a form of להיות. That form bears person and time. A following adjective still agrees with the subject. In the table, second-person past forms for a man and a woman differ in pronunciation even where the spelling coincides.
|Person|Past|Future
|אני|הייתי • hayiti|אהיה • ehye
|אתה / את|היית • hayita / hayit|תהיה / תהיי
|הוא / היא|היה / הייתה|יהיה / תהיה
|אנחנו|היינו|נהיה
|אתם / אתן|הייתם / הייתן|תהיו
|הם / הן|היו|יהיו
:Choose a viewpoint
Aspect describes how a speaker presents the internal development of an event. Modern Hebrew does not regularly contrast a simple past and a separate progressive past. A past verb can be interpreted as ongoing when a second event interrupts it. With a participle, past היה often gives a habitual reading or, in a conditional setting, a hypothetical one.
=אתמול היא כתבה מכתב.|etmol hi katva mikhtav|Yesterday she wrote a letter.|A bounded event is a natural interpretation.
=היא כתבה כשהטלפון צלצל.|hi katva kshehatelefon tsiltsel|She was writing when the phone rang.|The time clause supplies the viewpoint.
=פעם היא הייתה כותבת כל ערב.|pa’am hi hayta kotevet kol erev|She used to write every evening.|The adverb and the compound predicate establish a past habit.
=אני גר כאן כבר שנה.|ani gar kan kvar shana|I’ve lived here for a year.|Continuing situations often use the present with כבר and a duration.
?Write “we were here” without a subject pronoun.|היינו כאן|A past location takes היה.
?Complete מחר היא ___ בבית with “will be.”|תהיה|Third feminine singular shares the second masculine form.
?Complete פעם הן היו ___ with the participle of לכתוב.|כותבות|The participle preserves feminine plural agreement.
!Contrast גרתי כאן שנתיים with אני גר כאן כבר שנתיים.|I lived here for two years. I have been living here for two years.|The present explicitly includes now. The past suggests a bounded residence without logically proving the speaker has left.
@What a verb requires|Why can the same English object correspond to three Hebrew constructions?
:Valency and lexical selection
Valency is the set of participants licensed by a predicate. A complement is selected by the verb, while an adjunct adds a circumstance such as time. A complement may be understood rather than said aloud. To learn a verb, record a whole frame, including its prepositions. English “wait for” and Hebrew לחכות ל illustrate why translating the preposition separately fails.
|Frame|With a name|With a pronoun
|לפגוש את • meet|פגשתי את נועה|פגשתי אותה
|לעזור ל • help|עזרתי לנועה|עזרתי לה
|לחכות ל • wait for|חיכיתי לנועה|חיכיתי לה
|להתקשר אל • call|התקשרתי אל נועה|התקשרתי אליה
|לסמוך על • trust|סמכתי על נועה|סמכתי עליה
|להקשיב ל • listen to|הקשבתי לנועה|הקשבתי לה
:Map one participant at a time
=נתתי לדנה את המפתח אתמול.|natati leDana et hamafteach etmol|I gave Dana the key yesterday.|Giver in the verb ending, recipient with ל, definite theme with את, optional time at the end.
=נתתי לה אותו.|natati la oto|I gave it to her.|Replace the two complements independently. The key is masculine.
=הוא סיפר לי על הנסיעה.|hu siper li al hanesi’a|He told me about the trip.|The topic takes על and the listener takes ל.
A change in frame can change the meaning of a verb. הוא שאל שאלה means he asked a question. הוא שאל ספר מהספרייה means he borrowed a book from the library. A dictionary gloss alone does not choose between them.
?Replace לנועה in חיכיתי לנועה with a pronoun. Write the clause.|חיכיתי לה|Keep ל when replacing its complement.
?Write “I trust her” with אני and סומך.|אני סומך עליה|The complement is introduced by על.
?Write “I helped him” without אני.|עזרתי לו|The Hebrew verb selects ל even though English has a direct object.
!Translate “I gave her the book yesterday.” Identify the optional time expression and replace the book with a pronoun.|נתתי לה את הספר אתמול. נתתי לה אותו אתמול.|אתמול is an adjunct. אותו replaces the whole definite object, including its marker.
@Reading IV · A letter that never left|Separate a past habit, an interruption, a promise and an instruction.
:Two drafts
>כשהיינו ילדים, היינו כותבים זה לזה כל שבוע. אתמול מצאתי במגירה מכתב ישן. באמצע המכתב כתבת לי, ״מחר אשלח לך את התמונות. אל תשכח לכתוב לי.״ חיכיתי לתמונות חודש שלם. עכשיו אני מבין למה הן לא הגיעו. הן עדיין בתוך המעטפה שעל השולחן שלך.
*זה לזה • to one another / מגירה • drawer / באמצע • in the middle / מעטפה • envelope / עדיין • still / בתוך • inside
~When we were children, we used to write to each other every week. Yesterday I found an old letter in a drawer. In the middle of it you wrote to me, “Tomorrow I’ll send you the photos. Don’t forget to write to me.” I waited for the photos for a whole month. Now I understand why they never arrived. They are still inside the envelope on your desk.
:Follow the narrator
!Compare the functions of היינו in the opening clause and the following one.|The first links “we” to the noun children in past time. The second combines with a participle for habitual action.|The repeated time phrase כל שבוע supports the habitual interpretation.
?Replace את התמונות in אשלח לך את התמונות with a pronoun. Write the clause.|אשלח לך אותן|תמונות is feminine plural, and the recipient remains unchanged.
?Change אל תשכח לכתוב לי to address one woman.|אל תשכחי לכתוב לי|Use the feminine future after אל and keep the infinitive fixed.
!Can the form כתבת identify the sex of the writer? What can you infer about the narrator?|The unpointed verb allows either addressee. The narrator is addressed with תשכח and uses masculine מבין.|Keep the writer of the older letter distinct from the speaker quoting it.
!Compose a reply in Hebrew with a reason for the delay, a promise and one negative request.|לא מצאתי את הכתובת שלך. מחר אשלח לך את התמונות. אל תדאג.|Make the reason past, mark a first-person promise with א and use אל with a second-person future.`,
`@Nif’al · passive and change of state|Can a door open without a grammatical agent?
:Recognize a family across tenses
The names of the seven binyanim use the conventional root פ ע ל. Imagine replacing those three slots with the consonants of an actual root. In Pa’al, פתח (patach) means “opened something.” In Nif’al, נפתח (niftach) can mean “was opened” or simply “opened.” The entity undergoing change becomes the subject. This reduces the number of participants the clause requires.
|Form|Write • כ־ת־ב|Be written • כ־ת־ב
|Past, he|כָּתַב • katav|נִכְתַּב • nikhtav
|Present, m. sg.|כּוֹתֵב • kotev|נִכְתָּב • nikhtav
|Future, he|יִכְתֹּב • yikhtov|יִכָּתֵב • yikatev
|Infinitive|לִכְתֹּב • likhtov|לְהִכָּתֵב • lehikatev
The נ is visible in past and present but normally disappears in the future and infinitive. In the latter forms a dot in the first root letter often records the historical assimilation. Plain modern spelling gives ייכתב and להיכתב.
:Meaning comes from the whole construction
=העורכת פתחה את הדלת.|ha’orekhet patcha et hadelet|The editor opened the door.|The editor is the agent.
=הדלת נפתחה פתאום.|hadelet niftekha pit’om|The door opened suddenly.|The door is the subject. No external agent is asserted.
=הדלת נפתחה על ידי השומר.|hadelet niftekha al yedey hashomer|The door was opened by the guard.|An expressed agent supports a passive reading.
Other Nif’al verbs are lexical. נכנס means entered, נשאר means stayed, and נפגש can describe reciprocal meeting. Do not supply a hidden “by someone” automatically.
?Change המכתב נכתב into the future. Write the whole clause.|המכתב ייכתב/המכתב יכתב|The future stem lacks an overt נ.
?Write “the doors opened” using דלתות and נפתח.|הדלתות נפתחו|The new subject is plural.
?Supply the infinitive of נפגש.|להיפגש/להפגש|The infinitive begins with lehi, despite the past נ.
!Offer two interpretations of החלון נסגר and force one with an agent phrase.|The window closed or was closed. החלון נסגר על ידי השומר.|The phrase identifies the guard as the person who closed it. Without that phrase the change may be spontaneous.
@Pi’el and Pu’al · action and undergoer|What is the difference between learning, teaching and being taught?
:Do not infer intensity
Compare למד (lamad, learned) with לימד (limed, taught). The second verb can introduce a learner and a topic. This is a shift in participant structure. Other Pi’el verbs have no useful everyday Pa’al partner. דיבר means spoke and שילם means paid. Treat the binyan as a morphological family with recurring relationships, not a universal instruction to intensify a meaning.
|Form|Pi’el • arrange|Pu’al • be arranged
|Past, he|סִדֵּר • sider|סֻדַּר • sudar
|Present, m. sg.|מְסַדֵּר • mesader|מְסֻדָּר • mesudar
|Future, he|יְסַדֵּר • yesader|יְסֻדַּר • yesudar
|Infinitive|לְסַדֵּר • lesader|No ordinary productive form
:Derive an event passive
Begin with an active clause. Promote its object to subject and remove את. Change the verb pattern, keep time constant and make the new subject control agreement. The active subject can be omitted. If needed, reintroduce it with על ידי. A transitive frame is crucial. The existence of a Pi’el form alone does not guarantee a matching usable passive.
=העובדת סידרה את החדרים.|ha’ovedet sidra et hachadarim|The employee arranged the rooms.|Feminine singular agent.
=החדרים סודרו בבוקר.|hachadarim sudru baboker|The rooms were arranged in the morning.|The past plural is chosen from the rooms.
=החדרים מסודרים.|hachadarim mesudarim|The rooms are tidy.|Without an event context a participle can describe a property.
In ordinary spelling, ו often makes the Pu’al vowel visible. Compare סידר and סודר. A typical passive infinitive can instead be paraphrased by a finite clause such as צריך שיסדרו את החדר (someone needs to tidy the room).
?Write “he teaches” with the root ל־מ־ד.|מלמד|Pi’el present adds מ.
?Use past Pu’al for “the room was arranged.”|החדר סודר|The subject no longer takes את.
?Fill החדרים ___ מחר with the Pu’al future of סידר.|יסודרו|Future plural, with the u vowel of the passive.
!Convert העורכת פרסמה את המכתבים to a Pu’al passive. Which features of the new subject must the verb express?|המכתבים פורסמו.|The letters are now the subject. The past marks third-person plural here without distinguishing gender. The object marker disappears.
@Hif’il and Huf’al · causation|How does “she entered” become “she brought someone in”?
:Adding a cause
Hif’il often introduces a cause or causer. Compare הילד נכנס (the child entered) with דנה הכניסה את הילד (Dana brought the child in). The child still moves, but becomes the direct object of the causative verb. The relationship between נכנס and הכניס crosses Nif’al and Hif’il.
|Form|Hif’il • invite|Huf’al • be invited
|Past, he|הִזְמִין • hizmin|הֻזְמַן • huzman
|Present, m. sg.|מַזְמִין • mazmin|מֻזְמָן • muzman
|Future, he|יַזְמִין • yazmin|יֻזְמַן • yuzman
|Infinitive|לְהַזְמִין • lehazmin|No ordinary productive form
The regular Hif’il past has two important stems. Compare הזמין and הזמינה with הזמנתי (hizmanti) and הזמנו (hizmanu). Before many personal endings, the long i of the citation form gives way to a. The corresponding present feminine often ends in a, as in מזמינה.
:Reverse the perspective
=הזמנו את המרצה.|hizmanu et hamartse|We invited the lecturer.|The active stem has lost the long i.
=המרצה הוזמן לכנס.|hamartse huzman lakenes|The lecturer was invited to the conference.|Huf’al suppresses the inviter. The destination stays.
=היא הזמינה קפה.|hi hizmina kafe|She ordered coffee.|The object selects a different lexical sense.
Not every Hif’il denotes a transparent cause. הבין means understood and התחיל means began. The prefix ה alone cannot identify a binyan. Inspect the present and infinitive as well.
?Write “I invited” as one word.|הזמנתי|Use hizman before ti.
?Write “she invites” as one word.|מזמינה|The regular feminine participle takes a.
?Fill האורחות ___ מחר with the passive future of הזמין.|יוזמנו|The guests are the recipients of invitations.
!Use the root כ־נ־ס to describe a student entering and then a teacher letting the student in.|התלמיד נכנס. המורה הכניסה את התלמיד.|Here the teacher is female. The student changes from subject to direct object.
@Hitpa’el · self, reciprocity and lexical meaning|How can the same pattern describe getting dressed, corresponding and regretting?
:Read the prefix across the paradigm
The usual Hitpa’el sequence is הת in the past, מת in the present, ית in the third-person masculine singular future and להת in the infinitive. In the last form the initial ל belongs to the infinitive. The ת is part of the pattern. A verb beginning with ת in isolation could instead contain a root consonant or a personal future prefix.
|Meaning|Past|Present|Future|Infinitive
|Dress oneself|התלבש|מתלבש|יתלבש|להתלבש
|Correspond|התכתב|מתכתב|יתכתב|להתכתב
|Regret|התחרט|מתחרט|יתחרט|להתחרט
:Account for changes in consonant order
When the first root consonant is a sibilant, the ת may exchange positions with it. Compare the root ס־ד־ר with הסתדר (histader, managed or worked out). The first radical ס appears before ת. With צ the corresponding consonant is ט, as in הצטרף (hitstaref, joined). With ז it can appear as ד, as in הזדקן (hizdaken, grew old). These are systematic changes, not extra radicals.
=הילדה מתלבשת לבד.|hayalda mitlabeshet levad|The girl dresses herself.|The actor also undergoes the action.
=אנחנו מתכתבים כל שבוע.|anachnu mitkatvim kol shavua|We correspond every week.|The group contains both participants.
=הצטרפתי לקבוצה.|hitstarafti lakvutza|I joined the group.|The lexical complement is introduced by ל.
Hitpa’el can also indicate a change of state, as in התקרר (cooled down). Ask what participants the verb licenses before describing it as reflexive.
?Give the three root consonants of הסתדר, without separators.|סדר|Undo the exchange of ס and ת.
?Complete הן ___ with the present of להתלבש.|מתלבשות|Replace הת with מת and add feminine plural ות.
?Give the infinitive of הצטרף.|להצטרף|The altered sequence צט persists.
!Explain why “he regretted himself” is a poor translation of הוא התחרט.|The usual English equivalent is “he regretted it” or “he changed his mind.”|The pattern alone does not introduce a reflexive object. Context supplies what was regretted.
@Voice, results and event nouns|When does “closed” describe an event and when does it describe a state?
:Compare three structures
Voice changes how participants map onto grammatical roles. A result expression describes a state that can persist after an event. In the Pa’al family a frequent result pattern is katul, as in סגור (closed), כתוב (written) and שבור (broken). Agreement follows the noun described. An active verb and a passive or result adjective are different grammatical choices even if English uses the same word.
=השומר סגר את השער בשמונה.|hashomer sagar et hasha’ar bishmone|The guard closed the gate at eight.|An agent acts at a particular time.
=השער נסגר בשמונה.|hasha’ar nisgar bishmone|The gate closed at eight.|The transition is located in time.
=השער היה סגור במשך שעה.|hasha’ar haya sagur bemeshekh sha’a|The gate was closed for an hour.|The state lasts. The sentence need not identify when the change occurred.
:Name the event
A שם פעולה is an action noun. It can take an article, enter a construct chain and serve as a subject. An infinitive still behaves like a verb in its choice of objects. Compare לכתוב את הדוח (to write the report) with כתיבת הדוח (writing of the report). The first has את. The second puts the event noun into construct form.
|Family|Verb|Event noun|Meaning
|Pa’al|כתב|כתיבה|writing
|Nif’al|נכנס|כניסה|entry
|Pi’el|סידר|סידור|arrangement
|Hif’il|הזמין|הזמנה|invitation or order
|Hitpa’el|התכתב|התכתבות|correspondence
Nominalizations can hide agency. הזמנת המנהל can describe the manager’s order or the act of inviting the manager. Expanding to a clause forces a decision about who did what.
?Replace לכתוב את הדוח with a two-word construct phrase.|כתיבת הדוח/כתיבת הדו״ח|The feminine ending changes to ת.
?Complete הדלתות היו ___ using the result adjective סגור.|סגורות|The adjective agrees with feminine plural.
?Give the action noun for התכתב.|התכתבות|The pattern often forms an action noun in ut.
!A sign reads השער סגור. Can you infer that the guard closed it this morning? Give a sentence that would assert that.|No. השומר סגר את השער הבוקר.|The sign asserts a present state only. The active clause adds an agent and event time.
@Reading V · Opening night|Separate the work people did from the results visitors encounter.
:A small exhibition
>ביום ראשון הזמינו את האמנים לתערוכה. ביום שני סידרו העובדים את האולם. בערב נפתחו הדלתות, אבל אחד החדרים נשאר סגור. המבקרים התאספו ליד הכניסה. רק אחרי שעה הודיעה המנהלת שהחדר הוכן לקהל.
*אמן • artist / תערוכה • exhibition / מבקרים • visitors / התאספו • gathered / הודיעה • announced / הוכן • was prepared / קהל • public
~On Sunday the artists were invited to the exhibition. On Monday the staff arranged the hall. In the evening the doors opened, but one room remained closed. The visitors gathered near the entrance. Only an hour later did the manager announce that the room had been prepared for the public.
:Track the missing agents
!Why does the English opening use a passive when the Hebrew uses an active verb?|הזמינו is an active third-person plural with no named subject.|English can preserve the unnamed agent by placing the artists in subject position.
?Rewrite הזמינו את האמנים לתערוכה using Huf’al.|האמנים הוזמנו לתערוכה|The promoted definite subject loses את.
?Change סידרו העובדים את האולם to a passive clause without the staff.|האולם סודר|Pu’al agrees with the singular hall.
!Compare נפתחו with נשאר סגור. Which establishes a change?|נפתחו reports the transition. נשאר סגור reports the persistence of a state.|נשאר itself is a Nif’al verb and סגור is a result adjective.
!Write a notice announcing the next exhibition. Include an event noun, one future passive and a time.|פתיחת התערוכה ביום שני. האולם ייפתח בשמונה. כל האורחים יוזמנו מראש.|The opening is named with a construct phrase. The two future forms illustrate Nif’al and Huf’al.`,
`@Final ה and final א|Why do רוצה and רוצה sometimes sound different in the very same sentence?
:Compare slots across the paradigm
A weak root has a consonant whose behavior changes across forms. Classify the binyan and the root type separately. A verb can be both Pa’al and final ה. The final letter ה of many citation forms marks a vowel, and the stem changes before endings. Learn the sequence, not a rule to delete the last letter everywhere.
|Slot|Want|Build|Read
|Infinitive|לרצות • lirtsot|לבנות • livnot|לקרוא • likro
|Present m.|רוֹצֶה • rotse|בּוֹנֶה • bone|קוֹרֵא • kore
|Present f.|רוֹצָה • rotsa|בּוֹנָה • bona|קוֹרֵאת • koret
|He / she did|רצה / רצתה|בנה / בנתה|קרא / קראה
|I did|רציתי|בניתי|קראתי
|He will|ירצה|יבנה|יקרא
|They will|ירצו|יבנו|יקראו
:Recover the final radical
Compare בנה with בניתי. The yod marks the i before the first-person ending. In בנתה the sequence ta identifies third feminine singular within this class. A final alef generally stays visible as in קראתי and קראה. The final ה and final א groups therefore cannot be merged simply because neither final letter is normally pronounced as a consonant.
=הוא רוצה לקרוא והיא רוצה לכתוב.|hu rotse likro vehi rotsa likhtov|He wants to read and she wants to write.|The two participles are identical in unpointed print.
=היא ראתה את הבית שבנינו.|hi ra’ata et habayit shebaninu|She saw the house we built.|ראה contains a middle א but belongs here because it ends in ה.
The infinitive לראות and the forms ראיתי, ראתה, יראה make a useful set. Do not confuse לראות (to see) with להראות (to show).
?Change בנה to “I built.”|בניתי|The stem alternates before ti.
?Write “she read” using the verb alone.|קראה|Retain the root alef.
?Write “they will want.”|ירצו|The plural ending replaces the final ה.
!Explain both readings of אני רוצה and resolve them without changing רוצה.|Ani rotse or ani rotsa. Add אני עייף or אני עייפה as a second clause.|The first-person pronoun and the unpointed participle each leave gender unresolved. The adjective settles it.
@Hollow roots · the middle vowel|Why do some verbs seem to have only two consonants?
:Reconstruct a family
In the traditional analysis of hollow verbs, the middle radical is often ו or י. The vowel between the two stable consonants varies. Compare קם, לקום and יקום. Learn at least one form with a personal suffix. For this group the third masculine past and the masculine present can coincide. Context supplies the time.
|Meaning|Infinitive|Present m. / f.|Past I|Future he
|Rise|לקום • lakum|קם / קמה|קמתי|יקום
|Return|לשוב • lashuv|שב / שבה|שבתי|ישוב
|Sing|לשיר • lashir|שר / שרה|שרתי|ישיר
|Put|לשים • lasim|שם / שמה|שמתי|ישים
|Run|לרוץ • laruts|רץ / רצה|רצתי|ירוץ
:Test time by changing the subject
=הוא קם בשש.|hu kam beshesh|He gets up at six, or he got up at six.|One written and spoken form permits two time readings.
=אתמול קמתי בשש.|etmol kamti beshesh|Yesterday I got up at six.|The first-person past ending removes the ambiguity.
=כל בוקר אני קם בשש.|kol boker ani kam beshesh|Every morning I get up at six.|The pronoun plus participle makes the habit explicit.
In Hif’il, compare הבין (understood), מבין (understands), הבנתי (I understood), יבין (he will understand) and להבין (to understand). In these forms initial he or mem belongs to the pattern. The middle vowel is just as important as the visible prefixes.
?Write “we sang” without a pronoun.|שרנו|The short past stem is שר.
?Write “she will put” from לשים.|תשים|The future keeps the i vowel.
?Write “I understood” from להבין.|הבנתי|The citation form הבין changes before ti.
!Give two different verbs and meanings for רצה using vowels or Latin letters.|Ratsa, he wanted, from לרצות. Ratsa can also be she runs or ran, from לרוץ.|Stress can help in speech. Compare raTSA for “he wanted” with RATsa, for “she runs.” Surrounding agreement is stronger evidence in print.
@Initial נ and י · disappearing consonants|How do ישב and לשבת belong together?
:Recover what the spelling conceals
In some verbs an initial nun assimilates to a following consonant. It may be visible in the past or participle and absent in a future form. Compare נפל (nafal) with ייפול (yipol). The dagesh in pointed יִפֹּל marks the history of the missing nun. Ordinary pronunciation need not double the p. The written yod in ייפול is not the root consonant נ.
|Meaning|Past he|Present m.|Future he|Infinitive
|Fall|נפל|נופל|ייפול|ליפול
|Travel|נסע|נוסע|ייסע|לנסוע
|Sit|ישב|יושב|ישב • yeshev|לשבת
|Go out|יצא|יוצא|יצא • yetse|לצאת
|Go down|ירד|יורד|ירד • yered|לרדת
:Use the whole row
Initial-yod verbs such as ישב can lose the initial consonant in the infinitive and acquire a final ת. That tav cannot be a root consonant if the other forms consistently end with ב. Compare לכתוב, whose final bet also appears in כתב. Distinguish a pattern by examining more than one form.
=אתמול הוא יָשַׁב ליד החלון.|etmol hu yashav leyad hachalon|Yesterday he sat by the window.|Past with a clear time anchor.
=מחר הוא יֵשֵׁב לידי.|machar hu yeshev leyadi|Tomorrow he’ll sit next to me.|The bare spelling ישב is identical.
=היא רוצה לנסוע לבד.|hi rotsa linsoa levad|She wants to travel alone.|Here the infinitive retains nun. Compare ליפול.
?Write the infinitive of ירד.|לרדת|The initial yod is absent.
?Write “he will fall” in full spelling.|ייפול|Compare נפל in the past.
?Change יצא to “I went out.”|יצאתי|The final alef remains before the ending.
!Read הוא יצא מחר and הוא יצא אתמול. What changes apart from the time adverb?|Yetse in the first. Yatsa in the second.|The vowels identify different tenses despite identical consonants. The root also belongs to the final-alef class.
@Gutturals, repeated radicals and longer roots|What breaks when the regular three-consonant model is applied mechanically?
:Vowels near gutturals
The traditional gutturals א ה ח ע resist some patterns of doubling and can favor a vowels or short compound vowels. Modern speakers vary in their realization of the consonants, but older alternations remain in the words. Compare כותבת (kotevet) with שומעת (shoma’at). In the masculine singular שׁוֹמֵעַ the extra a is heard before the final guttural in careful pronunciation. This is called a furtive patach.
|Meaning|Past|Present m.|Present f.|Future he
|Hear|שמע|שומע|שומעת|ישמע
|Open|פתח|פותח|פותחת|יפתח
|Work|עבד|עובד|עובדת|יעבוד
|Defend|הגן|מגן|מגינה|יגן
:Ask how many radicals the family supports
In a geminate root the last two radicals are identical. The Hif’il family הגן, להגן, הגנתי is traditionally analyzed with ג־נ־נ. Compare the noun הגנה. Two identical underlying positions can surface as one written consonant. Do not double the final letter mechanically when adding an ending.
Longer roots move in the opposite direction. Four-consonant formations often use Pi’el-like patterns. In טלפן, מטלפן and לטלפן all four consonants ט ל פ נ belong to the base. A productive modern lexicon needs room for borrowed material as well as inherited roots.
=היא פותחת חלון.|hi potachat chalon|She opens a window.|Compare masculine פותח, poteach.
=הוא הגן על ההחלטה.|hu hegen al hahachlata|He defended the decision.|Keep על with the verb. The first ה is part of the pattern.
?Complete היא ___ מוזיקה with the present of לשמוע.|שומעת|The final ayin produces the shoma’at pattern.
?Write “I defended” using the ordinary past of להגן.|הגנתי|A single nun appears before ti.
?Give the four root letters in מטלפן without separators.|טלפן|The participle prefix is מ and the final nun takes its final shape.
!Compare לשמוע and להקשיב in two complete sentences.|אני שומע את המוזיקה. אני מקשיב למוזיקה.|Hearing a definite sound takes את. Deliberate listening selects ל. Related meanings do not force identical frames.
@Irregular verbs as complete lexical entries|What is the smallest useful set of forms to memorize for a difficult verb?
:Use principal parts
A principal part is a form chosen because it reveals something other forms conceal. For high-frequency verbs record the infinitive, masculine present, past citation form, first-person past, future and familiar command. For a verb of transfer add the participant frame. Guessing one form from another is least reliable precisely where several weak consonants interact.
|Meaning|Infinitive|Now m.|He did|I did|He will|Command m.
|Go|ללכת|הולך|הלך|הלכתי|ילך|לך
|Come|לבוא|בא|בא|באתי|יבוא|בוא
|Give|לתת|נותן|נתן|נתתי|ייתן|תן
|Take|לקחת|לוקח|לקח|לקחתי|ייקח|קח
|Bring|להביא|מביא|הביא|הבאתי|יביא|הבא
|Do|לעשות|עושה|עשה|עשיתי|יעשה|עשה
:Read strategically
The infinitive לתת hides both nuns of the traditional root נ־ת־נ. In נתתי only the first is visible. In ייתן the final one survives. With לקחת the ל in לקח is a root letter, even though ל normally signals the infinitive. Compare the command קח and the future ייקח. Do not treat every initial ל as a detachable prefix.
=תני לי את הספר.|tni li et hasefer|Give me the book.|The addressee is feminine. The recipient is the speaker.
=לקחתי אותו מהספרייה.|lakachti oto mehasifriya|I took it from the library.|Source with מ, theme with אותו.
=מחר אביא אותו לכיתה.|machar avi oto lakita|Tomorrow I’ll bring it to class.|First-person future, with a destination.
?Write “I gave” as one verb.|נתתי|The n of נתן does not appear immediately before ti.
?Tell a group to take something with the short imperative alone.|קחו|The initial lamed is absent.
?Write “we will go” from ללכת.|נלך|The prefix נ marks first plural.
!Translate “I took the key from her and gave it to him.” Identify source, object and recipient.|לקחתי ממנה את המפתח ונתתי לו אותו.|ממנה is the source. את המפתח becomes אותו, and לו is the recipient. Both verbs identify a first-person actor.
@Reading VI · A missed train|Recover the time and root of each short verb before translating.
:The journey
>אתמול קמתי מאוחר. רצתי לתחנה, אבל הרכבת כבר יצאה. ישבתי על ספסל וכתבתי לאחותי. היא ענתה, ״שב שם. אבוא לקחת אותך.״ אחרי עשר דקות ראיתי אותה ליד הכניסה. בדרך הביתה היא שאלה, ״מתי תקום מחר?״
*מאוחר • late / ספסל • bench / אחרי • after / דקות • minutes / בדרך • on the way / הביתה • homeward
~Yesterday I got up late. I ran to the station, but the train had already left. I sat on a bench and wrote to my sister. She replied, “Sit there. I’ll come get you.” Ten minutes later I saw her by the entrance. On the way home she asked, “When will you get up tomorrow?”
:Reverse the journey
?Give the infinitive behind רצתי.|לרוץ|“I wanted” would be רציתי, with a yod before the personal ending.
?Replace שב שם with the short imperative addressed to one woman.|שבי שם|The verb belongs to ישב. The feminine command ends in i.
?Change ראיתי אותה to “we saw her.”|ראינו אותה|The subject changes while the direct object remains feminine singular.
!Explain the translation “had already left.” Is there a special pluperfect ending?|יצאה is an ordinary feminine past. כבר and the failed attempt to catch the train place the departure earlier.|Hebrew often makes the order recoverable from adverbs and discourse.
!Retell the first two sentences as tomorrow’s plan, starting מחר. Then add what you will do if the train leaves early.|מחר אקום מוקדם וארוץ לתחנה. אם הרכבת תצא מוקדם, אשב על ספסל ואכתוב לאחותי.|Check the first-person א forms against the feminine train. Chapter 35 explains open conditions.`,
`@Statements and embedded questions|How do you preserve a speaker’s meaning when the speaker, place and time change?
:From a sentence to a complement
A complement fills a slot licensed by a word. Compare ידעתי את התשובה (I knew the answer) with ידעתי שהיא תבוא (I knew she would come). A whole finite clause, with its own tense and subject, can supply the content of knowledge. Attach ש directly to its first written word. Do not insert an object marker before this content clause.
|Frame|Hebrew|Meaning
|Statement|הבנתי שהוא בא|I understood that he was coming
|Yes or no|שאלתי אם הוא בא|I asked whether he was coming
|Unknown detail|שאלתי מתי הוא בא|I asked when he was coming
|Formal alternative|בדקתי האם הוא בא|I checked whether he was coming
:Whose tomorrow?
=ביום ראשון אמרה רות, ״מחר אשלח לך את הקובץ.״|beyom rishon amra Rut, makhar eshlakh lekha et hakovets|On Sunday Ruth said, “Tomorrow I’ll send you the file.”|She is speaking to me, a man. Her verb is first person.
=רות אמרה שהיא תשלח לי את הקובץ למחרת.|Rut amra shehi tishlakh li et hakovets lamokhorat|Ruth said she would send me the file the following day.|Reporting later, I change speaker to third person and recipient to first. The future can remain future relative to her promise.
English tense backshift is no mechanical guide. In הוא אמר שהוא גר בחיפה, the residence may be simultaneous with the statement. הוא אמר שהוא גר בעבר בחיפה makes an earlier residence explicit. For shared subjects compare רציתי לצאת (I wanted to leave) with רציתי שתצאי (I wanted you, a woman, to leave). The finite future after a wish need not assert a prediction.
?Embed האם היא כאן as a question after שאלתי using אם.|שאלתי אם היא כאן|Use one interrogative introducer. Do not add ש before אם.
?Combine ידעתי and הם חזרו with a content clause.|ידעתי שהם חזרו|Attach ש to the pronoun and keep the past.
!Noa asks you, a woman, ״איפה את עובדת?״ Report the question in your own voice, starting נועה שאלה אותי.|נועה שאלה אותי איפה אני עובדת.|Keep the question word. Shift second person to first and retain feminine agreement.
@Relative clauses and missing arguments|Why does the Hebrew for “the house I lived in” end in a pronoun?
:Reconstruct before combining
A relative clause modifies a noun called its head. Restore the head inside an independent clause to determine its role. Then prefix ש to the relative clause. Hebrew uses the same introducer for people, things and places. Literary אשר can serve the same function as a separate word.
|Underlying sentence|Noun with relative clause|Role
|האישה הגיעה|האישה שהגיעה|the woman who arrived • subject
|פגשתי את האישה|האישה שפגשתי|the woman I met • object
|דיברתי עם האישה|האישה שדיברתי איתה|the woman I spoke with • companion
|הבן של האישה הגיע|האישה שהבן שלה הגיע|the woman whose son arrived • possessor
:Gap or resumptive pronoun?
A subject normally leaves a gap. An ordinary direct object often does too, especially in edited prose. You will also hear הספר שקראתי אותו, with a pronoun referring back to the book. A selected preposition normally requires its inflected pronoun. English can strand “in” at the end of a clause. Hebrew normally says בו or בה, retaining both relation and reference.
=זה הבית שגרנו בו.|ze habayit shegarnu bo|This is the house we lived in.|Start with גרנו בבית. The preposition ב returns with a masculine singular suffix.
=אלה הערים שבהן גרנו.|ele hearim shebahen garnu|These are the cities in which we lived.|A more formal order places בהן immediately after ש. Agreement follows the feminine plural head even with its ים ending.
The article marks a definite head, not the word after ש. In הספרים שקניתי יקרים the main predicate יקרים agrees with הספרים. The intervening first-person verb belongs to the modifier.
?Complete האישה שדיברתי ___ using עם in its common אית form.|איתה/אתה|דיברתי עם requires a companion. The suffix refers to האישה.
?Join המכתבים and קיבלתי את המכתבים using an object gap.|המכתבים שקיבלתי|Remove the entire repeated object including את.
!Translate “The students whose teacher arrived are waiting.” Use masculine plural students and a female teacher.|התלמידים שהמורה שלהם הגיעה מחכים.|שלהם refers to the students. הגיעה describes the teacher. מחכים returns to the main subject.
@Time, sequence and purpose|Which event supplies the clock, and who controls the intended action?
:Locate the event
|Relation|Noun or infinitive|Finite clause
|Before|לפני הפגישה • before the meeting|לפני שנפגשנו • before we met
|After|אחרי הפגישה • after the meeting|אחרי שנפגשנו • after we met
|During|בזמן הפגישה • during the meeting|בזמן שדיברנו • while we spoke
|Until|עד הערב • until evening|עד שיגיע • until he arrives
|Purpose|כדי לנוח • in order to rest|כדי שתנוח • so that she can rest
כש introduces an event as a time frame. כשתגיע, נתחיל means “when you arrive, we’ll start.” English uses a present for a future arrival here. Hebrew can use future in both clauses. Compare מתי תגיע? (When will you arrive?) and אני יודע מתי תגיע (I know when you will arrive). Both ask for or specify a time. Neither uses the arrival as an adjunct setting the time of another action.
:Intention and control
=עצרתי כדי לצלם את הנוף.|atsarti kedei letsalem et hanof|I stopped to photograph the view.|The person who stopped is the understood photographer.
=עצרתי כדי שתוכלי לצלם את הנוף.|atsarti kedei shetukhli letsalem et hanof|I stopped so you could photograph the view.|A different participant, a woman, is expressed through תוּכְלִי. This is a purpose, so the sentence does not guarantee a photograph.
For a compact formal time clause, עם הגעתו means “upon his arrival.” Parse it as עם plus the event noun הגעה with a possessive ending. The suffix identifies the arriving person. Expand to כשהוא הגיע before translating.
?Use כש to join תגיעי and נתחיל in that order.|כשתגיעי נתחיל|The conjunction attaches to the future verb. A comma may separate the clauses.
?Change באנו כדי ללמוד to “We came so that they would learn,” keeping כדי.|באנו כדי שילמדו|The learners now have their own finite verb.
!Translate “Before we left, I closed the window so the children could sleep.” Explain the two subordinate verb forms.|לפני שיצאנו סגרתי את החלון כדי שהילדים יוכלו לישון.|יצאנו locates a past departure. יוכלו expresses the purpose at the time of closing. The infinitive shares its subject with יוכלו.
@Cause, consequence and concession|Did the rain explain the result or make it unexpected?
:Choose the logical relation first
|Relation|Construction|Example
|Cause with noun|בגלל + noun|נשארנו בגלל הגשם • We stayed because of the rain.
|Cause with clause|כי or מפני ש|נשארנו כי ירד גשם • We stayed because it rained.
|Result|לכן|ירד גשם, לכן נשארנו • It rained, so we stayed.
|Contrast|אבל or אך|ירד גשם, אבל יצאנו • It rained, but we went out.
|Concession with noun|למרות + noun|למרות הגשם יצאנו • Despite the rain, we went out.
|Concession with clause|אף על פי ש|אף על פי שירד גשם, יצאנו • Although it rained, we went out.
:Test the inference
A concession grants one proposition and cancels an expectation it creates. A contrast can simply juxtapose differences. אני שותה תה אבל הוא שותה קפה (I drink tea but he drinks coffee) need imply no surprise. In speech למרות ש is frequent for “although.” אף על פי ש is a safe choice in formal writing. Likewise בגלל ש is common in conversation, while מפני ש fits edited prose.
=הודיעו כי הכביש נסגר.|hodiu ki hakvish nisgar|They announced that the road had closed.|After a reporting verb formal כי may introduce content. The closure is the news.
=חזרנו כי הכביש נסגר.|khazarnu ki hakvish nisgar|We turned back because the road had closed.|After this motion verb the closure supplies a reason.
כדי ש presents an aim. כך ש often gives a consequence. Compare הנמכתי את הקול כדי שהילד יישן (I lowered my voice so the child would sleep) with הילד ישן, כך שיכולנו לדבר (the child was asleep, so we could talk).
?Replace כי ירד גשם in נשארנו כי ירד גשם with בגלל and the definite noun.|נשארנו בגלל הגשם|The preposition governs a noun phrase.
?Rewrite למרות הגשם יצאנו with אף על פי and ירד גשם.|אף על פי שירד גשם יצאנו|Attach ש to the verb introducing the conceded fact.
!Write two sentences with the same facts, “the fare rose” and “ridership increased.” Frame the second as a surprise, then give a possible reason for it without asserting certainty.|אף על פי שמחיר הנסיעה עלה, מספר הנוסעים גדל. ייתכן שיותר אנשים נסעו ברכבת כי נוספו תחנות.|The concession preserves both facts. ייתכן ש marks a conjecture and כי introduces its proposed explanation. Check both construct heads for singular agreement.
@Conditions, wishes and unreal alternatives|How do speakers distinguish a possibility from a world they are imagining?
:Two clauses, two commitments
An open condition leaves the truth of its premise unsettled. In אם יהיה זמן, נלך לים (if there is time, we will go to the beach), the future forms suit a particular plan. A generalization can take present forms, as in אם מחממים קרח, הוא נמס (if you heat ice, it melts). A past condition can be open too. אם הוא כבר יצא, נתקשר אליו means “if he has already left, we’ll call him.”
|Premise|Consequence|Reading
|אם תבואי|נשמח|If you come, we’ll be glad.
|אילו באת|היינו שמחים|If you came, we would be glad.
|אילו באת אתמול|היינו נפגשים|If you had come yesterday, we would have met.
|אלמלא הגשם|היינו יוצאים|Were it not for the rain, we would go out.
:Unreal time
With לו or אילו, a past form can mark distance from reality. The consequence often contains a past form of היה plus a participle agreeing with the subject. Time expressions distinguish missed past possibilities from imaginary present situations. A past auxiliary and participle can also express habit in a narrative. Find the surrounding condition before assigning “would.”
=אילו היה לי זמן, הייתי קוראת יותר.|ilu haya li zman, hayiti koret yoter|If I had time, I would read more.|זמן determines היה in the premise. The female speaker determines קוראת in the consequence.
=הלוואי שיכולתי להישאר.|halevai sheyakholti lehishaer|I wish I could stay.|A wish can stand without a consequence. Compare הלוואי שתצליחי, “I hope you succeed.”
Colloquial אם היה לי זמן is also common for a remote premise. אלמלא already contains a negative idea. Compare אלמלא העזרה שלך (without your help) with אילו עזרת לי (if you had helped me).
?Complete a female speaker’s consequence “I would travel” with היה and נוסעת.|הייתי נוסעת|The auxiliary identifies first person and the participle supplies gender.
?Make “If they arrive, we will start” with אם, להגיע and להתחיל.|אם הם יגיעו נתחיל/אם יגיעו נתחיל|Both events are future and open.
!A man says אילו ידעתי, הייתי נשאר בבית. Retell in the voice of two women. Then recast the plan as an open future condition.|אילו ידענו, היינו נשארות בבית. אם נדע, נישאר בבית.|Check the plural auxiliary, feminine plural participle and two first-person plural futures. Explain how the speaker’s commitment changes.
@Reading VII · The concert that moved|Separate a report, a reason, a concession and an unreal consequence.
:The organizers’ note
>ביום חמישי הודיעו המארגנים שההופעה תתקיים באולם שבו נפגשנו בשנה שעברה. אף על פי שהאולם קטן, הם בחרו בו מפני שיש בו פסנתר. שאלתי אם נשארו כרטיסים לאנשים שהזמנתי. המנהלת אמרה שתבדוק כשתגיע למשרד. אילו ידעתי על השינוי קודם, הייתי מתקשרת אליה בעצמי. עכשיו אני מחכה לתשובה כדי שאוכל להודיע לחברים שלי.
*מארגנים • organizers / הופעה • performance / אולם • hall / פסנתר • piano / שינוי • change / בעצמי • myself
~On Thursday the organizers announced that the performance would take place in the hall where we met last year. Although the hall is small, they chose it because it has a piano. I asked whether there were tickets left for the people I had invited. The director said she would check when she reached the office. Had I known about the change earlier, I would have called her myself. Now I am waiting for an answer so I can tell my friends.
:Follow the references
?Extract the two-letter pronoun with its preposition embedded in שבו.|בו|The masculine singular suffix resumes אולם. The same form after בחרו belongs to the verb’s selected complement.
?Turn שאלתי אם נשארו כרטיסים into the direct question starting האם.|האם נשארו כרטיסים|The plural past agrees with the postverbal subject.
?Change הייתי מתקשרת to a masculine singular speaker.|הייתי מתקשר|The auxiliary is unchanged. The participle identifies the narrator’s gender.
!Reconstruct the director’s exact promise in her own voice. Explain why there are two future verbs.|אבדוק כשאגיע למשרד.|Both verbs now have first-person prefixes. The second locates the first in future time.
!Write an alternative ending of at least four clauses. Make the tickets unavailable, concede the disappointment, suggest an alternative and state its purpose.|המנהלת אמרה שלא נשארו כרטיסים. אף על פי שהתאכזבנו, החלטנו להיפגש בבית כדי לשמוע יחד את ההקלטה.|Check reported negation, a full concession, plural agreement and shared-subject purpose.`,
`@Comparisons, degree and manner|What is being compared, and where is the standard of comparison?
:Three scales
|Relation|Pattern|Example
|Higher degree|יותר + adjective + מ|החדר הזה יותר גדול מהשני • This room is bigger than the second.
|Compact comparison|adjective + מ|החדר גדול מהמטבח • The room is larger than the kitchen.
|Equality|כמו or כ|היא גבוהה כמוני • She is as tall as I am.
|Lower degree|פחות + adjective + מ|הדרך פחות ארוכה משחשבתי • The route is less long than I thought.
|Extreme within a set|הכי or ביותר|הדרך הקצרה ביותר • the shortest route
The standard can be an entire clause. In העיר גדולה יותר ממה שזכרתי (the city is larger than I remembered), the memory supplies a baseline. The adjective still agrees with העיר. Compare spoken העיר הכי גדולה with formal העיר הגדולה ביותר. In predicate position היא הכי גדולה means “she is the biggest.”
:Adjectives versus adverbs
=הילדות רצות מהר.|hayeladot ratsot maher|The girls run fast.|מהר modifies the running and has no feminine plural ending.
=הילדות מהירות.|hayeladot mehirot|The girls are fast.|The adjective describes the girls and agrees with them.
=הן ענו בצורה ברורה יותר ממני.|hen anu betsura brura yoter mimeni|They answered more clearly than I did.|ברורה agrees with צורה (manner), not with the people answering.
A preposition and abstract noun can also express manner. בזהירות means carefully. Position can shift the degree word’s target. הרבה יותר יקר means much more expensive, while יקר מדי means too expensive for some purpose. טוב מאוד evaluates positively. טוב מדי can imply a problem.
?Make המכונית מהירה plural with the article retained on the subject only.|המכוניות מהירות|The predicate adjective agrees in feminine plural.
?Use ביותר to turn הדרך הקצרה into “the shortest route.”|הדרך הקצרה ביותר|ביותר follows the agreeing adjective.
!Translate “My sisters speak more slowly than I do, but their answers are clearer.” Identify the invariant form.|האחיות שלי מדברות יותר לאט ממני, אבל התשובות שלהן ברורות יותר.|לאט describes speaking. ברורות agrees with the feminine plural noun תשובות. The standard of the second comparison may be inferred.
@Negation, focus and quantifier scope|How many people stayed home if “not everyone came”?
:Test with a small world
Imagine three invitees. Two came. לא כולם באו is true. אף אחד לא בא is false. Now suppose none came. Both can be true, though the first is less informative. This method separates a logical entailment from a likely conversational inference.
|Hebrew|Interpretation|What is negated?
|לא כל הסטודנטים הגיעו|Not all students arrived.|universality
|אף סטודנט לא הגיע|No student arrived.|existence of an arrival
|לא ראיתי אף אחד|I saw nobody.|the seeing of any person
|עדיין לא סיימנו|We have not finished yet.|completion so far
|אנחנו כבר לא עובדים שם|We no longer work there.|continuation
:Concord and focus
In an ordinary negative verbal clause, אף אחד, שום דבר and אף פעם typically occur with לא. The two expressions cooperate in one negation. A short answer to מי הגיע? can simply be אף אחד. With possession, אין לי שום שאלה means “I have no question at all.” A question like יש לך משהו? uses a positive indefinite, “something” or “anything.”
=רק דנה קראה את המאמר.|rak Dana kar’a et hamaamar|Only Dana read the article.|Exclude other readers.
=דנה קראה רק את המבוא.|Dana kar’a rak et hamavo|Dana read only the introduction.|Exclude other sections. Moving רק changes the alternatives.
גם highlights an addition. אפילו marks it as unexpected. לא תמיד means “not always,” while אף פעם לא means “never.” Read the complete phrase before attaching a negative meaning to one word.
?Express “No one called” with אף אחד and התקשר.|אף אחד לא התקשר|The subject triggers masculine singular agreement and the predicate carries לא.
?Move רק in רק דנה קנתה ספר so the book is the only thing she bought.|דנה קנתה רק ספר|The alternatives are objects of purchase.
!Give two unambiguous translations of “All the students didn’t answer,” one allowing some answers and one ruling out all answers.|לא כל התלמידים ענו. אף תלמיד לא ענה.|A class with one silent student and two respondents makes the first true and the second false.
@Word order and information structure|Why can the subject come after the verb, and when can it disappear?
:Given information and new information
Subject–verb–object is a useful starting order. It is only one option. A time or place phrase often sets the scene. In narrative and news prose a verb may then introduce a new subject. Agreement and את can tell you more than linear position.
=אתמול הגיעה לעיר משלחת חדשה.|etmol higia lair mishlakhat khadasha|A new delegation arrived in town yesterday.|The feminine verb anticipates משלחת. The sentence introduces a participant.
=את ההצעה הזאת דחתה הוועדה.|et hahatsaa hazot dakhta havaada|This proposal the committee rejected.|The initial את phrase is the object. A reader may already be comparing several proposals.
=ההצעה הזאת, הוועדה דחתה אותה.|hahatsaa hazot, havaada dakhta ota|As for this proposal, the committee rejected it.|A detached topic is resumed by אותה inside a complete clause. This pattern is especially natural in conversation.
:Whose action matters?
|Version|Translation|Discursive effect
|הוועדה אישרה את התוכנית|The committee approved the plan.|identify the decision maker
|אישרו את התוכנית|They approved the plan.|leave human actors unspecified
|התוכנית אושרה|The plan was approved.|keep the plan as subject
|יש לאשר את התוכנית|The plan must be approved.|state a requirement
An unexpressed third-person plural subject can refer to known people or to an unspecified human agent. כאן מדברים עברית means “Hebrew is spoken here.” English passive need not map to a Hebrew passive. Present-tense personal subjects usually need an overt expression. Past and future personal affixes often suffice in first and second persons. Restore the pronoun for contrast, as in אני כתבתי, אתה ערכת (I wrote, you edited).
?Front the object in הוועדה אישרה את התוכנית, keeping subject before verb after it.|את התוכנית הוועדה אישרה|Keep את attached to the object phrase. Do not insert a second object.
?Make הוועדה אישרה את התוכנית passive with the plan first.|התוכנית אושרה|The patient becomes a feminine singular subject.
!Write a notice forbidding smoking here, then describe local custom using an unspecified human subject. Explain the difference.|אסור לעשן כאן. כאן לא מעשנים.|The modal makes a prohibition explicit. The plural present can report a practice or imply a social rule in context.
@From roots to formal prose|How can an entire event fit into a single noun phrase?
:Word formation beyond verbs
A root is an abstraction over related words. A noun pattern, משקל (mishkal), supplies a template. With כתב compare מכתב (letter), כתיבה (writing), כתב (reporter, katav) and מכתבה (writing desk). The family helps recognition. A template cannot guarantee the dictionary meaning. A suffix can also attach to a complete base, as in ספרן (librarian) from ספר. Borrowed words can acquire Hebrew endings, as in טלפונים.
|Verb|Event noun|Construct phrase
|בדק • checked|בדיקה|בדיקת הנתונים • checking the data
|פרסם • published|פרסום|פרסום התוצאות • publication of the results
|החליט • decided|החלטה|החלטת הוועדה • the committee’s decision
|התקדם • progressed|התקדמות|התקדמות המחקר • the progress of the study
:Recover the participants
In בדיקת הנתונים, the data undergo checking. In החלטת הוועדה, the committee decides. A construct chain labels a relation without specifying its role. In ביקורת המנהל, the director may offer or receive criticism. Resolve the ambiguity by restoring a verb or using על for the target.
=לאחר בדיקת הנתונים פרסמו החוקרים את מסקנותיהם.|leakhar bdikat hanetunim pirsemu hakhokrim et maskanotehem|After checking the data the researchers published their conclusions.|Expand the time phrase to אחרי שהחוקרים בדקו את הנתונים. Expand מסקנותיהם to המסקנות שלהם.
=עם קבלת המכתב הודענו לו על החלטתנו.|im kabalat hamikhtav hodanu lo al hakhlatatenu|On receiving the letter we notified him of our decision.|קבלה changes to קבלת in construct. החלטתנו ends in a first-person plural possessive suffix.
:Recognize compressed forms
|Edited form|Expansion|Function
|בבואו|כשהוא בא|on his arrival • ב plus infinitive construct and subject suffix
|לדבריה|לפי מה שהיא אמרה|according to her • attribution
|איננו יודעים|אנחנו לא יודעים|we do not know • inflected negative
|עליו להגיש|הוא צריך להגיש|he must submit • obligation
|ראיתיו|ראיתי אותו|I saw him • literary object suffix
In contemporary writing prefer a clear finite clause if a string of nouns hides who acted. Highly literary object suffixes are primarily a reading skill. The style of a research report does not require them.
?Turn הבדיקה של הנתונים into a definite construct chain.|בדיקת הנתונים|The head loses its article and takes the construct ending.
?Expand החלטתנו with של and a definite noun.|ההחלטה שלנו|A bound possessive suffix already makes the expression definite.
!Disambiguate ביקורת המנהל by writing two complete past sentences, one where the director criticized the report and one where staff criticized the director.|המנהל מתח ביקורת על הדוח. העובדים מתחו ביקורת על המנהל.|In each version identify the critic as subject and mark the target with על. A finite verb like ביקר can also work with a direct object.
@Building an argument in Hebrew|How do you report evidence without turning an association into a cause?
:Separate observation, source and inference
|Function|Expression|Effect
|Attribution|לפי הדוח|according to the report • names the source
|Finding|מן הנתונים עולה כי|the data indicate that • introduces a proposition
|Reservation|עם זאת|nevertheless • qualifies what precedes
|Hypothesis|ייתכן ש|it is possible that • lowers commitment
|Limitation|אין בכך כדי להוכיח ש|this does not suffice to prove that • narrows the inference
|Conclusion|לפיכך|therefore • states a supported consequence
An evidential frame scopes over a clause. החוקרים טוענים שהמחיר ירד attributes a claim to the researchers. המחיר ירד asserts it directly. לכאורה (apparently, on the face of it) can signal doubt. Choose a form whose degree of certainty you can defend.
:Edit for reference and cohesion
=לאחר פתיחת הספרייה עלה מספר המבקרים בשכונה.|leakhar ptikhat hasifriya ala mispar hamevakrim bashkhuna|After the library opened, the number of visitors to the neighborhood rose.|The singular head מספר controls עלה. The time phrase alone makes no causal assertion.
=עם זאת, אין בכך כדי להוכיח שהפתיחה גרמה לעלייה.|im zot, ein bekhakh kedei lehokhiakh shehaptikha garma laaliya|However, this does not prove that the opening caused the increase.|בכך points back to the preceding observation. גרמה agrees with הפתיחה and selects ל.
In העירייה פנתה להנהלה אחרי שהיא קיבלה את הדוח (the municipality approached management after it received the report), both nouns are feminine. Agreement cannot resolve היא. Repeat the intended noun or move it into the first clause as an explicit subject. A paragraph should let the reader identify every referent without guessing.
:Revision protocol
Underline each finite verb and find its subject. Bracket construct chains and circle their heads. Restore each missing argument of a relative clause. Check that the connectors express the intended logic. Finally replace vague references and read the paragraph aloud. A formally correct sentence can still mislead.
?Repair agreement only in מספר ההצעות גדלו.|מספר ההצעות גדל|The head is singular, even next to a plural complement.
?Embed המחיר ירד after ייתכן using attached ש.|ייתכן שהמחיר ירד|The subordinate clause is presented as a possibility.
!Write a three-sentence report. After fares fell, more people used the train. Attribute the observation to a survey, offer an alternative explanation, then propose a test.|לפי הסקר, לאחר ירידת המחירים עלה מספר הנוסעים ברכבת. עם זאת, ייתכן שהשינוי נבע מתוספת רכבות. לכן כדאי להשוות בין קווים שבהם המחיר ירד לבין קווים שבהם הוא לא השתנה.|Check agreement with מספר, the preposition in נבע מ, parallel comparison groups and the pronouns referring to lines and price. A proposed test is a next step, not proof.
@Reading VIII · What the survey missed|Audit a short argument as both grammarian and editor.
:A research brief
>בשנה שעברה האריכה הספרייה העירונית את שעות הפעילות שלה. לפי דוח שפורסם השבוע, מספר המבקרים בשעות הערב עלה בשליש. עם זאת, לא כל מי שנכנס לספרייה השתמש בשירותיה. חלק מהמבקרים באו רק כדי לפגוש חברים. בסקר שנערך במקום נשאלו הקוראים אם היו מגיעים גם אילו נסגרה הספרייה מוקדם יותר. מאחר שאנשים שנשארו בבית לא השתתפו בסקר, קשה לדעת מה הם היו עונים. לפיכך הומלץ לערוך סקר נוסף בקרב תושבי העיר.
*האריכה • extended / בשליש • by a third / שירותים • services / נערך • was conducted / מאחר ש • since / בקרב • among
~Last year the municipal library extended its opening hours. According to a report published this week, evening visitor numbers rose by a third. However, not everyone who entered used the library’s services. Some visitors came only to meet friends. In a survey conducted on site, readers were asked whether they would have come even if the library had closed earlier. Since people who stayed home did not participate, it is hard to know what they would have answered. A further survey of city residents was therefore recommended.
:Evaluate the report
?Expand שירותיה into a definite noun with של.|השירותים שלה|The services are plural. Their possessor, the library, is feminine singular.
?Copy the passive verb whose subject is הקוראים.|נשאלו|Nif’al plural past, corresponding to שאלו את הקוראים.
?Replace הומלץ with the active past form for unspecified people.|המליצו|Hif’il restores human recommenders without naming them.
!Explain why אם and אילו occur in one sentence. Reconstruct the question as addressed directly to the readers.|האם הייתם מגיעים גם אילו נסגרה הספרייה מוקדם יותר?|אם introduces an embedded yes-or-no question. אילו introduces the hypothetical premise within it. Change third person to second in the consequence.
!Write 70–100 Hebrew words recommending a follow-up survey. Include one passive, a relative with a preposition, a concessive clause and a limitation. Mark the head of each construct chain.|מומלץ לערוך סקר נוסף בכל שכונות העיר. בסקר יישאלו גם תושבים שלא ביקרו בספרייה בשנה האחרונה. החוקרים יבדקו מהן השעות שבהן התושבים פנויים ומה מונע מהם להגיע. אף על פי שסקר כזה יכלול קבוצה רחבה יותר, ייתכן שחלק מן התושבים לא יענו על השאלות. לכן יש להשוות את מאפייני המשתתפים לנתוני העירייה ולפרסם גם את שיעור התשובות בכל שכונה. כך יוכלו הקוראים להעריך עד כמה התוצאות מייצגות את כלל התושבים בעיר.|Find יישאלו, שבהן, אף על פי ש and ייתכן. Heads include שכונות, מאפייני, נתוני, שיעור and כלל. Check whether the proposed change actually addresses the missing group.`,
`@Final examination|Read an unfamiliar report, analyze its grammar and defend a proposal of your own.
:Conditions and marking
Allow two hours. Close the reference tables. Write all answers before opening a key. Use a separate document for a lasting copy. This page keeps drafts only in the current tab. Part A covers forms and syntax. Its first eight items earn two points each. For the last four, award one point per criterion listed with the model. The maximum is 32. Aim for 27 or more with at least three points on each extended answer. Have another proficient reader assess the writing. A recorded completion means the work was reviewed, independent of your mark.
:An urban experiment
>עד לפני שנתיים עמד במרכז השכונה בניין ישן שאיש לא השתמש בו. כשהציעה העירייה להפוך אותו למרכז מוזיקה, חששו כמה מהשכנים שהרעש יפריע להם לישון. כדי לברר מה התושבים רוצים, נערכו שלוש פגישות שבהן הוצגו שתי תוכניות. לבסוף נבחרה התוכנית הזולה יותר, אף על פי שלא נכלל בה חדר הקלטות.
>מאז פתיחת המרכז מתקיימות בו הופעות בכל יום חמישי. לדברי המנהלת, מספר הצעירים שבאים לשמוע מוזיקה גדל, אבל רק מעטים מהם מנגנים בעצמם. לדבריה, אילו היו למרכז יותר כלים, היה אפשר לפתוח שיעורים נוספים. בשבוע הבא תדון המועצה בשאלה אם כדאי לקנות פסנתר או להאריך את שעות הפעילות. בינתיים ביקשו השכנים שההופעות יסתיימו מוקדם יותר.
?Give “the three meetings” as a definite numeral phrase in words.|שלוש הפגישות|Feminine שלוש has the same written construct form. The noun carries the article. Revisit chapter 10.
?Make בניין ישן שאיש לא השתמש בו plural including the relative clause.|בניינים ישנים שאיש לא השתמש בהם|Change noun, adjective and resumptive suffix. איש still controls the singular verb. Review chapters 2, 3 and 32.
?Replace the infinitive phrase להאריך את שעות הפעילות with an event noun and its complement.|הארכת שעות הפעילות|The construct head takes ת and the direct object marker disappears. Review chapters 8 and 39.
?Rewrite הוצגו שתי תוכניות in the active past, starting with העירייה.|העירייה הציגה שתי תוכניות|Huf’al becomes Hif’il. The indefinite object takes no את. Review chapters 12 and 23.
?Change נבחרה התוכנית הזולה יותר into a future clause beginning with התוכנית.|התוכנית הזולה יותר תיבחר/התוכנית הזולה יותר תבחר|The Nif’al future is feminine singular. Review chapters 17 and 21.
?Express “we will bring them” about the instruments using להביא without a subject pronoun.|נביא אותם|Use a first-person plural future and masculine plural direct object. Review chapters 13, 17 and 26.
?Tell several neighbors “don’t leave” with לצאת and אל.|אל תצאו|The initial yod disappears. Use the second-person plural future after אל. Review chapters 18 and 28.
?Write “I used to play” for a woman with היה and לנגן, omitting אני.|הייתי מנגנת|First-person past plus feminine singular Pi’el participle. Compare chapters 19 and 22.
:Part B · Interpretation and production
!Translate both paragraphs into idiomatic English. Preserve scope, agency, time and modality.|Until two years ago an old building stood in the middle of the neighborhood, unused by anyone. When the municipality proposed turning it into a music center, some neighbors feared the noise would keep them from sleeping. To find out what residents wanted, three meetings were held at which two plans were presented. The cheaper plan was ultimately chosen, although it included no recording room. Since the center opened, concerts have taken place there every Thursday. According to the director, more young people are coming to listen, but few of them play themselves. She says more classes could be offered if the center had more instruments. Next week the council will discuss whether to buy a piano or extend opening hours. Meanwhile the neighbors have asked for the concerts to end earlier.|One point each for the scope of no one and only a few, leaving unnamed agents unspecified, separating the past project from current events and future debate, and preserving the hypothetical and the request. Review chapters 35–38.
!Parse שבהן הוצגו שתי תוכניות and שההופעות יסתיימו מוקדם יותר. Explain both instances of ש, give the antecedent of the suffix, and analyze the verbs for pattern, agreement and time.|The first modifies פגישות. בהן refers to those meetings. הוצגו is Huf’al past plural from יצג, agreeing with the two plans. The second supplies the content of ביקשו. יסתיימו is Hitpa’el third-person plural future from סים, agreeing with הופעות and expressing a requested outcome.|One point each for distinguishing the clauses, resolving בהן, the full analysis of הוצגו, and the full analysis of יסתיימו. Review chapters 23, 24, 31 and 32.
!Edit שלושה פגישות נערך בשכונה. העירייה בחר את תוכנית הזולה. Then add “Had the neighbors known about the noise, they would have asked for another meeting.”|שלוש פגישות נערכו בשכונה. העירייה בחרה את התוכנית הזולה. אילו ידעו השכנים על הרעש, הם היו מבקשים פגישה נוספת.|One point each for numeral gender, both agreement repairs, a definite object with agreeing adjective, and a well-formed unreal condition. Review chapters 3, 10, 16 and 35.
!Write 100–140 Hebrew words to the council. Choose one option, use evidence from the report, concede a drawback, propose a test and specify what would change your mind. Include one relative clause with a preposition and one passive. Then rewrite the request as a short text to a friend.|לחברי המועצה שלום, אני מציעה לקנות פסנתר למרכז המוזיקה. לדברי המנהלת, רק מעטים מן הצעירים שמגיעים להופעות מנגנים בעצמם. פסנתר יאפשר לפתוח שיעור שבו יוכלו תלמידים להתנסות בנגינה גם אם אין להם כלי בבית. אף על פי שהארכת שעות הפעילות עשויה למשוך מבקרים נוספים, היא עלולה להפריע לשכנים בשעות הערב. לפני הרכישה כדאי לשכור פסנתר לשלושה חודשים ולפרסם הזמנה לשיעור פתוח. בכל שבוע יירשמו מספר המשתתפים ומספר התלמידים שחזרו לשיעור נוסף. בסוף התקופה יישאלו השכנים אם הרעש הפריע להם. אם יתברר שרוב התלמידים אינם חוזרים, אציע לוותר על הרכישה ולנסות לפתוח את המרכז מוקדם יותר בבוקר. כך נוכל לבדוק גם את החלופה השנייה. תודה על ההתייחסות. • מה דעתך שננסה קודם לשכור פסנתר ונראה מי בא לנגן?|One point each for an evidence-based choice and genuine concession, a measurable test with a reversal condition, accurate relative and passive constructions with consistent agreement, and two distinct registers within the length requirement. Review chapters 32–40. Rewrite any weak part, then test yourself on a new passage after a week.`
];
