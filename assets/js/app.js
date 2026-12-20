const LOGO="assets/img/logo.webp?v=3";
const ACCR={ieqm:"assets/img/accr-ieqm.webp",cpd:"assets/img/accr-cpd.webp",iso:"assets/img/accr-iso.webp"};
const I18N={
en:{
 fullName:"International Federation of Beauty Experts",
 nav_home:"Home",nav_about:"About",nav_programs:"Programs",nav_services:"Services",nav_verify:"Verify Certificate",nav_offices:"Regional Offices",nav_contact:"Contact",
 login:"Sign in",dashboard:"Dashboard",logout:"Sign out",
 hero_eyebrow:"US-based · Accredited · Global",
 hero_title:"Where beauty professionals become <em>trainers, consultants and leaders</em>",
 hero_lead:"Accredited vocational training, strategic advisory and globally recognized credentials for practitioners, educators and consultants across the beauty and aesthetics industry.",
 cta_programs:"Explore programs",cta_verify:"Verify a certificate",
 stat1:"Credential levels",stat2:"Career tracks",stat3:"International accreditations",stat4:"Regional offices",
 path_eyebrow:"Credential pathway",path_title:"Three tracks, six credentials",path_lead:"Each track moves from a certified level to an international expert level. The academic track leads to the Professional Doctorate.",
 track_trainer:"Training track",track_consult:"Consulting track",track_acad:"Academic track",
 lvl:"Level",apply:"Apply",details:"Details",
 accr_eyebrow:"Accreditation & standards",accr_title:"Recognized against international benchmarks",
 accr_lead:"Our curricula, quality systems and professional development are reviewed by independent bodies.",
 ieqm_t:"IEQM",ieqm_d:"International Education Quality Management — curricula meet global educational standards.",
 cpd_t:"CPD Providers",cpd_d:"Continuing Professional Development — validates ongoing growth and skill enhancement for members.",
 iso_t:"ISO 21001:2018",iso_d:"Certified through the International Accreditation Council (IAC) for Educational Organizations Management Systems (EOMS): a learner-centric, quality-managed environment.",
 svc_eyebrow:"What we do",svc_title:"Services",svc_lead:"Training, advisory and credentialing for individuals, salons, clinics, academies and beauty brands.",
 band_title:"Received an IFBE certificate?",band_text:"Employers, clients and partners can confirm any credential in seconds using its verification number.",
 about_title:"About the Federation",about_lead:"A premier US-based institution advancing professional education and career consultancy in the global beauty and aesthetics industry.",
 about_p1:"We specialize in empowering industry professionals by providing world-class vocational training, strategic advisory services, and globally recognized credentials.",
 about_p2:"Our core focus is to elevate industry standards and foster leadership by equipping practitioners, educators, and consultants with the expertise, operational skills, and certifications necessary to excel in a highly competitive global market.",
 vision:"Our Vision",vision_t:"To be the definitive global authority and trusted partner in professional beauty education, setting the benchmark for consulting excellence and empowering industry leaders worldwide.",
 mission:"Our Mission",mission_t:"To deliver innovative, accredited, and transformative educational and consulting frameworks that enable beauty professionals to master their craft, expand their businesses, and achieve the highest levels of academic and professional recognition.",
 why:"Why choose us",why_t:"Whether your goal is to transition into a prominent training or advisory role, optimize your beauty enterprise, or achieve the highest academic milestones, IFBE provides the structured support, elite network, and accredited frameworks to turn your ambitions into lasting success. We do not just award degrees; we build the future leaders of the beauty industry.",
 values:"What we stand for",
 v1:"Accredited quality",v1d:"Every program runs under ISO 21001 management and IEQM-reviewed curricula.",
 v2:"Career outcomes",v2d:"Credentials designed around real roles: trainer, consultant, leader, researcher.",
 v3:"Global network",v3d:"Regional offices and partners connect members across continents.",
 v4:"Lifelong growth",v4d:"CPD-validated learning keeps members current long after graduation.",
 prog_title:"Programs & Credentials",prog_lead:"Elite certifications and professional degrees for beauty practitioners at every stage of their career.",
 who_for:"Who it's for",outcome:"Outcome",track:"Track",
 svc_page_lead:"From individual certification to full business advisory for salons, clinics and brands.",
 verify_title:"Certificate Verification",verify_lead:"Enter the verification number printed on the certificate to confirm it was issued by IFBE.",
 verify_ph:"e.g. IFBE-2026-CT-0142",verify_btn:"Verify",try_sample:"Try a sample:",
 v_valid:"Valid certificate — issued by IFBE",v_revoked:"This certificate has been revoked",v_expired:"This certificate has expired",v_none:"No certificate matches this number. Check the number and try again, or contact us.",
 holder:"Holder",program:"Program",issued:"Issued",expires:"Valid until",cert_no:"Certificate no.",status:"Status",office:"Issuing office",accreditation:"Accreditation",view_cert:"View certificate",
 offices_title:"Regional Offices",offices_lead:"Local teams that enroll members, run training cohorts and deliver advisory services in their region.",
 all:"All",americas:"Americas",mena:"Middle East & Africa",europe:"Europe",asia:"Asia",
 hq:"Headquarters",regional:"Regional office",rep:"Representative",
 covers:"Covers",services_l:"Services",contact_office:"Contact this office",
 contact_title:"Contact & Admissions",contact_lead:"Questions about programs, admissions, partnerships or verification. Our team routes your message to the right office.",
 name:"Full name",email:"Email",phone:"Phone",country:"Country",subject:"Subject",message:"Message",send:"Send message",
 subj_adm:"Admissions",subj_part:"Partnership",subj_ver:"Verification",subj_other:"Other",
 apply_title:"Apply for a program",apply_btn:"Submit application",experience:"Years of experience",specialty:"Specialty",
 demo_store:"Demo: submissions are saved in this browser and appear in the admin dashboard. Connect a backend to receive them for real.",
 sent_ok:"Saved. It now appears in the admin dashboard under Inquiries.",applied_ok:"Application saved. It now appears in the admin dashboard.",
 login_title:"Sign in to IFBE",student:"Student",admin:"Administrator",password:"Password",signin:"Sign in",demo_creds:"Demo credentials",bad_login:"Email or password is incorrect. Use the demo credentials below.",
 d_overview:"Overview",d_programs:"My programs",d_certs:"My certificates",d_pay:"Payments",d_profile:"Profile",d_schedule:"Schedule",
 a_students:"Students",a_certs:"Certificates",a_apps:"Applications",a_inq:"Inquiries",a_offices:"Offices",a_programs:"Programs",
 welcome:"Welcome back",progress:"Progress",next_session:"Next session",cpd_hours:"CPD hours",active_programs:"Active programs",certs_earned:"Certificates",balance:"Balance due",
 modules:"Modules",continue:"Continue",download_note:"Open the certificate and use your device's screenshot or share to save it.",
 invoice:"Invoice",amount:"Amount",date:"Date",paid:"Paid",due:"Due",pending:"Pending",
 save:"Save changes",saved:"Saved",
 total_students:"Total students",issued_certs:"Certificates issued",pending_apps:"Pending applications",revenue:"Revenue (USD)",
 enroll_trend:"Enrollments by month",recent:"Recent activity",
 add_student:"Add student",issue_cert:"Issue certificate",search:"Search…",
 approve:"Approve",reject:"Reject",revoke:"Revoke",restore:"Restore",view:"View",del:"Delete",
 valid:"Valid",revoked:"Revoked",expired:"Expired",approved:"Approved",rejected:"Rejected",new:"New",active:"Active",graduated:"Graduated",
 issued_ok:"Certificate issued",reset_demo:"Reset demo data",reset_ok:"Demo data restored",
 add_office:"Add office",city:"City",type:"Type",region:"Region",
 empty_inq:"No inquiries yet. Messages sent from the Contact page land here.",
 empty_apps:"No applications. Applications from the Programs page land here.",
 footer_about:"Accredited professional education and consultancy for the global beauty and aesthetics industry.",
 quick:"Quick links",portals:"Portals",student_portal:"Student portal",admin_portal:"Admin portal",
 rights:"All rights reserved.",cancel:"Cancel",close:"Close",
 demo_dash:"Demo portal — data is stored in this browser only.",
 cpd:"CPD",acad:"Academic",cohort:"Cohort",
 portal_soon:"Online sign-in for students and administrators opens soon. For admissions or certificate questions, contact us:",verify_soon:"Online verification opens soon. To confirm a certificate now, contact us with its number:",forms_soon:"Online forms open soon. Please email info@theifbe.com or message us on WhatsApp.",
 save_fail:"Couldn't save to the database",checking:"Checking…",net_err:"Couldn't reach the verification service. Check your connection and try again.",loading:"Loading…",
 sent_real:"Message sent. Our team will reply by email.",applied_real:"Application received. Admissions will contact you by email.",
 create_acc:"Create account",password2:"Confirm password",signup_hint:"Use the same email you registered with IFBE. Students and administrators are recognized by their email.",forgot:"Forgot password?",enter_email:"Enter your email first.",reset_sent:"Check your email for a link to set a new password.",
 pw_mismatch:"The two passwords don't match.",check_email:"Account created. Open the confirmation link sent to your email, then sign in.",bad_login_real:"Email or password is incorrect.",new_password:"Set a new password",
 pending_msg:"You're signed in, but this email isn't linked to a student record yet. Contact admissions to complete your enrollment.",
 admins_hint_real:"Add a person's email here. They then open Sign in → Create account using the same email to get admin access.",students_hint_real:"Students sign in by opening Sign in → Create account with the email saved on their record.",
 a_content:"Site texts",a_services:"Services",a_payments:"Payments",a_settings:"Settings",a_admins:"Administrators",
 edit:"Edit",add_new:"Add new",confirm_q:"Click again to confirm",deleted:"Deleted",added:"Added",updated:"Saved",no_results:"Nothing here yet",
 code:"Code",name_en:"Name (English)",name_ar:"Name (Arabic)",desc_en:"Description (English)",desc_ar:"Description (Arabic)",who_en:"Who it's for (English)",who_ar:"Who it's for (Arabic)",out_en:"Outcome (English)",out_ar:"Outcome (Arabic)",price:"Price (USD)",icon:"Icon",list_en:"Bullet points (English)",list_ar:"Bullet points (Arabic)",one_per_line:"one per line",
 city_en:"City (English)",city_ar:"City (Arabic)",country_en:"Country (English)",country_ar:"Country (Arabic)",covers_en:"Coverage (English)",covers_ar:"Coverage (Arabic)",services_en:"Services (English)",services_ar:"Services (Arabic)",map_x:"Map X (0–800)",map_y:"Map Y (0–330)",
 student:"Student",suspended:"Suspended",address:"Address",whatsapp:"WhatsApp",hours:"Working hours",website:"Website",addr_en:"Address (English)",addr_ar:"Address (Arabic)",hours_en:"Hours (English)",hours_ar:"Hours (Arabic)",
 content_hint:"Edit any text on the public site in both languages. Saved changes appear immediately.",reset_default:"Restore original texts",modified:"Edited",
 g_home:"Home page",g_about:"About page",g_accr:"Accreditations",g_pages:"Page headers",g_general:"Menu & general",
 logo:"Logo",upload_logo:"Upload new logo",accr_logos:"Accreditation logos",replace:"Replace",reset_logo:"Restore original logo",site_contact:"Contact details & social links",show_demo:"Show demo notices",
 backup:"Backup & restore",backup_hint:"Copy all site data to keep a backup, or paste a backup to restore it.",copy:"Copy",copied:"Copied",import:"Restore from backup",imported:"Backup restored",bad_json:"That backup text isn't valid. Paste the full text you copied.",
 quick_actions:"Quick actions",admins_hint:"Everyone listed here can sign in to this dashboard with their email and password.",last_admin:"Keep at least one administrator.",
},
ar:{
 fullName:"الاتحاد الدولي لخبراء التجميل",
 nav_home:"الرئيسية",nav_about:"من نحن",nav_programs:"البرامج",nav_services:"الخدمات",nav_verify:"التحقق من الشهادة",nav_offices:"المكاتب الإقليمية",nav_contact:"تواصل معنا",
 login:"تسجيل الدخول",dashboard:"لوحة التحكم",logout:"تسجيل الخروج",
 hero_eyebrow:"مقرّه الولايات المتحدة · معتمد · دولي",
 hero_title:"حيث يصبح محترفو التجميل <em>مدربين ومستشارين وقادة</em>",
 hero_lead:"تدريب مهني معتمد واستشارات استراتيجية وشهادات معترف بها دولياً للممارسين والمدربين والمستشارين في قطاع التجميل والعناية.",
 cta_programs:"استعرض البرامج",cta_verify:"تحقّق من شهادة",
 stat1:"مستويات الاعتماد",stat2:"مسارات مهنية",stat3:"اعتمادات دولية",stat4:"مكاتب إقليمية",
 path_eyebrow:"المسار المهني",path_title:"ثلاثة مسارات، ستة اعتمادات",path_lead:"يبدأ كل مسار بمستوى معتمد وينتهي بمستوى الخبير الدولي، ويقود المسار الأكاديمي إلى الدكتوراه المهنية.",
 track_trainer:"مسار التدريب",track_consult:"مسار الاستشارات",track_acad:"المسار الأكاديمي",
 lvl:"المستوى",apply:"قدّم الآن",details:"التفاصيل",
 accr_eyebrow:"الاعتماد والمعايير",accr_title:"معترف بنا وفق معايير دولية",
 accr_lead:"تخضع مناهجنا وأنظمة الجودة وبرامج التطوير المهني لمراجعة جهات مستقلة.",
 ieqm_t:"IEQM",ieqm_d:"الإدارة الدولية لجودة التعليم — مناهجنا مطابقة للمعايير التعليمية العالمية.",
 cpd_t:"CPD Providers",cpd_d:"التطوير المهني المستمر — يعتمد التزامنا بالنمو المستمر وتطوير مهارات أعضائنا.",
 iso_t:"ISO 21001:2018",iso_d:"حاصلون على شهادة نظام إدارة المؤسسات التعليمية (EOMS) عبر المجلس الدولي للاعتماد (IAC)، بما يضمن بيئة تعليمية عالية الجودة تتمحور حول المتعلم.",
 svc_eyebrow:"ماذا نقدّم",svc_title:"الخدمات",svc_lead:"تدريب واستشارات واعتمادات للأفراد والصالونات والعيادات والأكاديميات وعلامات التجميل.",
 band_title:"حصلت على شهادة من IFBE؟",band_text:"يمكن لأصحاب العمل والعملاء والشركاء التأكد من أي شهادة خلال ثوانٍ باستخدام رقم التحقق.",
 about_title:"عن الاتحاد",about_lead:"مؤسسة رائدة مقرّها الولايات المتحدة، تعمل على تطوير التعليم المهني والاستشارات المهنية في قطاع التجميل العالمي.",
 about_p1:"نتخصص في تمكين محترفي القطاع من خلال تدريب مهني عالمي المستوى، وخدمات استشارية استراتيجية، وشهادات معترف بها دولياً.",
 about_p2:"يتمثل تركيزنا الأساسي في الارتقاء بمعايير القطاع وتعزيز القيادة، عبر تزويد الممارسين والمدربين والمستشارين بالخبرة والمهارات التشغيلية والشهادات اللازمة للتميّز في سوق عالمي شديد التنافس.",
 vision:"رؤيتنا",vision_t:"أن نكون المرجعية العالمية الأولى والشريك الموثوق في التعليم المهني للتجميل، وأن نضع معيار التميّز في الاستشارات ونمكّن قادة القطاع حول العالم.",
 mission:"رسالتنا",mission_t:"تقديم أُطر تعليمية واستشارية مبتكرة ومعتمدة وتحويلية، تمكّن محترفي التجميل من إتقان حرفتهم وتوسيع أعمالهم وبلوغ أعلى درجات التقدير الأكاديمي والمهني.",
 why:"لماذا نحن",why_t:"سواء كان هدفك الانتقال إلى دور بارز في التدريب أو الاستشارات، أو تطوير منشأتك التجميلية، أو بلوغ أعلى المراتب الأكاديمية، يوفّر لك الاتحاد الدعم المنظّم والشبكة المتميزة والأُطر المعتمدة لتحويل طموحاتك إلى نجاح دائم. نحن لا نمنح الشهادات فحسب، بل نصنع قادة مستقبل قطاع التجميل.",
 values:"ما نلتزم به",
 v1:"جودة معتمدة",v1d:"تُدار جميع برامجنا وفق ISO 21001 وبمناهج مراجَعة من IEQM.",
 v2:"نتائج مهنية",v2d:"اعتمادات مصممة لأدوار حقيقية: مدرب، مستشار، قائد، باحث.",
 v3:"شبكة دولية",v3d:"مكاتب إقليمية وشركاء يربطون الأعضاء عبر القارات.",
 v4:"نمو مستمر",v4d:"تعلّم معتمد من CPD يبقي أعضاءنا في الطليعة بعد التخرج.",
 prog_title:"البرامج والاعتمادات",prog_lead:"شهادات نخبوية ودرجات مهنية لممارسي التجميل في كل مرحلة من مسيرتهم.",
 who_for:"لمن هذا البرنامج",outcome:"المُخرَج",track:"المسار",
 svc_page_lead:"من اعتماد الأفراد إلى الاستشارات الشاملة للصالونات والعيادات والعلامات التجارية.",
 verify_title:"التحقق من الشهادات",verify_lead:"أدخل رقم التحقق المطبوع على الشهادة للتأكد من صدورها عن الاتحاد.",
 verify_ph:"مثال: IFBE-2026-CT-0142",verify_btn:"تحقّق",try_sample:"جرّب رقماً تجريبياً:",
 v_valid:"شهادة صالحة — صادرة عن الاتحاد",v_revoked:"تم إلغاء هذه الشهادة",v_expired:"انتهت صلاحية هذه الشهادة",v_none:"لا توجد شهادة بهذا الرقم. تأكد من الرقم وأعد المحاولة، أو تواصل معنا.",
 holder:"اسم الحاصل",program:"البرنامج",issued:"تاريخ الإصدار",expires:"صالحة حتى",cert_no:"رقم الشهادة",status:"الحالة",office:"مكتب الإصدار",accreditation:"الاعتماد",view_cert:"عرض الشهادة",
 offices_title:"المكاتب الإقليمية",offices_lead:"فرق محلية تسجّل الأعضاء وتدير الدفعات التدريبية وتقدّم الخدمات الاستشارية في منطقتها.",
 all:"الكل",americas:"الأمريكتان",mena:"الشرق الأوسط وأفريقيا",europe:"أوروبا",asia:"آسيا",
 hq:"المقر الرئيسي",regional:"مكتب إقليمي",rep:"مكتب تمثيلي",
 covers:"يغطي",services_l:"الخدمات",contact_office:"تواصل مع هذا المكتب",
 contact_title:"التواصل والقبول",contact_lead:"أسئلة حول البرامج أو القبول أو الشراكات أو التحقق. يحوّل فريقنا رسالتك إلى المكتب المختص.",
 name:"الاسم الكامل",email:"البريد الإلكتروني",phone:"الهاتف",country:"الدولة",subject:"الموضوع",message:"الرسالة",send:"إرسال الرسالة",
 subj_adm:"القبول",subj_part:"شراكة",subj_ver:"تحقق",subj_other:"أخرى",
 apply_title:"التقديم على برنامج",apply_btn:"إرسال الطلب",experience:"سنوات الخبرة",specialty:"التخصص",
 demo_store:"نسخة تجريبية: تُحفظ الطلبات في هذا المتصفح وتظهر في لوحة الإدارة. اربط الموقع بخادم لاستقبالها فعلياً.",
 sent_ok:"تم الحفظ. تظهر الآن في لوحة الإدارة ضمن الاستفسارات.",applied_ok:"تم حفظ الطلب. يظهر الآن في لوحة الإدارة.",
 login_title:"تسجيل الدخول إلى IFBE",student:"طالب",admin:"مدير",password:"كلمة المرور",signin:"دخول",demo_creds:"بيانات الدخول التجريبية",bad_login:"البريد أو كلمة المرور غير صحيحة. استخدم البيانات التجريبية أدناه.",
 d_overview:"نظرة عامة",d_programs:"برامجي",d_certs:"شهاداتي",d_pay:"المدفوعات",d_profile:"الملف الشخصي",d_schedule:"الجدول",
 a_students:"الطلاب",a_certs:"الشهادات",a_apps:"طلبات التقديم",a_inq:"الاستفسارات",a_offices:"المكاتب",a_programs:"البرامج",
 welcome:"أهلاً بعودتك",progress:"التقدّم",next_session:"الجلسة القادمة",cpd_hours:"ساعات CPD",active_programs:"برامج نشطة",certs_earned:"الشهادات",balance:"الرصيد المستحق",
 modules:"الوحدات",continue:"متابعة",download_note:"افتح الشهادة واستخدم لقطة الشاشة أو المشاركة في جهازك لحفظها.",
 invoice:"الفاتورة",amount:"المبلغ",date:"التاريخ",paid:"مدفوعة",due:"مستحقة",pending:"قيد المراجعة",
 save:"حفظ التغييرات",saved:"تم الحفظ",
 total_students:"إجمالي الطلاب",issued_certs:"الشهادات الصادرة",pending_apps:"طلبات معلّقة",revenue:"الإيرادات (دولار)",
 enroll_trend:"التسجيلات حسب الشهر",recent:"آخر النشاطات",
 add_student:"إضافة طالب",issue_cert:"إصدار شهادة",search:"بحث…",
 approve:"قبول",reject:"رفض",revoke:"إلغاء",restore:"استعادة",view:"عرض",del:"حذف",
 valid:"صالحة",revoked:"ملغاة",expired:"منتهية",approved:"مقبول",rejected:"مرفوض",new:"جديد",active:"نشط",graduated:"متخرج",
 issued_ok:"تم إصدار الشهادة",reset_demo:"استعادة البيانات التجريبية",reset_ok:"تمت استعادة البيانات التجريبية",
 add_office:"إضافة مكتب",city:"المدينة",type:"النوع",region:"المنطقة",
 empty_inq:"لا توجد استفسارات بعد. تصل هنا الرسائل المرسلة من صفحة التواصل.",
 empty_apps:"لا توجد طلبات. تصل هنا الطلبات المقدّمة من صفحة البرامج.",
 footer_about:"تعليم مهني واستشارات معتمدة لقطاع التجميل والعناية حول العالم.",
 quick:"روابط سريعة",portals:"البوابات",student_portal:"بوابة الطالب",admin_portal:"بوابة الإدارة",
 rights:"جميع الحقوق محفوظة.",cancel:"إلغاء",close:"إغلاق",
 demo_dash:"بوابة تجريبية — تُحفظ البيانات في هذا المتصفح فقط.",
 cpd:"CPD",acad:"أكاديمي",cohort:"الدفعة",
 portal_soon:"سيتم تفعيل الدخول الإلكتروني للطلاب والإدارة قريباً. للاستفسار عن القبول أو الشهادات تواصل معنا:",verify_soon:"سيتم تفعيل التحقق الإلكتروني قريباً. للتأكد من شهادة الآن تواصل معنا مع رقمها:",forms_soon:"سيتم تفعيل النماذج الإلكترونية قريباً. راسلنا على info@theifbe.com أو عبر واتساب.",
 save_fail:"تعذّر الحفظ في قاعدة البيانات",checking:"جارٍ التحقق…",net_err:"تعذّر الوصول إلى خدمة التحقق. تأكد من الاتصال وأعد المحاولة.",loading:"جارٍ التحميل…",
 sent_real:"تم إرسال رسالتك. سيرد عليك فريقنا عبر البريد الإلكتروني.",applied_real:"تم استلام طلبك. سيتواصل معك قسم القبول عبر البريد الإلكتروني.",
 create_acc:"إنشاء حساب",password2:"تأكيد كلمة المرور",signup_hint:"استخدم نفس البريد المسجّل لدى الاتحاد. يتم التعرف على الطلاب والمشرفين من خلال البريد الإلكتروني.",forgot:"نسيت كلمة المرور؟",enter_email:"أدخل بريدك الإلكتروني أولاً.",reset_sent:"تفقد بريدك، أرسلنا رابطاً لتعيين كلمة مرور جديدة.",
 pw_mismatch:"كلمتا المرور غير متطابقتين.",check_email:"تم إنشاء الحساب. افتح رابط التأكيد المرسل إلى بريدك ثم سجّل الدخول.",bad_login_real:"البريد أو كلمة المرور غير صحيحة.",new_password:"تعيين كلمة مرور جديدة",
 pending_msg:"تم تسجيل دخولك، لكن هذا البريد غير مرتبط بسجل طالب بعد. تواصل مع قسم القبول لإكمال تسجيلك.",
 admins_hint_real:"أضف بريد الشخص هنا، ثم يفتح تسجيل الدخول ← إنشاء حساب بنفس البريد ليحصل على صلاحية الإدارة.",students_hint_real:"يدخل الطالب عبر تسجيل الدخول ← إنشاء حساب باستخدام البريد المحفوظ في سجله.",
 a_content:"نصوص الموقع",a_services:"الخدمات",a_payments:"المدفوعات",a_settings:"الإعدادات",a_admins:"المشرفون",
 edit:"تعديل",add_new:"إضافة جديد",confirm_q:"اضغط مرة أخرى للتأكيد",deleted:"تم الحذف",added:"تمت الإضافة",updated:"تم الحفظ",no_results:"لا توجد بيانات",
 code:"الرمز",name_en:"الاسم (إنجليزي)",name_ar:"الاسم (عربي)",desc_en:"الوصف (إنجليزي)",desc_ar:"الوصف (عربي)",who_en:"الفئة المستهدفة (إنجليزي)",who_ar:"الفئة المستهدفة (عربي)",out_en:"المُخرَج (إنجليزي)",out_ar:"المُخرَج (عربي)",price:"السعر (دولار)",icon:"الأيقونة",list_en:"النقاط (إنجليزي)",list_ar:"النقاط (عربي)",one_per_line:"كل نقطة في سطر",
 city_en:"المدينة (إنجليزي)",city_ar:"المدينة (عربي)",country_en:"الدولة (إنجليزي)",country_ar:"الدولة (عربي)",covers_en:"النطاق (إنجليزي)",covers_ar:"النطاق (عربي)",services_en:"الخدمات (إنجليزي)",services_ar:"الخدمات (عربي)",map_x:"موقع الخريطة أفقياً (0–800)",map_y:"موقع الخريطة عمودياً (0–330)",
 student:"الطالب",suspended:"موقوف",address:"العنوان",whatsapp:"واتساب",hours:"ساعات العمل",website:"الموقع الإلكتروني",addr_en:"العنوان (إنجليزي)",addr_ar:"العنوان (عربي)",hours_en:"ساعات العمل (إنجليزي)",hours_ar:"ساعات العمل (عربي)",
 content_hint:"عدّل أي نص في الموقع باللغتين. تظهر التغييرات فور الحفظ.",reset_default:"استعادة النصوص الأصلية",modified:"معدّل",
 g_home:"الصفحة الرئيسية",g_about:"صفحة من نحن",g_accr:"الاعتمادات",g_pages:"عناوين الصفحات",g_general:"القائمة والعام",
 logo:"الشعار",upload_logo:"رفع شعار جديد",accr_logos:"شعارات الاعتمادات",replace:"استبدال",reset_logo:"استعادة الشعار الأصلي",site_contact:"بيانات التواصل وروابط التواصل الاجتماعي",show_demo:"إظهار تنبيهات النسخة التجريبية",
 backup:"النسخ الاحتياطي والاستعادة",backup_hint:"انسخ جميع بيانات الموقع للاحتفاظ بنسخة احتياطية، أو الصق نسخة سابقة لاستعادتها.",copy:"نسخ",copied:"تم النسخ",import:"استعادة من نسخة احتياطية",imported:"تمت الاستعادة",bad_json:"نص النسخة الاحتياطية غير صالح. الصق النص كاملاً كما نسخته.",
 quick_actions:"إجراءات سريعة",admins_hint:"كل من في هذه القائمة يمكنه الدخول إلى لوحة الإدارة ببريده وكلمة المرور.",last_admin:"يجب إبقاء مشرف واحد على الأقل.",
}};

