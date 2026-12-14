/* ===== بانک سوالات آزمون DBA — اپلیکیشن چندصفحه‌ای (دو زبانه FA/EN) ===== */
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
    brand_sub: '۳۰۰۰+ سوال · ۲۱ دسته · آزمون آنلاین',
    nav_home: '🏠 خانه', nav_cats: '🗂 دسته‌بندی‌ها', nav_exam: '📝 آزمون',
    nav_search: '🔍 جستجو', nav_upload: '⬆️ بارگذاری سوال', nav_about: 'ℹ️ درباره/تماس',
    drawer_title: 'بانک سوالات آزمون DBA',
    dr_home: '🏠 صفحه اصلی', dr_cats: '🗂 همه دسته‌بندی‌ها', dr_exam: '📝 شروع آزمون',
    dr_search: '🔍 جستجو', dr_upload: '⬆️ بارگذاری سوال', dr_my: '📥 سوالات من', dr_about: 'ℹ️ درباره و تماس',
    drawer_sec: 'دسته‌بندی‌ها',
    bn_home: 'خانه', bn_cats: 'دسته‌ها', bn_exam: 'آزمون', bn_search: 'جستجو', bn_upload: 'بارگذاری',
    foot_about: 'مجموعه‌ای تخصصی برای داوطلبان آزمون DBA (دکتری مدیریت کسب‌وکار): بیش از ۳۰۰۰ سوال چهارگزینه‌ای و تشریحی در ۲۱ دسته، همراه با پاسخ صحیح و توضیح، آزمون آنلاین تعاملی و امکان بارگذاری سوال توسط کاربران.',
    foot_quick: 'دسترسی سریع', fl_home: '🏠 صفحه اصلی', fl_cats: '🗂 دسته‌بندی‌ها',
    fl_exam: '📝 آزمون آنلاین', fl_search: '🔍 جستجو در سوالات', fl_upload: '⬆️ بارگذاری سوال جدید', fl_my: '📥 سوالات من',
    foot_pop: 'دسته‌های پرطرفدار', foot_contact: 'راه‌های ارتباطی',
    c_phone: 'تلفن همراه', c_tg: 'تلگرام', c_web: 'وب‌سایت', c_gh: 'گیت‌هاب (مخزن پروژه)',
    credit_html: 'ساخته شده با ❤️ برای توسعه‌ آموزش در ایران توسط <a class="credit-link" href="https://amirmotefaker.ir/" target="_blank" rel="noopener">امیر متفکر</a>',
    foot_line1: '© ۱۴۰۴ — بانک سوالات آزمون DBA | ساخته‌شده برای داوطلبان DBA',
    foot_line2: 'صفحه استاتیک و بدون نیاز به سرور — میزبانی روی GitHub Pages',
    modal_title: '⚠️ توجه', modal_body_default: 'آیا مطمئن هستید؟', modal_ok: 'تأیید', modal_cancel: 'انصراف',
    badge_mcq: 'چهارگزینه‌ای', badge_essay: 'تشریحی', badge_user: 'کاربر',
    show_answer: 'نمایش پاسخ صحیح', answer_is: 'پاسخ: گزینه', explanation: 'توضیح:',
    show_essay_answer: 'نمایش پاسخ تشریحی', del_q: '🗑 حذف این سوال', deleted_toast: 'سوال حذف شد',
    hero_h1: '🎯 بانک سوالات آزمون DBA',
    hero_sub: 'بیش از ۳۰۰۰ سوال چهارگزینه‌ای و تشریحی در ۲۱ دسته تخصصی — با آزمون آنلاین تعاملی، پاسخ‌های دقیق و توضیح؛ از رهبری و مذاکره تا PMBOK7، PRINCE2، OKR و آینده‌پژوهی',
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
    q_of: 'سوال {i} از {n}', btn_quit: '✖ پایان', q_no: 'سوال {i}', review_no: 'مرور تشریحی — سوال {i}',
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
    analyzed: '✅ تحلیل انجام شد — منبع: <b>{src}</b><br>{m} سوال تستی و {e} سوال تشریحی شناسایی شد. در حال بررسی تکراری…',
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
    contact_title: '📮 راه‌های ارتباطی',
    fa_note: 'ℹ️ Note: Questions, options and explanations are in Persian — the interface is bilingual.'
  },
  en: {
    brand_sub: '3000+ questions · 21 categories · online exam',
    nav_home: '🏠 Home', nav_cats: '🗂 Categories', nav_exam: '📝 Exam',
    nav_search: '🔍 Search', nav_upload: '⬆️ Upload', nav_about: 'ℹ️ About/Contact',
    drawer_title: 'DBA Exam Bank',
    dr_home: '🏠 Home', dr_cats: '🗂 All categories', dr_exam: '📝 Start exam',
    dr_search: '🔍 Search', dr_upload: '⬆️ Upload questions', dr_my: '📥 My questions', dr_about: 'ℹ️ About & Contact',
    drawer_sec: 'CATEGORIES',
    bn_home: 'Home', bn_cats: 'Cats', bn_exam: 'Exam', bn_search: 'Search', bn_upload: 'Upload',
    foot_about: 'A specialized collection for DBA (Doctor of Business Administration) candidates: over 3,000 MCQ and essay questions in 21 categories, with correct answers and explanations, an interactive online exam, and user question uploads.',
    foot_quick: 'Quick links', fl_home: '🏠 Home', fl_cats: '🗂 Categories',
    fl_exam: '📝 Online exam', fl_search: '🔍 Search questions', fl_upload: '⬆️ Upload a question', fl_my: '📥 My questions',
    foot_pop: 'Popular categories', foot_contact: 'Contact',
    c_phone: 'Mobile', c_tg: 'Telegram', c_web: 'Website', c_gh: 'GitHub (project repo)',
    credit_html: 'Made with ❤️ for the advancement of education in Iran by <a class="credit-link" href="https://amirmotefaker.ir/" target="_blank" rel="noopener">Amir Motefaker</a>',
    foot_line1: '© 2026 — DBA Exam Bank | Built for DBA candidates',
    foot_line2: 'Static, serverless page — hosted on GitHub Pages',
    modal_title: '⚠️ Notice', modal_body_default: 'Are you sure?', modal_ok: 'OK', modal_cancel: 'Cancel',
    badge_mcq: 'MCQ', badge_essay: 'Essay', badge_user: 'User',
    show_answer: 'Show correct answer', answer_is: 'Answer: option', explanation: 'Explanation:',
    show_essay_answer: 'Show sample answer', del_q: '🗑 Delete this question', deleted_toast: 'Question deleted',
    hero_h1: '🎯 DBA Exam Bank',
    hero_sub: 'Over 3,000 MCQ & essay questions in 21 specialized categories — with an interactive online exam, accurate answers and explanations; from leadership and negotiation to PMBOK7, PRINCE2, OKR and futures studies',
    cta_start: '📝 Start exam', cta_browse: '🗂 Browse categories', cta_upload: '⬆️ Upload question',
    st_q: 'Questions', st_mcq: 'MCQ', st_essay: 'Essay', st_cat: 'Categories',
    feat_title: '✨ Features', feat_all: 'All categories ←', featured_title: '🔥 Featured categories',
    f1_t: 'Online exam per category', f1_d: 'Take an exam from any category and review the correct answer and explanation of every question at the end',
    f2_t: 'Smart search', f2_d: 'Search across question texts, options and answers with full Persian support',
    f3_t: 'Upload new questions', f3_d: 'Send your questions as image, PDF, Word or text; automatic duplicate checking',
    f4_t: 'Dark mode & mobile', f4_d: 'Fully responsive design with dark mode for comfortable studying anywhere',
    card_exam: '📝 Exam', card_review: 'Review questions', qs_word: 'questions', mcq_word: 'MCQ', essay_word: 'essay',
    cats_title: '🗂 All categories', cats_hint: 'Click any category to open its dedicated page with the full question text and answers — or take an exam from it directly.',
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
    q_of: 'Question {i} of {n}', btn_quit: '✖ End', q_no: 'Question {i}', review_no: 'Essay review — question {i}',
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
    analyzed: '✅ Analysis done — source: <b>{src}</b><br>{m} MCQ and {e} essay questions detected. Checking for duplicates…',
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
    contact_title: '📮 Contact',
    fa_note: 'ℹ️ Note: Questions, options and explanations are in Persian — the interface is bilingual.'
  }
};
function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) != null ? I18N[LANG][key] : (I18N.fa[key] != null ? I18N.fa[key] : key);
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
const num = n => { const s = String(n); return LANG === 'fa' ? s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : s; };
const catName = c => LANG === 'fa' ? c.name : (c.en || EN_CATS[c.id != null ? c.id : c.i] || c.name);
const optLetter = i => LANG === 'fa' ? ['۱', '۲', '۳', '۴'][i] : String(i + 1);
const langNote = () => LANG === 'en' ? `<div class="lang-note">${t('fa_note')}</div>` : '';

