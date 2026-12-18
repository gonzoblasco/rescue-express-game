# Convoy Breaker - Game Design Document

## Concept
A high-speed destruction puzzle where you clear a path for an unstoppable convoy by demolishing every obstacle in its way using a single powerful vehicle.

## Genre
Adventure

## Dimension
3D

## Theme: Sonic x Sony Frontiers
- Visual style: Open-zone Sonic Frontiers aesthetic - vast landscapes, cyber ruin structures, golden ring motifs, atmospheric lighting
- Color palette: Teal/cyan accents, golden rings, sunset amber, deep blues
- Audio: Sonic-inspired synth soundtrack with atmospheric ambient layers

## Core Gameplay Loop

### 1. Intro Scene
- Title logo animation
- "Press any key to skip" prompt
- Main Menu appears after skip

### 2. Main Menu
- Start Game
- How to Play
- Settings
- Credits

### 3. Level Start
- Convoy sets off along its fixed route
- Obstacles appear on the route ahead
- Demolition vehicle positioned ahead of convoy

### 4. Gameplay Phase
**Player Actions:**
- Drive using W A S D / Arrow Keys
- Aim and swing wrecking arm with mouse
- Left Click: Swing wrecking arm
- Space: Ram boost (burst forward, demolishes obstacles)
- E: Trigger held power charge
- Esc: Pause/Resume

**Core Loop:**
1. Player drives ahead of convoy
2. Chooses which obstacle to clear next
3. Demolishes obstacles by ramming or swinging wrecking arm
4. Chooses when to spend boost and when to trigger power charge
5. Watches convoy close in, clearance score and chain grow
6. Level ends when convoy reaches end of route OR hits standing obstacle

### 5. Level End Results
- Clearance score displayed
- Medal earned (Bronze/Silver/Gold)
- Best score and medal kept for level shown
- Options: Next Level, Retry, Main Menu

### 6. Failure Screen
- Convoy hit an obstacle
- "Level Failed" message
- Options: Retry, Main Menu

### 7. Final Level Ending
- Convoy completes journey
- Ending scene plays
- Returns to Main Menu

## Controls

### Movement
- **W / Arrow Up**: Accelerate forward
- **S / Arrow Down**: Reverse
- **A / Arrow Left**: Steer left
- **D / Arrow Right**: Steer right

### Wrecking Arm
- **Mouse**: Aim wrecking arm direction
- **Left Mouse Button**: Swing wrecking arm to demolish obstacles
- A missed swing leaves vehicle briefly committed; convoy keeps coming

### Boost & Power
- **Space**: Ram Boost - burst of driving/ramming power, drains boost meter
  - Wasting boost on clear ground or reinforced obstacles leaves less for distant ones
- **E**: Power Charge - demolishes obstacles around vehicle
  - Trigger where few obstacles stand wastes potential clearance

### Menu
- **Esc**: Pause and resume during play; go back one screen in menus

## Mechanics and Rules

### The Convoy
- Moves on its own along fixed, predetermined route
- Shown to player via glowing path/tracks
- Never stops or slows for obstacles
- If it reaches an obstacle that still stands → level fails instantly

### Driving and Ramming
- Light obstacles: ramming demolishes them
- Reinforced obstacles/solid buildings: ramming bounces vehicle back, loses momentum, adds strain

### The Wrecking Arm
- Aim and swing to demolish obstacles including reinforced ones
- Missed swing: vehicle briefly committed, convoy keeps coming while player recovers

### Obstacles
- Stand on convoy route, block it until demolished
- Demolished obstacles leave rubble (driven through more slowly than clear ground)
- Clearing every obstacle on the route wins the level

### Boost
- Gives vehicle burst of driving and ramming power
- Drains boost meter, refills from demolition pickups
- Wasting boost on clear ground or reinforced obstacles leaves less for reaching distant obstacles

### Vehicle Strain
- Ramming reinforced obstacles or solid buildings head-on adds strain
- Strain that fills → vehicle stalled until it clears, costing time convoy doesn't give back
- Clearing obstacles cleanly with wrecking arm adds no strain

### Power Charges
- Demolition drops include: boost refills, strain repairs, power charges
- Player triggers held power charge with E
- Demolishes obstacles around vehicle
- Triggering where few obstacles stand wastes what it could have cleared

### Clearance Score and Medals
- Each demolition adds to clearance score
- Demolitions chained in quick succession grow score faster (chain multiplier)
- Level result awards medal based on clearance score
- Cleared score and medal kept as best for that level
- Best score/medal shown beside each new result

### Responses
- Every drive input, swing, ram, demolition, pickup, menu press answers at once with visible reaction and sound
- Swing that hits nothing → different sound/reaction than clean demolition
- Ram that bounces back → different feedback
- Charge spent on empty ground → different feedback

## Experience Pillars

### Onboarding (Opening Level)
- Teaches driving, ramming, and swinging through small objectives
- Convoy gives player room to learn each one before game depends on it
- Boost, power charges, and each new obstacle kind shown when player first needs them
- "How to play" screen stays as reference

### Opposition (The Convoy)
- Unstoppable clock that turns every delay into failure
- Obstacles it's heading for are the opposition
- At least these obstacle types:
  - **Light Roadblock**: ramming clears
  - **Reinforced Barrier**: needs wrecking arm
  - **Solid Building**: bounces vehicle, adds strain
  - **Moving Obstacle**: requires timing

## Levels

### Level 1: The Gateway
- Tutorial area
- 3 light roadblocks
- Teaches basic driving and ramming
- Convoy speed: slow
- Objective: Clear all 3 obstacles

### Level 2: Canyon Run
- Mix of light and reinforced obstacles
- Narrow canyon route
- Introduction to wrecking arm
- Boost pickups scattered

### Level 3: Ruin Ruins
- Sony Frontiers aesthetic - ancient ruins
- Moving obstacles, patrolling robots
- Power charge introduction
- Higher convoy speed

### Level 4: Green Hill Speed
- Classic Sonic reference route
- Multiple path options
- All obstacle types combined

### Level 5: Cyber Ruin climax
- Final challenge before ending
- Complex obstacle combination
- Time pressure high

### Level 6: THE LAST CONVOY (Final)
- Maximum difficulty
- All obstacle types, moving elements
- Single chance - no checkpoints
- Beating this plays ending scene

## Visual Style Guidelines

### Environment
- Large open zones with natural boundaries
- Cyber ruin structures (Sony Frontiers style)
- Golden ring decorative elements
- Atmospheric lighting with sun shafts
- Rubble piles where obstacles were destroyed

### Vehicle
- Powerful demolition truck/vehicle
- Wrecking arm visible on front
- Boost meter visual (glowing bar)
- Strain indicator (visual cue)

### Obstacles
- Light Roadblocks: wooden barriers, loose structures
- Reinforced Barriers: metal plating, concrete segments
- Solid Buildings: smaller structures
- Rubble: gray/brown debris

## Audio Guidelines
- Soundtrack: Sonic-inspired synth with atmospheric ambient
- Sound effects: Crunching metal, mechanical swings, boost whoosh
- Convoy audio: Engine rumble that grows louder as it approaches
- Clear demolition: Satisfying "whoosh/CRUNCH" sound
- Failed rram: Bounce sound, strain indicator

## Medal System
- **Bronze**: Clear all obstacles, score > 60% of max possible
- **Silver**: Clear all obstacles with chain bonus, score > 80% of max possible
- **Gold**: Perfect clear with maximum chains, 100% of max possible score
