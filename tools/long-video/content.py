# -*- coding: utf-8 -*-
TOPIC = "Bewerbungsgespräch"
A = "A"  # Frau Keller (Personalleiterin) - voice eva_k
B = "B"  # Herr Amin (Bewerber) - voice thorsten

HOOK = [
 "هل تخاف من مقابلة العمل بالألمانية؟",
 "في هذا الفيديو ستسمع مقابلة عمل كاملة، ثم تتدرّب عليها جملةً جملة.",
 "وفي النهاية ستعرف كيف تعرّف بنفسك، وتتحدّث عن نقاط قوتك، وتسأل متى تبدأ العمل.",
]

DIALOGUE = [
 (A,"Guten Tag, Herr Amin. Schön, dass Sie da sind. Bitte nehmen Sie Platz.","يوم سعيد يا سيد أمين. يسعدني حضورك. تفضّل بالجلوس."),
 (B,"Guten Tag, Frau Keller. Vielen Dank für die Einladung.","يوم سعيد يا سيدة كيلر. شكرًا جزيلًا على الدعوة."),
 (A,"Erzählen Sie bitte etwas über sich.","أخبرني من فضلك شيئًا عن نفسك."),
 (B,"Ich komme aus Syrien und lebe seit drei Jahren in Deutschland. Ich habe zwei Jahre als Lagerarbeiter gearbeitet.","أنا من سوريا وأعيش في ألمانيا منذ ثلاث سنوات. عملتُ سنتين كعامل في مستودع."),
 (A,"Warum möchten Sie bei uns arbeiten?","لماذا تريد العمل لدينا؟"),
 (B,"Ich suche eine Stelle mit festen Arbeitszeiten, und Ihre Firma hat einen guten Ruf.","أبحث عن وظيفة بساعات عمل ثابتة، وشركتكم ذات سمعة جيدة."),
 (A,"Was sind Ihre Stärken?","ما هي نقاط قوتك؟"),
 (B,"Ich bin zuverlässig und arbeite gern im Team. Außerdem lerne ich schnell.","أنا شخص موثوق وأحب العمل ضمن فريق. وإضافةً إلى ذلك أتعلّم بسرعة."),
 (A,"Wie gut ist Ihr Deutsch?","كيف هو مستوى لغتك الألمانية؟"),
 (B,"Ich habe gerade den B1-Kurs abgeschlossen und möchte mein Deutsch bei der Arbeit weiter verbessern.","أنهيتُ للتوّ دورة المستوى B1، وأريد أن أحسّن لغتي أكثر أثناء العمل."),
 (A,"Können Sie im Schichtdienst arbeiten?","هل يمكنك العمل بنظام الورديات؟"),
 (B,"Ja, das ist kein Problem. Ich bin flexibel.","نعم، هذا ليس مشكلة. أنا مرن."),
 (B,"Darf ich eine Frage stellen? Wie sieht ein normaler Arbeitstag aus?","هل يمكنني أن أطرح سؤالًا؟ كيف يبدو يوم العمل العادي؟"),
 (A,"Sie beginnen um sechs Uhr und arbeiten bis vierzehn Uhr. Wir bieten dreißig Urlaubstage.","تبدأ في السادسة وتعمل حتى الثانية ظهرًا. نحن نقدّم ثلاثين يوم إجازة."),
 (A,"Wann könnten Sie anfangen?","متى يمكنك أن تبدأ؟"),
 (B,"Ich kann ab dem ersten Februar anfangen.","أستطيع أن أبدأ اعتبارًا من الأول من فبراير."),
 (A,"Gut. Wir melden uns bis Ende der Woche bei Ihnen.","جيد. سنتواصل معك قبل نهاية الأسبوع."),
 (B,"Vielen Dank für das Gespräch. Auf Wiedersehen!","شكرًا على المقابلة. إلى اللقاء!"),
]

