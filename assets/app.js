/* ===== بانک سوالات آزمون DBA ، اپلیکیشن چندصفحه‌ای (دو زبانه FA/EN) ===== */
"use strict";

/* ---------- ابزارها ---------- */
const $ = s => document.querySelector(s);
const esc = s => { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- زبان و ترجمه ---------- */
let LANG = 'fa';
try { LANG = localStorage.getItem('dba-lang') || 'fa'; } catch (e) { }
const EN_CATS = (window.DBA_META && window.DBA_META.cats || []).map(c => c.en);
const I18N = {
  fa: {
    nav_home: '🏠 خانه', nav_cats: 'دسته‌بندی‌ها', nav_exam: 'آزمون',
    nav_search: 'جستجو', nav_upload: 'بارگذاری سوال', nav_about: 'درباره', nav_contact: 'تماس با ما',
    drawer_title: 'بانک سوالات آزمون DBA',
    brand_name: 'بانک سوالات DBA',
    dr_home: '🏠 صفحه اصلی', dr_cats: '🗂 همه دسته‌بندی‌ها', dr_exam: '📝 شروع آزمون',
    dr_search: '🔍 جستجو', dr_upload: '⬆️ بارگذاری سوال', dr_my: '📥 سوالات من', dr_about: 'ℹ️ درباره', dr_contact: '📞 تماس با ما',
    drawer_sec: 'دسته‌بندی‌ها',
    bn_home: 'خانه', bn_cats: 'دسته‌ها', bn_exam: 'آزمون', bn_search: 'جستجو', bn_upload: 'بارگذاری',
    foot_about_l1: 'همراه مطمین شما در مسیر قبولی آزمون دکتری مدیریت کسب‌وکار (DBA)',
    foot_about_l2: 'بانکی کامل از بیش از ۵۰۰۰ سوال تستی و تشریحی با پاسخ و توضیح، در ۲۱ حوزه تخصصی مدیریت؛ کاملاً رایگان، آفلاین‌پسند و همیشه در دسترس.',
    foot_quick: 'دسترسی سریع', fl_home: 'صفحه اصلی', fl_cats: 'دسته‌بندی‌ها',
    fl_exam: 'آزمون آنلاین', fl_search: 'جستجوی سوال', fl_upload: 'بارگذاری', fl_about: 'درباره ما', fl_contact: 'تماس با ما',
    foot_pop: 'دسته‌های پرطرفدار',
    credit_html: 'ساخته شده با ❤️ برای توسعه‌ آموزش در ایران توسط <a class="credit-link" href="https://amirmotefaker.ir/" target="_blank" rel="noopener">امیر متفکر</a>',
    modal_title: '⚠️ توجه', modal_body_default: 'آیا مطمئن هستید؟', modal_ok: 'تأیید', modal_cancel: 'انصراف',
    badge_mcq: 'چهارگزینه‌ای', badge_essay: 'تشریحی', badge_user: 'کاربر',
    show_answer: 'نمایش پاسخ صحیح', answer_is: 'پاسخ: گزینه', explanation: 'توضیح:',
    show_essay_answer: 'نمایش پاسخ تشریحی', del_q: '🗑 حذف این سوال', deleted_toast: 'سوال حذف شد',
    hero_h1: '🎯 بانک سوالات آزمون DBA',
    hero_sub: '۵۰۰۰ سوال چهارگزینه‌ای و تشریحی در ۲۱ دسته تخصصی ، با آزمون آنلاین تعاملی، پاسخ‌های دقیق و توضیح؛ از رهبری و مذاکره تا PMBOK7، PRINCE2، OKR و آینده‌پژوهی',
    cta_start: '📝 شروع آزمون', cta_browse: '🗂 مرور دسته‌ها', cta_upload: '⬆️ بارگذاری سوال',
    st_q: 'سوال', st_mcq: 'چهارگزینه‌ای', st_essay: 'تشریحی', st_cat: 'دسته‌بندی',
    feat_title: '✨ امکانات', feat_all: 'همه دسته‌ها ←', featured_title: '🔥 دسته‌های منتخب',
    f1_t: 'آزمون آنلاین هر دسته', f1_d: 'از هر دسته‌ای که بخواهید امتحان بدهید و در پایان، پاسخ صحیح و توضیح هر سوال را ببینید',
    f2_t: 'جستجوی هوشمند', f2_d: 'جستجو در متن سوالات، گزینه‌ها و پاسخ‌ها با پشتیبانی کامل فارسی',
    f3_t: 'بارگذاری سوال جدید', f3_d: 'سوالات خود را با عکس، PDF، Word یا متن بفرستید؛ بررسی تکراری خودکار انجام می‌شود',
    f4_t: 'حالت شب و موبایل', f4_d: 'طراحی کاملاً ریسپانسیو با حالت شب برای مطالعه راحت در هر شرایطی',
    card_exam: '📝 آزمون', card_review: 'مرور سوالات', qs_word: 'سوال', mcq_word: 'تستی', essay_word: 'تشریحی',
    cats_title: '🗂 همه دسته‌بندی‌ها', cats_hint: 'روی هر دسته کلیک کنید تا صفحه اختصاصی آن با متن کامل سوالات و پاسخ‌ها باز شود؛ یا مستقیم از همان دسته آزمون بدهید.',
    my_uploads: 'سوالات بارگذاری‌شده من', view: 'مشاهده',
    loading_data: '⏳ در حال بارگذاری بانک سوالات…',
    seg_all: 'همه', seg_mcq: 'تستی', seg_essay: 'تشریحی', more: 'نمایش بیشتر ↓',
    search_title: '🔍 جستجو در کل بانک سوالات', search_ph: 'مثلاً: BATNA، چابک، ریسک، هوش هیجانی…',
    search_hint: 'برای جستجو، حداقل چند حرف بنویسید…', results_for: '{n} نتیجه برای «{q}»',
    no_search_result: 'نتیجه‌ای پیدا نشد؛ عبارت کوتاه‌تری امتحان کنید',
    exam_setup: '📝 تنظیم آزمون', lbl_cat: '🗂 دسته‌بندی', opt_all: '🌍 همه دسته‌ها (ترکیبی)',
    opt_my: '⬆️ سوالات بارگذاری‌شده من ({n} تستی)', lbl_count: '🔢 تعداد سوال', n_qs: '{n} سوال',
    lbl_mode: '📖 حالت آزمون', mode_mcq: 'آزمون تستی (نمره‌دهی خودکار)', mode_essay: 'مرور تشریحی (نمایش پاسخ نمونه)',
    notice_end: '💡 در پایان آزمون، پاسخ صحیح و توضیح هر سوال نمایش داده می‌شود و می‌توانید همه را مرور کنید.',
    btn_start: '🚀 شروع آزمون', btn_loading: '⏳ در حال آماده‌سازی…', no_mcq_toast: 'این دسته سوال تستی ندارد', no_essay_toast: 'این دسته سوال تشریحی ندارد',
    q_of: 'سوال {i} از {n}', btn_quit: '✖ پایان', q_no: 'سوال {i}', review_no: 'مرور تشریحی ، سوال {i}',
    show_sample: '👁 نمایش پاسخ نمونه', btn_prev: '→ قبلی', btn_next: 'بعدی ←',
    btn_finish: '✅ پایان و مشاهده نتیجه', btn_done_review: '✅ پایان مرور', review_done_toast: 'مرور تمام شد ✔',
    quit_confirm: 'آزمون نیمه‌کاره رها شود؟ نتیجه‌ای ذخیره نخواهد شد.',
    unanswered: '{n} سوال بدون پاسخ است. با این حال آزمون را تمام می‌کنید؟',
    modal_yes: 'بله، نتیجه را نشان بده',
    msg_great: '🏆 عالی بود! آماده آزمون اصلی هستید.', msg_good: '💪 خوب بود؛ با مرور پاسخ‌ها بهتر می‌شوید.',
    msg_start: '🌱 تازه شروع کردید؛ پاسخ‌ها را مرور کنید و دوباره تلاش کنید.',
    chip_ok: '✅ صحیح: {n}', chip_bad: '❌ نادرست: {n}', chip_all: '📊 کل: {n}',
    btn_new_exam: '🔄 آزمون جدید', btn_print: '🖨 چاپ مرور', review_answers: '📖 مرور پاسخ‌ها',
    v_ok: '✓ صحیح', v_bad: '✗ نادرست', my_qs_short: 'سوالات من',
    upload_title: '⬆️ بارگذاری سوال و پاسخ',
    upload_hint: 'فایل سوالات خود را بفرستید؛ متن استخراج می‌شود، با بانک فعلی بررسی تکراری می‌شود و سوالات غیرتکراری در بخش «سوالات من» ذخیره می‌شوند و در آزمون‌ها هم استفاده می‌شوند.',
    drop_title: 'فایل را اینجا رها کنید یا کلیک کنید', drop_formats: 'متن، PDF، Word (docx) یا عکس (png/jpg)',
    fmt_txt: '📄 txt / md', fmt_pdf: '📕 pdf', fmt_docx: '📘 docx', fmt_img: '🖼 عکس (OCR فارسی)',
    or_write: 'یا متن سوالات را همین‌جا بنویسید/بچسبانید:',
    raw_ph: 'سوال ۱: ...&#10;الف) ...&#10;ب) ...&#10;...&#10;یا:&#10;س: متن سوال تشریحی&#10;ج: پاسخ نمونه',
    btn_analyze: '🔎 بررسی و تحلیل متن', opt_auto_cat: 'دسته‌بندی: خودکار/بدون دسته',
    no_text_toast: 'متنی برای تحلیل وارد نشده است', manual_source: 'متن دستی',
    ext_pdf: '📕 در حال استخراج متن از PDF…', ext_page: '📕 استخراج صفحه {p} از {n}…',
    ext_docx: '📘 در حال استخراج متن از Word…',
    ext_img: '🖼 در حال پردازش تصویر (OCR فارسی)… بار اول ممکن است کمی طول بکشد.',
    ext_ocr: '🖼 در حال تشخیص متن از تصویر… {p}٪',
    bad_format: 'فرمت فایل پشتیبانی نمی‌شود',
    fail_msg: '⚠️ پردازش فایل ناموفق بود ({err}).<br>اگر آفلاین هستید یا CDN در دسترس نیست، متن را دستی در کادر پایین بچسبانید.',
    no_structure: '⚠️ ساختار سوال/پاسخ در متن شناسایی نشد.<br>قالب پیشنهادی: هر سوال با شماره شروع شود و گزینه‌ها با «الف) ب) ج) د)» یا پاسخ با «ج:» مشخص شود.<br>می‌توانید متن بالا را ویرایش کنید و دوباره «بررسی» بزنید.',
    analyzed: '✅ تحلیل انجام شد ، منبع: <b>{src}</b><br>{m} سوال تستی و {e} سوال تشریحی شناسایی شد. در حال بررسی تکراری…',
    report_title: '📋 گزارش بررسی تکراری', chip_new: '🆕 غیرتکراری: {n}', chip_dup: '♻️ تکراری: {n}',
    tag_dup: 'تکراری', tag_new: 'جدید', similar_to: 'شبیه به سوال موجود: «{q}…» ({p}٪ شباهت)',
    btn_save: '💾 ذخیره {n} سوال جدید در سایت', btn_send_gh: '📮 ارسال برای انتشار در بانک اصلی',
    notice_saved: '💾 سوالات ذخیره‌شده در همین مرورگر نگهداری می‌شوند و بلافاصله در آزمون‌ها و جستجو ظاهر می‌شوند. برای درج در نسخه اصلی سایت، از دکمه «ارسال برای انتشار» استفاده کنید تا پیام آماده برای صاحب بانک ساخته شود.',
    saved_toast: '{n} سوال جدید ذخیره شد ✔', saved_status: '✅ {n} سوال ذخیره شد. <a href="my.html">مشاهده سوالات من ←</a>',
    default_exp: 'پاسخ این سوال توسط کاربر ارسال شده است.', no_answer: 'پاسخی برای این سوال ثبت نشده است.',
    my_title: '⬆️ سوالات بارگذاری‌شده من', my_empty: 'هنوز سوالی بارگذاری نکرده‌اید. <a href="upload.html">همین حالا شروع کنید ←</a>',
    no_cat: 'بدون دسته',
    about_title: 'ℹ️ درباره بانک سوالات آزمون DBA',
    about_p1: 'این بانک برای داوطلبان آزمون DBA (دکتری مدیریت کسب‌وکار) گردآوری شده است: بیش از {q} سوال چهارگزینه‌ای و تشریحی در {c} دسته تخصصی، همراه با پاسخ و توضیح. پاسخ‌های تشریحی «پاسخ پیشنهادی» هستند و بر اساس متون مرجع هر حوزه تدوین شده‌اند.',
    about_p2: 'سوالات تشریحی مذاکره از نمونه سوالات کلاس مذاکره دانشجویان DBA دانشکده مدیریت دانشگاه تهران (استاد دکتر مزیار میر) است؛ سوالات چهارگزینه‌ای منابع انسانی از نمونه سوالات رایگان ایران‌عرضه؛ بقیه سوالات بر اساس متون مرجع (کوتر، پورتر، کاتلر، سنگه، اورلیش، PMBOK و PRINCE2 رسمی، دوئر و…) تدوین شده‌اند.',
    about_notice: '🗳 می‌توانید با دکمه «بارگذاری سوال»، سوالات خود را (با عکس، PDF، Word یا متن) بفرستید؛ پس از بررسی تکراری بودن، به بانک اضافه خواهند شد.',
    about_link_contact: 'برای ارتباط مستقیم، پیشنهاد سوال یا گزارش خطا به صفحه «تماس با ما» بروید ←',
    about_link_dba: 'راهنمای صفر تا صد DBA ←',
    about_hero_t: 'مسیر قبولی DBA، ساده و مطمئن',
    about_hero_p: 'بانکی آزاد و در دسترس از سوالات آزمون دکتری مدیریت کسب‌وکار (DBA) ، ساخته‌شده برای داوطلبانی که می‌خواهند با تمرین واقعی آماده شوند؛ نه صرفاً خواندن.',
    about_st_q: 'سوال', about_st_c: 'دسته تخصصی', about_st_f: 'رایگان', about_st_d: 'روز در هفته به‌روزرسانی',
    about_m1_t: 'تمرین‌محور', about_m1_p: 'آزمون آنلاین تعاملی با نمره‌دهی خودکار؛ پاسخ و توضیح هر سوال در پایان آزمون',
    about_m2_t: 'بر پایه منابع معتبر', about_m2_p: 'سوالات بر اساس متون مرجع (کوتر، پورتر، کاتلر، سنگه، اورلیش، PMBOK و PRINCE2 و…) تدوین شده‌اند',
    about_m3_t: 'آفلاین‌پسند', about_m3_p: 'طراحی سبک و ریسپانسیو با حالت شب ، در هر شرایطی و روی هر دستگاهی قابل مطالعه',
    about_m4_t: 'مشارکت داوطلب‌ها', about_m4_p: 'هر کس می‌تواند سوال بفرستد؛ بررسی تکراری خودکار قبل از انتشار انجام می‌شود',
    about_j_title: 'مسیر ما چطور شکل گرفت؟',
    about_j1_t: 'گردآوری منابع', about_j1_p: 'بررسی متون مرجع و نمونه سوالات معتبر حوزه DBA و انتخاب ۲۱ حوزه تخصصی',
    about_j2_t: 'تدوین و راستی‌آزمایی', about_j2_p: 'تدوین ۵۰۰۰ سوال تستی و تشریحی با پاسخ پیشنهادی و توضیح',
    about_j3_t: 'ساخت پلتفرم', about_j3_p: 'ساخت وب‌سایت و اپ اندروید با آزمون آنلاین، جستجو و حالت شب ، کاملاً رایگان',
    about_j4_t: 'رشد مشارکتی', about_j4_p: 'امکان بارگذاری سوال توسط داوطلبان و به‌روزرسانی مستمر بانک',
    /* ---------- صفحه تماس با ما ---------- */
    contact_hero_t: '📞 تماس با ما',
    contact_hero_p: 'برای پیشنهاد سوال جدید، گزارش خطا، همکاری یا هر سوال دیگری ، از هر راهی که راحت‌تر هستید با ما در ارتباط باشید؛ معمولاً سریع پاسخ می‌دهیم.',
    ct_phone_t: 'تلفن', ct_phone_s: 'شنبه تا پنجشنبه، ۹ تا ۱۸',
    ct_wa_t: 'واتس‌اپ', ct_wa_s: 'گفتگوی مستقیم',
    ct_tg_t: 'تلگرام', ct_tg_s: 'سریع‌ترین راه ارتباطی',
    ct_ig_t: 'اینستاگرام', ct_ig_s: 'پشت‌صحنه و نکات آموزشی',
    ct_li_t: 'لینکدین', ct_li_s: 'شبکه حرفه‌ای',
    ct_gh_t: 'گیت‌هاب', ct_gh_s: 'کد منبع پروژه',
    ct_x_t: 'توییتر (X)', ct_x_s: 'اطلاع‌رسانی‌های سریع',
    ct_fb_t: 'فیسبوک', ct_fb_s: 'صفحه رسمی',
    /* ---------- راهنمای صفر تا صد DBA ---------- */
    nav_dba: 'DBA', dr_dba: '🎓 راهنمای DBA', fl_dba: 'راهنمای DBA',
    dba_kicker: 'راهنمای جامع و تصویری',
    dba_hero_t: 'DBA چیست؟ صفر تا صد دکتری مدیریت کسب‌وکار',
    dba_hero_p: 'Doctor of Business Administration؛ دکتری حرفه‌ای مدیریت کسب‌وکار برای مدیرانی که می‌خواهند مسئله واقعی سازمانشان را با پژوهش کاربردی حل کنند، نه فقط مطالعه.',
    dba_st1_v: '۵۰۰۰+', dba_st1_l: 'سوال تمرینی',
    dba_st2_v: '۲۱', dba_st2_l: 'حوزه تخصصی',
    dba_st3_v: '۱۰۰٪', dba_st3_l: 'رایگان',
    dba_glance_t: 'DBA در یک نگاه',
    dba_g1_t: 'مدرک حرفه‌ای', dba_g1_p: 'بالاترین مدرک حرفه‌ای مدیریت؛ هم‌تراز PhD اما با تمرکز بر عمل اجرایی',
    dba_g2_t: 'پژوهش کاربردی', dba_g2_p: 'حل یک مسئله واقعی صنعت با روش علمی و ارائه راه‌حل قابل اجرا',
    dba_g3_t: '۳ تا ۵ سال', dba_g3_p: 'طول معمول دوره در کنار اشتغال مدیریتی',
    dba_g4_t: 'ویژه مدیران', dba_g4_p: 'طراحی‌شده برای مدیران ارشد و رهبران سازمانی شاغل',
    dba_map_t: 'نقشه راه صفر تا صد DBA', dba_map_p: 'شش گام اصلی مسیر، از تصمیم اولیه تا اخذ مدرک',
    dba_s1_t: 'شناخت مسیر', dba_s1_p: 'درک تفاوت DBA با PhD و MBA و تعیین هدف حرفه‌ای',
    dba_s2_t: 'شرایط و آزمون', dba_s2_p: 'مدرک کارشناسی ارشد یا MBA، آزمون ورودی و مصاحبه',
    dba_s3_t: 'دروس دوره', dba_s3_p: 'روش پژوهش و دروس تخصصی مدیریت در ترم‌های نخست',
    dba_s4_t: 'آزمون جامع', dba_s4_p: 'قبولی در امتحان جامع پیش از شروع رساله',
    dba_s5_t: 'رساله کاربردی', dba_s5_p: 'پژوهش روی یک مسئله واقعی کسب‌وکار و دفاع نهایی',
    dba_s6_t: 'اخذ مدرک', dba_s6_p: 'دکترای DBA و به‌کارگیری نتایج در سازمان و صنعت',
    dba_what_t: 'DBA دقیقاً چیست؟',
    dba_what_p1: 'DBA بالاترین مدرک حرفه‌ای مدیریت کسب‌وکار است که بر پژوهش کاربردی تمرکز دارد؛ داوطلب یک مسئله واقعی از سازمان یا صنعت خود را انتخاب می‌کند و با روش‌های علمی، راه‌حل قابل اجرا برای آن ارائه می‌دهد.',
    dba_what_p2: 'برخلاف PhD که بر تولید نظریه متمرکز است، DBA پلی است بین دانش مدیریت و عمل اجرایی؛ به همین دلیل گزینه اصلی مدیران ارشد و رهبران سازمانی محسوب می‌شود.',
    dba_donut_t: 'ترکیب تقریبی دروس دوره', dba_donut_sub: 'در ۳ بخش',
    dba_dg1: 'مدیریت و رهبری', dba_dg1p: '۷۰٪',
    dba_dg2: 'روش پژوهش و تحلیل داده', dba_dg2p: '۱۸٪',
    dba_dg3: 'حوزه تخصصی انتخابی', dba_dg3p: '۱۲٪',
    dba_cmp_t: 'مقایسه DBA، PhD و MBA', dba_cmp_sub: 'سه مسیر، سه هدف کاملاً متفاوت؛ کدام یک مال شماست؟',
    dba_cl1: 'هدف', dba_cl2: 'پژوهش', dba_cl3: 'مخاطب', dba_cl4: 'مسیر شغلی',
    dba_A_t: 'DBA', dba_A_b: 'انتخاب مدیران ارشد',
    dba_A1: 'حل مسئله واقعی کسب‌وکار', dba_A2: 'کاربردی و میدانی', dba_A3: 'مدیران با تجربه (۱۰+ سال)', dba_A4: 'رهبری ارشد و مشاوره',
    dba_B_t: 'PhD مدیریت',
    dba_B1: 'تولید نظریه و دانش جدید', dba_B2: 'بنیادی و دانشگاهی', dba_B3: 'داوطلبان جوان در مسیر دانشگاهی', dba_B4: 'عضویت هیئت‌علمی',
    dba_C_t: 'MBA',
    dba_C1: 'مهارت‌های مدیریتی عملی', dba_C2: 'آموزشی، بدون رساله', dba_C3: 'مدیران در حال رشد', dba_C4: 'ارتقای مدیریت میانی',
    dba_bars_t: 'پرکاربردترین حوزه‌های رساله DBA', dba_bars_p: 'سهم تقریبی موضوعات رساله در برنامه‌های DBA دنیا؛ رهبری و رفتار سازمانی پیشتاز است.',
    dba_ch1: 'رهبری و رفتار سازمانی', dba_ch2: 'راهبرد و تحول دیجیتال', dba_ch3: 'کارآفرینی و نوآوری',
    dba_ch4: 'مالی و تحلیل داده', dba_ch5: 'بازاریابی و رفتار مصرف‌کننده',
    dba_refs_t: 'ریفرنس‌های جهانی', dba_refs_p: 'منابع معتبر بین‌المللی برای بررسی عمیق‌تر برنامه‌های DBA و رتبه‌بندی دانشکده‌ها.',
    dba_r1_t: 'Harvard Business Review', dba_r1_p: 'تحلیل‌های مدیریت روز؛ مرجع تقویت تفکر مدیریتی سطح دکتری', dba_r1_u: 'https://hbr.org/',
    dba_r2_t: 'AACSB', dba_r2_p: 'نهاد اعتباربخشی بین‌المللی دانشکده‌های مدیریت؛ استاندارد کیفیت برنامه‌های DBA', dba_r2_u: 'https://www.aacsb.edu/',
    dba_r3_t: 'QS Rankings', dba_r3_p: 'رتبه‌بندی جهانی دانشکده‌های کسب‌وکار و برنامه‌های دکتری', dba_r3_u: 'https://www.topuniversities.com/',
    dba_r4_t: 'ACBSP', dba_r4_p: 'نهاد اعتباربخشی حرفه‌ای مدارس کسب‌وکار در سطح جهانی', dba_r4_u: 'https://www.acbsp.org/',
    dba_cta_t: 'آماده‌ای گام بعدی را برداری؟',
    dba_cta_p: 'با بانک ۵۰۰۰ سوالی ما برای آزمون‌های DBA تمرین کن؛ رایگان، بدون ثبت‌نام و با پاسخ و توضیح کامل.',
    dba_cta_b1: '📝 شروع آزمون', dba_cta_b2: '🗂 مرور دسته‌ها',
    fa_note: 'ℹ️ English translation is in progress; some questions may still appear in Persian.'
  },
  en: {
    nav_home: '🏠 Home', nav_cats: 'Categories', nav_exam: 'Exam',
    nav_search: 'Search', nav_upload: 'Upload', nav_about: 'About', nav_contact: 'Contact us',
    drawer_title: 'DBA Exam Bank',
    brand_name: 'DBA Exam Bank',
    dr_home: '🏠 Home', dr_cats: '🗂 All categories', dr_exam: '📝 Start exam',
    dr_search: '🔍 Search', dr_upload: '⬆️ Upload questions', dr_my: '📥 My questions', dr_about: 'ℹ️ About', dr_contact: '📞 Contact us',
    drawer_sec: 'CATEGORIES',
    bn_home: 'Home', bn_cats: 'Cats', bn_exam: 'Exam', bn_search: 'Search', bn_upload: 'Upload',
    foot_about_l1: 'Your trusted companion on the road to passing the DBA exam',
    foot_about_l2: 'A complete bank of over 5,000 MCQ and essay questions with answers and explanations across 21 specialized management areas; completely free, offline-friendly and always available.',
    foot_quick: 'Quick links', fl_home: 'Home', fl_cats: 'Categories',
    fl_exam: 'Online exam', fl_search: 'Search', fl_upload: 'Upload', fl_about: 'About us', fl_contact: 'Contact us',
    foot_pop: 'Popular categories',
    credit_html: 'Made with ❤️ for the advancement of education in Iran by <a class="credit-link" href="https://amirmotefaker.ir/" target="_blank" rel="noopener">Amir Motefaker</a>',
    modal_title: '⚠️ Notice', modal_body_default: 'Are you sure?', modal_ok: 'OK', modal_cancel: 'Cancel',
    badge_mcq: 'MCQ', badge_essay: 'Essay', badge_user: 'User',
    show_answer: 'Show correct answer', answer_is: 'Answer: option', explanation: 'Explanation:',
    show_essay_answer: 'Show sample answer', del_q: '🗑 Delete this question', deleted_toast: 'Question deleted',
    hero_h1: '🎯 DBA Exam Bank',
    hero_sub: 'Over 5,000 MCQ & essay questions in 21 specialized categories ، with an interactive online exam, accurate answers and explanations; from leadership and negotiation to PMBOK7, PRINCE2, OKR and futures studies',
    cta_start: '📝 Start exam', cta_browse: '🗂 Browse categories', cta_upload: '⬆️ Upload question',
    st_q: 'Questions', st_mcq: 'MCQ', st_essay: 'Essay', st_cat: 'Categories',
    feat_title: '✨ Features', feat_all: 'All categories ←', featured_title: '🔥 Featured categories',
    f1_t: 'Online exam per category', f1_d: 'Take an exam from any category and review the correct answer and explanation of every question at the end',
    f2_t: 'Smart search', f2_d: 'Search across question texts, options and answers with full Persian support',
    f3_t: 'Upload new questions', f3_d: 'Send your questions as image, PDF, Word or text; automatic duplicate checking',
    f4_t: 'Dark mode & mobile', f4_d: 'Fully responsive design with dark mode for comfortable studying anywhere',
    card_exam: '📝 Exam', card_review: 'Review questions', qs_word: 'questions', mcq_word: 'MCQ', essay_word: 'essay',
    cats_title: '🗂 All categories', cats_hint: 'Click any category to open its dedicated page with the full question text and answers ، or take an exam from it directly.',
    my_uploads: 'My uploaded questions', view: 'View',
    loading_data: '⏳ Loading the question bank…',
    seg_all: 'All', seg_mcq: 'MCQ', seg_essay: 'Essay', more: 'Show more ↓',
    search_title: '🔍 Search the whole bank', search_ph: 'e.g. BATNA, agility, risk, emotional intelligence…',
    search_hint: 'Type at least a few letters to search…', results_for: '{n} results for “{q}”',
    no_search_result: 'No results found; try a shorter phrase',
    exam_setup: '📝 Exam setup', lbl_cat: '🗂 Category', opt_all: '🌍 All categories (combined)',
    opt_my: '⬆️ My uploaded questions ({n} MCQ)', lbl_count: '🔢 Number of questions', n_qs: '{n} questions',
    lbl_mode: '📖 Exam mode', mode_mcq: 'MCQ exam (auto scoring)', mode_essay: 'Essay review (show sample answers)',
    notice_end: '💡 At the end of the exam, the correct answer and explanation of each question are shown for review.',
    btn_start: '🚀 Start exam', btn_loading: '⏳ Preparing…', no_mcq_toast: 'This category has no MCQ questions', no_essay_toast: 'This category has no essay questions',
    q_of: 'Question {i} of {n}', btn_quit: '✖ End', q_no: 'Question {i}', review_no: 'Essay review ، question {i}',
    show_sample: '👁 Show sample answer', btn_prev: '← Previous', btn_next: 'Next →',
    btn_finish: '✅ Finish & see result', btn_done_review: '✅ Finish review', review_done_toast: 'Review finished ✔',
    quit_confirm: 'Leave the exam unfinished? No result will be saved.',
    unanswered: '{n} questions are unanswered. Finish the exam anyway?',
    modal_yes: 'Yes, show my result',
    msg_great: '🏆 Excellent! You are ready for the real exam.', msg_good: '💪 Good job; reviewing the answers will make you better.',
    msg_start: '🌱 Just getting started; review the answers and try again.',
    chip_ok: '✅ Correct: {n}', chip_bad: '❌ Wrong: {n}', chip_all: '📊 Total: {n}',
    btn_new_exam: '🔄 New exam', btn_print: '🖨 Print review', review_answers: '📖 Review answers',
    v_ok: '✓ Correct', v_bad: '✗ Wrong', my_qs_short: 'My questions',
    upload_title: '⬆️ Upload questions & answers',
    upload_hint: 'Send your question file; the text is extracted, checked for duplicates against the bank, and unique questions are saved in “My questions” and used in exams.',
    drop_title: 'Drop a file here or click to browse', drop_formats: 'Text, PDF, Word (docx) or image (png/jpg)',
    fmt_txt: '📄 txt / md', fmt_pdf: '📕 pdf', fmt_docx: '📘 docx', fmt_img: '🖼 image (Persian OCR)',
    or_write: 'Or type/paste your questions here:',
    raw_ph: 'Question 1: ...&#10;A) ...&#10;B) ...&#10;...&#10;or:&#10;Q: essay question text&#10;A: sample answer',
    btn_analyze: '🔎 Analyze text', opt_auto_cat: 'Category: auto / none',
    no_text_toast: 'No text entered for analysis', manual_source: 'Manual text',
    ext_pdf: '📕 Extracting text from PDF…', ext_page: '📕 Extracting page {p} of {n}…',
    ext_docx: '📘 Extracting text from Word…',
    ext_img: '🖼 Processing image (Persian OCR)… the first run may take a while.',
    ext_ocr: '🖼 Recognizing text from image… {p}%',
    bad_format: 'Unsupported file format',
    fail_msg: '⚠️ File processing failed ({err}).<br>If you are offline or the CDN is unreachable, paste the text manually in the box below.',
    no_structure: '⚠️ No question/answer structure detected in the text.<br>Suggested format: start each question with a number and mark options with “A) B) C) D)” or answers with “A:”.<br>You can edit the text above and click “Analyze” again.',
    analyzed: '✅ Analysis done ، source: <b>{src}</b><br>{m} MCQ and {e} essay questions detected. Checking for duplicates…',
    report_title: '📋 Duplicate check report', chip_new: '🆕 Unique: {n}', chip_dup: '♻️ Duplicates: {n}',
    tag_dup: 'Duplicate', tag_new: 'New', similar_to: 'Similar to an existing question: “{q}…” ({p}% similarity)',
    btn_save: '💾 Save {n} new questions', btn_send_gh: '📮 Submit for inclusion in the main bank',
    notice_saved: '💾 Saved questions are stored in this browser and immediately appear in exams and search. To add them to the main site, use “Submit” to prepare a message for the bank owner.',
    saved_toast: '{n} new questions saved ✔', saved_status: '✅ {n} questions saved. <a href="my.html">View my questions ←</a>',
    default_exp: 'This answer was submitted by a user.', no_answer: 'No answer recorded for this question.',
    my_title: '⬆️ My uploaded questions', my_empty: 'You have not uploaded any questions yet. <a href="upload.html">Start now ←</a>',
    no_cat: 'No category',
    about_title: 'ℹ️ About DBA Exam Bank',
    about_p1: 'This bank was compiled for DBA (Doctor of Business Administration) candidates: over {q} MCQ and essay questions in {c} specialized categories, with answers and explanations. Essay answers are “suggested answers” based on the reference literature of each field.',
    about_p2: 'The negotiation essay questions come from the negotiation class of DBA students at the University of Tehran Faculty of Management (Prof. Maziar Mir); the HR MCQs come from free sample questions of IranArzeh; the rest were compiled from reference works (Drucker, Porter, Kotler, Senge, Ulrich, official PMBOK & PRINCE2, Dweer, etc.). Questions themselves are in Persian.',
    about_notice: '🗳 You can send your own questions (image, PDF, Word or text) via the “Upload” button; after a duplicate check they will be added to the bank.',
    about_link_contact: 'For direct contact, question suggestions or error reports, visit the “Contact us” page ←',
    about_link_dba: 'The zero-to-one-hundred DBA guide ←',
    about_hero_t: 'A clear, confident path to the DBA exam',
    about_hero_p: 'A free, open question bank for the Doctor of Business Administration (DBA) exam ، built for candidates who prepare through real practice, not just reading.',
    about_st_q: 'Questions', about_st_c: 'Categories', about_st_f: 'Free', about_st_d: 'days a week updated',
    about_m1_t: 'Practice-first', about_m1_p: 'Interactive online exam with automatic scoring; the answer and explanation of every question is revealed at the end',
    about_m2_t: 'Reference-based', about_m2_p: 'Questions compiled from reference works (Drucker, Porter, Kotler, Senge, Ulrich, PMBOK & PRINCE2, etc.)',
    about_m3_t: 'Offline-friendly', about_m3_p: 'Lightweight, responsive design with dark mode ، study anywhere, on any device',
    about_m4_t: 'Community-driven', about_m4_p: 'Anyone can submit questions; an automatic duplicate check runs before publication',
    about_j_title: 'How the project grew',
    about_j1_t: 'Collecting sources', about_j1_p: 'Reviewing reference texts and sample DBA questions, selecting 21 specialized areas',
    about_j2_t: 'Compiling & verifying', about_j2_p: 'Writing 5,000 MCQ and essay questions with suggested answers and explanations',
    about_j3_t: 'Building the platform', about_j3_p: 'Building the website and Android app with online exam, search and dark mode ، entirely free',
    about_j4_t: 'Community growth', about_j4_p: 'Candidate-submitted questions and continuous bank updates',
    /* ---------- Contact page ---------- */
    contact_hero_t: '📞 Contact us',
    contact_hero_p: 'For new question suggestions, error reports, collaboration or anything else ، reach us through whichever channel you prefer; we usually reply quickly.',
    ct_phone_t: 'Phone', ct_phone_s: 'Saturday–Thursday, 9:00–18:00',
    ct_wa_t: 'WhatsApp', ct_wa_s: 'Direct chat',
    ct_tg_t: 'Telegram', ct_tg_s: 'Fastest way to reach us',
    ct_ig_t: 'Instagram', ct_ig_s: 'Behind the scenes & tips',
    ct_li_t: 'LinkedIn', ct_li_s: 'Professional network',
    ct_gh_t: 'GitHub', ct_gh_s: 'Project source code',
    ct_x_t: 'Twitter (X)', ct_x_s: 'Quick updates',
    ct_fb_t: 'Facebook', ct_fb_s: 'Official page',
    /* ---------- DBA zero-to-one-hundred guide ---------- */
    nav_dba: 'DBA', dr_dba: '🎓 DBA guide', fl_dba: 'DBA guide',
    dba_kicker: 'The complete visual guide',
    dba_hero_t: 'What is a DBA? The zero-to-one-hundred guide',
    dba_hero_p: 'Doctor of Business Administration; a professional doctorate for managers who want to solve real organizational problems through applied research, not just reading.',
    dba_st1_v: '5,000+', dba_st1_l: 'practice questions',
    dba_st2_v: '21', dba_st2_l: 'specialized areas',
    dba_st3_v: '100%', dba_st3_l: 'free',
    dba_glance_t: 'DBA at a glance',
    dba_g1_t: 'Professional degree', dba_g1_p: 'The highest professional management degree; PhD-equivalent but focused on executive practice',
    dba_g2_t: 'Applied research', dba_g2_p: 'Solving a real industry problem with scientific methods and an implementable solution',
    dba_g3_t: '3 to 5 years', dba_g3_p: 'The usual duration alongside a managerial job',
    dba_g4_t: 'For executives', dba_g4_p: 'Designed for senior managers and organizational leaders',
    dba_map_t: 'The DBA roadmap', dba_map_p: 'Six key steps from the first decision to graduation',
    dba_s1_t: 'Know the path', dba_s1_p: 'Understanding DBA vs. PhD vs. MBA and defining your career goal',
    dba_s2_t: 'Requirements & admission', dba_s2_p: 'A Master’s/MBA degree, entrance exam and interview',
    dba_s3_t: 'Coursework', dba_s3_p: 'Research methods and specialized management courses in the first terms',
    dba_s4_t: 'Comprehensive exam', dba_s4_p: 'Passing the comprehensive exam before starting the dissertation',
    dba_s5_t: 'Applied dissertation', dba_s5_p: 'Researching a real business problem and the final defense',
    dba_s6_t: 'Graduation', dba_s6_p: 'Earning the DBA and applying the findings in industry',
    dba_what_t: 'What exactly is a DBA?',
    dba_what_p1: 'The DBA is the highest professional degree in business administration, focused on applied research: the candidate picks a real problem from their organization or industry and develops an implementable, evidence-based solution.',
    dba_what_p2: 'Unlike a PhD, which centers on theory-building, the DBA bridges management science and executive practice; that is why it is the top choice for senior managers and organizational leaders.',
    dba_donut_t: 'Approximate course mix', dba_donut_sub: 'in 3 parts',
    dba_dg1: 'Management & leadership', dba_dg1p: '70%',
    dba_dg2: 'Research methods & analytics', dba_dg2p: '18%',
    dba_dg3: 'Elective specialization', dba_dg3p: '12%',
    dba_cmp_t: 'DBA vs. PhD vs. MBA', dba_cmp_sub: 'Three paths, three very different goals; which one is yours?',
    dba_cl1: 'Goal', dba_cl2: 'Research', dba_cl3: 'Audience', dba_cl4: 'Career path',
    dba_A_t: 'DBA', dba_A_b: 'Top executives’ choice',
    dba_A1: 'Solve a real business problem', dba_A2: 'Applied and field-based', dba_A3: 'Experienced managers (10+ years)', dba_A4: 'Senior leadership and consulting',
    dba_B_t: 'PhD in Management',
    dba_B1: 'Build new theory and knowledge', dba_B2: 'Fundamental and academic', dba_B3: 'Young candidates on an academic path', dba_B4: 'Faculty positions',
    dba_C_t: 'MBA',
    dba_C1: 'Practical management skills', dba_C2: 'Taught, no dissertation', dba_C3: 'Growing managers', dba_C4: 'Middle-management advancement',
    dba_bars_t: 'Most common DBA dissertation areas', dba_bars_p: 'Approximate share of dissertation topics across global DBA programs; leadership and organizational behavior lead.',
    dba_ch1: 'Leadership & organizational behavior', dba_ch2: 'Strategy & digital transformation', dba_ch3: 'Entrepreneurship & innovation',
    dba_ch4: 'Finance & analytics', dba_ch5: 'Marketing & consumer behavior',
    dba_refs_t: 'Global references', dba_refs_p: 'Trusted international sources for a deeper look at DBA programs and business-school rankings.',
    dba_r1_t: 'Harvard Business Review', dba_r1_p: 'Daily management analysis; the reference for DBA-level managerial thinking', dba_r1_u: 'https://hbr.org/',
    dba_r2_t: 'AACSB', dba_r2_p: 'The international accreditation body for business schools; the quality standard for DBA programs', dba_r2_u: 'https://www.aacsb.edu/',
    dba_r3_t: 'QS Rankings', dba_r3_p: 'Global rankings of business schools and doctoral programs', dba_r3_u: 'https://www.topuniversities.com/',
    dba_r4_t: 'ACBSP', dba_r4_p: 'A global professional accreditation body for business schools', dba_r4_u: 'https://www.acbsp.org/',
    dba_cta_t: 'Ready for the next step?',
    dba_cta_p: 'Practice for DBA exams with our 5,000-question bank; free, no sign-up, with full answers and explanations.',
    dba_cta_b1: '📝 Start an exam', dba_cta_b2: '🗂 Browse categories',
    fa_note: 'ℹ️ Note: Questions, options and explanations are in Persian ، the interface is bilingual.'
  }
};
function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) != null ? I18N[LANG][key] : (I18N.fa[key] != null ? I18N.fa[key] : key);
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
const num = n => { const s = String(n); return LANG === 'fa' ? s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : s; };
const catName = c => LANG === 'fa' ? c.name : (c.en || EN_CATS[c.id != null ? c.id : c.i] || c.name);
/* متن‌های per-lang سوال: en = {q,o,x} برای تستی و {q,a} برای تشریحی */
const qQ = it => LANG === 'en' && it.en && it.en.q ? it.en.q : it.q;
const qO = it => LANG === 'en' && it.en && it.en.o ? it.en.o : it.opts;
const qX = it => LANG === 'en' && it.en && it.en.x ? it.en.x : (it.exp || '');
const qA = it => LANG === 'en' && it.en && it.en.a ? it.en.a : (it.a || '');
function attachEN() {
  if (!window.DBA_DATA_EN || !DB) return;
  window.DBA_DATA_EN.cats.forEach((c, i) => {
    const d = DB.cats[i]; if (!d) return;
    (c.m || []).forEach((e, j) => { if (d.mcq[j]) d.mcq[j].en = e; });
    (c.e || []).forEach((e, j) => { if (d.essay[j]) d.essay[j].en = e; });
  });
}
function ensureEN(cb) {
  if (window.DBA_DATA_EN) { attachEN(); cb(); return; }
  const s = document.createElement('script'); s.src = 'assets/data-en.js';
  s.onload = () => { attachEN(); cb(); };
  s.onerror = () => cb();
  document.head.appendChild(s);
}
const optLetter = i => LANG === 'fa' ? ['۱', '۲', '۳', '۴'][i] : String(i + 1);
const langNote = () => LANG === 'en' ? `<div class="lang-note">${t('fa_note')}</div>` : '';

