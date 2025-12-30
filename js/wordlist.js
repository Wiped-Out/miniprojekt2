/**
 * Wordlist for Passphrase Generation
 * Based on EFF's Diceware Short Wordlist with additions
 * Contains common, easy-to-type, easy-to-remember words
 */

const WORDLIST = [
    // Nature
    "apple", "banana", "cherry", "orange", "mango", "grape", "lemon", "peach", "plum", "berry",
    "tree", "forest", "river", "ocean", "lake", "mountain", "valley", "desert", "island", "beach",
    "flower", "rose", "tulip", "lily", "daisy", "violet", "orchid", "lotus", "iris", "poppy",
    "sun", "moon", "star", "cloud", "rain", "snow", "wind", "storm", "thunder", "rainbow",
    "stone", "rock", "sand", "earth", "soil", "grass", "leaf", "branch", "root", "seed",

    // Animals
    "tiger", "lion", "bear", "wolf", "fox", "deer", "rabbit", "mouse", "cat", "dog",
    "eagle", "hawk", "owl", "crow", "swan", "duck", "goose", "penguin", "parrot", "dove",
    "shark", "whale", "dolphin", "fish", "salmon", "trout", "crab", "lobster", "octopus", "seal",
    "snake", "lizard", "turtle", "frog", "toad", "spider", "ant", "bee", "wasp", "beetle",
    "horse", "cow", "sheep", "goat", "pig", "chicken", "rooster", "turkey", "donkey", "zebra",

    // Objects
    "table", "chair", "desk", "lamp", "clock", "mirror", "window", "door", "floor", "wall",
    "book", "paper", "pencil", "pen", "brush", "paint", "canvas", "frame", "album", "diary",
    "cup", "glass", "plate", "bowl", "spoon", "fork", "knife", "pot", "pan", "kettle",
    "phone", "laptop", "tablet", "camera", "watch", "radio", "speaker", "screen", "keyboard", "mouse",
    "car", "bus", "train", "plane", "boat", "ship", "bike", "truck", "taxi", "metro",

    // Food
    "bread", "butter", "cheese", "milk", "cream", "yogurt", "egg", "bacon", "ham", "steak",
    "rice", "pasta", "noodle", "soup", "salad", "sauce", "spice", "herb", "salt", "pepper",
    "cake", "cookie", "candy", "chocolate", "sugar", "honey", "jam", "syrup", "cream", "ice",
    "coffee", "tea", "juice", "soda", "water", "wine", "beer", "cider", "cocoa", "smoothie",
    "pizza", "burger", "sandwich", "taco", "wrap", "sushi", "curry", "stew", "roast", "grill",

    // Colors
    "red", "blue", "green", "yellow", "orange", "purple", "pink", "brown", "black", "white",
    "gray", "silver", "gold", "bronze", "coral", "ivory", "navy", "teal", "cyan", "magenta",

    // Actions
    "run", "walk", "jump", "swim", "fly", "climb", "dance", "sing", "play", "work",
    "read", "write", "draw", "paint", "build", "make", "create", "design", "plan", "think",
    "cook", "bake", "fry", "boil", "grill", "roast", "chop", "slice", "mix", "stir",
    "clean", "wash", "dry", "fold", "iron", "sweep", "mop", "dust", "polish", "scrub",
    "open", "close", "push", "pull", "lift", "drop", "throw", "catch", "kick", "hit",

    // Adjectives
    "big", "small", "tall", "short", "wide", "narrow", "thick", "thin", "heavy", "light",
    "fast", "slow", "quick", "calm", "quiet", "loud", "soft", "hard", "smooth", "rough",
    "hot", "cold", "warm", "cool", "fresh", "stale", "new", "old", "young", "ancient",
    "good", "bad", "nice", "mean", "kind", "cruel", "brave", "shy", "bold", "meek",
    "happy", "sad", "angry", "glad", "mad", "calm", "wild", "tame", "free", "trapped",

    // Places
    "home", "house", "room", "hall", "garden", "yard", "park", "plaza", "square", "street",
    "school", "college", "library", "museum", "theater", "cinema", "stadium", "arena", "court", "gym",
    "store", "shop", "market", "mall", "bank", "office", "factory", "warehouse", "garage", "station",
    "hotel", "motel", "hostel", "resort", "spa", "cafe", "restaurant", "bar", "club", "pub",
    "church", "temple", "mosque", "shrine", "palace", "castle", "tower", "bridge", "tunnel", "port",

    // Time
    "second", "minute", "hour", "day", "week", "month", "year", "decade", "century", "moment",
    "morning", "noon", "evening", "night", "midnight", "dawn", "dusk", "sunset", "sunrise", "twilight",
    "spring", "summer", "autumn", "winter", "season", "holiday", "weekend", "weekday", "today", "tomorrow",

    // People
    "baby", "child", "teen", "adult", "elder", "parent", "mother", "father", "sister", "brother",
    "friend", "neighbor", "stranger", "guest", "host", "partner", "lover", "spouse", "husband", "wife",
    "doctor", "nurse", "teacher", "student", "lawyer", "judge", "police", "soldier", "pilot", "chef",
    "artist", "writer", "singer", "dancer", "actor", "player", "coach", "manager", "leader", "worker",

    // Body
    "head", "face", "eye", "ear", "nose", "mouth", "tooth", "tongue", "lip", "chin",
    "neck", "shoulder", "arm", "elbow", "wrist", "hand", "finger", "thumb", "nail", "palm",
    "chest", "back", "stomach", "waist", "hip", "leg", "knee", "ankle", "foot", "toe",
    "heart", "brain", "lung", "liver", "bone", "muscle", "skin", "blood", "nerve", "vein",

    // Abstract
    "love", "hate", "fear", "hope", "faith", "trust", "doubt", "truth", "lie", "secret",
    "dream", "wish", "goal", "plan", "idea", "thought", "memory", "feeling", "emotion", "mood",
    "power", "strength", "energy", "force", "speed", "balance", "harmony", "peace", "war", "battle",
    "luck", "chance", "risk", "danger", "safety", "freedom", "justice", "honor", "glory", "fame",

    // Technology
    "code", "data", "file", "link", "site", "page", "post", "blog", "chat", "text",
    "email", "message", "signal", "network", "server", "cloud", "stream", "download", "upload", "sync",
    "app", "game", "video", "audio", "image", "photo", "icon", "logo", "font", "style",
    "pixel", "byte", "bit", "chip", "wire", "cable", "port", "slot", "drive", "disk",

    // Materials
    "wood", "metal", "glass", "plastic", "rubber", "leather", "cotton", "silk", "wool", "linen",
    "paper", "cardboard", "foam", "clay", "cement", "brick", "tile", "marble", "granite", "slate",
    "iron", "steel", "copper", "brass", "aluminum", "zinc", "lead", "tin", "nickel", "chrome",

    // Music
    "song", "tune", "melody", "rhythm", "beat", "note", "chord", "scale", "tone", "pitch",
    "guitar", "piano", "violin", "drum", "flute", "trumpet", "saxophone", "cello", "harp", "organ",
    "jazz", "rock", "pop", "blues", "folk", "country", "classical", "reggae", "hip", "techno",

    // Sports
    "ball", "goal", "score", "point", "match", "race", "round", "set", "game", "team",
    "tennis", "soccer", "basketball", "baseball", "football", "hockey", "golf", "boxing", "wrestling", "skiing",

    // Weather
    "sunny", "cloudy", "rainy", "snowy", "windy", "foggy", "stormy", "humid", "dry", "mild",

    // Clothing
    "shirt", "pants", "dress", "skirt", "jacket", "coat", "sweater", "vest", "suit", "tie",
    "shoe", "boot", "sandal", "slipper", "sock", "hat", "cap", "scarf", "glove", "belt",

    // Additional useful words
    "alpha", "beta", "gamma", "delta", "omega", "sigma", "theta", "lambda", "kappa", "zeta",
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth",
    "north", "south", "east", "west", "center", "left", "right", "up", "down", "middle",
    "begin", "end", "start", "finish", "stop", "pause", "continue", "repeat", "skip", "next",
    "basic", "simple", "complex", "easy", "hard", "normal", "special", "extra", "super", "ultra",
    "mini", "micro", "macro", "mega", "giga", "tera", "nano", "pico", "kilo", "milli"
];

// Export for use in generator.js
if (typeof window !== 'undefined') {
    window.WORDLIST = WORDLIST;
}
