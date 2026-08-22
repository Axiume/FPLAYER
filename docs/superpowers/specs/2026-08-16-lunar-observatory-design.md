# FPLAYER Lunar Observatory Design

## Product intent

FPLAYER is a private, dark-mode media sanctuary for Fatemeh: a fully usable personal music, video, memory, and content-management application rather than a visual demo. The emotional centre is a living moon and a player that visibly comes alive with sound.

## Experience direction

- **Visual language:** deep charcoal-blue space, translucent liquid-glass surfaces, restrained violet and lunar-gold light, soft chromatic edge highlights, and generous negative space.
- **Scene:** a real-time CSS/Canvas lunar body rotates slowly above a multi-depth star field. Pointer movement (and mobile device orientation where permission is available) shifts the star layers and moon light direction.
- **Playback moment:** starting a track expands the artwork into a luminous orbital disc, fades in an analyser, accelerates stars slightly, energises the moon rim, and pulses rings/particles from live frequency bands. Pausing decelerates these effects gracefully.
- **Motion:** spring-like panel transitions, no abrupt scale jumps, a reduced-motion mode, and device-aware quality settings.

## Information architecture

1. **Home / Observatory** — living scene, current track, play controls, recently played, quick route controls, and contextual queue.
2. **Music / Library** — search, mood filter, favourites, selectable library rows, queue, and album detail.
3. **Video / Cinema** — custom video controls, playlist, mute, seek, fullscreen, and resume position in local storage.
4. **Story / Archive** — emotional memory cards, letter, and footer message.
5. **Panel / Studio** — authenticated workspace for media CRUD, footer editing, theme choice, activity history, and an honest local analytics overview.

## System architecture

- React + TypeScript + Vite stays as the host application.
- `src/lib/storage.ts` owns versioned local persistence, schema-safe reads, and media defaults. It provides durable local state now; its API boundary allows a backend adapter to replace it without changing UI modules.
- `src/lib/audio-engine.ts` owns the single HTML audio element, Web Audio analyser graph, frequency-band snapshots, and playback controls. It must gracefully fall back when autoplay/WebAudio are unavailable.
- `src/components/scene/*` owns pointer/orientation parallax, canvas stars, lunar rendering, and quality/reduced-motion state.
- Route views and panel modules are separated so interactive UI is no longer held in one monolithic component.

## Functional requirements

- Audio playback, pause, next/previous, volume, seek, queue, shuffle, loop, favourites, and keyboard support update real state.
- Audio visualisation uses `AnalyserNode` when audio can be decoded; visual feedback remains visually active but non-deceptive when unavailable.
- Video playback, seek, mute, fullscreen, playlist switching, and resume state are real HTML video operations.
- Media additions and edits validate URLs/files and persist locally. Deletions are confirmed and recoverable for the current session through an undo toast.
- Panel login remains private-client authentication until a server identity provider is connected; no secret is embedded beyond the requested demo credential.
- All app state exposes clear empty/error/loading feedback. Analytics is explicitly labelled local unless a server analytics provider is attached.

## Responsive and accessibility rules

- Desktop uses a full cinematic scene; tablet converts side controls to compact rails; mobile uses a stacked player sheet and a bottom navigation.
- No route may require hover to access a feature. Touch targets are at least 44px high/wide.
- Keyboard: Space toggles playback outside text fields, ArrowLeft/ArrowRight seek, M toggles mute, and Escape closes overlays.
- Respect `prefers-reduced-motion`; all custom motion can be reduced from Settings.
- Text/background contrast must remain readable over animated visual layers.

## Quality gate

- Test every route, panel tab, music and video action, persistence operation, keyboard route, local storage migration, desktop layout, and a 390px mobile layout.
- Check console errors/warnings and framework overlays.
- Compare the final browser screenshot with the approved Lunar Observatory direction. Do not deploy if primary content clips, controls are inert, or responsive layout overflows.