function setLang(l) {
  LANG = l;
  try { localStorage.setItem('dba-lang', l); } catch (e) { }
  document.documentElement.lang = l === 'fa' ? 'fa' : 'en';
  document.documentElement.dir = l === 'fa' ? 'rtl' : 'ltr';
  const lb = $('#langBtn'); if (lb) lb.textContent = l === 'fa' ? 'EN' : 'فا';
  closeDrawer();
  if (l === 'en' && DB && !window.DBA_DATA_EN) ensureEN(() => { applyI18n(); rerender(); });
  else { applyI18n(); rerender(); }
}
const PAGES_TITLES = {
  'index.html': ['بانک سوالات آزمون DBA ، ۵۰۰۰ سوال در ۲۱ دسته با آزمون آنلاین رایگان', 'DBA Exam Bank ، 5,000 Questions in 21 Categories with Free Online Exam'],
  'cats.html': ['همه دسته‌بندی‌های بانک سوالات DBA ، ۲۱ دسته تخصصی با سوال و پاسخ', 'All Question Categories ، 21 Specialized DBA Categories with Answers'],
  'exam.html': ['آزمون آنلاین DBA ، آزمون تستی و مرور تشریحی از ۲۱ دسته', 'Online DBA Exam ، MCQ Test & Essay Review from 21 Categories'],
  'search.html': ['جستجو در ۵۰۰۰ سوال بانک DBA', 'Search 5,000 DBA Bank Questions'],
  'upload.html': ['بارگذاری سوال جدید ، بانک سوالات آزمون DBA', 'Upload a New Question ، DBA Exam Bank'],
  'my.html': ['سوالات بارگذاری‌شده من ، بانک سوالات آزمون DBA', 'My Uploaded Questions ، DBA Exam Bank'],
  'about.html': ['درباره بانک سوالات آزمون DBA ، منابع و دقت پاسخ‌ها', 'About the DBA Exam Bank ، Sources & Answer Accuracy'],
  'contact.html': ['تماس با ما ، بانک سوالات آزمون DBA', 'Contact Us ، DBA Exam Bank'],
  'dba.html': ['DBA چیست؟ صفر تا صد دکتری مدیریت کسب‌وکار ، بانک سوالات آزمون DBA', 'What is a DBA? The Zero-to-Hundred Guide ، DBA Exam Bank'],
};
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-ci]').forEach(el => {
    const c = DBM.cats[+el.dataset.ci]; if (!c) return;
    const n = c.nmcq + c.nessay;
    const nm = esc(catName(c));
    if (el.hasAttribute('data-plain')) el.textContent = nm;
    else if (el.closest('.site-footer')) el.textContent = LANG === 'fa' ? (c.sh || c.name) : (c.se || c.en || c.name);
    else el.innerHTML = `${c.emoji} ${nm}<span class="cnt">${num(n)}</span>`;
  });
  document.querySelectorAll('[data-cnt]').forEach(el => { el.textContent = num(el.dataset.cnt); });
  const cr = $('#creditLine'); if (cr) cr.innerHTML = t('credit_html');
  const pg = location.pathname.split('/').pop() || 'index.html';
  const ttl = PAGES_TITLES[pg];
  if (ttl) document.title = LANG === 'fa' ? ttl[0] : ttl[1];
}

