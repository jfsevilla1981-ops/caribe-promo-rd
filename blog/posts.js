/* =====================================================================
   ENTRADAS DEL BLOG
   Para publicar una entrada nueva, copia uno de los bloques { ... },
   pégalo arriba del todo de la lista y cambia sus datos.
   - slug: la dirección de la entrada (sin espacios ni acentos)
   - fecha: AAAA-MM-DD   - cat: islas | aventura | naturaleza | cultura | noticias | consejos
   - img: foto en la carpeta img/ (o una dirección https://)
   - destacado: true para que salga grande arriba del blog
   - es / en: título (t), resumen (r) y texto (x). Francés, polaco, ruso y portugués van en traducciones.js
   En el texto: "## " = subtítulo, "- " = viñeta, **negrita**, *cursiva*,
   una línea en blanco separa párrafos.
   Después de editar: node herramientas/generar-idiomas.mjs (crea la página de cada artículo en cada idioma).
   ===================================================================== */
window.BLOG_POSTS = [

{ slug:"altos-de-chavon-la-romana", fecha:"2026-12-18", cat:"cultura", img:"/img/chavon1.webp", min:7, destacado:true,
  es:{ t:"Altos de Chavón y La Romana: un pueblo de piedra sobre el río Chavón",
       r:"Un pueblito mediterráneo del siglo XVI… construido en 1976 por artesanos dominicanos, asomado a un acantilado sobre el río Chavón.",
       x:`¡Hola, viajeros! Hoy les quiero presentar un lugar que siempre sorprende a quien llega por primera vez: Altos de Chavón, en La Romana. Imaginen un pueblito mediterráneo del siglo XVI, con calles empedradas, faroles de hierro, arcos de piedra y una iglesia en la plaza… pero en pleno Caribe dominicano, asomado a un acantilado sobre el río Chavón.

## ¿Dónde está?
Altos de Chavón está en la provincia de La Romana, dentro del complejo de Casa de Campo. Desde Punta Cana y Bávaro el viaje por carretera toma alrededor de hora y media. El pueblo se levanta sobre una meseta de piedra caliza, a unos 100 metros por encima del río Chavón.

La idea nació en 1976, de la mano del empresario Charles Bluhdorn y del escenógrafo italiano Roberto Copa, junto al arquitecto dominicano José Antonio Caro. Cada detalle lo hicieron a mano artesanos locales: canteros, herreros, carpinteros y ceramistas. No es una ruina restaurada, es una obra de artesanía que se volvió centro cultural.

## ¿Cómo es el día?
Tomamos la carretera hacia el sur y, ya cerca de La Romana, el paisaje cambió a campos de caña de azúcar. Al llegar, un portal de piedra y, detrás, calles estrechas que invitan a caminar despacio. Recorrimos la plaza, entramos a la iglesia, visitamos el museo, subimos al anfiteatro y terminamos en el mirador sobre el río, que para mí es el mejor momento de la visita.

Muchas excursiones combinan Altos de Chavón con la ciudad de La Romana, una fábrica de cigarros, la marina de Casa de Campo o un paseo por el río. Revisen bien qué incluye la suya.

## Momentos destacados
- **Iglesia de San Estanislao.** Inaugurada en 1979, homenaje al papa Juan Pablo II. Pequeña, preciosa y muy solicitada para bodas.
- **Anfiteatro de 5.000 asientos.** De estilo griego, se inauguró en 1982 con un concierto en el que participó Frank Sinatra.
- **Museo Arqueológico Regional.** Una de las colecciones más completas del país sobre la cultura taína.
- **Mirador del río Chavón.** El cañón entre paredes verdes; en sus orillas se filmaron escenas de *Apocalypse Now*.
- **Arte y diseño.** La Escuela de Diseño de Altos de Chavón, afiliada a Parsons de Nueva York, y talleres de cerámica y tejido.

## Consejos de Juansito
- Zapatos cómodos: el empedrado es bonito, pero exigente con las sandalias.
- Protector solar, gorra y agua.
- Los huéspedes de Casa de Campo entran gratis; los visitantes externos pagan entrada. Confírmenlo antes de ir.
- No se salten el museo: en media hora entenderán mucho mejor la historia taína.
- Al atardecer el pueblo se ilumina con una luz dorada: es el momento más romántico.

## ¿Vale la pena?
Sí. No es una excursión de playa ni de adrenalina; es un día de paseo, historia, arte y vistas. Un pueblo que parece europeo, hecho por manos dominicanas, con vistas que solo podían estar aquí. ¡Nos vemos en el próximo viaje!`},
  en:{ t:"Altos de Chavón & La Romana: A Stone Village Above the Chavón River",
       r:"A 16th-century Mediterranean village… built in 1976 by Dominican artisans, perched on a cliff above the Chavón River.",
       x:`Hello, travelers! Today I want to introduce you to a place that surprises everyone the first time: Altos de Chavón, in La Romana. Picture a 16th-century Mediterranean village with cobblestone lanes, wrought-iron lanterns, stone arches and a church on the square… right in the Dominican Caribbean, perched on a cliff above the Chavón River.

## Where is it?
Altos de Chavón sits in La Romana province, inside the Casa de Campo resort, about an hour and a half by road from Punta Cana and Bávaro. The village stands on a limestone plateau roughly 100 meters above the river.

The idea was born in 1976, from industrialist Charles Bluhdorn and Italian set designer Roberto Copa, working with Dominican architect José Antonio Caro. Every detail was handmade by local stonecutters, blacksmiths, carpenters and ceramicists. It is not a restored ruin; it is a work of craftsmanship that became a cultural center.

## What is the day like?
We drove south through sugarcane fields. At the village, a stone gateway opens onto narrow streets that make you slow down. We walked the square, stepped into the church, visited the museum, climbed to the amphitheater and finished at the river lookout, the best moment of the visit.

Many tours combine the village with La Romana town, a cigar factory, the Casa de Campo marina or a river ride. Check what yours includes.

## Highlights
- **St. Stanislaus Church.** Opened in 1979 as a tribute to Pope John Paul II; a favorite for weddings.
- **The 5,000-seat amphitheater.** Greek-style, opened in 1982 with a concert featuring Frank Sinatra.
- **Regional Archaeological Museum.** One of the country's most complete Taíno collections.
- **Chavón River lookout.** A green gorge where scenes from *Apocalypse Now* were filmed.
- **Art and design.** The Altos de Chavón School of Design, affiliated with Parsons in New York.

## Juansito's tips
- Comfortable shoes: the cobblestones are hard on sandals.
- Sunscreen, a hat and water.
- Casa de Campo guests enter free; outside visitors pay a fee. Confirm before you go.
- Don't skip the museum.
- At sunset the village glows golden: the most romantic time.

## Is it worth it?
Yes. It is a day of strolling, history, art and views: a village that looks European, made by Dominican hands, with views that could only be here. See you on the next trip!`}},

{ slug:"hoyo-azul-scape-park-cap-cana", fecha:"2026-12-11", cat:"aventura", img:"img/hoyo-azul.webp", min:6,
  es:{ t:"Hoyo Azul / Scape Park: un cenote turquesa al pie del Farallón de Cap Cana",
       r:"Selva, cuevas, tirolinas y un baño de agua dulce en un cenote que parece retocado con filtro, a minutos del aeropuerto.",
       x:`¡Hola, viajeros! Hoy les quiero presentar uno de esos lugares que parecen retocados con filtro, pero que son así de verdad: el Hoyo Azul, un cenote de agua turquesa al pie de un acantilado de piedra caliza, dentro de Scape Park, en Cap Cana.

## Dónde está
En la zona sur de Cap Cana, dentro del parque ecoturístico Scape Park, justo debajo del Farallón. Está a pocos minutos del aeropuerto de Punta Cana y a una media hora en carro desde Bávaro. Lo más cómodo es el traslado del parque o una excursión con recogida en el hotel.

## Cómo es el día
Llegar por la mañana tiene premio: hay menos gente y la luz entra mejor sobre el agua. Scape Park es un recorrido por la selva con varias paradas: tirolinas sobre el Farallón, cuevas con estalactitas, una ruta cultural taína y, como gran final, el Hoyo Azul. Para llegar al cenote se caminan unos 15 minutos por un sendero con escaleras y plataformas de madera.

## Momentos destacados
- **El primer vistazo.** Agua transparente de un azul cobalto intenso, gracias a una haloclina, con la pared de caliza de unos 75 metros encima.
- **El baño.** Agua fresca de manantial; nadar mirando la pared de roca es de esos momentos que uno quiere guardar.
- **Las tirolinas.** El circuito Zip Line Eco Splash cruza el acantilado y algunas líneas terminan en un chapuzón.
- **Las cuevas.** La Cueva de Las Ondas, con pasarelas, estalactitas iluminadas y una poza ceremonial taína.

## Consejos de Juansito
- Vayan temprano: las atracciones cierran antes que el parque.
- Calzado con agarre: hay escaleras y piedra mojada.
- Traje de baño puesto desde el hotel y funda impermeable para el móvil.
- Repelente y agua: es selva.
- Algunas actividades tienen edad, estatura y peso mínimos. No es accesible para sillas de ruedas ni coches de bebé.

## ¿Vale la pena?
Para mí, sí, y mucho. Es ideal en familia o si buscan aventura sin irse lejos de Punta Cana. Salí de allí con la sensación de haber estado en otro planeta… ¡y estaba a minutos del aeropuerto!`},
  en:{ t:"Hoyo Azul & Scape Park: A Turquoise Cenote at the Foot of Cap Cana's Cliff",
       r:"Jungle, caves, ziplines and a freshwater swim in a cenote so blue it looks filtered, minutes from the airport.",
       x:`Hello, travelers! Today I want to introduce you to one of those places that looks filtered but is really that blue: Hoyo Azul, a turquoise cenote at the foot of a limestone cliff inside Scape Park, in Cap Cana.

## Where it is
In the south of Cap Cana, inside the Scape Park eco-adventure park, right below the Farallón cliff. It is minutes from Punta Cana International Airport and about half an hour from Bávaro. The easiest way in is the park's transfer or a tour with hotel pickup.

## What the day is like
Arriving in the morning pays off: fewer people and better light on the water. Scape Park is a jungle route with several stops: ziplines over the cliff, stalactite caves, a Taíno culture trail and, as the grand finale, Hoyo Azul, reached by a 15-minute trail with steps and boardwalks.

## Highlights
- **The first look.** Crystal-clear, deep cobalt water thanks to a halocline, under a 75-meter limestone wall.
- **The swim.** Cool spring water; floating there looking up at the rock is a moment to keep.
- **The ziplines.** The Zip Line Eco Splash circuit crosses the cliff, and some lines end with a splash.
- **The caves.** Las Ondas Cave, with walkways, lit stalactites and a Taíno ceremonial pool.

## Juansito's tips
- Go early: attractions close before the park does.
- Shoes with grip for wet stone and stairs.
- Swimsuit on from the hotel, and a waterproof phone pouch.
- Bug spray and water: it's jungle.
- Some activities have age, height and weight limits. Not suitable for wheelchairs or strollers.

## Is it worth it?
For me, absolutely. Perfect for families or anyone who wants adventure close to Punta Cana. I left feeling like I'd been on another planet, only minutes from the airport!`}},

{ slug:"santo-domingo-colonial", fecha:"2026-12-08", cat:"cultura", img:"/img/zona0.webp", min:7,
  es:{ t:"Santo Domingo colonial: un día entre cinco siglos de historia",
       r:"La primera catedral de América, la calle más antigua del Nuevo Mundo y Los Tres Ojos, en un día desde Punta Cana.",
       x:`¡Hola, viajeros! Hoy les quiero presentar una excursión distinta: un día en la Ciudad Colonial de Santo Domingo. Aquí no hay arena ni snorkel, pero sí calles de piedra, fortalezas, iglesias de cinco siglos y muchísima historia.

## ¿Dónde está?
La Zona Colonial es el casco histórico de la capital, a orillas del río Ozama, donde desemboca en el mar Caribe. La ciudad se fundó en 1502 y en 1990 la UNESCO la declaró Patrimonio de la Humanidad. Desde Bávaro y Punta Cana es un día completo: las excursiones duran entre 9 y 11 horas con recogida en el hotel.

## ¿Cómo es el día?
Muchos tours paran primero en el Parque Nacional Los Tres Ojos: lagunas dentro de cuevas de piedra caliza con aguas de un color increíble. Luego se cruza el río y empieza el recorrido a pie por las calles empedradas, con pausa para almorzar.

## Momentos destacados
- **Catedral Primada de América.** Santa María la Menor, frente al Parque Colón: uno baja la voz sin que nadie se lo pida.
- **Parque Colón.** La plaza central, con la estatua de Colón y la catedral de fondo.
- **Calle Las Damas.** La calle empedrada más antigua del Nuevo Mundo, con la Fortaleza Ozama y el Panteón Nacional.
- **Alcázar de Colón y Plaza de España.** La residencia de Diego Colón, hacia 1510, hoy museo, con vistas al Ozama.
- **Las ruinas.** El Monasterio de San Francisco y el Hospital San Nicolás de Bari, el más antiguo de América.

## Consejos de Juansito
- Zapatos cómodos: casi todo es a pie sobre piedra.
- Para la catedral, hombros cubiertos y sin ropa de playa.
- Agua, gorra y protector solar.
- En la Zona Colonial encontrarán ámbar y larimar, la piedra azul que solo existe en República Dominicana. Compren en tiendas establecidas.

## ¿Vale la pena?
Sí, y mucho. Es cansado por la distancia, pero caminar por la calle más antigua de América y entrar a su primera catedral no se olvida. ¡Nos vemos en la próxima aventura!`},
  en:{ t:"Colonial Santo Domingo: A Day Among Five Centuries of History",
       r:"The first cathedral of the Americas, the New World's oldest street and Los Tres Ojos, on a day trip from Punta Cana.",
       x:`Hello, travelers! Today, something different: a day in the Colonial City of Santo Domingo. No sand or snorkeling, but cobblestone streets, fortresses, five-century-old churches and so much history.

## Where is it?
The Colonial Zone is the capital's historic center, on the Ozama River where it meets the Caribbean. Founded in 1502, it became a UNESCO World Heritage Site in 1990. From Bávaro and Punta Cana it's a full day: tours last 9 to 11 hours with hotel pickup.

## What is the day like?
Many tours first stop at Los Tres Ojos National Park: lagoons inside limestone caves with incredible colors. Then you cross the river for a guided walk through the cobblestone streets, with a lunch break.

## Highlights
- **The First Cathedral of the Americas.** Santa María la Menor, facing Parque Colón.
- **Parque Colón.** The main square, with the Columbus statue and the cathedral behind it.
- **Calle Las Damas.** The oldest paved street in the New World, with the Ozama Fortress and the National Pantheon.
- **Alcázar de Colón and Plaza de España.** Diego Columbus's residence, built around 1510, now a museum.
- **The ruins.** The San Francisco Monastery and San Nicolás de Bari, the oldest hospital in the Americas.

## Juansito's tips
- Comfortable shoes: nearly all of it is on foot.
- Cover your shoulders for the cathedral.
- Water, a cap and sunscreen.
- Look for amber and larimar, the blue stone found only in the Dominican Republic. Buy from established shops.

## Is it worth it?
Absolutely. The distance is tiring, but walking the oldest street in the Americas is unforgettable. See you on the next adventure!`}},

{ slug:"parque-nacional-los-haitises", fecha:"2026-12-04", cat:"naturaleza", img:"/img/haitises0.webp", min:7,
  es:{ t:"Parque Nacional Los Haitises: manglares, cuevas y aves en la bahía de Samaná",
       r:"Mogotes que brotan del mar, cuevas con arte rupestre taíno y el Cayo de los Pájaros: la cara más salvaje del país.",
       x:`¡Hola, viajeros! Hoy les quiero presentar uno de los rincones más salvajes y misteriosos de República Dominicana: el Parque Nacional Los Haitises. Si ya conocen nuestras playas y quieren ver otra cara del país, de selva, cuevas y manglares, esta excursión es para ustedes.

## ¿Dónde está?
En la costa noreste, frente a la bahía de Samaná; la mayor parte pertenece a Sabana de la Mar, en Hato Mayor. Es área protegida desde 1976 y su nombre taíno significa algo así como "tierras altas". Desde Punta Cana se llega por carretera hasta el muelle de Caño Hondo y de ahí en bote.

## ¿Cómo es el día?
En minutos estábamos navegando entre canales de manglar: agua tranquila, silencio y raíces de mangle rojo. Luego, en la bahía, aparecen los famosos mogotes, colinas de caliza cubiertas de selva que brotan del mar. Siguen las cuevas, una caminata corta y, según el tour, el almuerzo.

## Momentos destacados
- **Las cuevas y su arte rupestre.** La mayor concentración de pictografías del país. En la Cueva de la Línea se ven un chamán y hasta una ballena jorobada.
- **Cayo de los Pájaros.** Pelícanos, fragatas y garzas volando en círculos.
- **Los manglares.** Una de las mayores extensiones del Caribe: pura paz.
- **La fauna.** El gavilán de la Hispaniola, especie endémica en peligro, y con suerte delfines en la bahía.

## Consejos de Juansito
- Zapatos con buen agarre: en las cuevas el suelo resbala.
- Repelente de mosquitos y protector solar biodegradable.
- Bolsa seca para el teléfono.
- No toquen las pinturas ni los petroglifos.
- Entre enero y marzo, pregunten por combinarlo con las ballenas jorobadas de Samaná.

## ¿Vale la pena?
Totalmente. Naturaleza en estado puro, arte rupestre antiguo y paisajes que no se parecen a nada de Punta Cana. ¡Nos vemos en la próxima aventura!`},
  en:{ t:"Los Haitises National Park: Mangroves, Caves and Birds of Samaná Bay",
       r:"Limestone hills rising from the sea, Taíno rock art and Cayo de los Pájaros: the country's wildest side.",
       x:`Hello, travelers! Today: one of the wildest corners of the Dominican Republic, Los Haitises National Park. If you already know our beaches and want rainforest, caves and mangroves, this one is for you.

## Where is it?
On the northeast coast, facing Samaná Bay, mostly in Sabana de la Mar. Protected since 1976, its Taíno name means something like "highlands." From Punta Cana you drive to the Caño Hondo pier and continue by boat.

## What is the day like?
Within minutes we were gliding through mangrove channels. Then, out in the bay, the famous mogotes appear: jungle-covered limestone hills rising straight from the sea. Then caves, a short walk and, depending on the tour, lunch.

## Highlights
- **Caves and rock art.** The country's largest concentration of pictographs, including a shaman and even a humpback whale.
- **Cayo de los Pájaros.** Pelicans, frigatebirds and herons circling overhead.
- **The mangroves.** One of the largest stretches in the Caribbean: pure peace.
- **Wildlife.** The endangered Ridgway's hawk and, with luck, dolphins.

## Juansito's tips
- Shoes with grip: cave floors are slippery.
- Mosquito repellent and reef-safe sunscreen.
- A dry bag for your phone.
- Never touch the paintings or petroglyphs.
- January to March, ask about adding humpback whale watching in Samaná.

## Is it worth it?
Absolutely: raw nature, ancient rock art and scenery unlike anything in Punta Cana. See you on the next adventure!`}},

{ slug:"buggies-playa-macao", fecha:"2026-12-01", cat:"aventura", img:"img/macao.webp", min:6,
  es:{ t:"Buggies y playa Macao: lodo, cueva y olas salvajes en Punta Cana",
       r:"Caminos de tierra, barro hasta las orejas, un cenote taíno y la playa pública más salvaje del este.",
       x:`¡Hola, viajeros! Hoy cambiamos de ritmo: el recorrido en buggy hasta la playa Macao. Caminos de tierra, barro hasta las orejas, una cueva de agua dulce y una de las playas más bonitas y salvajes del este dominicano.

## ¿Dónde está?
Al norte de Bávaro y Punta Cana, a unos 20–30 minutos en carro. Es una playa pública, sin hileras de hamacas de hotel: arena clara, palmeras y un mar azul intenso con oleaje constante. Es de las pocas de la zona donde se puede surfear.

## ¿Cómo es el día?
En el rancho nos dieron casco y una charla de seguridad, y salimos en caravana detrás del guía. Los primeros minutos uno intenta esquivar los charcos. Spoiler: no se puede. Paramos en un rancho a probar café, cacao y mamajuana, seguimos a la cueva taína, un cenote de agua dulce, y cerramos en la playa Macao.

## Momentos destacados
- **El lodo:** no hay forma elegante de describirlo; termina siendo lo mejor.
- **El cenote:** agua fresca y transparente dentro de una cueva.
- **La cata en el rancho:** café, cacao y mamajuana explicados por gente de la zona.
- **Playa Macao:** pública, abierta y con olas de verdad.

## Consejos de Juansito
- Ropa que no les importe arruinar. En serio.
- Gafas o pañuelo para la cara.
- Traje de baño puesto y una toalla extra.
- Para manejar el buggy hay que tener 18 años o más.
- No es recomendable para embarazadas ni para personas con problemas de espalda o del corazón.
- En Macao el oleaje es fuerte: báñense cerca de la orilla.

## ¿Vale la pena?
Totalmente, si buscan algo distinto a la piscina del hotel: adrenalina, cultura local, un cenote y una playa preciosa. ¡Nos vemos en el próximo camino de tierra!`},
  en:{ t:"Macao Beach Buggies: Mud, Caves and Wild Surf in Punta Cana",
       r:"Dirt roads, mud up to your ears, a Taíno cenote and the wildest public beach in the east.",
       x:`Hello, travelers! Today we change the pace: the dune buggy ride to Macao Beach. Dirt roads, mud up to your ears, a freshwater cave and one of the prettiest, wildest beaches in the east.

## Where is it?
North of Bávaro and Punta Cana, 20 to 30 minutes by car. A public beach with no resort loungers: light sand, palm trees and deep blue water with steady waves. One of the few places in the area to surf.

## What is the day like?
At the ranch we got helmets and a safety talk, then set off in a convoy. For the first few minutes you dodge puddles. Spoiler: you can't. We tasted coffee, cocoa and mamajuana at a ranch, swam in a Taíno cave cenote and finished at Macao Beach.

## Highlights
- **The mud:** no elegant way to put it; it ends up being the best part.
- **The cenote:** cool, clear water inside a cave.
- **The ranch tasting:** coffee, cocoa and mamajuana.
- **Macao Beach:** open, public and with real waves.

## Juansito's tips
- Wear clothes you don't mind ruining.
- Goggles or a bandana for your face.
- Swimsuit underneath and an extra towel.
- You must be 18+ to drive the buggy.
- Not recommended if you are pregnant or have back or heart problems.
- The surf is strong: swim close to shore.

## Is it worth it?
Absolutely, if you want something different from the hotel pool. See you on the next dirt road!`}},

{ slug:"isla-catalina-snorkel", fecha:"2026-11-27", cat:"islas", img:"/img/catalina0.webp", min:6,
  es:{ t:"Isla Catalina: snorkel, arena blanca y el lado tranquilo del Caribe",
       r:"La hermana tranquila de Saona: El Acuario, el Muro y una playa sin edificios frente a La Romana.",
       x:`¡Hola, viajeros! Si ya fueron a Saona y les gustó, Isla Catalina es su hermana más tranquila, más pequeña y, para mí, la mejor para meter la cabeza en el agua y mirar peces.

## ¿Dónde está?
Frente a la costa sur de La Romana, muy cerca de Casa de Campo. Forma parte del Parque Nacional Cotubanamá y es Monumento Natural: una isla deshabitada, sin hoteles. Desde Bávaro son unas hora y media por carretera y unos treinta minutos en barco.

## ¿Cómo es el día?
Del lado del Caribe el mar suele estar más quieto y transparente que en las playas de Punta Cana. El plan: una o dos paradas de snorkel, desembarco en la playa, almuerzo tipo buffet y tiempo libre. Algunos tours regresan por el río Chavón.

## Momentos destacados
- **El Acuario.** Un jardín de coral poco profundo, ideal para principiantes: peces ángel, pargos y hasta una morena.
- **El Muro.** Para buzos: una terraza que cae en vertical hacia el azul profundo.
- **La playa.** Arena blanca, agua calmada y sombra de palmas.
- **La visibilidad.** Excelente casi todo el año.

## Consejos de Juansito
- Protector solar biodegradable: el arrecife es zona protegida.
- Si se marean, tomen su remedio antes de salir.
- No reserven esta excursión el día antes de su vuelo.
- No toquen el coral ni alimenten a los peces.

## ¿Vale la pena?
Sí, sobre todo si buscan snorkel de verdad y un ambiente más relajado que el de Saona. ¡Nos vemos en el próximo viaje!`},
  en:{ t:"Catalina Island: Snorkeling, White Sand and the Calm Side of the Caribbean",
       r:"Saona's calmer sister: The Aquarium, The Wall and a beach without buildings off La Romana.",
       x:`Hello, travelers! If you loved Saona, Catalina Island is its quieter, smaller sister and, for me, the best place to put your face in the water and watch fish.

## Where is it?
Off the south coast of La Romana, near Casa de Campo. Part of Cotubanamá National Park and a Natural Monument: uninhabited, no hotels. About ninety minutes by road from Bávaro plus a thirty-minute boat ride.

## What is the day like?
On the Caribbean side the sea is usually calmer and clearer. The plan: one or two snorkel stops, landing on the beach, a buffet lunch and free time. Some tours return via the Chavón River.

## Highlights
- **The Aquarium.** A shallow coral garden, perfect for first-timers.
- **The Wall.** For divers: a terrace that drops vertically into the deep blue.
- **The beach.** White sand, calm water, palm shade.
- **Visibility.** Excellent almost all year.

## Juansito's tips
- Reef-safe sunscreen.
- Take seasickness remedies before leaving.
- Don't book it the day before your flight.
- Don't touch the coral or feed the fish.

## Is it worth it?
Yes, especially for real snorkeling and a calmer vibe than Saona. See you on the next trip!`}},

{ slug:"isla-saona-guia", fecha:"2026-11-25", cat:"islas", img:"/img/saona0.webp", min:6,
  es:{ t:"Isla Saona: les presento la joya del Caribe dominicano",
       r:"Catamarán, piscina natural con estrellas de mar, almuerzo típico y Mano Juan: la excursión más popular del país.",
       x:`¡Hola, viajeros! Hoy les quiero presentar la excursión más popular de la República Dominicana: Isla Saona. Si alguna vez vieron una foto del Caribe con palmeras inclinadas sobre el mar y un agua tan turquesa que parece editada, es muy probable que la tomaran aquí.

## ¿Dónde está?
En el extremo sureste del país, dentro del Parque Nacional Cotubanamá. Tiene unos 110 km² y casi no tiene construcciones: manglares, playas vírgenes, aves y un mar cristalino. Alrededor de un millón de turistas la visitan cada año.

## Así fue nuestro día
Recogida en el hotel de Bávaro, carretera hasta el muelle de Bayahibe y, allí, el catamarán: música dominicana, ron y la brisa del mar desde el primer minuto.

## La piscina natural
Un enorme banco de arena en pleno mar donde el agua llega por la cintura y hay estrellas de mar a sus pies. Tómenles fotos, pero no las saquen del agua: fuera del mar se estresan y pueden morir.

## Llegada a la isla y Mano Juan
Palmeras sobre el agua, arena fina y almuerzo típico dominicano. Si pueden, pregunten por Mano Juan, el pueblito de pescadores con su santuario de tortugas marinas. El regreso suele ser en lancha rápida.

## Consejos de Juansito
- Protector solar biodegradable.
- Traje de baño puesto y funda impermeable para el celular.
- Efectivo para propinas o artesanías.
- No toquen los corales ni saquen la fauna del agua.

## ¿Vale la pena?
Sin duda. Si vienen a Punta Cana, Saona no se negocia: es la foto que todos se quieren llevar a casa. ¡Nos vemos en el próximo destino!`},
  en:{ t:"Saona Island: Meet the Jewel of the Dominican Caribbean",
       r:"A catamaran, a natural pool full of starfish, a traditional lunch and Mano Juan: the country's most popular excursion.",
       x:`Hello, travelers! Today, the most popular excursion in the Dominican Republic: Saona Island. If you've ever seen a Caribbean photo with palms leaning over water so turquoise it looks edited, it was probably taken here.

## Where is it?
At the country's southeastern tip, inside Cotubanamá National Park. About 110 km² with almost no buildings: mangroves, untouched beaches and crystal-clear sea. Around a million visitors come every year.

## Our day on Saona
Hotel pickup in Bávaro, a drive to the Bayahibe pier and the catamaran: Dominican music, rum and sea breeze from minute one.

## The natural pool
A huge sandbar in the open sea, waist-deep, with starfish at your feet. Take photos, but never lift them out of the water: they get stressed and can die.

## The island and Mano Juan
Palms over the water, fine sand and a traditional Dominican lunch. Ask about Mano Juan, the fishing village with its sea turtle sanctuary. The way back is usually by speedboat.

## Juansito's tips
- Reef-safe sunscreen.
- Swimsuit on and a waterproof phone case.
- Cash for tips or crafts.
- Don't touch corals or take wildlife out of the water.

## Is it worth it?
Absolutely. If you're coming to Punta Cana, Saona is non-negotiable. See you at the next destination!`}}

];
