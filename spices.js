/* ==========================================================================
   SPICE DATA SECTION
   Seven traditional Indian spices for the MarketMate AI Masala Dabba.
   Each spice includes realistic muted hex tones and multilingual metadata.
   ========================================================================== */

const SPICES_DATA = [
  {
    id: 'cardamom',
    color: '#7A8F73', // sage green
    names: {
      en: 'Cardamom (Elaichi)',
      hi: 'इलायची (कार्डमम)',
      kn: 'ಏಲಕ್ಕಿ (ಕಾರ್ಡಮಮ್)'
    },
    shortName: {
      en: 'Cardamom',
      hi: 'इलायची',
      kn: 'ಏಲಕ್ಕಿ'
    },
    description: {
      en: 'Fragrant green pods that bring warmth to tea, coffee, and sweets.',
      hi: 'चाय, कॉफी और मिठाइयों को सुगंध और स्वाद देने वाली हरी फली।',
      kn: 'ಚಹಾ, ಕಾಫಿ ಮತ್ತು ಸಿಹಿತಿಂಡಿಗಳಿಗೆ ಸುವಾಸನೆ ನೀಡುವ ಹಸಿರು ಏಲಕ್ಕಿ.'
    },
    defaultUses: {
      en: 'masala chai, cold coffee, kheer',
      hi: 'मसाला चाय, कोल्ड कॉफी, खीर',
      kn: 'ಮಸಾಲಾ ಚಹಾ, ಕೋಲ್ಡ್ ಕಾಫಿ, ಪಾಯಸ'
    }
  },
  {
    id: 'clove',
    color: '#4A3228', // dark brown
    names: {
      en: 'Clove (Laung)',
      hi: 'लौंग (क्लोव)',
      kn: 'ಲವಂಗ (ಕ್ಲೋವ್)'
    },
    shortName: {
      en: 'Clove',
      hi: 'लौंग',
      kn: 'ಲವಂಗ'
    },
    description: {
      en: 'Aromatic dried flower buds used in spiced drinks and savoury rice.',
      hi: 'मसालेदार पेय और पुलाव में इस्तेमाल होने वाली सुगंधित कली।',
      kn: 'ಮಸಾಲೆ ಪಾನೀಯಗಳು ಮತ್ತು ಪಲಾವ್‌ನಲ್ಲಿ ಬಳಸುವ ಸುವಾಸನೆಯುಕ್ತ ಮೊಗ್ಗು.'
    },
    defaultUses: {
      en: 'masala chai, biryani, spice blends',
      hi: 'मसाला चाय, बिरयानी, गरम मसाला',
      kn: 'ಮಸಾಲಾ ಚಹಾ, ಬಿರಿಯಾನಿ, ಗರಂ ಮಸಾಲಾ'
    }
  },
  {
    id: 'cinnamon',
    color: '#8B4D32', // russet brown
    names: {
      en: 'Cinnamon (Dalchini)',
      hi: 'दालचीनी (सिनामन)',
      kn: 'ದಾಲ್ಚಿನ್ನಿ (ಸಿನಮನ್)'
    },
    shortName: {
      en: 'Cinnamon',
      hi: 'दालचीनी',
      kn: 'ದಾಲ್ಚಿನ್ನಿ'
    },
    description: {
      en: 'Sweet, woody bark that balances rich curries, baked goods, and chai.',
      hi: 'सब्जी, बेकरी और चाय में हल्की मिठास लाने वाली सुगंधित छाल।',
      kn: 'ಬೆಚ್ಚಗಿನ ಸಿಹಿ ಪರಿಮಳ ನೀಡುವ ದಾಲ್ಚಿನ್ನಿ ಚಕ್ಕೆ, ಬೇಕರಿ ಮತ್ತು ಚಹಾದಲ್ಲಿ ಬಳಸಲಾಗುತ್ತದೆ.'
    },
    defaultUses: {
      en: 'spiced tea, bakery buns, pulao',
      hi: 'मसाला चाय, बेकरी बन, पुलाव',
      kn: 'ಮಸಾಲೆ ಚಹಾ, ಬೇಕರಿ ಬನ್, ಪಲಾವ್'
    }
  },
  {
    id: 'pepper',
    color: '#333333', // charcoal
    names: {
      en: 'Black Pepper (Kali Mirch)',
      hi: 'काली मिर्च (ब्लैक पेपर)',
      kn: 'ಕಾಳು ಮೆಣಸು (ಬ್ಲ್ಯಾಕ್ ಪೆಪ್ಪರ್)'
    },
    shortName: {
      en: 'Black Pepper',
      hi: 'काली मिर्च',
      kn: 'ಕಾಳು ಮೆಣಸು'
    },
    description: {
      en: 'Crisp, earthy heat valued across South Indian snacks and evening chai.',
      hi: 'दक्षिण भारतीय नाश्ते और शाम की चाय में तीखा स्वाद लाने वाला मसाला।',
      kn: 'ತಿಂಡಿಗಳು ಮತ್ತು ಸಂಜೆಯ ಕಷಾಯಕ್ಕೆ ತೀಕ್ಷ್ಣ ರುಚಿ ನೀಡುವ ಕಾಳು ಮೆಣಸು.'
    },
    defaultUses: {
      en: 'pepper chai, pongal, snacks',
      hi: 'काली मिर्च चाय, पोंगल, नमकीन',
      kn: 'ಮೆಣಸಿನ ಚಹಾ, ಪೊಂಗಲ್, ಕುರುಕಲು ತಿಂಡಿ'
    }
  },
  {
    id: 'cumin',
    color: '#C8B896', // pale sand
    names: {
      en: 'Cumin (Jeera)',
      hi: 'जीरा (क्यूमिन)',
      kn: 'ಜೀರಿಗೆ (ಕ್ಯೂಮಿನ್)'
    },
    shortName: {
      en: 'Cumin',
      hi: 'जीरा',
      kn: 'ಜೀರಿಗೆ'
    },
    description: {
      en: 'Warm roasted seeds essential for cooling jeera drinks and daily tempering.',
      hi: 'जीरा पानी और रोज के तड़के के लिए भुने हुए सुगंधित बीज।',
      kn: 'ಜೀರಿಗೆ ಪಾನೀಯ ಮತ್ತು ದೈನಂದಿನ ಒಗ್ಗರಣೆಗೆ ಅತ್ಯಗತ್ಯವಾದ ಬೀಜ.'
    },
    defaultUses: {
      en: 'jeera soda, buttermilk, snacks',
      hi: 'जीरा सोडा, छाछ, समोसा',
      kn: 'ಜೀರಿಗೆ ಸೋಡಾ, ಮಜ್ಜಿಗೆ, ತಿಂಡಿಗಳು'
    }
  },
  {
    id: 'turmeric',
    color: '#C29338', // muted ochre
    names: {
      en: 'Turmeric (Haldi)',
      hi: 'हल्दी (टर्मरिक)',
      kn: 'ಅರಿಶಿನ (ಟರ್ಮರಿಕ್)'
    },
    shortName: {
      en: 'Turmeric',
      hi: 'हल्दी',
      kn: 'ಅರಿಶಿನ'
    },
    description: {
      en: 'Earthy golden root used for warm haldi milk and everyday home cooking.',
      hi: 'हल्दी दूध और घर के रोज के खाने में उपयोग होने वाली शुद्ध हल्दी।',
      kn: 'ಅರಿಶಿನ ಹಾಲು ಮತ್ತು ಮನೆಯ ದಿನನಿತ್ಯದ ಅಡುಗೆಗೆ ಬಳಸುವ ಶುದ್ಧ ಅರಿಶಿನ.'
    },
    defaultUses: {
      en: 'haldi doodh, home meals, snacks',
      hi: 'हल्दी दूध, घर का खाना, पोहा',
      kn: 'ಅರಿಶಿನ ಹಾಲು, ಮನೆ ಊಟ, ಅವಲಕ್ಕಿ'
    }
  },
  {
    id: 'chilli',
    color: '#9E3E33', // brick red
    names: {
      en: 'Red Chilli (Lal Mirch)',
      hi: 'लाल मिर्च (रेड चिली)',
      kn: 'ಒಣ ಮೆಣಸಿನಕಾಯಿ (ರೆಡ್ ಚಿಲ್ಲಿ)'
    },
    shortName: {
      en: 'Red Chilli',
      hi: 'लाल मिर्च',
      kn: 'ಕೆಂಪು ಮೆಣಸು'
    },
    description: {
      en: 'Balanced spice and rich colour for street snacks, chutneys, and curries.',
      hi: 'नाश्ते, चटनी और करी को संतुलित तीखापन और रंग देने वाली मिर्च।',
      kn: 'ತಿಂಡಿ, ಚಟ್ನಿ ಮತ್ತು ಸಾರುಗಳಿಗೆ ಸಮತೋಲಿತ ಖಾರ ಮತ್ತು ಬಣ್ಣ ನೀಡುವ ಮೆಣಸು.'
    },
    defaultUses: {
      en: 'mirchi bajji, chutney, curries',
      hi: 'मिर्ची भजिया, चटनी, मसाला',
      kn: 'ಮೆಣಸಿನಕಾಯಿ ಬಜ್ಜಿ, ಚಟ್ನಿ, ಸಾರು'
    }
  }
];