/* نرمال‌سازی متن فارسی برای جستجو و تکراری‌سنجی */
function normTxt(s) {
  s = (s || '')
    .replace(/[\u200c\u0640]/g, ' ')
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[ۀهٔ]/g, 'ه')
    .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ').trim();
  return s;
}
function gramTokens(s, n = 3) {
  const w = normTxt(s).split(' ').filter(x => x.length > 1);
  const set = new Set();
  for (let i = 0; i <= w.length - n; i++) set.add(w.slice(i, i + n).join(' '));
  if (!set.size) w.forEach(x => set.add(x));
  return set;
}
function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  const small = a.size < b.size ? a : b, big = small === a ? b : a;
  small.forEach(x => { if (big.has(x)) inter++; });
  return inter / (a.size + b.size - inter);
}

/* ---------- داده: متا همیشه هست، بانک کامل لِیزی ---------- */
const DBM = window.DBA_META;
let DB = null;
const totalMcq = DBM.tmcq, totalEssay = DBM.te, totalQ = DBM.tmcq + DBM.te;

let dataPromise = null;
function ensureData() {
  if (DB) return Promise.resolve(DB);
  if (dataPromise) return dataPromise;
  dataPromise = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'assets/data.js';
    s.onload = () => {
      try {
        DB = window.DBA_DATA;
        DB.cats.forEach((c, i) => c.id = i);
        const done = () => { buildDupIndex(); res(DB); };
        if (LANG === 'en' && !window.DBA_DATA_EN) {
          const e = document.createElement('script');
          e.src = 'assets/data-en.js';
          e.onload = () => { attachEN(); done(); };
          e.onerror = () => done();
          document.head.appendChild(e);
        } else { attachEN(); done(); }
      } catch (e) { rej(e); }
    };
    s.onerror = () => rej(new Error('data load failed'));
    document.head.appendChild(s);
  });
  return dataPromise;
}

