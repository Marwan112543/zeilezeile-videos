# -*- coding: utf-8 -*-
TOPIC="Termin am Telefon vereinbaren"
SLUG="termin-am-telefon-vereinbaren"
# speaker A = Rezeption (Ramona), B = Anrufer Karim (Thorsten)
DIALOG=[
("A","Praxis Dr. Weber, guten Tag. Was kann ich für Sie tun?","عيادة الدكتور فيبر، مرحبًا. كيف يمكنني مساعدتك؟"),
("B","Guten Tag, hier spricht Karim Hassan. Ich möchte gern einen Termin vereinbaren.","مرحبًا، معك كريم حسن. أودّ حجز موعد."),
("A","Worum geht es denn?","ما الموضوع؟"),
("B","Ich habe seit drei Tagen Zahnschmerzen.","أعاني من ألم في الأسنان منذ ثلاثة أيام."),
("A","Das tut mir leid. Haben Sie nächste Woche Zeit?","آسفة لسماع ذلك. هل لديك وقت الأسبوع القادم؟"),
("B","Leider nicht. Haben Sie vielleicht schon diese Woche etwas frei?","للأسف لا. هل لديكم شيء فارغ هذا الأسبوع؟"),
("A","Moment, ich schaue nach. Am Donnerstag um 10 Uhr wäre noch ein Termin frei.","لحظة، سأتحقق. يوم الخميس الساعة العاشرة يوجد موعد فارغ."),
("B","Donnerstag um 10 Uhr passt mir leider nicht, da muss ich arbeiten. Geht es auch am Nachmittag?","الخميس العاشرة لا يناسبني، فعليّ أن أعمل. هل يمكن بعد الظهر؟"),
("A","Ja, um 15:30 Uhr hätte ich noch etwas.","نعم، الساعة الثالثة والنصف عصرًا لدي موعد."),
("B","Das passt mir gut. Den nehme ich.","هذا يناسبني. سآخذه."),
("A","Gut. Können Sie Ihren Nachnamen bitte buchstabieren?","حسنًا. هل يمكنك تهجئة اسم عائلتك من فضلك؟"),
("B","Gern. Hassan: H, A, S, S, A, N.","بكل سرور. حسن: هاء، ألف، سين، سين، ألف، نون."),
("A","Danke. Bitte bringen Sie Ihre Versichertenkarte mit.","شكرًا. من فضلك أحضر بطاقة التأمين الصحي."),
("B","Natürlich. Und wenn ich nicht kommen kann, sage ich rechtzeitig ab.","بالطبع. وإذا لم أستطع الحضور فسألغي في الوقت المناسب."),
("A","Sehr gut. Bitte sagen Sie spätestens 24 Stunden vorher ab.","ممتاز. من فضلك ألغِ قبل 24 ساعة على الأكثر."),
("B","Alles klar. Vielen Dank und auf Wiederhören!","تمام. شكرًا جزيلًا ومع السلامة!"),
("A","Auf Wiederhören, Herr Hassan!","مع السلامة يا سيد حسن!"),
]
# (german, arabic explanation, example)
PHRASES=[
("einen Termin vereinbaren","تعني: حجز أو ترتيب موعد. هذه أهم جملة عندما تتصل بعيادة أو مكتب.","Ich möchte gern einen Termin vereinbaren."),
("Worum geht es?","تعني: ما الموضوع؟ يسألك بها الموظف ليفهم سبب اتصالك.","Worum geht es denn? Haben Sie Schmerzen?"),
("Haben Sie noch etwas frei?","تعني: هل لديكم موعد فارغ؟ جملة مفيدة جدًا عندما تحتاج موعدًا بسرعة.","Haben Sie diese Woche noch etwas frei?"),
("Das passt mir.","تعني: هذا يناسبني. وللرفض نقول: لا يناسبني، مع كلمة «leider» أي للأسف.","Der Termin passt mir leider nicht."),
("am Vormittag, am Nachmittag","تعني: قبل الظهر، وبعد الظهر. تساعدك على اختيار الوقت المناسب.","Geht es auch am Nachmittag?"),
("buchstabieren","تعني: تهجئة الحروف. في ألمانيا يطلبون منك تهجئة اسمك كثيرًا.","Können Sie Ihren Namen bitte buchstabieren?"),
("die Versichertenkarte","تعني: بطاقة التأمين الصحي. لا تنسَ إحضارها إلى الطبيب.","Bitte bringen Sie Ihre Versichertenkarte mit."),
("einen Termin absagen","تعني: إلغاء موعد. في ألمانيا من المهم أن تلغي في الوقت المناسب.","Ich muss den Termin leider absagen."),
("einen Termin verschieben","تعني: تأجيل الموعد أو نقله إلى يوم آخر.","Kann ich den Termin auf Montag verschieben?"),
("Können Sie das bitte wiederholen?","تعني: هل يمكنك أن تعيد ذلك من فضلك؟ ممتازة عندما لا تفهم على الهاتف.","Können Sie das bitte wiederholen? Ich habe Sie nicht verstanden."),
("Auf Wiederhören!","تعني: مع السلامة، وتقال على الهاتف فقط. وجهًا لوجه نقول: auf Wiedersehen.","Vielen Dank und auf Wiederhören!"),
]
# question_ar, [A,B,C], correct index, german-for-voice-of-answers
QUIZ=[
("كيف تقول: أريد حجز موعد؟",["Ich möchte einen Termin vereinbaren.","Ich möchte den Termin absagen.","Ich möchte meine Versichertenkarte."],0),
("الموعد لا يناسبك. ماذا تقول؟",["Das passt mir gut.","Das passt mir leider nicht.","Das ist sehr schön."],1),
("ماذا تعني هذه الجملة؟|Auf Wiederhören!",["إلى اللقاء وجهًا لوجه","مع السلامة على الهاتف","صباح الخير"],1),
("تريد نقل الموعد إلى يوم آخر. ماذا تقول؟",["Ich möchte den Termin verschieben.","Ich möchte buchstabieren.","Ich habe Hunger."],0),
("ماذا تعني هذه الجملة؟|Können Sie das bitte wiederholen?",["هل يمكنك أن تعيد ذلك من فضلك؟","هل يمكنك أن تكتب اسمك؟","كم الساعة الآن؟"],0),
]
