---
title: "Impossible List"
description: "A living list of what Konrad Wright wants to do in life, the skills he wants to earn and the adventures he wants to take, plus the games he plays, the books he reads and the movies and shows he watches — designed to keep growing rather than get finished."
layout: "impossible-list"
updated: 2026-11-29
# Blank by default — uncomment to put a line under the H1 in the banner.
#lead: "Not a bucket list you complete — one you keep adding to. The idea (borrowed from Joel Runyon) is that the list should always outrun you."
groups:
  - label: "Life"
    items:
      - { text: "Graduate High School", done: true }
      - { text: "Hold a Six-Figured Salaried Job", done: true }
      - { text: "Find a life partner", done: true }
      - { text: "Propose", done: false }
      - { text: "Marry", done: false }
      - { text: "Own a Home", done: false }
      - { text: "Have a Kid", done: false }
  - label: "Skills"
    items:
      - { text: "Perform theater for a live audience", done: true }
      - { text: "Win an official tournament (Smash Bros. Melee)", done: true }
      - { text: "Get an accolade in my field", done: false }
      - { text: "Publish a book", done: false }
      - { text: "Learn an Instrument", done: false }
      - { text: "Build a Tiny Home", done: false }
  - label: "Quests"
    items:
      - { text: "Bungee Jump", done: true }
      - { text: "Sky Dive", done: true }
      - { text: "Zip-Line", done: true }
      - { text: "Cable Fall", done: true }
      - { text: "Canyon Swing", done: false }
      - { text: "Parasailing", done: false }
      - { text: "Shark Tank", done: false }
      - { text: "Marathon", done: false }
# Games — two Netflix-style rows, split by `console`: handhelds (GBC, GBA …)
# on "Handhelds/Mobile", everything else on "Console/PC" (the split lives in
# _default/impossible-list.html). Each row orders itself the way the books do:
# played games by rating (ties: the entry lower in this file wins), then
# unplayed in the order they're written here, most recommended first, so put
# a new game where it ranks. year = release year. cover → box art in
# assets/img/games/covers/<cover>.webp (the shelf); shot → screenshots in
# assets/img/games/<shot> plus -1, -2 … extras (the drawer carousel; a game
# without shots shows its cover there instead). blurb → your review; pitch →
# why the game is worth playing. With both, the drawer shows the review and a
# toggle to the pitch. goals → achievements I'm still chasing in a game I've
# played, a checklist in the drawer: - { text: "…", done: false }.
# current: true → what I'm playing right now: first on its
# shelf, outlined, with a "Playing" badge (books take it too, as "Reading").
# hours → how long the game takes to beat, roughly HowLongToBeat's main story
# (a guess for endless games). It feeds the shelf's overview
# (impossible-list/shelf-stats.html), which counts a played game as all of it.
games:
  label: "Games"
  items:
    - title: "Super Mario 64"
      hours: 12
      year: 1996
      console: "N64"
      done: true
      rating: 3.0
      cover: "super-mario-64"
      shot: "super-mario-64.webp"
      pitch: "Mario's leap into 3D wrote the rulebook for moving a character and a camera through open levels, all reached by jumping into the paintings of Peach's castle."
      blurb: "I can see the effect this had on later games, I never beat it as a kid, in fact, I never even got far. But it's beat and was extremely charming!"
    - title: "Diddy Kong Racing"
      hours: 10
      year: 1997
      console: "N64"
      done: true
      rating: 2.5
      cover: "diddy-kong-racing-64"
      shot: "diddy-kong-racing-64.webp"
      pitch: "Rare's kart racer with an adventure mode on top: an island hub, boss races, and a car, hovercraft or plane to pick on most tracks."
      blurb: "A nostalgic whimsical trip, but toon racing games have come a long way since then."
    - title: "The Legend of Zelda: Ocarina of Time"
      hours: 30
      year: 1998
      console: "N64"
      done: true
      rating: 4.0
      cover: "zelda-ocarina-of-time"
      shot: "zelda-ocarina-of-time.webp"
      pitch: "Link grows from forest kid to Hero of Time across a Hyrule built for 3D, with the lock-on targeting nearly every action game since has borrowed."
      blurb: "This was a defining moment in my childhood, and the exploring of Hyrule feels like a stroll through my favorite park. Felt bigger as a kid, but nothing wrong with a smaller world, things felt intentional."
    - title: "Pokémon Snap"
      hours: 5
      year: 1999
      console: "N64"
      done: true
      rating: 2.5
      cover: "pokemon-snap"
      shot: "pokemon-snap.webp"
      pitch: "An on-rails safari where the only tool is a camera: photograph wild Pokémon and Professor Oak grades each shot on pose, size and framing."
      blurb: "Nostalgia Trip on Wheels, all the small things came back to me so the rediscovery which was core to the gameplay was lost on the replay so I didn't get to sit with this game for long."
    - title: "Donkey Kong 64"
      hours: 31
      year: 1999
      console: "N64"
      done: true
      rating: 3.0
      cover: "donkey-kong-64"
      shot: "donkey-kong-64.webp"
      pitch: "Rare's sprawling 3D platformer: five playable Kongs, each with their own moves and colour-coded collectibles, across huge themed worlds."
      blurb: "WOW the Collectible Count was INSANE. Still the level design was peak, and DK Island feels like visiting a summer home you used to see as a kid."
    - title: "Kirby 64: The Crystal Shards"
      hours: 6
      year: 2000
      console: "N64"
      done: true
      rating: 2.5
      cover: "kirby-crystal-shards"
      shot: "kirby-crystal-shards.webp"
      pitch: "A 2.5D Kirby where any two copy abilities combine into a new one, hunting crystal shards across a storybook-bright world."
      blurb: "I'm not much of a side-scrolling platform guy, but the constant asking 'What does this combination do?' is really fun!"
    - title: "Sonic Adventure 2: Battle (Chao Garden)"
      hours: 15
      year: 2002
      console: "GCN"
      done: true
      rating: 3.0
      cover: "sonic-adventure-2-chao-garden"
      shot: "sonic-adventure-2-chao-garden.webp"
      pitch: "Between the hero and dark stories sits the Chao Garden: raise little creatures whose looks and stats change with the animals and fruit you give them, then race them."
      blurb: "The genetics and adorableness and the planning! It's such a small but polished gem in an already great game! There's an active hungry community waiting to see something like this take its place."
    - title: "Super Smash Bros. Melee"
      hours: 10
      year: 2001
      console: "GCN"
      done: true
      rating: 5.0
      cover: "super-smash-bros-melee"
      pitch: "Nintendo's all-star fighter, where the goal is to knock rivals off the stage rather than drain a health bar. Fast, deep and still played at tournaments more than twenty years on."
      blurb: "This game was formative to my upbringing. The stories of teenage hijinks, tournaments won, and friends made along the way makes this game more than just a game for me."
    - title: "The Legend of Zelda: The Wind Waker"
      hours: 37
      year: 2002
      console: "GCN"
      done: true
      rating: 3.5
      cover: "zelda-wind-waker"
      shot: "zelda-wind-waker.webp"
      pitch: "A cel-shaded Zelda on a drowned Hyrule: sail the Great Sea between islands, conduct the wind with a baton, and fight with some of the series' best animation."
      blurb: "Vast world with small compact islands. I'll admit, I used a little speed hack to get from point A to point B sometimes for the long sailing adventure. Still the story and charm puts this with the greats."
    - title: "Pokémon Sapphire"
      hours: 30
      year: 2003
      console: "GBA"
      done: true
      rating: 4.0
      cover: "pokemon-sapphire"
      shot: "pokemon-sapphire.webp"
      pitch: "Hoenn's debut brought abilities, natures and double battles, and a team plot over the seas that wakes Kyogre. The generation modern competitive Pokémon grew from."
      blurb: "My comfort zone for Pokémon games. Straightforward without the extra fluff. Good story, memorable additions, and a solid starter trio."
    - title: "Hamtaro: Ham-Ham Heartbreak"
      hours: 10
      year: 2003
      console: "GBA"
      done: true
      rating: 3.5
      cover: "hamtaro-heartbreak"
      shot: "hamtaro-heartbreak.webp"
      pitch: "Hamtaro learns Ham-Chat words and uses them as tools to fix the couples Spat has broken up. Cuter than it looks, and properly puzzly."
      blurb: "Honestly, for how childish it is, this has some of the best puzzles that actually got me to think and get stuck. It's pretty much a point-and-click adventure with some 'keys' that'll have you returning to previously unsolvable puzzles."
    - title: "Custom Robo"
      hours: 12
      year: 2004
      console: "GCN"
      done: true
      rating: 3.5
      cover: "custom-robo"
      shot: "custom-robo.webp"
      pitch: "Build a pocket-sized robo from guns, bombs, pods and legs, then fight in compact 3D arenas. A rookie-Commander story wraps a deep loadout game."
      blurb: "The battles are fun! Lots of expression in the customization and playstyles. Though I ended up cheesing most battles I could with high stun striking vanisher builds."
    - title: "The Legend of Zelda: The Minish Cap"
      hours: 15
      year: 2004
      console: "GBA"
      done: true
      rating: 4.0
      cover: "zelda-minish-cap"
      shot: "zelda-minish-cap.webp"
      pitch: "A talking cap shrinks Link to the size of the tiny Minish, turning puddles and bookshelves into dungeons. Short, dense and full of charm."
      blurb: "As someone who liked the Oracle series additions, this was a solid approach to how I like to engage with Zelda. Boiled down to its essence, this game nails it."
    - title: "Need for Speed: Most Wanted"
      hours: 20
      year: 2005
      console: "GCN"
      done: true
      rating: 3.5
      cover: "need-for-speed-most-wanted"
      shot: "need-for-speed-most-wanted.webp"
      pitch: "Climb Rockport's Blacklist of fifteen street racers while police chases escalate the more heat you earn. The cop pursuits are the star."
      blurb: "I'm not much of a racing sim kinda guy, but the story and the cop chases were peak power fantasy. This game dictated my dream sports car."
    - title: "Pokémon Mystery Dungeon: Red Rescue Team"
      hours: 25
      year: 2006
      console: "GBA"
      done: true
      rating: 3.0
      cover: "pokemon-mystery-dungeon-red"
      shot: "pokemon-mystery-dungeon-red.webp"
      pitch: "You wake up as a Pokémon, form a rescue team and dive into randomly built dungeons one turn at a time. A roguelike with a story that hits harder than you'd expect."
      blurb: "More of a nostalgia trip for me. The story is decent, and the gameplay was probably my first foray into tile-based dungeon crawls."
    - title: "Outer Wilds"
      hours: 18
      year: 2019
      console: "PC"
      done: false
      cover: "outer-wilds"
      shot: "outer-wilds.webp"
      pitch: "You wake up on a tiny wooden planet, take off in a rickety ship, and 22 minutes later the sun explodes. Then you wake up again. A space mystery where the only thing you keep between loops is what you've learned. Go in knowing as little as you can."
    - title: "The Legend of Zelda: Twilight Princess"
      hours: 40
      year: 2006
      console: "GCN"
      done: true
      rating: 4.0
      cover: "zelda-twilight-princess"
      shot: "zelda-twilight-princess.webp"
      pitch: "A darker, older Zelda: Link turns into a wolf in the Twilight Realm with the impish Midna on his back. Big dungeons and one of the series' best companions."
      blurb: "Twilight Princess has the most expressive sword fighting of any entry in the series. The collect-a-thon, though: I really couldn't be bothered with all the Poe Souls. I did get all the bugs and upgrades. Midna is the best of Navi and the King of Red Lions: important to the story and useful, not to mention beaming with character. I've also collected a small set of hilarious moments from naming Link \"my dude\"."
    - title: "Viva Piñata: Trouble in Paradise"
      hours: 25
      year: 2008
      console: "XBOX"
      done: true
      rating: 3.5
      cover: "viva-pinata-trouble-in-paradise"
      shot: "viva-pinata-trouble-in-paradise.webp"
      pitch: "Rare's garden sim: shape the land and plant the right things, and living piñatas move in, breed and squabble. The sequel adds desert and arctic trips for rare species."
      blurb: "Not a design pattern I see often — I'll call it attraction-based gameplay. You put effort into something to attract discovery to you. That's an underserved gaming niche, not to mention the aesthetic is charming as can be."
    - title: "The Elder Scrolls V: Skyrim"
      hours: 34
      year: 2016
      console: "XSX"
      done: true
      rating: 3.0
      cover: "skyrim"
      shot: "skyrim.webp"
      pitch: "An open world where you can walk toward any mountain and find a story on it. Dragons are back, you are the Dragonborn, and the rest is up to you."
      blurb: "This is a comfort game for me. When I want to just 'take a walk' digitally, this feels like walking around my old neighborhood. Over time some new things are added in, and it's fun to discover things I never saw before. I'm not huge into the modding scene — I appreciate it, but I like having the shared experience."
    - title: "Melvor Idle"
      hours: 150
      year: 2021
      console: "MOBILE"
      done: true
      rating: 3.5
      cover: "melvor-idle"
      shot: "melvor-idle.webp"
      pitch: "RuneScape boiled down to its skill grind: train woodcutting, fishing, combat and twenty-odd other skills from menus while the game keeps playing when you're away. Three expansions stretch it well past the base game."
      blurb: "As a RuneScape nerd, this game was a blast! I did time-skip the heck out of it though! Patience with idle games wasn't a skill I had then."
    - title: "Rumble Club"
      hours: 20
      year: 2024
      console: "MOBILE"
      done: true
      rating: 3.5
      cover: "rumble-club"
      shot: "rumble-club.webp"
      pitch: "A free physics brawler for up to 20 players: grab, punch and fling wobbly characters off the arena across game modes that rotate daily. Climb the all-time trophy leaderboard by winning rounds."
      blurb: "This was a fun game that I got on the ground floor of its release to play. It sorta consumed my life for a while there and I had to drop it to be a good adult."
    - title: "Bloons TD 6"
      hours: 40
      year: 2018
      console: "MOBILE"
      done: false
      current: true
      cover: "bloons-td-6"
      shot: "bloons-td-6.webp"
      pitch: "Monkeys versus balloons: build towers along the track, upgrade them down one of three paths, and pop every bloon before it gets through. Ninja Kiwi's tower defense is easy to pick up for a few rounds and goes very deep, with heroes, co-op and new maps added for years."
    - title: "The Legend of Zelda: Oracle of Ages"
      hours: 22
      year: 2001
      console: "GBC"
      done: false
      cover: "zelda-oracle-of-ages"
      pitch: "Capcom's puzzle-first Zelda: Link plays the Harp of Ages to jump between past and present and reshape Labrynna. Link it to Seasons for the true ending."
    - title: "The Legend of Zelda: Oracle of Seasons"
      hours: 20
      year: 2001
      console: "GBC"
      done: false
      cover: "zelda-oracle-of-seasons"
      pitch: "The action half of the Oracle pair: Link swings the Rod of Seasons to flip Holodrum between spring, summer, autumn and winter, opening paths each season blocks."
    - title: "Golden Sun"
      hours: 25
      year: 2001
      console: "GBA"
      done: false
      cover: "golden-sun"
      pitch: "Camelot's Game Boy Advance RPG, where Psynergy spells double as puzzle tools in dungeons and collectable Djinn reshape your party's classes. Continued in The Lost Age."
    - title: "Super Mario Sunshine"
      hours: 16
      year: 2002
      console: "GCN"
      done: false
      cover: "super-mario-sunshine"
      pitch: "Mario on holiday on Isle Delfino with FLUDD, a water pack that hovers, rockets and sprays away graffiti goop. Strange, tight, and full of secret levels."
    - title: "Old School RuneScape"
      hours: 500
      year: 2013
      console: "PC"
      done: true
      rating: 5.0
      cover: "old-school-runescape"
      pitch: "RuneScape as it was in 2007, kept alive and steered by player votes. Train skills, quest across Gielinor and take on bosses, in a world that still feels shared."
      blurb: "This game shaped who I am in a major part. I learned coding through some unconventional means with this game back when I was 7. It introduced me to my habit of problem solving with technology. On top of that, the memories and hours sunk into this game brings it a special place in my heart."
      goals:
        - { text: "Get a Max Cape", done: false }
        - { text: "Get a TzKal Slayer Helmet", done: false }
        - { text: "Get a Bloodhound Pet", done: false }
