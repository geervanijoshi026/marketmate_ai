/* ==========================================================================
   I18N DICTIONARY (JSON)
   All UI text for English (en), Hindi (hi), and Kannada (kn).
   Tone: plain, respectful sentences without exclamation marks or emojis.
   ========================================================================== */

const I18N_DICTIONARY = {
  en: {
    appName: 'MarketMate AI',
    nav: {
      home: 'Home',
      shop: 'Shop',
      post: 'Post',
      campaign: 'Campaign',
      insights: 'Insights'
    },
    home: {
      greeting: 'Good day',
      areaLabel: 'Bidar, Karnataka',
      weekCardTitle: 'This Week in Your Area',
      dabbaTitle: 'Signature Spice Box',
      dabbaHint: 'Tap a spice to view its details and uses.',
      fallbackTitle: 'Seven Traditional Spices',
      actions: {
        setupShop: 'Set up my shop',
        writePost: 'Write a post',
        planDeal: 'Plan a deal',
        seeResults: 'See my results'
      },
      planBannerText: 'Free plan, or ₹99 per month for more posts and deals.',
      planBannerAction: 'View plans',
      activeDealPrefix: 'Active deal:'
    },
    weeklyMoments: {
      0: 'Makar Sankranti season in Bidar. Traditional sweets and warm drinks attract family visits.',
      1: 'Pleasant February evenings. Students and office goers look for light evening snacks.',
      2: 'Warm afternoons ahead. Cold beverages and refreshing offers fit well this week.',
      3: 'Exam weeks and early summer in Bidar. Quick afternoon snacks and cold drinks work well.',
      4: 'Summer vacation season. Family packs and cool refreshments bring steady afternoon visits.',
      5: 'Early monsoon showers are arriving. Hot tea and freshly made evening snacks suit the weather.',
      6: 'Rainy season in Bidar. Warm comfort items and doorstep WhatsApp orders are reliable this week.',
      7: 'Festival month ahead. Early family combo offers help regular customers plan ahead.',
      8: 'Post-rain evenings are busy around local markets. Highlight a freshly prepared favourite.',
      9: 'Festive season in Karnataka. Gift packs and family meal offers suit weekend shoppers.',
      10: 'Cool mornings and festive gatherings. Warm spiced items and group deals perform well.',
      11: 'Weekend ahead. A family offer may suit your customers this week.'
    },
    pricing: {
      title: 'Choose a Plan',
      subtitle: 'Simple monthly pricing for local shops.',
      close: 'Back',
      currentLabel: 'Current plan',
      freeTitle: 'Free',
      freePrice: '₹0',
      freePeriod: 'per month',
      freeFeatures: [
        'A few posts each week',
        'One active campaign at a time',
        'Digital shop visiting card'
      ],
      freeButton: 'Use Free plan',
      bizTitle: 'Business',
      bizPrice: '₹99',
      bizPeriod: 'per month',
      bizFeatures: [
        'Unlimited posts in 3 languages',
        'All seasonal and local campaigns',
        'Direct WhatsApp sharing tools'
      ],
      bizButton: 'Select Business plan',
      selectedNote: 'Selected plan saved for your preview. No payment is required in this demo.'
    },
    spiceSheet: {
      usedIn: 'Used in',
      signatureTag: 'Your signature spice',
      setAsSignature: 'Set as signature spice',
      close: 'Close'
    },
    shop: {
      title: 'My Shop',
      subtitle: 'Keep your shop details ready for posts and visiting cards.',
      cardPreviewTitle: 'Shop Card Preview',
      cardPhoneLabel: 'Phone',
      cardSignatureLabel: 'Signature spice',
      fields: {
        name: 'Shop name',
        type: 'Business type',
        area: 'Area or locality',
        phone: 'Phone or WhatsApp number',
        productsTitle: 'Top 3 products with prices (₹)',
        productNamePlaceholder: 'Product name',
        productPricePlaceholder: 'Price ₹',
        signatureSpice: 'Signature spice'
      },
      businessTypes: {
        cafe: 'Cafe',
        bakery: 'Bakery',
        salon: 'Salon',
        tailor: 'Tailor',
        grocery: 'Grocery',
        restaurant: 'Restaurant',
        home_food: 'Home food',
        other: 'Other'
      },
      saveButton: 'Save shop details',
      savedMessage: 'Saved. Your shop card and post templates are updated.'
    },
    post: {
      title: 'Write a Post',
      subtitle: 'Create clear messages for your customers.',
      selectProduct: 'Select product',
      selectGoal: 'Select goal',
      selectLanguage: 'Post language',
      audiencePrefix: 'Tailored for',
      clearAudience: 'Clear group',
      goals: {
        more_customers: 'More customers',
        festival_offer: 'Festival offer',
        new_item: 'New item',
        weekend_offer: 'Weekend offer'
      },
      generateButton: 'Generate options',
      igTitle: 'Instagram caption',
      igPreviewLabel: 'Phone preview',
      waTitle: 'WhatsApp Status message',
      posterTitle: 'One-line poster headline',
      copy: 'Copy',
      copied: 'Copied',
      sendWa: 'Send on WhatsApp',
      regenerate: 'Regenerate',
      aiSourceTemplate: 'Prepared offline using local business templates.',
      aiSourceGemini: 'Prepared using Gemini with your shop details.'
    },
    campaign: {
      title: 'Plan a Deal',
      subtitle: 'Practical offers suited to your shop and local calendar.',
      subNavDeal: 'Plan a Deal',
      subNavCustomers: 'Customer Groups',
      activeTitle: 'Active Campaign',
      noActive: 'No campaign selected yet. Choose one idea below to begin.',
      whenLabel: 'When to run',
      offerLabel: 'Offer',
      customerLabel: 'Expected customers',
      chooseButton: 'Choose this',
      chosenButton: 'Active campaign',
      datesPrefix: 'Scheduled',
      savedNote: 'Active campaign saved.'
    },
    customers: {
      title: 'Who Comes to My Shop',
      subtitle: 'Understand your regular visitors and how to reach them.',
      reachLabel: 'Best way to reach them',
      createPostButton: 'Create post for this group'
    },
    insights: {
      subNavResults: 'My Results',
      subNavTips: 'AI Tips',
      subNavCustomers: 'Customer Groups',
      resultsTitle: 'My Results',
      resultsSubtitle: 'Sample weekly summary for your shop.',
      cards: {
        reachedTitle: 'Customers reached this week',
        reachedValue: '184',
        reachedStatus: 'Good',
        reachedExplain: '184 people viewed your updates, which is 22 more visitors than last week.',
        postsTitle: 'Posts sent',
        postsValue: '4',
        postsStatus: 'Okay',
        postsExplain: 'You shared 4 updates this week. Sending one more on Saturday can keep interest steady.',
        offersTitle: 'Offers used',
        offersValue: '11',
        offersStatus: 'Needs attention',
        offersExplain: '11 customers asked about offers. Adding a clear price on your WhatsApp Status helps replies.'
      },
      chartTitle: 'Customer Reach (Last 7 Days)',
      chartAxisY: 'Customers reached',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      tipsTitle: 'AI Tips',
      tipsSubtitle: 'Simple actions based on your weekly numbers.',
      doThisNow: 'Do this now',
      tips: [
        {
          id: 'tip_weekend',
          text: 'Weekend posts received more replies. Consider a weekend offer next week.',
          actionScreen: 'post',
          actionGoal: 'weekend_offer'
        },
        {
          id: 'tip_deal',
          text: 'Evening visitors responded well to combo pricing. Try scheduling a five-day shop deal.',
          actionScreen: 'campaign'
        },
        {
          id: 'tip_students',
          text: 'Midweek afternoons are quieter. Send a WhatsApp Status message tailored for nearby students.',
          actionScreen: 'customers'
        }
      ]
    }
  },

  hi: {
    appName: 'MarketMate AI',
    nav: {
      home: 'होम',
      shop: 'दुकान',
      post: 'पोस्ट',
      campaign: 'ऑफर',
      insights: 'रिपोर्ट'
    },
    home: {
      greeting: 'शुभ दिन',
      areaLabel: 'बीदर, कर्नाटक',
      weekCardTitle: 'आपके क्षेत्र में इस सप्ताह',
      dabbaTitle: 'मुख्य मसाला डिब्बा',
      dabbaHint: 'विवरण और उपयोग देखने के लिए किसी मसाले पर टैप करें।',
      fallbackTitle: 'सात पारंपरिक मसाले',
      actions: {
        setupShop: 'मेरी दुकान सेट करें',
        writePost: 'पोस्ट लिखें',
        planDeal: 'ऑफर प्लान करें',
        seeResults: 'नतीजे देखें'
      },
      planBannerText: 'फ्री प्लान, या अधिक पोस्ट और ऑफर के लिए ₹99 प्रति माह।',
      planBannerAction: 'प्लान देखें',
      activeDealPrefix: 'चालू ऑफर:'
    },
    weeklyMoments: {
      0: 'बीदर में मकर संक्रांति का समय है। पारंपरिक मिठाई और गर्म पेय परिवारों को आकर्षित करते हैं।',
      1: 'फरवरी की सुहावनी शाम। छात्र और दफ्तर जाने वाले लोग हल्का शाम का नाश्ता पसंद करते हैं।',
      2: 'गर्म दोपहर शुरू हो रही है। ठंडे पेय और ताजगी भरे ऑफर इस सप्ताह उपयुक्त हैं।',
      3: 'बीदर में परीक्षा के दिन और शुरुआती गर्मी। दोपहर का हल्का नाश्ता और ठंडे पेय अच्छे चलते हैं।',
      4: 'गर्मियों की छुट्टियां हैं। फैमिली पैक और ठंडे पेय दोपहर में ग्राहक लाते हैं।',
      5: 'मानसून की पहली बारिश आ रही है। गर्म चाय और ताजा शाम का नाश्ता मौसम के अनुकूल है।',
      6: 'बीदर में बारिश का मौसम। गर्म व्यंजन और व्हाट्सऐप ऑर्डर इस सप्ताह भरोसेमंद रहते हैं।',
      7: 'आगे त्योहारों का महीना है। शुरुआती फैमिली ऑफर नियमित ग्राहकों को जोड़ते हैं।',
      8: 'बारिश के बाद शाम को बाजार में चहल-पहल रहती है। अपने ताजा खास उत्पाद को दिखाएं।',
      9: 'कर्नाटक में त्योहारों का समय। गिफ्ट पैक और फैमिली ऑफर सप्ताहांत ग्राहकों के लिए अच्छे हैं।',
      10: 'ठंडी सुबह और पारिवारिक मिलन। गर्म मसालेदार पेय और समूह ऑफर अच्छा काम करते हैं।',
      11: 'आगे सप्ताहांत है। इस सप्ताह आपके ग्राहकों के लिए एक पारिवारिक ऑफर उपयुक्त हो सकता है।'
    },
    pricing: {
      title: 'प्लान चुनें',
      subtitle: 'स्थानीय दुकानों के लिए सरल मासिक शुल्क।',
      close: 'वापस',
      currentLabel: 'वर्तमान प्लान',
      freeTitle: 'फ्री',
      freePrice: '₹0',
      freePeriod: 'प्रति माह',
      freeFeatures: [
        'हर सप्ताह कुछ पोस्ट',
        'एक समय में एक सक्रिय ऑफर',
        'डिजिटल दुकान विजिटिंग कार्ड'
      ],
      freeButton: 'फ्री प्लान चुनें',
      bizTitle: 'बिजनेस',
      bizPrice: '₹99',
      bizPeriod: 'प्रति माह',
      bizFeatures: [
        '3 भाषाओं में असीमित पोस्ट',
        'सभी मौसमी और स्थानीय अभियान',
        'सीधे व्हाट्सऐप शेयर टूल'
      ],
      bizButton: 'बिजनेस प्लान चुनें',
      selectedNote: 'चुना गया प्लान प्रीव्यू के लिए सहेजा गया। इस डेमो में भुगतान आवश्यक नहीं है।'
    },
    spiceSheet: {
      usedIn: 'उपयोग',
      signatureTag: 'आपका खास मसाला',
      setAsSignature: 'खास मसाले के रूप में चुनें',
      close: 'बंद करें'
    },
    shop: {
      title: 'मेरी दुकान',
      subtitle: 'पोस्ट और विजिटिंग कार्ड के लिए अपनी दुकान की जानकारी सहेजें।',
      cardPreviewTitle: 'दुकान कार्ड प्रीव्यू',
      cardPhoneLabel: 'फोन',
      cardSignatureLabel: 'खास मसाला',
      fields: {
        name: 'दुकान का नाम',
        type: 'व्यवसाय का प्रकार',
        area: 'क्षेत्र या मोहल्ला',
        phone: 'फोन या व्हाट्सऐप नंबर',
        productsTitle: 'शीर्ष 3 उत्पाद और कीमत (₹)',
        productNamePlaceholder: 'उत्पाद का नाम',
        productPricePlaceholder: 'कीमत ₹',
        signatureSpice: 'खास मसाला'
      },
      businessTypes: {
        cafe: 'कैफे',
        bakery: 'बेकरी',
        salon: 'सैलून',
        tailor: 'टेलर',
        grocery: 'किराना',
        restaurant: 'रेस्टोरेंट',
        home_food: 'होम फूड',
        other: 'अन्य'
      },
      saveButton: 'दुकान जानकारी सहेजें',
      savedMessage: 'सहेजा गया। आपका दुकान कार्ड और पोस्ट टेम्पलेट अपडेट हो गए हैं।'
    },
    post: {
      title: 'पोस्ट लिखें',
      subtitle: 'अपने ग्राहकों के लिए स्पष्ट संदेश बनाएं।',
      selectProduct: 'उत्पाद चुनें',
      selectGoal: 'उद्देश्य चुनें',
      selectLanguage: 'पोस्ट की भाषा',
      audiencePrefix: 'लक्षित समूह',
      clearAudience: 'समूह हटाएं',
      goals: {
        more_customers: 'अधिक ग्राहक',
        festival_offer: 'त्योहार ऑफर',
        new_item: 'नया आइटम',
        weekend_offer: 'सप्ताहांत ऑफर'
      },
      generateButton: 'विकल्प बनाएं',
      igTitle: 'इंस्टाग्राम कैप्शन',
      igPreviewLabel: 'फोन प्रीव्यू',
      waTitle: 'व्हाट्सऐप स्टेटस संदेश',
      posterTitle: 'एक पंक्ति का पोस्टर शीर्षक',
      copy: 'कॉपी करें',
      copied: 'कॉपी हुआ',
      sendWa: 'व्हाट्सऐप पर भेजें',
      regenerate: 'फिर से बनाएं',
      aiSourceTemplate: 'स्थानीय व्यापार टेम्पलेट से ऑफलाइन तैयार किया गया।',
      aiSourceGemini: 'आपकी दुकान की जानकारी के साथ Gemini द्वारा तैयार।'
    },
    campaign: {
      title: 'ऑफर प्लान करें',
      subtitle: 'आपकी दुकान और स्थानीय कैलेंडर के अनुसार व्यावहारिक ऑफर।',
      subNavDeal: 'ऑफर प्लान करें',
      subNavCustomers: 'ग्राहक समूह',
      activeTitle: 'चालू ऑफर',
      noActive: 'अभी कोई ऑफर नहीं चुना गया। शुरू करने के लिए नीचे से एक चुनें।',
      whenLabel: 'कब चलाएं',
      offerLabel: 'ऑफर',
      customerLabel: 'अपेक्षित ग्राहक',
      chooseButton: 'इसे चुनें',
      chosenButton: 'चालू ऑफर',
      datesPrefix: 'निर्धारित अवधि',
      savedNote: 'चालू ऑफर सहेजा गया।'
    },
    customers: {
      title: 'मेरी दुकान पर कौन आता है',
      subtitle: 'अपने नियमित ग्राहकों और उन तक पहुंचने का तरीका समझें।',
      reachLabel: 'उन तक पहुंचने का सबसे अच्छा तरीका',
      createPostButton: 'इस समूह के लिए पोस्ट बनाएं'
    },
    insights: {
      subNavResults: 'मेरे नतीजे',
      subNavTips: 'एआई सुझाव',
      subNavCustomers: 'ग्राहक समूह',
      resultsTitle: 'मेरे नतीजे',
      resultsSubtitle: 'आपकी दुकान का साप्ताहिक नमूना सारांश।',
      cards: {
        reachedTitle: 'इस सप्ताह जुड़े ग्राहक',
        reachedValue: '184',
        reachedStatus: 'अच्छा',
        reachedExplain: '184 लोगों ने आपके अपडेट देखे, जो पिछले सप्ताह से 22 अधिक हैं।',
        postsTitle: 'भेजी गई पोस्ट',
        postsValue: '4',
        postsStatus: 'ठीक है',
        postsExplain: 'आपने इस सप्ताह 4 अपडेट साझा किए। शनिवार को एक और पोस्ट रुचि बनाए रखेगी।',
        offersTitle: 'उपयोग किए गए ऑफर',
        offersValue: '11',
        offersStatus: 'ध्यान दें',
        offersExplain: '11 ग्राहकों ने ऑफर के बारे में पूछा। व्हाट्सऐप स्टेटस पर स्पष्ट कीमत लिखने से जवाब बढ़ते हैं।'
      },
      chartTitle: 'ग्राहक पहुंच (पिछले 7 दिन)',
      chartAxisY: 'जुड़े ग्राहक',
      days: ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'],
      tipsTitle: 'एआई सुझाव',
      tipsSubtitle: 'आपके साप्ताहिक आंकड़ों पर आधारित सरल कदम।',
      doThisNow: 'अभी करें',
      tips: [
        {
          id: 'tip_weekend',
          text: 'सप्ताहांत की पोस्ट पर अधिक जवाब मिले। अगले सप्ताह सप्ताहांत ऑफर रखने पर विचार करें।',
          actionScreen: 'post',
          actionGoal: 'weekend_offer'
        },
        {
          id: 'tip_deal',
          text: 'शाम के ग्राहकों ने कॉम्बो कीमत को पसंद किया। पांच दिन का दुकान ऑफर तय करें।',
          actionScreen: 'campaign'
        },
        {
          id: 'tip_students',
          text: 'सप्ताह के मध्य दोपहर शांत रहती है। पास के छात्रों के लिए व्हाट्सऐप स्टेटस भेजें।',
          actionScreen: 'customers'
        }
      ]
    }
  },

  kn: {
    appName: 'MarketMate AI',
    nav: {
      home: 'ಹೋಮ್',
      shop: 'ಅಂಗಡಿ',
      post: 'ಪೋಸ್ಟ್',
      campaign: 'ಆಫರ್',
      insights: 'ವರದಿ'
    },
    home: {
      greeting: 'ಶುಭ ದಿನ',
      areaLabel: 'ಬೀದರ್, ಕರ್ನಾಟಕ',
      weekCardTitle: 'ಈ ವಾರ ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ',
      dabbaTitle: 'ಪ್ರಮುಖ ಮಸಾಲೆ ಡಬ್ಬಿ',
      dabbaHint: 'ವಿವರ ಮತ್ತು ಬಳಕೆಯನ್ನು ನೋಡಲು ಮಸಾಲೆಯ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      fallbackTitle: 'ಏಳು ಸಾಂಪ್ರದಾಯಿಕ ಮಸಾಲೆಗಳು',
      actions: {
        setupShop: 'ಅಂಗಡಿ ವಿವರ ಹಾಕಿ',
        writePost: 'ಪೋಸ್ಟ್ ಬರೆಯಿರಿ',
        planDeal: 'ಆಫರ್ ಯೋಜಿಸಿ',
        seeResults: 'ಫಲಿತಾಂಶ ನೋಡಿ'
      },
      planBannerText: 'ಉಚಿತ ಪ್ಲಾನ್, ಅಥವಾ ಹೆಚ್ಚಿನ ಪೋಸ್ಟ್ ಮತ್ತು ಆಫರ್‌ಗಳಿಗಾಗಿ ತಿಂಗಳಿಗೆ ₹99.',
      planBannerAction: 'ಪ್ಲಾನ್ ನೋಡಿ',
      activeDealPrefix: 'ಚಾಲ್ತಿ ಆಫರ್:'
    },
    weeklyMoments: {
      0: 'ಬೀದರ್‌ನಲ್ಲಿ ಮಕರ ಸಂಕ್ರಾಂತಿ ಸಮಯ. ಸಾಂಪ್ರದಾಯಿಕ ಸಿಹಿತಿಂಡಿ ಮತ್ತು ಬಿಸಿ ಪಾನೀಯಗಳು ಕುಟುಂಬಗಳನ್ನು ಸೆಳೆಯುತ್ತವೆ.',
      1: 'ಫೆಬ್ರವರಿಯ ಹಿತಕರ ಸಂಜೆಗಳು. ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಕಚೇರಿ ಉದ್ಯೋಗಿಗಳು ಸಂಜೆಯ ತಿಂಡಿ ಬಯಸುತ್ತಾರೆ.',
      2: 'ಮುಂದೆ ಬೆಚ್ಚಗಿನ ಮಧ್ಯಾಹ್ನಗಳು. ತಂಪು ಪಾನೀಯಗಳು ಮತ್ತು ಸರಳ ಆಫರ್‌ಗಳು ಈ ವಾರಕ್ಕೆ ಸೂಕ್ತ.',
      3: 'ಬೀದರ್‌ನಲ್ಲಿ ಪರೀಕ್ಷೆ ವಾರಗಳು ಮತ್ತು ಬೇಸಿಗೆ ಆರಂಭ. ಮಧ್ಯಾಹ್ನದ ತಿಂಡಿ ಮತ್ತು ತಂಪು ಪಾನೀಯ ಚೆನ್ನಾಗಿ ನಡೆಯುತ್ತದೆ.',
      4: 'ಬೇಸಿಗೆ ರಜೆಯ ಸಮಯ. ಕುಟುಂಬ ಪ್ಯಾಕ್‌ಗಳು ಮತ್ತು ತಂಪು ಪಾನೀಯಗಳು ಮಧ್ಯಾಹ್ನ ಗ್ರಾಹಕರನ್ನು ತರುತ್ತವೆ.',
      5: 'ಮುಂಗಾರು ಮಳೆ ಆರಂಭವಾಗುತ್ತಿದೆ. ಬಿಸಿ ಚಹಾ ಮತ್ತು ತಾಜಾ ಸಂಜೆಯ ತಿಂಡಿ ಹವಾಮಾನಕ್ಕೆ ಹೊಂದುತ್ತದೆ.',
      6: 'ಬೀದರ್‌ನಲ್ಲಿ ಮಳೆಗಾಲ. ಬಿಸಿ ತಿನಿಸುಗಳು ಮತ್ತು ವಾಟ್ಸಾಪ್ ಆರ್ಡರ್‌ಗಳು ಈ ವಾರ ವಿಶ್ವಾಸಾರ್ಹವಾಗಿವೆ.',
      7: 'ಮುಂದೆ ಹಬ್ಬದ ತಿಂಗಳು. ಆರಂಭಿಕ ಕುಟುಂಬ ಆಫರ್‌ಗಳು ನಿಯಮಿತ ಗ್ರಾಹಕರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.',
      8: 'ಮಳೆಯ ನಂತರ ಸಂಜೆ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಜನಸಂದಣಿ ಇರುತ್ತದೆ. ನಿಮ್ಮ ವಿಶೇಷ ತಿನಿಸನ್ನು ತೋರಿಸಿ.',
      9: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಹಬ್ಬದ ಋತು. ಗಿಫ್ಟ್ ಪ್ಯಾಕ್ ಮತ್ತು ಕುಟುಂಬ ಆಫರ್ ವಾರಾಂತ್ಯದ ಗ್ರಾಹಕರಿಗೆ ಸೂಕ್ತ.',
      10: 'ತಂಪಾದ ಬೆಳಗ್ಗೆ ಮತ್ತು ಹಬ್ಬದ ಸಭೆಗಳು. ಬಿಸಿ ಮಸಾಲೆ ಪಾನೀಯ ಮತ್ತು ಗುಂಪು ಆಫರ್ ಚೆನ್ನಾಗಿ ನಡೆಯುತ್ತದೆ.',
      11: 'ಮುಂದೆ ವಾರಾಂತ್ಯ. ಈ ವಾರ ನಿಮ್ಮ ಗ್ರಾಹಕರಿಗೆ ಕುಟುಂಬದ ಆಫರ್ ಸೂಕ್ತವಾಗಬಹುದು.'
    },
    pricing: {
      title: 'ಪ್ಲಾನ್ ಆಯ್ಕೆಮಾಡಿ',
      subtitle: 'ಸ್ಥಳೀಯ ಅಂಗಡಿಗಳಿಗೆ ಸರಳ ಮಾಸಿಕ ದರ.',
      close: 'ಹಿಂದಕ್ಕೆ',
      currentLabel: 'ಪ್ರಸ್ತುತ ಪ್ಲಾನ್',
      freeTitle: 'ಉಚಿತ',
      freePrice: '₹0',
      freePeriod: 'ತಿಂಗಳಿಗೆ',
      freeFeatures: [
        'ವಾರಕ್ಕೆ ಕೆಲವು ಪೋಸ್ಟ್‌ಗಳು',
        'ಒಮ್ಮೆಗೆ ಒಂದು ಚಾಲ್ತಿ ಆಫರ್',
        'ಡಿಜಿಟಲ್ ಅಂಗಡಿ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್'
      ],
      freeButton: 'ಉಚಿತ ಪ್ಲಾನ್ ಬಳಸಿ',
      bizTitle: 'ಬ್ಯುಸಿನೆಸ್',
      bizPrice: '₹99',
      bizPeriod: 'ತಿಂಗಳಿಗೆ',
      bizFeatures: [
        '3 ಭಾಷೆಗಳಲ್ಲಿ ಅನಿಯಮಿತ ಪೋಸ್ಟ್‌ಗಳು',
        'ಎಲ್ಲಾ ಹಬ್ಬ ಮತ್ತು ಸ್ಥಳೀಯ ಆಫರ್‌ಗಳು',
        'ನೇರ ವಾಟ್ಸಾಪ್ ಹಂಚಿಕೆ ಸೌಲಭ್ಯ'
      ],
      bizButton: 'ಬ್ಯುಸಿನೆಸ್ ಪ್ಲಾನ್ ಆಯ್ಕೆಮಾಡಿ',
      selectedNote: 'ಆಯ್ಕೆಮಾಡಿದ ಪ್ಲಾನ್ ಪೂರ್ವವೀಕ್ಷಣೆಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ. ಈ ಡೆಮೋದಲ್ಲಿ ಪಾವತಿ ಅಗತ್ಯವಿಲ್ಲ.'
    },
    spiceSheet: {
      usedIn: 'ಬಳಕೆ',
      signatureTag: 'ನಿಮ್ಮ ಪ್ರಮುಖ ಮಸಾಲೆ',
      setAsSignature: 'ಪ್ರಮುಖ ಮಸಾಲೆಯಾಗಿ ಆಯ್ಕೆಮಾಡಿ',
      close: 'ಮುಚ್ಚಿ'
    },
    shop: {
      title: 'ನನ್ನ ಅಂಗಡಿ',
      subtitle: 'ಪೋಸ್ಟ್ ಮತ್ತು ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್‌ಗಾಗಿ ಅಂಗಡಿ ವಿವರಗಳನ್ನು ಸಿದ್ಧವಾಗಿಡಿ.',
      cardPreviewTitle: 'ಅಂಗಡಿ ಕಾರ್ಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
      cardPhoneLabel: 'ಫೋನ್',
      cardSignatureLabel: 'ಪ್ರಮುಖ ಮಸಾಲೆ',
      fields: {
        name: 'ಅಂಗಡಿ ಹೆಸರು',
        type: 'ವ್ಯವಹಾರದ ಪ್ರಕಾರ',
        area: 'ಪ್ರದೇಶ ಅಥವಾ ಬಡಾವಣೆ',
        phone: 'ಫೋನ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ',
        productsTitle: 'ಪ್ರಮುಖ 3 ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಬೆಲೆ (₹)',
        productNamePlaceholder: 'ಉತ್ಪನ್ನದ ಹೆಸರು',
        productPricePlaceholder: 'ಬೆಲೆ ₹',
        signatureSpice: 'ಪ್ರಮುಖ ಮಸಾಲೆ'
      },
      businessTypes: {
        cafe: 'ಕೆಫೆ',
        bakery: 'ಬೇಕರಿ',
        salon: 'ಸಲೂನ್',
        tailor: 'ಟೈಲರ್',
        grocery: 'ದಿನಸಿ',
        restaurant: 'ಹೋಟೆಲ್',
        home_food: 'ಮನೆ ಆಹಾರ',
        other: 'ಇತರೆ'
      },
      saveButton: 'ಅಂಗಡಿ ವಿವರ ಉಳಿಸಿ',
      savedMessage: 'ಉಳಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಅಂಗಡಿ ಕಾರ್ಡ್ ಮತ್ತು ಪೋಸ್ಟ್ ಮಾದರಿಗಳು ನವೀಕರಣಗೊಂಡಿವೆ.'
    },
    post: {
      title: 'ಪೋಸ್ಟ್ ಬರೆಯಿರಿ',
      subtitle: 'ನಿಮ್ಮ ಗ್ರಾಹಕರಿಗಾಗಿ ಸ್ಪಷ್ಟ ಸಂದೇಶಗಳನ್ನು ರಚಿಸಿ.',
      selectProduct: 'ಉತ್ಪನ್ನ ಆಯ್ಕೆಮಾಡಿ',
      selectGoal: 'ಉದ್ದೇಶ ಆಯ್ಕೆಮಾಡಿ',
      selectLanguage: 'ಪೋಸ್ಟ್ ಭಾಷೆ',
      audiencePrefix: 'ಗುರಿ ಗುಂಪು',
      clearAudience: 'ಗುಂಪು ತೆರವುಗೊಳಿಸಿ',
      goals: {
        more_customers: 'ಹೆಚ್ಚು ಗ್ರಾಹಕರು',
        festival_offer: 'ಹಬ್ಬದ ಆಫರ್',
        new_item: 'ಹೊಸ ಉತ್ಪನ್ನ',
        weekend_offer: 'ವಾರಾಂತ್ಯದ ಆಫರ್'
      },
      generateButton: 'ಆಯ್ಕೆಗಳನ್ನು ರಚಿಸಿ',
      igTitle: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಕ್ಯಾಪ್ಷನ್',
      igPreviewLabel: 'ಫೋನ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
      waTitle: 'ವಾಟ್ಸಾಪ್ ಸ್ಟೇಟಸ್ ಸಂದೇಶ',
      posterTitle: 'ಒಂದು ಸಾಲಿನ ಪೋಸ್ಟರ್ ಶೀರ್ಷಿಕೆ',
      copy: 'ಕಾಪಿ ಮಾಡಿ',
      copied: 'ಕಾಪಿ ಆಯಿತು',
      sendWa: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ',
      regenerate: 'ಮತ್ತೆ ರಚಿಸಿ',
      aiSourceTemplate: 'ಸ್ಥಳೀಯ ವ್ಯಾಪಾರ ಮಾದರಿಗಳಿಂದ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.',
      aiSourceGemini: 'ನಿಮ್ಮ ಅಂಗಡಿ ವಿವರಗಳೊಂದಿಗೆ Gemini ಮೂಲಕ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.'
    },
    campaign: {
      title: 'ಆಫರ್ ಯೋಜಿಸಿ',
      subtitle: 'ನಿಮ್ಮ ಅಂಗಡಿ ಮತ್ತು ಸ್ಥಳೀಯ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ತಕ್ಕ ಪ್ರಾಯೋಗಿಕ ಆಫರ್‌ಗಳು.',
      subNavDeal: 'ಆಫರ್ ಯೋಜಿಸಿ',
      subNavCustomers: 'ಗ್ರಾಹಕ ಗುಂಪುಗಳು',
      activeTitle: 'ಚಾಲ್ತಿ ಆಫರ್',
      noActive: 'ಇನ್ನೂ ಯಾವುದೇ ಆಫರ್ ಆಯ್ಕೆಮಾಡಿಲ್ಲ. ಪ್ರಾರಂಭಿಸಲು ಕೆಳಗಿನ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      whenLabel: 'ಯಾವಾಗ ನಡೆಸಬೇಕು',
      offerLabel: 'ಆಫರ್',
      customerLabel: 'ನಿರೀಕ್ಷಿತ ಗ್ರಾಹಕರು',
      chooseButton: 'ಇದನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      chosenButton: 'ಚಾಲ್ತಿ ಆಫರ್',
      datesPrefix: 'ನಿಗದಿತ ಅವಧಿ',
      savedNote: 'ಚಾಲ್ತಿ ಆಫರ್ ಉಳಿಸಲಾಗಿದೆ.'
    },
    customers: {
      title: 'ನನ್ನ ಅಂಗಡಿಗೆ ಯಾರು ಬರುತ್ತಾರೆ',
      subtitle: 'ನಿಮ್ಮ ನಿಯಮಿತ ಗ್ರಾಹಕರು ಮತ್ತು ಅವರನ್ನು ತಲುಪುವ ವಿಧಾನವನ್ನು ತಿಳಿಯಿರಿ.',
      reachLabel: 'ಅವರನ್ನು ತಲುಪಲು ಉತ್ತಮ ವಿಧಾನ',
      createPostButton: 'ಈ ಗುಂಪಿಗೆ ಪೋಸ್ಟ್ ರಚಿಸಿ'
    },
    insights: {
      subNavResults: 'ನನ್ನ ಫಲಿತಾಂಶಗಳು',
      subNavTips: 'AI ಸಲಹೆಗಳು',
      subNavCustomers: 'ಗ್ರಾಹಕ ಗುಂಪುಗಳು',
      resultsTitle: 'ನನ್ನ ಫಲಿತಾಂಶಗಳು',
      resultsSubtitle: 'ನಿಮ್ಮ ಅಂಗಡಿಯ ವಾರದ ಮಾದರಿ ಸಾರಾಂಶ.',
      cards: {
        reachedTitle: 'ಈ ವಾರ ತಲುಪಿದ ಗ್ರಾಹಕರು',
        reachedValue: '184',
        reachedStatus: 'ಉತ್ತಮ',
        reachedExplain: '184 ಜನರು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ನೋಡಿದ್ದಾರೆ, ಇದು ಕಳೆದ ವಾರಕ್ಕಿಂತ 22 ಹೆಚ್ಚು.',
        postsTitle: 'ಕಳುಹಿಸಿದ ಪೋಸ್ಟ್‌ಗಳು',
        postsValue: '4',
        postsStatus: 'ಸರಿ ಇದೆ',
        postsExplain: 'ಈ ವಾರ ನೀವು 4 ಪೋಸ್ಟ್ ಹಂಚಿಕೊಂಡಿದ್ದೀರಿ. ಶನಿವಾರ ಮತ್ತೊಂದು ಪೋಸ್ಟ್ ಹಾಕಿದರೆ ಆಸಕ್ತಿ ಉಳಿಯುತ್ತದೆ.',
        offersTitle: 'ಬಳಸಿದ ಆಫರ್‌ಗಳು',
        offersValue: '11',
        offersStatus: 'ಗಮನ ಬೇಕು',
        offersExplain: '11 ಗ್ರಾಹಕರು ಆಫರ್ ಬಗ್ಗೆ ಕೇಳಿದ್ದಾರೆ. ವಾಟ್ಸಾಪ್ ಸ್ಟೇಟಸ್‌ನಲ್ಲಿ ಸ್ಪಷ್ಟ ಬೆಲೆ ಹಾಕಿದರೆ ಪ್ರತಿಕ್ರಿಯೆ ಹೆಚ್ಚುತ್ತದೆ.'
      },
      chartTitle: 'ಗ್ರಾಹಕರ ತಲುಪುವಿಕೆ (ಕಳೆದ 7 ದಿನಗಳು)',
      chartAxisY: 'ತಲುಪಿದ ಗ್ರಾಹಕರು',
      days: ['ಸೋಮ', 'ಮಂಗಳ', 'ಬುಧ', 'ಗುರು', 'ಶುಕ್ರ', 'ಶನಿ', 'ಭಾನು'],
      tipsTitle: 'AI ಸಲಹೆಗಳು',
      tipsSubtitle: 'ನಿಮ್ಮ ವಾರದ ಅಂಕಿಅಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ಸರಳ ಕ್ರಮಗಳು.',
      doThisNow: 'ಈಗಲೇ ಮಾಡಿ',
      tips: [
        {
          id: 'tip_weekend',
          text: 'ವಾರಾಂತ್ಯದ ಪೋಸ್ಟ್‌ಗಳಿಗೆ ಹೆಚ್ಚು ಪ್ರತಿಕ್ರಿಯೆ ಬಂದಿದೆ. ಮುಂದಿನ ವಾರ ವಾರಾಂತ್ಯದ ಆಫರ್ ಪರಿಗಣಿಸಿ.',
          actionScreen: 'post',
          actionGoal: 'weekend_offer'
        },
        {
          id: 'tip_deal',
          text: 'ಸಂಜೆಯ ಗ್ರಾಹಕರು ಕಾಂಬೋ ಬೆಲೆಯನ್ನು ಇಷ್ಟಪಟ್ಟಿದ್ದಾರೆ. ಐದು ದಿನಗಳ ಅಂಗಡಿ ಆಫರ್ ನಿಗದಿಪಡಿಸಿ.',
          actionScreen: 'campaign'
        },
        {
          id: 'tip_students',
          text: 'ವಾರದ ಮಧ್ಯದ ಮಧ್ಯಾಹ್ನಗಳು ಶಾಂತವಾಗಿರುತ್ತವೆ. ಹತ್ತಿರದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾಟ್ಸಾಪ್ ಸ್ಟೇಟಸ್ ಕಳುಹಿಸಿ.',
          actionScreen: 'customers'
        }
      ]
    }
  }
};
