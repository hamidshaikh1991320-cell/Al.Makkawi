/* 
  Al-Makkawi Online Academy Script
  Handles Translations, Themes, and Scroll Animations
*/

const translations = {
    en: {
        title: "Al-Makkawi Online Academy | Official",
        brand_name: "Al-Makkawi",
        theme_light: "Light",
        theme_dark: "Dark",
        theme_sapphire: "Sapphire",
        hero_title: "Al-Makkawi Online Academy",
        hero_subtitle: "A premier online educational platform",
        instructor_intro: "Learn directly from Mr. Musaed Al-Makkawi, a Saudi-born native instructor.",
        btn_enroll: "Enroll Today!",
        about_title: "Welcome to Al-Makkawi Academy",
        supervised_by: "Excellence in Education",
        instructor_origin: "Personalized instructions from a native expert.",
        exam_prep: "O-Level preparation, Test exams, and Homework assistance.",
        courses_title: "Our Courses",
        course_gulf: "Study in the Gulf",
        desc_gulf: "Specialized course to understand the educational and cultural environment of Gulf countries.",
        course_quran: "Understand the Qur’an",
        desc_quran: "Understand the Holy Quran with correct pronunciation and deep meaning.",
        course_business: "Business (Corporate Arabic)",
        desc_business: "Learn professional Arabic for successful business in the Middle East.",
        course_conversation: "Conversation",
        desc_conversation: "Speak with fluency and confidence for everyday conversations.",
        course_olevel: "O Level & Homework",
        desc_olevel: "Effective preparation for O Level and special guidance in daily homework.",
        footer_rights: "© 2026 Al-Makkawi Online Academy. All rights reserved.",
        contact_title: "Contact Us",
        email_label: "Email:",
        email_val: "info@almakkawiacademy.com",
        packages_title: "Our Packages",
        pkg_basic_title: "Basic Package",
        pkg_basic_price: "Rs. 10,000",
        pkg_basic_desc: "2 days a week • Basic materials • Email support",
        pkg_pro_title: "Professional Package",
        pkg_pro_price: "Rs. 20,000",
        pkg_pro_desc: "4 days a week • Advanced materials • Priority support",
        pkg_vip_title: "VIP Package",
        pkg_vip_price: "Rs. 30,000",
        pkg_vip_desc: "5 days a week • 1-on-1 sessions • 24/7 support",
        badge_popular: "Most Popular",
        form_title: "Enrollment Form",
        lbl_name: "Name",
        lbl_fname: "Father's Name",
        lbl_dob: "Date of Birth",
        lbl_course: "Select Course",
        btn_submit: "Submit Form",
        title_gulf: "Study in the Gulf | Al-Makkawi Academy",
        title_quran: "Understand the Quran | Al-Makkawi Academy",
        title_business: "Business Arabic | Al-Makkawi Academy",
        title_conversation: "Conversation | Al-Makkawi Academy",
        title_olevel: "O Level & Homework | Al-Makkawi Academy",
        course_detail_title: "Course Details",
        btn_back: "Go Back",
        gulf_detail_text: "This course is designed for students and professionals planning to study or work in the Gulf countries. We will introduce you to Gulf culture, the education system, and the local Arabic dialect so you won't have any difficulty blending into the environment. This course includes practical guidance and important tips that will make your journey successful and easy.",
        quran_detail_text: "This course is for anyone who wants to understand the Holy Quran with correct pronunciation, Tajweed, and profound meanings. We will teach you Arabic grammar and the interpretation of Quranic words in a simple and effective manner so you can feel the words of Allah during recitation. Our expert instructors will provide guidance tailored to your individual needs.",
        business_detail_text: "This course is specially targeted towards business people and professionals wanting to succeed in Middle Eastern markets. In it, you will learn formal and informal business correspondence, conversational strategies for meetings, and professional terminology. This will enable you to build better relationships with Arab clients.",
        conversation_detail_text: "This course is prepared to polish your conversational skills (Al-Muhadatha). Learn the fluent use of the Arabic language in everyday situations, travel, shopping, and social interactions. Our interactive sessions will provide you with real-life practice so you can converse with confidence.",
        olevel_detail_text: "This course is designed to help O-Level students succeed in exams and assist with their daily school homework. Our teachers prepare you according to the syllabus, clarify concepts, and teach students effective strategies to achieve the best results. Making your educational journey easy and effective is our goal.",
        why_choose_us_title: "Why Choose Us?",
        feature1_title: "Native & Expert Instructors",
        feature1_desc: "Learn directly from native Saudi born and certified instructors who understand the nuances of the language.",
        feature2_title: "Flexible Timings",
        feature2_desc: "Choose your class time according to your convenience, whether you are a student or a professional.",
        feature3_title: "Effective Teaching Methodology",
        feature3_desc: "Make the process of learning Arabic faster and easier through modern technology and interactive sessions.",
        lbl_phone: "Phone / WhatsApp",
        lbl_gender: "Gender",
        gender_male: "Male",
        gender_female: "Female",
        lbl_prev_knowledge: "Previous Arabic Knowledge",
        knw_none: "None",
        knw_basic: "Basic",
        knw_inter: "Intermediate",
        lbl_time: "Preferred Time",
        time_morning: "Morning",
        time_afternoon: "Afternoon",
        time_evening: "Evening"
    },
    ar: {
        title: "أكاديمية المكاوي عبر الإنترنت | الموقع الرسمي",
        brand_name: "المكاوي",
        theme_light: "فاتح",
        theme_dark: "داكن",
        theme_sapphire: "ياقوتي",
        hero_title: "أكاديمية المكاوي عبر الإنترنت",
        hero_subtitle: "منصة تعليمية إلكترونية رائدة",
        instructor_intro: "تعلم مباشرة من الأستاذ مساعد المكاوي، معلم سعودي أصيل.",
        btn_enroll: "سجل اليوم!",
        about_title: "مرحباً بكم في أكاديمية المكاوي",
        supervised_by: "التميز في التعليم",
        instructor_origin: "تعليم شخصي من خبير أصيل",
        exam_prep: "التحضير لمستوى O، الامتحانات التجريبية، والمساعدة في الواجبات المنزلية.",
        courses_title: "دوراتنا",
        course_gulf: "الدراسة في الخليج",
        desc_gulf: "دورة متخصصة لفهم البيئة التعليمية والثقافية لدول الخليج.",
        course_quran: "فهم القرآن",
        desc_quran: "فهم القرآن الكريم بنطق صحيح ومعاني عميقة.",
        course_business: "الأعمال (العربية التجارية)",
        desc_business: "تعلم العربية المهنية لأعمال ناجحة في الشرق الأوسط.",
        course_conversation: "المحادثة",
        desc_conversation: "تحدث بطلاقة وثقة في المحادثات اليومية.",
        course_olevel: "مستوى O والواجبات",
        desc_olevel: "تحضير فعال لمستوى O وتوجيه خاص في الواجبات اليومية.",
        footer_rights: "© 2026 أكاديمية المكاوي عبر الإنترنت. جميع الحقوق محفوظة.",
        contact_title: "اتصل بنا",
        email_label: "البريد الإلكتروني:",
        email_val: "info@almakkawiacademy.com",
        packages_title: "باقات الأسعار",
        pkg_basic_title: "الباقة الأساسية",
        pkg_basic_price: "١٠,٠٠٠ روبية",
        pkg_basic_desc: "يومان / أسبوع • مواد أساسية • دعم بالبريد",
        pkg_pro_title: "الباقة المتقدمة",
        pkg_pro_price: "٢٠,٠٠٠ روبية",
        pkg_pro_desc: "٤ أيام / أسبوع • مواد متقدمة • دعم ذو أولوية",
        pkg_vip_title: "الباقة الخاصة",
        pkg_vip_price: "٣٠,٠٠٠ روبية",
        pkg_vip_desc: "٥ أيام / أسبوع • جلسات فردية • دعم على مدار الساعة",
        badge_popular: "الأكثر شعبية",
        form_title: "نموذج التسجيل",
        lbl_name: "الاسم",
        lbl_fname: "اسم الأب",
        lbl_dob: "تاريخ الميلاد",
        lbl_course: "اختر الدورة",
        btn_submit: "إرسال النموذج",
        title_gulf: "الدراسة في الخليج | أكاديمية المكاوي",
        title_quran: "فهم القرآن | أكاديمية المكاوي",
        title_business: "العربية للأعمال | أكاديمية المكاوي",
        title_conversation: "المحادثة | أكاديمية المكاوي",
        title_olevel: "مستوى O والواجبات | أكاديمية المكاوي",
        course_detail_title: "تفاصيل الدورة",
        btn_back: "العودة",
        gulf_detail_text: "تم تصميم هذه الدورة للطلاب والمهنيين الذين يخططون للدراسة أو العمل في دول الخليج. سنقدم لك الثقافة الخليجية والنظام التعليمي واللهجة العربية المحلية حتى لا تواجه أي صعوبة في الاندماج في بيئتهم. تتضمن هذه الدورة إرشادات ونصائح هامة ستجعل رحلتك ناجحة وسهلة.",
        quran_detail_text: "هذه الدورة لكل من يريد فهم القرآن الكريم بالنطق الصحيح والتجويد والمعاني العميقة. سنعلمك قواعد اللغة العربية وتفسير الكلمات القرآنية بطريقة بسيطة وفعالة لتشعر بكلام الله أثناء التلاوة. سيقدم معلمونا الخبراء إرشادات تناسب احتياجاتك الفردية.",
        business_detail_text: "هذه الدورة مخصصة بشكل خاص لرجال الأعمال والمهنيين الذين يرغبون في تحقيق النجاح في أسواق الشرق الأوسط. ستتعلم فيها المراسلات التجارية الرسمية وغير الرسمية والمحادثات في الاجتماعات والمصطلحات المهنية. سيمكنك هذا من بناء علاقات أفضل مع العملاء العرب.",
        conversation_detail_text: "تم إعداد هذه الدورة لصقل مهاراتك في المحادثة. تعلم الاستخدام السلس للغة العربية في مواقف الحياة اليومية والسفر والتسوق والتفاعلات الاجتماعية. ستوفر لك جلساتنا التفاعلية ممارسات واقعية لتتحدث بثقة.",
        olevel_detail_text: "تم إعداد هذه الدورة لمساعدة طلاب مستوى O في النجاح بالامتحانات والمساعدة في الواجبات المدرسية اليومية. يقوم أساتذتنا بالتحضير وفقًا للمنهج، وتوضيح المفاهيم، وتعليم الطلاب استراتيجيات فعالة لتحقيق أفضل النتائج. هدفنا جعل رحلتك التعليمية سهلة وفعالة.",
        why_choose_us_title: "لماذا تختارنا؟",
        feature1_title: "معلمون محليون وخبراء",
        feature1_desc: "تعلم مباشرة من معلمون سعوديون أصليون ومعتمدون يفهمون الفروق الدقيقة في اللغة.",
        feature2_title: "أوقات مرنة",
        feature2_desc: "اختر وقت الفصل حسب راحتك، سواء كنت طالباً أو محترفاً.",
        feature3_title: "منهجية تدريس فعالة",
        feature3_desc: "اجعل عملية تعلم اللغة العربية أسرع وأسهل من خلال التكنولوجيا الحديثة والجلسات التفاعلية.",
        lbl_phone: "الهاتف / واتساب",
        lbl_gender: "الجنس",
        gender_male: "ذكر",
        gender_female: "أنثى",
        lbl_prev_knowledge: "المعرفة السابقة بالعربية",
        knw_none: "لا شيء",
        knw_basic: "أساسي",
        knw_inter: "متوسط",
        lbl_time: "الوقت المفضل",
        time_morning: "صباحاً",
        time_afternoon: "بعد الظهر",
        time_evening: "مساءً"
    },
    ur: {
        title: "المكاوي آن لائن اکیڈمی | سرکاری ویب سائٹ",
        brand_name: "المكاوي",
        theme_light: "ہلکا (Light)",
        theme_dark: "تاریک (Dark)",
        theme_sapphire: "نیلم (Sapphire)",
        hero_title: "المكاوي آن لائن اکیڈمی",
        hero_subtitle: "ایک اعلیٰ آن لائن تعلیمی پلیٹ فارم",
        instructor_intro: "سعودی عرب کے مقامی اور ماہر استاد، محترم مساعد المكاوي سے براہِ راست تعلیم حاصل کریں۔",
        btn_enroll: "آج ہی داخلہ لیں!",
        about_title: "المكاوي اکیڈمی میں خوش آمدید",
        supervised_by: "تعلیم میں فضیلت",
        instructor_origin: "ایک مقامی اور ماہر استاد کی زیرِ نگرانی",
        exam_prep: "او لیول کی تیاری، ٹیسٹ ایگزام اور ہوم ورک کی سہولت۔",
        courses_title: "ہمارے کورسز",
        course_gulf: "خلیج میں تعلیم",
        desc_gulf: "خلیجی ممالک کے تعلیمی اور ثقافتی ماحول کو سمجھنے کے لیے خصوصی کورس۔",
        course_quran: "قرآن فہمی",
        desc_quran: "قرآن کریم کو درست تلفظ اور گہرے معنی کے ساتھ سمجھیں۔",
        course_business: "بزنس (کاروباری عربی)",
        desc_business: "مشرق وسطیٰ میں کامیاب کاروبار کے لیے پیشہ ورانہ عربی زبان سیکھیں۔",
        course_conversation: "گفت و شنید (المحادثة)",
        desc_conversation: "روزمرہ گفتگو کے لیے روانی اور اعتماد کے ساتھ بات کریں۔",
        course_olevel: "او لیول اور ہوم ورک",
        desc_olevel: "او لیول کی مؤثر تیاری اور یومیہ ہوم ورک میں خصوصی رہنمائی۔",
        footer_rights: "© 2026 المكاوي آن لائن اکیڈمی. جملہ حقوق محفوظ ہیں۔",
        contact_title: "ہم سے رابطہ کریں",
        email_label: "ای میل:",
        email_val: "info@almakkawiacademy.com",
        packages_title: "ہمارے پیکجز",
        pkg_basic_title: "بنیادی پیکج",
        pkg_basic_price: "10,000 روپے",
        pkg_basic_desc: "ہفتے میں 2 دن • بنیادی مواد • ای میل سپورٹ",
        pkg_pro_title: "پروفیشنل پیکج",
        pkg_pro_price: "20,000 روپے",
        pkg_pro_desc: "ہفتے میں 4 دن • جدید مواد • فوری سپورٹ",
        pkg_vip_title: "وی آئی پی پیکج",
        pkg_vip_price: "30,000 روپے",
        pkg_vip_desc: "ہفتے میں 5 دن • انفرادی کلاسز • 24/7 سپورٹ",
        badge_popular: "مقبول ترین",
        form_title: "داخلہ فارم",
        lbl_name: "نام (Name)",
        lbl_fname: "والد کا نام (Father's Name)",
        lbl_dob: "تاریخ پیدائش (Date of Birth)",
        lbl_course: "کورس کا انتخاب (Select Course)",
        btn_submit: "فارم جمع کریں",
        title_gulf: "خلیج میں تعلیم | المكاوي آن لائن اکیڈمی",
        title_quran: "قرآن فہمی | المكاوي آن لائن اکیڈمی",
        title_business: "بزنس (کاروباری عربی) | المكاوي آن لائن اکیڈمی",
        title_conversation: "گفت و شنید (المحادثة) | المكاوي آن لائن اکیڈمی",
        title_olevel: "او لیول اور ہوم ورک | المكاوي آن لائن اکیڈمی",
        course_detail_title: "کورس کی تفصیلات",
        btn_back: "واپس جائیں",
        gulf_detail_text: "یہ کورس ان طلباء اور پیشہ ور افراد کے لیے ڈیزائن کیا گیا ہے جو خلیجی ممالک میں تعلیم حاصل کرنے یا کام کرنے کا ارادہ رکھتے ہیں۔ ہم آپ کو خلیجی ثقافت، تعلیمی نظام، اور مقامی عربی لہجے سے متعارف کرائیں گے تاکہ آپ کو وہاں کے ماحول میں گھلنے ملنے میں کوئی دقت نہ ہو۔ اس کورس میں عملی رہنمائی اور اہم تجاویز شامل ہیں جو آپ کے سفر کو کامیاب اور آسان بنائیں گی۔",
        quran_detail_text: "یہ کورس ان تمام افراد کے لیے ہے جو قرآن کریم کو درست تلفظ، تجوید اور اس کے گہرے معانی کے ساتھ سمجھنا چاہتے ہیں۔ ہم آپ کو آسان اور مؤثر طریقے سے عربی قواعد اور قرآنی الفاظ کی تشریح سکھائیں گے تاکہ آپ تلاوت کے دوران اللہ کے کلام کو محسوس کر سکیں۔ ہمارے ماہر اساتذہ آپ کی انفرادی ضروریات کے مطابق رہنمائی فراہم کریں گی۔",
        business_detail_text: "یہ کورس خاص طور پر ان کاروباری حضرات اور پیشہ ور افراد کے لیے ہے جو مشرق وسطیٰ کے بازاروں میں کامیابی حاصل کرنا چاہتے ہیں۔ اس میں آپ کو رسمی اور غیر رسمی کاروباری خط و کتابت، میٹنگز میں کی جانے والی گفتگو، اور پیشہ ورانہ اصطلاحات سکھائی جائیں گی۔ اس سے آپ عرب کلائنٹس کے ساتھ بہتر تعلقات استوار کر سکیں گے۔",
        conversation_detail_text: "یہ کورس آپ کی بول چال (المحادثة) کی صلاحیتوں کو نکھارنے کے لیے تیار کیا گیا ہے۔ روزمرہ کی صورتحال، سفر، خریداری، اور سماجی میل جول میں عربی زبان کا روانی سے استعمال سیکھیں۔ ہمارے انٹرایکٹو سیشنز آپ کو حقیقی زندگی کی مشقیں فراہم کریں گے تاکہ آپ اعتماد کے ساتھ بات چیت کر سکیں۔",
        olevel_detail_text: "یہ کورس او لیول (O-Level) کے طلباء کی امتحانات میں کامیابی اور یومیہ اسکول ہوم ورک میں مدد کے لیے مرتب کیا گیا ہے۔ ہمارے اساتذہ نصاب کے مطابق تیاری کراتے ہیں، تصورات کو واضح کرتے ہیں، اور طالب علموں کو بہترین نتائج حاصل کرنے کے لیے مؤثر حکمت عملی سکھاتے ہیں۔ آپ کے تعلیمی سفر کو آسان اور مؤثر بنانا ہمارا مقصد ہے۔",
        why_choose_us_title: "ہمیں کیوں چنیں؟",
        feature1_title: "مقامی اور ماہر اساتذہ",
        feature1_desc: "سعودی عرب کے پیدائشی اور مستند اساتذہ سے براہ راست تعلیم حاصل کریں جو زبان کی باریکیوں سے بخوبی واقف ہیں۔",
        feature2_title: "لچکدار اوقات",
        feature2_desc: "اپنی سہولت کے مطابق کلاس کا وقت منتخب کریں، چاہے آپ طالب علم ہوں یا پیشہ ور افراد۔",
        feature3_title: "مؤثر طریقہ تعلیم",
        feature3_desc: "جدید ٹیکنالوجی اور انٹرایکٹو سیشنز کے ذریعے عربی زبان سیکھنے کے عمل کو تیز اور آسان بنائیں۔",
        lbl_phone: "فون / واٹس ایپ (Phone/WhatsApp)",
        lbl_gender: "جنس (Gender)",
        gender_male: "مرد (Male)",
        gender_female: "عورت (Female)",
        lbl_prev_knowledge: "عربی کا سابقہ علم (Previous Knowledge)",
        knw_none: "بالکل نہیں (None)",
        knw_basic: "بنیادی (Basic)",
        knw_inter: "درمیانہ (Intermediate)",
        lbl_time: "کلاس کا وقت (Preferred Time)",
        time_morning: "صبح (Morning)",
        time_afternoon: "دوپہر (Afternoon)",
        time_evening: "شام / رات (Evening)"
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // --- Language Switcher ---
    const langSelect = document.getElementById('langSelect');

    // Load saved lang or default to UR
    let currentLang = localStorage.getItem('appLang') || 'ur';
    langSelect.value = currentLang;
    applyLanguage(currentLang);

    langSelect.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        applyLanguage(selectedLang);
        localStorage.setItem('appLang', selectedLang);
    });

    function applyLanguage(lang) {
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr';

        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                // If it's the title element, update document.title
                if (key === 'title') {
                    document.title = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });
    }

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible if you only want it to happen once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const fadeEls = document.querySelectorAll('.fade-in-up, .slide-up');
    fadeEls.forEach(el => animateOnScroll.observe(el));

    // Force hero visible initially
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) heroContent.classList.add('visible');
    }, 100);

    // --- Modal Logic ---
    const modal = document.getElementById('enrollModal');
    const openBtns = document.querySelectorAll('.open-modal');
    const closeBtn = document.querySelector('.close-modal');
    const enrollmentForm = document.getElementById('enrollmentForm');

    if (modal) {
        openBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    // Form submission to WhatsApp
    if (enrollmentForm && modal) {
        enrollmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('studentName').value;
            const fname = document.getElementById('fatherName').value;
            const phoneInput = document.getElementById('phone').value;
            const dob = document.getElementById('dob').value;
            const gender = document.getElementById('gender').options[document.getElementById('gender').selectedIndex].text;
            const prevKnowledge = document.getElementById('prevKnowledge').options[document.getElementById('prevKnowledge').selectedIndex].text;
            const preferredTime = document.getElementById('preferredTime').options[document.getElementById('preferredTime').selectedIndex].text;
            const course = document.getElementById('courseSelect').options[document.getElementById('courseSelect').selectedIndex].text;

            // Construct the WhatsApp Message
            const message = `*🌟 New Enrollment Application 🌟*\n\n`
                + `*Student Name:* ${name}\n`
                + `*Father's Name:* ${fname}\n`
                + `*Phone/WhatsApp:* ${phoneInput}\n`
                + `*Date of Birth:* ${dob}\n`
                + `*Gender:* ${gender}\n`
                + `*Previous Arabic Knowledge:* ${prevKnowledge}\n`
                + `*Preferred Time:* ${preferredTime}\n`
                + `*Desired Course:* ${course}\n\n`
                + `Please review my application. Thanks!`;

            // Send to WhatsApp API
            const phone = "923043185485";
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener,noreferrer');

            modal.classList.remove('active');
            enrollmentForm.reset();
        });
    }

});
