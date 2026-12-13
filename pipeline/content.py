# -*- coding: utf-8 -*-
DIALOGUE=[
("A","Guten Morgen, Frau Hassan. Nehmen Sie bitte Platz. Was führt Sie zu mir?","صباح الخير سيدة حسن. تفضّلي بالجلوس. ما الذي جاء بكِ إليّ؟"),
("B","Guten Morgen, Herr Doktor. Ich habe seit drei Tagen starke Halsschmerzen und Husten.","صباح الخير يا دكتور. عندي منذ ثلاثة أيام ألم شديد في الحلق وسعال."),
("A","Haben Sie auch Fieber?","هل عندك حرارة أيضاً؟"),
("B","Ja, gestern Abend hatte ich achtunddreißig Komma fünf.","نعم، مساء أمس كانت حرارتي ٣٨٫٥."),
("A","Tut es weh, wenn Sie schlucken?","هل يؤلمك عند البلع؟"),
("B","Ja, besonders morgens. Außerdem bin ich sehr müde und habe Kopfschmerzen.","نعم، خصوصاً في الصباح. وأيضاً أنا متعبة جداً وعندي صداع."),
("A","Sind Sie gegen etwas allergisch?","هل عندك حساسية من شيء ما؟"),
("B","Ja, ich bin allergisch gegen Penicillin.","نعم، عندي حساسية من البنسلين."),
("A","Gut, dass Sie das sagen. Ich höre jetzt Ihre Lunge ab. Bitte atmen Sie tief ein und aus.","جيد أنكِ قلتِ ذلك. سأستمع الآن إلى رئتيك. تنفّسي بعمق شهيقاً وزفيراً."),
("A","Der Hals ist stark gerötet. Sie haben eine Mandelentzündung.","الحلق محمرّ جداً. عندك التهاب في اللوزتين."),
("B","Muss ich Antibiotika nehmen?","هل يجب أن آخذ مضاداً حيوياً؟"),
("A","Nein, das ist nicht nötig. Ich verschreibe Ihnen Halstabletten und ein Mittel gegen das Fieber.","لا، ليس ضرورياً. سأصف لكِ أقراص حلق ودواءً للحرارة."),
("B","Wie oft muss ich die Tabletten nehmen?","كم مرة يجب أن آخذ الأقراص؟"),
("A","Dreimal am Tag nach dem Essen. Trinken Sie viel Tee und bleiben Sie zu Hause.","ثلاث مرات يومياً بعد الأكل. اشربي كثيراً من الشاي وابقي في البيت."),
("A","Ich schreibe Sie bis Freitag krank. Hier ist Ihre Krankmeldung.","سأعطيكِ إجازة مرضية حتى يوم الجمعة. هذه شهادتك المرضية."),
("B","Vielen Dank, Herr Doktor. Auf Wiedersehen!","شكراً جزيلاً يا دكتور. إلى اللقاء!"),
]
HOOK=["هل تخاف من الذهاب إلى الطبيب في ألمانيا؟ ولا تعرف كيف تشرح الألم أو الأعراض؟",
"في هذا الفيديو ستسمع حواراً كاملاً عند الطبيب، ثم ستعيد كل جملة بصوتك، وتتعلم عشر جمل مهمة.",
"وفي النهاية ستستطيع أن تقول بالألمانية: عندي حرارة، وعندي ألم في الحلق، وأحتاج إلى إجازة مرضية."]
# (german, arabic meaning, arabic tip, example)
PHRASES=[
("Ich habe einen Termin.","عندي موعد.","تقولها عند الاستقبال في العيادة. ولا تنسَ أن تذكر الساعة.","Ich habe um zehn Uhr einen Termin bei Doktor Weber."),
("Ich habe Halsschmerzen.","عندي ألم في الحلق.","كلمة شميرتسن تعني ألماً. يمكنك أن تضع قبلها أي عضو: رأس، بطن، ظهر.","Seit gestern habe ich Bauchschmerzen."),
("seit drei Tagen","منذ ثلاثة أيام.","كلمة زايت تعني منذ، وتُستخدم مع الحالة المستمرة حتى الآن. والطبيب يسأل عنها دائماً.","Ich habe seit zwei Tagen Husten."),
("Ich habe Fieber.","عندي حرارة.","في الألمانية نقول: أملك حرارة، ولا نقول: أنا حرارة.","Mein Sohn hat hohes Fieber."),
("Ich bin allergisch gegen …","عندي حساسية من …","بعد كلمة غيغن تضع اسم الدواء أو الطعام. وهذه جملة مهمة جداً لسلامتك.","Ich bin allergisch gegen Nüsse."),
("Wie oft muss ich das nehmen?","كم مرة يجب أن آخذ هذا؟","سؤال أساسي عن الدواء. والجواب يكون مثلاً: دراي مال أم تاغ، أي ثلاث مرات يومياً.","Wie oft muss ich die Tropfen nehmen?"),
("Ich brauche eine Krankmeldung.","أحتاج إلى إجازة مرضية.","تعطيها لصاحب العمل أو للمدرسة. وفي ألمانيا تُسمى أيضاً كرانكشرايبونغ.","Ich brauche eine Krankmeldung für meinen Arbeitgeber."),
("das Rezept","الوصفة الطبية.","تأخذ الوصفة من الطبيب ثم تذهب بها إلى الصيدلية. وتقول: داس رزيبت، فالكلمة محايدة.","Der Arzt gibt mir ein Rezept für die Apotheke."),
("Es tut hier weh.","يؤلمني هنا.","تشير بيدك إلى مكان الألم وتقول هذه الجملة. وكلمة فيه تعني يؤلم.","Mein Rücken tut sehr weh."),
("Können Sie das bitte wiederholen?","هل يمكنك أن تعيد ذلك من فضلك؟","أهم جملة عندما لا تفهم. لا تخجل، فالأطباء معتادون عليها.","Entschuldigung, ich habe das nicht verstanden. Können Sie das bitte langsamer sagen?"),
]
# quiz: arabic question (spoken), german prompt (spoken german or None), options [(lang,text)], answer idx
QUIZ=[
("ماذا تعني هذه الجملة؟","Ich bin allergisch gegen Penicillin.",[("ar","عندي حساسية من البنسلين"),("ar","أحب البنسلين"),("ar","أحتاج إلى بنسلين")],0),
("كيف تقول بالألمانية: عندي حرارة؟",None,[("de","Ich habe Fieber."),("de","Ich bin Fieber."),("de","Ich mache Fieber.")],0),
("ماذا تعني كلمة Krankmeldung؟","Die Krankmeldung",[("ar","وصفة طبية"),("ar","إجازة مرضية"),("ar","موعد")],1),
("ماذا تعني هذه الجملة؟","Dreimal am Tag nach dem Essen.",[("ar","مرة واحدة في الأسبوع"),("ar","ثلاث مرات يومياً بعد الأكل"),("ar","كل ثلاثة أيام")],1),
]
OUTRO="شكراً لمشاهدتكم. إذا أعجبك الفيديو فاشترك في القناة، وزر موقعنا زيلة زيلة نقطة أونلاين، واكتب لنا في التعليقات أي موقف تريد أن نشرحه في الفيديو القادم."