/* ---------- content from the IFBE brief (overrides + new keys) ---------- */
Object.assign(I18N.en,{
 hero_eyebrow:"A global vision… expertise that shapes the future",
 hero_title:"Building the <em>trainers, consultants and experts</em> of beauty and fashion",
 hero_lead:"An integrated international professional system for beauty, non-surgical aesthetics, fashion design and fashion shows, preparing professionals to reach advanced levels of competence, professionalism and creativity.",
 cta_directory:"Professional directory",
 stat1:"Programs & credentials",stat2:"Professional tracks",stat3:"International accreditations",stat4:"Fields of specialty",
 path_eyebrow:"Professional pathway",path_title:"Three integrated professional tracks",path_lead:"Trainers, consultants and professional qualifications, from the first step to the highest professional distinction.",
 track_acad:"Professional qualifications track",
 about_lead:"An international professional body advancing beauty, non-surgical aesthetics, fashion design and fashion shows.",
 vision:"Our Vision",vision_t:"The International Federation of Beauty Experts starts from an ambitious vision: to build an integrated international professional system that elevates beauty, non-surgical aesthetics, fashion design and fashion shows, and helps prepare and qualify trainers, consultants and experts to reach advanced levels of competence, professionalism and creativity.",
 mission:"Our Mission",mission_t:"We believe that real expertise deserves support, recognition and reach, and that building professional competence is the foundation of a more distinguished future.",
 goals_eyebrow:"Strategic goals",goals_title:"What the Federation works toward",
 g1:"Preparing and qualifying trainers, consultants and experts.",g2:"Developing professional and specialist skills and raising performance.",g3:"Supporting training, education and continuing professional development.",g4:"Accrediting diplomas, qualifications and professional doctorates under the Federation's regulations and standards.",g5:"Organizing international conferences, forums and events.",g6:"Discovering talent and supporting creativity and innovation.",g7:"Building an international network of experts and professional leaders.",g8:"Creating opportunities for participation, cooperation and exchange of expertise between countries.",
 sys_eyebrow:"Trainers & consultants system",sys_title:"A generation of qualified trainers and consultants",
 sys_lead:"The Federation gives special attention to building a generation of qualified trainers and consultants who can transfer knowledge, develop skills and lead change in their specialties.",
 sys_incl:"Our system includes:",r1:"Professional trainers",r2:"Expert trainers",r3:"Consultants",r4:"Expert consultants",r5:"TOT, development and professional qualification programs",
 sys_quote:"Our goal is not simply to grant titles, but to build a professional character with the knowledge, experience and ability to make an impact and excel.",
 quals_eyebrow:"Credentials & professional qualifications",quals_title:"Specialized professional pathways",quals_lead:"The Federation provides specialized professional pathways that include:",
 q1:"Professional credentials for trainers and consultants",q2:"Professional and specialized diplomas",q3:"Professional doctorate",q4:"Training of Trainers (TOT) programs",q5:"Continuing professional development programs",
 quals_note:"Credentials and qualifications are awarded under the Federation's regulations and assessment and qualification standards, in line with the regulations in force in each country, and distinguishing professional qualifications from university academic degrees.",
 fields_eyebrow:"Our fields",fields_title:"Our fields and specialties",fields_lead:"The Federation's work spans a wide range of specialties, most notably:",
 f1:"Makeup and beauty arts",f2:"Hair styling, cutting and modern techniques",f3:"Skin care and non-surgical aesthetics",f4:"Aesthetic consulting and specialties",f5:"Fashion design",f6:"Fashion shows and artistic creativity",f7:"Training, education and professional development",
 prog_lead:"Credentials for trainers and consultants, professional and specialized diplomas, the professional doctorate, TOT and continuing professional development.",
 svc_lead:"Training, credentials, advisory, international events and talent development across beauty and fashion.",
 svc_page_lead:"Everything the Federation offers to professionals, academies, salons, clinics and fashion houses.",
 footer_about:"An international professional system for beauty, non-surgical aesthetics, fashion design and fashion shows.",
 nav_offices:"Offices",nav_directory:"Directory",nav_news:"News & Blog",
 leaders_eyebrow:"Leadership",leaders_title:"Presidents and international leadership",
 leaders_lead:"The Federation is led by a leadership structure of presidents and representatives in different countries, who follow up on the Federation's work and represent its professional identity.",
 dir_title:"Professional Directory",dir_lead:"Presidents and representatives, certified trainers and consultants, professional diploma and doctorate holders, and members of the Federation.",
 cat_leader:"Presidents & representatives",cat_trainer:"Certified trainers",cat_consultant:"Consultants",cat_graduate:"Diploma & professional doctorate",cat_member:"Members",
 rank_global_president:"Global President & Founder",rank_global_vp:"Global Vice President",rank_president:"Country President",rank_representative:"Representative",rank_trainer:"Certified Trainer",rank_expert_trainer:"Expert Trainer",rank_consultant:"Consultant",rank_expert_consultant:"Expert Consultant",rank_diploma:"Professional Diploma",rank_doctorate:"Professional Doctorate",rank_member:"Member",
 dir_empty:"No names have been published in this section yet.",dir_search:"Search by name, country or specialty…",all_ranks:"All",
 category:"Section",rank:"Title",specialty_t:"Position / specialty",photo:"Photo",order:"Display order (smaller first)",since:"Member since",cert_short:"Certificate no.",verify_it:"Verify",
 news_title:"News & Blog",news_lead:"Federation news, expert articles and videos from events and programs.",
 type_article:"Article",type_news:"News",type_video:"Video",news_empty:"Nothing has been published yet.",read_more:"Read more",watch:"Watch",back_news:"Back to News & Blog",latest_news:"Latest from the Federation",all_news:"All news",
 title_en:"Title (English)",title_ar:"Title (Arabic)",summary_en:"Summary (English)",summary_ar:"Summary (Arabic)",body_en:"Text (English)",body_ar:"Text (Arabic)",video_url:"Video link (YouTube, Vimeo or .mp4)",cover:"Cover image",published:"Status",pub_yes:"Published",pub_no:"Draft",
 a_people:"Directory",a_posts:"News & Blog",copy_link:"Copy link",not_found:"This page wasn't found.",upload_img:"Upload image",remove_img:"Remove",draft:"Draft",
 g_fields:"Fields",g_goals:"Goals",g_system:"Trainers system",g_quals:"Qualifications",g_dir:"Directory & news",
});
Object.assign(I18N.ar,{
 hero_eyebrow:"رؤية عالمية... وخبرات تصنع المستقبل",
 hero_title:"نبني <em>المدربين والمستشارين والخبراء</em> في عالم التجميل والأزياء",
 hero_lead:"منظومة مهنية دولية متكاملة ترتقي بقطاع التجميل والتجميل غير الجراحي وتصميم الأزياء وعروض الموضة، وتؤهل المحترفين للوصول إلى مستويات متقدمة من الكفاءة والاحترافية والإبداع.",
 cta_directory:"السجل المهني",
 stat1:"برنامج واعتماد مهني",stat2:"مسارات مهنية",stat3:"اعتمادات دولية",stat4:"مجالات تخصص",
 path_eyebrow:"المسار المهني",path_title:"ثلاثة مسارات مهنية متكاملة",path_lead:"المدربون والمستشارون والمؤهلات المهنية، من الخطوة الأولى حتى أعلى درجات التميز المهني.",
 track_acad:"مسار المؤهلات المهنية",
 about_lead:"اتحاد مهني دولي يرتقي بقطاع التجميل والتجميل غير الجراحي وتصميم الأزياء وعروض الموضة.",
 vision:"رؤيتنا",vision_t:"ينطلق الاتحاد الدولي لخبراء التجميل من رؤية طموحة تهدف إلى بناء منظومة مهنية دولية متكاملة، ترتقي بقطاع التجميل والتجميل غير الجراحي وتصميم الأزياء وعروض الموضة، وتسهم في إعداد وتأهيل المدربين والمستشارين والخبراء، وتمكينهم من الوصول إلى مستويات متقدمة من الكفاءة والاحترافية والإبداع.",
 mission:"رسالتنا",mission_t:"نؤمن بأن الخبرة الحقيقية تستحق الدعم والتقدير والانتشار، وأن بناء الكفاءات المهنية هو أساس صناعة مستقبل أكثر تميزاً وتطوراً.",
 goals_eyebrow:"أهدافنا الاستراتيجية",goals_title:"يسعى الاتحاد إلى",
 g1:"إعداد وتأهيل المدربين والمستشارين والخبراء.",g2:"تطوير المهارات المهنية والتخصصية ورفع مستوى الأداء.",g3:"دعم التدريب والتعليم والتطوير المهني المستمر.",g4:"اعتماد الدبلومات والمؤهلات والدكتوراه المهنية وفق أنظمة الاتحاد ومعاييره.",g5:"تنظيم المؤتمرات والملتقيات والفعاليات الدولية.",g6:"اكتشاف المواهب ودعم الإبداع والابتكار.",g7:"بناء شبكة دولية من الخبراء والقيادات المهنية.",g8:"توفير فرص المشاركة والتعاون وتبادل الخبرات بين الدول.",
 sys_eyebrow:"منظومة المدربين والمستشارين",sys_title:"جيل من المدربين والمستشارين المؤهلين",
 sys_lead:"يولي الاتحاد اهتماماً خاصاً ببناء جيل من المدربين والمستشارين المؤهلين، القادرين على نقل المعرفة وتطوير المهارات وقيادة التغيير في تخصصاتهم.",
 sys_incl:"وتشمل منظومتنا:",r1:"إعداد المدربين المحترفين",r2:"مدربو الخبرة",r3:"المستشارون",r4:"المستشارون الخبراء",r5:"برامج TOT والتطوير والتأهيل المهني",
 sys_quote:"هدفنا ليس مجرد منح المسميات، بل بناء شخصية مهنية تمتلك العلم والخبرة والقدرة على التأثير والتميز.",
 quals_eyebrow:"الاعتمادات والمؤهلات المهنية",quals_title:"مسارات مهنية متخصصة",quals_lead:"يعمل الاتحاد على توفير مسارات مهنية متخصصة تشمل:",
 q1:"الاعتمادات المهنية للمدربين والمستشارين",q2:"الدبلومات المهنية والتخصصية",q3:"الدكتوراه المهنية",q4:"برامج إعداد المدربين TOT",q5:"برامج التطوير المهني المستمر",
 quals_note:"وذلك وفق لوائح الاتحاد ومعايير التقييم والتأهيل، مع مراعاة الأنظمة المعمول بها في كل دولة، والتمييز بين المؤهلات المهنية والدرجات الأكاديمية الجامعية.",
 fields_eyebrow:"مجالاتنا",fields_title:"مجالاتنا وتخصصاتنا",fields_lead:"يمتد عمل الاتحاد ليشمل عالماً واسعاً من التخصصات، أبرزها:",
 f1:"المكياج وفنون التجميل",f2:"تصفيف الشعر والقص والتقنيات الحديثة",f3:"العناية بالبشرة والتجميل غير الجراحي",f4:"الاستشارات والتخصصات الجمالية",f5:"تصميم الأزياء والموضة",f6:"عروض الأزياء والإبداع الفني",f7:"التدريب والتعليم والتطوير المهني",
 prog_lead:"اعتمادات مهنية للمدربين والمستشارين، ودبلومات مهنية وتخصصية، ودكتوراه مهنية، وبرامج TOT والتطوير المهني المستمر.",
 svc_lead:"تدريب واعتمادات واستشارات وفعاليات دولية واكتشاف للمواهب في عالم التجميل والأزياء.",
 svc_page_lead:"كل ما يقدّمه الاتحاد للمحترفين والأكاديميات والصالونات والعيادات ودور الأزياء.",
 footer_about:"منظومة مهنية دولية للتجميل والتجميل غير الجراحي وتصميم الأزياء وعروض الموضة.",
 nav_offices:"المكاتب",nav_directory:"السجل المهني",nav_news:"المدونة والأخبار",
 leaders_eyebrow:"القيادة",leaders_title:"الرؤساء والقيادات الدولية",
 leaders_lead:"يعتمد الاتحاد منظومة قيادية تقوم على وجود رؤساء وممثلين في مختلف الدول، يتولون مسؤولية متابعة أعمال الاتحاد وتمثيل هويته المهنية.",
 dir_title:"السجل المهني",dir_lead:"رؤساء وممثلو الاتحاد، والمدربون والمستشارون المعتمدون، وحملة الدبلوم والدكتوراه المهنية، وأعضاء الاتحاد.",
 cat_leader:"الرؤساء والممثلون",cat_trainer:"المدربون المعتمدون",cat_consultant:"المستشارون",cat_graduate:"الدبلوم والدكتوراه المهنية",cat_member:"الأعضاء",
 rank_global_president:"الرئيس العالمي ومؤسس الاتحاد",rank_global_vp:"نائبة الرئيس العالمي",rank_president:"رئيس الاتحاد في الدولة",rank_representative:"ممثل الاتحاد",rank_trainer:"مدرب معتمد",rank_expert_trainer:"مدرب خبير",rank_consultant:"مستشار",rank_expert_consultant:"مستشار خبير",rank_diploma:"دبلوم مهني",rank_doctorate:"دكتوراه مهنية",rank_member:"عضو",
 dir_empty:"لا توجد أسماء منشورة في هذا القسم بعد.",dir_search:"ابحث بالاسم أو الدولة أو التخصص…",all_ranks:"الكل",
 category:"القسم",rank:"الصفة",specialty_t:"المنصب / التخصص",photo:"الصورة",order:"ترتيب الظهور (الأصغر أولاً)",since:"تاريخ الانضمام",cert_short:"رقم الشهادة",verify_it:"تحقّق",
 news_title:"المدونة والأخبار",news_lead:"أخبار الاتحاد ومقالات الخبراء وفيديوهات الفعاليات والبرامج.",
 type_article:"مقال",type_news:"خبر",type_video:"فيديو",news_empty:"لم يُنشر شيء بعد.",read_more:"اقرأ المزيد",watch:"شاهد",back_news:"العودة إلى المدونة والأخبار",latest_news:"أحدث ما نشره الاتحاد",all_news:"كل الأخبار",
 title_en:"العنوان (إنجليزي)",title_ar:"العنوان (عربي)",summary_en:"ملخص (إنجليزي)",summary_ar:"ملخص (عربي)",body_en:"النص (إنجليزي)",body_ar:"النص (عربي)",video_url:"رابط الفيديو (YouTube أو Vimeo أو ملف mp4)",cover:"صورة الغلاف",published:"الحالة",pub_yes:"منشور",pub_no:"مسودة",
 a_people:"السجل المهني",a_posts:"المدونة والأخبار",copy_link:"نسخ الرابط",not_found:"لم يتم العثور على هذه الصفحة.",upload_img:"رفع صورة",remove_img:"إزالة",draft:"مسودة",
 g_fields:"المجالات",g_goals:"الأهداف",g_system:"منظومة المدربين",g_quals:"المؤهلات",g_dir:"السجل والمدونة",
});
Object.assign(I18N.en,{
 nav_fashion:"Fashion",fash_eyebrow:"Fashion & fashion shows",fash_title:"Where beauty meets fashion",
 fash_lead:"Fashion design and fashion shows are a core part of the Federation's world: we support designers, stylists and show producers, and celebrate artistic creativity on international stages.",
 fash_p1:"Fashion design",fash_p1d:"Developing designers' skills from concept and sketch to the finished collection.",
 fash_p2:"Fashion shows",fash_p2d:"Organizing and supporting fashion shows that present new work to an international audience.",
 fash_p3:"Artistic creativity",fash_p3d:"Discovering talent and supporting creative styling, makeup and hair for the runway and the camera.",
 fash_cta:"Explore fashion",fash_cta2:"Build your career in fashion",fash_cta2d:"Professional diplomas, trainer and consultant credentials in fashion design and fashion shows.",
 gallery_eyebrow:"Gallery",gallery_title:"Works and fashion shows",gallery_empty:"The gallery will be published soon.",
 gcat_fashion_design:"Fashion design",gcat_fashion_show:"Fashion shows",gcat_makeup:"Makeup",gcat_hair:"Hair",gcat_skin:"Skin & aesthetics",gcat_event:"Events",
 a_gallery:"Fashion gallery",image:"Image",featured:"Show on home page",yes:"Yes",no:"No",caption_en:"Caption (English)",caption_ar:"Caption (Arabic)",g_fashion:"Fashion",
});
Object.assign(I18N.ar,{
 nav_fashion:"الأزياء",fash_eyebrow:"الأزياء وعروض الموضة",fash_title:"حيث يلتقي الجمال بالأزياء",
 fash_lead:"تصميم الأزياء وعروض الموضة جزء أصيل من عالم الاتحاد: ندعم المصممين ومنسقي الإطلالات ومنتجي العروض، ونحتفي بالإبداع الفني على المنصات الدولية.",
 fash_p1:"تصميم الأزياء",fash_p1d:"تطوير مهارات المصممين من الفكرة والرسم حتى المجموعة المكتملة.",
 fash_p2:"عروض الأزياء",fash_p2d:"تنظيم ودعم عروض الأزياء التي تقدّم الأعمال الجديدة لجمهور دولي.",
 fash_p3:"الإبداع الفني",fash_p3d:"اكتشاف المواهب ودعم الإبداع في تنسيق الإطلالات والمكياج والشعر للمنصة والكاميرا.",
 fash_cta:"اكتشف عالم الأزياء",fash_cta2:"ابنِ مسيرتك في عالم الأزياء",fash_cta2d:"دبلومات مهنية واعتمادات للمدربين والمستشارين في تصميم الأزياء وعروض الموضة.",
 gallery_eyebrow:"المعرض",gallery_title:"أعمال وعروض أزياء",gallery_empty:"سيتم نشر المعرض قريباً.",
 gcat_fashion_design:"تصميم الأزياء",gcat_fashion_show:"عروض الأزياء",gcat_makeup:"المكياج",gcat_hair:"الشعر",gcat_skin:"البشرة والتجميل",gcat_event:"الفعاليات",
 a_gallery:"معرض الأزياء",image:"الصورة",featured:"إظهار في الصفحة الرئيسية",yes:"نعم",no:"لا",caption_en:"وصف (إنجليزي)",caption_ar:"وصف (عربي)",g_fashion:"الأزياء",
});

const PROGRAMS_SEED=[
 {id:"CT",track:1,lvl:1,en:"Certified Trainer",ar:"مدرب معتمد",
  den:"For professionals stepping into the educational sphere to guide, mentor, and train the next generation of beauty practitioners.",
  dar:"للمحترفين الذين ينتقلون إلى المجال التعليمي لتوجيه وتدريب الجيل القادم من ممارسي التجميل.",
  wen:"Experienced practitioners ready to teach",war:"ممارسون ذوو خبرة مستعدون للتدريس",
  oen:"Licensed to deliver accredited training",oar:"تأهيل لتقديم تدريب معتمد"},
 {id:"IET",track:1,lvl:2,en:"International Expert Trainer",ar:"مدرب خبير دولي",
  den:"An advanced credential for seasoned educators delivering world-class training and masterclasses on a global scale.",
  dar:"اعتماد متقدّم للمدربين المتمرسين الذين يقدّمون تدريباً وورش عمل احترافية على مستوى عالمي.",
  wen:"Certified trainers teaching across borders",war:"مدربون معتمدون يدرّبون على المستوى الدولي",
  oen:"International masterclass authority",oar:"صلاحية تقديم ورش احترافية دولية"},
 {id:"CC",track:2,lvl:1,en:"Certified Consultant",ar:"مستشار معتمد",
  den:"For industry professionals providing trusted advisory, business, and strategic services to salons, clinics, and beauty brands.",
  dar:"للمحترفين الذين يقدّمون استشارات موثوقة وخدمات إدارية واستراتيجية للصالونات والعيادات وعلامات التجميل.",
  wen:"Salon & clinic owners, managers, advisors",war:"مالكو ومديرو الصالونات والعيادات والمستشارون",
  oen:"Recognized advisory practice",oar:"ممارسة استشارية معترف بها"},
 {id:"IEC",track:2,lvl:2,en:"International Expert Consultant",ar:"مستشار خبير دولي",
  den:"A top-tier designation for consultants leading large-scale industry projects and providing expert international advisory initiatives.",
  dar:"لقب رفيع للمستشارين الذين يقودون مشاريع كبرى في القطاع ويقدّمون مبادرات استشارية دولية.",
  wen:"Consultants leading multi-site or cross-border work",war:"مستشارون يقودون مشاريع متعددة الفروع أو عابرة للحدود",
  oen:"International advisory mandate",oar:"صلاحية استشارية دولية"},
 {id:"PM",track:3,lvl:1,en:"Professional Master's Degree",ar:"الماجستير المهني",
  den:"A specialized, high-level program designed to deepen industry expertise, operational knowledge, and corporate leadership capabilities.",
  dar:"برنامج متخصص رفيع المستوى لتعميق الخبرة في القطاع والمعرفة التشغيلية والقدرات القيادية المؤسسية.",
  wen:"Managers and senior practitioners",war:"المديرون والممارسون الأقدم",
  oen:"Corporate leadership qualification",oar:"مؤهل في القيادة المؤسسية"},
 {id:"PD",track:3,lvl:2,en:"Professional Doctorate",ar:"الدكتوراه المهنية",
  den:"The pinnacle of professional achievement, awarded to pioneers, researchers, and thought leaders driving innovation across the global beauty sector.",
  dar:"قمّة الإنجاز المهني، تُمنح للروّاد والباحثين وقادة الفكر الذين يقودون الابتكار في قطاع التجميل العالمي.",
  wen:"Pioneers, researchers, thought leaders",war:"الروّاد والباحثون وقادة الفكر",
  oen:"Highest professional distinction",oar:"أعلى درجة مهنية"},
];
const ICONS={
 train:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l9-5 9 5-9 5-9-5z"/><path d="M7 11v5c0 1 2 3 5 3s5-2 5-3v-5"/></svg>',
 cert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/></svg>',
 strat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 salon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/></svg>',
 lead:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="6" r="3"/><circle cx="5" cy="17" r="2.5"/><circle cx="19" cy="17" r="2.5"/><path d="M12 9v3M12 12l-6 3M12 12l6 3"/></svg>',
 cpd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a9 9 0 11-3-6.7"/><path d="M21 4v5h-5"/></svg>',
 verify:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V5a2 2 0 012-2h14v16H6a2 2 0 00-2 2zM4 19a2 2 0 002 2h14"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M22 20c0-3-2-5-5-5.4"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
 inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/></svg>',
 file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
 layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><circle cx="12" cy="10" r="2.5"/><path d="M8 16c1-1.5 2.4-2 4-2s3 .5 4 2"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
 out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/></svg>',
};
const SERVICES_SEED=[
 {ic:"train",en:"Accredited Vocational Training",ar:"التدريب المهني المعتمد",den:"World-class practical and theoretical training delivered by certified expert trainers, in-person and online.",dar:"تدريب عملي ونظري عالمي المستوى يقدّمه مدربون خبراء معتمدون، حضورياً وعن بُعد.",
  len:["Masterclasses & workshops","Train-the-trainer cohorts","Blended online learning"],lar:["ورش عمل وماستر كلاس","دفعات إعداد المدربين","تعلّم مدمج عبر الإنترنت"]},
 {ic:"cert",en:"Professional Credentials",ar:"الاعتمادات المهنية",den:"Globally recognized certifications and professional degrees, from Certified Trainer to Professional Doctorate.",dar:"شهادات ودرجات مهنية معترف بها دولياً، من المدرب المعتمد حتى الدكتوراه المهنية.",
  len:["Six credential levels","Portfolio assessment","Online verification"],lar:["ستة مستويات اعتماد","تقييم ملف الإنجاز","تحقق إلكتروني"]},
 {ic:"strat",en:"Strategic & Business Advisory",ar:"الاستشارات الاستراتيجية والإدارية",den:"Growth strategy, market entry, pricing and brand positioning for beauty businesses.",dar:"استراتيجيات النمو ودخول الأسواق والتسعير وتموضع العلامة لمنشآت التجميل.",
  len:["Business plans & feasibility","Brand positioning","Expansion & franchising"],lar:["خطط العمل ودراسات الجدوى","تموضع العلامة التجارية","التوسع والامتياز التجاري"]},
 {ic:"salon",en:"Salon & Clinic Operations",ar:"تطوير تشغيل الصالونات والعيادات",den:"Operational audits and quality systems that lift service standards, hygiene and client experience.",dar:"تدقيق تشغيلي وأنظمة جودة ترفع معايير الخدمة والنظافة وتجربة العميل.",
  len:["Operational audits","SOPs & quality manuals","Staff performance systems"],lar:["تدقيق تشغيلي","إجراءات تشغيل وأدلة جودة","أنظمة أداء الموظفين"]},
 {ic:"lead",en:"Leadership Development",ar:"تطوير القيادات",den:"Executive programs that build managers and directors for academies, chains and brands.",dar:"برامج تنفيذية تُعدّ المديرين والقادة للأكاديميات وسلاسل الصالونات والعلامات التجارية.",
  len:["Professional Master's track","Executive coaching","Research & innovation"],lar:["مسار الماجستير المهني","التوجيه التنفيذي","البحث والابتكار"]},
 {ic:"cpd",en:"CPD & Membership",ar:"التطوير المهني المستمر والعضوية",den:"Continuing Professional Development hours and an international member network that keeps skills current.",dar:"ساعات تطوير مهني مستمر وشبكة أعضاء دولية تبقي مهاراتك محدّثة.",
  len:["American CPD-validated hours","Member events","Annual renewal"],lar:["ساعات معتمدة من American CPD","فعاليات الأعضاء","تجديد سنوي"]},
];

const SEED={
 offices:[
  {id:1,region:"americas",type:"hq",en:"Delaware",ar:"ديلاوير",cen:"United States",car:"الولايات المتحدة",x:243,y:128,coven:"North America, global coordination",covar:"أمريكا الشمالية والتنسيق العالمي",sen:"Accreditation, credentials, doctorate board",sar:"الاعتماد، الشهادات، مجلس الدكتوراه"},
  {id:2,region:"mena",type:"reg",en:"Amman",ar:"عمّان",cen:"Jordan",car:"الأردن",x:503,y:150,coven:"Jordan, Palestine, Iraq, Lebanon, Syria",covar:"الأردن، فلسطين، العراق، لبنان، سوريا",sen:"Training cohorts, admissions, advisory",sar:"الدفعات التدريبية، القبول، الاستشارات",phone:"+962 7 9711 1173",email:"info@theifbe.com"},
 ],
 students:[],certs:[],apps:[],inq:[],payments:[],
};
SEED.programs=PROGRAMS_SEED;SEED.services=SERVICES_SEED;
SEED.admins=[];
SEED.settings={email:"info@theifbe.com",phone:"+962 7 9711 1173",whatsapp:"+962 7 9711 1173",website:"theifbe.com",addr_en:"Wilmington, Delaware, USA",addr_ar:"ويلمنغتون، ديلاوير، الولايات المتحدة",hours_en:"Sun–Thu, 9:00–17:00",hours_ar:"الأحد–الخميس، 9:00–17:00",facebook:"",instagram:"",linkedin:"",tiktok:"",logo:"",accr_ieqm:"",accr_cpd:"",accr_iso:"",hideDemo:true};
SEED.content={en:{},ar:{}};
Object.defineProperty(globalThis,"PROGRAMS",{get:()=>S.data.programs});
Object.defineProperty(globalThis,"SERVICES",{get:()=>S.data.services});
const CFG=window.IFBE_CONFIG||{};
const REAL=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey&&window.supabase);
const sb=REAL?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey):null;
const uid=p=>p+Date.now().toString(36).toUpperCase()+Math.random().toString(36).slice(2,5).toUpperCase();
SEED.services.forEach((x,i)=>{if(!x.id)x.id="SV-"+(i+1)});
const SID_BY_NAME={};
SEED.certs.forEach(c=>{if(!c.sid&&SID_BY_NAME[c.name])c.sid=SID_BY_NAME[c.name]});
SEED.inq.forEach(q=>{if(!q.id)q.id=uid("Q-")});
/* table map: collection -> [supabase table, key field] */
const TABLES={programs:["programs","id"],services:["services","id"],offices:["offices","id"],students:["students","id"],certs:["certificates","no"],apps:["applications","id"],inq:["inquiries","id"],payments:["payments","inv"],admins:["admins","email"],people:["people","id"],posts:["posts","id"],gallery:["gallery","id"],trainees:["trainees","id"],videos:["videos","id"],reqs:["cert_requests","id"],emails:["emails","id"]};
SEED.people=[];SEED.posts=[];SEED.gallery=[];SEED.trainees=[];SEED.videos=[];SEED.reqs=[];SEED.emails=[];
const KEY="ifbe-site-v2";
let S={lang:"ar",user:null,data:null,offFilter:"all",dTab:"overview",lastVerify:null,ready:!REAL,loginMode:"signin"};
function migrate(){for(const k in SEED)if(S.data[k]==null)S.data[k]=structuredClone(SEED[k]);for(const k in SEED.settings)if(S.data.settings[k]===undefined)S.data.settings[k]=SEED.settings[k];const os=S.data.settings,ns=SEED.settings;if(os.email==="info@ifbe.org")os.email=ns.email;if(os.phone==="+1 (302) 555-0148")os.phone=ns.phone;if(os.whatsapp==="+962 7 9000 0000")os.whatsapp=ns.whatsapp;if(os.website==="www.ifbe.org")os.website=ns.website;S.data.content.en=S.data.content.en||{};S.data.content.ar=S.data.content.ar||{};S.data.payments.forEach(p=>{if(p.sid===undefined)p.sid="S-1001"});S.data.services.forEach((x,i)=>{if(!x.id)x.id="SV-"+(i+1)});S.data.inq.forEach(q=>{if(!q.id)q.id=uid("Q-")});S.data.certs.forEach(c=>{if(!c.sid&&SID_BY_NAME[c.name])c.sid=SID_BY_NAME[c.name]})}
function load(){try{const j=localStorage.getItem(KEY);if(j){const o=JSON.parse(j);S.data=o.data;S.lang=o.lang||"ar";S.user=o.user||null;migrate();return}}catch(e){}S.data=structuredClone(SEED)}
function save(){
 if(REAL){try{localStorage.setItem(KEY+"-lang",S.lang)}catch(e){}clearTimeout(save._t);save._t=setTimeout(sync,120);return}
 try{localStorage.setItem(KEY,JSON.stringify({data:S.data,lang:S.lang,user:S.user}))}catch(e){}}

/* ---------- Supabase backend ---------- */
let SNAP={};
function emptyData(){return {reqs:[],emails:[],trainees:[],videos:[],people:[],posts:[],gallery:[],programs:[],services:[],offices:[],students:[],certs:[],apps:[],inq:[],payments:[],admins:[],settings:structuredClone(SEED.settings),content:{en:{},ar:{}}}}
function snap(){SNAP={};for(const c in TABLES){const k=TABLES[c][1];SNAP[c]=new Map((S.data[c]||[]).map(r=>[String(r[k]),JSON.stringify(r)]))}SNAP._cfg={settings:JSON.stringify(S.data.settings),content:JSON.stringify(S.data.content)}}
async function sync(){
 if(!REAL)return true;
 const admin=S.user?.role==="admin",colls=admin?Object.keys(TABLES).filter(c=>c!=="emails"):["apps","inq","reqs"],ops=[];
 for(const c of colls){const [tb,k]=TABLES[c],cur=new Map((S.data[c]||[]).map(r=>[String(r[k]),r])),old=SNAP[c]||new Map(),up=[],ins=[],del=[];
  for(const [key,r] of cur){const js=JSON.stringify(r);if(!old.has(key))(admin?up:ins).push({id:key,data:r});else if(admin&&old.get(key)!==js)up.push({id:key,data:r})}
  if(admin)for(const key of old.keys())if(!cur.has(key))del.push(key);
  if(up.length)ops.push(sb.from(tb).upsert(up));
  if(ins.length)ops.push(sb.from(tb).insert(ins));
  if(del.length)ops.push(sb.from(tb).delete().in("id",del))}
 if(admin)for(const id of ["settings","content"]){if(SNAP._cfg?.[id]!==JSON.stringify(S.data[id]))ops.push(sb.from("site_config").upsert({id,data:S.data[id]}))}
 if(!ops.length)return true;
 const res=await Promise.all(ops),bad=res.find(r=>r.error);
 if(bad){console.error(bad.error);toast(t("save_fail")+" — "+bad.error.message);return false}
 snap();return true}
async function fetchColl(c){const {data,error}=await sb.from(TABLES[c][0]).select("id,data").order("created_at",{ascending:true});if(error){console.error(c,error);return[]}return data.map(r=>r.data)}
async function loadPublic(){
 const [cfg,...lists]=await Promise.all([sb.from("site_config").select("id,data"),fetchColl("programs"),fetchColl("services"),fetchColl("offices"),fetchColl("people"),fetchColl("posts"),fetchColl("gallery"),fetchColl("trainees"),fetchColl("videos")]);
 S.data.programs=lists[0];S.data.services=lists[1];S.data.offices=lists[2];S.data.people=lists[3];S.data.posts=lists[4];S.data.gallery=lists[5];S.data.trainees=lists[6];S.data.videos=lists[7];
 (cfg.data||[]).forEach(r=>{if(r.id==="settings")S.data.settings={...structuredClone(SEED.settings),...r.data};if(r.id==="content")S.data.content={en:{},ar:{},...r.data}})}
async function setSession(session){S.dTab="overview";S.q="";
 const email=(session?.user?.email||"").toLowerCase();
 if(!email){S.user=null;return}
 const {data:isAd}=await sb.rpc("is_admin");
 if(isAd){
  const [students,certs,apps,inq,payments,admins,posts,reqs,emails]=await Promise.all(["students","certs","apps","inq","payments","admins","posts","reqs","emails"].map(fetchColl));
  Object.assign(S.data,{students,certs,apps,inq,payments,admins,posts,reqs,emails});
  const me=admins.find(a=>(a.email||"").toLowerCase()===email);
  S.user={role:"admin",email,name:me?.name||email,id:"ADM"};
 } else {
  const [students,certs,payments,reqs]=await Promise.all(["students","certs","payments","reqs"].map(fetchColl));
  Object.assign(S.data,{students,certs,payments,reqs});
  const me=students.find(s=>(s.email||"").toLowerCase()===email);
  S.user=me&&me.status!=="suspended"?{role:"student",email,name:me.name,id:me.id}:{role:"pending",email,name:email,id:""};
 }}
