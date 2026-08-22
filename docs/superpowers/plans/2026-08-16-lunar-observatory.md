# FPLAYER Lunar Observatory Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild FPLAYER into a responsive dark Liquid Glass personal media application with live audio-reactive visualisation, working music/video controls, and a durable admin studio.

**Architecture:** Split persistence, audio analysis, scene rendering, and route views into focused modules. The UI reads a typed local data store, while the audio engine supplies real playback state and frequency data to the scene and player components.

**Tech Stack:** React 19, TypeScript, Vite, Canvas 2D, Web Audio API, HTMLAudioElement/HTMLVideoElement, Lucide, CSS custom properties.

## Global Constraints

- Preserve the dark-only Liquid Glass Lunar Observatory direction.
- Do not represent local analytics or local persistence as server data.
- Implement actual media state changes for every visible media control.
- Support keyboard navigation, reduced motion, desktop, tablet, and 390px mobile layouts.
- Do not add a heavy 3D or audio dependency where browser APIs suffice.

---

### Task 1: Establish typed data and persistence boundaries

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/storage.ts`
- Test: manual browser persistence smoke test

**Interfaces:**
- Produces `Track`, `VideoItem`, `AppSettings`, `ActivityEvent`, `readLocalState<T>()`, `writeLocalState<T>()`, and `seedLibrary`.

- [ ] **Step 1: Define stable media and state types**

```ts
export type Track = { id: string; title: string; artist: string; album: string; cover: string; audio: string; duration: string; mood: string; favorite?: boolean }
export type VideoItem = { id: string; title: string; creator: string; poster: string; src: string; duration: string; description: string }
```

- [ ] **Step 2: Add versioned local storage reads/writes**

```ts
export function readLocalState<T>(key: string, fallback: T): T { /* JSON parse with fallback */ }
export function writeLocalState<T>(key: string, value: T): void { /* versioned JSON write */ }
```

- [ ] **Step 3: Verify persistence**

Run: `pnpm run build`, then add a track in Panel, reload, and confirm it remains in the library.

### Task 2: Build the audio engine and analyser hook

**Files:**
- Create: `src/lib/audio-engine.ts`
- Create: `src/hooks/useAudioPlayer.ts`
- Test: browser playback and analyser state

**Interfaces:**
- Consumes `Track`.
- Produces `useAudioPlayer({ tracks })` with `toggle`, `next`, `previous`, `seek`, `setVolume`, `setLoop`, `setShuffle`, `frequency`, and `status`.

- [ ] **Step 1: Connect one media element to an AnalyserNode**

```ts
const context = new AudioContext()
const analyser = context.createAnalyser()
analyser.fftSize = 256
```

- [ ] **Step 2: Publish frame-safe bass/mid/treble values**

```ts
export type FrequencyFrame = { bass: number; mid: number; treble: number; energy: number }
```

- [ ] **Step 3: Verify media controls and real time progress**

Run: play a library track, seek to 50%, use next/previous, pause, and confirm native audio `currentTime`, `paused`, and UI state agree.

### Task 3: Build the ambient scene system

**Files:**
- Create: `src/components/scene/StarField.tsx`
- Create: `src/components/scene/LunarOrb.tsx`
- Create: `src/components/scene/AmbientScene.tsx`
- Create: `src/hooks/useParallax.ts`
- Modify: `src/styles.css`
- Test: desktop and mobile visual smoke tests

**Interfaces:**
- Consumes `FrequencyFrame`, `isPlaying`, `reducedMotion`.
- Produces the decorative scene layer without intercepting pointer events.

- [ ] **Step 1: Render seeded canvas stars over three depth layers**

```ts
<canvas aria-hidden="true" className="star-field" ref={canvasRef} />
```

- [ ] **Step 2: Add pointer/orientation offsets with clamped transforms**

```ts
const offset = { x: clamp(pointer.x * depth, -18, 18), y: clamp(pointer.y * depth, -18, 18) }
```

- [ ] **Step 3: Add lunar sphere rotation and analyser glow**

```ts
style={{ '--energy': frequency.energy, '--moon-rotation': `${rotation}deg` } as CSSProperties}
```

- [ ] **Step 4: Verify pointer parallax and reduced-motion state**

Run: move pointer across Home, toggle reduced motion, and ensure controls remain clickable and no canvas overflow appears at 390px.

### Task 4: Rebuild route views and shared Liquid Glass components

**Files:**
- Create: `src/components/ui/GlassSurface.tsx`
- Create: `src/components/player/NowPlaying.tsx`
- Create: `src/components/player/QueueDrawer.tsx`
- Create: `src/views/HomeView.tsx`
- Create: `src/views/MusicView.tsx`
- Create: `src/views/VideoView.tsx`
- Create: `src/views/StoryView.tsx`
- Modify: `src/App.tsx`, `src/styles.css`, `src/repair.css`, `src/overrides.css`
- Test: route and playback smoke tests

**Interfaces:**
- Consumes `useAudioPlayer` output and typed library state.
- Produces responsive `home`, `music`, `video`, and `story` routes.

- [ ] **Step 1: Replace absolute-position composition with route-level responsive grids**

```css
.route-shell { width:min(1180px, calc(100% - 32px)); margin:0 auto; }
@media (max-width: 680px) { .route-shell { width:min(100% - 20px, 560px); } }
```

- [ ] **Step 2: Implement all visible music controls against the audio hook**

```tsx
<button aria-label={isPlaying ? 'Pause' : 'Play'} onClick={toggle}>{isPlaying ? <Pause/> : <Play/>}</button>
```

- [ ] **Step 3: Implement custom video controls with resume position**

```ts
localStorage.setItem(`fplayer:video:${video.id}:time`, String(video.currentTime))
```

- [ ] **Step 4: Verify desktop plus mobile routes**

Run: Home -> Music -> select track -> queue -> Video -> play/seek/mute -> Story. Capture 1440px and 390px screenshots.

### Task 5: Rebuild Admin Studio with truthful state

**Files:**
- Create: `src/views/AdminPanel.tsx`
- Create: `src/components/panel/MediaForm.tsx`
- Create: `src/components/panel/SettingsPanel.tsx`
- Modify: `src/App.tsx`, `src/styles.css`
- Test: CRUD and settings flows

**Interfaces:**
- Consumes `tracks`, `videos`, `footer`, `settings`, persistence writers.
- Produces panel CRUD callbacks and toast/undo state.

- [ ] **Step 1: Build validated music/video create forms**

```ts
const safeUrl = (value: string) => /^https?:\/\//.test(value)
```

- [ ] **Step 2: Add edit/delete and session undo actions**

```tsx
setUndo({ label: track.title, restore: () => setTracks(previousTracks) })
```

- [ ] **Step 3: Add preference controls**

```ts
type AppSettings = { reducedMotion: boolean; sceneQuality: 'cinematic' | 'balanced' | 'quiet' }
```

- [ ] **Step 4: Verify Panel workflow**

Run: log in; create/edit/delete/undo a music item and video item; edit footer; change reduced motion; reload; verify persistence.

### Task 6: Polish, validate, and publish

**Files:**
- Modify: affected source files only
- Test: build and browser smoke suite

**Interfaces:**
- Consumes all completed modules.
- Produces a release-ready Vite bundle and live MiniUp publish.

- [ ] **Step 1: Run static build**

Run: `pnpm run build`
Expected: TypeScript and Vite complete with exit code 0.

- [ ] **Step 2: Run visual and functional QA**

Run: Browser route checks at desktop and 390px; inspect console; test audio/video/panel routes and persistence.

- [ ] **Step 3: Compare final screenshot to Lunar Observatory spec**

Check: liquid glass hierarchy, moon, stars/parallax, active playback reactions, no clipped content, and no mobile overflow.

- [ ] **Step 4: Publish only if QA passes**

Run: publish the validated static app through MiniUp; then load the public URL and repeat the Home, Music, Video, and Panel smoke flow.
