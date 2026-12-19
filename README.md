# Jasvanth Turns One

A responsive React birthday keepsake with a 30-second welcome screen, twinkling stars, and an automatically advancing photo slideshow.

## Add photos

1. Copy Jasvanth's image files into `public/upload/`.
2. List each filename in `public/upload/gallery.json`, for example:

   ```json
   [
     "jasvanth-01.jpg",
     "first-cake.png",
     "family.jpg"
   ]
   ```

3. Start the site and click **Start memories**, or wait 30 seconds for the slideshow to begin. Photos advance every 5.5 seconds. The slideshow has Pause and Welcome controls.

## Run locally

1. Install Node.js.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.

Change `START_DELAY` and `SLIDE_INTERVAL` near the top of `src/main.jsx` to tune the timings.
