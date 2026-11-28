import { MuseumContent, VisitorProgress } from '../types/museum';

export const PRIMARY_EXHIBITION_IDS = [
  'room-01',
  'room-02',
  'room-03',
  'room-04',
  'room-05',
  'room-06',
] as const;

export const DEFAULT_VISITOR_PROGRESS: VisitorProgress = {
  introSeen: false,
  visitedRooms: [],
  discoveredArtworks: [],
  openedLetters: [],
  exploredMemories: [],
  secretUnlocked: false,
  candlesLit: false,
};

export const EXACT_FEATURED_LETTER_PARAGRAPHS: string[] = [
  'Raya is someone who has made me appreciate the little things in life a little more.',
  "It's her smile, her eyes, her laughter, the way she speaks, her little quirks, her charm, her innocence and the way she carries herself. Sometimes, it's not even about doing something together. Just the thought of spending a little time with her, talking about random things, holding her hand or simply sitting beside her makes me happy.",
  "She's someone I find beautiful beyond her appearance. I find myself noticing the smallest details about her, remembering the little things she tells me and wanting to make her days a little warmer.",
  "I want her to feel appreciated, accepted and comfortable being herself. I don't want her to feel that she has to be perfect, explain her past or defend who she is around me. I want her to know that she's human, she's allowed to have imperfections, and she deserves kindness just as she is.",
  "What makes this feeling special to me is that I don't want to control her life or decide what makes her happy. I want to respect her choices, her individuality and her happiness, even when those choices aren't what my heart wishes for.",
  "I don't know what tomorrow holds. I don't know what place I'll have in her life. But I know what she means to me today.",
  "She's someone I genuinely care about. Someone I miss when the weather is beautiful. Someone I'd love to make spontaneous plans with. Someone whose happiness makes me smile.",
  "Perhaps that's what Raya means to me: a person who has made ordinary moments feel special, simply by being part of them.",
  "And if there's one thing I know, it's that my feelings for her are genuine. ❤️",
];

