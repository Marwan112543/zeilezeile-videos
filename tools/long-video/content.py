# -*- coding: utf-8 -*-
TOPIC_SLUG = "beim-arzt"
# speakers: A = Dr. Becker (thorsten-high), B = Frau Haddad (ramona-low)
DIALOGUE = [
 ("A","Guten Tag, Frau Haddad. Nehmen Sie bitte Platz. Was fehlt Ihnen denn?","مرحباً يا سيدة حدّاد. تفضّلي بالجلوس. ما الذي يؤلمك؟", False),
 ("B","Guten Tag, Herr Doktor. Ich habe seit drei Tagen Halsschmerzen und Fieber.","مرحباً يا دكتور. عندي منذ ثلاثة أيام ألم في الحلق وحرارة.", True),
 ("A","Haben Sie auch Husten oder Kopfschmerzen?","هل عندك سعال أو صداع أيضاً؟", False),
 ("B","Ja, ich habe starken Husten, und nachts kann ich kaum schlafen.","نعم، عندي سعال شديد، وفي الليل بالكاد أستطيع النوم.", True),
 ("A","Wie hoch ist das Fieber? Haben Sie es gemessen?","كم درجة الحرارة؟ هل قستِها؟", False),
 ("B","Gestern Abend hatte ich achtunddreißig Komma fünf.","مساء أمس كانت ٣٨٫٥.", True),
 ("A","Machen Sie bitte den Mund auf. Ich schaue mir Ihren Hals an.","افتحي فمك من فضلك. سأنظر إلى حلقك.", True),
 ("A","Der Hals ist stark gerötet. Atmen Sie bitte tief ein und aus.","حلقك محمرّ كثيراً. تنفّسي بعمق من فضلك، شهيق وزفير.", False),
 ("B","Ist es etwas Ernstes, Herr Doktor?","هل الأمر خطير يا دكتور؟", False),
 ("A","Nein, keine Sorge. Sie haben eine Erkältung mit einer Mandelentzündung.","لا، لا تقلقي. عندك زكام مع التهاب في اللوزتين.", True),
 ("A","Ich schreibe Ihnen eine Krankschreibung für fünf Tage und ein Rezept.","سأكتب لك إجازة مرضية لخمسة أيام ووصفة طبية.", True),
 ("B","Muss ich Tabletten nehmen?","هل يجب أن آخذ حبوباً؟", False),
 ("A","Ja, nehmen Sie die Tabletten dreimal am Tag nach dem Essen. Und trinken Sie viel Tee.","نعم، خذي الحبوب ثلاث مرات في اليوم بعد الأكل، واشربي الكثير من الشاي.", True),
 ("B","Vielen Dank. Wann soll ich wiederkommen?","شكراً جزيلاً. متى يجب أن أعود؟", True),
 ("A","Wenn es in einer Woche nicht besser ist, kommen Sie bitte noch einmal vorbei.","إذا لم تتحسّني خلال أسبوع، تعالَي مرة أخرى من فضلك.", True),
 ("B","Alles klar, vielen Dank. Auf Wiedersehen!","حسناً، شكراً جزيلاً. إلى اللقاء!", False),
 ("A","Gute Besserung, Frau Haddad!","الشفاء العاجل يا سيدة حدّاد!", True),
]
# (German phrase, Arabic meaning display, Arabic voice explanation (tashkeel), German example, Arabic example translation)
PHRASES = [
 ("Was fehlt Ihnen?","ما الذي يؤلمك؟ / ما مشكلتك؟","هَذَا أَوَّلُ سُؤَالٍ يَسْأَلُهُ الطَّبِيبُ. يَعْنِي: مَا الَّذِي يُؤْلِمُكَ؟ أَوْ: مَا مُشْكِلَتُكَ؟","Du siehst blass aus. Was fehlt dir denn?","تبدو شاحباً. ما بك؟"),
 ("Ich habe Halsschmerzen.","عندي ألم في الحلق.","تَعْنِي: عِنْدِي أَلَمٌ فِي الحَلْقِ. وَتَسْتَطِيعُ أَنْ تَقُولَ هَكَذَا مَعَ أَيِّ مَرَضٍ.","Ich habe seit gestern Halsschmerzen.","عندي ألم في الحلق منذ أمس."),
 ("das Fieber","الحرارة / الحمّى","تَعْنِي: الحَرَارَةُ أَوِ الحُمَّى. وَتَقُولُ: عِنْدِي حُمَّى، بِدُونِ أَدَاةٍ.","Mein Sohn hat hohes Fieber.","ابني عنده حرارة عالية."),
 ("der Husten","السعال","تَعْنِي: السُّعَالُ. وَهِيَ كَلِمَةٌ مُذَكَّرَةٌ، وَلِذَلِكَ نَقُولُ: دِيرْ هُوسْتِنْ.","Ich habe einen trockenen Husten.","عندي سعال جاف."),
 ("seit drei Tagen","منذ ثلاثة أيام","تَعْنِي: مُنْذُ ثَلَاثَةِ أَيَّامٍ. نَسْتَعْمِلُهَا لِلْمُدَّةِ الَّتِي بَدَأَ فِيهَا الأَلَمُ وَمَا زَالَ مُسْتَمِرًّا.","Ich bin seit einer Woche krank.","أنا مريض منذ أسبوع."),
 ("die Krankschreibung","الإجازة المرضية","تَعْنِي: الإِجَازَةُ المَرَضِيَّةُ. سَتَحْتَاجُهَا لِعَمَلِكَ أَوْ لِدِرَاسَتِكَ.","Ich brauche eine Krankschreibung für meinen Arbeitgeber.","أحتاج إجازة مرضية لصاحب العمل."),
 ("das Rezept","الوصفة الطبية","تَعْنِي: الوَصْفَةُ الطِّبِّيَّةُ. تَأْخُذُهَا إِلَى الصَّيْدَلِيَّةِ لِتَشْتَرِيَ الدَّوَاءَ.","Das Rezept bringe ich gleich in die Apotheke.","سآخذ الوصفة حالاً إلى الصيدلية."),
 ("Nehmen Sie die Tabletten dreimal am Tag.","خذ الحبوب ثلاث مرات في اليوم.","تَعْنِي: خُذِ الحُبُوبَ ثَلَاثَ مَرَّاتٍ فِي اليَوْمِ. وَكَلِمَةُ مَالْ تَعْنِي مَرَّةً، مِثْلُ: مَرَّتَيْنِ وَثَلَاثَ مَرَّاتٍ.","Die Tropfen nehmen Sie bitte nach dem Essen.","القطرة تأخذها من فضلك بعد الأكل."),
 ("die Kopfschmerzen","الصداع","تَعْنِي: الصُّدَاعُ. اِنْتَبِهْ: هَذِهِ الكَلِمَةُ تُقَالُ دَائِمًا بِصِيغَةِ الجَمْعِ.","Ich habe starke Kopfschmerzen.","عندي صداع شديد."),
 ("Gute Besserung!","الشفاء العاجل!","تَعْنِي: الشِّفَاءُ العَاجِلُ. تَقُولُهَا لِأَيِّ شَخْصٍ مَرِيضٍ، وَهِيَ لَطِيفَةٌ جِدًّا.","Gute Besserung und bis bald!","الشفاء العاجل وإلى اللقاء قريباً!"),
]
# quiz: q_de, q_ar, options(list of (text,lang)), answer idx, read_options_by_german, answer German sentence
QUIZ = [
 ("Was bedeutet «Was fehlt Ihnen?»","ماذا تعني هذه الجملة؟",["ما اسمك؟","ما الذي يؤلمك؟","أين تسكن؟"],1,False,"Was fehlt Ihnen?"),
 ("Seit wann hat Frau Haddad Halsschmerzen?","منذ متى عند السيدة حدّاد ألم في الحلق؟",["Seit einem Tag.","Seit drei Tagen.","Seit einer Woche."],1,True,"Seit drei Tagen."),
 ("Was bekommt Frau Haddad vom Arzt?","ماذا تأخذ السيدة حدّاد من الطبيب؟",["Eine Krankschreibung und ein Rezept.","Nur eine Überweisung.","Einen Termin beim Zahnarzt."],0,True,"Eine Krankschreibung und ein Rezept."),
 ("Was bedeutet «dreimal am Tag»?","ماذا تعني هذه العبارة؟",["مرة واحدة في اليوم","ثلاث مرات في اليوم","ثلاثة أيام في الأسبوع"],1,False,"Dreimal am Tag."),
 ("Was sagt man zu einem kranken Menschen?","ماذا نقول لشخص مريض؟",["Guten Appetit!","Gute Besserung!","Viel Erfolg!"],1,True,"Gute Besserung!"),
]
SLOW_IDX = list(range(len(DIALOGUE)))
# Arabic voice (with tashkeel)
AR_VOICE = {
 "hook":"هَلْ تَخَافُ مِنَ الذَّهَابِ إِلَى الطَّبِيبِ فِي أَلْمَانْيَا؟ فِي هَذَا الفِيدْيُو سَتَتَعَلَّمُ مُحَادَثَةً كَامِلَةً عِنْدَ الطَّبِيبِ. وَفِي النِّهَايَةِ سَتَعْرِفُ كَيْفَ تَصِفُ الأَلَمَ وَالحَرَارَةَ، وَتَفْهَمُ مَا يَقُولُهُ الدُّكْتُور.",
 "ch1":"أَوَّلًا: المُحَادَثَةُ كَامِلَةً بِسُرْعَةٍ طَبِيعِيَّةٍ. اِسْتَمِعْ وَاقْرَأِ التَّرْجَمَةَ.",
 "ch2":"ثَانِيًا: الوَضْعُ البَطِيءُ. بَعْدَ كُلِّ جُمْلَةٍ تَوَقَّفْ ثَلَاثَ ثَوَانٍ، وَرَدِّدْهَا بِصَوْتٍ عَالٍ.",
 "ch3":"ثَالِثًا: أَهَمُّ العِبَارَاتِ. سَنَشْرَحُ كُلَّ عِبَارَةٍ، ثُمَّ نَسْمَعُ مِثَالًا، ثُمَّ تُرَدِّدُهَا مَعَنَا.",
 "ch4":"رَابِعًا: اخْتِبَارٌ سَرِيعٌ. خَمْسَةُ أَسْئِلَةٍ. فَكِّرْ فِي الجَوَابِ قَبْلَ نِهَايَةِ العَدِّ التَّنَازُلِيِّ.",
 "q":["السُّؤَالُ الأَوَّلُ","السُّؤَالُ الثَّانِي","السُّؤَالُ الثَّالِثُ","السُّؤَالُ الرَّابِعُ","السُّؤَالُ الخَامِسُ"],
 "ans":["الجَوَابُ الصَّحِيحُ هُوَ: أَلِف","الجَوَابُ الصَّحِيحُ هُوَ: بَاء","الجَوَابُ الصَّحِيحُ هُوَ: جِيم"],
 "outro":"شُكْرًا لِلْمُشَاهَدَةِ. تَابِعِ القَنَاةَ، وَاكْتُبْ لَنَا فِي التَّعْلِيقَاتِ أَيَّ مَوْقِفٍ تُرِيدُ أَنْ نَشْرَحَهُ فِي الفِيدْيُو القَادِمِ. إِلَى اللِّقَاءِ.",
}
HOOK_AR = "خايف من موعد الطبيب في ألمانيا؟"
HOOK_SUB = "تعلّم محادثة كاملة عند الطبيب: صف الألم والحرارة وافهم الدكتور"