function clearPrivate(){S.mailCfg=undefined;S.mcOpen=false;Object.assign(S.data,{students:[],certs:[],apps:[],inq:[],payments:[],admins:[],reqs:[],emails:[]});S.data.posts=(S.data.posts||[]).filter(p=>p.published!=="no")}
async function boot(){
 if(!REAL){load();render();return}
 try{S.lang=localStorage.getItem(KEY+"-lang")||"ar"}catch(e){}
 S.data=emptyData();render();
 try{await loadPublic();const {data:{session}}=await sb.auth.getSession();if(session)await setSession(session)}catch(e){console.error(e)}
 snap();S.ready=true;render();
 sb.auth.onAuthStateChange((ev)=>{if(ev==="PASSWORD_RECOVERY")recoveryModal()});
}
function recoveryModal(){modal(`<h2 style="font-size:1.3rem;margin-bottom:14px">${t("new_password")}</h2><form class="form" id="rform"><label class="f">${t("password")}<input id="r_pass" type="password" minlength="8" required autocomplete="new-password"></label><div><button class="btn btn-gold" type="submit">${t("save")}</button></div></form>`)}
const t=k=>S.data?.content?.[S.lang]?.[k]??I18N[S.lang][k]??I18N.en[k]??k;
const L=(o,f="")=>o?(o[S.lang+f]??o["en"+f]??""):"—";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const prog=id=>S.data.programs.find(p=>p.id===id)||{id,en:id,ar:id,track:1,lvl:1,den:"",dar:""};
const office=id=>S.data.offices.find(o=>o.id==id);
const fmtDate=d=>{if(!d)return"—";try{return new Date(d+"T00:00:00").toLocaleDateString(S.lang==="ar"?"ar-JO-u-nu-latn":"en-US",{year:"numeric",month:"short",day:"numeric"})}catch(e){return d}};
const money=n=>"$"+Number(n).toLocaleString("en-US");
const TODAY=(()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")})();
const logo=()=>S.data?.settings?.logo||LOGO;
function certStatus(c){if(c.status==="revoked")return"revoked";if(c.expires&&c.expires<TODAY)return"expired";return"valid"}
function initials(n){const w=String(n).split(/\s+/).filter(Boolean);if(/[\u0600-\u06FF]/.test(n))return (w[0]||"?")[0];return w.slice(0,2).map(x=>x[0]).join("").toUpperCase()}
function toast(msg){const d=document.createElement("div");d.className="toast";d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}

/* ---------- shared fragments ---------- */
function pageHead(key,leadKey,crumb){return `<div class="page-head"><div class="wrap"><div class="crumbs"><a href="#home">${t("nav_home")}</a> / ${esc(crumb||t(key))}</div><h1>${t(key)}</h1>${leadKey?`<p>${t(leadKey)}</p>`:""}</div></div>`}
function trackLadder(){
 const tr=[[1,"t1","track_trainer"],[2,"t2","track_consult"],[3,"t3","track_acad"]];
 return `<div class="tracks">${tr.map(([n,c,k])=>`<div class="track ${c}"><header><h3>${t(k)}</h3><span class="pill" style="background:rgba(255,255,255,.15);color:#fff">${PROGRAMS.filter(p=>p.track===n).length} ${t("lvl")}</span></header>
 ${PROGRAMS.filter(p=>p.track===n).map(p=>`<div class="step"><div class="lvl num">${p.lvl}</div><div><h4>${L(p)}</h4><p>${L(p,"","d")||(S.lang==="ar"?p.dar:p.den)}</p><div class="row"><button class="btn btn-gold btn-sm" data-act="apply" data-p="${p.id}">${t("apply")}</button></div></div></div>`).join("")}</div>`).join("")}</div>`}
function svcCards(withList){return `<div class="grid g3">${SERVICES.map(s=>`<div class="card svc lift"><div class="ico">${ICONS[s.ic]}</div><h3>${L(s)}</h3><p class="muted">${S.lang==="ar"?s.dar:s.den}</p>${withList?`<ul>${(S.lang==="ar"?s.lar:s.len).map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</div>`).join("")}</div>`}
const ACCR_KEYS=["ieqm","cpd","iso"];
const accrLogo=k=>S.data?.settings?.["accr_"+k]||ACCR[k];
const accrLogos=()=>ACCR_KEYS.map(k=>`<button type="button" class="accr-logo" data-act="accr" data-k="${k}" title="${esc(t(k+"_t"))}"><img src="${accrLogo(k)}" alt="${esc(t(k+"_t"))}"></button>`).join("");
function accrCards(){return `<div class="grid g3">${ACCR_KEYS.map(k=>`<div class="card std"><div class="accr-logo"><img src="${accrLogo(k)}" alt="${esc(t(k+"_t"))}"></div><div><h3>${t(k+"_t")}</h3><p class="muted" style="margin-top:4px">${t(k+"_d")}</p></div></div>`).join("")}</div>`}
function verifyBand(){return `<div class="cta-band"><div><h2>${t("band_title")}</h2><p>${t("band_text")}</p></div><a class="btn btn-gold" href="#verify">${ICONS.verify.replace('<svg','<svg width="18" height="18"')} ${t("cta_verify")}</a></div>`}

function contactLines(){const st=S.data.settings,rows=[["address",S.lang==="ar"?st.addr_ar:st.addr_en,0],["email",st.email,1],["phone",st.phone,1],["whatsapp",st.whatsapp,1],["hours",S.lang==="ar"?st.hours_ar:st.hours_en,0],["website",st.website,1]].filter(r=>r[1]);
 const val=(k,v)=>k==="whatsapp"?`<a class="mono" href="https://wa.me/${String(v).replace(/\D/g,"")}" target="_blank" rel="noopener" dir="ltr">${esc(v)}</a>`:k==="website"?`<a class="mono" href="https://${esc(String(v).replace(/^https?:\/\//,""))}" target="_blank" rel="noopener" dir="ltr">${esc(v)}</a>`:k==="email"||k==="phone"?`<span class="mono" dir="ltr">${esc(v)}</span>`:esc(v);
 return `<div class="contact-lines">${rows.map(([k,v])=>`<div><span class="muted">${t(k)}</span><span>${val(k,v)}</span></div>`).join("")}</div>`}
/* ---------- views ---------- */
const V={};
V.services=()=>`${pageHead("svc_title","svc_page_lead")}
<section class="blk"><div class="wrap" style="display:grid;gap:44px">${svcCards(true)}
 <div class="card svc" style="flex-direction:row;flex-wrap:wrap;align-items:center;gap:18px"><div class="ico">${ICONS.verify}</div><div style="flex:1;min-width:220px"><h3>${t("nav_verify")}</h3><p class="muted">${t("band_text")}</p></div><a class="btn btn-royal" href="#verify">${t("cta_verify")}</a></div>
 <div class="cta-band"><div><h2>${t("contact_title")}</h2><p>${t("contact_lead")}</p></div><a class="btn btn-gold" href="#contact">${t("nav_contact")}</a></div>
</div></section>`;

/* ---------- new icons ---------- */
Object.assign(ICONS,{
 brush:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 4l6 6-8 8a3 3 0 01-4 0l-2-2a3 3 0 010-4z"/><path d="M9 11l4 4M4 20c1.5 0 3-1 3-3"/></svg>',
 scissors:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5L20 18M8.5 16.5L20 6"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 002.5 2.5"/></svg>',
 sparkle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
 hanger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 7a2 2 0 112-2"/><path d="M12 7v2L3 16h18l-9-7"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
 news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="15" height="16" rx="2"/><path d="M18 8h3v10a2 2 0 01-2 2M7 8h7M7 12h7M7 16h4"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
});
const FIELD_ICONS=["brush","scissors","drop","sparkle","hanger","star","train"];
const PCATS=["leader","trainer","consultant","graduate","member"];
const RANKS={leader:["global_president","global_vp","president","representative"],trainer:["trainer","expert_trainer"],consultant:["consultant","expert_consultant"],graduate:["diploma","doctorate"],member:["member"]};
const RANK_ORDER=Object.values(RANKS).flat();
const LX=(o,a,b)=>((S.lang==="ar"?(o[b]||o[a]):(o[a]||o[b]))||"");
const ico=(k,s=18)=>(ICONS[k]||"").replace('<svg',`<svg width="${s}" height="${s}"`);
function sortPeople(list){return list.slice().sort((a,b)=>(RANK_ORDER.indexOf(a.rank)-RANK_ORDER.indexOf(b.rank))||((+a.order||999)-(+b.order||999))||String(LX(a,"en","ar")).localeCompare(String(LX(b,"en","ar"))))}
function avatar(p,size){const nm=LX(p,"en","ar");return p.photo?`<img class="pav" src="${esc(p.photo)}" alt="" style="width:${size}px;height:${size}px">`:`<span class="pav pav-i" style="width:${size}px;height:${size}px;font-size:${Math.round(size/2.8)}px">${esc(initials(nm||"?"))}</span>`}
function personCard(p,big){
 return `<div class="card person${big?" big":""}">${avatar(p,big?120:84)}
  <div class="pname">${esc(LX(p,"en","ar"))}</div>
  <span class="pill ${p.cat==="leader"?"hq":"info"}">${t("rank_"+p.rank)}</span>
  ${LX(p,"ten","tar")?`<div class="muted ptitle">${esc(LX(p,"ten","tar"))}</div>`:""}
  ${LX(p,"cen","car")?`<div class="pcountry">${ico("globe",14)} ${esc(LX(p,"cen","car"))}</div>`:""}
  ${p.certno?`<a href="#verify" class="pcert" data-act="gover" data-no="${esc(p.certno)}"><span class="mono">${esc(p.certno)}</span> · ${t("verify_it")}</a>`:""}</div>`}
function fieldsBlock(){return `<div class="fields">${FIELD_ICONS.map((ic,i)=>`<div class="field"><span class="ico">${ico(ic,22)}</span><b>${t("f"+(i+1))}</b></div>`).join("")}</div>`}
function goalsBlock(){return `<ul class="goals">${[1,2,3,4,5,6,7,8].map(i=>`<li><span class="ck">${ico("check",14)}</span><span>${t("g"+i)}</span></li>`).join("")}</ul>`}
function systemBlock(){return `<div class="sys"><div><div class="eyebrow">${t("sys_eyebrow")}</div><h2 style="margin-top:6px">${t("sys_title")}</h2><p style="margin-top:12px">${t("sys_lead")}</p>
 <p class="muted" style="margin-top:16px">${t("sys_incl")}</p><div class="roles">${[1,2,3,4,5].map(i=>`<span>${t("r"+i)}</span>`).join("")}</div>
 <a class="btn btn-royal" href="#directory" style="margin-top:22px">${t("cta_directory")}</a></div>
 <blockquote class="quote"><span class="qm">“</span>${t("sys_quote")}</blockquote></div>`}
function qualsBlock(){return `<div class="quals"><div class="sec-head" style="margin-bottom:18px"><div><div class="eyebrow">${t("quals_eyebrow")}</div><h2>${t("quals_title")}</h2></div><p class="muted">${t("quals_lead")}</p></div>
 <div class="qgrid">${[1,2,3,4,5].map(i=>`<div class="q"><span class="ck">${ico("check",14)}</span>${t("q"+i)}</div>`).join("")}</div>
 <p class="note" style="margin-top:16px">${t("quals_note")}</p></div>`}
function leadersBlock(){const top=sortPeople((S.data.people||[]).filter(p=>p.cat==="leader")).slice(0,4);if(!top.length)return"";
 return `<section class="blk"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">${t("leaders_eyebrow")}</div><h2>${t("leaders_title")}</h2></div><p class="muted">${t("leaders_lead")}</p></div>
 <div class="people lead">${top.map(p=>personCard(p,true)).join("")}</div>
 <div style="margin-top:22px"><a class="btn btn-ghost" href="#directory" data-act="dircat" data-c="leader">${t("cat_leader")}</a></div></div></section>`}
/* posts */
const pubPosts=()=>(S.data.posts||[]).filter(p=>p.published!=="no").slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
function ytId(u){const m=String(u||"").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/);return m?m[1]:""}
function vimeoId(u){const m=String(u||"").match(/vimeo\.com\/(?:video\/)?(\d+)/);return m?m[1]:""}
function postThumb(p){if(p.cover)return p.cover;const y=ytId(p.video);return y?`https://img.youtube.com/vi/${y}/hqdefault.jpg`:""}
function videoEmbed(u){const y=ytId(u),v=vimeoId(u);
 if(y)return `<div class="vembed"><iframe src="https://www.youtube-nocookie.com/embed/${y}" title="video" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
 if(v)return `<div class="vembed"><iframe src="https://player.vimeo.com/video/${v}" title="video" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
 if(/\.(mp4|webm)(\?|$)/i.test(u||""))return `<div class="vembed"><video src="${esc(u)}" controls preload="metadata"></video></div>`;
 return u?`<p><a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a></p>`:""}
function postCard(p){const th=postThumb(p),ty=p.type||"article";
 return `<a class="card post-card" href="#post-${esc(p.id)}"><div class="pc-img">${th?`<img src="${esc(th)}" alt="" loading="lazy">`:`<span class="pc-ph">${ico(ty==="video"?"play":"news",34)}</span>`}${ty==="video"?`<span class="pc-play">${ico("play",22)}</span>`:""}</div>
 <div class="pc-body"><div class="pc-meta"><span class="pill ${ty==="news"?"warn":ty==="video"?"bad":"info"}">${t("type_"+ty)}</span><span class="muted">${fmtDate(p.date)}</span></div>
 <h3>${esc(LX(p,"en","ar"))}</h3>${LX(p,"sen","sar")?`<p class="muted">${esc(LX(p,"sen","sar"))}</p>`:""}<span class="pc-more">${ty==="video"?t("watch"):t("read_more")} ←</span></div></a>`}
function bodyHtml(txt){return String(txt||"").split(/\n\s*\n/).map(par=>par.trim()).filter(Boolean).map(par=>`<p>${esc(par).replace(/\n/g,"<br>").replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}</p>`).join("")}

/* ---------- pages ---------- */
V.home=()=>{const posts=pubPosts().slice(0,3);return `
<section class="hero"><canvas id="globe"></canvas><div class="wrap">
 <div><div class="eyebrow" style="color:#5CC8F5">${t("hero_eyebrow")}</div>
  <h1 style="margin-top:12px">${t("hero_title")}</h1>
  <p class="lead">${t("hero_lead")}</p>
  <div class="ctas"><a class="btn btn-gold" href="#programs">${t("cta_programs")}</a><a class="btn btn-ghost-light" href="#directory">${t("cta_directory")}</a><a class="btn btn-ghost-light" href="#verify">${t("cta_verify")}</a></div>
  <div class="accr">${accrLogos()}</div></div>
 <a class="seal" href="#about" aria-label="${t("nav_about")}"><img src="${logo()}" alt="IFBE"></a>
</div></section>
<div class="stats"><a href="#programs"><b class="num">${PROGRAMS.length}</b><span>${t("stat1")}</span></a><a href="#programs"><b>3</b><span>${t("stat2")}</span></a><a href="#about"><b>3</b><span>${t("stat3")}</span></a><a href="#services"><b class="num">${FIELD_ICONS.length}</b><span>${t("stat4")}</span></a></div>
<section class="blk"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">${t("fields_eyebrow")}</div><h2>${t("fields_title")}</h2></div><p class="muted">${t("fields_lead")}</p></div>
 ${fieldsBlock()}
</div></section>
<section class="blk" style="background:var(--surface-2)"><div class="wrap">${systemBlock()}</div></section>
${fashionBand()}
${leadersBlock()}
${boardBlock()}
${videosBlock()}
<section class="blk"${leadersBlock()?' style="background:var(--surface-2)"':""}><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">${t("path_eyebrow")}</div><h2>${t("path_title")}</h2></div><p class="muted">${t("path_lead")}</p></div>
 ${trackLadder()}
</div></section>
<section class="blk"${leadersBlock()?"":' style="background:var(--surface-2)"'}><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">${t("accr_eyebrow")}</div><h2>${t("accr_title")}</h2></div><p class="muted">${t("accr_lead")}</p></div>
 ${accrCards()}
</div></section>
${posts.length?`<section class="blk" style="background:var(--surface-2)"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">${t("nav_news")}</div><h2>${t("latest_news")}</h2></div><a class="btn btn-ghost" href="#news">${t("all_news")}</a></div><div class="grid g3">${posts.map(postCard).join("")}</div></div></section>`:""}
<section class="blk"><div class="wrap">
 <div class="sec-head"><div><div class="eyebrow">${t("svc_eyebrow")}</div><h2>${t("svc_title")}</h2></div><p class="muted">${t("svc_lead")}</p></div>
 ${svcCards(false)}
 <div style="margin-top:44px">${verifyBand()}</div>
</div></section>`};

V.about=()=>`${pageHead("about_title","about_lead")}
<section class="blk"><div class="wrap" style="display:grid;gap:48px">
 <div class="grid g2" style="align-items:center;gap:40px"><div style="display:grid;gap:14px;max-width:62ch"><p style="font-size:1.08rem">${t("about_p1")}</p><p class="muted">${t("about_p2")}</p></div>
  <div style="justify-self:center;width:min(260px,70%)"><img src="${logo()}" alt="" style="width:100%"></div></div>
 <div class="vm"><div><div class="eyebrow">01</div><h3>${t("vision")}</h3><p>${t("vision_t")}</p></div><div><div class="eyebrow">02</div><h3>${t("mission")}</h3><p>${t("mission_t")}</p></div></div>
 <div><div class="sec-head"><div><div class="eyebrow">${t("goals_eyebrow")}</div><h2>${t("goals_title")}</h2></div></div>${goalsBlock()}</div>
 <div><div class="sec-head"><div><div class="eyebrow">${t("fields_eyebrow")}</div><h2>${t("fields_title")}</h2></div><p class="muted">${t("fields_lead")}</p></div>${fieldsBlock()}</div>
 <div class="card" style="padding:28px">${systemBlock()}</div>
 <div><div class="sec-head"><div><div class="eyebrow">${t("accr_eyebrow")}</div><h2>${t("accr_title")}</h2></div></div>${accrCards()}</div>
</div></section>
${leadersBlock()}
${boardBlock()}`;

V.programs=()=>`${pageHead("prog_title","prog_lead")}
<section class="blk"><div class="wrap" style="display:grid;gap:44px">
 ${qualsBlock()}
 ${trackLadder()}
 <div class="grid g2">${PROGRAMS.map(p=>`<div class="card lift" id="prog-${esc(p.id)}" style="display:grid;gap:12px;scroll-margin-top:110px">
  <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><span class="pill info">${t(["","track_trainer","track_consult","track_acad"][p.track])} · ${t("lvl")} ${p.lvl}</span>${p.price?` <span class="pill ok num">${money(p.price)}</span>`:""}<h3 style="font-size:1.25rem;margin-top:8px">${L(p)}</h3></div><span class="mono muted">${p.id}</span></div>
  <p class="muted">${S.lang==="ar"?p.dar:p.den}</p>
  <div class="office"><div class="meta"><span>${t("who_for")}</span><span>${S.lang==="ar"?p.war:p.wen}</span><span>${t("outcome")}</span><span>${S.lang==="ar"?p.oar:p.oen}</span><span>${t("accreditation")}</span><span>IEQM · CPD · ISO 21001:2018</span></div></div>
  <div><button class="btn btn-gold btn-sm" data-act="apply" data-p="${p.id}">${t("apply")}</button></div></div>`).join("")}</div>
</div></section>`;

V.directory=()=>{
 const c=PCATS.includes(S.dcat)?S.dcat:"leader",rk=S.drank||"all",q=(S.dq||"").toLowerCase();
 const all=(S.data.people||[]).filter(p=>p.cat===c);
 const list=sortPeople(all.filter(p=>(rk==="all"||p.rank===rk)&&(!q||[p.en,p.ar,p.cen,p.car,p.ten,p.tar,p.certno].join(" ").toLowerCase().includes(q))));
 const ranks=RANKS[c];
 return `${pageHead("dir_title","dir_lead")}
<section class="blk"><div class="wrap">
 <div class="tabs">${PCATS.map(k=>`<button type="button" class="${k===c?"on":""}" data-act="dircat" data-c="${k}">${t("cat_"+k)} <span class="num" style="opacity:.7">${(S.data.people||[]).filter(p=>p.cat===k).length}</span></button>`).join("")}</div>
 ${c==="leader"?`<p class="muted" style="max-width:70ch;margin-bottom:20px">${t("leaders_lead")}</p>`:c==="board"?`<p class="muted" style="max-width:70ch;margin-bottom:20px">${t("board_lead")}</p>`:""}
 <div class="dir-tools"><input class="search" id="dq" placeholder="${t("dir_search")}" value="${esc(S.dq||"")}">
  ${ranks.length>1?`<div class="chips">${["all",...ranks].map(r=>`<button type="button" class="${r===rk?"on":""}" data-act="drank" data-r="${r}">${r==="all"?t("all_ranks"):t("rank_"+r)}</button>`).join("")}</div>`:""}</div>
 ${list.length?`<div class="people">${list.map(p=>personCard(p,c==="leader"&&(p.rank==="global_president"||p.rank==="global_vp"))).join("")}</div>`:`<div class="empty">${ico("users",34)}<p>${t("dir_empty")}</p></div>`}
</div></section>`};

V.news=()=>{const f=S.nf||"all",list=pubPosts().filter(p=>f==="all"||(p.type||"article")===f);
 return `${pageHead("news_title","news_lead")}
<section class="blk"><div class="wrap">
 <div class="tabs">${["all","news","article","video"].map(k=>`<button type="button" class="${k===f?"on":""}" data-act="nf" data-f="${k}">${k==="all"?t("all"):t("type_"+k)}</button>`).join("")}</div>
 ${list.length?`<div class="grid g3">${list.map(postCard).join("")}</div>`:`<div class="empty">${ico("news",34)}<p>${t("news_empty")}</p></div>`}
</div></section>`};

V.post=()=>{const id=location.hash.slice(6);const p=(S.data.posts||[]).find(x=>String(x.id)===id&&(x.published!=="no"||S.user?.role==="admin"));
 if(!p)return `${pageHead("news_title")}<section class="blk"><div class="wrap"><div class="empty"><p>${t("not_found")}</p><a class="btn btn-ghost" href="#news">${t("back_news")}</a></div></div></section>`;
 const ty=p.type||"article",more=pubPosts().filter(x=>x.id!==p.id).slice(0,3);
 return `<div class="page-head"><div class="wrap"><div class="crumbs"><a href="#home">${t("nav_home")}</a> / <a href="#news">${t("nav_news")}</a></div>
 <div class="pc-meta" style="margin-top:10px"><span class="pill ${ty==="news"?"warn":ty==="video"?"bad":"info"}">${t("type_"+ty)}</span><span style="color:#C3CEE8">${fmtDate(p.date)}</span>${p.published==="no"?`<span class="pill warn">${t("draft")}</span>`:""}</div>
 <h1>${esc(LX(p,"en","ar"))}</h1>${LX(p,"sen","sar")?`<p>${esc(LX(p,"sen","sar"))}</p>`:""}</div></div>
<section class="blk"><div class="wrap"><article class="article">
 ${p.video?videoEmbed(p.video):p.cover?`<img class="art-cover" src="${esc(p.cover)}" alt="">`:""}
 ${p.video&&p.cover?`<img class="art-cover" src="${esc(p.cover)}" alt="">`:""}
 <div class="art-body">${bodyHtml(LX(p,"ben","bar"))}</div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:28px"><a class="btn btn-ghost" href="#news">${t("back_news")}</a><button class="btn btn-ghost" type="button" data-act="copylink">${t("copy_link")}</button></div>
 </article>
 ${more.length?`<div style="margin-top:56px"><h2 style="font-size:1.4rem;margin-bottom:18px">${t("latest_news")}</h2><div class="grid g3">${more.map(postCard).join("")}</div></div>`:""}
</div></section>`};

/* ---------- fashion ---------- */
const GCATS=["fashion_design","fashion_show","makeup","hair","skin","event"];
const galleryItems=()=>(S.data.gallery||[]).slice().sort((a,b)=>((+a.order||999)-(+b.order||999)));
function galleryGrid(list){return `<div class="gallery">${list.map((g,i)=>`<button type="button" class="gitem" data-act="lightbox" data-id="${esc(g.id)}"><img src="${esc(g.img)}" alt="${esc(LX(g,"en","ar"))}" loading="lazy"><span class="gcap"><b>${esc(LX(g,"en","ar"))}</b><small>${t("gcat_"+g.cat)}</small></span></button>`).join("")}</div>`}
function fashionArt(){return `<div class="fart" aria-hidden="true"><svg viewBox="0 0 400 440"><defs><linearGradient id="fg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CC8F5"/><stop offset="1" stop-color="#29A9E8"/></linearGradient></defs>
 <path d="M200 40c10 0 18 8 18 18s-8 18-18 18" fill="none" stroke="url(#fg1)" stroke-width="5" stroke-linecap="round"/>
 <path d="M200 76v22L70 190h260L200 98" fill="none" stroke="url(#fg1)" stroke-width="5" stroke-linejoin="round"/>
 <path d="M150 205h100l40 215H110z" fill="rgba(92,200,245,.12)" stroke="url(#fg1)" stroke-width="3"/>
 <path d="M150 205c15 30 85 30 100 0M130 300h140M120 360h160" fill="none" stroke="rgba(92,200,245,.55)" stroke-width="2"/>
 <circle cx="200" cy="250" r="5" fill="#5CC8F5"/><circle cx="200" cy="275" r="5" fill="#5CC8F5"/></svg></div>`}
function fashionBand(){const feat=galleryItems().filter(g=>g.featured!=="no").slice(0,5);
 return `<section class="fashion-band"><div class="wrap fb-grid">
 <div class="fb-text"><div class="eyebrow" style="color:#5CC8F5">${t("fash_eyebrow")}</div><h2>${t("fash_title")}</h2><p>${t("fash_lead")}</p>
  <div class="fb-pillars">${[1,2,3].map(i=>`<div><b>${t("fash_p"+i)}</b><span>${t("fash_p"+i+"d")}</span></div>`).join("")}</div>
  <a class="btn btn-gold" href="#fashion" style="margin-top:24px">${t("fash_cta")}</a></div>
 ${feat.length?`<div class="fb-mosaic n${feat.length}">${feat.map(g=>`<button type="button" class="gitem" data-act="lightbox" data-id="${esc(g.id)}"><img src="${esc(g.img)}" alt="${esc(LX(g,"en","ar"))}" loading="lazy"></button>`).join("")}</div>`:fashionArt()}
 </div></section>`}
V.fashion=()=>{const f=S.gf||"all",list=galleryItems().filter(g=>f==="all"||g.cat===f),cats=GCATS.filter(c=>galleryItems().some(g=>g.cat===c));
 return `<section class="fashion-band fashion-hero"><div class="wrap fb-grid">
 <div class="fb-text"><div class="crumbs"><a href="#home">${t("nav_home")}</a> / ${t("nav_fashion")}</div><div class="eyebrow" style="color:#5CC8F5;margin-top:10px">${t("fash_eyebrow")}</div><h1>${t("fash_title")}</h1><p>${t("fash_lead")}</p></div>
 ${fashionArt()}</div></section>
<section class="blk"><div class="wrap" style="display:grid;gap:34px">
 <div class="grid g3">${[1,2,3].map(i=>`<div class="card fp"><span class="ico">${ico(["hanger","star","sparkle"][i-1],22)}</span><h3>${t("fash_p"+i)}</h3><p class="muted">${t("fash_p"+i+"d")}</p></div>`).join("")}</div>
 <div><div class="sec-head"><div><div class="eyebrow">${t("gallery_eyebrow")}</div><h2>${t("gallery_title")}</h2></div></div>
 ${cats.length>1?`<div class="tabs">${["all",...cats].map(k=>`<button type="button" class="${k===f?"on":""}" data-act="gf" data-f="${k}">${k==="all"?t("all"):t("gcat_"+k)}</button>`).join("")}</div>`:""}
 ${list.length?galleryGrid(list):`<div class="empty">${ico("hanger",34)}<p>${t("gallery_empty")}</p></div>`}</div>
 <div class="cta-band"><div><h2>${t("fash_cta2")}</h2><p>${t("fash_cta2d")}</p></div><a class="btn btn-gold" href="#programs">${t("cta_programs")}</a></div>
</div></section>`};
function lightbox(id){const g=(S.data.gallery||[]).find(x=>String(x.id)===String(id));if(!g)return;
 modal(`<figure class="lb"><img src="${esc(g.img)}" alt=""><figcaption><b>${esc(LX(g,"en","ar"))}</b>${LX(g,"ten","tar")?`<span class="muted">${esc(LX(g,"ten","tar"))}</span>`:""}<span class="pill info">${t("gcat_"+g.cat)}</span></figcaption></figure>`)}

/* ---------- members, certificate kinds, trainees, videos (2026-11 update) ---------- */
Object.assign(I18N.en,{
 nav_directory:"Members",cta_directory:"Members",dir_title:"Members",dir_lead:"Presidents and former presidents, trainers, consultants, professional diploma and doctorate holders, and all members of the Federation.",
 nav_news:"News",nav_videos:"Videos",
 cat_leader:"Presidents",cat_former:"Former presidents",cat_trainer:"Trainers",cat_consultant:"Consultants",cat_graduate:"Diploma & doctorate",cat_member:"Members",
 rank_former_president:"Former President",
 student:"Member",a_students:"Members",a_people:"Members",total_students:"Members with portal access",add_student:"Add member",student_portal:"Member portal",
 students_hint_real:"A member signs in by opening Sign in → Create account with the email saved on their record.",
 d_certs:"My certificates & accreditations",
 a_certs:"Certificates & accreditations",issue_cert:"Issue certificate / accreditation",certs_earned:"Certificates",
 kind:"Type",kind_certificate:"Certificate",kind_accreditation:"Accreditation",kind_membership:"Membership certificate",kind_presidency:"Presidency certificate",
 cert_title_ar:"Title on the certificate (Arabic)",cert_title_en:"Title on the certificate (English)",cert_title_hint:"For example: President of the Federation in Jordan. Leave empty to use the program name.",
 member:"Member",account:"Portal account",acc_email:"Login email (optional)",acc_prog:"Current program",acc_status:"Account status",acc_progress:"Progress %",has_account:"Has portal",
 bio_ar:"Bio (Arabic)",bio_en:"Bio (English)",about_member:"About",view_profile:"View profile",back_members:"Back to members",member_certs:"Certificates & accreditations",no_certs:"No certificates published yet.",
 a_trainees:"Trainers' students",trainees:"Students",trainees_of:"Students of this trainer",trainer:"Trainer",trainee_name:"Student name",course:"Course / program",n_trainees:"students",all_trainers:"All trainers",no_trainees:"No students recorded yet.",
 a_videos:"Videos",videos_title:"Videos",videos_lead:"Lectures, workshops and events by the Federation's presidents, trainers and experts, and videos introducing the Federation.",
 vcat_intro:"About the Federation",vcat_lecture:"Lectures",vcat_workshop:"Workshops",vcat_event:"Events",vcat_interview:"Interviews",
 presenter:"Presenter",video_link:"Video link (YouTube, Vimeo or .mp4)",videos_empty:"No videos have been published yet.",intro_title:"Get to know the Federation",latest_videos:"Latest videos",all_videos:"All videos",member_videos:"Videos",none:"—",
 cd_certificate:"Professional Certificate",cd_accreditation:"Certificate of Accreditation",cd_membership:"Certificate of Membership",cd_presidency:"Certificate of Presidency",
 g_members:"Members & videos",
 cat_board:"Global Board of Directors",board_title:"Members of the Global Board of Directors",board_lead:"The Global Board of Directors sets the Federation's direction, approves its standards and oversees its work across countries.",
 rank_board_chair:"Chair of the Global Board",rank_board_member:"Member of the Global Board",
 board_empty:"The members of the Global Board of Directors will be announced soon.",kind_board:"Board membership certificate",cd_board:"شهادة عضوية مجلس الإدارة العالمي",
});
Object.assign(I18N.ar,{
 nav_directory:"الأعضاء",cta_directory:"الأعضاء",dir_title:"الأعضاء",dir_lead:"الرؤساء والرؤساء السابقون، والمدربون والمستشارون، وحملة الدبلوم والدكتوراه المهنية، وجميع أعضاء الاتحاد.",
 nav_news:"الأخبار",nav_videos:"الفيديوهات",
 cat_leader:"الرؤساء",cat_former:"الرؤساء السابقون",cat_trainer:"المدربون",cat_consultant:"المستشارون",cat_graduate:"الدبلوم والدكتوراه",cat_member:"الأعضاء",
 rank_former_president:"رئيس سابق",
 student:"عضو",a_students:"الأعضاء",a_people:"الأعضاء",total_students:"أعضاء لديهم حساب دخول",add_student:"إضافة عضو",student_portal:"بوابة الأعضاء",
 students_hint_real:"يدخل العضو عبر تسجيل الدخول ← إنشاء حساب باستخدام البريد المحفوظ في سجله.",
 d_certs:"شهاداتي واعتماداتي",
 a_certs:"الشهادات والاعتمادات",issue_cert:"إصدار شهادة / اعتماد",certs_earned:"الشهادات",
 kind:"النوع",kind_certificate:"شهادة",kind_accreditation:"اعتماد",kind_membership:"شهادة عضوية",kind_presidency:"شهادة رئاسة",
 cert_title_ar:"المسمّى على الشهادة (عربي)",cert_title_en:"المسمّى على الشهادة (إنجليزي)",cert_title_hint:"مثال: رئيس الاتحاد في الأردن. اتركه فارغاً لاستخدام اسم البرنامج.",
 member:"العضو",account:"حساب الدخول",acc_email:"بريد الدخول (اختياري)",acc_prog:"البرنامج الحالي",acc_status:"حالة الحساب",acc_progress:"نسبة التقدّم %",has_account:"له حساب",
 bio_ar:"نبذة (عربي)",bio_en:"نبذة (إنجليزي)",about_member:"نبذة",view_profile:"عرض الملف",back_members:"العودة إلى الأعضاء",member_certs:"الشهادات والاعتمادات",no_certs:"لا توجد شهادات منشورة بعد.",
 a_trainees:"طلاب المدربين",trainees:"الطلاب",trainees_of:"طلاب المدرب",trainer:"المدرب",trainee_name:"اسم الطالب",course:"الدورة / البرنامج",n_trainees:"طالب",all_trainers:"كل المدربين",no_trainees:"لا يوجد طلاب مسجّلون بعد.",
 a_videos:"الفيديوهات",videos_title:"الفيديوهات",videos_lead:"محاضرات وورش وفعاليات يقدّمها رؤساء الاتحاد ومدربوه وخبراؤه، وفيديوهات تعريفية بالاتحاد.",
 vcat_intro:"تعريف بالاتحاد",vcat_lecture:"محاضرات",vcat_workshop:"ورش عمل",vcat_event:"فعاليات",vcat_interview:"لقاءات",
 presenter:"المحاضر / المقدّم",video_link:"رابط الفيديو (YouTube أو Vimeo أو mp4)",videos_empty:"لم يُنشر أي فيديو بعد.",intro_title:"تعرّف على الاتحاد",latest_videos:"أحدث الفيديوهات",all_videos:"كل الفيديوهات",member_videos:"فيديوهات",none:"—",
 cd_certificate:"شهادة مهنية",cd_accreditation:"شهادة اعتماد",cd_membership:"شهادة عضوية",cd_presidency:"شهادة رئاسة",
 g_members:"الأعضاء والفيديوهات",
 cat_board:"مجلس الإدارة العالمي",board_title:"أعضاء مجلس الإدارة العالمي للاتحاد",board_lead:"يتولى مجلس الإدارة العالمي رسم توجهات الاتحاد واعتماد معاييره والإشراف على أعماله في مختلف الدول.",
 rank_board_chair:"رئيس مجلس الإدارة العالمي",rank_board_member:"عضو مجلس الإدارة العالمي",
 board_empty:"سيتم الإعلان عن أعضاء مجلس الإدارة العالمي قريباً.",kind_board:"شهادة عضوية مجلس الإدارة",cd_board:"شهادة عضوية مجلس الإدارة العالمي",
});
PCATS.splice(0,PCATS.length,"leader","board","former","trainer","consultant","graduate","member");
RANKS.former=["former_president"];RANKS.board=["board_chair","board_member"];
RANK_ORDER.splice(0,RANK_ORDER.length,...["leader","board","former","trainer","consultant","graduate","member"].flatMap(c=>RANKS[c]));
const CKINDS=["certificate","accreditation","membership","presidency","board"];
const VCATS=["intro","lecture","workshop","event","interview"];
const kindForCat=c=>({board:"board",leader:"presidency",former:"presidency",member:"membership",trainer:"accreditation",consultant:"accreditation"})[c]||"certificate";
const person=id=>(S.data.people||[]).find(p=>String(p.id)===String(id));
const pname=p=>p?LX(p,"en","ar"):"";
function certLabel(c){if(LX(c,"cten","ctar"))return LX(c,"cten","ctar");if(c.prog){const p=S.data.programs.find(x=>x.id===c.prog);if(p)return L(p)}if(c.kind==="board")return t("rank_board_member");return t("kind_"+(c.kind||"certificate"))}
function photoBox(p,cls){const nm=pname(p);return p&&p.photo?`<img class="${cls}" src="${esc(p.photo)}" alt="${esc(nm)}" loading="lazy">`:`<span class="${cls} ph-i"><span>${esc(initials(nm||"?"))}</span></span>`}
const trainees=()=>S.data.trainees||[];
const traineesOf=id=>trainees().filter(x=>String(x.trainer)===String(id)).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
const videosAll=()=>(S.data.videos||[]).slice().sort((a,b)=>((+a.order||999)-(+b.order||999))||String(b.date||"").localeCompare(String(a.date||"")));
function vThumb(v){const y=ytId(v.url);return v.thumb||(y?`https://img.youtube.com/vi/${y}/hqdefault.jpg`:"")}

/* portrait member card (whole card opens the profile) */
personCard=function(p,big){const tr=traineesOf(p.id).length;
 return `<a class="card mcard${big?" big":""}" href="#m-${esc(p.id)}">${photoBox(p,"mphoto")}
 <span class="mbody"><span class="pill ${p.cat==="leader"||p.cat==="board"?"hq":p.cat==="former"?"warn":"info"}">${t("rank_"+p.rank)}</span>
 <b class="mname">${esc(pname(p))}</b>
 ${LX(p,"ten","tar")?`<span class="muted mtitle">${esc(LX(p,"ten","tar"))}</span>`:""}
 <span class="mmeta">${LX(p,"cen","car")?`<span>${ico("globe",14)} ${esc(LX(p,"cen","car"))}</span>`:""}${tr?`<span>${ico("users",14)} ${tr} ${t("n_trainees")}</span>`:""}</span></span></a>`};


function videoCard(v){const th=vThumb(v),pr=person(v.member);
 return `<button type="button" class="card vcard" data-act="playv" data-id="${esc(v.id)}"><span class="pc-img">${th?`<img src="${esc(th)}" alt="" loading="lazy">`:`<span class="pc-ph">${ico("play",34)}</span>`}<span class="pc-play">${ico("play",22)}</span></span>
 <span class="pc-body"><span class="pc-meta"><span class="pill info">${t("vcat_"+(v.cat||"lecture"))}</span>${v.date?`<span class="muted">${fmtDate(v.date)}</span>`:""}</span>
 <b class="vtitle">${esc(LX(v,"en","ar"))}</b>${pr?`<span class="vpres">${photoBox(pr,"vav")}<span>${esc(pname(pr))}</span></span>`:""}</span></button>`}
function playVideo(id){const v=(S.data.videos||[]).find(x=>String(x.id)===String(id));if(!v)return;const pr=person(v.member);
 modal(`<div class="vplay">${videoEmbed(v.url)}<div class="pc-meta"><span class="pill info">${t("vcat_"+(v.cat||"lecture"))}</span>${v.date?`<span class="muted">${fmtDate(v.date)}</span>`:""}</div><h2 style="font-size:1.3rem;margin-top:8px">${esc(LX(v,"en","ar"))}</h2>${LX(v,"den","dar")?`<div class="art-body" style="font-size:1rem;margin-top:8px">${bodyHtml(LX(v,"den","dar"))}</div>`:""}${pr?`<a class="vpres" href="#m-${esc(pr.id)}" style="margin-top:14px">${photoBox(pr,"vav")}<span><b>${esc(pname(pr))}</b><small class="muted"> · ${t("rank_"+pr.rank)}</small></span></a>`:""}</div>`)}

V.videos=()=>{const f=S.vf||"all",all=videosAll(),list=all.filter(v=>f==="all"||v.cat===f),cats=VCATS.filter(c=>all.some(v=>v.cat===c)),intro=all.find(v=>v.cat==="intro"&&v.featured!=="no");
 return `${pageHead("videos_title","videos_lead")}
<section class="blk"><div class="wrap" style="display:grid;gap:30px">
 ${intro&&f==="all"?`<div class="vintro"><div>${videoEmbed(intro.url)}</div><div><div class="eyebrow">${t("vcat_intro")}</div><h2 style="margin-top:6px">${esc(LX(intro,"en","ar"))}</h2>${LX(intro,"den","dar")?`<div class="muted" style="margin-top:10px">${bodyHtml(LX(intro,"den","dar"))}</div>`:""}</div></div>`:""}
 ${cats.length>1?`<div class="tabs" style="margin:0">${["all",...cats].map(k=>`<button type="button" class="${k===f?"on":""}" data-act="vf" data-f="${k}">${k==="all"?t("all"):t("vcat_"+k)}</button>`).join("")}</div>`:""}
 ${list.length?`<div class="grid g3">${list.filter(v=>!(intro&&f==="all"&&v===intro)).map(videoCard).join("")}</div>`:`<div class="empty">${ico("play",34)}<p>${t("videos_empty")}</p></div>`}
</div></section>`};

function videosBlock(){const all=videosAll();if(!all.length)return"";const intro=all.find(v=>v.cat==="intro"&&v.featured!=="no"),rest=all.filter(v=>v!==intro&&v.featured!=="no").slice(0,3);
 return `<section class="blk" style="background:var(--surface-2)"><div class="wrap" style="display:grid;gap:26px">
 <div class="sec-head" style="margin:0"><div><div class="eyebrow">${t("nav_videos")}</div><h2>${intro?t("intro_title"):t("latest_videos")}</h2></div><a class="btn btn-ghost" href="#videos">${t("all_videos")}</a></div>
 ${intro?`<div class="vintro"><div>${videoEmbed(intro.url)}</div><div><h3 style="font-size:1.3rem">${esc(LX(intro,"en","ar"))}</h3>${LX(intro,"den","dar")?`<div class="muted" style="margin-top:10px">${bodyHtml(LX(intro,"den","dar"))}</div>`:""}</div></div>`:""}
 ${rest.length?`<div class="grid g3">${rest.map(videoCard).join("")}</div>`:""}</div></section>`}

/* member profile page */
V.member=()=>{const id=decodeURIComponent(location.hash.slice(3)),p=person(id);
 if(!p)return `${pageHead("dir_title")}<section class="blk"><div class="wrap"><div class="empty"><p>${t("not_found")}</p><a class="btn btn-ghost" href="#directory">${t("back_members")}</a></div></div></section>`;
 const trs=traineesOf(p.id),vids=videosAll().filter(v=>String(v.member)===String(p.id)),bio=LX(p,"bioen","bioar");
 if(REAL&&S.mcertFor!==p.id){S.mcertFor=p.id;S.mcerts=null;sb.rpc("member_certificates",{p_sid:p.id}).then(({data})=>{if(S.mcertFor===p.id){S.mcerts=data||[];const box=document.getElementById("mcerts");if(box)box.innerHTML=mcertsHtml(S.mcerts)}})}
 const certs=REAL?S.mcerts:(S.data.certs||[]).filter(c=>c.sid===p.id);
 return `<div class="page-head"><div class="wrap"><div class="crumbs"><a href="#home">${t("nav_home")}</a> / <a href="#directory" data-act="dircat" data-c="${esc(p.cat)}">${t("nav_directory")}</a> / ${esc(t("cat_"+p.cat))}</div></div></div>
<section class="blk mprofile"><div class="wrap mp-grid">
 <div class="mp-photo">${photoBox(p,"mp-img")}</div>
 <div class="mp-info"><span class="pill ${p.cat==="leader"||p.cat==="board"?"hq":p.cat==="former"?"warn":"info"}">${t("rank_"+p.rank)}</span>
  <h1>${esc(pname(p))}</h1>
  ${LX(p,"ten","tar")?`<p class="mp-title">${esc(LX(p,"ten","tar"))}</p>`:""}
  <div class="mmeta" style="font-size:.95rem">${LX(p,"cen","car")?`<span>${ico("globe",16)} ${esc(LX(p,"cen","car"))}</span>`:""}${trs.length?`<span>${ico("users",16)} ${trs.length} ${t("n_trainees")}</span>`:""}${vids.length?`<span>${ico("play",14)} ${vids.length} ${t("member_videos")}</span>`:""}</div>
  ${bio?`<div class="mp-bio"><h3>${t("about_member")}</h3>${bodyHtml(bio)}</div>`:""}
  <div class="mp-sec"><h3>${t("member_certs")}</h3><div id="mcerts">${certs?mcertsHtml(certs):`<p class="muted">${t("loading")}</p>`}</div></div>
 </div></div></section>
 ${trs.length?`<section class="blk" style="background:var(--surface-2)"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">${t("trainees")}</div><h2>${t("trainees_of")}: ${esc(pname(p))}</h2></div><span class="pill info num">${trs.length} ${t("n_trainees")}</span></div>
  <div class="panel"><div class="tbl-wrap"><table><thead><tr><th>#</th><th>${t("trainee_name")}</th><th>${t("course")}</th><th>${t("country")}</th><th>${t("date")}</th><th>${t("cert_no")}</th></tr></thead><tbody>${trs.map((x,i)=>`<tr><td class="num muted">${i+1}</td><td><b>${esc(LX(x,"en","ar"))}</b>${respLine(x.trainer,{nolink:1})}</td><td>${esc(LX(x,"course_en","course_ar"))}</td><td>${esc(x.country||"—")}</td><td>${x.date?fmtDate(x.date):"—"}</td><td>${x.certno?`<a href="#verify" class="mono" data-act="gover" data-no="${esc(x.certno)}">${esc(x.certno)}</a>`:"—"}</td></tr>`).join("")}</tbody></table></div></div></div></section>`:""}
 ${vids.length?`<section class="blk"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">${t("nav_videos")}</div><h2>${t("member_videos")}: ${esc(pname(p))}</h2></div></div><div class="grid g3">${vids.map(videoCard).join("")}</div></div></section>`:""}
 <section class="blk" style="padding-top:0"><div class="wrap"><a class="btn btn-ghost" href="#directory" data-act="dircat" data-c="${esc(p.cat)}">${t("back_members")}</a></div></section>`};
function mcertsHtml(list){if(!list||!list.length)return `<p class="muted">${t("no_certs")}</p>`;
 return `<div class="mcerts">${list.map(c=>{const st=certStatus(c);return `<div class="mcert"><span class="ico">${ico(c.kind==="presidency"?"star":c.kind==="membership"?"users":"cert",20)}</span><div><b>${esc(certLabel(c))}</b><div class="muted" style="font-size:.85rem">${t("kind_"+(c.kind||"certificate"))}${c.issued?" · "+fmtDate(c.issued):""}</div></div><span class="pill ${st==="valid"?"ok":st==="revoked"?"bad":"warn"}">${t(st)}</span><a class="btn btn-ghost btn-sm mono" href="#verify" data-act="gover" data-no="${esc(c.no)}">${esc(c.no)}</a></div>`}).join("")}</div>`}

/* members directory page (replaces the earlier one) */
V.directory=()=>{
 const c=PCATS.includes(S.dcat)?S.dcat:"leader",rk=S.drank||"all",q=(S.dq||"").toLowerCase();
 const all=(S.data.people||[]).filter(p=>p.cat===c);
 const list=sortPeople(all.filter(p=>(rk==="all"||p.rank===rk)&&(!q||[p.en,p.ar,p.cen,p.car,p.ten,p.tar,p.certno].join(" ").toLowerCase().includes(q))));
 const ranks=RANKS[c]||[];
 return `${pageHead("dir_title","dir_lead")}
<section class="blk"><div class="wrap">
 <div class="tabs">${PCATS.map(k=>`<button type="button" class="${k===c?"on":""}" data-act="dircat" data-c="${k}">${t("cat_"+k)} <span class="num" style="opacity:.7">${(S.data.people||[]).filter(p=>p.cat===k).length}</span></button>`).join("")}</div>
 ${c==="leader"?`<p class="muted" style="max-width:70ch;margin-bottom:20px">${t("leaders_lead")}</p>`:""}
 <div class="dir-tools"><input class="search" id="dq" placeholder="${t("dir_search")}" value="${esc(S.dq||"")}">
  ${ranks.length>1?`<div class="chips">${["all",...ranks].map(r=>`<button type="button" class="${r===rk?"on":""}" data-act="drank" data-r="${r}">${r==="all"?t("all_ranks"):t("rank_"+r)}</button>`).join("")}</div>`:""}</div>
 ${list.length?`<div class="mgrid">${list.map(p=>personCard(p,c==="leader"&&(p.rank==="global_president"||p.rank==="global_vp"))).join("")}</div>`:`<div class="empty">${ico("users",34)}<p>${t("dir_empty")}</p></div>`}
</div></section>`};
function boardBlock(){const list=sortPeople((S.data.people||[]).filter(p=>p.cat==="board"));
 return `<section class="blk board-band"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">${t("cat_board")}</div><h2>${t("board_title")}</h2></div><p class="muted">${t("board_lead")}</p></div>
 ${list.length?`<div class="mgrid">${list.slice(0,8).map(p=>personCard(p,p.rank==="board_chair")).join("")}</div>`:`<div class="empty">${ico("users",34)}<p>${t("board_empty")}</p></div>`}
 ${list.length>8?`<div style="margin-top:22px"><a class="btn btn-ghost" href="#directory" data-act="dircat" data-c="board">${t("cat_board")}</a></div>`:""}</div></section>`}
leadersBlock=function(){const top=sortPeople((S.data.people||[]).filter(p=>p.cat==="leader")).slice(0,4);if(!top.length)return"";
 return `<section class="blk"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">${t("leaders_eyebrow")}</div><h2>${t("leaders_title")}</h2></div><p class="muted">${t("leaders_lead")}</p></div>
 <div class="mgrid lead">${top.map(p=>personCard(p,true)).join("")}</div>
 <div style="margin-top:22px"><a class="btn btn-ghost" href="#directory" data-act="dircat" data-c="leader">${t("cat_leader")}</a></div></div></section>`};

function certResult(no,found){
 if(!no)return"";
 const c=found!==undefined?found:S.data.certs.find(x=>x.no.toUpperCase()===no.trim().toUpperCase());
 if(!c)return `<div class="cert-result"><div class="bar bad">✕ ${t("v_none")}</div></div>`;
 const st=certStatus(c),cls={valid:"ok",revoked:"bad",expired:"warn"}[st],msg={valid:"v_valid",revoked:"v_revoked",expired:"v_expired"}[st];
 const p=prog(c.prog),o=office(c.office);
 return `<div class="cert-result"><div class="bar ${cls}">${st==="valid"?"✓":"!"} ${t(msg)}</div>
 ${c.photo?`<div class="vr-photo"><img src="${esc(c.photo)}" alt="${esc(c.name)}"></div>`:""}<dl><dt>${t("cert_no")}</dt><dd class="mono">${esc(c.no)}</dd><dt>${t("holder")}</dt><dd><b>${esc(c.name)}</b>${c.name_en&&c.name_en!==c.name?`<div class="subl" dir="ltr">${esc(c.name_en)}</div>`:""}${respLine(c.issuer)}</dd><dt>${t("kind")}</dt><dd>${t("kind_"+(c.kind||"certificate"))}</dd><dt>${c.prog&&!c.ctar?t("program"):t("specialty_t")}</dt><dd>${esc(certLabel(c))}</dd><dt>${t("issued")}</dt><dd>${c.issued?fmtDate(c.issued):"—"}</dd><dt>${t("expires")}</dt><dd>${c.expires?fmtDate(c.expires):"—"}</dd><dt>${t("office")}</dt><dd>${o?esc(L(o))+", "+esc(S.lang==="ar"?o.car:o.cen):"—"}</dd><dt>${t("accreditation")}</dt><dd><div class="accr-row">${accrLogos()}</div></dd></dl>
 ${st==="valid"?`<div style="padding:0 20px 20px"><button class="btn btn-ghost btn-sm" data-act="showcert" data-no="${esc(c.no)}">${t("view_cert")}</button></div>`:""}</div>`}
V.verify=()=>`${pageHead("verify_title","verify_lead")}
<section class="blk"><div class="wrap"><div class="verify-box">
 <form class="vform" id="vform"><input id="vno" autocomplete="off" placeholder="${t("verify_ph")}" value="${esc(S.lastVerify||"")}" aria-label="${t("cert_no")}"><button class="btn btn-gold" type="submit">${ICONS.verify.replace('<svg','<svg width="18" height="18"')} ${t("verify_btn")}</button></form>
 
 <div class="vres" id="vres">${REAL&&S.vfound!==undefined?certResult(S.lastVerify,S.vfound):""}</div>
</div></div></section>`;

function worldMap(list){
 // simplified continents as soft ellipses + office pins on an equirectangular 800x360 frame
 const pins=list.map(o=>`<g><circle cx="${o.x}" cy="${o.y}" r="${o.type==="hq"?9:6}" fill="${o.type==="hq"?"#C42B1F":"#5CC8F5"}" stroke="#06235C" stroke-width="2"/>${o.type==="hq"?`<circle cx="${o.x}" cy="${o.y}" r="16" fill="none" stroke="#C42B1F" stroke-width="1.5" opacity=".5"/>`:""}<text x="${o.x}" y="${o.y-13}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--fg)">${esc(L(o))}</text></g>`).join("");
 return `<div class="map"><div style="overflow-x:auto"><svg viewBox="0 0 800 330" style="min-width:560px" role="img" aria-label="${t("offices_title")}">
 <rect width="800" height="330" fill="var(--surface-2)"/>
 <g fill="color-mix(in srgb,var(--royal) 22%,var(--surface))" stroke="color-mix(in srgb,var(--royal) 35%,var(--surface))">
  <path d="M90 60 Q160 30 260 55 Q300 90 280 140 Q250 175 220 190 Q190 160 150 150 Q100 120 90 60z"/>
  <path d="M230 200 Q270 195 290 230 Q285 280 255 315 Q235 290 230 250z"/>
  <path d="M380 70 Q430 50 480 70 Q500 95 470 120 Q420 125 390 110 Q375 90 380 70z"/>
  <path d="M400 135 Q450 125 500 150 Q520 200 480 260 Q450 280 435 240 Q410 190 400 135z"/>
  <path d="M480 60 Q600 40 720 70 Q740 120 690 170 Q620 190 560 170 Q510 150 490 120 Q475 90 480 60z"/>
  <path d="M650 250 Q700 240 730 265 Q720 295 680 295 Q650 285 650 250z"/>
 </g>
 <g stroke="var(--line)" stroke-width=".6" fill="none">${[60,120,180,240,300].map(y=>`<path d="M0 ${y}H800"/>`).join("")}${[100,200,300,400,500,600,700].map(x=>`<path d="M${x} 0V330"/>`).join("")}</g>
 ${pins}</svg></div></div>`}
V.offices=()=>{
 const f=S.offFilter,list=S.data.offices.filter(o=>f==="all"||o.region===f);
 const tl={hq:"hq",reg:"regional",rep:"rep"};
 return `${pageHead("offices_title","offices_lead")}
<section class="blk"><div class="wrap">
 <div class="tabs">${["all","americas","mena","europe","asia"].map(r=>`<button type="button" class="${f===r?"on":""}" data-act="offf" data-r="${r}">${t(r)}</button>`).join("")}</div>
 ${worldMap(list)}
 ${list.length?"":`<div class="card" style="text-align:center;padding:34px"><p class="muted" style="margin:0">${S.lang==="ar"?"لا توجد مكاتب في هذه المنطقة بعد — تواصل معنا لافتتاح مكتب أو تمثيل في دولتك.":"No offices in this region yet — contact us to open an office or representation in your country."}</p><a class="btn btn-gold btn-sm" style="margin-top:14px" href="#contact">${t("nav_contact")}</a></div>`}
 <div class="grid g3">${list.map(o=>`<div class="card office lift"><div class="hd"><div><div class="city">${esc(L(o))}</div><div class="muted">${esc(S.lang==="ar"?o.car:o.cen)}</div></div><span class="pill ${o.type}">${t(tl[o.type])}</span></div>
 <div class="meta"><span>${t("covers")}</span><span>${esc(S.lang==="ar"?o.covar:o.coven)}</span><span>${t("services_l")}</span><span>${esc(S.lang==="ar"?o.sar:o.sen)}</span>${o.phone?`<span>${t("phone")}</span><span class="mono">${esc(o.phone)}</span>`:""}${o.email?`<span>${t("email")}</span><span class="mono">${esc(o.email)}</span>`:""}</div>
 <div><a class="btn btn-ghost btn-sm" href="#contact" data-act="contactoff" data-o="${o.id}">${ICONS.pin.replace('<svg','<svg width="15" height="15"')} ${t("contact_office")}</a></div></div>`).join("")}</div>
</div></section>`};

V.contact=()=>`${pageHead("contact_title","contact_lead")}
<section class="blk"><div class="wrap grid g2" style="gap:36px;align-items:start">
 <form class="card form lift" id="cform">
  <div class="two"><label class="f">${t("name")}<input id="c_name" required></label><label class="f">${t("email")}<input id="c_email" type="email" required></label></div>
  <div class="two"><label class="f">${t("phone")}<input id="c_phone" type="tel"></label><label class="f">${t("office")}<select id="c_office">${S.data.offices.map(o=>`<option value="${o.id}" ${S.prefOffice==o.id?"selected":""}>${esc(L(o))} — ${esc(S.lang==="ar"?o.car:o.cen)}</option>`).join("")}</select></label></div>
  <label class="f">${t("subject")}<select id="c_subj">${["subj_adm","subj_part","subj_ver","subj_other"].map(k=>`<option value="${k}">${t(k)}</option>`).join("")}</select></label>
  <label class="f">${t("message")}<textarea id="c_msg" rows="5" required></textarea></label>
  
  <div><button class="btn btn-gold" type="submit">${t("send")}</button></div>
 </form>
 <div style="display:grid;gap:18px">
  <div class="card"><div class="eyebrow">${t("hq")}</div><h3 style="margin-top:6px">${t("fullName")}</h3>${contactLines()}</div>
  <div class="card"><div class="eyebrow">${t("offices_title")}</div><div style="display:grid;gap:8px;margin-top:10px">${S.data.offices.map(o=>`<div style="display:flex;justify-content:space-between;gap:10px"><span>${esc(L(o))}</span><span class="muted">${esc(S.lang==="ar"?o.car:o.cen)}</span></div>`).join("")}</div><a href="#offices" class="btn btn-ghost btn-sm" style="margin-top:14px">${t("nav_offices")}</a></div>
 </div>
</div></section>`;

V.login=()=>{
 const head=`<div style="text-align:center;margin-bottom:18px"><img src="${logo()}" alt="" style="width:76px"><h2 style="font-size:1.4rem;margin-top:8px">${t("login_title")}</h2></div>`;
 if(!REAL)return `<div class="wrap"><div class="auth"><div class="card lift" style="padding:30px;display:grid;gap:14px">${head}<p class="note">${t("portal_soon")}</p>${contactLines()}</div></div></div>`;
 if(S.user?.role==="pending")return `<div class="wrap" style="padding-block:34px 60px;max-width:980px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px"><p class="note" style="margin:0;flex:1">${t("xr_link_note")} <span class="mono" dir="ltr">${esc(S.user.email)}</span></p><button class="btn btn-ghost btn-sm" data-act="logout">${t("logout")}</button></div>${extRequestView()}</div>`;
 const m=S.loginMode;
 return `<div class="wrap"><div class="auth"><div class="card lift" style="padding:30px">${head}
 <div class="seg"><button type="button" class="${m==="signin"?"on":""}" data-act="lmode" data-m="signin">${t("signin")}</button><button type="button" class="${m==="signup"?"on":""}" data-act="lmode" data-m="signup">${t("create_acc")}</button></div>
 <form class="form" id="lform" data-mode="${m}"><label class="f">${t("email")}<input id="l_email" type="email" required autocomplete="email"></label>
 <label class="f">${t("password")}<input id="l_pass" type="password" required minlength="${m==="signup"?8:1}" autocomplete="${m==="signup"?"new-password":"current-password"}"></label>
 ${m==="signup"?`<label class="f">${t("password2")}<input id="l_pass2" type="password" required minlength="8" autocomplete="new-password"></label><p class="note">${t("signup_hint")}</p>`:""}
 <p id="lerr" class="note" style="color:var(--bad)" hidden></p><p id="lok" class="note" style="color:var(--ok)" hidden></p>
 <button class="btn btn-gold" type="submit">${m==="signup"?t("create_acc"):t("signin")}</button>
 ${m==="signin"?`<button type="button" class="btn btn-ghost btn-sm" data-act="forgot">${t("forgot")}</button>`:""}</form>
 </div></div></div>`};

/* ---------- dashboards ---------- */
function dashShell(items,body){
 const u=S.user;
 return `<div class="mob-dash-nav">${items.map(([k,ic,c])=>`<button type="button" class="${S.dTab===k?"on":""}" data-act="dtab" data-k="${k}">${t(c)}</button>`).join("")}<button type="button" data-act="logout">${t("logout")}</button></div>
 <div class="dash"><aside class="side"><div class="who"><div class="avatar">${initials(u.name)}</div><div><b>${esc(u.name)}</b><small>${u.role==="admin"?t("admin"):t("student")+" · "+u.id}</small></div></div>
 ${items.map(([k,ic,c,n])=>`<button type="button" class="${S.dTab===k?"on":""}" data-act="dtab" data-k="${k}">${ICONS[ic]}<span>${t(c)}</span>${n?`<span class="count num">${n}</span>`:""}</button>`).join("")}
 <div class="spacer"></div><button type="button" data-act="logout">${ICONS.out}<span>${t("logout")}</span></button></aside>
 <div class="main"><div class="inner">${body}</div></div></div>`}

const stPillS=st=>`<span class="pill ${st==="graduated"?"ok":st==="suspended"?"bad":"info"}">${t(st||"active")}</span>`;
function stuSelf(){return S.data.students.find(s=>s.id===S.user.id)||S.data.students.find(s=>s.email===S.user.email)||S.data.students[0]}
V.student=()=>{
 if(!S.user||S.user.role!=="student"){location.hash="login";return""}
 const me=stuSelf(),p=prog(me.prog),myCerts=S.data.certs.filter(c=>c.sid?c.sid===me.id:c.name===me.name),myPay=S.data.payments.filter(x=>x.sid===me.id),due=myPay.filter(x=>x.st==="due").reduce((a,b)=>a+(+b.amt||0),0);
 const iss=meIssuer(),items=[["overview","grid","d_overview"],...(!iss?[["xreq","file","xr_title",(S.data.reqs||[]).filter(r=>(r.requester||"").toLowerCase()===(S.user.email||"").toLowerCase()&&(r.status||"pending")==="pending").length||0]]:[]),...(iss?[["requests","file","d_requests",(S.data.reqs||[]).filter(r=>r.issuer===iss.id&&(r.status||"pending")==="pending").length||0],["mystudents","users","d_mystudents"]]:[]),["programs","book","d_programs"],["certs","cert","d_certs"],["pay","card","d_pay",myPay.filter(x=>x.st==="due").length||0],["profile","user","d_profile"]];
 const pr=+me.progress||0,nextP=S.data.programs.find(x=>x.track===p.track&&x.lvl===p.lvl+1);
 const course=`<div class="panel"><header><h3>${esc(L(p))}</h3>${stPillS(me.status)}</header><div class="body course">
  <div class="top-row"><span class="muted">${t("progress")}</span><b class="num">${pr}%</b></div><div class="prog"><i style="width:${pr}%"></i></div>
  <p class="muted" style="margin-top:8px;font-size:.92rem">${esc(S.lang==="ar"?p.dar:p.den)}</p></div></div>`;
 const certList=myCerts.length?`<div class="grid g2">${myCerts.map(c=>{const st=certStatus(c);return `<div class="card" style="display:grid;gap:10px"><div style="display:flex;justify-content:space-between;gap:10px"><b>${esc(certLabel(c))}</b><span class="pill ${st==="valid"?"ok":st==="revoked"?"bad":"warn"}">${t(st)}</span></div><span class="mono muted">${c.no}</span><span class="muted" style="font-size:.88rem">${t("issued")}: ${fmtDate(c.issued)}</span><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-gold btn-sm" data-act="showcert" data-no="${c.no}">${t("view_cert")}</button><a class="btn btn-ghost btn-sm" href="#verify" data-act="gover" data-no="${c.no}">${t("verify_btn")}</a></div></div>`}).join("")}</div><p class="muted" style="font-size:.85rem">${t("download_note")}</p>`:`<p class="muted">—</p>`;
 const payTbl=`<div class="panel"><div class="tbl-wrap"><table><thead><tr><th>${t("invoice")}</th><th>${t("details")}</th><th>${t("date")}</th><th>${t("amount")}</th><th>${t("status")}</th></tr></thead><tbody>${myPay.map(x=>`<tr><td class="mono">${esc(x.inv)}</td><td>${L(x)}</td><td>${fmtDate(x.date)}</td><td class="num">${money(+x.amt||0)}</td><td><span class="pill ${x.st==="paid"?"ok":"warn"}">${t(x.st)}</span></td></tr>`).join("")}</tbody></table></div></div>`;
 let body="";
 if(S.dTab==="overview")body=`<h2>${t("welcome")}, ${esc(me.name.split(" ")[0])}</h2>
  <div class="kpis"><div class="kpi"><span>${t("active_programs")}</span><b>1</b></div><div class="kpi"><span>${t("progress")}</span><b>${me.progress}%</b></div><div class="kpi"><span>${t("certs_earned")}</span><b>${myCerts.length}</b></div><div class="kpi"><span>${t("balance")}</span><b>${money(due)}</b></div></div>
  <div class="grid g2" style="align-items:start">${course}<div class="panel"><header><h3>${t("contact_title")}</h3></header><div class="body">${contactLines()}</div></div></div>`;
 else if(S.dTab==="requests"&&iss)body=requestsView(iss);
 else if(S.dTab==="xreq"&&!iss)body=extRequestView();
 else if(S.dTab==="mystudents"&&iss)body=myStudentsView(iss);
 else if(S.dTab==="programs")body=`<h2>${t("d_programs")}</h2>${course}${nextP?`<div class="card" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><div><b>${S.lang==="ar"?"الخطوة التالية في مسارك":"Next step on your track"}</b><p class="muted">${esc(L(nextP))}</p></div><button class="btn btn-gold btn-sm" data-act="apply" data-p="${esc(nextP.id)}">${t("apply")}</button></div>`:""}`;
 else if(S.dTab==="certs")body=`<h2>${t("d_certs")}</h2>${certList}`;
 else if(S.dTab==="pay")body=`<h2>${t("d_pay")}</h2>${payTbl}`;
 else body=`<h2>${t("d_profile")}</h2><form class="card form" id="pform" style="max-width:640px"><div class="two"><label class="f">${t("name")}<input id="p_name" value="${esc(me.name)}"></label><label class="f">${t("email")}<input id="p_email" value="${esc(me.email)}" disabled></label></div><div class="two"><label class="f">${t("country")}<input id="p_country" value="${esc(me.country)}"></label><label class="f">${t("program")}<input value="${esc(L(p))}" disabled></label></div><div><button class="btn btn-gold" type="submit">${t("save")}</button></div></form>`;
 return dashShell(items,body)};

/* ---------- 2026-12: appointment certificates, issuer, certificate image/PDF, trainer requests, official email ---------- */
Object.assign(I18N.en,{
 kind_appointment:"Appointment certificate",xr_title:"Request a certificate",xr_intro:"You can request a certificate here. Choose whether it is for yourself or for your students; the administration reviews every request and the approved certificate appears below for download.",xr_self:"I am a student — certificate for myself",xr_trainer:"I am a trainer — certificates for my students",xr_you:"Your details",xr_name:"Full name (Arabic)",xr_name_en:"Full name (English)",xr_phone:"Phone / WhatsApp",xr_trainer_name:"Trainer or training centre (if any)",xr_cert:"Certificate details",xr_photo:"Your photo (optional — shown on the certificate)",xr_note:"Notes for the administration (optional)",xr_by_self:"Student request",xr_by_trainer:"Unregistered trainer",xr_link_note:"Your account is not linked to a member record yet — you can still request certificates.",student_photo:"Holder photo (shown on the certificate)",signer_1:"Additional signer 1 (black stamp)",signer_2:"Additional signer 2 (black stamp)",sig_1:"Signer 1",sig_2:"Signer 2",sig_3:"Signer 3",sig_4:"Signer 4",stamp_lbl:"Stamp under the name",stamp_none:"No stamp",stamp_blue:"Blue stamp",stamp_red:"Red stamp",stamp_black:"Black stamp",stamp_green:"Green stamp",country_president:"Responsible country president",resp_president:"Responsible president",trainer_lbl:"Trainer",resp_lbl:"Responsible",holder_en:"Holder name (English)",rq_photo:"Photo",cd_appointment:"شهادة تعيين",issued_through:"Issued through",
 can_issue:"May request certificates for students",can_issue_hint:"Approved trainers and presidents can request certificates for their students from their own portal.",
 dl_png:"Download image (PNG)",dl_pdf:"Download PDF",dl_pdf_both:"PDF — Arabic + English",preparing:"Preparing the certificate…",send_by_email:"Send by email",
 d_requests:"Request certificates",d_mystudents:"My students",rq_intro:"Fill in your students' details. The administration reviews each request; once approved the certificate is issued and appears here for download.",
 rq_common:"Course details (apply to all students)",rq_students:"Students",add_row:"Add student",remove:"Remove",rq_submit:"Send request",rq_sent:"Request sent. You will see the certificate here once it is approved.",
 rq_mine:"My requests",rq_none:"No requests yet.",st_pending:"Under review",st_approved:"Approved",st_rejected:"Rejected",
 a_requests:"Certificate requests",approve_all:"Approve all pending",approved_n:"Certificates issued",requested_by:"Requested by",
 a_email:"Official email",em_to:"Recipients",em_mode_manual:"Type email addresses",em_mode_member:"One member",em_mode_cat:"A members section",em_mode_all:"All members with an email",
 em_addresses:"Email addresses (comma or new line)",em_subject:"Subject",em_body:"Message",em_send:"Send email",em_sending:"Sending…",em_sent:"Sent",em_failed:"Failed",em_log:"Sent emails",em_none:"No emails sent yet.",
 em_no_recips:"No valid email addresses were found for this choice.",em_count:"recipients",em_from:"From",em_not_ready:"Email sending isn't connected yet. Finish the Hostinger setup first.",
 em_cert_subject:"Your certificate from the International Federation of Beauty Experts",
 em_cert_body:"Dear {name},\n\nCongratulations. Your {kind} number {no} has been issued by the International Federation of Beauty Experts.\n\nYou can verify it at any time here:\n{link}\n\nWith our best wishes,\nInternational Federation of Beauty Experts",
 mc_title:"Email settings (Hostinger)",mc_hint:"Enter your Hostinger mailbox details once. The password is stored encrypted on the server and is never shown again.",mc_host:"SMTP server",mc_port:"Port",mc_user:"Email address (username)",mc_pass:"Mailbox password",mc_pass_keep:"Saved — leave empty to keep it",mc_from:"Sender name",mc_save:"Save settings",mc_saved:"Email settings saved",mc_test:"Send a test email to me",mc_test_ok:"Test email sent — check your inbox",mc_ok:"Connected",mc_missing:"Not connected yet",mc_login_failed:"Hostinger refused the login. Check the email address and password.",mc_edit:"Edit settings",
 sig_president:"Global President & Founder",sig_issuer:"Issued through",this_certifies:"This is to certify that",
});
Object.assign(I18N.ar,{
 kind_appointment:"شهادة تعيين",xr_title:"طلب شهادة",xr_intro:"تقدر تطلب شهادة من هون. اختر إذا الطلب إلك أو لطلابك، والإدارة بتراجع كل طلب، ولما توافق بتطلع الشهادة تحت جاهزة للتنزيل.",xr_self:"أنا طالب — أطلب شهادة لنفسي",xr_trainer:"أنا مدرب — أطلب شهادات لطلابي",xr_you:"بياناتك",xr_name:"الاسم الكامل (عربي)",xr_name_en:"الاسم الكامل (إنجليزي)",xr_phone:"الهاتف / واتساب",xr_trainer_name:"اسم المدرب أو المركز التدريبي (إن وجد)",xr_cert:"بيانات الشهادة",xr_photo:"صورتك (اختياري — تظهر على الشهادة)",xr_note:"ملاحظات للإدارة (اختياري)",xr_by_self:"طلب طالب",xr_by_trainer:"مدرب غير مسجّل",xr_link_note:"حسابك غير مرتبط بسجل عضو بعد — وتقدر تطلب الشهادات عادي.",student_photo:"صورة صاحب الشهادة (تظهر على الشهادة)",signer_1:"موقّع إضافي 1 (الختم الأسود)",signer_2:"موقّع إضافي 2 (الختم الأسود)",sig_1:"الموقّع 1",sig_2:"الموقّع 2",sig_3:"الموقّع 3",sig_4:"الموقّع 4",stamp_lbl:"الختم تحت الاسم",stamp_none:"بدون ختم",stamp_blue:"الختم الأزرق",stamp_red:"الختم الأحمر",stamp_black:"الختم الأسود",stamp_green:"الختم الأخضر",country_president:"رئيس الدولة المسؤول",resp_president:"الرئيس المسؤول",trainer_lbl:"المدرب",resp_lbl:"المسؤول",holder_en:"اسم صاحب الشهادة (إنجليزي)",rq_photo:"الصورة",cd_appointment:"شهادة تعيين",issued_through:"صادرة عن طريق",
 can_issue:"مخوّل بطلب شهادات لطلابه",can_issue_hint:"المدربون والرؤساء المعتمدون يطلبون شهادات لطلابهم من بوابتهم الخاصة.",
 dl_png:"تنزيل صورة PNG",dl_pdf:"تنزيل PDF",dl_pdf_both:"PDF للنسختين (عربي + إنجليزي)",preparing:"جارٍ تجهيز الشهادة…",send_by_email:"إرسال بالبريد",
 d_requests:"طلب شهادات",d_mystudents:"طلابي",rq_intro:"عبّئ بيانات طلابك. تراجع الإدارة كل طلب، وعند الموافقة تصدر الشهادة وتظهر هنا للتنزيل.",
 rq_common:"بيانات الدورة (لكل الطلاب)",rq_students:"الطلاب",add_row:"إضافة طالب",remove:"حذف",rq_submit:"إرسال الطلب",rq_sent:"تم إرسال الطلب. ستظهر الشهادة هنا بعد الموافقة عليها.",
 rq_mine:"طلباتي",rq_none:"لا توجد طلبات بعد.",st_pending:"قيد المراجعة",st_approved:"تمت الموافقة",st_rejected:"مرفوض",
 a_requests:"طلبات الشهادات",approve_all:"الموافقة على كل الطلبات المعلّقة",approved_n:"شهادات صدرت",requested_by:"مقدّم الطلب",
 a_email:"البريد الرسمي",em_to:"المستلمون",em_mode_manual:"كتابة عناوين البريد",em_mode_member:"عضو واحد",em_mode_cat:"قسم من الأعضاء",em_mode_all:"كل الأعضاء الذين لهم بريد",
 em_addresses:"عناوين البريد (افصل بفاصلة أو سطر جديد)",em_subject:"الموضوع",em_body:"الرسالة",em_send:"إرسال البريد",em_sending:"جارٍ الإرسال…",em_sent:"أُرسلت",em_failed:"فشلت",em_log:"الرسائل المرسلة",em_none:"لم تُرسل أي رسالة بعد.",
 em_no_recips:"لا توجد عناوين بريد صالحة لهذا الاختيار.",em_count:"مستلم",em_from:"المرسل",em_not_ready:"إرسال البريد غير مربوط بعد. أكمل إعداد Hostinger أولاً.",
 em_cert_subject:"شهادتك من الاتحاد الدولي لخبراء التجميل",
 em_cert_body:"السيد/ة {name}،\n\nتهانينا. صدرت لك {kind} رقم {no} من الاتحاد الدولي لخبراء التجميل.\n\nيمكنك التحقق منها في أي وقت عبر الرابط:\n{link}\n\nمع أطيب التمنيات،\nالاتحاد الدولي لخبراء التجميل",
 mc_title:"إعدادات البريد (Hostinger)",mc_hint:"أدخل بيانات صندوق البريد في Hostinger مرة واحدة. كلمة السر تُحفظ مشفّرة على الخادم ولا تظهر مرة أخرى.",mc_host:"خادم SMTP",mc_port:"المنفذ",mc_user:"البريد الإلكتروني (اسم المستخدم)",mc_pass:"كلمة سر صندوق البريد",mc_pass_keep:"محفوظة — اتركها فارغة لإبقائها",mc_from:"اسم المرسل",mc_save:"حفظ الإعدادات",mc_saved:"تم حفظ إعدادات البريد",mc_test:"إرسال رسالة تجريبية لي",mc_test_ok:"تم إرسال الرسالة التجريبية — افحص بريدك",mc_ok:"متصل",mc_missing:"غير مربوط بعد",mc_login_failed:"رفض Hostinger تسجيل الدخول. تأكد من البريد وكلمة السر.",mc_edit:"تعديل الإعدادات",
 sig_president:"الرئيس العالمي ومؤسس الاتحاد",sig_issuer:"صادرة عن طريق",this_certifies:"نشهد بأن",
});
CKINDS.push("appointment");
const SITE=()=>"https://"+String(S.data.settings.website||"theifbe.com").replace(/^https?:\/\//,"").replace(/\/$/,"");
const verifyLink=no=>SITE()+"/#verify-"+encodeURIComponent(no);
const meIssuer=()=>{const me=S.user&&person(S.user.id);return me&&me.can_issue==="yes"?me:null};

/* ---------- lazy libraries ---------- */
const _libs={};
function loadScript(src){return _libs[src]||(_libs[src]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>{delete _libs[src];no(new Error("load "+src))};document.head.appendChild(s)}))}
const QR_SRC="assets/js/vendor/qrcode.min.js",PDF_SRC="assets/js/vendor/jspdf.umd.min.js";
function loadImg(src){return new Promise(ok=>{if(!src)return ok(null);const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=src})}
async function qrCanvas(text,size){await loadScript(QR_SRC);const d=document.createElement("div");d.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(d);
 new QRCode(d,{text,width:size,height:size,colorDark:"#06235C",colorLight:"#FFFFFF",correctLevel:QRCode.CorrectLevel.M});const c=d.querySelector("canvas");const out=document.createElement("canvas");out.width=out.height=size;out.getContext("2d").drawImage(c,0,0);d.remove();return out}

/* ---------- certificate artwork (2000 x 1414, A4 landscape) ---------- */
const CERT_TXT={certificate:["Certificate of Completion","for successfully completing"],accreditation:["Certificate of Accreditation","in recognition of accreditation as"],membership:["Certificate of Membership","as a member of the Federation"],presidency:["Certificate of Presidency","upon appointment as"],board:["Board Membership Certificate","as a member of the Global Board of Directors"],appointment:["Certificate of Appointment","upon appointment as"]};
const CERT_TXT_AR={certificate:"لإتمام",accreditation:"اعتماداً بصفة",membership:"عضويةً في الاتحاد الدولي لخبراء التجميل",presidency:"تعييناً بمنصب",board:"عضويةً في مجلس الإدارة العالمي",appointment:"تعييناً بصفة"};
function fitText(x,txt,maxW,size,font){let s=size;do{x.font=font.replace("{s}",s);if(x.measureText(txt).width<=maxW)break;s-=2}while(s>14);return s}
function wrapLines(x,txt,maxW,font,maxLines){x.font=font;const words=String(txt||"").split(/\s+/).filter(Boolean),lines=[];let cur="";
 for(const w of words){const tryL=cur?cur+" "+w:w;if(x.measureText(tryL).width<=maxW||!cur)cur=tryL;else{lines.push(cur);cur=w}}if(cur)lines.push(cur);
 if(lines.length>maxLines){const keep=lines.slice(0,maxLines);keep[maxLines-1]=keep[maxLines-1]+" "+lines.slice(maxLines).join(" ");return null}return lines}
// fit a paragraph into maxLines by shrinking the font only as much as needed
const CERT_FONT_AR="'Noto Kufi Arabic', Cairo, sans-serif",CERT_FONT_EN="Amiri, 'Times New Roman', serif";let CERT_FONT=CERT_FONT_AR;
function fitPara(x,txt,maxW,size,minSize,weight,maxLines){for(let s=size;s>=minSize;s-=2){const f=`${weight} ${s}px ${CERT_FONT}`,l=wrapLines(x,txt,maxW,f,maxLines);if(l)return {size:s,font:f,lines:l}}const f=`${weight} ${minSize}px ${CERT_FONT}`;x.font=f;const words=String(txt).split(/\s+/),lines=[];let cur="";for(const w of words){const t2=cur?cur+" "+w:w;if(x.measureText(t2).width<=maxW||!cur)cur=t2;else{lines.push(cur);cur=w}}if(cur)lines.push(cur);return {size:minSize,font:f,lines}}
const normCountry=s=>String(s||"").replace(/[ً-ْ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase().split(/[\s,،\-]+/).map(w=>w.replace(/^ال/,"")).filter(w=>w.length>2&&!["مملكه","عربيه","دوله","جمهوريه","متحده","هاشميه","فرع","kingdom","state","republic","of","the"].includes(w));
const sameCountry=(a,b)=>{const A=normCountry(a),B=normCountry(b);return A.length&&B.length&&A.some(w=>B.includes(w))};
function certPresident(c){const P=S.data.people||[];if(c.president!==undefined&&c.president!==null)return c.president?person(c.president)||null:null;
 const iss=c.issuer?person(c.issuer):null;if(iss&&iss.president)return person(iss.president)||null;
 if(!iss||iss.cat==="leader")return null;
 const ctry=iss.car||iss.cen;if(!ctry)return null;
 const m=P.filter(p=>p.cat==="leader"&&(p.rank==="president"||p.rank==="representative")&&sameCountry(p.car||p.cen,ctry));
 return m.length===1?m[0]:null}
function legacySigners(c){const P=S.data.people||[],founder=P.find(z=>z.rank==="global_president"),pres=certPresident(c),out=[],used=new Set();
 const role=(pp,id)=>id&&id===c.issuer&&pp.cat!=="leader"?{ar:"المدرب المانح",en:"Granting Trainer"}:{ar:I18N.ar["rank_"+pp.rank]||"",en:I18N.en["rank_"+pp.rank]||""};
 // 1) Global President — always, blue stamp
 if(founder){out.push({p:founder,stamp:"blue",ar:"الرئيس العالمي ومؤسس الاتحاد",en:"Global President & Founder"});used.add(founder.id)}
 // 2) Country president — red stamp
 if(pres&&!used.has(pres.id)){out.push({p:pres,stamp:"red",...presRole(pres)});used.add(pres.id)}
 // 3–4) two signers chosen on the certificate — black stamp (signer 1 defaults to the issuing trainer)
 [c.signer1===undefined?c.issuer:c.signer1,c.signer2].forEach(id=>{const pp=id?person(id):null;if(pp&&!used.has(pp.id)){out.push({p:pp,stamp:"black",...role(pp,id)});used.add(pp.id)}});
 return out}
const COUNTRY_EN=[["سعودي","Saudi Arabia"],["فلسطين","Palestine"],["فلصطين","Palestine"],["اردن","Jordan"],["امارات","UAE"],["تونس","Tunisia"],["مصر","Egypt"],["عراق","Iraq"],["لبنان","Lebanon"],["سوري","Syria"],["كويت","Kuwait"],["قطر","Qatar"],["بحرين","Bahrain"],["عمان","Oman"],["مغرب","Morocco"],["جزائر","Algeria"],["ليبيا","Libya"],["سودان","Sudan"],["يمن","Yemen"],["تركيا","Turkey"],["امريكا","USA"],["الولايات المتحده","USA"],["بريطانيا","United Kingdom"],["المانيا","Germany"],["فرنسا","France"]];
function countryOf(pp,lang){const ar=String(pp.car||"").trim(),en=String(pp.cen||"").trim();if(lang==="ar")return ar||en;if(en)return en;
 const n=ar.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي");const m=COUNTRY_EN.find(([k])=>n.includes(k.replace(/ة/g,"ه")));return m?m[1]:ar}
function presRole(pp){const ca=countryOf(pp,"ar"),ce=countryOf(pp,"en");
 if(pp.rank==="representative")return {ar:ca?`ممثل الاتحاد في ${ca}`:"ممثل الاتحاد",en:ce?`IFBE Representative — ${ce}`:"IFBE Representative"};
 return {ar:ca?`رئيس الاتحاد في ${ca}`:"رئيس الاتحاد في الدولة",en:ce?`IFBE President — ${ce}`:"Country President"}}
function sigRole(c,pp,id){if(pp.rank==="global_president")return {ar:"الرئيس العالمي ومؤسس الاتحاد",en:"Global President & Founder"};if(pp.rank==="president"||pp.rank==="representative")return presRole(pp);
 if(id&&id===c.issuer&&pp.cat!=="leader")return {ar:"المدرب المانح",en:"Granting Trainer"};return {ar:I18N.ar["rank_"+pp.rank]||"",en:I18N.en["rank_"+pp.rank]||""}}
const SIG_N=[1,2,3,4],hasSigSlots=c=>SIG_N.some(n=>c["sig"+n]!==undefined);
function certSigners(c){if(!hasSigSlots(c))return legacySigners(c);const out=[],used=new Set();
 SIG_N.forEach(n=>{const id=c["sig"+n],pp=id?person(id):null;if(pp&&!used.has(pp.id)){out.push({p:pp,stamp:c["sig"+n+"_stamp"]||"",...sigRole(c,pp,id)});used.add(pp.id)}});return out}
function sigSlotsFrom(c){const o={};const list=hasSigSlots(c)?null:legacySigners(c);if(!list)return o;SIG_N.forEach((n,k)=>{const e=list[k];o["sig"+n]=e?e.p.id:"";o["sig"+n+"_stamp"]=e?e.stamp:""});return o}

const fmtDateAr=d=>{try{return new Date(d+"T00:00:00").toLocaleDateString("ar-EG-u-nu-latn",{day:"numeric",month:"long",year:"numeric"})}catch(e){return d}};
async function renderCert(c,lang="ar"){
 const AR_=lang==="ar",W=2000,H=1414,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
 CERT_FONT=AR_?CERT_FONT_AR:CERT_FONT_EN;try{await Promise.all(["400 40px 'Noto Kufi Arabic'","700 40px 'Noto Kufi Arabic'","400 40px Amiri","700 40px Amiri"].map(f=>document.fonts.load(f,"ابج abc")))}catch(e){}
 const FF=AR_?CERT_FONT_AR:CERT_FONT_EN,NAVY="#06235C",BLUE="#0E5BD8",SKY="#29A9E8",GREY="#55627E",ORANGE="#E8740F",DIR=AR_?"rtl":"ltr";
 const k=c.kind||"certificate",[kEn,lineEn]=CERT_TXT[k]||CERT_TXT.certificate,kAr=I18N.ar["cd_"+k]||I18N.ar["kind_"+k]||"",lineAr=CERT_TXT_AR[k]||"";
 const p=c.prog?S.data.programs.find(z=>z.id===c.prog):null,tAr=c.ctar||(p?p.ar:""),tEn=c.cten||(p?p.en:"");
 const holder=c.sid?person(c.sid):null,nameAr=c.name||"",nameEn=c.name_en||(holder&&holder.en)||nameAr;
 const [lg,photo,...acc]=await Promise.all([loadImg(logo()),loadImg(c.photo||(holder&&holder.photo&&holder.photo!=="PH"?holder.photo:"")),...ACCR_KEYS.map(a=>loadImg(accrLogo(a)))]);
 const T=(txt,X,Y,font,color,dir)=>{x.font=font;x.fillStyle=color;x.direction=dir||(/[\u0600-\u06FF]/.test(txt)?"rtl":"ltr");x.fillText(txt,X,Y);x.direction="ltr"};
 // paper
 x.fillStyle="#FFFEFA";x.fillRect(0,0,W,H);
 let g=x.createRadialGradient(W/2,H*.45,60,W/2,H*.45,1000);g.addColorStop(0,"rgba(92,200,245,.10)");g.addColorStop(1,"rgba(92,200,245,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.strokeStyle="rgba(14,91,216,.045)";x.lineWidth=1.2;for(let r=120;r<1300;r+=26){x.beginPath();x.arc(W/2,H/2,r,0,Math.PI*2);x.stroke()}x.restore();
 if(lg){x.globalAlpha=.13;x.drawImage(lg,W/2-400,H/2-330,800,800);x.globalAlpha=1}
 // frame
 x.fillStyle=NAVY;[[0,0,W,26],[0,H-26,W,26],[0,0,26,H],[W-26,0,26,H]].forEach(r=>x.fillRect(...r));
 ["#1E6FD9","#29A9E8","#F59A1B","#E0261B"].forEach((col,i)=>{x.fillStyle=col;x.fillRect(26+i*(W-52)/4,26,(W-52)/4,8);x.fillRect(26+i*(W-52)/4,H-34,(W-52)/4,8)});
 x.strokeStyle=SKY;x.lineWidth=3;x.strokeRect(56,64,W-112,H-128);x.strokeStyle="rgba(6,35,92,.28)";x.lineWidth=1.2;x.strokeRect(68,76,W-136,H-152);
 const corner=(cx,cy,sx,sy)=>{x.strokeStyle=ORANGE;x.lineWidth=6;x.beginPath();x.moveTo(cx,cy+sy*90);x.lineTo(cx,cy);x.lineTo(cx+sx*90,cy);x.stroke();x.strokeStyle=BLUE;x.lineWidth=3;x.beginPath();x.moveTo(cx+sx*14,cy+sy*60);x.lineTo(cx+sx*14,cy+sy*14);x.lineTo(cx+sx*60,cy+sy*14);x.stroke()};

 // top row: accreditation logos · logo · photo (mirrored for Arabic)
 const sideL=300,sideR=W-300,logoX=AR_?sideR:sideL,photoX=AR_?sideL:sideR;
 if(lg)x.drawImage(lg,W/2-150,86,300,300);
 {const ac=acc.filter(Boolean),bw=230,bh=74,gap=14,tot=ac.length*bh+(ac.length-1)*gap,x0=logoX-bw/2;let yy=250-tot/2;
  ac.forEach(im=>{x.save();x.shadowColor="rgba(6,35,92,.18)";x.shadowBlur=14;x.shadowOffsetY=4;x.fillStyle="#fff";x.fillRect(x0,yy,bw,bh);x.restore();x.strokeStyle="rgba(6,35,92,.12)";x.lineWidth=1.5;x.strokeRect(x0,yy,bw,bh);
   const r=Math.min((bw-24)/im.width,(bh-14)/im.height),w=im.width*r,h=im.height*r;x.drawImage(im,x0+(bw-w)/2,yy+(bh-h)/2,w,h);yy+=bh+gap})}
 if(photo){const cx=photoX,cy=250,R=128;x.save();x.shadowColor="rgba(6,35,92,.35)";x.shadowBlur=30;x.shadowOffsetY=10;x.beginPath();x.arc(cx,cy,R+16,0,Math.PI*2);x.fillStyle="#fff";x.fill();x.restore();
  const rg=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);rg.addColorStop(0,"#1E6FD9");rg.addColorStop(.5,"#5CC8F5");rg.addColorStop(1,"#C3CAD6");x.beginPath();x.arc(cx,cy,R+10,0,Math.PI*2);x.lineWidth=8;x.strokeStyle=rg;x.stroke();
  x.save();x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.clip();const s=Math.max(2*R/photo.width,2*R/photo.height),w=photo.width*s,h=photo.height*s;x.drawImage(photo,cx-w/2,cy-h/2.4,w,h);x.restore()}
 x.textAlign="center";x.textBaseline="alphabetic";
 // one medium size for all text except the signature block
 const FS=50,LH=80,wt=w=>w>=600?700:400,F=w=>`${wt(w)} ${FS}px ${FF}`;
 const line=(txt,yy,w,color,maxW=1460)=>{const sz=fitText(x,txt,maxW,FS,`${wt(w)} {s}px ${FF}`);T(txt,W/2,yy,`${wt(w)} ${sz}px ${FF}`,color,DIR)};
 const rule=yy=>{x.fillStyle=SKY;x.fillRect(W/2-170,yy,340,3);x.save();x.translate(W/2,yy+1);x.rotate(Math.PI/4);x.fillStyle=ORANGE;x.fillRect(-8,-8,16,16);x.restore()};
 const rankT=holder&&holder.rank?(I18N[AR_?"ar":"en"]["rank_"+holder.rank]||""):"",body=(AR_?tAr:tEn)||rankT,longB=body&&body.length>70;
 // build the text block, then centre it vertically between the header and the signatures
 CERT_FONT=FF;
 const top0=430,bottom=975,build=L=>{const ops=[],add=(h,fn)=>ops.push([h,fn]);
  add(L,yy=>line(AR_?"الاتحاد الدولي لخبراء التجميل":"INTERNATIONAL FEDERATION OF BEAUTY EXPERTS",yy,700,NAVY,1100));
  add(34,yy=>line(AR_?kAr:kEn,yy,700,ORANGE));add(L+10,yy=>rule(yy));
  add(L+6,yy=>line(AR_?"تُمنح هذه الشهادة إلى":"This certificate is awarded to",yy,400,GREY));
  add(26,yy=>line(AR_?nameAr:nameEn,yy,700,NAVY));
  add(L,yy=>{const lg2=x.createLinearGradient(W/2-520,0,W/2+520,0);lg2.addColorStop(0,"rgba(41,169,232,0)");lg2.addColorStop(.5,SKY);lg2.addColorStop(1,"rgba(41,169,232,0)");x.fillStyle=lg2;x.fillRect(W/2-520,yy,1040,3)});
  if(!longB&&body&&(AR_?lineAr:lineEn))add(L,yy=>line(AR_?lineAr:lineEn,yy,400,"#3D5570"));
  if(body){const f0=F(700),l0=wrapLines(x,body,1500,f0,4),r=l0?{font:f0,lines:l0}:fitPara(x,body,1500,FS,32,700,4),bl=Math.max(FS+8,L-6);add((r.lines.length-1)*bl,yy=>r.lines.forEach((s2,i)=>T(s2,W/2,yy+i*bl,r.font,BLUE,DIR)))}
  return ops};
 // tighten line spacing step by step when the text is long, so it never runs into the stamps
 let ops,blockH;for(let L=LH;;L-=2){ops=build(L);blockH=ops.reduce((a,o)=>a+o[0],0);if(blockH<=bottom-top0||L<=FS+10)break}
 let y=Math.max(top0,top0+((bottom-top0)-blockH)/2);
 ops.forEach(([h,fn])=>{fn(y);y+=h});
 // signatures (reading order: founder first)
 const sigTop=1030;let sg=certSigners(c);{const gp=sg.filter(e=>e.p&&e.p.rank==="global_president"),rest=sg.filter(e=>!(e.p&&e.p.rank==="global_president"));sg=AR_?[...gp,...rest.slice().reverse()]:[...gp,...rest]}
 const stamps={};await Promise.all(["blue","red","black","green"].map(async k=>{stamps[k]=await loadImg("assets/img/stamp-"+k+".webp")}));
 const colW=Math.min(500,1440/sg.length),sx0=W/2-colW*sg.length/2;
 sg.forEach((s,i)=>{const cx=sx0+colW*i+colW/2,pp=s.p,nmS=pp?(AR_?(pp.ar||pp.en):(pp.en||pp.ar)):"";
  if(nmS)T(nmS,cx,sigTop+20,`700 ${fitText(x,nmS,colW-30,36,`700 {s}px ${FF}`)}px ${FF}`,NAVY);
  const role=AR_?s.ar:s.en;if(role)T(role,cx,sigTop+58,`400 ${fitText(x,role,colW-24,28,`400 {s}px ${FF}`)}px ${FF}`,"#3D5570",DIR);
  x.strokeStyle="rgba(6,35,92,.55)";x.lineWidth=1.5;x.beginPath();x.moveTo(cx-colW/2+50,sigTop+76);x.lineTo(cx+colW/2-50,sigTop+76);x.stroke();
  const st=stamps[s.stamp];if(st){const sz=170;x.save();x.globalAlpha=.9;x.globalCompositeOperation="multiply";x.translate(cx,sigTop+76+sz/2+6);x.rotate((i%2?6:-7)*Math.PI/180);x.drawImage(st,-sz/2,-sz/2,sz,sz);x.restore()}});
 // bottom strip
 const bits=AR_?[`رقم الشهادة: ${c.no||""}`,`تاريخ الإصدار: ${c.issued?fmtDateAr(c.issued):"—"}`].concat(c.expires?[`صالحة حتى: ${fmtDateAr(c.expires)}`]:[])
  :[`Certificate No.: ${c.no||""}`,`Date of issue: ${c.issued?fmtDateEn(c.issued):"—"}`].concat(c.expires?[`Valid until: ${fmtDateEn(c.expires)}`]:[]);
 try{const qr=await qrCanvas(verifyLink(c.no),170),qx=AR_?96:W-96-186,qy=H-96-186-62;x.fillStyle="#fff";x.fillRect(qx,qy,186,186);x.strokeStyle="rgba(6,35,92,.2)";x.lineWidth=1.5;x.strokeRect(qx,qy,186,186);x.drawImage(qr,qx+8,qy+8,170,170);x.textAlign="center";T(AR_?"امسح للتحقق":"Scan to verify",qx+93,qy+214,`700 22px ${FF}`,GREY,DIR)}catch(e){}
 const strip=bits.join("   |   ");x.fillStyle="rgba(6,35,92,.06)";x.fillRect(330,1290,W-660,58);T(strip,W/2,1331,`700 ${fitText(x,strip,W-700,38,`700 {s}px ${FF}`)}px ${FF}`,NAVY,DIR);
 return cv}
const fmtDateEn=d=>{try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}catch(e){return d}};
function certFile(c,ext,lang){return (String(c.no||"IFBE-certificate").replace(/[^\w.-]+/g,"_")+(lang?"-"+lang.toUpperCase():"")+"."+ext)}
function dlBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},2000)}
async function openCert(c,opts={}){
 S.cvCert=c;S.cvCanvases={};S.cvLang=S.cvLang||"ar";
 modal(`<div class="certview"><div class="cv-langs tabs" style="margin:0">${["ar","en"].map(l=>`<button type="button" data-l="${l}" class="${S.cvLang===l?"on":""}">${l==="ar"?"الشهادة بالعربية":"English certificate"}</button>`).join("")}</div>
 <div class="cv-stage" id="cvStage"><p class="muted" style="padding:40px;text-align:center">${t("preparing")}</p></div>
 ${opts.download?`<div class="cv-actions"><button class="btn btn-gold" type="button" data-act="cvpng">${ico("file",16)} ${t("dl_png")}</button><button class="btn btn-royal" type="button" data-act="cvpdf">${ico("file",16)} ${t("dl_pdf")}</button><button class="btn btn-ghost" type="button" data-act="cvpdf2">${ico("file",16)} ${t("dl_pdf_both")}</button>${opts.email?`<button class="btn btn-ghost" type="button" data-act="cvmail">${t("send_by_email")}</button>`:""}</div>`:""}</div>`);
 const get=async l=>S.cvCanvases[l]||(S.cvCanvases[l]=await renderCert(c,l));
 const show=async l=>{S.cvLang=l;document.querySelectorAll(".cv-langs [data-l]").forEach(b=>b.classList.toggle("on",b.dataset.l===l));const st=document.getElementById("cvStage");if(!st)return;
  if(!S.cvCanvases[l])st.innerHTML=`<p class="muted" style="padding:40px;text-align:center">${t("preparing")}</p>`;
  try{const cv=await get(l);S.cvCanvas=cv;if(S.cvCert===c&&S.cvLang===l){st.innerHTML="";const im=new Image();im.src=cv.toDataURL("image/jpeg",.9);im.alt=c.no;st.appendChild(im)}}catch(e){console.error(e);st.innerHTML=certDoc(c)}};
 document.querySelectorAll(".cv-langs [data-l]").forEach(b=>b.onclick=()=>show(b.dataset.l));
 document.querySelectorAll(".cv-actions [data-act]").forEach(btn=>btn.onclick=async()=>{const k=btn.dataset.act,l=S.cvLang;
  if(k==="cvpng"){const cv=await get(l);cv.toBlob(bl=>dlBlob(bl,certFile(c,"png",l)),"image/png")}
  if(k==="cvpdf")certPdf([l]).catch(err=>toast(err.message));
  if(k==="cvpdf2")certPdf(["ar","en"]).catch(err=>toast(err.message));
  if(k==="cvmail")mailCert(c)});
 show(S.cvLang)}
