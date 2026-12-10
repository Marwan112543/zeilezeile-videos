# -*- coding: utf-8 -*-
TOPIC_DE = "Beim Arzt"
HOOK_AR = "هل تخاف أن تذهب إلى الطبيب في ألمانيا ولا تعرف ماذا تقول؟ في هذا الفيديو ستسمع محادثة كاملة عند الطبيب، وستتعلم جملًا حقيقية. وفي النهاية ستستطيع أن تصف أعراضك، وأن تفهم الوصفة الطبية والإجازة المرضية."
HOOK_POINTS = ["صِف أعراضك للطبيب", "افهم الوصفة الطبية", "اطلب إجازة مرضية"]
D = [  # speaker, de, ar   (A = Arzt, P = Patientin)
("A","Guten Morgen, Frau Hoffmann. Nehmen Sie bitte Platz. Was führt Sie zu mir?","صباح الخير يا سيدة هوفمان. تفضّلي بالجلوس. ما الذي أتى بكِ إليّ؟"),
("P","Guten Morgen, Herr Doktor. Ich habe seit drei Tagen starke Halsschmerzen und Fieber.","صباح الخير يا دكتور. منذ ثلاثة أيام عندي ألم شديد في الحلق وحرارة."),
("A","Haben Sie auch Husten oder Schnupfen?","هل عندكِ سعال أو زكام أيضًا؟"),
("P","Ja, ich huste vor allem nachts, und meine Nase ist verstopft.","نعم، أسعل خصوصًا في الليل، وأنفي مسدود."),
("A","Haben Sie Fieber gemessen?","هل قِستِ الحرارة؟"),
("P","Ja, gestern Abend hatte ich achtunddreißig Komma fünf.","نعم، مساء أمس كانت ثمانيًا وثلاثين ونصف."),
("A","Gut. Machen Sie bitte den Mund auf und sagen Sie „Ah“.","جيد. افتحي فمكِ من فضلكِ وقولي «آه»."),
("P","Ah. Ist es schlimm, Herr Doktor?","آه. هل الأمر خطير يا دكتور؟"),
("A","Der Hals ist stark gerötet. Ich höre noch kurz Ihre Lunge ab. Atmen Sie bitte tief ein.","الحلق محمرّ كثيرًا. سأستمع إلى رئتيكِ قليلًا. تنفّسي بعمق من فضلكِ."),
("A","Die Lunge ist in Ordnung. Das ist eine Erkältung mit einer Halsentzündung.","الرئة سليمة. هذا زكام مع التهاب في الحلق."),
("P","Muss ich Medikamente nehmen?","هل يجب أن آخذ أدوية؟"),
("A","Ich schreibe Ihnen ein Rezept für Schmerztabletten und einen Hustensaft. Nehmen Sie die Tabletten dreimal am Tag nach dem Essen.","سأكتب لكِ وصفة لمسكّنات الألم وشراب للسعال. تناولي الأقراص ثلاث مرات في اليوم بعد الأكل."),
("P","Und wie lange muss ich zu Hause bleiben?","وكم من الوقت يجب أن أبقى في البيت؟"),
("A","Ich schreibe Sie eine Woche krank. Hier ist die Krankschreibung für Ihren Arbeitgeber.","سأعطيكِ إجازة مرضية لمدة أسبوع. هذه ورقة الإجازة المرضية لصاحب العمل."),
("P","Soll ich noch einmal kommen?","هل يجب أن آتي مرة أخرى؟"),
("A","Ja, kommen Sie bitte nächsten Montag zur Kontrolle. Wenn es nicht besser wird, kommen Sie auch früher. Trinken Sie viel Tee und ruhen Sie sich aus.","نعم، تعالي يوم الاثنين القادم للمراجعة. إذا لم تتحسّني فتعالي قبل ذلك. اشربي كثيرًا من الشاي واسترحي."),
("P","Mache ich. Vielen Dank, Herr Doktor. Auf Wiedersehen!","سأفعل. شكرًا جزيلًا يا دكتور. إلى اللقاء!"),
("A","Gute Besserung, Frau Hoffmann! Auf Wiedersehen.","الشفاء العاجل يا سيدة هوفمان! إلى اللقاء."),
]
SLOW = [2,4,5,7,8,11,12,13,14,15,17,18]  # 1-based indices into D
PH = [ # de, ar label, ar explanation (voice, Arabic only), example de, example ar
("Was führt Sie zu mir?","ما الذي أتى بك إليّ؟","هكذا يسألك الطبيب في بداية الموعد عن سبب زيارتك. وهناك سؤال آخر بنفس المعنى، ستسمعه الآن.","Wie kann ich Ihnen helfen?","كيف أستطيع مساعدتك؟"),
("Ich habe Halsschmerzen.","عندي ألم في الحلق","هكذا تصف الألم: تقول «عندي» ثم اسم الألم. وبنفس الطريقة تقول: عندي صداع، أو ألم في الظهر.","Ich habe Kopfschmerzen und Rückenschmerzen.","عندي صداع وألم في الظهر."),
("seit drei Tagen","منذ ثلاثة أيام","نستخدم هذه الكلمة مع المدة عندما بدأ الألم في الماضي ولا يزال مستمرًا حتى اليوم. والفعل يكون في المضارع.","Ich habe seit einer Woche Husten.","عندي سعال منذ أسبوع."),
("Ich habe Fieber gemessen.","قِستُ الحرارة","عندما يسألك الطبيب عن الحرارة، أجبه بهذه الجملة ثم اذكر الرقم الذي ظهر على الميزان.","Gestern Abend hatte ich neununddreißig Fieber.","مساء أمس كانت حرارتي تسعًا وثلاثين."),
("Machen Sie bitte den Mund auf.","افتح فمك من فضلك","هذه الجملة يقولها الطبيب عند فحص الحلق. وعند فحص الصدر والظهر يقول جملة أخرى، ستسمعها في المثال.","Machen Sie bitte den Oberkörper frei.","اكشف عن صدرك من فضلك."),
("das Rezept","الوصفة الطبية","الوصفة هي الورقة التي تأخذها إلى الصيدلية لتحصل على الدواء.","Ich bringe das Rezept in die Apotheke.","آخذ الوصفة إلى الصيدلية."),
("dreimal am Tag nach dem Essen","ثلاث مرات في اليوم بعد الأكل","هكذا يخبرك الطبيب كيف تتناول الدواء. تستطيع أن تغيّر الرقم، وأن تقول قبل الأكل بدل بعد الأكل.","Die Tabletten nehme ich zweimal am Tag vor dem Essen.","أتناول الأقراص مرتين في اليوم قبل الأكل."),
("die Krankschreibung","الإجازة المرضية","هي ورقة من الطبيب تعطيها لصاحب العمل لتثبت أنك مريض. وإذا احتجت إليها فقل الجملة التي في المثال.","Ich brauche eine Krankschreibung für meinen Arbeitgeber.","أحتاج إلى إجازة مرضية لصاحب العمل."),
("ein Termin zur Kontrolle","موعد للمراجعة","عندما يريد الطبيب أن يراك مرة أخرى بعد العلاج، يطلب منك موعد مراجعة. وتستطيع أن تطلبه أنت أيضًا.","Ich möchte einen Termin zur Kontrolle machen.","أريد أن أحجز موعد مراجعة."),
("Gute Besserung!","الشفاء العاجل!","عبارة نقولها لكل مريض عند الوداع. يقولها الطبيب، وزملاء العمل، والجيران.","Gute Besserung! Ruhen Sie sich aus.","الشفاء العاجل! استرح."),
("Ist es schlimm?","هل الأمر خطير؟","سؤال بسيط تسأله الطبيب إذا كنت قلقًا. وغالبًا يجيبك بجملة تطمئنك، ستسمعها في المثال.","Keine Sorge, das ist nur eine Erkältung.","لا تقلق، إنه مجرد زكام."),
]
# quiz: (q_ar, [(lang, text)...3], correct_idx, answer_de_or_None, answer_ar)
Q = [
("ماذا تقول للطبيب إذا كان عندك ألم في الحلق؟",[("de","Ich habe Halsschmerzen."),("de","Ich habe Hunger."),("de","Ich habe Urlaub.")],0,"Ich habe Halsschmerzen.","الإجابة الصحيحة: أ. عندي ألم في الحلق."),
("ما معنى «dreimal am Tag» في الوصفة؟",[("ar","كل ثلاثة أيام"),("ar","ثلاث مرات في اليوم"),("ar","لمدة ثلاث ساعات")],1,"Dreimal am Tag.","الإجابة الصحيحة: ب. ثلاث مرات في اليوم."),
("الطبيب يقول لك: «Machen Sie bitte den Mund auf.» ماذا يريد منك؟",[("ar","أن تغلق الباب"),("ar","أن تدفع المال"),("ar","أن تفتح فمك")],2,"Machen Sie bitte den Mund auf.","الإجابة الصحيحة: ج. أن تفتح فمك."),
("تريد ورقة لصاحب العمل تثبت أنك مريض. ماذا تطلب من الطبيب؟",[("de","Ich brauche ein Rezept."),("de","Ich brauche eine Krankschreibung."),("de","Ich brauche einen Termin.")],1,"Ich brauche eine Krankschreibung.","الإجابة الصحيحة: ب. الإجازة المرضية."),
]
Q_AR_VOICE = [  # Arabic voice versions (no German words), per question
 "ماذا تقول للطبيب إذا كان عندك ألم في الحلق؟",
 "ما معنى هذه العبارة في الوصفة الطبية: ثلاث مرات في اليوم؟ اختر المعنى الصحيح.",
 "الطبيب يقول لك جملة، وتسمعها الآن. ماذا يريد منك؟",
 "تريد ورقة لصاحب العمل تثبت أنك مريض. ماذا تطلب من الطبيب؟",
]
Q_DE_VOICE = [None,"Dreimal am Tag.","Machen Sie bitte den Mund auf.",None]
Q_ANS_VOICE = ["الإجابة الصحيحة: أ.","الإجابة الصحيحة: ب. ثلاث مرات في اليوم.","الإجابة الصحيحة: ج. أن تفتح فمك.","الإجابة الصحيحة: ب."]
CARDS = {
 "dialogue":("المحادثة كاملة","Das ganze Gespräch","الآن المحادثة كاملة بسرعة طبيعية. اسمع جيدًا، واقرأ الترجمة."),
 "slow":("ردّدها ببطء","Langsam nachsprechen","الآن نعيد الجمل المهمة ببطء. بعد كل جملة، ردّدها بصوت عالٍ."),
 "phrases":("جمل وكلمات مهمة","Wichtige Wörter & Sätze","الآن أهم الجمل والكلمات التي ستحتاجها عند الطبيب."),
 "quiz":("اختبر نفسك","Quiz","والآن اختبار سريع. أربعة أسئلة. جاوب قبل أن ينتهي العدّ."),
 "outro":("تابع القناة","ZeileZeile",""),
}
OUTRO_AR = "إذا أعجبك الفيديو فتابع القناة، وزر موقعنا الموجود في الوصف. واكتب لنا في التعليقات أي موقف في ألمانيا تريد أن نشرحه في الفيديو القادم."
