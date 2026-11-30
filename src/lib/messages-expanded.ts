import type { SiteLocale } from "./locale";

type ExpandedLocale = Exclude<SiteLocale, "en" | "ko" | "ja" | "zh-CN" | "zh-TW">;

const groups = [
  [
    "Language", "Work", "Artists", "Prices", "FAQ", "Book", "Book by DM", "Book a Tattoo",
    "Irezumi", "View Work", "Selected Work", "The Artists"
  ],
  [
    "Tattoo studio in Sillim, Seoul", "All artists", "Selected Artists", "Explore Styles", "Starting Prices",
    "Price guide", "Quote required", "Final quotes depend on the artist, size, placement and detail.",
    "Visit the Studio", "Open Google Maps", "Book your Seoul tattoo", "English booking support. By appointment only.",
    "Featured tattoos", "From {price}", "Tattoo booking for travelers in Seoul.", "By appointment", "Contact"
  ],
  [
    "Book by Instagram DM", "Send us your tattoo idea and preferred dates.", "Artist", "Style",
    "Open Instagram DM", "Copy inquiry", "Inquiry copied. Paste it in Instagram.",
    "Copy the message below and paste it in Instagram.", "Instagram inquiry", "Book This Artist", "Book similar"
  ],
  [
    "All", "Fine-line", "Blackwork", "Brushwork", "Realism", "Color", "Small tattoos", "Minimal",
    "Lettering", "Mini tattoo", "Custom", "View more work", "No work in this style yet.", "Filter work by style"
  ]
] as const;

