/* Beyond the Joints: page content that the interactive parts draw from. Every item carries English and Arabic. */
window.BTJ = {
  /* Fill these in to switch on the contact buttons (leave empty to hide them). */
  contact: { email: '', instagram: '' },

  handFacts: [
    { en: 'RA often starts in the small joints of the hands and feet.', ar: 'غالبًا يبدأ التهاب المفاصل الروماتويدي في المفاصل الصغيرة لليدين والقدمين.' },
    { en: 'It usually affects the same joints on both sides of the body.', ar: 'يصيب عادةً المفاصل نفسها في جانبي الجسم معًا.' },
    { en: 'Stiffness is often worst in the morning and can last more than 30 minutes.', ar: 'يكون التيبّس أشدّ في الصباح غالبًا، وقد يستمر أكثر من 30 دقيقة.' },
    { en: 'Joints can feel warm, swollen and tender, even when the person looks well.', ar: 'قد تكون المفاصل دافئة ومتورّمة ومؤلمة عند اللمس حتى لو بدا الشخص بصحة جيدة.' }
  ],

  jointStates: [
    { en: 'Healthy joint', ar: 'مفصل سليم' },
    { en: 'Early inflammation', ar: 'التهاب مبكر' },
    { en: 'Rheumatoid arthritis', ar: 'التهاب المفاصل الروماتويدي' }
  ],
  jointParts: [
    { x: 23, y: 56,
      name: { en: 'Joint lining (synovium)', ar: 'بطانة المفصل (الغشاء الزليلي)' },
      healthy: { en: 'A thin lining that makes a little fluid so the joint moves smoothly.', ar: 'بطانة رقيقة تفرز قليلًا من السائل ليتحرك المفصل بسلاسة.' },
      ra: { en: 'The immune system attacks it by mistake. It becomes swollen, thick and inflamed, which causes pain, warmth and stiffness.', ar: 'يهاجمها جهاز المناعة عن طريق الخطأ فتتورّم وتزداد سماكتها وتلتهب، وهذا يسبب الألم والدفء والتيبّس.' } },
    { x: 60, y: 58.5,
      name: { en: 'Cartilage', ar: 'الغضروف' },
      healthy: { en: 'A smooth cushion that covers the ends of the bones.', ar: 'وسادة ملساء تغطي أطراف العظام.' },
      ra: { en: 'Ongoing inflammation can slowly wear the cartilage away, so the space between the bones gets smaller.', ar: 'الالتهاب المستمر قد يُتلف الغضروف تدريجيًا فتضيق المسافة بين العظام.' } },
    { x: 70.5, y: 49,
      name: { en: 'Bone', ar: 'العظم' },
      healthy: { en: 'Strong bone ends that meet inside the joint.', ar: 'أطراف عظمية قوية تلتقي داخل المفصل.' },
      ra: { en: 'Without treatment, inflammation can erode the bone at the edges of the joint. Early treatment helps prevent this.', ar: 'من دون علاج قد يسبب الالتهاب تآكلًا في العظم عند حواف المفصل، والعلاج المبكر يساعد على منع ذلك.' } }
  ],

  symptoms: [
    { t: { en: 'Joint Pain', ar: 'ألم المفاصل' }, s: { en: 'Aching, tender joints', ar: 'مفاصل مؤلمة وحساسة للمس' },
      d: { en: 'A throbbing, aching pain, often in the fingers, wrists and feet. It is usually worse after resting and in the morning.', ar: 'ألم نابض ومستمر، غالبًا في الأصابع والمعصمين والقدمين، ويزداد عادةً بعد الراحة وفي الصباح.' } },
    { t: { en: 'Swelling', ar: 'التورّم' }, s: { en: 'Puffy, warm joints', ar: 'مفاصل منتفخة ودافئة' },
      d: { en: 'The joint lining becomes inflamed, so joints can look puffy and feel warm and tender to the touch.', ar: 'تلتهب بطانة المفصل فيبدو المفصل منتفخًا ويكون دافئًا ومؤلمًا عند اللمس.' } },
    { t: { en: 'Morning Stiffness', ar: 'التيبّس الصباحي' }, s: { en: 'Hard to move after waking', ar: 'صعوبة الحركة بعد الاستيقاظ' },
      d: { en: 'Joints feel stiff and hard to move after waking up or sitting still. In RA this often lasts more than 30 minutes.', ar: 'تكون المفاصل متيبّسة وصعبة الحركة بعد الاستيقاظ أو الجلوس طويلًا، وفي الروماتويد يستمر ذلك غالبًا أكثر من 30 دقيقة.' } },
    { t: { en: 'Chronic Fatigue', ar: 'التعب المزمن' }, s: { en: 'Tiredness that rest does not fix', ar: 'إرهاق لا تزيله الراحة' },
      d: { en: 'A deep, whole-body tiredness that sleep does not fully fix. It is one of the most common and least visible symptoms.', ar: 'إرهاق عميق في الجسم كله لا يزول تمامًا بالنوم، وهو من أكثر الأعراض شيوعًا وأقلّها وضوحًا للآخرين.' } },
    { t: { en: 'Both Sides', ar: 'الجانبان معًا' }, s: { en: 'The same joints, left and right', ar: 'المفاصل نفسها يمينًا ويسارًا' },
      d: { en: 'RA usually affects joints symmetrically. If one wrist is affected, the other often is too.', ar: 'يصيب الروماتويد المفاصل بشكل متناظر عادةً، فإذا أُصيب أحد المعصمين فغالبًا يُصاب الآخر.' } },
    { t: { en: 'Warmth & Redness', ar: 'الدفء والاحمرار' }, s: { en: 'Signs of inflammation', ar: 'علامات الالتهاب' },
      d: { en: 'Inflamed joints may feel warm and sometimes look red. These are signs that the immune system is active in the joint.', ar: 'قد تكون المفاصل الملتهبة دافئة وأحيانًا حمراء، وهذه علامات على نشاط جهاز المناعة داخل المفصل.' } },
    { t: { en: 'Less Movement', ar: 'حركة أقل' }, s: { en: 'Weaker grip, smaller range', ar: 'قبضة أضعف ومدى حركة أقل' },
      d: { en: 'Opening a jar, turning a key or typing can become difficult when joints are painful and swollen.', ar: 'قد يصعب فتح علبة أو إدارة مفتاح أو الكتابة على لوحة المفاتيح عندما تكون المفاصل مؤلمة ومتورّمة.' } },
    { t: { en: 'Feeling Unwell', ar: 'الشعور بالتوعّك' }, s: { en: 'Mild fever, low appetite', ar: 'حرارة خفيفة وقلة شهية' },
      d: { en: 'Some people have a mild fever, a low appetite or lose weight, especially during a flare.', ar: 'يعاني بعض الأشخاص من حرارة خفيفة أو قلة الشهية أو نقص الوزن، خصوصًا أثناء نوبات نشاط المرض.' } }
  ],

  checker: [
    { en: 'Pain in the small joints of my hands or feet', ar: 'ألم في المفاصل الصغيرة لليدين أو القدمين' },
    { en: 'Swollen or warm joints', ar: 'مفاصل متورّمة أو دافئة' },
    { en: 'Morning stiffness that lasts more than 30 minutes', ar: 'تيبّس صباحي يستمر أكثر من 30 دقيقة' },
    { en: 'The same joints on both sides of my body', ar: 'المفاصل نفسها في جانبي الجسم' },
    { en: 'Tiredness that rest does not fix', ar: 'تعب لا تزيله الراحة' },
    { en: 'Difficulty gripping or making a fist', ar: 'صعوبة في الإمساك بالأشياء أو قبض اليد' }
  ],

  myths: [
    { m: { en: 'RA only affects older adults.', ar: 'التهاب المفاصل الروماتويدي يصيب كبار السن فقط.' },
      f: { en: 'RA can affect people of different ages, including young adults.', ar: 'قد يصيب الروماتويد أشخاصًا من أعمار مختلفة، ومنهم الشباب.' },
      x: { en: 'It can start at any age, and many people are diagnosed while studying or starting their careers.', ar: 'قد يبدأ في أي عمر، وكثيرون يُشخَّصون وهم في مرحلة الدراسة أو بداية حياتهم المهنية.' } },
    { m: { en: 'RA and osteoarthritis are the same.', ar: 'التهاب المفاصل الروماتويدي والفُصال العظمي (خشونة المفاصل) شيء واحد.' },
      f: { en: 'RA is an autoimmune disease, while osteoarthritis is a different joint condition.', ar: 'الروماتويد مرض مناعي ذاتي، أما الفُصال العظمي فحالة مختلفة تصيب المفاصل.' },
      x: { en: 'Osteoarthritis is linked to wear of the joint over time. In RA the immune system attacks the joint lining.', ar: 'يرتبط الفُصال العظمي بتآكل المفصل مع مرور الوقت، أما في الروماتويد فيهاجم جهاز المناعة بطانة المفصل.' } },
    { m: { en: 'RA only affects the joints.', ar: 'التهاب المفاصل الروماتويدي يصيب المفاصل فقط.' },
      f: { en: 'RA can affect other parts of the body too.', ar: 'قد يؤثر الروماتويد في أجزاء أخرى من الجسم أيضًا.' },
      x: { en: 'It can involve the eyes, skin, lungs, heart and blood, and it often causes fatigue.', ar: 'قد يشمل العينين والجلد والرئتين والقلب والدم، ويسبب التعب في كثير من الأحيان.' } },
    { m: { en: 'If someone looks well, they must be fine.', ar: 'من يبدو بصحة جيدة فهو بخير.' },
      f: { en: 'Someone with RA can look well while having symptoms that affect daily life.', ar: 'قد يبدو المصاب بالروماتويد بصحة جيدة وهو يعاني أعراضًا تؤثر في حياته اليومية.' },
      x: { en: 'Pain, stiffness and fatigue are often invisible to other people.', ar: 'الألم والتيبّس والتعب أعراض لا يراها الآخرون غالبًا.' } },
    { m: { en: 'Smoking has nothing to do with RA.', ar: 'لا علاقة للتدخين بالتهاب المفاصل الروماتويدي.' },
      f: { en: 'Smoking increases the risk of developing RA and can make it harder to treat.', ar: 'التدخين يزيد خطر الإصابة بالروماتويد وقد يجعل علاجه أصعب.' },
      x: { en: 'Only 33% of the young adults in this project\'s survey knew this.', ar: 'لم يعرف ذلك سوى 33% من الشباب المشاركين في استبيان هذا المشروع.' } },
    { m: { en: 'There is no cure, so nothing can be done.', ar: 'لا يوجد شفاء تام، إذن لا يمكن فعل شيء.' },
      f: { en: 'Treatment can control inflammation, slow the disease and protect the joints.', ar: 'العلاج يسيطر على الالتهاب ويبطئ تقدّم المرض ويحمي المفاصل.' },
      x: { en: 'The earlier treatment starts, the better the chance of preventing long-term damage.', ar: 'كلما بدأ العلاج أبكر زادت فرصة تجنّب الضرر على المدى الطويل.' } },
    { m: { en: 'People with RA should avoid exercise.', ar: 'على المصابين بالروماتويد تجنّب الرياضة.' },
      f: { en: 'Regular, gentle movement helps keep joints flexible and muscles strong.', ar: 'الحركة المنتظمة واللطيفة تحافظ على مرونة المفاصل وقوة العضلات.' },
      x: { en: 'Walking, swimming and stretching are common choices. A doctor or physiotherapist can advise what suits each person.', ar: 'المشي والسباحة وتمارين الإطالة خيارات شائعة، والطبيب أو أخصائي العلاج الطبيعي يحدد ما يناسب كل شخص.' } },
    { m: { en: 'RA is just ordinary aches and pains.', ar: 'الروماتويد مجرد آلام عادية.' },
      f: { en: 'RA is a chronic disease that needs medical diagnosis and care.', ar: 'الروماتويد مرض مزمن يحتاج إلى تشخيص ورعاية طبية.' },
      x: { en: 'Joint pain, swelling or stiffness that lasts for weeks is a reason to see a doctor.', ar: 'ألم المفاصل أو تورّمها أو تيبّسها لأسابيع سبب كافٍ لزيارة الطبيب.' } }
  ],

  quiz: [
    { q: { en: 'RA only affects older adults.', ar: 'التهاب المفاصل الروماتويدي يصيب كبار السن فقط.' }, a: false, pct: 71.4,
      e: { en: 'RA can begin at any age, including in young adults.', ar: 'قد يبدأ الروماتويد في أي عمر، ومنه مرحلة الشباب.' } },
    { q: { en: 'RA and osteoarthritis are the same condition.', ar: 'التهاب المفاصل الروماتويدي والفُصال العظمي حالة واحدة.' }, a: false, pct: 52.7,
      e: { en: 'RA is autoimmune. Osteoarthritis is a different condition linked to wear of the joint.', ar: 'الروماتويد مرض مناعي ذاتي، والفُصال العظمي حالة مختلفة ترتبط بتآكل المفصل.' } },
    { q: { en: 'RA can affect parts of the body beyond the joints.', ar: 'قد يؤثر الروماتويد في أجزاء من الجسم غير المفاصل.' }, a: true, pct: 46.2,
      e: { en: 'It can involve the eyes, skin, lungs, heart and blood.', ar: 'قد يشمل العينين والجلد والرئتين والقلب والدم.' } },
    { q: { en: 'Fatigue can be a symptom of RA.', ar: 'قد يكون التعب والإرهاق من أعراض الروماتويد.' }, a: true, pct: 59.3,
      e: { en: 'Fatigue is one of the most common symptoms, and one of the least visible.', ar: 'التعب من أكثر الأعراض شيوعًا ومن أقلّها ظهورًا للآخرين.' } },
    { q: { en: 'Morning stiffness and joint swelling are symptoms of RA.', ar: 'التيبّس الصباحي وتورّم المفاصل من أعراض الروماتويد.' }, a: true, pct: 60.4,
      e: { en: 'Stiffness that lasts more than 30 minutes in the morning is a typical sign.', ar: 'التيبّس الذي يستمر أكثر من 30 دقيقة صباحًا علامة مميّزة.' } },
    { q: { en: 'Smoking can increase the risk of developing RA.', ar: 'قد يزيد التدخين خطر الإصابة بالروماتويد.' }, a: true, pct: 33,
      e: { en: 'Smoking is one of the best-known risk factors that a person can change.', ar: 'التدخين من أشهر عوامل الخطر التي يمكن للشخص تغييرها.' } },
    { q: { en: 'Someone with RA can look well while experiencing symptoms that affect daily activities.', ar: 'قد يبدو المصاب بالروماتويد بصحة جيدة من الخارج رغم معاناته من أعراض تؤثر في أنشطته اليومية.' }, a: true, pct: 72.5,
      e: { en: 'Many RA symptoms cannot be seen from the outside.', ar: 'كثير من أعراض الروماتويد لا تُرى من الخارج.' } }
  ],

  body: [
    { x: 50, y: 4.5, t: { en: 'Energy & mood', ar: 'الطاقة والمزاج' },
      d: { en: 'Fatigue is one of the most common effects of RA. Living with long-term pain can also affect mood, sleep and concentration.', ar: 'التعب من أكثر آثار الروماتويد شيوعًا، والعيش مع ألم طويل الأمد قد يؤثر أيضًا في المزاج والنوم والتركيز.' } },
    { x: 45, y: 8.6, t: { en: 'Eyes & mouth', ar: 'العينان والفم' },
      d: { en: 'Some people get dry, gritty or red eyes and a dry mouth. Eye pain or changes in vision should be checked quickly.', ar: 'يعاني بعض الأشخاص من جفاف العينين أو احمرارهما أو الإحساس بوجود رمل فيهما ومن جفاف الفم. ألم العين أو تغيّر النظر يستدعي فحصًا سريعًا.' } },
    { x: 41, y: 27, t: { en: 'Lungs', ar: 'الرئتان' },
      d: { en: 'Inflammation can affect the lungs and their lining, which may cause breathlessness or a cough that does not go away.', ar: 'قد يصل الالتهاب إلى الرئتين وغشائهما فيسبب ضيقًا في التنفس أو سعالًا مستمرًا.' } },
    { x: 56, y: 30, t: { en: 'Heart & blood vessels', ar: 'القلب والأوعية الدموية' },
      d: { en: 'Long-term inflammation raises the risk of heart and blood vessel disease. Controlling RA and not smoking help protect the heart.', ar: 'الالتهاب المزمن يرفع خطر أمراض القلب والأوعية الدموية، والسيطرة على الروماتويد وترك التدخين يساعدان على حماية القلب.' } },
    { x: 50, y: 42, t: { en: 'Blood', ar: 'الدم' },
      d: { en: 'RA can cause anaemia, a low level of red blood cells, which adds to tiredness.', ar: 'قد يسبب الروماتويد فقر الدم، أي انخفاض كريات الدم الحمراء، وهذا يزيد الشعور بالتعب.' } },
    { x: 20, y: 39.5, t: { en: 'Skin', ar: 'الجلد' },
      d: { en: 'Firm lumps called rheumatoid nodules can form under the skin, often near the elbows or fingers.', ar: 'قد تتكوّن تحت الجلد كتل صلبة تسمى العُقيدات الروماتويدية، غالبًا قرب المرفقين أو الأصابع.' } },
    { x: 85, y: 55.5, t: { en: 'Nerves', ar: 'الأعصاب' },
      d: { en: 'Swelling at the wrist can press on a nerve and cause tingling or numbness in the hand (carpal tunnel syndrome).', ar: 'قد يضغط التورّم في المعصم على العصب فيسبب تنميلًا أو خدرًا في اليد (متلازمة النفق الرسغي).' } },
    { x: 61, y: 52, t: { en: 'Bones', ar: 'العظام' },
      d: { en: 'RA and some of its treatments can make bones thinner over time (osteoporosis). Movement, calcium and vitamin D help.', ar: 'قد يسبب الروماتويد وبعض علاجاته ترقّق العظام (هشاشة العظام) مع الوقت، والحركة والكالسيوم وفيتامين د تساعد على الوقاية.' } },
    { x: 38, y: 73, t: { en: 'Joints', ar: 'المفاصل' },
      d: { en: 'Where it usually starts: hands, wrists, feet and knees, on both sides of the body.', ar: 'حيث يبدأ المرض عادةً: اليدان والمعصمان والقدمان والركبتان، في جانبي الجسم.' } }
  ],

  day: [
    { time: '6:30', t: { en: 'Waking up', ar: 'الاستيقاظ' },
      d: { en: 'Hands feel stiff and swollen. Making a fist, holding a toothbrush or doing up buttons takes time and patience.', ar: 'اليدان متيبّستان ومتورّمتان. قبض اليد أو الإمساك بفرشاة الأسنان أو إغلاق الأزرار يحتاج إلى وقت وصبر.' },
      h: { en: 'A warm shower, gentle stretches and allowing extra time in the morning.', ar: 'دش دافئ، وتمارين إطالة خفيفة، وتخصيص وقت إضافي في الصباح.' } },
    { time: '8:00', t: { en: 'Getting out the door', ar: 'الخروج من المنزل' },
      d: { en: 'Turning a key, carrying a bag or gripping the steering wheel can hurt. Nobody around can see it.', ar: 'إدارة المفتاح أو حمل الحقيبة أو الإمساك بمقود السيارة قد يكون مؤلمًا، ولا يلاحظ ذلك أحد.' },
      h: { en: 'Lighter bags, easy-grip tools and asking for help without feeling guilty.', ar: 'حقائب أخف، وأدوات سهلة الإمساك، وطلب المساعدة دون شعور بالذنب.' } },
    { time: '11:00', t: { en: 'Class or work', ar: 'الدراسة أو العمل' },
      d: { en: 'Typing and writing for a long time is tiring. Fatigue can make it hard to concentrate.', ar: 'الكتابة لفترة طويلة مرهقة، والتعب قد يصعّب التركيز.' },
      h: { en: 'Short breaks, changing position often and an understanding teacher or manager.', ar: 'استراحات قصيرة، وتغيير وضعية الجلوس باستمرار، وتفهّم من الأستاذ أو المدير.' } },
    { time: '16:00', t: { en: 'The afternoon dip', ar: 'هبوط الطاقة بعد الظهر' },
      d: { en: 'Energy runs out earlier than expected. Sometimes plans with friends have to change at the last minute.', ar: 'تنفد الطاقة أبكر من المتوقع، وأحيانًا تتغير الخطط مع الأصدقاء في آخر لحظة.' },
      h: { en: 'Friends who say "no problem, another day" and really mean it.', ar: 'أصدقاء يقولون «لا بأس، في يوم آخر» ويعنونها فعلًا.' } },
    { time: '21:00', t: { en: 'Evening', ar: 'المساء' },
      d: { en: 'Medication, rest and getting ready for tomorrow. Some days are hard, and many days are good.', ar: 'الدواء والراحة والاستعداد للغد. بعض الأيام صعبة، وأيام كثيرة جيدة.' },
      h: { en: 'Taking treatment as prescribed, a regular sleep routine and regular check-ups.', ar: 'الالتزام بالعلاج كما وصفه الطبيب، ونوم منتظم، ومراجعات دورية.' } }
  ],

  stories: [
    { n: { en: 'Noura, 24', ar: 'نورة، 24 سنة' }, r: { en: 'Design student, Jeddah', ar: 'طالبة تصميم، جدة' }, i: { en: 'N', ar: 'ن' },
      q: { en: 'I thought my hands hurt from drawing all night. When my doctor said rheumatoid arthritis, I said: but I am 22. Now I plan my deadlines around my good hours, and I still finish my projects.', ar: 'كنت أظن أن يديّ تؤلمانني من الرسم طوال الليل. عندما قال لي الطبيب إنه الروماتويد قلت: لكن عمري 22 سنة. الآن أرتّب مواعيد تسليم مشاريعي حسب ساعات نشاطي، وما زلت أنجزها.' } },
    { n: { en: 'Faisal, 29', ar: 'فيصل، 29 سنة' }, r: { en: 'Engineer, Riyadh', ar: 'مهندس، الرياض' }, i: { en: 'F', ar: 'ف' },
      q: { en: 'People see me at the gym and think I am fine. They do not see the mornings when I cannot close my hand. Starting treatment early gave me my routine back.', ar: 'يراني الناس في النادي الرياضي فيظنون أنني بخير. لا يرون الصباحات التي لا أستطيع فيها قبض يدي. بدء العلاج مبكرًا أعاد لي روتيني.' } },
    { n: { en: 'Layan, 33', ar: 'ليان، 33 سنة' }, r: { en: 'Teacher, Dammam', ar: 'معلمة، الدمام' }, i: { en: 'L', ar: 'ل' },
      q: { en: 'The tiredness was harder to explain than the pain. Once my family understood that it is part of the condition, everything at home became easier.', ar: 'كان شرح التعب أصعب من شرح الألم. عندما فهمت أسرتي أنه جزء من المرض صار كل شيء في البيت أسهل.' } }
  ],

  tips: [
    { t: { en: 'Keep moving', ar: 'حافظ على الحركة' }, d: { en: 'Gentle, regular activity such as walking, swimming or stretching keeps joints flexible.', ar: 'النشاط اللطيف والمنتظم كالمشي والسباحة وتمارين الإطالة يحافظ على مرونة المفاصل.' } },
    { t: { en: 'Pace your energy', ar: 'وزّع طاقتك' }, d: { en: 'Split big tasks into smaller ones and rest before you are exhausted.', ar: 'قسّم المهام الكبيرة إلى مهام أصغر، واسترح قبل أن تُنهك.' } },
    { t: { en: 'Stay with treatment', ar: 'التزم بالعلاج' }, d: { en: 'Take medication as prescribed and keep follow-up appointments, even on good days.', ar: 'تناول الدواء كما وصفه الطبيب وحافظ على مواعيد المتابعة حتى في الأيام الجيدة.' } },
    { t: { en: 'Do not smoke', ar: 'لا تدخّن' }, d: { en: 'Smoking can make RA worse and treatment less effective.', ar: 'التدخين قد يزيد الروماتويد سوءًا ويقلل فاعلية العلاج.' } },
    { t: { en: 'Sleep and eat well', ar: 'نم وكُل جيدًا' }, d: { en: 'Regular sleep and balanced meals support energy and general health.', ar: 'النوم المنتظم والوجبات المتوازنة يدعمان الطاقة والصحة العامة.' } },
    { t: { en: 'Talk about it', ar: 'تحدّث عن حالتك' }, d: { en: 'Tell family, friends, teachers or managers what helps. Support makes a real difference.', ar: 'أخبر أسرتك وأصدقاءك وأساتذتك أو مديرك بما يساعدك، فالدعم يصنع فرقًا حقيقيًا.' } }
  ],

  glossary: [
    { w: { en: 'Autoimmune', ar: 'مناعي ذاتي' }, d: { en: 'When the immune system attacks the body\'s own healthy tissue by mistake.', ar: 'عندما يهاجم جهاز المناعة أنسجة الجسم السليمة عن طريق الخطأ.' } },
    { w: { en: 'Chronic', ar: 'مزمن' }, d: { en: 'Long-lasting. A chronic condition is managed over years, not cured in days.', ar: 'طويل الأمد. المرض المزمن يُتعامل معه على مدى سنوات ولا يُشفى في أيام.' } },
    { w: { en: 'Inflammation', ar: 'التهاب' }, d: { en: 'The body\'s reaction that causes swelling, warmth, redness and pain.', ar: 'ردّ فعل الجسم الذي يسبب التورّم والدفء والاحمرار والألم.' } },
    { w: { en: 'Synovium', ar: 'الغشاء الزليلي' }, d: { en: 'The thin lining inside a joint. In RA this is where inflammation starts.', ar: 'البطانة الرقيقة داخل المفصل، ومنها يبدأ الالتهاب في الروماتويد.' } },
    { w: { en: 'Cartilage', ar: 'الغضروف' }, d: { en: 'The smooth cushion on the ends of the bones.', ar: 'الوسادة الملساء على أطراف العظام.' } },
    { w: { en: 'Symmetrical', ar: 'متناظر' }, d: { en: 'Affecting the same joints on both sides of the body.', ar: 'يصيب المفاصل نفسها في جانبي الجسم.' } },
    { w: { en: 'Fatigue', ar: 'الإرهاق' }, d: { en: 'Deep tiredness that rest does not fully fix.', ar: 'تعب عميق لا تزيله الراحة تمامًا.' } },
    { w: { en: 'Flare', ar: 'نوبة' }, d: { en: 'A period when symptoms get worse.', ar: 'فترة تشتد فيها الأعراض.' } },
    { w: { en: 'Remission', ar: 'هدأة' }, d: { en: 'A period when symptoms are very mild or absent.', ar: 'فترة تكون فيها الأعراض خفيفة جدًا أو غائبة.' } },
    { w: { en: 'Diagnosis', ar: 'التشخيص' }, d: { en: 'When a doctor identifies the condition, using an examination, blood tests and scans.', ar: 'تحديد الطبيب للمرض بالفحص السريري وتحاليل الدم والأشعة.' } },
    { w: { en: 'Rheumatologist', ar: 'طبيب الروماتيزم' }, d: { en: 'A doctor who specialises in joints and autoimmune conditions.', ar: 'طبيب مختص في أمراض المفاصل والمناعة الذاتية.' } },
    { w: { en: 'Osteoarthritis', ar: 'الفُصال العظمي' }, d: { en: 'A different joint condition, linked to wear of the cartilage over time. Often called wear-and-tear arthritis.', ar: 'حالة مختلفة تصيب المفاصل وترتبط بتآكل الغضروف مع الوقت، وتُعرف بخشونة المفاصل.' } }
  ],

  /* c: energy cost on [a good day, a flare day]; the day's budget is 12 */
  energy: [
    { t: { en: 'Shower and get dressed', ar: 'الاستحمام وارتداء الملابس' }, c: [1, 2] },
    { t: { en: 'Make breakfast', ar: 'تحضير الفطور' }, c: [1, 2] },
    { t: { en: 'Drive to university or work', ar: 'القيادة إلى الجامعة أو العمل' }, c: [1, 2] },
    { t: { en: 'Classes or work', ar: 'المحاضرات أو العمل' }, c: [2, 3] },
    { t: { en: 'Carry the shopping', ar: 'حمل المشتريات' }, c: [1, 3] },
    { t: { en: 'Cook dinner', ar: 'طبخ العشاء' }, c: [1, 2] },
    { t: { en: 'Meet friends', ar: 'لقاء الأصدقاء' }, c: [2, 3] },
    { t: { en: 'Go for a walk', ar: 'المشي' }, c: [1, 2] },
    { t: { en: 'Study or housework', ar: 'المذاكرة أو أعمال المنزل' }, c: [1, 3] },
    { t: { en: 'Family gathering', ar: 'اجتماع العائلة' }, c: [1, 3] }
  ],

  /* Jo, the little joint who guides visitors: tips per page */
  jo: {
    hello: { en: 'Hi, I am Jo, a little joint! Tap me whenever you want a tip.', ar: 'مرحبًا، أنا جو، مفصل صغير! اضغط عليّ كلما أردت معلومة.' },
    home: [
      { en: 'Tap the red points on the hand. Each one has a fact.', ar: 'اضغط على النقاط الحمراء في اليد. لكل نقطة معلومة.' },
      { en: 'New here? Start with Understanding RA.', ar: 'جديد هنا؟ ابدأ بقسم فهم الروماتويد.' },
      { en: 'RA can start at any age. Even in your twenties.', ar: 'الروماتويد قد يبدأ في أي عمر، حتى في العشرينات.' }
    ],
    understanding: [
      { en: 'Drag the slider and watch what happens to a joint like me.', ar: 'اسحب المؤشر وشاهد ما يحدث لمفصل مثلي.' },
      { en: 'A word looks scary? Search it in the simple glossary below.', ar: 'كلمة تبدو صعبة؟ ابحث عنها في قائمة المصطلحات المبسّطة.' },
      { en: 'My lining is called the synovium. Fancy name, thin layer.', ar: 'بطانتي تسمى الغشاء الزليلي. اسم كبير لطبقة رقيقة.' }
    ],
    symptoms: [
      { en: 'Tap any card to open it.', ar: 'اضغط على أي بطاقة لفتحها.' },
      { en: 'Stiff for more than 30 minutes every morning? Worth telling a doctor.', ar: 'تيبّس لأكثر من 30 دقيقة كل صباح؟ يستحق أن تخبر به الطبيب.' },
      { en: 'Fatigue is real, even when nobody can see it.', ar: 'التعب حقيقي حتى لو لم يره أحد.' }
    ],
    myths: [
      { en: 'Guess first, then reveal the fact!', ar: 'خمّن أولًا ثم اكشف الحقيقة!' },
      { en: 'Ready for the quiz? I believe in you.', ar: 'مستعد للاختبار؟ أنا أثق بك.' },
      { en: 'I am not the same as osteoarthritis. Promise.', ar: 'الروماتويد ليس خشونة المفاصل. أعدك.' }
    ],
    beyond: [
      { en: 'Tap the glowing points on the body.', ar: 'اضغط على النقاط المضيئة في الجسم.' },
      { en: 'RA is about more than joints like me.', ar: 'الروماتويد أكبر من مجرد مفاصل مثلي.' }
    ],
    living: [
      { en: 'Follow the day, hour by hour.', ar: 'تابع اليوم ساعة بساعة.' },
      { en: 'Try the energy planner. Then try it on a flare day.', ar: 'جرّب مخطط الطاقة، ثم جرّبه في يوم النوبة.' },
      { en: 'A kind word helps more than you think.', ar: 'الكلمة الطيبة تساعد أكثر مما تتخيل.' }
    ],
    about: [
      { en: '91 young adults helped shape this website.', ar: '91 شابًا وشابة ساهموا في تشكيل هذا الموقع.' },
      { en: 'Designed by Salwa. I am her favourite joint.', ar: 'من تصميم سلوى. وأنا مفصلها المفضّل.' }
    ],
    notfound: [ { en: 'Oops. Even joints get lost sometimes.', ar: 'عذرًا. حتى المفاصل تضيع أحيانًا.' } ]
  },

  pledges: [
    { en: 'I will remember that RA can affect young adults too.', ar: 'سأتذكر أن الروماتويد قد يصيب الشباب أيضًا.' },
    { en: 'I will not judge someone\'s health by how they look.', ar: 'لن أحكم على صحة أحد من مظهره.' },
    { en: 'I will share one fact about RA with a friend.', ar: 'سأشارك معلومة واحدة عن الروماتويد مع صديق.' },
    { en: 'I will see a doctor if joint symptoms last for weeks.', ar: 'سأراجع الطبيب إذا استمرت أعراض المفاصل لأسابيع.' }
  ]
};
