// Artifact Database
const ARTIFACTS = {
    // Ancient Artifacts
    hourglass: {
        id: 'hourglass',
        name: 'Eternal Hourglass',
        icon: '⏳',
        category: 'ancient',
        era: 'Antiquity',
        resonance: 'Time',
        origin: 'Unknown temple ruins',
        description: 'An hourglass that never empties. The sand flows endlessly, yet the glass remains half-full.',
        inscription: 'Time is a circle, not a line. What has passed will come again.',
        compatibleWith: ['compass', 'pocketWatch', 'calendar'],
        incompatibleWith: ['mirror', 'photograph'],
        aura: 'mystical'
    },
    compass: {
        id: 'compass',
        name: 'Traveler\'s Compass',
        icon: '🧭',
        category: 'ancient',
        era: 'Age of Exploration',
        resonance: 'Direction',
        origin: 'A forgotten ship',
        description: 'This compass points not north, but toward something you\'ve lost.',
        inscription: 'The needle knows what the heart seeks.',
        compatibleWith: ['hourglass', 'map', 'lantern'],
        incompatibleWith: ['television', 'camera'],
        aura: 'wandering'
    },
    urn: {
        id: 'urn',
        name: 'Whispering Urn',
        icon: '⚱️',
        category: 'ancient',
        era: 'Classical Period',
        resonance: 'Memory',
        origin: 'Excavated burial site',
        description: 'An urn that seems to hold voices of the past. Sometimes you hear your own name.',
        inscription: 'We are the stories others tell.',
        compatibleWith: ['book', 'scroll', 'candle'],
        incompatibleWith: ['radio', 'telephone'],
        aura: 'solemn'
    },
    scroll: {
        id: 'scroll',
        name: 'Unfinished Scroll',
        icon: '📜',
        category: 'ancient',
        era: 'Medieval',
        resonance: 'Knowledge',
        origin: 'Monastery library',
        description: 'A scroll with text that changes when you\'re not looking.',
        inscription: 'Every reader completes the story.',
        compatibleWith: ['book', 'urn', 'quill'],
        incompatibleWith: ['television', 'computer'],
        aura: 'scholarly'
    },

    // Industrial Artifacts
    pocketWatch: {
        id: 'pocketWatch',
        name: 'Station Master\'s Watch',
        icon: '⌚',
        category: 'industrial',
        era: 'Industrial Revolution',
        resonance: 'Precision',
        origin: 'Grand Central Station',
        description: 'A pocket watch that ticks backwards during thunderstorms.',
        inscription: 'Schedules bind us to each other.',
        compatibleWith: ['hourglass', 'trainTicket', 'key'],
        incompatibleWith: ['candle', 'scroll'],
        aura: 'punctual'
    },
    trainTicket: {
        id: 'trainTicket',
        name: 'One-Way Ticket',
        icon: '🎫',
        category: 'industrial',
        era: 'Golden Age of Rail',
        resonance: 'Departure',
        origin: 'Platform 9',
        description: 'A ticket to a destination that no longer exists on any map.',
        inscription: 'Some journeys are only taken once.',
        compatibleWith: ['pocketWatch', 'suitcase', 'photograph'],
        incompatibleWith: ['anchor', 'urn'],
        aura: 'nostalgic'
    },
    lantern: {
        id: 'lantern',
        name: 'Miner\'s Lantern',
        icon: '🏮',
        category: 'industrial',
        era: 'Coal Era',
        resonance: 'Light',
        origin: 'Deep mine shaft',
        description: 'A lantern that burns without fuel. Its light reveals hidden doorways.',
        inscription: 'Even in darkness, a path exists.',
        compatibleWith: ['compass', 'key', 'map'],
        incompatibleWith: ['mirror', 'crystal'],
        aura: 'guiding'
    },
    key: {
        id: 'key',
        name: 'Skeleton Key',
        icon: '🗝️',
        category: 'industrial',
        era: 'Victorian',
        resonance: 'Access',
        origin: 'Locked manor',
        description: 'A key that opens things, but not doors. Memories, perhaps.',
        inscription: 'What you lock away still exists.',
        compatibleWith: ['lantern', 'pocketWatch', 'diary'],
        incompatibleWith: ['chains', 'lock'],
        aura: 'revealing'
    },

    // Personal Artifacts
    photograph: {
        id: 'photograph',
        name: 'Fading Photograph',
        icon: '📷',
        category: 'personal',
        era: 'Early 20th Century',
        resonance: 'Recognition',
        origin: 'Family album',
        description: 'A photograph of people you almost recognize. They seem to wave when you\'re not watching.',
        inscription: 'Faces fade, but feelings remain.',
        compatibleWith: ['trainTicket', 'diary', 'letter'],
        incompatibleWith: ['hourglass', 'mirror'],
        aura: 'wistful'
    },
    diary: {
        id: 'diary',
        name: 'Curator\'s Diary',
        icon: '📔',
        category: 'personal',
        era: 'Modern',
        resonance: 'Secrets',
        origin: 'The previous curator',
        description: 'A diary with entries from tomorrow. The handwriting looks like yours.',
        inscription: 'The future remembers what you\'ll forget.',
        compatibleWith: ['photograph', 'key', 'quill'],
        incompatibleWith: ['television', 'newspaper'],
        aura: 'intimate'
    },
    letter: {
        id: 'letter',
        name: 'Unsent Letter',
        icon: '✉️',
        category: 'personal',
        era: 'Post-War',
        resonance: 'Longing',
        origin: 'Unclaimed mail',
        description: 'A letter addressed to someone who never existed. Or someone who hasn\'t existed yet.',
        inscription: 'Words find their recipient in time.',
        compatibleWith: ['photograph', 'trainTicket', 'book'],
        incompatibleWith: ['telephone', 'radio'],
        aura: 'yearning'
    },
    suitcase: {
        id: 'suitcase',
        name: 'Traveler\'s Suitcase',
        icon: '🧳',
        category: 'personal',
        era: 'Mid-Century',
        resonance: 'Journey',
        origin: 'Lost and found',
        description: 'A suitcase that\'s heavier when empty. It contains everything you left behind.',
        inscription: 'We carry more than we pack.',
        compatibleWith: ['trainTicket', 'compass', 'map'],
        incompatibleWith: ['anchor', 'chains'],
        aura: 'transient'
    },

    // Mystical Artifacts
    crystal: {
        id: 'crystal',
        name: 'Singing Crystal',
        icon: '🔮',
        category: 'mystical',
        era: 'Timeless',
        resonance: 'Harmony',
        origin: 'Cave of echoes',
        description: 'A crystal that hums when other artifacts are near. Each combination creates a different song.',
        inscription: 'Everything resonates with everything else.',
        compatibleWith: ['mirror', 'candle', 'bell'],
        incompatibleWith: ['trainTicket', 'pocketWatch'],
        aura: 'harmonious'
    },
    mirror: {
        id: 'mirror',
        name: 'Truthful Mirror',
        icon: '🪞',
        category: 'mystical',
        era: 'Eternal',
        resonance: 'Reflection',
        origin: 'Enchanted castle',
        description: 'A mirror that shows not your face, but your choices.',
        inscription: 'What you see depends on what you\'ve done.',
        compatibleWith: ['crystal', 'candle', 'book'],
        incompatibleWith: ['photograph', 'hourglass'],
        aura: 'revealing'
    },
    candle: {
        id: 'candle',
        name: 'Eternal Flame',
        icon: '🕯️',
        category: 'mystical',
        era: 'Ancient',
        resonance: 'Hope',
        origin: 'Sacred temple',
        description: 'A candle that never melts. Its flame dances to unheard music.',
        inscription: 'Some lights are never extinguished.',
        compatibleWith: ['crystal', 'mirror', 'urn'],
        incompatibleWith: ['lantern', 'pocketWatch'],
        aura: 'sacred'
    },
    bell: {
        id: 'bell',
        name: 'Silent Bell',
        icon: '🔔',
        category: 'mystical',
        era: 'Medieval',
        resonance: 'Awakening',
        origin: 'Abandoned chapel',
        description: 'A bell that rings only in dreams. Those who hear it never forget the sound.',
        inscription: 'Some calls cannot be ignored.',
        compatibleWith: ['crystal', 'book', 'scroll'],
        incompatibleWith: ['radio', 'telephone'],
        aura: 'awakening'
    },

    // More artifacts for variety
    book: {
        id: 'book',
        name: 'Infinite Book',
        icon: '📖',
        category: 'mystical',
        era: 'All ages',
        resonance: 'Stories',
        origin: 'Infinite library',
        description: 'A book with infinite pages. Each reading tells a different story.',
        inscription: 'Every story is true somewhere.',
        compatibleWith: ['scroll', 'mirror', 'bell', 'urn'],
        incompatibleWith: ['television', 'newspaper'],
        aura: 'infinite'
    },
    map: {
        id: 'map',
        name: 'Living Map',
        icon: '🗺️',
        category: 'ancient',
        era: 'Age of Discovery',
        resonance: 'Exploration',
        origin: 'Cartographer\'s guild',
        description: 'A map that updates itself. New places appear where you\'ve walked.',
        inscription: 'The world grows as you explore it.',
        compatibleWith: ['compass', 'suitcase', 'lantern'],
        incompatibleWith: ['mirror', 'crystal'],
        aura: 'expansive'
    },
    quill: {
        id: 'quill',
        name: 'Poet\'s Quill',
        icon: '🪶',
        category: 'personal',
        era: 'Romantic Period',
        resonance: 'Creation',
        origin: 'Poet\'s study',
        description: 'A quill that writes by itself when dipped in moonlight.',
        inscription: 'Words create worlds.',
        compatibleWith: ['scroll', 'diary', 'book'],
        incompatibleWith: ['camera', 'computer'],
        aura: 'creative'
    },
    calendar: {
        id: 'calendar',
        name: 'Perpetual Calendar',
        icon: '📆',
        category: 'industrial',
        era: 'Modern',
        resonance: 'Cycles',
        origin: 'Administrative office',
        description: 'A calendar that shows the same day repeating. Or perhaps you\'re repeating.',
        inscription: 'Today is always today.',
        compatibleWith: ['hourglass', 'pocketWatch', 'diary'],
        incompatibleWith: ['mirror', 'crystal'],
        aura: 'cyclical'
    }
};

