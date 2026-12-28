const CONTACT_EMAIL = 'executiveteam@tedxki.com';
const FORM_ENDPOINT = 'https://tedxki-forms.tedxki.workers.dev';
const TURNSTILE_SITE_KEY = '0x4AAAAAAGHwrxHGdDSL9ufn';
const UPLOAD_OPTIONS = {
  maxFiles: 3,
  maxSize: 5 * 1024 * 1024,
  types: ['application/pdf', 'image/jpeg', 'image/png'],
};

const EVENTS = [
  {
    year: 2027,
    theme: "Paradox: The Beauty of Contradiction",
    art: "paradox",
    date: "17 April 2027",
    venue: "Karolinska Institutet, Solna",
    summary: "Opposing truths coexist across science, AI, technology and society. By embracing complexity rather than avoiding it, we open the door to new ideas.",
    talks: [],
    hosts: [],
    performers: [],
  },
  {
    year: 2026,
    theme: "Momentum: Ideas in Motion",
    art: "momentum",
    date: "18 April 2026",
    venue: "Medicinska Föreningen Aula",
    summary: "The theme for this year “Momentum” describes the invisible force that turns sparks into revolutions, ideas into action, and individuals into movements. Momentum is more than just the physics phenomenon of force or speed of an object in motion. It is the direction, purpose, and persistence that drives our actions to achieve a result.",
    talks: [
      { speaker: "Moa Ilar", title: "From play to pressure: Preserving joy in sport", caption: "National Cross-Country Skier", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5vmhLgR9qwVfWNOMEjHDNe/361c28d17510619f0154bced32281d4b/1.jpg?fm=webp&q=80&w=600", video: "oE6FM6cOYP0", linkedin: "" },
      { speaker: "Sam Hultin", title: "Learning From a Trans Activist’s Archive", caption: "Artist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5jBSo7u40l8AA4aMejxICo/76d2c70374e4a6ed82a1700a452a27b8/2.jpg?fm=webp&q=80&w=600", video: "Zscw0LK5S_M", linkedin: "" },
      { speaker: "Johanna Nissén", title: "Bridging the Gap: Why Innovation Alone Isn't Enough", caption: "Co-Founder & CEO", photo: "https://images.ctfassets.net/4fo2kk5ozptr/67VrOXcWGziPwa1gumAHvM/5cc4f94e739e9d32cdb9aac6d5ed0426/3.jpg?fm=webp&q=80&w=600", video: "RurUy_mKuYw", linkedin: "" },
      { speaker: "Sebastian Blomé", title: "Mystery of the Flying Bumblebee: Journey as a Childhood Stroke Survivor", caption: "Researcher", photo: "https://images.ctfassets.net/4fo2kk5ozptr/18KclIn0maMMmY8etF5pk2/60ee40aabad7ac2a34513cbdbce37597/4.jpg?fm=webp&q=80&w=600", video: "hvcg5ntwriQ", linkedin: "" },
      { speaker: "Sara Hägg", title: "The Science of Being a Scientist: Finding Momentum in Uncertainty", caption: "Associate Professor", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6QEGy9TWW8WkceoyGY8OP5/f69517cb3020cc73c488841323b193c8/7.jpg?fm=webp&q=80&w=600", video: "JMmP9vqypxw", linkedin: "" },
      { speaker: "Christopher Sparshott", title: "The Velocity of Caring", caption: "Teaching & Learning Specialist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6th0Mx03HjMHzVhqXKSofV/cdee4d52e256eedfb53cacb28c8bd6c5/6.jpg?fm=webp&q=80&w=600", video: "V2Xl3o4JVMk", linkedin: "" },
    ],
    hosts: [
      { name: "Gabriela Kaźmierczak", caption: "Host", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2nwVoZEgBLkHfva950ZAYk/db39214645f6031442b0f5f566efc00e/6.jpg?fm=webp&q=80&w=600", linkedin: "" },
      { name: "Riti  Chatterjee", caption: "Host", photo: "https://images.ctfassets.net/4fo2kk5ozptr/eHLoy1arCQ05lrcJ3V517/a2c48c335ce8cee0bfc953fc3a421446/7.jpg?fm=webp&q=80&w=600", linkedin: "" },
      { name: "Robert “Bob” Harris", caption: "Host", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7B6UfwOrDwD4yZ0Lpy1jxl/61a8037decd7e8848a5b7df498885fe8/8.jpg?fm=webp&q=80&w=600", linkedin: "" },
    ],
    performers: [
      { name: "Johan Ståhl", caption: "Swedish Illusionist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7dNT2z7rx9QJAi2Ir4JC9i/00831394e87912ac3ace90f5037d01fc/2.jpg?fm=webp&q=80&w=600", video: "", linkedin: "" },
      { name: "Gravity Dance Studio", caption: "Dance Group", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5DMkixj3nm0EFrh3oravsB/1c31d39b3e8eadeede9d3faa684e9be7/4.jpg?fm=webp&q=80&w=600", video: "", linkedin: "" },
    ],
  },
  {
    year: 2025,
    theme: "Unwritten Letters: Voicing the Unspoken",
    art: "letters",
    date: "29 March 2025",
    venue: "Aula Medica",
    summary: "Our lives are filled with thoughts, emotions, and reflections that often remain unexpressed. TEDxKI’s theme, “Unwritten Letters: Voicing the Unspoken,” invites speakers to explore these hidden truths, like letters never sent or words left unsaid. From personal reflections to bold ideas, this theme delves into the stories and perspectives that challenge, inspire, and connect us.",
    talks: [
      { speaker: "Elin Bergman", title: "Enough! - The Economy That Benefits All", caption: "Circular Economy Queen of Sweden", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3QeLByM7APBa7616B5CsN1/b89cbeb5019443e7560500a9e2a1ebbe/Elin_Bergman_Headshot_0.JPG?fm=webp&q=80&w=600", video: "0yg1c9qNYkQ", linkedin: "https://www.linkedin.com/in/elinbergman/" },
      { speaker: "Valerie Porr", title: "Borderline Personality Disorder through the lens of Evolution & Neuroscience", caption: "Founder and president of TARA4BPD - Borderline Personality Disorder advocate", photo: "https://images.ctfassets.net/4fo2kk5ozptr/G1bzkomWubexU6JwQXfUk/2364db89af5190f68e1dcd3be9b8aa65/valerie_headshot.JPG?fm=webp&q=80&w=600", video: "iJ7kJmrz8To", linkedin: "https://www.linkedin.com/in/valerie-porr-89770625/ " },
      { speaker: "Hani Khalifa", title: "Redefining humanitarianism in medicine", caption: "Senior Consultant & Chief Medical Doctor | Family Medicine Specialist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4t0daO3vZpTqHN6e660pyF/7491db44f77e8fbf218b48ada82c0e6e/Hani_Khalifa_Headshot.jpeg?fm=webp&q=80&w=600", video: "k0hfCDK_aaE", linkedin: "" },
      { speaker: "Omar Alshogre", title: "The University of Whispers", caption: "Public speaker and a human rights activist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6wsCEzecJ01zBx9HuxJ1A1/cc83a61a1d4e9c83fe4dc6f853340baa/Omar_Alshogre_headshot.png?fm=webp&q=80&w=600", video: "dmA4gS4QdgM", linkedin: "https://www.linkedin.com/in/omaralshogre/?originalSubdomain=se " },
      { speaker: "Shahrzad Kiavash", title: "The Girl Who Didn’t Make It – And the One Who Did", caption: "Paralympian and keynote speaker", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2pihShP5T1fUSSfyzkPapF/0ecb45abb52b5f1fca23056b117fc0ce/Shahrzad_Kiavash_headshot.jpg?fm=webp&q=80&w=600", video: "s7KAjIoTZIM", linkedin: "https://www.linkedin.com/in/shahrzad-kiavash-9079a1115/?originalSubdomain=se" },
      { speaker: "Erik Angner", title: "Optimism: A Duty?", caption: "Professor of Practical Philosophy at Stockholm University and published author", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2YwvQIRSkWIz0CHn0Lu8u6/f48bd106fba3ab9fee4502f7f5625d11/Erik-Angner-59-KLAR_.jpg?fm=webp&q=80&w=600", video: "Rs_qMeqKc_I", linkedin: "https://www.linkedin.com/in/erikangner/?originalSubdomain=se" },
      { speaker: "Gabriel Oniscu", title: "The Power of Three: Death, Life and the Gift in Between", caption: "Professor and Transplant surgeon", photo: "https://images.ctfassets.net/4fo2kk5ozptr/bcT0z2v9NAbK71rriyBoM/374e35b712b3861fddde7c20608c030f/Gabriel_Oniscu.jpg?fm=webp&q=80&w=600", video: "VGo6Ag-jvX4", linkedin: "https://www.linkedin.com/in/gabriel-oniscu-59960115/?originalSubdomain=se" },
    ],
    hosts: [
      { name: "Robert “Bob” Harris", caption: "Host", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1V5cUe0ia8azWhioBHhx2s/db46e57bf5f2393bf2c9c8a3551ba294/Foto_Bob_Harris_2024.jpg?fm=webp&q=80&w=600", linkedin: "" },
      { name: "Rebekah Ding Jin", caption: "Host", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2Poyn1PJ2smj2RNS5NSbai/131e0d50745df369515e50fb3202950c/Rebekah_Ding_Jin.jpg?fm=webp&q=80&w=600", linkedin: "" },
      { name: "Joseba Gallastegui", caption: "Host", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2Un3n0esSzt887YHs3OwTc/06601cc20a2f46bae5176ca6f4019d43/JGG_Photo.jpeg?fm=webp&q=80&w=600", linkedin: "" },
    ],
    performers: [
      { name: "Stockholm Taiko", caption: "Japanese Drum for Vikings", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5oabmtx1n4ZUMl2VZQstQJ/8e92df186e26d987ca607feaf767d865/Copy_of_DSC02871_5.JPG?fm=webp&q=80&w=600", video: "iRUh7Iqg7LQ", linkedin: "" },
    ],
  },
  {
    year: 2024,
    theme: "Lights Out",
    art: "lights",
    date: "23 March 2024",
    venue: "Aula Medica",
    summary: "What Happens Now? From personal journeys to societal shifts, this theme delves into the profound question: what do we do when the familiar light dims, and we're faced with uncertainty? Join us on a journey through life's uncharted moments on March, 23rd 2024 - mark your calendars now! Get ready to explore how we #challenge adversity, #overcome obstacles, and #thrive in the path of uncertainty.",
    talks: [
      { speaker: "P.J. Wall", title: "Innovation Unleashed: Crafting a Brighter Future for the Global South", caption: "Adjunct Assistant Professor and Lecturer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7goQQJ99djqNduBevSoqrw/340dd4c0b4a106f02348b836bb86afb2/P.J._Wall_bio_picture.png?fm=webp&q=80&w=600", video: "jS9qOcImQFg", linkedin: "https://www.linkedin.com/in/dr-p-j-wall-86488478" },
      { speaker: "Paul Franks", title: "Precision Medicine: Challenging the One-Size-Fits-All Approach to Health", caption: "Director of the Department of Translational Medicine at the Novo Nordisk Foundation", photo: "https://images.ctfassets.net/4fo2kk5ozptr/pJzB0LPkgNo8rWkuTVOqO/79024d2a09302bd8acd03450556ef7fc/Franks-head-2.png?fm=webp&q=80&w=600", video: "PnUGL06pc7k", linkedin: "https://www.linkedin.com/in/paul-franks-phd-mphil-ms-ftos-582920149" },
      { speaker: "Ida Kjos", title: "Can \"Aliveness\" Thrive Alongside Death", caption: "Key-note, Podcaster, Board Professional, Lawyer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/e67zk78SJi8aYeRnd7PaL/725743455be6a4730da95ac3479150aa/Ida_Kjos.jpg?fm=webp&q=80&w=600", video: "USMkaEMGmYE", linkedin: "https://www.linkedin.com/in/ida-kjos-42840941" },
      { speaker: "Henrik Wahlström", title: "Ups & Downs: An Insider View on Bipolar Disorder", caption: "Author, director, lecturer, and popular influencer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1ga0NqDfKaoby6L0bB6mtl/b4c0e6a78c128097be51b22524c6aa70/Henrik_Wahlstr_m.jpg?fm=webp&q=80&w=600", video: "UgRVYjnO5TI", linkedin: "" },
      { speaker: "Li Åslund", title: "Innovating Sleep: Embracing Technology for a Better Night’s Rest", caption: "PhD in Psychology, Head of R&D at Mindler", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3jircZWzGvFcWkC9LVSa0e/55ac930c8c73048f546073200d0018c5/Li_Aslund.jpg?fm=webp&q=80&w=600", video: "8lGKqieGXM0", linkedin: "https://www.linkedin.com/in/li-aslund" },
      { speaker: "Binette Seck", title: "Democratizing Tech: The Power in Reversing Generational Limitations", caption: "Social entrepreneur dedicated to democratizing tech worldwide, Obama Leader 2023", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5vyyYWIxWa5h5WVkH2Knlk/39b94fcaedeef5f1fa3b60c7678f94f1/Binette_Seck.jpg?fm=webp&q=80&w=600", video: "9c1_mfWivfo", linkedin: "https://se.linkedin.com/in/binette-seck-2046939" },
      { speaker: "Aron Anderson", title: "Shifting Perspectives: The Gateway to Gratitude", caption: "Motivational Speaker, Adventurer & Ambassador for cancer at World Health Organization", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7igAD9NQKLA16fHGl5gL1e/091402d50c2536759ac6b3a700324cd7/Aron_headshot.jpeg?fm=webp&q=80&w=600", video: "kLnd1UGMLrw", linkedin: "https://www.linkedin.com/in/aron-anderson" },
    ],
    hosts: [
    ],
    performers: [
      { name: "Royal Swedish Ballet School", caption: "Ballet School", photo: "https://images.ctfassets.net/4fo2kk5ozptr/55F0IeaACDSlXWkDuwfxYE/f975d8803734c8c34a23cba6bd5cb3f4/Swedish_Royal_Ballet_School.jpg?fm=webp&q=80&w=600", video: "z2VHyfjm_fA", linkedin: "" },
      { name: "Yoonsuk Choe", caption: "Multi-instrumental musician", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2bRA43eejm3QkA5icYzoeI/bba8f38184f3008adfb6c273beacca8d/Yoonsuk_profile.jpeg?fm=webp&q=80&w=600", video: "nyREht15kmc", linkedin: "" },
    ],
  },
  {
    year: 2023,
    theme: "The Butterfly Effect",
    art: "butterfly",
    date: "17 March 2023",
    venue: "Aula Medica",
    summary: "How a small change can impact the whole world. Have you ever had one moment that you look back on now and think how big of an impact it had on your life? What if you dared to #believe in something impossible? Join us on a journey on how a small #act can #evolve into something incredible. We are living in an ever changing world that requires innovative ideas that can tackle global challenges.",
    talks: [
      { speaker: "Anna Duberg", title: "How We Can Dance Our Way to Better Mental Health", caption: "Physiotherapist and health sciences researcher", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5uim1GmAC9WR3k1KQBjH3P/e49f8a12beba275265d732427e07d5f5/01_dans_for_halsa_by_delafoi_LR_cropped.jpg?fm=webp&q=80&w=600", video: "_0R_0n41y90", linkedin: "https://www.linkedin.com/in/anna-duberg-91082191/" },
      { speaker: "Alex Budak", title: "You don't have to be a CEO to be a leader", caption: "Educator, author, and social entrepreneur", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5xeKv2QnKFHoLFUSwXMbqP/924ac42b18f15635f16d3964b30e3101/Alex.png?fm=webp&q=80&w=600", video: "CUcWEDxyZKA", linkedin: "https://www.linkedin.com/in/alexbudak/" },
      { speaker: "Doug Lansky", title: "4 things healthcare needs to learn from tourism", caption: "Tourism advisor, travel journalist, editor, and author", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4A6Wnf3PdRRDgOqemadQnd/082e7e00555f6fcc554d43911ecbc45a/IMG-6676_cropped.jpg?fm=webp&q=80&w=600", video: "-nQ1zspojRo", linkedin: "https://www.linkedin.com/in/doug-lansky-058234a/" },
      { speaker: "Wilma Emanuelsson", title: "From Hacking Systems to Hacking the World: How to Redefine Potential", caption: "Offensive cybersecurity specialist and entrepreneur", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1F1P71ShdtY8hGLr4CUhAR/568c81aaa226be3131788e906192ad96/Wilma_01_prefer_to_use_B_W_cropped.png?fm=webp&q=80&w=600", video: "ApYgfa17wUU", linkedin: "https://www.linkedin.com/in/wilmaemanuelsson/" },
      { speaker: "Åsa Sandberg", title: "Mind the gap - what can you do against food waste?", caption: "Waste warrior, impact agent, and food waste expert", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4Csr3GCuVieIEl3fZMg5ng/219fa67dc03c4bd53048314b51e533be/Asa2_cropped.jpg?fm=webp&q=80&w=600", video: "oThgvWDHUgg", linkedin: "https://www.linkedin.com/in/%C3%A5sa-sandberg-no-time-to-waste-82a8772/" },
      { speaker: "Oscar Sedholm", title: "It All Started with the Words \"Kiss My Ass\"", caption: "Behavioural scientist, writer, musician, and debater", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1d47DmhOop0u5677Yk9Udj/3c5f53e36025aec18ed518b2456d9466/OscarSedholm_cropped.JPG?fm=webp&q=80&w=600", video: "_d4KpLku3Nc", linkedin: "https://www.linkedin.com/in/oscar-sedholm-804969104/" },
      { speaker: "Camilla Hamid", title: "Throwing Away a Recipe for Life: Journey Towards Becoming My Own Role Model", caption: "Cookbook author, home economics teacher, and TV chef", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6Qg1UNAyXJwMJGvhzoC5QP/f691023848195dacef74456dd52c6a6b/Camilla_Hamid_cropped.jpeg?fm=webp&q=80&w=600", video: "QE8Xdv9hUVg", linkedin: "https://www.instagram.com/camillahamid/" },
    ],
    hosts: [
    ],
    performers: [
      { name: "William Paaso", caption: "Composer and musician", photo: "https://images.ctfassets.net/4fo2kk5ozptr/19TO72nJqL8tBRb2c39Jvs/58244e2fccaccb450f7642a45c71baf2/william-paaso_cropped.jpeg?fm=webp&q=80&w=600", video: "1B2202qxBf0", linkedin: "" },
      { name: "Cosmos & the Spacetime Experience", caption: "Three-person country band", photo: "https://images.ctfassets.net/4fo2kk5ozptr/peah77MkhD2QrtyelzDO4/5a5a71515ae1ded5bf36a94fe7e4a237/cosmo_cropped.JPEG?fm=webp&q=80&w=600", video: "IcwWtwJEoa8", linkedin: "" },
    ],
  },
  {
    year: 2022,
    theme: "CTRL+R",
    art: "ctrl",
    date: "18 March 2022",
    venue: "Aula Medica",
    summary: "CTRL+R, the symbol for refreshing. How often have you been stuck on a page and had to restart your browser? We've all been there. But what if we're stuck in reality? Today more than ever, we are aware that sometimes we need to #reload , #recharge or #refresh our lives, environment, and system. We are stuck between global crises like the pandemic, recession and climate change.",
    talks: [
      { speaker: "Helena Samsioe", title: "How crowd-droning is predicting the future", caption: "Founder & CEO at GLOBHE", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1fDHJOQrannoj7b3P7AaoQ/2d476ce52dad834f7ad4e90357636d67/Helena_Samsioe_-_Globhe-Drones-131805_cropped.jpg?fm=webp&q=80&w=600", video: "XYjJiT6gtxA", linkedin: "https://www.linkedin.com/in/helena-samsioe/" },
      { speaker: "Claudia Gård", title: "How a safe space online reveals the need for more women in tech", caption: "Co-founder & COO at GoFrendly", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3bog6fBRVqelujoarIHooP/6cc638be574057d8387c0465872c4329/GoFrendly_Claudia_-_H__guppl__st__liten_.jpg?fm=webp&q=80&w=600", video: "NjpTMCC7iw8", linkedin: "https://www.linkedin.com/in/claudia-g%C3%A5rd-9b808842/" },
      { speaker: "Oliver Fleetwood", title: "Using software as medicine", caption: "Co-founder & CTO at Alex Therapeutics", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3xLZpm6NwU02SPaKk1c5el/624eb90f938d5fa7658cb60107036b8a/pp_headshot_Oliver.JPG?fm=webp&q=80&w=600", video: "FMemZpdRH94", linkedin: "https://www.linkedin.com/in/oliverfleetwood/" },
      { speaker: "Elin Kjos", title: "My life started when they said it was over", caption: "Former Elite Swimmer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/33IubeFhwZuQCpTuBKsj2L/6f2007b9f5ee4d09e5b430d1502526b4/elin_kjos.png?fm=webp&q=80&w=600", video: "DClv5kj_TB8", linkedin: "https://www.instagram.com/elin.kjos/?hl=en" },
      { speaker: "Hannaneh Yazdi", title: "Taking a spiral journey to authentic diversity", caption: "Industrial PhD Candidate at Volvo Cars and Karolinska Institutet", photo: "https://images.ctfassets.net/4fo2kk5ozptr/016D02LlnBUh8pTmOlxMuQ/b0cac8d96b7165d37a9053bac2aaba2b/Hannaneh_Yazdi.jpg?fm=webp&q=80&w=600", video: "Vp5-6uaPHnk", linkedin: "https://www.linkedin.com/in/hannanehyazdi/" },
    ],
    hosts: [
    ],
    performers: [
      { name: "HATAMI", caption: "Musician", photo: "https://images.ctfassets.net/4fo2kk5ozptr/8PiJdFarlRb7wezUwSz4h/86b00687fc8e7dbf2d51f746ba722588/hatami2.jpg?fm=webp&q=80&w=600", video: "BgEB-OfZ0Uo", linkedin: "" },
    ],
  },
  {
    year: 2021,
    theme: "From Mirage To Oasis",
    art: "mirage",
    date: "17 March 2021",
    venue: "Aula Medica",
    summary: "TEDxKI’s From Mirage to Oasis was the first TEDx event to be held at Karolinska Institutet in a decade! Presented virtually during the pandemic, the event seeked to explore the process of pursuit, discovery, and transformation through short varied talks and many opportunities to mingle with fellow attendees.",
    talks: [
      { speaker: "Tobias Ström", title: "Rainbow Blood: The Need of an Evidence-Based Blood Donation Policy in Sweden", caption: "HLR-instruktör ∘ Anestesisjuksköterska ∘ Founder of #regnbågsblod", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6Q0MYj67YxtYhYW9HnqaGS/2d79396895463a518f3531cd30a3a6d0/Tobias_Str__m.jpeg?fm=webp&q=80&w=600", video: "APipne9SSkQ", linkedin: "https://www.linkedin.com/in/tobias-str%C3%B6m-1a286a80/" },
      { speaker: "Olle Bjerkås", title: "To Solve a Crisis, Just Look at What Is Around You", caption: "Artist ∘ Social Entrepreneur", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3r6gB6VEszFuBVN7ciDCAY/d4382c63191b6cb4a3aac67785217611/Olle_Bjerk__s.png?fm=webp&q=80&w=600", video: "fcB1zYp8fBg", linkedin: "" },
      { speaker: "Matilda", title: "The Art of Mental Health Advocacy", caption: "Visual Artist ∘ Mental Health Advocate", photo: "https://images.ctfassets.net/4fo2kk5ozptr/54db8WSknqV9OwkxfrujXS/acf9da91745bad07463b0810c45c3494/Matilda__crazyheadcomics_.jpg?fm=webp&q=80&w=600", video: "6dOgnrEB6Vs", linkedin: "" },
      { speaker: "Paula Urbano", title: "How Public Is Our Public Land?", caption: "Bildkonstnär", photo: "https://images.ctfassets.net/4fo2kk5ozptr/A3TQ8IEABISl0nXociIpD/d9860296f8e59b8cab9256b1e18341ac/Paula_Urbano.php.jpeg?fm=webp&q=80&w=600", video: "8n_UQkQMaqs", linkedin: "https://www.linkedin.com/in/paula-urbano-737a1378/" },
    ],
    hosts: [
    ],
    performers: [
      { name: "Elena Küssner", caption: "Elena is a first-year Biomedicine student and an avid climber.", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4vaZSevZW1YREp9d5iudS7/2003b58139f581c35092dbb072fc8788/Elena_K__ssner.png?fm=webp&q=80&w=600", video: "z68-CgehhnI", linkedin: "" },
      { name: "Paloma Araceli Ruiz", caption: "Paloma is a current Master’s student in Biomedicine at Karolinska Institutet.", photo: "https://images.ctfassets.net/4fo2kk5ozptr/K2qIN6VRdFkH7DireRTL4/279a99cb374394cf4ee43c3d1a8fb75f/Paloma_Ruiz_de_Castroviejo_Teba.JPG?fm=webp&q=80&w=600", video: "Cj2_sNGxSwE", linkedin: "" },
      { name: "Xinhe Xiang", caption: "Xinhe is a second-year Biomedicine student at KI, and if that doesn’t work out, she’ll become a streamer or something.", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5IkYtOLVWFPkQtdpQyvclj/d5ffc2327f84cd22759b9259f58d33a6/Xinhe_Xiang.png?fm=webp&q=80&w=600", video: "", linkedin: "" },
    ],
  },
];

const TEAM_GROUPS = [
  { name: 'Executive', intro: 'Leads the event, holds the TEDx license and keeps every group moving in the same direction.' },
  { name: 'Speaker', intro: 'Finds, selects and coaches the speakers and performers.' },
  { name: 'Marketing', intro: 'Tells the story of the event online, in print and on campus.' },
  { name: 'Finance', intro: 'Manages the budget and works with our sponsors and partners.' },
  { name: 'Logistics', intro: 'Runs the venue, the stage, filming and everything on the day.' },
];

const TEAMS = [
  {
    year: 2026,
    photo: 'images/team/team-2026.webp',
    members: {
      Executive: [
        { name: "Karolina Kublickiene", role: "License Holder", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1nhDZvwXL0DQ0nYeCGpcKC/16da8543d1c146113d9bda38d5ecc433/imageKK_-_Marius_Kublickas.png?fm=webp&q=80&w=600", linkedin: "https://ki.se/personer/karolina-kublickiene" },
        { name: "Lucia Adam", role: "Co-Lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/CwkxOB03nDMy29Z9J2QyV/9a622d56b3deab8c7835702283f5e683/image.png?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/lucia-adam/" },
        { name: "Diana Tikhomirova", role: "Co-Lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6nbimRB03Of9VpkJ2nQCKE/00684b818074b60a21667614097855f9/IMG_0187-2-2_-_Diana_T.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/diana-tikhomirova" },
      ],
      Speaker: [
        { name: "Marcus Beech", role: "Head of Speaker Team", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6PFeeZzYcXfUE1pJKuuc3L/9f32353b6ce6d318c2bcb108c0a2f787/IMG_0250-2_-_Marcus_Beech.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/marcus-beech/" },
        { name: "Sheena Jasley Samonte", role: "Performance Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/Z8vkZ35DYT1lsImD4TV7i/974456c168c15824df88170c0b4a602e/IMG_0287-2_-_Sheena_Samonte.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/sheenajasley/" },
        { name: "Shivani Devata", role: "Speaker Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7BaYQ9Ghsn5zZb1ugu08jZ/5f1aa6df9dea8e9323f284a3cb5b6608/IMG_0319-2_-_TEDxKI_Speaker_Team.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/s-shivani-devata-333134213/" },
        { name: "Vrinda Kohli", role: "Speaker Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/y5Hdqo0WkWVoXCnr4L86u/4ebd08d60efadc6a80c05b796b264ffa/C6ECD246-7B6A-4562-8A1B-B7AD6C59C18C_1_102_o_-_Vrinda_Kohli.jpeg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/vrindakohli3/" },
        { name: "Antigoni Papadhima", role: "Speaker Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/647zp5j9XeD6pO2jVQLed/556b3a2883245a593aa7ceed0f99148b/IMG_0280-2_-_Antigoni_Papadhima.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/antigoni-papadhima/" },
        { name: "Maja Piechocka", role: "Speaker Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/16JCFana4jHWNdqsDnemNu/72dbbd6c7a2ca587cd400ab22beeda3b/Maja_Piechocka_-_Maja_Piechocka.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/maja-piechocka/" },
        { name: "Shivaani Tishadas", role: "Speaker Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/0AuMuI1LUKUsh99s1Xeb2/3a73b5bc3348bd3d83b687573a469914/TEDxKI_Headshot_ShivaaniTishadas_-_Shivaani_Tishadas.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/shivaani-tishadas-914212267" },
        { name: "Julia West", role: "Speaker Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5aYKBEpQSvcBXCrweEainr/d679d9af168a9dac983a0f50fce4504c/IMG_5018_2_-_TEDxKI_Speaker_Team.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/julia-west-83b943201/" },
        { name: "Gaopan Xu", role: "Speaker Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/64lMbql2PWgw11cAgoKSn9/1a541c2ab612bebed695f6724a69cde2/IMG_0178-2_-_Gaopan_Xu.JPEG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Marketing: [
        { name: "Wendy Boakai", role: "Head of Marketing", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6V4wqm8YuX8FBRaoKx8DWN/1792fd3f3cbed5ea39d4ea22d13bdca4/IMG_0166-2_-_TEDxKI_Leads.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/wendy-boakai-2b967b226/" },
        { name: "Janani Arunkumar", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4LpjzgeVUWu1WuCaWSaZgy/809c6bfd4744beae2d13c8d3d43e52cb/IMG_3962_-_Janani_Arunkumar.jpeg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/janani-arunkumar-471bbb272/" },
        { name: "Christina Heinle", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6MsF4Bkt5n7m6aN6HKhlTL/131b32b5684872894bce323400480924/IMG_0257-2_-_Christina_Alisia.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/christina-heinle-5bbb99250" },
        { name: "Franziska Weinberger", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4wjBLOgz54elf91I23HOQ8/f560a4034e58bf28613202bb2573cc66/Fototedx_-_Franziska_Weinberger.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/franziska-weinberger-0454a4372" },
        { name: "Aslı Türker", role: "Content Creator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4ZoSlAVNLzqlsF5iNKD8OD/c9de61c37cf2bca1100600b82d7e4782/IMG_0308-2_-_Asl\u00c4__Tu\u00cc_rker.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/aslı-türker-95a00b235/" },
        { name: "Sara Fonseca", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4aJ5y91XCmNC5osTToHkLn/265d430bf474bf9a16df921c29a9ba63/IMG_0210-2_-_Sara_Fonseca.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/sara-garcia-da-fonseca" },
        { name: "Stephanie Pittara", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/69UQnf21sVlYr9eSZhlP1L/22ce989fb237aad52d29c9a4e8d9ae89/IMG_8138_-_Stephanie_Pittaras.jpeg?fm=webp&q=80&w=600", linkedin: "https://linkedin.com/in/stephanie-pittara-52066b275" },
        { name: "Sophia Zhou", role: "Graphic Designer ", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3PBhQPhmiKJAcJVA5jU2Lr/e99d54cacf682939b9da9f3ae96ac0cb/IMG_0200-2-2_-_Sophia_Z.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/sophia-z-a01559349" },
        { name: "Daniel Schulze", role: "Website Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6t9lhJtBXUc3Spg4mZJl7n/877c79aa70f4093e00db8d3bea1b1b5e/IMG_0237-2.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/daniel-a-schulze-550910205/" },
      ],
      Finance: [
        { name: "Dorothea Theurer", role: "Head of Finances", photo: "https://images.ctfassets.net/4fo2kk5ozptr/YSiEEm3lZMRgswHplKYZB/7a0fde9d32a9721b5e4d869e54cc3126/IMG_1748.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "David Frei", role: "Financial and Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7p0sCtsBQv30nDHXezO8Lo/07100f500fc32d0608cd3487699e1a4b/IMG_0192-2_-_TEDxKI_Finance_Team.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/david-frei-aaa418219/" },
        { name: "Adam Gaoui", role: "Financial and Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2Y85AdrwzZN1KRAqjBUPXU/fef1176c658aa4e4672ca97252ce869c/IMG_2748_-_Adam_Gaoui.png?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/adamgaoui" },
        { name: "Maria Mierzejewska", role: "Financial and Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5LxapGNrtTRNOy6zecBMd7/f7c96c5ac6be5a237be8085684b37894/IMG_0203-2_-_TEDxKI_Finance_Team.JPEG?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/maria-mierzejewska/" },
        { name: "Veronika Smolková", role: "Financial and Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1PrjEfJ6sCOziUiaMOWmfU/1e43cdbd33bf9cb6d5bfea34149992ca/IMG_0215-2_-_TEDxKI_Finance_Team.jpg?fm=webp&q=80&w=600", linkedin: "https://linkedin.com/in/veronika-smolkova" },
        { name: "Melanie Blix Grimaldi", role: "Financial Resource Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4nYXgYUe40ff2dy7r3jYvB/d2c02092267c51d8ebdbc3da554272ae/IMG_0173-2-3_-_TEDxKI_Finance_Team.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/melanie-blix-grimaldi-57328939a/" },
      ],
      Logistics: [
        { name: "Zsolt Fehér", role: "Head of Logistics ", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1bnBP7BRBE6hTqOq4kZXdH/e0b0ad11e1ae5b3d2be0d686ea1b219e/IMG_0233-2_2__-_Zsolt_Fehe\u00cc_r.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/zsolt-feh%C3%A9r-724226205/" },
        { name: "Milda Semaškaitė", role: "Event Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6ZoqQl2VA5KuM48SBKERrb/d3a5af318bee2174f3b4b727ed1d26d8/IMG_0222-2__1__-_Milda_Semaskaite.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/milda-sema%C5%A1kait%C4%97-364a20359/" },
        { name: "Arnau Vila Bertomeu", role: "Event Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6AAPb9ReU9d45ptjf6MvLw/7a91ad7de5ed3ffc93d689f14f5b3943/IMG_0190-2_-_Arnau_Vila_Bertomeu.jpeg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/arnau-vila-bertomeu?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" },
        { name: "Nguyen Nguyen", role: "Executive Producer & Photographer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/Io4DbBVO6WTBCbZTnZ7Vw/25d7826c8d1b4461ffff204baaa87ada/IMG_0304-2-Enhanced-NR_-_Nguyen_Nguyen.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/nguyen-nguyen-0923b9208/" },
        { name: "Jasmin Kleubler", role: "Operations Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/oYlHvJtkfC92Kra0MlSjc/389cf5a1d0fa5853bb63caf4f77191aa/IMG_0276-2_-_Jasmin_Kleubler.jpeg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/jasmin-kleubler-630bb4206" },
        { name: "Akzhan Zhundibayeva", role: "Operations Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3s0UgBdeYdVrCAAGiFdoeV/42787523de60c0fb87ac8eec1a1cbc0f/IMG_0252-2_-_Akzhan_Zhundibayeva.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/akzhan-zhundibayeva" },
        { name: "Kate Grossenbacher", role: "Team Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/vTc0gYUuIWpIZkisVTqvt/ea0ad0e81ee3a91778533f047e33b09d/IMG_0184-2_-_Kate_Grossenbacher.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/kate-grossenbacher-2a2433262/" },
        { name: "Cristina Siretanu", role: "Team Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2ALODgkV21E39Z7wrOnTZe/c2aecf05852ef101a410e3a6c395bd45/IMG_0267-2_-_Cristina_Siretanu.jpg?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/cristina-siretanu-575553307?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" },
      ],
    },
  },
  {
    year: 2025,
    members: {
      Executive: [
        { name: "Karolina Kublickiene", role: "Organiser - License Holder", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7jDZok5Cn5mOx2qOzmBAQC/e5ddb8b8c41fa1bd09a829dad1d64660/Karolina_Kublickiene.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Vedanti Meshram", role: "Co-Lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/438OP2wm8nOMovM4maJtL6/cf90dd289dbb52d094c5517b6e234b3d/Vedanti_Meshram.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Jeanne Hochart", role: "Co-Lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4JjRaW7nxQhZ1UkvZLg7ri/f01d8ad2e0a6fc956005c4973f2d095b/Jeanne_Hochart.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Ayodele Oluwatobi", role: "Vice Lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1PTIxdzN6AeRwyyN9eMFcb/c95ecd654a42b39117dbd148ca301392/Ayodele_Oluwatobi.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Kirke Viktoria Kley", role: "Vice Lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3Ki4fXipkzc6sf7P5y3O2B/a3be41572419519f1fa57f5a6bacb30a/Kirke_Viktoria_Kley.png?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Speaker: [
        { name: "Mirel Mesila", role: "Co-Head of Speaker", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7CGo2jVhjv14C8occjIxzT/01369894f7f6b7f109c8dbf7c403d8d9/Mirel_Mesila.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Daniela Montemayor Tamez", role: "Co-Head of Speaker", photo: "https://images.ctfassets.net/4fo2kk5ozptr/21GKg4AHo57qi1xL4gGnX8/bbd4927474f84f8c12b14ca93b8dd1bd/Daniela_Montemayor_Tamez.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Lou Langhammer", role: "Performance Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1jHOt6GeGpCi8lcz5i2W6S/a3a745e1bab840ace38da78cd91d6544/Lou_Langhammer.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Belinda Rönni", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1NGdUw4rKX9t74gA99U3uD/a94f0b628856234d52d5cd72015e63cd/Belinda_Ro_nni.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Maja Piechocka", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2qA8drss1avZJyEvvlkN09/374602c1a3a8d916e7b778affdedd967/Maja_Piechocka.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Lif Wilsby", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7wQnlf29vKOEJEn0sUepUm/0d5878929e9e5b6e87d7b8f47bfc15dd/Lif_Wilsby.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Layla Abu Al Hassan", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/Jn8ARH7QC00cRoTEJ8hEY/00eb90c2baa993004937bc142546ec36/Layla_Abu_Al_Hassan.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Maria Capertonová", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6maifMUeEwp58TCP3XV9Qt/56c32c54cfbdeae41442c5640fc785c7/Maria_Capertonova_.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Lucia Adam", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/15gd5gsFVNhKY6RBMCaFAa/f9548a4b11b469d1f12983a1a089e2b7/Lucia_Adam.png?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/lucia-adam/" },
        { name: "Sam Brouwers", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5MfG4tITQXwUVnsHd5qvcI/485ab0c6fd21299850241cb559d9120c/Sam_Brouwers.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Diana Tikhomirova", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/62DqpsFSRoQVH3SHo5nKhf/8087ad1bd0b0acb70a579ebebd419a0b/Diana_Tikhomirova.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Daniel Langdon", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1cLc3IhdyiiDYFtq7YxjOH/10b4084d1e82f29e8ee3f5aa8d0c1645/Daniel_Langdon.png?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Marketing: [
        { name: "Desar Dauti", role: "Head of Marketing", photo: "https://images.ctfassets.net/4fo2kk5ozptr/JueFVyQhKGsG8jUBpo84m/5bfbdcebb19cdae0ba0e322b12f04469/Desar_Dauti.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Theresa Roewer", role: "Design Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3fWBoU3dHsj7N8mTgg7KuU/19049ebcd9563fc502044b7bf6da9afc/Theresa_Roewer.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Melina Riepl", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1WfcytNJw9IMPtN8ED1p5F/3e03669daeb95fc19255d4b0feba6bf3/Melina_Riepl.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Muriel Klonk", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4m6Uh00C6V8KSepGB3tXh7/517a6c11d39e395e5d4a64c0cc7f6f86/Muriel_Klonk.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Zsolt Fehér", role: "Web Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3GmFUQXHP6aG9KUNxWSoZT/42c6f85661ea0af97dd6e4090a8ffd91/Zsolt_Fehe_r.png?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/zsolt-feh%C3%A9r-724226205/" },
        { name: "Anastasia Bonivento", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/34unXzCZCN8NKhCzaMWYfB/5ac0384c35a0fa9dcf122db3f5ba37e7/Anastasia_Bonivento.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Mansi Shekhawat", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/656Br0a8gMsuRO6KiTYtWJ/0f4a5b3a51dd604a234c1d993b4c93c7/Mansi_Shekhawat.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Jingxuan Huang", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3IQkHVqTI9yvl7vWIcyb6Z/2c5118687dd818dd26b1980e0af95c52/Jingxuan_Huang.png?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Finance: [
        { name: "Ingrid Hughes", role: "Head of Finance", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4f4ZYYW6NWx0bGNLOtyNhB/86af9c359360c85e4dd62b6f091c53f6/Ingrid_Hughes.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Yu Shi", role: "Financial and Product Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5uX8qO1q67PIBq9efFVmFC/1c9f24a1950bb9c337beb8c09e743f51/Yu_Shi.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Irem Koc", role: "Financial and Product Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1bYebDyiSWrHynjJ0iPe30/534a6e873596b2c20c9805dc1a7d6b88/Irem_Koc.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Wendy Boakai", role: "Financial and Product Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7c1rOLPpvvDh9CeovYG53a/0b868de59715af0f379a5ef9467ec374/Wendy_Boakai.png?fm=webp&q=80&w=600", linkedin: "https://www.linkedin.com/in/wendy-boakai-2b967b226/" },
        { name: "Rebeca Varela Lores", role: "Financial and Product Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5axJktpkAzY1U0yvcPqAs/30aa6e3974db992468d8febbc01dab76/Rebeca_Varela_Lores.png?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Logistics: [
        { name: "Ijan Joshua Tapican", role: "Head of Logistics", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4Ejmvl6k5UW0MuN6W5dL85/4f357b9149924f317e4a080e4691a824/Ijan_Joshua_Tapican.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Florian Tubes", role: "Executive Producer & Photographer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4pBfJu6vsSXtYQleEpiRVO/6b916448b224a285e90e07d6221e7996/Florian_Tubes.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Dorothea Theurer", role: "Team Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6ur8pQVaSuvIH56UtnxusW/f177ebca6a05242cc2903ddd90e87353/Dorothea_Theurer.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Kalliopi Giantsi", role: "Team Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/SDMMspmGBqSKN81ORSoBx/c5a19245e4b7b427fcb51566b149fd57/Kalliopi_Giantsi.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Anh Le", role: "Event Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2qCzsZycB36oMTNd8Qfyjr/9c96692fba91d23f40bdbd73a727eed2/Anh_Le.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Nour Hassaan", role: "Event Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5Zw5DoJ7SRdzdoP8h2gav5/b658a586e0ae374c1ebee8671b5a6219/Nour_Hassaan.png?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Indu Negi", role: "Operations Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/q6cmXBDNFGa5BR9MRBd2Y/4e363cf982eb0389ded51116b1cc153f/Indu_Negi.png?fm=webp&q=80&w=600", linkedin: "" },
      ],
    },
  },
  {
    year: 2024,
    members: {
      Executive: [
        { name: "Tina Hoecher", role: "Co-lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4XygUYQEgxC5gvxXOB5evr/bf4cec897d773d33304206e11d40f4de/Tina.PNG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Belén Custodio", role: "Co-lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/51UsYWwVmZjzv5afgTjR9j/d0151fb1229932f2fcf15014e50dd42c/Belen.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Karolina Kublickiene", role: "Organiser", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2ndMtjwvURtkZS0Gw8uqTr/e5f0131424e6b05a75f5e1ba73a655d8/Karolina.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Speaker: [
        { name: "Pinja Ojanen", role: "Head of Speaker", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3QDjXb8K0ShBRuZgxHkzbc/341dc0bdc31b285af3eaa4a3bf894675/Pinja.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Gina Rinaldo", role: "Speaker Team Advisor", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6QfdZrgGfgsUGl6Nx8lD9P/4abf05b5ec66a28ed0262bd1be6c170c/Gina.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Lamija Coric", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3hxdWDls93aj3F6bELOLA/406b9d6eda54e2bb484e112193d013f2/Lamija.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Silvia Bergt", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4GSwObZsGN5J7OTlnNa8PT/7ce99d329f7355980ddf9213469593b5/Silvia.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Eleni Chronopoulou", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2kzQO1RblT5H7WcEdI68lZ/dbee564b1532c546834d67016859f99e/IMG_4552.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Marta Dumanska", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4E8CG3TATsJdNb2WLqSVLG/88bbc6480251963472646ca9170fd03f/Marta.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Mirel Mesila", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6T73jph4irmoGJQSgMvjm8/1e7ce6b9fa7f2b714336387187db08e2/Mirel.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Desar Dauti", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5ViaDoz75lHJP9KDxGsRcX/e655afcb25087e8343b9c2bf1d082b51/Desar.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Kisakye Jackline Nsanze", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2HL66PQx6IarOIFnQBfZpM/aa627e0bbf29ad42f9caa77a91eca479/Jackie.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Sushmita Sruti Choudhury", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/25bagQa7mSGTTHYrblPj2G/28d9b52e5e8ef68141ba006cdb2489a5/Sushmita.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Ashwini Bidnurmath", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5M6cNtcTJhL5eS1vtCkQwY/ef0ea5cc4726640c6ad739a24b77e096/Ashwini.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Inés Talaya Vidal", role: "Performance Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/JgHxa29yMt9RJk2pY2cmg/1801ec54c803d23d2bfca96caae361cd/Ines.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Marketing: [
        { name: "Jeanne Hochart", role: "Head of Marketing", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1eTQ6DhBMRT7mcbLjDorBv/56470bbd7b59cbf377223bde5715e834/Jeanne.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Maria Querol Canut", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1MwR2lDnsygpzrVPzvId9x/5c74f8d1cf3caa50299dab9c57a134de/Maria.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Selina Noe", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2zotHUMDe1hc0pTWVFcU66/c2d2fc5ac81f77ea0e9b6b908336af4f/Selina.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Michael Cebral López", role: "Design Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7unWUIFR0CDnptM9Flzl8S/0bfe07267405a42a063cbb7ddd6b7bf9/Michael.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Antonia Knipper", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/sluWwdIVHcyBm2LlKKvZf/12b12d5db03cd20c28465cb2eb3f7dd3/Antonia.jpeg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Sophie Oppelt", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7h9M9EudgJfLIN3ROS8137/b1a3fa5b38a586435347fb4f0cf204f6/Sophie.PNG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Joy Zeng", role: "Photographer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1kEeNsZDzFEcxPrg0qK6Xq/e8eaaf96a82cfad4a304d96691c719b9/Joy_.PNG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Susana Barrambana", role: "Website Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/13IYRJE7NktFIMYTzRbJLn/98f1fb56ba2994f9df9e12b9a46a3ada/Susana.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Finance: [
        { name: "Federico Picciau", role: "Head of Finance", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2fPuuSzCh02YMuPqtunV8V/eccf80d0a64ba7642d8f3302d7da3274/Federico.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Sigrún Elfa Snæbjörnsdóttir", role: "Financial Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/42FgVOJtx78X9xhI4SjdLj/e61cfba3e7a14e368146136d83b24e92/Sigrun_.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Noah-Leon Rappl", role: "Financial Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2cevU5KnluztbGDEwaCRb3/f693f8fd2eb1f2645cd0a4107b1b705f/Noah.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Agnes Rehn", role: "Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5SNja1EL4OMMNsRK4hqdCd/6453c23877de12b4dd006803775c9fa9/Agnes.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Benjamin Hellsten", role: "Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6VhUHYWhl1KcP8rLFC4Wsb/b490f58c05626b9d98b6566178ce523c/benjamin.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Logistics: [
        { name: "Emmanouella Xanthopoulou", role: "Head of Logistics", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1DzIk7jJWOyqcUQSLTl0ZI/750503535aaaa52ba5a01f4235b45081/Emmanouella.PNG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Chiara Barizza", role: "Event Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/12WDIFHEq7qPNk0gmWJrit/ac47750170604da20e0b874872592623/Chiara.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Vedanti Meshram", role: "Event Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3rgyV4kzC5L8FVm1timknL/82b540b65653b0245f49c0af1fa4478f/Vedanti.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Parisa Nabili", role: "Team Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/XIZqnAuLs14mx87zWUHCa/8110fa645cbf51108c7bb14f0ebbafaf/Parisa.PNG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Tim Schäfer", role: "Executive Producer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3pdhsEeCiDnaLedB9dqAQG/60f86f0539cf20113eda5a41586e1a88/Tim.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Lea Vettermann", role: "Executive Producer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7eF5z3Rz4ivWkUFuGhdsYz/90cbf73ddc4773e8c733f771c9e440d4/Lea_.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Christina Samakovli", role: "Operations Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4hkUM1DPmwi2Riz005AF9D/8bfb37da8478e71d79cde5634ce7baa0/Christina.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
    },
  },
  {
    year: 2023,
    members: {
      Executive: [
        { name: "Elisa Gobbo", role: "Co-lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1EbqDJuew1X1Yj9snUgVCZ/644322f306d68fc3f40a6642ade5553d/elisa.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Helén Han", role: "Co-lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/49DfaXYfqbJZBzQ24dC2Ja/4b314162869c091912d6bcc275f7ba9e/helen.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Sofia Fredin", role: "Vice-lead", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1BSNkZwjklip35WyQgC5vw/da84a7bfdad53e1caf23a893173f45f6/sofia.png?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Speaker: [
        { name: "Arianna March", role: "Head of Speaker Team", photo: "https://images.ctfassets.net/4fo2kk5ozptr/4tSmH9Th0429cQVe1dZ5Oa/3f3aaf964c0543891f19d0b94a9ee4fa/ari.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Pinja Ojanen", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/38zVTMmFyWdBCF1tSEOEUZ/b35156f175e71a011f8c7d121985fe3d/pinja.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Gina Rinaldo", role: "Content Curator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1Bt38ojYNOeh0g9UiLZ5gv/aed7c7011c681cb8c92b729e18fb7d6e/gina.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Margaux Balduck", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/41PVgH2EpXwAWPurRG7Vf2/814355d9ce1b92bc0b7d9f88f31e6c3a/margaux.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Jaskaran Singh", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1ulFdIBG5A5VP0XxdCU8kf/ba82d3c67f73d90c930a051c9f953968/jaskaran.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Andrea Villanueva Raisman", role: "Speaking Coach", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3tr8nRGkpfAb4DLuqfNFsa/2d95cc38b57ddfa58e0853553dd699ac/andrea.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Zoja Savic", role: "Performance Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1S3v8fpDRVuoR4b3MygWyj/f5046346d9d6af4c9da9787b2e301e02/zoja.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Marketing: [
        { name: "Caroline Baltzer", role: "Head of Marketing Team", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2KPGLTtJhwEVvty51nIeCR/e920cb27750f0bec2fcde00c0a902cb5/caro.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Claudia Ferrer", role: "Communication Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3SiQXaYJjW8a7TQ1AzDSKA/83700970039143a53a8bd0afbc58adc0/claudia.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Laura Farias", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3pI1XQKPGWQWlaIfuZhvEm/1056f8b836cd2bcc531cde76de4bddc4/laura.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Jeanne Hochart", role: "Graphic Designer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/o7BnH2xh3n7JuFYnva473/34350c3b45a6c7aed94ec33575e2e04b/jeanne.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Olga Gkounti", role: "Photographer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2uGMMW3X08EaGCxtoGcW7Y/2c3f747871297e61a6ab63e93cc15bf0/olga.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Nils Berg", role: "Website Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6H388x7gIls8uk21lZFCgs/2986cf1f0db3568c8819a2c7fe687044/nils.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Finance: [
        { name: "Nikoletta Frost", role: "Financial Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2fs0ItuQ6cX919wQiV0OIh/7f0fbb33ddc869a91700324a00a49eb2/niko.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Cathy Sun", role: "Financial Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/6ilXB84h5MF1KIL63VUtzs/39918d67ab790084a58ddc546d24116c/cathy.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Cecilia Levin", role: "Financial & Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7j5Ebjrw8yaTsUOk4fguzM/4327a40bc8f3333d79695797d2eac638/cecilia.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Alicia Blåder", role: "Financial & Partnership Strategist", photo: "https://images.ctfassets.net/4fo2kk5ozptr/54tXuJZHYVD6DJEDiFEB4L/2b291a4a40be67df09e1e39870a8a414/alicia.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "David Fernandez", role: "Head of Finance Team", photo: "https://images.ctfassets.net/4fo2kk5ozptr/1HJ0jC8ao9hOpPI7qgyaXT/f1724b90ca1f553e6e7418961253e56c/david.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
      Logistics: [
        { name: "Georg Nilsson", role: "Event Manager", photo: "https://images.ctfassets.net/4fo2kk5ozptr/7LMF0QuceLh4kh5DCWqRpX/d20fc1d27b869002c0451bcde256935d/georg.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Christina Hoecher", role: "Head of Logistics Team", photo: "https://images.ctfassets.net/4fo2kk5ozptr/3DCGhlQAiye4AVripWtrtB/28cacd66f64b41629ef4f582e61b6e7a/tina.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Maria Nomikou", role: "Team Coordinator", photo: "https://images.ctfassets.net/4fo2kk5ozptr/5O3FeSy1kH5XFKLrtQUs9f/21f179adb40c39daa539040d6fca2f59/nomikou.JPG?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Juliana de Oliveria", role: "Executive Producer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/61avgCCZOfQqmJNA1zx4vz/afa54f2235dd01007d073f7eeefef102/juliana.jpg?fm=webp&q=80&w=600", linkedin: "" },
        { name: "Francisca Leonardo", role: "Assistant Executive Producer", photo: "https://images.ctfassets.net/4fo2kk5ozptr/2qfhbUfSKGtj4KBTlt9Brv/6e94acc3a51cc8619dc0fcc7682d0329/francisca.JPG?fm=webp&q=80&w=600", linkedin: "" },
      ],
    },
  },
];

const SPONSOR_TIERS = [
  {
    id: 'silver',
    name: 'Silver',
    price: 'SEK 6,000+',
    benefits: [
      'Company logo on the brochure and website',
      'Company mention on social media',
      '1 individual social media post',
      'Free tickets',
      '15% discounted tickets',
      'Refreshments and fika',
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 'SEK 15,000+',
    benefits: [
      'All Silver benefits',
      'Company mention by the host during the event',
      '2 individual social media posts',
      'Company logo on intermissions, videos and merch',
      'Merchandise and promotional flyers in the goodie bag',
      '15% discount on a seminar or workshop on event day',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    price: 'SEK 25,000+',
    benefits: [
      'All Gold benefits',
      '4 individual social media posts',
      'Booth at the event',
    ],
  },
];

const SPONSOR_YEARS = [
  {
    year: 2026,
    sponsors: [
      { name: 'Karolinska Institutet', logo: 'images/sponsors/karolinska-institutet.png', url: 'https://ki.se' },
      { name: 'Takeda', logo: 'images/sponsors/takeda.png', url: 'https://www.takeda.com' },
      { name: 'Pixelgen Technologies', logo: 'images/sponsors/pixelgen.png', url: 'https://www.pixelgen.com' },
      { name: 'Naprapathögskolan', logo: 'images/sponsors/naprapathogskolan.png', url: 'https://www.naprapathogskolan.se' },
      { name: 'Hemköp', logo: 'images/sponsors/hemkop.png', url: 'https://www.hemkop.se' },
      { name: 'Vitamin Well', logo: 'images/sponsors/vitamin-well.png', url: 'https://www.vitaminwell.com' },
      { name: "Nick's", logo: 'images/sponsors/nicks.png', url: 'https://nicks.com' },
      { name: 'Dig', logo: 'images/sponsors/dig.png', url: '' },
      { name: 'Pureness', logo: 'images/sponsors/pureness.png', url: '' },
      { name: 'The Humble Co.', logo: 'images/sponsors/the-humble-co.png', url: 'https://www.thehumble.co' },
    ],
  },
];

const SPONSORS = SPONSOR_YEARS[0].sponsors;

const PAGES = ['home', 'events', 'team', 'sponsors', 'contact'];
const PAGE_ALIASES = {
  'become-a-sponsor': { page: 'contact', tab: 'sponsor' },
  'apply-to-speak': { page: 'contact', tab: 'speaker' },
  'next-event': { page: 'home', section: 'next-event' },
  'sponsor-levels': { page: 'sponsors', section: 'sponsor-levels' },
};

const VOLUNTEERING = {
  formUrl: '',
  soonText: 'Applications for volunteers for the 2027 event will open soon. Follow us to hear the moment they do.',
};
const ART = {
  paradox: {
    box: '0 0 240 300',
    svg: '<path class="art-line" d="M26.7 247.0L64.0 182.3L101.3 117.7L138.7 182.3L176.0 182.3L101.3 53.0L82.7 85.3L26.7 182.3L8.0 214.7Z"/><path class="art-red" d="M213.3 182.3L138.7 53.0L101.3 53.0L176.0 182.3L64.0 182.3L82.7 214.7L232.0 214.7Z"/><path class="art-ink" d="M26.7 247.0L64.0 247.0L213.3 247.0L232.0 214.7L82.7 214.7L64.0 182.3ZM64.0 182.3L101.3 182.3L120.0 150.0L101.3 117.7Z"/>',
  },
  momentum: {
    box: '0 0 240 300',
    svg: '<circle class="art-dots art-dots--faint" cx="120" cy="176" r="36"/><path class="art-dots" d="M120 140A36 36 0 0 1 120 212"/><circle class="art-dots art-dots--faint" cx="120" cy="176" r="47"/><path class="art-dots" d="M120 129A47 47 0 0 1 120 223"/><circle class="art-dots art-dots--faint" cx="120" cy="176" r="58"/><path class="art-dots" d="M120 118A58 58 0 0 1 120 234"/><circle class="art-dots art-dots--faint" cx="120" cy="176" r="69"/><path class="art-dots" d="M120 107A69 69 0 0 1 120 245"/><circle class="art-dots art-dots--faint" cx="120" cy="176" r="80"/><path class="art-dots" d="M120 96A80 80 0 0 1 120 256"/><circle class="art-dots art-dots--faint" cx="120" cy="176" r="91"/><path class="art-dots" d="M120 85A91 91 0 0 1 120 267"/><circle class="art-dots art-dots--faint" cx="120" cy="176" r="102"/><path class="art-dots" d="M120 74A102 102 0 0 1 120 278"/><circle class="art-dots art-dots--faint" cx="120" cy="176" r="113"/><path class="art-dots" d="M120 63A113 113 0 0 1 120 289"/><g transform="translate(120 0)"><g class="art-sway"><path class="art-line" d="M0 0V154"/><circle class="art-ball" cx="0" cy="176" r="22"/><circle class="art-ball-light" cx="-7" cy="168" r="11"/><circle class="art-shine" cx="-9" cy="165" r="3.5"/></g></g>',
  },
  letters: {
    box: '0 0 240 300',
    svg: '<g class="art-float"><rect class="art-line art-bg" x="62" y="52" width="116" height="118"/><path class="art-faint" d="M78 76H162M78 92H162M78 108H140"/></g><path class="art-line art-bg" d="M40 112H200V232H40Z"/><path class="art-faint" d="M40 232L104 178M200 232L136 178"/><path class="art-line" d="M40 112L120 176L200 112"/><circle class="art-red" cx="120" cy="176" r="15"/><circle class="art-seal" cx="120" cy="176" r="8"/>',
  },
  lights: {
    box: '0 0 240 300',
    svg: '<path class="art-faint art-rays" d="M120 36V54M62 60L75 73M178 60L165 73M38 118H56M184 118H202"/><path class="art-line" d="M96 186C96 168 70 154 70 120A50 50 0 0 1 170 120C170 154 144 168 144 186Z"/><path class="art-line" d="M98 198H142M100 210H140M106 222H134"/><path class="art-red-line art-flicker" d="M104 150L110 128L116 150L122 128L128 150L134 128L140 150"/><path class="art-faint" d="M104 150V186M140 150V186"/>',
  },
  butterfly: {
    box: '0 0 240 300',
    svg: '<path class="art-dots" d="M30 270C70 268 92 240 108 214"/><g class="art-flap-left"><path class="art-red" d="M118 124C96 76 44 64 40 104C36 138 82 150 118 142Z"/><path class="art-red" d="M118 150C92 156 62 182 78 206C92 226 114 196 118 168Z"/></g><g class="art-flap-right"><path class="art-line" d="M122 124C144 76 196 64 200 104C204 138 158 150 122 142Z"/><path class="art-line" d="M122 150C148 156 178 182 162 206C148 226 126 196 122 168Z"/></g><path class="art-line art-thick" d="M120 116V196"/><path class="art-line" d="M119 116C112 96 104 88 94 84M121 116C128 96 136 88 146 84"/>',
  },
  ctrl: {
    box: '0 0 240 300',
    svg: '<g class="art-spin"><path class="art-red-line art-thick" d="M151 96A34 34 0 1 1 141 72"/><path class="art-red" d="M134 58L152 70L136 84Z"/></g><rect class="art-line" x="24" y="160" width="90" height="64" rx="10"/><path class="art-faint" d="M32 168H106V208H32Z"/><text class="art-text" x="69" y="198" text-anchor="middle">ctrl</text><text class="art-text art-text--big" x="132" y="203" text-anchor="middle">+</text><rect class="art-red-line" x="150" y="160" width="66" height="64" rx="10"/><text class="art-text art-text--big art-text--red" x="183" y="204" text-anchor="middle">R</text>',
  },
  mirage: {
    box: '0 0 240 300',
    svg: '<circle class="art-red" cx="120" cy="128" r="62"/><path class="art-bg" d="M50 150H190V156H50ZM50 166H190V174H50ZM50 182H190V192H50Z"/><path class="art-line" d="M0 194C52 176 92 204 140 188S214 176 240 184"/><path class="art-faint" d="M0 222C64 206 120 230 240 212"/><path class="art-dots art-shimmer" d="M70 248H170M88 262H152M104 276H136"/>',
  },
  cradle: {
    box: '0 0 240 250',
    svg: '<path class="art-line" d="M40 30H200M48 30V226M192 30V226M24 226H216"/><g transform="translate(72 30)"><g class="art-swing-left"><path class="art-line art-thin" d="M0 0V150"/><circle class="art-red" cx="0" cy="162" r="12"/></g></g><g transform="translate(96 30)"><g class=""><path class="art-line art-thin" d="M0 0V150"/><circle class="art-line" cx="0" cy="162" r="12"/></g></g><g transform="translate(120 30)"><g class=""><path class="art-line art-thin" d="M0 0V150"/><circle class="art-line" cx="0" cy="162" r="12"/></g></g><g transform="translate(144 30)"><g class=""><path class="art-line art-thin" d="M0 0V150"/><circle class="art-line" cx="0" cy="162" r="12"/></g></g><g transform="translate(168 30)"><g class="art-swing-right"><path class="art-line art-thin" d="M0 0V150"/><circle class="art-red" cx="0" cy="162" r="12"/></g></g>',
  },
  aula: {
    box: '0 0 900 300',
    svg: '<path class="art-faint" d="M748 47L756 51L776 42M782 41L804 51L828 40L852 51L860 47M663 63L672 67L692 58M698 57L720 67L744 56L768 67L792 56L816 67L840 56L860 65M562 82L564 83L568 81M596 76L612 83L636 72L660 83L684 72L708 83L732 72L756 83L780 72L804 83L828 72L852 83L860 79M478 98L480 99L485 97M512 92L528 99L552 88L576 99L600 88L624 99L648 88L672 99L696 88L720 99L744 88L768 99L792 88L816 99L840 88L860 97M411 111L420 115L441 105M445 105L468 115L492 104L516 115L540 104L564 115L588 104L612 115L636 104L660 115L684 104L708 115L732 104L756 115L780 104L804 115L828 104L852 115L860 111M327 127L336 131L358 121M361 120L384 131L408 120L432 131L456 120L480 131L504 120L528 131L552 120L576 131L600 120L624 131L648 120L672 131L696 120L720 131L744 120L768 131L792 120L816 131L840 120L860 129M226 146L228 147L234 145M260 140L276 147L300 136L324 147L348 136L372 147L396 136L420 147L444 136L468 147L492 136L516 147L540 136L564 147L588 136L612 147L636 136L660 147L684 136L708 147L732 136L756 147L780 136L804 147L828 136L852 147L860 143M142 162L144 163L150 160M176 156L192 163L216 152L240 163L264 152L288 163L312 152L336 163L360 152L384 163L408 152L432 163L456 152L480 163L504 152L528 163L552 152L576 163L600 152L624 163L648 152L672 163L696 152L720 163L744 152L768 163L792 152L816 163L840 152L860 161M110 169L132 179L156 168L180 179L204 168L228 179L252 168L276 179L300 168L324 179L348 168L372 179L396 168L420 179L444 168L468 179L492 168L516 179L540 168L564 179L588 168L612 179L636 168L660 179L684 168L708 179L732 168L756 179L780 168L804 179L828 168L852 179L860 175M102 193L120 184L144 195L168 184L192 195L216 184L240 195L264 184L288 195L312 184L336 195L360 184L384 195L408 184L432 195L456 184L480 195L504 184L528 195L552 184L576 195L600 184L624 195L648 184L672 195L696 184L720 195L744 184L768 195L792 184L816 195L840 184L860 193M97 205L108 200L132 211L156 200L180 211L204 200L228 211L252 200L276 211L300 200L324 211L348 200L372 211L396 200L420 211L444 200L468 211L492 200L516 211L540 200L564 211L588 200L612 211L636 200L660 211L684 200L708 211L732 200L756 211L780 200L804 211L828 200L852 211L860 207M91 225L96 227L120 216L144 227L168 216L192 227L216 216L240 227L264 216L288 227L312 216L336 227L360 216L384 227L408 216L432 227L456 216L480 227L504 216L528 227L552 216L576 227L600 216L624 227L648 216L672 227L696 216L720 227L744 216L768 227L792 216L816 227L840 216L860 225M85 243L108 232L132 243L156 232L180 243L204 232L228 243L252 232L276 243L300 232L324 243L348 232L372 243L396 232L420 243L444 232L468 243L492 232L516 243L540 232L564 243L588 232L612 243L636 232L660 243L684 232L708 243L732 232L756 243L780 232L804 243L828 232L852 243L860 239M81 252L96 259L120 248L144 259L168 248L192 259L216 248L240 259L264 248L288 259L312 248L336 259L360 248L384 259L408 248L432 259L456 248L480 259L504 248L528 259L552 248L576 259L600 248L624 259L648 248L672 259L696 248L720 259L744 248L768 259L792 248L816 259L840 248L860 257M75 271L84 275L108 264L132 275L156 264L180 275L204 264L228 275L252 264L276 275L300 264L324 275L348 264L372 275L396 264L420 275L444 264L468 275L492 264L516 275L540 264L564 275L588 264L612 275L636 264L660 275L684 264L708 275L732 264L756 275L780 264L804 275L828 264L852 275L860 271M72 280L85 286M107 286L120 280L133 286M155 286L168 280L181 286M203 286L216 280L229 286M251 286L264 280L277 286M299 286L312 280L325 286M347 286L360 280L373 286M395 286L408 280L421 286M443 286L456 280L469 286M491 286L504 280L517 286M539 286L552 280L565 286M587 286L600 280L613 286M635 286L648 280L661 286M683 286L696 280L709 286M731 286L744 280L757 286M779 286L792 280L805 286M827 286L840 280L853 286"/><path class="art-line" d="M70 286L110 168L860 26L860 286"/><path class="art-line" d="M0 286H900"/><circle class="art-line" cx="40" cy="248" r="22"/><path class="art-line" d="M40 270V286"/><circle class="art-line" cx="884" cy="256" r="16"/><path class="art-line" d="M884 272V286"/>',
  },
};

const DESKTOP_QUERY = '(min-width: 860px)';

const PHOTOS = [
  { src: 'images/hero/foyer.webp', alt: 'Guests mingling in the sunlit foyer', width: 1600, height: 1067, focus: '40% 50%' },
  { src: 'images/hero/fan-dance.webp', alt: 'Dancers with orange fans performing on stage', width: 1600, height: 994, focus: '55% 40%' },
  { src: 'images/hero/lights-out-audience.webp', alt: 'The audience waiting for Lights Out to begin', width: 1600, height: 1066, focus: '65% 50%' },
  { src: 'images/hero/speaker-blue.webp', alt: 'A speaker on the red circle in front of the TEDxKI letters', width: 1600, height: 1066, focus: '58% 50%' },
  { src: 'images/hero/letter-tree.webp', alt: 'Guests at the Untold Letter Tree during the break', width: 1600, height: 1067, focus: '55% 50%' },
  { src: 'images/hero/solo-dance.webp', alt: 'A solo dancer with a fan under purple light', width: 1600, height: 952, focus: '62% 50%' },
  { src: 'images/hero/camilla-hamid.webp', alt: 'Camilla Hamid giving her talk to a full audience', width: 1024, height: 768, focus: '50% 50%' },
  { src: 'images/hero/tedxki-letters.webp', alt: 'The TEDxKI letters on stage', width: 1600, height: 1066, focus: '55% 50%' },
  { src: 'images/hero/lights-out-stage.webp', alt: 'The Lights Out stage set for a performance', width: 1600, height: 1066, focus: '55% 50%' },
  { src: 'images/hero/phone-stage.webp', alt: 'A guest filming the hosts on stage with a phone', width: 1600, height: 1066, focus: '62% 50%' },
];

const INTRO_OPTIONS = {
  storageKey: 'tedxki-intro-played',
  words: [0.08, 0.4],
  header: [0.5, 0.72],
  actions: [0.6, 0.85],
};

const MARQUEE_OPTIONS = {
  photoSpeed: 45,
  logoSpeed: 50,
};

const CAROUSEL_OPTIONS = {
  intervalMs: 3200,
};

const COUNTER_OPTIONS = {
  duration: 900,
  threshold: 0.5,
};

const NEWSLETTER = {
  // Sign-ups are emailed to this team through the form Worker (marketing falls back to the executive inbox).
  team: 'marketing',
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);

  Object.entries(props).forEach(([key, value]) => {
    if (value === null || value === undefined || value === false) return;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? '' : value);
  });

  node.append(...children.flat().filter(Boolean));
  return node;
}

function icon(name) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  const use = document.createElementNS(SVG_NS, 'use');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', `#icon-${name}`);
  svg.append(use);
  return svg;
}

function title(tag, light, bold, extraClass = '') {
  return el(
    tag,
    { class: `title ${extraClass}`.trim() },
    el('span', { class: 'title__light', text: light }),
    ' ',
    el('span', { class: 'title__bold' }, bold, el('span', { class: 'title__dot', text: '.' })),
  );
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter((part) => /\p{L}/u.test(part))
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function avatar(person, extraClass = '') {
  const content = person.photo
    ? el('img', { src: person.photo, alt: '', loading: 'lazy', onerror: (event) => event.target.replaceWith(initials(person.name)) })
    : document.createTextNode(initials(person.name));
  return el('div', { class: `avatar ${extraClass}`.trim(), 'aria-hidden': 'true' }, content);
}

function linkedinButton(person) {
  if (!person.linkedin) return null;
  return el(
    'a',
    {
      class: 'icon-btn',
      href: person.linkedin,
      target: '_blank',
      rel: 'noopener',
      'aria-label': `${person.name} on LinkedIn`,
    },
    icon('linkedin'),
  );
}

/* Drawings: the SVG strings in ART are fixed text written for this site */

function renderArt(name) {
  const art = ART[name];
  if (!art) return null;
  const doc = new DOMParser().parseFromString(`<svg xmlns="${SVG_NS}" viewBox="${art.box}">${art.svg}</svg>`, 'image/svg+xml');
  const svg = document.importNode(doc.documentElement, true);
  svg.setAttribute('class', `art art--${name}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  return svg;
}

function initArt() {
  document.querySelectorAll('[data-art]').forEach((slot) => {
    const svg = renderArt(slot.dataset.art);
    if (svg) slot.replaceChildren(svg);
  });
}

/* Header, navigation, pages */

function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initNavigation() {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const burger = document.querySelector('[data-burger]');
  if (!header || !nav || !burger) return;

  const desktop = window.matchMedia(DESKTOP_QUERY);
  const isOpen = () => nav.classList.contains('is-open');

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  burger.addEventListener('click', () => setOpen(!isOpen()));

  header.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    burger.focus();
  });

  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

function scrollToSection(name) {
  const target = document.querySelector(`[data-section="${name}"]`);
  if (!target) return false;
  target.scrollIntoView({ behavior: 'instant', block: 'start' });
  return true;
}

function initRouter() {
  const pages = new Map([...document.querySelectorAll('[data-page]')].map((page) => [page.dataset.page, page]));
  const links = document.querySelectorAll('.nav__link');
  let current = null;

  function resolve() {
    const hash = window.location.hash.slice(1);
    if (PAGES.includes(hash)) return { page: hash };
    if (PAGE_ALIASES[hash]) return PAGE_ALIASES[hash];
    if (!hash || current === null) return { page: 'home' };
    return null;
  }

  function show(fromNavigation) {
    const route = resolve();
    if (!route) return;

    const page = pages.get(route.page);
    const changed = route.page !== current;

    if (changed) {
      pages.forEach((section, id) => {
        section.hidden = id !== route.page;
      });

      links.forEach((link) => {
        if (link.getAttribute('href') === `#${route.page}`) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });

      document.title = page.dataset.title || 'TEDxKI';
    }

    if (current !== null && changed && !route.section) {
      page.classList.remove('is-entering');
      void page.offsetWidth;
      page.classList.add('is-entering');
    }

    if (route.section) {
      requestAnimationFrame(() => scrollToSection(route.section));
    } else if (current !== null) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (fromNavigation) page.querySelector('h1')?.focus({ preventScroll: true });
    }

    current = route.page;
    document.dispatchEvent(new CustomEvent('pagechange', { detail: route }));
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented) return;
    if (link.getAttribute('href') === '#') {
      event.preventDefault();
      return;
    }
    // Clicking a link to the page you are on fires no hashchange, so show it again by hand.
    if (link.hash === window.location.hash) show(true);
  });

  window.addEventListener('hashchange', () => show(true));
  show(false);
}

/* Home hero: scroll intro over a background video, played once per visit */

function readFlag(key) {
  try {
    return sessionStorage.getItem(key) === '1';
  } catch (error) {
    return false;
  }
}

function writeFlag(key) {
  try {
    sessionStorage.setItem(key, '1');
  } catch (error) {
    // Storage can be blocked; the intro then simply plays again.
  }
}

function createIntro(root, options) {
  const pin = root.querySelector('[data-intro-pin]');
  const words = root.querySelector('[data-intro-words]');
  const actions = root.querySelector('[data-intro-actions]');
  const range = ([from, to], value) => Math.min(Math.max((value - from) / (to - from), 0), 1);
  let played = readFlag(options.storageKey);
  let onHome = true;
  let frame = null;

  const parts = words.textContent.trim().split(/\s+/);
  words.replaceChildren(...parts.map((word, index) => {
    const span = el('span', { class: 'intro__word', text: word });
    span.style.setProperty('--at', (index / parts.length).toFixed(3));
    return [span, index < parts.length - 1 ? ' ' : ''];
  }).flat());

  function progress() {
    if (reducedMotion.matches || root.classList.contains('is-played')) return 1;
    const distance = root.offsetHeight - pin.offsetHeight;
    if (distance <= 0) return 1;
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    return Math.min(Math.max((top - root.getBoundingClientRect().top) / distance, 0), 1);
  }

  function update() {
    frame = null;
    const value = progress();
    const shown = range(options.actions, value);
    root.style.setProperty('--p', value.toFixed(4));
    root.style.setProperty('--words', range(options.words, value).toFixed(4));
    root.style.setProperty('--actions', shown.toFixed(4));
    document.documentElement.style.setProperty('--header-shown', onHome ? range(options.header, value).toFixed(4) : 1);
    actions.inert = shown < 0.5;

    if (value >= 1 && !played) {
      played = true;
      writeFlag(options.storageKey);
    }
  }

  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  root.classList.toggle('is-played', played);
  root.classList.toggle('is-still', reducedMotion.matches);

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  reducedMotion.addEventListener('change', () => {
    root.classList.toggle('is-still', reducedMotion.matches);
    requestUpdate();
  });
  document.addEventListener('pagechange', (event) => {
    onHome = event.detail.page === 'home';
    if (onHome && played) root.classList.add('is-played');
    update();
  });
  update();
}

function initIntroVideo(video) {
  if (!video) return;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  let visible = false;

  function update() {
    const run = visible && !document.hidden && !reducedMotion.matches && !saveData;
    if (run) {
      video.preload = 'auto';
      const playing = video.play();
      if (playing) playing.catch(() => {});
    } else if (!video.paused) {
      video.pause();
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(video);
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
}

function initHero() {
  const intro = document.querySelector('[data-intro]');
  if (intro) createIntro(intro, INTRO_OPTIONS);
  initIntroVideo(document.querySelector('[data-intro-video]'));
}

/* Home: endless photo and logo reels */

function createMarquee(root, items, renderItem, speed) {
  if (!root || !items.length) return;
  const first = el('div', { class: 'marquee__set' }, items.map(renderItem));
  const copy = el('div', { class: 'marquee__set', 'aria-hidden': 'true' }, items.map(renderItem));
  copy.inert = true;
  const track = el('div', { class: 'marquee__track' }, first, copy);
  root.replaceChildren(track);

  const setDuration = () => {
    const width = first.getBoundingClientRect().width;
    if (width) track.style.setProperty('--duration', `${(width / speed).toFixed(1)}s`);
  };

  new ResizeObserver(setDuration).observe(first);
  new IntersectionObserver(([entry]) => root.classList.toggle('is-paused', !entry.isIntersecting)).observe(root);
}

function initReels() {
  createMarquee(
    document.querySelector('[data-photo-reel]'),
    PHOTOS,
    (photo) => el('div', { class: 'marquee__item' }, el('img', {
      src: photo.src,
      alt: photo.alt,
      width: photo.width,
      height: photo.height,
      loading: 'lazy',
      decoding: 'async',
      style: `object-position: ${photo.focus}`,
    })),
    MARQUEE_OPTIONS.photoSpeed,
  );

  createMarquee(
    document.querySelector('[data-logo-reel]'),
    SPONSORS,
    (sponsor, index) => {
      const logo = sponsorLogo(sponsor, index);
      return sponsor.url
        ? el('a', { class: 'marquee__item', href: sponsor.url, target: '_blank', rel: 'noopener', 'aria-label': sponsor.name }, logo)
        : el('div', { class: 'marquee__item' }, logo);
    },
    MARQUEE_OPTIONS.logoSpeed,
  );
}

/* Home: "One community. Many perspectives." slides in from both sides while scrolling */

function initSlideIn() {
  const text = document.querySelector('[data-slide-in-text]');
  if (!text) return;
  let frame = null;

  function update() {
    frame = null;
    if (reducedMotion.matches) {
      text.style.setProperty('--in', '1');
      return;
    }
    const rect = text.getBoundingClientRect();
    if (!rect.height) return;
    const viewport = window.innerHeight;
    const raw = Math.min(Math.max((viewport - rect.top) / (viewport * 0.7), 0), 1);
    text.style.setProperty('--in', (1 - Math.pow(1 - raw, 3)).toFixed(4));
  }

  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  document.addEventListener('pagechange', request);
  reducedMotion.addEventListener('change', request);
  update();
}

/* Home: numbers count up quickly from zero */

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length || reducedMotion.matches) return;

  const format = new Intl.NumberFormat('en-US');
  const write = (element, value) => {
    element.textContent = `${format.format(Math.round(value))}${element.dataset.suffix || ''}`;
  };

  counters.forEach((counter) => write(counter, 0));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const target = Number(entry.target.dataset.count);
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / COUNTER_OPTIONS.duration, 1);
        write(entry.target, target * (1 - Math.pow(1 - progress, 4)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: COUNTER_OPTIONS.threshold });

  counters.forEach((counter) => observer.observe(counter));
}

/* Home: days left until the next event */

function initCountdown() {
  document.querySelectorAll('[data-countdown]').forEach((node) => {
    const target = new Date(`${node.dataset.countdown}T00:00:00+02:00`);
    const days = Math.ceil((target - Date.now()) / 86400000);
    const wrap = node.closest('[data-countdown-wrap]');
    if (days < 0) {
      if (wrap) wrap.hidden = true;
      return;
    }
    node.textContent = days === 0 ? 'Today' : `${days} ${days === 1 ? 'day' : 'days'}`;
  });
}

/* Year tabs (Events and Team) */

function createYearTabs(name, items, renderPanel, startIndex = 0, onSelect = null) {
  const list = document.querySelector(`[data-tabs="${name}"]`);
  const panel = document.querySelector(`[data-tab-panel="${name}"]`);
  if (!list || !panel || !items.length) return;

  panel.className = 'tab-panel';
  panel.setAttribute('role', 'tabpanel');
  panel.id = `${name}-panel`;
  panel.tabIndex = 0;

  const tabs = items.map((item, index) =>
    el('button', {
      class: 'year-tab',
      type: 'button',
      role: 'tab',
      id: `${name}-tab-${item.year}`,
      'aria-controls': panel.id,
      text: String(item.year),
      onclick: () => select(index, true),
    }),
  );

  function select(index, animate) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.replaceChildren(renderPanel(items[index]));
    if (onSelect) onSelect(items[index]);

    if (animate) {
      panel.classList.remove('is-entering');
      void panel.offsetWidth;
      panel.classList.add('is-entering');
    }
  }

  list.addEventListener('keydown', (event) => {
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    if (!(event.key in keys)) return;
    const index = tabs.indexOf(document.activeElement);
    const next = (index + keys[event.key] + tabs.length) % tabs.length;
    tabs[next].focus();
    select(next, true);
  });

  list.append(...tabs);
  select(Math.max(startIndex, 0), false);
}

/* Events */

function youtubeLink(talk, year) {
  if (talk.video) return `https://www.youtube.com/watch?v=${encodeURIComponent(talk.video)}`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${talk.speaker} TEDxKI ${year}`)}`;
}

function renderTalk(talk, year) {
  const href = youtubeLink(talk, year);
  const thumb = talk.video
    ? el('img', {
      src: `https://i.ytimg.com/vi/${encodeURIComponent(talk.video)}/hqdefault.jpg`,
      alt: '',
      loading: 'lazy',
      onerror: (event) => event.target.replaceWith(el('span', { class: 'talk__initials', text: initials(talk.speaker) })),
    })
    : talk.thumb
      ? el('img', { src: talk.thumb, alt: '', loading: 'lazy' })
      : el('span', { class: 'talk__initials', text: initials(talk.speaker) });

  return el(
    'article',
    { class: 'talk' },
    el(
      'a',
      { class: 'talk__media', href, target: '_blank', rel: 'noopener', 'aria-label': `Watch ${talk.speaker} on YouTube` },
      thumb,
      el('span', { class: 'talk__play' }, icon('play')),
    ),
    el(
      'div',
      { class: 'talk__body' },
      el('div', { class: 'talk__who' }, talk.photo && avatar({ name: talk.speaker, photo: talk.photo }, 'avatar--small'), el('h4', { class: 'talk__speaker', text: talk.speaker })),
      talk.title && el('p', { class: 'talk__title', text: talk.title }),
      el('p', { class: 'talk__caption', text: talk.caption }),
      el(
        'div',
        { class: 'talk__actions' },
        el('a', { class: 'watch-link', href, target: '_blank', rel: 'noopener' }, talk.video ? 'Watch talk' : 'Find on YouTube', icon('arrow')),
        linkedinButton({ name: talk.speaker, linkedin: talk.linkedin }),
      ),
    ),
  );
}

function renderPersonRow(person) {
  return el(
    'li',
    { class: 'person-row' },
    avatar(person, 'avatar--small'),
    el('div', {}, el('p', { class: 'person-row__name', text: person.name }), person.caption && el('p', { class: 'person-row__caption', text: person.caption })),
    person.video && el(
      'a',
      { class: 'icon-btn', href: `https://www.youtube.com/watch?v=${encodeURIComponent(person.video)}`, target: '_blank', rel: 'noopener', 'aria-label': `Watch ${person.name} on YouTube` },
      icon('play'),
    ),
    linkedinButton(person),
  );
}

function renderBlock(heading, count, content) {
  return el(
    'section',
    { class: 'block' },
    el('h3', { class: 'block__title' }, heading, count !== null && el('span', { class: 'block__count', text: String(count) })),
    content,
  );
}

function renderPeopleBlock(heading, people, emptyText) {
  const content = people.length
    ? el('ul', { class: 'person-list' }, people.map(renderPersonRow))
    : el('p', { class: 'empty-note', text: emptyText });
  return renderBlock(heading, people.length || null, content);
}

function renderFact(iconName, label, value) {
  return el('div', { class: 'fact' }, icon(iconName), el('div', {}, el('dt', { text: label }), el('dd', { text: value })));
}

function renderPoster(event) {
  const art = renderArt(event.art);
  if (!art) return null;
  return el(
    'figure',
    { class: 'event__poster', 'aria-hidden': 'true' },
    art,
    el('figcaption', { class: 'event__poster-name', text: event.theme.split(':')[0].trim() }),
  );
}

function renderEvent(event) {
  const talks = event.talks.length
    ? el('div', { class: 'talk-grid' }, event.talks.map((talk) => renderTalk(talk, event.year)))
    : el('p', { class: 'empty-note', text: 'Speakers will be announced here as they are confirmed.' });

  return el(
    'article',
    { class: 'event' },
    el(
      'header',
      { class: 'event__head' },
      renderPoster(event),
      el(
        'div',
        { class: 'event__intro' },
        el('p', { class: 'eyebrow', text: `TEDxKI ${event.year}` }),
        el('h2', { class: 'event__theme', text: event.theme }),
        el('p', { class: 'event__summary', text: event.summary }),
      ),
      el(
        'dl',
        { class: 'facts' },
        renderFact('calendar', 'Date', event.date),
        renderFact('pin', 'Venue', event.venue),
      ),
    ),
    renderBlock('Talks', event.talks.length || null, talks),
    el(
      'div',
      { class: 'event__people' },
      renderPeopleBlock('Hosts', event.hosts, event.talks.length ? 'No hosts listed for this year.' : 'Hosts will be announced.'),
      renderPeopleBlock('Performers', event.performers, event.talks.length ? 'No performers listed for this year.' : 'Performers will be announced.'),
    ),
  );
}

function initEvents() {
  createYearTabs('events', EVENTS, renderEvent, EVENTS.findIndex((event) => event.talks.length));
}

/* Team */

function renderMember(person) {
  return el(
    'article',
    { class: 'member' },
    avatar(person),
    el(
      'div',
      { class: 'member__body' },
      el('div', {}, el('h4', { class: 'member__name', text: person.name }), el('p', { class: 'member__role', text: person.role })),
      linkedinButton(person),
    ),
  );
}

function renderTeam(team) {
  return el(
    'div',
    { class: 'team-groups' },
    TEAM_GROUPS.map((group, index) => {
      const members = team.members[group.name] || [];
      const count = members.length === 1 ? '1 person' : `${members.length} people`;
      const content = members.length
        ? el('div', { class: 'member-grid' }, members.map(renderMember))
        : el('p', { class: 'empty-note', text: 'Members will be added soon.' });

      return el(
        'section',
        { class: 'team-group' },
        el(
          'div',
          { class: 'team-group__head' },
          el('p', { class: 'team-group__meta', text: `${String(index + 1).padStart(2, '0')} · ${count}` }),
          el('h3', { class: 'team-group__title' }, el('span', { class: 'title__light', text: group.name }), ' ', el('span', { class: 'title__bold', text: 'team' })),
          el('p', { class: 'team-group__intro', text: group.intro }),
        ),
        content,
      );
    }),
  );
}

function initTeam() {
  const photo = document.querySelector('[data-team-photo]');

  createYearTabs('team', TEAMS, renderTeam, 0, (team) => {
    if (!photo) return;
    photo.hidden = !team.photo;
    if (!team.photo) return;
    photo.src = team.photo;
    photo.alt = `The TEDxKI ${team.year} team`;
  });
}

/* Sponsors */

function placeholderLogo(name, index) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = `${[700, 300, 800, 500][index % 4]} 64px "Inter Tight", system-ui, sans-serif`;
  const text = index % 3 === 1 ? name.toUpperCase() : name;
  const mark = 90;

  ctx.font = font;
  const textWidth = ctx.measureText(text).width;
  canvas.width = Math.ceil(mark + 24 + textWidth + 8);
  canvas.height = 120;

  ctx.font = font;
  ctx.fillStyle = '#161616';
  ctx.strokeStyle = '#161616';
  ctx.textBaseline = 'middle';

  const cx = mark / 2;
  const cy = canvas.height / 2;
  ctx.beginPath();
  if (index % 3 === 0) {
    ctx.arc(cx, cy, mark / 2 - 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (index % 3 === 1) {
    ctx.lineWidth = 12;
    ctx.strokeRect(10, cy - mark / 2 + 10, mark - 20, mark - 20);
  } else {
    ctx.moveTo(cx, cy - mark / 2 + 4);
    ctx.lineTo(mark - 4, cy + mark / 2 - 8);
    ctx.lineTo(4, cy + mark / 2 - 8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillText(text, mark + 24, cy + 4);
  return canvas;
}

function sponsorLogo(sponsor, index, alt = sponsor.name) {
  if (sponsor.logo) return el('img', { src: sponsor.logo, alt, loading: 'lazy', decoding: 'async' });
  const canvas = placeholderLogo(sponsor.name, index);
  if (alt) {
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', alt);
  } else {
    canvas.setAttribute('aria-hidden', 'true');
  }
  return canvas;
}

function renderTiers() {
  const root = document.querySelector('[data-tiers]');
  if (!root) return;

  root.append(
    ...SPONSOR_TIERS.map((tier) =>
      el(
        'article',
        { class: `tier tier--${tier.id}` },
        el('h3', { class: 'tier__name', text: tier.name }),
        el('p', { class: 'tier__price', text: tier.price }),
        el('ul', { class: 'tier__list' }, tier.benefits.map((benefit) => el('li', {}, icon('check'), el('span', { text: benefit })))),
        el('a', { class: 'btn btn--outline', href: '#become-a-sponsor', 'data-level': tier.name }, el('span', { text: `Ask about ${tier.name}` })),
      ),
    ),
  );

  root.addEventListener('click', (event) => {
    const link = event.target.closest('[data-level]');
    const select = document.querySelector('#sponsor-level');
    if (link && select) select.value = link.dataset.level;
  });
}

function renderSponsorGroups() {
  const root = document.querySelector('[data-sponsor-groups]');
  if (!root) return;

  SPONSOR_YEARS.forEach(({ year, sponsors }) => {
    const event = EVENTS.find((item) => item.year === year);
    const theme = event ? event.theme.split(':')[0].trim() : `TEDxKI ${year}`;
    const cells = sponsors.map((sponsor, index) => {
      const logo = sponsorLogo(sponsor, index);
      return el('li', {}, sponsor.url
        ? el('a', { class: 'logo-cell', href: sponsor.url, target: '_blank', rel: 'noopener', 'aria-label': sponsor.name }, logo)
        : el('div', { class: 'logo-cell' }, logo));
    });

    root.append(el(
      'section',
      { class: 'sponsor-group' },
      el(
        'div',
        { class: 'section-head' },
        title('h2', 'Our partners', `in ${year}`),
        el('p', { class: 'section-head__note', text: `The organisations that made ${theme} possible.` }),
      ),
      el('ul', { class: 'logo-grid' }, cells),
    ));
  });
}

function createCarousel(root, sponsors, options) {
  const track = root.querySelector('[data-carousel-track]');
  const prev = root.querySelector('[data-carousel-prev]');
  const next = root.querySelector('[data-carousel-next]');
  const toggle = root.querySelector('[data-carousel-toggle]');
  let timer = null;
  let visible = false;
  let paused = false;
  let holding = false;

  track.replaceChildren(...sponsors.map((sponsor, index) => {
    const logo = el('div', { class: 'carousel__logo' }, sponsorLogo(sponsor, index, ''));
    const name = el('span', { class: 'carousel__name' }, el('span', { text: sponsor.name }), sponsor.url && icon('arrow'));
    const card = sponsor.url
      ? el('a', { class: 'carousel__card', href: sponsor.url, target: '_blank', rel: 'noopener' }, logo, name)
      : el('div', { class: 'carousel__card' }, logo, name);
    return el('li', { class: 'carousel__slide', 'aria-roledescription': 'slide', 'aria-label': `${index + 1} of ${sponsors.length}` }, card);
  }));

  const step = () => {
    const slide = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide ? slide.getBoundingClientRect().width + gap : track.clientWidth;
  };
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const atStart = () => track.scrollLeft <= 4;

  function go(direction) {
    if (direction > 0 && atEnd()) track.scrollTo({ left: 0 });
    else if (direction < 0 && atStart()) track.scrollTo({ left: track.scrollWidth });
    else track.scrollBy({ left: direction * step() });
  }

  function update() {
    const run = visible && !paused && !holding && !document.hidden && !reducedMotion.matches;
    if (run && !timer) timer = setInterval(() => go(1), options.intervalMs);
    if (!run && timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function restart() {
    clearInterval(timer);
    timer = null;
    update();
  }

  prev.addEventListener('click', () => {
    go(-1);
    restart();
  });
  next.addEventListener('click', () => {
    go(1);
    restart();
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    update();
  });

  root.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    holding = true;
    update();
  });
  root.addEventListener('pointerleave', () => {
    holding = false;
    update();
  });
  track.addEventListener('focusin', () => {
    holding = true;
    update();
  });
  track.addEventListener('focusout', (event) => {
    if (track.contains(event.relatedTarget)) return;
    holding = false;
    update();
  });
  track.addEventListener('touchstart', restart, { passive: true });

  toggle.hidden = reducedMotion.matches;
  reducedMotion.addEventListener('change', () => {
    toggle.hidden = reducedMotion.matches;
    update();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }, { threshold: 0.25 }).observe(track);
  document.addEventListener('visibilitychange', update);
}

function initSponsors() {
  renderTiers();
  renderSponsorGroups();

  const carousel = document.querySelector('[data-carousel]');
  if (carousel && SPONSORS.length) {
    carousel.setAttribute('aria-label', `Our ${SPONSOR_YEARS[0].year} partners`);
    createCarousel(carousel, SPONSORS, CAROUSEL_OPTIONS);
  }
}

/* Contact forms */

function initForms() {
  const tabs = [...document.querySelectorAll('[data-form-tab]')];
  const forms = new Map([...document.querySelectorAll('[data-form]')].map((form) => [form.dataset.form, form]));

  function selectForm(name) {
    if (forms.has(name)) renderCaptcha(forms.get(name));
    tabs.forEach((tab) => {
      const active = tab.dataset.formTab === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    forms.forEach((form, key) => {
      form.hidden = key !== name;
    });
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => selectForm(tab.dataset.formTab)));

  document.addEventListener('pagechange', (event) => {
    if (event.detail.page === 'contact') selectForm(event.detail.tab || 'general');
  });

  forms.forEach((form) => {
    createUpload(form);
    form.addEventListener('submit', (event) => submitForm(event, form));
  });
  loadCaptcha(() => forms.forEach((form) => !form.hidden && form.offsetParent && renderCaptcha(form)));
}

/* Attachments */

function formatSize(bytes) {
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function createUpload(form) {
  const zone = form.querySelector('[data-upload]');
  const input = zone.querySelector('input');
  const list = form.querySelector('[data-upload-list]');
  const hint = form.querySelector('[data-upload-hint]');
  const defaultHint = hint.textContent;
  form.files = [];

  function render(problem = '') {
    hint.textContent = problem || defaultHint;
    hint.classList.toggle('is-error', Boolean(problem));
    list.replaceChildren(...form.files.map((file, index) => el('li', { class: 'upload__file' },
      el('span', { class: 'upload__name', text: file.name }),
      el('span', { class: 'upload__size', text: formatSize(file.size) }),
      el('button', {
        class: 'upload__remove',
        type: 'button',
        'aria-label': `Remove ${file.name}`,
        onclick: () => {
          form.files.splice(index, 1);
          render();
        },
      }, icon('close')),
    )));
  }

  function add(files) {
    let problem = '';
    [...files].forEach((file) => {
      if (!UPLOAD_OPTIONS.types.includes(file.type)) problem = `${file.name} is not a PDF, JPG or PNG.`;
      else if (file.size > UPLOAD_OPTIONS.maxSize) problem = `${file.name} is larger than ${formatSize(UPLOAD_OPTIONS.maxSize)}.`;
      else if (form.files.length >= UPLOAD_OPTIONS.maxFiles) problem = `You can attach up to ${UPLOAD_OPTIONS.maxFiles} files.`;
      else form.files.push(file);
    });
    input.value = '';
    render(problem);
  }

  form.clearFiles = () => {
    form.files = [];
    render();
  };

  input.addEventListener('change', () => add(input.files));
  zone.addEventListener('dragover', (event) => {
    event.preventDefault();
    zone.classList.add('is-dragging');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('is-dragging'));
  zone.addEventListener('drop', (event) => {
    event.preventDefault();
    zone.classList.remove('is-dragging');
    add(event.dataTransfer.files);
  });
}

/* Spam check (Cloudflare Turnstile) */

function loadCaptcha(onReady) {
  if (!TURNSTILE_SITE_KEY) return;
  window.onCaptchaReady = () => {
    onReady();
    document.dispatchEvent(new Event('captchaready'));
  };
  document.head.append(el('script', {
    src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onCaptchaReady',
    async: true,
  }));
}

function renderCaptcha(form, extra = {}) {
  if (!window.turnstile || form.captchaId !== undefined) return;
  const slot = form.querySelector('[data-turnstile]');
  form.captchaId = window.turnstile.render(slot, { sitekey: TURNSTILE_SITE_KEY, theme: 'light', size: 'flexible', ...extra });
}

function resetCaptcha(form) {
  if (window.turnstile && form.captchaId !== undefined) window.turnstile.reset(form.captchaId);
}

function setStatus(form, type, content) {
  const status = form.querySelector('[data-form-status]');
  status.className = `form__status is-${type}`;
  status.replaceChildren(...[].concat(content));
  status.hidden = false;
}

function mailtoFallback(data, subject) {
  const body = Object.entries(data)
    .filter(([key]) => !['_honey', 'cf-turnstile-response', 'form', 'subject', 'team'].includes(key))
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function submitForm(event, form) {
  event.preventDefault();

  const fields = [...form.querySelectorAll('[required]')];
  const invalid = fields.filter((field) => !field.checkValidity());
  fields.forEach((field) => field.setAttribute('aria-invalid', String(invalid.includes(field))));

  if (invalid.length) {
    setStatus(form, 'error', 'Please fill in the highlighted fields and tick the box so we can reply.');
    invalid[0].focus();
    return;
  }

  const body = new FormData(form);
  if (body.get('_honey')) return;
  body.delete('_honey');
  body.set('consent', 'Yes');
  body.set('form', form.dataset.form);
  const topic = form.querySelector('select[name="team"]');
  if (topic) body.set('topic', topic.selectedOptions[0].text);
  form.files.forEach((file) => body.append('attachments', file));

  const data = Object.fromEntries([...body].filter(([, value]) => typeof value === 'string'));
  const subject = `${form.dataset.subject} from ${data.name}`;
  body.set('subject', subject);

  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  setStatus(form, 'info', 'Sending…');

  try {
    if (!FORM_ENDPOINT) throw new Error('No form endpoint set');
    const response = await fetch(FORM_ENDPOINT, { method: 'POST', body, headers: { Accept: 'application/json' } });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) throw new Error(result.error || 'Not sent');

    form.reset();
    form.clearFiles();
    setStatus(form, 'success', 'Thank you! Your message has been sent. We usually reply within a few days.');
  } catch (error) {
    console.warn('Form:', error.message);
    setStatus(form, 'error', [
      'We could not send your message right now. ',
      el('a', { class: 'text-link', href: mailtoFallback(data, subject) }, 'Send it by email instead'),
      form.files.length ? ' and attach your files there.' : ` or write to ${CONTACT_EMAIL}.`,
    ]);
  } finally {
    resetCaptcha(form);
    button.disabled = false;
  }
}

/* Newsletter: sign-ups go through the same form Worker as an email to the team */

function initNewsletter() {
  const form = document.querySelector('[data-newsletter]');
  if (!form) return;
  const input = form.querySelector('input[type="email"]');
  const status = document.querySelector('[data-newsletter-status]');
  const button = form.querySelector('[type="submit"]');
  let waiting = false;
  let token = '';

  const say = (type, content) => {
    status.className = `newsletter__status is-${type}`;
    status.replaceChildren(...[].concat(content));
    status.hidden = false;
  };

  const prepareCaptcha = () => renderCaptcha(form, {
    theme: 'dark',
    appearance: 'interaction-only',
    callback: (value) => {
      token = value;
      if (!waiting) return;
      waiting = false;
      send();
    },
    'expired-callback': () => {
      token = '';
    },
  });

  async function send() {
    const body = new FormData(form);
    if (body.get('_honey')) return;
    body.delete('_honey');
    if (token) body.set('cf-turnstile-response', token);
    const email = input.value.trim();
    body.set('email', email);
    body.set('name', 'Newsletter signup');
    body.set('message', `Please add ${email} to the TEDxKI newsletter.`);
    body.set('team', NEWSLETTER.team);
    body.set('form', 'newsletter');
    body.set('subject', `Newsletter signup from ${email}`);
    body.set('consent', 'Yes');

    button.disabled = true;
    say('info', 'Signing you up…');

    try {
      if (!FORM_ENDPOINT) throw new Error('No form endpoint set');
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body, headers: { Accept: 'application/json' } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || 'Not sent');
      form.reset();
      say('success', 'Thank you! You are on the list.');
    } catch (error) {
      console.warn('Newsletter:', error.message);
      const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Newsletter signup')}&body=${encodeURIComponent(`Please add ${email} to the TEDxKI newsletter.`)}`;
      say('error', ['We could not sign you up right now. ', el('a', { class: 'text-link', href: mail }, 'Email us instead'), '.']);
    } finally {
      token = '';
      resetCaptcha(form);
      button.disabled = false;
    }
  }

  form.addEventListener('focusin', prepareCaptcha);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const valid = input.checkValidity() && input.value.trim() !== '';
    input.setAttribute('aria-invalid', String(!valid));
    if (!valid) {
      say('error', 'Please enter a valid email address.');
      input.focus();
      return;
    }

    if (TURNSTILE_SITE_KEY) {
      prepareCaptcha();
      if (!token && window.turnstile && form.captchaId !== undefined) token = window.turnstile.getResponse(form.captchaId) || '';
      if (!token) {
        // Wait for the spam check to finish; send anyway after a few seconds so nobody is stuck.
        waiting = true;
        say('info', 'One moment…');
        setTimeout(() => {
          if (!waiting) return;
          waiting = false;
          send();
        }, 8000);
        return;
      }
    }
    send();
  });

  document.addEventListener('captchaready', () => {
    if (waiting || form.contains(document.activeElement)) prepareCaptcha();
  });

  document.querySelectorAll('[data-notify]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    form.closest('.newsletter').scrollIntoView({ block: 'center' });
    input.focus({ preventScroll: true });
  }));
}

/* Volunteering */

function initVolunteering() {
  const dialog = document.querySelector('#volunteer-dialog');
  const links = document.querySelectorAll('[data-volunteer]');
  dialog.querySelector('[data-volunteer-text]').textContent = VOLUNTEERING.soonText;

  links.forEach((link) => {
    if (VOLUNTEERING.formUrl) {
      link.href = VOLUNTEERING.formUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      return;
    }
    link.addEventListener('click', (event) => {
      event.preventDefault();
      dialog.showModal();
    });
  });

  document.querySelectorAll('[data-volunteer-cta]').forEach((link) => {
    if (!VOLUNTEERING.formUrl) return;
    link.href = VOLUNTEERING.formUrl;
    link.querySelector('span').textContent = 'Apply to volunteer';
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function setCurrentYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = year;
  });
}

initArt();
initHeader();
initNavigation();
initForms();
initNewsletter();
initVolunteering();
initHero();
initReels();
initSlideIn();
initCounters();
initCountdown();
initEvents();
initTeam();
initSponsors();
setCurrentYear();
initRouter();
