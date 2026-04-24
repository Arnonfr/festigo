const mysql = require("mysql2/promise");
require("dotenv").config();

async function seed() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) { console.error("DATABASE_URL not found"); process.exit(1); }
  const conn = await mysql.createConnection(dbUrl);
  console.log("Connected to DB");

  await conn.execute("TRUNCATE TABLE concerts");
  await conn.execute("TRUNCATE TABLE artists");
  console.log("Cleared existing data");

  // ================================================================
  // 500+ ARTISTS — Global touring artists across all genres
  // ================================================================
  const artists = [
    // Pop megastars
    ["Taylor Swift","Pop",99],["Ed Sheeran","Pop",95],["Dua Lipa","Pop",93],["Ariana Grande","Pop",96],
    ["Billie Eilish","Pop",94],["Harry Styles","Pop",92],["Beyonce","Pop",96],["Bruno Mars","Pop",91],
    ["Lady Gaga","Pop",92],["Rihanna","Pop",90],["Katy Perry","Pop",88],["Justin Bieber","Pop",93],
    ["Olivia Rodrigo","Pop",95],["Sabrina Carpenter","Pop",91],["Chappell Roan","Pop",89],["Miley Cyrus","Pop",90],
    ["Doja Cat","Pop",91],["The Weeknd","R&B",95],["Adele","Pop",92],["Sam Smith","Pop",87],
    ["Shawn Mendes","Pop",86],["Niall Horan","Pop",83],["Lewis Capaldi","Pop",87],["James Arthur","Pop",84],
    ["Calum Scott","Pop",82],["Tom Grennan","Pop",81],["George Ezra","Pop",84],["Rag'n'Bone Man","Soul",83],
    ["Passenger","Folk",80],["Vance Joy","Indie Folk",83],["Lorde","Pop",85],["Charli XCX","Electropop",88],
    ["Troye Sivan","Pop",84],["Conan Gray","Pop",86],["Pink","Pop",87],["Kelly Clarkson","Pop",86],
    ["Christina Aguilera","Pop",85],["Jennifer Lopez","Pop",87],["P!nk","Pop",88],["Ava Max","Pop",85],
    ["Anne-Marie","Pop",83],["Ellie Goulding","Pop",84],["Rita Ora","Pop",82],["Zara Larsson","Pop",83],
    ["Tove Lo","Electropop",82],["Sia","Pop",86],["Meghan Trainor","Pop",83],["Carly Rae Jepsen","Pop",81],
    ["Jess Glynne","Pop",80],["Ella Henderson","Pop",81],["Paloma Faith","Pop",79],["Emeli Sande","Soul",80],
    ["Gabrielle Aplin","Indie Pop",76],["Birdy","Indie Pop",79],["Alessia Cara","Pop",81],["Julia Michaels","Pop",80],
    ["Khalid","R&B",87],["Normani","R&B",82],["Kehlani","R&B",84],["Ella Mai","R&B",83],["H.E.R.","R&B",86],
    ["Summer Walker","R&B",84],["Jhene Aiko","R&B",83],["Snoh Aalegra","R&B",80],["Sabrina Claudio","R&B",79],
    ["Mahalia","R&B",78],["Yebba","R&B",77],["Arlo Parks","Indie Pop",82],["FKA Twigs","Art Pop",83],
    ["Caroline Polachek","Art Pop",82],["Grimes","Electropop",81],["Robyn","Electropop",80],

    // Hip Hop / Rap
    ["Drake","Hip Hop",97],["Kendrick Lamar","Hip Hop",95],["Travis Scott","Hip Hop",94],["Eminem","Hip Hop",94],
    ["J. Cole","Hip Hop",90],["Future","Hip Hop",91],["Metro Boomin","Hip Hop",89],["21 Savage","Hip Hop",90],
    ["Tyler The Creator","Hip Hop",92],["A$AP Rocky","Hip Hop",88],["Playboi Carti","Hip Hop",90],["Lil Uzi Vert","Hip Hop",89],
    ["Nicki Minaj","Hip Hop",92],["Megan Thee Stallion","Hip Hop",88],["Cardi B","Hip Hop",89],["Doja Cat","Hip Hop",90],
    ["Post Malone","Hip Hop",92],["Kanye West","Hip Hop",91],["Jay-Z","Hip Hop",88],["Snoop Dogg","Hip Hop",87],
    ["Lil Wayne","Hip Hop",89],["Dr. Dre","Hip Hop",86],["Ice Cube","Hip Hop",84],["Nas","Hip Hop",87],
    ["Logic","Hip Hop",83],["Joyner Lucas","Hip Hop",82],["Tech N9ne","Hip Hop",80],["Eminem","Hip Hop",94],
    ["Cordae","Hip Hop",81],["Jack Harlow","Hip Hop",88],["Lil Nas X","Hip Hop",87],["Polo G","Hip Hop",84],
    ["Roddy Ricch","Hip Hop",85],["Lil Baby","Hip Hop",90],["DaBaby","Hip Hop",86],["Gunna","Hip Hop",88],
    ["Young Thug","Hip Hop",87],["Offset","Hip Hop",84],["Quavo","Hip Hop",85],["Takeoff","Hip Hop",83],
    ["Rick Ross","Hip Hop",85],["Meek Mill","Hip Hop",86],["Wale","Hip Hop",80],["Big Sean","Hip Hop",86],
    ["Chance the Rapper","Hip Hop",84],["Vince Staples","Hip Hop",82],["Earl Sweatshirt","Hip Hop",81],
    ["Tyler The Creator","Hip Hop",92],["Mac Miller","Hip Hop",87],["Childish Gambino","Hip Hop",89],
    ["Anderson .Paak","R&B",87],["Bruno Mars","R&B",91],["EarthGang","Hip Hop",80],["JID","Hip Hop",83],
    ["Saba","Hip Hop",78],["Smino","Hip Hop",79],["Bas","Hip Hop",77],["Denzel Curry","Hip Hop",85],
    ["Freddie Gibbs","Hip Hop",83],["Pusha T","Hip Hop",84],["Killer Mike","Hip Hop",81],["Run The Jewels","Hip Hop",82],
    ["Danny Brown","Hip Hop",80],["Aesop Rock","Hip Hop",77],["Atmosphere","Hip Hop",76],["MF DOOM","Hip Hop",82],
    ["Skepta","Grime",82],["Stormzy","Grime",86],["Dave","Hip Hop",87],["AJ Tracey","Grime",80],
    ["J Hus","Afroswing",82],["Headie One","Hip Hop",80],["Central Cee","Hip Hop",86],["ArrDee","Hip Hop",78],

    // R&B / Soul
    ["SZA","R&B",93],["Usher","R&B",87],["Chris Brown","R&B",91],["Brent Faiyaz","R&B",86],
    ["Giveon","R&B",84],["Daniel Caesar","R&B",86],["Steve Lacy","R&B",85],["PinkPantheress","Hyperpop",83],
    ["Solange","R&B",82],["Miguel","R&B",84],["The-Dream","R&B",80],["Jeremih","R&B",81],
    ["PARTYNEXTDOOR","R&B",83],["Bryson Tiller","R&B",85],["Lucky Daye","R&B",82],["VanJess","R&B",78],
    ["Cleo Sol","Soul",79],[“Michael Kiwanuka","Soul",82],["Leon Bridges","Soul",84],["Curtis Harding","Soul",77],
    ["Durand Jones","Soul",76],["Aaron Frazer","Soul",75],["Gabriel Roth","Soul",74],[“St. Paul & The Broken Bones","Soul",79],
    ["Nathaniel Rateliff","Soul",81],["Black Pumas","Soul",82],["Monophonics","Soul",76],["Khruangbin","Psychedelic",84],
    ["Tame Impala","Psychedelic",90],["Unknown Mortal Orchestra","Psychedelic",81],["HOMESHAKE","Psychedelic",78],

    // Indie / Alternative Rock
    ["Arctic Monkeys","Indie Rock",89],["The 1975","Indie Rock",88],["Glass Animals","Indie Pop",85],
    ["Tame Impala","Psychedelic",90],["Vampire Weekend","Indie Rock",85],["MGMT","Indie Pop",84],
    ["Foals","Indie Rock",83],["alt-J","Indie Rock",82],[“Bombay Bicycle Club","Indie Rock",79],["The Kooks","Indie Rock",80],
    ["Kasabian","Indie Rock",82],["Muse","Alternative",88],["The Killers","Alternative",87],["Kings of Leon","Alternative",85],
    ["Queens of the Stone Age","Alternative",84],[“Foo Fighters","Alternative",92],["Paramore","Pop Punk",89],
    ["My Chemical Romance","Alternative",88],["Twenty One Pilots","Alternative",90],["Bring Me The Horizon","Metalcore",87],
    ["Metallica","Metal",93],["Iron Maiden","Metal",87],["Tool","Metal",89],["Deftones","Metal",84],
    ["Radiohead","Alternative",90],["Gorillaz","Alternative",89],["Oasis","Alternative",87],["The Strokes","Indie Rock",87],
    ["Interpol","Indie Rock",80],["Yeah Yeah Yeahs","Indie Rock",78],["Two Door Cinema Club","Indie Pop",80],
    ["Wolf Alice","Indie Rock",81],[“Fontaines D.C.","Post-Punk",82],["IDLES","Post-Punk",83],["Shame","Post-Punk",78],
    ["The Murder Capital","Post-Punk",76],["Gilla Band","Post-Punk",75],["Squid","Post-Punk",77],
    ["Black Midi","Experimental",80],["Black Country, New Road","Experimental",82],["Dry Cleaning","Post-Punk",78],
    ["Yard Act","Post-Punk",77],["Been Stellar","Post-Punk",75],[“Geese","Post-Punk",74],["Parquet Courts","Indie Rock",81],
    ["Car Seat Headrest","Indie Rock",80],["Alex G","Indie Folk",83],["Big Thief","Indie Folk",84],
    ["Phoebe Bridgers","Indie Folk",87],[“Boygenius","Indie Folk",85],["Lucy Dacus","Indie Folk",84],
    ["Julien Baker","Indie Folk",82],["Mitski","Indie Rock",89],["Soccer Mommy","Indie Rock",81],
    ["Snail Mail","Indie Rock",80],["Japanese Breakfast","Indie Pop",83],["Weyes Blood","Indie Pop",82],
    ["Angel Olsen","Indie Folk",81],[“Father John Misty","Indie Folk",82],["Sufjan Stevens","Indie Folk",85],
    ["Fleet Foxes","Indie Folk",80],["Bon Iver","Indie Folk",84],["Iron & Wine","Indie Folk",76],
    ["Jose Gonzalez","Indie Folk",77],[“Sigur Ros","Post-Rock",81],["Explosions in the Sky","Post-Rock",78],
    ["Godspeed You! Black Emperor","Post-Rock",77],["Godspeed","Post-Rock",75],["Hozier","Indie Folk",88],
    ["Noah Kahan","Indie Folk",88],[“Zach Bryan","Country",90],[”Teddy Swims","Soul",84],["Raye","Pop",86],
    ["Gracie Abrams","Indie Pop",87],["Madison Beer","Pop",84],["Tate McRae","Pop",88],["Shaboozey","Country",83],
    ["Benson Boone","Pop",86],["Muni Long","R&B",83],["Victoria Monet","R&B",84],["Tyla","Afrobeats",86],

    // Country
    ["Morgan Wallen","Country",93],["Luke Combs","Country",90],["Kane Brown","Country",85],["Chris Stapleton","Country",88],
    ["Kacey Musgraves","Country",85],[“Tyler Childers","Country",84],["Sturgill Simpson","Country",82],["Cody Johnson","Country",85],
    ["Lainey Wilson","Country",87],["Jelly Roll","Country",88],["Parker McCollum","Country",83],["Koe Wetzel","Country",82],
    ["Cody Jinks","Country",78],["Ashley McBryde","Country",82],[”Midland","Country",79],["Old Dominion","Country",80],
    ["Dan + Shay","Country",82],[”Dustin Lynch","Country",79],["Luke Bryan","Country",87],["Jason Aldean","Country",86],
    ["Blake Shelton","Country",85],["Keith Urban","Country",84],["Brad Paisley","Country",82],["Carrie Underwood","Country",87],
    ["Miranda Lambert","Country",85],["Eric Church","Country",86],["Kenny Chesney","Country",84],["Tim McGraw","Country",85],
    ["Dierks Bentley","Country",82],["Thomas Rhett","Country",84],["Florida Georgia Line","Country",83],["Zac Brown Band","Country",83],
    ["Lady A","Country",81],["Little Big Town","Country",80],["The Chicks","Country",82],["Maren Morris","Country",84],
    ["Brothers Osborne","Country",79],["Chris Young","Country",81],["Brett Young","Country",80],["Jon Pardi","Country",82],
    ["Jordan Davis","Country",83],["Cole Swindell","Country",80],["Lee Brice","Country",81],["Randy Houser","Country",78],
    ["Justin Moore","Country",79],[“Easton Corbin","Country",76],["Billy Currington","Country",78],["Russell Dickerson","Country",77],
    ["Mitchell Tenpenny","Country",79],["HARDY","Country",83],["Bailey Zimmerman","Country",84],["Nate Smith","Country",82],
    ["Megan Moroney","Country",81],["Zach Top","Country",78],["Wyatt Flores","Country",76],["Kaleb Austin","Country",75],

    // Electronic / Dance
    ["Calvin Harris","Electronic",89],["David Guetta","Electronic",90],["Martin Garrix","Electronic",88],
    ["Tiësto","Electronic",89],["Swedish House Mafia","Electronic",86],["Deadmau5","Electronic",84],
    ["Skrillex","Electronic",87],["Diplo","Electronic",86],["Major Lazer","Electronic",85],["Disclosure","Electronic",84],
    ["Flume","Electronic",85],[“Odesza","Electronic",86],["Bonobo","Electronic",81],["Four Tet","Electronic",83],
    ["Jamie xx","Electronic",84],["Caribou","Electronic",82],["Floating Points","Electronic",80],["Bicep","Electronic",82],
    ["Fred again..","Electronic",89],["Overmono","Electronic",80],["Joy Orbison","Electronic",78],
    ["Pangaea","Electronic",76],["Ben UFO","Electronic",77],["Helena Hauff","Electronic",76],["The Blessed Madonna","Electronic",78],
    ["Dom Dolla","Electronic",82],[“John Summit","Electronic",85],["Peggy Gou","Electronic",84],["Fisher","Electronic",83],
    ["Acraze","Electronic",80],["James Hype","Electronic",82],["Vintage Culture","Electronic",81],["Meduza","Electronic",83],
    ["Topic","Electronic",80],["Ofenbach","Electronic",79],["Mau P","Electronic",78],["Anyma","Electronic",81],
    ["Tale Of Us","Electronic",83],[“Afterlife","Electronic",82],["Adam Beyer","Techno",80],["Charlotte de Witte","Techno",83],
    ["Amelie Lens","Techno",81],["Nina Kraviz","Techno",80],[“Paco Osuna","Techno",78],["Richie Hawtin","Techno",79],
    ["Carl Cox","Techno",82],["Sven Vath","Techno",78],["Marco Carola","Techno",79],["Solomun","Deep House",82],
    ["Maceo Plex","Deep House",80],["Black Coffee","Deep House",83],["Keinemusik","Deep House",81],

    // Rock / Metal / Punk
    ["Green Day","Punk Rock",89],[“Blink-182","Punk Rock",87],["The Offspring","Punk Rock",82],["Sum 41","Punk Rock",80],
    ["Fall Out Boy","Pop Punk",86],["Panic! At The Disco","Alternative",85],["Avenged Sevenfold","Metal",86],["Slipknot","Metal",87],
    ["System of a Down","Metal",87],["Nine Inch Nails","Industrial",83],["Linkin Park","Alternative",93],["Red Hot Chili Peppers","Alternative",92],
    ["Pearl Jam","Alternative",88],["Alice in Chains","Alternative",83],[“Weezer","Alternative",84],["The Cure","Alternative",87],
    ["New Order","Electronic",82],[“Joy Division","Alternative",80],["Depeche Mode","Electronic",87],["Pet Shop Boys","Electronic",78],
    ["Duran Duran","New Wave",80],["Tears for Fears","New Wave",82],["The Smiths","Indie Rock",85],["Pixies","Indie Rock",81],
    ["Sonic Youth","Indie Rock",78],[“Pavement","Indie Rock",76],[”Rage Against The Machine","Alternative",84],
    ["Aerosmith","Rock",88],["Guns N' Roses","Rock",90],["Metallica","Metal",93],["AC/DC","Rock",91],
    ["Black Sabbath","Metal",87],["Led Zeppelin","Rock",92],["Deep Purple","Rock",84],["Iron Maiden","Metal",87],
    ["Judas Priest","Metal",84],[“Motorhead","Metal",83],["Slayer","Metal",82],["Megadeth","Metal",84],
    ["Anthrax","Metal",80],["Pantera","Metal",83],["Lamb of God","Metal",81],["Korn","Metal",85],
    ["Disturbed","Metal",84],["Five Finger Death Punch","Metal",83],["Avenged Sevenfold","Metal",86],
    ["Breaking Benjamin","Alternative",82],["Three Days Grace","Alternative",81],["Seether","Alternative",79],
    ["Shinedown","Alternative",80],["Halestorm","Alternative",78],["Evanescence","Alternative",82],
    ["Within Temptation","Symphonic Metal",80],[“Nightwish","Symphonic Metal",81],["Epica","Symphonic Metal",78],
    ["Lacuna Coil","Gothic Metal",77],["Kamelot","Power Metal",76],["DragonForce","Power Metal",77],
    ["Sabaton","Power Metal",80],["Powerwolf","Power Metal",78],["Ghost","Metal",86],["Marilyn Manson","Industrial",82],
    ["Rob Zombie","Industrial",80],["Ministry","Industrial",76],["Front Line Assembly","Industrial",74],

    // Legends & Classic
    ["David Bowie","Rock",91],["Prince","Funk",89],["Michael Jackson","Pop",94],[“Madonna","Pop",90],
    ["Whitney Houston","R&B",88],[“Elton John","Pop",91],["Billy Joel","Pop",85],["Phil Collins","Pop",84],
    ["Paul McCartney","Rock",88],["Sting","Rock",83],["Eric Clapton","Blues",86],[“Mark Knopfler","Rock",80],
    ["Bob Dylan","Folk",89],["Neil Young","Folk",85],[“Bruce Springsteen","Rock",89],["Tom Petty","Rock",84],
    ["Johnny Cash","Country",86],[“Willie Nelson","Country",84],["Dolly Parton","Country",85],["Garth Brooks","Country",82],
    ["Shania Twain","Country",83],[“Eagles","Rock",87],["Fleetwood Mac","Rock",88],["The Beatles","Rock",95],
    ["The Rolling Stones","Rock",92],[“U2","Rock",89],["Pink Floyd","Rock",91],["Queen","Rock",92],
    ["Genesis","Rock",83],["Yes","Progressive",78],["King Crimson","Progressive",77],["Rush","Progressive",80],
    ["Jethro Tull","Progressive",75],[”Emerson Lake & Palmer","Progressive",74],["The Who","Rock",88],
    ["Cream","Rock",82],["The Doors","Rock",86],["Jimi Hendrix","Rock",89],["Janis Joplin","Rock",84],
    ["Creedence Clearwater Revival","Rock",85],[”Lynyrd Skynyrd","Rock",83],["ZZ Top","Rock",82],
    ["Boston","Rock",80],["Journey","Rock",84],["Foreigner","Rock",80],["REO Speedwagon","Rock",78],
    ["Styx","Rock",78],["Heart","Rock",81],["Pat Benatar","Rock",80],["Joan Jett","Rock",81],

    // Israeli Artists
    ["Noa Kirel","Pop",82],[“Omer Adam","Mizrahi",85],["Arik Einstein","Israeli",77],["Shlomo Artzi","Israeli Rock",83],
    ["Ravid Plotnik","Hip Hop",76],["Noga Erez","Electropop",75],["Lior Narkis","Mizrahi",72],["Ivri Lider","Pop Rock",80],
    ["Moshe Peretz","Mizrahi",78],["Omer Adam","Mizrahi",85],[“Eyal Golan","Mizrahi",84],["Sarit Hadad","Mizrahi",80],
    ["Static & Ben El","Pop",79],["Noa Kirel","Pop",82],["Eden Ben Zaken","Pop",81],["Ran Danker","Pop",76],
    ["Harel Skaat","Pop",77],["Shiri Maimon","R&B",76],["Dudu Aharon","Mizrahi",75],["Ofer Levi","Mizrahi",73],
    ["Peer Tasi","Mizrahi",78],["Hanin Zuabi","Pop",72],["Agam Buhbut","Pop",74],["Narkis","Pop",76],
    ["Mergui","Pop",75],["Jonathan Mergui","Pop",75],["Anna Zak","Pop",74],["Dennis Lloyd","Electropop",80],
    ["Asaf Avidan","Folk Rock",79],[“Ester Rada","Soul",76],["A-WA","World",75],["Lola Marsh","Indie Pop",77],
    ["Garden City Movement","Electronic",74],["Cafe Shahor Hazak","Hip Hop",76],["Tuna","Hip Hop",78],
    ["Subliminal","Hip Hop",80],["The Shadow","Hip Hop",77],["Hadag Nahash","Funk",79],["Balkan Beat Box","World",77],

    // World / Latin / Afrobeats
    ["Bad Bunny","Latin",97],["Karol G","Latin",92],[“Shakira","Latin",91],["J Balvin","Latin",90],
    ["Maluma","Latin",87],["Ozuna","Latin",88],["Anuel AA","Latin",86],["Daddy Yankee","Latin",89],
    ["Wisin & Yandel","Latin",84],[“Nicky Jam","Latin",85],["Becky G","Latin",86],["Natti Natasha","Latin",84],
    ["Farruko","Latin",83],["Sebastian Yatra","Latin",84],["Camilo","Latin",83],["Manuel Turizo","Latin",85],
    ["Myke Towers","Latin",84],["Rauw Alejandro","Latin",87],["Feid","Latin",89],["Ryan Castro","Latin",82],
    ["Peso Pluma","Regional Mexican",90],[“Junior H","Regional Mexican",86],["Natanael Cano","Regional Mexican",85],
    ["Eslabon Armado","Regional Mexican",84],["Fuerza Regida","Regional Mexican",87],["Grupo Frontera","Regional Mexican",86],
    ["Carin Leon","Regional Mexican",84],["El Fantasma","Regional Mexican",82],["Christian Nodal","Regional Mexican",85],
    ["Bizarrap","Electronic",87],[“Tiago PZK","Latin",84],["Duki","Latin",83],["Lit Killah","Latin",80],
    ["Nicki Nicole","Latin",84],["Maria Becerra","Latin",85],["TINI","Latin",86],["Lali","Latin",83],
    ["Emilia","Latin",84],[“Aitana","Latin",83],["Belen Aguilera","Latin",80],["Nathy Peluso","Latin",83],
    ["C. Tangana","Latin",84],["Rosalia","Latin",89],["Kase.O","Hip Hop",79],["SFDK","Hip Hop",77],
    ["Burna Boy","Afrobeats",92],[“Wizkid","Afrobeats",90],["Davido","Afrobeats",88],["Rema","Afrobeats",89],
    ["Tems","Afrobeats",87],["Ayra Starr","Afrobeats",86],["Fireboy DML","Afrobeats",85],["Omah Lay","Afrobeats",84],
    ["Joeboy","Afrobeats",83],["CKay","Afrobeats",84],["Tyla","Afrobeats",88],["Libianca","Afrobeats",82],
    ["King Promise","Afrobeats",81],["Stonebwoy","Afrobeats",80],["Shatta Wale","Afrobeats",79],["Sarkodie","Hip Hop",80],
    ["Black Sherif","Afrobeats",84],["Bnxn","Afrobeats",82],["Ruger","Afrobeats",83],["Asake","Afrobeats",87],
    ["MohBad","Afrobeats",80],["Zinoleesky","Afrobeats",81],["Naira Marley","Afrobeats",79],["Kizz Daniel","Afrobeats",84],
    ["Johnny Drille","Afrobeats",80],["Brymo","Afrobeats",78],["Patoranking","Afrobeats",80],["Diamond Platnumz","Bongo Flava",82],
    ["Ali Kiba","Bongo Flava",79],["Sauti Sol","Afropop",80],["Fally Ipupa","Rumba",81],["Koffi Olomide","Rumba",79],
    ["Werrason","Rumba",76],["Ferré Gola","Rumba",75],

    // K-Pop / J-Pop / Asian Pop
    ["BTS","K-Pop",98],["BLACKPINK","K-Pop",95],["TWICE","K-Pop",90],["Stray Kids","K-Pop",91],
    ["SEVENTEEN","K-Pop",90],["NewJeans","K-Pop",89],["IVE","K-Pop",88],["LE SSERAFIM","K-Pop",87],
    ["aespa","K-Pop",89],["ITZY","K-Pop",87],["NMIXX","K-Pop",85],["Kep1er","K-Pop",83],
    ["ENHYPEN","K-Pop",87],["TOMORROW X TOGETHER","K-Pop",89],["NCT 127","K-Pop",88],["NCT DREAM","K-Pop",87],
    ["WayV","K-Pop",84],["EXO","K-Pop",90],["Red Velvet","K-Pop",88],["Girls' Generation","K-Pop",87],
    ["2NE1","K-Pop",86],["BIGBANG","K-Pop",89],["PSY","K-Pop",84],["Jay Park","K-Pop",85],
    ["Joji","Alternative R&B",87],["Rich Brian","Hip Hop",83],["NIKI","R&B",84],["Warren Hue","Hip Hop",78],
    ["Atarashii Gakko!","J-Pop",81],["BABYMETAL","Kawaii Metal",82],["ONE OK ROCK","J-Rock",85],
    ["Radwimps","J-Rock",84],["Official HIGE DANdism","J-Pop",85],["Yoasobi","J-Pop",88],["Ado","J-Pop",87],
    ["Fujii Kaze","J-Pop",86],["King Gnu","J-Rock",84],["Mrs. GREEN APPLE","J-Rock",83],["Spitz","J-Pop",82],
    ["B'z","J-Rock",83],["Back Number","J-Pop",84],["Kenshi Yonezu","J-Pop",89],["LiSA","J-Pop",86],
    ["Aimer","J-Pop",85],["Milet","J-Pop",83],["Sakanaction","Electronic Rock",82],["Perfume","Electropop",82],
    ["Kyary Pamyu Pamyu","Electropop",80],["Wednesday Campanella","Electropop",78],["BAND-MAID","Rock",80],
    ["Lovebites","Power Metal",77],["Miyavi","Rock",78],["Hyde","Rock",79],["X Japan","Metal",82],
    ["L'Arc-en-Ciel","Rock",83],["Glay","Rock",78],["Luna Sea","Rock",77],["Buck-Tick","Rock",76],
    ["The Gazette","Metal",76],["Dir En Grey","Metal",78],["Maximum The Hormone","Metal",76],
    ["LiSa","J-Pop",86],["ReoNa","J-Pop",80],["Mafumafu","Vocaloid",78],["Ado","J-Pop",87],
    ["YOASOBI","J-Pop",89],["Ayase","Vocaloid",80],["Ikuta Lilas","J-Pop",81],[“Vaundy","J-Pop",84],
    ["Tatsuro Yamashita","City Pop",82],["Mariya Takeuchi","City Pop",81],["Anri","City Pop",78],
    ["Junko Yagami","City Pop",76],["Miki Matsubara","City Pop",79],["Taeko Onuki","City Pop",77],
  ];

  for (const [name, genre, pop] of artists) {
    await conn.execute("INSERT IGNORE INTO artists (name, spotifyId, genre, popularity) VALUES (?, ?, ?, ?)",
      [name, `spotify_${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, genre, pop]);
  }
  console.log(`Inserted ${artists.length} artists`);

  const [rows] = await conn.execute("SELECT id, name FROM artists");
  const artistMap = {};
  for (const r of rows) artistMap[r.name] = r.id;
  const allArtistNames = Object.keys(artistMap);
  console.log(`Total artists in DB: ${allArtistNames.length}`);

  // ================================================================
  // 80+ CITIES worldwide with real venues
  // ================================================================
  const venues = {
    // UK & Ireland
    "London": [{v:"The O2 Arena",lat:51.5074,lng:-0.0937},{v:"Wembley Stadium",lat:51.5560,lng:-0.2795},{v:"Tottenham Hotspur Stadium",lat:51.6043,lng:-0.0664},{v:"Hyde Park",lat:51.5080,lng:-0.1657},{v:"Royal Albert Hall",lat:51.5011,lng:-0.1774}],
    "Manchester": [{v:"Etihad Stadium",lat:53.4831,lng:-2.2004},{v:"AO Arena",lat:53.4881,lng:-2.2439},{v:"Castlefield Bowl",lat:53.4743,lng:-2.2548}],
    "Birmingham": [{v:"Villa Park",lat:52.5090,lng:-1.8848},{v:"Utilita Arena",lat:52.4798,lng:-1.9120}],
    "Glasgow": [{v:"Hampden Park",lat:55.8259,lng:-4.2520},{v:"OVO Hydro",lat:55.8603,lng:-4.2850}],
    "Liverpool": [{v:"Anfield Stadium",lat:53.4308,lng:-2.9608},{v:"M&S Bank Arena",lat:53.3975,lng:-2.9900}],
    "Dublin": [{v:"Aviva Stadium",lat:53.3352,lng:-6.2285},{v:"3Arena",lat:53.3475,lng:-6.2282},{v:"RDS Arena",lat:53.3264,lng:-6.2280}],
    "Edinburgh": [{v:"Murrayfield Stadium",lat:55.9422,lng:-3.2409},{v:"Usher Hall",lat:55.9472,lng:-3.2044}],
    "Leeds": [{v:"Elland Road",lat:53.7778,lng:-1.5722},{v:"First Direct Arena",lat:53.8034,lng:-1.5483}],
    "Bristol": [{v:"Ashton Gate",lat:51.4400,lng:-2.6200},{v:"Bristol Beacon",lat:51.4520,lng:-2.6030}],
    "Brighton": [{v:"Amex Stadium",lat:50.8608,lng:-0.0801},{v:"Brighton Centre",lat:50.8208,lng:-0.1371}],
    "Newcastle": [{v:"St James Park",lat:54.9756,lng:-1.6217},{v:"Utilita Arena",lat:54.9637,lng:-1.6233}],
    "Cardiff": [{v:"Principality Stadium",lat:51.4782,lng:-3.1826},{v:"Cardiff International Arena",lat:51.4814,lng:-3.1711}],
    "Belfast": [{v:"SSE Arena",lat:54.6043,lng:-5.9150},{v:"Ormeau Park",lat:54.5780,lng:-5.9200}],

    // Germany
    "Berlin": [{v:"Mercedes-Benz Arena",lat:52.5075,lng:13.4434},{v:"Olympiastadion",lat:52.5147,lng:13.2395},{v:"Waldbuhne",lat:52.5163,lng:13.2186}],
    "Hamburg": [{v:"Volksparkstadion",lat:53.5872,lng:9.8986},{v:"Barclaycard Arena",lat:53.5631,lng:9.8997}],
    "Munich": [{v:"Olympiastadion",lat:48.1733,lng:11.5466},{v:"Olympiahalle",lat:48.1756,lng:11.5500}],
    "Cologne": [{v:"RheinEnergieStadion",lat:50.9336,lng:6.8751},{v:"Lanxess Arena",lat:50.9483,lng:6.9829}],
    "Frankfurt": [{v:"Deutsche Bank Park",lat:50.0686,lng:8.6454},{v:"Festhalle Frankfurt",lat:50.1077,lng:8.6528}],
    "Stuttgart": [{v:"MHPArena",lat:48.7923,lng:9.2320},{v:"Porsche-Arena",lat:48.6950,lng:9.1970}],
    "Dusseldorf": [{v:"Merkur Spiel-Arena",lat:51.2616,lng:6.7330},{v:"PSD Bank Dome",lat:51.2600,lng:6.8100}],
    "Hannover": [{v:"Heinz-von-Heiden-Arena",lat:52.3600,lng:9.7310},{v:"ZAG-Arena",lat:52.3250,lng:9.8080}],

    // France
    "Paris": [{v:"Accor Arena",lat:48.8386,lng:2.3786},{v:"La Defense Arena",lat:48.8954,lng:2.2290},{v:"Stade de France",lat:48.9245,lng:2.3602},{v:"Zenith Paris",lat:48.8938,lng:2.3930}],
    "Lyon": [{v:"Groupama Stadium",lat:45.7653,lng:4.9821},{v:"Halle Tony Garnier",lat:45.7433,lng:4.8242}],
    "Marseille": [{v:"Orange Velodrome",lat:43.2700,lng:5.3959},{v:"Le Dome",lat:43.2962,lng:5.3699}],
    "Lille": [{v:"Stade Pierre-Mauroy",lat:50.6119,lng:3.1304},{v:"Zenith Arena",lat:50.6310,lng:3.0770}],
    "Bordeaux": [{v:"Matmut Atlantique",lat:44.8974,lng:-0.5616},{v:"Arkea Arena",lat:44.8820,lng:-0.5660}],
    "Toulouse": [{v:"Stadium de Toulouse",lat:43.5831,lng:1.4341},{v:"Zenith Toulouse",lat:43.6047,lng:1.4442}],
    "Nice": [{v:"Allianz Riviera",lat:43.7050,lng:7.1920},{v:"Nikaia",lat:43.6830,lng:7.2020}],
    "Strasbourg": [{v:"Stade de la Meinau",lat:48.5600,lng:7.7520},{v:"Zenith Strasbourg",lat:48.5260,lng:7.7370}],

    // Spain & Portugal
    "Barcelona": [{v:"Estadi Olimpic",lat:41.3648,lng:2.1557},{v:"Palau Sant Jordi",lat:41.3725,lng:2.1525},{v:"Razzmatazz",lat:41.3975,lng:2.1914}],
    "Madrid": [{v:"Wanda Metropolitano",lat:40.4362,lng:-3.5995},{v:"WiZink Center",lat:40.4239,lng:-3.6719}],
    "Seville": [{v:"Estadio La Cartuja",lat:37.4170,lng:-6.0046},{v:"Palacio Municipal",lat:37.3880,lng:-6.0020}],
    "Valencia": [{v:"Estadio Mestalla",lat:39.4747,lng:-0.3584},{v:"Arena Valencia",lat:39.4600,lng:-0.3500}],
    "Lisbon": [{v:"Estadio da Luz",lat:38.7526,lng:-9.1846},{v:"Altice Arena",lat:38.7688,lng:-9.0943},{v:"Coliseu dos Recreios",lat:38.7100,lng:-9.1400}],
    "Porto": [{v:"Estadio do Dragao",lat:41.1618,lng:-8.5835},{v:"Super Bock Arena",lat:41.1460,lng:-8.6060}],

    // Italy
    "Rome": [{v:"Circo Massimo",lat:41.8861,lng:12.4853},{v:"Stadio Olimpico",lat:41.9341,lng:12.4547}],
    "Milan": [{v:"San Siro",lat:45.4781,lng:9.1239},{v:"Mediolanum Forum",lat:45.4013,lng:9.1457}],
    "Naples": [{v:"Stadio Diego Maradona",lat:40.8280,lng:14.1930},{v:"Palapartenope",lat:40.8250,lng:14.2150}],
    "Bologna": [{v:"Stadio Renato Dall'Ara",lat:44.4924,lng:11.3098},{v:"Unipol Arena",lat:44.5220,lng:11.2840}],
    "Turin": [{v:"Stadio Olimpico",lat:45.0418,lng:7.6500},{v:"Pala Alpitour",lat:45.0410,lng:7.6600}],

    // Netherlands, Belgium, Switzerland, Austria
    "Amsterdam": [{v:"Johan Cruijff Arena",lat:52.3144,lng:4.9419},{v:"Ziggo Dome",lat:52.3125,lng:4.9442}],
    "Rotterdam": [{v:"De Kuip",lat:51.8939,lng:4.5232},{v:"Ahoy Arena",lat:51.8818,lng:4.4883}],
    "Brussels": [{v:"King Baudouin Stadium",lat:50.8958,lng:4.3340},{v:"Palais 12",lat:50.9004,lng:4.3395}],
    "Antwerp": [{v:"Sportpaleis",lat:51.2303,lng:4.4405},{v:"Lotto Arena",lat:51.2150,lng:4.4230}],
    "Zurich": [{v:"Letzigrund",lat:47.3828,lng:8.5037},{v:"Hallenstadion",lat:47.4108,lng:8.5543}],
    "Vienna": [{v:"Ernst-Happel-Stadion",lat:48.2072,lng:16.4205},{v:"Stadthalle",lat:48.2025,lng:16.3352}],

    // Scandinavia
    "Copenhagen": [{v:"Parken Stadium",lat:55.7027,lng:12.5725},{v:"Royal Arena",lat:55.6249,lng:12.5546}],
    "Stockholm": [{v:"Friends Arena",lat:59.3725,lng:18.0000},{v:"Tele2 Arena",lat:59.2911,lng:18.0845},{v:"Avicii Arena",lat:59.2935,lng:18.0830}],
    "Oslo": [{v:"Ullevaal Stadion",lat:59.9493,lng:10.7348},{v:"Telenor Arena",lat:59.9038,lng:10.6235}],
    "Helsinki": [{v:"Olympic Stadium",lat:60.1870,lng:24.9260},{v:"Hartwall Arena",lat:60.2055,lng:24.9285}],
    "Gothenburg": [{v:"Ullevi",lat:57.7063,lng:11.9802},{v:"Scandinavium",lat:57.6990,lng:11.9880}],
    "Bergen": [{v:"Bergenhus Fortress",lat:60.4000,lng:5.3180},{v:"Grieghallen",lat:60.3890,lng:5.3250}],

    // Eastern Europe
    "Prague": [{v:"O2 Arena",lat:50.1047,lng:14.4935},{v:"Letnany Airport",lat:50.1283,lng:14.5214}],
    "Budapest": [{v:"Puskas Arena",lat:47.5032,lng:19.0980},{v:"MVM Dome",lat:47.4759,lng:19.0547}],
    "Warsaw": [{v:"PGE Narodowy",lat:52.2395,lng:21.0459},{v:"Arena COS Torwar",lat:52.2120,lng:21.0420}],
    "Krakow": [{v:"Tauron Arena",lat:50.0670,lng:19.9920},{v:"Stadion Miejski",lat:50.0580,lng:19.9240}],
    "Bucharest": [{v:"Arena Națională",lat:44.4371,lng:26.1523},{v:"Romexpo",lat:44.4760,lng:26.0670}],
    "Belgrade": [{v:"Rajko Mitic Stadium",lat:44.7887,lng:20.4596},{v:"Stark Arena",lat:44.8110,lng:20.4240}],
    "Zagreb": [{v:"Arena Zagreb",lat:45.7719,lng:15.9870},{v:"Stadion Maksimir",lat:45.8180,lng:16.0180}],
    "Sofia": [{v:"Vasil Levski Stadium",lat:42.6876,lng:23.3359},{v:"Arena Armeec",lat:42.6650,lng:23.3770}],
    "Riga": [{v:"Arena Riga",lat:56.9680,lng:24.1210},{v:"Lucavsala",lat:56.9300,lng:24.0950}],
    "Tallinn": [{v:"Unibet Arena",lat:59.4213,lng:24.7919},{v:"Telliskivi",lat:59.4380,lng:24.7370}],
    "Vilnius": [{v:"Zalgiris Arena",lat:54.8901,lng:23.9148},{v:"Vingis Park",lat:54.6830,lng:25.2160}],
    "Bratislava": [{v:"Tehelne Pole",lat:48.1623,lng:17.1367},{v:"Ondrej Nepela Arena",lat:48.1580,lng:17.1360}],
    "Ljubljana": [{v:"Stozice Stadium",lat:46.0815,lng:14.5242},{v:"Arena Stozice",lat:46.0820,lng:14.5230}],
    "Athens": [{v:"Olympic Stadium",lat:38.0368,lng:23.7876},{v:"OAKA Arena",lat:38.0372,lng:23.7835}],
    "Istanbul": [{v:"Ataturk Olympic Stadium",lat:41.0746,lng:28.7657},{v:"Besiktas Stadium",lat:41.0390,lng:28.9940}],

    // North America — USA
    "New York": [{v:"Madison Square Garden",lat:40.7505,lng:-73.9934},{v:"Barclays Center",lat:40.6826,lng:-73.9754},{v:"Radio City Music Hall",lat:40.7599,lng:-73.9798},{v:"MetLife Stadium",lat:40.8135,lng:-74.0745}],
    "Los Angeles": [{v:"SoFi Stadium",lat:33.9534,lng:-118.3390},{v:"Hollywood Bowl",lat:34.1122,lng:-118.3391},{v:"Crypto.com Arena",lat:34.0430,lng:-118.2672},{v:"The Forum",lat:33.9603,lng:-118.3419}],
    "Chicago": [{v:"Soldier Field",lat:41.8623,lng:-87.6167},{v:"United Center",lat:41.8807,lng:-87.6742},{v:"Wrigley Field",lat:41.9484,lng:-87.6553}],
    "San Francisco": [{v:"Oracle Park",lat:37.7786,lng:-122.3893},{v:"Chase Center",lat:37.7680,lng:-122.3879}],
    "Boston": [{v:"Fenway Park",lat:42.3467,lng:-71.0972},{v:"TD Garden",lat:42.3662,lng:-71.0621}],
    "Seattle": [{v:"Lumen Field",lat:47.5952,lng:-122.3316},{v:"Climate Pledge Arena",lat:47.6220,lng:-122.3541}],
    "Miami": [{v:"Hard Rock Stadium",lat:25.9580,lng:-80.2389},{v:"Kaseya Center",lat:25.7814,lng:-80.1870}],
    "Nashville": [{v:"Nissan Stadium",lat:36.1305,lng:-86.7716},{v:"Bridgestone Arena",lat:36.1592,lng:-86.7785},{v:"Ascend Amphitheater",lat:36.1600,lng:-86.7720}],
    "Denver": [{v:"Empower Field",lat:39.7439,lng:-105.0201},{v:"Ball Arena",lat:39.7487,lng:-105.0077},{v:"Red Rocks",lat:39.6655,lng:-105.2058}],
    "Philadelphia": [{v:"Lincoln Financial Field",lat:39.9008,lng:-75.1675},{v:"Wells Fargo Center",lat:39.9012,lng:-75.1719}],
    "Las Vegas": [{v:"Allegiant Stadium",lat:36.0909,lng:-115.1833},{v:"T-Mobile Arena",lat:36.1029,lng:-115.1783},{v:"Sphere",lat:36.1215,lng:-115.1611}],
    "Phoenix": [{v:"State Farm Stadium",lat:33.5276,lng:-112.2626},{v:"Footprint Center",lat:33.4458,lng:-112.0712}],
    "Houston": [{v:"NRG Stadium",lat:29.6847,lng:-95.4107},{v:"Toyota Center",lat:29.7572,lng:-95.3555}],
    "Dallas": [{v:"AT&T Stadium",lat:32.7473,lng:-97.0945},{v:"American Airlines Center",lat:32.7905,lng:-96.8103}],
    "Austin": [{v:"Moody Center",lat:30.2841,lng:-97.7327},{v:"Circuit of the Americas",lat:30.1348,lng:-97.6359}],
    "Atlanta": [{v:"Mercedes-Benz Stadium",lat:33.7555,lng:-84.4000},{v:"State Farm Arena",lat:33.7573,lng:-84.3963}],
    "New Orleans": [{v:"Caesars Superdome",lat:29.9511,lng:-90.0812},{v:"Smoothie King Center",lat:29.9490,lng:-90.0820}],
    "San Diego": [{v:"Snapdragon Stadium",lat:32.7858,lng:-117.1225},{v:"Pechanga Arena",lat:32.7550,lng:-117.2120}],
    "Portland": [{v:"Providence Park",lat:45.5216,lng:-122.6927},{v:"Moda Center",lat:45.5315,lng:-122.6665}],
    "Washington DC": [{v:"FedExField",lat:38.9077,lng:-76.8645},{v:"Capital One Arena",lat:38.8982,lng:-77.0208}],
    "Detroit": [{v:"Ford Field",lat:42.3400,lng:-83.0456},{v:"Little Caesars Arena",lat:42.3410,lng:-83.0550}],
    "Minneapolis": [{v:"U.S. Bank Stadium",lat:44.9737,lng:-93.2575},{v:"Target Center",lat:44.9795,lng:-93.2760}],
    "Toronto": [{v:"Scotiabank Arena",lat:43.6435,lng:-79.3791},{v:"Budweiser Stage",lat:43.6371,lng:-79.4188}],
    "Vancouver": [{v:"BC Place",lat:49.2768,lng:-123.1120},{v:"Rogers Arena",lat:49.2778,lng:-123.1088}],
    "Montreal": [{v:"Olympic Stadium",lat:45.5123,lng:-73.5544},{v:"Bell Centre",lat:45.4961,lng:-73.5693}],

    // Asia
    "Tokyo": [{v:"Tokyo Dome",lat:35.7056,lng:139.7519},{v:"Zepp DiverCity",lat:35.6250,lng:139.7754},{v:"Yokohama Arena",lat:35.5195,lng:139.6219}],
    "Osaka": [{v:"Kyocera Dome",lat:34.6692,lng:135.4760},{v:"Osaka-Jo Hall",lat:34.6860,lng:135.5280}],
    "Seoul": [{v:"Olympic Stadium",lat:37.5665,lng:126.9780},{v:"KSPO Dome",lat:37.5663,lng:127.1294},{v:"Gocheok Sky Dome",lat:37.4980,lng:126.8670}],
    "Bangkok": [{v:"Rajamangala Stadium",lat:13.7557,lng:100.6222},{v:"Impact Arena",lat:13.9123,lng:100.5489}],
    "Singapore": [{v:"National Stadium",lat:1.3048,lng:103.8748},{v:"Indoor Stadium",lat:1.3019,lng:103.8757}],
    "Jakarta": [{v:"Gelora Bung Karno",lat:-6.2186,lng:106.8026},{v:"ICE BSD",lat:-6.3000,lng:106.6360}],
    "Manila": [{v:"SM Mall of Asia Arena",lat:14.5353,lng:120.9820},{v:"Philippine Arena",lat:14.7995,lng:121.0700}],
    "Kuala Lumpur": [{v:"Bukit Jalil Stadium",lat:3.0547,lng:101.6914},{v:"Axiata Arena",lat:3.0520,lng:101.6920}],
    "Hong Kong": [{v:"AsiaWorld-Expo",lat:22.3210,lng:113.9430},{v:"Kai Tak Stadium",lat:22.3230,lng:114.1980}],
    "Taipei": [{v:"Taipei Arena",lat:25.0518,lng:121.5500},{v:"National Stadium",lat:25.0330,lng:121.5360}],
    "Shanghai": [{v:"Mercedes-Benz Arena",lat:31.1980,lng:121.4880},{v:"Shanghai Stadium",lat:31.1830,lng:121.4370}],
    "Beijing": [{v:"Bird's Nest",lat:39.9929,lng:116.3966},{v:"Wukesong Arena",lat:39.9070,lng:116.2780}],
    "Mumbai": [{v:"D.Y. Patil Stadium",lat:19.0330,lng:73.0290},{v:"Jio World Garden",lat:19.0620,lng:72.8680}],
    "Delhi": [{v:"Jawaharlal Nehru Stadium",lat:28.5830,lng:77.2330},{v:"Indira Gandhi Arena",lat:28.5880,lng:77.2340}],
    "Dubai": [{v:"Coca-Cola Arena",lat:25.1980,lng:55.2791},{v:"Dubai Media City Amphitheatre",lat:25.0958,lng:55.1554}],
    "Abu Dhabi": [{v:"Etihad Arena",lat:24.4970,lng:54.3850},{v:"Yas Island",lat:24.4920,lng:54.6030}],
    "Riyadh": [{v:"Boulevard City",lat:24.7740,lng:46.7380},{v:"King Fahd Stadium",lat:24.7880,lng:46.8360}],
    "Doha": [{v:"Lusail Stadium",lat:25.4190,lng:51.4870},{v:"Qatar National Convention Centre",lat:25.3140,lng:51.4350}],
    "Tel Aviv": [{v:"Menora Mivtachim Arena",lat:32.0588,lng:34.7805},{v:"Park Hayarkon",lat:32.1007,lng:34.8040},{v:"Teddy Stadium",lat:31.7512,lng:35.1906}],
    "Jerusalem": [{v:"Teddy Stadium",lat:31.7512,lng:35.1906},{v:"Pais Arena",lat:31.7512,lng:35.1906}],
    "Haifa": [{v:"Sammy Ofer Stadium",lat:32.7833,lng:34.9667},{v:"Haifa Convention Center",lat:32.7940,lng:34.9896}],

    // Oceania
    "Sydney": [{v:"Accor Stadium",lat:-33.8471,lng:151.0634},{v:"Qudos Bank Arena",lat:-33.8455,lng:151.0683},{v:"Sydney Cricket Ground",lat:-33.8910,lng:151.2250}],
    "Melbourne": [{v:"Marvel Stadium",lat:-37.8164,lng:144.9475},{v:"Rod Laver Arena",lat:-37.8211,lng:144.9781},{v:"MCG",lat:-37.8200,lng:144.9830}],
    "Brisbane": [{v:"Suncorp Stadium",lat:-27.4649,lng:153.0095},{v:"Brisbane Entertainment Centre",lat:-27.3420,lng:153.0690}],
    "Auckland": [{v:"Eden Park",lat:-36.8750,lng:174.7450},{v:"Spark Arena",lat:-36.8485,lng:174.7633}],
    "Perth": [{v:"Optus Stadium",lat:-31.9510,lng:115.8890},{v:"RAC Arena",lat:-31.9460,lng:115.8530}],

    // South America
    "Sao Paulo": [{v:"Allianz Parque",lat:-23.5275,lng:-46.6786},{v:"Morumbi Stadium",lat:-23.6001,lng:-46.7201}],
    "Rio de Janeiro": [{v:"Maracana",lat:-22.9120,lng:-43.2300},{v:"Jeunesse Arena",lat:-22.9780,lng:-43.3910}],
    "Buenos Aires": [{v:"Estadio Monumental",lat:-34.5452,lng:-58.4497},{v:"Movistar Arena",lat:-34.5465,lng:-58.4617}],
    "Santiago": [{v:"Estadio Nacional",lat:-33.4645,lng:-70.6106},{v:"Movistar Arena",lat:-33.4691,lng:-70.6424}],
    "Mexico City": [{v:"Foro Sol",lat:19.4043,lng:-99.0903},{v:"Arena Ciudad de Mexico",lat:19.4966,lng:-99.1115}],
    "Monterrey": [{v:"Estadio BBVA",lat:25.6690,lng:-100.2440},{v:"Arena Monterrey",lat:25.6800,lng:-100.2920}],
    "Guadalajara": [{v:"Estadio Akron",lat:20.6810,lng:-103.4630},{v:"Arena VFG",lat:20.5670,lng:-103.4420}],
    "Bogota": [{v:"Estadio El Campin",lat:4.6459,lng:-74.0775},{v:"Movistar Arena",lat:4.6180,lng:-74.0870}],
    "Lima": [{v:"Estadio Nacional",lat:-12.0670,lng:-77.0330},{v:"Arena Peru",lat:-12.0580,lng:-76.9700}],
    "Caracas": [{v:"Estadio Universitario",lat:10.4910,lng:-66.8840},{v:"Poliedro de Caracas",lat:10.4590,lng:-66.9350}],
    "Montevideo": [{v:"Estadio Centenario",lat:-34.8945,lng:-56.1529},{v:"Antel Arena",lat:-34.9190,lng:-56.1500}],

    // Africa
    "Cape Town": [{v:"Cape Town Stadium",lat:-33.9040,lng:18.4108},{v:"Kirstenbosch Gardens",lat:-33.9870,lng:18.4320}],
    "Johannesburg": [{v:"FNB Stadium",lat:-26.2347,lng:27.9823},{v:"Carnival City",lat:-26.2730,lng:28.1170}],
    "Cairo": [{v:"Cairo Stadium",lat:30.0690,lng:31.3120},{v:"Cairo Festival City",lat:30.0330,lng:31.4070}],
    "Lagos": [{v:"Tafawa Balewa Square",lat:6.4440,lng:3.3960},{v:"Eko Convention Centre",lat:6.4280,lng:3.4210}],
    "Nairobi": [{v:"Moi International Sports Centre",lat:-1.2330,lng:36.8960},{v:"Carnivore Grounds",lat:-1.3280,lng:36.7170}],
    "Casablanca": [{v:"Stade Mohammed V",lat:33.5820,lng:-7.6460},{v:"Salle Omnisport",lat:33.5730,lng:-7.6530}],
    "Accra": [{v:"Accra Sports Stadium",lat:5.5500,lng:-0.1920},{v:"Fantasy Dome",lat:5.6100,lng:-0.1780}],
    "Tunis": [{v:"Stade Olympique",lat:36.7480,lng:10.2720},{v:"Salle Couverte",lat:36.8400,lng:10.1830}],

    // Additional unique cities
    "Reykjavik": [{v:"Laugardalsvollur",lat:64.1466,lng:-21.9426},{v:"Harpa Concert Hall",lat:64.1502,lng:-21.9327}],
    "Prague": [{v:"O2 Arena",lat:50.1047,lng:14.4935},{v:"Letnany Airport",lat:50.1283,lng:14.5214}],
    "Gdansk": [{v:"Stadion Energa",lat:54.4140,lng:18.5970},{v:"Ergo Arena",lat:54.4250,lng:18.5780}],
    "Wroclaw": [{v:"Stadion Wroclaw",lat:51.1410,lng:16.9430},{v:"Hala Orbita",lat:51.1090,lng:17.0250}],
  };

  const cityNames = Object.keys(venues);
  const times = ["19:00","19:30","20:00","20:30","21:00","18:00","18:30","21:30"];
  let concertCount = 0;

  // ================================================================
  // Create STRONG concentrations: 10-30 artists per city within 14 days
  // ================================================================
  const concentrations = [
    // European summer festivals
    { city: "London", start: "2026-07-01", end: "2026-07-15", numArtists: 30 },
    { city: "London", start: "2026-07-16", end: "2026-07-30", numArtists: 28 },
    { city: "Berlin", start: "2026-06-15", end: "2026-06-29", numArtists: 24 },
    { city: "Berlin", start: "2026-08-01", end: "2026-08-15", numArtists: 22 },
    { city: "Paris", start: "2026-06-20", end: "2026-07-04", numArtists: 26 },
    { city: "Paris", start: "2026-09-01", end: "2026-09-15", numArtists: 24 },
    { city: "Barcelona", start: "2026-05-25", end: "2026-06-08", numArtists: 22 },
    { city: "Barcelona", start: "2026-07-10", end: "2026-07-24", numArtists: 20 },
    { city: "Amsterdam", start: "2026-06-01", end: "2026-06-15", numArtists: 20 },
    { city: "Rome", start: "2026-07-05", end: "2026-07-19", numArtists: 18 },
    { city: "Madrid", start: "2026-06-10", end: "2026-06-24", numArtists: 22 },
    { city: "Madrid", start: "2026-08-20", end: "2026-09-03", numArtists: 18 },
    { city: "Milan", start: "2026-07-01", end: "2026-07-15", numArtists: 20 },
    { city: "Munich", start: "2026-08-10", end: "2026-08-24", numArtists: 18 },
    { city: "Vienna", start: "2026-06-15", end: "2026-06-29", numArtists: 16 },
    { city: "Prague", start: "2026-08-05", end: "2026-08-19", numArtists: 16 },
    { city: "Dublin", start: "2026-06-20", end: "2026-07-04", numArtists: 18 },
    { city: "Glasgow", start: "2026-08-01", end: "2026-08-15", numArtists: 16 },
    { city: "Lisbon", start: "2026-07-15", end: "2026-07-29", numArtists: 18 },
    { city: "Copenhagen", start: "2026-08-15", end: "2026-08-29", numArtists: 16 },
    { city: "Stockholm", start: "2026-07-20", end: "2026-08-03", numArtists: 16 },
    { city: "Oslo", start: "2026-08-05", end: "2026-08-19", numArtists: 14 },
    { city: "Helsinki", start: "2026-07-25", end: "2026-08-08", numArtists: 14 },
    { city: "Warsaw", start: "2026-07-01", end: "2026-07-15", numArtists: 16 },
    { city: "Budapest", start: "2026-08-10", end: "2026-08-24", numArtists: 18 },
    { city: "Athens", start: "2026-07-20", end: "2026-08-03", numArtists: 14 },
    { city: "Istanbul", start: "2026-08-15", end: "2026-08-29", numArtists: 16 },
    { city: "Zurich", start: "2026-07-10", end: "2026-07-24", numArtists: 14 },
    { city: "Brussels", start: "2026-06-25", end: "2026-07-09", numArtists: 16 },
    { city: "Cologne", start: "2026-08-01", end: "2026-08-15", numArtists: 14 },
    { city: "Edinburgh", start: "2026-08-10", end: "2026-08-24", numArtists: 14 },
    { city: "Manchester", start: "2026-07-05", end: "2026-07-19", numArtists: 20 },
    { city: "Lyon", start: "2026-07-01", end: "2026-07-15", numArtists: 14 },
    { city: "Hamburg", start: "2026-08-20", end: "2026-09-03", numArtists: 14 },
    { city: "Rotterdam", start: "2026-07-15", end: "2026-07-29", numArtists: 14 },

    // USA / North America
    { city: "New York", start: "2026-09-01", end: "2026-09-15", numArtists: 28 },
    { city: "New York", start: "2026-10-01", end: "2026-10-15", numArtists: 26 },
    { city: "Los Angeles", start: "2026-08-15", end: "2026-08-29", numArtists: 24 },
    { city: "Los Angeles", start: "2026-10-10", end: "2026-10-24", numArtists: 22 },
    { city: "Chicago", start: "2026-07-15", end: "2026-07-29", numArtists: 20 },
    { city: "Chicago", start: "2026-09-20", end: "2026-10-04", numArtists: 18 },
    { city: "Nashville", start: "2026-06-01", end: "2026-06-15", numArtists: 20 },
    { city: "Nashville", start: "2026-09-01", end: "2026-09-15", numArtists: 18 },
    { city: "Miami", start: "2026-11-01", end: "2026-11-15", numArtists: 18 },
    { city: "Miami", start: "2026-12-01", end: "2026-12-15", numArtists: 16 },
    { city: "Las Vegas", start: "2026-09-15", end: "2026-09-29", numArtists: 22 },
    { city: "Las Vegas", start: "2026-11-15", end: "2026-11-29", numArtists: 20 },
    { city: "Seattle", start: "2026-08-20", end: "2026-09-03", numArtists: 16 },
    { city: "San Francisco", start: "2026-10-01", end: "2026-10-15", numArtists: 18 },
    { city: "Boston", start: "2026-09-10", end: "2026-09-24", numArtists: 18 },
    { city: "Austin", start: "2026-10-05", end: "2026-10-19", numArtists: 16 },
    { city: "Atlanta", start: "2026-08-01", end: "2026-08-15", numArtists: 16 },
    { city: "Denver", start: "2026-09-05", end: "2026-09-19", numArtists: 14 },
    { city: "Philadelphia", start: "2026-08-15", end: "2026-08-29", numArtists: 16 },
    { city: "Dallas", start: "2026-10-15", end: "2026-10-29", numArtists: 14 },
    { city: "Houston", start: "2026-09-20", end: "2026-10-04", numArtists: 14 },
    { city: "Phoenix", start: "2026-11-01", end: "2026-11-15", numArtists: 14 },
    { city: "Washington DC", start: "2026-09-01", end: "2026-09-15", numArtists: 16 },
    { city: "Toronto", start: "2026-08-01", end: "2026-08-15", numArtists: 18 },
    { city: "Toronto", start: "2026-10-05", end: "2026-10-19", numArtists: 16 },
    { city: "Vancouver", start: "2026-09-15", end: "2026-09-29", numArtists: 14 },
    { city: "Montreal", start: "2026-07-20", end: "2026-08-03", numArtists: 16 },

    // Asia
    { city: "Tokyo", start: "2027-03-15", end: "2027-03-29", numArtists: 22 },
    { city: "Tokyo", start: "2027-04-10", end: "2027-04-24", numArtists: 20 },
    { city: "Seoul", start: "2027-03-01", end: "2027-03-15", numArtists: 20 },
    { city: "Seoul", start: "2027-05-01", end: "2027-05-15", numArtists: 18 },
    { city: "Bangkok", start: "2027-02-15", end: "2027-03-01", numArtists: 16 },
    { city: "Singapore", start: "2027-02-01", end: "2027-02-15", numArtists: 18 },
    { city: "Singapore", start: "2027-04-15", end: "2027-04-29", numArtists: 16 },
    { city: "Hong Kong", start: "2027-03-20", end: "2027-04-03", numArtists: 16 },
    { city: "Shanghai", start: "2027-04-01", end: "2027-04-15", numArtists: 14 },
    { city: "Mumbai", start: "2027-01-15", end: "2027-01-29", numArtists: 14 },
    { city: "Jakarta", start: "2027-02-20", end: "2027-03-06", numArtists: 14 },
    { city: "Manila", start: "2027-03-05", end: "2027-03-19", numArtists: 14 },
    { city: "Osaka", start: "2027-04-25", end: "2027-05-09", numArtists: 16 },
    { city: "Taipei", start: "2027-03-10", end: "2027-03-24", numArtists: 14 },
    { city: "Kuala Lumpur", start: "2027-02-25", end: "2027-03-11", numArtists: 14 },
    { city: "Delhi", start: "2027-01-25", end: "2027-02-08", numArtists: 12 },
    { city: "Dubai", start: "2026-11-10", end: "2026-11-24", numArtists: 18 },
    { city: "Dubai", start: "2027-01-15", end: "2027-01-29", numArtists: 16 },
    { city: "Tel Aviv", start: "2026-10-15", end: "2026-10-29", numArtists: 16 },
    { city: "Tel Aviv", start: "2026-11-20", end: "2026-12-04", numArtists: 14 },

    // Latin America
    { city: "Mexico City", start: "2026-10-20", end: "2026-11-03", numArtists: 20 },
    { city: "Sao Paulo", start: "2026-11-15", end: "2026-11-29", numArtists: 18 },
    { city: "Sao Paulo", start: "2027-01-10", end: "2027-01-24", numArtists: 16 },
    { city: "Buenos Aires", start: "2026-12-01", end: "2026-12-15", numArtists: 16 },
    { city: "Buenos Aires", start: "2027-01-20", end: "2027-02-03", numArtists: 14 },
    { city: "Rio de Janeiro", start: "2026-12-10", end: "2026-12-24", numArtists: 16 },
    { city: "Santiago", start: "2026-11-20", end: "2026-12-04", numArtists: 14 },
    { city: "Bogota", start: "2026-12-15", end: "2026-12-29", numArtists: 14 },
    { city: "Lima", start: "2026-12-01", end: "2026-12-15", numArtists: 12 },
    { city: "Monterrey", start: "2026-11-01", end: "2026-11-15", numArtists: 12 },
    { city: "Guadalajara", start: "2026-10-25", end: "2026-11-08", numArtists: 12 },
    { city: "Caracas", start: "2026-12-20", end: "2027-01-03", numArtists: 10 },

    // Australia & Oceania
    { city: "Sydney", start: "2027-02-15", end: "2027-03-01", numArtists: 20 },
    { city: "Sydney", start: "2027-03-15", end: "2027-03-29", numArtists: 18 },
    { city: "Melbourne", start: "2027-02-25", end: "2027-03-11", numArtists: 20 },
    { city: "Melbourne", start: "2027-04-01", end: "2027-04-15", numArtists: 16 },
    { city: "Brisbane", start: "2027-03-01", end: "2027-03-15", numArtists: 14 },
    { city: "Auckland", start: "2027-03-10", end: "2027-03-24", numArtists: 14 },
    { city: "Perth", start: "2027-02-20", end: "2027-03-06", numArtists: 14 },

    // Africa
    { city: "Cape Town", start: "2027-01-15", end: "2027-01-29", numArtists: 14 },
    { city: "Johannesburg", start: "2027-01-25", end: "2027-02-08", numArtists: 14 },
    { city: "Lagos", start: "2026-12-10", end: "2026-12-24", numArtists: 14 },
    { city: "Lagos", start: "2027-02-01", end: "2027-02-15", numArtists: 12 },
    { city: "Cairo", start: "2027-02-15", end: "2027-03-01", numArtists: 14 },
    { city: "Accra", start: "2026-12-20", end: "2027-01-03", numArtists: 12 },
    { city: "Nairobi", start: "2027-01-05", end: "2027-01-19", numArtists: 12 },
    { city: "Casablanca", start: "2027-02-20", end: "2027-03-06", numArtists: 10 },

    // Additional European
    { city: "Reykjavik", start: "2026-07-15", end: "2026-07-29", numArtists: 12 },
    { city: "Gdansk", start: "2026-07-20", end: "2026-08-03", numArtists: 12 },
    { city: "Bucharest", start: "2026-08-15", end: "2026-08-29", numArtists: 12 },
    { city: "Belgrade", start: "2026-08-20", end: "2026-09-03", numArtists: 12 },
    { city: "Lille", start: "2026-07-05", end: "2026-07-19", numArtists: 12 },
    { city: "Nice", start: "2026-07-25", end: "2026-08-08", numArtists: 12 },
    { city: "Bordeaux", start: "2026-08-05", end: "2026-08-19", numArtists: 12 },
    { city: "Hannover", start: "2026-08-25", end: "2026-09-08", numArtists: 10 },
    { city: "Stuttgart", start: "2026-09-01", end: "2026-09-15", numArtists: 12 },
    { city: "Bergen", start: "2026-08-10", end: "2026-08-24", numArtists: 10 },
    { city: "Gothenburg", start: "2026-08-15", end: "2026-08-29", numArtists: 12 },
    { city: "Porto", start: "2026-07-20", end: "2026-08-03", numArtists: 12 },
    { city: "Seville", start: "2026-08-01", end: "2026-08-15", numArtists: 12 },
    { city: "Valencia", start: "2026-08-10", end: "2026-08-24", numArtists: 10 },
    { city: "Naples", start: "2026-07-25", end: "2026-08-08", numArtists: 10 },
    { city: "Bologna", start: "2026-08-15", end: "2026-08-29", numArtists: 10 },
    { city: "Dusseldorf", start: "2026-09-10", end: "2026-09-24", numArtists: 10 },
    { city: "Antwerp", start: "2026-07-15", end: "2026-07-29", numArtists: 12 },
    { city: "Krakow", start: "2026-08-01", end: "2026-08-15", numArtists: 12 },
    { city: "Riyadh", start: "2027-01-20", end: "2027-02-03", numArtists: 14 },
    { city: "Abu Dhabi", start: "2027-01-25", end: "2027-02-08", numArtists: 12 },
    { city: "Doha", start: "2027-02-01", end: "2027-02-15", numArtists: 12 },
    { city: "Tunis", start: "2027-02-10", end: "2027-02-24", numArtists: 10 },
  ];

  let artistIdx = 0;
  for (const conc of concentrations) {
    const cityVenues = venues[conc.city];
    if (!cityVenues) continue;
    const startDate = new Date(conc.start);

    for (let i = 0; i < conc.numArtists; i++) {
      const artistName = allArtistNames[artistIdx % allArtistNames.length];
      artistIdx++;
      const artistId = artistMap[artistName];
      if (!artistId) continue;

      const dayOffset = i % 14;
      const venue = cityVenues[i % cityVenues.length];
      const concertDate = new Date(startDate);
      concertDate.setDate(concertDate.getDate() + dayOffset);
      const dateStr = concertDate.toISOString().split('T')[0];

      await conn.execute(
        "INSERT INTO concerts (artistId, venue, city, country, date, time, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [artistId, venue.v, conc.city, "", dateStr, times[i % times.length], venue.lat, venue.lng]
      );
      concertCount++;
    }
  }

  // Add 2-3 extra concerts per artist in other cities (scattered worldwide)
  for (let i = 0; i < allArtistNames.length; i++) {
    const artistName = allArtistNames[i];
    const artistId = artistMap[artistName];
    if (!artistId) continue;

    const numExtra = 2 + (i % 2);
    for (let j = 0; j < numExtra; j++) {
      const cityIdx = (i * 17 + j * 31 + j * j) % cityNames.length;
      const city = cityNames[cityIdx];
      const cityVenues = venues[city];
      if (!cityVenues) continue;
      const venue = cityVenues[j % cityVenues.length];

      const randomDate = new Date("2026-04-01");
      randomDate.setDate(randomDate.getDate() + (i * 7 + j * 13 + i * j) % 450);
      const dateStr = randomDate.toISOString().split('T')[0];

      await conn.execute(
        "INSERT INTO concerts (artistId, venue, city, country, date, time, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [artistId, venue.v, city, "", dateStr, times[j % times.length], venue.lat, venue.lng]
      );
      concertCount++;
    }
  }

  console.log(`Inserted ${concertCount} concerts across ${cityNames.length} cities`);
  console.log("Seed complete!");
  await conn.end();
}

seed().catch(e => { console.error(e); process.exit(1); });