// Compatibility scoring system
const COMPATIBILITY_RULES = {
    // Thematic compatibility
    temporal: ['hourglass', 'pocketWatch', 'calendar'],
    journey: ['compass', 'map', 'trainTicket', 'suitcase'],
    knowledge: ['book', 'scroll', 'diary', 'quill'],
    illumination: ['lantern', 'candle', 'crystal'],
    memory: ['urn', 'photograph', 'letter', 'diary'],
    mystical: ['crystal', 'mirror', 'candle', 'bell', 'book'],

    // Era compatibility
    ancient: ['hourglass', 'compass', 'urn', 'scroll', 'map'],
    industrial: ['pocketWatch', 'trainTicket', 'lantern', 'key', 'calendar'],
    personal: ['photograph', 'diary', 'letter', 'suitcase', 'quill'],
    timeless: ['crystal', 'mirror', 'candle', 'bell', 'book']
};

// Calculate compatibility between artifacts
function calculateCompatibility(artifact1Id, artifact2Id, artifact3Id = null) {
    const artifacts = [artifact1Id, artifact2Id];
    if (artifact3Id) artifacts.push(artifact3Id);

    let compatibilityScore = 0;
    let harmonyType = 'neutral';

    // Check direct compatibility
    artifacts.forEach((id, index) => {
        const artifact = ARTIFACTS[id];
        artifacts.forEach((otherId, otherIndex) => {
            if (index !== otherIndex) {
                if (artifact.compatibleWith.includes(otherId)) {
                    compatibilityScore += 2;
                }
                if (artifact.incompatibleWith.includes(otherId)) {
                    compatibilityScore -= 3;
                }
            }
        });
    });

    // Check thematic grouping
    for (const [theme, group] of Object.entries(COMPATIBILITY_RULES)) {
        const matchCount = artifacts.filter(id => group.includes(id)).length;
        if (matchCount === 2) compatibilityScore += 1;
        if (matchCount === 3) compatibilityScore += 3;
    }

    // Determine harmony type
    if (compatibilityScore >= 5) {
        harmonyType = 'harmonious';
    } else if (compatibilityScore >= 2) {
        harmonyType = 'curious';
    } else if (compatibilityScore <= -3) {
        harmonyType = 'chaotic';
    } else if (compatibilityScore < 0) {
        harmonyType = 'dissonant';
    }

    return {
        score: compatibilityScore,
        type: harmonyType,
        normalizedScore: Math.max(0, Math.min(100, 50 + (compatibilityScore * 5)))
    };
}