const rows: Readonly<Record<ExpandedLocale, readonly [string, string, string, string]>> = {
  hi: [
    "भाषा|टैटू के नमूने|कलाकार|कीमतें|अक्सर पूछे जाने वाले सवाल|बुक करें|मैसेज से बुक करें|टैटू बुक करें|इरेज़ुमी|काम देखें|चुने हुए टैटू|हमारे कलाकार",
    "सिलिम, सियोल में टैटू स्टूडियो|सभी कलाकार|चुनिंदा कलाकार|स्टाइल देखें|शुरुआती कीमतें|कीमतों की जानकारी|कीमत पूछें|अंतिम कीमत कलाकार, आकार, शरीर पर जगह और डिज़ाइन की बारीकियों पर निर्भर है।|स्टूडियो कैसे पहुँचें|Google Maps खोलें|सियोल में अपना टैटू बुक करें|अंग्रेज़ी में बुकिंग सहायता। केवल अपॉइंटमेंट से।|खास टैटू|{price} से|सियोल आने वाले यात्रियों के लिए टैटू बुकिंग।|अपॉइंटमेंट से|संपर्क",
    "Instagram पर मैसेज करके बुक करें|अपना टैटू आइडिया और पसंद की तारीखें हमें भेजें।|कलाकार|स्टाइल|Instagram मैसेज खोलें|पूछताछ कॉपी करें|पूछताछ कॉपी हो गई। इसे Instagram में पेस्ट करें।|नीचे का मैसेज कॉपी करके Instagram में पेस्ट करें।|Instagram पूछताछ|इस कलाकार से बुक करें|ऐसा टैटू बुक करें",
    "सभी|बारीक रेखाएँ|काली स्याही|ब्रश स्ट्रोक|यथार्थवादी|रंगीन|छोटे टैटू|मिनिमल|अक्षरांकन|मिनी टैटू|कस्टम डिज़ाइन|और टैटू देखें|इस स्टाइल का कोई नमूना अभी नहीं है।|स्टाइल के अनुसार टैटू देखें"
  ],
  bn: [
    "ভাষা|ট্যাটুর কাজ|শিল্পী|দাম|সাধারণ প্রশ্ন|বুক করুন|মেসেজে বুক করুন|ট্যাটু বুক করুন|ইরেজুমি|কাজ দেখুন|বাছাই করা কাজ|আমাদের শিল্পীরা",
    "সিউলের সিলিমে ট্যাটু স্টুডিও|সব শিল্পী|নির্বাচিত শিল্পী|স্টাইল দেখুন|শুরুর দাম|দামের নির্দেশিকা|দাম জানতে যোগাযোগ করুন|চূড়ান্ত দাম শিল্পী, আকার, শরীরের স্থান ও নকশার খুঁটিনাটির ওপর নির্ভর করে।|স্টুডিওতে আসুন|Google Maps খুলুন|সিউলে আপনার ট্যাটু বুক করুন|ইংরেজিতে বুকিং সহায়তা। শুধু অ্যাপয়েন্টমেন্টে।|বিশেষ ট্যাটু|{price} থেকে|সিউলে ভ্রমণকারীদের জন্য ট্যাটু বুকিং।|অ্যাপয়েন্টমেন্টে|যোগাযোগ",
    "Instagram মেসেজে বুক করুন|ট্যাটুর ধারণা ও আপনার পছন্দের তারিখগুলো পাঠান।|শিল্পী|স্টাইল|Instagram মেসেজ খুলুন|অনুরোধ কপি করুন|অনুরোধ কপি হয়েছে। Instagram-এ পেস্ট করুন।|নিচের বার্তাটি কপি করে Instagram-এ পেস্ট করুন।|Instagram অনুরোধ|এই শিল্পীর কাছে বুক করুন|এমন ট্যাটু বুক করুন",
    "সব|সূক্ষ্ম রেখা|কালো কালি|তুলির আঁচড়|বাস্তবধর্মী|রঙিন|ছোট ট্যাটু|সরল নকশা|অক্ষরশিল্প|মিনি ট্যাটু|নিজস্ব নকশা|আরও কাজ দেখুন|এই স্টাইলের কাজ এখনো নেই।|স্টাইল অনুযায়ী কাজ দেখুন"
  ],
  ta: [
    "மொழி|படைப்புகள்|கலைஞர்கள்|கட்டணங்கள்|அடிக்கடி கேட்கப்படும் கேள்விகள்|முன்பதிவு|செய்தி மூலம் பதிவு|டாட்டூ முன்பதிவு|இரெசுமி|படைப்புகளைப் பார்க்க|தேர்ந்தெடுத்த படைப்புகள்|எங்கள் கலைஞர்கள்",
    "சியோலின் சிலிம் பகுதியில் டாட்டூ ஸ்டுடியோ|அனைத்து கலைஞர்கள்|தேர்ந்தெடுத்த கலைஞர்கள்|பாணிகளைப் பார்க்க|தொடக்கக் கட்டணங்கள்|கட்டண வழிகாட்டி|விலை கேட்கவும்|இறுதிக் கட்டணம் கலைஞர், அளவு, உடல் பகுதி, வடிவமைப்பின் விவரங்களைப் பொறுத்தது.|ஸ்டுடியோவுக்கு வருக|Google Maps திறக்கவும்|சியோலில் உங்கள் டாட்டூவை முன்பதிவு செய்யுங்கள்|ஆங்கிலத்தில் முன்பதிவு உதவி. முன்பதிவு அவசியம்.|சிறப்புப் படைப்புகள்|{price} முதல்|சியோல் பயணிகளுக்கான டாட்டூ முன்பதிவு.|முன்பதிவு அவசியம்|தொடர்பு",
    "Instagram செய்தி மூலம் முன்பதிவு|உங்கள் டாட்டூ யோசனையையும் விரும்பும் தேதிகளையும் அனுப்புங்கள்.|கலைஞர்|பாணி|Instagram செய்தியைத் திறக்கவும்|விசாரணையை நகலெடுக்கவும்|விசாரணை நகலெடுக்கப்பட்டது. Instagram-ல் ஒட்டவும்.|கீழுள்ள செய்தியை நகலெடுத்து Instagram-ல் ஒட்டவும்.|Instagram விசாரணை|இக்கலைஞரிடம் முன்பதிவு|இதேபோன்ற டாட்டூ முன்பதிவு",
    "அனைத்தும்|மெல்லிய கோடுகள்|கருப்பு மை|தூரிகைக் கோடுகள்|தத்ரூபம்|வண்ணம்|சிறிய டாட்டூக்கள்|எளிய வடிவம்|எழுத்து வடிவம்|மினி டாட்டூ|தனிப்பயன் வடிவம்|மேலும் பார்க்க|இந்தப் பாணியில் இன்னும் படைப்புகள் இல்லை.|பாணி வாரியாகப் பார்க்க"
  ],
  te: [
    "భాష|పోర్ట్‌ఫోలియో|కళాకారులు|ధరలు|తరచూ అడిగే ప్రశ్నలు|బుక్ చేయండి|సందేశం ద్వారా బుక్ చేయండి|టాటూ బుక్ చేయండి|ఇరెజుమి|కృతులు చూడండి|ఎంపిక చేసిన కృతులు|మా కళాకారులు",
    "సియోల్‌లోని సిల్లిమ్‌లో టాటూ స్టూడియో|కళాకారులందరూ|ఎంపిక చేసిన కళాకారులు|శైలులను చూడండి|ప్రారంభ ధరలు|ధరల వివరాలు|ధర కోసం సంప్రదించండి|చివరి ధర కళాకారుడు, పరిమాణం, శరీరంపై చోటు, డిజైన్ వివరాలపై ఆధారపడి ఉంటుంది.|స్టూడియోకు రండి|Google Maps తెరవండి|సియోల్‌లో మీ టాటూ బుక్ చేయండి|ఆంగ్లంలో బుకింగ్ సహాయం. అపాయింట్‌మెంట్ తప్పనిసరి.|ప్రత్యేక టాటూలు|{price} నుంచి|సియోల్ సందర్శకులకు టాటూ బుకింగ్.|అపాయింట్‌మెంట్‌తో|సంప్రదించండి",
    "Instagram సందేశం ద్వారా బుక్ చేయండి|మీ టాటూ ఆలోచన, మీకు అనుకూలమైన తేదీలను పంపండి.|కళాకారుడు|శైలి|Instagram సందేశం తెరవండి|విచారణను కాపీ చేయండి|విచారణ కాపీ అయింది. Instagramలో పేస్ట్ చేయండి.|కింది సందేశాన్ని కాపీ చేసి Instagramలో పేస్ట్ చేయండి.|Instagram విచారణ|ఈ కళాకారుడితో బుక్ చేయండి|ఇలాంటి టాటూ బుక్ చేయండి",
    "అన్నీ|సన్నని గీతలు|నల్ల సిరా|కుంచె గీతలు|వాస్తవిక శైలి|రంగు|చిన్న టాటూలు|సరళమైన డిజైన్|అక్షరాలు|మినీ టాటూ|వ్యక్తిగత డిజైన్|మరిన్ని కృతులు చూడండి|ఈ శైలిలో ఇంకా కృతులు లేవు.|శైలి వారీగా చూడండి"
  ],
  mr: [
    "भाषा|टॅटूचे नमुने|कलाकार|किंमती|नेहमीचे प्रश्न|बुक करा|मेसेज करून बुक करा|टॅटू बुक करा|इरेझुमी|काम पाहा|निवडक काम|आमचे कलाकार",
    "सोलमधील सिल्लिम येथील टॅटू स्टुडिओ|सर्व कलाकार|निवडक कलाकार|शैली पाहा|सुरुवातीच्या किंमती|किंमत मार्गदर्शक|दरासाठी विचारा|अंतिम किंमत कलाकार, आकार, शरीरावरील जागा आणि डिझाइनच्या तपशिलांवर अवलंबून असते.|स्टुडिओला भेट द्या|Google Maps उघडा|सोलमध्ये तुमचा टॅटू बुक करा|इंग्रजीत बुकिंगची मदत. अपॉइंटमेंट आवश्यक.|खास टॅटू|{price} पासून|सोलला येणाऱ्या प्रवाशांसाठी टॅटू बुकिंग.|अपॉइंटमेंटने|संपर्क",
    "Instagram वर मेसेज करून बुक करा|तुमची टॅटूची कल्पना आणि पसंतीच्या तारखा पाठवा.|कलाकार|शैली|Instagram मेसेज उघडा|चौकशी कॉपी करा|चौकशी कॉपी झाली. Instagram मध्ये पेस्ट करा.|खालील मेसेज कॉपी करून Instagram मध्ये पेस्ट करा.|Instagram चौकशी|या कलाकाराकडे बुक करा|असाच टॅटू बुक करा",
    "सर्व|बारीक रेषा|काळी शाई|कुंचल्याचे फटकारे|वास्तवदर्शी|रंगीत|लहान टॅटू|साधी रचना|अक्षरांकन|मिनी टॅटू|वैयक्तिक डिझाइन|आणखी काम पाहा|या शैलीत अद्याप काम नाही.|शैलीनुसार काम पाहा"
  ],
  gu: [
    "ભાષા|ટેટૂના નમૂના|કલાકારો|કિંમતો|વારંવાર પૂછાતા પ્રશ્નો|બુક કરો|મેસેજથી બુક કરો|ટેટૂ બુક કરો|ઇરેઝુમી|કામ જુઓ|પસંદ કરેલાં કામ|અમારા કલાકારો",
    "સિઓલના સિલ્લિમમાં ટેટૂ સ્ટુડિયો|બધા કલાકારો|પસંદ કરેલા કલાકારો|શૈલીઓ જુઓ|શરૂઆતની કિંમતો|કિંમત માર્ગદર્શિકા|કિંમત માટે પૂછો|અંતિમ કિંમત કલાકાર, કદ, શરીર પરની જગ્યા અને ડિઝાઇનની વિગતો પર આધાર રાખે છે.|સ્ટુડિયોની મુલાકાત લો|Google Maps ખોલો|સિઓલમાં તમારું ટેટૂ બુક કરો|અંગ્રેજીમાં બુકિંગ સહાય. ફક્ત અપૉઇન્ટમેન્ટથી.|ખાસ ટેટૂ|{price} થી|સિઓલના પ્રવાસીઓ માટે ટેટૂ બુકિંગ.|અપૉઇન્ટમેન્ટથી|સંપર્ક",
    "Instagram મેસેજથી બુક કરો|તમારો ટેટૂનો વિચાર અને પસંદગીની તારીખો મોકલો.|કલાકાર|શૈલી|Instagram મેસેજ ખોલો|પૂછપરછ કૉપી કરો|પૂછપરછ કૉપી થઈ. Instagram માં પેસ્ટ કરો.|નીચેનો મેસેજ કૉપી કરીને Instagram માં પેસ્ટ કરો.|Instagram પૂછપરછ|આ કલાકાર પાસે બુક કરો|આવું ટેટૂ બુક કરો",
    "બધાં|ઝીણી રેખાઓ|કાળી શાહી|પીંછીના લસરકા|વાસ્તવિક શૈલી|રંગીન|નાનાં ટેટૂ|સરળ ડિઝાઇન|અક્ષરકલા|મીની ટેટૂ|તમારી પસંદની ડિઝાઇન|વધુ કામ જુઓ|આ શૈલીનું કામ હજી નથી.|શૈલી પ્રમાણે કામ જુઓ"
  ],
  kn: [
    "ಭಾಷೆ|ಟ್ಯಾಟೂ ಮಾದರಿಗಳು|ಕಲಾವಿದರು|ಬೆಲೆಗಳು|ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು|ಬುಕ್ ಮಾಡಿ|ಸಂದೇಶದ ಮೂಲಕ ಬುಕ್ ಮಾಡಿ|ಟ್ಯಾಟೂ ಬುಕ್ ಮಾಡಿ|ಇರೆಝುಮಿ|ಕೃತಿಗಳನ್ನು ನೋಡಿ|ಆಯ್ದ ಕೃತಿಗಳು|ನಮ್ಮ ಕಲಾವಿದರು",
    "ಸಿಯೋಲ್‌ನ ಸಿಲ್ಲಿಮ್‌ನಲ್ಲಿರುವ ಟ್ಯಾಟೂ ಸ್ಟುಡಿಯೋ|ಎಲ್ಲ ಕಲಾವಿದರು|ಆಯ್ದ ಕಲಾವಿದರು|ಶೈಲಿಗಳನ್ನು ನೋಡಿ|ಆರಂಭಿಕ ಬೆಲೆಗಳು|ಬೆಲೆ ಮಾರ್ಗದರ್ಶಿ|ಬೆಲೆ ವಿಚಾರಿಸಿ|ಅಂತಿಮ ಬೆಲೆ ಕಲಾವಿದರು, ಗಾತ್ರ, ದೇಹದ ಭಾಗ ಮತ್ತು ವಿನ್ಯಾಸದ ವಿವರಗಳನ್ನು ಅವಲಂಬಿಸಿದೆ.|ಸ್ಟುಡಿಯೋಗೆ ಭೇಟಿ ನೀಡಿ|Google Maps ತೆರೆಯಿರಿ|ಸಿಯೋಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಟ್ಯಾಟೂ ಬುಕ್ ಮಾಡಿ|ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬುಕಿಂಗ್ ಸಹಾಯ. ಮುಂಗಡ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಅಗತ್ಯ.|ವಿಶೇಷ ಟ್ಯಾಟೂಗಳು|{price} ರಿಂದ|ಸಿಯೋಲ್‌ಗೆ ಬರುವ ಪ್ರಯಾಣಿಕರಿಗೆ ಟ್ಯಾಟೂ ಬುಕಿಂಗ್.|ಮುಂಗಡ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಮೂಲಕ|ಸಂಪರ್ಕ",
    "Instagram ಸಂದೇಶದ ಮೂಲಕ ಬುಕ್ ಮಾಡಿ|ನಿಮ್ಮ ಟ್ಯಾಟೂ ಕಲ್ಪನೆ ಮತ್ತು ಇಷ್ಟದ ದಿನಾಂಕಗಳನ್ನು ಕಳುಹಿಸಿ.|ಕಲಾವಿದರು|ಶೈಲಿ|Instagram ಸಂದೇಶ ತೆರೆಯಿರಿ|ವಿಚಾರಣೆಯನ್ನು ನಕಲಿಸಿ|ವಿಚಾರಣೆ ನಕಲಾಗಿದೆ. Instagram ನಲ್ಲಿ ಅಂಟಿಸಿ.|ಕೆಳಗಿನ ಸಂದೇಶವನ್ನು ನಕಲಿಸಿ Instagram ನಲ್ಲಿ ಅಂಟಿಸಿ.|Instagram ವಿಚಾರಣೆ|ಈ ಕಲಾವಿದರ ಬಳಿ ಬುಕ್ ಮಾಡಿ|ಇದೇ ರೀತಿಯ ಟ್ಯಾಟೂ ಬುಕ್ ಮಾಡಿ",
    "ಎಲ್ಲ|ತೆಳುವಾದ ಗೆರೆಗಳು|ಕಪ್ಪು ಶಾಯಿ|ಕುಂಚದ ಗೆರೆಗಳು|ವಾಸ್ತವಿಕ ಶೈಲಿ|ಬಣ್ಣ|ಚಿಕ್ಕ ಟ್ಯಾಟೂಗಳು|ಸರಳ ವಿನ್ಯಾಸ|ಅಕ್ಷರ ವಿನ್ಯಾಸ|ಮಿನಿ ಟ್ಯಾಟೂ|ನಿಮ್ಮದೇ ವಿನ್ಯಾಸ|ಇನ್ನಷ್ಟು ನೋಡಿ|ಈ ಶೈಲಿಯ ಕೃತಿಗಳು ಇನ್ನೂ ಇಲ್ಲ.|ಶೈಲಿಯ ಪ್ರಕಾರ ಕೃತಿಗಳನ್ನು ನೋಡಿ"
  ],
  ml: [
    "ഭാഷ|ടാറ്റൂ സൃഷ്ടികൾ|കലാകാരന്മാർ|നിരക്കുകൾ|പതിവുചോദ്യങ്ങൾ|ബുക്ക് ചെയ്യുക|സന്ദേശത്തിലൂടെ ബുക്ക് ചെയ്യുക|ടാറ്റൂ ബുക്ക് ചെയ്യുക|ഇറെസുമി|സൃഷ്ടികൾ കാണുക|തിരഞ്ഞെടുത്ത സൃഷ്ടികൾ|ഞങ്ങളുടെ കലാകാരന്മാർ",
    "സോളിലെ സില്ലിമിൽ ടാറ്റൂ സ്റ്റുഡിയോ|എല്ലാ കലാകാരന്മാരും|തിരഞ്ഞെടുത്ത കലാകാരന്മാർ|ശൈലികൾ കാണുക|തുടക്ക നിരക്കുകൾ|നിരക്ക് വിവരങ്ങൾ|നിരക്ക് ചോദിക്കുക|അന്തിമ നിരക്ക് കലാകാരൻ, വലുപ്പം, ശരീരത്തിലെ സ്ഥാനം, ഡിസൈൻ വിശദാംശങ്ങൾ എന്നിവയെ ആശ്രയിച്ചിരിക്കും.|സ്റ്റുഡിയോ സന്ദർശിക്കുക|Google Maps തുറക്കുക|സോളിൽ നിങ്ങളുടെ ടാറ്റൂ ബുക്ക് ചെയ്യുക|ഇംഗ്ലീഷിൽ ബുക്കിങ് സഹായം. മുൻകൂട്ടി ബുക്ക് ചെയ്യണം.|പ്രത്യേക ടാറ്റൂകൾ|{price} മുതൽ|സോളിലെ യാത്രക്കാർക്കായുള്ള ടാറ്റൂ ബുക്കിങ്.|മുൻകൂട്ടി ബുക്ക് ചെയ്യണം|ബന്ധപ്പെടുക",
    "Instagram സന്ദേശത്തിലൂടെ ബുക്ക് ചെയ്യുക|ടാറ്റൂ ആശയവും നിങ്ങൾക്ക് ഇഷ്ടമുള്ള തീയതികളും അയയ്ക്കുക.|കലാകാരൻ|ശൈലി|Instagram സന്ദേശം തുറക്കുക|അന്വേഷണം പകർത്തുക|അന്വേഷണം പകർത്തി. Instagram-ൽ ഒട്ടിക്കുക.|താഴെയുള്ള സന്ദേശം പകർത്തി Instagram-ൽ ഒട്ടിക്കുക.|Instagram അന്വേഷണം|ഈ കലാകാരനെ ബുക്ക് ചെയ്യുക|സമാന ടാറ്റൂ ബുക്ക് ചെയ്യുക",
    "എല്ലാം|നേർത്ത വരകൾ|കറുത്ത മഷി|ബ്രഷ് വരകൾ|റിയലിസം|നിറം|ചെറിയ ടാറ്റൂകൾ|ലളിതമായ ഡിസൈൻ|അക്ഷരരൂപം|മിനി ടാറ്റൂ|സ്വന്തം ഡിസൈൻ|കൂടുതൽ കാണുക|ഈ ശൈലിയിൽ സൃഷ്ടികൾ ഇതുവരെ ഇല്ല.|ശൈലി അനുസരിച്ച് കാണുക"
  ],
  pa: [
    "ਭਾਸ਼ਾ|ਟੈਟੂ ਦੇ ਨਮੂਨੇ|ਕਲਾਕਾਰ|ਕੀਮਤਾਂ|ਆਮ ਸਵਾਲ|ਬੁੱਕ ਕਰੋ|ਸੁਨੇਹੇ ਰਾਹੀਂ ਬੁੱਕ ਕਰੋ|ਟੈਟੂ ਬੁੱਕ ਕਰੋ|ਇਰੇਜ਼ੁਮੀ|ਕੰਮ ਵੇਖੋ|ਚੁਣੇ ਹੋਏ ਨਮੂਨੇ|ਸਾਡੇ ਕਲਾਕਾਰ",
    "ਸਿਓਲ ਦੇ ਸਿਲਿਮ ਵਿੱਚ ਟੈਟੂ ਸਟੂਡੀਓ|ਸਾਰੇ ਕਲਾਕਾਰ|ਚੁਣੇ ਹੋਏ ਕਲਾਕਾਰ|ਸਟਾਈਲ ਵੇਖੋ|ਸ਼ੁਰੂਆਤੀ ਕੀਮਤਾਂ|ਕੀਮਤਾਂ ਦੀ ਜਾਣਕਾਰੀ|ਕੀਮਤ ਪੁੱਛੋ|ਅੰਤਿਮ ਕੀਮਤ ਕਲਾਕਾਰ, ਆਕਾਰ, ਸਰੀਰ ਉੱਤੇ ਥਾਂ ਅਤੇ ਡਿਜ਼ਾਈਨ ਦੀ ਬਾਰੀਕੀ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।|ਸਟੂਡੀਓ ਆਓ|Google Maps ਖੋਲ੍ਹੋ|ਸਿਓਲ ਵਿੱਚ ਆਪਣਾ ਟੈਟੂ ਬੁੱਕ ਕਰੋ|ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਬੁਕਿੰਗ ਸਹਾਇਤਾ। ਸਿਰਫ਼ ਅਪਾਇੰਟਮੈਂਟ ਨਾਲ।|ਖ਼ਾਸ ਟੈਟੂ|{price} ਤੋਂ|ਸਿਓਲ ਆਉਣ ਵਾਲੇ ਯਾਤਰੀਆਂ ਲਈ ਟੈਟੂ ਬੁਕਿੰਗ।|ਅਪਾਇੰਟਮੈਂਟ ਨਾਲ|ਸੰਪਰਕ",
    "Instagram ਸੁਨੇਹੇ ਰਾਹੀਂ ਬੁੱਕ ਕਰੋ|ਆਪਣੇ ਟੈਟੂ ਦਾ ਵਿਚਾਰ ਅਤੇ ਪਸੰਦੀਦਾ ਤਾਰੀਖਾਂ ਭੇਜੋ।|ਕਲਾਕਾਰ|ਸਟਾਈਲ|Instagram ਸੁਨੇਹਾ ਖੋਲ੍ਹੋ|ਪੁੱਛਗਿੱਛ ਕਾਪੀ ਕਰੋ|ਪੁੱਛਗਿੱਛ ਕਾਪੀ ਹੋ ਗਈ। Instagram ਵਿੱਚ ਪੇਸਟ ਕਰੋ।|ਹੇਠਾਂ ਦਿੱਤਾ ਸੁਨੇਹਾ ਕਾਪੀ ਕਰਕੇ Instagram ਵਿੱਚ ਪੇਸਟ ਕਰੋ।|Instagram ਪੁੱਛਗਿੱਛ|ਇਸ ਕਲਾਕਾਰ ਕੋਲ ਬੁੱਕ ਕਰੋ|ਅਜਿਹਾ ਟੈਟੂ ਬੁੱਕ ਕਰੋ",
    "ਸਾਰੇ|ਬਾਰੀਕ ਲਕੀਰਾਂ|ਕਾਲੀ ਸਿਆਹੀ|ਬਰੱਸ਼ ਦੀਆਂ ਲਕੀਰਾਂ|ਯਥਾਰਥਵਾਦੀ|ਰੰਗੀਨ|ਛੋਟੇ ਟੈਟੂ|ਸਾਦਾ ਡਿਜ਼ਾਈਨ|ਅੱਖਰਕਾਰੀ|ਮਿੰਨੀ ਟੈਟੂ|ਆਪਣਾ ਡਿਜ਼ਾਈਨ|ਹੋਰ ਕੰਮ ਵੇਖੋ|ਇਸ ਸਟਾਈਲ ਵਿੱਚ ਅਜੇ ਕੋਈ ਨਮੂਨਾ ਨਹੀਂ ਹੈ।|ਸਟਾਈਲ ਅਨੁਸਾਰ ਕੰਮ ਵੇਖੋ"
  ],
  ur: [
    "زبان|ٹیٹو کے نمونے|فنکار|قیمتیں|عام سوالات|بک کریں|پیغام سے بک کریں|ٹیٹو بک کریں|ایریزومی|نمونے دیکھیں|منتخب نمونے|ہمارے فنکار",
    "سِلم، سیول میں ٹیٹو اسٹوڈیو|تمام فنکار|منتخب فنکار|انداز دیکھیں|ابتدائی قیمتیں|قیمتوں کی رہنمائی|قیمت پوچھیں|حتمی قیمت فنکار، سائز، جسم پر جگہ اور ڈیزائن کی تفصیل پر منحصر ہے۔|اسٹوڈیو آئیں|Google Maps کھولیں|سیول میں اپنا ٹیٹو بک کریں|انگریزی میں بکنگ کی مدد۔ صرف پیشگی وقت لے کر۔|نمایاں ٹیٹو|{price} سے|سیول آنے والے مسافروں کے لیے ٹیٹو بکنگ۔|پیشگی وقت لے کر|رابطہ",
    "Instagram پر پیغام سے بک کریں|ٹیٹو کا خیال اور اپنی پسند کی تاریخیں بھیجیں۔|فنکار|انداز|Instagram پیغام کھولیں|درخواست کاپی کریں|درخواست کاپی ہو گئی۔ اسے Instagram میں پیسٹ کریں۔|نیچے کا پیغام کاپی کر کے Instagram میں پیسٹ کریں۔|Instagram پر درخواست|اس فنکار سے بک کریں|ایسا ٹیٹو بک کریں",
    "سب|باریک لکیریں|کالی سیاہی|برش کے اسٹروک|حقیقت پسندانہ|رنگین|چھوٹے ٹیٹو|سادہ ڈیزائن|حروف نگاری|منی ٹیٹو|اپنا ڈیزائن|مزید نمونے دیکھیں|اس انداز کے نمونے ابھی نہیں ہیں۔|انداز کے لحاظ سے نمونے دیکھیں"
  ],
  id: [
    "Bahasa|Karya|Seniman|Harga|Tanya jawab|Pesan|Pesan lewat DM|Pesan tato|Irezumi|Lihat karya|Karya pilihan|Seniman kami",
    "Studio tato di Sillim, Seoul|Semua seniman|Seniman pilihan|Jelajahi gaya|Harga mulai dari|Panduan harga|Tanyakan harga|Harga akhir tergantung pada seniman, ukuran, letak, dan detail desain.|Kunjungi studio|Buka Google Maps|Pesan tato Anda di Seoul|Bantuan pemesanan dalam bahasa Inggris. Hanya dengan janji temu.|Tato pilihan|Mulai {price}|Pemesanan tato untuk wisatawan di Seoul.|Dengan janji temu|Kontak",
    "Pesan lewat DM Instagram|Kirim ide tato dan tanggal yang Anda inginkan.|Seniman|Gaya|Buka DM Instagram|Salin pesan|Pesan disalin. Tempelkan di Instagram.|Salin pesan di bawah lalu tempelkan di Instagram.|Pesan untuk Instagram|Pesan dengan seniman ini|Pesan tato serupa",
    "Semua|Garis halus|Tinta hitam|Sapuan kuas|Realisme|Warna|Tato kecil|Minimalis|Huruf|Tato mini|Desain khusus|Lihat karya lainnya|Belum ada karya dalam gaya ini.|Saring karya menurut gaya"
  ],
  ar: [
    "اللغة|الأعمال|فنانو الوشم|الأسعار|الأسئلة الشائعة|احجز|احجز عبر الرسائل|احجز وشماً|إيريزومي|شاهد الأعمال|أعمال مختارة|فنانو الاستوديو",
    "استوديو وشم في سيلّيم، سيول|جميع الفنانين|فنانون مختارون|استكشف الأنماط|الأسعار تبدأ من|دليل الأسعار|اطلب عرض سعر|يعتمد السعر النهائي على الفنان والحجم وموضع الوشم وتفاصيل التصميم.|زيارة الاستوديو|افتح خرائط Google|احجز وشمك في سيول|مساعدة في الحجز باللغة الإنجليزية. العمل بالمواعيد فقط.|وشوم مميزة|ابتداءً من {price}|حجز الوشم للمسافرين إلى سيول.|بموعد مسبق|التواصل",
    "احجز برسالة خاصة على Instagram|أرسل لنا فكرة الوشم والتواريخ التي تفضلها.|الفنان|النمط|افتح رسائل Instagram|انسخ الاستفسار|تم نسخ الاستفسار. ألصقه في Instagram.|انسخ الرسالة أدناه وألصقها في Instagram.|استفسار عبر Instagram|احجز مع هذا الفنان|احجز وشماً مشابهاً",
    "الكل|خطوط رفيعة|حبر أسود|ضربات الفرشاة|واقعي|ملوّن|وشوم صغيرة|بسيط|حروف|وشم صغير جداً|تصميم خاص|شاهد المزيد|لا توجد أعمال بهذا النمط بعد.|اعرض الأعمال حسب النمط"
  ],
  es: [
    "Idioma|Galería|Artistas|Precios|Preguntas frecuentes|Reserva|Reserva por mensaje|Reserva un tatuaje|Irezumi|Ver trabajos|Trabajos destacados|Nuestros artistas",
    "Estudio de tatuajes en Sillim, Seúl|Todos los artistas|Artistas destacados|Explora los estilos|Precios iniciales|Guía de precios|Solicita una cotización|El precio final depende del artista, el tamaño, la zona del cuerpo y los detalles.|Visita el estudio|Abrir Google Maps|Reserva tu tatuaje en Seúl|Atención en inglés para reservas. Solo con cita previa.|Tatuajes destacados|Desde {price}|Reservas de tatuajes para viajeros en Seúl.|Con cita previa|Contacto",
    "Reserva por mensaje de Instagram|Envíanos tu idea de tatuaje y las fechas que prefieres.|Artista|Estilo|Abrir mensajes de Instagram|Copiar consulta|Consulta copiada. Pégala en Instagram.|Copia el mensaje de abajo y pégalo en Instagram.|Consulta de Instagram|Reservar con este artista|Reservar algo similar",
    "Todos|Línea fina|Tinta negra|Pinceladas|Realismo|Color|Tatuajes pequeños|Minimalista|Letras|Minitatuaje|Diseño a medida|Ver más trabajos|Aún no hay trabajos de este estilo.|Filtrar trabajos por estilo"
  ],
  fr: [
    "Langue|Galerie|Tatoueurs|Tarifs|Questions fréquentes|Réserver|Réserver par message|Réserver un tatouage|Irezumi|Voir les réalisations|Réalisations choisies|Nos tatoueurs",
    "Studio de tatouage à Sillim, Séoul|Tous les tatoueurs|Tatoueurs à découvrir|Explorer les styles|Tarifs de départ|Guide des tarifs|Sur devis|Le tarif final dépend du tatoueur, de la taille, de l’emplacement et des détails.|Venir au studio|Ouvrir Google Maps|Réservez votre tatouage à Séoul|Aide à la réservation en anglais. Sur rendez-vous uniquement.|Tatouages à la une|Dès {price}|Réservation de tatouages pour les voyageurs à Séoul.|Sur rendez-vous|Contact",
    "Réserver par message sur Instagram|Envoyez-nous votre idée de tatouage et vos dates préférées.|Tatoueur|Style|Ouvrir la messagerie Instagram|Copier la demande|Demande copiée. Collez-la dans Instagram.|Copiez le message ci-dessous et collez-le dans Instagram.|Demande Instagram|Réserver avec ce tatoueur|Réserver un tatouage similaire",
    "Tous|Lignes fines|Encre noire|Coups de pinceau|Réalisme|Couleur|Petits tatouages|Minimaliste|Lettrage|Mini-tatouage|Sur mesure|Voir plus de réalisations|Aucune réalisation dans ce style pour le moment.|Filtrer les réalisations par style"
  ],
  de: [
    "Sprache|Galerie|Tätowierer|Preise|Häufige Fragen|Buchen|Per Nachricht buchen|Tattoo buchen|Irezumi|Werke ansehen|Ausgewählte Werke|Unsere Tätowierer",
    "Tattoo-Studio in Sillim, Seoul|Alle Tätowierer|Ausgewählte Tätowierer|Stile entdecken|Einstiegspreise|Preisübersicht|Preis anfragen|Der Endpreis hängt vom Tätowierer, der Größe, der Körperstelle und den Details ab.|Studio besuchen|Google Maps öffnen|Buche dein Tattoo in Seoul|Buchungshilfe auf Englisch. Nur mit Termin.|Ausgewählte Tattoos|Ab {price}|Tattoo-Buchungen für Reisende in Seoul.|Nach Terminvereinbarung|Kontakt",
    "Per Instagram-Nachricht buchen|Schick uns deine Tattoo-Idee und deine Wunschtermine.|Tätowierer|Stil|Instagram-Nachrichten öffnen|Anfrage kopieren|Anfrage kopiert. Füge sie in Instagram ein.|Kopiere die Nachricht unten und füge sie in Instagram ein.|Instagram-Anfrage|Bei diesem Tätowierer buchen|Ähnliches Tattoo buchen",
    "Alle|Feine Linien|Schwarze Tinte|Pinselstriche|Realismus|Farbe|Kleine Tattoos|Minimalistisch|Schriftzüge|Mini-Tattoo|Individuelles Motiv|Weitere Werke ansehen|Noch keine Werke in diesem Stil.|Werke nach Stil filtern"
  ],
  pt: [
    "Idioma|Galeria|Tatuadores|Preços|Perguntas frequentes|Agendar|Agendar por mensagem|Agendar tatuagem|Irezumi|Ver trabalhos|Trabalhos selecionados|Nossos tatuadores",
    "Estúdio de tatuagem em Sillim, Seul|Todos os tatuadores|Tatuadores em destaque|Explore os estilos|Preços iniciais|Guia de preços|Solicite um orçamento|O preço final depende do tatuador, do tamanho, da parte do corpo e dos detalhes.|Visite o estúdio|Abrir Google Maps|Agende sua tatuagem em Seul|Suporte para agendamento em inglês. Somente com hora marcada.|Tatuagens em destaque|A partir de {price}|Agendamento de tatuagens para viajantes em Seul.|Com hora marcada|Contato",
    "Agende por mensagem no Instagram|Envie sua ideia de tatuagem e as datas de sua preferência.|Tatuador|Estilo|Abrir mensagens do Instagram|Copiar consulta|Consulta copiada. Cole no Instagram.|Copie a mensagem abaixo e cole no Instagram.|Consulta pelo Instagram|Agendar com este tatuador|Agendar uma tatuagem parecida",
    "Todos|Traço fino|Tinta preta|Pinceladas|Realismo|Colorido|Tatuagens pequenas|Minimalista|Letras|Minitatuagem|Desenho personalizado|Ver mais trabalhos|Ainda não há trabalhos nesse estilo.|Filtrar trabalhos por estilo"
  ],
  ru: [
    "Язык|Галерея|Мастера|Цены|Частые вопросы|Записаться|Записаться через сообщения|Записаться на татуировку|Ирэдзуми|Смотреть работы|Избранные работы|Наши мастера",
    "Тату-студия в районе Силлим, Сеул|Все мастера|Избранные мастера|Смотреть стили|Начальные цены|Гид по ценам|Уточнить цену|Окончательная цена зависит от мастера, размера, места нанесения и деталей эскиза.|Как добраться|Открыть Google Карты|Запишитесь на татуировку в Сеуле|Помогаем с записью на английском. Только по предварительной записи.|Избранные татуировки|От {price}|Запись на татуировки для путешественников в Сеуле.|По записи|Контакты",
    "Запишитесь через сообщения в Instagram|Расскажите, какую татуировку хотите и какие даты вам подходят.|Мастер|Стиль|Открыть сообщения Instagram|Копировать запрос|Запрос скопирован. Вставьте его в Instagram.|Скопируйте сообщение ниже и вставьте его в Instagram.|Запрос в Instagram|Записаться к этому мастеру|Записаться на похожую татуировку",
    "Все|Тонкие линии|Чёрные чернила|Мазки кистью|Реализм|Цвет|Маленькие татуировки|Минимализм|Надписи|Мини-тату|Индивидуальный эскиз|Смотреть больше работ|Работ в этом стиле пока нет.|Фильтровать работы по стилю"
  ],
  vi: [
    "Ngôn ngữ|Tác phẩm|Nghệ sĩ|Giá|Câu hỏi thường gặp|Đặt lịch|Đặt lịch qua tin nhắn|Đặt lịch xăm|Irezumi|Xem tác phẩm|Tác phẩm chọn lọc|Nghệ sĩ của chúng tôi",
    "Studio xăm tại Sillim, Seoul|Tất cả nghệ sĩ|Nghệ sĩ nổi bật|Khám phá phong cách|Giá khởi điểm|Hướng dẫn về giá|Liên hệ để biết giá|Giá cuối cùng tùy vào nghệ sĩ, kích thước, vị trí xăm và độ chi tiết.|Đến studio|Mở Google Maps|Đặt lịch xăm tại Seoul|Hỗ trợ đặt lịch bằng tiếng Anh. Chỉ phục vụ theo lịch hẹn.|Hình xăm nổi bật|Từ {price}|Đặt lịch xăm cho khách du lịch tại Seoul.|Theo lịch hẹn|Liên hệ",
    "Đặt lịch qua tin nhắn Instagram|Gửi ý tưởng hình xăm và ngày bạn muốn đặt lịch.|Nghệ sĩ|Phong cách|Mở tin nhắn Instagram|Sao chép yêu cầu|Đã sao chép yêu cầu. Hãy dán vào Instagram.|Sao chép tin nhắn bên dưới rồi dán vào Instagram.|Yêu cầu qua Instagram|Đặt lịch với nghệ sĩ này|Đặt lịch cho hình xăm tương tự",
    "Tất cả|Nét mảnh|Mực đen|Nét cọ|Tả thực|Màu sắc|Hình xăm nhỏ|Tối giản|Chữ|Hình xăm mini|Thiết kế riêng|Xem thêm tác phẩm|Chưa có tác phẩm theo phong cách này.|Lọc tác phẩm theo phong cách"
  ],
  th: [
    "ภาษา|ผลงาน|ช่างสัก|ราคา|คำถามที่พบบ่อย|จองคิว|จองผ่านข้อความ|จองคิวสัก|อิเรซูมิ|ดูผลงาน|ผลงานคัดสรร|ช่างสักของเรา",
    "สตูดิโอสักในย่านซิลลิม โซล|ช่างสักทั้งหมด|ช่างสักแนะนำ|ดูสไตล์รอยสัก|ราคาเริ่มต้น|ดูรายละเอียดราคา|สอบถามราคา|ราคาสุดท้ายขึ้นอยู่กับช่างสัก ขนาด ตำแหน่ง และรายละเอียดของลาย|มาที่สตูดิโอ|เปิด Google Maps|จองคิวสักของคุณในโซล|ช่วยจองเป็นภาษาอังกฤษ รับเฉพาะผู้ที่นัดหมาย|รอยสักแนะนำ|เริ่มที่ {price}|จองคิวสักสำหรับนักท่องเที่ยวในโซล|ตามนัดหมาย|ติดต่อ",
    "จองคิวทางข้อความ Instagram|ส่งไอเดียรอยสักและวันที่คุณสะดวกมาให้เรา|ช่างสัก|สไตล์|เปิดข้อความ Instagram|คัดลอกข้อความสอบถาม|คัดลอกแล้ว ให้วางข้อความใน Instagram|คัดลอกข้อความข้างล่างแล้วนำไปวางใน Instagram|ข้อความสอบถามทาง Instagram|จองกับช่างสักคนนี้|จองรอยสักแบบคล้ายกัน",
    "ทั้งหมด|เส้นบาง|หมึกดำ|ลายเส้นพู่กัน|สมจริง|สี|รอยสักขนาดเล็ก|มินิมอล|ตัวอักษร|รอยสักจิ๋ว|ออกแบบเฉพาะ|ดูผลงานเพิ่มเติม|ยังไม่มีผลงานสไตล์นี้|กรองผลงานตามสไตล์"
  ],
};