async function certPdf(langs){const c=S.cvCert;await loadScript(PDF_SRC);const {jsPDF}=window.jspdf;const pdf=new jsPDF({orientation:"landscape",unit:"pt",format:"a4"});const w=pdf.internal.pageSize.getWidth(),h=pdf.internal.pageSize.getHeight();
 for(let i=0;i<langs.length;i++){const l=langs[i],cv=S.cvCanvases[l]||(S.cvCanvases[l]=await renderCert(c,l));if(i)pdf.addPage();pdf.addImage(cv.toDataURL("image/jpeg",.95),"JPEG",0,0,w,h)}
 pdf.save(certFile(c,"pdf",langs.length>1?"":langs[0]))}

/* ---------- trainer / president request portal ---------- */
function respLine(tid,opt={}){const tr=tid?person(tid):null;if(!tr)return "";const pres=certPresident({issuer:tid}),lab=tr.cat==="leader"||tr.cat==="board"?t("resp_lbl"):t("trainer_lbl");
 return `<div class="subl">${lab}: ${opt.nolink?esc(pname(tr)):`<a href="#m-${esc(tr.id)}">${esc(pname(tr))}</a>`}${pres&&pres!==tr?` <span class="dot">·</span> ${t("resp_lbl")}: ${esc(pname(pres))}`:""}</div>`}
