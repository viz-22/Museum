export type RoomId =
  | 'entrance'
  | 'lobby'
  | 'room-01'
  | 'room-02'
  | 'room-03'
  | 'room-04'
  | 'room-05'
  | 'room-06'
  | 'favourites'
  | 'story'
  | 'birthday'
  | 'secret-07'
  | 'admin'
  | `custom-${string}`;

export type VisualTheme = 'ivory-lavender' | 'midnight-plum' | 'golden-hour';

export interface AdoreArtwork {
  id: string;
  title: string;
  medium: string;
  description: string;
  personalMessage: string;
  motif: 'sunflower' | 'lavender' | 'light' | 'heart' | 'star' | 'wave';
  accentColor: string;
  imageId?: string;
}

export interface PortraitItem {
  id: string;
  title: string;
  caption: string;
  date?: string;
  frameStyle: 'gold' | 'polaroid' | 'arch';
  featured?: boolean;
  dedication?: string;
  imageId?: string;
}

export type CoupleDoodleVariant =
  | 'smile'
  | 'sunflower'
  | 'umbrella'
  | 'chai'
  | 'bench'
  | 'walk'
  | 'night-walk'
  | 'cab-drive'
  | 'video-call'
  | 'small-fight'
  | 'reels'
  | 'whatsapp'
  | 'holding-hands'
  | 'sattva-night';

export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  location?: string;
  description: string;
  doodleVariant?: CoupleDoodleVariant;
  imageId?: string;
  extraImageIds?: string[];
}

export type DreamCategory = 'TRAVEL' | 'EVERYDAY MOMENTS' | 'DREAMS';

export interface DreamItem {
  id: string;
  category: DreamCategory;
  title: string;
  note: string;
}

export interface LetterItem {
  id: string;
  title: string;
  promptLabel: string;
  waxColor: string;
  salutation: string;
  bodyParagraphs: string[];
  signature: string;
  isFeatured?: boolean;
}

export interface DedicationItem {
  id: string;
  quote: string;
  attribution: string;
}

export interface TimelineMilestone {
  id: string;
  number: string;
  location: string;
  role: string;
  caption: string;
  date?: string;
  description?: string;
  imageId?: string;
  motif: 'sunrise' | 'hills' | 'books' | 'arch' | 'horizon';
}

export interface FavouritesConfig {
  sectionTitle: string;
  rangeRoverDedication: string;
  rangeRoverCaption: string;
  lavenderMessages: string[];
  chaiCaption: string;
  chaiNote: string;
  pastaNote: string;
  pastaDishes: { name: string; description: string }[];
  sunflowerMessages: string[];
  fashionNote: string;
  donutsCaption: string;
  donutsFlavours: { name: string; colour: string; note: string }[];
  privatePreference: {
    title: string;
    cigaretteNote: string;
    extraPrivateNote: string;
  };
}

export interface BirthdayConfig {
  month: number; // 1-based (1 = January)
  day: number; // 20
  title: string;
  letterTitle: string;
  letterBody: string;
  surpriseMessage: string;
  alwaysShowCountdown: boolean;
}

export interface MusicConfig {
  trackTitle: string;
  artist: string;
  subtitle: string;
  audioMediaId?: string;
  artworkMediaId?: string;
}

export interface SecretRoomConfig {
  title: string;
  headline: string;
  message: string;
  letterBody: string;
  dedication: string;
  imageId?: string;
}

export interface CustomExhibition {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  body: string;
  imageId?: string;
}

export interface ExhibitionTitles {
  room01Title: string;
  room01Subtitle: string;
  room02Title: string;
  room02Subtitle: string;
  room03Title: string;
  room03Subtitle: string;
  room04Title: string;
  room04Subtitle: string;
  room05Title: string;
  room05Subtitle: string;
  room06Title: string;
  room06Subtitle: string;
  favouritesTitle: string;
  storyTitle: string;
  birthdayTitle: string;
}

export interface MuseumContent {
  museumName: string;
  mainTagline: string;
  altIntroLine: string;
  openingDedication: string;
  entranceSubline: string;
  welcomeHeading: string;
  welcomeBody: string;
  visualTheme: VisualTheme;
  simplified3DMode: boolean;
  exhibitionTitles: ExhibitionTitles;
  adoreArtworks: AdoreArtwork[];
  portraits: PortraitItem[];
  featuredSmileQuote: string;
  featuredSmileDedication: string;
  memories: MemoryItem[];
  dreams: DreamItem[];
  oneDayWeWillHeading: string;
  oneDayWeWillNote: string;
  letters: LetterItem[];
  featuredLetterTitle: string;
  featuredLetterParagraphs: string[];
  featuredLetterSignature: string;
  irreplaceableHeadline: string;
  irreplaceableCentral: string;
  irreplaceableReveal: string;
  irreplaceableClosing: string;
  dedications: DedicationItem[];
  favourites: FavouritesConfig;
  storyMilestones: TimelineMilestone[];
  birthday: BirthdayConfig;
  music: MusicConfig;
  secretRoom: SecretRoomConfig;
  customExhibitions: CustomExhibition[];
}

export interface VisitorProgress {
  introSeen: boolean;
  visitedRooms: string[];
  discoveredArtworks: string[];
  openedLetters: string[];
  exploredMemories: string[];
  secretUnlocked: boolean;
  candlesLit: boolean;
}