const detailKeys = [
  "Iris flower brushwork", "Blue butterfly", "Leopard realism", "Plum blossom brushwork", "Geometric sleeve detail",
  "Location", "Hours", "Address after confirmation", "Same-day by availability", "Booking questions",
  "English booking support", "Irezumi Artists", "Irezumi Work"
] as const;

const details: Readonly<Record<ExpandedLocale, string>> = {
  hi: "आइरिस फूल के ब्रश स्ट्रोक|नीली तितली|यथार्थवादी तेंदुआ|प्लम के फूलों के ब्रश स्ट्रोक|ज्यामितीय स्लीव की झलक|स्थान|समय|बुकिंग पक्की होने पर पता मिलेगा|उपलब्ध होने पर उसी दिन|बुकिंग के सवाल|अंग्रेज़ी में बुकिंग सहायता|इरेज़ुमी कलाकार|इरेज़ुमी के नमूने",
  bn: "তুলির আঁচড়ে আইরিস ফুল|নীল প্রজাপতি|বাস্তবধর্মী চিতা|তুলির আঁচড়ে প্লাম ফুল|জ্যামিতিক স্লিভের খুঁটিনাটি|অবস্থান|সময়|নিশ্চিত হলে ঠিকানা জানানো হবে|সময় থাকলে একই দিনে|বুকিংয়ের প্রশ্ন|ইংরেজিতে বুকিং সহায়তা|ইরেজুমি শিল্পী|ইরেজুমি কাজ",
  ta: "ஐரிஸ் மலர் தூரிகை ஓவியம்|நீல வண்ணத்துப்பூச்சி|தத்ரூபமான சிறுத்தை|பிளம் மலர் தூரிகை ஓவியம்|வடிவியல் முழுக்கை டாட்டூ விவரம்|இடம்|நேரம்|உறுதி செய்தபின் முகவரி|நேரம் இருந்தால் அன்றே|முன்பதிவு கேள்விகள்|ஆங்கிலத்தில் முன்பதிவு உதவி|இரெசுமி கலைஞர்கள்|இரெசுமி படைப்புகள்",
  te: "ఐరిస్ పువ్వు కుంచె గీతలు|నీలి సీతాకోకచిలుక|వాస్తవిక చిరుతపులి|ప్లమ్ పూల కుంచె గీతలు|జ్యామితీయ స్లీవ్ వివరాలు|స్థానం|సమయం|బుకింగ్ నిర్ధారణ తర్వాత చిరునామా|ఖాళీ ఉంటే అదే రోజు|బుకింగ్ ప్రశ్నలు|ఆంగ్లంలో బుకింగ్ సహాయం|ఇరెజుమి కళాకారులు|ఇరెజుమి కృతులు",
  mr: "आयरिस फुलाचे कुंचलेखन|निळे फुलपाखरू|वास्तवदर्शी बिबट्या|प्लम फुलांचे कुंचलेखन|भूमितीय स्लीव्हचा तपशील|ठिकाण|वेळ|बुकिंग निश्चित झाल्यावर पत्ता|जागा असेल तर त्याच दिवशी|बुकिंगचे प्रश्न|इंग्रजीत बुकिंगची मदत|इरेझुमी कलाकार|इरेझुमीचे नमुने",
  gu: "આઇરિસ ફૂલના પીંછીના લસરકા|વાદળી પતંગિયું|વાસ્તવિક ચિત્તો|પ્લમના ફૂલના પીંછીના લસરકા|ભૌમિતિક સ્લીવની ઝલક|સ્થાન|સમય|બુકિંગ પાકું થયા પછી સરનામું|સમય ખાલી હોય તો એ જ દિવસે|બુકિંગ અંગેના પ્રશ્નો|અંગ્રેજીમાં બુકિંગ સહાય|ઇરેઝુમી કલાકારો|ઇરેઝુમીના નમૂના",
  kn: "ಐರಿಸ್ ಹೂವಿನ ಕುಂಚದ ಗೆರೆಗಳು|ನೀಲಿ ಚಿಟ್ಟೆ|ವಾಸ್ತವಿಕ ಚಿರತೆ|ಪ್ಲಮ್ ಹೂವಿನ ಕುಂಚದ ಗೆರೆಗಳು|ಜ್ಯಾಮಿತೀಯ ಸ್ಲೀವ್ ವಿನ್ಯಾಸದ ವಿವರ|ಸ್ಥಳ|ಸಮಯ|ದೃಢೀಕರಣದ ಬಳಿಕ ವಿಳಾಸ|ಸಮಯ ದೊರೆತರೆ ಅದೇ ದಿನ|ಬುಕಿಂಗ್ ಪ್ರಶ್ನೆಗಳು|ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬುಕಿಂಗ್ ಸಹಾಯ|ಇರೆಝುಮಿ ಕಲಾವಿದರು|ಇರೆಝುಮಿ ಕೃತಿಗಳು",
  ml: "ഐറിസ് പൂവിന്റെ ബ്രഷ് വരകൾ|നീല ചിത്രശലഭം|യാഥാർഥ്യശൈലിയിലെ പുള്ളിപ്പുലി|പ്ലം പൂവിന്റെ ബ്രഷ് വരകൾ|ജ്യാമിതീയ സ്ലീവ് ടാറ്റൂവിന്റെ വിശദാംശം|സ്ഥലം|സമയം|ബുക്കിങ് ഉറപ്പിച്ച ശേഷം വിലാസം|സമയം ലഭ്യമെങ്കിൽ അതേ ദിവസം|ബുക്കിങ് ചോദ്യങ്ങൾ|ഇംഗ്ലീഷിൽ ബുക്കിങ് സഹായം|ഇറെസുമി കലാകാരന്മാർ|ഇറെസുമി സൃഷ്ടികൾ",
  pa: "ਆਇਰਿਸ ਫੁੱਲ ਦੀਆਂ ਬਰੱਸ਼ ਲਕੀਰਾਂ|ਨੀਲੀ ਤਿਤਲੀ|ਯਥਾਰਥਵਾਦੀ ਤੇਂਦੂਆ|ਪਲਮ ਦੇ ਫੁੱਲਾਂ ਦੀਆਂ ਬਰੱਸ਼ ਲਕੀਰਾਂ|ਜਿਓਮੈਟ੍ਰਿਕ ਸਲੀਵ ਦਾ ਵੇਰਵਾ|ਟਿਕਾਣਾ|ਸਮਾਂ|ਬੁਕਿੰਗ ਪੱਕੀ ਹੋਣ ਮਗਰੋਂ ਪਤਾ|ਸਮਾਂ ਹੋਵੇ ਤਾਂ ਉਸੇ ਦਿਨ|ਬੁਕਿੰਗ ਦੇ ਸਵਾਲ|ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਬੁਕਿੰਗ ਸਹਾਇਤਾ|ਇਰੇਜ਼ੁਮੀ ਕਲਾਕਾਰ|ਇਰੇਜ਼ੁਮੀ ਦੇ ਨਮੂਨੇ",
  ur: "آئرس کے پھول کے برش اسٹروک|نیلی تتلی|حقیقت پسندانہ تیندوا|آلوچے کے پھول کے برش اسٹروک|ہندسی سلیو کی تفصیل|مقام|اوقات|بکنگ کی تصدیق کے بعد پتا|وقت ہو تو اسی دن|بکنگ کے سوالات|انگریزی میں بکنگ کی مدد|ایریزومی فنکار|ایریزومی کے نمونے",
  id: "Sapuan kuas bunga iris|Kupu-kupu biru|Macan tutul realistis|Sapuan kuas bunga plum|Detail tato lengan geometris|Lokasi|Jam buka|Alamat diberikan setelah konfirmasi|Hari yang sama jika tersedia|Pertanyaan pemesanan|Bantuan pemesanan dalam bahasa Inggris|Seniman Irezumi|Karya Irezumi",
  ar: "زهرة السوسن بضربات الفرشاة|فراشة زرقاء|نمر مرقط بأسلوب واقعي|أزهار البرقوق بضربات الفرشاة|تفاصيل وشم هندسي يغطي الذراع|الموقع|ساعات العمل|العنوان بعد تأكيد الحجز|في اليوم نفسه عند التوفر|أسئلة الحجز|مساعدة في الحجز باللغة الإنجليزية|فنانو الإيريزومي|أعمال الإيريزومي",
  es: "Flor de iris a pinceladas|Mariposa azul|Leopardo realista|Flores de ciruelo a pinceladas|Detalle de manga geométrica|Ubicación|Horario|Dirección tras la confirmación|El mismo día según disponibilidad|Preguntas sobre reservas|Atención en inglés para reservas|Artistas de irezumi|Trabajos de irezumi",
  fr: "Iris en coups de pinceau|Papillon bleu|Léopard réaliste|Fleurs de prunier au pinceau|Détail de manchette géométrique|Adresse|Horaires|Adresse communiquée après confirmation|Le jour même selon les disponibilités|Questions sur les réservations|Aide à la réservation en anglais|Tatoueurs irezumi|Réalisations irezumi",
  de: "Iris in Pinselstrichen|Blauer Schmetterling|Realistischer Leopard|Pflaumenblüten in Pinselstrichen|Detail eines geometrischen Sleeve-Tattoos|Standort|Öffnungszeiten|Adresse nach Bestätigung|Am selben Tag nach Verfügbarkeit|Fragen zur Buchung|Buchungshilfe auf Englisch|Irezumi-Tätowierer|Irezumi-Werke",
  pt: "Flor de íris em pinceladas|Borboleta azul|Leopardo realista|Flores de ameixeira em pinceladas|Detalhe de tatuagem geométrica no braço|Localização|Horário|Endereço após a confirmação|No mesmo dia, se houver disponibilidade|Perguntas sobre agendamento|Suporte para agendamento em inglês|Tatuadores de irezumi|Trabalhos de irezumi",
  ru: "Ирис мазками кисти|Синяя бабочка|Реалистичный леопард|Цветы сливы мазками кисти|Деталь геометрического рукава|Адрес|Часы работы|Адрес после подтверждения записи|В тот же день при наличии мест|Вопросы о записи|Помощь с записью на английском|Мастера ирэдзуми|Работы в стиле ирэдзуми",
  vi: "Hoa diên vĩ nét cọ|Bướm xanh|Báo đốm tả thực|Hoa mận nét cọ|Chi tiết hình xăm tay hình học|Vị trí|Giờ mở cửa|Địa chỉ sẽ được gửi sau khi xác nhận|Trong ngày nếu còn lịch|Câu hỏi về đặt lịch|Hỗ trợ đặt lịch bằng tiếng Anh|Nghệ sĩ Irezumi|Tác phẩm Irezumi",
  th: "ดอกไอริสลายเส้นพู่กัน|ผีเสื้อสีน้ำเงิน|เสือดาวสไตล์สมจริง|ดอกบ๊วยลายเส้นพู่กัน|รายละเอียดรอยสักเต็มแขนลายเรขาคณิต|ที่ตั้ง|เวลาเปิด|แจ้งที่อยู่หลังยืนยันการจอง|รับคิววันเดียวกันเมื่อมีคิวว่าง|คำถามเรื่องจองคิว|ช่วยจองเป็นภาษาอังกฤษ|ช่างสักอิเรซูมิ|ผลงานอิเรซูมิ",
};

