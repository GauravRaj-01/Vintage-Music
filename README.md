# 📻 Baarishein Aur Chai — Vintage Radio

A nostalgic, retro-inspired web radio music player built with **React**, **TypeScript**, and **Vite**. The project recreates the look and feel of a mid-20th-century wooden valve radio with interactive tuning controls, mechanical buttons, album artwork, ambient effects, and responsive layouts.

---

## ✨ Features

* **📻 Vintage Chassis UI**
  Handcrafted retro skeuomorphic design inspired by classic wooden valve radios, with mechanical push buttons, rotary controls, and a warm vintage aesthetic.

* **📡 Interactive Analog Tuner**
  A realistic frequency-dial interface that follows the currently playing track and supports click-to-seek playback.

* **🔊 Rotary Volume Knob**
  Interactive volume control with mouse and touch-based rotation.

* **📁 Custom Music Uploads**

  * Upload an entire local music folder.
  * Supports `.mp3`, `.wav`, `.flac`, `.ogg`, `.m4a`, and `.aac`.
  * Tracks are automatically added to the playlist and shuffled.

* **🖼️ Custom Cover Artwork**
  Upload and dynamically replace the radio's framed album artwork.

* **🔀 Automatic Playlist Shuffling**
  Uses a Fisher-Yates shuffle to randomize the playback queue.

* **📱 Responsive Design**
  Designed for desktop, tablet, and mobile screens with responsive media queries and dynamic viewport sizing.

* **🌅 Vintage Visual Atmosphere**
  Includes scenic artwork, warm colors, shadows, textures, and vignette effects to create an immersive retro-radio experience.

---

## 🛠️ Tech Stack

* **Framework:** React 19
* **Language:** TypeScript
* **Bundler:** Vite
* **Styling:** CSS
* **Fonts:** Great Vibes, Montserrat, Oswald, Share Tech Mono

---

## 📁 Project Structure

```text
vintage-radio/
├── node_modules/
│
├── public/
│   ├── images/
│   │   ├── favi.svg
│   │   ├── img1.jpeg
│   │   ├── img2.jpeg
│   │   ├── scenery.png
│   │   └── scenery1.png
│   │
│   ├── songs/
│   │   └── # Default / local audio tracks
│   │
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── VintageRadio.css
│   └── VintageRadio.tsx
│
├── .gitignore
├── .oxlintrc.json
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/GauravRaj-01/Vintage-Music.git
cd vintage-radio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will provide a local development URL in the terminal.

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

---

## 🎵 Adding Music

Place your default audio files inside:

```text
public/songs/
```

The application can also load music dynamically through the folder-upload functionality.

Supported formats:

```text
.mp3
.wav
.flac
.ogg
.m4a
.aac
```

---

## 🖼️ Customizing Artwork

The default visual assets are stored in:

```text
public/images/
```

The project currently includes:

* `scenery.png` — Background scenery artwork
* `scenery1.png` — Default radio artwork
* `img1.jpeg` — Additional image asset
* `img2.jpeg` — Additional image asset
* `favi.svg` — Image/favicon asset

You can replace these files with your own artwork while keeping the same filenames, or update their references inside the React/CSS files.

---

## 🎛️ Main Components

### `VintageRadio.tsx`

Contains the primary radio functionality, including:

* Audio playback
* Playlist management
* Track progress
* Seeking
* Volume control
* Playlist shuffling
* Music-folder uploads
* Cover-art uploads
* Interactive radio controls

### `VintageRadio.css`

Contains the main visual implementation:

* Vintage radio chassis
* Wooden textures
* Tuner dial
* Rotary controls
* Buttons
* Album-art frame
* Animations
* Shadows and lighting
* Responsive layouts

### `App.tsx`

Acts as the root React application component and mounts the Vintage Radio experience.

### `main.tsx`

Initializes the React application and renders it into the HTML document.

---

## 📱 Responsive Design

The interface is designed to maintain the radio's proportions and usability across different screen sizes.

Responsive behavior includes:

* Desktop layouts
* Tablet adjustments
* Mobile-friendly controls
* Dynamic viewport height using `100dvh`
* Touch-friendly interactive controls
* Adaptive typography and spacing

---

## 🎨 Design Philosophy

**Baarishein Aur Chai** combines the warmth of old-school radio hardware with the convenience of a modern browser-based music player.

The visual direction focuses on:

> **Warm wood • Analog controls • Rainy evenings • Chai • Old melodies • Nostalgia**

The goal is to make listening to music feel less like using a media player and more like sitting beside an old radio on a quiet evening.

---

## 📄 License

This project is distributed under the license included in the repository's `LICENSE` file.

---

## ❤️ Baarishein Aur Chai

*Turn the dial. Pour the chai. Let the music play.* 📻☕🎶