// Generate visitor log entry based on arrangement
function generateVisitorLogEntry(placedArtifacts, compatibility) {
    const entries = {
        harmonious: [
            "\"The arrangement feels... perfect. I could stay here all day.\" — Margaret T.",
            "\"These objects belong together. I can feel it.\" — Anonymous",
            "\"I saw patterns in the shadows. Beautiful, interconnected patterns.\" — Dr. Chen",
            "\"This museum understands something profound.\" — J. Morrison",
            "\"I brought my daughter. She said the room was singing.\" — Emma K.",
            "\"Perfect harmony. The curator has a gift.\" — Professor Williams",
            "\"I felt peace here. Genuine peace.\" — Sarah P."
        ],
        curious: [
            "\"Interesting choices. I wonder what the curator intended.\" — Art Critic Daily",
            "\"Something about this feels intentional, but I can't quite place it.\" — Robert M.",
            "\"The objects seem to be having a conversation.\" — Anonymous",
            "\"Curious arrangement. Makes you think.\" — Philosophy Student",
            "\"I noticed details I'd never seen before.\" — Regular Visitor",
            "\"The curator is experimenting. I respect that.\" — Gallery Owner"
        ],
        dissonant: [
            "\"The arrangement feels off somehow. Unsettling.\" — Concerned Visitor",
            "\"I couldn't stay long. Something felt wrong.\" — Anonymous",
            "\"Why these objects together? It doesn't make sense.\" — Confused Student",
            "\"The room made me anxious. Had to leave.\" — Sensitive Soul",
            "\"Interesting... but not pleasant.\" — Art Historian"
        ],
        chaotic: [
            "\"I heard whispers when I entered. Not staying.\" — Frightened Visitor",
            "\"The shadows moved wrong. What is happening here?\" — Anonymous",
            "\"This museum is cursed. Mark my words.\" — Superstitious Visitor",
            "\"The artifacts are fighting each other. I can feel it.\" — Empath",
            "\"Lights flickered the whole time I was there. Very strange.\" — Electrician",
            "\"Left immediately. Bad energy.\" — Spiritual Advisor",
            "\"What is the curator trying to do?!\" — Concerned Parent"
        ],
        neutral: [
            "\"A museum. I saw some objects.\" — Unimpressed Visitor",
            "\"It was fine, I guess.\" — Teenager",
            "\"Nothing special, but nothing wrong either.\" — Tourist",
            "\"Adequate display.\" — Museum Professional"
        ]
    };

    const categoryEntries = entries[compatibility.type] || entries.neutral;
    return categoryEntries[Math.floor(Math.random() * categoryEntries.length)];
}