/* سوالات کاربر */
function loadUserQs() {
  try { return JSON.parse(localStorage.getItem('dbaUserQs') || '[]'); } catch (e) { return []; }
}
function saveUserQs(list) {
  try { localStorage.setItem('dbaUserQs', JSON.stringify(list)); return true; } catch (e) { return false; }
}
let userQs = loadUserQs();

/* استخر تکراری‌سنجی: بعد از لود بانک ساخته می‌شود */
let dupIndex = [];
function buildDupIndex() {
  dupIndex = [];
  DB.cats.forEach(c => {
    c.mcq.forEach(m => dupIndex.push({ tokens: gramTokens(m.q), kind: 'mcq', q: m.q }));
    c.essay.forEach(e => dupIndex.push({ tokens: gramTokens(e.q), kind: 'essay', q: e.q }));
  });
  userQs.forEach(u => dupIndex.push({ tokens: gramTokens(u.q), kind: u.type, q: u.q }));
}
function findDuplicate(text, threshold = 0.72) {
  const tset = gramTokens(text);
  let best = 0, bestQ = null;
  for (const item of dupIndex) {
    const s = jaccard(tset, item.tokens);
    if (s > best) { best = s; bestQ = item.q; }
    if (best > 0.95) break;
  }
  return best >= threshold ? { score: best, question: bestQ } : null;
}

/* ---------- وضعیت ---------- */
const state = { searchQ: '', searchType: 'all', searchShown: 20, exam: null, lastResult: null };
const CAT_ALL = -1;
const CAT_USER = -2;

/* ---------- تم ---------- */
function setTheme(th) {
  document.documentElement.setAttribute('data-theme', th);
  $('#themeBtn').textContent = th === 'dark' ? '☀️' : '🌙';
  const tb2 = $('#themeBtnM'); if (tb2) tb2.textContent = th === 'dark' ? '☀️' : '🌙';
  try { localStorage.setItem('dba-theme', th); } catch (e) { }
}
(function initTheme() {
  let th = null;
  try { th = localStorage.getItem('dba-theme'); } catch (e) { }
  if (!th && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) th = 'dark';
  if (th) document.documentElement.setAttribute('data-theme', th);
})();

/* ---------- ناوبری ---------- */
function syncNav() {
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.main-nav a, .bottom-nav a, .drawer-link[data-nav]').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    a.classList.toggle('active', href === page);
  });
  closeDrawer();
}
function rerender() { if (currentView) currentView(); }

/* ---------- منو ---------- */
function openDrawer() { $('#drawer').classList.add('open'); $('#drawerOverlay').classList.add('open'); }
function closeDrawer() { $('#drawer').classList.remove('open'); $('#drawerOverlay').classList.remove('open'); }
function toggleTheme() {
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
}

/* ---------- توست ---------- */
let toastTimer = null;
function toast(msg, type = 'ok') {
  let el = $('#toast');
  if (!el) {
    el = document.createElement('div'); el.id = 'toast';
    el.style.cssText = 'position:fixed;bottom:78px;left:50%;transform:translateX(-50%);z-index:400;padding:11px 20px;border-radius:13px;font-weight:800;font-size:.9rem;box-shadow:0 8px 24px rgba(0,0,0,.25);transition:.25s;opacity:0;max-width:90vw;text-align:center';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.background = type === 'err' ? 'var(--bad)' : type === 'warn' ? 'var(--warn)' : 'var(--ink)';
  el.style.color = '#fff';
  requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translateX(-50%) translateY(-4px)'; });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(-50%)'; }, 2600);
}

/* ---------- سازنده‌های کارت ---------- */
function qCardMCQ(m, opts = {}) {
  const c = document.createElement('div'); c.className = 'q-card';
  let inner = `<div class="q-head"><span class="q-num">${opts.num ? num(opts.num) : '•'}</span>
    <span class="badge mcq">${t('badge_mcq')}</span>${opts.user ? `<span class="badge user">${t('badge_user')}</span>` : ''}
    <p class="q-text">${esc(qQ(m))}</p></div>
    <div class="opts">${qO(m).map((o, j) => `<div class="opt" data-j="${j}" role="button" tabindex="0"><span class="no">${optLetter(j)}</span>${esc(o)}</div>`).join('')}</div>
    <details class="ans"><summary>${t('show_answer')}</summary>
      <div class="ans-box"><span class="exp-title">${t('explanation')}</span>${esc(qX(m) || '،')}</div>
    </details>`;
  if (opts.delId != null) inner += `<div style="padding:0 18px 14px"><button class="btn btn-danger" data-del="${opts.delId}" style="padding:7px 16px;font-size:.8rem">${t('del_q')}</button></div>`;
  c.innerHTML = inner;
  const det = c.querySelector('details');
  det.addEventListener('toggle', () => {
    if (det.open) revealCard(c, m);
  });
  const pick = o => {
    if (c.dataset.done === '1') return;
    c.dataset.done = '1';
    const j = +o.dataset.j;
    const ok = j === m.ans;
    o.classList.add(ok ? 'correct' : 'wrong');
    const right = c.querySelector(`.opt[data-j="${m.ans}"]`);
    if (right) right.classList.add('correct');
    toast(ok ? t('v_ok') : t('v_bad'), ok ? 'ok' : 'err');
  };
  c.querySelectorAll('.opt').forEach(o => {
    o.addEventListener('click', () => pick(o));
    o.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(o); } });
  });
  return c;
}
function revealCard(c, m) {
  c.querySelectorAll('.opt').forEach(o => { if (+o.dataset.j === m.ans) o.classList.add('correct'); });
}
function qCardEssay(e, opts = {}) {
  const c = document.createElement('div'); c.className = 'q-card';
  c.innerHTML = `<div class="q-head"><span class="q-num">${opts.num ? num(opts.num) : '•'}</span>
    <span class="badge">${t('badge_essay')}</span>${opts.user ? `<span class="badge user">${t('badge_user')}</span>` : ''}
    <p class="q-text">${esc(qQ(e))}</p></div>
    <details class="ans"><summary>${t('show_essay_answer')}</summary>
      <div class="ans-box">${esc(qA(e) || '،')}</div>
    </details>
    ${opts.delId != null ? `<div style="padding:0 18px 14px"><button class="btn btn-danger" data-del="${opts.delId}" style="padding:7px 16px;font-size:.8rem">${t('del_q')}</button></div>` : ''}`;
  return c;
}
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-del]');
  if (btn) {
    const id = btn.dataset.del;
    userQs = userQs.filter(u => u.id !== id);
    saveUserQs(userQs);
    const i = dupIndex.findIndex(d => d.user === id); if (i >= 0) dupIndex.splice(i, 1);
    toast(t('deleted_toast'));
    rerender();
  }
});

/* ---------- کارت دسته (از متا ، لینک واقعی به صفحه اختصاصی) ---------- */
function catCardHTML(m) {
  const n = m.nmcq + m.nessay;
  return `<div class="cat-card" onclick="location.href='${m.slug}.html'">
    <div class="top"><span class="emo">${m.emoji}</span><div><h3>${esc(catName(m))}</h3>
      <div class="meta"><b>${num(n)}</b> ${t('qs_word')} · <b>${num(m.nmcq)}</b> ${t('mcq_word')} · <b>${num(m.nessay)}</b> ${t('essay_word')}</div></div></div>
    <div class="actions">
      <button class="btn btn-brand" onclick="event.stopPropagation();location.href='exam.html?cat=${m.i}'">${t('card_exam')}</button>
      <button class="btn" onclick="event.stopPropagation();location.href='${m.slug}.html'">${t('card_review')}</button>
    </div>
  </div>`;
}

/* ---------- نمای خانه ---------- */
function viewHome() {
  currentView = viewHome;
  const app = $('#app');
  const featured = DBM.cats.slice(0, 9);
  app.innerHTML = `
  <div class="view">
    <section class="hero">
      <h1>${t('hero_h1')}</h1>
      <p>${t('hero_sub')}</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="exam.html">${t('cta_start')}</a>
        <a class="btn btn-ghost" href="cats.html">${t('cta_browse')}</a>
        <a class="btn btn-ghost" href="upload.html">${t('cta_upload')}</a>
      </div>
    </section>
    <div class="stats-row">
      <div class="stat-card"><div class="num">${num(totalQ)}</div><div class="lbl">${t('st_q')}</div></div>
      <div class="stat-card"><div class="num">${num(totalMcq)}</div><div class="lbl">${t('st_mcq')}</div></div>
      <div class="stat-card"><div class="num">${num(totalEssay)}</div><div class="lbl">${t('st_essay')}</div></div>
      <div class="stat-card"><div class="num">${num(DBM.cats.length)}</div><div class="lbl">${t('st_cat')}</div></div>
    </div>

    <div class="sec-head"><h2>${t('feat_title')}</h2><span class="line"></span></div>
    <div class="cats-grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">
      ${[
        ['📝', t('f1_t'), t('f1_d'), 'exam.html'],
        ['🔍', t('f2_t'), t('f2_d'), 'search.html'],
        ['⬆️', t('f3_t'), t('f3_d'), 'upload.html'],
        ['🌙', t('f4_t'), t('f4_d'), 'theme'],
      ].map(f => `
      <div class="cat-card" ${f[3] === 'theme' ? 'onclick="toggleTheme()"' : `onclick="location.href='${f[3]}'"`}>
        <div class="top"><span class="emo">${f[0]}</span><div><h3>${f[1]}</h3></div></div>
        <div style="font-size:.85rem;color:var(--muted)">${f[2]}</div>
      </div>`).join('')}
    </div>

    <div class="sec-head"><h2>${t('featured_title')}</h2><span class="line"></span>
      <a class="act" href="cats.html">${t('feat_all')}</a></div>
    <div class="cats-grid">
      ${featured.map(m => catCardHTML(m)).join('')}
    </div>
  </div>`;
}

