// ملف بيانات المشاريع — لإضافة مشروع جديد انسخي عنصراً وعدّلي قيمه
// category: ml | data | web  (لازم تطابق data-category في أزرار التصفية)
// demo / code: اتركيها "" إذا ما فيه رابط، والزر يختفي تلقائياً
const projects = [
  {
    title: "SmartRecycle AI — تصنيف النفايات بالصور",
    description: "مقارنة خمسة نماذج لتصنيف 15,493 صورة نفايات إلى 12 فئة. كان دوري نماذج التعلم العميق: CNN من الصفر (Macro F1 = 0.79) ونموذج نقل التعلّم EfficientNetB0 بمرحلتين، واللي حقق أعلى دقة بين النماذج (96.1%).",
    category: "ml",
    tags: ["Python", "Keras", "CNN", "EfficientNetB0"],
    image: "assets/images/smartrecycle.svg",
    demo: "",
    code: ""
  },
  {
    title: "تحدي SODA لتصنيف صور التمور — المركز الثالث 🥉",
    description: "تصنيف صور التمور إلى 13 نوعاً بدمج نموذجي ConvNeXt-Tiny و ConvNeXt-Small مع Test Time Augmentation، ووصلت النتيجة إلى 0.91 Macro F1 على Kaggle. كان دوري كتابة التقرير الفني: المنهجية والنتائج والتوثيق.",
    category: "ml",
    tags: ["PyTorch", "ConvNeXt", "Ensemble", "Technical Report"],
    image: "assets/images/soda-dates.svg",
    demo: "",
    code: ""
  },
  {
    title: "الصاروخ الذكي — المركز الثاني 🏆",
    description: "بنيت مؤشر صحة موحّد من ست قراءات حساسات لتصنيف الرحلات (نجاح، خطر، فشل)، ووصل النموذج لدقة 92% بالتحقق المتقاطع مقابل 88% للانحدار اللوجستي.",
    category: "ml",
    tags: ["Python", "pandas", "scikit-learn", "Seaborn"],
    image: "assets/images/smart-rocket.svg",
    demo: "",
    code: ""
  },
  {
    title: "هجمات عدائية على الشبكات العصبية",
    description: "نموذج CNN دقته 98.8% على أرقام MNIST، وبرمجت هجومي FGSM و BIM عليه: عند ε = 0.2 نزلت الدقة إلى 60% مع FGSM و 2.4% فقط مع BIM. قيّمت الأثر بالجداول ومنحنى الدقة مقابل ε ومصفوفات الالتباس وصور قبل وبعد.",
    category: "ml",
    tags: ["Python", "PyTorch", "FGSM", "BIM"],
    image: "assets/images/adversarial.svg",
    demo: "",
    code: ""
  },
  {
    title: "الطاقة المتجددة في السعودية — هل نوصل لهدف 2030؟",
    description: "لوحة Tableau تفاعلية بأربع رسوم مترابطة على 715 وحدة توليد من بيانات Global Energy Monitor. بنيت رسم حصة الطاقة المتجددة مقابل هدف 50% واللوحة المجمّعة وكتبت القصة: الحصة تصل لنحو 23% فقط بحلول 2030.",
    category: "data",
    tags: ["Tableau", "Dashboard", "Data Cleaning", "Storytelling"],
    image: "assets/images/power-plants.svg",
    demo: "",
    code: ""
  },
  {
    title: "ذروة الزحام في المدن السعودية",
    description: "مشروع فردي: نظّفت 66,639 قراءة مرورية من TomTom في Excel و Power Query وبنيت لوحة Power BI بمقاييس DAX. الرياض أكثر زحاماً بـ 1.6 ضعف جدة، والذروة 5–6 مساءً، وأيام الأسبوع أزحم بـ 44% — مع توصية لهيئة الطرق.",
    category: "data",
    tags: ["Power BI", "DAX", "Power Query", "Excel"],
    image: "assets/images/traffic.svg",
    demo: "",
    code: ""
  },
  {
    title: "مستودع بيانات تجربة المسافرين",
    description: "دمج ثلاث مصادر بيانات لشركة طيران (تقييمات، حجوزات، استبيانات) بالتنظيف ومطابقة المخططات، وتصميم Star Schema محمّل عبر ETL للإجابة عن خمسة أسئلة أعمال بـ SQL.",
    category: "data",
    tags: ["SQL", "ETL", "Star Schema", "Data Integration"],
    image: "assets/images/airline-dw.svg",
    demo: "",
    code: ""
  },
  {
    title: "أنماط النوم وعوامل نمط الحياة",
    description: "معالجة 1,000 سجل: تعويض 256 قيمة مفقودة ومقارنة ثلاث طرق تحجيم، ثم RFE و PCA (80% من التباين في مكونين) — وكفاءة النوم أقوى مؤشر على مدة النوم.",
    category: "data",
    tags: ["Python", "pandas", "PCA", "RFE"],
    image: "assets/images/sleep.svg",
    demo: "",
    code: ""
  },
  {
    title: "GlowNest — متجر عناية بالبشرة",
    description: "موقع متجر مبني بـ Flask لمقرر تحليل الويب. كان دوري بناء الواجهة الخلفية وقاعدة البيانات.",
    category: "web",
    tags: ["Python", "Flask", "Database"],
    image: "assets/images/glownest.svg",
    demo: "",
    code: ""
  }
];
