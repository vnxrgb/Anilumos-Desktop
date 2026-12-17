# AniLumos Desktop

Windows-first Electron preview inspired by the Android and TV editions of [AniLumos](https://github.com/vnxrgb/Anilumos). Based on the design of AniLumos, itself based on AniLife. Original AniLumos logo retained. GPL-3.0.

## Run and build

Install Node.js 24, then run:

    npm install
    npm test
    npm start

Windows installers: npm run dist:win. The Windows preview GitHub Actions workflow builds unsigned x64 installer and portable executables. Download the artifact only from a successful run.

## Included

Live AniList anime/manga catalogue, trending and popular shelves, title search and details; local list and progress; light, dark and AMOLED themes; local/direct authorized HTTPS video playback with HLS, subtitle import, sleep timer, speed, fullscreen and ambient lighting; local image reader with RTL/LTR/webtoon, zoom and page slider; journal and desktop JSON backup.

## Preview limitations

No automatic streaming or chapter provider integration, AniList/MAL account sync, Smart Downloads, Discord presence, Android backup compatibility, signed releases or auto-updates. Local video and image selections are session-only. Remote playback depends on codecs, authorization and CORS. Catalogue artwork and data are supplied by AniList. No media is bundled. Use only media you have permission to access.

## Test checklist

- Launch and resize at 1280×720 and 1920×1080; check each theme and navigation.
- Browse/search anime and manga; open details and save a title; restart and verify progress.
- Open an authorized MP4/WebM/HLS source; test subtitles, fullscreen, speed, sleep and ambient glow.
- Open numbered chapter images; test direction, keyboard arrows, slider and webtoon mode.
- Create a journal note, export backup, restore and verify settings and progress.
- Test offline launch, catalogue failure and retry.
- Report GPU/codec issues with Windows version, device and reproduction steps.
