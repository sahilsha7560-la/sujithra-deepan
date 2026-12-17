/* ============================================================
   WEDDING CONFIGURATION — edit wedding details here.
   ------------------------------------------------------------
   Every piece of text marked with data-cfg="…" in index.html is
   filled in from this object when the page loads, so this file is
   the single source of truth. (index.html carries the same text
   as a no-JavaScript fallback.)

   NOTE: Open Graph / WhatsApp tags in the <head> of index.html
   cannot be set by JavaScript (link-preview crawlers don't run
   scripts). If you change the domain, title or description,
   also update the <head> of index.html — see README.md.
   ============================================================ */
window.WEDDING_CONFIG = {

  siteUrl: 'https://sujithra-deepan.vercel.app/',

  couple: {
    /* The bride is always listed first.
       name     → used everywhere on the site
       fullName → used only in the Our Families section */
    bride: { name: 'Sujithra', fullName: 'Sujithra.S' },
    groom: { name: 'Deepan',   fullName: 'Deepan.K' }
  },

  /* ---- Wedding ceremony ---- */
  wedding: {
    dateLong:  'Sunday, 24 January 2027',
    dateShort: '24 January 2027',
    dateDots:  '24 · 01 · 2027',
    muhurtham: '10:30 AM – 11:30 AM',
    /* Countdown target — ISO 8601 with the India offset (Asia/Kolkata, UTC+05:30) */
    countdownTarget: '2027-01-24T10:30:00+05:30'
  },

  venue: {
    name:      'Sree Pavithra Kalyanamandapam',
    placeFull: 'Thrippalur, Alathur, Palakkad, Kerala',
    placeShort:'Thrippalur, Alathur',
    /* Google Maps short link — resolves to "Sree Pavithra Kalyana Mandapam", Alathur */
    mapUrl:    'https://maps.app.goo.gl/2swGpaMHqriiJAJNA?g_st=aw'
  },

  /* ---- Wedding reception ---- */
  reception: {
    dateLong:  'Monday, 25 January 2027',
    dateShort: '25 January 2027',
    time:      '4:00 PM – 8:00 PM',
    countdownTarget: '2027-01-25T16:00:00+05:30',
    venue: {
      name:      'Vyapara Bhavan Auditorium',
      placeFull: 'Nilambur, Kerala',
      placeShort:'Nilambur',
      mapUrl:    'https://share.google/bZ1jWWgxvtz8rqwLM'
    }
  },

  /* Family details are taken from the printed invitation card. */
  families: {
    bride: {
      relation: 'Daughter of',
      parents:  ['Mr. Sundaran S.', 'Mrs. Devi C.'],
      address:  ['Sowparnika', 'Maruthankad', 'Vanur, Alathur', 'Palakkad']
    },
    groom: {
      relation: 'Son of',
      parents:  ['Late Chandran K.', 'Mrs. Sujatha P. K.'],
      address:  ['Kaithakkal House', 'Chakkalakuth', 'Nilambur']
    },
    complimentsFrom: 'Senthilkumar, Sunitha, Amit Sen, Akshit Sen, Dhanya K., Radhakrishnan P. R. & Diya Krishna'
  },

  rsvp: {
    /* Paste your Google Apps Script Web App URL here (ends in /exec).
       Leave empty ('') and the form is shown as "awaiting setup"
       and will NOT pretend to accept responses. See README.md. */
    endpoint: 'https://script.google.com/macros/s/AKfycbyFbQmgFsQnNPHqi8qAUrli3U9ppdW6jHgAvMYiCb6AZ1jj_dCi4XwlslweMfZ-R8om/exec',
    maxGuests: 10
  },

  music: {
    /* Place the supplied track at this path. If the file is missing,
       the music button simply stays hidden. */
    src: 'assets/audio/sita-kalyanam_dqs967mG.mp3',
    volume: 0.45,          // 0–1 background level
    fadeInSeconds: 1,
    fadeOutSeconds: 1.8,
    loop: true,            // gentle loop: fades out, short pause, fades back in from 0:00
    loopGapSeconds: 1.5
  }
};
