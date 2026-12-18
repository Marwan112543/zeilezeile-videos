import json, subprocess, sys, wave, os, re
from piper import PiperVoice, SynthesisConfig
V = sys.argv[1]; OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
voices = {
 'A': PiperVoice.load(f'{V}/de_DE-kerstin-low.onnx'),      # Apothekerin
 'K': PiperVoice.load(f'{V}/de_DE-thorsten-high.onnx'),    # Kunde
 'X': PiperVoice.load(f'{V}/de_DE-thorsten-high.onnx'),    # Beispielsaetze / Vokabeln
 'AR': PiperVoice.load(f'{V}/ar_JO-kareem-medium.onnx'),
}
DIALOG = [
 ('A','Guten Tag! Wie kann ich Ihnen helfen?','مرحباً! كيف يمكنني مساعدتك؟'),
 ('K','Guten Tag. Ich habe seit zwei Tagen Halsschmerzen und Husten.','مرحباً. لديّ منذ يومين ألم في الحلق وسعال.'),
 ('A','Haben Sie auch Fieber?','هل لديك حرارة أيضاً؟'),
 ('K','Nein, Fieber habe ich nicht, aber ich fühle mich sehr müde.','لا، ليست لدي حرارة، لكنني أشعر بتعب شديد.'),
 ('A','Haben Sie ein Rezept vom Arzt?','هل معك وصفة طبية من الطبيب؟'),
 ('K','Nein, leider nicht. Gibt es etwas ohne Rezept?','لا، للأسف. هل يوجد شيء بدون وصفة؟'),
 ('A','Ja, ich empfehle Ihnen diese Lutschtabletten und einen Hustensaft.','نعم، أنصحك بهذه الأقراص وبشراب للسعال.'),
 ('K','Wie oft muss ich die Tabletten nehmen?','كم مرة يجب أن آخذ الأقراص؟'),
 ('A','Dreimal täglich nach dem Essen. Den Saft nehmen Sie abends.','ثلاث مرات يومياً بعد الأكل. أما الشراب فتأخذه في المساء.'),
 ('K','Gibt es Nebenwirkungen?','هل هناك آثار جانبية؟'),
 ('A','Der Saft kann müde machen. Trinken Sie bitte viel Wasser.','الشراب قد يسبب النعاس. اشرب الكثير من الماء من فضلك.'),
 ('K','Gut, das nehme ich. Was kostet das zusammen?','حسناً، سآخذه. كم المبلغ الإجمالي؟'),
 ('A','Das macht zwölf Euro achtzig. Brauchen Sie eine Quittung?','المجموع اثنا عشر يورو وثمانون سنتاً. هل تحتاج إلى إيصال؟'),
 ('K','Nein, danke. Ich zahle mit Karte.','لا، شكراً. سأدفع بالبطاقة.'),
 ('A','Gute Besserung!','الشفاء العاجل!'),
 ('K','Danke, auf Wiedersehen!','شكراً، إلى اللقاء!'),
]
SLOW = [1,4,5,6,7,8,10,13]   # indices of dialog lines for slow mode
PHRASES = [
 ('das Rezept','وصفة طبية','Ich habe ein Rezept von meinem Arzt.'),
 ('ohne Rezept','بدون وصفة','Dieses Mittel gibt es ohne Rezept.'),
 ('die Halsschmerzen','ألم الحلق','Ich habe seit gestern Halsschmerzen.'),
 ('der Husten','السعال','Mein Husten wird schlimmer.'),
 ('das Fieber','الحرارة المرتفعة','Mein Kind hat Fieber.'),
 ('die Tablette','القرص','Nehmen Sie eine Tablette mit Wasser.'),
 ('dreimal täglich','ثلاث مرات يومياً','Sie müssen das Medikament dreimal täglich nehmen.'),
 ('die Nebenwirkung','الأثر الجانبي','Hat das Medikament Nebenwirkungen?'),
 ('Ich empfehle Ihnen …','أنصحك بـ …','Ich empfehle Ihnen diese Salbe.'),
 ('Gute Besserung!','الشفاء العاجل!','Gute Besserung und bleiben Sie zu Hause!'),
]
QUIZ = [
 ('ماذا تعني كلمة «Rezept»؟',['وصفة طبية','إيصال الدفع','حرارة مرتفعة'],0,'Rezept = وصفة طبية'),
 ('ماذا تعني «dreimal täglich»؟',['مرة واحدة يومياً','ثلاث مرات يومياً','ثلاثة أيام'],1,'dreimal täglich = ثلاث مرات يومياً'),
 ('كيف تسأل عن الآثار الجانبية للدواء؟',['Gibt es Nebenwirkungen?','Wo ist die Toilette?','Was kostet das?'],0,'Gibt es Nebenwirkungen?'),
 ('ماذا تقول لشخص مريض؟',['Guten Appetit!','Gute Reise!','Gute Besserung!'],2,'Gute Besserung! = الشفاء العاجل'),
]
ORD=['الأول','الثاني','الثالث','الرابع']
AR = {
 'hook':'هل تعرف ماذا تقول في الصيدلية في ألمانيا؟ في هذا الفيديو ستسمع محادثة كاملة بالألمانية عند الصيدلي. وفي النهاية ستستطيع أن تطلب دواءً، وأن تسأل عن الجرعة والآثار الجانبية.',
 'ch2':'أولاً، استمع إلى المحادثة كاملة بسرعة عادية.',
 'ch3':'الآن الوضع البطيء. استمع إلى كل جملة، ثم ردّدها بصوت عال بعد الصوت.',
 'ch4':'الآن أهم الكلمات والعبارات في هذه المحادثة.',
 'ch5':'والآن اختبار سريع. جاوب قبل أن ينتهي العدّ.',
 'out':'إذا استفدت من الفيديو، تابع القناة، واكتب لنا في التعليقات أي موقف تريد أن نشرحه في الفيديو القادم. زوروا موقعنا zeilezeile.online.',
}
SR=24000
clips = {}
def synth(key, eng, text, slow=1.0):
    v = voices[eng]
    cfg = SynthesisConfig(length_scale=(1.0 if eng!='AR' else 1.05)*slow)
    raw = b''; sr=None
    for ch in v.synthesize(text, cfg):
        raw += ch.audio_int16_bytes; sr = ch.sample_rate
    p=f'{OUT}/{key}.raw.wav'
    with wave.open(p,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(raw)
    q=f'{OUT}/{key}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ar',str(SR),'-ac','1','-af',
      'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,loudnorm=I=-16:TP=-1.5:LRA=11',q],check=True)
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',q]))
    clips[key]=d; return d
