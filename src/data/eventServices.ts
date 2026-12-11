// Copy for the Event Services page (#event-services), from the Dec 2026 services pitch
// and the Guru Utsav project document. Aadi Sparsh reach uses the site's own figures.
import type { Language } from '../types';
import { SITE_CONFIG } from './siteConfig';

export interface L10n {
  en: string;
  hi: string;
}

export const pick = (lang: Language, t: L10n): string => (lang === 'hi' ? t.hi : t.en);

export interface LabelledPoint {
  label: L10n;
  text: L10n;
}

export interface ServiceCard {
  icon: string;
  title: L10n;
  points: LabelledPoint[];
}

export const EVENT_SERVICES = {
  hero: {
    eyebrow: { en: 'Event Services', hi: 'आयोजन सेवाएं' },
    title: { en: 'Temple & Community Event Management', hi: 'मंदिर एवं समाज आयोजन प्रबंधन' },
    subtitle: {
      en: 'Planning · Design · Registration · Media · Handover',
      hi: 'योजना · डिज़ाइन · पंजीकरण · मीडिया · हस्तांतरण',
    },
    lead: { en: 'We bring families back to their Jinalay', hi: 'हम परिवारों को उनके जिनालय से फिर जोड़ते हैं' },
    intro: {
      en: 'Jain Genius plans and runs Sangh events that reconnect families with their own temple. We handle the full journey (concept, design, registration, the daily event, social media and video) and hand everything over to the Sangh at the end.',
      hi: 'Jain Genius ऐसे संघ आयोजन की योजना बनाता और संचालित करता है, जो परिवारों को उनके अपने मंदिर से फिर जोड़ते हैं। पूरी यात्रा हम संभालते हैं (concept, design, registration, रोज़ का आयोजन, social media और video) और अंत में सब कुछ संघ को सौंप देते हैं।',
    },
    callCta: { en: 'Call Gaurav', hi: 'गौरव को कॉल करें' },
    eventsCta: { en: 'See our events', hi: 'हमारे आयोजन देखें' },
  },

  journey: {
    heading: { en: 'The full journey, handled', hi: 'पूरी यात्रा, हमारी ज़िम्मेदारी' },
    items: [
      { icon: 'Lightbulb', title: { en: 'Concept', hi: 'Concept' } },
      { icon: 'PenTool', title: { en: 'Design', hi: 'Design' } },
      { icon: 'QrCode', title: { en: 'Registration', hi: 'पंजीकरण' } },
      { icon: 'HandHeart', title: { en: 'Daily Event', hi: 'रोज़ का आयोजन' } },
      { icon: 'Instagram', title: { en: 'Social Media', hi: 'Social Media' } },
      { icon: 'Film', title: { en: 'Video', hi: 'Video' } },
    ],
    handoverLabel: { en: 'Handover:', hi: 'हस्तांतरण:' },
    handoverText: {
      en: 'everything is passed to the Sangh at the end.',
      hi: 'अंत में सब कुछ संघ को सौंप दिया जाता है।',
    },
  },

  ourEvents: {
    eyebrow: { en: 'Our events', hi: 'हमारे आयोजन' },
    heading: { en: 'Events we have created', hi: 'हमारे द्वारा रचे गए आयोजन' },
  },

  guruUtsav: {
    name: { en: 'Guru Utsav', hi: 'गुरु उत्सव' },
    badge: { en: 'Happening now', hi: 'अभी जारी' },
    facts: [
      {
        label: { en: 'Occasion', hi: 'अवसर' },
        text: {
          en: '200th birth anniversary year of Gurudev Shri Rajendra Suriji',
          hi: 'गुरुदेव श्री राजेन्द्र सूरीजी के 200 वर्ष जन्म शताब्दी वर्ष के उपलक्ष में',
        },
      },
      {
        label: { en: 'Where', hi: 'स्थान' },
        text: { en: 'Shri Shantinath Jinalaya, Nehru Nagar, Bengaluru', hi: 'श्री शांतिनाथ जिनालय, नेहरू नगर, बेंगलुरु' },
      },
      {
        label: { en: 'When', hi: 'अवधि' },
        text: { en: '11 December 2026 – 15 January 2027', hi: '11 दिसंबर 2026 – 15 जनवरी 2027' },
      },
      {
        label: { en: 'Format', hi: 'स्वरूप' },
        text: {
          en: '36 days, one family a day: a welcome, Gurudev’s story, Ashtaprakari puja and aarti',
          hi: '36 दिन, हर दिन एक परिवार: स्वागत, गुरुदेव की कहानी, अष्टप्रकारी पूजा और आरती',
        },
      },
      {
        label: { en: 'Reach', hi: 'पहुंच' },
        text: {
          en: '100 Jain homes visited before launch across Kumara Park, Nehru Nagar and Madhavnagar',
          hi: 'Launch से पहले Kumara Park, Nehru Nagar और Madhavnagar के 100 जैन घरों में घर-घर अभियान',
        },
      },
    ] as LabelledPoint[],
    deliveredHeading: { en: 'What Jain Genius delivered', hi: 'Jain Genius ने क्या किया' },
    delivered: [
      { en: 'Guru Utsav logo and an official temple logo', hi: 'Guru Utsav logo और मंदिर का official logo' },
      { en: 'Posters, banners and a daily family name board', hi: 'Posters, banners और रोज़ का family name board' },
      { en: 'Story sunboard and animation of Gurudev’s life', hi: 'गुरुदेव की कहानी का sunboard और animation' },
      { en: 'Door-to-door registration drive', hi: 'घर-घर पंजीकरण अभियान' },
      { en: 'A new Instagram page for the temple, in collab with Jain Genius', hi: 'मंदिर का नया Instagram page, Jain Genius के साथ collab में' },
      { en: 'Daily digital stamps and testimonial videos', hi: 'रोज़ digital stamp और testimonial video' },
      { en: 'Decoration on the Bharatpur & Mohankheda theme', hi: 'Bharatpur और Mohankheda की theme पर सजावट' },
      { en: 'A final film of all 36 days', hi: '36 दिनों की एक final film' },
    ] as L10n[],
    videoCaption: {
      en: 'A family shares their Guru Utsav experience',
      hi: 'एक परिवार अपना गुरु उत्सव अनुभव साझा करता है',
    },
    logoAlt: {
      en: 'Guru Utsav logo: a golden temple arch with Prabhu in meditation above Gurudev Shri Rajendra Suriji, and the words 200 Years',
      hi: 'गुरु उत्सव logo: सुनहरी मंदिर मेहराब, ऊपर ध्यान मुद्रा में प्रभु, नीचे गुरुदेव श्री राजेन्द्र सूरीजी और 200 Years',
    },
  },

  aadiSparsh: {
    name: { en: 'Aadi Sparsh', hi: 'आदि स्पर्श' },
    facts: [
      {
        label: { en: 'Where', hi: 'स्थान' },
        text: { en: 'Shri Adinath Jain Shwetambar Sangh, Chickpet, Bengaluru', hi: 'श्री आदिनाथ जैन श्वेतांबर संघ, चिकपेट, बेंगलुरु' },
      },
      {
        label: { en: 'What', hi: 'क्या' },
        text: {
          en: 'Families celebrate their special day with puja at their own Jinalay',
          hi: 'परिवार अपना खास दिन अपने ही जिनालय में पूजा के साथ मनाते हैं',
        },
      },
      {
        label: { en: 'Reach', hi: 'पहुंच' },
        text: {
          en: `13 areas, 50+ apartments, ${SITE_CONFIG.stats.homesVisited} homes, ${SITE_CONFIG.stats.registrations} registrations`,
          hi: `13 क्षेत्र, 50+ apartments, ${SITE_CONFIG.stats.homesVisited} घर, ${SITE_CONFIG.stats.registrations} पंजीकरण`,
        },
      },
    ] as LabelledPoint[],
    readMore: { en: 'Read the full story', hi: 'पूरी कहानी पढ़ें' },
  },

  formats: {
    eyebrow: { en: 'Event formats', hi: 'आयोजन के स्वरूप' },
    heading: { en: 'A format for every occasion', hi: 'हर अवसर के लिए एक स्वरूप' },
    items: [
      {
        icon: 'Users',
        title: { en: 'Large Campaign', hi: 'बड़ा अभियान' },
        points: [
          { label: { en: 'Example', hi: 'उदाहरण' }, text: { en: 'Aadi Sparsh', hi: 'आदि स्पर्श' } },
          { label: { en: 'Scale', hi: 'पैमाना' }, text: { en: 'Many families every day, group puja', hi: 'रोज़ कई परिवार, सामूहिक पूजा' } },
          { label: { en: 'Reach', hi: 'पहुंच' }, text: { en: 'Wide door-to-door registration drive', hi: 'बड़ा घर-घर पंजीकरण अभियान' } },
        ],
      },
      {
        icon: 'Gem',
        title: { en: 'Mini Utsav', hi: 'मिनी उत्सव' },
        points: [
          { label: { en: 'Example', hi: 'उदाहरण' }, text: { en: 'Guru Utsav', hi: 'गुरु उत्सव' } },
          { label: { en: 'Scale', hi: 'पैमाना' }, text: { en: 'One family a day for a fixed period', hi: 'तय अवधि तक हर दिन एक परिवार' } },
          {
            label: { en: 'Feel', hi: 'अनुभव' },
            text: { en: 'Personal welcome, story and puja for each family', hi: 'हर परिवार के लिए व्यक्तिगत स्वागत, कहानी और पूजा' },
          },
        ],
      },
    ] as ServiceCard[],
    note: {
      en: 'Pratishtha, a birth anniversary, a temple milestone or a special campaign: we shape the event around your Sangh’s occasion.',
      hi: 'प्रतिष्ठा, जन्म जयंती, मंदिर का कोई पड़ाव या कोई विशेष अभियान: हम आयोजन को आपके संघ के अवसर के अनुसार ढालते हैं।',
    },
  },

  steps: {
    eyebrow: { en: 'How we work', hi: 'हम कैसे काम करते हैं' },
    heading: { en: 'From concept to handover in 8 steps', hi: 'Concept से हस्तांतरण तक, 8 कदमों में' },
    items: [
      { title: { en: 'Concept', hi: 'Concept' }, text: { en: 'First meeting and project document', hi: 'पहली meeting और project document' } },
      {
        title: { en: 'Core group', hi: 'Core group' },
        text: { en: 'Our event managers with the Sangh’s volunteer families', hi: 'हमारे event managers और संघ के सेवाभावी परिवार' },
      },
      { title: { en: 'Branding', hi: 'Branding' }, text: { en: 'Event logo, temple logo, posters and banners', hi: 'Event logo, मंदिर logo, posters और banners' } },
      {
        title: { en: 'Registration', hi: 'पंजीकरण' },
        text: { en: 'QR code, online form and door-to-door campaign', hi: 'QR code, online form और घर-घर अभियान' },
      },
      { title: { en: 'Before launch', hi: 'Launch से पहले' }, text: { en: 'Video shoots, decoration and a dry run', hi: 'Video shoots, सजावट और dry run' } },
      {
        title: { en: 'Event day', hi: 'आयोजन का दिन' },
        text: { en: 'Welcome, story, puja and testimonial video', hi: 'स्वागत, कहानी, पूजा और testimonial video' },
      },
      {
        title: { en: 'Daily content', hi: 'रोज़ का content' },
        text: { en: 'Digital stamp and Instagram collab posts', hi: 'Digital stamp और Instagram collab posts' },
      },
      {
        title: { en: 'Handover', hi: 'हस्तांतरण' },
        text: { en: 'Instagram page, temple logo and final film', hi: 'Instagram page, मंदिर logo और final film' },
      },
    ] as { title: L10n; text: L10n }[],
  },

  services: {
    eyebrow: { en: 'Our services', hi: 'हमारी सेवाएं' },
    heading: { en: '14 services, one team', hi: '14 सेवाएं, एक टीम' },
    items: [
      {
        icon: 'Lightbulb',
        title: { en: 'Concept & Planning', hi: 'Concept और योजना' },
        points: [
          { label: { en: 'First Meeting', hi: 'पहली Meeting' }, text: { en: 'Understand your occasion, Jinalay and goals', hi: 'आपके अवसर, जिनालय और लक्ष्यों को समझना' } },
          { label: { en: 'Project Document', hi: 'Project Document' }, text: { en: 'Complete plan, work packages and timeline', hi: 'पूरी योजना, work packages और timeline' } },
          { label: { en: 'Core Group', hi: 'Core Group' }, text: { en: 'Our event managers with your volunteer families', hi: 'हमारे event managers और आपके सेवाभावी परिवार' } },
        ],
      },
      {
        icon: 'PenTool',
        title: { en: 'Logo Design', hi: 'Logo Design' },
        points: [
          { label: { en: 'Event Logo', hi: 'Event Logo' }, text: { en: 'A distinct identity for every event', hi: 'हर आयोजन की अलग पहचान' } },
          { label: { en: 'Temple Logo', hi: 'मंदिर Logo' }, text: { en: 'An official logo the temple keeps using forever', hi: 'मंदिर का official logo, हमेशा के लिए' } },
          { label: { en: 'On Everything', hi: 'हर जगह' }, text: { en: 'Posters, banners, stamps and social media', hi: 'Posters, banners, stamps और social media' } },
        ],
      },
      {
        icon: 'Image',
        title: { en: 'Poster Design', hi: 'Poster Design' },
        points: [
          { label: { en: 'Posters & Banners', hi: 'Posters और Banners' }, text: { en: 'Family name, deity and Gurudev photos, timing, QR code', hi: 'परिवार का नाम, प्रभु और गुरुदेव की photos, समय, QR code' } },
          { label: { en: 'Name Board', hi: 'Name Board' }, text: { en: 'A daily board welcoming the day’s family', hi: 'उस दिन के परिवार के स्वागत का रोज़ का board' } },
          { label: { en: 'Print Ready', hi: 'Print Ready' }, text: { en: 'High-resolution files for every size', hi: 'हर size के लिए high-resolution files' } },
        ],
      },
      {
        icon: 'Printer',
        title: { en: 'Printing', hi: 'Printing' },
        points: [
          { label: { en: 'Full Suite', hi: 'पूरा Set' }, text: { en: 'Posters, banners, sunboards and name boards', hi: 'Posters, banners, sunboards और name boards' } },
          { label: { en: 'On Time', hi: 'समय पर' }, text: { en: 'Delivered to the temple before launch', hi: 'Launch से पहले मंदिर में delivery' } },
          { label: { en: 'One Contact', hi: 'एक संपर्क' }, text: { en: 'We coordinate the vendor for you', hi: 'Vendor से तालमेल हम करते हैं' } },
        ],
      },
      {
        icon: 'BookOpen',
        title: { en: 'Story Sunboard', hi: 'Story Sunboard' },
        points: [
          { label: { en: 'Your Content', hi: 'आपका Content' }, text: { en: 'The Sangh shares the story; we design it', hi: 'कहानी संघ देता है, design हम करते हैं' } },
          { label: { en: 'Sunboard', hi: 'Sunboard' }, text: { en: 'Story panels in sequence inside the temple', hi: 'मंदिर में क्रम से कहानी के panels' } },
          { label: { en: 'Animation', hi: 'Animation' }, text: { en: 'The same story as a video for display', hi: 'वही कहानी, display के लिए video में' } },
        ],
      },
      {
        icon: 'QrCode',
        title: { en: 'Registration Drive', hi: 'पंजीकरण अभियान' },
        points: [
          { label: { en: 'QR & Online Form', hi: 'QR और Online Form' }, text: { en: 'Families book their own date in a minute', hi: 'परिवार एक मिनट में अपनी तारीख book करते हैं' } },
          { label: { en: 'Door to Door', hi: 'घर-घर' }, text: { en: 'Youth teams visit Jain homes and register on the spot', hi: 'युवा teams जैन घरों में जाकर वहीं पंजीकरण करती हैं' } },
          { label: { en: 'Reminder Calls', hi: 'Reminder Calls' }, text: { en: 'Every family is called a day before', hi: 'हर परिवार को एक दिन पहले call' } },
        ],
      },
      {
        icon: 'Instagram',
        title: { en: 'Instagram Page', hi: 'Instagram Page' },
        points: [
          { label: { en: 'New Page', hi: 'नया Page' }, text: { en: 'A dedicated Instagram page for your temple', hi: 'आपके मंदिर का अपना Instagram page' } },
          { label: { en: 'Collab Posts', hi: 'Collab Posts' }, text: { en: 'Every post in collab with Jain Genius for wider reach', hi: 'ज़्यादा पहुंच के लिए हर post Jain Genius के साथ collab में' } },
          { label: { en: 'Handover', hi: 'हस्तांतरण' }, text: { en: 'The page is handed to your volunteers after the event', hi: 'आयोजन के बाद page आपके स्वयंसेवकों को सौंपा जाता है' } },
        ],
      },
      {
        icon: 'Stamp',
        title: { en: 'Digital Stamps', hi: 'Digital Stamps' },
        points: [
          { label: { en: 'Every Day', hi: 'हर दिन' }, text: { en: 'A digital stamp for each family after their photo', hi: 'Photo के बाद हर परिवार का digital stamp' } },
          { label: { en: 'Template', hi: 'Template' }, text: { en: 'One branded design, filled daily', hi: 'एक branded design, रोज़ भरा जाता है' } },
          { label: { en: 'Shared', hi: 'Share' }, text: { en: 'Sent to the family and posted on Instagram stories', hi: 'परिवार को भेजा जाता है और Instagram story पर' } },
        ],
      },
      {
        icon: 'Mic',
        title: { en: 'Testimonials', hi: 'Testimonials' },
        points: [
          { label: { en: 'Every Day', hi: 'हर दिन' }, text: { en: 'A testimonial video from each family', hi: 'हर परिवार का testimonial video' } },
          { label: { en: 'Setup', hi: 'व्यवस्था' }, text: { en: 'Stand and mic arranged at the temple', hi: 'मंदिर में stand और mic की व्यवस्था' } },
          { label: { en: 'Published', hi: 'Publish' }, text: { en: 'Edited and posted on the Instagram page', hi: 'Edit करके Instagram page पर post' } },
        ],
      },
      {
        icon: 'Film',
        title: { en: 'Video Shoot & Editing', hi: 'Video Shoot और Editing' },
        points: [
          { label: { en: 'Before Launch', hi: 'Launch से पहले' }, text: { en: 'Videos on the temple’s highlights and the family welcome', hi: 'मंदिर की विशेषताओं और परिवार के निमंत्रण के videos' } },
          { label: { en: 'Daily Content', hi: 'रोज़ का Content' }, text: { en: 'Photos and short videos shared the same day', hi: 'उसी दिन photos और छोटे videos' } },
          { label: { en: 'Final Film', hi: 'Final Film' }, text: { en: 'One film that captures the whole event', hi: 'पूरे आयोजन की एक film' } },
        ],
      },
      {
        icon: 'Sparkles',
        title: { en: 'Decoration', hi: 'सजावट' },
        points: [
          { label: { en: 'Theme Based', hi: 'Theme पर' }, text: { en: 'Decoration built around your event’s story', hi: 'आयोजन की कहानी पर आधारित सजावट' } },
          { label: { en: 'Whole Period', hi: 'पूरी अवधि' }, text: { en: 'Kept fresh from the first day to the last', hi: 'पहले दिन से आखिरी दिन तक ताज़ा' } },
        ],
      },
      {
        icon: 'Flower2',
        title: { en: 'Special Flowers', hi: 'विशेष फूल' },
        points: [
          { label: { en: 'Vendor & Quote', hi: 'Vendor और Quote' }, text: { en: 'We source the vendor and share a quotation', hi: 'Vendor ढूंढकर quotation देते हैं' } },
          { label: { en: 'Daily Delivery', hi: 'रोज़ Delivery' }, text: { en: 'Fresh flowers at the temple at 6:30 am every day', hi: 'रोज़ सुबह 6:30 बजे मंदिर में ताज़े फूल' } },
        ],
      },
      {
        icon: 'Music',
        title: { en: 'Music & Sound', hi: 'संगीत और Sound' },
        points: [
          { label: { en: 'Recorded Music', hi: 'Recorded संगीत' }, text: { en: 'A bhakti playlist for puja and aarti', hi: 'पूजा और आरती के लिए भक्ति playlist' } },
          { label: { en: 'Live Music', hi: 'Live संगीत' }, text: { en: 'Live bhakti music on chosen days', hi: 'चुने हुए दिनों पर live भक्ति संगीत' } },
          { label: { en: 'Sound System', hi: 'Sound System' }, text: { en: 'Speakers and mics for the whole event', hi: 'पूरे आयोजन के लिए speakers और mics' } },
        ],
      },
      {
        icon: 'Gift',
        title: { en: 'Return Gifts & Story Book', hi: 'Return Gift और Story Book' },
        points: [
          { label: { en: 'Return Gift', hi: 'Return Gift' }, text: { en: 'A meaningful keepsake for every family', hi: 'हर परिवार के लिए एक यादगार भेंट' } },
          { label: { en: 'Story Book', hi: 'Story Book' }, text: { en: 'The temple’s story to take home', hi: 'मंदिर की कहानी, घर ले जाने के लिए' } },
          { label: { en: 'Instant Photo', hi: 'Instant Photo' }, text: { en: 'A family photo printed on the spot', hi: 'वहीं छपी परिवार की photo' } },
        ],
      },
    ] as ServiceCard[],
  },

  groundTeam: {
    eyebrow: { en: 'On the event day', hi: 'आयोजन के दिन' },
    heading: { en: 'Our ground team at your temple', hi: 'आपके मंदिर में हमारी ground team' },
    items: [
      {
        icon: 'Handshake',
        title: { en: 'Welcome Team', hi: 'स्वागत Team' },
        text: {
          en: 'Identify the family and welcome them with tilak, ittar, shawl, flowers and kalash',
          hi: 'परिवार की पहचान, और तिलक, इत्र, shawl, फूल और कलश से स्वागत',
        },
      },
      {
        icon: 'BookOpen',
        title: { en: 'Story Team', hi: 'Story Team' },
        text: { en: 'Tell the story with the sunboard and animation', hi: 'Sunboard और animation के साथ कहानी बताना' },
      },
      {
        icon: 'HandHeart',
        title: { en: 'Gambhara Team', hi: 'गंभारा Team' },
        text: { en: 'Guide the puja and aarti; take care of flowers and cleanliness', hi: 'पूजा और आरती करवाना; फूल और स्वच्छता' },
      },
      {
        icon: 'Mic',
        title: { en: 'Testimonial Team', hi: 'Testimonial Team' },
        text: { en: 'Testimonial video, family photo and return gift', hi: 'Testimonial video, family photo और return gift' },
      },
    ] as { icon: string; title: L10n; text: L10n }[],
  },

  sanghKeeps: {
    eyebrow: { en: 'After the event', hi: 'आयोजन के बाद' },
    heading: { en: 'What your Sangh keeps', hi: 'आपके संघ के पास क्या रहता है' },
    intro: {
      en: 'When the event ends, everything we built stays with the Sangh.',
      hi: 'आयोजन खत्म होने पर, हमारा बनाया सब कुछ संघ के पास रहता है।',
    },
    items: [
      { icon: 'PenTool', title: { en: 'Temple Logo', hi: 'मंदिर Logo' }, text: { en: 'An official identity, yours forever', hi: 'एक official पहचान, हमेशा आपकी' } },
      { icon: 'Instagram', title: { en: 'Instagram Page', hi: 'Instagram Page' }, text: { en: 'With every post and follower', hi: 'हर post और follower के साथ' } },
      { icon: 'Mic', title: { en: 'Testimonials & Photos', hi: 'Testimonials और Photos' }, text: { en: 'Every family’s story, saved', hi: 'हर परिवार की कहानी, सुरक्षित' } },
      { icon: 'Film', title: { en: 'Final Film', hi: 'Final Film' }, text: { en: 'The whole event in one video', hi: 'पूरा आयोजन एक video में' } },
      { icon: 'Users', title: { en: 'Family List', hi: 'परिवारों की सूची' }, text: { en: 'Registered families for future events', hi: 'आगे के आयोजनों के लिए पंजीकृत परिवार' } },
    ] as { icon: string; title: L10n; text: L10n }[],
  },

  directory: {
    eyebrow: { en: 'Service directory', hi: 'सेवा सूची' },
    heading: { en: 'Everything in one place', hi: 'सब कुछ एक जगह' },
    columns: [
      { en: 'Pillar', hi: 'स्तंभ' },
      { en: 'Included', hi: 'क्या शामिल है' },
      { en: 'Sangh advantage', hi: 'संघ का लाभ' },
    ] as L10n[],
    rows: [
      {
        pillar: { en: 'Planning', hi: 'योजना' },
        included: { en: 'Concept, project document, core group', hi: 'Concept, project document, core group' },
        advantage: { en: 'One team runs it all', hi: 'एक ही टीम सब संभालती है' },
      },
      {
        pillar: { en: 'Branding', hi: 'Branding' },
        included: { en: 'Event logo, temple logo, posters, printing', hi: 'Event logo, मंदिर logo, posters, printing' },
        advantage: { en: 'An identity that stays', hi: 'एक स्थायी पहचान' },
      },
      {
        pillar: { en: 'Registration', hi: 'पंजीकरण' },
        included: { en: 'QR form, door-to-door campaign, reminder calls', hi: 'QR form, घर-घर अभियान, reminder calls' },
        advantage: { en: 'Every date filled', hi: 'हर तारीख भरी हुई' },
      },
      {
        pillar: { en: 'Media', hi: 'मीडिया' },
        included: { en: 'Instagram page, digital stamps, testimonials, video', hi: 'Instagram page, digital stamps, testimonials, video' },
        advantage: { en: 'Wider reach, lasting memories', hi: 'ज़्यादा पहुंच, स्थायी यादें' },
      },
      {
        pillar: { en: 'Experience', hi: 'अनुभव' },
        included: { en: 'Story sunboard, decoration, flowers, music, gifts', hi: 'Story sunboard, सजावट, फूल, संगीत, gifts' },
        advantage: { en: 'A day each family remembers', hi: 'एक दिन जो हर परिवार याद रखे' },
      },
    ] as { pillar: L10n; included: L10n; advantage: L10n }[],
    summary: {
      en: '14 services · 8 steps · one team from concept to handover',
      hi: '14 सेवाएं · 8 कदम · concept से हस्तांतरण तक एक टीम',
    },
  },

  cta: {
    eyebrow: { en: 'The Change Makers', hi: 'The Change Makers' },
    heading: { en: 'Partner with Jain Genius today', hi: 'आज ही Jain Genius के साथ जुड़ें' },
    callLine: { en: 'For more details, call', hi: 'अधिक जानकारी के लिए call करें' },
    person: { en: 'Gaurav Patiyat', hi: 'गौरव पटियात' },
    whatsapp: { en: 'WhatsApp us', hi: 'WhatsApp करें' },
    contact: { en: 'Contact us', hi: 'संपर्क करें' },
  },
};
