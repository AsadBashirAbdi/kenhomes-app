// AVY App Blueprint Data extracted from crawling
export const AVY_SCREENS = {
  HOME: 'START',
  ANSLAGSTAVLA: 'Anslagstavla\nMeddelanden från hyresvärden',
  MEDDELANDE_DETAIL: 'för 19 dagar sedan\nDigitalt informationsmöte\nInflyttningsmöte - Presentation'
};

export const AVY_UI_ELEMENTS = [
  {
    id: 'anslagstavla',
    content_desc: 'Anslagstavla\nMeddelanden från hyresvärden',
    bounds: [42, 960, 1038, 1437],
    class: 'android.widget.ImageView',
    type: 'main_feature',
    title: 'Anslagstavla',
    subtitle: 'Meddelanden från hyresvärden',
    icon: 'bulletin-board'
  },
  {
    id: 'bokning',
    content_desc: 'Bokning\nBoka gemensamma resurser',
    bounds: [42, 1479, 519, 1956],
    class: 'android.widget.ImageView',
    type: 'main_feature',
    title: 'Bokning',
    subtitle: 'Boka gemensamma resurser',
    icon: 'calendar-check'
  },
  {
    id: 'bibliotek',
    content_desc: 'Bibliotek\nDokument och filer',
    bounds: [561, 1479, 1038, 1956],
    class: 'android.widget.ImageView',
    type: 'main_feature',
    title: 'Bibliotek',
    subtitle: 'Dokument och filer',
    icon: 'library'
  },
  {
    id: 'fakturor',
    content_desc: 'Fakturor\nSe och betala fakturor',
    bounds: [42, 1998, 1038, 2127],
    class: 'android.widget.ImageView',
    type: 'main_feature',
    title: 'Fakturor',
    subtitle: 'Se och betala fakturor',
    icon: 'receipt'
  }
];

export const AVY_TAB_BAR = [
  {
    id: 'oversikt',
    content_desc: 'Översikt\nFlik 1 av 4',
    bounds: [0, 2127, 270, 2337],
    title: 'Översikt',
    icon: 'home',
    route: 'Home'
  },
  {
    id: 'anslagstavla_tab',
    content_desc: 'Anslagstavla\nFlik 2 av 4',
    bounds: [270, 2127, 540, 2337],
    title: 'Anslagstavla',
    icon: 'bulletin-board',
    route: 'Anslagstavla'
  },
  {
    id: 'fakturor_tab',
    content_desc: 'Fakturor\nFlik 3 av 4',
    bounds: [540, 2127, 810, 2337],
    title: 'Fakturor',
    icon: 'receipt',
    route: 'Fakturor'
  },
  {
    id: 'mer',
    content_desc: 'Mer\nFlik 4 av 4',
    bounds: [810, 2127, 1080, 2337],
    title: 'Mer',
    icon: 'dots-horizontal',
    route: 'Mer'
  }
];

export const AVY_MESSAGES = [
  {
    id: 'msg1',
    title: 'Digitalt informationsmöte',
    subtitle: 'Inflyttningsmöte - Presentation',
    timeAgo: 'för 19 dagar sedan',
    content: 'Information om digitalt inflyttningsmöte och presentation för nya hyresgäster.'
  }
];

// Helper function to convert AVY bounds to responsive layout
export const convertBounds = (bounds: number[], screenWidth: number, screenHeight: number) => {
  const [x1, y1, x2, y2] = bounds;
  const scaleX = screenWidth / 1080;
  const scaleY = screenHeight / 2400;
  
  return {
    left: x1 * scaleX,
    top: y1 * scaleY,
    width: (x2 - x1) * scaleX,
    height: (y2 - y1) * scaleY,
  };
};