function rqRow(i){return `<div class="rq-row" data-i="${i}"><input class="rq_ar" placeholder="${t("trainee_name")}" required dir="rtl"><input class="rq_en" placeholder="${t("name_en")}" dir="ltr"><input class="rq_country" placeholder="${t("country")}"><input class="rq_email" type="email" placeholder="${t("email")}" dir="ltr"><label class="rq-ph" title="${t("rq_photo")}"><img id="rqph_${i}_pv" alt="" hidden><span>${ico("user",16)} ${t("rq_photo")}</span><input type="hidden" class="rq_photo" id="rqph_${i}"><input class="imgUp" data-target="rqph_${i}" data-max="600" type="file" accept="image/*" hidden></label><button type="button" class="btn btn-ghost btn-sm" data-act="rqdel">${t("remove")}</button></div>`}
const rqStatus=r=>`<span class="pill ${r.status==="approved"?"ok":r.status==="rejected"?"bad":"warn"}">${t("st_"+(r.status||"pending"))}</span>`;
function requestsView(me){const mine=(S.data.reqs||[]).filter(r=>r.issuer===me.id).slice().reverse();
 return `<h2>${t("d_requests")}</h2><p class="muted">${t("rq_intro")}</p>
 <form class="panel" id="rqform"><div class="body form">
  <b>${t("rq_common")}</b>
  <div class="two"><label class="f">${t("kind")}<select id="rq_kind">${["certificate","accreditation","membership"].map(k=>`<option value="${k}">${t("kind_"+k)}</option>`).join("")}</select></label><label class="f">${t("date")}<input id="rq_date" type="date" value="${TODAY}"></label></div>
  <div class="two"><label class="f">${t("course")}<input id="rq_course_ar" required dir="rtl"></label><label class="f">${t("course")} (EN)<input id="rq_course_en" dir="ltr"></label></div>
  <b style="margin-top:8px">${t("rq_students")}</b><div id="rqRows" class="rq-rows">${rqRow(0)}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn btn-ghost btn-sm" data-act="rqadd">+ ${t("add_row")}</button><button class="btn btn-gold" type="submit">${t("rq_submit")}</button></div>
 </div></form>
 <div class="panel"><header><h3>${t("rq_mine")}</h3></header>${mine.length?`<div class="tbl-wrap"><table><thead><tr><th>${t("trainee_name")}</th><th>${t("course")}</th><th>${t("date")}</th><th>${t("status")}</th><th>${t("cert_no")}</th><th></th></tr></thead><tbody>${mine.map(r=>`<tr><td><b>${esc(r.ar)}</b></td><td>${esc(r.course_ar||"")}</td><td>${fmtDate(r.date)}</td><td>${rqStatus(r)}</td><td class="mono">${esc(r.certno||"—")}</td><td>${r.status==="approved"&&r.cert?`<button class="btn btn-gold btn-sm" data-act="rqcert" data-id="${esc(r.id)}">${t("view_cert")}</button>`:""}</td></tr>`).join("")}</tbody></table></div>`:`<div class="body"><p class="muted">${t("rq_none")}</p></div>`}</div>`}