/* ---------- نمای دسته‌ها ---------- */
function viewCats() {
  currentView = viewCats;
  const app = $('#app');
  app.innerHTML = `
  <div class="view">
    <div class="sec-head"><h2>${t('cats_title')}</h2><span class="line"></span></div>
    <p style="color:var(--muted);font-size:.9rem;margin:0 0 6px">${t('cats_hint')}</p>
    ${langNote()}
    <div class="cats-grid">
      ${DBM.cats.map(m => catCardHTML(m)).join('')}
      ${userQs.length ? `<div class="cat-card" onclick="location.href='my.html'">
        <div class="top"><span class="emo">⬆️</span><div><h3>${t('my_uploads')}</h3>
        <div class="meta"><b>${num(userQs.length)}</b> ${t('qs_word')}</div></div></div>
        <div class="actions"><button class="btn">${t('view')}</button></div></div>` : ''}
    </div>
  </div>`;
}

/* ---------- نمای جستجو ---------- */
function viewSearch() {
  currentView = viewSearch;
  const app = $('#app');
  app.innerHTML = `
  <div class="view">
    <div class="sec-head"><h2>${t('search_title')}</h2><span class="line"></span></div>
    ${langNote()}
    <div class="toolbar">
      <input id="gSearch" class="search-input" placeholder="${t('search_ph')}" value="${esc(state.searchQ)}" autofocus>
      <div class="seg" id="gSeg">
        <button data-t="all" class="${state.searchType === 'all' ? 'on' : ''}">${t('seg_all')}</button>
        <button data-t="mcq" class="${state.searchType === 'mcq' ? 'on' : ''}">${t('seg_mcq')}</button>
        <button data-t="essay" class="${state.searchType === 'essay' ? 'on' : ''}">${t('seg_essay')}</button>
      </div>
    </div>
    <div class="result-line" id="gResult"></div>
    <div id="gList"></div>
    <div style="text-align:center;margin-top:18px"><button id="gMore" class="btn" style="display:none">${t('more')}</button></div>
  </div>`;
  $('#gSearch').addEventListener('input', e => { state.searchQ = e.target.value; state.searchShown = 20; renderSearch(); });
  $('#gSeg').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.searchType = b.dataset.t; state.searchShown = 20;
    $('#gSeg').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    renderSearch();
  });
  $('#gMore').addEventListener('click', () => { state.searchShown += 20; renderSearch(); });
  if (!DB) {
    $('#gResult').textContent = t('loading_data');
    ensureData().then(renderSearch).catch(() => { $('#gResult').textContent = '⚠️'; });
  } else renderSearch();
}

function renderSearch() {
  const list = $('#gList'); if (!list) return;
  const term = normTxt(state.searchQ);
  list.innerHTML = '';
  if (!DB) { $('#gResult').textContent = t('loading_data'); return; }
  if (!term) { $('#gResult').textContent = t('search_hint'); $('#gMore').style.display = 'none'; return; }
  const hits = [];
  const passType = ty => state.searchType === 'all' || state.searchType === ty;
  DB.cats.forEach(c => {
    if (passType('mcq')) c.mcq.forEach(m => { if (matchQ(m.q, m.exp, m.opts) || (m.en && matchQ(m.en.q, m.en.x, m.en.o))) hits.push({ cat: c, t: 'mcq', o: m }); });
    if (passType('essay')) c.essay.forEach(e => { if (matchQ(e.q, e.a) || (e.en && matchQ(e.en.q, e.en.a))) hits.push({ cat: c, t: 'essay', o: e }); });
  });
  userQs.forEach(u => { if (matchQ(u.q, u.exp || u.a, u.opts)) hits.push({ cat: u.cat >= 0 ? DBM.cats[u.cat] : null, t: u.type, o: u, user: true }); });
  function matchQ(q, extra, opts) {
    if (normTxt(q).includes(term)) return true;
    if (extra && normTxt(extra).includes(term)) return true;
    if (opts && normTxt(opts.join(' ')).includes(term)) return true;
    return false;
  }
  const shown = hits.slice(0, state.searchShown);
  shown.forEach(h => {
    const el = h.t === 'mcq' ? qCardMCQ(h.o, { user: h.user, delId: h.user ? h.o.id : null }) : qCardEssay(h.o, { user: h.user, delId: h.user ? h.o.id : null });
    if (h.cat) {
      const tag = document.createElement('div');
      tag.style.cssText = 'padding:8px 18px 0;font-size:.75rem;color:var(--muted);font-weight:800';
      const sl = DBM.cats[h.cat.id] ? DBM.cats[h.cat.id].slug : null;
      tag.innerHTML = `${h.cat.emoji} ${esc(catName(h.cat))}${sl ? ` ، <a href="${sl}.html" style="color:var(--brand)">${t('view')} ←</a>` : ''}`;
      el.insertBefore(tag, el.firstChild);
    }
    list.appendChild(el);
  });
  $('#gResult').textContent = t('results_for', { n: num(hits.length), q: state.searchQ });
  $('#gMore').style.display = hits.length > state.searchShown ? '' : 'none';
  if (!hits.length) list.innerHTML = `<div class="empty-box"><div class="big">🤷</div>${t('no_search_result')}</div>`;
}

/* ---------- آزمون ---------- */
function viewExamSetup() {
  currentView = viewExamSetup;
  const app = $('#app');
  const pm = new URLSearchParams(location.search);
  const preCat = pm.get('cat') != null ? +pm.get('cat') : null;
  const catOptions = DBM.cats.map(m => `<option value="${m.i}">${m.emoji} ${esc(catName(m))} (${num(m.nmcq)} ${t('mcq_word')})</option>`).join('');
  const userCount = userQs.filter(u => u.type === 'mcq').length;
  app.innerHTML = `
  <div class="view">
    <div class="exam-wrap">
      <div class="sec-head"><h2>${t('exam_setup')}</h2><span class="line"></span></div>
      ${langNote()}
      <div class="exam-card">
        <div style="display:flex;flex-direction:column;gap:16px">
          <div>
            <label style="font-weight:800;font-size:.9rem;display:block;margin-bottom:7px">${t('lbl_cat')}</label>
            <select id="examCat" class="search-input" style="width:100%">
              <option value="${CAT_ALL}">${t('opt_all')}</option>
              <option value="${CAT_USER}" ${userCount ? '' : 'disabled'}>${t('opt_my', { n: num(userCount) })}</option>
              ${catOptions}
            </select>
          </div>
          <div class="two-col">
            <div>
              <label style="font-weight:800;font-size:.9rem;display:block;margin-bottom:7px">${t('lbl_count')}</label>
              <select id="examCount" class="search-input" style="width:100%">
                ${[5, 10, 15, 20, 30, 50].map(n => `<option value="${n}" ${n === 10 ? 'selected' : ''}>${t('n_qs', { n: num(n) })}</option>`).join('')}
              </select>
            </div>
            <div>
              <label style="font-weight:800;font-size:.9rem;display:block;margin-bottom:7px">${t('lbl_mode')}</label>
              <select id="examMode" class="search-input" style="width:100%">
                <option value="mcq">${t('mode_mcq')}</option>
                <option value="essay">${t('mode_essay')}</option>
              </select>
            </div>
          </div>
          <div class="notice">💡 ${t('notice_end')}</div>
          <button id="examStart" class="btn btn-brand" style="width:100%;padding:14px;font-size:1rem">${t('btn_start')}</button>
        </div>
      </div>
    </div>
  </div>`;
  if (preCat != null && DBM.cats[preCat]) $('#examCat').value = preCat;
  $('#examStart').addEventListener('click', startExam);
}

async function startExam() {
  const btn = $('#examStart');
  if (btn) { btn.disabled = true; btn.textContent = t('btn_loading'); }
  try { await ensureData(); } catch (e) {
    toast('⚠️ ' + (e.message || 'load error'), 'err');
    if (btn) { btn.disabled = false; btn.textContent = t('btn_start'); }
    return;
  }
  const catIdx = +$('#examCat').value;
  const count = +$('#examCount').value;
  const mode = $('#examMode').value;
  let pool = [];
  if (mode === 'mcq') {
    if (catIdx === CAT_ALL) pool = DB.cats.flatMap(c => c.mcq.map(m => ({ ...m, catId: c.id })))
      .concat(userQs.filter(u => u.type === 'mcq').map(u => ({ ...u, user: true })));
    else if (catIdx === CAT_USER) pool = userQs.filter(u => u.type === 'mcq').map(u => ({ ...u, user: true }));
    else pool = DB.cats[catIdx].mcq.map(m => ({ ...m, catId: catIdx }));
    if (catIdx >= 0) pool = pool.concat(userQs.filter(u => u.type === 'mcq' && u.cat === catIdx).map(u => ({ ...u, user: true })));
    if (!pool.length) { toast(t('no_mcq_toast'), 'warn'); if (btn) { btn.disabled = false; btn.textContent = t('btn_start'); } return; }
  } else {
    if (catIdx === CAT_ALL) pool = DB.cats.flatMap(c => c.essay.map(e => ({ ...e, catId: c.id })));
    else if (catIdx === CAT_USER) pool = userQs.filter(u => u.type === 'essay');
    else pool = DB.cats[catIdx].essay.slice();
    if (catIdx >= 0) pool = pool.concat(userQs.filter(u => u.type === 'essay' && u.cat === catIdx));
    if (!pool.length) { toast(t('no_essay_toast'), 'warn'); if (btn) { btn.disabled = false; btn.textContent = t('btn_start'); } return; }
  }
  const questions = shuffle(pool).slice(0, Math.min(count, pool.length));
  state.exam = { catIdx, mode, questions, answers: new Array(questions.length).fill(null), idx: 0 };
  renderExamRun();
}

function renderExamRun() {
  currentView = renderExamRun;
  const app = $('#app');
  const ex = state.exam;
  if (!ex) { viewExamSetup(); return; }
  app.innerHTML = `<div class="view"><div class="exam-wrap" id="examArea"></div></div>`;
  if (ex.mode === 'mcq') renderMcqStep(); else renderEssayStep();
}

function renderMcqStep() {
  const ex = state.exam;
  const area = $('#examArea');
  const q = ex.questions[ex.idx];
  const pct = Math.round(((ex.idx) / ex.questions.length) * 100);
  const catNameTxt = q.catId >= 0 && DB.cats[q.catId] ? catName(DB.cats[q.catId]) : (q.user ? t('my_qs_short') : '');
  area.innerHTML = `
    <div class="exam-progress">
      <div class="lbl">${t('q_of', { i: num(ex.idx + 1), n: num(ex.questions.length) })}</div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <button class="btn no-print" id="examQuit" style="padding:7px 14px;font-size:.8rem">${t('btn_quit')}</button>
    </div>
    <div class="exam-card">
      ${catNameTxt ? `<div style="font-size:.75rem;color:var(--muted);font-weight:800;margin-bottom:6px">${DB.cats[q.catId] ? DB.cats[q.catId].emoji + ' ' : ''}${esc(catNameTxt)}</div>` : ''}
      <div class="q-no">${t('q_no', { i: num(ex.idx + 1) })}</div>
      <p class="q-txt">${esc(qQ(q))}</p>
      <div id="examOpts">
        ${qO(q).map((o, j) => `
          <button class="exam-opt ${ex.answers[ex.idx] === j ? 'sel' : ''}" data-j="${j}">
            <span class="no">${optLetter(j)}</span><span>${esc(o)}</span>
          </button>`).join('')}
      </div>
      <div class="exam-nav">
        <button class="btn" id="examPrev" ${ex.idx === 0 ? 'disabled' : ''}>${t('btn_prev')}</button>
        <span class="spacer"></span>
        ${ex.idx === ex.questions.length - 1
      ? `<button class="btn btn-brand" id="examFinish">${t('btn_finish')}</button>`
      : `<button class="btn btn-brand" id="examNext">${t('btn_next')}</button>`}
      </div>
      <div class="palette">${ex.questions.map((_, i) =>
    `<button class="pal-dot ${ex.answers[i] !== null ? 'answered' : ''} ${i === ex.idx ? 'current' : ''}" data-i="${i}">${num(i + 1)}</button>`).join('')}</div>
    </div>`;
  $('#examOpts').addEventListener('click', e => {
    const b = e.target.closest('.exam-opt'); if (!b) return;
    ex.answers[ex.idx] = +b.dataset.j;
    $('#examOpts').querySelectorAll('.exam-opt').forEach((x, j) => x.classList.toggle('sel', j === ex.answers[ex.idx]));
    updatePalette();
  });
  $('#examPrev').addEventListener('click', () => { if (ex.idx > 0) { ex.idx--; renderMcqStep(); } });
  const nx = $('#examNext'); if (nx) nx.addEventListener('click', () => { ex.idx++; renderMcqStep(); });
  const fin = $('#examFinish');
  if (fin) fin.addEventListener('click', finishExam);
  $('#examQuit').addEventListener('click', confirmQuit);
  document.querySelectorAll('.pal-dot').forEach(d => d.addEventListener('click', () => { ex.idx = +d.dataset.i; renderMcqStep(); }));
}
function updatePalette() {
  const ex = state.exam;
  document.querySelectorAll('.pal-dot').forEach((d, i) => {
    d.classList.toggle('answered', ex.answers[i] !== null);
    d.classList.toggle('current', i === ex.idx);
  });
}
function confirmQuit() {
  const m = $('#modal');
  m.classList.add('open');
  m.querySelector('.modal-body').innerHTML = `<p>${t('quit_confirm')}</p>`;
  $('#modalOk').textContent = t('modal_ok');
  $('#modalOk').onclick = () => { m.classList.remove('open'); state.exam = null; viewExamSetup(); };
  $('#modalCancel').textContent = t('modal_cancel');
  $('#modalCancel').onclick = () => m.classList.remove('open');
}

