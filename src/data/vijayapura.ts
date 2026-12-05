export type Monument = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  dateLabel: string;
  date: string;
  description: string;
  excerpt: string;
  mapUrl: string;
  image: string;
};

const monumentCatalog: readonly Monument[] = [
  {
    "id": 1,
    "slug": "shri-siddeshwar-temple",
    "name": "Shri Siddeshwar Temple",
    "tagline": "A Historic Landmark at the Heart of Vijayapura",
    "dateLabel": "Period",
    "date": "Historic temple; original establishment date not firmly documented.",
    "description": "Located in the heart of Vijayapura, Shri Siddeshwar Temple is among the city's most recognised cultural landmarks. The temple is associated with the annual Siddeshwar Jatra, a major traditional gathering that has remained part of Vijayapura's social calendar for generations. Its distinctive entrance, ornamental details and traditional architecture make it a recognisable feature of the cityscape. The surrounding streets become particularly lively during the annual festivities, reflecting the importance of the event in local community life. Beyond its religious association, the temple represents an enduring part of Vijayapura's cultural identity and living heritage.",
    "excerpt": "Located in the heart of Vijayapura, Shri Siddeshwar Temple is among the city's most recognised cultural landmarks.  The temple is associated with the annual Siddeshwar Jatra, a major traditional gathering that has remained part of Vijayapura's social calendar for generations.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Shri+Siddeshwar+Temple+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 2,
    "slug": "gol-gumbaz",
    "name": "Gol Gumbaz",
    "tagline": "The Giant Dome That Carries a Whisper Across the Hall",
    "dateLabel": "Construction",
    "date": "1626–1656 CE",
    "description": "Built as the mausoleum of Sultan Muhammad Adil Shah, Gol Gumbaz is one of the most extraordinary engineering achievements of medieval India. Its enormous dome, measuring approximately 38 metres in internal diameter, stands above a vast square chamber without conventional supporting pillars. The famous Whispering Gallery demonstrates remarkable acoustics, allowing faint sounds to travel across the interior and produce multiple echoes. Four imposing seven-storeyed corner towers provide access to the upper gallery. Completed during the seventeenth century, Gol Gumbaz remains the defining architectural landmark of Vijayapura.",
    "excerpt": "Built as the mausoleum of Sultan Muhammad Adil Shah, Gol Gumbaz is one of the most extraordinary engineering achievements of medieval India.  Its enormous dome, measuring approximately 38 metres in internal diameter, stands above a vast square chamber without conventional supporting pillars.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Gol+Gumbaz+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 3,
    "slug": "lakshmi-narasimha-temple-toravi",
    "name": "Lakshmi Narasimha Temple, Toravi",
    "tagline": "A Historic Temple Hidden Within a Cave-Like Setting",
    "dateLabel": "Period",
    "date": "Historic; precise construction date not firmly established.",
    "description": "Located approximately 10 kilometres from Vijayapura, Toravi is known for its distinctive Lakshmi Narasimha Temple. Unlike many conventional temple structures, the site is associated with a cave-like setting that gives it a particularly interesting architectural character. The temple forms part of the region's older settlement and cultural history, extending beyond the better-known Adil Shahi monuments. Its setting demonstrates how natural terrain influenced traditional sacred architecture in the Deccan. Toravi offers visitors an opportunity to discover a different aspect of Vijayapura's architectural landscape.",
    "excerpt": "Located approximately 10 kilometres from Vijayapura, Toravi is known for its distinctive Lakshmi Narasimha Temple.  Unlike many conventional temple structures, the site is associated with a cave-like setting that gives it a particularly interesting architectural character.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Lakshmi+Narasimha+Temple+Toravi+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 4,
    "slug": "ibrahim-rauza",
    "name": "Ibrahim Rauza",
    "tagline": "A Masterpiece of Symmetry, Stonework and Seventeenth-Century Design",
    "dateLabel": "Construction",
    "date": "Associated with 1626 CE; inscriptions also record 1633 CE.",
    "description": "Ibrahim Rauza is among the finest examples of Indo-Islamic architecture in southern India. The complex contains a mausoleum and a mosque standing opposite one another on a raised stone platform, creating an exceptionally balanced architectural composition. Slender minarets, decorative stone screens, hanging stone chains and intricate floral patterns reveal the extraordinary skill of its craftsmen. The monument is popularly associated with the architectural ideas that later appeared in the Taj Mahal. Surrounded by formal gardens, the complex offers a striking example of the artistic achievements of the Adil Shahi court.",
    "excerpt": "Ibrahim Rauza is among the finest examples of Indo-Islamic architecture in southern India.  The complex contains a mausoleum and a mosque standing opposite one another on a raised stone platform, creating an exceptionally balanced architectural composition.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Ibrahim+Rauza+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 5,
    "slug": "shivagiri",
    "name": "Shivagiri",
    "tagline": "An 85-Foot Monument That Defines Vijayapura's Modern Skyline",
    "dateLabel": "Period",
    "date": "Modern landmark; exact inauguration date not confirmed here.",
    "description": "Shivagiri is one of Vijayapura's most recognisable modern attractions, featuring an enormous 85-foot statue representing Shiva. Weighing approximately 1,500 tonnes, the sculpture is remarkable for its scale and engineering. Developed by the Patil Banakatti Charitable Trust, the surrounding complex includes landscaped areas and architectural features designed around the central monument. Its size makes it visible from considerable distances and has established it as a distinctive addition to the city's skyline. Shivagiri illustrates how monumental sculpture continues to contribute to Vijayapura's changing urban identity.",
    "excerpt": "Shivagiri is one of Vijayapura's most recognisable modern attractions, featuring an enormous 85-foot statue representing Shiva.  Weighing approximately 1,500 tonnes, the sculpture is remarkable for its scale and engineering.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Shivagiri+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 6,
    "slug": "bara-kaman",
    "name": "Bara Kaman",
    "tagline": "The Royal Monument That Was Never Completed",
    "dateLabel": "Construction",
    "date": "Begun around 1656 CE.",
    "description": "Bara Kaman is an extraordinary unfinished mausoleum commissioned during the reign of Ali Adil Shah II. The original design envisioned an immense structure with multiple levels of arches, potentially surpassing the scale of Gol Gumbaz. Construction began on a massive elevated platform measuring approximately 215 feet on each side, but the ambitious project was never completed. Today, the surviving dark basalt arches create an unforgettable architectural silhouette against the open sky. The monument remains a powerful reminder of royal ambition, remarkable engineering plans and an unfinished chapter of Vijayapura's history.",
    "excerpt": "Bara Kaman is an extraordinary unfinished mausoleum commissioned during the reign of Ali Adil Shah II.  The original design envisioned an immense structure with multiple levels of arches, potentially surpassing the scale of Gol Gumbaz.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bara+Kaman+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 7,
    "slug": "yalagureshwara-hanuman-temple-yalagur",
    "name": "Yalagureshwara Hanuman Temple, Yalagur",
    "tagline": "Sixteen Carved Pillars and a Legacy of Regional Craftsmanship",
    "dateLabel": "Period",
    "date": "Historic temple; original construction year unverified.",
    "description": "Situated in Yalagur village, the Yalagureshwara Temple is an important part of the cultural landscape of Vijayapura district. The site is noted in regional tourism records for its architectural features, including sixteen sculptured square pillars. These pillars are particularly interesting as examples of the decorative stonework found in traditional temple buildings across northern Karnataka. Yalagur also preserves longstanding regional festivals and community traditions. The temple provides an opportunity to explore the history and craftsmanship of the district beyond Vijayapura city.",
    "excerpt": "Situated in Yalagur village, the Yalagureshwara Temple is an important part of the cultural landscape of Vijayapura district.  The site is noted in regional tourism records for its architectural features, including sixteen sculptured square pillars.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Yalagureshwara+Hanuman+Temple+Yalagur+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 8,
    "slug": "malik-e-maidan-cannon",
    "name": "Malik-e-Maidan Cannon",
    "tagline": "A 55-Tonne Cannon That Once Dominated the Battlefield",
    "dateLabel": "Manufactured",
    "date": "1549 CE.",
    "description": "Malik-e-Maidan, meaning Monarch of the Plain, is one of the largest surviving medieval cannons in India. Cast in 1549 at Ahmednagar, this enormous gunmetal cannon weighs approximately 55 tonnes and measures around fourteen feet in length. Its most striking feature is the intricately shaped muzzle depicting a lion-like creature swallowing an elephant. Arabic and Persian inscriptions decorate its surface, reflecting the artistic craftsmanship involved in military manufacturing. Positioned on the historic Sherza Burj bastion, the cannon offers a fascinating glimpse into the technology and military history of the sixteenth-century Deccan.",
    "excerpt": "Malik-e-Maidan, meaning Monarch of the Plain, is one of the largest surviving medieval cannons in India.  Cast in 1549 at Ahmednagar, this enormous gunmetal cannon weighs approximately 55 tonnes and measures around fourteen feet in length.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Malik+e+Maidan+Cannon+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 9,
    "slug": "basaveshwara-temple-basavana-bagewadi",
    "name": "Basaveshwara Temple, Basavana Bagewadi",
    "tagline": "The Birthplace of a Thinker Who Shaped Twelfth-Century Karnataka",
    "dateLabel": "Historical association",
    "date": "Twelfth century CE; present temple's original construction date unconfirmed.",
    "description": "Basavana Bagewadi is historically recognised as the birthplace of Basavanna, the influential twelfth-century philosopher, poet and social reformer. His ideas on social equality, ethical living and the dignity of labour played an important role in Karnataka's intellectual history. The town's Basaveshwara Temple preserves this historical association and contains several traditional shrines and sculptures. Marble representations of Basavanna and his wife are also among its notable features. Located approximately 43 kilometres from Vijayapura, the town offers an opportunity to explore the region's philosophical and cultural past.",
    "excerpt": "Basavana Bagewadi is historically recognised as the birthplace of Basavanna, the influential twelfth-century philosopher, poet and social reformer.  His ideas on social equality, ethical living and the dignity of labour played an important role in Karnataka's intellectual history.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Basaveshwara+Temple+Basavana+Bagewadi+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 10,
    "slug": "gagan-mahal",
    "name": "Gagan Mahal",
    "tagline": "A Royal Palace That Witnessed the Rise and Fall of a Dynasty",
    "dateLabel": "Construction",
    "date": "Approximately 1561 CE.",
    "description": "Gagan Mahal was constructed during the reign of Ali Adil Shah I and served as both a royal residence and a formal audience hall. Its most remarkable architectural feature is a giant central arch spanning approximately 60 feet and 9 inches. The surviving structure stands within the historic citadel, where the rulers of Bijapur once maintained their administrative and residential buildings. The palace is also associated with events following the Mughal conquest of the city in 1686. Although much of the building is now roofless, its enormous arch continues to communicate the scale of the original royal complex.",
    "excerpt": "Gagan Mahal was constructed during the reign of Ali Adil Shah I and served as both a royal residence and a formal audience hall.  Its most remarkable architectural feature is a giant central arch spanning approximately 60 feet and 9 inches.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Gagan+Mahal+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 11,
    "slug": "someshwara-temple-ingaleshwar",
    "name": "Someshwara Temple, Ingaleshwar",
    "tagline": "Thirty-Six Carved Pillars from the Chalukyan Architectural Tradition",
    "dateLabel": "Period",
    "date": "Kalyana Chalukya era; approximately eleventh–twelfth centuries.",
    "description": "Ingaleshwar is home to an impressive collection of ancient temples associated with the architectural traditions of the Kalyana Chalukyas. Among them, Someshwara Temple is especially notable for its pillared hall containing thirty-six beautifully carved stone pillars. The detailed stonework demonstrates the geometric precision and sculptural techniques developed by craftsmen of medieval Karnataka. The temple is considered one of the principal monuments within the village's historic temple group. Its surviving architecture provides an opportunity to study the region's artistic traditions long before the Adil Shahi period.",
    "excerpt": "Ingaleshwar is home to an impressive collection of ancient temples associated with the architectural traditions of the Kalyana Chalukyas.  Among them, Someshwara Temple is especially notable for its pillared hall containing thirty-six beautifully carved stone pillars.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Someshwara+Temple+Ingaleshwar+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 12,
    "slug": "jama-masjid",
    "name": "Jama Masjid",
    "tagline": "A Sixteenth-Century Landmark of Scale, Geometry and Calligraphy",
    "dateLabel": "Construction",
    "date": "Initiated during the reign of Ali Adil Shah I, 1558–1580 CE.",
    "description": "Jama Masjid stands among the largest and most significant historic mosques in Vijayapura. Built during the sixteenth century, the monument is distinguished by its broad prayer hall, impressive arches and balanced architectural proportions. The interior floor contains approximately 2,250 marked spaces arranged in an organised geometric pattern. The western wall features an elaborately decorated mihrab with inscriptions executed in gilded calligraphy. Together, these elements illustrate how monumental scale, artistic decoration and precise spatial planning were combined in Adil Shahi architecture.",
    "excerpt": "Jama Masjid stands among the largest and most significant historic mosques in Vijayapura.  Built during the sixteenth century, the monument is distinguished by its broad prayer hall, impressive arches and balanced architectural proportions.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Jama+Masjid+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 13,
    "slug": "akka-nagamma-cave-temple-ingaleshwar",
    "name": "Akka Nagamma Cave Temple, Ingaleshwar",
    "tagline": "Ancient Rock-Cut Architecture Hidden Among the Hills",
    "dateLabel": "Period",
    "date": "Historic; precise excavation date unverified.",
    "description": "The Akka Nagamma Cave Temple is one of the two cave temples associated with the historic temple group of Ingaleshwar. Situated in a landscape of rocky hills, the site represents a different building tradition from the elaborate freestanding temples of the region. Rather than relying entirely on assembled masonry, cave architecture uses existing rock formations as part of the structure. The monument forms part of a wider group of eight traditional temples found around the village. Its location provides an interesting connection between natural geology, historic architecture and the settlement patterns of medieval Karnataka.",
    "excerpt": "The Akka Nagamma Cave Temple is one of the two cave temples associated with the historic temple group of Ingaleshwar.  Situated in a landscape of rocky hills, the site represents a different building tradition from the elaborate freestanding temples of the region.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Akka+Nagamma+Cave+Temple+Ingaleshwar+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 14,
    "slug": "upli-buruj",
    "name": "Upli Buruj",
    "tagline": "An Eighty-Foot Watchtower Built to Defend the Capital",
    "dateLabel": "Construction",
    "date": "Approximately 1584 CE.",
    "description": "Upli Buruj, also known as Haider Buruj, is a historic defensive watchtower constructed during the reign of Ibrahim Adil Shah II. Rising approximately eighty feet above its surroundings, the structure once formed part of Vijayapura's extensive military defence network. The tower is associated with Haider Khan, a military commander responsible for its construction. Its elevated position helped provide a wide view across the surrounding urban landscape. Today, Upli Buruj remains an interesting example of how military architecture was integrated into the planning of the Adil Shahi capital.",
    "excerpt": "Upli Buruj, also known as Haider Buruj, is a historic defensive watchtower constructed during the reign of Ibrahim Adil Shah II.  Rising approximately eighty feet above its surroundings, the structure once formed part of Vijayapura's extensive military defence network.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Upli+Buruj+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 15,
    "slug": "mahalakshmi-panchayat-temple",
    "name": "Mahalakshmi Panchayat Temple",
    "tagline": "A Traditional Landmark Within Vijayapura's Historic Streets",
    "dateLabel": "Period",
    "date": "Original establishment date not reliably documented.",
    "description": "Mahalakshmi Panchayat Temple, also locally referred to as Lakshmi Gudi, forms part of Vijayapura's traditional neighbourhood landscape. Unlike the city's monumental royal structures, temples such as this represent the smaller architectural spaces around which community life developed. Its traditional layout and local associations offer a glimpse into another aspect of the city's heritage. The temple's continued presence reflects the preservation of regional customs alongside changing urban surroundings. It is an example of how Vijayapura's history extends beyond its famous palaces, tombs and fortifications.",
    "excerpt": "Mahalakshmi Panchayat Temple, also locally referred to as Lakshmi Gudi, forms part of Vijayapura's traditional neighbourhood landscape.  Unlike the city's monumental royal structures, temples such as this represent the smaller architectural spaces around which community life developed.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Mahalakshmi+Panchayat+Temple+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 16,
    "slug": "mehtar-mahal",
    "name": "Mehtar Mahal",
    "tagline": "An Ornamental Gateway Where Every Stone Tells a Story",
    "dateLabel": "Period",
    "date": "Reign of Ibrahim Adil Shah II, 1580–1626 CE.",
    "description": "Mehtar Mahal is one of Vijayapura's most delicately ornamented architectural landmarks. Although modest in overall size, the historic gateway features elaborate stone carvings, decorative brackets and carefully designed arches. It originally formed an entrance to a mosque and garden complex, demonstrating the importance of gateways within medieval architectural planning. The level of detail achieved in its carved elements is particularly remarkable when viewed closely. Mehtar Mahal shows that the craftsmen of Bijapur were capable of creating extraordinary architectural beauty even on a relatively small scale.",
    "excerpt": "Mehtar Mahal is one of Vijayapura's most delicately ornamented architectural landmarks.  Although modest in overall size, the historic gateway features elaborate stone carvings, decorative brackets and carefully designed arches.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Mehtar+Mahal+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 17,
    "slug": "sahasraphani-parshwanatha-basadi",
    "name": "Sahasraphani Parshwanatha Basadi",
    "tagline": "An Ancient Sculpture Featuring 1,008 Interconnected Serpent Hoods",
    "dateLabel": "Period",
    "date": "Sculpture traditionally estimated at around 1,500 years old; present temple's establishment date unverified.",
    "description": "Located on the outskirts of Vijayapura, Sahasraphani Parshwanatha Basadi is recognised for an extraordinary black-stone Jain sculpture. The figure is surrounded by 1,008 intricately carved serpent hoods, forming an unusually complex sculptural composition. A remarkable feature is the network of small interconnected channels incorporated into the sculpture, demonstrating specialised technical craftsmanship. According to regional historical accounts, the sculpture remained concealed for an extended period before being rediscovered during the twentieth century. The site offers an intriguing combination of ancient stone artistry, traditional engineering and regional history.",
    "excerpt": "Located on the outskirts of Vijayapura, Sahasraphani Parshwanatha Basadi is recognised for an extraordinary black-stone Jain sculpture.  The figure is surrounded by 1,008 intricately carved serpent hoods, forming an unusually complex sculptural composition.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sahasraphani+Parshwanatha+Basadi+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 18,
    "slug": "taj-bawdi",
    "name": "Taj Bawdi",
    "tagline": "A Monumental Stepwell Built for a Royal Queen",
    "dateLabel": "Construction",
    "date": "Approximately 1620 CE.",
    "description": "Taj Bawdi is a remarkable historic water reservoir commissioned by Ibrahim Adil Shah II in honour of Queen Taj Sultana. Measuring approximately 223 feet across and 52 feet deep, the structure demonstrates the enormous scale of public water infrastructure developed during the Adil Shahi period. Its impressive entrance arch opens towards broad stone steps descending to the reservoir. The original layout also included architectural spaces overlooking the water, combining practical engineering with ornamental design. Taj Bawdi remains an important reminder of how water conservation shaped the development of medieval Vijayapura.",
    "excerpt": "Taj Bawdi is a remarkable historic water reservoir commissioned by Ibrahim Adil Shah II in honour of Queen Taj Sultana.  Measuring approximately 223 feet across and 52 feet deep, the structure demonstrates the enormous scale of public water infrastructure developed during the Adil Shahi period.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Taj+Bawdi+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 19,
    "slug": "dattatreya-temple-chattarki",
    "name": "Dattatreya Temple, Chattarki",
    "tagline": "A Twelfth-Century Temple Preserving Western Chalukyan Craftsmanship",
    "dateLabel": "Construction",
    "date": "Approximately twelfth century CE.",
    "description": "Located in Chattarki village, this ancient temple is a protected monument associated with Western Chalukyan architecture. Archaeological records date the structure to approximately the twelfth century, making it significantly older than many of Vijayapura's famous royal monuments. Its layout includes a central shrine, vestibule, enclosed pillared hall and three entrance porches. The Archaeological Survey of India notes that the present Dattatreya image was probably introduced at a later stage, offering an interesting insight into the building's evolving history. The monument provides a valuable example of medieval temple planning and construction techniques.",
    "excerpt": "Located in Chattarki village, this ancient temple is a protected monument associated with Western Chalukyan architecture.  Archaeological records date the structure to approximately the twelfth century, making it significantly older than many of Vijayapura's famous royal monuments.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Dattatreya+Temple+Chattarki+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 20,
    "slug": "asar-mahal",
    "name": "Asar Mahal",
    "tagline": "A Seventeenth-Century Palace That Once Served as a Court of Justice",
    "dateLabel": "Construction",
    "date": "Approximately 1646 CE.",
    "description": "Asar Mahal was constructed during the reign of Muhammad Adil Shah and originally functioned as an important royal hall of justice. The building features a large hall supported by impressive wooden pillars, with historic decorative paintings on its walls and ceilings. A rectangular water tank in front adds to the distinctive appearance of the complex. Over time, the building acquired additional historical and religious associations, reflecting changes in its use. The surviving structure provides a fascinating glimpse into the administrative, artistic and architectural life of the Adil Shahi capital.",
    "excerpt": "Asar Mahal was constructed during the reign of Muhammad Adil Shah and originally functioned as an important royal hall of justice.  The building features a large hall supported by impressive wooden pillars, with historic decorative paintings on its walls and ceilings.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Asar+Mahal+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 21,
    "slug": "siddeshwara-cave-temple-ingaleshwar",
    "name": "Siddeshwara Cave Temple, Ingaleshwar",
    "tagline": "A Rock-Cut Landmark from the Region's Early Architectural Past",
    "dateLabel": "Period",
    "date": "Historic temple group; exact excavation date unconfirmed.",
    "description": "The Siddeshwara Cave Temple forms part of Ingaleshwar's collection of eight historic temples, two of which are cave structures. Situated in a rocky landscape, the monument demonstrates how builders incorporated natural formations into traditional architectural designs. The cave setting creates an interesting contrast with the nearby Someshwara Temple, which is known for its freestanding stone pillars. Together, these structures illustrate the different construction approaches used in the region over time. The site is particularly interesting for visitors studying the relationship between geography, settlement history and traditional architecture.",
    "excerpt": "The Siddeshwara Cave Temple forms part of Ingaleshwar's collection of eight historic temples, two of which are cave structures.  Situated in a rocky landscape, the monument demonstrates how builders incorporated natural formations into traditional architectural designs.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Siddeshwara+Cave+Temple+Ingaleshwar+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 22,
    "slug": "bijapur-fort",
    "name": "Bijapur Fort",
    "tagline": "The Fortifications That Guarded One of the Deccan's Great Capitals",
    "dateLabel": "Major development",
    "date": "Adil Shahi period, particularly the sixteenth–seventeenth centuries.",
    "description": "The historic fortifications of Bijapur once protected one of the most influential political centres in the Deccan. Constructed and strengthened over successive reigns, the defensive system included formidable stone walls, imposing bastions, gateways and a protected inner citadel. The city occupied relatively open terrain, making strong artificial defences especially important. Within the fortified enclosure stood royal residences, administrative halls and other buildings connected with court life. The surviving sections of the fort reveal how military planning and urban development were closely linked in medieval Vijayapura.",
    "excerpt": "The historic fortifications of Bijapur once protected one of the most influential political centres in the Deccan.  Constructed and strengthened over successive reigns, the defensive system included formidable stone walls, imposing bastions, gateways and a protected inner citadel.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bijapur+Fort+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 23,
    "slug": "gajanan-temple",
    "name": "Gajanan Temple",
    "tagline": "A Familiar Landmark in Vijayapura's Urban Heritage",
    "dateLabel": "Period",
    "date": "Establishment date not reliably documented.",
    "description": "Gajanan Temple is among the landmarks specifically identified by the Vijayapura District Administration in its description of the city's attractions. The temple forms part of the local architectural and cultural landscape, alongside the much larger monuments for which Vijayapura is internationally known. Its importance is connected with the continuity of neighbourhood traditions and community gatherings. Such sites illustrate how a historic city preserves both monumental architecture and everyday cultural spaces. Gajanan Temple contributes to the broader picture of Vijayapura as a place shaped by several historical and social traditions.",
    "excerpt": "Gajanan Temple is among the landmarks specifically identified by the Vijayapura District Administration in its description of the city's attractions.  The temple forms part of the local architectural and cultural landscape, alongside the much larger monuments for which Vijayapura is internationally known.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Gajanan+Temple+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 24,
    "slug": "chand-bawdi",
    "name": "Chand Bawdi",
    "tagline": "A Sixteenth-Century Reservoir Named After Chand Bibi",
    "dateLabel": "Construction",
    "date": "Approximately 1579 CE.",
    "description": "Chand Bawdi is a historic water-storage structure associated with Ali Adil Shah I and named in honour of Chand Bibi. Constructed during the sixteenth century, it formed part of a wider network of wells, reservoirs and water-supply systems developed to serve the growing capital. Such structures were particularly important in the relatively dry climate of northern Karnataka. The reservoir reflects the practical engineering knowledge of builders who had to manage water availability throughout the year. Chand Bawdi offers a fascinating reminder that some of Vijayapura's greatest historical achievements were found beneath the city's grand architectural skyline.",
    "excerpt": "Chand Bawdi is a historic water-storage structure associated with Ali Adil Shah I and named in honour of Chand Bibi.  Constructed during the sixteenth century, it formed part of a wider network of wells, reservoirs and water-supply systems developed to serve the growing capital.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Chand+Bawdi+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 25,
    "slug": "jod-gumbaz",
    "name": "Jod Gumbaz",
    "tagline": "Two Historic Domes Preserving the Stories of a Changing Empire",
    "dateLabel": "Period",
    "date": "Late seventeenth century; often dated to approximately 1687 CE.",
    "description": "Jod Gumbaz is recognised for its distinctive pair of domed structures, which stand together as an example of Bijapur's funerary architecture. The monuments are associated with historical figures from the period of political conflict between the Adil Shahi kingdom and the expanding Mughal Empire. Their architectural design reflects the continued importance of domed tombs in the region during the seventeenth century. The twin composition gives the site a recognisable silhouette quite different from the vast single dome of Gol Gumbaz. Jod Gumbaz offers an interesting perspective on the later chapters of the city's medieval history.",
    "excerpt": "Jod Gumbaz is recognised for its distinctive pair of domed structures, which stand together as an example of Bijapur's funerary architecture.  The monuments are associated with historical figures from the period of political conflict between the Adil Shahi kingdom and the expanding Mughal Empire.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Jod+Gumbaz+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 26,
    "slug": "kapileshwar-temple",
    "name": "Kapileshwar Temple",
    "tagline": "A Traditional Landmark Connected to Vijayapura's Cultural Calendar",
    "dateLabel": "Period",
    "date": "Original establishment date not firmly documented.",
    "description": "Kapileshwar Temple is part of Vijayapura's established network of traditional religious and community landmarks. The site is mentioned in accounts of the city's annual Siddeshwara fair, when surrounding buildings and streets become part of the festive urban landscape. Its local importance reflects the close relationship between historic institutions and the development of neighbourhood traditions. Unlike Vijayapura's famous royal monuments, the temple represents a more intimate element of the city's built environment. It adds another dimension to the architectural and social history preserved within the old city.",
    "excerpt": "Kapileshwar Temple is part of Vijayapura's established network of traditional religious and community landmarks.  The site is mentioned in accounts of the city's annual Siddeshwara fair, when surrounding buildings and streets become part of the festive urban landscape.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kapileshwar+Temple+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 27,
    "slug": "archaeological-museum-gol-gumbaz",
    "name": "Archaeological Museum, Gol Gumbaz",
    "tagline": "A Museum Where More Than 1,600 Artefacts Preserve the Past",
    "dateLabel": "Established",
    "date": "1892; taken over by ASI in 1962.",
    "description": "Located within the Gol Gumbaz complex, Vijayapura Archaeological Museum is housed in a historic building known as the Naqquar Khana, or Trumpet House, dating to 1631 CE. The museum began as a small collection in 1892 and gradually developed into an important centre for preserving regional antiquities. Today, its collection includes approximately 1,619 objects, ranging from inscriptions and sculptures to historical weapons, manuscripts, coins and decorative artefacts. Exhibits represent different periods and communities, with inscriptions in Kannada, Sanskrit, Persian and Arabic. The museum provides a valuable introduction to the artistic, political and cultural history of Vijayapura and the wider Deccan.",
    "excerpt": "Located within the Gol Gumbaz complex, Vijayapura Archaeological Museum is housed in a historic building known as the Naqquar Khana, or Trumpet House, dating to 1631 CE.  The museum began as a small collection in 1892 and gradually developed into an important centre for preserving regional antiquities.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Archaeological+Museum+Gol+Gumbaz+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 28,
    "slug": "anand-mahal",
    "name": "Anand Mahal",
    "tagline": "A Royal Palace Once Used for Courtly Music and Entertainment",
    "dateLabel": "Construction",
    "date": "Approximately 1589 CE.",
    "description": "Anand Mahal was built during the reign of Ibrahim Adil Shah II, a ruler known for his interest in music, literature and the arts. The two-storeyed building formed part of the larger royal complex near Gagan Mahal and was associated with courtly entertainment and performances. Its architectural features include an elevated front platform accessed by broad stairways on either side. Decorative elements and the surviving layout provide clues to the building's original appearance and function. Anand Mahal reveals a different side of the Adil Shahi court, where artistic activity was an important part of palace life.",
    "excerpt": "Anand Mahal was built during the reign of Ibrahim Adil Shah II, a ruler known for his interest in music, literature and the arts.  The two-storeyed building formed part of the larger royal complex near Gagan Mahal and was associated with courtly entertainment and performances.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Anand+Mahal+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 29,
    "slug": "rama-mandira-vijayapura",
    "name": "Rama Mandira, Vijayapura",
    "tagline": "A Traditional Temple Within the City's Diverse Historic Landscape",
    "dateLabel": "Period",
    "date": "Establishment date not reliably documented.",
    "description": "Rama Mandira is included among the traditional landmarks identified in Karnataka Tourism's wider inventory of Vijayapura attractions. The temple represents part of the city's local cultural heritage beyond the famous royal complexes and monumental architecture. Smaller neighbourhood temples have historically served as gathering spaces and recognisable points within developing settlements. Such places are important for understanding how community life continued alongside major political changes. Rama Mandira offers another perspective on the layered cultural landscape that distinguishes Vijayapura from many other historic cities.",
    "excerpt": "Rama Mandira is included among the traditional landmarks identified in Karnataka Tourism's wider inventory of Vijayapura attractions.  The temple represents part of the city's local cultural heritage beyond the famous royal complexes and monumental architecture.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Rama+Mandira+Vijayapura+Bijapur+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 30,
    "slug": "almatti-dam",
    "name": "Almatti Dam",
    "tagline": "A Modern Engineering Landmark Across the Krishna River",
    "dateLabel": "Completed",
    "date": "July 2005.",
    "description": "Almatti Dam, officially known as the Lal Bahadur Shastri Dam, is one of the important modern infrastructure projects of northern Karnataka. Built across the Krishna River, it forms a major component of the Upper Krishna Project, supporting irrigation and hydroelectric power generation. Beyond its engineering significance, the surrounding area has developed into a popular recreational destination featuring landscaped gardens, water features and scenic viewpoints. The extensive reservoir creates a striking landscape that changes with seasonal water levels. Located approximately 60 kilometres from Vijayapura, Almatti offers an interesting contrast to the district's centuries-old architectural monuments.",
    "excerpt": "Almatti Dam, officially known as the Lal Bahadur Shastri Dam, is one of the important modern infrastructure projects of northern Karnataka.  Built across the Krishna River, it forms a major component of the Upper Krishna Project, supporting irrigation and hydroelectric power generation.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Almatti+Dam+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 31,
    "slug": "shri-mallayya-temple-devara-hippargi",
    "name": "Shri Mallayya Temple, Devara Hippargi",
    "tagline": "A Regional Heritage Site Known for Its Longstanding Annual Fair",
    "dateLabel": "Period",
    "date": "Traditional temple; original construction date unverified.",
    "description": "Devara Hippargi is a historic settlement in Vijayapura district, known for the Shri Mallayya Temple and its annual Ravutaraya-Mallayya Jatrotsava. The event is documented by the Ministry of Tourism and forms part of the region's longstanding cultural calendar. The temple and surrounding settlement provide insights into the importance of community institutions in rural Karnataka. Seasonal gatherings and local traditions have helped maintain the site's cultural identity across generations. Devara Hippargi offers visitors an opportunity to experience the district's rural heritage beyond the large architectural monuments of Vijayapura city.",
    "excerpt": "Devara Hippargi is a historic settlement in Vijayapura district, known for the Shri Mallayya Temple and its annual Ravutaraya-Mallayya Jatrotsava.  The event is documented by the Ministry of Tourism and forms part of the region's longstanding cultural calendar.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Shri+Mallayya+Temple+Devara+Hippargi+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 32,
    "slug": "sangeet-mahal-navarasapura",
    "name": "Sangeet Mahal, Navarasapura",
    "tagline": "The Remains of a Royal Cultural Centre Dedicated to Music",
    "dateLabel": "Period",
    "date": "Late sixteenth–early seventeenth century.",
    "description": "Located near Toravi, Sangeet Mahal formed part of Navarasapura, a royal cultural settlement associated with Ibrahim Adil Shah II. The ruler was an accomplished musician and a significant patron of poetry, painting and performing arts. Navarasapura was developed as a centre for artistic activity, where music and courtly entertainment held an important place. The surviving monument recalls a period when Vijayapura attracted artists and intellectuals from different parts of the Deccan and beyond. Sangeet Mahal is an important reminder that the city's historical achievements extended beyond warfare and monumental construction into literature and the performing arts.",
    "excerpt": "Located near Toravi, Sangeet Mahal formed part of Navarasapura, a royal cultural settlement associated with Ibrahim Adil Shah II.  The ruler was an accomplished musician and a significant patron of poetry, painting and performing arts.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Sangeet+Mahal+Navarasapura+Vijayapura",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 33,
    "slug": "parameshwara-temple-vijayapura",
    "name": "Parameshwara Temple, Vijayapura",
    "tagline": "A Lesser-Known Landmark in the City's Temple Heritage",
    "dateLabel": "Period",
    "date": "Original construction date not reliably established.",
    "description": "Parameshwara Temple is recorded among the historic and traditional places of interest identified in Karnataka Tourism's inventory of Vijayapura. It represents another aspect of the architectural landscape that developed alongside the city's fortifications, palaces and mosques. While the better-known monuments document royal patronage, smaller temple sites help illustrate the continuity of local settlement traditions. Their presence contributes to a more complete understanding of the region's cultural history. Parameshwara Temple is particularly relevant to visitors interested in discovering Vijayapura beyond its most frequently photographed attractions.",
    "excerpt": "Parameshwara Temple is recorded among the historic and traditional places of interest identified in Karnataka Tourism's inventory of Vijayapura.  It represents another aspect of the architectural landscape that developed alongside the city's fortifications, palaces and mosques.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Parameshwara+Temple+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 34,
    "slug": "kumatagi-water-pavilions",
    "name": "Kumatagi Water Pavilions",
    "tagline": "Seventeenth-Century Summer Retreats with Ingenious Cooling Systems",
    "dateLabel": "Period",
    "date": "Adil Shahi era; associated with seventeenth-century development.",
    "description": "The historic water pavilions at Kumatagi are among the most intriguing lesser-known monuments of Vijayapura district. Built near a large artificial lake, the structures formed part of a recreational complex used by members of the Adil Shahi court. Their design incorporated elevated water storage and circulation systems that could help create cooling effects during the region's intense summers. Some surviving walls retain traces of decorative paintings, offering rare glimpses into the artistic character of these royal retreats. The site provides a fascinating example of how landscape, water engineering and architecture were combined centuries before modern climate-control technology.",
    "excerpt": "The historic water pavilions at Kumatagi are among the most intriguing lesser-known monuments of Vijayapura district.  Built near a large artificial lake, the structures formed part of a recreational complex used by members of the Adil Shahi court.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kumatagi+Water+Pavilions+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  },
  {
    "id": 35,
    "slug": "muddebihal-historic-temples-and-fort",
    "name": "Muddebihal Historic Temples & Fort",
    "tagline": "A Town Where Historic Fortifications Meet Traditional Architecture",
    "dateLabel": "Period",
    "date": "Historic monuments from different periods; no single establishment date.",
    "description": "Muddebihal is an important town in Vijayapura district with a collection of traditional temples and remains of an older fort. Regional tourism records identify several historic religious structures associated with different local traditions, including temples connected with Shiva, Hanuman, Dattatreya and other figures. The surviving fort remains provide evidence of the area's defensive and settlement history. Together, these landmarks reflect the gradual development of the town across different political and cultural periods. Muddebihal is an interesting destination for visitors who want to explore the less-publicised historical landscapes of northern Karnataka.",
    "excerpt": "Muddebihal is an important town in Vijayapura district with a collection of traditional temples and remains of an older fort.  Regional tourism records identify several historic religious structures associated with different local traditions, including temples connected with Shiva, Hanuman, Dattatreya and other figures.",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Muddebihal+Fort+Temples+Vijayapura+Karnataka",
    "image": "/images/vijayapura/explore-vijayapura-hero.png"
  }
];

export const monuments = monumentCatalog.filter(({ id }) => id !== 23);

export function getMonument(slug: string) {
  return monuments.find((monument) => monument.slug === slug);
}