// Get room description based on artifacts and compatibility
function getRoomDescription(placedArtifacts, compatibility) {
    const count = placedArtifacts.filter(a => a !== null).length;

    if (count === 0) {
        return "The room awaits your vision...";
    }

    if (count === 1) {
        const artifact = ARTIFACTS[placedArtifacts.find(a => a !== null)];
        return `${artifact.name} stands alone, radiating ${artifact.resonance.toLowerCase()}.`;
    }

    const descriptions = {
        harmonious: [
            "The artifacts resonate in perfect harmony. Shadows dance with light.",
            "A profound connection emerges. The room feels alive with meaning.",
            "Everything here belongs together. The atmosphere is transcendent.",
            "The perfect arrangement. Even the air feels different."
        ],
        curious: [
            "An interesting combination. The artifacts seem to acknowledge each other.",
            "There's a story here, still unfolding.",
            "The arrangement provokes thought. What are you trying to say?",
            "Curious choices. The room waits to see what you'll do next."
        ],
        dissonant: [
            "The artifacts seem uncomfortable together.",
            "Something feels slightly off in the arrangement.",
            "The room's energy is unsettled.",
            "An uneasy juxtaposition."
        ],
        chaotic: [
            "The artifacts are in conflict. Shadows writhe and twist.",
            "Something is very wrong here. The room protests.",
            "Disharmony radiates from the pedestals.",
            "The museum remembers order. This is not it."
        ],
        neutral: [
            "The artifacts coexist in the space.",
            "A standard arrangement.",
            "The room accepts your choices without comment."
        ]
    };

    const options = descriptions[compatibility.type] || descriptions.neutral;
    return options[Math.floor(Math.random() * options.length)];
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ARTIFACTS,
        COMPATIBILITY_RULES,
        calculateCompatibility,
        generateVisitorLogEntry,
        getRoomDescription
    };
}