function setLang(l) {
  LANG = l;
  try { localStorage.setItem('dba-lang', l); } catch (e) { }
  document.documentElement.lang = l === 'fa' ? 'fa' : 'en';
  document.documentElement.dir = l === 'fa' ? 'rtl' : 'ltr';
  const lb = $('#langBtn'); if (lb) lb.textContent = l === 'fa' ? 'EN' : 'فا';
  applyI18n();
  rerender();
}
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-ci]').forEach(el => {
    const c = DBM.cats[+el.dataset.ci]; if (!c) return;
    const n = c.nmcq + c.nessay;
    el.innerHTML = `${c.emoji} ${esc(catName(c))}<span class="cnt">${num(n)}</span>`;
  });
  const cr = $('#creditLine'); if (cr) cr.innerHTML = t('credit_html');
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
        buildDupIndex();
        res(DB);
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
    <p class="q-text">${esc(m.q)}</p></div>
    <div class="opts">${m.opts.map((o, j) => `<div class="opt" data-j="${j}"><span class="no">${optLetter(j)}</span>${esc(o)}</div>`).join('')}</div>
    <details class="ans"><summary>${t('show_answer')}</summary>
      <div class="ans-box"><span class="exp-title">${t('answer_is')} ${optLetter(m.ans)} ✓</span><span class="exp-title">${t('explanation')}</span>${esc(m.exp || '—')}</div>
    </details>`;
  if (opts.delId != null) inner += `<div style="padding:0 18px 14px"><button class="btn btn-danger" data-del="${opts.delId}" style="padding:7px 16px;font-size:.8rem">${t('del_q')}</button></div>`;
  c.innerHTML = inner;
  const det = c.querySelector('details');
  det.addEventListener('toggle', () => {
    c.querySelectorAll('.opt').forEach(o => o.classList.toggle('correct', det.open && +o.dataset.j === m.ans));
  });
  return c;
}
function qCardEssay(e, opts = {}) {
  const c = document.createElement('div'); c.className = 'q-card';
  c.innerHTML = `<div class="q-head"><span class="q-num">${opts.num ? num(opts.num) : '•'}</span>
    <span class="badge">${t('badge_essay')}</span>${opts.user ? `<span class="badge user">${t('badge_user')}</span>` : ''}
    <p class="q-text">${esc(e.q)}</p></div>
    <details class="ans"><summary>${t('show_essay_answer')}</summary>
      <div class="ans-box">${esc(e.a || '—')}</div>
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

