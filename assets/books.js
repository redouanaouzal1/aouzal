/* ============================================================
   LKOTOB — hada howa fichier li katzid fih lkotob.

   Bach tzid ktab jdid:
   1. 7ett fichier PDF f dossier "books/"  (matalan books/riyad.pdf)
   2. Zid bloc jdid f la liste BOOKS l-te7t, w kteb f "file":
        file: "books/riyad.pdf"
   Ktab fih kter mn juz2: kteb  files: ["books/a-1.pdf", "books/a-2.pdf"]  f blast "file".
   Ila "file" khawya (""), lktab kayban b 3alama "قريبا / Bientôt / Soon".

   Kol nass fih 3 lughat: ar, fr, en.
   Ila ma ktebtich "en", site kaysta3mel "fr" f blasto.

   "cat" khasso ikon wa7ed mn id dyal CATEGORIES.
   "featured: true" = lktab kayban f sf7a ra2isiya.

   ============================================================ */

window.CATEGORIES = [
  { id: "quran",  ar: "القرآن والتفسير",  fr: "Coran & Tafsir",        en: "Quran & Tafsir",        color: "#0f4c45" },
  { id: "hadith", ar: "الحديث",           fr: "Hadith",                en: "Hadith",                color: "#7a4b1e" },
  { id: "fiqh",   ar: "الفقه",            fr: "Fiqh (jurisprudence)",  en: "Fiqh (jurisprudence)",  color: "#27456b" },
  { id: "aqida",  ar: "العقيدة",          fr: "Aqida (croyance)",      en: "Aqida (creed)",         color: "#5b2a45" },
  { id: "sira",   ar: "السيرة والتاريخ",  fr: "Sira & Histoire",       en: "Sira & History",        color: "#6b3a1f" },
  { id: "adab",   ar: "الأذكار والتزكية", fr: "Invocations & Éthique", en: "Supplications & Ethics", color: "#3d5a2a" },
  { id: "lugha",  ar: "اللغة العربية",    fr: "Langue arabe",          en: "Arabic language",       color: "#3a3f52" }
];

