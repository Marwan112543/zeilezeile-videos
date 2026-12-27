# -*- coding: utf-8 -*-
TOPIC_SLUG="auslaenderbehoerde"
# A = Hassan (Kunde, thorsten-high), B = Frau Weber (Sachbearbeiterin, kerstin-low)
DIALOGUE=[
("A","Guten Tag. Ich habe einen Termin um halb elf.","يوم سعيد. لديّ موعد في العاشرة والنصف."),
("B","Guten Tag. Wie ist Ihr Name, bitte?","يوم سعيد. ما اسمك، من فضلك؟"),
("A","Ich heiße Hassan Al-Khatib. Ich möchte meinen Aufenthaltstitel verlängern.","اسمي حسان الخطيب. أريد تمديد إقامتي."),
("B","Gut. Setzen Sie sich bitte. Haben Sie Ihren Reisepass und Ihren Aufenthaltstitel dabei?","حسنًا. تفضّل بالجلوس. هل معك جواز السفر والإقامة؟"),
("A","Ja, beides. Bitte schön. Mein Aufenthaltstitel läuft Ende Februar ab.","نعم، الاثنان معي. تفضّلي. إقامتي تنتهي في نهاية شباط."),
("B","Das ist rechtzeitig. Haben Sie auch ein aktuelles biometrisches Passfoto?","هذا في الوقت المناسب. وهل معك صورة شخصية بيومترية حديثة؟"),
("A","Ja, hier ist das Foto. Es ist erst zwei Wochen alt.","نعم، هذه الصورة. عمرها أسبوعان فقط."),
("B","Sehr gut. Brauche ich noch Ihren Mietvertrag und Ihren Arbeitsvertrag?","ممتاز. هل أحتاج أيضًا إلى عقد الإيجار وعقد العمل؟"),
("A","Ja, die Kopien sind in dieser Mappe. Außerdem habe ich meine Gehaltsabrechnungen der letzten drei Monate.","نعم، النسخ في هذا الملف. وعندي أيضًا كشوف الراتب لآخر ثلاثة أشهر."),
("B","Wunderbar. Und haben Sie einen Nachweis über Ihre Krankenversicherung?","رائع. وهل عندك إثبات للتأمين الصحي؟"),
("A","Ja, hier ist die Bescheinigung meiner Krankenkasse.","نعم، هذه شهادة صندوق التأمين الصحي."),
("B","Danke. Ich mache Kopien und prüfe alles. Das dauert einen Moment.","شكرًا. سأصوّر الأوراق وأراجع كل شيء. سيستغرق ذلك لحظة."),
("A","Kein Problem. Wie lange dauert die Bearbeitung?","لا مشكلة. كم تستغرق المعالجة؟"),
("B","Normalerweise vier bis sechs Wochen. Sie bekommen einen Brief von uns.","عادةً من أربعة إلى ستة أسابيع. سيصلك منّا خطاب."),
("A","Und was mache ich, wenn mein Aufenthaltstitel vorher abläuft?","وماذا أفعل إذا انتهت إقامتي قبل ذلك؟"),
("B","Ich gebe Ihnen eine Fiktionsbescheinigung. Damit bleibt Ihr Aufenthalt erlaubt.","سأعطيك شهادة الاعتبار الإجرائي. بها تبقى إقامتك قانونية."),
("A","Das ist gut. Muss ich etwas bezahlen?","هذا جيد. هل عليّ أن أدفع شيئًا؟"),
("B","Ja, die Gebühr beträgt hundert Euro. Sie können an der Kasse mit Karte zahlen.","نعم، الرسوم مئة يورو. تستطيع الدفع بالبطاقة عند الصندوق."),
("A","Alles klar. Muss ich noch einmal kommen?","حسنًا. هل يجب أن أحضر مرة أخرى؟"),
("B","Ja, wenn der neue Aufenthaltstitel fertig ist, bekommen Sie einen Abholtermin per Post.","نعم، عندما تصبح الإقامة الجديدة جاهزة ستصلك رسالة بموعد الاستلام."),
("A","Verstanden. Vielen Dank für Ihre Hilfe. Auf Wiedersehen!","فهمت. شكرًا جزيلًا على مساعدتك. إلى اللقاء!"),
("B","Gern geschehen. Auf Wiedersehen und alles Gute!","على الرحب والسعة. إلى اللقاء وكل التوفيق!"),
]
SLOW_IDX=[2,3,4,5,9,12,14,15,17,19,20]
PHRASES=[
("den Aufenthaltstitel verlängern","يمدّد الإقامة.","تقولها عندما تقترب نهاية إقامتك.","Ich möchte meinen Aufenthaltstitel verlängern."),
("der Aufenthaltstitel","وثيقة الإقامة.","","Mein Aufenthaltstitel gilt noch bis Mai."),
("ablaufen","ينتهي صلاحية الشيء.","","Mein Pass läuft im Juni ab."),
("rechtzeitig","في الوقت المناسب، قبل فوات الموعد.","قدّم طلب التمديد قبل انتهاء الإقامة بوقت كافٍ.","Bitte kommen Sie rechtzeitig zum Termin."),
("das biometrische Passfoto","صورة شخصية بيومترية للوثائق.","تؤخذ بمقاس خاص، ويُفضّل تصويرها عند مصوّر محترف.","Ich brauche ein neues biometrisches Passfoto."),
("der Mietvertrag","عقد الإيجار.","","Hier ist eine Kopie von meinem Mietvertrag."),
("der Nachweis","الإثبات أو الدليل.","","Haben Sie einen Nachweis über Ihr Einkommen?"),
("die Krankenversicherung","التأمين الصحي.","","Ich habe eine Krankenversicherung bei der AOK."),
("die Fiktionsbescheinigung","ورقة تثبت أن إقامتك ما زالت سارية أثناء المعالجة.","","Mit der Fiktionsbescheinigung darf ich in Deutschland bleiben."),
("die Gebühr","الرسوم.","","Wie hoch ist die Gebühr für den Aufenthaltstitel?"),
]
QUIZ=[
("ماذا تقول لتخبر الموظفة أنك تريد تمديد إقامتك؟",None,[("de","Ich möchte meinen Aufenthaltstitel verlängern."),("de","Ich möchte meinen Kaffee bezahlen."),("de","Ich möchte ein Zimmer reservieren.")],0),
("ماذا تعني هذه الجملة؟","Mein Aufenthaltstitel läuft ab.",[("ar","إقامتي تنتهي صلاحيتها."),("ar","إقامتي جاهزة للاستلام."),("ar","أحتاج إلى إقامة جديدة فورًا.")],0),
("ماذا تعني هذه الكلمة؟","die Gebühr",[("ar","الموعد"),("ar","الرسوم"),("ar","الصورة")],1),
("أي وثيقة تُثبت أن إقامتك سارية أثناء معالجة الطلب؟",None,[("de","die Fiktionsbescheinigung"),("de","die Speisekarte"),("de","die Fahrkarte")],0),
("كيف تسأل: كم تستغرق المعالجة؟",None,[("de","Wie lange dauert die Bearbeitung?"),("de","Wie heißt die Bearbeitung?"),("de","Wo wohnt die Bearbeitung?")],0),
]
HOOK_AR=[
"هل إقامتك على وشك الانتهاء وتخاف من الذهاب إلى مكتب الأجانب؟",
"في هذا الفيديو ستتعلّم محادثة كاملة بالألمانية في مكتب الأجانب، خطوة بخطوة، مع الترجمة.",
"تذكّر: قدّم طلب التمديد قبل انتهاء الإقامة بوقت كافٍ.",
"وفي النهاية ستعرف ماذا تقول، وما الأوراق التي تحتاجها.",
]
INTRO_DIALOG="أولًا: المحادثة كاملة بسرعة عادية. استمع وانظر إلى الترجمة."
INTRO_SLOW="ثانيًا: الوضع البطيء. استمع إلى كل جملة، ثم ردّدها بصوت عالٍ."
INTRO_PHR="ثالثًا: عبارات مهمة. لنتعلّم عشر عبارات تحتاجها في مكتب الأجانب."
INTRO_QUIZ="رابعًا: اختبار سريع. اختر الإجابة الصحيحة قبل انتهاء العدّ."
OUTRO_AR="شكرًا لك! تابع القناة لتتعلّم الألمانية كل أسبوع، وزُر موقعنا."
