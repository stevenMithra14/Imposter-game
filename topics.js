const topics = {

  /* ── YOUR ORIGINAL TOPICS ── */

  Animals: [
    "Lion","Tiger","Elephant","Panda","Monkey","Kangaroo","Wolf","Fox",
    "Giraffe","Zebra","Bear","Leopard","Cheetah","Rabbit","Horse",
    "Goat","Sheep","Cow","Buffalo","Deer","Owl","Eagle","Parrot","Penguin"
  ],

  Movies: [
    "Inception","Avatar","Titanic","Joker","Avengers","Frozen",
    "Interstellar","Harry Potter","The Batman","Spider-Man",
    "Gladiator","The Matrix","Black Panther","Iron Man",
    "Doctor Strange","Transformers","Jurassic Park","Fast & Furious"
  ],

  Countries: [
    "India","Japan","Brazil","USA","Germany","France","Italy",
    "Canada","Australia","Spain","South Korea","Mexico",
    "Russia","China","Argentina","Egypt","Nepal","Thailand"
  ],

  Coding: [
    "Python","JavaScript","HTML","Cybersecurity","AI","Blockchain",
    "Hacking","Data Science","Machine Learning","Cloud Computing",
    "React","NodeJS","SQL","API","Database","Encryption",
    "Firewall","Algorithm","Debugging","Server"
  ],

  Food: [
    "Pizza","Burger","Biryani","Pasta","Sushi","Ice Cream",
    "Tacos","Noodles","Sandwich","Chocolate","Fries","Pancake",
    "Lasagna","Dosa","Idli","Cupcake","Donut","Hotdog",
    "Salad","Soup","Fried Rice"
  ],

  Sports: [
    "Cricket","Football","Basketball","Tennis","Kabaddi","Hockey",
    "Badminton","F1 Racing","Volleyball","Boxing",
    "Baseball","Rugby","Table Tennis","Wrestling","Swimming",
    "Gymnastics","Athletics"
  ],

  Celebrities: [
    "Shah Rukh Khan","Virat Kohli","Taylor Swift","Cristiano Ronaldo",
    "Elon Musk","Tom Cruise","MS Dhoni","Selena Gomez",
    "Bill Gates","Lionel Messi","Rihanna","Robert Downey Jr",
    "Deepika Padukone","Ranbir Kapoor"
  ],

  Superheroes: [
    "Iron Man","Batman","Spider-Man","Thor","Hulk",
    "Captain America","Doctor Strange","Deadpool",
    "Flash","Wonder Woman","Black Widow","Superman",
    "Green Lantern","Ant-Man","Wolverine"
  ],

  Cartoons: [
    "Doraemon","Naruto","Pokemon","Shinchan","Ben 10",
    "Tom & Jerry","Dragon Ball","SpongeBob",
    "Mickey Mouse","Scooby Doo","Powerpuff Girls",
    "Minions","Kung Fu Panda"
  ],

  SchoolLife: [
    "Exam","Homework","Principal","Teacher","Class Monitor",
    "Library","Uniform","Assembly","Sports Day",
    "PT Period","Lunch Break","School Bus","Report Card",
    "Project Work","Annual Day"
  ],

  Technology: [
    "WiFi","Instagram","YouTube","Laptop","Mobile",
    "Gaming PC","VR","Robot","Drone","ChatGPT",
    "Smartwatch","Bluetooth","Artificial Intelligence",
    "Cloud Storage","Cyber Attack","Microchip"
  ],

  Travel: [
    "Beach","Mountains","Airport","Hotel","Road Trip",
    "Passport","Train","Resort","Cruise","Desert",
    "Backpacking","Visa","Camping","Tour Guide",
    "Safari","Island"
  ],

  Music: [
    "Guitar","Piano","Drums","Singer","DJ",
    "Concert","Headphones","Microphone","Rap","Band",
    "Violin","Flute","Keyboard","Rock Music",
    "Pop Song","Hip Hop"
  ],

  Festivals: [
    "Diwali","Christmas","Holi","Eid","New Year",
    "Halloween","Pongal","Ramzan",
    "Thanksgiving","Navratri","Onam","Ganesh Chaturthi"
  ],

  Professions: [
    "Doctor","Engineer","Police","Teacher","Chef",
    "Pilot","Scientist","YouTuber","Designer","Actor",
    "Lawyer","Judge","Photographer","Architect",
    "Journalist","Firefighter"
  ],

  Games: [
    "Minecraft","Free Fire","PUBG","Valorant","GTA",
    "FIFA","Clash Royale","Among Us",
    "Call of Duty","Fortnite","Subway Surfers",
    "Temple Run","Candy Crush"
  ],

  DailyLife: [
    "Meme","Sleep","Selfie","Alarm","WiFi Password",
    "Group Chat","Exams Fear","Morning Coffee",
    "Traffic","Online Class","Workout",
    "Shopping","Netflix","Rainy Day","Birthday Party"
  ],


  /* ── 19 TOPICS FROM YOUR GAME (matching exact word counts in images) ── */

  // Animals — 45 words
  "Animals (Extended)": [
    "Dog","Cat","Elephant","Lion","Tiger","Giraffe","Zebra","Penguin","Dolphin","Shark",
    "Eagle","Owl","Rabbit","Fox","Wolf","Bear","Gorilla","Cheetah","Crocodile","Kangaroo",
    "Koala","Panda","Parrot","Flamingo","Peacock","Turtle","Frog","Butterfly","Bee","Ant",
    "Spider","Scorpion","Jellyfish","Octopus","Whale","Horse","Cow","Pig","Chicken","Duck",
    "Goat","Sheep","Camel","Deer","Moose"
  ],

  // Nature — 31 words
  Nature: [
    "Mountain","River","Forest","Desert","Ocean","Volcano","Waterfall","Valley","Canyon","Glacier",
    "Rainforest","Swamp","Island","Cliff","Cave","Meadow","Lagoon","Reef","Tundra","Savanna",
    "Tide","Aurora","Fog","Rainbow","Tornado","Earthquake","Tsunami","Monsoon","Blizzard","Drought",
    "Avalanche"
  ],

  // Everyday objects — 50 words
  "Everyday Objects": [
    "Chair","Table","Lamp","Mirror","Clock","Pillow","Blanket","Towel","Soap","Toothbrush",
    "Comb","Scissors","Pen","Notebook","Bag","Wallet","Keys","Phone","Charger","Headphones",
    "Remote","Television","Fan","Fridge","Microwave","Oven","Plate","Cup","Fork","Knife",
    "Spoon","Bottle","Jar","Box","Rope","Tape","Hammer","Nail","Brush","Bucket",
    "Broom","Ladder","Lock","Umbrella","Calendar","Stapler","Calculator","Ruler","Eraser","Glue"
  ],

  // Food & Drinks — 32 words
  "Food & Drinks": [
    "Pizza","Burger","Sushi","Pasta","Tacos","Sandwich","Salad","Soup","Steak","Fried Chicken",
    "Pancakes","Waffles","Ice Cream","Chocolate","Cake","Cookie","Donut","Bread","Cheese","Egg",
    "Bacon","Hot Dog","Noodles","Rice","Curry","Smoothie","Coffee","Tea","Juice","Milkshake",
    "Lemonade","Beer"
  ],

  // Countries and cities — 41 words
  "Countries & Cities": [
    "France","Japan","Brazil","Australia","India","Canada","Germany","Italy","Spain","Mexico",
    "Egypt","Russia","China","Argentina","Nigeria","South Africa","Turkey","Thailand","Greece","Portugal",
    "New York","London","Paris","Tokyo","Dubai","Sydney","Rome","Barcelona","Amsterdam","Berlin",
    "Mumbai","Cairo","Toronto","Seoul","Singapore","Los Angeles","Chicago","Rio de Janeiro","Cape Town","Istanbul",
    "Vienna"
  ],

  // Sports — 31 words
  "Sports (Extended)": [
    "Football","Basketball","Tennis","Swimming","Boxing","Cycling","Golf","Baseball","Volleyball","Rugby",
    "Cricket","Table Tennis","Badminton","Skiing","Surfing","Gymnastics","Archery","Fencing","Wrestling","Karate",
    "Judo","Athletics","Rowing","Sailing","Skateboarding","Horse Riding","Ice Hockey","Handball","Weightlifting","Triathlon",
    "Darts"
  ],

  // Only Football — 36 words
  "Only Football": [
    "Messi","Ronaldo","Neymar","Mbappé","Haaland","Lewandowski","Salah","Benzema","De Bruyne","Modric",
    "Beckham","Zidane","Ronaldinho","Pelé","Maradona","Henry","Rooney","Gerrard","Lampard","Pirlo",
    "Xavi","Iniesta","Ramos","Buffon","Casillas","Kahn","Neuer","Van Dijk","Klopp","Guardiola",
    "Mourinho","Wenger","Ferguson","Ancelotti","Drogba","Tevez"
  ],

  // Professions — 34 words
  "Professions (Extended)": [
    "Doctor","Teacher","Engineer","Lawyer","Chef","Pilot","Nurse","Architect","Dentist","Pharmacist",
    "Firefighter","Police Officer","Soldier","Judge","Journalist","Photographer","Painter","Musician","Actor","Writer",
    "Scientist","Astronaut","Farmer","Mechanic","Plumber","Electrician","Carpenter","Tailor","Barber","Librarian",
    "Accountant","Economist","Psychologist","Veterinarian"
  ],

  // TV Shows & Movies — 35 words
  "TV Shows & Movies": [
    "Breaking Bad","Game of Thrones","Stranger Things","The Office","Friends","The Witcher","Money Heist","Squid Game","Dark","Narcos",
    "Sherlock","Peaky Blinders","Black Mirror","Chernobyl","The Crown","Prison Break","Lost","The Mandalorian","Avatar","Inception",
    "Interstellar","The Dark Knight","Joker","Parasite","Titanic","Avengers","Spider-Man","Iron Man","Thor","Gladiator",
    "Matrix","Forrest Gump","Pulp Fiction","The Godfather","Schindler's List"
  ],

  // Superheroes — 32 words
  "Superheroes (Extended)": [
    "Superman","Batman","Spider-Man","Iron Man","Thor","Captain America","Wonder Woman","Hulk","Black Widow","Hawkeye",
    "Flash","Green Lantern","Aquaman","Cyborg","Ant-Man","Black Panther","Doctor Strange","Scarlet Witch","Wolverine","Deadpool",
    "Storm","Cyclops","Jean Grey","Magneto","Professor X","Daredevil","Luke Cage","Jessica Jones","Punisher","Shazam",
    "Green Arrow","Nightwing"
  ],

  // Only Anime — 36 words
  "Only Anime": [
    "Naruto","Goku","Luffy","Ichigo","Eren","Levi","Mikasa","Sasuke","Kakashi","Itachi",
    "Hinata","Sakura","Vegeta","Piccolo","Gohan","Saitama","Genos","All Might","Deku","Todoroki",
    "Bakugo","Killua","Gon","Kurapika","Leorio","Light","Ryuk","Edward","Alphonse","Roy",
    "Riza","Rem","Ram","Emilia","Subaru","Zero Two"
  ],

  // Internet Trends — 42 words
  "Internet Trends": [
    "Meme","Viral","TikTok","Reel","Tweet","Hashtag","Influencer","Streamer","Podcast","NFT",
    "Crypto","AI","Chatbot","Filter","Challenge","Prank","Unboxing","Reaction","ASMR","Vlog",
    "Clickbait","Cancel Culture","Deepfake","Algorithm","Trending","Selfie","Boomerang","Story","Live Stream","Collab",
    "Giveaway","Roast","Flex","Cap","No Cap","Bussin","Slay","Lit","Vibe","Ghosting",
    "Simp","Ratio"
  ],

  // Videogames — 42 words
  Videogames: [
    "Minecraft","Fortnite","GTA V","The Witcher 3","Cyberpunk 2077","Elden Ring","Red Dead Redemption","God of War","Zelda","Mario",
    "Pokémon","Call of Duty","FIFA","Halo","Doom","Resident Evil","Dark Souls","Bloodborne","Sekiro","Hollow Knight",
    "Celeste","Among Us","Fall Guys","Valorant","League of Legends","Dota 2","Counter-Strike","Overwatch","Apex Legends","Rocket League",
    "Terraria","Stardew Valley","The Sims","Diablo","World of Warcraft","Final Fantasy","Metal Gear","Sonic","Pac-Man","Tetris",
    "Pong","Cyberpunk"
  ],

  // Celebrations — 25 words
  Celebrations: [
    "Birthday","Wedding","Christmas","Halloween","New Year","Easter","Thanksgiving","Valentine's Day","Carnival","Diwali",
    "Holi","Eid","Hanukkah","Mardi Gras","Bonfire Night","St Patrick's Day","Pride","Mother's Day","Father's Day","Graduation",
    "Baby Shower","Anniversary","Quinceañera","Bar Mitzvah","Oktoberfest"
  ],

  // Christmas — 42 words
  Christmas: [
    "Santa Claus","Reindeer","Snowman","Christmas Tree","Ornament","Star","Angel","Gift","Stocking","Fireplace",
    "Candy Cane","Gingerbread","Mistletoe","Holly","Wreath","Bell","Elf","Sleigh","Chimney","Eggnog",
    "Mulled Wine","Snowflake","Nutcracker","Advent","Nativity","Carol","Tinsel","Lights","Ribbon","Bow",
    "Scarf","Mittens","Hot Cocoa","Cookie","Snowball","Ice Skating","Ski","Blizzard","Polar Bear","Penguin",
    "North Pole","Mrs Claus"
  ],

  // Famous People — 30 words
  "Famous People": [
    "Einstein","Newton","Darwin","Tesla","Edison","Curie","Hawking","Shakespeare","Beethoven","Mozart",
    "Da Vinci","Michelangelo","Napoleon","Cleopatra","Caesar","Lincoln","Gandhi","Mandela","Churchill","Roosevelt",
    "Obama","Elon Musk","Bill Gates","Steve Jobs","Oprah","Beyoncé","Elvis","Michael Jackson","Madonna","Bob Marley"
  ],

  // Brands & Companies — 36 words
  "Brands & Companies": [
    "Apple","Google","Nike","Amazon","Tesla","Microsoft","Samsung","Sony","McDonald's","Coca-Cola",
    "Pepsi","Adidas","Ferrari","BMW","Mercedes","Toyota","IKEA","Netflix","Disney","YouTube",
    "Instagram","Facebook","Twitter","Spotify","Airbnb","Uber","PayPal","Visa","LEGO","Rolex",
    "Gucci","Louis Vuitton","Chanel","Zara","H&M","Starbucks"
  ],

  // Music — 28 words (note: different from your Music topic above)
  "Music (Extended)": [
    "Guitar","Piano","Drums","Violin","Saxophone","Trumpet","Bass","Microphone","DJ","Remix",
    "Album","Concert","Festival","Rap","Jazz","Blues","Rock","Pop","Classical","Opera",
    "Choir","Orchestra","Melody","Rhythm","Beat","Lyrics","Chorus","Solo"
  ],

  // Emotions — 22 words
  Emotions: [
    "Happy","Sad","Angry","Scared","Surprised","Disgusted","Excited","Nervous","Proud","Ashamed",
    "Jealous","Lonely","Bored","Confused","Hopeful","Grateful","Frustrated","Calm","Anxious","Relieved",
    "Guilty","Curious"
  ]

};