# Books — one Netflix-style row per shelf, covers clicking into the same
# drill-down as games. The page orders each row itself: read books by rating
# (ties: the entry lower in this file wins, so append new books at the bottom of
# their shelf), then unread in the order they're written here, most
# recommended first, so put a new book where it ranks. year = first
# publication (negative = BC). Covers live in assets/img/achievements/<cover>.<ext> (any
# raster type; -1, -2 … = extra carousel images).
# Getting covers: Open Library, which answers from Konrad's machine and the
# cloud workspace. Search openlibrary.org/search.json?title=…&author=… for the
# work's editions, then download covers.openlibrary.org/b/id/<cover id>-L.jpg
# (or /b/isbn/<isbn>-L.jpg?default=false when a work has no cover). Prefer
# English editions of one family (US or UK) across a series, look at every
# image before using it (some "covers" are title-page scans), save as WebP. rating → stars; status → a
# note shown instead; series → a progress checklist. A series book's own
# `pitch` shows as the drawer's carousel reaches its cover: with one image per
# book they pair up in order; with one extra image first (a box set), that
# first image keeps the entry's pitch. blurb → your review;
# pitch → why the book is worth reading. With both, the drawer shows the review
# and a toggle to the pitch. classic: true → the classic mark on the cover, for
# the foundational Greek, Roman and medieval books in the sense of
# /misc/writing/classical-inspiration/ (impossible-list/cover-card.html).
# Where I am with an entry (func/shelf-state.html works it out, and the cover's
# corner chip, the overview and the sort all follow it):
#   done: true → finished; with more: true, caught up on all that's out so far
#   state: started → partway, I mean to finish it (ellipsis chip)
#   state: following → keeping up with an ongoing show, but behind (arrows chip)
#   state: dropped → stopped and not going back (× chip; the rest leaves the totals)
#   seen → how much I got through, in the entry's length unit (pages, minutes),
#   for a started, following or dropped entry. A series works out its own state
#   from its parts' done flags (some done → started) unless state: says otherwise.
#   skip: true on a series part → a sequel I don't mean to get to: it leaves the
#   totals, and the series counts as done once every other part is.
# Ancient years are traditional, approximate dates.
# pages → the page count of a common edition, on the entry or on each book of
# a series. The shelf's overview (impossible-list/shelf-stats.html) turns pages
# into reading time at the shelf's wpm, with words-per-page fixed in that partial.
# wpm on a shelf → average adult silent reading speed from Brysbaert (2019):
# 260 for fiction, 238 for non-fiction.
books:
  label: "Books"
  shelves:
    - label: "For Pleasure"
      wpm: 260
      items:
        - title: "The Hobbit"
          pages: 310
          year: 1937
          done: true
          status: "Needs a re-read"
          cover: "hobbit"
          pitch: "Bilbo Baggins is hired as a burglar by thirteen dwarves and a wizard, and comes home changed. Tolkien's warm, funny adventure is the doorway to Middle-earth and still one of the best children's books ever written."
          blurb: "One of my favorite books as a kid, and I even went to the Shire in Matamata NZ. I actually had my first beer, 'Sobering Thought', in the Green Dragon Inn!"
        - title: "The Lord of the Rings"
          pages: 1178
          year: 1954
          done: true
          status: "Needs a re-read"
          cover: "lord-of-the-rings"
          pitch: "The foundation of modern fantasy: an ordinary hobbit carries the most dangerous object in the world across Middle-earth. Tolkien built whole languages and millennia of history behind it, and you feel that depth on every page."
          blurb: "I've re-watched this series probably 10-15 times and have gone on the NZ tour. I can do a mean Smeagol impression."
        - title: "The Da Vinci Code"
          pages: 489
          year: 2003
          done: false
          state: dropped
          seen: 279
          rating: 0.5
          cover: "da-vinci-code"
          pitch: "Short chapters, cliffhanger endings, a murder in the Louvre and a trail of codes through art history. A pure page-turner: take the history with a grain of salt and enjoy the puzzle hunt."
          blurb: "So far, we've got Indiana Jones without the athletics, which I like: I prefer cerebral books that run on wit rather than action. However, I'm fatigued by the trope of demonizing the Church, and getting the facts about Catholicism so sickeningly incorrect makes me doubt the rest of the research Dan Brown is so proud of. Chapter 55 is filled with falsehoods and heresy dressed as researched fact. Dropped at chapter 60."
        - title: "The Chronicles of Narnia"
          year: 1950
          done: false
          cover: "chronicles-of-narnia"
          pitch: "Four children step through a wardrobe into a land of talking animals, endless winter and a lion named Aslan. C.S. Lewis's seven short books are warm, full of wonder and easy to fall back into at any age."
          blurb: "You're never too old for a fairytale, and this series feels like grandad is reading you a bedtime story. It's comfort."
          series:
            - title: "The Lion, the Witch and the Wardrobe"
              pages: 208
              done: true
              pitch: "Four siblings step through a wardrobe into Narnia, frozen in the White Witch's endless winter, and meet Aslan, the lion who comes to end it."
            - title: "Prince Caspian"
              pages: 240
              done: true
              pitch: "The Pevensies are pulled back to Narnia centuries later to help young Prince Caspian win back a kingdom that has forgotten its talking beasts."
            - title: "The Voyage of the Dawn Treader"
              pages: 256
              done: true
              pitch: "Edmund, Lucy and their insufferable cousin Eustace sail with King Caspian toward the edge of the world. An island-hopping voyage, and the strangest of the seven."
            - title: "The Silver Chair"
              pages: 256
              done: false
              pitch: "Eustace and Jill Pole head into the wild north with Puddleglum, a gloomy Marsh-wiggle, to find a lost prince. The darkest book, with the funniest companion."
            - title: "The Horse and His Boy"
              pages: 240
              done: true
              pitch: "A runaway boy and a talking warhorse flee through Calormen toward Narnia and stumble on a plot to invade it. A standalone adventure set during the Pevensies' reign."
            - title: "The Magician's Nephew"
              pages: 208
              done: true
              pitch: "The origin story: Digory and Polly wake the witch Jadis in a dead world and watch Aslan sing Narnia into being. It also explains the lamppost."
            - title: "The Last Battle"
              pages: 224
              done: false
              pitch: "Narnia's last days: a false Aslan, a betrayed king and a final stand. The series closes on a door into something larger."
        - title: "The Silmarillion"
          pages: 386
          year: 1977
          done: false
          cover: "silmarillion"
          pitch: "The mythology behind The Lord of the Rings, edited by Christopher Tolkien after his father's death: the making of the world, the war over the Silmarils and the fall of Númenor. Read it like a history, not a novel, and Middle-earth gets much deeper."
        - title: "Project Hail Mary"
          pages: 476
          year: 2021
          done: false
          cover: "project-hail-mary"
          pitch: "A science teacher wakes up alone on a spaceship with no memory of how he got there, and has to work out how to save Earth from a microbe that is dimming the sun. Andy Weir at his best: real problem-solving, a lot of jokes and a surprisingly moving story."
        - title: "Dark Matter"
          pages: 342
          year: 2016
          done: false
          cover: "dark-matter"
          pitch: "A physics professor is knocked out on the walk home and wakes up in a life where he never married his wife or had their son, and became a famous scientist instead. Blake Crouch's fast multiverse thriller about the road not taken; Apple TV+ adapted it in 2024."
        # Page counts: common US paperbacks, approximate (editions vary a lot).
        - title: "The Realm of the Elderlings"
          year: 1995
          done: false
          cover: "realm-of-the-elderlings"
          pitch: "Sixteen books in one world, read in publication order. FitzChivalry Farseer, a king's bastard trained as an assassin, narrates the Farseer, Tawny Man and Fitz and the Fool trilogies, while the Liveship Traders and Rain Wild books widen the map with talking ships and dragons. Robin Hobb writes slow, character-first fantasy that hurts in the best way, and it's often called the best long series in the genre."
          series:
            - title: "Assassin's Apprentice"
              pages: 435
              done: false
              pitch: "Fitz, a royal bastard, grows up in the stables of Buckkeep and is quietly trained as the king's assassin, while raiders from the sea start leaving whole towns hollowed out."
            - title: "Royal Assassin"
              pages: 675
              done: false
              pitch: "Back at court as the Red-Ship raids grow worse, Fitz is caught between his oath to the king and the life he wants for himself, and the throne's politics turn deadly."
            - title: "Assassin's Quest"
              pages: 757
              done: false
              pitch: "Fitz sets out across the Six Duchies and into the Mountain Kingdom on a journey that will decide what becomes of the realm. The Farseer trilogy's ending."
            - title: "Ship of Magic"
              pages: 880
              done: false
              pitch: "A new coast and a new cast. In Bingtown, old trading families sail liveships, hulls of wizardwood that slowly wake into thinking, talking ships, and the Vestrits' ship is about to wake."
            - title: "The Mad Ship"
              pages: 906
              done: false
              pitch: "The Vestrits fight to keep their family and their ship together as pirates, slavers and a ship haunted by its own past pull Bingtown toward war."
            - title: "Ship of Destiny"
              pages: 789
              done: false
              pitch: "The Liveship Traders' threads come together, and the oldest secrets of the liveships surface. The trilogy's ending."
            - title: "Fool's Errand"
              pages: 661
              done: false
              pitch: "Fifteen years on, Fitz lives as a hermit, until an old friend comes to his door and the Farseers need him to find a missing prince."
            - title: "Golden Fool"
              pages: 709
              done: false
              pitch: "Fitz goes back to Buckkeep under another name as the court prepares for a royal betrothal, and old loyalties start to strain."
            - title: "Fool's Fate"
              pages: 914
              done: false
              pitch: "A voyage north to the island of Aslevjal and a quest that tests every bond Fitz has. The Tawny Man trilogy's ending."
            - title: "Dragon Keeper"
              pages: 472
              done: false
              pitch: "Back in the Rain Wilds, a clutch of stunted, half-formed dragons hatches, and a band of outcast keepers has to lead them upriver to look for a lost Elderling city."
            - title: "Dragon Haven"
              pages: 472
              done: false
              pitch: "The dragons and their keepers push up the Rain Wild River through floods and hunger, while traders back home scheme to sell dragon parts."
            - title: "City of Dragons"
              pages: 352
              done: false
              pitch: "The expedition finds what it set out to find, and learns that keeping it may be harder than finding it."
            - title: "Blood of Dragons"
              pages: 393
              done: false
              pitch: "The Rain Wild Chronicles end with the dragons and their keepers racing to save what they've found."
            - title: "Fool's Assassin"
              pages: 667
              done: false
              pitch: "Decades later, Fitz has a quiet life as a country squire at Withywoods, until a strange messenger arrives and the past comes looking for him."
            - title: "Fool's Quest"
              pages: 758
              done: false
              pitch: "Fitz is pulled back into the world he left, with his old skills and his old friends, on the most personal mission of his life."
            - title: "Assassin's Fate"
              pages: 847
              done: false
              pitch: "The last book ties Fitz's story to the Liveship and Rain Wild threads and closes the whole Realm of the Elderlings."
        - title: "Mistborn"
          year: 2006
          done: false
          cover: "mistborn"
          pitch: "A heist crew takes on an immortal god-emperor in a world where ash falls from the sky. Sanderson's magic runs on hard rules you can reason about like a game system, the closest a novel gets to theorycrafting a Skyrim build."
          series:
            - title: "The Final Empire"
              pages: 541
              done: false
            - title: "The Well of Ascension"
              pages: 590
              done: false
              pitch: "Vin and Elend have to hold the city of Luthadel with three armies at its walls, while something new stirs in the mists."
            - title: "The Hero of Ages"
              pages: 572
              done: false
              pitch: "Ash falls, the mists spread, and every mystery from the first two books comes due. One of the most satisfying trilogy endings in fantasy."
        - title: "The Sword of Kaigen"
          pages: 651
          year: 2019
          done: false
          cover: "sword-of-kaigen"
          pitch: "On a remote peninsula of warriors who fight with water and ice, a mother who gave up the sword for marriage and her teenage son who dreams of glory face an invasion the empire never warned them about. M.L. Wang's standalone is a family drama first and a war story second, with a slow start and a huge payoff."
        - title: "Dungeon Crawler Carl"
          year: 2020
          done: false
          current: true
          cover: "dungeon-crawler-carl"
          pitch: "Earth is demolished for an alien game show, and the survivors have to fight their way down a dungeon for ratings. Carl and his cat, Princess Donut, carry a LitRPG that's funnier and darker than it has any right to be."
          series:
            - title: "Dungeon Crawler Carl"
              pages: 454
              done: false
            - title: "Carl's Doomsday Scenario"
              pages: 393
              done: false
              pitch: "Carl and Princess Donut push deeper into the dungeon, and the alien audience, and the dungeon's own AI, start taking a personal interest in them."
            - title: "The Dungeon Anarchist's Cookbook"
              pages: 590
              done: false
              pitch: "Carl's knack for explosives makes him a hero to some viewers and a problem for the people running the show."
            - title: "The Gate of the Feral Gods"
              pages: 640
              done: false
              pitch: "The crawl gets political: gods, factions and sponsors outside the dungeon start fighting over what Carl does inside it."
            - title: "The Butcher's Masquerade"
              pages: 725
              done: false
              pitch: "Carl and Donut are now stars, and the season starts slipping out of the showrunners' control."
            - title: "The Eye of the Bedlam Bride"
              pages: 680
              done: false
              pitch: "The stakes go galactic as the powers watching the show fight over the dungeon's future, with Carl caught in the middle."
            - title: "This Inevitable Ruin"
              pages: 960
              done: false
              pitch: "The series' darkest stretch yet: the dungeon throws everything it has at the crawlers, and not everyone makes it through."
            - title: "A Parade of Horribles"
              pages: 900
              done: false
              pitch: "Book eight (2026): the crawl goes on, and the game itself is starting to break around Carl and Donut."
        - title: "Endurance"
          pages: 357
          year: 1959
          done: false
          cover: "endurance"
          pitch: "Shackleton's 1914 expedition: the ship is crushed by Antarctic ice and 28 men spend nearly two years fighting their way home. Every one of them survives. One of the great true adventure stories, built from the crew's own diaries."
        - title: "One Man's Wilderness"
          pages: 224
          year: 1973
          done: false
          cover: "one-mans-wilderness"
          pitch: "In 1968 Richard Proenneke, then in his fifties, flew in to Twin Lakes in the Alaskan wilds, built a log cabin with hand tools and stayed for about thirty years. Sam Keith shaped his journals from the first year into this book: the cabin going up log by log, the weather, the animals and a man who is quietly happy on his own."
        - title: "The Count of Monte Cristo"
          pages: 1276
          year: 1844
          done: false
          cover: "count-of-monte-cristo"
          pitch: "A young sailor is framed on his wedding day and spends fourteen years in an island prison. He escapes with a hidden fortune and returns to Paris as the Count, to repay everyone who betrayed him. The great revenge adventure: long, but it moves fast."
        - title: "Nineteen Eighty-Four"
          pages: 328
          year: 1949
          done: false
          cover: "nineteen-eighty-four"
          pitch: "Winston Smith rewrites history at the Ministry of Truth for a Party that watches everyone, all the time. Orwell's novel gave us Big Brother, doublethink and thoughtcrime."
        - title: "Crime and Punishment"
          pages: 545
          year: 1866
          done: false
          cover: "crime-and-punishment"
          pitch: "A broke former student in St. Petersburg kills a pawnbroker to prove he's above ordinary morality, then comes apart under guilt and a patient detective. Dostoevsky's most readable big novel."
        - title: "The Brothers Karamazov"
          pages: 796
          year: 1880
          done: false
          cover: "brothers-karamazov"
          pitch: "Dostoevsky's last novel: three brothers, a father who is murdered and the trial that follows, wrapped around the biggest questions about faith, freedom and guilt. The chapter \"The Grand Inquisitor\" is one of the strongest arguments ever written, on both sides."
        - title: "Shoe Dog"
          pages: 386
          year: 2016
          done: false
          cover: "shoe-dog"
          pitch: "Phil Knight's memoir of building Nike, from selling imported running shoes out of his car to a global brand, with near-bankruptcy at every turn. Reads like a novel and is one of the most honest startup stories out there."
        - title: "Percy Jackson & the Olympians"
          year: 2005
          done: false
          cover: "percy-jackson"
          pitch: "A kid with ADHD and dyslexia learns he's the son of Poseidon, and the Greek gods turn out to be alive and meddling in modern America. Fast, funny and a sneaky crash course in mythology."
          blurb: "This was my book fair guilty pleasure as a kid. Read it with my dad. We both got disappointed in the movie theater."
          series:
            - title: "The Lightning Thief"
              pages: 377
              done: true
              pitch: "Percy Jackson finds out his father is Poseidon, then gets blamed for stealing Zeus's lightning bolt. A road trip across America full of monsters hiding in plain sight."
            - title: "The Sea of Monsters"
              pages: 279
              done: false
              pitch: "Camp Half-Blood's protective tree has been poisoned, and the only cure is the Golden Fleece, somewhere in the Sea of Monsters."
            - title: "The Titan's Curse"
              pages: 312
              done: false
              pitch: "Annabeth goes missing, the goddess Artemis is captured, and Percy joins her Hunters on a quest west while the Titan Kronos gathers strength."
            - title: "The Battle of the Labyrinth"
              pages: 361
              done: false
              pitch: "Kronos's army has found a way into camp through Daedalus's Labyrinth, a maze that rewires itself, and Percy has to reach it first."
            - title: "The Last Olympian"
              pages: 381
              done: false
              pitch: "The war comes to Manhattan: Kronos marches on Mount Olympus, and the great prophecy about Percy's sixteenth birthday finally comes due."
        - title: "Love and Math"
          pages: 292
          year: 2013
          done: false
          cover: "love-and-math"
          pitch: "Edward Frenkel argues math is as beautiful as art, through his own story and the Langlands program, a grand unified theory of mathematics. Part memoir, part invitation; no advanced math needed."
        - title: "Brave New World"
          pages: 288
          year: 1932
          done: false
          cover: "brave-new-world"
          pitch: "A future where people are grown in hatcheries, kept content with a drug called soma and never left alone with their thoughts. The other great dystopia, where control comes through comfort instead of fear."
        - title: "Notes from Underground"
          pages: 136
          year: 1864
          done: false
          cover: "notes-from-underground"
          pitch: "A bitter, nameless former clerk rants against reason, progress and himself from his St. Petersburg \"underground\", then tells the humiliating stories behind it. Short, and often called the first existentialist novel."
        - title: "The Myth of Sisyphus"
          pages: 212
          year: 1942
          done: false
          cover: "myth-of-sisyphus"
          pitch: "Camus asks whether life is worth living if it has no meaning, and answers with Sisyphus, condemned to push his boulder forever, whom we must imagine happy. A short, clear way into existentialism."
        - title: "Fahrenheit 451"
          pages: 194
          year: 1953
          done: false
          cover: "fahrenheit-451"
          pitch: "A fireman whose job is burning books starts secretly reading them. Bradbury's short novel about a society that drifted away from books on its own, long before the censors arrived."
        - title: "Horus Rising"
          year: 2006
          done: false
          cover: "horus-rising"
          pitch: "Book one of the Horus Heresy: the Imperium at its height, seen through Captain Garviel Loken, just before the galaxy's greatest betrayal. The best way into Warhammer 40k lore, no painted minis required."
          series:
            - title: "Horus Rising"
              pages: 412
              done: false
            - title: "False Gods"
              pages: 406
              done: false
              pitch: "Horus is struck down on the moon Davin, and the cure comes from people with their own plans for him. The book where the Warmaster's fall begins."
            - title: "Galaxy in Flames"
              pages: 410
              done: false
              pitch: "The betrayal at Isstvan III: Horus moves openly against the Emperor, and the loyalists inside his own Legion have to choose a side."
            - title: "The Flight of the Eisenstein"
              pages: 414
              done: false
              pitch: "Death Guard captain Nathaniel Garro sees the treachery up close and takes a frigate to warn Terra: a desperate flight across the warp."
            - title: "Fulgrim"
              pages: 512
              done: false
              pitch: "Fulgrim, the Emperor's Children's perfect primarch, chases perfection until an ancient blade starts whispering to him. A tragedy in slow motion."
        - title: "The Tide Child Trilogy"
          year: 2019
          done: false
          cover: "tide-child-trilogy"
          pitch: "Ships built from the bones of extinct sea dragons, crewed by the condemned, and then a living dragon is sighted. Grimdark naval fantasy with some of the most original worldbuilding of the last decade."
          series:
            - title: "The Bone Ships"
              pages: 501
              done: false
            - title: "Call of the Bone Ships"
              pages: 496
              done: false
              pitch: "Lucky Meas and Joron Twiner keep the black ship Tide Child sailing with a hunted crew, as the sea dragons' return pushes the islands toward war."
            - title: "The Bone Ship's Wake"
              pages: 512
              done: false
              pitch: "The trilogy's ending: the war the first two books warned of arrives, and Joron has become a captain the drunk from book one would not recognise."
        - title: "The Gulag Archipelago"
          pages: 472
          year: 1973
          done: false
          cover: "gulag-archipelago"
          pitch: "Solzhenitsyn's history of the Soviet labor camp system, built from his own eight years as a prisoner and the testimony of hundreds of others. Smuggled out and published in the West, it got him expelled from the USSR."
        - title: "Twilight of the Idols"
          pages: 128
          year: 1889
          done: false
          cover: "twilight-of-the-idols"
          pitch: "Nietzsche's short, sharp late book, written in about a week: 'how to philosophize with a hammer.' Aphorisms and attacks on Socrates, morality and German culture, and the quickest way into Nietzsche."
        - title: "The Glass Bead Game"
          pages: 558
          year: 1943
          done: false
          cover: "glass-bead-game"
          pitch: "Hesse's last novel follows Joseph Knecht's rise to Magister Ludi, master of a game that plays with all of human knowledge, in a future order of scholars. Hesse won the Nobel Prize three years after it came out."
        - title: "Thus Spoke Zarathustra"
          pages: 352
          year: 1883
          done: false
          cover: "thus-spoke-zarathustra"
          pitch: "Nietzsche's philosophical novel: a prophet comes down from the mountain to teach the Übermensch, eternal recurrence and the death of God. Poetic and strange; read it as literature first and philosophy second."
        - title: "The Egyptian"
          pages: 503
          year: 1945
          done: false
          cover: "egyptian"
          pitch: "Sinuhe, a physician at the court of the heretic pharaoh Akhenaten, tells the story of his life across Egypt and the ancient Near East. Mika Waltari's historical novel was an international bestseller after the war."
        - title: "A Million Miles in a Thousand Years"
          pages: 256
          year: 2009
          done: false
          cover: "million-miles-in-a-thousand-years"
          pitch: "While his life is being turned into a movie, Donald Miller realizes it would make a boring one, and sets out to live a better story. A warm memoir about choosing adventure on purpose."
        - title: "The Law of the Sublime"
          pages: 300
          year: 2026
          done: false
          status: "Out Nov 10, 2026"
          cover: "law-of-the-sublime"
          pitch: "Robert Greene turns from power and human nature to awe. Alongside stories of near-death encounters, great discoveries and shifts in consciousness, he gives exercises and meditations for finding the Sublime in nature, art, science and history."
          blurb: "Coming out soon, and I'm looking forward to reading it."
        - title: "War and Peace"
          pages: 1225
          year: 1869
          done: false
          cover: "war-and-peace"
          pitch: "Five aristocratic Russian families through Napoleon's invasion, from ballrooms to the battlefield at Borodino. Long, and Tolstoy makes nearly every one of its hundreds of characters feel like a real person."
        - title: "Walden"
          pages: 352
          year: 1854
          done: false
          cover: "walden"
          pitch: "Thoreau spent two years in a cabin he built himself at Walden Pond and wrote about living simply and on purpose. Part nature writing, part case against trading your life for things you don't need."
        - title: "Either/Or"
          pages: 640
          year: 1843
          done: false
          cover: "either-or"
          pitch: "Kierkegaard's first big book, published under pseudonyms: the papers of a pleasure-chasing aesthete set against letters from a judge arguing for a committed, ethical life. He leaves the choice to you."
        - title: "Gravity and Grace"
          pages: 188
          year: 1947
          done: false
          cover: "gravity-and-grace"
          pitch: "Simone Weil's notebooks, gathered after her death into short passages on suffering, attention and God. Best read a few pages at a time."
        - title: "Millions of Little Threads"
          pages: 250
          year: 2023
          done: false
          cover: "millions-of-little-threads"
          pitch: "A lonely young finance worker gets a brain-computer implant, it starts malfunctioning, and the customer support maze only makes things worse. A short, dark and funny novella from Robert Pantano, the voice behind Pursuit of Wonder."
        - title: "Wild at Heart"
          pages: 240
          year: 2001
          done: false
          cover: "wild-at-heart"
          pitch: "John Eldredge's Christian book on masculinity: that men are made for a battle to fight, an adventure to live and a beauty to rescue. Heartfelt and opinionated, and a classic in its genre."
        - title: "Sun and Steel"
          pages: 104
          year: 1968
          done: false
          cover: "sun-and-steel"
          pitch: "Yukio Mishima's short essay on how bodybuilding and martial arts changed the way he related to words and to his own body. Strange and intense, published two years before his death."
        - title: "Infinite Jest"
          pages: 1079
          year: 1996
          done: false
          cover: "infinite-jest"
          pitch: "A tennis academy, a halfway house and a film so entertaining that anyone who watches it loses the will to do anything else. More than a thousand pages, hundreds of endnotes, and a book about addiction and our appetite for fun."
        - title: "Leaves of Grass"
          pages: 450
          year: 1855
          done: false
          cover: "leaves-of-grass"
          pitch: "Whitman's one book of poems, which he kept expanding from 1855 until his death. Long, loose lines celebrating ordinary American life, with \"Song of Myself\" at the center."
        - title: "No Prey, No Pay"
          pages: 450
          year: 2020
          done: false
          cover: "no-prey-no-pay"
          pitch: "A self-published pirate novel about a hunt for ancient treasure, set around the 1692 earthquake that sank much of Port Royal, the Caribbean's most notorious pirate haven."
        - title: "Flatline Constructs"
          pages: 240
          year: 2018
          done: false
          cover: "flatline-constructs"
          pitch: "Mark Fisher's 1999 PhD thesis, published in 2018: a dense theory of how fiction like Neuromancer and Crash blurs the line between human and machine. Hard going, from the writer who later wrote Capitalist Realism."
        - title: "My Side of the Mountain"
          pages: 177
          year: 1959
          done: true
          rating: 2.0
          cover: "my-side-of-the-mountain"
          pitch: "Sam Gribley leaves his family's crowded New York apartment for the Catskills, makes his home inside a hollowed-out hemlock, trains a falcon he names Frightful and lives off the land through a whole winter. A Newbery Honor book and a classic of wilderness survival for young readers."
          blurb: "I feel like it's a universal calling for boys to want to leave civilization behind and rough it in the woods. This book speaks to that and plays down the problems we face in daily life. It feels warm and breathes magic into nature."
    - label: "For Study"
      wpm: 238
      items:
        - title: "The 4-Hour Workweek"
          pages: 396
          year: 2007
          done: true
          rating: 2.0
          cover: "4-hour-work"
          pitch: "Tim Ferriss's playbook for escaping the 9-to-5: cut low-value work, automate income, and take mini-retirements instead of waiting for one big one. It launched the lifestyle-design movement and the idea that your time is the asset."
          blurb: "It was inspiring for it's time and the systems or mode-of-thinking is still valuable. Though a lot of the book is explaining how to get that done for it's time, and now with AI you'll have to recontextualize the book for a modern audience."
        - title: "The 7 Habits of Highly Effective People"
          pages: 381
          year: 1989
          done: true
          rating: 2.0
          cover: "7-effective-habits"
          pitch: "Stephen Covey's seven habits, from 'be proactive' to 'sharpen the saw,' building from personal independence to working well with others. Its urgent-versus-important matrix alone has organized millions of to-do lists."
          blurb: "I think this book was a trend setter for self help, though the contents I found to be a bit... obvious? Instead of going into it trying to learn something, it's more of a reminder to give focus to what you already inherently know."
        - title: "12 Rules for Life"
          pages: 409
          year: 2018
          done: true
          rating: 2.0
          cover: "12-rules-for-life"
          pitch: "Jordan Peterson's twelve rules, from 'stand up straight with your shoulders back' to 'pet a cat when you encounter one,' blending psychology, mythology and personal story into an argument for taking on responsibility."
          blurb: "Extremely sharp in its use of language, and the memes of lobsters with the genuine insight of serotonin production leading to physiological changes was fun. I think I got more out of his YouTube videos though."
        - title: "The 48 Laws of Power"
          pages: 452
          year: 1998
          done: true
          rating: 2.5
          cover: "48-power"
          pitch: "Robert Greene distills 3,000 years of history into 48 laws of power, each told through stories of courtiers, con artists and kings. Read it less as a manual and more as a field guide to the people playing the game."
          blurb: "I love the format, all the short stories to remember the lesson. Though the lessons I'd rather not have needed court vocabulary to learn. The lessons themselves: best to recognize the game to avoid the people playing it."
        - title: "The Power of Habit"
          pages: 371
          year: 2012
          done: true
          rating: 3.5
          cover: "power-of-habit"
          pitch: "Charles Duhigg explains the habit loop of cue, routine and reward through research and stories of people, companies and movements. The clearest account of why habits stick, and how to change one by swapping the routine."
          blurb: "Breaks down an evergreen concept with studies to back it up. It feels genuinely educational compared to a bunch of self help 'slop' I've gone through. However, I'm not a disciplined powerhouse from reading it. It's no magic bullet."
        - title: "Rich Dad Poor Dad"
          pages: 336
          year: 1997
          done: true
          rating: 3.0
          cover: "rich-dad"
          pitch: "Robert Kiyosaki contrasts the money lessons of his two 'dads': assets put money in your pocket, liabilities take it out, and the rich buy assets. The book that got millions thinking about financial literacy for the first time."
          blurb: "A solid introduction for how to think about money for those who didn't grow up around it. Writing was easy to follow. It's not all encompassing, and I recommend extending your education after this."
        - title: "How to Win Friends & Influence People"
          pages: 291
          year: 1936
          done: true
          rating: 2.0
          cover: "win-friends-influence-people"
          pitch: "Dale Carnegie's guide to getting along with people: be genuinely interested in others, remember names, let them talk, and never tell someone they're wrong. Ninety years old and still the base layer of every people-skills book since."
          blurb: "It's good, though I didn't really walk away feeling like there was more I could do that wasn't already done. It just brought attention to things I already knew."
        - title: "Man's Search for Meaning"
          pages: 165
          year: 1946
          done: false
          cover: "mans-search-for-meaning"
          pitch: "Viktor Frankl's account of surviving Auschwitz and other camps, and the psychology he built from it: we can't always choose our circumstances, but we can choose our response. Short, harrowing and essential."
        - title: "Meditations"
          pages: 254
          year: 180
          classic: true
          done: false
          cover: "meditations"
          pitch: "Private notes the Roman emperor Marcus Aurelius wrote to himself, never meant to be published. The most powerful man in the world reminding himself to be patient, humble and focused on what he controls. Read a page a day."
        - title: "The Trial and Death of Socrates"
          pages: 64
          year: -399
          classic: true
          done: false
          cover: "apology"
          pitch: "Plato's four short dialogues on the last days of Socrates: charged, defending himself in court, refusing to escape, and drinking the hemlock. The best way into Plato."
        - title: "Show Your Work!"
          pages: 224
          year: 2014
          done: false
          cover: "show-your-work"
          pitch: "Austin Kleon's 10 ways to share your process so the right people find you. A short, illustrated nudge to publish what you learn as you go, which is exactly what a personal site with a /misc corner is for."
        - title: "Start Small, Stay Small"
          pages: 166
          year: 2010
          done: false
          cover: "start-small-stay-small"
          pitch: "Rob Walling's guide for developers launching a small software product on their own: find the niche first, test demand before coding and market before launch. Some of the tools have aged, the approach hasn't."
        - title: "Traction"
          pages: 240
          year: 2007
          done: false
          cover: "traction"
          pitch: "Gino Wickman's Entrepreneurial Operating System (EOS): vision, people, data, issues, process and traction. A complete operating manual for running a small company once it outgrows the founder's head."
        - title: "Thinking, Fast and Slow"
          pages: 499
          year: 2011
          done: false
          cover: "thinking-fast-and-slow"
          pitch: "Nobel laureate Daniel Kahneman on the two systems in your head, fast intuition and slow deliberation, and the biases from trusting the wrong one. Some priming studies haven't replicated, but the core is foundational."
        - title: "The Psychology of Money"
          pages: 256
          year: 2020
          done: false
          cover: "psychology-of-money"
          pitch: "Morgan Housel's short chapters on how people actually behave with money: luck, risk, compounding and knowing when you have enough. The most readable personal-finance book around, and a calming one."
        - title: "Deep Work"
          pages: 296
          year: 2016
          done: false
          cover: "deep-work"
          pitch: "Cal Newport's case that focused, distraction-free work is both rare and increasingly valuable. Practical rituals for protecting long blocks of concentration, which matters more with every new chat channel and alert."
        - title: "Essentialism"
          pages: 272
          year: 2014
          done: false
          cover: "essentialism"
          pitch: "Greg McKeown's case for doing fewer things on purpose: work out what matters most, say no to the rest, and put everything you saved into the few. Short, and pointed at anyone running more projects than they can finish."
        - title: "Atomic Habits"
          pages: 320
          year: 2018
          done: false
          cover: "atomic-habits"
          pitch: "James Clear on building good habits from tiny changes: make them obvious, attractive, easy and satisfying, and make bad ones the opposite. The most practical habit book around, and a natural follow-up to The Power of Habit."
        - title: "Zero to One"
          pages: 224
          year: 2014
          done: false
          cover: "zero-to-one"
          pitch: "Peter Thiel's Stanford lectures on startups: the companies worth building create something new and end up as monopolies, instead of fighting over an existing market. Short and contrarian."
        - title: "The Hard Thing About Hard Things"
          pages: 304
          year: 2014
          done: false
          cover: "hard-thing-about-hard-things"
          pitch: "Ben Horowitz on keeping Loudcloud alive through the dot-com crash, with payroll, layoffs and a stock under a dollar all landing on him at once, until it became Opsware and sold to HP. Most startup books are about the beginning; this one is about the weeks when everything goes wrong, and each chapter opens with a rap lyric."
        - title: "The Almanack of Naval Ravikant"
          pages: 242
          year: 2020
          done: false
          cover: "almanack-of-naval-ravikant"
          pitch: "Eric Jorgenson's collection of Naval Ravikant's tweets and talks on wealth and happiness: specific knowledge, leverage, and playing long-term games with long-term people. Short enough for one sitting."
        - title: "The SaaS Playbook"
          pages: 177
          year: 2023
          done: false
          cover: "saas-playbook"
          pitch: "Rob Walling, co-founder of MicroConf and TinySeed, on building a software company without venture capital: picking a niche, pricing, marketing and keeping customers."
        - title: "Mere Christianity"
          pages: 227
          year: 1952
          done: false
          cover: "mere-christianity"
          pitch: "C.S. Lewis's wartime radio talks on what nearly all Christians believe, starting from the moral law everyone seems to know. One of the most widely read introductions to Christianity."
        - title: "The Screwtape Letters"
          pages: 209
          year: 1942
          done: false
          cover: "screwtape-letters"
          pitch: "Letters from a senior demon, Screwtape, coaching his nephew on how to lead one ordinary man away from God. C.S. Lewis turns temptation inside out in a short, funny satire that still reads like it was written about today."
        - title: "Confessions"
          pages: 341
          year: 400
          classic: true
          done: false
          cover: "confessions"
          pitch: "Augustine's account of his restless youth and his conversion, written as a prayer. The first real autobiography, and the bridge from the ancient world to the medieval one."
        - title: "The Odyssey"
          pages: 541
          year: -725
          classic: true
          done: false
          cover: "odyssey"
          pitch: "Odysseus takes ten years to get home from Troy: monsters, gods, shipwrecks and a house full of suitors waiting at the end. Homer's poem is the oldest road-trip story in the West and still one of the best."
        - title: "Enchiridion"
          pages: 48
          year: 125
          classic: true
          done: false
          cover: "enchiridion"
          pitch: "The Stoic handbook, taken down from the lectures of Epictetus, a former slave: sort what you control from what you don't, and stop suffering over the second kind. Pocket-sized."
        - title: "Letters on Ethics"
          pages: 600
          year: 65
          classic: true
          done: false
          cover: "letters-on-ethics"
          pitch: "124 letters from Seneca to a friend on time, fear, wealth, friendship and death. Written by one of the richest men in Rome, so the advice on not being owned by your possessions comes with built-in tension. Read one a night."
        - title: "Thoughts of a Philosophical Fighter Pilot"
          pages: 241
          year: 1995
          done: false
          cover: "philosophical-fighter-pilot"
          pitch: "Essays by James Stockdale, the Navy pilot shot down over Vietnam who spent seven and a half years as a prisoner and led the other men in the camp. He had studied Epictetus at Stanford a few years earlier, and this is that Stoicism after it was tested about as hard as a philosophy can be. Read it after the Enchiridion."
        - title: "How to Think Like a Roman Emperor"
          pages: 304
          year: 2019
          done: false
          cover: "think-like-a-roman-emperor"
          pitch: "Donald Robertson, a therapist who works in cognitive behavioral therapy, tells Marcus Aurelius's life and shows how the exercises in Meditations line up with modern CBT. The practical companion to Meditations, with the exercises spelled out."
        - title: "Never Split the Difference"
          pages: 288
          year: 2016
          done: false
          cover: "never-split-the-difference"
          pitch: "Former FBI hostage negotiator Chris Voss on negotiating with tactical empathy: mirroring, labeling emotions and getting the other side to say \"that's right.\" Written for salary talks and car deals as much as hostage standoffs."
        - title: "Influence"
          pages: 320
          year: 1984
          done: false
          cover: "influence"
          pitch: "Cialdini's classic on the principles of persuasion: reciprocity, commitment, social proof, liking, authority and scarcity (the new edition adds unity). Learn them once and you'll spot them in every sales page and negotiation."
        - title: "The Laws of Human Nature"
          pages: 609
          year: 2018
          done: false
          cover: "laws-of-human-nature"
          pitch: "Robert Greene's long field guide to why people act the way they do, from envy and grandiosity to the roles we play, with a historical figure to illustrate each law."
        - title: "The Great Mental Models"
          year: 2019
          done: false
          cover: "great-mental-models"
          pitch: "Shane Parrish's four-volume toolbox of thinking models borrowed from physics, biology, systems, math, economics and art. Volume 1 alone (first principles, second-order thinking, inversion) changes how you approach problems."
          series:
            - title: "General Thinking Concepts"
              pages: 208
              done: false
            - title: "Physics, Chemistry and Biology"
              pages: 232
              done: false
              pitch: "Volume 2: models from physics, chemistry and biology, such as inertia, catalysts and natural selection, applied to decisions and organisations."
            - title: "Systems and Mathematics"
              pages: 279
              done: false
              pitch: "Volume 3: systems and maths, from feedback loops and bottlenecks to compounding, sampling and regression to the mean."
            - title: "Economics and Art"
              pages: 300
              done: false
              pitch: "Volume 4: economics (scarcity, trade-offs, supply and demand) alongside art's lessons on audience, framing and storytelling."
        - title: "Nicomachean Ethics"
          pages: 352
          year: -340
          classic: true
          done: false
          cover: "nicomachean-ethics"
          pitch: "Aristotle on what a good life actually is: character built by habit, courage as the middle between cowardice and recklessness, and friendship as part of happiness."
        - title: "Orthodoxy"
          pages: 168
          year: 1908
          done: false
          cover: "orthodoxy"
          pitch: "G.K. Chesterton's account of how he arrived at Christianity while trying to think his way past it. Witty and packed with paradoxes."
        - title: "The Consolation of Philosophy"
          pages: 192
          year: 524
          classic: true
          done: false
          cover: "consolation"
          pitch: "Written in a cell while Boethius waited to be executed: Lady Philosophy visits and argues him out of despair. One of the most-read books of the Middle Ages."
        - title: "Antifragile"
          pages: 519
          year: 2012
          done: false
          cover: "antifragile"
          pitch: "Taleb's big idea: some things don't just survive shocks, they get stronger from them. A sharp lens for systems work. What in your infrastructure, career or business gains from disorder instead of merely tolerating it?"
        - title: "Fooled by Randomness"
          pages: 316
          year: 2001
          done: false
          cover: "fooled-by-randomness"
          pitch: "Taleb's first book in the Incerto: how often we mistake luck for skill, especially in markets. A good antidote to survivorship bias when reading success stories, including plenty of the books on this shelf."
        - title: "Thinking in Bets"
          pages: 288
          year: 2018
          done: false
          cover: "thinking-in-bets"
          pitch: "Former poker pro Annie Duke on deciding under uncertainty: judge decisions by their process, not their outcome, and think in probabilities. A great fit for postmortems, where 'bad outcome' and 'bad call' get confused."
        - title: "Mistakes Were Made (But Not by Me)"
          pages: 304
          year: 2007
          done: false
          cover: "mistakes-were-made"
          pitch: "Two social psychologists, Carol Tavris and Elliot Aronson, on cognitive dissonance: why a person who makes a bad call justifies it, and then digs in deeper with every step. Uncomfortable in the useful way, because you'll catch yourself doing it by chapter two."
        - title: "Mastery"
          pages: 318
          year: 2012
          done: false
          cover: "mastery"
          pitch: "Robert Greene studies masters from Leonardo da Vinci to Darwin and maps the path they shared: a long apprenticeship, then a creative breakthrough."
        - title: "Team of Rivals"
          pages: 944
          year: 2005
          done: false
          cover: "team-of-rivals"
          pitch: "Doris Kearns Goodwin on how Lincoln won the 1860 nomination, put the three men he beat into his cabinet, and kept that cabinet of rivals working through the Civil War. Long, and one of the best books there is on leading people who each think they should be the one in charge."
        - title: "The Simple Path to Wealth"
          pages: 286
          year: 2016
          done: false
          cover: "simple-path-to-wealth"
          pitch: "JL Collins turned letters to his daughter into a plan: avoid debt, spend less than you earn, buy broad low-cost index funds and leave them alone. The simplest investing book that's still complete."
        - title: "The Nature of Code"
          pages: 520
          year: 2012
          done: false
          cover: "nature-of-code"
          pitch: "Daniel Shiffman teaches you to simulate the natural world in code: forces, particles, flocking, cellular automata, evolution and neural networks. Free to read online, with runnable JavaScript examples."
        - title: "Ultralearning"
          pages: 304
          year: 2019
          done: false
          cover: "ultralearning"
          pitch: "Scott Young, who worked through MIT's four-year computer science curriculum in one year from its free materials, breaks aggressive self-directed learning into nine principles. Ideal for picking up a new language or stack fast."
        - title: "A Mind for Numbers"
          pages: 336
          year: 2014
          done: false
          cover: "mind-for-numbers"
          pitch: "Barbara Oakley, who flunked high-school math before becoming an engineer, explains how learning actually works: focused versus diffuse thinking, chunking and spaced practice. The book behind the 'Learning How to Learn' course."
        - title: "The Iliad"
          pages: 683
          year: -750
          classic: true
          done: false
          cover: "iliad"
          pitch: "A few weeks in the tenth year of the Trojan War, set off by Achilles' rage at his own king. Homer at his most brutal and most human, about what war costs the men who fight it."
        - title: "On the Shortness of Life"
          pages: 112
          year: 49
          classic: true
          done: false
          cover: "shortness-of-life"
          pitch: "Seneca's essay arguing that life is long enough, and we waste most of it on busyness and on other people's demands. Short, and it reads like it was written about the modern calendar."
        - title: "The Goal"
          pages: 384
          year: 1984
          done: false
          cover: "the-goal"
          pitch: "A business novel: a plant manager has 90 days to save his factory and discovers the Theory of Constraints. The Phoenix Project is modeled on it, so for a DevOps engineer this is the source text on bottlenecks and flow."
        - title: "Economics in One Lesson"
          pages: 218
          year: 1946
          done: false
          cover: "economics-in-one-lesson"
          pitch: "Hazlitt's one lesson: judge a policy by its effects on everyone and over the long run, not just the immediate, visible ones. A short classic on the seen and the unseen that still frames a lot of economic debate."
        - title: "The Personal MBA"
          pages: 416
          year: 2010
          done: false
          cover: "personal-mba"
          pitch: "Josh Kaufman boils a business degree down to a couple of hundred short mental models: creating value, marketing, sales, delivery and finance, plus how people and systems behave. Built to be skimmed once and then kept on the desk to look things up in."
        - title: "Start Marketing the Day You Start Coding"
          pages: 120
          done: false
          cover: "start-marketing"
          pitch: "A collection of Rob Walling's essays on running a small software business, from marketing before you build to why free plans don't work."
        - title: "$100M Series"
          year: 2021
          done: false
          cover: "100m-series"
          pitch: "Alex Hormozi's three-book playbook for growing a business: make an offer people feel stupid saying no to, get it in front of strangers, then structure what you sell so each customer is worth more."
          series:
            - title: "$100M Offers"
              pages: 224
              done: false
              pitch: "Hormozi's case that most businesses don't have a marketing problem, they have an offer problem. His value equation (dream outcome and likelihood of success, over time and effort) is a lens you can put on any product page the same afternoon."
            - title: "$100M Leads"
              pages: 282
              done: false
              pitch: "The sequel to Offers: once you have something worth buying, how strangers find out. The core four (warm outreach, content, cold outreach, paid ads) laid out like an operations manual rather than a pep talk."
            - title: "$100M Money Models"
              pages: 300
              done: false
              pitch: "The third $100M book is about what comes after the first sale: sequencing offers so a new customer pays for their own acquisition. Most useful once you already sell something and want each customer to be worth more."
        - title: "The War of Art"
          pages: 165
          year: 2002
          done: false
          cover: "war-of-art"
          pitch: "Steven Pressfield names the force that stops you from creating, Resistance, and says the cure is to turn pro: show up every day regardless of mood. Short and punchy; read it when a project stalls."
        - title: "Outlive"
          pages: 496
          year: 2023
          done: false
          cover: "outlive"
          pitch: "Peter Attia's case for preventing chronic disease decades early instead of treating it late: exercise (strength and VO2 max especially), sleep, nutrition and emotional health. A strong push to keep the gym habit."
        - title: "The Anxious Generation"
          pages: 385
          year: 2024
          done: false
          cover: "anxious-generation"
          pitch: "Jonathan Haidt argues that the move from play-based to phone-based childhood in the early 2010s drove a rise in teen anxiety and depression, and proposes four norms to reverse it. Some researchers dispute how strong the evidence is."
        - title: "Dopamine Nation"
          pages: 304
          year: 2021
          done: false
          cover: "dopamine-nation"
          pitch: "Stanford psychiatrist Anna Lembke on how easy access to endless pleasures, from phones to food, throws the brain's reward system out of balance, and how stepping away resets it."
        - title: "Peak"
          pages: 336
          year: 2016
          done: false
          cover: "peak"
          pitch: "Anders Ericsson, whose research became the '10,000 hours' rule, explains what that rule gets wrong: deliberate practice, not hours, builds expertise. The playbook for getting genuinely good at something."
        - title: "Factfulness"
          pages: 352
          year: 2018
          done: false
          cover: "factfulness"
          pitch: "Hans Rosling shows the world is in better shape than most people think, then names the 10 instincts that distort our view. Data-driven and warm, and it builds the habit of checking assumptions before reacting to scary headlines."
        - title: "The Art of War"
          pages: 112
          year: -500
          done: false
          cover: "art-of-war"
          pitch: "Thirteen short chapters on strategy from ancient China: know yourself and your enemy, and win without fighting when you can. Read today by executives as much as generals."
        - title: "Tao Te Ching"
          pages: 112
          year: -400
          done: false
          cover: "tao-te-ching"
          pitch: "Eighty-one short verses attributed to Laozi on the Tao, the way things naturally flow, and on leading without forcing. One of the most translated books in the world."
        - title: "Bushido"
          pages: 160
          year: 1900
          done: false
          cover: "bushido"
          pitch: "Inazo Nitobe wrote this in English to explain the samurai code to Western readers: rectitude, courage, benevolence, politeness, honesty, honor and loyalty. It shaped how the West pictures the samurai."
        - title: "Euclid's Elements"
          pages: 529
          year: -300
          classic: true
          done: false
          cover: "euclids-elements"
          pitch: "Euclid starts from five postulates and a few definitions and proves his way through plane geometry, ratios, number theory and solids, ending with the five Platonic solids. It was the standard geometry textbook for over two thousand years, and most of what we mean by a proof comes from it."
        - title: "Problem-Solving Strategies"
          pages: 403
          year: 1998
          done: false
          cover: "problem-solving-strategies"
          pitch: "Arthur Engel's legendary olympiad training book: invariants, the pigeonhole principle, extremal arguments, induction and more, each with a pile of hard problems. Brutal and rewarding, one chapter at a time."
        - title: "Poetics"
          pages: 128
          year: -335
          classic: true
          done: false
          cover: "poetics"
          pitch: "Aristotle's short handbook on tragedy and the oldest book on how stories work: plot, reversal, recognition and catharsis. Every writing guide since is a footnote to it."
        - title: "The Divine Comedy"
          pages: 798
          year: 1320
          classic: true
          done: false
          cover: "divine-comedy"
          pitch: "Dante walks down through Hell, up the mountain of Purgatory and into Heaven, meeting the dead and judging them as he goes. The great poem of the Middle Ages."
        - title: "The Aeneid"
          pages: 442
          year: -19
          classic: true
          done: false
          cover: "aeneid"
          pitch: "Virgil's answer to Homer: a Trojan survivor carries his people across the sea to found what becomes Rome, giving up what he wants for what he owes."
        - title: "Crucial Conversations"
          pages: 288
          year: 2002
          done: false
          cover: "crucial-conversations"
          pitch: "How to talk when stakes are high, opinions differ and emotions run strong. The core idea, keeping a conversation safe enough that people say what they really think, works for code reviews, clients and family alike."
        - title: "Storyworthy"
          pages: 288
          year: 2018
          done: false
          cover: "storyworthy"
          pitch: "Matthew Dicks, a 32-time Moth StorySLAM champion, teaches how to find and tell true stories, starting with 'Homework for Life': note one storyworthy moment every day. Makes you better at talks, interviews and dinners."
        - title: "The Lean Startup"
          pages: 336
          year: 2011
          done: false
          cover: "lean-startup"
          pitch: "Eric Ries's method for building a company as a series of experiments: ship a minimum viable product, measure what customers actually do and change course fast."
        - title: "The E-Myth Revisited"
          pages: 268
          year: 1995
          done: false
          cover: "e-myth-revisited"
          pitch: "Why most small businesses stall: the founder works in the business instead of on it. Gerber's fix is to build it like a franchise prototype with documented systems. Basically runbooks for everything, which a DevOps brain will love."
        - title: "The Dip"
          pages: 96
          year: 2007
          done: false
          cover: "the-dip"
          pitch: "Seth Godin's tiny book on quitting: most worthwhile things have a dip, a long hard slog before mastery, and the real skill is telling a dip from a dead end. Ninety minutes that can save years."
        - title: "The ONE Thing"
          pages: 240
          year: 2013
          done: false
          cover: "the-one-thing"
          pitch: "Gary Keller's focusing question: what's the one thing you can do such that by doing it everything else becomes easier or unnecessary? Simple enough to remember and ask every Monday morning."
        - title: "Grit"
          pages: 352
          year: 2016
          done: false
          cover: "grit"
          pitch: "Angela Duckworth's research on why passion plus perseverance often predicts success better than talent. Useful for long projects where motivation fades, and for seeing how interests deepen into a calling."
        - title: "Mindset"
          pages: 320
          year: 2006
          done: false
          cover: "mindset"
          pitch: "Carol Dweck's research on fixed versus growth mindsets: believing ability is set, or that it can be developed, changes how you handle failure and effort. The idea is famous; the book has the nuance the slogans miss."
        - title: "Psycho-Cybernetics"
          pages: 336
          year: 1960
          done: false
          cover: "psycho-cybernetics"
          pitch: "A plastic surgeon noticed that some patients still saw themselves as ugly after a successful operation, and set out to explain why. Maxwell Maltz argues that your self-image steers you toward goals like a guidance system, and that you can retrain it with practice and mental rehearsal."
        - title: "Flow"
          pages: 336
          year: 1990
          done: false
          cover: "flow"
          pitch: "Psychologist Mihaly Csikszentmihalyi on the state of total absorption where time disappears, and how to build more of it into work and life. The research behind every \"get in the zone\" tip."
        - title: "The Histories"
          pages: 716
          year: -430
          classic: true
          done: false
          cover: "histories"
          pitch: "Herodotus, the first historian, on how the Greeks beat the Persian Empire, with every wild story he collected along the way: gold-digging ants, Egyptian kings and the stand at Thermopylae."
        - title: "History of the Peloponnesian War"
          pages: 648
          year: -400
          classic: true
          done: false
          cover: "peloponnesian-war"
          pitch: "Thucydides watched Athens and Sparta destroy each other over 27 years and wrote it down with a cold eye: plague, propaganda and a democracy talking itself into ruin."
        - title: "Parallel Lives"
          pages: 1300
          year: 100
          classic: true
          done: false
          cover: "plutarch-lives"
          pitch: "Plutarch pairs famous Greeks and Romans (Alexander and Caesar, Demosthenes and Cicero) to ask what character does to a life. Shakespeare raided it for his Roman plays."
        - title: "The Oresteia"
          pages: 336
          year: -458
          classic: true
          done: false
          cover: "oresteia"
          pitch: "Aeschylus' only surviving trilogy: a king murdered by his wife, a son's revenge, and the Furies hunting him until Athens invents the jury trial to end the cycle of blood."
        - title: "The Oedipus Plays"
          pages: 432
          year: -429
          classic: true
          done: false
          cover: "oedipus"
          pitch: "Sophocles' three Theban plays: the king who hunts a murderer and finds himself, his last days as a blind wanderer, and his daughter Antigone choosing her conscience over the state."
        - title: "The Gallic War"
          pages: 320
          year: -50
          classic: true
          done: false
          cover: "gallic-war"
          pitch: "Julius Caesar's own account of conquering Gaul, written in the third person and in plain prose, partly as propaganda for the people back in Rome."
        - title: "Getting to Yes"
          pages: 240
          year: 1981
          done: false
          cover: "getting-to-yes"
          pitch: "The Harvard Negotiation Project's method: separate the people from the problem, focus on interests instead of positions and agree on objective criteria. The cooperative counterpart to Never Split the Difference."
        - title: "The Most Important Thing"
          pages: 196
          year: 2011
          done: false
          cover: "the-most-important-thing"
          pitch: "Howard Marks, cofounder of Oaktree, distills decades of investor memos: second-level thinking, risk, market cycles and contrarianism. Warren Buffett called it 'that rarity, a useful book.'"
        - title: "What I Learned Losing a Million Dollars"
          pages: 191
          year: 1994
          done: false
          cover: "losing-a-million-dollars"
          pitch: "Jim Paul's account of rising fast as a commodities trader, then losing everything on one position he couldn't let go of. The useful half is why: he took the market personally, and the book turns that into rules for knowing when you're wrong and getting out."
        - title: "I Will Teach You to Be Rich"
          pages: 352
          year: 2009
          done: false
          cover: "i-will-teach-you-to-be-rich"
          pitch: "Ramit Sethi's six-week program: automate your finances, spend extravagantly on what you love and cut mercilessly on what you don't. Practical right down to scripts for negotiating fees."
        - title: "Good to Great"
          pages: 320
          year: 2001
          done: false
          cover: "good-to-great"
          pitch: "Jim Collins's team studied companies that went from average to beating the market for fifteen years and looked for what they had in common: humble leaders, the right people first and one simple focus."
        - title: "Unreasonable Hospitality"
          pages: 288
          year: 2022
          done: false
          cover: "unreasonable-hospitality"
          pitch: "Will Guidara on taking Eleven Madison Park to the top of the world's restaurant rankings by giving guests more than they could expect, like the street hot dog his staff ran out for and plated for a table who'd never had one. The lesson carries to any business that has customers."
        - title: "Trillion Dollar Coach"
          pages: 240
          year: 2019
          done: false
          cover: "trillion-dollar-coach"
          pitch: "Three Google executives, Eric Schmidt among them, on Bill Campbell, a former college football coach who ended up coaching Steve Jobs, Larry Page and a generation of Silicon Valley leaders. About managing people as people, the part of running a company no spreadsheet covers."
        - title: "The Fish That Ate the Whale"
          pages: 270
          year: 2012
          done: false
          cover: "fish-that-ate-the-whale"
          pitch: "Rich Cohen's biography of Sam Zemurray, who started out selling overripe bananas off a railroad siding and ended up running United Fruit, the giant that had bought him out. A brilliant hustler and a moral mess, which makes it as good a warning as it is a playbook."
        - title: "Blue Ocean Strategy"
          pages: 320
          year: 2005
          done: false
          cover: "blue-ocean-strategy"
          pitch: "Kim and Mauborgne argue for creating a market no one is competing in, instead of fighting rivals over the same customers. The case studies run from Cirque du Soleil to Yellow Tail wine."
        - title: "The $100 Startup"
          pages: 288
          year: 2012
          done: false
          cover: "hundred-dollar-startup"
          pitch: "Chris Guillebeau collected the stories of people who started businesses for around $100 and grew them into a living. A practical guide to small, one-person businesses."
        - title: "The 1-Page Marketing Plan"
          pages: 222
          year: 2015
          done: false
          cover: "one-page-marketing-plan"
          pitch: "Allan Dib fits a small business's entire marketing plan onto a nine-square grid: before, during and after someone becomes a customer."
        - title: "Ogilvy on Advertising in the Digital Age"
          pages: 304
          year: 2017
          done: false
          cover: "ogilvy-on-advertising-digital-age"
          pitch: "Miles Young updates David Ogilvy's 1983 classic for search, social and data. Useful for anyone selling online: what changed, and which Ogilvy principles (research, clarity, respect for the reader) never did."
        - title: "Emotional Intelligence"
          pages: 384
          year: 1995
          done: false
          cover: "emotional-intelligence"
          pitch: "Daniel Goleman's bestseller that made EQ a household term, arguing that self-awareness, self-control and empathy can matter more than IQ."
        - title: "The Obstacle Is the Way"
          pages: 224
          year: 2014
          done: false
          cover: "obstacle-is-the-way"
          pitch: "Ryan Holiday turns Stoic philosophy into a playbook for treating setbacks as material to work with, with stories from Marcus Aurelius to John D. Rockefeller."
        - title: "Can't Hurt Me"
          pages: 364
          year: 2018
          done: false
          cover: "cant-hurt-me"
          pitch: "David Goggins went from an abused, overweight kid to Navy SEAL and ultramarathoner, and lays out the mental tactics he credits for it, like the \"cookie jar\" and the 40% rule."
        - title: "The Subtle Art of Not Giving a F*ck"
          pages: 224
          year: 2016
          done: false
          cover: "subtle-art"
          pitch: "Mark Manson argues that a good life comes from choosing what's worth caring about and accepting the struggle that comes with it, instead of chasing constant positivity."
        - title: "Attached"
          pages: 304
          year: 2010
          done: false
          cover: "attached"
          pitch: "Adult attachment theory made practical: anxious, avoidant and secure styles, and what happens when they collide in a relationship. A quick read that explains a lot of past dating confusion in hindsight."
        - title: "All About Love"
          pages: 240
          year: 2000
          done: false
          cover: "all-about-love"
          pitch: "bell hooks argues that love is something you do, made of care, respect, trust and commitment, and that a culture without a clear definition of it keeps confusing love with desire or control."
        - title: "Atlas of the Heart"
          pages: 336
          year: 2021
          done: false
          cover: "atlas-of-the-heart"
          pitch: "Brené Brown maps 87 emotions and experiences, with precise language for each. The argument: you can't work through what you can't name. A vocabulary upgrade for relationships and hard conversations."
        - title: "Shift"
          pages: 250
          year: 2025
          done: false
          cover: "shift"
          pitch: "Psychologist Ethan Kross on tools for managing your emotions so they don't manage you, from changing your surroundings to the way you talk to yourself. The follow-up to Chatter."
        - title: "How to Stop Worrying and Start Living"
          pages: 352
          year: 1948
          done: false
          cover: "stop-worrying"
          pitch: "Dale Carnegie's companion to How to Win Friends: concrete habits for cutting down worry, like living in \"day-tight compartments\" and facing the worst case head on."
        - title: "The Book That Made Your World"
          pages: 416
          year: 2011
          done: false
          cover: "book-that-made-your-world"
          pitch: "Indian scholar Vishal Mangalwadi argues that the Bible shaped the West's ideas about human dignity, science, universities and freedom."
        - title: "I Don't Have Enough Faith to Be an Atheist"
          pages: 448
          year: 2004
          done: false
          cover: "enough-faith-atheist"
          pitch: "Norman Geisler and Frank Turek build a step-by-step case, from the existence of truth and God to the reliability of the New Testament."
        - title: "Tyndale's New Testament"
          pages: 628
          year: 1526
          done: false
          cover: "tyndale-bible"
          pitch: "William Tyndale's 1526 New Testament, the first printed in English and translated straight from the Greek. He was executed for heresy in 1536, and much of his wording lives on in the King James Version."
        - title: "The Didache"
          pages: 32
          year: 100
          classic: true
          done: false
          cover: "didache"
          pitch: "A short early Christian manual, probably from the late first century, on morals, baptism, fasting and the Eucharist. It was lost for centuries until a copy turned up in 1873."
        - title: "The Epistles of Ignatius"
          pages: 96
          year: 110
          classic: true
          done: false
          cover: "ignatius-epistles"
          pitch: "Seven letters Ignatius, bishop of Antioch, wrote while being taken to Rome for execution. Some of the earliest Christian writing on bishops, the Eucharist and church unity."
        - title: "The Church History"
          pages: 416
          year: 325
          classic: true
          done: false
          cover: "church-history-eusebius"
          pitch: "Eusebius of Caesarea's history of Christianity from the apostles to Constantine, and the main source for much of what we know about its first three centuries."
        - title: "Dark Night of the Soul"
          pages: 160
          year: 1585
          done: false
          cover: "dark-night-of-the-soul"
          pitch: "St. John of the Cross, a 16th-century Spanish mystic, on the stretch of faith when God seems absent, and why he believed that darkness purifies the soul. The source of the phrase."
        - title: "Summa Theologica"
          pages: 3057
          year: 1274
          classic: true
          done: false
          cover: "summa-theologica"
          pitch: "Thomas Aquinas's unfinished masterwork: thousands of questions on God, ethics and human nature, each answered only after laying out the strongest objections. The backbone of Catholic theology."
        - title: "Institutes of the Christian Religion"
          pages: 1734
          year: 1536
          done: false
          cover: "institutes-christian-religion"
          pitch: "John Calvin's systematic theology, which he kept expanding until 1559, and the foundation of Reformed Protestantism. Book IV covers the church and the sacraments."
        - title: "The Bondage of the Will"
          pages: 322
          year: 1525
          done: false
          cover: "bondage-of-the-will"
          pitch: "Martin Luther's reply to Erasmus, arguing that the human will is enslaved to sin and salvation depends entirely on God. Luther counted it among his best work."
        - title: "Doctrine"
          pages: 464
          year: 2010
          done: false
          cover: "doctrine-driscoll"
          pitch: "Mark Driscoll and Gerry Breshears walk through the core Christian doctrines, from the Trinity and creation to the church and the end times."
        - title: "Scripture Alone"
          pages: 192
          year: 2004
          done: false
          cover: "scripture-alone"
          pitch: "James White's defense of sola scriptura, the Protestant teaching that the Bible is the only infallible authority for Christians."
        - title: "Roman Catholics and Evangelicals"
          pages: 528
          year: 1995
          done: false
          cover: "roman-catholics-and-evangelicals"
          pitch: "Norman Geisler and Ralph MacKenzie compare Catholic and evangelical theology point by point, setting out where the two agree and where they still differ."
        - title: "What It Means to Be Protestant"
          pages: 288
          year: 2024
          done: false
          cover: "what-it-means-protestant"
          pitch: "Gavin Ortlund, a pastor and historian, makes the case for Protestantism to people drawn toward Catholicism and Orthodoxy, arguing the Reformation recovered the early church rather than breaking from it."
        - title: "The Case for Catholicism"
          pages: 240
          year: 2017
          done: false
          cover: "case-for-catholicism"
          pitch: "Trent Horn answers classic and modern Protestant objections to Catholic teaching, from the papacy and Mary to purgatory and justification."
        - title: "Salvation Is from the Catholic Church"
          pages: 250
          year: 2025
          done: false
          cover: "salvation-catholic-church"
          pitch: "Trent Horn argues that Christ saves through the Church he founded, so faith in Jesus and the Church's sacraments belong together."
        - title: "Confusion in the Kingdom"
          pages: 260
          year: 2024
          done: false
          cover: "confusion-in-the-kingdom"
          pitch: "Trent Horn looks at the factions of \"progressive\" Catholicism and argues they depart from Catholic teaching on doctrine and morals."
        - title: "Can a Catholic Be a Socialist?"
          pages: 200
          year: 2020
          done: false
          cover: "catholic-socialist"
          pitch: "Trent Horn and economist Catherine Pakaluk explain why the Catholic Church has rejected socialism, and what its teaching says instead about property, markets and the poor."
        - title: "Stop, in the Name of God"
          pages: 220
          year: 2025
          done: false
          cover: "stop-in-the-name-of-god"
          pitch: "Charlie Kirk's last book, finished weeks before his death and published that December, on how keeping a weekly Sabbath changed his life and why he urged others to do the same."
        - title: "Hard Sayings"
          pages: 288
          year: 2016
          done: false
          cover: "hard-sayings"
          pitch: "Trent Horn takes a Catholic approach to the Bible's hardest passages, from apparent contradictions to the violence in the Old Testament."
        - title: "Against Heresies"
          pages: 700
          year: 180
          classic: true
          done: false
          cover: "against-heresies"
          pitch: "Irenaeus of Lyon's five-book refutation of the Gnostics, and an early defense of apostolic succession and the four Gospels."
        - title: "Tertullian: Selected Works"
          pages: 400
          year: 200
          classic: true
          done: false
          cover: "tertullian"
          pitch: "Tertullian of Carthage, the first major Christian writer in Latin, was sharp and often sarcastic, and the first to use the word Trinity in Latin. His defenses of the faith and writings on Christian life."
        - title: "On Genesis Against the Manichees"
          pages: 180
          year: 389
          classic: true
          done: false
          cover: "against-the-manichees"
          pitch: "Augustine's early commentary on Genesis, written against the Manichaean sect he had belonged to before his conversion."
        - title: "Beowulf"
          pages: 213
          year: 1000
          classic: true
          done: false
          cover: "beowulf"
          pitch: "The Old English epic of a hero who kills the monster Grendel, then Grendel's mother, and in old age a dragon. Seamus Heaney's translation reads like it was written yesterday."
        - title: "The Canterbury Tales"
          pages: 504
          year: 1400
          classic: true
          done: false
          cover: "canterbury-tales"
          pitch: "Chaucer's pilgrims tell stories on the road to Canterbury: knights, millers, a nun and the Wife of Bath. Bawdy, funny and the start of English literature."
        - title: "The Song of Roland"
          pages: 208
          year: 1100
          classic: true
          done: false
          cover: "song-of-roland"
          pitch: "The oldest major work of French literature: Charlemagne's rear guard ambushed in the Pyrenees, and Roland too proud to blow his horn for help until it's too late."
        - title: "Anabasis"
          pages: 368
          year: -370
          classic: true
          done: false
          cover: "anabasis"
          pitch: "Xenophon's own account of ten thousand Greek soldiers stranded deep in Persia after their employer dies, electing their own leaders and marching home. A war memoir that reads like an adventure."
        - title: "Aesop's Fables"
          pages: 280
          year: -550
          classic: true
          done: false
          cover: "aesops-fables"
          pitch: "The tortoise and the hare, the fox and the grapes, the boy who cried wolf: hundreds of tiny animal stories with a moral each, the template for every fable since."
        - title: "Theogony and Works and Days"
          pages: 160
          year: -700
          classic: true
          done: false
          cover: "theogony"
          pitch: "Hesiod's two short poems: how the gods were born and fought their way to Zeus, then a farmer's hard-won advice to his lazy brother on work, seasons and justice. The Greek myths at their source."
        - title: "Medea"
          pages: 96
          year: -431
          classic: true
          done: false
          cover: "medea"
          pitch: "Euripides' revenge tragedy: an outsider wife abandoned by Jason for a princess takes the most terrible revenge there is. Short, savage, and still argued over."
        - title: "The Clouds"
          pages: 112
          year: -423
          classic: true
          done: false
          cover: "clouds"
          pitch: "Aristophanes roasts Socrates as a con man running a think-tank in a basket. The funniest play to survive from Athens, staged while Socrates was still alive to watch it."
        - title: "Argonautica"
          pages: 240
          year: -250
          classic: true
          done: false
          cover: "argonautica"
          pitch: "Apollonius' epic of Jason and the Argonauts sailing for the Golden Fleece, and of Medea, the princess who falls for him and makes the quest possible."
        - title: "On Duties"
          pages: 192
          year: -44
          classic: true
          done: false
          cover: "on-duties"
          pitch: "Cicero's last book, written to his son as the Republic collapsed: what we owe each other, and why doing the right thing and the useful thing are never really in conflict."
        - title: "On the Nature of Things"
          pages: 288
          year: -55
          classic: true
          done: false
          cover: "nature-of-things"
          pitch: "Lucretius' long poem explaining Epicurus: a universe of atoms and empty space, no angry gods, and therefore nothing to fear in death."
        - title: "Metamorphoses"
          pages: 723
          year: 8
          classic: true
          done: false
          cover: "metamorphoses"
          pitch: "Ovid's fifteen books of transformations, from the creation of the world to Julius Caesar becoming a star: Narcissus, Daedalus, Pygmalion and the rest. The great storehouse of myth."
        - title: "The History of Rome"
          pages: 1400
          year: -27
          classic: true
          done: false
          cover: "livy-history"
          pitch: "Livy's history of Rome from its founding: Romulus and Remus, the rape of Lucretia, Horatius at the bridge and Hannibal crossing the Alps. Where Rome's stories about itself come from."
        - title: "The Annals"
          pages: 464
          year: 116
          classic: true
          done: false
          cover: "annals"
          pitch: "Tacitus on the emperors after Augustus (Tiberius, Claudius and Nero), and on a Senate that learned to flatter its way through tyranny."
        - title: "Lives of the Caesars"
          pages: 368
          year: 121
          classic: true
          done: false
          cover: "lives-of-the-caesars"
          pitch: "Suetonius' gossipy biographies of the first twelve emperors, from Julius Caesar to Domitian: their habits, their vices and the omens before their deaths."
        - title: "Odes"
          pages: 288
          year: -23
          classic: true
          done: false
          cover: "odes"
          pitch: "Horace's short lyric poems on wine, friendship, love and getting older, where carpe diem comes from. Written by the son of a freed slave who became Augustus' poet."
        - title: "Satires"
          pages: 272
          year: 100
          classic: true
          done: false
          cover: "satires"
          pitch: "Juvenal's furious poems against Rome's corruption, the source of 'bread and circuses' and 'who will guard the guards?' Required reading for Grunt Force."
        - title: "The Federalist Papers"
          pages: 624
          year: 1788
          done: false
          cover: "federalist-papers"
          pitch: "Eighty-five essays by Alexander Hamilton, James Madison and John Jay arguing for ratifying the US Constitution. Courts still cite them for what the framers intended."
        - title: "The Republic"
          pages: 416
          year: -375
          classic: true
          done: true
          rating: 3.5
          cover: "plato-republic"
          pitch: "Plato's dialogue on justice that ends up designing an ideal city and a three-part theory of the soul, with the allegory of the cave along the way. Arguably the most influential book in Western philosophy."
          blurb: "This book made me fall in love with philosophy. I've actually wanted to get a huge back piece / shoulder wrap tattoo depicting the tripartite soul. I haven't gone through with it, never was a priority."
        - title: "A History of the English-Speaking Peoples"
          year: 1956
          done: false
          cover: "english-speaking-peoples"
          pitch: "Winston Churchill's four-volume history of Britain and its former colonies, from Caesar's invasion to the end of the Victorian era, published a few years after he won the Nobel Prize in Literature."
          series:
            - title: "The Birth of Britain"
              pages: 521
              done: false
            - title: "The New World"
              pages: 433
              done: false
              pitch: "From the Tudors through the English Civil War to the Glorious Revolution of 1688."
            - title: "The Age of Revolution"
              pages: 403
              done: false
              pitch: "From 1688 to the defeat of Napoleon, with the American Revolution along the way."
            - title: "The Great Democracies"
              pages: 403
              done: false
              pitch: "From 1815 to 1901: Victorian Britain, the American Civil War and the spread of the empire."
        - title: "The Road to Serfdom"
          pages: 274
          year: 1944
          done: false
          cover: "road-to-serfdom"
          pitch: "Friedrich Hayek's warning, written in wartime Britain, that central economic planning leads toward tyranny. A founding text of free-market economics."
        - title: "The Conservative Mind"
          pages: 534
          year: 1953
          done: false
          cover: "conservative-mind"
          pitch: "Russell Kirk traces conservative thought from Edmund Burke to T.S. Eliot. The book that gave postwar American conservatism its intellectual history."
        - title: "The Sovereign Individual"
          pages: 448
          year: 1997
          done: false
          cover: "sovereign-individual"
          pitch: "Davidson and Rees-Mogg predicted in 1997 that the internet and digital money would weaken nation-states and let individuals choose where to be taxed and governed. Tech founders love it for how much came true; it's worth arguing with where it didn't."
        - title: "Man and His Symbols"
          pages: 415
          year: 1964
          done: false
          cover: "man-and-his-symbols"
          pitch: "The one book Carl Jung wrote for general readers, finished just before he died: dreams, archetypes and the unconscious, with hundreds of illustrations."
        - title: "In Search of the Miraculous"
          pages: 400
          year: 1949
          done: false
          cover: "in-search-of-the-miraculous"
          pitch: "P.D. Ouspensky's account of the years he spent learning from G.I. Gurdjieff in Russia from 1915, published after his death. It is the fullest record of Gurdjieff's teaching: that most people live like machines, and that self-remembering is the work that wakes them up."
        - title: "The Fourth Way"
          pages: 446
          year: 1957
          done: false
          cover: "fourth-way"
          pitch: "Ouspensky's answers to students at his meetings in London and New York over more than twenty years, arranged by topic after his death. Where In Search of the Miraculous tells the story, this is the practical side: how to observe yourself and do the work in ordinary life."
        - title: "The Charisma Myth"
          pages: 272
          year: 2012
          done: false
          cover: "charisma-myth"
          pitch: "Olivia Fox Cabane argues charisma is learnable behavior (presence, power and warmth), not an inborn trait. Concrete exercises for coming across better in interviews, pitches and first meetings."
        - title: "The 4 Disciplines of Execution"
          pages: 352
          year: 2012
          done: false
          cover: "four-disciplines-of-execution"
          pitch: "A system for executing strategy despite the daily whirlwind: focus on the wildly important, act on lead measures, keep a compelling scoreboard, hold a cadence of accountability. Usable for a small team or your own goals."
        - title: "The 21 Irrefutable Laws of Leadership"
          pages: 336
          year: 1998
          done: false
          cover: "21-laws-of-leadership"
          pitch: "John Maxwell's 21 laws, from the Law of the Lid (your leadership ability caps your effectiveness) to the Law of Legacy. Each is short and story-driven, so it's a book to dip in and out of."
        - title: "How to Get Rich"
          pages: 304
          year: 2006
          done: false
          cover: "how-to-get-rich"
          pitch: "Felix Dennis, founder of Maxim magazine, on what getting rich actually takes: ownership, persistence and accepting the costs. Blunt, funny and unusually honest about whether being rich is even worth it."
        - title: "The Millionaire Fastlane"
          pages: 336
          year: 2011
          done: false
          cover: "millionaire-fastlane"
          pitch: "MJ DeMarco's argument against getting rich slowly through a job and decades of saving: build a business system that scales beyond your hours. Abrasive in places, but it reframes products and leverage well."
        - title: "DotCom Secrets"
          year: 2015
          done: false
          cover: "dotcom-secrets"
          pitch: "ClickFunnels co-founder Russell Brunson's trilogy on selling online: build a sales funnel, become an expert people trust, then fill the funnel with traffic."
          series:
            - title: "DotCom Secrets"
              pages: 300
              done: false
            - title: "Expert Secrets"
              pages: 384
              done: false
              pitch: "How to turn what you know into a following that will pay for your advice: tell your origin story, build a movement and pitch without sounding like a salesman."
            - title: "Traffic Secrets"
              pages: 336
              done: false
              pitch: "Where your dream customers already gather online, and how to get them into your funnel, platform by platform."
        - title: "Million Dollar Weekend"
          pages: 272
          year: 2024
          done: false
          cover: "million-dollar-weekend"
          pitch: "Noah Kagan, an early Facebook employee and the founder of AppSumo, on getting past the fear of starting: find a problem, pre-sell a fix and test the business idea in a weekend."
        - title: "Entrepreneur Revolution"
          pages: 272
          year: 2013
          done: false
          cover: "entrepreneur-revolution"
          pitch: "Daniel Priestley on breaking out of an industrial-age job mindset and building a small business around what you do best."
        - title: "The Productivity Project"
          pages: 304
          year: 2016
          done: false
          cover: "productivity-project"
          pitch: "Chris Bailey spent a year testing productivity advice on himself (extreme schedules, isolation, meditation) and reports what actually works. Managing time, attention and energy, tested rather than preached."
        - title: "The Entrepreneur's Guide to Keeping Your Sh*t Together"
          pages: 200
          year: 2018
          done: false
          cover: "keeping-your-sht-together"
          pitch: "Psychologist Sherry Walling on the mental side of running a company: stress, isolation, burnout and relationships. Written with her husband, Rob Walling."
        - title: "A Concise Introduction to Pure Mathematics"
          pages: 330
          year: 2000
          done: false
          cover: "concise-intro-pure-mathematics"
          pitch: "Martin Liebeck's on-ramp from calculating to proving: sets, real numbers, primes, complex numbers and countability, in short chapters with exercises. If puzzles like Sudoku are fun, this is where math starts feeling like that."
        - title: "Critical Thinking, Logic & Problem Solving"
          pages: 190
          year: 2023
          done: false
          cover: "critical-thinking-logic-problem-solving"
          pitch: "A 4-in-1 beginner's toolkit: spotting logical fallacies, structured problem solving and better decisions. Not a deep text, but a fast refresher on reasoning tools you use every day in planning and incident reviews."
        - title: "The Long and the Short of It"
          pages: 96
          year: 2009
          done: false
          cover: "long-and-short-of-it"
          pitch: "Economist John Kay's guide to investing for smart people outside the finance industry: how markets work, what fees cost you and how to manage your own portfolio sensibly."
        - title: "Millionaire Mission"
          pages: 352
          year: 2024
          done: false
          cover: "millionaire-mission"
          pitch: "Brian Preston of The Money Guy Show lays out his nine-step Financial Order of Operations, a ranked answer to what you should do with your next dollar."
        - title: "Rich AF"
          pages: 272
          year: 2023
          done: false
          cover: "rich-af"
          pitch: "Vivian Tu, a former Wall Street trader known online as Your Rich BFF, covers budgeting, debt, investing and negotiating pay in plain, funny language for people who never learned money at home."
        - title: "Tax-Free Wealth"
          pages: 288
          year: 2012
          done: false
          cover: "tax-free-wealth"
          pitch: "Tom Wheelwright, Robert Kiyosaki's CPA, argues the US tax code is a set of incentives you can line up with through business and real estate. A natural follow-up to Rich Dad Poor Dad; check specifics with your own CPA."
        - title: "What Every Real Estate Investor Needs to Know About Cash Flow"
          pages: 224
          year: 2004
          done: false
          cover: "real-estate-cash-flow"
          pitch: "Frank Gallinelli's reference for the numbers behind rental property: cash flow, cap rate, NOI, cash-on-cash return and 33 more measures. The math to run before buying anything with a tenant in it."
        - title: "Main Street Millionaire"
          pages: 272
          year: 2024
          done: false
          cover: "main-street-millionaire"
          pitch: "Codie Sanchez makes the case for buying boring, profitable small businesses like laundromats and plumbing companies instead of starting from scratch, and walks through finding, financing and running them."
        - title: "12 Months to $1 Million"
          pages: 288
          year: 2020
          done: false
          cover: "twelve-months-to-a-million"
          pitch: "Ryan Daniel Moran's plan for building an e-commerce brand to a million dollars in sales within a year: pick a product, serve one specific customer and expand from there."
        - title: "Go for No!"
          pages: 112
          year: 2007
          done: false
          cover: "go-for-no"
          pitch: "A short sales fable with one idea: set goals for how many times you hear no, not yes. It turns rejection into a metric and makes outreach feel like a game instead of a verdict."
        - title: "The Book on High Ticket Sales"
          pages: 220
          year: 2023
          done: false
          cover: "high-ticket-sales"
          pitch: "Chad Aleo's guide to remote closing, selling expensive offers over the phone, from landing the job to handling objections. A short, practical sales manual."
        - title: "The Greatest Salesman in the World"
          pages: 128
          year: 1968
          done: false
          cover: "greatest-salesman"
          pitch: "A short parable about a camel boy in the ancient world who becomes the greatest salesman alive by living out ten scrolls of wisdom. You're meant to read each scroll every day for a month."
        - title: "The Alter Ego Effect"
          pages: 320
          year: 2019
          done: false
          cover: "alter-ego-effect"
          pitch: "Performance coach Todd Herman's method: build a deliberate alter ego for the arenas where you freeze, like sales calls, the gym or a hard conversation. Sounds gimmicky; it's a structured look at why personas like Kobe's 'Black Mamba' work."
        - title: "The 5 Second Rule"
          pages: 240
          year: 2017
          done: false
          cover: "five-second-rule"
          pitch: "Mel Robbins's one trick: count 5-4-3-2-1 and move before your brain talks you out of it, plus the stories and research she builds around it."
        - title: "Awaken the Giant Within"
          pages: 544
          year: 1991
          done: false
          cover: "awaken-the-giant-within"
          pitch: "Tony Robbins on taking control of your emotions, habits, money and relationships through the decisions you make and the questions you ask yourself."
        - title: "Master Your Emotions"
          pages: 270
          year: 2018
          done: false
          cover: "master-your-emotions"
          pitch: "Thibaut Meurisse's practical guide to how emotions form and how to loosen the grip of negative ones. Short and exercise-driven, and this edition is the hands-on workbook."
        - title: "The Six Pillars of Self-Esteem"
          pages: 368
          year: 1994
          done: false
          cover: "six-pillars-of-self-esteem"
          pitch: "Nathaniel Branden treats self-esteem as something you build through six practices, among them living consciously, self-responsibility and personal integrity."
        - title: "Models"
          pages: 248
          year: 2011
          done: false
          cover: "models"
          pitch: "Mark Manson's dating book built on honesty: attraction comes from being invested in your own life and open about what you want, and pickup tricks get in the way."
        - title: "How to Not Die Alone"
          pages: 336
          year: 2021
          done: false
          cover: "how-to-not-die-alone"
          pitch: "Logan Ury, who led relationship research at Hinge, brings behavioral science to modern dating: the three dating tendencies, why the 'spark' is overrated, and how to actually decide. Practical and surprisingly kind."
        - title: "The Way of the Superior Man"
          pages: 208
          year: 1997
          done: false
          cover: "way-of-the-superior-man"
          pitch: "David Deida's short, blunt chapters on masculine purpose, relationships and sexuality. Polarizing, and widely read in men's groups."
        - title: "The Art of Seduction"
          pages: 466
          year: 2001
          done: false
          cover: "art-of-seduction"
          pitch: "Robert Greene catalogs seducer types and the stages of seduction, drawn from figures like Cleopatra and Casanova. Useful for spotting manipulation as well as practicing charm."
        - title: "Sovereignty"
          pages: 220
          year: 2018
          done: false
          cover: "sovereignty"
          pitch: "Ryan Michler, founder of Order of Man, on men taking ownership of their lives: responsibility, discipline, and leading at home and in their community. Direct and demanding, in the same vein as Wild at Heart."
        - title: "The Four Agreements"
          pages: 160
          year: 1997
          done: false
          cover: "four-agreements"
          pitch: "Four rules drawn from Toltec wisdom: be impeccable with your word, don't take anything personally, don't make assumptions, always do your best. A one-evening read that's easy to remember and hard to practice."
        - title: "The Power of Now"
          pages: 236
          year: 1997
          done: false
          cover: "power-of-now"
          pitch: "Eckhart Tolle's guide to living in the present instead of in your thinking mind. Spiritual rather than scientific, but the core practice, noticing the voice in your head instead of being it, is close kin to modern mindfulness."
        - title: "A New Earth"
          pages: 316
          year: 2005
          done: false
          cover: "new-earth"
          pitch: "Eckhart Tolle's follow-up to The Power of Now, on how the ego drives our suffering and what changes when you start noticing it. Oprah's book club turned it into a phenomenon."
        - title: "The Slight Edge"
          pages: 224
          year: 2005
          done: false
          cover: "slight-edge"
          pitch: "Jeff Olson's argument that small daily choices, easy to do and just as easy to skip, compound over the years into success or failure."
        - title: "Think and Grow Rich"
          pages: 320
          year: 1937
          done: false
          cover: "think-and-grow-rich"
          pitch: "Napoleon Hill's steps to success, which he said came from interviewing rich men like Andrew Carnegie: burning desire, faith, persistence and a \"mastermind\" group. One of the best-selling self-help books ever, though historians doubt many of his interview claims."
        - title: "As a Man Thinketh"
          pages: 64
          year: 1903
          done: false
          cover: "as-a-man-thinketh"
          pitch: "A 1903 essay you can finish in under an hour, arguing that your character and circumstances grow out of your habitual thoughts. Half the modern self-help shelf is a remix of it, so it's worth reading the source."
        - title: "The Mass Psychology of Fascism"
          pages: 400
          year: 1933
          done: false
          cover: "mass-psychology-of-fascism"
          pitch: "Wilhelm Reich, a former student of Freud, tries to explain why ordinary Germans backed fascism against their own interests, pinning it on sexual repression and the authoritarian family. Banned by the Nazis; decades later the US government burned his books over his unrelated orgone claims."
        - title: "Modern Money Mechanics"
          pages: 50
          year: 1961
          done: false
          cover: "modern-money-mechanics"
          pitch: "A booklet the Federal Reserve Bank of Chicago put out to explain how banks create money when they make loans. Short, dry and straight from the source."
        - title: "Medical Nemesis"
          pages: 294
          year: 1975
          done: false
          cover: "medical-nemesis"
          pitch: "Ivan Illich argues that past a certain point, modern medicine causes as much harm as it cures, from side effects to people losing the ability to cope with pain and death on their own terms. Later reissued as Limits to Medicine."
        - title: "Sex, Ecology, Spirituality"
          pages: 880
          year: 1995
          done: false
          cover: "sex-ecology-spirituality"
          pitch: "Ken Wilber's huge attempt to fit science, philosophy and religion into one map, and the book where he first laid out his four quadrants: the inner and outer sides of individuals and of groups."
        - title: "The Book of Shadow Work"
          pages: 200
          year: 2025
          done: false
          cover: "book-of-shadow-work"
          pitch: "Keila Shaheen, author of the viral Shadow Work Journal, expands on Jung's idea of the shadow: finding and accepting the parts of yourself you hide, with interviews from practitioners and her own story."
        - title: "Persuasive Pro-Life"
          pages: 336
          year: 2014
          done: false
          cover: "persuasive-pro-life"
          pitch: "Trent Horn's guide to talking about abortion in everyday conversation: how to make the pro-life case calmly and answer the common counterarguments."
        - title: "Made This Way"
          pages: 240
          year: 2018
          done: false
          cover: "made-this-way"
          pitch: "Leila Miller and Trent Horn help Catholic parents explain the Church's teaching on marriage, sexuality and other moral questions to their kids."
        - title: "The Death of the West"
          pages: 320
          year: 2002
          done: false
          cover: "death-of-the-west"
          pitch: "Pat Buchanan, former Nixon and Reagan adviser and presidential candidate, argues that falling birth rates, mass immigration and cultural change threaten the survival of Western nations."
        - title: "Right Wing Revolution"
          pages: 240
          year: 2024
          done: false
          cover: "right-wing-revolution"
          pitch: "Turning Point USA founder Charlie Kirk lays out how he wanted conservatives to push back against what he called woke ideology in schools, business and culture."
        - title: "The Art of the Deal"
          pages: 372
          year: 1987
          done: false
          cover: "art-of-the-deal"
          pitch: "Whatever you think of the author, it's a firsthand account of 1980s New York dealmaking: leverage, hype and being willing to walk away. Read it as a negotiation case study and decide for yourself which tactics are worth keeping."
        - title: "The Life-Changing Magic of Tidying Up"
          pages: 224
          year: 2011
          done: false
          cover: "life-changing-magic-of-tidying-up"
          pitch: "Marie Kondo's KonMari method: tidy by category, all at once, and keep only what sparks joy. Ruthless about stuff in a way that tends to spill over into calendars and commitments too."
        - title: "The Life-Changing Manga of Tidying Up"
          pages: 192
          year: 2017
          done: false
          cover: "life-changing-manga-of-tidying-up"
          pitch: "Marie Kondo's method told as a graphic novel: a young woman in Tokyo learns to keep only what sparks joy. The fastest way to get the KonMari idea, and a fun companion to the original book."
        - title: "Oil Trading Manual"
          pages: 600
          year: 1995
          done: false
          cover: "oil-trading-manual"
          pitch: "The industry reference on how physical and paper oil actually trade: contracts, pricing, futures, hedging and risk. Dense, but it explains a market that quietly sets the price of nearly everything else."
        - title: "The Creature from Jekyll Island"
          pages: 608
          year: 1994
          done: false
          cover: "creature-from-jekyll-island"
          pitch: "G. Edward Griffin's account of the secret 1910 meeting on Jekyll Island where bankers drafted the plan for the Federal Reserve, and his case that the Fed works as a banking cartel. The meeting really happened; economists reject much of his reading of it, so pair it with Modern Money Mechanics."
        - title: "The Science of Being Well"
          pages: 100
          year: 1910
          done: false
          cover: "science-of-being-well"
          pitch: "Wallace D. Wattles, author of The Science of Getting Rich, applies New Thought ideas to health: right thinking, eating, breathing and sleep. Read it as a period piece, not as medical advice."
        - title: "Reality Transurfing"
          pages: 300
          year: 2004
          done: false
          cover: "reality-transurfing"
          pitch: "Vadim Zeland, a former Russian physicist, claims reality is a field of possible versions and you slide between them by managing intention and letting go of \"importance\". Esoteric self-help, closer to The Power of Now than to physics."
        - title: "The Secret"
          pages: 198
          year: 2006
          done: false
          cover: "the-secret"
          pitch: "Rhonda Byrne's bestseller on the \"law of attraction\": think about what you want with enough conviction and the universe delivers it. A cultural phenomenon with no scientific backing."
        - title: "The Adam and Eve Story"
          pages: 200
          year: 1963
          done: false
          cover: "adam-and-eve-story"
          pitch: "Chan Thomas argues that Earth's crust periodically slips and wipes out civilization, and that flood myths remember the last time. The CIA released a copy it had kept classified, which gave it a cult following; geologists don't accept the theory."
        - title: "Why We're Catholic"
          pages: 208
          year: 2017
          done: true
          rating: 2.5
          cover: "why-were-catholic"
          pitch: "Trent Horn's plain case for the Catholic faith, from the existence of God and the Resurrection to the Church itself, for skeptics and for Catholics who struggle to explain what they believe."
          blurb: "If you want most of the common misconceptions about the Catholic faith answered, this is a great start. It's a book you'd hand someone to lower their guard against the faith."