function extRequestView(){const mode=S.xrMode||"self",u=S.user||{},mine=(S.data.reqs||[]).filter(r=>(r.requester||"").toLowerCase()===(u.email||"").toLowerCase()).slice().reverse();
 const common=`<div class="two"><label class="f">${t("kind")}<select id="xr_kind">${["certificate","accreditation","membership"].map(k=>`<option value="${k}">${t("kind_"+k)}</option>`).join("")}</select></label><label class="f">${t("date")}<input id="xr_date" type="date" value="${TODAY}"></label></div>
  <div class="two"><label class="f">${t("course")}<input id="xr_course_ar" required dir="rtl"></label><label class="f">${t("course")} (EN)<input id="xr_course_en" dir="ltr"></label></div>`;
 return `<h2>${t("xr_title")}</h2><p class="muted">${t("xr_intro")}</p>
 <div class="tabs" style="margin:0 0 12px">${["self","trainer"].map(m=>`<button type="button" class="${mode===m?"on":""}" data-act="xrmode" data-m="${m}">${t("xr_"+m)}</button>`).join("")}</div>
 <form class="panel" id="xrqform"><div class="body form">
  <b>${t("xr_you")}</b>
  <div class="two"><label class="f">${t("xr_name")}<input id="xr_name" required dir="rtl" value="${esc(S.xrName||"")}"></label><label class="f">${t("xr_name_en")}<input id="xr_name_en" dir="ltr"></label></div>
  <div class="two"><label class="f">${t("xr_phone")}<input id="xr_phone" dir="ltr" inputmode="tel"></label><label class="f">${t("country")}<input id="xr_country"></label></div>
  ${mode==="self"?`<label class="f">${t("xr_trainer_name")}<input id="xr_trainer_name"></label>
   <div class="f">${t("xr_photo")}<label class="rq-ph" style="justify-self:start"><img id="xr_photo_pv" alt="" hidden><span>${ico("user",16)} ${t("rq_photo")}</span><input type="hidden" id="xr_photo"><input class="imgUp" data-target="xr_photo" data-max="600" type="file" accept="image/*" hidden></label></div>`:""}
  <b style="margin-top:8px">${t("xr_cert")}</b>${common}
  ${mode==="trainer"?`<b style="margin-top:8px">${t("rq_students")}</b><div id="rqRows" class="rq-rows">${rqRow(0)}</div><div><button type="button" class="btn btn-ghost btn-sm" data-act="rqadd">+ ${t("add_row")}</button></div>`:""}
  <label class="f">${t("xr_note")}<textarea id="xr_note" rows="2"></textarea></label>
  <div><button class="btn btn-gold" type="submit">${t("rq_submit")}</button></div>
 </div></form>
 <div class="panel"><header><h3>${t("rq_mine")}</h3></header>${mine.length?`<div class="tbl-wrap"><table><thead><tr><th>${t("trainee_name")}</th><th>${t("course")}</th><th>${t("date")}</th><th>${t("status")}</th><th>${t("cert_no")}</th><th></th></tr></thead><tbody>${mine.map(r=>`<tr><td><b>${esc(r.ar)}</b></td><td>${esc(r.course_ar||"")}</td><td>${fmtDate(r.date)}</td><td>${rqStatus(r)}</td><td class="mono">${esc(r.certno||"—")}</td><td>${r.status==="approved"&&r.cert?`<button class="btn btn-gold btn-sm" data-act="rqcert" data-id="${esc(r.id)}">${t("view_cert")}</button>`:""}</td></tr>`).join("")}</tbody></table></div>`:`<div class="body"><p class="muted">${t("rq_none")}</p></div>`}</div>`}
