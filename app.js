/* ==========================================================================
   MARKETMATE AI APPLICATION
   Single-page mobile-first web app with localStorage persistence,
   multilingual UI (English, Hindi, Kannada), offline post templates +
   optional GEMINI_API_KEY integration, and Chart.js analytics.
   ========================================================================== */

(function () {
  const STORAGE_KEYS = {
    LANG: 'marketmate_lang',
    SHOP: 'marketmate_shop',
    CAMPAIGN: 'marketmate_active_campaign',
    PLAN: 'marketmate_plan',
    POSTS_SENT: 'marketmate_posts_count'
  };

  const DEFAULT_SHOP = {
    name: 'Sharma Chai Corner',
    type: 'cafe',
    area: 'Bidar',
    phone: '+91 98450 12345',
    products: [
      { name: 'Cold coffee', price: 120 },
      { name: 'Masala chai', price: 25 },
      { name: 'Bun maska', price: 45 }
    ],
    signatureSpice: 'cardamom'
  };

  // Application state
  const state = {
    lang: 'en',
    activeTab: 'home', // home | shop | post | campaign | insights
    campaignSubView: 'deal', // deal | customers
    insightsSubView: 'results', // results | tips | customers
    shop: null,
    activeCampaign: null,
    selectedPlan: 'free',
    postForm: {
      productIndex: 0,
      goal: 'more_customers',
      postLang: 'en',
      audienceId: null,
      audienceLabel: ''
    },
    postResults: null,
    postSource: 'template',
    variationSeed: 0,
    shopSavedNotice: false,
    chartInstance: null
  };

  /* ------------------------------------------------------------------------
     Storage Helpers
     ------------------------------------------------------------------------ */
  function loadState() {
    try {
      const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
      if (savedLang && I18N_DICTIONARY[savedLang]) {
        state.lang = savedLang;
      }
      state.postForm.postLang = state.lang;

      const savedShop = localStorage.getItem(STORAGE_KEYS.SHOP);
      if (savedShop) {
        const parsed = JSON.parse(savedShop);
        state.shop = Object.assign({}, DEFAULT_SHOP, parsed);
      } else {
        state.shop = JSON.parse(JSON.stringify(DEFAULT_SHOP));
        localStorage.setItem(STORAGE_KEYS.SHOP, JSON.stringify(state.shop));
      }

      const savedCampaign = localStorage.getItem(STORAGE_KEYS.CAMPAIGN);
      if (savedCampaign) {
        state.activeCampaign = JSON.parse(savedCampaign);
      }

      const savedPlan = localStorage.getItem(STORAGE_KEYS.PLAN);
      if (savedPlan === 'free' || savedPlan === 'business') {
        state.selectedPlan = savedPlan;
      }
    } catch (e) {
      state.shop = JSON.parse(JSON.stringify(DEFAULT_SHOP));
    }
  }

  function saveShop(shopObj) {
    state.shop = shopObj;
    try {
      localStorage.setItem(STORAGE_KEYS.SHOP, JSON.stringify(shopObj));
    } catch (e) {
      // Ignore storage quota issues
    }
  }

  function saveActiveCampaign(campaignObj) {
    state.activeCampaign = campaignObj;
    try {
      localStorage.setItem(STORAGE_KEYS.CAMPAIGN, JSON.stringify(campaignObj));
    } catch (e) {
      // Ignore storage quota issues
    }
  }

  function t() {
    return I18N_DICTIONARY[state.lang] || I18N_DICTIONARY.en;
  }

  function getSpiceById(id) {
    return SPICES_DATA.find((s) => s.id === id) || SPICES_DATA[0];
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
     Date & Utility Helpers
     ------------------------------------------------------------------------ */
  function formatShortDate(dateObj, lang) {
    const localeMap = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' };
    try {
      return dateObj.toLocaleDateString(localeMap[lang] || 'en-IN', {
        day: 'numeric',
        month: 'short'
      });
    } catch (e) {
      return dateObj.toDateString();
    }
  }

  function addDays(dateObj, days) {
    const d = new Date(dateObj.getTime());
    d.setDate(d.getDate() + days);
    return d;
  }

  function sanitizeHashtag(text) {
    return String(text || '')
      .replace(/[^a-zA-Z0-9\u0900-\u097F\u0C80-\u0CFF]/g, '')
      .slice(0, 24);
  }

  function copyTextToClipboard(text, buttonEl) {
    const dict = t();
    const onDone = () => {
      const original = buttonEl.getAttribute('data-original-label') || dict.post.copy;
      buttonEl.setAttribute('data-original-label', original);
      buttonEl.textContent = dict.post.copied;
      setTimeout(() => {
        buttonEl.textContent = original;
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {
      // Ignore copy error
    }
    document.body.removeChild(ta);
    onDone();
  }

  /* ------------------------------------------------------------------------
     Business-Type Campaign & Customer Group Data
     ------------------------------------------------------------------------ */
  function getCampaignIdeas(shopType, lang) {
    const today = new Date();
    const dStart1 = formatShortDate(today, lang);
    const dEnd1 = formatShortDate(addDays(today, 4), lang);
    const dStart2 = formatShortDate(addDays(today, 2), lang);
    const dEnd2 = formatShortDate(addDays(today, 6), lang);
    const dStart3 = formatShortDate(addDays(today, 5), lang);
    const dEnd3 = formatShortDate(addDays(today, 11), lang);

    const ideasByLang = {
      en: {
        cafe: [
          {
            id: 'cafe_evening',
            name: 'Evening Chai and Snack Pairing',
            when: `Daily from 5 PM to 8 PM (${dStart1} to ${dEnd1})`,
            offer: 'Free tea with snack after 5 PM',
            customers: 'Office workers and evening visitors',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'cafe_student',
            name: 'Campus Study Break',
            when: `Monday to Friday afternoons (${dStart2} to ${dEnd2})`,
            offer: '10% off with student ID',
            customers: 'Nearby college students',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'cafe_weekend',
            name: 'Weekend Cold Coffee Bundle',
            when: `Saturday and Sunday (${dStart3} to ${dEnd3})`,
            offer: 'Buy 2, get 1 on cold coffee and light snacks',
            customers: 'Friends and weekend families',
            startDate: dStart3,
            endDate: dEnd3
          }
        ],
        grocery: [
          {
            id: 'groc_spice',
            name: 'Fresh Kitchen Spice Box Offer',
            when: `All week (${dStart1} to ${dEnd1})`,
            offer: 'Spice box offer: two masala packs with a free cinnamon stick',
            customers: 'Home cooks and regular families',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'groc_family',
            name: 'Monthly Ration Value Pack',
            when: `First weekend (${dStart2} to ${dEnd2})`,
            offer: 'Family pack at ₹499 for everyday essentials',
            customers: 'Local households',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'groc_bulk',
            name: 'Tea-Time Biscuit Trio',
            when: `Next 7 days (${dStart3} to ${dEnd3})`,
            offer: 'Buy 2, get 1 on select snack packs',
            customers: 'Walk-in neighbours',
            startDate: dStart3,
            endDate: dEnd3
          }
        ],
        bakery: [
          {
            id: 'bake_evening',
            name: 'Warm Oven Evening Hour',
            when: `5 PM to 8 PM (${dStart1} to ${dEnd1})`,
            offer: 'Free tea with snack after 5 PM',
            customers: 'Evening commuters and families',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'bake_family',
            name: 'Weekend Tea Cake Box',
            when: `Friday to Sunday (${dStart2} to ${dEnd2})`,
            offer: 'Family pack at ₹499 with assorted buns and puffs',
            customers: 'Weekend family visitors',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'bake_student',
            name: 'Afternoon Pastry Deal',
            when: `Weekdays (${dStart3} to ${dEnd3})`,
            offer: '10% off with student ID',
            customers: 'College and coaching students',
            startDate: dStart3,
            endDate: dEnd3
          }
        ],
        restaurant: [
          {
            id: 'rest_family',
            name: 'Weekend Family Meal Combo',
            when: `Saturday and Sunday (${dStart1} to ${dEnd1})`,
            offer: 'Family pack at ₹499 for four people',
            customers: 'Families dining together',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'rest_student',
            name: 'Weekday Lunch Plate Offer',
            when: `12 PM to 3 PM (${dStart2} to ${dEnd2})`,
            offer: '10% off with student ID',
            customers: 'Students and young office staff',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'rest_evening',
            name: 'Evening Tiffin Pairing',
            when: `5 PM to 7 PM (${dStart3} to ${dEnd3})`,
            offer: 'Free tea with snack after 5 PM',
            customers: 'Evening market visitors',
            startDate: dStart3,
            endDate: dEnd3
          }
        ]
      },
      hi: {
        cafe: [
          {
            id: 'cafe_evening',
            name: 'शाम की चाय और नाश्ता जोड़ी',
            when: `प्रतिदिन शाम 5 से 8 बजे (${dStart1} से ${dEnd1})`,
            offer: 'शाम 5 बजे के बाद नाश्ते के साथ चाय मुफ्त',
            customers: 'दफ्तर के कर्मचारी और शाम के ग्राहक',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'cafe_student',
            name: 'कैंपस स्टडी ब्रेक',
            when: `सोमवार से शुक्रवार दोपहर (${dStart2} से ${dEnd2})`,
            offer: 'छात्र आईडी पर 10% की छूट',
            customers: 'आसपास के कॉलेज छात्र',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'cafe_weekend',
            name: 'सप्ताहांत कोल्ड कॉफी बंडल',
            when: `शनिवार और रविवार (${dStart3} से ${dEnd3})`,
            offer: '2 खरीदें, 1 मुफ्त पाएं कोल्ड कॉफी और स्नैक्स पर',
            customers: 'दोस्त और सप्ताहांत परिवार',
            startDate: dStart3,
            endDate: dEnd3
          }
        ],
        grocery: [
          {
            id: 'groc_spice',
            name: 'ताजा मसाला बॉक्स ऑफर',
            when: `पूरे सप्ताह (${dStart1} से ${dEnd1})`,
            offer: 'मसाला बॉक्स ऑफर: दो मसाला पैक के साथ दालचीनी की स्टिक मुफ्त',
            customers: 'घरेलू खरीदार और नियमित परिवार',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'groc_family',
            name: 'मासिक राशन वैल्यू पैक',
            when: `सप्ताहांत (${dStart2} से ${dEnd2})`,
            offer: 'रोजमर्रा के सामान का फैमिली पैक ₹499 में',
            customers: 'स्थानीय परिवार',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'groc_bulk',
            name: 'चाय-नाश्ता बिस्कुट पैक',
            when: `अगले 7 दिन (${dStart3} से ${dEnd3})`,
            offer: 'चुनिंदा स्नैक्स पैक पर 2 खरीदें, 1 मुफ्त पाएं',
            customers: 'पड़ोस के ग्राहक',
            startDate: dStart3,
            endDate: dEnd3
          }
        ]
      },
      kn: {
        cafe: [
          {
            id: 'cafe_evening',
            name: 'ಸಂಜೆ ಚಹಾ ಮತ್ತು ತಿಂಡಿ ಜೋಡಿ',
            when: `ಪ್ರತಿದಿನ ಸಂಜೆ 5 ರಿಂದ 8 (${dStart1} ರಿಂದ ${dEnd1})`,
            offer: 'ಸಂಜೆ 5 ಗಂಟೆಯ ನಂತರ ತಿಂಡಿಯೊಂದಿಗೆ ಚಹಾ ಉಚಿತ',
            customers: 'ಕಚೇರಿ ಉದ್ಯೋಗಿಗಳು ಮತ್ತು ಸಂಜೆಯ ಗ್ರಾಹಕರು',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'cafe_student',
            name: 'ಕ್ಯಾಂಪಸ್ ಸ್ಟಡಿ ಬ್ರೇಕ್',
            when: `ಸೋಮವಾರದಿಂದ ಶುಕ್ರವಾರ ಮಧ್ಯಾಹ್ನ (${dStart2} ರಿಂದ ${dEnd2})`,
            offer: 'ವಿದ್ಯಾರ್ಥಿ ಗುರುತಿನ ಚೀಟಿಯೊಂದಿಗೆ 10% ರಿಯಾಯಿತಿ',
            customers: 'ಹತ್ತಿರದ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳು',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'cafe_weekend',
            name: 'ವಾರಾಂತ್ಯದ ಕೋಲ್ಡ್ ಕಾಫಿ ಬಂಡಲ್',
            when: `ಶನಿವಾರ ಮತ್ತು ಭಾನುವಾರ (${dStart3} ರಿಂದ ${dEnd3})`,
            offer: 'ಕೋಲ್ಡ್ ಕಾಫಿ ಮತ್ತು ತಿಂಡಿಗಳ ಮೇಲೆ 2 ಕೊಂಡರೆ 1 ಉಚಿತ',
            customers: 'ಸ್ನೇಹಿತರು ಮತ್ತು ವಾರಾಂತ್ಯದ ಕುಟುಂಬಗಳು',
            startDate: dStart3,
            endDate: dEnd3
          }
        ],
        grocery: [
          {
            id: 'groc_spice',
            name: 'ತಾಜಾ ಮಸಾಲೆ ಡಬ್ಬಿ ಆಫರ್',
            when: `ಪೂರ್ತಿ ವಾರ (${dStart1} ರಿಂದ ${dEnd1})`,
            offer: 'ಮಸಾಲೆ ಡಬ್ಬಿ ಆಫರ್: ಎರಡು ಮಸಾಲೆ ಪ್ಯಾಕ್ ಜೊತೆ ಒಂದು ದಾಲ್ಚಿನ್ನಿ ಉಚಿತ',
            customers: 'ಮನೆ ಅಡುಗೆಯವರು ಮತ್ತು ನಿಯಮಿತ ಕುಟುಂಬಗಳು',
            startDate: dStart1,
            endDate: dEnd1
          },
          {
            id: 'groc_family',
            name: 'ತಿಂಗಳ ದಿನಸಿ ಫ್ಯಾಮಿಲಿ ಪ್ಯಾಕ್',
            when: `ವಾರಾಂತ್ಯ (${dStart2} ರಿಂದ ${dEnd2})`,
            offer: 'ದೈನಂದಿನ ಅಗತ್ಯ ವಸ್ತುಗಳ ಫ್ಯಾಮಿಲಿ ಪ್ಯಾಕ್ ₹499 ಕ್ಕೆ',
            customers: 'ಸ್ಥಳೀಯ ಕುಟುಂಬಗಳು',
            startDate: dStart2,
            endDate: dEnd2
          },
          {
            id: 'groc_bulk',
            name: 'ಟೀ-ಟೈಮ್ ಬಿಸ್ಕತ್ ಟ್ರಿಯೋ',
            when: `ಮುಂದಿನ 7 ದಿನ (${dStart3} ರಿಂದ ${dEnd3})`,
            offer: 'ಆಯ್ದ ಸ್ನ್ಯಾಕ್ಸ್ ಪ್ಯಾಕ್‌ಗಳಲ್ಲಿ 2 ಕೊಂಡರೆ 1 ಉಚಿತ',
            customers: 'ಸುತ್ತಮುತ್ತಲಿನ ಗ್ರಾಹಕರು',
            startDate: dStart3,
            endDate: dEnd3
          }
        ]
      }
    };

    // Generic fallback for salon, tailor, home_food, other
    const genericByLang = {
      en: [
        {
          id: 'gen_family',
          name: 'Local Family Value Pack',
          when: `This weekend (${dStart1} to ${dEnd1})`,
          offer: 'Family pack at ₹499 for regular services or items',
          customers: 'Local households and regulars',
          startDate: dStart1,
          endDate: dEnd1
        },
        {
          id: 'gen_student',
          name: 'Weekday Student Discount',
          when: `Tuesday to Thursday (${dStart2} to ${dEnd2})`,
          offer: '10% off with student ID',
          customers: 'Students from nearby colleges',
          startDate: dStart2,
          endDate: dEnd2
        },
        {
          id: 'gen_combo',
          name: 'Repeat Visit Bundle',
          when: `Next 7 days (${dStart3} to ${dEnd3})`,
          offer: 'Buy 2, get 1 on selected regular items',
          customers: 'Returning neighbourhood customers',
          startDate: dStart3,
          endDate: dEnd3
        }
      ],
      hi: [
        {
          id: 'gen_family',
          name: 'स्थानीय फैमिली वैल्यू पैक',
          when: `इस सप्ताहांत (${dStart1} से ${dEnd1})`,
          offer: 'नियमित सेवाओं या उत्पादों के लिए ₹499 का फैमिली पैक',
          customers: 'स्थानीय परिवार और नियमित ग्राहक',
          startDate: dStart1,
          endDate: dEnd1
        },
        {
          id: 'gen_student',
          name: 'छात्र साप्ताहिक छूट',
          when: `मंगलवार से गुरुवार (${dStart2} से ${dEnd2})`,
          offer: 'छात्र आईडी पर 10% की छूट',
          customers: 'पास के कॉलेज छात्र',
          startDate: dStart2,
          endDate: dEnd2
        },
        {
          id: 'gen_combo',
          name: 'नियमित ग्राहक बंडल',
          when: `अगले 7 दिन (${dStart3} से ${dEnd3})`,
          offer: 'चुनिंदा उत्पादों पर 2 खरीदें, 1 मुफ्त पाएं',
          customers: 'लौटकर आने वाले पड़ोसी ग्राहक',
          startDate: dStart3,
          endDate: dEnd3
        }
      ],
      kn: [
        {
          id: 'gen_family',
          name: 'ಸ್ಥಳೀಯ ಕುಟುಂಬ ಮೌಲ್ಯ ಪ್ಯಾಕ್',
          when: `ಈ ವಾರಾಂತ್ಯ (${dStart1} ರಿಂದ ${dEnd1})`,
          offer: 'ನಿಯಮಿತ ಸೇವೆ ಅಥವಾ ವಸ್ತುಗಳಿಗೆ ₹499 ರ ಫ್ಯಾಮಿಲಿ ಪ್ಯಾಕ್',
          customers: 'ಸ್ಥಳೀಯ ಕುಟುಂಬಗಳು ಮತ್ತು ನಿಯಮಿತ ಗ್ರಾಹಕರು',
          startDate: dStart1,
          endDate: dEnd1
        },
        {
          id: 'gen_student',
          name: 'ವಿದ್ಯಾರ್ಥಿ ವಾರದ ರಿಯಾಯಿತಿ',
          when: `ಮಂಗಳವಾರದಿಂದ ಗುರುವಾರ (${dStart2} ರಿಂದ ${dEnd2})`,
          offer: 'ವಿದ್ಯಾರ್ಥಿ ಗುರುತಿನ ಚೀಟಿಯೊಂದಿಗೆ 10% ರಿಯಾಯಿತಿ',
          customers: 'ಹತ್ತಿರದ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳು',
          startDate: dStart2,
          endDate: dEnd2
        },
        {
          id: 'gen_combo',
          name: 'ನಿಯಮಿತ ಗ್ರಾಹಕ ಬಂಡಲ್',
          when: `ಮುಂದಿನ 7 ದಿನ (${dStart3} ರಿಂದ ${dEnd3})`,
          offer: 'ಆಯ್ದ ವಸ್ತುಗಳ ಮೇಲೆ 2 ಕೊಂಡರೆ 1 ಉಚಿತ',
          customers: 'ಮರುಭೇಟಿ ನೀಡುವ ನೆರೆಹೊರೆಯ ಗ್ರಾಹಕರು',
          startDate: dStart3,
          endDate: dEnd3
        }
      ]
    };

    const langPool = ideasByLang[lang] || ideasByLang.en;
    return langPool[shopType] || genericByLang[lang] || genericByLang.en;
  }

  function getCustomerGroups(shopType, lang) {
    const isFood = ['cafe', 'bakery', 'restaurant', 'home_food', 'grocery'].includes(shopType);

    const groupsByLang = {
      en: [
        {
          id: 'students',
          name: 'Students',
          desc: isFood
            ? 'College and coaching students looking for quick snacks and affordable drinks.'
            : 'Young customers visiting after classes for practical everyday needs.',
          reach: 'Share an afternoon WhatsApp Status with a clear price and student discount.'
        },
        {
          id: 'office_workers',
          name: 'Office Workers',
          desc: isFood
            ? 'Local staff stopping by during morning commutes, tea breaks, and lunch hours.'
            : 'Working professionals who prefer reliable timing and quick service.',
          reach: 'Post before 10 AM or around 4 PM with fast takeaway details.'
        },
        {
          id: 'families',
          name: 'Families',
          desc: 'Household shoppers who value clean preparation, fair pricing, and weekend combos.',
          reach: 'Highlight a weekend family pack on WhatsApp and Instagram on Friday evening.'
        },
        {
          id: 'regulars',
          name: isFood ? 'Evening Visitors and Regulars' : 'Neighbourhood Regulars',
          desc: isFood
            ? 'Familiar neighbours who visit after 5 PM for warm chai and fresh snacks.'
            : 'Trusted local customers who recommend your shop to friends and relatives.',
          reach: 'Keep them informed about new arrivals and seasonal specials via WhatsApp.'
        }
      ],
      hi: [
        {
          id: 'students',
          name: 'छात्र',
          desc: isFood
            ? 'कॉलेज और कोचिंग के छात्र जो किफायती पेय और तुरंत नाश्ता पसंद करते हैं।'
            : 'कक्षाओं के बाद दैनिक जरूरतों के लिए आने वाले युवा ग्राहक।',
          reach: 'दोपहर में स्पष्ट कीमत और छात्र छूट के साथ व्हाट्सऐप स्टेटस साझा करें।'
        },
        {
          id: 'office_workers',
          name: 'दफ्तर के कर्मचारी',
          desc: isFood
            ? 'सुबह आने-जाने, चाय ब्रेक और दोपहर के समय रुकने वाले स्थानीय कर्मचारी।'
            : 'कामकाजी लोग जो समय की पाबंदी और त्वरित सेवा पसंद करते हैं।',
          reach: 'तेज सेवा की जानकारी के साथ सुबह 10 बजे से पहले या शाम 4 बजे पोस्ट करें।'
        },
        {
          id: 'families',
          name: 'परिवार',
          desc: 'घरेलू खरीदार जो स्वच्छता, उचित कीमत और सप्ताहांत कॉम्बो को महत्व देते हैं।',
          reach: 'शुक्रवार शाम को व्हाट्सऐप और इंस्टाग्राम पर सप्ताहांत फैमिली पैक दिखाएं।'
        },
        {
          id: 'regulars',
          name: isFood ? 'शाम के नियमित ग्राहक' : 'मोहल्ले के नियमित ग्राहक',
          desc: isFood
            ? 'परिचित पड़ोसी जो शाम 5 बजे के बाद गर्म चाय और ताजा नाश्ते के लिए आते हैं।'
            : 'भरोसेमंद स्थानीय ग्राहक जो दोस्तों और रिश्तेदारों को आपकी दुकान बताते हैं।',
          reach: 'व्हाट्सऐप पर नए आइटम और मौसमी ऑफर की जानकारी भेजते रहें।'
        }
      ],
      kn: [
        {
          id: 'students',
          name: 'ವಿದ್ಯಾರ್ಥಿಗಳು',
          desc: isFood
            ? 'ತ್ವರಿತ ತಿಂಡಿ ಮತ್ತು ಕೈಗೆಟುಕುವ ಪಾನೀಯಗಳನ್ನು ಬಯಸುವ ಕಾಲೇಜು ಮತ್ತು ಕೋಚಿಂಗ್ ವಿದ್ಯಾರ್ಥಿಗಳು.'
            : 'ತರಗತಿಗಳ ನಂತರ ದೈನಂದಿನ ಅಗತ್ಯಗಳಿಗಾಗಿ ಭೇಟಿ ನೀಡುವ ಯುವ ಗ್ರಾಹಕರು.',
          reach: 'ಮಧ್ಯಾಹ್ನದ ವೇಳೆ ಸ್ಪಷ್ಟ ಬೆಲೆ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿ ರಿಯಾಯಿತಿಯೊಂದಿಗೆ ವಾಟ್ಸಾಪ್ ಸ್ಟೇಟಸ್ ಹಂಚಿಕೊಳ್ಳಿ.'
        },
        {
          id: 'office_workers',
          name: 'ಕಚೇರಿ ಉದ್ಯೋಗಿಗಳು',
          desc: isFood
            ? 'ಬೆಳಗಿನ ಪ್ರಯಾಣ, ಚಹಾ ವಿರಾಮ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ವೇಳೆ ಬರುವ ಸ್ಥಳೀಯ ಸಿಬ್ಬಂದಿ.'
            : 'ಸರಿಯಾದ ಸಮಯ ಮತ್ತು ವೇಗದ ಸೇವೆಯನ್ನು ಇಷ್ಟಪಡುವ ಉದ್ಯೋಗಿಗಳು.',
          reach: 'ತ್ವರಿತ ಸೇವೆಯ ವಿವರಗಳೊಂದಿಗೆ ಬೆಳಗ್ಗೆ 10 ರ ಮೊದಲು ಅಥವಾ ಸಂಜೆ 4 ಕ್ಕೆ ಪೋಸ್ಟ್ ಮಾಡಿ.'
        },
        {
          id: 'families',
          name: 'ಕುಟುಂಬಗಳು',
          desc: 'ಶುಚಿತ್ವ, ನ್ಯಾಯಯುತ ಬೆಲೆ ಮತ್ತು ವಾರಾಂತ್ಯದ ಕಾಂಬೋಗಳನ್ನು ಇಷ್ಟಪಡುವ ಮನೆ ಗ್ರಾಹಕರು.',
          reach: 'ಶುಕ್ರವಾರ ಸಂಜೆ ವಾಟ್ಸಾಪ್ ಮತ್ತು ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ವಾರಾಂತ್ಯದ ಫ್ಯಾಮಿಲಿ ಪ್ಯಾಕ್ ತೋರಿಸಿ.'
        },
        {
          id: 'regulars',
          name: isFood ? 'ಸಂಜೆಯ ನಿಯಮಿತ ಗ್ರಾಹಕರು' : 'ನೆರೆಹೊರೆಯ ನಿಯಮಿತರು',
          desc: isFood
            ? 'ಸಂಜೆ 5 ರ ನಂತರ ಬಿಸಿ ಚಹಾ ಮತ್ತು ತಾಜಾ ತಿಂಡಿಗಾಗಿ ಬರುವ ಪರಿಚಿತ ನೆರೆಹೊರೆಯವರು.'
            : 'ಸ್ನೇಹಿತರು ಮತ್ತು ಸಂಬಂಧಿಕರಿಗೆ ನಿಮ್ಮ ಅಂಗಡಿಯನ್ನು ಸೂಚಿಸುವ ವಿಶ್ವಾಸಾರ್ಹ ಗ್ರಾಹಕರು.',
          reach: 'ಹೊಸ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಹಬ್ಬದ ವಿಶೇಷಗಳ ಬಗ್ಗೆ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ತಿಳಿಸಿ.'
        }
      ]
    };

    return groupsByLang[lang] || groupsByLang.en;
  }

  /* ------------------------------------------------------------------------
     Post Generation (Offline Templates + Optional GEMINI_API_KEY)
     ------------------------------------------------------------------------ */
  function getGeminiApiKey() {
    if (typeof window !== 'undefined' && window.GEMINI_API_KEY) {
      return String(window.GEMINI_API_KEY).trim();
    }
    try {
      const stored = localStorage.getItem('GEMINI_API_KEY');
      if (stored) return stored.trim();
    } catch (e) {
      // Ignore storage access errors
    }
    if (typeof process !== 'undefined' && process.env && process.env.GEMINI_API_KEY) {
      return String(process.env.GEMINI_API_KEY).trim();
    }
    return '';
  }

  function buildOfflinePostOptions(product, goal, postLang, audienceLabel, seed) {
    const shop = state.shop;
    const spice = getSpiceById(shop.signatureSpice);
    const spiceShort = spice.shortName[postLang] || spice.shortName.en;
    const areaTag = sanitizeHashtag(shop.area || 'Bidar') || 'Bidar';
    const shopTag = sanitizeHashtag(shop.name || 'LocalShop') || 'LocalShop';
    const prodTag = sanitizeHashtag(product.name || 'Special') || 'Special';
    const priceText = product.price ? `₹${product.price}` : '';

    const audiencePhrase = {
      en: audienceLabel ? ` Especially suited for ${audienceLabel.toLowerCase()} in ${shop.area}.` : '',
      hi: audienceLabel ? ` ${shop.area} में ${audienceLabel} के लिए विशेष रूप से तैयार।` : '',
      kn: audienceLabel ? ` ${shop.area} ನಲ್ಲಿ ${audienceLabel} ಗಾಗಿ ವಿಶೇಷವಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.` : ''
    };

    const templates = {
      en: {
        more_customers: [
          {
            ig: `Fresh ${product.name} (${priceText}) is ready today at ${shop.name} in ${shop.area}. Prepared with ${spiceShort.toLowerCase()} for a clean, steady taste.${audiencePhrase.en} Visit us or message on WhatsApp to reserve yours.\n\n#${shopTag} #${areaTag} #${prodTag} #SupportLocal`,
            wa: `Fresh ${product.name} at ${priceText} is ready at ${shop.name}, ${shop.area}. Drop by today or reply here to order.`,
            poster: `${product.name} at ${priceText} — Fresh today at ${shop.name}`
          },
          {
            ig: `Drop by ${shop.name} in ${shop.area} for our signature ${product.name} at ${priceText}. Crafted carefully with ${spiceShort.toLowerCase()} every day.${audiencePhrase.en} Looking forward to welcoming you.\n\n#${areaTag}Local #${shopTag} #${prodTag} #BidarEats`,
            wa: `Looking for a reliable break in ${shop.area}. Stop by ${shop.name} for ${product.name} (${priceText}).`,
            poster: `Visit ${shop.name} for ${product.name} (${priceText})`
          }
        ],
        festival_offer: [
          {
            ig: `Celebrate this festive week in ${shop.area} with ${product.name} (${priceText}) from ${shop.name}. Made fresh with ${spiceShort.toLowerCase()} for family gatherings.${audiencePhrase.en} Visit our counter today.\n\n#${areaTag}Festive #${shopTag} #${prodTag} #LocalBusiness`,
            wa: `Festive week at ${shop.name}, ${shop.area}. Enjoy fresh ${product.name} (${priceText}) with your family today.`,
            poster: `Festive Special: ${product.name} at ${priceText} — ${shop.name}`
          },
          {
            ig: `Share good moments this season with ${product.name} at ${shop.name}, ${shop.area}. Quality ingredients and ${spiceShort.toLowerCase()} in every serving.${audiencePhrase.en}\n\n#${shopTag} #${areaTag} #FestiveOffer #${prodTag}`,
            wa: `Warm festive greetings from ${shop.name}. Order ${product.name} at ${priceText} for your home gathering.`,
            poster: `Festive Week at ${shop.name}: ${product.name} ${priceText}`
          }
        ],
        new_item: [
          {
            ig: `Now serving ${product.name} (${priceText}) at ${shop.name} in ${shop.area}. Thoughtfully prepared with our signature ${spiceShort.toLowerCase()}.${audiencePhrase.en} Come try it this week.\n\n#NewAt${shopTag} #${areaTag} #${prodTag} #LocalChoice`,
            wa: `New at ${shop.name}, ${shop.area}: ${product.name} for ${priceText}. Available at the counter from today.`,
            poster: `Now Available: ${product.name} (${priceText}) at ${shop.name}`
          },
          {
            ig: `We have added ${product.name} (${priceText}) to our counter at ${shop.name}. Freshly prepared in ${shop.area} with ${spiceShort.toLowerCase()}.${audiencePhrase.en}\n\n#${shopTag} #${prodTag} #${areaTag}Markets #FreshlyMade`,
            wa: `Try our newest item at ${shop.name} — ${product.name} at ${priceText}. Message us for quick pickup.`,
            poster: `New Addition: ${product.name} at ${priceText}`
          }
        ],
        weekend_offer: [
          {
            ig: `Weekend plans in ${shop.area} start well with ${product.name} (${priceText}) at ${shop.name}. Balanced with ${spiceShort.toLowerCase()} for a relaxed evening.${audiencePhrase.en}\n\n#${areaTag}Weekend #${shopTag} #${prodTag} #LocalFavourites`,
            wa: `Weekend offer at ${shop.name}, ${shop.area}. Pick up ${product.name} (${priceText}) with family and friends.`,
            poster: `Weekend Selection: ${product.name} (${priceText}) at ${shop.name}`
          },
          {
            ig: `Make time for a quiet weekend treat at ${shop.name} in ${shop.area}. Fresh ${product.name} at ${priceText} is ready all weekend.${audiencePhrase.en}\n\n#WeekendIn${areaTag} #${shopTag} #${prodTag} #NeighbourhoodShop`,
            wa: `This weekend at ${shop.name}: ${product.name} (${priceText}) served fresh in ${shop.area}.`,
            poster: `This Weekend at ${shop.name}: ${product.name} ${priceText}`
          }
        ]
      },
      hi: {
        more_customers: [
          {
            ig: `${shop.area} में ${shop.name} पर ताजा ${product.name} (${priceText}) आज तैयार है। ${spiceShort} के संतुलित स्वाद के साथ स्वच्छ रूप से बनाया गया।${audiencePhrase.hi} आज ही पधारें।\n\n#${shopTag} #${areaTag} #${prodTag} #LocalShop`,
            wa: `${shop.name}, ${shop.area} में ताजा ${product.name} (${priceText}) उपलब्ध है। आज ही आएं या यहां संदेश भेजें।`,
            poster: `${product.name} केवल ${priceText} में — ${shop.name}`
          },
          {
            ig: `${shop.name}, ${shop.area} में अपनी पसंद का ${product.name} (${priceText}) लें। हर दिन ${spiceShort} के साथ ताजा तैयारी।${audiencePhrase.hi}\n\n#${areaTag} #${shopTag} #${prodTag} #BidarLocal`,
            wa: `${shop.area} में स्वाद और भरोसे के लिए ${shop.name} आएं। ${product.name} सिर्फ ${priceText} में।`,
            poster: `${shop.name} पर आज का खास: ${product.name} (${priceText})`
          }
        ],
        festival_offer: [
          {
            ig: `${shop.area} में इस त्योहार के सप्ताह ${shop.name} के ${product.name} (${priceText}) के साथ अपनों से जुड़ें। ${spiceShort} की खुशबू के साथ ताजा तैयारी।${audiencePhrase.hi}\n\n#${shopTag} #${areaTag} #FestiveOffer #${prodTag}`,
            wa: `${shop.name}, ${shop.area} की ओर से त्योहार की शुभकामनाएं। परिवार के लिए ${product.name} (${priceText}) आज ही बुक करें।`,
            poster: `त्योहार विशेष: ${product.name} ${priceText} — ${shop.name}`
          },
          {
            ig: `त्योहारों के इस मौसम में ${shop.name} पर शुद्ध ${product.name} (${priceText}) उपलब्ध है। ${spiceShort} के साथ तैयार।${audiencePhrase.hi}\n\n#${areaTag} #${shopTag} #${prodTag} #LocalBusiness`,
            wa: `इस त्योहार ${shop.name} से ताजा ${product.name} (${priceText}) लें। ${shop.area} में त्वरित सेवा उपलब्ध है।`,
            poster: `त्योहार सप्ताह ऑफर: ${product.name} केवल ${priceText}`
          }
        ],
        new_item: [
          {
            ig: `${shop.name}, ${shop.area} में अब नया ${product.name} (${priceText}) उपलब्ध है। हमारे खास ${spiceShort} के साथ तैयार किया गया।${audiencePhrase.hi} इस सप्ताह जरूर चखें।\n\n#${shopTag} #${areaTag} #NewItem #${prodTag}`,
            wa: `${shop.name}, ${shop.area} में नया आइटम: ${product.name} सिर्फ ${priceText} में। आज से काउंटर पर उपलब्ध।`,
            poster: `नया आइटम: ${product.name} (${priceText}) अब ${shop.name} पर`
          },
          {
            ig: `हमने ${shop.name} के मेन्यू में ${product.name} (${priceText}) जोड़ा है। ${shop.area} में ताजा और भरोसेमंद स्वाद।${audiencePhrase.hi}\n\n#${shopTag} #${prodTag} #${areaTag} #FreshDaily`,
            wa: `${shop.name} पर नया ${product.name} (${priceText}) आजमाएं। पैकिंग और पिकअप के लिए संदेश भेजें।`,
            poster: `अब उपलब्ध: ${product.name} — ${priceText}`
          }
        ],
        weekend_offer: [
          {
            ig: `${shop.area} में सप्ताहांत की शाम ${shop.name} के ${product.name} (${priceText}) के साथ बिताएं। ${spiceShort} के स्वाद के साथ तैयार।${audiencePhrase.hi}\n\n#${areaTag}Weekend #${shopTag} #${prodTag} #LocalTaste`,
            wa: `${shop.name}, ${shop.area} में सप्ताहांत ऑफर। परिवार और दोस्तों के साथ ${product.name} (${priceText}) का आनंद लें।`,
            poster: `सप्ताहांत विशेष: ${product.name} (${priceText}) — ${shop.name}`
          },
          {
            ig: `इस शनिवार और रविवार ${shop.name} पर ताजा ${product.name} (${priceText}) तैयार मिलेगा।${audiencePhrase.hi}\n\n#${shopTag} #${areaTag} #WeekendOffer #${prodTag}`,
            wa: `इस सप्ताहांत ${shop.name} में ${product.name} केवल ${priceText} में। ${shop.area} में आपका स्वागत है।`,
            poster: `सप्ताहांत चयन: ${product.name} ${priceText}`
          }
        ]
      },
      kn: {
        more_customers: [
          {
            ig: `${shop.area} ನಲ್ಲಿರುವ ${shop.name} ನಲ್ಲಿ ತಾಜಾ ${product.name} (${priceText}) ಇಂದು ಸಿದ್ಧವಾಗಿದೆ. ${spiceShort} ಸುವಾಸನೆಯೊಂದಿಗೆ ಶುಚಿಯಾಗಿ ತಯಾರಿಸಲಾಗಿದೆ.${audiencePhrase.kn} ಇಂದೇ ಭೇಟಿ ನೀಡಿ.\n\n#${shopTag} #${areaTag} #${prodTag} #LocalShop`,
            wa: `${shop.name}, ${shop.area} ನಲ್ಲಿ ತಾಜಾ ${product.name} (${priceText}) ಲಭ್ಯವಿದೆ. ಇಂದೇ ಬನ್ನಿ ಅಥವಾ ಇಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.`,
            poster: `${product.name} ಕೇವಲ ${priceText} — ${shop.name}`
          },
          {
            ig: `${shop.area} ನಲ್ಲಿ ನಂಬಿಕೆಯ ರುಚಿಗಾಗಿ ${shop.name} ಗೆ ಭೇಟಿ ನೀಡಿ. ಪ್ರತಿದಿನ ${spiceShort} ಜೊತೆಗೆ ತಾಜಾ ${product.name} (${priceText}).${audiencePhrase.kn}\n\n#${areaTag} #${shopTag} #${prodTag} #BidarLocal`,
            wa: `${shop.name}, ${shop.area} ನಲ್ಲಿ ${product.name} (${priceText}) ಸಿದ್ಧವಿದೆ. ತ್ವರಿತ ಸೇವೆಗಾಗಿ ಸಂಪರ್ಕಿಸಿ.`,
            poster: `${shop.name} ವಿಶೇಷ: ${product.name} (${priceText})`
          }
        ],
        festival_offer: [
          {
            ig: `${shop.area} ನಲ್ಲಿ ಈ ಹಬ್ಬದ ವಾರವನ್ನು ${shop.name} ನ ${product.name} (${priceText}) ಜೊತೆ ಆಚರಿಸಿ. ಕುಟುಂಬದ ಸಭೆಗಳಿಗಾಗಿ ${spiceShort} ಸುವಾಸನೆಯೊಂದಿಗೆ ಸಿದ್ಧವಾಗಿದೆ.${audiencePhrase.kn}\n\n#${shopTag} #${areaTag} #FestiveOffer #${prodTag}`,
            wa: `${shop.name}, ${shop.area} ವತಿಯಿಂದ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು. ಕುಟುಂಬಕ್ಕಾಗಿ ${product.name} (${priceText}) ಇಂದೇ ಪಡೆಯಿರಿ.`,
            poster: `ಹಬ್ಬದ ವಿಶೇಷ: ${product.name} ${priceText} — ${shop.name}`
          },
          {
            ig: `ಹಬ್ಬದ ಸಮಯದಲ್ಲಿ ${shop.name} ನಲ್ಲಿ ತಾಜಾ ${product.name} (${priceText}) ಲಭ್ಯವಿದೆ. ಗುಣಮಟ್ಟದ ಪದಾರ್ಥಗಳು ಮತ್ತು ${spiceShort} ಬಳಸಿ ತಯಾರಿಸಲಾಗಿದೆ.${audiencePhrase.kn}\n\n#${areaTag} #${shopTag} #${prodTag} #LocalBusiness`,
            wa: `ಈ ಹಬ್ಬಕ್ಕೆ ${shop.name} ನಿಂದ ತಾಜಾ ${product.name} (${priceText}) ತೆಗೆದುಕೊಳ್ಳಿ. ${shop.area} ನಲ್ಲಿ ಲಭ್ಯವಿದೆ.`,
            poster: `ಹಬ್ಬದ ವಾರದ ಆಫರ್: ${product.name} ಕೇವಲ ${priceText}`
          }
        ],
        new_item: [
          {
            ig: `${shop.name}, ${shop.area} ನಲ್ಲಿ ಈಗ ಹೊಸ ${product.name} (${priceText}) ಲಭ್ಯವಿದೆ. ನಮ್ಮ ವಿಶೇಷ ${spiceShort} ಜೊತೆಗೆ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.${audiencePhrase.kn} ಈ ವಾರ ಒಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.\n\n#${shopTag} #${areaTag} #NewItem #${prodTag}`,
            wa: `${shop.name}, ${shop.area} ನಲ್ಲಿ ಹೊಸ ಉತ್ಪನ್ನ: ${product.name} ಕೇವಲ ${priceText} ಕ್ಕೆ. ಇಂದಿನಿಂದ ಲಭ್ಯವಿದೆ.`,
            poster: `ಹೊಸ ಉತ್ಪನ್ನ: ${product.name} (${priceText}) — ${shop.name}`
          },
          {
            ig: `${shop.name} ಮೆನುವಿಗೆ ${product.name} (${priceText}) ಸೇರಿಸಲಾಗಿದೆ. ${shop.area} ನಲ್ಲಿ ಪ್ರತಿದಿನ ತಾಜಾ ತಯಾರಿ.${audiencePhrase.kn}\n\n#${shopTag} #${prodTag} #${areaTag} #FreshDaily`,
            wa: `${shop.name} ನಲ್ಲಿ ಹೊಸ ${product.name} (${priceText}) ಪ್ರಯತ್ನಿಸಿ. ಪಾರ್ಸೆಲ್‌ಗಾಗಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.`,
            poster: `ಈಗ ಲಭ್ಯವಿದೆ: ${product.name} — ${priceText}`
          }
        ],
        weekend_offer: [
          {
            ig: `${shop.area} ನಲ್ಲಿ ವಾರಾಂತ್ಯದ ಸಂಜೆಯನ್ನು ${shop.name} ನ ${product.name} (${priceText}) ಜೊತೆ ಕಳೆಯಿರಿ. ${spiceShort} ಸುವಾಸನೆಯೊಂದಿಗೆ ತಯಾರಿಸಲಾಗಿದೆ.${audiencePhrase.kn}\n\n#${areaTag}Weekend #${shopTag} #${prodTag} #LocalTaste`,
            wa: `${shop.name}, ${shop.area} ನಲ್ಲಿ ವಾರಾಂತ್ಯದ ಆಫರ್. ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರೊಂದಿಗೆ ${product.name} (${priceText}) ಆನಂದಿಸಿ.`,
            poster: `ವಾರಾಂತ್ಯದ ವಿಶೇಷ: ${product.name} (${priceText}) — ${shop.name}`
          },
          {
            ig: `ಈ ಶನಿವಾರ ಮತ್ತು ಭಾನುವಾರ ${shop.name} ನಲ್ಲಿ ತಾಜಾ ${product.name} (${priceText}) ಸಿದ್ಧವಿರುತ್ತದೆ.${audiencePhrase.kn}\n\n#${shopTag} #${areaTag} #WeekendOffer #${prodTag}`,
            wa: `ಈ ವಾರಾಂತ್ಯದಲ್ಲಿ ${shop.name} ನಲ್ಲಿ ${product.name} ಕೇವಲ ${priceText} ಕ್ಕೆ. ${shop.area} ನಲ್ಲಿ ನಿಮಗೆ ಸ್ವಾಗತ.`,
            poster: `ವಾರಾಂತ್ಯದ ಆಯ್ಕೆ: ${product.name} ${priceText}`
          }
        ]
      }
    };

    const langSet = templates[postLang] || templates.en;
    const goalPool = langSet[goal] || langSet.more_customers;
    const chosen = goalPool[seed % goalPool.length];
    return {
      ig: chosen.ig.replace(/!/g, '.'),
      wa: chosen.wa.replace(/!/g, '.'),
      poster: chosen.poster.replace(/!/g, '.')
    };
  }

  async function generatePostOptions(forceIncrementSeed) {
    if (forceIncrementSeed) {
      state.variationSeed += 1;
    }

    const products = state.shop.products.filter((p) => p.name && p.name.trim());
    const selectedProduct = products[state.postForm.productIndex] || products[0] || { name: 'Cold coffee', price: 120 };
    const goal = state.postForm.goal;
    const postLang = state.postForm.postLang;
    const audienceLabel = state.postForm.audienceLabel;

    const apiKey = getGeminiApiKey();
    if (apiKey) {
      try {
        const langNameMap = { en: 'English', hi: 'Hindi', kn: 'Kannada' };
        const spice = getSpiceById(state.shop.signatureSpice);
        const prompt = [
          `Write calm, respectful, plain marketing copy in ${langNameMap[postLang] || 'English'} for a small local Indian shop.`,
          `Shop: ${state.shop.name} (${state.shop.type}) in ${state.shop.area}.`,
          `Product: ${selectedProduct.name} at ₹${selectedProduct.price}. Signature spice: ${spice.names.en}.`,
          `Goal: ${goal}. ${audienceLabel ? 'Target group: ' + audienceLabel + '.' : ''}`,
          `Rules: No exclamation marks, no emojis, no hype slogans.`,
          `Return strict JSON with keys "ig" (Instagram caption with 3 to 5 hashtags), "wa" (short WhatsApp Status message), "poster" (one-line poster headline).`
        ].join(' ');

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: 'application/json' }
            })
          }
        );

        if (res.ok) {
          const data = await res.json();
          const text = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text;
          if (text) {
            const parsed = JSON.parse(text);
            if (parsed.ig && parsed.wa && parsed.poster) {
              state.postResults = {
                ig: String(parsed.ig).replace(/!/g, '.'),
                wa: String(parsed.wa).replace(/!/g, '.'),
                poster: String(parsed.poster).replace(/!/g, '.')
              };
              state.postSource = 'gemini';
              renderApp();
              return;
            }
          }
        }
      } catch (e) {
        // Fall back silently to offline templates
      }
    }

    state.postResults = buildOfflinePostOptions(
      selectedProduct,
      goal,
      postLang,
      audienceLabel,
      state.variationSeed
    );
    state.postSource = 'template';
  }

  /* ------------------------------------------------------------------------
     Spice Bottom Sheet
     ------------------------------------------------------------------------ */
  function openSpiceSheet(spiceId) {
    const spice = getSpiceById(spiceId);
    const dict = t();
    const sheetBackdrop = document.getElementById('spice-sheet-backdrop');

    document.getElementById('spice-sheet-swatch').style.backgroundColor = spice.color;
    document.getElementById('spice-sheet-title').textContent = spice.names[state.lang] || spice.names.en;

    // Show English, Hindi, and Kannada names cleanly
    document.getElementById('spice-sheet-multilingual').textContent =
      `${spice.names.en} · ${spice.names.hi} · ${spice.names.kn}`;

    document.getElementById('spice-sheet-description').textContent =
      spice.description[state.lang] || spice.description.en;

    document.getElementById('spice-sheet-used-label').textContent = `${dict.spiceSheet.usedIn}:`;

    // Show shop's own products if this is the shop's signature spice or matches cafe/chai items
    const shopProductNames = state.shop.products
      .map((p) => (p.name || '').trim())
      .filter(Boolean);
    const usesText =
      spice.id === state.shop.signatureSpice && shopProductNames.length > 0
        ? shopProductNames.join(', ')
        : spice.defaultUses[state.lang] || spice.defaultUses.en;
    document.getElementById('spice-sheet-uses').textContent = usesText;

    const setSigBtn = document.getElementById('spice-sheet-set-signature');
    if (spice.id === state.shop.signatureSpice) {
      setSigBtn.textContent = dict.spiceSheet.signatureTag;
      setSigBtn.disabled = true;
      setSigBtn.classList.remove('btn-primary');
      setSigBtn.classList.add('btn-secondary');
    } else {
      setSigBtn.textContent = dict.spiceSheet.setAsSignature;
      setSigBtn.disabled = false;
      setSigBtn.classList.add('btn-primary');
      setSigBtn.classList.remove('btn-secondary');
      setSigBtn.onclick = () => {
        state.shop.signatureSpice = spice.id;
        saveShop(state.shop);
        MasalaDabba3D.setHighlightedSpice(spice.id);
        closeSpiceSheet();
        if (state.activeTab === 'shop') {
          renderApp();
        }
      };
    }

    sheetBackdrop.classList.remove('hidden');
    refreshIcons();
  }

  function closeSpiceSheet() {
    document.getElementById('spice-sheet-backdrop').classList.add('hidden');
  }

  /* ------------------------------------------------------------------------
     Pricing Modal
     ------------------------------------------------------------------------ */
  function openPricingModal() {
    renderPricingModal();
    document.getElementById('pricing-backdrop').classList.remove('hidden');
  }

  function closePricingModal() {
    document.getElementById('pricing-backdrop').classList.add('hidden');
  }

  function renderPricingModal() {
    const dict = t();
    const p = dict.pricing;
    document.getElementById('pricing-title').textContent = p.title;
    document.getElementById('pricing-subtitle').textContent = p.subtitle;
    document.getElementById('pricing-close').textContent = p.close;

    const colsEl = document.getElementById('pricing-columns');
    const noteEl = document.getElementById('pricing-selected-note');
    noteEl.textContent = p.selectedNote;

    colsEl.innerHTML = `
      <div class="pricing-col ${state.selectedPlan === 'free' ? 'is-featured' : ''}">
        <div>
          <h3 class="pricing-name">${p.freeTitle}</h3>
          <div class="pricing-price">${p.freePrice}</div>
          <div class="pricing-period">${p.freePeriod}</div>
          <ul class="pricing-list">
            ${p.freeFeatures.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="btn ${state.selectedPlan === 'free' ? 'btn-primary' : 'btn-secondary'} btn-full" id="choose-free-plan">
          ${state.selectedPlan === 'free' ? p.currentLabel : p.freeButton}
        </button>
      </div>
      <div class="pricing-col ${state.selectedPlan === 'business' ? 'is-featured' : ''}">
        <div>
          <h3 class="pricing-name">${p.bizTitle}</h3>
          <div class="pricing-price">${p.bizPrice}</div>
          <div class="pricing-period">${p.bizPeriod}</div>
          <ul class="pricing-list">
            ${p.bizFeatures.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="btn ${state.selectedPlan === 'business' ? 'btn-primary' : 'btn-secondary'} btn-full" id="choose-biz-plan">
          ${state.selectedPlan === 'business' ? p.currentLabel : p.bizButton}
        </button>
      </div>
    `;

    document.getElementById('choose-free-plan').onclick = () => {
      state.selectedPlan = 'free';
      localStorage.setItem(STORAGE_KEYS.PLAN, 'free');
      noteEl.classList.remove('hidden');
      renderPricingModal();
    };
    document.getElementById('choose-biz-plan').onclick = () => {
      state.selectedPlan = 'business';
      localStorage.setItem(STORAGE_KEYS.PLAN, 'business');
      noteEl.classList.remove('hidden');
      renderPricingModal();
    };
  }

  /* ------------------------------------------------------------------------
     Screen Renderers
     ------------------------------------------------------------------------ */
  function renderHome(container) {
    const dict = t();
    const h = dict.home;
    const monthIndex = new Date().getMonth();
    const localMoment = dict.weeklyMoments[monthIndex] || dict.weeklyMoments[11];

    const activeDealMarkup = state.activeCampaign
      ? `<div class="card active-deal-card">
           <div class="card-kicker"><i data-lucide="calendar-check"></i><span>${h.activeDealPrefix} ${state.activeCampaign.name}</span></div>
           <p class="page-subtitle">${state.activeCampaign.offer} (${state.activeCampaign.startDate} - ${state.activeCampaign.endDate})</p>
         </div>`
      : '';

    container.innerHTML = `
      <section class="hero-card" aria-label="${h.weekCardTitle}">
        <div class="hero-card-top">
          <div>
            <h1 class="hero-title">${h.greeting}</h1>
            <p class="hero-shop-subtitle">${state.shop.name} · ${state.shop.area || h.areaLabel}</p>
          </div>
          <span class="hero-badge-dot" aria-hidden="true"></span>
        </div>
        <hr class="hero-divider">
        <div class="hero-kicker">
          <i data-lucide="map-pin"></i>
          <span>${h.weekCardTitle}</span>
        </div>
        <p class="hero-moment">${localMoment}</p>
      </section>

      <section class="card" aria-label="${h.dabbaTitle}">
        <div class="card-label-row">
          <h2 class="section-title">${h.dabbaTitle}</h2>
        </div>
        <p class="page-subtitle" style="margin-bottom: 12px;">${h.dabbaHint}</p>
        <div id="home-dabba-slot"></div>
      </section>

      <section class="action-grid" aria-label="Quick actions">
        <button type="button" class="action-tile" id="home-btn-shop">
          <span class="action-tile-icon"><i data-lucide="store"></i></span>
          <span class="action-tile-label">${h.actions.setupShop}</span>
        </button>
        <button type="button" class="action-tile" id="home-btn-post">
          <span class="action-tile-icon"><i data-lucide="pen-square"></i></span>
          <span class="action-tile-label">${h.actions.writePost}</span>
        </button>
        <button type="button" class="action-tile" id="home-btn-deal">
          <span class="action-tile-icon"><i data-lucide="tag"></i></span>
          <span class="action-tile-label">${h.actions.planDeal}</span>
        </button>
        <button type="button" class="action-tile" id="home-btn-results">
          <span class="action-tile-icon"><i data-lucide="bar-chart-2"></i></span>
          <span class="action-tile-label">${h.actions.seeResults}</span>
        </button>
      </section>

      ${activeDealMarkup}

      <section class="card plan-card" id="home-plan-card" role="button" tabindex="0">
        <p class="plan-card-text">${h.planBannerText}</p>
        <i data-lucide="chevron-right" class="plan-card-arrow"></i>
      </section>
    `;

    // Mount the single 3D Masala Dabba canvas into Home's framed slot
    MasalaDabba3D.setHighlightedSpice(state.shop.signatureSpice);
    MasalaDabba3D.mountTo(document.getElementById('home-dabba-slot'), 'home');

    document.getElementById('home-btn-shop').onclick = () => navigateTo('shop');
    document.getElementById('home-btn-post').onclick = () => navigateTo('post');
    document.getElementById('home-btn-deal').onclick = () => {
      state.campaignSubView = 'deal';
      navigateTo('campaign');
    };
    document.getElementById('home-btn-results').onclick = () => {
      state.insightsSubView = 'results';
      navigateTo('insights');
    };

    const planCard = document.getElementById('home-plan-card');
    planCard.onclick = openPricingModal;
    planCard.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPricingModal();
      }
    };
  }

  function renderShop(container) {
    const dict = t();
    const s = dict.shop;
    const shop = state.shop;
    const sigSpice = getSpiceById(shop.signatureSpice);
    const businessTypeEntries = Object.entries(s.businessTypes);

    const productChips = shop.products
      .filter((p) => p.name && p.name.trim())
      .map((p) => `<span class="visiting-product-chip">${p.name} · ₹${p.price}</span>`)
      .join('');

    const savedBanner = state.shopSavedNotice
      ? `<div class="status-banner" id="shop-saved-banner"><i data-lucide="check-circle"></i><span>${s.savedMessage}</span></div>`
      : '';

    container.innerHTML = `
      <div>
        <h1 class="page-title">${s.title}</h1>
        <p class="page-subtitle">${s.subtitle}</p>
      </div>

      <section class="visiting-card" aria-label="${s.cardPreviewTitle}">
        <div class="card-label-row" style="margin-bottom: 0;">
          <span class="card-kicker"><i data-lucide="credit-card"></i><span>${s.cardPreviewTitle}</span></span>
        </div>
        <div class="visiting-card-top">
          <div>
            <h2 class="visiting-shop-name" id="preview-shop-name">${shop.name}</h2>
            <p class="visiting-shop-meta" id="preview-shop-meta">${shop.area} · ${s.cardPhoneLabel}: ${shop.phone}</p>
          </div>
          <span class="visiting-spice-pill" id="preview-spice-pill">
            <span class="spice-swatch" style="background-color: ${sigSpice.color};"></span>
            <span>${sigSpice.shortName[state.lang] || sigSpice.shortName.en}</span>
          </span>
        </div>
        <div class="visiting-products-row" id="preview-products-row">${productChips}</div>
        <div id="shop-dabba-slot"></div>
      </section>

      ${savedBanner}

      <form class="card form-stack" id="shop-form">
        <div class="field-group">
          <label class="field-label" for="shop-name-input">${s.fields.name}</label>
          <input class="input" id="shop-name-input" type="text" value="${escapeHtml(shop.name)}" required>
        </div>

        <div class="field-group">
          <label class="field-label" for="shop-type-select">${s.fields.type}</label>
          <select class="select" id="shop-type-select">
            ${businessTypeEntries
              .map(([val, label]) => `<option value="${val}" ${shop.type === val ? 'selected' : ''}>${label}</option>`)
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="shop-area-input">${s.fields.area}</label>
          <input class="input" id="shop-area-input" type="text" value="${escapeHtml(shop.area)}" required>
        </div>

        <div class="field-group">
          <label class="field-label" for="shop-phone-input">${s.fields.phone}</label>
          <input class="input" id="shop-phone-input" type="tel" value="${escapeHtml(shop.phone)}" required>
        </div>

        <div class="field-group">
          <span class="field-label">${s.fields.productsTitle}</span>
          ${[0, 1, 2]
            .map((idx) => {
              const prod = shop.products[idx] || { name: '', price: '' };
              return `
                <div class="product-row">
                  <input class="input" id="prod-name-${idx}" type="text" placeholder="${s.fields.productNamePlaceholder}" value="${escapeHtml(prod.name)}">
                  <input class="input" id="prod-price-${idx}" type="number" min="0" placeholder="${s.fields.productPricePlaceholder}" value="${prod.price}">
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="field-group">
          <span class="field-label">${s.fields.signatureSpice}</span>
          <div class="spice-picker-grid" id="spice-picker-grid">
            ${SPICES_DATA.map((sp) => {
              const isSelected = sp.id === shop.signatureSpice;
              return `
                <button type="button" class="spice-option-btn ${isSelected ? 'is-active' : ''}" data-spice-id="${sp.id}">
                  <span class="spice-swatch" style="background-color: ${sp.color};"></span>
                  <span>${sp.names[state.lang] || sp.names.en}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-full">${s.saveButton}</button>
      </form>
    `;

    // Mount the single 3D Masala Dabba canvas into Shop Card preview at full strength
    MasalaDabba3D.setHighlightedSpice(shop.signatureSpice);
    MasalaDabba3D.mountTo(document.getElementById('shop-dabba-slot'), 'shop');

    // Live update Shop Card preview when selecting a signature spice
    document.querySelectorAll('#spice-picker-grid .spice-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spiceId = btn.getAttribute('data-spice-id');
        state.shop.signatureSpice = spiceId;
        state.shopSavedNotice = false;
        MasalaDabba3D.setHighlightedSpice(spiceId);

        document.querySelectorAll('#spice-picker-grid .spice-option-btn').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-spice-id') === spiceId);
        });

        const updatedSpice = getSpiceById(spiceId);
        document.getElementById('preview-spice-pill').innerHTML = `
          <span class="spice-swatch" style="background-color: ${updatedSpice.color};"></span>
          <span>${updatedSpice.shortName[state.lang] || updatedSpice.shortName.en}</span>
        `;
      });
    });

    document.getElementById('shop-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        name: document.getElementById('shop-name-input').value.trim() || DEFAULT_SHOP.name,
        type: document.getElementById('shop-type-select').value,
        area: document.getElementById('shop-area-input').value.trim() || 'Bidar',
        phone: document.getElementById('shop-phone-input').value.trim() || DEFAULT_SHOP.phone,
        products: [0, 1, 2].map((idx) => ({
          name: document.getElementById(`prod-name-${idx}`).value.trim(),
          price: Number(document.getElementById(`prod-price-${idx}`).value) || 0
        })),
        signatureSpice: state.shop.signatureSpice
      };
      saveShop(updated);
      state.shopSavedNotice = true;
      state.postResults = null;
      renderApp();
    });
  }

  function renderPost(container) {
    const dict = t();
    const p = dict.post;
    const products = state.shop.products.filter((pr) => pr.name && pr.name.trim());
    const validProducts = products.length ? products : [{ name: 'Cold coffee', price: 120 }];

    if (state.postForm.productIndex >= validProducts.length) {
      state.postForm.productIndex = 0;
    }

    if (!state.postResults) {
      const selectedProduct = validProducts[state.postForm.productIndex];
      state.postResults = buildOfflinePostOptions(
        selectedProduct,
        state.postForm.goal,
        state.postForm.postLang,
        state.postForm.audienceLabel,
        state.variationSeed
      );
    }

    const activeProduct = validProducts[state.postForm.productIndex];
    const shopInitial = (state.shop.name || 'M').trim().charAt(0).toUpperCase();

    const audienceNote = state.postForm.audienceLabel
      ? `<div class="audience-banner">
           <span>${p.audiencePrefix}: <strong>${state.postForm.audienceLabel}</strong></span>
           <button type="button" class="text-link-btn" id="clear-audience-btn">${p.clearAudience}</button>
         </div>`
      : '';

    const sourceNote = state.postSource === 'gemini' ? p.aiSourceGemini : p.aiSourceTemplate;

    container.innerHTML = `
      <div>
        <h1 class="page-title">${p.title}</h1>
        <p class="page-subtitle">${p.subtitle}</p>
      </div>

      ${audienceNote}

      <section class="card form-stack">
        <div class="field-group">
          <label class="field-label" for="post-product-select">${p.selectProduct}</label>
          <select class="select" id="post-product-select">
            ${validProducts
              .map(
                (pr, idx) =>
                  `<option value="${idx}" ${state.postForm.productIndex === idx ? 'selected' : ''}>${pr.name} (₹${pr.price})</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="post-goal-select">${p.selectGoal}</label>
          <select class="select" id="post-goal-select">
            ${Object.entries(p.goals)
              .map(
                ([key, label]) =>
                  `<option value="${key}" ${state.postForm.goal === key ? 'selected' : ''}>${label}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="post-lang-select">${p.selectLanguage}</label>
          <select class="select" id="post-lang-select">
            <option value="en" ${state.postForm.postLang === 'en' ? 'selected' : ''}>English</option>
            <option value="hi" ${state.postForm.postLang === 'hi' ? 'selected' : ''}>हिंदी</option>
            <option value="kn" ${state.postForm.postLang === 'kn' ? 'selected' : ''}>ಕನ್ನಡ</option>
          </select>
        </div>

        <button type="button" class="btn btn-primary btn-full" id="generate-post-btn">
          <i data-lucide="sparkles"></i>
          <span>${p.generateButton}</span>
        </button>
        <p class="section-subtitle" style="margin: 0; font-size: 13px;">${sourceNote}</p>
      </section>

      <!-- Option 1: Instagram Caption with Phone-frame Preview -->
      <section class="card">
        <div class="card-label-row">
          <h2 class="section-title">${p.igTitle}</h2>
          <span class="muted-text" style="font-size: 13px;">${p.igPreviewLabel}</span>
        </div>
        <div class="phone-frame">
          <div class="phone-frame-bar">
            <div class="phone-frame-account">
              <span class="phone-avatar">${shopInitial}</span>
              <span>${state.shop.name}</span>
            </div>
            <span class="muted-text" style="font-size: 13px;">${state.shop.area}</span>
          </div>
          <div class="phone-visual-box">
            <p class="phone-visual-title">${activeProduct.name}</p>
            <p class="phone-visual-sub">₹${activeProduct.price} · ${state.shop.name}</p>
          </div>
          <p class="phone-caption-text" id="output-ig-text">${escapeHtml(state.postResults.ig)}</p>
        </div>
        <div class="post-actions">
          <button type="button" class="btn btn-secondary btn-compact" id="copy-ig-btn">${p.copy}</button>
          <button type="button" class="btn btn-outline-muted btn-compact" id="regen-ig-btn">${p.regenerate}</button>
          <a class="btn btn-primary btn-compact btn-wa" href="https://wa.me/?text=${encodeURIComponent(state.postResults.ig)}" target="_blank" rel="noopener noreferrer">
            <i data-lucide="send"></i>
            <span>${p.sendWa}</span>
          </a>
        </div>
      </section>

      <!-- Option 2: WhatsApp Status Message -->
      <section class="card">
        <h2 class="section-title" style="margin-bottom: 10px;">${p.waTitle}</h2>
        <p style="margin: 0;" id="output-wa-text">${escapeHtml(state.postResults.wa)}</p>
        <div class="post-actions">
          <button type="button" class="btn btn-secondary btn-compact" id="copy-wa-btn">${p.copy}</button>
          <button type="button" class="btn btn-outline-muted btn-compact" id="regen-wa-btn">${p.regenerate}</button>
          <a class="btn btn-primary btn-compact btn-wa" href="https://wa.me/?text=${encodeURIComponent(state.postResults.wa)}" target="_blank" rel="noopener noreferrer">
            <i data-lucide="send"></i>
            <span>${p.sendWa}</span>
          </a>
        </div>
      </section>

      <!-- Option 3: One-line Poster Headline -->
      <section class="card">
        <h2 class="section-title" style="margin-bottom: 10px;">${p.posterTitle}</h2>
        <p style="margin: 0; font-weight: 600;" id="output-poster-text">${escapeHtml(state.postResults.poster)}</p>
        <div class="post-actions">
          <button type="button" class="btn btn-secondary btn-compact" id="copy-poster-btn">${p.copy}</button>
          <button type="button" class="btn btn-outline-muted btn-compact" id="regen-poster-btn">${p.regenerate}</button>
          <a class="btn btn-primary btn-compact btn-wa" href="https://wa.me/?text=${encodeURIComponent(state.postResults.poster)}" target="_blank" rel="noopener noreferrer">
            <i data-lucide="send"></i>
            <span>${p.sendWa}</span>
          </a>
        </div>
      </section>
    `;

    const clearBtn = document.getElementById('clear-audience-btn');
    if (clearBtn) {
      clearBtn.onclick = () => {
        state.postForm.audienceId = null;
        state.postForm.audienceLabel = '';
        generatePostOptions(false);
        renderApp();
      };
    }

    document.getElementById('post-product-select').onchange = (e) => {
      state.postForm.productIndex = Number(e.target.value) || 0;
    };
    document.getElementById('post-goal-select').onchange = (e) => {
      state.postForm.goal = e.target.value;
    };
    document.getElementById('post-lang-select').onchange = (e) => {
      state.postForm.postLang = e.target.value;
    };

    const handleGenerate = async () => {
      await generatePostOptions(true);
      renderApp();
    };

    document.getElementById('generate-post-btn').onclick = handleGenerate;
    document.getElementById('regen-ig-btn').onclick = handleGenerate;
    document.getElementById('regen-wa-btn').onclick = handleGenerate;
    document.getElementById('regen-poster-btn').onclick = handleGenerate;

    document.getElementById('copy-ig-btn').onclick = (e) =>
      copyTextToClipboard(state.postResults.ig, e.currentTarget);
    document.getElementById('copy-wa-btn').onclick = (e) =>
      copyTextToClipboard(state.postResults.wa, e.currentTarget);
    document.getElementById('copy-poster-btn').onclick = (e) =>
      copyTextToClipboard(state.postResults.poster, e.currentTarget);
  }

  function renderCustomerGroupsSection(container) {
    const dict = t();
    const c = dict.customers;
    const groups = getCustomerGroups(state.shop.type, state.lang);

    const cardsMarkup = groups
      .map(
        (grp) => `
      <section class="card">
        <h2 class="section-title">${grp.name}</h2>
        <p class="page-subtitle" style="margin-top: 6px;">${grp.desc}</p>
        <hr class="card-divider">
        <p style="margin: 0 0 14px; font-size: 15px;">
          <strong style="color: var(--primary);">${c.reachLabel}:</strong> ${grp.reach}
        </p>
        <button type="button" class="btn btn-primary btn-full create-group-post-btn" data-group-id="${grp.id}" data-group-name="${escapeHtml(grp.name)}">
          ${c.createPostButton}
        </button>
      </section>
    `
      )
      .join('');

    const sectionWrapper = document.createElement('div');
    sectionWrapper.className = 'form-stack';
    sectionWrapper.innerHTML = `
      <div>
        <h1 class="page-title">${c.title}</h1>
        <p class="page-subtitle">${c.subtitle}</p>
      </div>
      ${cardsMarkup}
    `;
    container.appendChild(sectionWrapper);

    sectionWrapper.querySelectorAll('.create-group-post-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.postForm.audienceId = btn.getAttribute('data-group-id');
        state.postForm.audienceLabel = btn.getAttribute('data-group-name');
        state.postResults = null;
        navigateTo('post');
      });
    });
  }

  function renderCampaign(container) {
    const dict = t();
    const c = dict.campaign;

    container.innerHTML = `
      <div class="segmented-bar" role="tablist">
        <button type="button" class="segmented-btn ${state.campaignSubView === 'deal' ? 'is-active' : ''}" id="seg-deal">${c.subNavDeal}</button>
        <button type="button" class="segmented-btn ${state.campaignSubView === 'customers' ? 'is-active' : ''}" id="seg-camp-customers">${c.subNavCustomers}</button>
      </div>
      <div id="campaign-body" class="form-stack"></div>
    `;

    document.getElementById('seg-deal').onclick = () => {
      state.campaignSubView = 'deal';
      renderApp();
    };
    document.getElementById('seg-camp-customers').onclick = () => {
      state.campaignSubView = 'customers';
      renderApp();
    };

    const bodyEl = document.getElementById('campaign-body');
    if (state.campaignSubView === 'customers') {
      renderCustomerGroupsSection(bodyEl);
      return;
    }

    const ideas = getCampaignIdeas(state.shop.type, state.lang);
    const active = state.activeCampaign;

    const activeMarkup = active
      ? `<section class="card active-deal-card">
           <div class="card-kicker"><i data-lucide="check-circle"></i><span>${c.activeTitle}</span></div>
           <h2 class="section-title" style="margin-top: 8px;">${active.name}</h2>
           <div class="campaign-meta-list">
             <div class="campaign-meta-item"><span class="campaign-meta-label">${c.offerLabel}:</span> ${active.offer}</div>
             <div class="campaign-meta-item"><span class="campaign-meta-label">${c.datesPrefix}:</span> ${active.startDate} - ${active.endDate}</div>
           </div>
         </section>`
      : `<section class="card">
           <div class="card-kicker"><i data-lucide="calendar"></i><span>${c.activeTitle}</span></div>
           <p class="page-subtitle" style="margin-top: 8px;">${c.noActive}</p>
         </section>`;

    const ideasMarkup = ideas
      .map((idea) => {
        const isChosen = active && active.id === idea.id;
        return `
          <section class="card">
            <h2 class="section-title">${idea.name}</h2>
            <div class="campaign-meta-list">
              <div class="campaign-meta-item"><span class="campaign-meta-label">${c.whenLabel}:</span> ${idea.when}</div>
              <div class="campaign-meta-item"><span class="campaign-meta-label">${c.offerLabel}:</span> ${idea.offer}</div>
              <div class="campaign-meta-item"><span class="campaign-meta-label">${c.customerLabel}:</span> ${idea.customers}</div>
            </div>
            <button type="button" class="btn ${isChosen ? 'btn-secondary' : 'btn-primary'} btn-full choose-campaign-btn" data-idea-id="${idea.id}">
              ${isChosen ? c.chosenButton : c.chooseButton}
            </button>
          </section>
        `;
      })
      .join('');

    bodyEl.innerHTML = `
      <div>
        <h1 class="page-title">${c.title}</h1>
        <p class="page-subtitle">${c.subtitle}</p>
      </div>
      ${activeMarkup}
      ${ideasMarkup}
    `;

    bodyEl.querySelectorAll('.choose-campaign-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ideaId = btn.getAttribute('data-idea-id');
        const chosen = ideas.find((i) => i.id === ideaId);
        if (chosen) {
          saveActiveCampaign({
            id: chosen.id,
            name: chosen.name,
            offer: chosen.offer,
            startDate: chosen.startDate,
            endDate: chosen.endDate
          });
          renderApp();
        }
      });
    });
  }

  function renderInsights(container) {
    const dict = t();
    const ins = dict.insights;

    container.innerHTML = `
      <div class="segmented-bar" role="tablist">
        <button type="button" class="segmented-btn ${state.insightsSubView === 'results' ? 'is-active' : ''}" id="seg-results">${ins.subNavResults}</button>
        <button type="button" class="segmented-btn ${state.insightsSubView === 'tips' ? 'is-active' : ''}" id="seg-tips">${ins.subNavTips}</button>
        <button type="button" class="segmented-btn ${state.insightsSubView === 'customers' ? 'is-active' : ''}" id="seg-ins-customers">${ins.subNavCustomers}</button>
      </div>
      <div id="insights-body" class="form-stack"></div>
    `;

    document.getElementById('seg-results').onclick = () => {
      state.insightsSubView = 'results';
      renderApp();
    };
    document.getElementById('seg-tips').onclick = () => {
      state.insightsSubView = 'tips';
      renderApp();
    };
    document.getElementById('seg-ins-customers').onclick = () => {
      state.insightsSubView = 'customers';
      renderApp();
    };

    const bodyEl = document.getElementById('insights-body');

    if (state.insightsSubView === 'customers') {
      renderCustomerGroupsSection(bodyEl);
      return;
    }

    if (state.insightsSubView === 'tips') {
      bodyEl.innerHTML = `
        <div>
          <h1 class="page-title">${ins.tipsTitle}</h1>
          <p class="page-subtitle">${ins.tipsSubtitle}</p>
        </div>
        ${ins.tips
          .map(
            (tip) => `
          <section class="card">
            <div class="card-kicker" style="margin-bottom: 8px;">
              <i data-lucide="lightbulb"></i>
              <span>${ins.tipsTitle}</span>
            </div>
            <p style="margin: 0 0 14px;">${tip.text}</p>
            <button type="button" class="btn btn-primary btn-full tip-action-btn" data-screen="${tip.actionScreen}" data-goal="${tip.actionGoal || ''}">
              ${ins.doThisNow}
            </button>
          </section>
        `
          )
          .join('')}
      `;

      bodyEl.querySelectorAll('.tip-action-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-screen');
          const goal = btn.getAttribute('data-goal');
          if (target === 'post') {
            if (goal) state.postForm.goal = goal;
            state.postResults = null;
            navigateTo('post');
          } else if (target === 'campaign') {
            state.campaignSubView = 'deal';
            navigateTo('campaign');
          } else if (target === 'customers') {
            state.insightsSubView = 'customers';
            renderApp();
          }
        });
      });
      return;
    }

    // Default: My Results screen
    const cards = ins.cards;
    bodyEl.innerHTML = `
      <div>
        <h1 class="page-title">${ins.resultsTitle}</h1>
        <p class="page-subtitle">${ins.resultsSubtitle}</p>
      </div>

      <section class="card">
        <div class="metric-card-top">
          <span class="field-label">${cards.reachedTitle}</span>
          <span class="status-badge status-good"><span class="status-dot"></span>${cards.reachedStatus}</span>
        </div>
        <div class="metric-value" style="margin-top: 6px;">${cards.reachedValue}</div>
        <p class="metric-explain">${cards.reachedExplain}</p>
      </section>

      <section class="card">
        <div class="metric-card-top">
          <span class="field-label">${cards.postsTitle}</span>
          <span class="status-badge status-okay"><span class="status-dot"></span>${cards.postsStatus}</span>
        </div>
        <div class="metric-value" style="margin-top: 6px;">${cards.postsValue}</div>
        <p class="metric-explain">${cards.postsExplain}</p>
      </section>

      <section class="card">
        <div class="metric-card-top">
          <span class="field-label">${cards.offersTitle}</span>
          <span class="status-badge status-attention"><span class="status-dot"></span>${cards.offersStatus}</span>
        </div>
        <div class="metric-value" style="margin-top: 6px;">${cards.offersValue}</div>
        <p class="metric-explain">${cards.offersExplain}</p>
      </section>

      <section class="card">
        <h2 class="section-title">${ins.chartTitle}</h2>
        <div class="chart-wrap">
          <canvas id="weekly-reach-chart" aria-label="${ins.chartTitle}"></canvas>
        </div>
      </section>
    `;

    renderWeeklyChart(ins.days, ins.chartAxisY);
  }

  function renderWeeklyChart(dayLabels, yLabel) {
    if (state.chartInstance) {
      state.chartInstance.destroy();
      state.chartInstance = null;
    }
    const canvas = document.getElementById('weekly-reach-chart');
    if (!canvas || typeof window.Chart === 'undefined') return;

    state.chartInstance = new Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: dayLabels,
        datasets: [
          {
            label: yLabel,
            data: [18, 22, 19, 24, 28, 39, 34],
            backgroundColor: '#1F3B2D',
            borderRadius: 6,
            maxBarThickness: 28
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#6B6B6B', font: { family: 'Inter', size: 13 } }
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: yLabel,
              color: '#6B6B6B',
              font: { family: 'Inter', size: 13 }
            },
            grid: { color: '#E8E4DC' },
            ticks: { color: '#6B6B6B', font: { family: 'Inter', size: 13 }, stepSize: 10 }
          }
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Navigation & Chrome Updates
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function navigateTo(tab) {
    state.activeTab = tab;
    if (tab !== 'shop') {
      state.shopSavedNotice = false;
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function updateChromeLabels() {
    const dict = t();
    document.getElementById('top-app-name').textContent = dict.appName;
    document.getElementById('nav-label-home').textContent = dict.nav.home;
    document.getElementById('nav-label-shop').textContent = dict.nav.shop;
    document.getElementById('nav-label-post').textContent = dict.nav.post;
    document.getElementById('nav-label-campaign').textContent = dict.nav.campaign;
    document.getElementById('nav-label-insights').textContent = dict.nav.insights;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === state.lang);
    });

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-tab') === state.activeTab);
    });
  }

  function renderApp() {
    updateChromeLabels();
    const mainEl = document.getElementById('main-content');

    // Destroy previous Chart.js instance when leaving Results
    if (state.chartInstance && !(state.activeTab === 'insights' && state.insightsSubView === 'results')) {
      state.chartInstance.destroy();
      state.chartInstance = null;
    }

    if (state.activeTab === 'home') {
      renderHome(mainEl);
    } else if (state.activeTab === 'shop') {
      renderShop(mainEl);
    } else if (state.activeTab === 'post') {
      renderPost(mainEl);
    } else if (state.activeTab === 'campaign') {
      renderCampaign(mainEl);
    } else if (state.activeTab === 'insights') {
      renderInsights(mainEl);
    }

    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function initApp() {
    loadState();

    // Initialize the single-canvas 3D Masala Dabba
    MasalaDabba3D.init({
      initialSpiceId: state.shop.signatureSpice,
      lang: state.lang,
      onSpiceTap: (spiceId) => openSpiceSheet(spiceId)
    });

    // Top bar language switch
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang');
        if (!I18N_DICTIONARY[nextLang]) return;
        state.lang = nextLang;
        state.postForm.postLang = nextLang;
        state.postResults = null;
        try {
          localStorage.setItem(STORAGE_KEYS.LANG, nextLang);
        } catch (e) {
          // Ignore
        }
        MasalaDabba3D.setLanguage(nextLang);
        renderApp();
      });
    });

    // Bottom 5-tab navigation
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateTo(btn.getAttribute('data-tab'));
      });
    });

    // Spice bottom sheet controls
    document.getElementById('spice-sheet-close').addEventListener('click', closeSpiceSheet);
    document.getElementById('spice-sheet-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'spice-sheet-backdrop') closeSpiceSheet();
    });

    // Pricing modal controls
    document.getElementById('pricing-close').addEventListener('click', closePricingModal);
    document.getElementById('pricing-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'pricing-backdrop') closePricingModal();
    });

    renderApp();
  }

  document.addEventListener('DOMContentLoaded', initApp);
})();