function renderEssayStep() {
  const ex = state.exam;
  const area = $('#examArea');
  const e = ex.questions[ex.idx];
  const pct = Math.round(((ex.idx) / ex.questions.length) * 100);
  area.innerHTML = `
    <div class="exam-progress">
      <div class="lbl">${t('q_of', { i: num(ex.idx + 1), n: num(ex.questions.length) })}</div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <button class="btn no-print" id="examQuit" style="padding:7px 14px;font-size:.8rem">${t('btn_quit')}</button>
    </div>
    <div class="exam-card">
      ${e.catId >= 0 && DB.cats[e.catId] ? `<div style="font-size:.75rem;color:var(--muted);font-weight:800;margin-bottom:6px">${DB.cats[e.catId].emoji} ${esc(catName(DB.cats[e.catId]))}</div>` : ''}
      <div class="q-no">${t('review_no', { i: num(ex.idx + 1) })}</div>
      <p class="q-txt">${esc(qQ(e))}</p>
      <details class="ans" style="padding:0"><summary>${t('show_sample')}</summary>
        <div class="ans-box">${esc(qA(e) || '،')}</div>
      </details>
      <div class="exam-nav">
        <button class="btn" id="examPrev" ${ex.idx === 0 ? 'disabled' : ''}>${t('btn_prev')}</button>
        <span class="spacer"></span>
        ${ex.idx === ex.questions.length - 1
      ? `<button class="btn btn-brand" id="essayDone">${t('btn_done_review')}</button>`
      : `<button class="btn btn-brand" id="examNext">${t('btn_next')}</button>`}
      </div>
    </div>`;
  $('#examPrev').addEventListener('click', () => { if (ex.idx > 0) { ex.idx--; renderEssayStep(); } });
  const nx = $('#examNext'); if (nx) nx.addEventListener('click', () => { ex.idx++; renderEssayStep(); });
  const done = $('#essayDone'); if (done) done.addEventListener('click', () => { state.exam = null; toast(t('review_done_toast')); viewExamSetup(); });
  $('#examQuit').addEventListener('click', confirmQuit);
}

function finishExam() {
  const ex = state.exam;
  const unanswered = ex.answers.filter(a => a === null).length;
  if (unanswered > 0) {
    const m = $('#modal');
    m.classList.add('open');
    m.querySelector('.modal-body').innerHTML = `<p>${t('unanswered', { n: num(unanswered) })}</p>`;
    $('#modalOk').textContent = t('modal_yes');
    $('#modalOk').onclick = () => { m.classList.remove('open'); showResult(); };
    $('#modalCancel').textContent = t('modal_cancel');
    $('#modalCancel').onclick = () => m.classList.remove('open');
  } else showResult();
}
function showResult() {
  const ex = state.exam;
  let correct = 0;
  ex.questions.forEach((q, i) => { if (ex.answers[i] === q.ans) correct++; });
  state.lastResult = { questions: ex.questions, answers: ex.answers, correct, total: ex.questions.length };
  state.exam = null;
  renderExamResult();
}

function renderExamResult() {
  currentView = renderExamResult;
  const r = state.lastResult;
  if (!r) { viewExamSetup(); return; }
  const app = $('#app');
  const wrong = r.total - r.correct;
  const pct = Math.round((r.correct / r.total) * 100);
  const msg = pct >= 80 ? t('msg_great') : pct >= 50 ? t('msg_good') : t('msg_start');
  const pctTxt = LANG === 'fa' ? num(pct) + '٪' : pct + '%';
  app.innerHTML = `
  <div class="view">
    <div class="exam-wrap">
      ${langNote()}
      <div class="exam-result-head">
        <div class="score-ring" style="--pct:${pct}"><span>${pctTxt}</span></div>
        <h2 style="margin:0 0 6px">${msg}</h2>
        <div class="res-chips">
          <span class="res-chip ok">${t('chip_ok', { n: num(r.correct) })}</span>
          <span class="res-chip bad">${t('chip_bad', { n: num(wrong) })}</span>
          <span class="res-chip" style="background:var(--bg2);color:var(--muted)">${t('chip_all', { n: num(r.total) })}</span>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
          <a class="btn btn-brand" href="exam.html">${t('btn_new_exam')}</a>
          <button class="btn" onclick="window.print()">${t('btn_print')}</button>
        </div>
      </div>
      <div class="sec-head"><h2>${t('review_answers')}</h2><span class="line"></span></div>
      <div id="resList"></div>
    </div>
  </div>`;
  const list = $('#resList');
  r.questions.forEach((q, i) => {
    const userA = r.answers[i];
    const ok = userA === q.ans;
    const c = document.createElement('div'); c.className = 'q-card';
    c.innerHTML = `
      <div class="q-head"><span class="q-num">${num(i + 1)}</span>
        <span class="badge ${ok ? 'mcq' : ''}" style="${ok ? '' : 'background:var(--bad-soft);color:var(--bad)'}">${ok ? t('v_ok') : t('v_bad')}</span>
        <p class="q-text">${esc(qQ(q))}</p></div>
      <div class="opts">
        ${qO(q).map((o, j) => {
      let cls = '';
      if (j === q.ans) cls = 'correct';
      else if (j === userA) cls = 'wrong';
      return `<div class="opt ${cls}"><span class="no">${optLetter(j)}</span>${esc(o)}</div>`;
    }).join('')}
      </div>
      <div style="padding:10px 18px 16px">
        <div class="ans-box" style="margin:0"><span class="exp-title">${t('explanation')}</span>${esc(qX(q) || '،')}</div>
      </div>`;
    list.appendChild(c);
  });
}

/* ---------- بارگذاری سوال ---------- */
const CDNS = {
  pdf: ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'],
  docx: ['https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js'],
  ocr: ['https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'],
};
const loadedLibs = {};
function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('load fail: ' + src));
    document.head.appendChild(s);
  });
}
async function getLib(name) {
  if (loadedLibs[name]) return loadedLibs[name];
  if (name === 'pdf') {
    await loadScript(CDNS.pdf[0]);
    if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = CDNS.pdf[1];
    loadedLibs[name] = window.pdfjsLib;
  } else if (name === 'docx') {
    await loadScript(CDNS.docx[0]);
    loadedLibs[name] = window.mammoth;
  } else if (name === 'ocr') {
    await loadScript(CDNS.ocr[0]);
    loadedLibs[name] = window.Tesseract;
  }
  return loadedLibs[name];
}

function viewUpload() {
  currentView = viewUpload;
  const app = $('#app');
  app.innerHTML = `
  <div class="view">
    <div class="sec-head"><h2>${t('upload_title')}</h2><span class="line"></span></div>
    <p style="color:var(--muted);font-size:.9rem;margin:0 0 14px">${t('upload_hint')}</p>
    <div class="upload-zone" id="upZone">
      <div class="big">📤</div>
      <h3>${t('drop_title')}</h3>
      <p>${t('drop_formats')}</p>
      <div class="fmt-row">
        <span class="fmt-chip">${t('fmt_txt')}</span><span class="fmt-chip">${t('fmt_pdf')}</span>
        <span class="fmt-chip">${t('fmt_docx')}</span><span class="fmt-chip">${t('fmt_img')}</span>
      </div>
      <input type="file" id="upFile" hidden accept=".txt,.md,.pdf,.docx,.png,.jpg,.jpeg,.webp,image/*">
    </div>

    <div style="margin-top:16px">
      <label style="font-weight:800;font-size:.9rem;display:block;margin-bottom:7px">${t('or_write')}</label>
      <textarea class="raw-text" id="rawText" placeholder="${t('raw_ph')}"></textarea>
      <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap">
        <button class="btn btn-brand" id="analyzeBtn">${t('btn_analyze')}</button>
        <select id="upCat" class="search-input" style="max-width:280px">
          <option value="-1">${t('opt_auto_cat')}</option>
          ${DBM.cats.map(m => `<option value="${m.i}">${m.emoji} ${esc(catName(m))}</option>`).join('')}
        </select>
      </div>
    </div>

    <div id="upStatus"></div>
    <div id="upReport"></div>
  </div>`;

  const zone = $('#upZone'), fileInput = $('#upFile');
  zone.addEventListener('click', () => fileInput.click());
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag'));
  zone.addEventListener('drop', e => { e.preventDefault(); zone.classList.remove('drag'); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); });
  fileInput.addEventListener('change', () => { if (fileInput.files[0]) handleFile(fileInput.files[0]); });
  $('#analyzeBtn').addEventListener('click', () => {
    const txt = $('#rawText').value.trim();
    if (!txt) { toast(t('no_text_toast'), 'warn'); return; }
    processExtractedText(txt, t('manual_source'), +$('#upCat').value);
  });
}

function setStatus(html) { const el = $('#upStatus'); if (el) el.innerHTML = html; }

async function handleFile(file) {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  try {
    if (ext === 'txt' || ext === 'md') {
      const text = await file.text();
      processExtractedText(text, file.name, +$('#upCat').value);
    } else if (ext === 'pdf') {
      setStatus(`<div class="up-status">${t('ext_pdf')}<div class="prog"><i style="width:30%"></i></div></div>`);
      const pdfjs = await getLib('pdf');
      const buf = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: buf }).promise;
      let text = '';
      for (let p = 1; p <= pdf.numPages; p++) {
        const page = await pdf.getPage(p);
        const tc = await page.getTextContent();
        text += tc.items.map(it => it.str).join(' ') + '\n';
        setStatus(`<div class="up-status">${t('ext_page', { p: num(p), n: num(pdf.numPages) })}<div class="prog"><i style="width:${Math.round(p / pdf.numPages * 100)}%"></i></div></div>`);
      }
      processExtractedText(text, file.name, +$('#upCat').value);
    } else if (ext === 'docx') {
      setStatus(`<div class="up-status">${t('ext_docx')}</div>`);
      const mammoth = await getLib('docx');
      const buf = await file.arrayBuffer();
      const res = await mammoth.extractRawText({ arrayBuffer: buf });
      processExtractedText(res.value, file.name, +$('#upCat').value);
    } else if (file.type.startsWith('image/')) {
      setStatus(`<div class="up-status">${t('ext_img')}<div class="prog"><i style="width:15%"></i></div></div>`);
      const Tesseract = await getLib('ocr');
      const res = await Tesseract.recognize(file, 'fas', {
        logger: m => {
          if (m.status === 'recognizing text') {
            setStatus(`<div class="up-status">${t('ext_ocr', { p: num(Math.round(m.progress * 100)) })}<div class="prog"><i style="width:${Math.round(m.progress * 100)}%"></i></div></div>`);
          }
        }
      });
      processExtractedText(res.data.text, file.name, +$('#upCat').value);
    } else {
      toast(t('bad_format'), 'err');
    }
  } catch (err) {
    console.error(err);
    setStatus(`<div class="up-status" style="border-color:var(--bad)">${t('fail_msg', { err: esc(err.message || 'خطا') })}</div>`);
  }
}

/* پارس سوالات از متن خام */
function parseQuestions(raw) {
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(l => l);
  const joined = lines.join('\n');
  const mcqs = [], essays = [];

  const mkOptRe = names => new RegExp('(?:^|\\n|\\s)\\s*(?:' + names + ')\\s*[\\)\\.\\-–:]\\s*', 'i');
  const splitAt = (text, re) => {
    const m = text.match(re);
    if (!m) return null;
    return [text.slice(0, m.index).trim(), text.slice(m.index + m[0].length)];
  };

  const optPat = /(?:^|\n)\s*(?:الف|گزینه\s*۱|۱|\(۱\)|a)\s*[\)\.\-–:]/i;
  if (optPat.test(joined)) {
    const qRe = /(?:^|\n)\s*(?:سوال|question)?\s*([0-9۰-۹]{1,3})\s*[\)\.\-–:]\s*/g;
    const matches = [...joined.matchAll(qRe)];
    const segs = [];
    for (let i = 0; i < matches.length; i++) {
      const start = matches[i].index + matches[i][0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index : joined.length;
      segs.push({ num: +matches[i][1], text: joined.slice(start, end) });
    }
    for (const seg of segs) {
      const m1 = seg.text.match(/(?:^|\n|\s)\s*(?:الف|گزینه\s*۱|۱|\(۱\)|a)\s*[\)\.\-–:]\s*/i);
      if (!m1) continue;
      const qText = seg.text.slice(0, m1.index).trim();
      const rest = seg.text.slice(m1.index + m1[0].length);
      const rB = splitAt(rest, mkOptRe('ب|گزینه\\s*۲|۲|\\(۲\\)|b'));
      if (!rB) continue;
      const rC = splitAt(rB[1], mkOptRe('ج|گزینه\\s*۳|۳|\\(۳\\)|c'));
      if (!rC) continue;
      const rD = splitAt(rC[1], mkOptRe('د|گزینه\\s*۴|۴|\\(۴\\)|d'));
      if (!rD) continue;
      let optD = rD[1].trim(), answer = null;
      const ansMatch = optD.match(/(?:پاسخ|answer|جواب)\s*[:\=\-]?\s*(?:گزینه)?\s*([1-4۱۲۳۴الفبجدabcd])\b/i);
      if (ansMatch) {
        optD = optD.slice(0, ansMatch.index).trim();
        let a = ansMatch[1].toLowerCase();
        answer = { '1': 0, '۱': 0, 'الف': 0, a: 0, '2': 1, '۲': 1, 'ب': 1, b: 1, '3': 2, '۳': 2, 'ج': 2, c: 2, '4': 3, '۴': 3, 'د': 3, d: 3 }[a];
      }
      optD = optD.replace(/\n?\s*(?:پاسخ|جواب|answer).*$/i, '').trim();
      if (qText && qText.length >= 8 && rB[0] && rC[0] && rD[0] && optD) {
        mcqs.push({ q: qText, opts: [rB[0], rC[0], rD[0], optD], ans: answer, exp: '' });
      }
    }
  }

  const essayRe = /(?:^|\n)\s*(?:سوال|س|پرسش)\s*[:\.\-–]\s*([^\n]+)/g;
  const ms = [...joined.matchAll(essayRe)];
  for (let i = 0; i < ms.length; i++) {
    const q = ms[i][1].trim();
    const start = ms[i].index + ms[i][0].length;
    const end = i + 1 < ms.length ? ms[i + 1].index : joined.length;
    const block = joined.slice(start, end);
    if (/(?:^|\n)\s*(?:الف\s*[\)\.\-–:]|ب\s*\)|گزینه\s*۱)/m.test(block)) continue;
    const am = block.match(/(?:^|\n)\s*(?:جواب|پاسخ|answer|ج)\s*[:\.\-–]\s*/);
    if (!am) continue;
    const a = block.slice(am.index + am[0].length).trim();
    if (!q || normTxt(a).length < 12) continue;
    essays.push({ q, a });
  }

  if (!mcqs.length && !essays.length) {
    const qRe3 = /(?:^|\n)\s*(?:[0-9۰-۹]{1,3}|سوال\s*[0-9۰-۹]{1,3})\s*[\)\.\-–:]\s*/g;
    const ms3 = [...joined.matchAll(qRe3)];
    for (let i = 0; i < ms3.length; i++) {
      const start = ms3[i].index + ms3[i][0].length;
      const end = i + 1 < ms3.length ? ms3[i + 1].index : joined.length;
      const q = joined.slice(start, end).trim();
      if (q && q.length > 10) essays.push({ q, a: '' });
    }
  }

  return { mcqs, essays, looksStructured: mcqs.length > 0 || essays.length > 0 };
}

