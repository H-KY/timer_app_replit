# Design Guidelines: Dhairya Timer Game

## Design Approach
**Reference-Based Approach** - Drawing inspiration from meditation/mindfulness apps (Calm, Headspace) and modern game interfaces (Duolingo feedback patterns). Focus on serene aesthetics with impactful celebration moments.

## Core Design Principles
- **Zen Minimalism**: Clean, focused interface that promotes concentration
- **Progressive Revelation**: Dynamic backgrounds that guide the meditation/focus journey
- **Celebratory Feedback**: Distinct visual and auditory rewards for achievement levels
- **Accessibility**: High contrast, clear typography, keyboard-first interaction

## Color Palette

**Dark Mode (Primary)**
- Background Base: 220 15% 12% (deep indigo-gray)
- Surface: 220 15% 18% (elevated surface)
- Timer Display: 0 0% 98% (crisp white)
- Success Green: 142 76% 45% (vibrant emerald)
- Warning Amber: 38 92% 50% (warm gold)
- Motivational Blue: 217 91% 60% (serene sky)

**Dynamic Word Backgrounds**
- Use gradient overlays that shift hues as words progress
- Start: 0 70% 50% (red-anger) → End: 280 60% 50% (violet-delusion)
- Apply 40% opacity to keep timer readable

## Typography
- **Timer Display**: 'Orbitron' or 'Rajdhani' (monospace, futuristic) at 6rem-8rem weight 700
- **Feedback Messages**: 'Inter' or 'DM Sans' at 1.5rem-2rem weight 600
- **Word Display**: 'Poppins' at 4rem-5rem weight 300, uppercase with 0.2em letter-spacing
- **Controls**: 'Inter' at 1rem weight 500

## Layout System
**Spacing**: Tailwind units of 4, 8, 12, 16, 24 for consistent rhythm

**Main Layout**:
- Fullscreen centered design (100vh, 100vw)
- Timer: Center stage with 16-24 units vertical padding
- Word display: Absolute positioned behind timer with blur backdrop
- Controls: Bottom fixed at 8-12 units from edge
- Feedback overlay: Full-screen modal with backdrop blur

## Component Library

**Timer Display**
- 8rem font size with tabular numerals
- Glowing text-shadow effect (0 0 30px currentColor at 0.3 opacity)
- Flashing animation: Pulse between 100% and 60% opacity at 0.5s intervals
- Monospace for digit alignment

**Word Background**
- Animated fade transitions (500ms duration)
- Scale effect: Start 0.8 → End 1.0 over 200ms
- Blur backdrop filter: 12px for depth
- Gradient overlay matching word theme

**Control Buttons**
- Reset: Rounded-xl pill shape, p-4, with icon + text
- Visual: Outline style with backdrop-blur-md
- Hover: Scale 1.05 transform with brightness increase
- Space bar indicator: Ghost button showing "Press SPACE to start/pause"

**Feedback Overlays**
- **Success (Within 20ms)**: Emerald gradient backdrop with fireworks particle system
- **Near Success (Within 10ms)**: Golden confetti with radial burst pattern  
- **Motivational**: Soft blue pulse waves emanating from center
- All overlays: Backdrop blur 16px, fade-in 300ms

**Fireworks Animation**
- CSS/Canvas particle system with 12-16 bursts
- Colors: Match success theme (emerald, gold, white)
- Duration: 3-4 seconds with stagger effect
- Physics: Gravity simulation for falling particles

**Motivational Animation**
- Concentric ripple circles expanding from timer
- Opacity fade: 100% → 0% over 1.5s
- 4-5 waves with 200ms stagger

## Audio Integration
- **Victory Music**: Use Web Audio API with fade-in (200ms)
- **Motivational Music**: Soft ambient track at 70% volume
- **Spacebar Click**: Subtle tick sound for tactile feedback
- All audio: Crossfade transitions, no abrupt cuts

## Interaction States
- **Idle**: Pulsing "Start" indicator, words cycling slowly in background
- **Running**: Rapid word transitions (1s intervals), timer counting with smooth decimal animation
- **Paused**: Frozen timer with subtle opacity pulse, "Resume" indicator
- **Success**: Freeze timer with flash effect, overlay feedback, auto-reset after 5s

## Animations
**Use Sparingly**:
- Timer counting: Smooth number transitions (no jarring jumps)
- Word changes: Crossfade only (300ms)
- Success states: Bold fireworks/confetti (one-time celebration)
- Hover effects: Subtle scale transforms (1.02-1.05)

**Avoid**: Continuous background animations, rotating elements, excessive parallax

## Accessibility
- Keyboard navigation: Space (start/pause), Enter (reset alternative)
- Screen reader: Announce timer milestones, feedback messages
- Reduced motion: Disable particle effects, use fade transitions only
- Color contrast: WCAG AAA for timer display (21:1 ratio)
- Focus indicators: 2px solid ring with offset

## Critical Elements
- Timer must be readable against all 10 word backgrounds
- Decimal places always visible (.XX format)
- Clear visual distinction between 3 feedback states
- Immediate response to spacebar (<50ms latency)
- Reset button always accessible (not hidden in success state)