# The Curator 🏛️

An interactive museum curation experience where your choices shape the atmosphere, reveal hidden stories, and transform the museum itself.

## Overview

**The Curator** is a desktop interactive prototype where you inherit a peculiar museum where exhibits rearrange themselves at night. Each morning, you decide which artifacts to display together, but their relationships create new stories, echoes, and disturbances within the museum walls.

## Features

### 🎨 Interactive Curation
- **Drag & Drop**: Move artifacts from the collection onto pedestals
- **Rotation**: Click artifacts to rotate them 90 degrees
- **Lighting Control**: Right-click or double-click pedestals to toggle spotlights
- **Multiple Rooms**: Curate four different wings (Main Hall, East Wing, West Wing, The Vault)

### ✨ Dynamic Feedback Systems

#### Visual Feedback
- **Compatibility Glow**: Artifacts glow when placed near compatible items
- **Shadow Patterns**: Dynamic shadows form based on lighting and artifact arrangements
- **Atmospheric Lighting**: Room ambiance changes based on harmony level
- **Real-time State Display**: Museum state evolves (Harmonious → Curious → Dissonant → Chaotic)

#### Audio Feedback
- **Procedural Ambient Sounds**: Web Audio API creates unique soundscapes
- **Atmospheric Changes**: Sound evolves based on artifact compatibility
- **Interactive Sound Effects**: Placement, rotation, and lighting changes have unique sounds
- **Day/Night Cycles**: Audio atmosphere shifts between morning and night

#### Narrative Feedback
- **Visitor Log**: Museum visitors leave comments based on your curation
- **Hidden Inscriptions**: Hover over artifacts to reveal mysterious messages
- **Room Descriptions**: Dynamic text describes the atmosphere you've created
- **Progressive Story**: The museum's purpose reveals itself through your choices

### 🗝️ Artifact System

**20+ Unique Artifacts** across four categories:
- **Ancient**: Eternal Hourglass, Traveler's Compass, Whispering Urn, Unfinished Scroll
- **Industrial**: Station Master's Watch, One-Way Ticket, Miner's Lantern, Skeleton Key
- **Personal**: Fading Photograph, Curator's Diary, Unsent Letter, Traveler's Suitcase
- **Mystical**: Singing Crystal, Truthful Mirror, Eternal Flame, Silent Bell

Each artifact has:
- Unique resonance (Time, Direction, Memory, etc.)
- Compatible and incompatible pairings
- Hidden inscriptions
- Era and origin story

### 🎭 Outcome System

Your curatorial style determines the museum's fate:

- **Harmonious Arrangements**: Attract more visitors, reveal hidden history, create perfect resonance
- **Curious Combinations**: Provoke thought, encourage exploration, maintain balance
- **Dissonant Setups**: Create unease, subtle disturbances, unsettling atmosphere
- **Chaotic Configurations**: Strange phenomena, flickering lights, vanishing exhibits

## How to Play

### Getting Started
1. Open `index.html` in a modern web browser
2. Enable audio when prompted for the full experience
3. Begin curating your museum

### Controls
- **Drag artifacts** from the left sidebar onto the three pedestals
- **Click artifacts** on pedestals to rotate them
- **Right-click pedestals** to toggle spotlights
- **Double-click artifacts** to view detailed information
- **Hover** over artifacts to see hidden inscriptions
- **Switch rooms** using the room selector buttons
- **Advance time** to see visitor reactions and progress to night

### Tips for Curators
- Artifacts from the same era often work well together
- Thematic groupings (Time, Journey, Knowledge) create harmony
- Incompatible artifacts create chaos and unsettling effects
- Night time reveals the museum's mysterious nature
- Visitor comments provide clues about successful arrangements

## Technical Details

### Built With
- **Pure HTML/CSS/JavaScript** - No frameworks required
- **Web Audio API** - Procedural ambient sound generation
- **Canvas API** - Dynamic shadow rendering
- **CSS Animations** - Smooth transitions and effects
- **LocalStorage** - Auto-save your museum state

### Browser Compatibility
Best experienced in modern browsers with Web Audio API support:
- Chrome/Edge (recommended)
- Firefox
- Safari

### File Structure
```
├── index.html          # Main application structure
├── styles.css          # Visual styling and animations
├── artifacts.js        # Artifact database and compatibility system
├── audio.js            # Web Audio API sound system
├── interactions.js     # Drag-drop, rotation, lighting controls
├── museum.js           # State management and orchestration
└── README.md           # This file
```

## Design Philosophy

Inspired by the gentle illustrated aesthetic of "The Commute" moodboard, **The Curator** focuses on:

1. **Affordance through Tactility**: Desktop interactions feel natural and discoverable
2. **Feedback through Atmosphere**: Visual, audio, and narrative elements respond to every choice
3. **Emergent Storytelling**: The museum's story emerges from your curatorial decisions
4. **Emotional Resonance**: Arrangements create genuine atmospheric changes

## Future Enhancements

Potential expansions:
- More artifacts and categories
- Additional rooms with unique properties
- Special events during certain days
- Achievement system for discovering arrangements
- Museum reputation and story branching
- Export/share curated exhibitions

## Credits

**Concept & Narrative**: "The Curator" - A museum that remembers your choices
**Visual Inspiration**: "The Commute" moodboard aesthetic
**Development**: Interactive prototype built with care for atmosphere and detail

## License

This is a creative prototype. Feel free to explore, modify, and build upon it.

---

*"Some museums show you history. This one shows you yourself."*