async function processExtractedText(text, source, catId) {
  if (!DB) setStatus(`<div class="up-status">${t('loading_data')}</div>`);
  try { await ensureData(); } catch (e) {
    setStatus(`<div class="up-status" style="border-color:var(--bad)">⚠️ data load failed</div>`);
    return;
  }
  const parsed = parseQuestions(text);
  const report = $('#upReport');
  if (!parsed.looksStructured) {
    setStatus(`<div class="up-status">${t('no_structure')}</div>`);
    report.innerHTML = '';
    return;
  }
  setStatus(`<div class="up-status">${t('analyzed', { src: esc(source), m: num(parsed.mcqs.length), e: num(parsed.essays.length) })}</div>`);

  const results = [];
  const process = (arr, ty) => {
    arr.forEach(item => {
      const dup = findDuplicate(item.q);
      results.push({ type: ty, item, dup, cat: catId });
    });
  };
  process(parsed.mcqs, 'mcq');
  process(parsed.essays, 'essay');

  const newOnes = results.filter(r => !r.dup);
  const dupOnes = results.filter(r => r.dup);

  report.innerHTML = `
    <div class="dup-report">
      <h3>${t('report_title')}</h3>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
        <span class="res-chip ok">${t('chip_new', { n: num(newOnes.length) })}</span>
        <span class="res-chip bad">${t('chip_dup', { n: num(dupOnes.length) })}</span>
      </div>
      ${results.map(r => `
        <div class="dup-item ${r.dup ? 'dup' : 'new'}">
          <span class="tag">${r.dup ? t('tag_dup') : t('tag_new')}</span>
          <b>${r.type === 'mcq' ? t('mcq_word') : t('essay_word')}:</b> ${esc(r.item.q.slice(0, 90))}${r.item.q.length > 90 ? '…' : ''}
          ${r.dup ? `<div style="margin-top:6px;font-size:.78rem;color:var(--muted)">${t('similar_to', { q: esc(r.dup.question.slice(0, 80)), p: num(Math.round(r.dup.score * 100)) })}</div>` : ''}
        </div>`).join('')}
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <button class="btn btn-brand" id="saveNewBtn" ${newOnes.length ? '' : 'disabled'}>${t('btn_save', { n: num(newOnes.length) })}</button>
        <button class="btn" id="sendGhBtn">${t('btn_send_gh')}</button>
      </div>
      <div class="notice" style="margin-top:12px">${t('notice_saved')}</div>
    </div>`;

  $('#saveNewBtn').addEventListener('click', () => {
    let added = 0;
    newOnes.forEach(r => {
      const id = 'u' + Date.now() + Math.random().toString(36).slice(2, 7);
      const u = { id, cat: r.cat, type: r.type, source };
      if (r.type === 'mcq') Object.assign(u, { q: r.item.q, opts: r.item.opts, ans: r.item.ans == null ? 0 : r.item.ans, exp: r.item.exp || t('default_exp') });
      else Object.assign(u, { q: r.item.q, a: r.item.a || t('no_answer') });
      userQs.push(u);
      dupIndex.push({ tokens: gramTokens(u.q), kind: u.type, q: u.q, user: id });
      added++;
    });
    saveUserQs(userQs);
    toast(t('saved_toast', { n: num(added) }));
    report.innerHTML = '';
    setStatus(`<div class="up-status">${t('saved_status', { n: num(added) })}</div>`);
  });

  $('#sendGhBtn').addEventListener('click', () => {
    const sel = $('#upCat');
    const catLabel = sel && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : '،';
    const lines = newOnes.map(r => {
      if (r.type === 'mcq') {
        return `، تستی: ${r.item.q}\n` + r.item.opts.map((o, j) => `${['الف', 'ب', 'ج', 'د'][j]}) ${o}`).join('\n') + `\nپاسخ: ${['الف', 'ب', 'ج', 'د'][r.item.ans == null ? 0 : r.item.ans]}`;
      }
      return `، تشریحی: ${r.item.q}\nپاسخ: ${r.item.a || '،'}`;
    }).join('\n\n');
    const body = `سلام، می‌خواهم سوالات زیر را به بانک سوالات آزمون DBA اضافه کنید.\nمنبع فایل: ${source}\nدسته پیشنهادی: ${catLabel}\n\n${lines}`;
    const url = 'https://github.com/AmirMotefaker/dbaexam/issues/new?title=' + encodeURIComponent('ارسال سوال جدید از طریق سایت') + '&body=' + encodeURIComponent(body.slice(0, 7000));
    window.open(url, '_blank');
  });
}

/* ---------- سوالات من ---------- */
function viewMy() {
  currentView = viewMy;
  const app = $('#app');
  app.innerHTML = `
  <div class="view">
    <div class="sec-head"><h2>${t('my_title')}</h2><span class="line"></span></div>
    ${langNote()}
    <div id="myList"></div>
  </div>`;
  const list = $('#myList');
  if (!userQs.length) {
    list.innerHTML = `<div class="empty-box"><div class="big">📭</div>${t('my_empty')}</div>`;
    return;
  }
  userQs.slice().reverse().forEach(u => {
    const catLabel = u.cat >= 0 && DBM.cats[u.cat] ? catName(DBM.cats[u.cat]) : t('no_cat');
    const el = u.type === 'mcq'
      ? qCardMCQ(u, { user: true, delId: u.id })
      : qCardEssay(u, { user: true, delId: u.id });
    const tag = document.createElement('div');
    tag.style.cssText = 'padding:8px 18px 0;font-size:.75rem;color:var(--muted);font-weight:800';
    tag.textContent = `🗂 ${catLabel}`;
    el.insertBefore(tag, el.firstChild);
    list.appendChild(el);
  });
}

/* ---------- درباره ---------- */
function viewAbout() {
  currentView = viewAbout;
  const app = $('#app');
  app.innerHTML = `
  <div class="view">
    <div class="sec-head"><h2>${t('about_title')}</h2><span class="line"></span></div>
    ${langNote()}
    <div class="about-hero">
      <div class="about-hero-badge">🎓</div>
      <h3>${t('about_hero_t')}</h3>
      <p>${t('about_hero_p')}</p>
    </div>
    <div class="about-stats">
      <div class="about-stat"><b>${num(totalQ)}</b><span>${t('about_st_q')}</span></div>
      <div class="about-stat"><b>${num(DBM.cats.length)}</b><span>${t('about_st_c')}</span></div>
      <div class="about-stat"><b>100%</b><span>${t('about_st_f')}</span></div>
      <div class="about-stat"><b>7</b><span>${t('about_st_d')}</span></div>
    </div>
    <div class="about-grid">
      <div class="about-card">
        <div class="ac-ic">🎯</div>
        <h3>${t('about_m1_t')}</h3>
        <p>${t('about_m1_p')}</p>
      </div>
      <div class="about-card">
        <div class="ac-ic">📚</div>
        <h3>${t('about_m2_t')}</h3>
        <p>${t('about_m2_p')}</p>
      </div>
      <div class="about-card">
        <div class="ac-ic">⚡</div>
        <h3>${t('about_m3_t')}</h3>
        <p>${t('about_m3_p')}</p>
      </div>
      <div class="about-card">
        <div class="ac-ic">🤝</div>
        <h3>${t('about_m4_t')}</h3>
        <p>${t('about_m4_p')}</p>
      </div>
    </div>
    <div class="about-timeline">
      <h3 class="at-title">${t('about_j_title')}</h3>
      <div class="at-item"><span class="at-dot"></span><div><b>${t('about_j1_t')}</b><p>${t('about_j1_p')}</p></div></div>
      <div class="at-item"><span class="at-dot"></span><div><b>${t('about_j2_t')}</b><p>${t('about_j2_p')}</p></div></div>
      <div class="at-item"><span class="at-dot"></span><div><b>${t('about_j3_t')}</b><p>${t('about_j3_p')}</p></div></div>
      <div class="at-item"><span class="at-dot"></span><div><b>${t('about_j4_t')}</b><p>${t('about_j4_p')}</p></div></div>
    </div>
    <div class="q-card" style="padding:20px 22px; margin-top:18px">
      <p style="margin:0 0 14px">${t('about_p1', { q: num(totalQ), c: num(DBM.cats.length) })}</p>
      <p style="margin:0 0 14px;color:var(--muted);font-size:.88rem">${t('about_p2')}</p>
      <div class="notice">🗳 ${t('about_notice')}</div>
      <p style="margin:14px 0 0;font-weight:700"><a href="dba.html">${t('about_link_dba')}</a> · <a href="contact.html">${t('about_link_contact')}</a></p>
    </div>
  </div>`;
}

