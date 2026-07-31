/* ────────────────────────────────────────────────────────────────
   EVERYTHING YOU MIGHT WANT TO CHANGE LIVES IN THIS ONE FILE.
   Edit the text between the quotes, save, refresh the page.
   ──────────────────────────────────────────────────────────────── */

window.LOVE_CONFIG = {

  /* ── scene 1 · the award ─────────────────────────────────────── */
  awardSubtitle: 'this award is presented to:',
  awardTitle: 'BEST GIRLFRIEND AWARD',
  awardName: 'Unnati - Sunshine',
  awardMessage:
    'Of all the good things that have ever happened to me, you are far and away my favourite. ' +
    'Thank you for your patience, your chaos, your kindness — and for making even the most ' +
    'ordinary Tuesday feel like something worth remembering.',

  fromLine: 'a Girlfriend’s Day surprise from Shubham Mishra',

  /* ── scene 2 · reasons (up to 6 look best) ───────────────────── */
  reasons: [
    'The way you start laughing a little before the joke even lands',
    'How you remember the smallest things I say and then forget about',
    'That look you give me when you’re only pretending to be angry',
    'How you turn absolutely any random place into home',
    'The way you listen — fully, without ever rushing me',
    'That you chose me once, and then kept choosing me',
  ],

  /* ── scene 3 · the love jar (up to 7) ────────────────────────── */
  jarTitle: 'Everything I LOVE ABOUT You',
  jarHearts: [
    'your smile',
    'your hugs',
    'your eyes',
    'your voice',
    'how you care for me <3',
    'your dramatic texts',
    'that laugh',
  ],

  /* ── scene 4 · the song ──────────────────────────────────────── */
  musicTitle: 'Fell In Love',
  musicSubtitle: '“A song that reminds me of you”',
  // Paste the full YouTube link for the song here and the artwork is pulled in
  // automatically. Left empty, the card falls back to its own heart artwork.
  songUrl: '',

  /* ── scene 5 · the letter (types itself out) ─────────────────── */
  letterMessage:
    'To my Unnati,\n\n' +
    'Thank you for being my calm on the loud days, and my favourite noise on the quiet ones. ' +
    'Every ordinary day turns a little golden simply because you are somewhere in it.\n\n' +
    'Here’s to us — and to every memory we haven’t made yet.\n\n' +
    '— Shubham',

  /* ── scene 6 · memories ──────────────────────────────────────── */
  galleryTitle: 'Our Beautiful Memories',
  // Every photo in photos/ — the deck reshuffles into a random order each
  // time the page loads (and on replay), so it never plays the same twice.
  galleryPhotos: [
    'photos/WhatsApp Image 2026-08-01 at 3.16.10 AM (1).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.10 AM (2).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.10 AM.jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.11 AM (1).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.11 AM.jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.12 AM (1).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.12 AM (2).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.12 AM (3).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.16.12 AM.jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.17.03 AM (1).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.17.03 AM (2).jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.17.03 AM.jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.18.01 AM.jpeg',
    'photos/WhatsApp Image 2026-08-01 at 3.18.23 AM.jpeg',
  ],

  /* ── scene 7 · kisses ────────────────────────────────────────── */
  kissMessage: 'Tap anywhere to send a kiss 💋',

  /* ── scene 8 · closing ───────────────────────────────────────── */
  closingMessage: 'Happy Girlfriend’s Day, Unnati. I love you — today, tomorrow, and always.',
  signOff: 'made with love by Shubham Mishra',

  /* ── background music ────────────────────────────────────────── */
  // Drop your copy of the song into music/ named exactly this and it plays on
  // loop, fading in on the first tap. Any .mp3 / .m4a / .ogg works — just match
  // the filename here. Set to '' to turn background music off entirely.
  musicFile: 'music/fell-in-love.mp3',
};
