// ========================================================
// بنك الأسئلة والاختبارات التفاعلية - أكاديمية العباقرة الصغار
// ========================================================

window.ACADEMY_QUIZZES = [
  // --- اللغة العربية ---
  {
    id: "q-ar-1",
    subjectId: "arabic",
    title: "إعراب الفاعل في جمع المذكر السالم",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    question: "حَدِّدْ إعراب كلمة «المُهَنْدِسُونَ» في الجملة: «خَطَّطَ المُهَنْدِسُونَ المَدْرَسَةَ».",
    options: [
      { id: "opt1", text: "فاعل مرفوع وعلامة رفعه الواو لأنه جمع مذكر سالم" },
      { id: "opt2", text: "مفعول به منصوب وعلامة نصبه الياء" },
      { id: "opt3", text: "فاعل مرفوع وعلامة رفعه الضمة الظاهرة" },
      { id: "opt4", text: "مبتدأ مرفوع وعلامة رفعه الواو" }
    ],
    correctAnswer: "opt1",
    hint: "من الذي قام بفعل التخطيط؟ وتذكر علامة رفع جمع المذكر السالم!",
    explanation: "«المُهَنْدِسُونَ» هم من قاموا بالتخطيط، إذن هم الفاعل، وبما أن الكلمة جمع مذكر سالم فعلامة الرفع هي الواو نيابة عن الضمة."
  },
  {
    id: "q-ar-2",
    subjectId: "arabic",
    title: "عمل كان وأخواتها",
    type: "true_false",
    difficulty: "easy",
    duration: 30,
    question: "«كَانَ» وأخواتها أفعال ناسخة ترفع المبتدأ وتنصب الخبر.",
    options: [
      { id: "true", text: "صحيح ✅" },
      { id: "false", text: "خطأ ❌" }
    ],
    correctAnswer: "true",
    hint: "تذكر جملة: (كَانَ الجَوُّ مَاطِراً). لاحظ حركة الجوّ وحركة ماطراً.",
    explanation: "صحيح! كان وأخواتها تدخل على الجملة الاسمية فتبقي المبتدأ مرفوعاً ويسمى اسمها، وتنصب الخبر ويسمى خبرها."
  },
  {
    id: "q-ar-3",
    subjectId: "arabic",
    title: "الهمزة المتوسطة",
    type: "fill_blank",
    difficulty: "medium",
    duration: 60,
    question: "تُكتب الهمزة المتوسطة في كلمة (فَـ...ـس) على:",
    options: [
      { id: "alif", text: "الألف (فَأْس)" },
      { id: "waw", text: "الواو (فَؤْس)" },
      { id: "nabra", text: "النبرة (فَئْس)" },
      { id: "line", text: "السطر (فَءْس)" }
    ],
    correctAnswer: "alif",
    hint: "الهمزة ساكنة وما قبلها مفتوح، والفتحة أقوى من السكون ويناسبها...",
    explanation: "تكتب على الألف لأن الهمزة ساكنة والحرف الذي قبلها (الفاء) مفتوح، والفتحة أقوى من السكون في سلم الحركات، وما يناسب الفتحة هو الألف."
  },
  {
    id: "q-ar-4",
    subjectId: "arabic",
    title: "ربط الحروف الناسخة بمعانيها",
    type: "matching",
    difficulty: "medium",
    duration: 60,
    question: "اربط كل حرف ناسخ بالمعنى الذي يفيده:",
    pairs: [
      { left: "إِنَّ", right: "التَّوْكِيد" },
      { left: "كَأَنَّ", right: "التَّشْبِيه" },
      { left: "لَيْتَ", right: "التَّمَنِّي" },
      { left: "لَعَلَّ", right: "التَّرَجِّي" }
    ],
    hint: "ليت تستعمل للشيء المستحيل أو الصعب، بينما لعل للشيء المرجو والممكن.",
    explanation: "إنّ تفيد التوكيد، كأنّ تفيد التشبيه، ليت تفيد التمني (طلب المستحيل)، ولعل تفيد الترجي (طلب الممكن)."
  },

  // --- الرياضيات ---
  {
    id: "q-ma-1",
    subjectId: "math",
    title: "قراءة وتفكيك الأعداد الكبيرة",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    question: "في العدد 4 825 619، ما هو عدد مئات الآلاف؟ وما هو رقم عشرات الآلاف؟",
    options: [
      { id: "opt1", text: "رقم عشرات الآلاف هو 2، وعدد مئات الآلاف هو 48" },
      { id: "opt2", text: "رقم عشرات الآلاف هو 8، وعدد مئات الآلاف هو 4" },
      { id: "opt3", text: "رقم عشرات الآلاف هو 5، وعدد مئات الآلاف هو 482" },
      { id: "opt4", text: "رقم عشرات الآلاف هو 2، وعدد مئات الآلاف هو 8" }
    ],
    correctAnswer: "opt1",
    hint: "الرقم هو رمز الخانة الواحدة فقط، أما العدد فهو كل الأرقام من تلك الخانة حتى أقصى اليسار.",
    explanation: "رقم عشرات الآلاف هو 2 (ضمن منزلة الآلاف: 9 آحاد، 1 عشرات، 6 مئات، 5 آلاف، 2 عشرات الآلاف). أما عدد مئات الآلاف فنأخذ من خانة مئات الآلاف (8) يساراً فيكون 48."
  },
  {
    id: "q-ma-2",
    subjectId: "math",
    title: "مسألة رياضية: حساب المحيط والمساحة",
    type: "math_problem",
    difficulty: "hard",
    duration: 90,
    question: "حقل مستطيل الشكل طوله 45 متراً وعرضه 20 متراً. أراد صاحبه إحاطته بسياج حديدي مع ترك مدخل عرضه 3 أمتار. احسب طول السياج اللازم بالمتر.",
    inputPlaceholder: "اكتب طول السياج بالأرقام هنا (مثال: 120)",
    correctNumericAnswer: 127,
    tolerance: 0,
    hint: "احسب محيط المستطيل أولاً: (الطول + العرض) × 2، ثم اطرح طول المدخل!",
    explanation: "1) محيط المستطيل = (45 + 20) × 2 = 65 × 2 = 130 متراً. 2) طول السياج = المحيط - طول المدخل = 130 - 3 = 127 متراً."
  },
  {
    id: "q-ma-3",
    subjectId: "math",
    title: "التناسبية: الرابع المتناسب",
    type: "mcq",
    difficulty: "medium",
    duration: 60,
    question: "إذا كان ثمن 5 كراريس هو 250 دج، فما هو ثمن 12 كراساً من نفس النوع؟",
    options: [
      { id: "opt1", text: "600 دج" },
      { id: "opt2", text: "500 دج" },
      { id: "opt3", text: "750 دج" },
      { id: "opt4", text: "300 دج" }
    ],
    correctAnswer: "opt1",
    hint: "احسب ثمن الكراس الواحد أولاً (250 ÷ 5)، ثم اضرب الناتج في 12.",
    explanation: "ثمن الكراس الواحد = 250 ÷ 5 = 50 دج. إذن ثمن 12 كراساً = 12 × 50 = 600 دج (أو بطريقة الرابع المتناسب: (12 × 250) ÷ 5 = 600 دج)."
  },
  {
    id: "q-ma-4",
    subjectId: "math",
    title: "تحدي العباقرة: ترتيب الأعداد العشرية",
    type: "ordering",
    difficulty: "challenge",
    duration: 120,
    question: "رتب الأعداد العشرية التالية ترتيباً تصاعدياً (من الأصغر إلى الأكبر):",
    items: [
      { id: "i1", text: "3.08" },
      { id: "i2", text: "3.7" },
      { id: "i3", text: "3.75" },
      { id: "i4", text: "4.1" },
      { id: "i5", text: "4.05" }
    ],
    correctOrder: ["i1", "i2", "i3", "i5", "i4"],
    hint: "ساوِ عدد الأرقام بعد الفاصلة: 3.70 و 3.08 و 3.75 و 4.10 و 4.05.",
    explanation: "الترتيب التصاعدي الصحيح: 3.08 < 3.70 < 3.75 < 4.05 < 4.10."
  },

  // --- التاريخ ---
  {
    id: "q-hi-1",
    subjectId: "history",
    title: "ترتيب الأحداث التاريخية الجزائرية",
    type: "ordering",
    difficulty: "hard",
    duration: 90,
    question: "رتب المحطات التاريخية التالية ترتيباً زمنياً من الأقدم إلى الأحدث:",
    items: [
      { id: "h1", text: "معركة نافارين البحرية (1827م)" },
      { id: "h2", text: "نزول القوات الفرنسية بسيدي فرج وسقوط العاصمة (1830م)" },
      { id: "h3", text: "مبايعة الأمير عبد القادر وإعلان المقاومة (1832م)" },
      { id: "h4", text: "اندلاع الثورة التحريرية الكبرى (1954م)" }
    ],
    correctOrder: ["h1", "h2", "h3", "h4"],
    hint: "تحطم الأسطول فتح باب الغزو، تلاه الاستعمار، ثم مقاومة الأمير، ثم الثورة المظفرة.",
    explanation: "الترتيب الزمني الصحيح: معركة نافارين (1827م) ⬅ احتلال الجزائر (1830م) ⬅ مبايعة الأمير عبد القادر (1832م) ⬅ اندلاع ثورة أول نوفمبر (1954م)."
  },
  {
    id: "q-hi-2",
    subjectId: "history",
    title: "ذرائع الاحتلال الفرنسي",
    type: "true_false",
    difficulty: "easy",
    duration: 30,
    question: "كانت حادثة المروحة هي السبب الحقيقي والوحيد الذي دفع فرنسا لاحتلال الجزائر.",
    options: [
      { id: "true", text: "صحيح ✅" },
      { id: "false", text: "خطأ ❌" }
    ],
    correctAnswer: "false",
    hint: "هل احتلت فرنسا وطناً كاملاً لقرن وثلث لمجرد مروحة، أم كانت هناك أطماع استعمارية خفية؟",
    explanation: "خطأ! حادثة المروحة لم تكن إلا ذريعة مفتعلة ومبرراً ظاهرياً؛ بينما الأسباب الحقيقية هي الرغبة في نهب خيرات الجزائر وموقعها الاستراتيجي والتخلص من الديون وتوسيع الإمبراطورية الاستعمارية الفرنسية."
  },
  {
    id: "q-hi-3",
    subjectId: "history",
    title: "أبطال المقاومات الشعبية",
    type: "matching",
    difficulty: "medium",
    duration: 60,
    question: "اربط كل بطل من أبطال المقاومة الشعبية بالمنطقة التي قاد فيها المقاومة:",
    pairs: [
      { left: "الأمير عبد القادر", right: "الغرب الجزائري (معسكر وتيارت)" },
      { left: "أحمد باي", right: "الشرق الجزائري (قسنطينة)" },
      { left: "لالة فاطمة نسومر", right: "منطقة القبائل وجبال جرجرة" },
      { left: "الشيخ بوزيان", right: "واحة الزعاطشة بالصحراء" }
    ],
    hint: "أحمد باي هو بايلك قسنطينة، وفاطمة نسومر خنساء جرجرة.",
    explanation: "الأمير عبد القادر قاد المقاومة بالغرب، أحمد باي دافع عن قسنطينة بالشرق، فاطمة نسومر في جبال جرجرة، والشيخ بوزيان في واحات الزعاطشة."
  },

  // --- الجغرافيا ---
  {
    id: "q-ge-1",
    subjectId: "geography",
    title: "موقع الجزائر ومساحتها",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    question: "ما هي مساحة الجزائر الإجمالية؟ وما هو خط الطول المرجعي الذي يمر بالقرب من مستغانم؟",
    options: [
      { id: "opt1", text: "2 381 741 كم²، ويمر بها خط غرينتش (0°)" },
      { id: "opt2", text: "1 500 000 كم²، ويمر بها خط الاستواء" },
      { id: "opt3", text: "2 000 000 كم²، ويمر بها مدار السرطان فقط" },
      { id: "opt4", text: "2 381 741 كم²، ويمر بها خط كابريكورن" }
    ],
    correctAnswer: "opt1",
    hint: "الجزائر هي عاشر أكبر دولة في العالم، ويمر خط التوقيت العالمي (غرينتش) بأراضيها.",
    explanation: "تبلغ مساحة الجزائر 2 381 741 كم² وهي الأولى إفريقياً وعربياً، ويمر بها خط غرينتش قرب مدينة مستغانم عند خط الطول صفر (0°)."
  },
  {
    id: "q-ge-2",
    subjectId: "geography",
    title: "تضاريس الجزائر وأعلى قمة جبلية",
    type: "mcq",
    difficulty: "medium",
    duration: 60,
    question: "أين تقع أعلى قمة جبلية في الجزائر وما اسمها وما هو ارتفاعها؟",
    options: [
      { id: "opt1", text: "قمة تاهات آتاكور بجبال الهقار (2918 م)" },
      { id: "opt2", text: "قمة لالة خديجة بجبال جرجرة (2308 م)" },
      { id: "opt3", text: "قمة الشريعة بالأطلس البليدي (1600 م)" },
      { id: "opt4", text: "جبل شيليا بالأوراس (2328 م)" }
    ],
    correctAnswer: "opt1",
    hint: "تقع في أقصى الجنوب بالصحراء الكبرى ضمن جبال بركانية قديمة تسمى الهقار.",
    explanation: "أعلى قمة في الجزائر هي قمة تاهات آتاكور بارتفاع 2918 متراً وتقع في جبال الهقار قرب تمنراست."
  },

  // --- التربية الإسلامية ---
  {
    id: "q-is-1",
    subjectId: "islamic",
    title: "أركان الحج العظام",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    question: "ما هو الركن الأكبر والأهم في الحج والذي قال فيه النبي ﷺ: «الحَجُّ ...»؟",
    options: [
      { id: "opt1", text: "الوقوف بعرفة (الحج عرفة)" },
      { id: "opt2", text: "الإحرام من الميقات" },
      { id: "opt3", text: "طواف الوداع" },
      { id: "opt4", text: "رمي الجمرات الثلاث" }
    ],
    correctAnswer: "opt1",
    hint: "يؤدى هذا الركن العظيم في اليوم التاسع من شهر ذي الحجة في جبل عرفات.",
    explanation: "قال رسول الله ﷺ: «الحَجُّ عَرَفَةُ». الوقوف بعرفة في اليوم التاسع من ذي الحجة هو أعظم أركان الحج، ومن فاته الوقوف بعرفة بطل حجه."
  },
  {
    id: "q-is-2",
    subjectId: "islamic",
    title: "خلق الإيثار في الإسلام",
    type: "fill_blank",
    difficulty: "medium",
    duration: 60,
    question: "أكمل الحديث النبوي الشريف: قال رسول الله ﷺ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ ...».",
    options: [
      { id: "ans1", text: "مَا يُحِبُّ لِنَفْسِهِ" },
      { id: "ans2", text: "مَا يَمْلِكُ مِنْ مَالٍ" },
      { id: "ans3", text: "العِلْمَ وَالمَعْرِفَةَ" },
      { id: "ans4", text: "الصِّحَّةَ وَالعَافِيَةَ" }
    ],
    correctAnswer: "ans1",
    hint: "كمال الإيمان مرتبط بأن تتمنى لغيرك نفس الخير الذي تتمناه لذاتك.",
    explanation: "الحديث الشريف: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ» رواه البخاري ومسلم، وهو أصل عظيم في الإيثار والمحبة."
  },

  // --- التربية المدنية ---
  {
    id: "q-ci-1",
    subjectId: "civic",
    title: "مهام ومدة عهدة المجلس الشعبي البلدي",
    type: "mcq",
    difficulty: "medium",
    duration: 60,
    question: "كم تدوم عهدة المجلس الشعبي البلدي المنتخب؟ وما هي إحدى أهم صلاحياته المباشرة؟",
    options: [
      { id: "opt1", text: "تدوم 5 سنوات، ومن مهامه صيانة المدارس الابتدائية ونظافة البلدية والحالة المدنية" },
      { id: "opt2", text: "تدوم 3 سنوات، ومن مهامه تشييد الجامعات والمطارات الدولية" },
      { id: "opt3", text: "تدوم سنتين، ومن مهامه سن القوانين الدستورية" },
      { id: "opt4", text: "تدom 7 سنوات، ومن مهامه قيادة الدفاع الوطني" }
    ],
    correctAnswer: "opt1",
    hint: "مدة العهدة مثل المجلس الشعبي الوطني، وتهتم البلدية بالأمور اليومية لسكان أحيائها ومدارسها.",
    explanation: "يُنتخب المجلس الشعبي البلدي (APC) لمدة 5 سنوات، ويشرف على تسيير شؤون البلدية من نظافة، صيانة المدارس الابتدائية، المساحات الخضراء، واستخراج وثائق الحالة المدنية."
  },

  // --- اللغة الفرنسية (مع الترجمة الذكية والنطق الصوتي) ---
  {
    id: "q-fr-1",
    subjectId: "french",
    title: "Les adjectifs qualificatifs (épithète vs attribut)",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    lang: "fr-FR",
    question: "Dans la phrase : « La petite gazelle est rapide », quelle est la fonction du mot « rapide » ?",
    questionAr: "في الجملة: «الغزالة الصغيرة سريعة»، ما هي الوظيفة النحوية لكلمة «سريعة (rapide)»؟",
    pronunciationAr: "دون لا فراز: «لا بُتيت غازيل إي رابيد»، كيل إي لا فونكسيون دو مو «رابيد»؟",
    options: [
      { id: "opt1", text: "Adjectif qualificatif attribut", textAr: "صفة خبرية (تفصل بينها وبين الاسم أداة ربط أو فعل كينونة)", pronunciationAr: "أدجيكتيف كاليفيكاتيف أتريبو" },
      { id: "opt2", text: "Adjectif qualificatif épithète", textAr: "صفة تابعة مباشرة", pronunciationAr: "أدجيكتيف كاليفيكاتيف إيبيتيت" },
      { id: "opt3", text: "Complément d'objet direct (COD)", textAr: "مفعول به مباشر", pronunciationAr: "كومبليمون دوبجي ديريكت" },
      { id: "opt4", text: "Verbe du premier groupe", textAr: "فعل من المجموعة الأولى", pronunciationAr: "فيرب دو برومييه غروب" }
    ],
    correctAnswer: "opt1",
    glossary: [
      { word: "gazelle", meaning: "غزالة", pronunciationAr: "غازيل" },
      { word: "rapide", meaning: "سريع / سريعة", pronunciationAr: "رابيد" },
      { word: "est", meaning: "يكون (فعل الكينونة)", pronunciationAr: "إي" },
      { word: "attribut", meaning: "صفة مسندة ترتبط بالفاعل عبر فعل حالة", pronunciationAr: "أتريبو" }
    ],
    hint: "Regarde bien : il y a le verbe « est » (verbe être) entre le sujet et l'adjectif ! / انظر جيداً: يوجد فعل الكينونة «est» قبل الصفة!",
    explanation: "« rapide » est un adjectif attribut car il est séparé du sujet « La petite gazelle » par le verbe d'état « est » (verbe être). En revanche, « petite » est un adjectif épithète. / «rapide» هي صفة مسندة (attribut) لأنها مفصولة عن الفاعل بفعل الكينونة (est). بينما «petite» هي صفة ملاصقة (épithète)."
  },
  {
    id: "q-fr-2",
    subjectId: "french",
    title: "Le présent de l'indicatif (2ème groupe)",
    type: "mcq",
    difficulty: "medium",
    duration: 60,
    lang: "fr-FR",
    question: "Conjugue le verbe « finir » au présent avec le pronom « Nous » :",
    questionAr: "صرّف الفعل «finir (أنهى)» في زمن الحاضر مع الضمير «نحن (Nous)»:",
    pronunciationAr: "كونجوغي لو فيرب «فينير» أو بريزون أفيك لو برونوم «نو»:",
    options: [
      { id: "opt1", text: "Nous finissons nos devoirs", textAr: "نحن ننهي واجباتنا", pronunciationAr: "نو فينيسون نو دوفوار" },
      { id: "opt2", text: "Nous finisons nos devoirs", textAr: "نحن ننهي واجباتنا (بصوت s واحد - خطأ)", pronunciationAr: "نو فينيزون نو دوفوار" },
      { id: "opt3", text: "Nous finissez nos devoirs", textAr: "أنتم تنهون واجباتكم", pronunciationAr: "نو فينيسي نو دوفوار" },
      { id: "opt4", text: "Nous finis nos devoirs", textAr: "نحن أنهي (تصريف خاطئ)", pronunciationAr: "نو فيني نو دوفوار" }
    ],
    correctAnswer: "opt1",
    glossary: [
      { word: "finir", meaning: "يُنهي (فعل من المجموعة الثانية)", pronunciationAr: "فينير" },
      { word: "devoirs", meaning: "واجبات مدرسية", pronunciationAr: "دوفوار" },
      { word: "nous", meaning: "نحن", pronunciationAr: "نو" }
    ],
    hint: "Les verbes du 2ème groupe prennent « -issons » avec la 1ère personne du pluriel ! / أفعال المجموعة الثانية تأخذ اللاحقة «issons» مع ضمير الجمع الأول نحن!",
    explanation: "Pour les verbes du deuxième groupe au présent : je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent. Avec « Nous », la terminaison correcte est « -issons » avec deux 's'. / مع الضمير «Nous» في المجموعة الثانية، تكون النهاية دائماً «-issons» بـ s مضاعفة لمنع نطقها 'z'."
  },
  {
    id: "q-fr-3",
    subjectId: "french",
    title: "Le passé composé avec l'auxiliaire être",
    type: "true_false",
    difficulty: "medium",
    duration: 60,
    lang: "fr-FR",
    question: "Dans la phrase : « Les filles sont arrivées à l'école », le participe passé « arrivées » s'accorde avec le sujet.",
    questionAr: "في الجملة: «وصلت الفتيات إلى المدرسة»، اسم المفعول «arrivées» يطابق الفاعل في التأنيث والجمع.",
    pronunciationAr: "دون لا فراز: «لي فيّ سون أريفي أ ليكول»، لو بارتيسيب باسي «أريفي» ساكورد أفيك لو سوجي.",
    options: [
      { id: "true", text: "Vrai (صحيح ✅)", textAr: "صحيح ✅", pronunciationAr: "فري" },
      { id: "false", text: "Faux (خطأ ❌)", textAr: "خطأ ❌", pronunciationAr: "فو" }
    ],
    correctAnswer: "true",
    glossary: [
      { word: "filles", meaning: "بنات / فتيات", pronunciationAr: "فيّ" },
      { word: "arrivées", meaning: "وصلن (اسم مفعول)", pronunciationAr: "أريفي" },
      { word: "école", meaning: "مدرسة", pronunciationAr: "إيكول" },
      { word: "accord", meaning: "تطابق نحوي في الجنس والعدد", pronunciationAr: "أكور" }
    ],
    hint: "Avec l'auxiliaire ÊTRE, le participe passé s'accorde toujours en genre et en nombre avec le sujet ! / مع الفعل المساعد ÊTRE، يطابق اسم المفعول الفاعل دائماً!",
    explanation: "Vrai ! Avec l'auxiliaire « être », le participe passé s'accorde en genre (féminin ➡ 'e') et en nombre (pluriel ➡ 's') avec le sujet « Les filles » (féminin pluriel), d'où « arrivées ». / صحيح! لأن الفعل المساعد هو être، واسم المفعول يأخذ 'e' التأنيث و 's' الجمع لمطابقة الفاعل (Les filles)."
  },

  // --- اللغة الإنجليزية (مع الترجمة الذكية والنطق الصوتي) ---
  {
    id: "q-en-1",
    subjectId: "english",
    title: "Jobs and Indefinite Articles (a / an)",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    lang: "en-US",
    question: "Complete the sentence: 'My uncle works at the hospital. He is ___ doctor, and his wife is ___ architect.'",
    questionAr: "أكمل الجملة: 'يعمل عمي في المستشفى. هو ___ طبيب، وزوجته ___ مهندسة معمارية.'",
    pronunciationAr: "كومبليت ذا سنتنس: ماي أنكل ووركس آت ذا هوسبيتال. هي إز ... دكتور، أند هيز وايف إز ... آركيتكت.",
    options: [
      { id: "opt1", text: "a / an", textAr: "أداة النكرة a (قبل doctor) / و an (قبل architect)", pronunciationAr: "أَ / أن" },
      { id: "opt2", text: "an / a", textAr: "an / a (ترتيب غير صحيح)", pronunciationAr: "أن / أَ" },
      { id: "opt3", text: "a / a", textAr: "a / a", pronunciationAr: "أَ / أَ" },
      { id: "opt4", text: "an / an", textAr: "an / an", pronunciationAr: "أن / أن" }
    ],
    correctAnswer: "opt1",
    glossary: [
      { word: "hospital", meaning: "مستشفى", pronunciationAr: "هوسبيتال" },
      { word: "doctor", meaning: "طبيب (يبدأ بحرف ساكن d)", pronunciationAr: "دكتور" },
      { word: "architect", meaning: "مهندس معماري (يبدأ بحرف علة a)", pronunciationAr: "آركيتكت" },
      { word: "uncle", meaning: "عم أو خال", pronunciationAr: "أنكل" }
    ],
    hint: "Use 'a' before consonant sounds (d, t, b...), and 'an' before vowels (a, e, i, o, u)! / استخدم 'a' قبل الحروف الساكنة و 'an' قبل حروف العلة!",
    explanation: "'doctor' starts with a consonant 'd' so we use 'a doctor'. 'architect' starts with a vowel sound 'a' so we use 'an architect'. Correct answer is 'a / an'. / كلمة doctor تبدأ بحرف ساكن d لذلك تأخذ 'a'، وكلمة architect تبدأ بحرف علة a لذلك تأخذ 'an'."
  },
  {
    id: "q-en-2",
    subjectId: "english",
    title: "Giving Directions (Showing the Way)",
    type: "mcq",
    difficulty: "medium",
    duration: 60,
    lang: "en-US",
    question: "What is the meaning of: 'Go straight ahead and turn left at the corner'?",
    questionAr: "ما معنى العبارة: 'Go straight ahead and turn left at the corner'؟",
    pronunciationAr: "وات إز ذا مينينغ أوف: غو سترايت أهيد أند تيرن ليفت آت ذا كورنر؟",
    options: [
      { id: "opt1", text: "سِرْ إلى الأمام مباشرة ثم انعطف يساراً عند الزاوية", textAr: "الترجمة الصحيحة للعبارة", pronunciationAr: "غو سترايت أهيد أند تيرن ليفت آت ذا كورنر" },
      { id: "opt2", text: "انعطف يميناً ثم ارجع إلى الخلف", textAr: "انعطف يميناً ثم ارجع إلى الخلف", pronunciationAr: "تيرن رايت ذين غو باك" },
      { id: "opt3", text: "توقف في مكانك وانتظر الحافلة", textAr: "توقف في مكانك وانتظر الحافلة", pronunciationAr: "ستوب آند ويت فور ذا باص" },
      { id: "opt4", text: "اعبر الشارع بحذر واذهب إلى اليمين", textAr: "اعبر الشارع بحذر واذهب إلى اليمين", pronunciationAr: "كروس ذا ستريت أند غو رايت" }
    ],
    correctAnswer: "opt1",
    glossary: [
      { word: "straight ahead", meaning: "إلى الأمام مباشرة", pronunciationAr: "سترايت أهيد" },
      { word: "turn left", meaning: "انعطف يساراً", pronunciationAr: "تيرن ليفت" },
      { word: "corner", meaning: "الزاوية أو المنعطف", pronunciationAr: "كورنر" }
    ],
    hint: "'straight' means للأمام, and 'left' means يسار (عكس right يمين).",
    explanation: "'Go straight ahead' تعني امشِ للأمام مباشرة، و 'turn left' تعني انعطف إلى اليسار، و 'at the corner' عند الزاوية."
  },
  {
    id: "q-en-3",
    subjectId: "english",
    title: "Challenge: Matching Jobs to Workplace & Tools",
    type: "matching",
    difficulty: "hard",
    duration: 90,
    lang: "en-US",
    question: "Match each profession with its primary duty or workplace:",
    questionAr: "اربط كل مهنة بمكان عملها أو مهمتها الأساسية:",
    pronunciationAr: "ماتش إيتش بروفيشن ويذ إتس برايمري ديوتي أور ووركبليس:",
    pairs: [
      { left: "Firefighter", leftAr: "رجل الإطفاء", leftPronAr: "فايرفايتر", right: "Puts out fires and rescues people", rightAr: "يخمد الحرائق وينقذ الناس", rightPronAr: "بوتس آوت فايرز أند ريسكيوز بيبول" },
      { left: "Teacher", leftAr: "المعلم", leftPronAr: "تيتشر", right: "Educates pupils in the classroom", rightAr: "يعلّم التلاميذ في القسم", rightPronAr: "إديوكيتس بيوبلز إن ذا كلاس روم" },
      { left: "Farmer", leftAr: "الفلاح", leftPronAr: "فارمر", right: "Grows crops and raises animals", rightAr: "يزرع المحاصيل ويربي الحيوانات", rightPronAr: "غروز كروبس أند ريزز أنيمالز" },
      { left: "Pilot", leftAr: "الطيار", leftPronAr: "بايلوت", right: "Flies aeroplanes across countries", rightAr: "يقود الطائرات عبر البلدان", rightPronAr: "فلايز إيروبلينز أكروس كانتريز" }
    ],
    glossary: [
      { word: "Firefighter", meaning: "رجل الإطفاء", pronunciationAr: "فايرفايتر" },
      { word: "Puts out fires", meaning: "يخمد الحرائق", pronunciationAr: "بوتس آوت فايرز" },
      { word: "Pupils", meaning: "التلاميذ", pronunciationAr: "بيوبلز" },
      { word: "Grows crops", meaning: "يزرع المحاصيل", pronunciationAr: "غروز كروبس" },
      { word: "Pilot", meaning: "طيار", pronunciationAr: "بايلوت" }
    ],
    hint: "Fire = نار، Classroom = قسم دراسي، Crops = محاصيل، Aeroplane = طائرة.",
    explanation: "Firefighter puts out fires (الإطفائي يطفئ الحرائق). Teacher educates pupils (المعلم يعلم التلاميذ). Farmer grows crops (الفلاح يزرع المحاصيل). Pilot flies planes (الطيار يقود الطائرات)."
  },

  // --- اللغة الأمازيغية (ⵜⴰⵎⴰⵣⵉⵖⵜ) مع الترجمة الذكية ---
  {
    id: "q-tz-1",
    subjectId: "tamazight",
    title: "التحية ومفردات التعارف بالتيفيناغ (Azul d Tanemmirt)",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    lang: "ber",
    question: "D acu i d anamek n wawal « ⴰⵣⵓⵍ » (Azul) s tutlayt taɛrabt ?",
    questionAr: "ما هو المعنى الدقيق لكلمة التحية الأمازيغية « ⴰⵣⵓⵍ » (Azul) باللغة العربية؟",
    pronunciationAr: "دَ اشو إي دْ أناميك نْ واوال «أزول» سْ توتلايت تاعرابت؟",
    options: [
      { id: "opt1", text: "مرحباً / سلام (Bienvenue / Hello)", textAr: "التحية الرسمية بالأمازيغية", pronunciationAr: "أزول" },
      { id: "opt2", text: "شكراً جزيلاً (Tanemmirt)", textAr: "كلمة الشكر بالأمازيغية", pronunciationAr: "تانمّيرت" },
      { id: "opt3", text: "إلى اللقاء (Ar tufat)", textAr: "عبارة الوداع بالأمازيغية", pronunciationAr: "أر توفات" },
      { id: "opt4", text: "صباح الخير (Tafsut)", textAr: "كلمة تعني الربيع", pronunciationAr: "تافسوت" }
    ],
    correctAnswer: "opt1",
    glossary: [
      { word: "ⴰⵣⵓⵍ (Azul)", meaning: "مرحباً / سلام", pronunciationAr: "أزول" },
      { word: "ⵜⴰⵏⴻⵎⵎⵉⵔⵜ (Tanemmirt)", meaning: "شكراً", pronunciationAr: "تانمّيرت" },
      { word: "ⴰⵎⵓⵙⵏⴰⵡ (Amusnaw)", meaning: "عالم / عبقري", pronunciationAr: "أموسناو" },
      { word: "ⵜⴰⵎⵓⵔⵜ (Tamurt)", meaning: "وطن / أرض", pronunciationAr: "تامورت" }
    ],
    hint: "Azul هي أول كلمة نقولها عند لقاء الأصدقاء في الصباح! / إنها كلمة التحية والترحيب.",
    explanation: "كلمة « ⴰⵣⵓⵍ » (Azul) هي كلمة التحية والسلام في اللغة الأمازيغية وتعني: مرحباً أو سلام. أما كلمة الشكر فهي « ⵜⴰⵏⴻⵎⵎⵉⵔⵜ » (Tanemmirt)."
  },
  {
    id: "q-tz-2",
    subjectId: "tamazight",
    title: "ربط مفردات المدرسة والوطن بالتيفيناغ",
    type: "matching",
    difficulty: "medium",
    duration: 60,
    lang: "ber",
    question: "Qqen yal awal s unamek-is s tɛrabt :",
    questionAr: "اربط كل كلمة أمازيغية مكتوبة بالتيفيناغ بمعناها باللغة العربية:",
    pronunciationAr: "قّن يال أوال سْ أوناميك-يس سْ تاعرابت:",
    pairs: [
      { left: "ⵜⵉⵏⵎⴻⵍ (Tinmel)", leftAr: "المدرسة", leftPronAr: "تينمِل", right: "المدرسة (L'école)", rightAr: "المدرسة", rightPronAr: "ليكول" },
      { left: "ⴰⴷⵍⵉⵙ (Adlis)", leftAr: "الكتاب", leftPronAr: "أدليس", right: "الكتاب (Le livre)", rightAr: "الكتاب", rightPronAr: "لو ليفر" },
      { left: "ⴰⵙⵍⵎⴰⴷ (Aselmad)", leftAr: "المعلم", leftPronAr: "أسلماد", right: "المعلم (L'enseignant)", rightAr: "المعلم", rightPronAr: "لونسينيون" },
      { left: "ⵜⴰⵎⵓⵔⵜ (Tamurt)", leftAr: "الوطن والبلد", leftPronAr: "تامورت", right: "الوطن والبلد (La patrie)", rightAr: "الوطن والبلد", rightPronAr: "لا باتري" }
    ],
    glossary: [
      { word: "Tinmel", meaning: "مدرسة", pronunciationAr: "تينمِل" },
      { word: "Adlis", meaning: "كتاب", pronunciationAr: "أدليس" },
      { word: "Aselmad", meaning: "معلم", pronunciationAr: "أسلماد" },
      { word: "Tamurt", meaning: "الوطن", pronunciationAr: "تامورت" }
    ],
    hint: "Aselmad هو الأستاذ، و Tinmel هي المدرسة، و Adlis هو الكتاب.",
    explanation: "Tinmel هي المدرسة، Adlis هو الكتاب المدرسي، Aselmad هو المعلم، و Tamurt هي الوطن الحبيب (الجزائر 🇩🇿)."
  },

  // --- التربية العلمية والتكنولوجية ---
  {
    id: "q-sc-1",
    subjectId: "science",
    title: "غازات التنفس والجهد العضلي",
    type: "mcq",
    difficulty: "easy",
    duration: 30,
    question: "ما هو الغاز الضروري الذي تستهلكه عضلات الجسم بكمية أكبر أثناء الجري والجهد العضلي؟",
    options: [
      { id: "opt1", text: "غاز ثنائي الأكسجين (O2)" },
      { id: "opt2", text: "غاز ثنائي أكسيد الكربون (CO2)" },
      { id: "opt3", text: "غاز الآزوت (النيتروجين)" },
      { id: "opt4", text: "غاز البوتان" }
    ],
    correctAnswer: "opt1",
    hint: "يدخل هذا الغاز الحيوي عبر عملية الشهيق ليغذي الخلايا بالاشتراك مع السكريات لإنتاج الطاقة.",
    explanation: "صحيح! غاز ثنائي الأكسجين (O2) هو الغاز الأساسي الذي تحتاجه العضلات لإنتاج الطاقة، وتزداد وتيرة استهلاكه طردياً مع زيادة الجهد العضلي."
  },
  {
    id: "q-sc-2",
    subjectId: "science",
    title: "الدورة الدموية ودور عضلة القلب",
    type: "true_false",
    difficulty: "easy",
    duration: 30,
    question: "يدور الدم في جسم الإنسان في دورة مغلقة بفضل نبضات القلب الذي يعمل كمضخة حيوية.",
    options: [
      { id: "true", text: "صحيح ✅" },
      { id: "false", text: "خطأ ❌" }
    ],
    correctAnswer: "true",
    hint: "تذكر: الدم يسير داخل أوعية دموية متصلة ولا يخرج منها في الحالة الطبيعية.",
    explanation: "صحيح! يدور الدم في دورة مغلقة تامة عبر الشرايين والأوردة والشعيرات الدموية، وتعتبر عضلة القلب المضخة المركزية التي تدفعه باستمرار."
  },
  {
    id: "q-sc-3",
    subjectId: "science",
    title: "المواد الناقلة والمواد العازلة للكهرباء",
    type: "matching",
    difficulty: "medium",
    duration: 60,
    question: "صنّف كل مادة من المواد التالية إلى ناقلة للكهرباء أو عازلة لها:",
    pairs: [
      { left: "سلك النحاس", right: "مادة ناقلة للتيار الكهربائي ⚡" },
      { left: "غلاف البلاستيك", right: "مادة عازلة للتيار الكهربائي 🛡️" },
      { left: "مسمار حديدي", right: "مادة ناقلة للتيار الكهربائي ⚡" },
      { left: "قطعة خشب جافة", right: "مادة عازلة للتيار الكهربائي 🛡️" }
    ],
    hint: "المعادن تسمح بمرور التيار الكهربائي، بينما البلاستيك والخشب الجاف يمنعان مروره.",
    explanation: "المعادن (النحاس والحديد) مواد ناقلة تسمح للكهرباء بالمرور، في حين أن البلاستيك والخشب الجاف مواد عازلة تحمينا من خطر الصعق."
  },
  {
    id: "q-sc-4",
    subjectId: "science",
    title: "دوران الأرض والفصول الأربعة",
    type: "mcq",
    difficulty: "hard",
    duration: 90,
    question: "ما هو السبب الحقيقي لتعاقب الفصول الأربعة (الخريف، الشتاء، الربيع، الصيف) على كوكب الأرض؟",
    options: [
      { id: "opt1", text: "دوران الأرض حول الشمس مع ميلان محور دورانها" },
      { id: "opt2", text: "دوران الأرض حول نفسها كل 24 ساعة فقط" },
      { id: "opt3", text: "اقتراب الأرض وابتعادها الدائم عن الشمس" },
      { id: "opt4", text: "حركة القمر وأطواره المختلفة حول الأرض" }
    ],
    correctAnswer: "opt1",
    hint: "فكر في دوران الأرض السنوي وفي ميلان زاوية المحور التي تجعل أشعة الشمس تسقط بزوايا مختلفة.",
    explanation: "ممتاز! تعاقب الفصول الأربعة ينتج عن دوران الأرض حول الشمس خلال 365 يوماً وربع مع ثبات ميلان محور دورانها، مما يغير زاوية سقوط أشعة الشمس وطول النهار والليل."
  }
];
