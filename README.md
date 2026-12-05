<div align="center">
  <img src="apps/web/public/favicon.svg" width="72" height="72" alt="" />
  <h1>Jadwal Sholat</h1>
  <p>Prayer times, Al-Qur'an, hadith, Asma'ul Husna and sunnah fasting, on the web and Android.</p>
  <p><a href="https://jdwshlt.ekel.dev">Open the website</a></p>
</div>

## Features

- Today's prayer times for your location, a countdown to the next prayer, the Hijri date and the full month, plus schedules and the Ramadan imsakiyah for 51 Indonesian cities
- Adzan reminders: the adzan plays on the web while the homepage is open, alarms that ring with the app closed on Android
- Al-Qur'an with audio from several reciters, transliteration, translation and tafsir, plus pages for well-known ayat such as Ayat Kursi
- Hadith by book and number, the 99 names of Allah, and sunnah fasting days from the [Puasa Sunnah API](https://puasasunnah.ekel.dev/swagger/index.html)
- Share a surah, an ayah or a hadith, and see the last loaded schedule offline
- Made for every age: adjustable text and Arabic sizes, light and dark themes, keyboard and screen reader support (targets WCAG 2.2 AA)

## Screenshots

| Prayer schedule | Sunnah fasting | Al-Qur'an library |
| :---: | :---: | :---: |
| ![Prayer schedule on desktop](/static/docs/desktop-prayer-schedule.png) | ![Sunnah fasting schedule on desktop](/static/docs/desktop-sunnah-fasting.png) | ![Al-Qur'an library on desktop](/static/docs/desktop-quran-library.png) |

| Prayer schedule | Sunnah fasting | Al-Qur'an reading |
| :---: | :---: | :---: |
| ![Prayer schedule on mobile](/static/docs/mobile-prayer-schedule.png) | ![Sunnah fasting schedule on mobile](/static/docs/mobile-sunnah-fasting.png) | ![Al-Qur'an reading on mobile](/static/docs/mobile-quran-reading.png) |

## Tech

The website is [Astro](https://astro.build) 7 with React islands, served as static files from Cloudflare Pages, styled with Tailwind CSS v4, shadcn/ui and [ReUI](https://reui.io). The Android app uses Expo, NativeWind and [React Native Reusables](https://reactnativereusables.com). Both share the code in `packages/core`. The monorepo runs on Bun and [moon](https://moonrepo.dev).

## Activity

![Repository activity](https://repobeats.axiom.co/api/embed/fdae03fe11b3e4d1ef0dec27555d7eb2b121bd5f.svg "Repobeats analytics image")

## Support

- [GitHub Sponsors](https://github.com/sponsors/haikelz)
- [Trakteer](https://trakteer.id/haikelz/tip)

Inspired by [islamiah.vercel.app](https://islamiah.vercel.app/). Released under the MIT license.
