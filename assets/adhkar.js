/* ============================================================
   ADHKAR — saba7, masa2, o adhkar yawmiya.

   Kol dhikr:  ar (nass), fr / en (ma3na), n (3adad lmarrat), src (masdar).
   "when":  "m" = saba7 ghir,  "e" = masa2 ghir,  bla "when" = bjouj.
   Bach tzid dhikr: zid bloc f la liste li bghiti.
   ============================================================ */
(function () {
  "use strict";
  var root = document.getElementById("adhkar");
  if (!root) return;

  var KURSI = "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ";
  var TAHLIL = "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ";
  var TAHLIL_FR = "Nul ne mérite d'être adoré sauf Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose.";
  var TAHLIL_EN = "None has the right to be worshipped but Allah alone, without partner. His is the dominion, His is the praise, and He is able to do all things.";

  /* ---------- Saba7 o masa2 ---------- */
  var DAY = [
    { ar: KURSI, n: 1,
      fr: "Le verset du Trône (Ayat al-Kursi).", en: "The Verse of the Throne (Ayat al-Kursi).",
      src: { ar: "سورة البقرة: 255", fr: "Coran 2:255", en: "Quran 2:255" } },
    { ar: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", n: 3,
      fr: "Sourate al-Ikhlas.", en: "Surah al-Ikhlas.",
      src: { ar: "سورة الإخلاص", fr: "Coran 112", en: "Quran 112" } },
    { ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ", n: 3,
      fr: "Sourate al-Falaq.", en: "Surah al-Falaq.",
      src: { ar: "سورة الفلق", fr: "Coran 113", en: "Quran 113" } },
    { ar: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ", n: 3,
      fr: "Sourate an-Nas.", en: "Surah an-Nas.",
      src: { ar: "سورة الناس", fr: "Coran 114", en: "Quran 114" } },

    { when: "m", n: 1,
      ar: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
      fr: "Nous voici au matin, et la royauté appartient à Allah. Louange à Allah. Nul ne mérite d'être adoré sauf Allah, Seul, sans associé… Seigneur, je Te demande le bien de ce jour et de ce qui le suit, et je cherche refuge auprès de Toi contre son mal. Seigneur, protège-moi de la paresse et des maux de la vieillesse, du châtiment du Feu et de celui de la tombe.",
      en: "We have reached the morning, and the dominion belongs to Allah. Praise be to Allah. None has the right to be worshipped but Allah alone, without partner… My Lord, I ask You for the good of this day and what follows it, and I seek refuge in You from its evil. My Lord, protect me from laziness and the ills of old age, from the punishment of the Fire and of the grave.",
      src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
    { when: "e", n: 1,
      ar: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
      fr: "Nous voici au soir, et la royauté appartient à Allah. Louange à Allah. Nul ne mérite d'être adoré sauf Allah, Seul, sans associé… Seigneur, je Te demande le bien de cette nuit et de ce qui la suit, et je cherche refuge auprès de Toi contre son mal. Seigneur, protège-moi de la paresse et des maux de la vieillesse, du châtiment du Feu et de celui de la tombe.",
      en: "We have reached the evening, and the dominion belongs to Allah. Praise be to Allah. None has the right to be worshipped but Allah alone, without partner… My Lord, I ask You for the good of this night and what follows it, and I seek refuge in You from its evil. My Lord, protect me from laziness and the ills of old age, from the punishment of the Fire and of the grave.",
      src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },

    { when: "m", n: 1,
      ar: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
      fr: "Ô Allah, c'est par Toi que nous atteignons le matin et le soir, par Toi que nous vivons et mourons, et vers Toi est la résurrection.",
      en: "O Allah, by You we reach the morning and the evening, by You we live and die, and to You is the resurrection.",
      src: { ar: "رواه الترمذي", fr: "At-Tirmidhi", en: "At-Tirmidhi" } },
    { when: "e", n: 1,
      ar: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
      fr: "Ô Allah, c'est par Toi que nous atteignons le soir et le matin, par Toi que nous vivons et mourons, et vers Toi est le retour.",
      en: "O Allah, by You we reach the evening and the morning, by You we live and die, and to You is the final return.",
      src: { ar: "رواه الترمذي", fr: "At-Tirmidhi", en: "At-Tirmidhi" } },

    { n: 1,
      ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
      fr: "Ô Allah, Tu es mon Seigneur, nul ne mérite d'être adoré sauf Toi. Tu m'as créé et je suis Ton serviteur ; je tiens mon engagement envers Toi autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j'ai commis. Je reconnais Ton bienfait sur moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés sauf Toi. (Le maître des demandes de pardon.)",
      en: "O Allah, You are my Lord; none has the right to be worshipped but You. You created me and I am Your servant, and I keep my covenant with You as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You. (The master supplication for forgiveness.)",
      src: { ar: "رواه البخاري", fr: "Al-Bukhari", en: "Al-Bukhari" } },

    { when: "m", n: 1,
      ar: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
      fr: "Nous voici au matin sur la nature originelle de l'islam, sur la parole de sincérité, sur la religion de notre Prophète Muhammad ﷺ et sur la voie de notre père Ibrahim, pur monothéiste et soumis, qui n'était pas du nombre des associateurs.",
      en: "We have reached the morning upon the natural way of Islam, upon the word of sincerity, upon the religion of our Prophet Muhammad ﷺ and the way of our father Ibrahim, upright and submitting, who was not of those who associate partners with Allah.",
      src: { ar: "رواه أحمد", fr: "Ahmad", en: "Ahmad" } },

    { n: 1,
      ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي، وَعَنْ يَمِينِي وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
      fr: "Ô Allah, je Te demande le pardon et le salut dans ce monde et dans l'au-delà, dans ma religion, ma vie, ma famille et mes biens. Ô Allah, couvre mes défauts et apaise mes craintes. Protège-moi par devant et par derrière, à ma droite et à ma gauche, et au-dessus de moi ; et je cherche refuge dans Ta grandeur contre ce qui pourrait me surprendre par en dessous.",
      en: "O Allah, I ask You for pardon and well-being in this world and the next, in my religion, my worldly life, my family and my wealth. O Allah, cover my faults and calm my fears. Protect me from in front and from behind, on my right and on my left, and from above, and I seek refuge in Your greatness from being taken unawares from beneath.",
      src: { ar: "رواه أبو داود وابن ماجه", fr: "Abu Dawud, Ibn Majah", en: "Abu Dawud, Ibn Majah" } },

    { n: 3,
      ar: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      fr: "Au nom d'Allah, Celui dont le nom protège de tout mal sur terre et dans le ciel ; Il est Celui qui entend tout et sait tout.",
      en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
      src: { ar: "رواه أبو داود والترمذي", fr: "Abu Dawud, At-Tirmidhi", en: "Abu Dawud, At-Tirmidhi" } },
    { n: 3,
      ar: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا",
      fr: "J'agrée Allah comme Seigneur, l'islam comme religion et Muhammad ﷺ comme prophète.",
      en: "I am pleased with Allah as Lord, with Islam as religion and with Muhammad ﷺ as prophet.",
      src: { ar: "رواه أبو داود والترمذي", fr: "Abu Dawud, At-Tirmidhi", en: "Abu Dawud, At-Tirmidhi" } },
    { n: 3,
      ar: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ",
      fr: "Ô Allah, accorde-moi la santé dans mon corps, dans mon ouïe et dans ma vue. Nul ne mérite d'être adoré sauf Toi.",
      en: "O Allah, grant me health in my body, in my hearing and in my sight. None has the right to be worshipped but You.",
      src: { ar: "رواه أبو داود", fr: "Abu Dawud", en: "Abu Dawud" } },
    { n: 7,
      ar: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
      fr: "Allah me suffit. Nul ne mérite d'être adoré sauf Lui. C'est en Lui que je place ma confiance, et Il est le Seigneur du Trône immense.",
      en: "Allah is sufficient for me. None has the right to be worshipped but Him. In Him I put my trust, and He is the Lord of the mighty Throne.",
      src: { ar: "رواه أبو داود", fr: "Abu Dawud", en: "Abu Dawud" } },
    { n: 1,
      ar: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
      fr: "Ô Vivant, ô Toi qui subsistes par Toi-même, j'implore le secours de Ta miséricorde : améliore toute ma situation et ne me laisse pas à moi-même, ne serait-ce qu'un clin d'œil.",
      en: "O Ever-Living, O Sustainer of all, by Your mercy I seek help: set all my affairs right and do not leave me to myself, even for the blink of an eye.",
      src: { ar: "رواه النسائي في الكبرى والحاكم", fr: "An-Nasa'i, Al-Hakim", en: "An-Nasa'i, Al-Hakim" } },

    { when: "m", n: 1,
      ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
      fr: "Ô Allah, je Te demande un savoir utile, une subsistance licite et des œuvres agréées.",
      en: "O Allah, I ask You for beneficial knowledge, good provision and deeds that are accepted.",
      src: { ar: "رواه ابن ماجه", fr: "Ibn Majah", en: "Ibn Majah" } },
    { when: "m", n: 3,
      ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
      fr: "Gloire et louange à Allah, autant que le nombre de Ses créatures, autant qu'il Lui plaît, autant que le poids de Son Trône et autant que l'encre de Ses paroles.",
      en: "Glory and praise be to Allah, as many as His creatures, as much as pleases Him, as heavy as His Throne and as much as the ink of His words.",
      src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
    { when: "e", n: 3,
      ar: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
      fr: "Je cherche refuge dans les paroles parfaites d'Allah contre le mal de ce qu'Il a créé.",
      en: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
      src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },

    { n: 10, ar: TAHLIL, fr: TAHLIL_FR, en: TAHLIL_EN,
      src: { ar: "رواه أبو داود وابن ماجه", fr: "Abu Dawud, Ibn Majah", en: "Abu Dawud, Ibn Majah" } },
    { n: 100,
      ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
      fr: "Gloire et louange à Allah.", en: "Glory and praise be to Allah.",
      src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
    { n: 10,
      ar: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
      fr: "Ô Allah, accorde Tes éloges et Ton salut à notre Prophète Muhammad.",
      en: "O Allah, send Your blessings and peace upon our Prophet Muhammad.",
      src: { ar: "رواه الطبراني", fr: "At-Tabarani", en: "At-Tabarani" } }
  ];

  /* ---------- Adhkar yawmiya (b lmonasaba) ---------- */
  var DAILY = [
    { title: { ar: "الاستيقاظ من النوم", fr: "Au réveil", en: "On waking up" }, items: [
      { n: 1, ar: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        fr: "Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et vers Lui est la résurrection.",
        en: "Praise be to Allah who gave us life after causing us to die, and to Him is the resurrection.",
        src: { ar: "رواه البخاري", fr: "Al-Bukhari", en: "Al-Bukhari" } }
    ] },
    { title: { ar: "دخول الخلاء والخروج منه", fr: "Aux toilettes", en: "Entering and leaving the toilet" }, items: [
      { n: 1, ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
        fr: "En entrant : Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles.",
        en: "On entering: O Allah, I seek refuge in You from the male and female devils.",
        src: { ar: "متفق عليه", fr: "Al-Bukhari, Muslim", en: "Al-Bukhari, Muslim" } },
      { n: 1, ar: "غُفْرَانَكَ",
        fr: "En sortant : J'implore Ton pardon.", en: "On leaving: I ask Your forgiveness.",
        src: { ar: "رواه أبو داود والترمذي", fr: "Abu Dawud, At-Tirmidhi", en: "Abu Dawud, At-Tirmidhi" } }
    ] },
    { title: { ar: "بعد الوضوء", fr: "Après les ablutions", en: "After ablution" }, items: [
      { n: 1, ar: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
        fr: "J'atteste que nul ne mérite d'être adoré sauf Allah, Seul, sans associé, et j'atteste que Muhammad est Son serviteur et Son messager.",
        en: "I bear witness that none has the right to be worshipped but Allah alone, without partner, and I bear witness that Muhammad is His servant and messenger.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } }
    ] },
    { title: { ar: "الخروج من المنزل", fr: "En sortant de la maison", en: "Leaving the house" }, items: [
      { n: 1, ar: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        fr: "Au nom d'Allah, je place ma confiance en Allah ; il n'y a de force ni de puissance que par Allah.",
        en: "In the name of Allah, I put my trust in Allah; there is no might and no power except by Allah.",
        src: { ar: "رواه أبو داود والترمذي", fr: "Abu Dawud, At-Tirmidhi", en: "Abu Dawud, At-Tirmidhi" } }
    ] },
    { title: { ar: "دخول المسجد والخروج منه", fr: "À la mosquée", en: "Entering and leaving the mosque" }, items: [
      { n: 1, ar: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        fr: "En entrant : Ô Allah, ouvre-moi les portes de Ta miséricorde.",
        en: "On entering: O Allah, open for me the gates of Your mercy.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
      { n: 1, ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
        fr: "En sortant : Ô Allah, je Te demande de Ta grâce.",
        en: "On leaving: O Allah, I ask You of Your bounty.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } }
    ] },
    { title: { ar: "بعد الأذان", fr: "Après l'appel à la prière", en: "After the call to prayer" }, items: [
      { n: 1, ar: "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
        fr: "Ô Allah, Seigneur de cet appel parfait et de la prière que l'on va accomplir, accorde à Muhammad la place éminente et le mérite, et ressuscite-le à la station louable que Tu lui as promise.",
        en: "O Allah, Lord of this perfect call and of the prayer about to be established, grant Muhammad the place of nearness and excellence, and raise him to the praiseworthy station You have promised him.",
        src: { ar: "رواه البخاري", fr: "Al-Bukhari", en: "Al-Bukhari" } }
    ] },
    { title: { ar: "بعد الصلاة", fr: "Après la prière", en: "After the prayer" }, items: [
      { n: 3, ar: "أَسْتَغْفِرُ اللَّهَ",
        fr: "Je demande pardon à Allah.", en: "I ask Allah for forgiveness.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
      { n: 1, ar: "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        fr: "Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la majesté et de la générosité.",
        en: "O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honour.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
      { n: 33, ar: "سُبْحَانَ اللَّهِ", fr: "Gloire à Allah.", en: "Glory be to Allah.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
      { n: 33, ar: "الْحَمْدُ لِلَّهِ", fr: "Louange à Allah.", en: "Praise be to Allah.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
      { n: 33, ar: "اللَّهُ أَكْبَرُ", fr: "Allah est le Plus Grand.", en: "Allah is the Greatest.",
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
      { n: 1, ar: TAHLIL, fr: "Pour compléter la centaine : " + TAHLIL_FR, en: "To complete the hundred: " + TAHLIL_EN,
        src: { ar: "رواه مسلم", fr: "Muslim", en: "Muslim" } },
      { n: 1, ar: KURSI, fr: "Le verset du Trône (Ayat al-Kursi).", en: "The Verse of the Throne (Ayat al-Kursi).",
        src: { ar: "رواه النسائي", fr: "An-Nasa'i", en: "An-Nasa'i" } }
    ] },
    { title: { ar: "الطعام", fr: "Le repas", en: "Eating" }, items: [
      { n: 1, ar: "بِسْمِ اللَّهِ",
        fr: "Avant de manger : Au nom d'Allah.", en: "Before eating: In the name of Allah.",
        src: { ar: "رواه أبو داود والترمذي", fr: "Abu Dawud, At-Tirmidhi", en: "Abu Dawud, At-Tirmidhi" } },
      { n: 1, ar: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        fr: "Après le repas : Louange à Allah qui m'a nourri de ceci et me l'a accordé sans force ni puissance de ma part.",
        en: "After eating: Praise be to Allah who fed me this and provided it for me, with no might or power on my part.",
        src: { ar: "رواه أبو داود والترمذي", fr: "Abu Dawud, At-Tirmidhi", en: "Abu Dawud, At-Tirmidhi" } }
    ] },
    { title: { ar: "الركوب والسفر", fr: "En montant dans un véhicule", en: "Travelling" }, items: [
      { n: 1, ar: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ",
        fr: "Gloire à Celui qui a mis ceci à notre service alors que nous n'étions pas capables de le maîtriser ; et c'est vers notre Seigneur que nous retournerons.",
        en: "Glory be to Him who has subjected this to us, for we could not have done it ourselves; and to our Lord we shall surely return.",
        src: { ar: "سورة الزخرف: 13-14", fr: "Coran 43:13-14", en: "Quran 43:13-14" } }
    ] },
    { title: { ar: "عند الهمّ والكرب", fr: "Dans l'inquiétude", en: "In times of worry" }, items: [
      { n: 1, ar: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
        fr: "Nul ne mérite d'être adoré sauf Toi. Gloire à Toi ! J'ai vraiment été du nombre des injustes.",
        en: "None has the right to be worshipped but You. Glory be to You! I have indeed been among the wrongdoers.",
        src: { ar: "سورة الأنبياء: 87", fr: "Coran 21:87", en: "Quran 21:87" } }
    ] },
    { title: { ar: "عند النوم", fr: "Avant de dormir", en: "Before sleeping" }, items: [
      { n: 1, ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        fr: "C'est en Ton nom, ô Allah, que je meurs et que je vis.",
        en: "In Your name, O Allah, I die and I live.",
        src: { ar: "رواه البخاري", fr: "Al-Bukhari", en: "Al-Bukhari" } },
      { n: 3, ar: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
        fr: "Ô Allah, préserve-moi de Ton châtiment le jour où Tu ressusciteras Tes serviteurs.",
        en: "O Allah, protect me from Your punishment on the day You resurrect Your servants.",
        src: { ar: "رواه أبو داود والترمذي", fr: "Abu Dawud, At-Tirmidhi", en: "Abu Dawud, At-Tirmidhi" } },
      { n: 1, ar: KURSI, fr: "Le verset du Trône (Ayat al-Kursi).", en: "The Verse of the Throne (Ayat al-Kursi).",
        src: { ar: "رواه البخاري", fr: "Al-Bukhari", en: "Al-Bukhari" } }
    ] }
  ];

  var T = {
    ar: { m: "أذكار الصباح", e: "أذكار المساء", times: "{n} مرات", once: "مرة واحدة",
          done: "تمّ", reset: "إعادة العدّ", progress: "{a} من {b}", tap: "اضغط للعدّ",
          allDone: "أتممت أذكار هذا القسم، تقبّل الله منك.", all: "كل الأقسام", prev: "السابق", next: "التالي",
          one: "ذكر واحد", many: "{n} أذكار", toc: "أقسام الأذكار" },
    fr: { m: "Invocations du matin", e: "Invocations du soir", times: "{n} fois", once: "1 fois",
          done: "Terminé", reset: "Remettre à zéro", progress: "{a} sur {b}", tap: "Appuyez pour compter",
          allDone: "Vous avez terminé cette partie. Qu\u2019Allah accepte de vous.", all: "Toutes les parties", prev: "Précédent", next: "Suivant",
          one: "1 invocation", many: "{n} invocations", toc: "Parties" },
    en: { m: "Morning adhkar", e: "Evening adhkar", times: "{n} times", once: "Once",
          done: "Done", reset: "Reset the count", progress: "{a} of {b}", tap: "Tap to count",
          allDone: "You have finished this section. May Allah accept it from you.", all: "All sections", prev: "Previous", next: "Next",
          one: "1 dhikr", many: "{n} adhkar", toc: "Sections" }
  };

  function lang() { var l = document.documentElement.lang; return T[l] ? l : "ar"; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* L3add kayt7fed l nhar wa7ed: ghedda kaybda mn zero. */
  var todayKey = new Date().toDateString();
  var counts = {};
  try {
    var s = JSON.parse(localStorage.getItem("aouzal-adhkar") || "null");
    if (s && s.day === todayKey && s.counts) counts = s.counts;
  } catch (e) {}
  function save() { try { localStorage.setItem("aouzal-adhkar", JSON.stringify({ day: todayKey, counts: counts })); } catch (e) {} }

  /* A9sam mre99min, b tartib nhar: mn l fya9 7tta n3as. Saba7 o masa2 homa a9sam b7al lokhrin. */
  function dayItems(which) {
    var res = [];
    DAY.forEach(function (it, i) { if (!it.when || it.when === which) res.push({ it: it, key: which + i }); });
    return res;
  }
  var SECTIONS = [];
  DAILY.forEach(function (g, gi) {
    SECTIONS.push({ title: g.title, items: g.items.map(function (it, ii) { return { it: it, key: "d" + gi + "-" + ii }; }) });
    /* Saba7 o masa2 mn be3d "بعد الصلاة" */
    if (gi === 6) {
      SECTIONS.push({ tkey: "m", items: dayItems("m") });
      SECTIONS.push({ tkey: "e", items: dayItems("e") });
    }
  });
  function secTitle(sec, lg) { return sec.tkey ? T[lg][sec.tkey] : (sec.title[lg] || sec.title.fr); }
  function secDone(sec) { return sec.items.filter(function (x) { return (counts[x.key] || 0) >= x.it.n; }).length; }

  /* ?s=N f l URL: l9ism l mfto7 (1..N). Bla s: l fihris. */
  var cur = -1;
  try {
    var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
    if (q >= 1 && q <= SECTIONS.length) cur = q - 1;
  } catch (e) {}
  function go(i) {
    cur = i;
    try { history.replaceState(null, "", location.pathname + (i >= 0 ? "?s=" + (i + 1) : "")); } catch (e) {}
    render(); root.scrollIntoView({ block: "start" });
  }
  function num(n, lg) { return lg === "ar" ? String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }) : String(n); }

  function renderIndex(L, lg) {
    return '<div class="wrap narrow">' +
      '<ol class="adhkar-toc" aria-label="' + esc(L.toc) + '">' + SECTIONS.map(function (sec, i) {
        var n = sec.items.length, d = secDone(sec), full = d === n;
        return '<li><button type="button" class="adhkar-sec' + (full ? " is-done" : "") + '" data-sec="' + i + '">' +
          '<span class="adhkar-num">' + (full ? "✓" : num(i + 1, lg)) + "</span>" +
          '<span class="adhkar-sec-txt"><b>' + esc(secTitle(sec, lg)) + "</b>" +
          "<small>" + esc(n === 1 ? L.one : lg === "ar" ? (n === 2 ? "ذكران" : n + (n > 10 ? " ذكرًا" : " أذكار")) : L.many.replace("{n}", n)) +(d && !full ? " · " + esc(L.progress.replace("{a}", d).replace("{b}", n)) : "") + "</small></span>" +
          "</button></li>";
      }).join("") + "</ol></div>";
  }

  function renderSection(L, lg) {
    var sec = SECTIONS[cur], items = sec.items, doneCount = secDone(sec);
    var pct = items.length ? Math.round(doneCount / items.length * 100) : 0;
    return '<div class="wrap narrow">' +
      '<div class="adhkar-nav">' +
        '<button type="button" class="chip" data-sec="-1">☰ ' + esc(L.all) + "</button>" +
        '<span class="adhkar-nav-step">' +
          (cur > 0 ? '<button type="button" class="chip" data-sec="' + (cur - 1) + '">' + esc(L.prev) + "</button>" : "") +
          (cur < SECTIONS.length - 1 ? '<button type="button" class="chip" data-sec="' + (cur + 1) + '">' + esc(L.next) + "</button>" : "") +
        "</span></div>" +
      '<h2 class="adhkar-title"><span class="adhkar-num">' + num(cur + 1, lg) + "</span>" + esc(secTitle(sec, lg)) + "</h2>" +
      '<div class="adhkar-bar"><div class="adhkar-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' +
        '<span style="width:' + pct + '%"></span></div>' +
        '<span class="adhkar-count">' + esc(L.progress.replace("{a}", doneCount).replace("{b}", items.length)) + "</span>" +
        '<button type="button" class="chip" id="adhkar-reset">' + esc(L.reset) + "</button></div>" +
      (doneCount === items.length && items.length ? '<p class="adhkar-alldone">' + esc(L.allDone) + "</p>" : "") +
      '<ol class="adhkar-list">' + items.map(function (x) {
        var c = counts[x.key] || 0, done = c >= x.it.n;
        var tr = lg === "ar" ? "" : '<p class="dhikr-tr" lang="' + lg + '" dir="ltr">' + esc(x.it[lg] || x.it.fr) + "</p>";
        return '<li class="dhikr' + (done ? " is-done" : "") + '">' +
            '<p class="dhikr-ar" lang="ar" dir="rtl">' + esc(x.it.ar) + "</p>" + tr +
            '<div class="dhikr-foot">' +
              '<span class="dhikr-src">' + esc(x.it.src[lg] || x.it.src.fr) + " · " +
                esc(x.it.n === 1 ? L.once : L.times.replace("{n}", x.it.n)) + "</span>" +
              '<button type="button" class="dhikr-btn" data-key="' + x.key + '" data-n="' + x.it.n + '" aria-label="' + esc(L.tap) + '">' +
                (done ? "✓ " + esc(L.done) : '<b>' + c + "</b> / " + x.it.n) + "</button>" +
            "</div></li>";
      }).join("") + "</ol>" +
    "</div>";
  }

  function render() {
    var lg = lang(), L = T[lg];
    root.innerHTML = cur < 0 ? renderIndex(L, lg) : renderSection(L, lg);

    root.querySelectorAll("[data-sec]").forEach(function (b) {
      b.addEventListener("click", function () { go(+b.dataset.sec); });
    });
    root.querySelectorAll("[data-key]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.key, n = +b.dataset.n;
        if ((counts[k] || 0) >= n) return;
        counts[k] = (counts[k] || 0) + 1;
        save();
        if (navigator.vibrate) { try { navigator.vibrate(counts[k] >= n ? [30, 40, 30] : 15); } catch (e) {} }
        var y = window.scrollY; render(); window.scrollTo(0, y);
      });
    });
    var rs = document.getElementById("adhkar-reset");
    if (rs) rs.addEventListener("click", function () {
      SECTIONS[cur].items.forEach(function (x) { delete counts[x.key]; });
      save(); render();
    });
  }

  render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
