# -*- coding: utf-8 -*-
TOPIC_SLUG="buergeramt-anmeldung"
# speakers: A = Hassan (Kunde, thorsten-high), B = Frau Weber (Beamtin, kerstin-low)
DIALOGUE=[
("A","Guten Morgen. Ich habe einen Termin um zehn Uhr.","صباح الخير. لديّ موعد في الساعة العاشرة."),
("B","Guten Morgen. Wie ist Ihr Name, bitte?","صباح الخير. ما اسمك، من فضلك؟"),
("A","Ich heiße Hassan Al-Khatib. Ich möchte meine Wohnung anmelden.","اسمي حسان الخطيب. أريد تسجيل سكني."),
("B","Gut. Haben Sie die Wohnungsgeberbestätigung dabei?","حسنًا. هل معك تأكيد السكن من المؤجّر؟"),
("A","Ja, hier ist sie. Mein Vermieter hat sie gestern unterschrieben.","نعم، تفضّلي. وقّعها المؤجّر أمس."),
("B","Danke. Und haben Sie Ihren Reisepass oder Ihren Aufenthaltstitel mit?","شكرًا. وهل معك جواز السفر أو الإقامة؟"),
("A","Ja, ich habe beides dabei. Bitte schön.","نعم، معي الاثنان. تفضّلي."),
("B","Bitte füllen Sie dieses Formular aus. Schreiben Sie Ihre neue Adresse und Ihr Geburtsdatum auf.","من فضلك املأ هذا النموذج. اكتب عنوانك الجديد وتاريخ ميلادك."),
("A","Entschuldigung, was bedeutet „Familienstand“?","عذرًا، ماذا تعني كلمة «Familienstand»؟"),
("B","Das ist die Frage, ob Sie ledig, verheiratet oder geschieden sind.","هذا سؤال عمّا إذا كنت أعزب أو متزوجًا أو مطلّقًا."),
("A","Ah, verstanden. Ich bin verheiratet. Meine Frau und meine zwei Kinder wohnen auch bei mir.","آه، فهمت. أنا متزوج. وزوجتي وطفلاي يسكنون معي أيضًا."),
("B","Dann müssen Ihre Frau und Ihre Kinder auch angemeldet werden. Haben Sie deren Ausweise dabei?","إذن يجب تسجيل زوجتك وأطفالك أيضًا. هل معك وثائق هويتهم؟"),
("A","Ja, alles ist in dieser Mappe.","نعم، كل شيء في هذا الملف."),
("B","Sehr gut. Einen Moment, ich gebe die Daten in den Computer ein.","ممتاز. لحظة، سأُدخل البيانات في الحاسوب."),
("A","Kein Problem. Muss ich etwas bezahlen?","لا مشكلة. هل عليّ أن أدفع شيئًا؟"),
("B","Nein, die Anmeldung kostet nichts.","لا، التسجيل مجّاني."),
("B","So, fertig. Hier ist Ihre Meldebescheinigung. Bitte bewahren Sie sie gut auf.","حسنًا، انتهينا. هذه شهادة تسجيل السكن. من فضلك احتفظ بها جيدًا."),
("A","Vielen Dank. Wann bekomme ich meine Steuer-ID?","شكرًا جزيلًا. متى سأحصل على الرقم الضريبي؟"),
("B","Die Steuer-ID kommt in den nächsten Wochen mit der Post.","يصلك الرقم الضريبي بالبريد خلال الأسابيع القادمة."),
("A","Super. Vielen Dank für Ihre Hilfe. Auf Wiedersehen!","رائع. شكرًا جزيلًا على مساعدتك. إلى اللقاء!"),
("B","Gern geschehen. Auf Wiedersehen und einen schönen Tag!","على الرحب والسعة. إلى اللقاء ويومًا سعيدًا!"),
]
SLOW_IDX=[0,2,3,5,7,8,11,14,15,16,17,19]  # indices into DIALOGUE
PHRASES=[
("sich anmelden","يسجّل سكنه في البلدية.","تقولها عندما تنتقل إلى عنوان جديد.","Ich muss mich in meiner neuen Stadt anmelden."),
("die Wohnungsgeberbestätigung","ورقة يوقّعها المؤجّر لتثبت أنك تسكن عنده.","بدونها لا يقبلون التسجيل.","Ohne die Wohnungsgeberbestätigung ist keine Anmeldung möglich."),
("der Termin","الموعد.","في معظم المدن تحتاج موعدًا مسبقًا في البلدية.","Ich habe morgen einen Termin im Bürgeramt."),
("der Reisepass","جواز السفر.","","Ich habe meinen Reisepass dabei."),
("dabei haben","أن يكون معك شيء.","عبارة مهمة جدًا في كل المكاتب.","Haben Sie Ihren Ausweis dabei?"),
("das Formular ausfüllen","يملأ النموذج.","","Bitte füllen Sie das Formular in Druckbuchstaben aus."),
("der Familienstand","الحالة الاجتماعية.","","Beim Familienstand schreibe ich: verheiratet."),
("ledig, verheiratet, geschieden","أعزب، متزوج، مطلّق.","","Sind Sie verheiratet oder ledig?"),
("die Meldebescheinigung","شهادة تسجيل السكن.","ستحتاجها للبنك ولعقد الهاتف ولجهات كثيرة.","Die Meldebescheinigung brauche ich für die Bank."),
("die Steuer-ID","الرقم الضريبي الشخصي.","يصلك بالبريد بعد التسجيل.","Meine Steuer-ID kommt per Post."),
]
# quiz: arabic question, [(lang, text)] options, correct index
QUIZ=[
("ماذا تقول لتخبر الموظفة أنك تريد تسجيل سكنك؟",[("de","Ich möchte mich anmelden."),("de","Ich möchte ein Brot kaufen."),("de","Ich möchte nach Hause fahren.")],0,"de"),
("ماذا تعني الجملة التالية؟ هاڤن زي إيرين باس دابَي؟",None,None,None),  # placeholder replaced below
]
QUIZ=[
("ماذا تقول لتخبر الموظفة أنك تريد تسجيل سكنك؟",None,[("de","Ich möchte mich anmelden."),("de","Ich möchte ein Brot kaufen."),("de","Ich möchte nach Hause fahren.")],0),
("ماذا تعني هذه الجملة؟","Haben Sie Ihren Pass dabei?",[("ar","هل معك جواز سفرك؟"),("ar","متى ينتهي جواز سفرك؟"),("ar","أين اشتريت جواز سفرك؟")],0),
("ماذا تعني هذه الكلمة؟","der Familienstand",[("ar","اسم العائلة"),("ar","الحالة الاجتماعية"),("ar","عدد الأطفال")],1),
("أي ورقة تحصل عليها بعد التسجيل؟",None,[("de","die Meldebescheinigung"),("de","die Speisekarte"),("de","die Fahrkarte")],0),
("كيف تقول: التسجيل مجّاني؟",None,[("de","Die Anmeldung ist morgen."),("de","Die Anmeldung kostet nichts."),("de","Die Anmeldung ist zu teuer.")],1),
]
HOOK_AR=[
"هل تخاف من موعد تسجيل السكن في البلدية؟",
"في هذا الفيديو ستتعلّم المحادثة كاملة بالألمانية، خطوة بخطوة، مع الترجمة.",
"تذكّر: في ألمانيا يجب أن تسجّل سكنك خلال أسبوعين من الانتقال.",
"وفي النهاية ستعرف بالضبط ماذا تقول للموظفة.",
]
INTRO_DIALOG="أولًا: المحادثة كاملة بسرعة عادية. استمع وانظر إلى الترجمة."
INTRO_SLOW="ثانيًا: الوضع البطيء. استمع إلى كل جملة، ثم ردّدها بصوت عالٍ."
INTRO_PHR="ثالثًا: عبارات مهمة. لنتعلّم عشر عبارات تحتاجها في مكتب التسجيل."
INTRO_QUIZ="رابعًا: اختبار سريع. اختر الإجابة الصحيحة قبل انتهاء العدّ."
OUTRO_AR="شكرًا لك! تابع القناة لتتعلّم الألمانية كل أسبوع، وزُر موقعنا."