const landingKeys = ["Tattoo in Seoul", "Fine-line Tattoo in Seoul"] as const;
const landingTitles: Readonly<Record<ExpandedLocale, string>> = {
  hi: "सियोल में टैटू|सियोल में बारीक रेखाओं वाला टैटू",
  bn: "সিউলে ট্যাটু|সিউলে সূক্ষ্ম রেখার ট্যাটু",
  ta: "சியோலில் டாட்டூ|சியோலில் மெல்லிய கோடு டாட்டூ",
  te: "సియోల్‌లో టాటూ|సియోల్‌లో సన్నని గీతల టాటూ",
  mr: "सोलमध्ये टॅटू|सोलमध्ये बारीक रेषांचा टॅटू",
  gu: "સિઓલમાં ટેટૂ|સિઓલમાં ઝીણી રેખાનું ટેટૂ",
  kn: "ಸಿಯೋಲ್‌ನಲ್ಲಿ ಟ್ಯಾಟೂ|ಸಿಯೋಲ್‌ನಲ್ಲಿ ತೆಳುವಾದ ಗೆರೆಗಳ ಟ್ಯಾಟೂ",
  ml: "സോളിൽ ടാറ്റൂ|സോളിൽ നേർത്ത വരകളുള്ള ടാറ്റൂ",
  pa: "ਸਿਓਲ ਵਿੱਚ ਟੈਟੂ|ਸਿਓਲ ਵਿੱਚ ਬਾਰੀਕ ਲਕੀਰਾਂ ਵਾਲਾ ਟੈਟੂ",
  ur: "سیول میں ٹیٹو|سیول میں باریک لکیروں والا ٹیٹو",
  id: "Tato di Seoul|Tato garis halus di Seoul",
  ar: "الوشم في سيول|وشم الخطوط الرفيعة في سيول",
  es: "Tatuajes en Seúl|Tatuajes de línea fina en Seúl",
  fr: "Tatouage à Séoul|Tatouages aux lignes fines à Séoul",
  de: "Tattoos in Seoul|Fineline-Tattoos in Seoul",
  pt: "Tatuagem em Seul|Tatuagem de traço fino em Seul",
  ru: "Татуировки в Сеуле|Татуировки тонкими линиями в Сеуле",
  vi: "Xăm hình tại Seoul|Xăm nét mảnh tại Seoul",
  th: "รอยสักในโซล|รอยสักเส้นบางในโซล",
};

export const expandedMessageKeys = [...groups.flat(), ...detailKeys, ...landingKeys];

function localizedEntries(locale: string, keys: readonly string[], translation: string) {
  const translations = translation.split("|");
  if (translations.length !== keys.length || translations.some((value) => !value)) {
    throw new Error(`Invalid translations for ${locale}, starting at "${keys[0]}"`);
  }
  return keys.map((key, position) => [key.toLowerCase(), translations[position]] as const);
}

const byLocale = new Map<string, ReadonlyMap<string, string>>(
  (Object.keys(rows) as ExpandedLocale[]).map((locale) => [
    locale,
    new Map([
      ...groups.flatMap((keys, index) => localizedEntries(locale, keys, rows[locale][index])),
      ...localizedEntries(locale, detailKeys, details[locale]),
      ...localizedEntries(locale, landingKeys, landingTitles[locale])
    ])
  ])
);

export function getExpandedMessage(locale: SiteLocale, key: string) {
  return byLocale.get(locale)?.get(key);
}