function myStudentsView(me){const trs=traineesOf(me.id);
 return `<h2>${t("d_mystudents")}</h2>${trs.length?`<div class="panel"><div class="tbl-wrap"><table><thead><tr><th>#</th><th>${t("trainee_name")}</th><th>${t("course")}</th><th>${t("country")}</th><th>${t("date")}</th><th>${t("cert_no")}</th></tr></thead><tbody>${trs.map((x,i)=>`<tr><td class="num muted">${i+1}</td><td><b>${esc(LX(x,"en","ar"))}</b></td><td>${esc(LX(x,"course_en","course_ar"))}</td><td>${esc(x.country||"—")}</td><td>${x.date?fmtDate(x.date):"—"}</td><td>${x.certno?`<a class="mono" href="#verify-${encodeURIComponent(x.certno)}">${esc(x.certno)}</a>`:"—"}</td></tr>`).join("")}</tbody></table></div></div>`:`<p class="muted">${t("no_trainees")}</p>`}`}

/* admin: approve requests */
function approveRequest(r){if(!r||r.status==="approved")return;const D=S.data;
 const iss=person(r.issuer)||{},cert={no:nextCertNo(({certificate:"C",accreditation:"ACC",membership:"MEM"})[r.kind]||"C",r.date||TODAY),kind:r.kind||"certificate",sid:"",name:r.ar,name_en:r.en||"",photo:r.photo||"",prog:"",ctar:r.course_ar||"",cten:r.course_en||"",issuer:r.issuer,...(()=>{const f=(D.people||[]).find(z=>z.rank==="global_president"),pr=iss.president||"",o={},list=[[f&&f.id,"blue"],[pr,"red"],[r.issuer,"black"]].filter(e=>e[0]);SIG_N.forEach((n,k)=>{o["sig"+n]=list[k]?list[k][0]:"";o["sig"+n+"_stamp"]=list[k]?list[k][1]:""});return o})(),office:D.offices[0]?.id,issued:r.date||TODAY,expires:"",status:"valid"};
 D.certs.push(cert);
 if(r.issuer)D.trainees.push({id:uid("TR-"),trainer:r.issuer,ar:r.ar,en:r.en||"",course_ar:r.course_ar||"",course_en:r.course_en||"",country:r.country||"",date:r.date||TODAY,certno:cert.no});
 Object.assign(r,{status:"approved",certno:cert.no,cert:{no:cert.no,kind:cert.kind,name:cert.name,name_en:cert.name_en,photo:cert.photo,ctar:cert.ctar,cten:cert.cten,issuer:cert.issuer,...Object.fromEntries(SIG_N.flatMap(n=>[["sig"+n,cert["sig"+n]],["sig"+n+"_stamp",cert["sig"+n+"_stamp"]]])),issued:cert.issued,status:"valid"}});delete r.photo}
function requestsAdmin(){const D=S.data,f=S.arf||"pending",list=D.reqs.map((r,i)=>[r,i]).filter(([r])=>f==="all"||(r.status||"pending")===f).reverse(),np=D.reqs.filter(r=>(r.status||"pending")==="pending").length;
 return `<h2>${t("a_requests")}</h2><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><div class="tabs" style="margin:0">${["pending","approved","rejected","all"].map(k=>`<button type="button" class="${k===f?"on":""}" data-act="arf" data-f="${k}">${k==="all"?t("all"):t("st_"+k)} <span class="num" style="opacity:.7">${k==="all"?D.reqs.length:D.reqs.filter(r=>(r.status||"pending")===k).length}</span></button>`).join("")}</div>${np?`<button class="btn btn-gold btn-sm" data-act="rqall">${t("approve_all")} (${np})</button>`:""}</div>
 <div class="panel"><div class="tbl-wrap"><table><thead><tr><th>${t("requested_by")}</th><th>${t("trainee_name")}</th><th>${t("course")}</th><th>${t("kind")}</th><th>${t("date")}</th><th>${t("status")}</th><th></th></tr></thead><tbody>${list.length?list.map(([r,i])=>`<tr><td>${r.issuer&&person(r.issuer)?esc(pname(person(r.issuer))):`<b>${esc(r.req_name||"—")}</b><div class="subl">${t(r.mode==="trainer"?"xr_by_trainer":"xr_by_self")}${r.trainer_name?` · ${t("trainer_lbl")}: ${esc(r.trainer_name)}`:""}</div><div class="muted mono" style="font-size:.75rem" dir="ltr">${esc(r.requester||"")}${r.req_phone?" · "+esc(r.req_phone):""}</div>${r.note?`<div class="muted" style="font-size:.78rem">${esc(r.note)}</div>`:""}`}</td><td><b>${esc(r.ar)}</b>${r.email?`<div class="muted mono" style="font-size:.78rem">${esc(r.email)}</div>`:""}</td><td>${esc(r.course_ar||"")}</td><td>${t("kind_"+(r.kind||"certificate"))}</td><td>${fmtDate(r.date)}</td><td>${rqStatus(r)}${r.certno?`<div class="mono muted" style="font-size:.78rem">${esc(r.certno)}</div>`:""}</td><td><div class="act">${(r.status||"pending")==="pending"?`<button class="btn btn-gold btn-sm" data-act="rqok" data-i="${i}">${t("approve")}</button><button class="btn btn-ghost btn-sm" data-act="rqno" data-i="${i}">${t("reject")}</button>`:""}${r.certno?`<button class="btn btn-ghost btn-sm" data-act="showcert" data-no="${esc(r.certno)}">${t("view")}</button>`:""}<button class="btn btn-danger btn-sm" data-act="del" data-coll="reqs" data-idx="${i}">${t("del")}</button></div></td></tr>`).join(""):`<tr><td colspan="7" class="muted">${t("no_results")}</td></tr>`}</tbody></table></div></div>`}

/* ---------- official email ---------- */
const EMRX=/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
function memberEmail(pid){const st=(S.data.students||[]).find(s=>s.id===pid);return st&&EMRX.test(st.email||"")?st.email:""}
function emailRecipients(){const m=S.em.mode;
 if(m==="manual")return [...new Set(String(S.em.addresses||"").split(/[\s,;]+/).map(s=>s.trim()).filter(s=>EMRX.test(s)))];
 if(m==="member"){const e=memberEmail(S.em.member);return e?[e]:[]}
 const ppl=(S.data.people||[]).filter(p=>m==="all"||p.cat===S.em.cat);
 return [...new Set(ppl.map(p=>memberEmail(p.id)).filter(Boolean))]}
function emailView(){S.em=S.em||{mode:"manual",cat:"leader",member:"",addresses:"",subject:"",body:""};const e=S.em,rc=emailRecipients(),withMail=sortPeople((S.data.people||[]).filter(p=>memberEmail(p.id)));
 const log=(S.data.emails||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,30);
 return `<h2>${t("a_email")}</h2>${mailCfgPanel()}
 <form class="panel" id="emform"><div class="body form">
  <div class="note">${t("em_from")}: <b class="mono">${esc(S.data.settings.email||"info@theifbe.com")}</b></div>
  <label class="f">${t("em_to")}<select id="em_mode">${["manual","member","cat","all"].map(k=>`<option value="${k}" ${e.mode===k?"selected":""}>${t("em_mode_"+k)}</option>`).join("")}</select></label>
  ${e.mode==="manual"?`<label class="f">${t("em_addresses")}<textarea id="em_addresses" rows="3" dir="ltr">${esc(e.addresses)}</textarea></label>`:""}
  ${e.mode==="member"?`<label class="f">${t("member")}<select id="em_member"><option value="">—</option>${withMail.map(p=>`<option value="${esc(p.id)}" ${e.member===p.id?"selected":""}>${esc(pname(p))} — ${esc(memberEmail(p.id))}</option>`).join("")}</select></label>`:""}
  ${e.mode==="cat"?`<label class="f">${t("category")}<select id="em_cat">${PCATS.map(k=>`<option value="${k}" ${e.cat===k?"selected":""}>${t("cat_"+k)}</option>`).join("")}</select></label>`:""}
  <p class="muted" style="font-size:.88rem">${rc.length?`<span class="num">${rc.length}</span> ${t("em_count")}: <span class="mono" dir="ltr">${esc(rc.slice(0,6).join(", "))}${rc.length>6?" …":""}</span>`:t("em_no_recips")}</p>
  <label class="f">${t("em_subject")}<input id="em_subject" required value="${esc(e.subject)}"></label>
  <label class="f">${t("em_body")}<textarea id="em_body" rows="9" required>${esc(e.body)}</textarea></label>
  <div><button class="btn btn-gold" type="submit" ${rc.length?"":"disabled"}>${t("em_send")}</button></div>
 </div></form>
 <div class="panel"><header><h3>${t("em_log")}</h3></header>${log.length?`<div class="tbl-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("em_subject")}</th><th>${t("em_to")}</th><th>${t("em_sent")}</th><th>${t("em_failed")}</th></tr></thead><tbody>${log.map(m=>`<tr><td class="num">${esc(String(m.date||"").slice(0,16).replace("T"," "))}</td><td><b>${esc(m.subject)}</b></td><td class="mono" dir="ltr" style="font-size:.8rem">${esc((m.to||[]).slice(0,3).join(", "))}${(m.to||[]).length>3?" +"+((m.to||[]).length-3):""}</td><td class="num">${m.sent||0}</td><td class="num">${m.failed||0}</td></tr>`).join("")}</tbody></table></div>`:`<div class="body"><p class="muted">${t("em_none")}</p></div>`}</div>`}
function mailCfgPanel(){const c=S.mailCfg;
 if(c===undefined){if(REAL&&!S.mailCfgLoading){S.mailCfgLoading=1;sb.rpc("admin_mail_settings").then(({data})=>{S.mailCfg=data||null;S.mailCfgLoading=0;if(S.dTab==="email")render()})}return `<div class="panel"><div class="body muted">…</div></div>`}
 const v=c||{host:"smtp.hostinger.com",port:465,user:S.data.settings.email||"info@theifbe.com",from_name:"IFBE — الاتحاد الدولي لخبراء التجميل",has_password:false},open=S.mcOpen||!v.has_password;
 return `<div class="panel"><header style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3>${t("mc_title")}</h3><div style="display:flex;gap:8px;align-items:center">${v.has_password?`<span class="pill ok">${t("mc_ok")}</span>`:`<span class="pill warn">${t("mc_missing")}</span>`}${v.has_password&&!open?`<button type="button" class="btn btn-ghost btn-sm" data-act="mcopen">${t("mc_edit")}</button>`:""}${v.has_password?`<button type="button" class="btn btn-royal btn-sm" id="mcTest">${t("mc_test")}</button>`:""}</div></header>
 ${open?`<form class="body form" id="mcform" autocomplete="off"><p class="muted" style="margin:0">${t("mc_hint")}</p>
  <div class="two"><label class="f">${t("mc_user")}<input id="mc_user" type="email" dir="ltr" required value="${esc(v.user)}" autocomplete="off"></label><label class="f">${t("mc_pass")}<input id="mc_pass" type="password" dir="ltr" ${v.has_password?`placeholder="${t("mc_pass_keep")}"`:"required"} autocomplete="new-password"></label></div>
  <div class="two"><label class="f">${t("mc_host")}<input id="mc_host" dir="ltr" required value="${esc(v.host)}"></label><label class="f">${t("mc_port")}<select id="mc_port">${[465,587].map(n=>`<option ${+v.port===n?"selected":""}>${n}</option>`).join("")}</select></label></div>
  <label class="f">${t("mc_from")}<input id="mc_from" value="${esc(v.from_name)}"></label>
  <div><button class="btn btn-gold" type="submit">${t("mc_save")}</button></div></form>`:`<div class="body"><span class="muted">${t("em_from")}:</span> <b>${esc(v.from_name)}</b> <span class="mono" dir="ltr">&lt;${esc(v.user)}&gt;</span> · <span class="mono" dir="ltr">${esc(v.host)}:${v.port}</span></div>`}</div>`}
async function saveMailCfg(){const g=id=>(document.getElementById(id)?.value||"").trim(),btn=document.querySelector("#mcform [type=submit]");if(btn)btn.disabled=true;
 const {data,error}=await sb.rpc("admin_set_mail_settings",{p_host:g("mc_host"),p_port:+g("mc_port")||465,p_user:g("mc_user"),p_from:g("mc_from"),p_pass:document.getElementById("mc_pass")?.value||null});
 if(error){toast(t("save_fail")+" — "+error.message);if(btn)btn.disabled=false;return}
 S.mailCfg=data;S.mcOpen=false;toast(t("mc_saved"));render()}
function emailErr(msg){return msg==="smtp_not_configured"?t("em_not_ready"):msg==="smtp_login_failed"?t("mc_login_failed"):t("em_failed")+": "+msg}
async function testMail(){const b=document.getElementById("mcTest");if(b){b.disabled=true;b.textContent=t("em_sending")}
 const {error}=await sb.functions.invoke("send-email",{body:{test:true}});
 if(error){let msg=error.message;try{const j=await error.context.json();msg=j.error||msg}catch(_){}toast(emailErr(msg))}else{toast(t("mc_test_ok"));S.data.emails=await fetchColl("emails");snap()}
 render()}
async function sendEmail(){const e=S.em,to=emailRecipients();if(!to.length){toast(t("em_no_recips"));return}
 const btn=document.querySelector("#emform [type=submit]");if(btn){btn.disabled=true;btn.textContent=t("em_sending")}
 try{const {data,error}=await sb.functions.invoke("send-email",{body:{to,subject:e.subject,text:e.body,fromName:"IFBE — الاتحاد الدولي لخبراء التجميل"}});
  if(error){let msg=error.message;try{const j=await error.context.json();msg=j.error||msg}catch(_){}toast(emailErr(msg))}
  else{toast(`${t("em_sent")}: ${data.sent} · ${t("em_failed")}: ${data.failed}`);S.data.emails=await fetchColl("emails");snap();if(data.sent){e.subject="";e.body=""}}}
 catch(err){toast(t("em_failed")+": "+err.message)}
 render()}
function mailCert(c){const pid=c.sid,to=pid?memberEmail(pid):"",rq=(S.data.reqs||[]).find(r=>r.certno===c.no);const addr=to||(rq&&rq.email)||"";
 S.em={mode:"manual",cat:"leader",member:"",addresses:addr,subject:t("em_cert_subject"),body:t("em_cert_body").replace("{name}",c.name||"").replace("{kind}",t("kind_"+(c.kind||"certificate"))).replace("{no}",c.no).replace("{link}",verifyLink(c.no))};
 closeModal();S.dTab="email";location.hash="admin";render()}

/* ---------- admin: generic CRUD ---------- */
const F=(k,l,ty="text",o,ol,extra={})=>({k,l,ty,o,ol,...extra});
const SCHEMA={
 students:{title:"a_students",f:[F("id","ID"),F("name","name","text",0,0,{req:1}),F("email","email","text",0,0,{req:1}),F("country","country"),F("prog","program","prog"),F("status","status","select",["active","graduated","suspended"]),F("progress","progress","number"),F("joined","date","date")],
  auto:it=>{if(!it.id)it.id=uid("S-");if(!it.joined)it.joined=TODAY}},
 certs:{title:"a_certs",f:[F("kind","kind","select",CKINDS,"ckind"),F("no","cert_no","text",0,0,{dir:"ltr"}),F("sid","member","member"),F("issuer","issued_through","member"),F("name","holder","text",0,0,{req:1}),F("name_en","holder_en","text",0,0,{dir:"ltr"}),F("photo","student_photo","image",0,0,{max:600}),F("sig1","sig_1","member"),F("sig1_stamp","stamp_lbl","select",["","blue","red","black","green"],"stamp"),F("sig2","sig_2","member"),F("sig2_stamp","stamp_lbl","select",["","blue","red","black","green"],"stamp"),F("sig3","sig_3","member"),F("sig3_stamp","stamp_lbl","select",["","blue","red","black","green"],"stamp"),F("sig4","sig_4","member"),F("sig4_stamp","stamp_lbl","select",["","blue","red","black","green"],"stamp"),F("prog","program","prog",0,0,{opt0:1}),F("ctar","cert_title_ar","text",0,0,{dir:"rtl"}),F("cten","cert_title_en","text",0,0,{dir:"ltr"}),F("office","office","office"),F("issued","issued","date"),F("expires","expires","date"),F("status","status","select",["valid","revoked"])],
  auto:it=>{if(!it.no)it.no=nextCertNo(it.prog||({accreditation:"ACC",membership:"MEM",presidency:"PRS",board:"BRD"})[it.kind],it.issued);if(!it.issued)it.issued=TODAY;if(it.sid&&!it.name){const st=person(it.sid);if(st)it.name=pname(st)}}},
 programs:{title:"a_programs",f:[F("id","code","text",0,0,{req:1}),F("track","track","select",[1,2,3],"track"),F("lvl","lvl","number"),F("price","price","number"),F("en","name_en","text",0,0,{req:1,dir:"ltr"}),F("ar","name_ar","text",0,0,{req:1,dir:"rtl"}),F("den","desc_en","textarea",0,0,{dir:"ltr"}),F("dar","desc_ar","textarea",0,0,{dir:"rtl"}),F("wen","who_en","text",0,0,{dir:"ltr"}),F("war","who_ar","text",0,0,{dir:"rtl"}),F("oen","out_en","text",0,0,{dir:"ltr"}),F("oar","out_ar","text",0,0,{dir:"rtl"})]},
 services:{title:"a_services",auto:it=>{it.id=uid("SV-")},f:[F("ic","icon","select",["train","cert","strat","salon","lead","cpd","verify","book","users","cal","globe","star","sparkle","hanger","brush","scissors","drop","news"],"raw"),F("en","name_en","text",0,0,{req:1,dir:"ltr"}),F("ar","name_ar","text",0,0,{req:1,dir:"rtl"}),F("den","desc_en","textarea",0,0,{dir:"ltr"}),F("dar","desc_ar","textarea",0,0,{dir:"rtl"}),F("len","list_en","lines",0,0,{dir:"ltr"}),F("lar","list_ar","lines",0,0,{dir:"rtl"})]},
 offices:{title:"a_offices",f:[F("en","city_en","text",0,0,{req:1,dir:"ltr"}),F("ar","city_ar","text",0,0,{req:1,dir:"rtl"}),F("cen","country_en","text",0,0,{dir:"ltr"}),F("car","country_ar","text",0,0,{dir:"rtl"}),F("region","region","select",["americas","mena","europe","asia"]),F("type","type","select",["hq","reg","rep"],"otype"),F("phone","phone","text",0,0,{dir:"ltr"}),F("email","email","text",0,0,{dir:"ltr"}),F("coven","covers_en","text",0,0,{dir:"ltr"}),F("covar","covers_ar","text",0,0,{dir:"rtl"}),F("sen","services_en","text",0,0,{dir:"ltr"}),F("sar","services_ar","text",0,0,{dir:"rtl"}),F("x","map_x","number"),F("y","map_y","number")],
  auto:it=>{it.id=Date.now();if(!it.x||!it.y){const [x,y]=REGXY[it.region]||[400,160];it.x=Math.round(x+Math.random()*30-15);it.y=Math.round(y+Math.random()*30-15)}}},
 payments:{title:"a_payments",f:[F("inv","invoice"),F("sid","member","member"),F("en","desc_en","text",0,0,{dir:"ltr"}),F("ar","desc_ar","text",0,0,{dir:"rtl"}),F("amt","amount","number"),F("date","date","date"),F("st","status","select",["paid","due","pending"])],
  auto:it=>{if(!it.inv)it.inv="INV-"+TODAY.slice(0,4)+"-"+String(1000+Math.floor(Math.random()*9000))}},
 admins:{title:"a_admins",f:[F("name","name","text",0,0,{req:1}),F("email","email","text",0,0,{req:1,dir:"ltr"})]},
 people:{title:"a_people",f:[F("cat","category","select",PCATS,"pcat"),F("rank","rank","select",RANK_ORDER,"rank"),F("ar","name_ar","text",0,0,{req:1,dir:"rtl"}),F("en","name_en","text",0,0,{dir:"ltr"}),F("tar","specialty_t","text",0,0,{dir:"rtl"}),F("ten","specialty_t","text",0,0,{dir:"ltr",suffix:" (EN)"}),F("car","country_ar","text",0,0,{dir:"rtl"}),F("cen","country_en","text",0,0,{dir:"ltr"}),F("certno","cert_short","text",0,0,{dir:"ltr"}),F("can_issue","can_issue","select",["no","yes"],"yn"),F("president","resp_president","leader"),F("order","order","number"),F("bioar","bio_ar","textarea",0,0,{dir:"rtl",rows:4}),F("bioen","bio_en","textarea",0,0,{dir:"ltr",rows:4}),F("photo","photo","image",0,0,{max:720}),
  F("acc_email","acc_email","text",0,0,{dir:"ltr",sec:"account"}),F("acc_prog","acc_prog","prog",0,0,{opt0:1}),F("acc_status","acc_status","select",["active","graduated","suspended"]),F("acc_progress","acc_progress","number")],
  auto:it=>{it.id=uid("P-")}},
 trainees:{title:"a_trainees",f:[F("trainer","trainer","trainer"),F("ar","trainee_name","text",0,0,{req:1,dir:"rtl"}),F("en","name_en","text",0,0,{dir:"ltr"}),F("course_ar","course","text",0,0,{dir:"rtl"}),F("course_en","course","text",0,0,{dir:"ltr",suffix:" (EN)"}),F("country","country"),F("date","date","date"),F("certno","cert_no","text",0,0,{dir:"ltr"})],
  auto:it=>{it.id=uid("TR-")}},
 videos:{title:"a_videos",f:[F("cat","category","select",VCATS,"vcat"),F("featured","featured","select",["yes","no"],"yn"),F("url","video_link","text",0,0,{req:1,dir:"ltr",full:1}),F("ar","title_ar","text",0,0,{req:1,dir:"rtl"}),F("en","title_en","text",0,0,{dir:"ltr"}),F("member","presenter","member"),F("date","date","date"),F("order","order","number"),F("dar","desc_ar","textarea",0,0,{dir:"rtl"}),F("den","desc_en","textarea",0,0,{dir:"ltr"}),F("thumb","cover","image",0,0,{max:960})],
  auto:it=>{it.id=uid("V-");if(!it.date)it.date=TODAY}},
 posts:{title:"a_posts",f:[F("type","type","select",["news","article","video"],"ptype"),F("published","published","select",["yes","no"],"pub"),F("date","date","date"),F("video","video_url","text",0,0,{dir:"ltr",full:1}),F("ar","title_ar","text",0,0,{req:1,dir:"rtl"}),F("en","title_en","text",0,0,{dir:"ltr"}),F("sar","summary_ar","textarea",0,0,{dir:"rtl"}),F("sen","summary_en","textarea",0,0,{dir:"ltr"}),F("bar","body_ar","textarea",0,0,{dir:"rtl",rows:10}),F("ben","body_en","textarea",0,0,{dir:"ltr",rows:10}),F("cover","cover","image",0,0,{max:1280})],
  auto:it=>{it.id=uid("N-");if(!it.date)it.date=TODAY}},
 gallery:{title:"a_gallery",f:[F("cat","category","select",GCATS,"gcat"),F("featured","featured","select",["yes","no"],"yn"),F("ar","title_ar","text",0,0,{dir:"rtl"}),F("en","title_en","text",0,0,{dir:"ltr"}),F("tar","caption_ar","text",0,0,{dir:"rtl"}),F("ten","caption_en","text",0,0,{dir:"ltr"}),F("order","order","number"),F("img","image","image",0,0,{max:1400,req:1})],
  auto:it=>{it.id=uid("G-")}},
 apps:{title:"a_apps",f:[F("name","name","text",0,0,{req:1}),F("email","email","text",0,0,{dir:"ltr"}),F("country","country"),F("prog","program","prog"),F("exp","experience","number"),F("date","date","date"),F("status","status","select",["new","approved","rejected"])],
  auto:it=>{it.id=uid("A-")}},
};

const NUMF=new Set(["progress","lvl","price","amt","exp","x","y","track","office","order","acc_progress"]);
function optLabel(ol,v){if(ol==="stamp")return t("stamp_"+(v||"none"));if(ol==="ckind")return t("kind_"+v);if(ol==="vcat")return t("vcat_"+v);if(ol==="pcat")return t("cat_"+v);if(ol==="rank")return t("rank_"+v);if(ol==="ptype")return t("type_"+v);if(ol==="pub")return t(v==="no"?"pub_no":"pub_yes");if(ol==="gcat")return t("gcat_"+v);if(ol==="yn")return t(v);if(ol==="track")return t(["","track_trainer","track_consult","track_acad"][v]);if(ol==="otype")return t({hq:"hq",reg:"regional",rep:"rep"}[v]);if(ol==="raw")return v;return t(v)}
function editModal(coll,idx){
 const sc=SCHEMA[coll];let it=idx>=0?S.data[coll][idx]:(S.preset&&S.preset._coll===coll?{...S.preset}:coll==="posts"?{date:TODAY,type:"news",published:"yes"}:{});
 if(coll==="certs"){it={...it};if(!hasSigSlots(it)){if(idx>=0)Object.assign(it,sigSlotsFrom(it));else{const f=(S.data.people||[]).find(z=>z.rank==="global_president");Object.assign(it,{sig1:f?f.id:"",sig1_stamp:f?"blue":""})}}}
 if(coll==="people"){const st=(S.data.students||[]).find(x=>x.id===it.id);it={...it,acc_email:st?.email||"",acc_prog:st?.prog||"",acc_status:st?.status||"active",acc_progress:st?.progress||0}}
 const fld=f=>{const v=it[f.k]??"",id="e_"+f.k,dir=f.dir?` dir="${f.dir}"`:"";let inp,full=false;
  if(f.ty==="hidden")return "";
  if(f.ty==="image"){full=true;inp=`<div class="img-up"><img id="${id}_pv" src="${esc(v)}" alt=""${v?"":" hidden"}><input type="hidden" id="${id}" value="${esc(v)}"><label class="btn btn-ghost btn-sm" style="cursor:pointer">${t("upload_img")}<input class="imgUp" data-target="${id}" data-max="${f.max||800}" type="file" accept="image/*" hidden></label><button type="button" class="btn btn-danger btn-sm" data-act="imgclear" data-target="${id}">${t("remove_img")}</button></div>`}
  else if(f.ty==="textarea"||f.ty==="lines"){full=true;inp=`<textarea id="${id}" rows="${f.rows||(f.ty==="lines"?4:3)}"${dir}>${esc(f.ty==="lines"?(v||[]).join("\n"):v)}</textarea>`}
  else if(["select","prog","office","student","member","trainer","leader"].includes(f.ty)){
   let opts=f.ty==="prog"?S.data.programs.map(p=>[p.id,L(p)]):f.ty==="office"?S.data.offices.map(o=>[o.id,L(o)]):f.ty==="member"?sortPeople(S.data.people||[]).map(p=>[p.id,pname(p)+" — "+t("rank_"+p.rank)]):f.ty==="trainer"?sortPeople(S.data.people||[]).map(p=>[p.id,pname(p)+" — "+t("rank_"+p.rank)]):f.ty==="leader"?sortPeople((S.data.people||[]).filter(p=>p.cat==="leader")).map(p=>[p.id,pname(p)+" — "+t("rank_"+p.rank)+(LX(p,"cen","car")?" — "+LX(p,"cen","car"):"")]):f.ty==="student"?S.data.students.map(s=>[s.id,s.id+" — "+s.name]):(f.k==="rank"&&it.cat&&RANKS[it.cat]?RANKS[it.cat]:f.o).map(x=>[x,optLabel(f.ol,x)]);
   if(f.opt0||f.ty==="member"||f.ty==="leader")opts=[["",t("none")],...opts];
   inp=`<select id="${id}">${opts.map(([a,b])=>`<option value="${esc(a)}" ${String(a)===String(v)?"selected":""}>${esc(b)}</option>`).join("")}</select>`}
  else inp=`<input id="${id}" type="${f.ty==="number"?"number":f.ty==="date"?"date":"text"}"${f.ty==="number"?' step="any"':""} value="${esc(v)}"${f.req?" required":""}${dir}>`;
  if(f.full)full=true;
  return `${f.sec?`<div class="fsec full"><b>${t(f.sec)}</b><small class="muted">${t(REAL?"students_hint_real":"acc_email")}</small></div>`:""}<label class="f${full?" full":""}">${t(f.l)}${f.suffix||""}${f.ty==="lines"?` <small class="muted">(${t("one_per_line")})</small>`:""}${inp}</label>`};
 modal(`<h2 style="font-size:1.3rem;margin-bottom:16px">${idx>=0?t("edit"):t("add_new")} · ${t(sc.title)}</h2>${coll==="certs"?`<p class="note" style="margin-bottom:14px">${t("cert_title_hint")}</p>`:""}<form class="form" id="eform" data-coll="${coll}" data-idx="${idx}"><div class="fgrid">${sc.f.map(fld).join("")}</div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-gold" type="submit">${t("save")}</button><button class="btn btn-ghost" type="button" data-act="mclose">${t("cancel")}</button></div></form>`)}
function saveEdit(f){
 const coll=f.dataset.coll,idx=+f.dataset.idx,sc=SCHEMA[coll],arr=S.data[coll],it=idx>=0?arr[idx]:{};
 sc.f.forEach(fd=>{if(fd.ty==="hidden")return;const el=document.getElementById("e_"+fd.k);if(!el)return;let val=el.value;
  if(fd.ty==="lines")val=val.split("\n").map(s=>s.trim()).filter(Boolean);
  else if(fd.ty==="number"||NUMF.has(fd.k))val=val===""?0:+val;
  else val=val.trim();
  it[fd.k]=val});
 let acc=null;if(coll==="people"){acc={};["acc_email","acc_prog","acc_status","acc_progress"].forEach(k=>{acc[k]=it[k];delete it[k]})}
 if(idx<0){sc.auto&&sc.auto(it);arr.push(it)}
 if(acc)syncAccount(it,acc);
 if(coll==="certs"&&it.issuer&&it.no){const T=S.data.trainees,ex=T.find(x=>x.certno===it.no),short=v=>v&&v.length<=70?v:"",pr=it.prog?S.data.programs.find(z=>z.id===it.prog):null;
  const rec={trainer:it.issuer,ar:it.name,en:it.name_en||"",course_ar:short(it.ctar)||(pr?pr.ar:""),course_en:short(it.cten)||(pr?pr.en:""),date:it.issued||"",certno:it.no};
  if(ex)Object.assign(ex,{trainer:it.issuer,ar:it.name,en:it.name_en||ex.en||"",certno:it.no});else T.push({id:uid("TR-"),country:"",...rec})}
 if(coll==="students"&&S.user?.role==="student"&&S.user.id===it.id)S.user.name=it.name;
 save();closeModal();render();toast(t(idx<0?"added":"updated"))}
function syncAccount(p,acc){const L2=S.data.students,i=L2.findIndex(x=>x.id===p.id);
 if(acc.acc_email||acc.acc_prog){const rec={...(i>=0?L2[i]:{joined:TODAY}),id:p.id,name:p.ar||p.en,email:acc.acc_email||"",prog:acc.acc_prog||"",status:acc.acc_status||"active",progress:+acc.acc_progress||0,country:p.car||p.cen||""};if(i>=0)L2[i]=rec;else L2.push(rec)}
 else if(i>=0)L2.splice(i,1)}
function crud(coll,cols,{extra,noAdd,filter,preset}={}){
 const q=(S.q||"").toLowerCase();S.preset=preset?{...preset,_coll:coll}:null;
 const rows=S.data[coll].map((it,i)=>[it,i]).filter(([it])=>(!filter||filter(it))&&(!q||JSON.stringify(it).toLowerCase().includes(q))).reverse();
 return `<div class="panel"><header><input class="search" id="q" placeholder="${t("search")}" value="${esc(S.q||"")}"><span class="muted num" style="font-size:.85rem">${rows.length} / ${S.data[coll].length}</span>${noAdd?"":`<button class="btn btn-gold btn-sm" data-act="edit" data-coll="${coll}" data-idx="-1">+ ${t("add_new")}</button>`}</header>
 <div class="tbl-wrap"><table><thead><tr>${cols.map(c=>`<th>${t(c[0])}</th>`).join("")}<th></th></tr></thead><tbody>${rows.length?rows.map(([it,i])=>`<tr>${cols.map(c=>`<td>${c[1](it)}</td>`).join("")}<td><div class="act">${extra?extra(it,i):""}<button class="btn btn-ghost btn-sm" data-act="edit" data-coll="${coll}" data-idx="${i}">${t("edit")}</button><button class="btn btn-danger btn-sm" data-act="del" data-coll="${coll}" data-idx="${i}">${t("del")}</button></div></td></tr>`).join(""):`<tr><td colspan="${cols.length+1}" class="muted">${t("no_results")}</td></tr>`}</tbody></table></div></div>`}

/* ---------- admin: site texts ---------- */
const CGROUPS=[
 ["g_home",["hero_eyebrow","hero_title","hero_lead","stat1","stat2","stat3","stat4","path_eyebrow","path_title","path_lead","accr_eyebrow","accr_title","accr_lead","svc_eyebrow","svc_title","svc_lead","band_title","band_text"]],
 ["g_about",["about_title","about_lead","about_p1","about_p2","vision","vision_t","mission","mission_t","goals_eyebrow"]],
 ["g_fields",["fields_eyebrow","fields_title","fields_lead","f1","f2","f3","f4","f5","f6","f7"]],
 ["g_goals",["goals_eyebrow","goals_title","g1","g2","g3","g4","g5","g6","g7","g8"]],
 ["g_system",["sys_eyebrow","sys_title","sys_lead","sys_incl","r1","r2","r3","r4","r5","sys_quote"]],
 ["g_quals",["quals_eyebrow","quals_title","quals_lead","q1","q2","q3","q4","q5","quals_note"]],
 ["g_fashion",["nav_fashion","fash_eyebrow","fash_title","fash_lead","fash_p1","fash_p1d","fash_p2","fash_p2d","fash_p3","fash_p3d","fash_cta","fash_cta2","fash_cta2d","gallery_eyebrow","gallery_title"]],
 ["g_dir",["leaders_eyebrow","leaders_title","leaders_lead","dir_title","dir_lead","cat_leader","cat_trainer","cat_consultant","cat_graduate","cat_member","news_title","news_lead"]],
 ["g_members",["nav_directory","dir_title","dir_lead","cat_leader","cat_board","board_title","board_lead","board_empty","cat_former","cat_trainer","cat_consultant","cat_graduate","cat_member","nav_videos","videos_title","videos_lead","intro_title"]],
 ["g_accr",["ieqm_t","ieqm_d","cpd_t","cpd_d","iso_t","iso_d"]],
 ["g_pages",["prog_title","prog_lead","svc_page_lead","verify_title","verify_lead","offices_title","offices_lead","contact_title","contact_lead"]],
 ["g_general",["fullName","footer_about","track_trainer","track_consult","track_acad","nav_home","nav_about","nav_programs","nav_services","nav_verify","nav_offices","nav_contact","nav_directory","nav_news","cta_directory"]],
];
const curTxt=(l,k)=>S.data.content?.[l]?.[k]??I18N[l][k]??"";
function contentEditor(){
 const g=Math.min(S.cg||0,CGROUPS.length-1),[gk,keys]=CGROUPS[g];
 const rows=k=>Math.min(6,Math.max(1,Math.ceil((curTxt("en",k)).length/60)));
 return `<h2>${t("a_content")}</h2><p class="muted">${t("content_hint")}</p>
 <div class="tabs" style="margin:0">${CGROUPS.map(([k],i)=>`<button type="button" class="${i===g?"on":""}" data-act="cg" data-i="${i}">${t(k)}</button>`).join("")}</div>
 <form class="panel" id="ctform"><div class="body" style="display:grid;gap:20px">${keys.map(k=>`<div style="display:grid;gap:8px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="font-size:.95rem">${esc(I18N[S.lang][k]?.replace(/<[^>]+>/g,"").slice(0,48)||k)}</b>${S.data.content?.en?.[k]!=null||S.data.content?.ar?.[k]!=null?`<span class="pill warn">${t("modified")}</span>`:""}</div>
  <div class="ct-pair"><label class="f">English<textarea dir="ltr" data-k="${k}" data-l="en" rows="${rows(k)}">${esc(curTxt("en",k))}</textarea></label><label class="f">العربية<textarea dir="rtl" data-k="${k}" data-l="ar" rows="${rows(k)}">${esc(curTxt("ar",k))}</textarea></label></div></div>`).join("")}</div>
 <footer class="panel-foot"><button class="btn btn-ghost btn-sm" type="button" data-act="ctreset" data-i="${g}">${t("reset_default")}</button><button class="btn btn-gold" type="submit">${t("save")}</button></footer></form>`}

/* ---------- admin: settings ---------- */
function settingsView(){
 const st=S.data.settings,inp=(k,l,dir)=>`<label class="f">${t(l)}<input id="st_${k}" value="${esc(st[k]||"")}"${dir?` dir="${dir}"`:""}></label>`;
 return `<h2>${t("a_settings")}</h2>
 <div class="grid g2" style="align-items:start">
 <div class="panel"><header><h3>${t("logo")}</h3></header><div class="body" style="display:grid;gap:14px;justify-items:start">
  <img src="${logo()}" alt="" style="width:120px;height:120px;object-fit:contain;background:var(--surface-2);border-radius:12px;padding:8px">
  <label class="btn btn-ghost btn-sm" style="cursor:pointer">${t("upload_logo")}<input class="logoUp" data-target="logo" type="file" accept="image/*" hidden></label>
  ${st.logo?`<button class="btn btn-danger btn-sm" data-act="resetlogo">${t("reset_logo")}</button>`:""}
  <h3 style="margin-top:10px">${t("accr_logos")}</h3>
  <div style="display:grid;gap:12px;width:100%">${ACCR_KEYS.map(k=>`<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div class="accr-logo" style="width:96px;height:64px"><img src="${accrLogo(k)}" alt=""></div><b style="min-width:90px">${esc(t(k+"_t"))}</b><label class="btn btn-ghost btn-sm" style="cursor:pointer">${t("replace")}<input class="logoUp" data-target="accr_${k}" type="file" accept="image/*" hidden></label>${st["accr_"+k]?`<button class="btn btn-danger btn-sm" data-act="resetaccr" data-k="${k}">${t("reset_logo")}</button>`:""}</div>`).join("")}</div>
 </div></div>
 <form class="panel" id="stform"><header><h3>${t("site_contact")}</h3></header><div class="body form">
  <div class="two">${inp("email","email","ltr")}${inp("phone","phone","ltr")}</div>
  <div class="two">${inp("whatsapp","whatsapp","ltr")}${inp("website","website","ltr")}</div>
  <div class="two">${inp("addr_en","addr_en","ltr")}${inp("addr_ar","addr_ar","rtl")}</div>
  <div class="two">${inp("hours_en","hours_en","ltr")}${inp("hours_ar","hours_ar","rtl")}</div>
  <div class="two">${inp("facebook","Facebook","ltr")}${inp("instagram","Instagram","ltr")}</div>
  <div class="two">${inp("linkedin","LinkedIn","ltr")}${inp("tiktok","TikTok","ltr")}</div>
  ${REAL?"":`<label class="f" style="display:flex;align-items:center;gap:10px;flex-direction:row"><input id="st_demo" type="checkbox" style="width:auto" ${st.hideDemo?"":"checked"}> ${t("show_demo")}</label>`}
  <div><button class="btn btn-gold" type="submit">${t("save")}</button></div></div></form>
 </div>
 <div class="panel"><header><h3>${t("backup")}</h3></header><div class="body form">
  <p class="muted" style="font-size:.9rem">${t("backup_hint")}</p>
  <textarea id="bk_out" rows="4" readonly dir="ltr" class="mono" style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--line);background:var(--bg);font-size:.75rem">${esc(JSON.stringify(S.data))}</textarea>
  <div><button class="btn btn-ghost btn-sm" type="button" data-act="copybk">${t("copy")}</button></div>
  <label class="f">${t("import")}<textarea id="bk_in" rows="3" dir="ltr" class="mono" style="font-size:.75rem"></textarea></label>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-royal btn-sm" type="button" data-act="import">${t("import")}</button>${REAL?"":`<button class="btn btn-danger btn-sm" type="button" data-act="reset">${t("reset_demo")}</button>`}</div>
 </div></div>`}

/* ---------- admin view ---------- */
V.admin=()=>{
 if(!S.user||S.user.role!=="admin"){location.hash="login";return""}
 const D=S.data,newApps=D.apps.filter(a=>a.status==="new").length,newInq=D.inq.filter(i=>!i.read).length;
 const items=[["overview","grid","d_overview"],["content","pen","a_content"],["people","users","a_people"],["certs","cert","a_certs"],["requests","file","a_requests",(S.data.reqs||[]).filter(r=>(r.status||"pending")==="pending").length],["email","mail","a_email"],["trainees","book","a_trainees"],["videos","play","a_videos"],["posts","news","a_posts"],["gallery","hanger","a_gallery"],["programs","book","a_programs"],["services","layers","a_services"],["offices","pin","a_offices"],["apps","file","a_apps",newApps],["inq","inbox","a_inq",newInq],["payments","card","a_payments"],["admins","shield","a_admins"],["settings","gear","a_settings"]];
 const stPill=s=>`<span class="pill ${({valid:"ok",graduated:"ok",approved:"ok",paid:"ok",revoked:"bad",rejected:"bad",suspended:"bad",expired:"warn",due:"warn",new:"warn",pending:"warn"})[s]||"info"}">${t(s)}</span>`;
 let body="";
 if(S.dTab==="overview"){
  const now=new Date(TODAY+"T00:00:00"),ms=[];for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);ms.push([d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"),d.toLocaleDateString(S.lang==="ar"?"ar-JO-u-nu-latn":"en-US",{month:"short"})])}
  const vals=ms.map(([ym])=>D.students.filter(s=>(s.joined||"").startsWith(ym)).length+D.apps.filter(a=>(a.date||"").startsWith(ym)).length),mx=Math.max(1,...vals);
  const rev=D.payments.filter(p=>p.st==="paid").reduce((a,b)=>a+(+b.amt||0),0);
  body=`<h2>${t("d_overview")}</h2>
  <div class="kpis"><div class="kpi"><span>${t("a_people")}</span><b>${D.people.length}</b></div><div class="kpi"><span>${t("issued_certs")}</span><b>${D.certs.length}</b></div><div class="kpi"><span>${t("pending_apps")}</span><b style="color:${newApps?"var(--crimson)":"inherit"}">${newApps}</b></div><div class="kpi"><span>${t("revenue")}</span><b>${money(rev)}</b></div></div>
  <div class="grid g2" style="align-items:start"><div class="panel"><header><h3>${t("enroll_trend")}</h3></header><div class="body"><div class="bars">${vals.map((v,i)=>`<div><em>${v}</em><i style="height:${Math.max(2,v/mx*100)}%"></i><span>${ms[i][1]}</span></div>`).join("")}</div></div></div>
  <div class="panel"><header><h3>${t("quick_actions")}</h3></header><div class="body" style="display:flex;flex-wrap:wrap;gap:10px">
   <button class="btn btn-gold btn-sm" data-act="edit" data-coll="certs" data-idx="-1">+ ${t("issue_cert")}</button>
   <button class="btn btn-ghost btn-sm" data-act="edit" data-coll="people" data-idx="-1">+ ${t("add_student")}</button><button class="btn btn-ghost btn-sm" data-act="edit" data-coll="videos" data-idx="-1">+ ${t("a_videos")}</button>
   <button class="btn btn-ghost btn-sm" data-act="edit" data-coll="programs" data-idx="-1">+ ${t("program")}</button>
   <button class="btn btn-ghost btn-sm" data-act="edit" data-coll="offices" data-idx="-1">+ ${t("add_office")}</button>
   <button class="btn btn-ghost btn-sm" data-act="edit" data-coll="payments" data-idx="-1">+ ${t("invoice")}</button>
   <button class="btn btn-ghost btn-sm" data-act="dtab" data-k="content">${t("a_content")}</button>
  </div></div></div>
  <div class="panel"><header><h3>${t("a_programs")}</h3></header><div class="tbl-wrap"><table><thead><tr><th>${t("program")}</th><th>${t("track")}</th><th>${t("a_students")}</th><th>${t("a_certs")}</th></tr></thead><tbody>${D.programs.map(p=>`<tr><td><b>${esc(L(p))}</b></td><td>${optLabel("track",p.track)}</td><td class="num">${D.students.filter(s=>s.prog===p.id).length}</td><td class="num">${D.certs.filter(c=>c.prog===p.id).length}</td></tr>`).join("")}</tbody></table></div></div>`}
 else if(S.dTab==="content")body=contentEditor();
 else if(S.dTab==="people"){const pc=S.apc||"all";body=`<h2>${t("a_people")}</h2><div class="tabs" style="margin:0">${["all",...PCATS].map(k=>`<button type="button" class="${k===pc?"on":""}" data-act="apc" data-c="${k}">${k==="all"?t("all"):t("cat_"+k)} <span class="num" style="opacity:.7">${k==="all"?D.people.length:D.people.filter(p=>p.cat===k).length}</span></button>`).join("")}</div>`+crud("people",[["photo",p=>photoBox(p,"tav")],["name",p=>`<b>${esc(p.ar||p.en)}</b>${p.en&&p.ar?`<div class="muted" style="font-size:.8rem">${esc(p.en)}</div>`:""}`],["category",p=>t("cat_"+p.cat)],["rank",p=>`<span class="pill info">${t("rank_"+p.rank)}</span>`],["country",p=>esc(p.car||p.cen||"—")],["account",p=>D.students.some(x=>x.id===p.id)?`<span class="pill ok">${t("has_account")}</span>`:"—"]],{filter:p=>pc==="all"||p.cat===pc,preset:pc!=="all"?{cat:pc,rank:RANKS[pc][0]}:null,extra:p=>`<a class="btn btn-ghost btn-sm" href="#m-${esc(p.id)}">${t("view")}</a><button class="btn btn-ghost btn-sm" data-act="issuefor" data-id="${esc(p.id)}">${t("issue_cert")}</button><button class="btn btn-ghost btn-sm" data-act="trof" data-id="${esc(p.id)}">${t("trainees")} (${traineesOf(p.id).length})</button>`})}
 else if(S.dTab==="trainees"){const tr=S.atr||"all",trs=sortPeople(D.people.filter(p=>p.can_issue==="yes"||D.trainees.some(x=>x.trainer===p.id)));body=`<h2>${t("a_trainees")}</h2><div class="chips">${[["all",t("all_trainers")],...trs.map(p=>[p.id,pname(p)])].map(([k,l])=>`<button type="button" class="${k===tr?"on":""}" data-act="atr" data-id="${esc(k)}">${esc(l)} <span class="num" style="opacity:.7">${k==="all"?D.trainees.length:traineesOf(k).length}</span></button>`).join("")}</div>`+crud("trainees",[["trainee_name",x=>`<b>${esc(x.ar||x.en)}</b>${respLine(x.trainer)}`],["course",x=>esc(x.course_ar||x.course_en||"—")],["date",x=>x.date?fmtDate(x.date):"—"],["cert_no",x=>`<span class="mono">${esc(x.certno||"—")}</span>`]],{filter:x=>tr==="all"||x.trainer===tr,preset:tr!=="all"?{trainer:tr}:null})}
 else if(S.dTab==="videos")body=`<h2>${t("a_videos")}</h2>`+crud("videos",[["image",v=>{const th=vThumb(v);return th?`<img src="${esc(th)}" alt="" style="width:88px;height:50px;object-fit:cover;border-radius:6px">`:"—"}],["title_ar",v=>`<b>${esc(v.ar||v.en)}</b>`],["category",v=>t("vcat_"+v.cat)],["presenter",v=>esc(pname(person(v.member))||"—")],["featured",v=>t(v.featured==="no"?"no":"yes")]],{extra:v=>`<button class="btn btn-ghost btn-sm" data-act="playv" data-id="${esc(v.id)}">${t("view")}</button>`});
 else if(S.dTab==="posts")body=`<h2>${t("a_posts")}</h2>`+crud("posts",[["type",p=>`<span class="pill info">${t("type_"+(p.type||"article"))}</span>`],["title_ar",p=>`<b>${esc(p.ar||p.en)}</b>`],["date",p=>fmtDate(p.date)],["published",p=>p.published==="no"?`<span class="pill warn">${t("pub_no")}</span>`:`<span class="pill ok">${t("pub_yes")}</span>`]],{extra:p=>`<a class="btn btn-ghost btn-sm" href="#post-${esc(p.id)}">${t("view")}</a>`});
 else if(S.dTab==="gallery")body=`<h2>${t("a_gallery")}</h2>`+crud("gallery",[["image",g=>g.img?`<img src="${esc(g.img)}" alt="" style="width:72px;height:54px;object-fit:cover;border-radius:6px">`:"—"],["title_ar",g=>`<b>${esc(g.ar||g.en||"—")}</b>`],["category",g=>t("gcat_"+g.cat)],["featured",g=>t(g.featured==="no"?"no":"yes")]]);
 else if(S.dTab==="settings")body=settingsView();
 else if(S.dTab==="requests")body=requestsAdmin();
 else if(S.dTab==="email")body=emailView();
 else if(S.dTab==="programs")body=`<h2>${t("a_programs")}</h2>`+crud("programs",[["code",p=>`<span class="mono">${esc(p.id)}</span>`],["name_ar",p=>`<b>${esc(p.ar)}</b>`],["name_en",p=>esc(p.en)],["track",p=>optLabel("track",p.track)],["lvl",p=>`<span class="num">${p.lvl}</span>`],["price",p=>p.price?money(p.price):"—"]]);
 else if(S.dTab==="services")body=`<h2>${t("a_services")}</h2>`+crud("services",[["icon",s=>`<span class="ico" style="display:inline-grid;width:34px;height:34px;place-items:center;color:var(--royal)">${(ICONS[s.ic]||"").replace('<svg','<svg width="20" height="20"')}</span>`],["name_ar",s=>`<b>${esc(s.ar)}</b>`],["name_en",s=>esc(s.en)]]);
 else if(S.dTab==="offices")body=`<h2>${t("a_offices")}</h2>`+crud("offices",[["city",o=>`<b>${esc(L(o))}</b>`],["country",o=>esc(S.lang==="ar"?o.car:o.cen)],["region",o=>t(o.region)],["type",o=>`<span class="pill ${o.type}">${optLabel("otype",o.type)}</span>`],["phone",o=>`<span class="mono">${esc(o.phone||"—")}</span>`]]);
 else if(S.dTab==="students")body=`<h2>${t("a_students")}</h2>${REAL?`<p class="muted">${t("students_hint_real")}</p>`:""}`+crud("students",[["ID",s=>`<span class="mono">${esc(s.id)}</span>`],["name",s=>`<b>${esc(s.name)}</b><div class="muted" style="font-size:.8rem">${esc(s.email)}</div>`],["country",s=>esc(s.country)],["program",s=>esc(L(prog(s.prog)))],["progress",s=>`<div style="min-width:90px"><div class="prog"><i style="width:${+s.progress||0}%"></i></div><span class="num muted" style="font-size:.78rem">${+s.progress||0}%</span></div>`],["status",s=>stPill(s.status)]],{extra:(s)=>`<button class="btn btn-ghost btn-sm" data-act="issuefor" data-id="${esc(s.id)}">${t("issue_cert")}</button>`});
 else if(S.dTab==="certs"){const ck=S.ack||"all";body=`<h2>${t("a_certs")}</h2><div class="tabs" style="margin:0">${["all",...CKINDS].map(k=>`<button type="button" class="${k===ck?"on":""}" data-act="ack" data-k="${k}">${k==="all"?t("all"):t("kind_"+k)} <span class="num" style="opacity:.7">${k==="all"?D.certs.length:D.certs.filter(c=>(c.kind||"certificate")===k).length}</span></button>`).join("")}</div>`+crud("certs",[["cert_no",c=>`<span class="mono">${esc(c.no)}</span>`],["kind",c=>`<span class="pill info">${t("kind_"+(c.kind||"certificate"))}</span>`],["holder",c=>`<div style="display:flex;gap:10px;align-items:center">${c.photo?`<img src="${esc(c.photo)}" alt="" style="width:38px;height:38px;border-radius:50%;object-fit:cover;flex:none">`:""}<div><b>${esc(c.name)}</b>${respLine(c.issuer)}</div></div>`],["program",c=>{const l=certLabel(c);return `<span title="${esc(l)}">${esc(l.length>60?l.slice(0,58)+"…":l)}</span>`}],["issued",c=>fmtDate(c.issued)],["expires",c=>c.expires?fmtDate(c.expires):"—"],["status",c=>stPill(certStatus(c))]],{extra:(c)=>`<button class="btn btn-ghost btn-sm" data-act="showcert" data-no="${esc(c.no)}">${t("view")}</button>${c.status==="revoked"?`<button class="btn btn-ghost btn-sm" data-act="restore" data-no="${esc(c.no)}">${t("restore")}</button>`:`<button class="btn btn-ghost btn-sm" data-act="revoke" data-no="${esc(c.no)}">${t("revoke")}</button>`}`,filter:c=>ck==="all"||(c.kind||"certificate")===ck,preset:ck!=="all"?{kind:ck}:null})}
 else if(S.dTab==="apps")body=`<h2>${t("a_apps")}</h2>`+crud("apps",[["ID",a=>`<span class="mono">${esc(a.id)}</span>`],["name",a=>`<b>${esc(a.name)}</b><div class="muted" style="font-size:.8rem">${esc(a.email)}</div>`],["country",a=>esc(a.country)],["program",a=>esc(L(prog(a.prog)))],["experience",a=>`<span class="num">${esc(a.exp)}</span>`],["date",a=>fmtDate(a.date)],["status",a=>stPill(a.status)]],{extra:(a)=>a.status==="new"?`<button class="btn btn-gold btn-sm" data-act="appok" data-id="${esc(a.id)}">${t("approve")}</button><button class="btn btn-ghost btn-sm" data-act="appno" data-id="${esc(a.id)}">${t("reject")}</button>`:""});
 else if(S.dTab==="inq"){
  D.inq.forEach(i=>i.read=true);save();
  body=`<h2>${t("a_inq")}</h2>${D.inq.length?D.inq.map((i,ix)=>[i,ix]).reverse().map(([i,ix])=>`<div class="card" style="display:grid;gap:8px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>${esc(i.name)} <span class="muted" style="font-weight:400">· <span class="mono">${esc(i.email)}</span>${i.phone?` · <span class="mono">${esc(i.phone)}</span>`:""}</span></b><span class="pill info">${t(i.subj)} · ${esc(L(office(i.office)))}</span></div><p>${esc(i.msg)}</p><div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><span class="muted" style="font-size:.8rem">${fmtDate(i.date)}</span><button class="btn btn-danger btn-sm" data-act="del" data-coll="inq" data-idx="${ix}">${t("del")}</button></div></div>`).join(""):`<p class="muted">${t("empty_inq")}</p>`}`}
 else if(S.dTab==="payments")body=`<h2>${t("a_payments")}</h2>`+crud("payments",[["invoice",x=>`<span class="mono">${esc(x.inv)}</span>`],["student",x=>{const s=D.students.find(s=>s.id===x.sid);return s?esc(s.name):`<span class="mono">${esc(x.sid||"—")}</span>`}],["details",x=>esc(L(x))],["date",x=>fmtDate(x.date)],["amount",x=>`<span class="num">${money(+x.amt||0)}</span>`],["status",x=>stPill(x.st)]]);
 else if(S.dTab==="admins")body=`<h2>${t("a_admins")}</h2><p class="muted">${t(REAL?"admins_hint_real":"admins_hint")}</p>`+crud("admins",[["name",a=>`<b>${esc(a.name)}</b>`],["email",a=>`<span class="mono">${esc(a.email)}</span>`],]);
 return dashShell(items,body)};

/* ---------- modals ---------- */
function modal(html){const r=document.getElementById("modalRoot");r.innerHTML=`<div class="modal" data-act="mclose"><div class="box"><button class="x" type="button" data-act="mclose" aria-label="${t("close")}">✕</button>${html}</div></div>`}
function closeModal(){document.getElementById("modalRoot").innerHTML=""}
function certDoc(c){const k=c.kind||"certificate",ttl=certLabel(c),p=c.prog?S.data.programs.find(x=>x.id===c.prog):null,tEn=c.cten||(p?p.en:""),tAr=c.ctar||(p?p.ar:"");
 const line={certificate:"has fulfilled all requirements and is hereby awarded",accreditation:"is hereby accredited as",membership:"is hereby admitted as a member of the Federation",presidency:"is hereby appointed as",board:"is hereby appointed a member of the Global Board of Directors"}[k];
 const kEn={certificate:"Professional Certificate",accreditation:"Certificate of Accreditation",membership:"Certificate of Membership",presidency:"Certificate of Presidency",board:"Board Membership Certificate"}[k];
 return `<div class="certdoc"><img src="${logo()}" alt=""><div class="t">International Federation of Beauty Experts</div><div class="kd">${kEn} · ${I18N.ar["cd_"+k]}</div><div class="s">This is to certify that</div><div class="n">${esc(c.name)}</div><div class="s">${line}</div>${tEn||tAr?`<div class="p">${esc([tEn,tAr].filter(Boolean).join(" · "))}</div>`:""}<div class="seals">${ACCR_KEYS.map(k=>`<img src="${accrLogo(k)}" alt="">`).join("")}</div><div class="foot"><div><b>${esc(c.no)}</b>Verify at ${esc((S.data.settings.website||"theifbe.com").replace(/^https?:\/\//,""))}</div><div style="text-align:end"><b>${c.issued?fmtDate(c.issued):"—"}</b>Date of issue</div></div></div>`}
function applyModal(pid){modal(`<h2 style="font-size:1.3rem;margin-bottom:14px">${t("apply_title")}</h2><form class="form" id="aform">
 <label class="f">${t("program")}<select id="a_prog">${PROGRAMS.map(p=>`<option value="${p.id}" ${p.id===pid?"selected":""}>${L(p)}</option>`).join("")}</select></label>
 <div class="two"><label class="f">${t("name")}<input id="a_name" required></label><label class="f">${t("email")}<input id="a_email" type="email" required></label></div>
 <div class="two"><label class="f">${t("country")}<input id="a_country" required></label><label class="f">${t("experience")}<input id="a_exp" type="number" min="0" max="60" required></label></div>
 <label class="f">${t("specialty")}<input id="a_spec"></label>
 <div style="display:flex;gap:10px"><button class="btn btn-gold" type="submit">${t("apply_btn")}</button><button class="btn btn-ghost" type="button" data-act="mclose">${t("cancel")}</button></div></form>`)}
function issueModal(pid){const p=person(pid),st=(S.data.students||[]).find(x=>x.id===pid),k=kindForCat(p?.cat);const exp=new Date();exp.setFullYear(exp.getFullYear()+3);
 S.data.certs.push({__tmp:1,kind:k,no:p&&p.certno&&!S.data.certs.some(c=>c.no===p.certno)?p.certno:"",sid:p?.id||"",name:pname(p),prog:st?.prog||"",ctar:k==="presidency"||k==="membership"||k==="board"?(p?.tar||""):"",cten:k==="presidency"||k==="membership"||k==="board"?(p?.ten||""):"",office:S.data.offices[0]?.id,issued:TODAY,expires:k==="presidency"||k==="membership"||k==="board"?"":exp.toISOString().slice(0,10),status:"valid"});
 const i=S.data.certs.length-1;editModal("certs",i);const f=document.getElementById("eform");f.dataset.tmp="1";}
function stuModal(){modal(`<h2 style="font-size:1.3rem;margin-bottom:14px">${t("add_student")}</h2><form class="form" id="sform"><div class="two"><label class="f">${t("name")}<input id="s_name" required></label><label class="f">${t("email")}<input id="s_email" type="email" required></label></div><div class="two"><label class="f">${t("country")}<input id="s_country" required></label><label class="f">${t("program")}<select id="s_prog">${PROGRAMS.map(p=>`<option value="${p.id}">${L(p)}</option>`).join("")}</select></label></div><div style="display:flex;gap:10px"><button class="btn btn-gold" type="submit">${t("add_student")}</button><button class="btn btn-ghost" type="button" data-act="mclose">${t("cancel")}</button></div></form>`)}
function offModal(){modal(`<h2 style="font-size:1.3rem;margin-bottom:14px">${t("add_office")}</h2><form class="form" id="oform"><div class="two"><label class="f">${t("city")} (EN)<input id="o_en" required></label><label class="f">${t("city")} (AR)<input id="o_ar" required dir="rtl"></label></div><div class="two"><label class="f">${t("country")} (EN)<input id="o_cen" required></label><label class="f">${t("country")} (AR)<input id="o_car" required dir="rtl"></label></div><div class="two"><label class="f">${t("region")}<select id="o_reg">${["americas","mena","europe","asia"].map(r=>`<option value="${r}">${t(r)}</option>`).join("")}</select></label><label class="f">${t("type")}<select id="o_type"><option value="reg">${t("regional")}</option><option value="rep">${t("rep")}</option></select></label></div><div style="display:flex;gap:10px"><button class="btn btn-gold" type="submit">${t("add_office")}</button><button class="btn btn-ghost" type="button" data-act="mclose">${t("cancel")}</button></div></form>`)}
const REGXY={americas:[230,150],mena:[510,175],europe:[430,95],asia:[640,140]};
function nextCertNo(pid,date){const y=(date||TODAY).slice(0,4);pid=pid||"M";let no;do{no=`IFBE-${y}-${pid}-${String(1000+Math.floor(Math.random()*9000))}`}while(S.data.certs.some(c=>c.no===no));return no}

/* ---------- render ---------- */
const NAV=["home","about","programs","fashion","directory","videos","news","verify","contact"];
function render(){
 const v=(location.hash.slice(1)||"home");if(v.startsWith("verify-")){const no=decodeURIComponent(v.slice(7));if(no&&S.vauto!==no){S.vauto=no;S.lastVerify=no;S.vfound=undefined;if(REAL&&S.ready)sb.rpc("verify_certificate",{p_no:no}).then(({data})=>{S.vfound=data||null;const box=document.getElementById("vres");if(box)box.innerHTML=certResult(no,S.vfound)})}}
 const view=v.startsWith("verify-")?"verify":v.startsWith("post-")?"post":v.startsWith("m-")?"member":V[v]?v:"home";
 document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
 document.getElementById("nav").innerHTML=NAV.map(k=>`<a href="#${k}" class="${view===k||(view==="post"&&k==="news")||(view==="member"&&k==="directory")?"on":""}">${t("nav_"+k)}</a>`).join("");
 document.getElementById("nav").classList.remove("open");
 document.getElementById("langBtn").textContent=S.lang==="ar"?"English":"عربي";
 const ab=document.getElementById("acctBtn");ab.href=S.user&&S.user.role!=="pending"?"#"+S.user.role:"#login";document.getElementById("acctLbl").textContent=S.user?t("dashboard"):t("login");
 document.getElementById("brandLogo").src=logo();
 if(!S.ready){document.getElementById("app").innerHTML=`<div class="wrap" style="padding-block:120px;text-align:center"><img src="${logo()}" alt="" style="width:90px;opacity:.9"><p class="muted" style="margin-top:14px">${t("loading")}</p></div>`;document.getElementById("footer").hidden=true;return}
 const html=V[view]();if(!html)return;
 document.getElementById("app").innerHTML=html;
 const dash=view==="student"||view==="admin";
 document.getElementById("footer").hidden=dash;
 if(!dash)document.getElementById("footer").innerHTML=`<div class="wrap"><div><div class="brand"><img src="${logo()}" alt="" style="width:52px;height:52px"><span><b>IFBE</b></span></div><p style="margin-top:12px;max-width:40ch;font-size:.9rem">${t("footer_about")}</p><div class="accr-row" style="margin-top:14px">${accrLogos()}</div></div>
 <div><h4>${t("quick")}</h4>${["about","programs","services","fashion","directory","videos","news","offices"].map(k=>`<a href="#${k}">${t("nav_"+k)}</a>`).join("")}</div>
 <div><h4>${t("nav_programs")}</h4>${PROGRAMS.map(p=>`<a href="#programs" data-act="goprog" data-id="${esc(p.id)}">${L(p)}</a>`).join("")}</div>
 <div><h4>${t("portals")}</h4><a href="#verify">${t("nav_verify")}</a><a href="#login" data-act="role" data-r="student">${t("student_portal")}</a><a href="#login" data-act="role" data-r="admin">${t("admin_portal")}</a><a href="#contact">${t("nav_contact")}</a></div></div>
 <div class="wrap base"><span>© ${TODAY.slice(0,4)} ${t("fullName")}. ${t("rights")}</span><span dir="ltr">${esc([S.data.settings.email,S.data.settings.phone,S.data.settings.website].filter(Boolean).join(" · "))}</span><span>${["facebook","instagram","linkedin","tiktok"].filter(k=>S.data.settings[k]).map(k=>`<a href="${esc(/^https?:/.test(S.data.settings[k])?S.data.settings[k]:"https://"+S.data.settings[k])}" target="_blank" rel="noopener" style="display:inline;margin-inline-end:12px">${k[0].toUpperCase()+k.slice(1)}</a>`).join("")}</span></div>`;
 if(view==="home")drawGlobe();
 window.scrollTo(0,0);
}

/* hero meridian globe canvas */
let raf;
function drawGlobe(){
 cancelAnimationFrame(raf);const c=document.getElementById("globe");if(!c)return;const x=c.getContext("2d");
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;let rot=0;
 function frame(){const w=c.width=c.offsetWidth*devicePixelRatio,h=c.height=c.offsetHeight*devicePixelRatio;x.clearRect(0,0,w,h);
  const R=Math.max(w,h)*.55,cx=S.lang==="ar"?w*.12:w*.88,cy=h*.55;x.lineWidth=1*devicePixelRatio;
  x.strokeStyle="rgba(92,200,245,.22)";
  for(let i=-60;i<=60;i+=20){const yy=cy-R*Math.sin(i*Math.PI/180),rr=R*Math.cos(i*Math.PI/180);x.beginPath();x.ellipse(cx,yy,rr,rr*.18,0,0,Math.PI*2);x.stroke()}
  x.strokeStyle="rgba(140,175,255,.18)";
  for(let m=0;m<180;m+=20){const a=(m+rot)*Math.PI/180;x.beginPath();x.ellipse(cx,cy,Math.abs(R*Math.cos(a)),R,0,0,Math.PI*2);x.stroke()}
  x.strokeStyle="rgba(92,200,245,.35)";x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.stroke();
  if(!reduce){rot=(rot+.05)%360;raf=requestAnimationFrame(frame)}}
 frame()}

/* ---------- events ---------- */
document.getElementById("langBtn").onclick=()=>{S.lang=S.lang==="ar"?"en":"ar";save();render()};
document.getElementById("burger").onclick=()=>document.getElementById("nav").classList.toggle("open");
addEventListener("hashchange",()=>{closeModal();const v=location.hash.slice(1);if(v!=="student"&&v!=="admin"){S.q=""}render()});
document.addEventListener("click",e=>{const sa=e.target.closest&&e.target.closest('a[href^="#"]');
 if(sa&&!sa.dataset.act&&sa.getAttribute("href")===(location.hash||"#home")&&sa.getAttribute("href").length>1){e.preventDefault();closeModal();document.querySelector(".nav.open,.mnav.open")?.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});return}
 const gp=e.target.closest&&e.target.closest('[data-act="goprog"]');if(gp){e.preventDefault();const id=gp.dataset.id,jump=()=>{const el=document.getElementById("prog-"+id);if(el){el.scrollIntoView({behavior:"smooth",block:"start"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)}};if(location.hash!=="#programs"){location.hash="programs";setTimeout(jump,120)}else jump();return}if(e.target.closest&&e.target.closest("#mcTest")){testMail();return}
 const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,D=S.data;
 if(a==="mclose"){if(e.target===b||b.tagName==="BUTTON"){dropTmp();closeModal()}return}
 if(a==="apply")applyModal(b.dataset.p);
 if(a==="sample"){document.getElementById("vno").value=b.dataset.no;document.getElementById("vform").requestSubmit()}
 if(a==="showcert"){const c=D.certs.find(x=>x.no===b.dataset.no)||(S.vfound&&S.vfound.no===b.dataset.no?S.vfound:null);if(c){const adm=S.user?.role==="admin",own=S.user?.role==="student"&&D.certs.some(x=>x.no===c.no);openCert(c,{download:adm||own,email:adm})}}
 if(a==="rqadd"){const box=document.getElementById("rqRows");box.insertAdjacentHTML("beforeend",rqRow(uid("r")));box.lastElementChild.querySelector("input").focus()}
 if(a==="rqdel"){const box=document.getElementById("rqRows");if(box.children.length>1)b.closest(".rq-row").remove()}
 if(a==="rqcert"){const r=(D.reqs||[]).find(x=>x.id===b.dataset.id);if(r&&r.cert)openCert(r.cert,{download:true})}
 if(a==="arf"){S.arf=b.dataset.f;render()}
 if(a==="xrmode"){S.xrMode=b.dataset.m;render()}
 if(a==="accr"){const k=b.dataset.k;modal(`<div style="text-align:center;display:grid;gap:14px;justify-items:center"><div class="accr-logo" style="width:220px;height:130px;padding:14px"><img src="${accrLogo(k)}" alt=""></div><h2 style="font-size:1.4rem">${esc(t(k+"_t"))}</h2><p class="muted" style="max-width:52ch">${esc(t(k+"_d"))}</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><a class="btn btn-gold" href="#verify">${t("cta_verify")}</a><a class="btn btn-ghost" href="#about">${t("nav_about")}</a></div></div>`)}
 if(a==="mcopen"){S.mcOpen=true;render()}
 if(a==="rqok"){approveRequest(D.reqs[+b.dataset.i]);save();render();toast(t("issued_ok"))}
 if(a==="rqno"){const r=D.reqs[+b.dataset.i];if(r){r.status="rejected";save();render()}}
 if(a==="rqall"){let n=0;D.reqs.forEach(r=>{if((r.status||"pending")==="pending"){approveRequest(r);n++}});save();render();toast(t("approved_n")+": "+n)}
 if(a==="gover"){S.lastVerify=b.dataset.no}
 if(a==="offf"){S.offFilter=b.dataset.r;render()}
 if(a==="dircat"){S.dcat=b.dataset.c;S.drank="all";if(location.hash==="#directory")render()}
 if(a==="drank"){S.drank=b.dataset.r;render()}
 if(a==="nf"){S.nf=b.dataset.f;render()}
 if(a==="gf"){S.gf=b.dataset.f;render()}
 if(a==="apc"){S.apc=b.dataset.c;S.q="";render()}
 if(a==="ack"){S.ack=b.dataset.k;S.q="";render()}
 if(a==="atr"){S.atr=b.dataset.id;S.q="";render()}
 if(a==="trof"){S.atr=b.dataset.id;S.dTab="trainees";S.q="";render()}
 if(a==="vf"){S.vf=b.dataset.f;render()}
 if(a==="playv")playVideo(b.dataset.id);
 if(a==="lightbox")lightbox(b.dataset.id);
 if(a==="imgclear"){const h=document.getElementById(b.dataset.target),pv=document.getElementById(b.dataset.target+"_pv");if(h)h.value="";if(pv){pv.hidden=true;pv.removeAttribute("src")}}
 if(a==="copylink"){const u=location.href;const done=()=>toast(t("copied"));if(navigator.clipboard?.writeText)navigator.clipboard.writeText(u).then(done,()=>toast(u));else toast(u)}
 if(a==="contactoff"){S.prefOffice=+b.dataset.o}
 if(a==="role"){S.loginRole=b.dataset.r;if(location.hash==="#login")render()}
 if(a==="lmode"){S.loginMode=b.dataset.m;render()}
 if(a==="forgot"){const em=document.getElementById("l_email").value.trim(),err=document.getElementById("lerr"),ok=document.getElementById("lok");err.hidden=ok.hidden=true;
  if(!em){err.textContent=t("enter_email");err.hidden=false;return}
  sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname}).then(({error})=>{if(error){err.textContent=error.message;err.hidden=false}else{ok.textContent=t("reset_sent");ok.hidden=false}})}
 if(a==="dtab"){S.dTab=b.dataset.k;S.q="";render()}
 if(a==="logout"){if(REAL){sb.auth.signOut().finally(()=>{S.user=null;clearPrivate();snap();location.hash="home";render()})}else{S.user=null;save();location.hash="home"}}
 if(a==="issuefor")issueModal(b.dataset.id);
 if(a==="edit")editModal(b.dataset.coll,+b.dataset.idx);
 if(a==="del"){const coll=b.dataset.coll;if(coll==="admins"&&D.admins.length<=1){toast(t("last_admin"));return}
  if(!b.dataset.armed){b.dataset.armed="1";b.textContent=t("confirm_q");setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t("del")}},3000);return}
  const gone=D[coll].splice(+b.dataset.idx,1)[0];if(coll==="people"&&gone){const j=D.students.findIndex(x=>x.id===gone.id);if(j>=0)D.students.splice(j,1)}save();render();toast(t("deleted"))}
 if(a==="cg"){S.cg=+b.dataset.i;render()}
 if(a==="ctreset"){CGROUPS[+b.dataset.i][1].forEach(k=>{delete D.content.en[k];delete D.content.ar[k]});save();render();toast(t("reset_ok"))}
 if(a==="resetlogo"){D.settings.logo="";save();render()}
 if(a==="resetaccr"){D.settings["accr_"+b.dataset.k]="";save();render()}
 if(a==="copybk"){const ta=document.getElementById("bk_out");const done=()=>toast(t("copied"));if(navigator.clipboard?.writeText)navigator.clipboard.writeText(ta.value).then(done,()=>{ta.select()});else ta.select()}
 if(a==="import"){try{const o=JSON.parse(document.getElementById("bk_in").value);if(!o||!Array.isArray(o.certs))throw 0;S.data=o;migrate();save();render();toast(t("imported"))}catch(err){toast(t("bad_json"))}}
 if(a==="revoke"||a==="restore"){const c=D.certs.find(x=>x.no===b.dataset.no);c.status=a==="revoke"?"revoked":"valid";save();render()}
 if(a==="appok"||a==="appno"){const ap=D.apps.find(x=>x.id===b.dataset.id);ap.status=a==="appok"?"approved":"rejected";
  if(a==="appok"){const pg=prog(ap.prog),cat=pg.track===1?"trainer":pg.track===2?"consultant":"graduate",np={id:uid("P-"),cat,rank:RANKS[cat][0],ar:ap.name,en:"",car:ap.country,cen:"",tar:"",ten:"",order:0};D.people.push(np);D.students.push({id:np.id,name:ap.name,email:ap.email,country:ap.country,prog:ap.prog,status:"active",progress:0,joined:TODAY})}save();render()}
 if(a==="reset"){if(!b.dataset.armed){b.dataset.armed="1";b.textContent=t("confirm_q");setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t("reset_demo")}},3000);return}S.data=structuredClone(SEED);save();toast(t("reset_ok"));render()}
});
document.addEventListener("input",e=>{if(e.target.id==="dq"){S.dq=e.target.value;const pos=e.target.selectionStart;render();const q=document.getElementById("dq");if(q){q.focus();q.setSelectionRange(pos,pos)}return}if(e.target.id==="q"){S.q=e.target.value;const pos=e.target.selectionStart;render();const q=document.getElementById("q");if(q){q.focus();q.setSelectionRange(pos,pos)}}});
document.addEventListener("input",e=>{const id=e.target.id;if(!S.em)return;if(id==="em_addresses"){S.em.addresses=e.target.value}else if(id==="em_subject"){S.em.subject=e.target.value}else if(id==="em_body"){S.em.body=e.target.value}});
document.addEventListener("change",e=>{const id=e.target.id;if(!S.em)return;if(id==="em_mode"){S.em.mode=e.target.value;render()}else if(id==="em_member"){S.em.member=e.target.value;render()}else if(id==="em_cat"){S.em.cat=e.target.value;render()}else if(id==="em_addresses"){S.em.addresses=e.target.value;render()}});
document.addEventListener("submit",e=>{if(e.target.id==="emform"){e.preventDefault();sendEmail();return}
 if(e.target.id==="mcform"){e.preventDefault();saveMailCfg();return}
 if(e.target.id==="xrqform"){e.preventDefault();const f=e.target,val=id=>(document.getElementById(id)?.value||"").trim(),btn=f.querySelector("[type=submit]"),mode=S.xrMode||"self";
  const who={requester:(S.user.email||"").toLowerCase(),mode,req_name:val("xr_name"),req_name_en:val("xr_name_en"),req_phone:val("xr_phone"),req_country:val("xr_country"),trainer_name:val("xr_trainer_name"),note:val("xr_note")};
  const rows=mode==="self"?[{ar:who.req_name,en:who.req_name_en,country:who.req_country,email:who.requester,photo:val("xr_photo")}]:[...f.querySelectorAll(".rq-row")].map(r=>({ar:r.querySelector(".rq_ar").value.trim(),en:r.querySelector(".rq_en").value.trim(),country:r.querySelector(".rq_country").value.trim(),email:r.querySelector(".rq_email").value.trim(),photo:r.querySelector(".rq_photo")?.value||""})).filter(r=>r.ar);
  if(!rows.length||!rows[0].ar)return;const batch=uid("B-");S.xrName=who.req_name;
  rows.forEach(r=>S.data.reqs.push({id:uid("RQ-"),batch,issuer:"",...who,kind:val("xr_kind")||"certificate",course_ar:val("xr_course_ar"),course_en:val("xr_course_en"),date:val("xr_date")||TODAY,...r,status:"pending",created:new Date().toISOString()}));
  btn.disabled=true;(REAL?sync():Promise.resolve(save()||true)).then(ok=>{btn.disabled=false;if(ok!==false){toast(t("rq_sent"));render()}else{S.data.reqs=S.data.reqs.filter(r=>r.batch!==batch);toast(t("save_fail"))}});return}
 if(e.target.id==="rqform"){e.preventDefault();const iss=meIssuer();if(!iss)return;const f=e.target,val=id=>(document.getElementById(id)?.value||"").trim(),btn=f.querySelector("[type=submit]");
  const rows=[...f.querySelectorAll(".rq-row")].map(r=>({ar:r.querySelector(".rq_ar").value.trim(),en:r.querySelector(".rq_en").value.trim(),country:r.querySelector(".rq_country").value.trim(),email:r.querySelector(".rq_email").value.trim(),photo:r.querySelector(".rq_photo")?.value||""})).filter(r=>r.ar);
  if(!rows.length)return;const batch=uid("B-");
  rows.forEach(r=>S.data.reqs.push({id:uid("RQ-"),batch,issuer:iss.id,requester:(S.user.email||"").toLowerCase(),kind:val("rq_kind")||"certificate",course_ar:val("rq_course_ar"),course_en:val("rq_course_en"),date:val("rq_date")||TODAY,...r,status:"pending",created:new Date().toISOString()}));
  btn.disabled=true;(REAL?sync():Promise.resolve(save()||true)).then(ok=>{btn.disabled=false;if(ok!==false){toast(t("rq_sent"));render()}else{S.data.reqs=S.data.reqs.filter(r=>r.batch!==batch)}});return}
 e.preventDefault();const f=e.target,v=id=>document.getElementById(id).value.trim(),D=S.data;
 if(f.id==="vform"){S.lastVerify=v("vno");const box=document.getElementById("vres");
  if(!REAL){box.innerHTML=`<div class="cert-result"><div class="bar warn">${t("verify_soon")}</div><div style="padding:16px 20px">${contactLines()}</div></div>`;return}
  if(!S.lastVerify)return;box.innerHTML=`<p class="muted">${t("checking")}</p>`;
  sb.rpc("verify_certificate",{p_no:S.lastVerify}).then(({data,error})=>{if(error){box.innerHTML=`<div class="cert-result"><div class="bar warn">${t("net_err")}</div></div>`;return}S.vfound=data||null;box.innerHTML=certResult(S.lastVerify,S.vfound)})}
 if((f.id==="cform"||f.id==="aform")&&!REAL){closeModal();toast(t("forms_soon"));return}
 if(f.id==="cform"){D.inq.push({id:uid("Q-"),name:v("c_name"),email:v("c_email"),phone:v("c_phone"),office:+v("c_office"),subj:v("c_subj"),msg:v("c_msg"),date:TODAY,read:false});
  if(REAL){const btn=f.querySelector("[type=submit]");btn.disabled=true;sync().then(ok=>{btn.disabled=false;if(ok){f.reset();toast(t("sent_real"))}else D.inq.pop()})}else{save();f.reset();toast(t("sent_ok"))}}
 if(f.id==="aform"){D.apps.push({id:uid("A-"),name:v("a_name"),email:v("a_email"),country:v("a_country"),prog:v("a_prog"),exp:+v("a_exp"),spec:v("a_spec"),date:TODAY,status:"new"});
  if(REAL){const btn=f.querySelector("[type=submit]");btn.disabled=true;sync().then(ok=>{btn.disabled=false;if(ok){closeModal();toast(t("applied_real"));if(location.hash==="#admin")render()}else D.apps.pop()})}else{save();closeModal();toast(t("applied_ok"));if(location.hash==="#admin")render()}}
 if(f.id==="lform"&&REAL){const em=v("l_email"),pw=document.getElementById("l_pass").value,err=document.getElementById("lerr"),ok=document.getElementById("lok"),btn=f.querySelector("[type=submit]");err.hidden=ok.hidden=true;
  const fail=m=>{err.textContent=m;err.hidden=false;btn.disabled=false};btn.disabled=true;
  if(f.dataset.mode==="signup"){if(pw!==document.getElementById("l_pass2").value)return fail(t("pw_mismatch"));
   sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname}}).then(async({data,error})=>{if(error)return fail(error.message);
    if(data.session){await setSession(data.session);snap();location.hash=S.user?.role==="admin"?"admin":S.user?.role==="student"?"student":"login";render()}else{btn.disabled=false;ok.textContent=t("check_email");ok.hidden=false}});return}
  sb.auth.signInWithPassword({email:em,password:pw}).then(async({data,error})=>{if(error)return fail(t("bad_login_real"));
   await setSession(data.session);snap();S.dTab="overview";const r=S.user?.role;if(r==="admin")location.hash="admin";else if(r==="student")location.hash="student";render()});return}
 if(f.id==="rform"){sb.auth.updateUser({password:document.getElementById("r_pass").value}).then(({error})=>{if(error)toast(error.message);else{closeModal();toast(t("saved"))}});return}
 if(f.id==="eform"){delete f.dataset.tmp;const tmp=S.data.certs.findIndex(c=>c.__tmp);if(tmp>=0){delete S.data.certs[tmp].__tmp;if(f.dataset.coll==="certs"&&+f.dataset.idx===tmp){f.dataset.idx="-1";S.data.certs.splice(tmp,1)}}saveEdit(f);if(f.dataset.coll==="certs"&&+f.dataset.idx<0){S.dTab="certs";render()}}
 if(f.id==="ctform"){f.querySelectorAll("textarea[data-k]").forEach(ta=>{const k=ta.dataset.k,l=ta.dataset.l,val=ta.value;if(val===I18N[l][k])delete D.content[l][k];else D.content[l][k]=val});save();render();toast(t("saved"))}
 if(f.id==="stform"){Object.keys(D.settings).forEach(k=>{const el=document.getElementById("st_"+k);if(el&&k!=="logo"&&!k.startsWith("accr_"))D.settings[k]=el.value.trim()});const dm=document.getElementById("st_demo");if(dm)D.settings.hideDemo=!dm.checked;save();render();toast(t("saved"))}
 if(f.id==="pform"){const me=stuSelf();me.name=v("p_name");me.country=v("p_country");S.user.name=me.name;
  if(REAL){sb.rpc("update_my_profile",{p_name:me.name,p_country:me.country}).then(({error})=>{if(error)toast(t("save_fail"));else{snap();toast(t("saved"));render()}})}else{save();toast(t("saved"));render()}}
});
function dropTmp(){const i=S.data.certs.findIndex(c=>c.__tmp);if(i>=0)S.data.certs.splice(i,1)}
document.addEventListener("change",e=>{if(e.target.id!=="e_cat"||!document.getElementById("e_rank")||document.getElementById("eform")?.dataset.coll!=="people")return;const rs=RANKS[e.target.value]||RANK_ORDER;document.getElementById("e_rank").innerHTML=rs.map(r=>`<option value="${r}">${t("rank_"+r)}</option>`).join("")});
document.addEventListener("change",e=>{if(!e.target.classList.contains("imgUp"))return;const tg=e.target.dataset.target,mx=+e.target.dataset.max||800,file=e.target.files[0];if(!file)return;
 const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas"),r=Math.min(mx/im.width,mx/im.height,1);c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext("2d").drawImage(im,0,0,c.width,c.height);let url=c.toDataURL("image/webp",.82);if(!url.startsWith("data:image/webp"))url=c.toDataURL("image/jpeg",.85);
  const h=document.getElementById(tg),pv=document.getElementById(tg+"_pv");if(h)h.value=url;if(pv){pv.src=url;pv.hidden=false}};im.src=rd.result};rd.readAsDataURL(file)});