# (german, arabic meaning short, arabic explanation(voice), example de, example ar)
KEYS = [
 ("sich bewerben","يتقدّم لوظيفة","يعني التقدّم بطلب للحصول على وظيفة. هو فعل منعكس، فتقول: أنا أتقدّم، ثم تذكر الوظيفة.","Ich möchte mich als Fahrer bewerben.","أريد أن أتقدّم لوظيفة سائق."),
 ("das Vorstellungsgespräch","مقابلة العمل","معناها مقابلة العمل. وهي من أهمّ الكلمات التي ستسمعها في دعوات الشركات ورسائلها.","Morgen habe ich ein Vorstellungsgespräch.","غدًا لديّ مقابلة عمل."),
 ("die Stärken","نقاط القوة","معناها نقاط القوة. غالبًا يسألونك عنها في المقابلة، فجهّز ثلاث نقاط مسبقًا.","Meine Stärken sind Pünktlichkeit und Teamarbeit.","نقاط قوتي هي الالتزام بالمواعيد والعمل الجماعي."),
 ("zuverlässig","موثوق","معناها موثوق، أي يمكن الاعتماد عليك. الشركات الألمانية تحبّ هذه الصفة كثيرًا.","Ich bin zuverlässig und komme nie zu spät.","أنا موثوق ولا أتأخّر أبدًا."),
 ("die Berufserfahrung","الخبرة المهنية","معناها الخبرة المهنية، أي كم سنة عملتَ في مجالك.","Ich habe zwei Jahre Berufserfahrung im Lager.","لديّ خبرة مهنية لمدة سنتين في المستودع."),
 ("der Lebenslauf","السيرة الذاتية","معناها السيرة الذاتية. يجب أن ترسلها دائمًا مع طلب التقديم.","Ich schicke Ihnen meinen Lebenslauf per E-Mail.","سأرسل لكم سيرتي الذاتية بالبريد الإلكتروني."),
 ("der Schichtdienst","العمل بالورديات","معناها العمل بنظام الورديات، أي صباحًا أو مساءً أو ليلًا بالتناوب.","Im Schichtdienst arbeite ich auch am Wochenende.","في نظام الورديات أعمل أيضًا في عطلة نهاية الأسبوع."),
 ("flexibel sein","أن تكون مرنًا","معناها أن تكون مرنًا. جملة مفيدة جدًا عندما يسألونك عن أوقات العمل.","Ich bin flexibel und kann auch samstags arbeiten.","أنا مرن ويمكنني العمل أيام السبت أيضًا."),
 ("Ich würde gern …","أودّ أن … (بأدب)","هذه صيغة مهذّبة تعني: أودّ أن. وهي ألطف من أن تقول: أنا أريد، خصوصًا في المقابلات.","Ich würde gern bei Ihnen arbeiten.","أودّ أن أعمل لديكم."),
 ("Wann könnten Sie anfangen?","متى يمكنك أن تبدأ؟","سؤال يعني: متى يمكنك أن تبدأ؟ والجواب المعتاد: اعتبارًا من تاريخ معيّن، أو فورًا.","Ich könnte sofort anfangen.","يمكنني أن أبدأ فورًا."),
 ("das Gehalt","الراتب","معناها الراتب. لا تسأل عنه في أول دقيقة، لكن اعرف الكلمة لتفهم العرض.","Wie hoch ist das Gehalt?","كم يبلغ الراتب؟"),
]

# (question de, question ar, [(opt de, opt ar)]*3, correct index)
QUIZ = [
 ('Was bedeutet: "Erzählen Sie bitte etwas über sich"?','ماذا تعني: «أخبرني من فضلك شيئًا عن نفسك»؟',
  [("Bitte setzen Sie sich.","تفضّل بالجلوس."),("Bitte sprechen Sie über sich selbst.","تحدّث من فضلك عن نفسك."),("Bitte schreiben Sie Ihren Namen.","اكتب اسمك من فضلك.")],1),
 ('Der Chef fragt: "Wann könnten Sie anfangen?" Was antworten Sie?','يسأل المدير: «متى يمكنك أن تبدأ؟» بماذا تجيب؟',
  [("Ab dem ersten Februar.","اعتبارًا من الأول من فبراير."),("Mir geht es gut, danke.","أنا بخير، شكرًا."),("Ich habe zwei Kinder.","لديّ طفلان.")],0),
 ('Was bedeutet "Stärken"?','ماذا تعني كلمة «Stärken»؟',
  [("Probleme","مشاكل"),("Gute Eigenschaften","صفات جيدة (نقاط القوة)"),("Das Gehalt","الراتب")],1),
 ('Was ist ein "Lebenslauf"?','ما هو «Lebenslauf»؟',
  [("Eine Liste mit Ausbildung und Berufserfahrung","قائمة بالتعليم والخبرة المهنية"),("Ein Vertrag für die Wohnung","عقد لشقة"),("Ein Termin beim Arzt","موعد عند الطبيب")],0),
 ('Wie sagt man höflich, dass man im Schichtdienst arbeiten kann?','كيف تقول بأدب إنك تستطيع العمل بنظام الورديات؟',
  [("Schichtdienst? Das ist kein Problem.","الورديات؟ هذا ليس مشكلة."),("Schichtdienst? Auf keinen Fall!","الورديات؟ مستحيل!"),("Schichtdienst? Mir egal.","الورديات؟ لا يهمّني.")],0),
]

CHAPTERS = {
 "dialogue": ("الجزء الأول","المحادثة كاملة","بسرعة طبيعية","Das Gespräch"),
 "slow": ("الجزء الثاني","التكرار البطيء","ردّد بصوت عالٍ","Langsam sprechen"),
 "keys": ("الجزء الثالث","العبارات المهمة","كلمات وجمل للمقابلة","Wichtige Wörter"),
 "quiz": ("الجزء الرابع","اختبار سريع","خمسة أسئلة","Kleines Quiz"),
}
CHAPTER_VOICE = {
 "dialogue":"الجزء الأول. استمع إلى المحادثة كاملة بسرعة طبيعية.",
 "slow":"الجزء الثاني. الآن نعيد كل جملة ببطء. بعد كل جملة توقّف، وردّدها بصوت عالٍ.",
 "keys":"الجزء الثالث. إحدى عشرة عبارة وكلمة مهمة لمقابلة العمل.",
 "quiz":"الجزء الرابع. اختبار سريع من خمسة أسئلة. اختر الإجابة قبل انتهاء العدّ التنازلي.",
}
OUTRO_AR = "شكرًا لمشاهدتك! تابع القناة، واكتب لنا في التعليقات أيّ موقف تريد أن نشرحه في الفيديو القادم. وزُر موقعنا المكتوب على الشاشة."
OUTRO_DE = "Viel Erfolg beim Vorstellungsgespräch!"