window.BOOKS = [
  {
    id: "quran", cat: "quran", featured: true,
    title:  { ar: "القرآن الكريم", fr: "Le Noble Coran", en: "The Noble Quran" },
    author: { ar: "بثلاث لغات", fr: "En trois langues", en: "In three languages" },
    desc:   { ar: "المصحف الشريف بروايتي حفص وورش، مع ترجمة معانيه إلى الفرنسية والإنجليزية.",
              fr: "Le texte arabe du Coran selon les lectures Hafs et Warch, avec la traduction de ses sens en français et en anglais.",
              en: "The Arabic text of the Quran in the Hafs and Warsh readings, with translations of its meanings into French and English." },
    /* Kol fichier 3ndo smiya dyalo (label) f blast "الجزء 1". */
    files: [
      { label: { ar: "العربية — حفص", fr: "Arabe — Hafs",  en: "Arabic — Hafs"  }, file: "books/quran-ar.pdf" },
      { label: { ar: "العربية — ورش", fr: "Arabe — Warch", en: "Arabic — Warsh" }, file: "books/quran-warsh.pdf" },
      { label: { ar: "الفرنسية", fr: "Français", en: "French"  }, file: "books/quran-fr.pdf" },
      { label: { ar: "الإنجليزية", fr: "Anglais", en: "English" }, file: "books/quran-en.pdf" }
    ]
  },
  {
    id: "tafsir-ibn-kathir", cat: "quran", featured: true,
    title:  { ar: "تفسير القرآن العظيم", fr: "Tafsir Ibn Kathir", en: "Tafsir Ibn Kathir" },
    author: { ar: "ابن كثير", fr: "Ibn Kathir", en: "Ibn Kathir" },
    desc:   { ar: "من أشهر كتب التفسير بالمأثور، يفسّر القرآن بالقرآن ثم بالسنة وأقوال الصحابة.",
              fr: "L'un des commentaires du Coran les plus répandus, fondé sur le Coran, la Sunna et les paroles des Compagnons.",
              en: "One of the most widely read commentaries on the Quran, based on the Quran itself, the Sunna and the words of the Companions." },
    file: "books/tafsir-ibn-kathir.pdf"
  },
  {
    id: "tafsir-jalalayn", cat: "quran",
    title:  { ar: "تفسير الجلالين", fr: "Tafsir al-Jalalayn", en: "Tafsir al-Jalalayn" },
    author: { ar: "جلال الدين المحلي وجلال الدين السيوطي", fr: "Al-Mahalli & As-Suyuti", en: "Al-Mahalli & As-Suyuti" },
    desc:   { ar: "تفسير موجز ميسّر العبارة، مناسب للمبتدئين.",
              fr: "Un commentaire concis et accessible, idéal pour débuter.",
              en: "A short, accessible commentary, well suited to beginners." },
    file: "https://archive.org/download/Tafsir_Jalalein/Tafsir_Jalalein.pdf"
  },
  {
    id: "tafsir-en-yusuf-ali", cat: "quran",
    title:  { ar: "تفسير القرآن بالإنجليزية", fr: "Commentaire du Coran en anglais", en: "The Holy Quran: Text, Translation and Commentary" },
    author: { ar: "عبد الله يوسف علي", fr: "Abdullah Yusuf Ali", en: "Abdullah Yusuf Ali" },
    desc:   { ar: "النص العربي مع ترجمة إنجليزية وتعليقات تفسيرية مفصلة، طبعة 1938.",
              fr: "Le texte arabe avec une traduction anglaise et un commentaire détaillé, édition de 1938.",
              en: "The Arabic text with an English translation and a detailed commentary, 1938 edition." },
    file: "books/tafsir-en-yusuf-ali.pdf"
  },
  {
    /* Lien khariji: ma kaynch PDF, lktab kayt7ell f site l2asli. */
    id: "tafsir-fr-mukhtasar", cat: "quran",
    title:  { ar: "المختصر في تفسير القرآن بالفرنسية", fr: "Résumé de l'exégèse du Noble Coran", en: "Al-Mukhtasar: Quran commentary in French" },
    author: { ar: "مركز تفسير للدراسات القرآنية", fr: "Centre Tafsir d'études coraniques", en: "Tafsir Center for Quranic Studies" },
    desc:   { ar: "تفسير مختصر ميسر مترجم إلى الفرنسية، يُقرأ مباشرة على موقع موسوعة القرآن الكريم.",
              fr: "Une exégèse courte et accessible traduite en français, à lire directement sur le site de l'Encyclopédie du Noble Coran.",
              en: "A short, accessible commentary translated into French, read directly on the Noble Quran Encyclopedia website." },
    file: "https://quranenc.com/fr/browse/french_mokhtasar"
  },
  {
    id: "sahih-bukhari", cat: "hadith", featured: true,
    title:  { ar: "صحيح البخاري", fr: "Sahih al-Bukhari", en: "Sahih al-Bukhari" },
    author: { ar: "الإمام البخاري", fr: "Imam al-Bukhari", en: "Imam al-Bukhari" },
    desc:   { ar: "أصحّ كتب الحديث النبوي، مرتّب على الأبواب الفقهية.",
              fr: "Le recueil de hadiths authentiques le plus reconnu, classé par chapitres thématiques.",
              en: "The most recognised collection of authentic hadith, arranged by topic." },
    file: "books/sahih-bukhari.pdf"
  },
  {
    id: "riyad-salihin", cat: "hadith", featured: true,
    title:  { ar: "رياض الصالحين", fr: "Riyad as-Salihin", en: "Riyad as-Salihin" },
    author: { ar: "الإمام النووي", fr: "Imam an-Nawawi", en: "Imam an-Nawawi" },
    desc:   { ar: "مختارات من الأحاديث الصحيحة في الأخلاق والآداب والعبادات.",
              fr: "Une sélection de hadiths authentiques sur le comportement, les bonnes manières et l'adoration.",
              en: "A selection of authentic hadith on character, good manners and worship." },
    file: "books/riyad-salihin.pdf"
  },
  {
    id: "arbaoun-nawawi", cat: "hadith",
    title:  { ar: "الأربعون النووية", fr: "Les Quarante Hadiths", en: "The Forty Hadith" },
    author: { ar: "الإمام النووي", fr: "Imam an-Nawawi", en: "Imam an-Nawawi" },
    desc:   { ar: "اثنان وأربعون حديثا جامعة لأصول الدين.",
              fr: "Quarante-deux hadiths qui rassemblent les fondements de la religion.",
              en: "Forty-two hadith that bring together the foundations of the religion." },
    file: "books/arbaoun-nawawi.pdf"
  },
  {
    id: "muwatta", cat: "fiqh", featured: true,
    title:  { ar: "الموطأ", fr: "Al-Muwatta", en: "Al-Muwatta" },
    author: { ar: "الإمام مالك بن أنس", fr: "Imam Malik ibn Anas", en: "Imam Malik ibn Anas" },
    desc:   { ar: "من أقدم كتب الحديث والفقه، وعمدة المذهب المالكي.",
              fr: "L'un des plus anciens ouvrages de hadith et de fiqh, référence de l'école malikite.",
              en: "One of the earliest works of hadith and fiqh, and the reference of the Maliki school." },
    file: "books/muwatta.pdf"
  },
  {
    id: "risala-qayrawani", cat: "fiqh",
    title:  { ar: "الرسالة", fr: "Ar-Risala", en: "Ar-Risala" },
    author: { ar: "ابن أبي زيد القيرواني", fr: "Ibn Abi Zayd al-Qayrawani", en: "Ibn Abi Zayd al-Qayrawani" },
    desc:   { ar: "متن مختصر في العقيدة والفقه على مذهب الإمام مالك.",
              fr: "Un abrégé de croyance et de jurisprudence selon l'école de l'imam Malik.",
              en: "A concise manual of creed and jurisprudence according to the school of Imam Malik." },
    file: "books/risala-qayrawani.pdf"
  },
  {
    id: "bulugh-maram", cat: "fiqh",
    title:  { ar: "بلوغ المرام", fr: "Bulugh al-Maram", en: "Bulugh al-Maram" },
    author: { ar: "ابن حجر العسقلاني", fr: "Ibn Hajar al-Asqalani", en: "Ibn Hajar al-Asqalani" },
    desc:   { ar: "أحاديث الأحكام مرتبة على أبواب الفقه.",
              fr: "Les hadiths relatifs aux règles juridiques, classés par chapitres de fiqh.",
              en: "The hadith on legal rulings, arranged by chapters of fiqh." },
    file: "books/bulugh-maram.pdf"
  },
  {
    id: "aqida-tahawiyya", cat: "aqida",
    title:  { ar: "العقيدة الطحاوية", fr: "Al-Aqida at-Tahawiyya", en: "Al-Aqida at-Tahawiyya" },
    author: { ar: "الإمام الطحاوي", fr: "Imam at-Tahawi", en: "Imam at-Tahawi" },
    desc:   { ar: "متن مختصر جامع في بيان عقيدة أهل السنة والجماعة.",
              fr: "Un texte bref qui expose la croyance des gens de la Sunna.",
              en: "A short text setting out the creed of the people of the Sunna." },
    file: "books/aqida-tahawiyya.pdf"
  },
  {
    id: "shifa", cat: "sira", featured: true,
    title:  { ar: "الشفا بتعريف حقوق المصطفى", fr: "Ash-Shifa", en: "Ash-Shifa" },
    author: { ar: "القاضي عياض", fr: "Al-Qadi Iyad", en: "Al-Qadi Iyad" },
    desc:   { ar: "كتاب في شمائل النبي ﷺ وحقوقه، لعالم المغرب القاضي عياض السبتي.",
              fr: "Un ouvrage sur les qualités et les droits du Prophète ﷺ, par le grand savant du Maghreb, al-Qadi Iyad.",
              en: "A work on the qualities and rights of the Prophet ﷺ, by the great scholar of the Maghreb, al-Qadi Iyad." },
    files: ["books/shifa-1.pdf", "books/shifa-2.pdf", "books/shifa-3.pdf"]
  },
  {
    id: "sira-ibn-hisham", cat: "sira", featured: true,
    title:  { ar: "السيرة النبوية", fr: "La Sira du Prophète ﷺ", en: "The Sira of the Prophet ﷺ" },
    author: { ar: "بثلاث لغات", fr: "En trois langues", en: "In three languages" },
    desc:   { ar: "سيرة النبي ﷺ: بالعربية سيرة ابن هشام (جزءان)، وبالفرنسية والإنجليزية «مختصر السيرة النبوية وشمائله» للشيخ هيثم سرحان، المدرس السابق بالمسجد النبوي.",
              fr: "La vie du Prophète ﷺ : en arabe la Sira d'Ibn Hisham (2 volumes) ; en français et en anglais le résumé de la biographie du Prophète par Sheykh Haytham Sarhan, ancien enseignant à la Mosquée du Prophète.",
              en: "The life of the Prophet ﷺ: in Arabic the Sira of Ibn Hisham (2 volumes); in French and English the concise biography by Shaykh Haytham Sarhan, former teacher at the Prophet's Mosque." },
    /* FR o EN: lien l PDF rasmi f IslamHouse (tawzi3 majjani, ma tsakhkhetch f site). */
    files: [
      { label: { ar: "العربية — ابن هشام ج1", fr: "Arabe — Ibn Hisham t.1", en: "Arabic — Ibn Hisham vol. 1" }, file: "books/sira-ibn-hisham-1.pdf" },
      { label: { ar: "العربية — ابن هشام ج2", fr: "Arabe — Ibn Hisham t.2", en: "Arabic — Ibn Hisham vol. 2" }, file: "books/sira-ibn-hisham-2.pdf" },
      { label: { ar: "الفرنسية", fr: "Français", en: "French" }, file: "https://d1.islamhouse.com/data/fr/ih_books/single/fr-biographie-du-prophete.pdf" },
      { label: { ar: "الإنجليزية", fr: "Anglais", en: "English" }, file: "https://d1.islamhouse.com/data/en/ih_books/single3/en-concise-biography.pdf" }
    ]
  },

  /* ---- Tab3at 9dima dyal Sira b fransawiya o b ngliziya (molk 3amm) ---- */
  {
    id: "sira-abulfeda-fr", cat: "sira",
    title:  { ar: "السيرة النبوية لأبي الفداء (بالفرنسية)", fr: "Vie de Mohammed, d'Abou'l-Féda", en: "Life of Muhammad by Abu al-Fida (French)" },
    author: { ar: "أبو الفداء، ترجمة نويل دي فرجيه", fr: "Abou'l-Féda, trad. Noël Desvergers", en: "Abu al-Fida, tr. Noël Desvergers" },
    desc:   { ar: "سيرة النبي ﷺ من تاريخ أبي الفداء (ت 732 هـ)، النص العربي مع ترجمة فرنسية، طبعة باريس 1837.",
              fr: "La vie du Prophète ﷺ tirée de l'histoire d'Abou'l-Féda (m. 1331), texte arabe et traduction française, Paris, 1837.",
              en: "The life of the Prophet ﷺ from the history of Abu al-Fida (d. 1331), Arabic text with a French translation, Paris, 1837." },
    file: "books/sira-abulfeda-fr.pdf"
  },
  {
    id: "sira-ameer-ali-en", cat: "sira",
    title:  { ar: "حياة النبي محمد ﷺ وتعاليمه (بالإنجليزية)", fr: "Vie et enseignements de Mohammed (en anglais)", en: "The Life and Teachings of Mohammed" },
    author: { ar: "سيد أمير علي", fr: "Syed Ameer Ali", en: "Syed Ameer Ali" },
    desc:   { ar: "سيرة النبي ﷺ ورسالته بالإنجليزية، للقاضي الهندي سيد أمير علي، طبعة لندن 1891.",
              fr: "La vie et le message du Prophète ﷺ en anglais, par le juriste indien Syed Ameer Ali, Londres, 1891.",
              en: "The life and message of the Prophet ﷺ, by the Indian jurist Syed Ameer Ali, London, 1891." },
    file: "books/sira-ameer-ali-en.pdf"
  },
  {
    id: "adhkar-nawawi", cat: "adab", featured: true,
    title:  { ar: "الأذكار", fr: "Al-Adhkar", en: "Al-Adhkar" },
    author: { ar: "الإمام النووي", fr: "Imam an-Nawawi", en: "Imam an-Nawawi" },
    desc:   { ar: "جامع لأذكار اليوم والليلة والأدعية المأثورة.",
              fr: "Un recueil des invocations du jour et de la nuit.",
              en: "A collection of the supplications of the day and the night." },
    file: "books/adhkar-nawawi.pdf"
  },
  {
    id: "ihya", cat: "adab",
    title:  { ar: "إحياء علوم الدين", fr: "Ihya Ulum ad-Din", en: "Ihya Ulum ad-Din" },
    author: { ar: "أبو حامد الغزالي", fr: "Abu Hamid al-Ghazali", en: "Abu Hamid al-Ghazali" },
    desc:   { ar: "موسوعة في العبادات والأخلاق وتزكية النفس.",
              fr: "Une vaste œuvre sur l'adoration, l'éthique et la purification de l'âme.",
              en: "A vast work on worship, ethics and the purification of the soul." },
    files: ["books/ihya-1.pdf", "books/ihya-2.pdf", "books/ihya-3.pdf", "books/ihya-4.pdf", "books/ihya-5.pdf"]
  },
  {
    id: "ajurrumiyya", cat: "lugha",
    title:  { ar: "المقدمة الآجرومية", fr: "Al-Ajurrumiyya", en: "Al-Ajurrumiyya" },
    author: { ar: "ابن آجروم الصنهاجي", fr: "Ibn Ajurrum as-Sanhaji", en: "Ibn Ajurrum as-Sanhaji" },
    desc:   { ar: "أشهر متن للمبتدئين في النحو العربي، لعالم فاس ابن آجروم.",
              fr: "Le texte d'initiation à la grammaire arabe le plus connu, par le savant de Fès Ibn Ajurrum.",
              en: "The best-known primer of Arabic grammar, by the scholar of Fez, Ibn Ajurrum." },
    file: ""
  },
  {
    id: "sahih-muslim", cat: "hadith", featured: true,
    title:  { ar: "صحيح مسلم", fr: "Sahih Muslim", en: "Sahih Muslim" },
    author: { ar: "الإمام مسلم بن الحجاج", fr: "Imam Muslim", en: "Imam Muslim" },
    desc:   { ar: "ثاني أصحّ كتب الحديث بعد صحيح البخاري، مرتّب ترتيبا محكما.",
              fr: "Le deuxième recueil de hadiths authentiques après Sahih al-Bukhari, réputé pour son classement rigoureux.",
              en: "The second most authentic collection of hadith after Sahih al-Bukhari, known for its careful arrangement." },
    file: "books/sahih-muslim.pdf"
  },
  {
    id: "umdat-ahkam", cat: "hadith",
    title:  { ar: "عمدة الأحكام", fr: "Umdat al-Ahkam", en: "Umdat al-Ahkam" },
    author: { ar: "عبد الغني المقدسي", fr: "Abd al-Ghani al-Maqdisi", en: "Abd al-Ghani al-Maqdisi" },
    desc:   { ar: "أحاديث الأحكام مما اتفق عليه البخاري ومسلم.",
              fr: "Les hadiths juridiques sur lesquels al-Bukhari et Muslim s'accordent.",
              en: "The hadith on legal rulings agreed upon by al-Bukhari and Muslim." },
    file: "books/umdat-ahkam.pdf"
  },
  {
    id: "bidayat-mujtahid", cat: "fiqh",
    title:  { ar: "بداية المجتهد ونهاية المقتصد", fr: "Bidayat al-Mujtahid", en: "Bidayat al-Mujtahid" },
    author: { ar: "ابن رشد الحفيد", fr: "Ibn Rushd (Averroès)", en: "Ibn Rushd (Averroes)" },
    desc:   { ar: "كتاب في الفقه المقارن، يعرض أقوال المذاهب وأدلتها وأسباب الخلاف.",
              fr: "Un ouvrage de fiqh comparé qui expose les avis des écoles, leurs preuves et les causes de leurs divergences.",
              en: "A work of comparative fiqh setting out the views of the schools, their evidence and the reasons they differ." },
    file: "books/bidayat-mujtahid.pdf"
  },
  {
    id: "zad-maad", cat: "sira", featured: true,
    title:  { ar: "زاد المعاد في هدي خير العباد", fr: "Zad al-Ma'ad", en: "Zad al-Ma'ad" },
    author: { ar: "ابن قيم الجوزية", fr: "Ibn Qayyim al-Jawziyya", en: "Ibn Qayyim al-Jawziyya" },
    desc:   { ar: "هدي النبي ﷺ في عباداته ومعاملاته وسيرته.",
              fr: "La guidée du Prophète ﷺ dans son adoration, ses relations et sa vie.",
              en: "The guidance of the Prophet ﷺ in his worship, his dealings and his life." },
    file: "books/zad-maad.pdf"
  },
  {
    id: "shamail", cat: "sira",
    title:  { ar: "الشمائل المحمدية", fr: "Ash-Shama'il al-Muhammadiyya", en: "Ash-Shama'il al-Muhammadiyya" },
    author: { ar: "الإمام الترمذي", fr: "Imam at-Tirmidhi", en: "Imam at-Tirmidhi" },
    desc:   { ar: "أحاديث في صفة النبي ﷺ الخَلقية والخُلقية.",
              fr: "Des hadiths décrivant l'apparence et le caractère du Prophète ﷺ.",
              en: "Hadith describing the appearance and character of the Prophet ﷺ." },
    file: "books/shamail.pdf"
  },
  {
    id: "adab-mufrad", cat: "adab",
    title:  { ar: "الأدب المفرد", fr: "Al-Adab al-Mufrad", en: "Al-Adab al-Mufrad" },
    author: { ar: "الإمام البخاري", fr: "Imam al-Bukhari", en: "Imam al-Bukhari" },
    desc:   { ar: "أحاديث وآثار في الآداب والأخلاق وحسن المعاملة.",
              fr: "Des hadiths et des récits sur les bonnes manières et le bon comportement.",
              en: "Hadith and reports on good manners and good conduct." },
    file: "books/adab-mufrad.pdf"
  },
  {
    id: "dalail-khayrat", cat: "adab",
    title:  { ar: "دلائل الخيرات", fr: "Dala'il al-Khayrat", en: "Dala'il al-Khayrat" },
    author: { ar: "الإمام الجزولي", fr: "Imam al-Jazuli", en: "Imam al-Jazuli" },
    desc:   { ar: "كتاب في الصلاة على النبي ﷺ، للإمام الجزولي دفين مراكش.",
              fr: "Un recueil de prières sur le Prophète ﷺ, par l'imam al-Jazuli, enterré à Marrakech.",
              en: "A collection of prayers upon the Prophet ﷺ, by Imam al-Jazuli, who is buried in Marrakesh." },
    file: "books/dalail-khayrat.pdf"
  },
  {
    id: "tuhfat-atfal", cat: "quran",
    title:  { ar: "تحفة الأطفال", fr: "Tuhfat al-Atfal", en: "Tuhfat al-Atfal" },
    author: { ar: "سليمان الجمزوري", fr: "Sulayman al-Jamzuri", en: "Sulayman al-Jamzuri" },
    desc:   { ar: "منظومة مختصرة للمبتدئين في أحكام تجويد القرآن.",
              fr: "Un court poème didactique sur les règles de récitation du Coran (tajwid), pour débutants.",
              en: "A short teaching poem on the rules of Quran recitation (tajwid), for beginners." },
    file: "books/tuhfat-atfal.pdf"
  },
  {
    id: "alfiyya", cat: "lugha",
    title:  { ar: "ألفية ابن مالك", fr: "Alfiyyat Ibn Malik", en: "Alfiyyat Ibn Malik" },
    author: { ar: "ابن مالك الأندلسي", fr: "Ibn Malik al-Andalusi", en: "Ibn Malik al-Andalusi" },
    desc:   { ar: "منظومة من ألف بيت في النحو والصرف.",
              fr: "Un poème de mille vers sur la grammaire et la morphologie arabes.",
              en: "A poem of a thousand verses on Arabic grammar and morphology." },
    file: "books/alfiyya.pdf"
  },

  /* ---- Tab3at 9dima (molk 3amm) f Archive.org: PDF kbir, donc kayt7ell direct men Archive.org. ---- */
  {
    id: "sunan-abi-dawud", cat: "hadith",
    title:  { ar: "سنن أبي داود", fr: "Sunan Abi Dawud", en: "Sunan Abi Dawud" },
    author: { ar: "الإمام أبو داود السجستاني", fr: "Imam Abu Dawud", en: "Imam Abu Dawud" },
    desc:   { ar: "أحد الكتب الستة، يجمع أحاديث الأحكام مرتبة على أبواب الفقه. طبعة هندية حجرية قديمة (1847) في جزأين.",
              fr: "L'un des six grands recueils, consacré aux hadiths juridiques classés par chapitres de fiqh. Ancienne édition lithographiée indienne (1847), en deux volumes.",
              en: "One of the six major collections, devoted to hadith on legal rulings arranged by chapters of fiqh. Old Indian lithograph edition (1847), in two volumes." },
    files: ["https://archive.org/download/in.ernet.dli.2015.296964/2015.296964.Sunan-Abu.pdf", "https://archive.org/download/in.ernet.dli.2015.296966/2015.296966.Sunan-Abu.pdf"]
  },
  {
    id: "sunan-tirmidhi", cat: "hadith",
    title:  { ar: "سنن الترمذي (الجامع)", fr: "Sunan at-Tirmidhi", en: "Sunan at-Tirmidhi" },
    author: { ar: "الإمام الترمذي", fr: "Imam at-Tirmidhi", en: "Imam at-Tirmidhi" },
    desc:   { ar: "أحد الكتب الستة، يذكر درجة كل حديث وأقوال الفقهاء فيه. طبعة هندية حجرية قديمة (1849).",
              fr: "L'un des six grands recueils ; l'auteur y précise le degré de chaque hadith et les avis des juristes. Ancienne édition lithographiée indienne (1849).",
              en: "One of the six major collections; the author notes the grade of each hadith and the views of the jurists. Old Indian lithograph edition (1849)." },
    file: "https://archive.org/download/in.ernet.dli.2015.323804/2015.323804.Jame-Tirmizi.pdf"
  },
  {
    id: "sunan-nasai", cat: "hadith",
    title:  { ar: "سنن النسائي", fr: "Sunan an-Nasa'i", en: "Sunan an-Nasa'i" },
    author: { ar: "الإمام النسائي", fr: "Imam an-Nasa'i", en: "Imam an-Nasa'i" },
    desc:   { ar: "أحد الكتب الستة، معروف بدقة شرطه في الرجال. طبعة المطبعة النظامية بكانبور (1299 هـ).",
              fr: "L'un des six grands recueils, connu pour la rigueur de son auteur dans le choix des transmetteurs. Édition de Kanpur, 1299 H (vers 1882).",
              en: "One of the six major collections, known for its author's strict standards for narrators. Kanpur edition, 1299 AH (about 1882)." },
    file: "https://archive.org/download/dli.ernet.432388/432388-Sunana%20Nasai.pdf"
  },
  {
    id: "sunan-ibn-majah", cat: "hadith",
    title:  { ar: "سنن ابن ماجه", fr: "Sunan Ibn Majah", en: "Sunan Ibn Majah" },
    author: { ar: "الإمام ابن ماجه القزويني", fr: "Imam Ibn Majah", en: "Imam Ibn Majah" },
    desc:   { ar: "سادس الكتب الستة، مرتب على الكتب والأبواب. طبعة المطبع الفاروقي بدلهي (القرن 19).",
              fr: "Le sixième des six grands recueils, organisé en livres et chapitres. Édition al-Farouqi de Delhi (XIXe siècle).",
              en: "The sixth of the six major collections, organised into books and chapters. Al-Farooqi edition, Delhi (19th century)." },
    file: "https://archive.org/download/AAlexandrina-163607/163607%20-%20%D8%B3%D9%86%D9%86%20%D8%A7%D8%A8%D9%86%20%D9%85%D8%A7%D8%AC%D8%A9.pdf"
  },

  /* ---- Lien khariji l Wikisource: ma kaynach tab3a 9dima f Archive.org. ---- */
  {
    id: "tafsir-qurtubi", cat: "quran",
    title:  { ar: "الجامع لأحكام القرآن", fr: "Tafsir al-Qurtubi", en: "Tafsir al-Qurtubi" },
    author: { ar: "الإمام القرطبي", fr: "Imam al-Qurtubi", en: "Imam al-Qurtubi" },
    desc:   { ar: "تفسير موسّع يعتني بآيات الأحكام، لعالم الأندلس الإمام القرطبي. يُقرأ على ويكي مصدر.",
              fr: "Un vaste commentaire attentif aux versets juridiques, par le savant andalou al-Qurtubi. À lire sur Wikisource.",
              en: "A vast commentary with particular attention to the legal verses, by the Andalusian scholar al-Qurtubi. Read on Wikisource." },
    file: "https://ar.wikisource.org/wiki/الجامع_لأحكام_القرآن"
  },
  {
    id: "muqaddima-ibn-khaldun", cat: "sira",
    title:  { ar: "مقدمة ابن خلدون", fr: "La Muqaddima", en: "The Muqaddima" },
    author: { ar: "عبد الرحمن بن خلدون", fr: "Ibn Khaldoun", en: "Ibn Khaldun" },
    desc:   { ar: "كتاب في علم العمران وأحوال الدول والمجتمعات، مدخل لتاريخ ابن خلدون. طبعة مطبعة التقدم بالقاهرة (1904).",
              fr: "Un ouvrage sur la civilisation, les États et les sociétés, introduction à l'histoire d'Ibn Khaldoun. Édition du Caire, 1904.",
              en: "A work on civilisation, states and societies, written as the introduction to Ibn Khaldun's history. Cairo edition, 1904." },
    file: "https://archive.org/download/almuqaddimah00ibnk/almuqaddimah00ibnk.pdf"
  }
];
