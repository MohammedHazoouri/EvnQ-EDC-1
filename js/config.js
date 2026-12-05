/* ============================================================
   ♥  YOUR LOVE STORY — THIS IS THE ONLY FILE YOU NEED TO EDIT
   ============================================================
   • Anything in [SQUARE BRACKETS] is a placeholder. Replace it,
     brackets included. Unfilled ones glow gold on the website.
   • {hisName}, {favoritePlace} etc. insert a value from the top
     list, so you only type it once.
   • Keep the quotes and commas. Use \n\n for a new paragraph.
   • Photos: put files in assets/photos/ and write the path,
     e.g. photo: "assets/photos/january.jpg"  ("" = placeholder)
   ============================================================ */

const loveStory = {
  /* ---------- 1. THE BASICS ---------- */
  herName: "ROSE",
  hisName: "HAMZA",
  nickname: "My Favorite Person",
  anniversary: "31/10/2026",   // write as YYYY-MM-DD to switch on the day counter
  year: "2026",
  favoriteSong: "[YOUR FAVORITE SONG]",
  mostPlayedSong: "[THE SONG YOU PLAYED THE MOST]",
  favoriteArtist: "[YOUR FAVORITE ARTIST]",
  specialEvent: "[YOUR MOST SPECIAL MEMORY]",
  firstMemory: "[YOUR FIRST MEMORY]",
  favoritePlace: "[YOUR FAVORITE PLACE TOGETHER]",
  funniestMemory: "[YOUR FUNNIEST MEMORY]",
  favoritePhrase: "[YOUR PRIVATE PHRASE]",
  biggestChallenge: "[A CHALLENGE YOU OVERCAME TOGETHER]",
  nextYearDream: "[YOUR DREAM FOR NEXT YEAR]",

  highlightPlaceholders: true,          // false = no gold highlight

  /* ---------- 2. WELCOME ---------- */
  welcome: {
    subtitle: "Another Christmas, another year of memories, and another thousand reasons to love you."
  },

  /* ---------- 3. OUR YEAR ---------- */
  yearIntro: "This year was never just 365 days. It was little moments I didn't know I'd keep, memories neither of us planned, laughter, long conversations, quiet ones, and love, showing up again and again.",
  counters: {
    numberOfMemories: "",               // e.g. "148". Blank = counts the timeline months you've filled in
    numberOfSongs: ""                   // e.g. "23".  Blank = counts the songs you've filled in
  },

  /* ---------- 4. TIMELINE (12 months) ---------- */
  months: [
    { month: "January",   kind: "Our first laugh of the year",  icon: "❄", memory: "[What made you both laugh in January?]",            feeling: "I want to remember exactly how that sounded.",       photo: "" },
    { month: "February",  kind: "A conversation that stayed",   icon: "✉", memory: "[A random talk that became unforgettable]",          feeling: "Some words stay long after the call ends.",          photo: "" },
    { month: "March",     kind: "A beautiful date",             icon: "✿", memory: "[Where you went and what you did]",                  feeling: "I would happily live that evening twice.",           photo: "" },
    { month: "April",     kind: "A spontaneous adventure",      icon: "✦", memory: "[The unplanned thing you did together]",             feeling: "No plan, just us, and that was enough.",             photo: "" },
    { month: "May",       kind: "A small gesture",              icon: "♥", memory: "[Something small he did that meant everything]",     feeling: "You may not have noticed. I did.",                   photo: "" },
    { month: "June",      kind: "A hard day we got through",    icon: "☂", memory: "[A difficult day and how you faced it]",             feeling: "It was lighter because you were there.",             photo: "" },
    { month: "July",      kind: "The moment I knew, again",     icon: "☀", memory: "[When you realized how much you love him]",          feeling: "I looked at you and simply knew.",                   photo: "" },
    { month: "August",    kind: "A day that became special",    icon: "✧", memory: "[An ordinary day that turned into a favorite]",      feeling: "Nothing big happened, and I still think about it.",  photo: "" },
    { month: "September", kind: "Our favorite place",           icon: "⌂", memory: "{favoritePlace} — [what happened there in September]", feeling: "Some places start to feel like they're ours.",     photo: "" },
    { month: "October",   kind: "The funny one",                icon: "☺", memory: "{funniestMemory}",                                   feeling: "I'm still not over it.",                             photo: "" },
    { month: "November",  kind: "Something I'm grateful for",   icon: "❦", memory: "[A moment you felt truly thankful for him]",         feeling: "I don't say thank you enough.",                      photo: "" },
    { month: "December",  kind: "Christmas, with you",          icon: "🎄", memory: "[Your December memory so far]",                      feeling: "The lights are pretty. You're my favorite part.",    photo: "" }
  ],

  /* ---------- 5. MUSIC ----------
     url: paste a Spotify / YouTube / Apple Music link ("" = YouTube search once the title is filled in)
     cover: "assets/photos/cover1.jpg"   audio: "assets/audio/our-song.mp3" (only files you may use) */
  songs: [
    { label: "Our favorite song",                  title: "{favoriteSong}",            artist: "[ARTIST]",         note: "[Why this one is ours]",                       url: "", cover: "", audio: "" },
    { label: "The one we played the most",         title: "{mostPlayedSong}",          artist: "[ARTIST]",         note: "[When you kept replaying it]",                 url: "", cover: "", audio: "" },
    { label: "A song that reminds me of you",      title: "[SONG TITLE]",              artist: "[ARTIST]",         note: "[What in it sounds like him]",                 url: "", cover: "", audio: "" },
    { label: "A song that reminds you of me",      title: "[SONG TITLE]",              artist: "[ARTIST]",         note: "[What he said about it]",                      url: "", cover: "", audio: "" },
    { label: "Our favorite artist",                title: "[A FAVORITE TRACK]",        artist: "{favoriteArtist}", note: "[Why this artist belongs to the two of you]",  url: "", cover: "", audio: "" },
    { label: "The song of our most special memory", title: "[SONG TITLE]",             artist: "[ARTIST]",         note: "[How it connects to that day]",                url: "", cover: "", audio: "" }
  ],

  /* ---------- 6. THE SPECIAL MOMENT ---------- */
  moment: {
    title: "{specialEvent}",
    date: "[THE DATE IT HAPPENED]",
    photo: "",
    memory: "[Tell the whole memory in your own words. Where were you? What do you see first when you close your eyes?]",
    details: [
      { heading: "What happened",          text: "[Describe what happened]" },
      { heading: "What made it special",   text: "[The detail that made it different from any other day]" },
      { heading: "How I felt",             text: "[What you were feeling in that moment]" },
      { heading: "Why I'll never forget it", text: "[The reason it stays with you]" }
    ],
    secret: "I never told you this properly: [something you felt that day and kept to yourself].\n\nI think about it more than you know, {hisName}."
  },

  /* ---------- 7. LITTLE THINGS ---------- */
  littleThings: [
    { icon: "☺", title: "The way you laugh",                 text: "[Describe his laugh and what it does to you]" },
    { icon: "♪", title: "The way you say my name",           text: "[How it sounds when he says it]" },
    { icon: "☾", title: "Your sleepy voice",                 text: "[What he says when he's half asleep]" },
    { icon: "✉", title: "Your random messages",              text: "[A random message of his you loved]" },
    { icon: "◉", title: "The way you look at me",            text: "[When you catch him looking]" },
    { icon: "❝", title: "Your favorite expressions",         text: "[The words he always uses]" },
    { icon: "∞", title: "Your little habits",                text: "[A habit of his you secretly adore]" },
    { icon: "✦", title: "How you make ordinary days special", text: "[An example of an ordinary day he changed]" },
    { icon: "♥", title: "The way you comfort me",            text: "[What he does when you're not okay]" },
    { icon: "❄", title: "Things you do without realizing",   text: "[Something he doesn't know you notice]" }
  ],

  /* ---------- 8. OUR PRIVATE WORLD ---------- */
  world: [
    { icon: "😄", title: "Our private joke",          teaser: "[The joke's name]",        note: "[How it started and why it's still funny]" },
    { icon: "🏷", title: "Our nicknames",             teaser: "[Your favorite nicknames]", note: "[Who calls whom what, and where it came from]" },
    { icon: "💬", title: "Our special phrase",        teaser: "{favoritePhrase}",         note: "[What it really means between you]" },
    { icon: "🙃", title: "The great misunderstanding", teaser: "[What got mixed up]",      note: "[The whole story]" },
    { icon: "🎲", title: "Things we love doing",      teaser: "[Your shared activity]",    note: "[Why it's your thing]" },
    { icon: "🕯", title: "Our little tradition",       teaser: "[Your tradition]",          note: "[When you do it and how it began]" },
    { icon: "📍", title: "Our place",                 teaser: "{favoritePlace}",          note: "[Why it feels like yours]" },
    { icon: "🔒", title: "Nobody else would get it",  teaser: "[That one thing]",          note: "[Explain it, just for him]" }
  ],

  /* ---------- 9. PHOTOS ---------- */
  photos: [
    { category: "Our favorite picture",          src: "", caption: "[Handwritten caption]", memory: "[The story behind this photo]" },
    { category: "Our funniest picture",          src: "", caption: "[Handwritten caption]", memory: "{funniestMemory}" },
    { category: "Our sweetest moment",           src: "", caption: "[Handwritten caption]", memory: "[Why this one is so sweet]" },
    { category: "A random day that became special", src: "", caption: "[Handwritten caption]", memory: "[What happened that day]" },
    { category: "A picture that reminds me of you", src: "", caption: "[Handwritten caption]", memory: "[Why it makes you think of him]" },
    { category: "Our favorite adventure",        src: "", caption: "[Handwritten caption]", memory: "[Where you went]" }
  ],

  /* ---------- 10. HARD DAYS ---------- */
  hardDays: [
    { title: "The difficult days",            text: "[A hard time, in gentle words]" },
    { title: "When we misunderstood",         text: "[What you both understand better now]" },
    { title: "The challenge we overcame",     text: "{biggestChallenge}" },
    { title: "When we held each other up",    text: "[How he supported you, or you him]" },
    { title: "What I learned about love",     text: "[Something this year taught you]" },
    { title: "How we grew stronger",          text: "[What is different, and better, now]" }
  ],
  hardClosing: "We don't have to be perfect. We only have to keep choosing each other, listening a little better, and growing in the same direction. I choose you, on the easy days and on the others.",

  /* ---------- 11. THE LETTER (each line in quotes is a paragraph) ---------- */
  letter: {
    greeting: "My dearest {hisName},",
    paragraphs: [
      "It's Christmas, and I wanted to give you something you couldn't find in a shop. So I sat down to tell you, properly, what this year with you has been.",
      "Thank you. For the time you gave me, for your patience, and for staying close when it would have been easier to be somewhere else. Having you in my life is something I don't want to take for granted.",
      "I notice the little things, even when I don't mention them. [One small thing he does that you're grateful for]. Things like that are how I know I'm cared for.",
      "When I look back on {year}, I keep returning to {specialEvent}. I think about {firstMemory} too, and I still laugh about {funniestMemory}. I wouldn't trade any of it.",
      "You made my year better. [Say how: what felt lighter, braver or happier because of him]. I'm more myself when I'm with you.",
      "For next year, I hope we get more time. I hope we get to {nextYearDream}. I hope we keep talking honestly, laughing at things nobody else finds funny, and taking care of each other.",
      "My Christmas wish for you is simple. I want you to feel rested, proud of how far you've come, and completely sure that you are loved. [A wish that is only for him]."
    ],
    closing: "Merry Christmas. I'm so glad it's you.",
    signature: "Yours, always,\n{herName}"
  },

  /* ---------- 12. NEXT YEAR ---------- */
  future: {
    cards: [
      { icon: "🧭", title: "Places we want to visit",    text: "[A city, a mountain, a café…]" },
      { icon: "🤝", title: "Things we want to do",       text: "[Something you want to try together]" },
      { icon: "📷", title: "Memories we want to make",   text: "[A moment you'd love to create]" },
      { icon: "🌟", title: "Our shared dream",           text: "{nextYearDream}" },
      { icon: "🎀", title: "My promise to you",          text: "[Your promise for next year]" }
    ],
    bucketList: [
      "[Adventure number one]",
      "[A place to go together]",
      "[Something to cook or make together]",
      "[A tradition to start]",
      "Take a photo together next Christmas"
    ],
    closing: "I don't need every day to be perfect. I just want more ordinary days with you."
  },

  /* ---------- 13. FINAL SURPRISE ---------- */
  finale: {
    heading: "Merry Christmas, my love.",
    message: "{hisName}, thank you for being my favorite part of this year.\n\nIf I could choose one gift for every Christmas to come, I would choose another year with you.\n\nI love you more than all the little moments that made this year unforgettable.",
    signoff: "With all my love,",
    name: "{herName}"
  }
};