document.addEventListener("change",e=>{if(!e.target.classList.contains("logoUp"))return;const target=e.target.dataset.target;const file=e.target.files[0];if(!file)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas"),sz=360,r=Math.min(sz/im.width,sz/im.height,1);c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext("2d").drawImage(im,0,0,c.width,c.height);let url;try{url=c.toDataURL("image/webp",.85)}catch(err){url=rd.result}if(!url.startsWith("data:image/webp"))url=c.toDataURL("image/png");S.data.settings[target]=url;save();render();toast(t("saved"))};im.src=rd.result};rd.readAsDataURL(file)});

/* modern refresh: header shadow on scroll + reveal-on-scroll */
(function(){const top=()=>document.querySelector(".top");addEventListener("scroll",()=>{const h=top();if(h)h.classList.toggle("scrolled",scrollY>8)},{passive:true});
 const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"}):null;
 const mark=()=>{const app=document.getElementById("app")||document.body;app.querySelectorAll("section.blk .sec-head, .mgrid>.card, .people>.card, .grid>.card, .fields>*, .tracks .track, .cta-band, .stats>div").forEach((el,i)=>{if(el.classList.contains("rv"))return;if(!io){return}el.classList.add("rv");el.style.transitionDelay=Math.min((i%6)*60,300)+"ms";io.observe(el)})};
 new MutationObserver(()=>requestAnimationFrame(mark)).observe(document.body,{childList:true,subtree:true});addEventListener("DOMContentLoaded",mark)})();
boot();
