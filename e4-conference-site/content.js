/* ============================================================
   E4 CONFERENCE: EVERYTHING THAT CHANGES LIVES IN THIS FILE
   To open registration, add a price and a Ticket Tailor link
   to each package below.
   ============================================================ */
window.E4 = {
  /* The next conference. */
  event: {
    dates: "March 19–20, 2027", month: "March 2027", days: ["19", "20"], weekdays: "Friday & Saturday",
    start: "2027-03-19", end: "2027-03-20",
    venue: "Evergreen Missionary Baptist Church", street: "408 West MacArthur Boulevard", city: "Oakland, California 94609"
  },
  /* The three registration packages. Add a price and paste the
     Ticket Tailor link; the button then goes straight to checkout. */
  packages: [
    { name: "Concert", text: "Just the live concert on the final night.", items: ["Closing live concert", "General seating"], price: "", link: "" },
    { name: "Conference", text: "The daytime classes and evening services.", items: ["Evening services", "Workshops and classes", "Mentorship and networking"], price: "", link: "" },
    { name: "Full weekend", text: "Everything, with the best concert seats.", items: ["Everything in the Conference package", "Closing live concert", "VIP concert seating"], price: "", link: "", highlight: true }
  ],
  /* Other editions. Fill in city, date and venue when confirmed. */
  editions: [
    { name: "Regional conference", kind: "Closer to home", city: "", date: "", venue: "", tickets: "", tiers: [] },
    { name: "International conference", kind: "Beyond the United States", city: "", date: "", venue: "", tickets: "", tiers: [] }
  ],
  history: [
    { year: "2004", place: "The beginning", text: "Kim Burrell establishes the Ephesians 4 Conference." },
    { year: "2011", place: "Richmond, Virginia", when: "December 1–3", at: "Hope Christian Ministries", text: "Day seminars, night sessions and a live recording on the closing Saturday." },
    { year: "2012", place: "Montgomery, Alabama", when: "May 3–5", at: "New Life COGIC", text: "A Friday night musical joins the program.", guests: ["John P. Kee"] },
    { year: "2013", place: "Houston, Texas", when: "December 5–7", text: "The conference comes to Kim\u2019s hometown.", guests: ["Tasha Cobbs", "Vanessa Bell Armstrong", "J. Moss", "Jonathan Nelson", "Hart Ramsey", "Joyce Rodgers"] },
    { year: "2016", place: "Miami, Florida", when: "August 9–12", text: "Three days of workshops, an artist critique panel and a live recording on the final night.", guests: ["Tye Tribbett", "Donald Lawrence", "Chrisette Michele", "Robert Glasper", "Hart Ramsey"] },
    { year: "2017", place: "Decatur, Georgia", when: "August 2–5", text: "The Miami recording is released during the conference." },
    { year: "2026", place: "Toledo, Ohio", when: "April 16–18", at: "Compassion at Calvary", text: "Evening services, a full day of workshops and a closing concert with the conference and youth choirs.", guests: ["Twinkie Clark", "Jonathan McReynolds", "Tim Bowman Jr.", "Jason Clayborn", "Lisa Page Brooks", "Bishop Pat McKinstry", "Pastor Tolan Morgan"] },
    { year: "2026", place: "Waterloo, Iowa", when: "October 29–31", at: "Antioch Baptist Church", text: "The Midwest Regional: The Red Carpet Experience." },
    { year: "2027", place: "Oakland, California", when: "March 19–20", at: "Evergreen Missionary Baptist Church", text: "The next conference. Register on this site." }
  ],
  /* Past conference videos, newest first. "id" is a YouTube video.
     "clips" is a list of Instagram reels: the code after /reel/ in the link. */
  films: [
    { year: "2026", title: "Toledo, Ohio", bg: "#48212E", ink: "#F4EFE8", clips: [
      { ig: "DXXKtmNjZo4", title: "Kim Burrell & Twinkie Clark" },
      { ig: "DXWybofBKdE", title: "The Williams Singers" },
      { ig: "DXZoWPZDW82", title: "The choirs" },
      { ig: "DXaW4B3Daw0", title: "Jonathan Dunn" },
      { ig: "DXdGijdDZ9u", title: "Tim Bowman Jr. & Faith City Music" }
    ] },
    { id: "CSZbulIH5_U", year: "2016", title: "The road to Miami", sub: "Pre-concert at Upper Room Ministries", bg: "#CBBBA4", ink: "#48212E" },
    { id: "Mk8fEYpIvQY", year: "2013", title: "The Houston invitation", sub: "The official promo for the 2013 conference", bg: "#F4EFE8", ink: "#48212E" },
    { id: "29pBP5J5hSQ", year: "2011", title: "The Richmond recording", sub: "Interview with Kim Burrell and Asaph Ward", bg: "#39283F", ink: "#F4EFE8" }
  ]
};
