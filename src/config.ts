// Cinematic Interactive Birthday Website Configuration

export interface BirthdayConfig {
  name: string;
  birthdayDate: string;
  musicPath: string;
  photoPaths: string[];
  balloonLetters: string; // Text to display on balloons in Step 7 (e.g., "HAPPY BIRTHDAY ❤")
  themeColors: {
    darkBg: string;      // Intro & Message Scene
    warmBg: string;      // Lights On Scene
    gradientBg: string[]; // Play Music Scene
    accentColor: string;
  };
  messages: string[];    // Step 8: Emotional messages typed one by one
  easterEggCode: string; // Konami Code or other secret sequence
}

export const config: BirthdayConfig = {
  name: "Tanu",
  birthdayDate: "July 6",
  musicPath: "/music/hbd.mp3",
  
  // Defaulting to 12 photo paths inside public/photos/
  // The system will fall back to beautiful interactive cards if photos are not uploaded yet!
  photoPaths: [
    "/photos/1.jpg",
    "/photos/2.jpg",
    "/photos/3.jpg",
    "/photos/4.jpg",
    "/photos/5.jpg",
    "/photos/6.jpg",
    "/photos/7.jpg",
    "/photos/8.jpg",
    "/photos/9.jpg",
    "/photos/10.jpg",
    "/photos/11.jpg",
    "/photos/12.jpg"
  ],
  
  balloonLetters: "HAPPY BIRTHDAY ❤",
  
  themeColors: {
    darkBg: "from-[#030008] via-[#0c061a] to-[#04010b]",
    warmBg: "from-[#fdf5f2] to-[#fae5dd]",
    gradientBg: [
      "from-[#fad8cd] via-[#f7cbd8] to-[#e8cbf5]", // Soft warm peach, pink, lavender
      "from-[#fcdbb0] via-[#fad2e1] to-[#bee1e6]", // Peach, pink, warm blue
      "from-[#ffcad4] via-[#b5e2fa] to-[#f4f1de]"  // Light pink, soft blue, warm cream
    ],
    accentColor: "#ff7b90"
  },
  
  messages: [
    "Today is...",
    "just like any other day...",
    "but today is special,",
    "because it's *your day*.",
    "Another year has passed, and here you are...",
    "a little older, and still one of the most amazing people I've ever known.",
    "Before anything else...",
    "*I'm really sorry for wishing you late.*",
    "I know I make you wait, reply late, and honestly... irritate you more than anyone else.",
    "But that never meant you were unimportant to me.",
    "The truth is... *I respect you a lot.*",
    "I genuinely care about you.",
    "Life changes, people get busy...",
    "and maybe we don't talk as much anymore.",
    "But that doesn't change one thing...",
    "You'll always have a special place in my heart.",
    "Thank you... for your patience, your kindness, and for being part of my life.",
    "I'm grateful for you.",
    "I hope every dream you've been silently working for comes true.",
    "May your days be filled with peace, happiness, and endless reasons to smile.",
    "Whenever life gets difficult, remember...",
    "you're stronger than you think.",
    "*Aur haan... itna bhi mat roya kar, pagl... ❣️*",
    "Your smile suits you far more than your tears.",
    "May God always protect you, guide you, and bless you with everything you truly deserve.",
    "Once again... I'm sorry for the late wish.",
    "But my prayers for you are never late.",
    "*Happy Birthday, Tanu. ❤️*",
    "Stay happy, stay blessed...",
    "because the world looks a little brighter when you smile."
  ],
  
  easterEggCode: "arrowup,arrowup,arrowdown,arrowdown,arrowleft,arrowright,arrowleft,arrowright,b,a" // Konami Code
};