# Films — three Netflix-style rows, Movies, Shows and Anime, drawn and ordered just like
# the books (impossible-list/cover-card.html): watched ones by rating, then the
# rest in the order written here, most recommended first. kind (movie or show)
# picks the wording and the poster folder: assets/img/movies/<cover>.webp or
# assets/img/shows/<cover>.webp. A shelf sets it for its entries; an entry can
# override it (the anime films on the Anime shelf). year = release (first air date for a show).
# series → a film franchise, or a show with a sequel series, in release order:
# the cover is the first part's poster and <cover>-1, -2 … are the later parts,
# so each part's pitch follows its poster in the drawer (the first part shows
# the entry's pitch). rating, status, blurb and current: true ("Watching"
# badge) work as they do on books, and so do done, more, state and seen (see
# the books' notes): one I've dropped is state: dropped with seen in minutes.
# minutes → runtime: a film's, each part's in a series, or a show's whole run
# to date (episodes × length).
films:
  label: "Films"
  shelves:
    - label: "Movies"
      kind: "movie"
      items:
        - title: "Star Wars"
          year: 1977
          done: true
          rating: 4.0
          cover: "star-wars"
          pitch: "The Skywalker saga: nine films across three trilogies, all about one family. The original trilogy is the must-see, and the prequels were our childhood, memes and all."
          blurb: "This was a nostalgia watch and formative for my childhood, my dog's namesake was Luke Skywalker. I had the lightsabers as a kid playing with my brother. The latter third of this collection was trash, but that doesn't spoil what it once was for me."
          series:
            - title: "A New Hope"
              minutes: 121
              done: true
            - title: "The Empire Strikes Back"
              minutes: 124
              done: true
              pitch: "The Empire chases the rebels from the ice planet Hoth to Cloud City, Luke trains with Yoda, and it ends on the most famous twist in movies."
            - title: "Return of the Jedi"
              minutes: 131
              done: true
              pitch: "Han is rescued from Jabba, the rebels attack a second Death Star, and Luke faces Vader and the Emperor. Ewoks included."
            - title: "The Phantom Menace"
              minutes: 136
              done: true
              pitch: "Decades before A New Hope, two Jedi find a slave boy named Anakin Skywalker on Tatooine. Podracing, Darth Maul and Duel of the Fates."
            - title: "Attack of the Clones"
              minutes: 142
              done: true
              pitch: "Ten years later, Anakin guards Senator Padmé Amidala while Obi-Wan uncovers a secret clone army, and the Clone Wars begin."
            - title: "Revenge of the Sith"
              minutes: 140
              done: true
              pitch: "Anakin falls to the dark side and becomes Darth Vader as the Republic turns into the Empire. The best of the prequels."
            - title: "The Force Awakens"
              minutes: 138
              done: true
              pitch: "Thirty years after Return of the Jedi, a scavenger named Rey and a runaway stormtrooper named Finn fall in with Han Solo and Chewbacca."
            - title: "The Last Jedi"
              minutes: 152
              done: true
              pitch: "Rey finds Luke Skywalker hiding on a remote island while the Resistance runs from the First Order. The most argued-about film in the saga."
            - title: "The Rise of Skywalker"
              minutes: 142
              done: true
              pitch: "Somehow the Emperor is back, and Rey, Finn and Poe race to find him before his fleet launches. The end of the Skywalker saga."
        - title: "Harry Potter"
          year: 2001
          done: false
          rating: 3.0
          cover: "harry-potter"
          pitch: "Eight films following Harry from his first letter to the last stand against Voldemort, with the same young cast growing up on screen over a decade. If you were born in the 90s, each one came out right around the age Harry was in it."
          blurb: "I technically have watched them all in a movie marathon that I fell asleep for a few movies through, so it needs an actual watch. Growing up Seventh Day Adventist, I wasn't really allowed to watch this, but seeing the first movie a few times, I think it's good."
          series:
            - title: "The Sorcerer's Stone"
              minutes: 152
              done: true
            - title: "The Chamber of Secrets"
              minutes: 161
              done: false
              pitch: "Something is petrifying students, and the writing on the wall says the Chamber of Secrets has been opened. Harry's second year, with a basilisk and a flying car."
            - title: "The Prisoner of Azkaban"
              minutes: 142
              done: false
              pitch: "A convicted murderer escapes Azkaban, apparently to find Harry. Alfonso Cuarón took over as director, and the series gets darker and better looking from here."
            - title: "The Goblet of Fire"
              minutes: 157
              done: false
              pitch: "Someone enters Harry into the deadly Triwizard Tournament, and the final task ends with Voldemort back in a body."
            - title: "The Order of the Phoenix"
              minutes: 138
              done: false
              pitch: "The Ministry won't admit Voldemort is back and sends Dolores Umbridge to take over Hogwarts, so Harry starts teaching his friends to fight in secret."
            - title: "The Half-Blood Prince"
              minutes: 153
              done: false
              pitch: "Dumbledore walks Harry through old memories of Voldemort's past to find the secret of his immortality, while Draco Malfoy works on a mission of his own."
            - title: "The Deathly Hallows – Part 1"
              minutes: 146
              done: false
              pitch: "No Hogwarts this time. Harry, Ron and Hermione are on the run, hunting Horcruxes across Britain while Voldemort takes over the Ministry."
            - title: "The Deathly Hallows – Part 2"
              minutes: 130
              done: false
              pitch: "The Battle of Hogwarts and the final duel. It was the highest-grossing film of 2011."
        - title: "The Lord of the Rings"
          year: 2001
          done: true
          rating: 5.0
          cover: "lord-of-the-rings"
          pitch: "Peter Jackson shot all three films back to back in New Zealand, and every fantasy adaptation since gets measured against them. Watch the extended editions if you have the weekend."
          blurb: "This is peak fantasy for me. It's a masterpiece and you don't need me to tell you that. However, I had my very first beer called Sobering Thought in the Green Dragon Inn. That's the 1% beer they drank on the actual set!"
          series:
            - title: "The Fellowship of the Ring"
              minutes: 178
              done: true
            - title: "The Two Towers"
              minutes: 179
              done: true
              pitch: "The Fellowship splits up. Frodo and Sam follow Gollum toward Mordor, while Aragorn's company ends up defending Helm's Deep against an army of Uruk-hai."
            - title: "The Return of the King"
              minutes: 201
              done: true
              pitch: "The war comes to Minas Tirith while Frodo and Sam make the last climb up Mount Doom. It won all eleven Oscars it was nominated for."
        - title: "Toy Story"
          year: 1995
          done: true
          rating: 2.0
          cover: "toy-story"
          pitch: "The first fully computer-animated feature film. Woody and Buzz grew up alongside us, and Toy Story 3, where Andy leaves for college, wrecked a generation of teenagers."
          blurb: "The first one was good, the other ones weren't so memorable to me. I remember playing I think an old N64 game based on Toy Story that was fun."
          series:
            - title: "Toy Story"
              minutes: 81
              done: true
            - title: "Toy Story 2"
              minutes: 92
              done: true
              pitch: "A toy collector steals Woody, who learns he's a valuable collectible, while Buzz leads a rescue across town."
            - title: "Toy Story 3"
              minutes: 103
              done: true
              pitch: "Andy is leaving for college, and the toys end up donated to a daycare run by a strawberry-scented bear. Bring tissues."
            - title: "Toy Story 4"
              minutes: 100
              done: false
              skip: true
              pitch: "Bonnie makes a toy out of a spork named Forky, and a road trip reunites Woody with Bo Peep."
            - title: "Toy Story 5"
              minutes: 100
              done: false
              skip: true
              pitch: "The toys face a new kind of rival: a tablet called Lilypad that Bonnie can't put down."
        - title: "Jurassic Park"
          minutes: 127
          year: 1993
          done: true
          rating: 2.5
          cover: "jurassic-park"
          pitch: "A billionaire clones dinosaurs for a theme park, and the power goes out during the preview tour. Spielberg's mix of animatronics and early CGI still looks better than plenty of films made since."
          blurb: "Honestly, the memories I have from the melody alone made this movie worth it for me. And the MEMES, that \"life.. uh.. finds a way\" have made plenty of memorable moments for me."
        - title: "Back to the Future"
          year: 1985
          done: true
          rating: 3.0
          cover: "back-to-the-future"
          pitch: "Marty McFly takes Doc Brown's DeLorean back to 1955 and accidentally gets between his parents before they fall in love. Almost every setup in the first act pays off by the end."
          blurb: "Classic trilogy I used to watch with my family every now and again. Shame we don't have widely used hoverboards in the year 2026 irl."
          series:
            - title: "Back to the Future"
              minutes: 116
              done: true
            - title: "Back to the Future Part II"
              minutes: 108
              done: true
              pitch: "Doc takes Marty to 2015 to fix his future kids' problems, and a stolen sports almanac rewrites 1985. Hoverboards and self-lacing shoes."
            - title: "Back to the Future Part III"
              minutes: 118
              done: true
              pitch: "Marty goes back to 1885 to save Doc from being shot in the Old West. A western, with a steam train pushing the DeLorean to 88 mph."
        - title: "The Lion King"
          minutes: 88
          year: 1994
          done: true
          rating: 3.0
          cover: "lion-king"
          pitch: "Hamlet with lions: a young prince runs away after his uncle kills his father, and has to come home to take back the throne. Elton John's songs and Hans Zimmer's score, from the peak of Disney's 90s run."
          blurb: "It's great. The musical score is probably the most memorable out of all Disney films. I can play \"In the Jungle\" on the Ocarina."
        - title: "Dune"
          year: 2021
          done: false
          cover: "dune"
          pitch: "Denis Villeneuve's adaptation of Frank Herbert's novel: a noble family takes over the desert planet Arrakis and its spice, and is betrayed within weeks. Huge, slow and beautiful, with a Hans Zimmer score you feel in your chest."
          series:
            - title: "Dune: Part One"
              minutes: 155
              done: false
            - title: "Dune: Part Two"
              minutes: 166
              done: false
              pitch: "Paul joins the Fremen, learns the desert, and rises toward the holy war he keeps seeing in his visions."
            - title: "Dune: Part Three"
              done: false
              pitch: "Adapts Herbert's Dune Messiah: Paul, now emperor of the known universe, holds more power than one man was meant to. In theaters December 18, 2026, and I have tickets."
        - title: "The Shawshank Redemption"
          minutes: 142
          year: 1994
          done: false
          cover: "shawshank-redemption"
          pitch: "A banker convicted of killing his wife spends two decades in Shawshank prison, where he finds a friend in Red and a way to keep hoping. It flopped in theaters, then found its audience on video and cable."
        - title: "Project Hail Mary"
          minutes: 156
          year: 2026
          done: false
          cover: "project-hail-mary"
          pitch: "Ryan Gosling is Ryland Grace in Phil Lord and Christopher Miller's adaptation of Andy Weir's novel, one of the biggest box office hits of 2026. Read the book first if you can, then watch it."
        - title: "Good Will Hunting"
          minutes: 126
          year: 1997
          done: false
          cover: "good-will-hunting"
          pitch: "A janitor at MIT turns out to be a math genius, and a therapist played by Robin Williams tries to get through to him. Matt Damon and Ben Affleck won the screenplay Oscar for writing it."
        - title: "The Matrix"
          year: 1999
          done: false
          rating: 2.0
          cover: "matrix"
          pitch: "A hacker named Neo learns the world is a simulation run by machines, and that he might be the one to end it. Bullet time and kung fu wrapped around a question about reality people still argue over."
          blurb: "I think this is one of those movies where the premise carries it more than the substance. The writing wasn't bad, it in fact had great moments with the pills/spoon/dodging. I just wasn't hooked enough to care to watch the sequels."
          series:
            - title: "The Matrix"
              minutes: 136
              done: true
            - title: "The Matrix Reloaded"
              minutes: 138
              done: false
              pitch: "Neo, Trinity and Morpheus try to save Zion from a machine army, and Neo meets the Architect who built the Matrix. The freeway chase is the highlight."
            - title: "The Matrix Revolutions"
              minutes: 129
              done: false
              pitch: "The machines reach Zion, and Neo travels to the machine city to make a deal."
            - title: "The Matrix Resurrections"
              minutes: 148
              done: false
              pitch: "Twenty years later, Neo is a game designer who doesn't remember being Neo. Lana Wachowski's sequel is half reunion and half joke about sequels."
        - title: "The Dark Knight Trilogy"
          year: 2005
          done: true
          rating: 3.0
          cover: "dark-knight-trilogy"
          pitch: "Christopher Nolan's Batman, played straight as a crime saga. Heath Ledger's Joker won a posthumous Oscar and is still the villain every comic book movie gets compared to."
          blurb: "Who doesn't love a good Batman film, and Heath Ledger's Joker is by FAR my favorite. Maybe I need to give it a re-watch to score it higher."
          series:
            - title: "Batman Begins"
              minutes: 140
              done: true
            - title: "The Dark Knight"
              minutes: 152
              done: true
              pitch: "The Joker arrives in Gotham with no plan and no limits, and pushes Batman, Commissioner Gordon and Harvey Dent to breaking point."
            - title: "The Dark Knight Rises"
              minutes: 164
              done: true
              pitch: "Eight years later, Bane takes Gotham hostage and a broken Bruce Wayne has to come back as Batman."
        - title: "Shrek"
          year: 2001
          done: false
          rating: 3.0
          cover: "shrek"
          pitch: "An ogre goes on a quest to rescue a princess so he can get his swamp back. It made fun of every Disney fairytale and won the first Oscar for Best Animated Feature."
          blurb: "Great moments, super meme-able. Has a couple of my favorite songs such as All Star, Hallelujah, Believer, Boots are made for Walking, Living la Vida Loca. Though, Farquaad did nothing wrong and ran a good kingdom by mostly any metric that's relevant. Shrek is a villain painted to be a hero if you divorce your feelings from the plot."
          series:
            - title: "Shrek"
              minutes: 90
              done: true
            - title: "Shrek 2"
              minutes: 93
              done: true
              pitch: "Shrek meets Fiona's parents in Far Far Away, along with Puss in Boots and a Fairy Godmother with plans of her own. Plenty of people think it beats the first."
            - title: "Shrek the Third"
              minutes: 93
              done: true
              pitch: "Shrek has to track down the next heir to the throne, a teenage Arthur, before he's stuck being king."
            - title: "Shrek Forever After"
              minutes: 93
              done: false
              pitch: "A deal with Rumpelstiltskin drops Shrek into a world where he was never born."
        - title: "The Avengers"
          year: 2012
          done: true
          rating: 2.5
          cover: "avengers"
          pitch: "Marvel spent four years of solo films building up to one team-up. These four Avengers films are the spine of the Infinity Saga, and the solo movies fill in the gaps."
          blurb: "It's Action Slop. It's fun to see the fun effects. However with a cast this big and the movies making a cinematic universe, it's a little exhausting to keep track of. Mile wide and inch deep."
          series:
            - title: "The Avengers"
              minutes: 143
              done: true
            - title: "Age of Ultron"
              minutes: 141
              done: true
              pitch: "Tony Stark builds an AI to protect the world, and it decides humans are the threat."
            - title: "Infinity War"
              minutes: 149
              done: true
              pitch: "Thanos goes after the six Infinity Stones, and nearly every Marvel hero so far stands in his way. It ends on a snap."
            - title: "Endgame"
              minutes: 181
              done: true
              pitch: "The survivors of the snap get one shot at undoing it. The payoff for twenty-two films, and for two years the highest-grossing film ever."
        - title: "Forrest Gump"
          minutes: 142
          year: 1994
          done: true
          rating: 2.0
          cover: "forrest-gump"
          pitch: "A kind, simple man from Alabama stumbles through thirty years of American history, from Vietnam to a ping pong tour of China, while waiting for Jenny. It won Best Picture."
          blurb: "I thought it was funny, and had a couple of good lines. I did see it young and didn't really get the relevance."
        - title: "Hacksaw Ridge"
          minutes: 139
          year: 2016
          done: false
          cover: "hacksaw-ridge"
          pitch: "The true story of Desmond Doss, an Army medic who refused to carry a weapon because of his faith, then saved about 75 men under fire at Okinawa. Mel Gibson directs Andrew Garfield, and the battle scenes are brutal."
        - title: "Braveheart"
          minutes: 178
          year: 1995
          done: false
          cover: "braveheart"
          pitch: "Mel Gibson directs and stars as William Wallace, who leads the Scots against England's Edward I at the end of the 1200s. Three hours of battles, betrayal and the most famous freedom speech in film, and it won Best Picture. My mom's favorite movie."
        - title: "Excalibur"
          minutes: 140
          year: 1981
          done: false
          cover: "excalibur"
          pitch: "John Boorman's King Arthur, from the sword in the stone to the fall of Camelot: Merlin, Lancelot and Guinevere, and the quest for the Grail, in gleaming armor and set to Wagner and Orff's \"O Fortuna\". Operatic and strange. My dad's favorite movie."
        - title: "About Time"
          minutes: 123
          year: 2013
          done: false
          cover: "about-time"
          pitch: "A young man learns that the men in his family can travel back through their own lives, and uses it first for love and then for something bigger. Richard Curtis wrote it, with Bill Nighy as his dad."
        - title: "Finding Nemo"
          year: 2003
          done: true
          rating: 3.0
          cover: "finding-nemo"
          pitch: "A nervous clownfish crosses the ocean to find his son, with a forgetful blue tang named Dory along for the ride."
          blurb: "I probably saw the first movie over 20 times as it was the only movie we had on a house boat for like a week and we just put it on for background noise for the kids. Great movie, and the sequel was also fun."
          series:
            - title: "Finding Nemo"
              minutes: 100
              done: true
            - title: "Finding Dory"
              minutes: 97
              done: true
              pitch: "Dory remembers she has a family and sets off to find them, ending up inside a California marine institute."
        - title: "Home Alone"
          year: 1990
          done: true
          rating: 2.5
          cover: "home-alone"
          pitch: "Kevin McCallister gets left behind when his family flies to Paris for Christmas, and defends the house from two burglars with paint cans and a blowtorch."
          blurb: "It was an adorable set of movies, and as the middle child who has been forgotten a couple of times, I find it relatable."
          series:
            - title: "Home Alone"
              minutes: 103
              done: true
            - title: "Home Alone 2: Lost in New York"
              minutes: 120
              done: true
              pitch: "Kevin gets on the wrong plane, ends up alone in New York and runs into the same two burglars."
        - title: "Indiana Jones"
          year: 1981
          done: true
          rating: 2.5
          cover: "indiana-jones"
          pitch: "Harrison Ford as an archaeologist who keeps getting into fistfights with Nazis over ancient relics. Raiders of the Lost Ark is the adventure movie in its purest form."
          blurb: "I saw all these movies with my dad, and he really enjoys this stuff. I have a good time as well but if it weren't for my dad, I probably wouldn't go and see these. Blows my mind that Indy wasn't at all relevant in the first movie to the plot."
          series:
            - title: "Raiders of the Lost Ark"
              minutes: 115
              done: true
            - title: "Temple of Doom"
              minutes: 118
              done: true
              pitch: "A prequel set in India: Indy, a nightclub singer and a kid named Short Round take on a cult. The darkest of the five, mine cart chase included."
            - title: "The Last Crusade"
              minutes: 127
              done: true
              pitch: "Indy and his father, played by Sean Connery, race the Nazis to the Holy Grail. The funniest of the films."
            - title: "Kingdom of the Crystal Skull"
              minutes: 122
              done: true
              pitch: "It's 1957, the villains are Soviets and the relic is a crystal skull with ties to aliens. Fans are still sore about the fridge."
            - title: "Dial of Destiny"
              minutes: 154
              done: true
              pitch: "An aging Indy goes after Archimedes' dial before a former Nazi scientist can use it. Harrison Ford's last time in the hat."
        - title: "Spider-Man: Into the Spider-Verse"
          year: 2018
          done: false
          cover: "spider-verse"
          pitch: "Brooklyn teenager Miles Morales becomes Spider-Man and meets Spider-People from other dimensions. It looks like a comic book come to life, and studios have been borrowing the style ever since."
          series:
            - title: "Into the Spider-Verse"
              minutes: 117
              done: false
            - title: "Across the Spider-Verse"
              minutes: 140
              done: false
              pitch: "Miles follows Gwen Stacy across the multiverse and runs into a society of Spider-People who think his story has to go a certain way."
        - title: "E.T. the Extra-Terrestrial"
          minutes: 115
          year: 1982
          done: true
          rating: 1.5
          cover: "et-the-extra-terrestrial"
          pitch: "A boy hides a stranded alien in his house and helps him phone home. The bike flying past the moon became the logo of Spielberg's company, Amblin."
          blurb: "I liked space as a kid, even went to space camp. E.T. just looked kinda gross, and it didn't really give or grow my appreciation for space."
        - title: "Saving Private Ryan"
          minutes: 169
          year: 1998
          done: false
          cover: "saving-private-ryan"
          pitch: "After D-Day, a squad is sent behind enemy lines to bring home a paratrooper whose three brothers have all been killed. The Omaha Beach opening changed how war movies are shot."
        - title: "Interstellar"
          minutes: 169
          year: 2014
          done: false
          cover: "interstellar"
          pitch: "Crops are failing across Earth, so a former pilot leaves his kids behind to search for a new home through a wormhole near Saturn. The physicist Kip Thorne worked on the science, and Hans Zimmer's organ score does the rest."
        - title: "The Prestige"
          minutes: 130
          year: 2006
          done: false
          cover: "prestige"
          pitch: "Two rival magicians in Victorian London try to ruin each other over one trick. Nolan's puzzle box, with Hugh Jackman, Christian Bale and David Bowie as Nikola Tesla."
        - title: "Knives Out"
          year: 2019
          done: false
          cover: "knives-out"
          pitch: "Detective Benoit Blanc, Daniel Craig with a thick Southern drawl, investigates the death of a rich mystery novelist whose whole family had a motive. Rian Johnson's modern whodunits, each one a standalone case."
          series:
            - title: "Knives Out"
              minutes: 130
              done: false
            - title: "Glass Onion"
              minutes: 139
              done: false
              pitch: "Blanc joins a tech billionaire's murder-mystery weekend on his private Greek island, and the game turns real."
            - title: "Wake Up Dead Man"
              minutes: 144
              done: false
              pitch: "A disliked monsignor is found dead on Good Friday in a small upstate New York parish, and Blanc works the case with the young priest who looks most guilty, played by Josh O'Connor."
        - title: "Pirates of the Caribbean"
          year: 2003
          done: false
          rating: 4.0
          cover: "pirates-of-the-caribbean"
          pitch: "A movie based on a theme park ride had no business working, then Johnny Depp showed up as Captain Jack Sparrow. The first one is a great swashbuckler, and the sequels get bigger and stranger."
          blurb: "DUN DUN DUNNA DUH DUH DUN DUN DUNNA DA DA DUH DUN DA!"
          series:
            - title: "The Curse of the Black Pearl"
              minutes: 143
              done: true
            - title: "Dead Man's Chest"
              minutes: 151
              done: true
              pitch: "Jack owes his soul to Davy Jones, and everyone wants the chest that holds Jones's heart."
            - title: "At World's End"
              minutes: 169
              done: true
              pitch: "The crew sails to the land of the dead to bring Jack back for a last war against the East India Company."
            - title: "On Stranger Tides"
              minutes: 136
              done: true
              pitch: "Jack and Blackbeard race each other to the Fountain of Youth."
            - title: "Dead Men Tell No Tales"
              minutes: 129
              done: false
              pitch: "A ghost captain named Salazar escapes the Devil's Triangle to hunt Jack, while Will Turner's son searches for Poseidon's trident."
        - title: "Avatar"
          year: 2009
          done: false
          rating: 2.0
          cover: "avatar"
          pitch: "James Cameron's trip to the moon Pandora, and still the highest-grossing film ever made. The plot is simple, so watch it for the world, on the biggest screen you can find."
          blurb: "It's isekai for Americans. I think it was a fine movie but I have no desire to watch the sequels."
          series:
            - title: "Avatar"
              minutes: 162
              done: true
            - title: "The Way of Water"
              minutes: 192
              done: false
              pitch: "Jake Sully's family flees to Pandora's reef clans when the humans come back. Much of it was shot underwater."
            - title: "Fire and Ash"
              minutes: 197
              done: false
              pitch: "The Sullys run into the Ash People, a hostile Na'vi clan, as the war over Pandora goes on."
        - title: "The Incredibles"
          year: 2004
          done: false
          rating: 2.5
          cover: "incredibles"
          pitch: "Superheroes have been outlawed, so Mr. Incredible is stuck in an insurance job until a secret mission pulls his whole family back in. Brad Bird's spy movie in a supersuit."
          blurb: "I had a lot of fun with this as a kid. Idk why but it made super heroes feel a little more accessible to craft up? I started drawing some comic doodles around this time of various heroes."
          series:
            - title: "The Incredibles"
              minutes: 115
              done: true
            - title: "Incredibles 2"
              minutes: 118
              done: false
              pitch: "Picking up right where the first ends, Elastigirl goes on a mission while Bob stays home with the kids, and baby Jack-Jack's powers start showing up."
        - title: "Inception"
          minutes: 148
          year: 2010
          done: true
          rating: 1.5
          cover: "inception"
          pitch: "A team of thieves breaks into people's dreams, and this time they have to plant an idea instead of stealing one. Nolan's heist movie, with a spinning top ending people still argue about."
          blurb: "I don't have much thoughts on this, it didn't strike me as a particularly good twist, and I hardly remember the actual plot beyond the premise of entering peoples dreams."
        - title: "The Green Mile"
          minutes: 189
          year: 1999
          done: false
          cover: "green-mile"
          pitch: "A death row guard in 1935 meets a gentle giant convicted of murder who seems able to heal people. Tom Hanks, from a Stephen King serial novel."
        - title: "Spider-Man"
          year: 2002
          done: true
          rating: 3.0
          cover: "spider-man"
          pitch: "Sam Raimi's trilogy with Tobey Maguire, the Spider-Man our generation grew up on. The train fight in Spider-Man 2 is still one of the best superhero scenes there is."
          blurb: "Good super hero, great message. It also helps strengthen my own philosophy that all authority comes with accountability."
          series:
            - title: "Spider-Man"
              minutes: 121
              done: true
            - title: "Spider-Man 2"
              minutes: 127
              done: true
              pitch: "Peter Parker is broke, behind in school and losing his powers, and then Doctor Octopus shows up."
            - title: "Spider-Man 3"
              minutes: 139
              done: true
              pitch: "Venom, Sandman and a black suit that makes Peter strut down the street. The source of a hundred memes."
        - title: "The Hunger Games"
          year: 2012
          done: true
          rating: 3.0
          cover: "hunger-games"
          pitch: "Katniss Everdeen volunteers for a televised fight to the death to save her little sister, and turns the Capitol's show into the start of a revolution. The YA adaptation that actually worked."
          blurb: "I read all the books and saw all the movies. It was a fun novel experience for me and the fam. It kicked off the young adult genre for me."
          series:
            - title: "The Hunger Games"
              minutes: 142
              done: true
            - title: "Catching Fire"
              minutes: 146
              done: true
              pitch: "The Capitol sends Katniss and Peeta back into the arena with past winners, and this time the districts are watching. The best of the films."
            - title: "Mockingjay – Part 1"
              minutes: 123
              done: true
              pitch: "Katniss becomes the face of the rebellion in District 13's propaganda war against President Snow."
            - title: "Mockingjay – Part 2"
              minutes: 137
              done: true
              pitch: "The rebels march on the Capitol for the last fight."
            - title: "The Ballad of Songbirds & Snakes"
              minutes: 157
              done: true
              pitch: "A prequel set decades earlier: a young Coriolanus Snow mentors a girl from District 12 in the tenth Hunger Games."
        - title: "Monsters, Inc."
          year: 2001
          done: false
          rating: 2.0
          cover: "monsters-inc"
          pitch: "Monsters power their city with children's screams, and a little girl named Boo gets loose in the factory. Sulley and Mike are one of Pixar's best double acts."
          blurb: "It was a cute fun movie. Glad I saw it, but wasn't super impactful on me."
          series:
            - title: "Monsters, Inc."
              minutes: 92
              done: true
            - title: "Monsters University"
              minutes: 104
              done: false
              pitch: "A prequel: how Mike and Sulley went from rivals at scaring school to best friends."
        - title: "Gladiator"
          year: 2000
          done: false
          rating: 2.0
          cover: "gladiator"
          pitch: "A Roman general is betrayed by the new emperor, sold into slavery and fights his way back to Rome in the arena. Best Picture, and Best Actor for Russell Crowe."
          blurb: "I saw it as a kid and thought it was cool, but I need to give it a re-watch."
          series:
            - title: "Gladiator"
              minutes: 155
              done: true
            - title: "Gladiator II"
              minutes: 148
              done: false
              pitch: "Years later, Lucius, the boy from the first film, is enslaved and forced into the Colosseum himself."
        - title: "A Knight's Tale"
          minutes: 132
          year: 2001
          done: true
          rating: 5.0
          cover: "knights-tale"
          pitch: "A peasant squire fakes a noble pedigree to compete in medieval jousting tournaments, all set to a 70s rock soundtrack. Heath Ledger's breakout, with Paul Bettany as a gambling-addicted Geoffrey Chaucer."
          blurb: "My favorite film. When William comes back to his blind father. That genuinely gets a tear out of me."
        - title: "Coco"
          minutes: 105
          year: 2017
          done: false
          cover: "coco"
          pitch: "A boy who dreams of being a musician ends up in the Land of the Dead on Día de los Muertos and has to get home by sunrise. The ending gets everyone."
        - title: "The Godfather"
          year: 1972
          done: false
          cover: "godfather"
          pitch: "The Corleone crime family, and the youngest son who never wanted any part of it. The first two are regularly named among the best films ever made."
          series:
            - title: "The Godfather"
              minutes: 175
              done: false
            - title: "The Godfather Part II"
              minutes: 202
              done: false
              pitch: "Michael's reign as don, cut together with his father's rise in 1920s New York, with Robert De Niro as the young Vito. The first sequel to win Best Picture."
            - title: "The Godfather Part III"
              minutes: 162
              done: false
              pitch: "An older Michael tries to make the family legitimate through the Vatican. The weakest of the three, but it closes the story."
        - title: "Aladdin"
          minutes: 90
          year: 1992
          done: true
          rating: 2.5
          cover: "aladdin"
          pitch: "A street thief, a princess, a magic lamp and Robin Williams as the Genie, doing every voice he can think of."
          blurb: "The Genie carried this movie, but I didn't much care for Aladdin himself. I remember getting frustrated with his round-aboutness of his wishes."
        - title: "Schindler's List"
          minutes: 195
          year: 1993
          done: false
          cover: "schindlers-list"
          pitch: "A German businessman saves more than a thousand Jews during the Holocaust by employing them in his factories. Spielberg's Best Picture winner, shot almost entirely in black and white."
        - title: "12 Angry Men"
          minutes: 96
          year: 1957
          done: false
          cover: "12-angry-men"
          pitch: "One hot jury room, twelve jurors and an open-and-shut murder case, until one juror (Henry Fonda) votes not guilty and asks the others to talk it through. Sidney Lumet's first film, and still the best lesson in reasoning on screen."
        - title: "Catch Me If You Can"
          minutes: 141
          year: 2002
          done: false
          cover: "catch-me-if-you-can"
          pitch: "A teenage con man poses as a pilot, a doctor and a lawyer while an FBI agent chases him across the world. Loosely based on Frank Abagnale's memoir."
        - title: "A Man for All Seasons"
          minutes: 120
          year: 1966
          done: false
          cover: "man-for-all-seasons"
          pitch: "Paul Scofield as Sir Thomas More, who won't approve Henry VIII's divorce and pays for it with his life. It won Best Picture."
        - title: "The Passion of the Christ"
          minutes: 127
          year: 2004
          done: false
          cover: "passion-of-the-christ"
          pitch: "Mel Gibson's film of the last twelve hours of Jesus's life, spoken in Aramaic, Hebrew and Latin. Graphic and hard to watch, and for over a decade the highest-grossing R-rated film in the US."
        - title: "A Hidden Life"
          minutes: 174
          year: 2019
          done: false
          cover: "hidden-life"
          pitch: "Terrence Malick's film about Franz Jägerstätter, an Austrian farmer executed for refusing to swear loyalty to Hitler. Long, quiet and beautiful."
        - title: "Silence"
          minutes: 161
          year: 2016
          done: false
          cover: "silence"
          pitch: "Martin Scorsese's long-planned adaptation of Shūsaku Endō's novel: two Jesuit priests (Andrew Garfield and Adam Driver) slip into 17th-century Japan, where Christians are hunted, to find their mentor (Liam Neeson), rumoured to have renounced the faith. A slow, searching film about faith under persecution and God's apparent silence."
        - title: "The Social Network"
          minutes: 120
          year: 2010
          done: false
          cover: "social-network"
          pitch: "How Mark Zuckerberg built Facebook in a Harvard dorm room and got sued by nearly everyone around him. Aaron Sorkin's script, with a Trent Reznor score."
        - title: "Up"
          minutes: 96
          year: 2009
          done: true
          rating: 2.0
          cover: "up"
          pitch: "A widower ties thousands of balloons to his house and floats off to South America, with a young Wilderness Explorer stuck on the porch. The first ten minutes are famous for a reason."
          blurb: "Good movie but not much of an impact on me."
        - title: "WALL-E"
          minutes: 98
          year: 2008
          done: true
          rating: 2.5
          cover: "wall-e"
          pitch: "A trash-compacting robot left alone on an abandoned Earth falls for a sleek probe named EVE and follows her into space. Its first act has almost no dialogue."
          blurb: "Y'know the idiocracy and laziness that seems to be growing might make this movie prophetic."
        - title: "Whiplash"
          minutes: 107
          year: 2014
          done: false
          cover: "whiplash"
          pitch: "A young jazz drummer at a top music school and the abusive teacher who pushes him until he bleeds. J.K. Simmons won an Oscar for the teacher."
        - title: "The Cornetto Trilogy"
          year: 2004
          done: false
          cover: "cornetto-trilogy"
          pitch: "Edgar Wright, Simon Pegg and Nick Frost made three loosely linked British comedies, each one spoofing a genre and each with a Cornetto ice cream in it."
          series:
            - title: "Shaun of the Dead"
              minutes: 99
              done: false
            - title: "Hot Fuzz"
              minutes: 121
              done: false
              pitch: "A London supercop is transferred to a sleepy village with a suspicious number of accidents. A buddy cop spoof."
            - title: "The World's End"
              minutes: 109
              done: false
              pitch: "Five old friends retry an epic pub crawl in their hometown and find it's been taken over by robots."
        - title: "The Princess Bride"
          minutes: 98
          year: 1987
          done: true
          rating: 4.0
          cover: "princess-bride"
          pitch: "A grandfather reads his sick grandson a story about a farm boy, a princess, a giant and a Spanish swordsman hunting the six-fingered man who killed his father. Nearly every line is quotable."
          blurb: "Perfect Valentine's Day film. I love this love story. It's also hysterical!"
        - title: "Elf"
          minutes: 97
          year: 2003
          done: true
          rating: 3.5
          cover: "elf"
          pitch: "A human raised by elves at the North Pole goes to New York to find his real father. A Christmas movie people actually rewatch every year."
          blurb: "It's on our yearly Christmas rotation of must watch films. I can recite most of this film. It definitely makes the season start to feel like Christmas."
        - title: "How the Grinch Stole Christmas"
          minutes: 104
          year: 2000
          done: true
          rating: 4.5
          cover: "grinch"
          pitch: "Jim Carrey, under hours of green makeup, plays the Grinch, who sets out to steal Christmas from the Whos down in Whoville. Ron Howard's live-action take on the Dr. Seuss book."
          blurb: "I say the lines under my breath as this film plays in the Yule-Tide background. We've watched it every year without fail since we got the DVD. It's tradition!"
        - title: "Monty Python and the Holy Grail"
          minutes: 91
          year: 1975
          done: true
          rating: 4.0
          cover: "holy-grail"
          pitch: "King Arthur and his knights search for the Holy Grail on a budget so small they couldn't afford horses, so they bang coconuts together instead. Engineers have been quoting it for fifty years."
          blurb: "This is a movie my Dad and I will quote at each other the moment anything tangentially related comes up that deserves a Monty Python quote."
        - title: "Top Gun"
          year: 1986
          done: false
          cover: "top-gun"
          pitch: "Tom Cruise as Maverick, a hotshot Navy pilot at the Top Gun school, with a volleyball scene everyone remembers. The sequel came 36 years later and beat the original."
          series:
            - title: "Top Gun"
              minutes: 110
              done: false
            - title: "Top Gun: Maverick"
              minutes: 131
              done: false
              pitch: "Maverick goes back to Top Gun to train pilots for a near-impossible mission, among them the son of his late wingman, Goose. The actors really flew in the jets."
        - title: "Napoleon Dynamite"
          minutes: 96
          year: 2004
          done: true
          rating: 3.5
          cover: "napoleon-dynamite"
          pitch: "An awkward Idaho teenager helps his new friend Pedro run for class president. Made for about $400,000 and quoted in every high school hallway of the mid-2000s."
          blurb: "My cousins and I will quote this movie at each other. Seeing that we all went through that 2000's teenage angst together!"
        - title: "Groundhog Day"
          minutes: 101
          year: 1993
          done: true
          rating: 3.5
          cover: "groundhog-day"
          pitch: "A grumpy weatherman wakes up to the same day in a small Pennsylvania town over and over again. Bill Murray's best, and the reason the title is now a phrase."
          blurb: "Not only was this a good movie, but it's philosophically relevant and really makes you think outside the movie when the premise hits you."
        - title: "Mad Max: Fury Road"
          minutes: 120
          year: 2015
          done: false
          cover: "mad-max-fury-road"
          pitch: "Two hours of car chase across a desert wasteland, with Charlize Theron's Furiosa as the real lead. It won six Oscars."
        - title: "How to Train Your Dragon"
          year: 2010
          done: true
          rating: 4.0
          cover: "how-to-train-your-dragon"
          pitch: "A Viking kid who can't bring himself to kill a dragon befriends one instead. DreamWorks' best trilogy, and John Powell's score is worth the watch on its own."
          blurb: "Probably my favorite Dreamworks production. There's a few moments in this trilogy that just punch me in the gut."
          series:
            - title: "How to Train Your Dragon"
              minutes: 98
              done: true
            - title: "How to Train Your Dragon 2"
              minutes: 102
              done: true
              pitch: "Five years later, Hiccup and Toothless find Hiccup's long-lost mother and a dragon trapper building an army."
            - title: "The Hidden World"
              minutes: 104
              done: true
              pitch: "Hiccup searches for the hidden homeland of the dragons while a hunter goes after Toothless."
        - title: "The Truman Show"
          minutes: 103
          year: 1998
          done: true
          rating: 3.0
          cover: "truman-show"
          pitch: "Truman Burbank doesn't know his whole life is a TV show, broadcast live around the clock from a giant dome. Jim Carrey's best dramatic role."
          blurb: "This was good, good acting and good premise. It does get brought up in some philosophical discussions sometimes. I feel like it could've meant more to me though."
        - title: "Ferris Bueller's Day Off"
          minutes: 103
          year: 1986
          done: true
          rating: 2.5
          cover: "ferris-bueller"
          pitch: "A high schooler fakes sick and takes his best friend and girlfriend on a day out in Chicago, with the principal on his trail."
          blurb: "Does Ferris exist though? Feels like he's just a figment of the side-guy's imagination."
        - title: "Ghostbusters"
          year: 1984
          done: false
          cover: "ghostbusters"
          pitch: "Three scientists lose their university jobs and start a ghost-catching business in New York. Bill Murray, Dan Aykroyd, Harold Ramis and a giant marshmallow man."
          series:
            - title: "Ghostbusters"
              minutes: 105
              done: false
            - title: "Ghostbusters II"
              minutes: 108
              done: false
              pitch: "Five years later, the team gets back together when a river of slime turns up under New York."
            - title: "Ghostbusters: Afterlife"
              minutes: 124
              done: false
              pitch: "Egon Spengler's grandkids find his old gear on a farm in Oklahoma."
            - title: "Ghostbusters: Frozen Empire"
              minutes: 115
              done: false
              pitch: "Egon's family moves into the old firehouse just as an ancient ghost threatens to freeze New York."
        - title: "Anchorman"
          year: 2004
          done: false
          cover: "anchorman"
          pitch: "Ron Burgundy, San Diego's top anchorman in the 1970s, feels threatened when a woman joins the newsroom. Will Ferrell at his most quotable."
          series:
            - title: "Anchorman: The Legend of Ron Burgundy"
              minutes: 94
              done: false
            - title: "Anchorman 2: The Legend Continues"
              minutes: 119
              done: false
              pitch: "Ron and the news team move to New York to work on one of the first 24-hour news channels."
        - title: "The Hangover"
          year: 2009
          done: false
          rating: 2.0
          cover: "hangover"
          pitch: "Three friends wake up in a trashed Las Vegas suite with no memory of the night, a tiger in the bathroom and the groom missing."
          blurb: "It got some laughs out of me."
          series:
            - title: "The Hangover"
              minutes: 100
              done: true
            - title: "The Hangover Part II"
              minutes: 102
              done: false
              pitch: "The same thing happens again, this time in Bangkok."
            - title: "The Hangover Part III"
              minutes: 100
              done: false
              pitch: "The Wolfpack goes after Mr. Chow, with no wedding this time."
        - title: "Jaws"
          minutes: 124
          year: 1975
          done: false
          cover: "jaws"
          pitch: "A great white shark starts eating swimmers at a beach town before the Fourth of July, and three men go out to kill it. The original summer blockbuster."
        - title: "Parasite"
          minutes: 132
          year: 2019
          done: false
          cover: "parasite"
          pitch: "A poor family cons its way into working for a rich one, one job at a time, until it all goes very wrong. The first non-English film to win Best Picture."
        - title: "The Sixth Sense"
          minutes: 107
          year: 1999
          done: true
          rating: 2.0
          cover: "sixth-sense"
          pitch: "A child psychologist tries to help a boy who says he sees dead people. Go in knowing as little as possible."
          blurb: "\"I see dead people\" is quotable, the twist predictable. The watch, fun."
        - title: "The Mission"
          minutes: 125
          year: 1986
          done: false
          cover: "the-mission"
          pitch: "Jesuit missionaries in 18th-century South America try to protect a Guaraní community caught between Spain and Portugal. Robert De Niro and Jeremy Irons, with Ennio Morricone's score, and the Palme d'Or."
        - title: "Calvary"
          minutes: 102
          year: 2014
          done: false
          cover: "calvary"
          pitch: "A good priest in rural Ireland is told in confession that he'll be killed in a week, for the sins of another priest. Brendan Gleeson in a dark comedy-drama."
        - title: "Ratatouille"
          minutes: 111
          year: 2007
          done: true
          rating: 2.0
          cover: "ratatouille"
          pitch: "A rat who wants to be a chef teams up with a kitchen boy in a Paris restaurant, steering him by pulling his hair. The food critic's speech near the end is one of Pixar's best scenes."
          blurb: "Cute, fun, and bad moral lesson. It's got the same Shrek problem of \"I'll risk everyone for the sake of my dream\"."
        - title: "Lilies of the Field"
          minutes: 94
          year: 1963
          done: false
          cover: "lilies-of-the-field"
          pitch: "A traveling handyman stops at a farm in the Arizona desert where a group of East German nuns are sure God sent him to build their chapel. Sidney Poitier became the first Black man to win Best Actor for it."
        - title: "Kung Fu Panda"
          year: 2008
          done: true
          rating: 2.5
          cover: "kung-fu-panda"
          pitch: "A clumsy panda from a noodle shop is named the Dragon Warrior over the Furious Five, who trained their whole lives for it. Jack Black's best role, with beautiful fight scenes."
          blurb: "I liked it, it was fun, Jack Black is super expressive. I think the moral was good too that Po is enough."
          series:
            - title: "Kung Fu Panda"
              minutes: 92
              done: true
            - title: "Kung Fu Panda 2"
              minutes: 90
              done: false
              skip: true
              pitch: "Po learns where he came from while stopping a peacock whose new cannon could end kung fu."
            - title: "Kung Fu Panda 3"
              minutes: 95
              done: false
              skip: true
              pitch: "Po finds his birth father and a hidden panda village as a spirit warrior steals the chi of China's masters."
            - title: "Kung Fu Panda 4"
              minutes: 94
              done: false
              skip: true
              pitch: "Po has to pick his successor as Dragon Warrior while a shapeshifting sorceress called the Chameleon raises his old enemies."
        - title: "School of Rock"
          minutes: 109
          year: 2003
          done: true
          rating: 2.5
          cover: "school-of-rock"
          pitch: "A failed rock guitarist poses as a substitute teacher at a prep school and turns his class into a band. Jack Black was made for it."
          blurb: "A very fun movie with a dubious moral. Please don't lie to get ahead. If it does work in the real world it always comes at a cost and the debt will come knocking."
        - title: "The Silence of the Lambs"
          minutes: 118
          year: 1991
          done: false
          cover: "silence-of-the-lambs"
          pitch: "An FBI trainee asks an imprisoned cannibal psychiatrist, Hannibal Lecter, to help her catch a serial killer. One of only three films to win all five of the top Oscars."
        - title: "Goodfellas"
          minutes: 146
          year: 1990
          done: false
          cover: "goodfellas"
          pitch: "Thirty years in the mob through the eyes of Henry Hill, who always wanted to be a gangster. Scorsese at his fastest and funniest."
        - title: "The Departed"
          minutes: 151
          year: 2006
          done: false
          cover: "departed"
          pitch: "A cop goes undercover in the Boston mob while a mobster goes undercover in the police, and each is hunting the other. It finally won Scorsese Best Director."
        - title: "Dodgeball"
          minutes: 92
          year: 2004
          done: false
          cover: "dodgeball"
          pitch: "The owner of a run-down gym enters a dodgeball tournament to save it from Ben Stiller's corporate fitness chain. If you can dodge a wrench, you can dodge a ball."
        - title: "Se7en"
          minutes: 127
          year: 1995
          done: false
          cover: "se7en"
          pitch: "Two detectives hunt a killer whose murders follow the seven deadly sins. David Fincher's bleakest thriller, with an ending everyone knows about."
        - title: "Inside Out"
          year: 2015
          done: true
          rating: 2.5
          cover: "inside-out"
          pitch: "The emotions inside an eleven-year-old's head, Joy, Sadness, Anger, Fear and Disgust, try to steer her through a move across the country."
          blurb: "It's a cute play on emotions. Though I don't like the characters."
          series:
            - title: "Inside Out"
              minutes: 95
              done: true
            - title: "Inside Out 2"
              minutes: 96
              done: false
              skip: true
              pitch: "Riley turns thirteen, and Anxiety moves into headquarters with a few new emotions."
        - title: "Pulp Fiction"
          minutes: 154
          year: 1994
          done: false
          cover: "pulp-fiction"
          pitch: "Two hitmen, a boxer, a gangster's wife and a mysterious briefcase, told out of order. Tarantino's breakout, full of lines people still quote."
        - title: "Fight Club"
          minutes: 139
          year: 1999
          done: false
          cover: "fight-club"
          pitch: "An insomniac office worker meets a soap salesman named Tyler Durden, and the underground fight club they start grows into something much worse. Read nothing about it first."
        - title: "Mulan"
          minutes: 88
          year: 1998
          done: true
          rating: 2.5
          cover: "mulan"
          pitch: "A young woman disguises herself as a man to take her father's place in the army. Comes with Eddie Murphy as a tiny dragon and 'I'll Make a Man Out of You'."
        - title: "Titanic"
          minutes: 194
          year: 1997
          done: false
          cover: "titanic"
          pitch: "A rich girl and a poor artist fall in love on the Titanic's maiden voyage. Eleven Oscars, and the highest-grossing film ever until James Cameron beat it himself with Avatar."
        - title: "The Sound of Music"
          minutes: 174
          year: 1965
          done: false
          cover: "sound-of-music"
          pitch: "A novice nun becomes governess to the seven children of a widowed Austrian naval captain on the eve of the Nazi annexation. Julie Andrews, Best Picture, and songs you already know."
        - title: "Austin Powers"
          year: 1997
          done: false
          cover: "austin-powers"
          pitch: "A swinging 60s spy is unfrozen in the 1990s to stop Dr. Evil. Mike Myers plays both, and the Bond spoofs get sillier with every film."
          series:
            - title: "International Man of Mystery"
              minutes: 94
              done: false
            - title: "The Spy Who Shagged Me"
              minutes: 95
              done: false
              pitch: "Dr. Evil travels back to 1969 to steal Austin's mojo, and Mini-Me joins the family."
            - title: "Goldmember"
              minutes: 94
              done: false
              pitch: "Dr. Evil teams up with a Dutch villain named Goldmember to kidnap Austin's father, played by Michael Caine."
        - title: "Superbad"
          minutes: 113
          year: 2007
          done: false
          cover: "superbad"
          pitch: "Two best friends try to score alcohol for a party before they split up for college. Seth Rogen and Evan Goldberg started writing it as teenagers, and McLovin is why everyone remembers it."
        - title: "Step Brothers"
          minutes: 98
          year: 2008
          done: false
          cover: "step-brothers"
          pitch: "Two forty-year-old men who still live with their parents become stepbrothers when those parents marry. Will Ferrell and John C. Reilly as overgrown children."
        - title: "21 Jump Street"
          year: 2012
          done: false
          cover: "21-jump-street"
          pitch: "Two failed cops go undercover at a high school, where the nerd is suddenly cool and the jock isn't. Jonah Hill and Channing Tatum make a great pair."
          series:
            - title: "21 Jump Street"
              minutes: 109
              done: false
            - title: "22 Jump Street"
              minutes: 112
              done: false
              pitch: "This time they go undercover at college, and the movie spends most of its time making fun of sequels."
        - title: "Tropic Thunder"
          minutes: 107
          year: 2008
          done: false
          cover: "tropic-thunder"
          pitch: "A cast of spoiled actors shooting a Vietnam war movie end up stranded in a real jungle. Tom Cruise's cameo as a foul-mouthed studio boss steals it."
        - title: "The Iron Giant"
          minutes: 86
          year: 1999
          done: true
          rating: 3.0
          cover: "iron-giant"
          pitch: "A boy in 1957 Maine befriends a giant robot from space while a government agent hunts it down. It flopped in theaters and became a cult classic."
          blurb: "Weirdly enough I credit this movie with my initial interest in space, even though it had very little to do with space."
        - title: "Mean Girls"
          minutes: 97
          year: 2004
          done: false
          cover: "mean-girls"
          pitch: "A teenager who grew up homeschooled in Africa starts at an American high school and falls in with the Plastics. Tina Fey wrote it, and on Wednesdays we wear pink."
        - title: "The Emperor's New Groove"
          minutes: 78
          year: 2000
          done: true
          rating: 4.0
          cover: "emperors-new-groove"
          pitch: "A selfish young emperor is turned into a llama and has to rely on the peasant he wronged to get home. Disney's funniest film, and Kronk is why."
          blurb: "This is a movie I can watch multiple times. It's funny and bad choices are meant to feel like bad choices. The smug irredeemable Kuzco getting redeemed only after intense humility is biblical."
        - title: "Wedding Crashers"
          minutes: 119
          year: 2005
          done: false
          cover: "wedding-crashers"
          pitch: "Two divorce mediators crash weddings to pick up women, until one of them falls for a senator's daughter."
        - title: "Something Wicked This Way Comes"
          minutes: 95
          year: 1983
          done: false
          cover: "something-wicked"
          pitch: "A sinister carnival led by the mysterious Mr. Dark rolls into a small Illinois town, and two boys discover it grants wishes at a terrible price. Disney's adaptation of Ray Bradbury's novel, with Jonathan Pryce."
        - title: "The Tree of Life"
          minutes: 139
          year: 2011
          done: false
          cover: "tree-of-life"
          pitch: "Terrence Malick sets a 1950s Texas family's story, with Brad Pitt as a strict father, against the birth of the universe. Won the Palme d'Or."
        - title: "Keeper"
          minutes: 99
          year: 2025
          done: false
          cover: "keeper"
          pitch: "Liz and her boyfriend Malcolm spend their anniversary at his remote cabin, and something there starts coming for her. Osgood Perkins, director of Longlegs, shot it before The Monkey, with Tatiana Maslany in the lead; critics were split."
    - label: "Shows"
      kind: "show"
      items:
        - title: "The Simpsons"
          minutes: 17380
          year: 1989
          done: false
          state: dropped
          rating: 2.5
          cover: "simpsons"
          pitch: "The longest-running scripted primetime show in America. Seasons three through nine are the ones people quote."
          blurb: "The Fastfood of TV shows."
        - title: "Ted Lasso"
          minutes: 1530
          year: 2020
          done: false
          cover: "ted-lasso"
          pitch: "An American college football coach is hired to manage an English soccer team, a sport he knows nothing about. Kind without being soft."
        - title: "Breaking Bad"
          minutes: 2914
          year: 2008
          done: true
          rating: 3.0
          cover: "breaking-bad"
          pitch: "A high school chemistry teacher with terminal cancer starts cooking meth to provide for his family, and slowly turns into someone they won't recognize. Five seasons with almost no filler."
          blurb: "It was a fun story to see how power corrupts."
        - title: "Game of Thrones"
          minutes: 4161
          year: 2011
          done: true
          rating: 3.0
          cover: "game-of-thrones"
          pitch: "Noble houses fight over the Iron Throne while something far worse gathers beyond the Wall. The first four seasons are as good as TV gets, and people are still arguing about the ending."
          blurb: "The world is so rich, and I'm sure the books are even more amazing. I wish the show runners didn't flub the resolutions so hard with the latter seasons."
        - title: "Silicon Valley"
          minutes: 1537
          year: 2014
          done: false
          cover: "silicon-valley"
          pitch: "A shy programmer invents a compression algorithm and tries to turn it into a startup. Engineers watch it like a documentary."
        - title: "Band of Brothers"
          minutes: 590
          year: 2001
          done: false
          cover: "band-of-brothers"
          pitch: "Easy Company of the 101st Airborne, from training through D-Day and Bastogne to Hitler's Eagle's Nest. Ten episodes from Spielberg and Tom Hanks, based on the real men."
        - title: "SpongeBob SquarePants"
          minutes: 6600
          year: 1999
          done: false
          state: dropped
          rating: 3.5
          cover: "spongebob"
          pitch: "A sponge who flips Krabby Patties in Bikini Bottom, and his best friend Patrick. The first three seasons are half the internet's reaction images."
          blurb: "I could quote this show all day. Integral to my childhood."
        - title: "Chernobyl"
          minutes: 325
          year: 2019
          done: false
          cover: "chernobyl"
          pitch: "The 1986 nuclear disaster and the scientists who fought the Soviet system to get the truth out. Five episodes that stay with you."
        - title: "Severance"
          minutes: 1045
          year: 2022
          done: false
          cover: "severance"
          pitch: "Office workers have their memories surgically split between work and home, so their work selves never get to leave the building. The best show about a job since The Office."
        - title: "Batman: The Animated Series"
          minutes: 1870
          year: 1992
          done: false
          cover: "batman-animated-series"
          pitch: "Kevin Conroy as Batman and Mark Hamill as the Joker. The version of Batman a lot of people still call the best."
        - title: "Avatar: The Last Airbender"
          year: 2005
          done: true
          rating: 4.5
          cover: "last-airbender"
          pitch: "In a world where some people can bend the elements, the last Airbender wakes up after a hundred years frozen in ice and has to stop the Fire Nation. One of the best stories in animation, kids' show or not."
          blurb: "This is one of the best coming of age stories of my generation. Korra though is just a Mary Sue and dragged the world building through the mud."
          series:
            - title: "Avatar: The Last Airbender"
              minutes: 1403
              done: true
            - title: "The Legend of Korra"
              minutes: 1196
              done: true
              pitch: "Seventy years later, the next Avatar, a hotheaded Water Tribe girl, learns airbending in a city that's racing into the industrial age."
        - title: "South Park"
          minutes: 7260
          year: 1997
          done: false
          state: dropped
          rating: 3.5
          cover: "south-park"
          pitch: "Four foul-mouthed fourth graders in a Colorado mountain town. Episodes are made in about a week, so they can mock whatever is in the news."
          blurb: "Fast Food but more culturally relevant. It got a bit repetitive with the Trump stuff. Still beats most fast food type shows."
        - title: "Adventure Time"
          minutes: 3113
          year: 2010
          done: false
          cover: "adventure-time"
          pitch: "A boy and his shapeshifting dog in the Land of Ooo. It starts silly and slowly reveals the ruined world underneath."
        - title: "Better Call Saul"
          minutes: 3150
          year: 2015
          done: false
          cover: "better-call-saul"
          pitch: "Years before he was Breaking Bad's sleazy lawyer, Saul Goodman was Jimmy McGill, a small-time con man trying to go straight. Some fans rank it above Breaking Bad."
        - title: "Family Guy"
          minutes: 9460
          year: 1999
          done: false
          state: dropped
          rating: 2.5
          cover: "family-guy"
          pitch: "Peter Griffin, his family and a talking dog in Rhode Island, mostly as an excuse for cutaway gags."
          blurb: "It's Fast Food like the Simpsons and only marginally different. Fun, but meh."
        - title: "The Walking Dead"
          minutes: 7788
          year: 2010
          done: false
          state: dropped
          rating: 2.5
          cover: "walking-dead"
          pitch: "A sheriff's deputy wakes from a coma into a zombie apocalypse and ends up leading a group of survivors. For a few years in the early 2010s it was the biggest show on TV."
          blurb: "I think it was pretty fun while I watched it. I got up to Negan. I just don't feel the need to continue watching it."
        - title: "The Office"
          minutes: 4422
          year: 2005
          done: false
          cover: "office"
          pitch: "The Scranton branch of a paper company and its manager, Michael Scott, who badly wants everyone to love him. Push past season one."
        - title: "The Big Bang Theory"
          minutes: 5580
          year: 2007
          done: true
          rating: 2.5
          cover: "big-bang-theory"
          pitch: "Four Caltech scientists and Penny, their neighbor across the hall. Twelve seasons, and one of the most-watched sitcoms of its time."
          blurb: "It's dorky and cute. Sheldon is a meme. I don't have much to say on it."
        - title: "Firefly"
          minutes: 616
          year: 2002
          done: false
          cover: "firefly"
          pitch: "A crew of smugglers on a small spaceship takes whatever work it can find: a western set in space. Canceled after one season, then wrapped up with the film Serenity."
        - title: "Rick and Morty"
          minutes: 1782
          year: 2013
          done: false
          state: dropped
          seen: 902
          rating: 3.0
          cover: "rick-and-morty"
          pitch: "A drunk mad scientist drags his anxious grandson on adventures across the multiverse. Dark, gross and smarter than it lets on."
          blurb: "The early seasons had me at the edge of my seat waiting for the new episodes. I lost interest though."
        - title: "Parks and Recreation"
          minutes: 2750
          year: 2009
          done: true
          rating: 3.0
          cover: "parks-and-recreation"
          pitch: "Leslie Knope runs the parks department of a small Indiana town with endless optimism, next to Ron Swanson, who'd like government to disappear. It gets great in season two."
          blurb: "This is my first \"The Office\" styled show. It was fun and I had a good time watching it."
        - title: "Samurai Jack"
          minutes: 1364
          year: 2001
          done: false
          cover: "samurai-jack"
          pitch: "A samurai is flung into a future ruled by the demon Aku and searches for a way back to his own time. Genndy Tartakovsky's show is nearly silent and gorgeous, and a fifth season finished the story in 2017."
        - title: "Black Mirror"
          minutes: 1980
          year: 2011
          done: false
          state: dropped
          seen: 360
          rating: 3.5
          cover: "black-mirror"
          pitch: "A standalone story each episode about technology going wrong in the near future. Start with 'San Junipero' or 'White Christmas'."
          blurb: "It's hard to give this a rating because each episode is like its own movie and it can sway up and down a point from 4.5 to 2.5. The Bees is just Death Note btw."
        - title: "Arrested Development"
          minutes: 1848
          year: 2003
          done: false
          cover: "arrested-development"
          pitch: "A rich family loses everything when the father is arrested, and the one sane son tries to hold them together. The jokes build across episodes, so it rewards a rewatch."
        - title: "Brooklyn Nine-Nine"
          minutes: 3366
          year: 2013
          done: false
          cover: "brooklyn-nine-nine"
          pitch: "A goofy, brilliant detective and the stone-faced captain of a Brooklyn precinct. The Halloween heist episodes are the high point."
        - title: "Community"
          minutes: 2420
          year: 2009
          done: false
          cover: "community"
          pitch: "A disbarred lawyer forms a study group at a community college, and every few episodes the show turns into a parody of another genre. The paintball episodes are the place to start."
        - title: "Rugrats"
          minutes: 3956
          year: 1991
          done: true
          rating: 3.0
          cover: "rugrats"
          pitch: "Babies go on big adventures in the backyard while the grown-ups don't notice. Angelica was the villain of our childhoods."
          blurb: "The Rugrats Movie was peak, though the show still gave me a lot of entertainment and memories as a kid. Reptar is the goat!"
        - title: "Squid Game"
          minutes: 1210
          year: 2021
          done: false
          state: dropped
          seen: 495
          rating: 3.0
          cover: "squid-game"
          pitch: "Hundreds of people buried in debt compete in deadly versions of children's games for a huge cash prize. Korean, and worth the subtitles."
          blurb: "I only saw the first season and honestly that's all I'll ever need to see. It was well written and gives me Battle Royale vibes. It's a sort of horror, and I like scary stuff."
        - title: "The Mandalorian"
          minutes: 912
          year: 2019
          done: false
          cover: "mandalorian"
          pitch: "A Mandalorian bounty hunter takes a job delivering a small green child and ends up protecting him instead. Star Wars as a space western."
        - title: "Stranger Things"
          minutes: 2600
          year: 2016
          done: false
          cover: "stranger-things"
          pitch: "A boy vanishes in 1983 Indiana, and his friends find a girl with psychic powers who escaped a government lab. Built out of 80s Spielberg and Stephen King, D&D campaign included."
        - title: "Malcolm in the Middle"
          minutes: 3322
          year: 2000
          done: false
          cover: "malcolm-in-the-middle"
          pitch: "A gifted kid stuck in a loud, broke family of brothers, with Bryan Cranston as the dad years before Breaking Bad."
        - title: "Scrubs"
          minutes: 4004
          year: 2001
          done: false
          cover: "scrubs"
          pitch: "J.D.'s years as a young doctor at Sacred Heart hospital, told through his daydreams. Funny until it suddenly isn't."
        - title: "The Last of Us"
          minutes: 880
          year: 2023
          done: false
          cover: "last-of-us"
          pitch: "Based on the video game: a smuggler escorts a teenage girl who may be the cure for a fungal pandemic across a ruined America. The third episode is the one everyone talks about."
        - title: "Futurama"
          minutes: 3960
          year: 1999
          done: false
          cover: "futurama"
          pitch: "A pizza delivery boy is frozen on New Year's Eve 1999 and wakes up in the year 3000. Matt Groening's other show, written by a room with math degrees."
        - title: "Teen Titans"
          minutes: 1430
          year: 2003
          done: false
          cover: "teen-titans"
          pitch: "Robin, Starfire, Raven, Beast Boy and Cyborg protect Jump City. The original anime-styled series with the bigger story arcs, before Teen Titans Go!"
        - title: "King of the Hill"
          minutes: 5918
          year: 1997
          done: false
          state: dropped
          seen: 5698
          rating: 2.5
          cover: "king-of-the-hill"
          pitch: "Hank Hill sells propane and propane accessories in a small Texas town. Gentle, grounded and funnier than it looks."
          blurb: "It's a Fast Food show. Not bad."
        - title: "Sherlock"
          minutes: 1144
          year: 2010
          done: false
          cover: "sherlock"
          pitch: "Benedict Cumberbatch and Martin Freeman as Holmes and Watson in modern London. Each season is three feature-length episodes."
        - title: "What We Do in the Shadows"
          minutes: 1342
          year: 2019
          done: false
          cover: "what-we-do-in-the-shadows"
          pitch: "A mockumentary about four vampire roommates on Staten Island, spun off from the Taika Waititi film."
        - title: "Schitt's Creek"
          minutes: 1760
          year: 2015
          done: false
          cover: "schitts-creek"
          pitch: "A rich family goes broke and has to move to a small town they once bought as a joke. A slow start with a big payoff."
        - title: "Seinfeld"
          minutes: 3960
          year: 1989
          done: false
          cover: "seinfeld"
          pitch: "The show about nothing: Jerry, George, Elaine and Kramer, four selfish New Yorkers obsessing over small things."
        - title: "The Sopranos"
          minutes: 4730
          year: 1999
          done: false
          cover: "sopranos"
          pitch: "A New Jersey mob boss starts seeing a therapist for his panic attacks. The show that kicked off the prestige TV era."
        - title: "The Wire"
          minutes: 3480
          year: 2002
          done: false
          cover: "wire"
          pitch: "The Baltimore drug trade, seen from a new corner of the city each season: the street, the police, the docks, city hall, the schools and the newspaper. Slow to start and worth it."
        - title: "Mad Men"
          minutes: 4324
          year: 2007
          done: false
          cover: "mad-men"
          pitch: "A 1960s Madison Avenue ad man living under a stolen identity, with the decade changing around him."
        - title: "The Powerpuff Girls"
          minutes: 1716
          year: 1998
          done: false
          state: dropped
          rating: 2.0
          cover: "powerpuff-girls"
          pitch: "Three kindergarten superheroes made of sugar, spice and Chemical X defend Townsville from Mojo Jojo."
          blurb: "I didn't care for it so much when it was on, but it was fun to say MOJOJOJO!"
        - title: "Dexter's Laboratory"
          minutes: 1716
          year: 1996
          done: false
          state: dropped
          rating: 2.0
          cover: "dexters-laboratory"
          pitch: "A boy genius hides an enormous lab behind his bookcase, and his big sister Dee Dee keeps getting in."
          blurb: "I didn't really *get* this as a kid. I'd watch it and be entertained, but wasn't integral."
        - title: "Hey Arnold!"
          minutes: 2200
          year: 1996
          done: false
          state: dropped
          rating: 2.0
          cover: "hey-arnold"
          pitch: "A kid with a football-shaped head lives in his grandparents' city boarding house. Helga's secret crush on him is Nickelodeon's best running joke."
          blurb: "This was the older kid cartoon when it was airing. I couldn't relate. Maybe it's good though."
        - title: "Ed, Edd n Eddy"
          minutes: 1518
          year: 1999
          done: false
          state: dropped
          rating: 2.5
          cover: "ed-edd-n-eddy"
          pitch: "Three boys run scams on the other kids in their cul-de-sac to buy jawbreakers. They never work."
          blurb: "I enjoyed the hijinks in this show! Trying to get those jawbreakers. Man was I disappointed when I had my first irl jawbreaker. They're cumbersome and too sweet for me for too long."
        - title: "Courage the Cowardly Dog"
          minutes: 1144
          year: 1999
          done: false
          state: dropped
          rating: 2.0
          cover: "courage"
          pitch: "A terrified pink dog protects his elderly owners from the monsters that keep turning up in the middle of Nowhere, Kansas. Creepier than a kids' show should be."
          blurb: "I didn't like this as a kid, but I was easily frightened as a kid."
        - title: "Gravity Falls"
          minutes: 880
          year: 2012
          done: true
          rating: 4.0
          cover: "gravity-falls"
          pitch: "Twins spend the summer at their great-uncle's tourist trap in an Oregon town full of mysteries. Two seasons, with every clue planned from the start."
          blurb: "The lore is DEEP on this and me and my Sister watched this religiously together. Memories, and stellar writing!"
        - title: "Succession"
          minutes: 2418
          year: 2018
          done: false
          cover: "succession"
          pitch: "A media mogul's four children fight over who gets the company. Awful people trading very funny insults."
        - title: "30 Rock"
          minutes: 2898
          year: 2006
          done: false
          cover: "30-rock"
          pitch: "Tina Fey runs a sketch comedy show at NBC, with Alec Baldwin as her boss. More jokes per minute than almost anything else on TV."
        - title: "Peaky Blinders"
          minutes: 2088
          year: 2013
          done: false
          cover: "peaky-blinders"
          pitch: "Tommy Shelby's gang takes over Birmingham after World War I, razor blades sewn into their caps, to a modern rock soundtrack."
        - title: "The Fresh Prince of Bel-Air"
          minutes: 3256
          year: 1990
          done: false
          cover: "fresh-prince"
          pitch: "Will Smith plays a kid from West Philadelphia sent to live with his rich aunt and uncle in Bel-Air. You already know the theme song."
        - title: "Curb Your Enthusiasm"
          minutes: 3360
          year: 2000
          done: false
          cover: "curb-your-enthusiasm"
          pitch: "Seinfeld co-creator Larry David plays himself and turns every small social rule into a fight. Mostly improvised."
        - title: "That '70s Show"
          minutes: 4400
          year: 1998
          done: false
          cover: "that-70s-show"
          pitch: "Teenagers hanging out in a Wisconsin basement in the late 1970s while Red Forman threatens to put his foot somewhere unpleasant."
        - title: "Arcane"
          minutes: 720
          year: 2021
          done: false
          state: started
          seen: 360
          rating: 3.0
          cover: "arcane"
          pitch: "Two sisters end up on opposite sides of a war between a rich city and the undercity below it. Set in the League of Legends world, though you don't need to know the game, and it looks like a painting in motion."
          blurb: "I don't play League of Legends, but the first season of this was good."
        - title: "BoJack Horseman"
          minutes: 1925
          year: 2014
          done: true
          rating: 3.0
          cover: "bojack-horseman"
          pitch: "A washed-up horse who starred in a 90s sitcom tries to matter again in Hollywood. It starts as a cartoon comedy and becomes one of TV's best shows about depression."
          blurb: "It's well written and very real other than the horseplay of it all. It does capture that living in a dying society feeling that my generation has been feeling. Probably why nostalgia core is so popular."
        - title: "Over the Garden Wall"
          minutes: 110
          year: 2014
          done: true
          rating: 3.5
          cover: "over-the-garden-wall"
          pitch: "Two half-brothers lost in a strange forest called the Unknown try to find their way home. A ten-episode Cartoon Network miniseries, about eleven minutes an episode, with Elijah Wood as Wirt. Made for autumn evenings."
          blurb: "It's a cute story with some deeper meanings that I had fun watching with my sister a few times whenever Halloween would come around. I've also seen a lot of tattoos of this show on people."
        - title: "The Chosen"
          minutes: 2600
          year: 2019
          done: true
          rating: 4.0
          cover: "the-chosen"
          pitch: "The life of Jesus told through the people who met him: fishermen, a tax collector, Pharisees and Romans. Jonathan Roumie plays Jesus in Dallas Jenkins's series, which started as a crowdfunded project and now streams on Prime Video."
          blurb: "I like this show a lot, Jonathan Roumie is a phenomenal actor who portrays Jesus so well and has great reverence for the role. Though I have my hang ups on some other aspects of the show, it's a great watch as long as you read the real source material."
        - title: "Friends"
          minutes: 5192
          year: 1994
          done: false
          cover: "friends"
          pitch: "Six friends in their twenties in Manhattan, mostly hanging out at a coffee shop. It's been on in the background of every millennial's life."
        - title: "How I Met Your Mother"
          minutes: 4576
          year: 2005
          done: false
          cover: "how-i-met-your-mother"
          pitch: "In 2030, Ted tells his kids the very long story of how he met their mother. Barney Stinson is legendary; the ending splits people."
        - title: "It's Always Sunny in Philadelphia"
          minutes: 3784
          year: 2005
          done: false
          cover: "always-sunny"
          pitch: "Five terrible people run a dive bar in Philadelphia. The longest-running live-action sitcom in American TV history."
        - title: "Lost"
          minutes: 5203
          year: 2004
          done: false
          cover: "lost"
          pitch: "A plane crashes on a strange island, and the survivors find polar bears, a smoke monster and a hatch in the ground. Watch it for the characters, since not every mystery gets an answer."
    - label: "Anime"
      kind: "show"
      items:
        - title: "Spirited Away"
          minutes: 125
          year: 2001
          kind: "movie"
          done: true
          rating: 4.5
          cover: "spirited-away"
          pitch: "A girl wanders into a bathhouse for spirits and has to work there to free her parents, who've been turned into pigs. Hayao Miyazaki's best-known film, and it won the Oscar for Best Animated Feature."
          blurb: "This is my go to recommendation for anyone who hasn't watched anime before. It's a charming story that shows how much magic this medium can bring."
        - title: "Pokémon"
          minutes: 28600
          year: 1997
          done: false
          state: dropped
          seen: 2200
          rating: 3.0
          cover: "pokemon"
          pitch: "Ash Ketchum and Pikachu leave Pallet Town to become Pokémon Masters. The first season, Indigo League, is the one we all watched before school."
          blurb: "This was peak when I was a kid, to this day I have most Pokemon memorized. We had the VHS tapes of season 1 when I was a kid. Though the rest of the series is so formulaic that I can't see myself actually watching all 1000+ episodes."
        - title: "Dragon Ball"
          year: 1986
          done: true
          rating: 3.0
          cover: "dragon-ball"
          pitch: "Goku, a monkey-tailed boy with superhuman strength, sets out to find the seven wish-granting Dragon Balls and grows up through one martial-arts tournament after another. Nearly every shonen since has borrowed from it."
          blurb: "This was the trend setter for a lot of shonen anime going forward. I watched it on variable 2-5x speed (sometimes 16x) so I can get to the good parts. So I'm guilty for not actually watching the full stuff."
          series:
            - title: "Dragon Ball"
              minutes: 3672
              done: true
            - title: "Dragon Ball Z"
              minutes: 6984
              done: true
              pitch: "Goku and his friends defend Earth from aliens, androids and a pink blob named Majin Buu, in fights that last for episodes. The heart of Toonami."
        - title: "Cowboy Bebop"
          minutes: 624
          year: 1998
          done: true
          rating: 2.5
          cover: "cowboy-bebop"
          pitch: "Broke bounty hunters drift around the solar system in 2071, set to a jazz soundtrack. A good first anime for people who don't watch anime."
          blurb: "This was charming and the opening song is a bop. I'd call it beautiful, and deep (with a side of wacky). Though I didn't have much take away from it."
        - title: "Death Note"
          minutes: 851
          year: 2006
          done: true
          rating: 3.0
          cover: "death-note"
          pitch: "A top student finds a notebook that kills anyone whose name he writes in it and sets out to rid the world of criminals. A cat-and-mouse game with a genius detective named L."
          blurb: "This was the show that got me to think that Anime was more than just Pokemon and Cartoons. I like the pseudo-intellectual cat and mouse of it all, the show makes you feel very smart."
        - title: "Fullmetal Alchemist"
          year: 2003
          done: true
          rating: 4.0
          cover: "fullmetal-alchemist"
          pitch: "Two brothers try to bring their mother back with alchemy, lose far too much, and set out to get their bodies back. The first adaptation caught up with the manga and went its own way."
          blurb: "Both entries into this art were great by my standards. I think the philosophy of this show is deep and impactful. It also plays on my favorite Father & Son motif."
          series:
            - title: "Fullmetal Alchemist"
              minutes: 1224
              done: true
            - title: "Fullmetal Alchemist: Brotherhood"
              minutes: 1536
              done: true
              pitch: "The retelling that follows the manga to its real ending. Fans often rank it the best anime ever made."
        - title: "Attack on Titan"
          minutes: 2200
          year: 2013
          done: true
          rating: 3.0
          cover: "attack-on-titan"
          pitch: "Humanity hides behind giant walls from man-eating giants, until one breaks through. The show keeps changing what you think it's about."
          blurb: "I watched this around the same time as Game of Thrones and appreciated that the world started out feeling real and that no-one was safe. Then it later evolved into a Biblical Allegory if you look hard enough and poses some serious questions that I enjoyed."
        - title: "Naruto"
          year: 2002
          done: true
          rating: 4.0
          cover: "naruto"
          pitch: "An outcast ninja kid with a fox demon sealed inside him wants to become his village's leader. Long, with plenty of filler, and the source of the Naruto run."
          blurb: "This show was at the core of my weeb phase that I watched with my siblings. I even rewatched it all in my adulthood. I used to do the hand-signs for fireball, chidori, and shadow clone."
          series:
            - title: "Naruto"
              minutes: 5060
              done: true
            - title: "Naruto: Shippuden"
              minutes: 11500
              done: true
              pitch: "A few years older, Naruto comes home from training as the Akatsuki start hunting the tailed beasts, his included."
        - title: "Neon Genesis Evangelion"
          minutes: 711
          year: 1995
          done: false
          cover: "evangelion"
          pitch: "Teenagers pilot giant robots against mysterious Angels, and the show turns into a study of depression. Watch the film The End of Evangelion after episode 26."
        - title: "Princess Mononoke"
          minutes: 134
          year: 1997
          kind: "movie"
          done: true
          rating: 3.0
          cover: "princess-mononoke"
          pitch: "A cursed prince gets caught in a war between forest gods and an iron-mining town, and Miyazaki won't make either side the villain."
          blurb: "I like this one as art piece and it has good morals in it. The only complaint I have is that I wasn't super invested into the main character for some reason."
        - title: "Akira"
          minutes: 124
          year: 1988
          kind: "movie"
          done: false
          cover: "akira"
          pitch: "In a rebuilt Neo-Tokyo, a biker gang leader's best friend gains psychic powers the military can't contain. Every frame is hand-drawn, and it's the film that put anime on the map in the West."
        - title: "One Piece"
          minutes: 27600
          year: 1999
          done: false
          state: following
          seen: 26400
          rating: 5.0
          cover: "one-piece"
          pitch: "Monkey D. Luffy, a pirate with a rubber body, sails the Grand Line looking for the legendary treasure called the One Piece. Over a thousand episodes long, and fans swear the long arcs pay off."
          blurb: "My favorite anime, and I've been on this ship for YEARS. Is it Stockholm Syndrome or beautiful world building and unforgettable characters? Watch over 1000+ episodes! Feels like a lot until you've caught up, then it feels like it wasn't enough."
        - title: "My Neighbor Totoro"
          minutes: 86
          year: 1988
          kind: "movie"
          done: true
          rating: 3.0
          cover: "my-neighbor-totoro"
          pitch: "Two sisters move to the countryside and meet the forest spirits living nearby, including a giant, fluffy one named Totoro. A gentle film with no villain, and Totoro became Studio Ghibli's logo."
          blurb: "It's a fun film, and you can't go wrong with Ghibli. Tangentially, I also remember getting scared as a kid by some Totoro creepy pasta and that kinda puts a different spin on this movie than a normal viewer would get."
        - title: "Kiki's Delivery Service"
          minutes: 103
          year: 1989
          kind: "movie"
          done: true
          rating: 4.5
          cover: "kikis-delivery-service"
          pitch: "A thirteen-year-old witch moves to a seaside town for her year of training and starts a flying delivery service, until her magic starts to fade. Miyazaki's gentlest film about growing up."
          blurb: "Low-key, my first cartoon crush. That and the story is so charming and its ability to romanticize the normalcy of every day life kindles something within me."
        - title: "Your Name"
          minutes: 106
          year: 2016
          kind: "movie"
          done: true
          rating: 2.5
          cover: "your-name"
          pitch: "A Tokyo boy and a country girl start waking up in each other's bodies, until the swaps suddenly stop. For a few years it was the highest-grossing anime film ever."
          blurb: "Beautifully animated and a good love story to watch. I've made a memory with this film."
        - title: "Hunter x Hunter"
          minutes: 3404
          year: 2011
          done: true
          rating: 2.5
          cover: "hunter-x-hunter"
          pitch: "A boy sets out to pass the deadly Hunter Exam and find the father who left him. It starts as an adventure show, and the Chimera Ant arc goes somewhere much darker."
          more: true
          blurb: "Classic Shonen, though the Nen system is super intricate beyond what they show in the show and that was fun to theory craft with as an adult."
        - title: "Demon Slayer"
          minutes: 1667
          year: 2019
          done: true
          rating: 2.5
          cover: "demon-slayer"
          pitch: "A boy joins the Demon Slayer Corps to find a cure for his sister, who has been turned into a demon. The animation, especially episode 19, is what made it a hit."
          more: true
          blurb: "Beautifully made, storyline is a bit predictable but otherwise the characters I enjoy. Inosuke is best boy."
        - title: "One-Punch Man"
          minutes: 864
          year: 2015
          done: true
          rating: 3.0
          cover: "one-punch-man"
          pitch: "A hero who can beat anyone with a single punch is bored out of his mind. A superhero parody whose first season has some of the best fight animation around."
          more: true
          blurb: "I watched season 1 of this and it's hilarious because it plays on the tropes of other shonen anime and it's parody quality is phenomenal. Had me laughing!"
        - title: "Jujutsu Kaisen"
          minutes: 1128
          year: 2020
          done: true
          rating: 2.5
          cover: "jujutsu-kaisen"
          pitch: "A high schooler swallows a cursed finger to save his friends and ends up sharing his body with the King of Curses. Some of the best fight animation of recent years."
          more: true
          blurb: "It's Shonen edgy teen action. Which is fun, and I would've enjoyed it more as a teen than I get from it now."
        - title: "Howl's Moving Castle"
          minutes: 119
          year: 2004
          kind: "movie"
          done: true
          rating: 3.5
          cover: "howls-moving-castle"
          pitch: "A young hatmaker is cursed into an old woman and takes a job cleaning the walking castle of a vain wizard named Howl."
          blurb: "Not only is it well animated but the gusto to bring to life even the small moments to show the impact that has on an unreachable being like Howl is dignifying and honorable. It's a really good message."
        - title: "Code Geass"
          minutes: 1200
          year: 2006
          done: true
          rating: 3.5
          cover: "code-geass"
          pitch: "An exiled prince gains the power to command anyone once and leads a rebellion against the empire that conquered Japan. Chess-match plotting with giant robots."
          blurb: "To me this was the better Death Note. The games played by the main character got to get to a grander scale and the intellectual turn-about was of higher caliber."
        - title: "Steins;Gate"
          minutes: 576
          year: 2011
          done: true
          rating: 3.5
          cover: "steins-gate"
          pitch: "A self-proclaimed mad scientist accidentally builds a microwave that sends texts into the past. The first half is slow, and then it becomes one of the best time-travel stories anywhere."
          blurb: "This did time travel right and Okabe is an inspirational character. In fact, each character in this show has so much charm. It also had great stakes and constantly had me questioning my perspective on what I thought I knew in the show."
        - title: "Mob Psycho 100"
          minutes: 888
          year: 2016
          done: false
          state: started
          rating: 2.5
          cover: "mob-psycho-100"
          pitch: "A shy middle schooler with world-ending psychic powers just wants to be normal, and works for a con-artist exorcist. From the creator of One-Punch Man."
          blurb: "I saw the first season of this and it's really cool for a show and the main duo have a fun dynamic going on between them. It's also inspirational that Mob doesn't just rest on his laurels of psychic powers and wants to work out to get his body in shape."
        - title: "Bleach"
          minutes: 9744
          year: 2004
          done: true
          rating: 3.0
          cover: "bleach"
          pitch: "A teenager who can see ghosts becomes a Soul Reaper and fights the monsters called Hollows. Along with Naruto and One Piece, one of the big three of 2000s anime."
          more: true
          blurb: "It's a fun show and it's constantly recommended to me. I'm recently on episode 90ish, and this is my 2nd time getting this far. Maybe I'll skip the filler."
        - title: "Frieren: Beyond Journey's End"
          minutes: 912
          year: 2023
          done: true
          rating: 4.0
          cover: "frieren"
          pitch: "An elf mage who outlived her hero party sets out again to understand the humans she barely got to know. A quiet fantasy about time and grief."
          more: true
          blurb: "This one is a bit of a recent cultural nexus of memes, but it's also beautifully animated and it's discourse on demons is philosophically poignant."
        - title: "Vinland Saga"
          minutes: 1152
          year: 2019
          done: true
          rating: 3.0
          cover: "vinland-saga"
          pitch: "A boy fights for the Viking warband led by the man who killed his father, waiting for his chance at a duel. It starts as a revenge story and becomes one about what it takes to give up violence."
          more: true
          blurb: "I think this story hits on something most media likes to stray away from these days. That would be the violent thoughts of men that get subdued and turned religious. The seasons of this show tell a full story but each season might attract different viewers. I like the later seasons, but the early ones were fun."
        - title: "Chainsaw Man"
          minutes: 388
          year: 2022
          done: true
          rating: 2.5
          cover: "chainsaw-man"
          pitch: "A broke teenager fused with his chainsaw-devil dog becomes a government devil hunter, mostly for the free meals. Gory, grimy and darkly funny."
          more: true
          blurb: "It's fun, funny, and grotesque. If your stomach can handle it, it's a great comedy."
        - title: "JoJo's Bizarre Adventure"
          minutes: 4560
          year: 2012
          done: true
          rating: 2.5
          cover: "jojos-bizarre-adventure"
          pitch: "Generation after generation of the Joestar family fights vampires and, later, rivals with ghostly fighting spirits called Stands. Flamboyant, loud and the source of endless poses and memes."
          more: true
          blurb: "Season 1, 2, and 3 were fun. The idea of multi-lineage storylines is something you don't often see. AND THE MEMES. Amazing. Cinema. I just got a bit tired with the \"Stands\"."
        - title: "My Hero Academia"
          minutes: 4080
          year: 2016
          done: true
          rating: 3.0
          cover: "my-hero-academia"
          pitch: "In a world where most people are born with superpowers, a powerless boy inherits the power of the greatest hero and enrolls at a school for heroes. The defining superhero shonen of the 2010s."
          blurb: "Stay AWAY from the Fandom! The show is good, and it's as or more compelling than most super hero flicks. I found it fun!"
        - title: "Puella Magi Madoka Magica"
          minutes: 288
          year: 2011
          done: true
          rating: 3.5
          cover: "madoka-magica"
          pitch: "A cute-looking magical girl show where the wish-granting contracts come with a terrible price. Twelve episodes that rewrote the genre."
          blurb: "Everything is not what it seems. This has really good writing, and has very humanized characters. Don't let the magical girl-ness of it all dissuade you."
        - title: "Your Lie in April"
          minutes: 506
          year: 2014
          done: true
          rating: 3.5
          cover: "your-lie-in-april"
          pitch: "A piano prodigy who stopped being able to hear his own playing after his mother died is dragged back to music by a free-spirited violinist. Bring tissues."
          blurb: "If you can stomach the child abuse, it tells a very real story that has a good chance of making you cry. I'm not a virtuoso, but I'm sure this would hit me harder if I was."
        - title: "Haikyu!!"
          minutes: 2040
          year: 2014
          done: true
          rating: 3.5
          cover: "haikyu"
          pitch: "A short kid obsessed with volleyball teams up with a gifted, prickly setter on a high school team that used to be great. The sports anime people who don't watch sports anime love."
          blurb: "This sports anime is motivational. It has such an impact on whether or not I'd go to the gym the following day. It makes me want to get up and move!"
        - title: "Mushoku Tensei: Jobless Reincarnation"
          minutes: 1152
          year: 2021
          done: true
          rating: 3.5
          cover: "mushoku-tensei"
          pitch: "A shut-in who dies in Tokyo is reborn in a world of magic and resolves to live his second life properly. Often credited as the start of the modern isekai wave, with a deeply flawed lead and lavish animation."
          more: true
          blurb: "While not the progenitor of the Isekai genre, it had an effect on Isekais that came after it. The world building is solid, and while there are some questionable themes in this show, I can't deny that it tells an effective story."
        - title: "Re:Zero"
          minutes: 1650
          year: 2016
          done: true
          rating: 3.5
          cover: "re-zero"
          pitch: "A teenager pulled into a fantasy world discovers that dying sends him back to an earlier moment, remembering everything that went wrong. Isekai where every death costs something."
          more: true
          blurb: "I feel genuinely bad for the main character, he's a broken individual who's getting by with putting on a brave face and trying with reckless abandon."
        - title: "Samurai Champloo"
          minutes: 624
          year: 2004
          done: true
          rating: 3.0
          cover: "samurai-champloo"
          pitch: "A wild swordsman, a stoic ronin and a girl looking for the samurai who smells of sunflowers wander Edo-period Japan to a hip-hop soundtrack. From Cowboy Bebop's director."
          blurb: "To me this is a classic. Very fluid animation, and a collection of well written short stories that accompany them to their journey to find the Sunflower Samurai. I watched this a few times back in high school. It was shared among the boys dorm."
        - title: "Psycho-Pass"
          minutes: 943
          year: 2012
          done: true
          rating: 3.5
          cover: "psycho-pass"
          pitch: "In a future Japan where a citywide system scans everyone's likelihood of committing a crime, a rookie inspector hunts criminals with guns that only fire on the guilty. Cyberpunk with real questions about free will."
          blurb: "This is a show I think about once or twice a year. There's so much packed into it and often I think about its premise, and how we're heading towards something that may resemble this."
        - title: "Sword Art Online"
          minutes: 2304
          year: 2012
          done: true
          rating: 2.5
          cover: "sword-art-online"
          pitch: "Ten thousand players are trapped in a virtual reality MMO where dying in the game means dying for real. The show that made trapped-in-a-game a genre."
          blurb: "The premise carries the show, if you want the best experience for Sword Art Online, watch the abridged version by Something Witty Entertainment. That's a parody my brother and I quote to each other at least once a month."
        - title: "Trigun"
          minutes: 624
          year: 1998
          done: true
          rating: 2.5
          cover: "trigun"
          pitch: "Vash the Stampede has a sixty-billion-double-dollar bounty on his head, yet refuses to kill anyone. A goofy space western that turns serious."
          blurb: "It's a good watch, it does introduce itself as sort of a casual watch, but this space Western has some themes that need a rewatch to fully digest. Other than that, it's a fun watch."
        - title: "FLCL"
          minutes: 138
          year: 2000
          done: true
          rating: 3.0
          cover: "flcl"
          pitch: "A bored kid's suburban life ends when a Vespa-riding alien hits him with a bass guitar and robots start coming out of his head. Six chaotic episodes about growing up, set to the Pillows."
          blurb: "6 episodes of \"What the hell did I just watch\". Which, being about a boy going through puberty- super apt! The musical score is also ridiculous which fits so perfectly for this show."
        - title: "Kaguya-sama: Love Is War"
          minutes: 888
          year: 2019
          done: true
          rating: 3.0
          cover: "kaguya-sama"
          pitch: "Two student council geniuses are in love and too proud to confess, so each schemes to make the other say it first. A romantic comedy played like a war."
          blurb: "If you enjoyed intellectual game anime, and are in the mood for a romance, this does fit the need pretty well. These love games of trying to get the other to confess first is heart warming while being cognitively stimulating."
        - title: "The Promised Neverland"
          minutes: 529
          year: 2019
          done: false
          state: dropped
          rating: 2.0
          cover: "promised-neverland"
          pitch: "Orphans at an idyllic home discover what they're really being raised for and plan an escape. The first season is the tight thriller fans rave about."
          blurb: "The first season was good. It's all about the escape after realizing the horror they're living in. The other seasons diverge from this so I feel no need to continue beyond where I left off. I think a bleak ending suits this show too well anyways."
        - title: "Dan Da Dan"
          minutes: 576
          year: 2024
          done: true
          rating: 2.5
          cover: "dandadan"
          pitch: "A girl who believes in ghosts and a boy who believes in aliens find out both are real, and very hostile. Fast, strange and beautifully animated by Science Saru."
          more: true
          blurb: "Aliens. Ghosts. Espers. It's a mash up of just phenomena that lies beyond the veil. It's weird in ways that are hysterical."
        - title: "Fruits Basket"
          minutes: 1512
          year: 2019
          done: true
          rating: 2.0
          cover: "fruits-basket"
          pitch: "An orphaned girl moves in with a family whose members turn into animals of the zodiac when hugged. The 2019 remake adapts the whole manga, heavier parts included."
          blurb: "I watched the original and then returned to the remake for this one. The storyline is good and for people into zodiacs, it's a vibe."
        - title: "Clannad"
          minutes: 1128
          year: 2007
          done: true
          rating: 2.5
          cover: "clannad"
          pitch: "A delinquent high schooler helps a shy girl revive the school's drama club. Its sequel, After Story, is famous for wrecking viewers."
          blurb: "I was assigned to watch this since I'm notoriously bad at crying at movies or even shedding a tear. My high school friend group wanted me to watch this and the afterstory. While a tear jerker, I did not cry, though most would."
        - title: "Anohana: The Flower We Saw That Day"
          minutes: 253
          year: 2011
          done: true
          rating: 2.5
          cover: "anohana"
          pitch: "Childhood friends who drifted apart reunite when the ghost of the friend who died young appears with a wish. Eleven episodes and a reliable tearjerker."
          blurb: "This one hits home for me. I have more than my fair share of dead friends.. Though it does blow things out of proportion in only ways anime can."
        - title: "Welcome to the NHK"
          minutes: 576
          year: 2006
          done: true
          rating: 2.5
          cover: "welcome-to-the-nhk"
          pitch: "A college dropout who hasn't left his apartment in years blames a conspiracy, until a mysterious girl decides to cure him. A funny, uncomfortable and honest show about isolation."
          blurb: "It's a weird one but if you find yourself to be in perpetual covid, it does inspire you to take the first step and live your life."
        - title: "Tokyo Ghoul"
          minutes: 1152
          year: 2014
          done: false
          state: dropped
          rating: 1.5
          cover: "tokyo-ghoul"
          pitch: "A college student turns half-ghoul after a deadly date and has to survive in hiding among flesh-eating monsters. Dark urban horror; the first season is the strongest."
          blurb: "I saw the first season, and it's edgy teenager slop. The opening song is a banger though."
        - title: "KonoSuba"
          minutes: 984
          year: 2016
          done: true
          rating: 2.0
          cover: "konosuba"
          pitch: "A shut-in reborn in a fantasy world ends up with the most useless party imaginable, starting with the goddess he dragged along. The definitive isekai parody."
          blurb: "EXPLOSION! Other than being kinda pervy, the main character is fairly accurate to how I feel most people would react to being Isekai'ed."
        - title: "Solo Leveling"
          minutes: 600
          year: 2024
          done: true
          rating: 2.0
          cover: "solo-leveling"
          pitch: "The weakest hunter in a world of monster-filled dungeons gets a mysterious system that lets only him level up. Adapted from a huge Korean web novel and webtoon."
          blurb: "Power trip fantasy with good animation. That's all it was trying to be."
        - title: "Dr. Stone"
          minutes: 1392
          year: 2019
          done: true
          rating: 3.5
          cover: "dr-stone"
          pitch: "Thousands of years after all humanity was turned to stone, a science-obsessed teenager wakes up and sets out to rebuild civilization from scratch."
          blurb: "This show tries to teach you science facts as you're watching and I appreciate this immensely as someone who clicks on random YouTube videos to learn random things that I'll never practice."
        - title: "Odd Taxi"
          minutes: 312
          year: 2021
          done: true
          rating: 3.5
          cover: "odd-taxi"
          pitch: "A walrus taxi driver's passengers in a city of animals all turn out to be tied to a missing girl. A sharply written mystery that pays off every detail."
          blurb: "Suspense. This show does it extremely well. You'll want to binge it."
        - title: "The Apothecary Diaries"
          minutes: 1320
          year: 2023
          done: true
          more: true
          rating: 3.0
          cover: "apothecary-diaries"
          pitch: "A sharp-witted apothecary sold into the imperial palace as a servant quietly solves poisonings and court mysteries. Palace intrigue with a terrific lead."
          blurb: "This show is morbidly adorable, and the inner court to a Chinese emperor is actually a really good setting for drama. Who would've thunk!"
        - title: "To Your Eternity"
          minutes: 960
          year: 2021
          done: true
          rating: 2.5
          cover: "to-your-eternity"
          pitch: "An immortal being sent to Earth takes the shapes of those it meets and learns to be human through a string of losses. From the author of A Silent Voice."
          more: true
          blurb: "This show has you empathizing with an alien/foreign mind. The main character isn't human, he's more like an infant. There's something about that perspective shift that's illuminating."
        - title: "Blue Lock"
          minutes: 912
          year: 2022
          done: true
          rating: 2.5
          cover: "blue-lock"
          pitch: "Japan locks 300 high school strikers in a facility to forge the world's most selfish striker. Soccer as a battle royale."
          more: true
          blurb: "I endearingly call it \"Edgy Soccer\". It's a good show, pretty motivational for a sports anime. Though if you're not used to anime tropes, it can come off a little cringe."
        - title: "Black Clover"
          minutes: 4080
          year: 2017
          done: true
          rating: 4.0
          cover: "black-clover"
          pitch: "Two orphans dream of becoming the Wizard King, one a prodigy and one born without any magic at all. A classic long-running shonen that gets better as it goes."
          more: true
          blurb: "Once this show steps on the gas pedals, it doesn't let up. It just gets more and more insane as time goes on. The stakes get higher and the magic gets wilder! It just doesn't give up!"
        - title: "That Time I Got Reincarnated as a Slime"
          minutes: 1728
          year: 2018
          done: true
          rating: 3.0
          cover: "reincarnated-as-a-slime"
          pitch: "A salaryman killed in a stabbing is reborn as a slime in a fantasy world and starts building a nation of monsters. Cozy, overpowered isekai."
          more: true
          blurb: "This character is overpowered, but still manages to get challenged. It does swing into the political for some series of episodes where it's mostly just talking and deals. I joke with my brother that they're saving the funding for the fight scenes."
        - title: "Overlord"
          minutes: 1248
          year: 2015
          done: true
          rating: 3.0
          cover: "overlord"
          pitch: "A player stays logged in as his favorite game shuts down and finds himself trapped as its undead overlord, with fanatically loyal servants. Isekai from the villain's side."
          more: true
          blurb: "This is a tragedy masked as a power fantasy. Imagine being overcome with emotion even for a little bit, but having the world force calmness upon you. Are your actions your own, or are you a witness to your life unfolding before you."
        - title: "Dorohedoro"
          minutes: 288
          year: 2020
          done: false
          cover: "dorohedoro"
          pitch: "In a grimy city that sorcerers use for practice, a man with a lizard's head hunts the sorcerer who cursed him. Bloody, funny and unlike anything else."
        - title: "Ergo Proxy"
          minutes: 575
          year: 2006
          done: true
          rating: 2.5
          cover: "ergo-proxy"
          pitch: "In a domed city built on obedience, an inspector investigates androids infected with a virus that makes them self-aware. Slow, dense, philosophical cyberpunk."
          blurb: "It's a little heavy handed with the Jung philosophy and not everything makes total narrative sense. What is real vs. what is fiction. I can appreciate the distillation of a hard-to-grasp philosophy though."
        - title: "The Saga of Tanya the Evil"
          minutes: 576
          year: 2017
          done: true
          rating: 1.5
          cover: "tanya-the-evil"
          pitch: "A ruthless salaryman is reborn as a little girl in an alternate-history world war and becomes a terrifying mage officer just to survive."
          more: true
          blurb: "Middle aged man gets sent back to WWII as a magical girl, and has a vendetta against God. It's fun but I don't connect with the characters much."
        - title: "My Dress-Up Darling"
          minutes: 576
          year: 2022
          done: true
          rating: 2.5
          cover: "my-dress-up-darling"
          pitch: "A loner who wants to craft traditional hina dolls gets recruited by his popular classmate to sew her cosplay outfits. A wholesome romcom about craft."
          more: true
          blurb: "It's a bit Ecchi, but for people who are big on individualism this is a great romance to watch."
        - title: "Horimiya"
          minutes: 624
          year: 2021
          done: true
          rating: 3.0
          cover: "horimiya"
          pitch: "A popular girl and a gloomy classmate discover each other's hidden sides outside school. A gentle romance that skips the will-they-won't-they."
          blurb: "Are you tired of when the romance anime ends after they get together? This one doesn't and it's heart warming! It's also very referencable!"
        - title: "Tokyo Revengers"
          minutes: 1200
          year: 2021
          done: true
          rating: 2.5
          cover: "tokyo-revengers"
          pitch: "A dead-end twenty-something suddenly travels back to his middle school years and tries to save his ex-girlfriend by climbing the ranks of a delinquent gang."
          more: true
          blurb: "I'm a sucker for a good time travel story. I'm also a sucker for trying with reckless abandon. This does both."
        - title: "Kaiju No. 8"
          minutes: 552
          year: 2024
          done: true
          rating: 2.5
          cover: "kaiju-no-8"
          pitch: "A 32-year-old who cleans up dead kaiju for a living, and once dreamed of fighting them, suddenly gains the power to turn into one."
          more: true
          blurb: "I really like playing social deception games with my friends. So when a show has an OP protagonist that has to keep a secret or risk death, it's a very fun storyline for me."
        - title: "Magi: The Labyrinth of Magic"
          minutes: 1200
          year: 2012
          done: true
          rating: 2.0
          cover: "magi"
          pitch: "A cheerful boy with a djinn in his flute and a young merchant clear dungeons across an Arabian Nights world. An adventure that grows into politics and war."
          blurb: "I'm upset that they ditched this to make a 2 season show for a popular side character. It was fun though."
        - title: "Ascendance of a Bookworm"
          minutes: 1104
          year: 2019
          done: true
          rating: 3.0
          cover: "ascendance-of-a-bookworm"
          pitch: "A book-loving woman is reborn as a sickly girl in a medieval world where books are a luxury, so she sets out to make them herself."
          more: true
          blurb: "The early seasons is like Dr. Stone with an Isekai person bringing their know-how into a new world. The later seasons are more political. Both I find enjoyable."
        - title: "Classroom of the Elite"
          minutes: 912
          year: 2017
          done: true
          rating: 2.5
          cover: "classroom-of-the-elite"
          pitch: "At an elite school where classes compete for points that decide their futures, a quiet student in the lowest class plays everyone. Mind games in a school uniform."
          more: true
          blurb: "I'm interested to see how this story plays out. It's like a mix of Political Plays and Battle Royale."
        - title: "Moriarty the Patriot"
          minutes: 576
          year: 2020
          done: true
          rating: 4.0
          cover: "moriarty-the-patriot"
          pitch: "Sherlock Holmes's nemesis as the lead: young William James Moriarty plots crimes against the cruelty of Victorian England's class system."
          blurb: "This is what Death Note and Code Geass could've been. The plays here are smarter and there's no super natural cop outs. Each victory feels earned."
        - title: "Goblin Slayer"
          minutes: 576
          year: 2018
          done: true
          rating: 2.0
          cover: "goblin-slayer"
          pitch: "An adventurer who only hunts goblins, the weakest monsters, because he knows how dangerous they really are. Dark fantasy with a brutal first episode."
          blurb: "It's a fairly vanilla anime with an intense first episode, so you also hate the GOBLIIIINZZ. Grim Jack did an abridged of it and my brother and I quote the abridged whenever GOBILINSZS come up."
        - title: "Witch Hat Atelier"
          minutes: 312
          year: 2026
          done: true
          rating: 2.5
          cover: "witch-hat-atelier"
          pitch: "A girl who dreamed of magic learns that it's drawn, not born, and becomes a witch's apprentice. Adapted from one of the most beautifully drawn fantasy manga."
          more: true
          blurb: "The magic system in this show is intricate and really fricken cool. That being said, the jury is still out on how the story will turn out."
        - title: "Mashle: Magic and Muscles"
          minutes: 576
          year: 2023
          done: true
          rating: 2.5
          cover: "mashle"
          pitch: "In a world where magic decides everything, a boy with none enrolls at a magic academy and solves every problem with muscle. Harry Potter meets One-Punch Man."
          more: true
          blurb: "It's a parody of anime in general, like One Punch man. Imagine if Harry had no magic but was buff as all hell. The comedy is fun!"
        - title: "Shangri-La Frontier"
          minutes: 1200
          year: 2023
          done: true
          rating: 4.0
          cover: "shangri-la-frontier"
          pitch: "A gamer who loves terrible, broken games finally takes on a hugely popular, polished VR game, and plays it like a speedrunner."
          blurb: "I can only speak to the dub, but the gamer lingo in this and the action of the main character ooze of someone who is actually a gamer and knows how we act and talk. This show is extremely fun to watch and I'm the target audience."
        - title: "Ghost Stories"
          minutes: 480
          year: 2000
          done: true
          rating: 2.5
          cover: "ghost-stories"
          pitch: "A short horror anime about kids fighting ghosts, best known for its English dub, whose cast turned it into an anything-goes comedy."
          blurb: "You know the version I'm talking about. This has my random humor down pretty well and my sides can only handle one episode at a time. That being said, the writing is GOD AWFUL and that's its purpose!"
        - title: "Working!!"
          minutes: 936
          year: 2010
          done: true
          rating: 2.5
          cover: "working"
          pitch: "A workplace comedy at a family restaurant in Hokkaido, staffed by a sword-carrying waitress, a waitress who punches men on sight and a boy who loves small things."
          blurb: "This anime got me out of a slump of unemployed nihilism. I'm a sucker for a show that can romanticize the mundane."
        - title: "How Heavy Are the Dumbbells You Lift?"
          minutes: 288
          year: 2019
          done: true
          rating: 2.0
          cover: "dumbbells"
          pitch: "A schoolgirl joins a gym to lose weight and gets swept up in its muscle culture. A comedy that teaches real exercises every episode."
          blurb: "It's a dumb show, but it's trash I enjoy watching and the info in it is real. It has good tips for working out."
        - title: "The Faraway Paladin"
          minutes: 576
          year: 2021
          done: true
          rating: 2.5
          cover: "faraway-paladin"
          pitch: "A boy raised by three undead guardians in a ruined city learns everything they know, then sets out into the world. Earnest, old-fashioned fantasy."
          more: true
          blurb: "I need to return to this show, I just haven't in a while. I have an inside joke with my friend Brad who we call Bread about this show."
        - title: "Cautious Hero"
          minutes: 288
          year: 2019
          done: true
          rating: 2.0
          cover: "cautious-hero"
          pitch: "A goddess summons a hero with incredible stats who refuses to take any risks, grinding and over-preparing for everything. A comedy that skewers isekai."
          blurb: "It's a fun watch, not much of an impact though."
        - title: "Kurau Phantom Memory"
          minutes: 576
          year: 2004
          done: true
          rating: 2.5
          cover: "kurau-phantom-memory"
          pitch: "In 2100, a scientist's daughter fuses with an energy being in a lab accident. Years later, working as an agent for hire, a second being splits from her body as a girl of its own. A Bones sci-fi drama."
          blurb: "This was the first non-mainstream anime I watched. Someone on Gaia Online recommended it to me. I think it's good but I know I could be biased."
        - title: "To Be Hero X"
          minutes: 576
          year: 2025
          done: true
          rating: 2.5
          cover: "to-be-hero-x"
          pitch: "In a world where heroes' powers come from public trust, the top heroes are ranked by it and meet in a tournament every two years. A Chinese-Japanese co-production mixing 2D and 3D."
          more: true
          blurb: "Mixed Media does have me thrown for a loop, it's like 10 shows mixed into one that all converge. Some sections are better than others. It's like Trail Mix."
        - title: "Campfire Cooking in Another World with My Absurd Skill"
          minutes: 576
          year: 2023
          done: true
          rating: 3.0
          cover: "campfire-cooking"
          pitch: "A man summoned to a fantasy world gets a seemingly useless skill: online grocery shopping. It turns out legendary monsters love Japanese supermarket food."
          more: true
          blurb: "I only watch this show if I'm starving myself for a multi-day fast. Which makes this show feel like a 4.0 when I'm watching it! The food is so beautifully animated!"
        - title: "Sabikui Bisco"
          minutes: 288
          year: 2022
          done: true
          rating: 2.5
          cover: "sabikui-bisco"
          pitch: "In a post-apocalyptic Japan eaten away by rust wind, a mushroom-shooting archer and a young doctor hunt for a legendary cure."
          blurb: "This was a wild ride, but I watched it on the floor tv with my friend. Those memories make this show great. It has a lot of WTF moments."
        - title: "Kill Blue"
          minutes: 288
          year: 2026
          done: true
          rating: 2.0
          cover: "kill-blue"
          pitch: "A veteran assassin is stung by a strange wasp, shrinks into a fourteen-year-old, and has to go back to middle school. From the creator of Kuroko's Basketball."
          blurb: "It's weird but funny. Middle Aged Man gets Fountain of Youth'ed and is tasked with protecting a girl the same age as his daughter. There's a lot of funny and uncomfortable moments."
        - title: "Though I Am an Inept Villainess"
          minutes: 288
          year: 2026
          done: true
          rating: 3.5
          cover: "inept-villainess"
          pitch: "In a kingdom inspired by imperial China, a scorned consort candidate uses forbidden magic to swap bodies with the court's beloved maiden, who turns out to thrive in the villainess's place."
          blurb: "This shows the importance of mindset in a very clear way. It's a great moral study, and I heavily recommend it!"
        - title: "Reborn as a Vending Machine, I Now Wander the Dungeon"
          minutes: 576
          year: 2023
          done: true
          rating: 2.0
          cover: "vending-machine"
          pitch: "A man who loved vending machines is reborn as one in a fantasy dungeon. He can't move, so a strong-armed girl carries him around."
          blurb: "It's fast food anime, but if you've been around long enough it plays to parody the tropes often seen in this genre, and executes it better than most."
        - title: "The Daily Life of a Middle-Aged Online Shopper in Another World"
          minutes: 288
          year: 2025
          done: true
          rating: 2.0
          cover: "middle-aged-online-shopper"
          pitch: "A nearly forty-year-old illustrator wakes up in a monster-filled forest in another world, with access to a huge online shopping site that delivers anything."
          blurb: "Fast food anime, but man... you know you're getting old when you empathize this deeply with an old man that just wants peace."
        - title: "Ponyo"
          minutes: 101
          year: 2008
          kind: "movie"
          done: true
          rating: 2.0
          cover: "ponyo"
          pitch: "A goldfish princess escapes her sorcerer father, turns herself into a little girl and runs off to be with Sōsuke, the five-year-old boy who found her in a jar, flooding the town in the process. Hayao Miyazaki's gentlest film, hand-drawn down to every wave."
          blurb: "It's an adorable story, and it shows the main character Sōsuke taking responsibility. A solid movie with beautiful animation to show the kids one day. It also depicts children really well: they're not just adults in kid suits, which is where I feel most kids in fiction land."
        - title: "Overgeared"
          minutes: 168
          year: 2026
          done: true
          more: true
          rating: 3.5
          cover: "overgeared"
          pitch: "Shin Youngwoo is broke, unlucky and bad at the virtual-reality game Satisfy, until a hidden quest makes his character, Grid, the heir to a legendary blacksmith. Now he can craft gear nobody else can, and the game finally starts going his way. Adapted from the Korean web novel and webtoon."
          blurb: "This gets gamers SO WELL! I love the lingo and the irreverence when talking to an NPC. The dub uses up-to-date gamer lingo too, like John-X, which at the time of release is recent-recent. The story is probably mid, but it's such a fun watch."
---