for k,t in AR.items(): synth('ar_'+k,'AR',t)
for i,(s,de,ar) in enumerate(DIALOG):
    synth(f'dl{i}', 'A' if s=='A' else 'K', de)
    synth(f'dlslow{i}', 'A' if s=='A' else 'K', de, 1.45)
    synth(f'dlar{i}','AR',ar)
for i,(de,ar,ex) in enumerate(PHRASES):
    synth(f'ph{i}','X',de, 1.2); synth(f'phar{i}','AR',ar); synth(f'phex{i}','X',ex)
for i,(q,opts,c,ans) in enumerate(QUIZ):
    synth(f'qq{i}','AR',f'السؤال {ORD[i]}. {q}')
    for j,o in enumerate(opts):
        is_de = bool(re.search('[A-Za-z]',o))
        synth(f'qo{i}{j}','X' if is_de else 'AR',o)
    synth(f'qa{i}','AR','الإجابة الصحيحة: '+'ABC'[c].replace('A','أ').replace('B','ب').replace('C','ج')+'.')
    if re.search('[A-Za-z]',ans.split('=')[0]): synth(f'qad{i}','X',ans.split('=')[0].strip())
json.dump({'clips':clips,'DIALOG':DIALOG,'SLOW':SLOW,'PHRASES':PHRASES,'QUIZ':QUIZ,'AR':AR},open(f'{OUT}/clips.json','w'),ensure_ascii=False,indent=1)
print('done',len(clips),sum(clips.values()))
