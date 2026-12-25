# Ephesians 4 Conference website

Plain HTML, CSS and JavaScript. There is no build step.

## Put it online
1. Upload everything in this folder to a GitHub repository, with `index.html` at the top level.
2. In Netlify, add the site from that repository. Leave the build command and publish directory blank.
3. In Netlify, turn on form detection under Forms, then redeploy. The sign-up form is named `join`.

## Change content
Open `content.js`. It holds the event date and venue, the three packages, the other conferences, the history and guests, and the videos.

To open registration, add a `price` and a Ticket Tailor `link` to each package.

The date is also written in a few places in `index.html`. If it changes, search that file for `March 19`.

## Before launch
- Confirm package names, what they include and prices, then delete the "Draft:" note in `index.html`.
- Submit the sign-up form once and check that it arrives in Netlify.
- Tap each video.

## Credit
Oakland photo by David Corby, CC BY 2.5, color graded. Keep the credit in the footer.