export const DEFAULT_MUSEUM_CONTENT: MuseumContent = {
  museumName: 'THE MUSEUM OF RAYA',
  mainTagline: 'A little universe, curated for you.',
  altIntroLine:
    'Some people make ordinary moments extraordinary. This little museum is dedicated to one of them.',
  openingDedication: 'To Raya, with all my affection.',
  entranceSubline: 'An entire museum. One extraordinary girl.',
  welcomeHeading: 'Hello, Raya.',
  welcomeBody:
    'I made a little world filled with things that remind me of you. Take your time exploring. Every little corner has something special.',
  visualTheme: 'ivory-lavender',
  simplified3DMode: false,

  exhibitionTitles: {
    room01Title: 'The Things I Adore About You',
    room01Subtitle: 'Exhibition 01 · Twelve studies in warmth and character',
    room02Title: 'Your Beautiful Smile',
    room02Subtitle: 'Exhibition 02 · A portrait gallery dedicated to light',
    room03Title: 'Memories I Never Want to Forget',
    room03Subtitle: 'Exhibition 03 · Shared chapters kept close',
    room04Title: 'Things I Want to Do With You',
    room04Subtitle: 'Exhibition 04 · Hopes, invitations, and unhurried days',
    room05Title: "Letters I've Written For You",
    room05Subtitle: 'Exhibition 05 · The literary study',
    room06Title: "Why You're Irreplaceable",
    room06Subtitle: 'Exhibition 06 · The heart of the museum',
    favouritesTitle: 'Your Little World of Favourites.',
    storyTitle: 'THE STORY OF YOU',
    birthdayTitle: 'THE DAY THE WORLD BECAME A LITTLE MORE BEAUTIFUL.',
  },

  adoreArtworks: [
    {
      id: 'adore-01',
      title: 'Your beautiful smile.',
      medium: 'Warm Sunlight Study · No. I',
      description: 'The quiet radiance that softens an entire room.',
      personalMessage:
        'There is a gentleness in your smile that changes the temperature of an ordinary day. It never feels rehearsed—just effortless warmth.',
      motif: 'sunflower',
      accentColor: '#C6A36A',
    },
    {
      id: 'adore-02',
      title: 'Your eyes.',
      medium: 'Depth & Clarity · No. II',
      description: 'Expressive, attentive, and full of unspoken stories.',
      personalMessage:
        'Your eyes carry both honesty and wonder. Even in silence, they say everything with quiet grace.',
      motif: 'light',
      accentColor: '#8065A5',
    },
    {
      id: 'adore-03',
      title: 'Your laughter.',
      medium: 'Acoustic Light · No. III',
      description: 'A sound that lingers long after a moment passes.',
      personalMessage:
        'Your laughter has a way of turning simple, unscripted minutes into something worth remembering.',
      motif: 'wave',
      accentColor: '#D6A6AE',
    },
    {
      id: 'adore-04',
      title: 'Your kindness.',
      medium: 'Soft Lavender Study · No. IV',
      description: 'Thoughtfulness offered freely, without asking for applause.',
      personalMessage:
        'The care you bring into the lives around you is rare. You make people feel heard simply by being present.',
      motif: 'lavender',
      accentColor: '#B69AD6',
    },
    {
      id: 'adore-05',
      title: 'Your innocence.',
      medium: 'Morning Light · No. V',
      description: 'An unguarded sincerity in a guarded world.',
      personalMessage:
        'There is something deeply refreshing about how genuine you are—uncomplicated, real, and quietly disarming.',
      motif: 'star',
      accentColor: '#C6A36A',
    },
    {
      id: 'adore-06',
      title: 'Your little quirks.',
      medium: 'Miniature Study · No. VI',
      description: 'The small, unmistakable habits that belong only to you.',
      personalMessage:
        'It is often the smallest details—the tiny expressions, the playful reactions, the spontaneous thoughts—that make someone unforgettable.',
      motif: 'sunflower',
      accentColor: '#8065A5',
    },
    {
      id: 'adore-07',
      title: 'Your charm.',
      medium: 'Velvet & Gold · No. VII',
      description: 'Grace that never tries too hard.',
      personalMessage:
        'You do not have to perform to leave an impression. Simply being yourself has a quiet magic of its own.',
      motif: 'lavender',
      accentColor: '#D6A6AE',
    },
    {
      id: 'adore-08',
      title: 'The way you speak.',
      medium: 'Cadence Study · No. VIII',
      description: 'Thoughtful pauses, honesty, and effortless rhythm.',
      personalMessage:
        'Listening to you talk about even the smallest, most random things makes ordinary conversations feel meaningful.',
      motif: 'wave',
      accentColor: '#C6A36A',
    },
    {
      id: 'adore-09',
      title: 'Your personality.',
      medium: 'Prism Composition · No. IX',
      description: 'Strength, softness, humour, and depth in balance.',
      personalMessage:
        'You hold warmth and independence together so naturally. Every facet of who you are fits together in a way that feels distinctly yours.',
      motif: 'star',
      accentColor: '#8065A5',
    },
    {
      id: 'adore-10',
      title: 'The way you carry yourself.',
      medium: 'Architectural Poise · No. X',
      description: 'Quiet confidence and natural elegance.',
      personalMessage:
        'Whether in stillness or in motion, there is an understated dignity in the way you walk through the world.',
      motif: 'light',
      accentColor: '#C6A36A',
    },
    {
      id: 'adore-11',
      title: 'Your beautiful heart.',
      medium: 'Crimson & Gold · No. XI',
      description: 'Generous, resilient, and deserving of tenderness.',
      personalMessage:
        'Above everything else, it is your heart that makes you truly extraordinary—capable of care, warmth, and quiet courage.',
      motif: 'heart',
      accentColor: '#D6A6AE',
    },
    {
      id: 'adore-12',
      title: 'Your individuality.',
      medium: 'Signature Study · No. XII',
      description: 'Unrepeatable, free, and wonderfully your own.',
      personalMessage:
        'You are not meant to fit anyone else’s mould. Your choices, your pace, and your voice are what make you irreplaceable.',
      motif: 'sunflower',
      accentColor: '#B69AD6',
    },
  ],

  featuredSmileQuote:
    'If I could frame one beautiful thing in this world, it would be your smile.',
  featuredSmileDedication:
    'Some smiles simply brighten a room; yours softens the whole day for everyone lucky enough to witness it. This centrepiece is held for every sketch and memory dedicated to that light.',

  portraits: [
    {
      id: 'portrait-01',
      title: 'The Golden Hour Sketch',
      caption: 'A little sketchbook study held for your smile.',
      date: '',
      frameStyle: 'gold',
      featured: true,
    },
    {
      id: 'portrait-02',
      title: 'Candid Laughter',
      caption: 'Two little doodles sharing a sunflower and an unscripted laugh.',
      date: '',
      frameStyle: 'polaroid',
    },
    {
      id: 'portrait-03',
      title: 'Under One Umbrella',
      caption: 'Archival frame — quiet company on a rainy afternoon.',
      date: '',
      frameStyle: 'arch',
    },
    {
      id: 'portrait-04',
      title: 'Elaichi Chai Pause',
      caption: 'A space held for warmth, conversation, and unhurried days.',
      date: '',
      frameStyle: 'gold',
    },
    {
      id: 'portrait-05',
      title: 'A Quiet Evening Bench',
      caption: 'Polaroid study — sitting beside you under soft moonlight.',
      date: '',
      frameStyle: 'polaroid',
    },
  ],

  memories: [
    {
      id: 'memory-01',
      title: 'Those night walks in our Oasis campus',
      date: 'Late nights',
      location: 'Oasis Campus',
      description:
        'Walking side by side down quiet pathways after the campus settled into the night—unhurried footsteps, warm lamp light, and talks that always felt too short to end.',
      doodleVariant: 'night-walk',
    },
    {
      id: 'memory-02',
      title: 'Cab drives to office and back home',
      date: 'Commutes together',
      location: 'On the road',
      description:
        'Even ordinary traffic and daily rides back and forth felt lighter when shared in the same cab—passing city lights outside while every conversation inside made the miles disappear.',
      doodleVariant: 'cab-drive',
    },
    {
      id: 'memory-03',
      title: 'Late night Google Meet calls',
      date: 'Midnight hours',
      location: 'Across our screens',
      description:
        'Hours slipping quietly past midnight over Google Meet—telling stories from the day, laughing when we were both half-asleep, and never quite wanting to be the first to hang up.',
      doodleVariant: 'video-call',
    },
    {
      id: 'memory-04',
      title: 'Small fights with you',
      date: 'Now and then',
      location: 'Always resolved',
      description:
        'Little playful disagreements and brief pouts that never lasted very long—because beneath every small fight was just how much we cared, always softening back into a smile.',
      doodleVariant: 'small-fight',
    },
    {
      id: 'memory-05',
      title: 'Those reels sharing and lovely talks',
      date: 'Every evening',
      location: 'Side by side',
      description:
        'Sending each other funny clips and reels back and forth, laughing over silly moments, and watching them turn naturally into long, warm conversations about everything under the sky.',
      doodleVariant: 'reels',
    },
    {
      id: 'memory-06',
      title: 'WhatsApp texts with you',
      date: 'All through the day',
      location: 'In every message',
      description:
        'Random check-ins, little updates, inside jokes, and late-night replies lighting up the screen—ordinary notifications that always made the whole day feel warmer.',
      doodleVariant: 'whatsapp',
    },
    {
      id: 'memory-07',
      title: 'Holding hands',
      date: 'Quiet moments',
      location: 'Right beside you',
      description:
        'A simple, gentle gesture that said everything without needing a single word—feeling steady, calm, and completely happy just walking or sitting with my hand in yours.',
      doodleVariant: 'holding-hands',
    },
    {
      id: 'memory-08',
      title: 'Sitting at Sattva logo at late night',
      date: 'Late night',
      location: 'Sattva Logo',
      description:
        'Staying out late under the night sky right by the Sattva logo—peaceful silence, soft night breeze, and nowhere else in the world either of us needed to rush off to.',
      doodleVariant: 'sattva-night',
    },
  ],

  oneDayWeWillHeading: 'One day, we will.',
  oneDayWeWillNote:
    'These are gentle hopes and open invitations—never expectations. Whenever life aligns and you feel like it, every one of these awaits at your own pace.',
  dreams: [
    {
      id: 'dream-01',
      category: 'TRAVEL',
      title: 'Watch beautiful sunsets.',
      note: 'Somewhere quiet with an open horizon and nowhere to rush.',
    },
    {
      id: 'dream-02',
      category: 'TRAVEL',
      title: 'Explore new destinations.',
      note: 'Wandering unfamiliar streets just to see what catches your eye.',
    },
    {
      id: 'dream-03',
      category: 'TRAVEL',
      title: 'Take spontaneous road trips.',
      note: 'Good music, open windows, and detours chosen on a whim.',
    },
    {
      id: 'dream-04',
      category: 'TRAVEL',
      title: 'Visit beautiful places.',
      note: 'Quiet viewpoints, botanical gardens, and scenic coastal roads.',
    },
    {
      id: 'dream-05',
      category: 'EVERYDAY MOMENTS',
      title: 'Enjoy evening walks.',
      note: 'Unrushed footsteps as the sky shifts into soft lavender dusk.',
    },
    {
      id: 'dream-06',
      category: 'EVERYDAY MOMENTS',
      title: 'Have long conversations.',
      note: 'Talking about everything and nothing until hours slip by.',
    },
    {
      id: 'dream-07',
      category: 'EVERYDAY MOMENTS',
      title: 'Spend rainy afternoons together.',
      note: 'Warm elaichi chai, rain on the glass, and peaceful company.',
    },
    {
      id: 'dream-08',
      category: 'EVERYDAY MOMENTS',
      title: 'Try new food.',
      note: 'From comforting Italian pasta to finding the best glazed donuts.',
    },
    {
      id: 'dream-09',
      category: 'EVERYDAY MOMENTS',
      title: 'Watch movies.',
      note: 'Sharing a quiet evening over stories worth getting lost in.',
    },
    {
      id: 'dream-10',
      category: 'EVERYDAY MOMENTS',
      title: 'Enjoy little moments.',
      note: 'Letting ordinary weekdays feel warm simply by sharing them.',
    },
    {
      id: 'dream-11',
      category: 'DREAMS',
      title: 'Create beautiful memories.',
      note: 'Collecting moments worth keeping without forcing anything.',
    },
    {
      id: 'dream-12',
      category: 'DREAMS',
      title: 'Celebrate milestones.',
      note: 'Cheering for your wins, growth, and every chapter you step into.',
    },
    {
      id: 'dream-13',
      category: 'DREAMS',
      title: 'Explore new experiences.',
      note: 'Saying yes to curiosity and quiet adventures together.',
    },
    {
      id: 'dream-14',
      category: 'DREAMS',
      title: 'Enjoy life without rushing.',
      note: 'Giving good things the space and patience to unfold naturally.',
    },
  ],

  letters: [
    {
      id: 'letter-01',
      title: 'A letter about your smile.',
      promptLabel: 'Open when you forget how radiant you are',
      waxColor: '#C6A36A',
      salutation: 'Dear Raya,',
      bodyParagraphs: [
        'Your smile is one of those quiet wonders that does not announce itself, yet changes the entire mood of a moment.',
        'I hope you always have a hundred gentle reasons to smile—not for anyone else, just because life feels warm to you.',
      ],
      signature: 'With warmth.',
    },
    {
      id: 'letter-02',
      title: 'A letter for when you miss me.',
      promptLabel: 'Open on a quiet evening',
      waxColor: '#8065A5',
      salutation: 'Dear Raya,',
      bodyParagraphs: [
        'Whenever distance or busy days get in the way, know that you are thought of fondly and effortlessly.',
        'Even on days when we are occupied with our own worlds, there is always a warm corner here cheering quietly for you.',
      ],
      signature: 'Always wishing you well.',
    },
    {
      id: 'letter-03',
      title: 'A letter for when you feel low.',
      promptLabel: 'Open when the day feels heavy',
      waxColor: '#D6A6AE',
      salutation: 'Dear Raya,',
      bodyParagraphs: [
        'You do not have to carry everything gracefully every single day. It is okay to pause, to feel tired, and to let yourself simply be human.',
        'You are allowed imperfections, quiet days, and gentle kindness—especially from yourself. Tomorrow does not demand perfection from you.',
      ],
      signature: 'Take your time.',
    },
    {
      id: 'letter-04',
      title: 'A letter about the little things I notice.',
      promptLabel: 'Open for a small reminder',
      waxColor: '#B69AD6',
      salutation: 'Dear Raya,',
      bodyParagraphs: [
        'It is rarely the grand moments that stay with me—it is the small ones. The way your expression shifts mid-thought, the warmth in your voice, and the little details you share in passing.',
        'Those small things make you wonderfully, unmistakably you.',
      ],
      signature: 'With quiet admiration.',
    },
    {
      id: 'letter-05',
      title: 'A letter about why I appreciate you.',
      promptLabel: 'Open anytime',
      waxColor: '#C6A36A',
      salutation: 'Dear Raya,',
      bodyParagraphs: [
        'Thank you for bringing warmth into ordinary days simply by being yourself. You never have to pretend or try to be someone you are not.',
        'Your individuality, your kindness, and your presence are deeply appreciated—just as they are.',
      ],
      signature: 'With genuine care.',
    },
    {
      id: 'letter-06',
      title: 'A letter just because you are you.',
      promptLabel: 'No occasion needed',
      waxColor: '#8065A5',
      salutation: 'Dear Raya,',
      bodyParagraphs: [
        'No special milestone is required to celebrate someone who makes everyday life feel brighter.',
        'May you always feel free to choose what makes you happy, walk your own path with peace, and stay wonderfully yourself.',
      ],
      signature: 'With all my affection.',
    },
  ],

  featuredLetterTitle: 'WHAT RAYA MEANS TO ME',
  featuredLetterParagraphs: EXACT_FEATURED_LETTER_PARAGRAPHS,
  featuredLetterSignature: 'With affection.',

  irreplaceableHeadline:
    'Among all the beautiful things in this world, there is only one Raya.',
  irreplaceableCentral:
    "I don't need you to be perfect. I appreciate you for being yourself.",
  irreplaceableReveal:
    'Thank you for making ordinary moments feel special, simply by being part of them.',
  irreplaceableClosing: 'Stay wonderfully you.',
  dedications: [
    {
      id: 'ded-01',
      quote: 'For the warmth you bring into ordinary spaces without even trying.',
      attribution: 'Curatorial Note I',
    },
    {
      id: 'ded-02',
      quote: 'For your right to choose your own path, your own joy, and your own pace.',
      attribution: 'Curatorial Note II',
    },
    {
      id: 'ded-03',
      quote: 'For every small quirk, genuine laugh, and unguarded moment.',
      attribution: 'Curatorial Note III',
    },
  ],

  favourites: {
    sectionTitle: 'Your Little World of Favourites.',
    rangeRoverDedication:
      'Built with quiet power and poise—just like the dreams you keep moving toward.',
    rangeRoverCaption: 'May every road take you closer to the dreams you hold.',
    lavenderMessages: [
      'A shade of calm that feels effortlessly like you.',
      'Soft enough to soothe a long day, unforgettable enough to define a whole museum.',
      'Between twilight and morning light, lavender always reminds me of your warmth.',
      'Gentle, timeless, and quietly distinct.',
    ],
    chaiCaption: 'A little elaichi chai and a little moment of peace.',
    chaiNote:
      'Warm cardamom aroma, slow sips, and a quiet pause before the world rushes in again.',
    pastaNote:
      'Comforting plates, warm candlelight, and unhurried conversation over dinner.',
    pastaDishes: [
      {
        name: 'Truffle & Herb Tagliatelle',
        description: 'Silky ribbons folded with roasted garlic, cream, and fresh garden basil.',
      },
      {
        name: 'Sun-Ripened Pomodoro Rigatoni',
        description: 'Slow-simmered San Marzano tomatoes, olive oil, and aged parmesan.',
      },
      {
        name: 'Cacio e Pepe Classico',
        description: 'Cracked black pepper, pecorino, and comforting simplicity.',
      },
    ],
    sunflowerMessages: [
      'Like sunflowers, you bring warmth just by turning toward the light.',
      'Bright, grounded, and impossible not to smile around.',
      'A golden reminder that gentle things can still stand tall.',
      'Even on overcast days, sunflowers keep their warmth.',
      'A small bloom for every ordinary moment you made brighter.',
    ],
    fashionNote:
      'Sculptural silhouettes, crystal light, and timeless evening elegance curated in glass.',
    donutsCaption: 'Donuts win. Bagels can wait.',
    donutsFlavours: [
      {
        name: 'Lavender Honey Glaze',
        colour: '#B69AD6',
        note: 'Floral, delicate, and unmistakably the signature pick.',
      },
      {
        name: 'Madagascar Vanilla Bean',
        colour: '#F3EAD8',
        note: 'Classic sweetness with a quiet touch of warmth.',
      },
      {
        name: 'Dusty Rose Berry',
        colour: '#D6A6AE',
        note: 'Soft strawberry glaze with bright, playful charm.',
      },
      {
        name: 'Champagne Gold Crunch',
        colour: '#C6A36A',
        note: 'Toasted caramel glaze—because celebrations deserve a little sparkle.',
      },
    ],
    privatePreference: {
      title: 'Little things only you know.',
      cigaretteNote: '',
      extraPrivateNote: '',
    },
  },

  storyMilestones: [
    {
      id: 'story-01',
      number: '01',
      location: 'CHALLAKERE',
      role: 'Birthplace.',
      caption: 'Where your story began.',
      date: '',
      description: 'The very first chapter—where the world welcomed you.',
      motif: 'sunrise',
    },
    {
      id: 'story-02',
      number: '02',
      location: 'SHIMOGA',
      role: 'Her childhood.',
      caption: 'Where little memories became part of your story.',
      date: '',
      description: 'Quiet green hills, growing curiosity, and the early roots of who you are.',
      motif: 'hills',
    },
    {
      id: 'story-03',
      number: '03',
      location: 'CONVENT GIRLS SCHOOL, SHIMOGA',
      role: 'Her school.',
      caption: 'Another chapter in the person you were becoming.',
      date: '',
      description: 'Classrooms, friendships, and the quiet confidence taking shape.',
      motif: 'books',
    },
    {
      id: 'story-04',
      number: '04',
      location: "ST JOSEPH'S ENGINEERING COLLEGE, MANGALORE",
      role: 'Her college.',
      caption: 'Where new experiences, learning and ambitions shaped another chapter.',
      date: '',
      description: 'Coastal breezes, late-night learning, and stepping boldly toward your goals.',
      motif: 'arch',
    },
    {
      id: 'story-05',
      number: '05',
      location: 'INFOSYS',
      role: 'Her first company.',
      caption: 'The beginning of your professional journey.',
      date: '',
      description: 'Turning years of dedication into your own independent path forward.',
      motif: 'horizon',
    },
  ],

  birthday: {
    month: 1,
    day: 20,
    title: 'THE DAY THE WORLD BECAME A LITTLE MORE BEAUTIFUL.',
    letterTitle: 'For January 20',
    letterBody:
      'On this day, the world grew noticeably kinder, warmer, and a little brighter. May the year ahead bring you peaceful mornings, laughter that stays with you, and the quiet freedom to become everything you wish to be.',
    surpriseMessage:
      'Happy Birthday, Raya. Thank you for simply being the wonderful person you are.',
    alwaysShowCountdown: false,
  },

  music: {
    trackTitle: "Raya's Kannada Melody",
    artist: 'Ganesh',
    subtitle: 'A serene Kannada melody awaiting your chosen recording',
  },

  secretRoom: {
    title: 'ONE LAST THING...',
    headline: 'You found the quietest room in the museum.',
    message:
      'You walked through every gallery, and that alone means more than words can say.',
    letterBody:
      'No grand demands, no expectations—just a quiet corner filled with sunflowers and gratitude that you exist in this world. Whenever you visit here, remember that you are appreciated for exactly who you are.',
    dedication: 'With warmth and respect, always.',
  },

  customExhibitions: [],
};