/* ---------- تماس با ما ---------- */
const SOCIAL_PATHS = {
  telegram: ['M23.91 3.79L20.3 20.84c-.25 1.21-.98 1.5-2 .94l-5.5-4.07-2.66 2.57c-.3.3-.55.56-1.1.56-.72 0-.6-.28-.84-.95L5.8 13.9l-5.16-1.62c-1.12-.35-1.13-1.1.24-1.64l21.05-8.12c1.03-.4 1.82.24 1.58 1.24l-.6.02z', '#229ED9'],
  whatsapp: ['M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.966 1.164-.199.199-.397.223-.694.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.247-.595-.494-.545-.694-.545-.199 0-.398-.05-.597-.05-.199 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.188h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.411z', '#25D366'],
  instagram: ['M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3488-1.3845 2.3175-.3046.9534-.4705 2.0112-.5163 3.3133-.0458 1.3025-.0574 1.7194-.052 5.0345.0054 3.3151.0192 3.7315.0753 5.0362.0613 1.302.2695 2.3575.5752 3.3051.3164.9558.7287 1.6326 1.3967 2.2967.664.6609 1.3431 1.0686 2.3056 1.3782.9519.3085 2.0107.4703 3.3129.5143 1.3022.044 1.7194.0548 5.0345.0494 3.3151-.0054 3.7315-.0192 5.0362-.0753 1.302-.0613 2.3575-.2695 3.3051-.5752.9558-.3164 1.6326-.7287 2.2967-1.3967.6609-.664 1.0686-1.3431 1.3782-2.3056.3085-.9519.4703-2.0107.5143-3.3129.044-1.3022.0548-1.7194.0494-5.0345-.0054-3.3151-.0192-3.7315-.0753-5.0362-.0613-1.302-.2695-2.3575-.5752-3.3051-.3164-.9558-.7287-1.6326-1.3967-2.2967-.664-.6609-1.3431-1.0686-2.3056-1.3782-.9519-.3085-2.0107-.4703-3.3129-.5143-1.3022-.044-1.7194-.0548-5.0345-.0494-3.3151.0054-3.7315.0192-5.0362.0753zm-.486 2.1664c1.2484-.0551 1.6342-.0659 4.8559-.0607 3.2217.0052 3.6075.0183 4.8559.0734 1.1474.0541 1.7694.2431 2.1826.4042.5489.2128.9392.4664 1.3488.8755.409.4091.6632.7991.8766 1.3477.1616.413.3508 1.0348.4053 2.1821.0551 1.2484.0659 1.6342.0607 4.8559-.0052 3.2217-.0183 3.6075-.0734 4.8559-.0541 1.1474-.2431 1.7694-.4042 2.1826-.2128.5489-.4664.9392-.8755 1.3488-.4091.409-.7991.6632-1.3477.8766-.413.1616-1.0348.3508-2.1821.4053-1.2484.0551-1.6342.0659-4.8559.0607-3.2217-.0052-3.6075-.0183-4.8559-.0734-1.1474-.0541-1.7694-.2431-2.1826-.4042-.5489-.2128-.9392-.4664-1.3488-.8755-.409-.4091-.6632-.7991-.8766-1.3477-.1616-.413-.3508-1.0348-.4053-2.1821-.0551-1.2484-.0659-1.6342-.0607-4.8559.0052-3.2217.0183-3.6075.0734-4.8559.0541-1.1474.2431-1.7694.4042-2.1826.2128-.5489.4664-.9392.8755-1.3488.4091-.409.7991-.6632 1.3477-.8766.413-.1616 1.0348-.3508 2.1821-.4053zM12 5.8182a6.1818 6.1818 0 1 0 0 12.3636 6.1818 6.1818 0 0 0 0-12.3636zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm6.3636-3.5455a1.4545 1.4545 0 1 1 0 2.9091 1.4545 1.4545 0 0 1 0-2.9091z', '#E4405F'],
  linkedin: ['M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z', '#0A66C2'],
  github: ['M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z', '#181717'],
  x: ['M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z', '#000000'],
  facebook: ['M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.859a6.852 6.852 0 0 0-.723-.152c-.393-.052-.78-.078-1.168-.078-.672 0-1.156.11-1.445.332-.29.222-.435.61-.435 1.164v1.82h2.914l-.499 3.667h-2.415v7.98c-.981.158-1.962.236-2.943.236-1.027 0-2.042-.08-3.04-.236z', '#1877F2'],
};
const CC_ICONS = {
  phone: ['M13.5 2c-5.621 0-10.211 4.443-10.375 10.03-.002.035-.003.07-.003.104l-.001.062v5.427c0 1.888 1.528 3.427 3.4 3.427h2.605c1.383 0 2.5-1.125 2.5-2.515v-4.236c0-1.292-.997-2.352-2.27-2.437v-1.8c1.33.018 2.588.534 3.532 1.466.949.937 1.472 2.18 1.472 3.502 0 .04.004.078.004.118v3.588c0 2.896-2.344 5.25-5.226 5.25H6.966c-1.71 0-3.223-.828-4.19-2.098-.375-.492-1.154-.493-1.53-.002C.75 20.274 1.5 22.5 3.5 22.5h9c5.928 0 10.5-4.572 10.5-10.5S19.428 2 13.5 2z', '#25D366'],
  email: ['M2.5 4.5h19a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-19a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zm9.5 8.75L2.7 6.06a1 1 0 0 0-1.4 1.19l9.6 6.9c.37.27.87.27 1.24 0l9.56-6.9a1 1 0 1 0-1.16-1.62L12 13.25z', '#4f46e5'],
  web: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2c1.9 0 3.63.71 4.97 1.88l-.9.9a1 1 0 0 0-.29.7v.86c0 .28-.22.5-.5.5h-1.4a1 1 0 0 1-.71-.29l-.3-.3a1 1 0 0 1-.29-.71v-.7a1 1 0 0 1 .29-.7l.63-.63A7.96 7.96 0 0 0 12 4zm-5.5 8.5h.9c.28 0 .5.22.5.5v1.4a1 1 0 0 1-.29.71l-.3.3a1 1 0 0 1-.71.29h-.7a1 1 0 0 1-.7-.29l-.63-.63A7.96 7.96 0 0 0 6.5 12.5zm1.4 5h.86c.28 0 .5.22.5.5v.86c0 .28-.11.55-.31.75l-.9.9a7.9 7.9 0 0 1-1.65-3.02l.5-.5a1 1 0 0 1 .5-.49zm6.6 3.6-.9-.9a1 1 0 0 1-.29-.7v-.86c0-.28.22-.5.5-.5h.86c.28 0 .5.11.7.31l.9.9a7.9 7.9 0 0 1-2.77.75z', '#7c3aed'],
  tg: ['M23.91 3.79L20.3 20.84c-.25 1.21-.98 1.5-2 .94l-5.5-4.07-2.66 2.57c-.3.3-.55.56-1.1.56-.72 0-.6-.28-.84-.95L5.8 13.9l-5.16-1.62c-1.12-.35-1.13-1.1.24-1.64l21.05-8.12c1.03-.4 1.82.24 1.58 1.24l-.6.02z', '#229ED9'],
};
function brandSVG(d, color, size = 22) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" aria-hidden="true"><path d="${d}"/></svg>`;
}
const CONTACT_CARDS = [
  { ic: 'phone', t: 'ct_phone_t', v: '0912 789 3644', sub: 'ct_phone_s', href: 'tel:+989127893644' },
  { ic: 'whatsapp', t: 'ct_wa_t', v: '0912 789 3644', sub: 'ct_wa_s', href: 'https://api.whatsapp.com/send?phone=989127893644' },
  { ic: 'telegram', t: 'ct_tg_t', v: 't.me/amirmotefaker', sub: 'ct_tg_s', href: 'https://t.me/amirmotefaker' },
  { ic: 'instagram', t: 'ct_ig_t', v: '@linkresan.ir', sub: 'ct_ig_s', href: 'https://instagram.com/linkresan.ir' },
  { ic: 'linkedin', t: 'ct_li_t', v: 'in/amirmotefaker', sub: 'ct_li_s', href: 'https://linkedin.com/in/amirmotefaker' },
  { ic: 'github', t: 'ct_gh_t', v: 'github.com/DBAexam', sub: 'ct_gh_s', href: 'https://github.com/DBAexam' },
  { ic: 'x', t: 'ct_x_t', v: '@AmirMotefaker', sub: 'ct_x_s', href: 'https://twitter.com/AmirMotefaker' },
  { ic: 'facebook', t: 'ct_fb_t', v: 'facebook.com/amirmotefaker', sub: 'ct_fb_s', href: 'https://facebook.com/amirmotefaker' },
];
const ccIcon = k => { const p = SOCIAL_PATHS[k] || CC_ICONS[k]; return brandSVG(p[0], p[1]); };
function viewContact() {
  currentView = viewContact;
  const app = $('#app');
  app.innerHTML = `
  <div class="view">
    <div class="contact-hero">
      <h2>${t('contact_hero_t')}</h2>
      <p>${t('contact_hero_p')}</p>
    </div>
    <div class="contact-grid">
      ${CONTACT_CARDS.map(c => `
      <a class="contact-card" href="${c.href}" ${c.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>
        <span class="cc-ic">${ccIcon(c.ic)}</span>
        <h3>${t(c.t)}</h3>
        <span class="cc-val">${c.v}</span>
        <span class="cc-sub">${t(c.sub)}</span>
      </a>`).join('')}
    </div>
  </div>`;
}

/* ---------- راهنمای صفر تا صد DBA ---------- */
function viewDBA() {
  currentView = viewDBA;
  const app = $('#app');
  const fa = LANG === 'fa';
  const pct = v => fa ? v.toLocaleString('fa-IR') + '٪' : v + '%';
  const stepN = i => fa ? i.toLocaleString('fa-IR') : String(i);
  const C = 2 * Math.PI * 70;
  const donut = [
    { v: 70, c: '#4f46e5', k: 'dba_dg1', p: 'dba_dg1p' },
    { v: 18, c: '#8b5cf6', k: 'dba_dg2', p: 'dba_dg2p' },
    { v: 12, c: '#0ea5e9', k: 'dba_dg3', p: 'dba_dg3p' },
  ];
  let acc = 0;
  const arcs = donut.map(d => {
    const len = C * d.v / 100;
    const rot = -90 + acc * 3.6;
    acc += d.v;
    return `<circle cx="100" cy="100" r="70" fill="none" stroke="${d.c}" stroke-width="24" stroke-dasharray="${len.toFixed(1)} ${C.toFixed(1)}" transform="rotate(${rot.toFixed(1)} 100 100)"/>`;
  }).join('');
  const legend = donut.map(d => `
        <div class="dlg-row"><i style="background:${d.c}"></i><span>${t(d.k)}</span><b>${t(d.p)}</b></div>`).join('');
  const cmpRows = pre => [1, 2, 3, 4].map(i => `
          <div class="dcmp-row"><b>${t('dba_cl' + i)}</b><span>${t(pre + i)}</span></div>`).join('');
  const bars = [
    ['dba_ch1', 83, '#4f46e5', '#818cf8'],
    ['dba_ch2', 72, '#7c3aed', '#a78bfa'],
    ['dba_ch3', 62, '#8b5cf6', '#c4b5fd'],
    ['dba_ch4', 54, '#a855f7', '#d8b4fe'],
    ['dba_ch5', 47, '#c026d3', '#e879f9'],
  ].map(([k, v, c1, c2]) => `
        <div class="dbar"><span class="dbar-l">${t(k)}</span><div class="dbar-t"><i style="width:${v}%;background:linear-gradient(90deg,${c1},${c2})"></i></div><b class="dbar-v">${pct(v)}</b></div>`).join('');
  const steps = [1, 2, 3, 4, 5, 6].map(i => `
        <div class="dstep"><span class="dstep-n">${stepN(i)}</span><b>${t('dba_s' + i + '_t')}</b><p>${t('dba_s' + i + '_p')}</p></div>`).join('');
  const glance = [1, 2, 3, 4].map(i => `
        <div class="dgl-card"><span class="dgl-ic">${['🎓', '🔬', '⏳', '💼'][i - 1]}</span><b>${t('dba_g' + i + '_t')}</b><p>${t('dba_g' + i + '_p')}</p></div>`).join('');
  const refs = [
    ['📚', 'dba_r1_t', 'dba_r1_p', 'dba_r1_u', 'hbr.org', '#e11d48'],
    ['🏛️', 'dba_r2_t', 'dba_r2_p', 'dba_r2_u', 'aacsb.edu', '#4f46e5'],
    ['📊', 'dba_r3_t', 'dba_r3_p', 'dba_r3_u', 'topuniversities.com', '#0ea5e9'],
    ['🎓', 'dba_r4_t', 'dba_r4_p', 'dba_r4_u', 'acbsp.org', '#10b981'],
  ].map(([ic, tt, pp, uu, host, ac]) => `
        <a class="dref" style="--acc:${ac}" href="${t(uu)}" target="_blank" rel="noopener">
          <span class="dr-ic">${ic}</span>
          <div><b>${t(tt)}</b><p>${t(pp)}</p><span class="dr-host">${host} ↗</span></div>
        </a>`).join('');

  app.innerHTML = `
  <div class="view dba-view">
    <section class="dhero">
      <span class="dhero-kicker">${t('dba_kicker')}</span>
      <h2>${t('dba_hero_t')}</h2>
      <p class="dhero-p">${t('dba_hero_p')}</p>
      <div class="dhero-stats">
        <div><b>${t('dba_st1_v')}</b><span>${t('dba_st1_l')}</span></div>
        <div><b>${t('dba_st2_v')}</b><span>${t('dba_st2_l')}</span></div>
        <div><b>${t('dba_st3_v')}</b><span>${t('dba_st3_l')}</span></div>
      </div>
      <div class="dhero-cta">
        <a class="btn btn-white" href="exam.html">${t('dba_cta_b1')}</a>
        <a class="btn btn-ghost" href="cats.html">${t('dba_cta_b2')}</a>
      </div>
    </section>

    <h3 class="dout-t">${t('dba_glance_t')}</h3>
    <div class="dglance">${glance}</div>

    <section class="dsec">
      <h3 class="dsec-t">${t('dba_map_t')}</h3>
      <p class="dsec-p">${t('dba_map_p')}</p>
      <div class="dmap">${steps}</div>
    </section>

    <div class="dgrid2">
      <section class="dsec">
        <h3 class="dsec-t">${t('dba_what_t')}</h3>
        <p class="dbody">${t('dba_what_p1')}</p>
        <p class="dbody">${t('dba_what_p2')}</p>
      </section>
      <section class="dsec">
        <h3 class="dsec-t">${t('dba_donut_t')}</h3>
        <div class="donut-wrap">
          <svg viewBox="0 0 200 200" role="img" aria-label="${t('dba_donut_t')}">
            <circle cx="100" cy="100" r="70" fill="none" style="stroke:var(--bg2,#eef1f9)" stroke-width="24"/>
            ${arcs}
            <text x="100" y="97" text-anchor="middle" font-size="15" font-weight="900" style="fill:var(--ink,#171e2e)">DBA</text>
            <text x="100" y="117" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--muted,#64748b)">${t('dba_donut_sub')}</text>
          </svg>
          ${legend}
        </div>
      </section>
    </div>

    <section class="dsec">
      <h3 class="dsec-t">${t('dba_cmp_t')}</h3>
      <p class="dsec-p">${t('dba_cmp_sub')}</p>
      <div class="dcmp">
        <div class="dcmp-card hot"><span class="dcmp-badge">${t('dba_A_b')}</span><h4>🎓 ${t('dba_A_t')}</h4>${cmpRows('dba_A')}</div>
        <div class="dcmp-card"><h4>🔬 ${t('dba_B_t')}</h4>${cmpRows('dba_B')}</div>
        <div class="dcmp-card"><h4>💼 ${t('dba_C_t')}</h4>${cmpRows('dba_C')}</div>
      </div>
    </section>

    <section class="dsec">
      <h3 class="dsec-t">${t('dba_bars_t')}</h3>
      <p class="dsec-p">${t('dba_bars_p')}</p>
      ${bars}
    </section>

    <section class="dsec">
      <h3 class="dsec-t">${t('dba_refs_t')}</h3>
      <p class="dsec-p">${t('dba_refs_p')}</p>
      <div class="drefs">${refs}</div>
    </section>

    <section class="dcta">
      <h3>${t('dba_cta_t')}</h3>
      <p>${t('dba_cta_p')}</p>
      <div class="dhero-cta">
        <a class="btn btn-white" href="exam.html">${t('dba_cta_b1')}</a>
        <a class="btn btn-ghost" href="cats.html">${t('dba_cta_b2')}</a>
      </div>
    </section>
  </div>`;
}

/* ---------- مقداردهی اولیه (هر صفحه نمای خودش را بوت می‌کند) ---------- */
let currentView = null;
(function init() {
  setTheme(document.documentElement.getAttribute('data-theme') || 'light');
  $('#themeBtn').addEventListener('click', toggleTheme);
  const tb2 = $('#themeBtnM'); if (tb2) tb2.addEventListener('click', toggleTheme);
  $('#hamburger').addEventListener('click', openDrawer);
  $('#drawerOverlay').addEventListener('click', closeDrawer);
  $('#drawerClose').addEventListener('click', closeDrawer);
  const langBtn = $('#langBtn');
  if (langBtn) langBtn.addEventListener('click', () => setLang(LANG === 'fa' ? 'en' : 'fa'));
  document.documentElement.lang = LANG === 'fa' ? 'fa' : 'en';
  document.documentElement.dir = LANG === 'fa' ? 'rtl' : 'ltr';
  if (langBtn) langBtn.textContent = LANG === 'fa' ? 'EN' : 'فا';
  const boot = () => {
    applyI18n();
    const view = (window.__PAGE__ && window.__PAGE__.view) || 'home';
    ({ home: viewHome, cats: viewCats, search: viewSearch, exam: viewExamSetup, upload: viewUpload, my: viewMy, about: viewAbout, contact: viewContact, dba: viewDBA }[view] || viewHome)();
    syncNav();
  };
  attachEN();
  boot();
})();