/* ---------- کارت دسته (از متا — لینک واقعی به صفحه اختصاصی) ---------- */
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
    if (passType('mcq')) c.mcq.forEach(m => { if (matchQ(m.q, m.exp, m.opts)) hits.push({ cat: c, t: 'mcq', o: m }); });
    if (passType('essay')) c.essay.forEach(e => { if (matchQ(e.q, e.a)) hits.push({ cat: c, t: 'essay', o: e }); });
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
      tag.innerHTML = `${h.cat.emoji} ${esc(catName(h.cat))}${sl ? ` — <a href="${sl}.html" style="color:var(--brand)">${t('view')} ←</a>` : ''}`;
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
      <p class="q-txt">${esc(q.q)}</p>
      <div id="examOpts">
        ${q.opts.map((o, j) => `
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
      <p class="q-txt">${esc(e.q)}</p>
      <details class="ans" style="padding:0"><summary>${t('show_sample')}</summary>
        <div class="ans-box">${esc(e.a || '—')}</div>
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
        <p class="q-text">${esc(q.q)}</p></div>
      <div class="opts">
        ${q.opts.map((o, j) => {
      let cls = '';
      if (j === q.ans) cls = 'correct';
      else if (j === userA) cls = 'wrong';
      return `<div class="opt ${cls}"><span class="no">${optLetter(j)}</span>${esc(o)}${j === q.ans ? ' ✓' : ''}</div>`;
    }).join('')}
      </div>
      <div style="padding:10px 18px 16px">
        <div class="ans-box" style="margin:0"><span class="exp-title">${t('explanation')}</span>${esc(q.exp || '—')}</div>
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
    const catLabel = sel && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : '—';
    const lines = newOnes.map(r => {
      if (r.type === 'mcq') {
        return `— تستی: ${r.item.q}\n` + r.item.opts.map((o, j) => `${['الف', 'ب', 'ج', 'د'][j]}) ${o}`).join('\n') + `\nپاسخ: ${['الف', 'ب', 'ج', 'د'][r.item.ans == null ? 0 : r.item.ans]}`;
      }
      return `— تشریحی: ${r.item.q}\nپاسخ: ${r.item.a || '—'}`;
    }).join('\n\n');
    const body = `سلام، می‌خواهم سوالات زیر را به بانک سوالات آزمون DBA اضافه کنید.\nمنبع فایل: ${source}\nدسته پیشنهادی: ${catLabel}\n\n${lines}`;
    const url = 'https://github.com/AmirMotefaker/dba-exam-bank/issues/new?title=' + encodeURIComponent('ارسال سوال جدید از طریق سایت') + '&body=' + encodeURIComponent(body.slice(0, 7000));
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

/* ---------- درباره و تماس ---------- */
function viewAbout() {
  currentView = viewAbout;
  const app = $('#app');
  app.innerHTML = `
  <div class="view">
    <div class="sec-head"><h2>${t('about_title')}</h2><span class="line"></span></div>
    ${langNote()}
    <div class="q-card" style="padding:20px 22px">
      <p style="margin:0 0 14px">${t('about_p1', { q: num(totalQ), c: num(DBM.cats.length) })}</p>
      <p style="margin:0 0 14px;color:var(--muted);font-size:.88rem">${t('about_p2')}</p>
      <div class="notice">🗳 ${t('about_notice')}</div>
    </div>
    <div class="sec-head"><h2>${t('contact_title')}</h2><span class="line"></span></div>
    <div class="cats-grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">
      <a class="contact-item" href="tel:+989127893644"><span class="ic">📱</span><span>${t('c_phone')}<small dir="ltr">09127893644</small></span></a>
      <a class="contact-item" href="https://t.me/amirmotefaker" target="_blank" rel="noopener"><span class="ic">✈️</span><span>${t('c_tg')}<small dir="ltr">t.me/amirmotefaker</small></span></a>
      <a class="contact-item" href="https://amirmotefaker.ir/" target="_blank" rel="noopener"><span class="ic">🌐</span><span>${t('c_web')}<small dir="ltr">amirmotefaker.ir</small></span></a>
      <a class="contact-item" href="https://github.com/AmirMotefaker/dba-exam-bank" target="_blank" rel="noopener"><span class="ic">⭐</span><span>${t('c_gh')}<small dir="ltr">github.com/AmirMotefaker/dba-exam-bank</small></span></a>
    </div>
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
  applyI18n();
  const view = (window.__PAGE__ && window.__PAGE__.view) || 'home';
  ({ home: viewHome, cats: viewCats, search: viewSearch, exam: viewExamSetup, upload: viewUpload, my: viewMy, about: viewAbout }[view] || viewHome)();
  syncNav();
})();
