/* =====================================================================
   ENTRADAS DEL BLOG
   Para publicar una entrada nueva, copia uno de los bloques { ... },
   pégalo arriba del todo de la lista y cambia sus datos.
   - slug: la dirección de la entrada (sin espacios ni acentos)
   - fecha: AAAA-MM-DD   - cat: islas | aventura | naturaleza | cultura | noticias | consejos
   - img: foto en la carpeta img/ (o una dirección https://)
   - destacado: true para que salga grande arriba del blog
   - es / en: título (t), resumen (r) y texto (x). Francés, polaco, ruso y portugués van en traducciones.js
   - act: fecha de la última revisión a fondo (opcional)
   En el texto: "## " = subtítulo, "- " = viñeta, "1. " = lista numerada,
   "| a | b |" = fila de tabla (la primera fila es el encabezado), **negrita**, *cursiva*,
   una línea en blanco separa párrafos.
   Después de editar: node herramientas/generar-idiomas.mjs (crea la página de cada artículo en cada idioma).
   ===================================================================== */
window.BLOG_POSTS = [

{ slug:"altos-de-chavon-la-romana", fecha:"2026-12-18", cat:"cultura", img:"/img/chavon1.webp", act:"2026-12-26", min:2, destacado:true,
  es:{ t:"Altos de Chavón sin gastar de más: qué pagas y qué ves",
       r:"La excursión cuesta desde US$69. Aquí tienes cómo sacarle partido y qué confirmar antes de ir.",
       x:`¡Hola, viajeros! Altos de Chavón parece un pueblo mediterráneo del siglo XVI, pero se construyó a partir de 1976. Está sobre el río Chavón, en La Romana, y es un plan de medio día para pasear y hacer fotos.

## Cuánto cuesta
La excursión sale desde US$69 por persona, dura de 3 a 4 horas y parte de hoteles de Bayahíbe, La Romana y Punta Cana. Los visitantes que no se alojan en Casa de Campo pagan entrada al complejo, así que pregunta si ya está incluida.

## Qué ver sin gastar mucho más
- Las calles de piedra y la plaza.
- La iglesia de San Estanislao.
- El anfiteatro, de estilo griego y con 5.000 asientos.
- El mirador sobre el río, la mejor foto del lugar.

El museo arqueológico también merece la visita. Confirma el horario y si tiene costo.

## Dónde se escapa el dinero
- **Restaurantes y tiendas:** estás dentro de un complejo de lujo. Come antes o mira la carta primero.
- **Transporte por separado:** desde Punta Cana es alrededor de hora y media de carretera. Compara el taxi de ida y vuelta con la excursión.
- **Paradas de compras:** pregunta cuánto tiempo pasarás en tiendas y cuánto en el pueblo.

## ¿Te conviene?
Sí, si te gustan la arquitectura, las vistas y la fotografía. Si buscas playa, por US$49 tienes Isla Saona durante todo un día.

**Consulta la salida desde tu hotel en caribepromord.com.**`},
  en:{ t:"Altos de Chavón without overspending: what you pay and what you see",
       r:"The excursion starts at US$69. Here is how to make the most of it and what to confirm before you go.",
       x:`Hello, travelers! Altos de Chavón looks like a 16th-century Mediterranean village, but it was built from 1976 onwards. It stands above the Chavón River in La Romana and makes a half-day plan for strolling and taking photos.

## What it costs
The excursion starts at US$69 per person, lasts 3 to 4 hours and departs from hotels in Bayahíbe, La Romana and Punta Cana. Visitors not staying at Casa de Campo pay to enter the resort, so ask whether that fee is already included.

## What to see without spending much more
- The stone streets and the square.
- St. Stanislaus Church.
- The Greek-style amphitheater, with 5,000 seats.
- The river lookout, the best photo in the place.

The archaeological museum is also worth a visit. Confirm the hours and whether there is a charge.

## Where the money slips away
- **Restaurants and shops:** you are inside a luxury resort. Eat beforehand or look at the menu first.
- **Separate transport:** it is about an hour and a half by road from Punta Cana. Compare a return taxi with the excursion.
- **Shopping stops:** ask how long you will spend in shops and how long in the village.

## Is it for you?
Yes, if you enjoy architecture, views and photography. If you want beach, US$49 gets you a full day on Saona Island.

**Check departures from your hotel at caribepromord.com.**`}},

{ slug:"hoyo-azul-scape-park-cap-cana", fecha:"2026-12-11", cat:"aventura", img:"img/hoyo-azul.webp", act:"2026-12-26", min:2,
  es:{ t:"Hoyo Azul y otras opciones para bañarte en agua dulce cerca de Punta Cana",
       r:"Qué estás pagando en Hoyo Azul y tres alternativas para darte un baño desde US$35.",
       x:`¡Hola, viajeros! Hoyo Azul es un cenote turquesa al pie de un acantilado, dentro de Scape Park, en Cap Cana. Es precioso, pero no es la única forma de darse un baño de agua dulce en la zona.

## Qué pagas en Hoyo Azul
El cenote está dentro de un parque con tirolinas, cuevas y senderos. Antes de comprar, comprueba si tu entrada es solo para el cenote o para todas las actividades, y si incluye el transporte. Tiene más sentido pagar el parque completo si vas a pasar allí el día.

## Alternativas en Caribe Promo RD
| Plan | Desde, por persona | Duración |
| Buggy por los campos, con baño en un cenote o en Macao | US$35 | 3 horas |
| Cueva de los Picapiedra y buggy | US$50 | 5 horas |
| Ojos Indígenas, reserva con lagunas | US$67.50 | 3 horas |

## Cuál te conviene
- **Menor precio:** el buggy corto. Confirma ese día si el baño será en el cenote o en la playa.
- **Más actividades por tu dinero:** la cueva con buggy, que también pasa por Macao.
- **Naturaleza sin motor:** Ojos Indígenas, un sendero con lagunas turquesa.
- **La foto del acantilado:** Hoyo Azul. Ninguna otra la reemplaza.

## Antes de meterte al agua
Lleva calzado con agarre, traje de baño puesto y funda para el teléfono. Pregunta por la edad mínima y los chalecos si vas con niños o no nadas bien.

**Compara estas alternativas en caribepromord.com.**`},
  en:{ t:"Hoyo Azul and other places for a freshwater swim near Punta Cana",
       r:"What you are paying for at Hoyo Azul, and three alternatives for a swim from US$35.",
       x:`Hello, travelers! Hoyo Azul is a turquoise cenote at the foot of a cliff, inside Scape Park in Cap Cana. It is beautiful, but it is not the only way to enjoy a freshwater swim in the area.

## What you pay for at Hoyo Azul
The cenote sits inside a park with ziplines, caves and trails. Before you buy, check whether your ticket covers only the cenote or every activity, and whether it includes transport. The full park makes more sense if you will spend the day there.

## Alternatives at Caribe Promo RD
| Plan | From, per person | Length |
| Countryside buggy, with a swim in a cenote or at Macao | US$35 | 3 hours |
| Flintstones Cave and buggy | US$50 | 5 hours |
| Ojos Indígenas, a reserve with lagoons | US$67.50 | 3 hours |

## Which one suits you
- **Lowest price:** the short buggy route. Confirm that day whether the swim is in the cenote or at the beach.
- **More activities for your money:** the cave with buggy, which also stops at Macao.
- **Nature without engines:** Ojos Indígenas, a trail with turquoise lagoons.
- **The photo with the cliff:** Hoyo Azul. Nothing else replaces it.

## Before you get in the water
Wear shoes with grip, have your swimsuit on and bring a phone pouch. Ask about the minimum age and life vests if you are with children or not a strong swimmer.

**Compare these alternatives at caribepromord.com.**`}},

{ slug:"santo-domingo-colonial", fecha:"2026-12-08", cat:"cultura", img:"/img/zona0.webp", act:"2026-12-26", min:2,
  es:{ t:"Santo Domingo barato: la Zona Colonial gratis o casi gratis",
       r:"Un free tour, chocolate dominicano desde US$10 y cuándo te conviene la excursión completa desde Punta Cana.",
       x:`¡Hola, viajeros! La Zona Colonial es Patrimonio de la Humanidad y uno de los mejores planes para quien cuida el bolsillo. Se recorre a pie y lo más bonito está en la calle.

## Lo que cuesta poco o nada
| Plan | Desde, por persona | Duración |
| Free tour por la Zona Colonial | Propina a tu criterio | 1 a 1,5 horas |
| Taller de chocolate Kah Kow | US$10 | 20 minutos a 2 horas |
| Visita guiada con guía oficial | US$25 | 2 horas |
| Parque Los Tres Ojos | US$45 | 2 horas |
| Ruta gastronómica | US$50 | 3 horas |

## Un día por unos US$55 más la propina
1. **Mañana:** free tour desde el Parque Colón.
2. **Mediodía:** taller de chocolate, desde US$10.
3. **Tarde:** Los Tres Ojos, desde US$45, a unos 15 minutos.

A eso súmale la comida y los traslados. Aunque el free tour no tiene precio fijo, el guía vive de las propinas: reserva algo para él.

## Para mirar sin pagar
El Parque Colón, la calle Las Damas, la Plaza de España y las fachadas de la Catedral y del Alcázar. Para entrar a los monumentos, confirma antes horario y tarifa.

## ¿Y si estás en Punta Cana?
Entonces haz cuentas. La excursión de un día cuesta desde US$70, incluye recogida en hoteles de Punta Cana y Bávaro, la Zona Colonial, Los Tres Ojos y el almuerzo. Ir por tu cuenta solo compensa si vas a dormir en la capital.

**Encuentra todos estos planes en caribepromord.com.**`},
  en:{ t:"Santo Domingo on a budget: the Colonial Zone for free, or nearly",
       r:"A free tour, Dominican chocolate from US$10, and when the full day trip from Punta Cana makes more sense.",
       x:`Hello, travelers! The Colonial Zone is a World Heritage Site and one of the best plans for anyone watching their budget. You explore it on foot, and the prettiest part is out on the street.

## What costs little or nothing
| Plan | From, per person | Length |
| Colonial Zone free tour | Tip of your choice | 1 to 1.5 hours |
| Kah Kow chocolate workshop | US$10 | 20 minutes to 2 hours |
| Tour with an official guide | US$25 | 2 hours |
| Los Tres Ojos Park | US$45 | 2 hours |
| Food tour | US$50 | 3 hours |

## A day for about US$55 plus the tip
1. **Morning:** free tour from Parque Colón.
2. **Midday:** chocolate workshop, from US$10.
3. **Afternoon:** Los Tres Ojos, from US$45, about 15 minutes away.

Add food and transfers. The free tour has no set price, but the guide lives on tips: keep something for them.

## Enjoy without paying
Parque Colón, Calle Las Damas, Plaza de España and the façades of the Cathedral and the Alcázar. To go inside the monuments, confirm hours and fees first.

## What if you are in Punta Cana?
Then do the math. The day trip starts at US$70 and includes pickup at hotels in Punta Cana and Bávaro, the Colonial Zone, Los Tres Ojos and lunch. Going on your own only pays off if you plan to sleep in the capital.

**Find all these plans at caribepromord.com.**`}},

{ slug:"parque-nacional-los-haitises", fecha:"2026-12-04", cat:"naturaleza", img:"/img/haitises0.webp", act:"2026-12-26", min:2,
  es:{ t:"Los Haitises y Cayo Levantado en un solo pago: cuándo conviene",
       r:"Cuevas, manglares y playa el mismo día desde US$70, y cómo compararlo con los otros planes de Samaná.",
       x:`¡Hola, viajeros! Si solo tienes un día en Samaná, busca una excursión que junte dos lugares. Esta une el Parque Nacional Los Haitises con Cayo Levantado desde US$70 por persona.

## Qué ves
Mogotes que salen del mar, canales de manglar y cuevas con pictografías taínas. Después, una parada en Cayo Levantado. Dura de 7 a 8 horas y sale del muelle de Samaná.

## Compara antes de elegir
| Plan en Samaná | Desde, por persona | Duración |
| Cayo Levantado | US$30 | 7 horas |
| Salto El Limón | US$49 | 3 horas |
| Ballenas y Cayo Levantado, en temporada | US$61 | 3,5 a 7 horas |
| Los Haitises y Cayo Levantado | US$70 | 7 a 8 horas |

- **¿Solo quieres playa?** Cayo Levantado cuesta menos de la mitad.
- **¿Quieres cuevas y naturaleza?** Paga la combinada: por US$40 más sumas el parque.
- **¿Viajas entre mediados de enero y finales de marzo?** Mira primero la de ballenas.

## El gasto que se olvida
La salida es desde Samaná, no desde Punta Cana. Si te alojas en el este, el traslado puede cambiar por completo el presupuesto. Dormir una noche en Samaná suele permitir dos planes en vez de uno.

## Qué llevar para no comprarlo allí
Repelente, agua, zapatos con agarre y una bolsa seca para el teléfono. En las cuevas, no toques las pinturas.

**Consulta fechas en caribepromord.com** y te confirmamos el precio final antes de pagar.`},
  en:{ t:"Los Haitises and Cayo Levantado in one ticket: when it pays off",
       r:"Caves, mangroves and beach on the same day from US$70, and how it compares with other Samaná trips.",
       x:`Hello, travelers! If you only have one day in Samaná, look for a trip that joins two places. This one pairs Los Haitises National Park with Cayo Levantado from US$70 per person.

## What you see
Limestone hills rising from the sea, mangrove channels and caves with Taíno pictographs. Then a stop at Cayo Levantado. It lasts 7 to 8 hours and leaves from the Samaná pier.

## Compare before you choose
| Samaná trip | From, per person | Length |
| Cayo Levantado | US$30 | 7 hours |
| El Limón waterfall | US$49 | 3 hours |
| Whales and Cayo Levantado, in season | US$61 | 3.5 to 7 hours |
| Los Haitises and Cayo Levantado | US$70 | 7 to 8 hours |

- **Just want beach?** Cayo Levantado costs less than half.
- **Want caves and nature?** Pay for the combined trip: US$40 more adds the park.
- **Traveling between mid-January and late March?** Look at the whale trip first.

## The cost people forget
The trip leaves from Samaná, not Punta Cana. If you are staying in the east, the transfer can change your whole budget. Sleeping one night in Samaná usually lets you do two trips instead of one.

## Bring it so you don't buy it there
Insect repellent, water, shoes with grip and a dry bag for your phone. In the caves, don't touch the paintings.

**Check dates at caribepromord.com** and we confirm the final price before you pay.`}},

{ slug:"buggies-playa-macao", fecha:"2026-12-01", cat:"aventura", img:"img/macao-oficial.webp", act:"2026-12-26", min:2,
  es:{ t:"Buggy en Punta Cana desde US$35: qué cambia entre una opción y otra",
       r:"La ruta corta, la que incluye la cueva y la de los cañaverales: en qué se diferencian y qué preguntar.",
       x:`¡Hola, viajeros! El buggy es una de las aventuras más económicas de la zona. Tenemos tres rutas, y entre la más barata y la más completa hay US$15 de diferencia.

| Ruta | Desde, por persona | Duración | Qué tiene |
| Campos de Punta Cana | US$35 | 3 horas | Lodo, casa típica y baño en un cenote o en Macao |
| Cueva de los Picapiedra | US$50 | 5 horas | Cueva para nadar, Macao y casa típica |
| Cañaverales de La Romana | US$47 | 3 horas | Campos de caña y un pueblo rural |

## ¿Vale la pena pagar US$15 más?
Sí, si quieres la cueva y también la playa: ganas unas dos horas. Si solo buscas manejar y ensuciarte, la de US$35 cumple. La de los cañaverales conviene a quien se aloja en Bayahíbe o Dominicus.

## Pregunta esto antes de reservar
- ¿El precio es por persona o por buggy?
- ¿Es un buggy compartido? ¿Cuánto cuesta ir solo?
- ¿Las gafas y el pañuelo están incluidos?
- ¿Hay depósito o seguro por daños?
- ¿Cuánto cuestan las fotos?

## Trucos para ahorrar
- Lleva de casa gafas, pañuelo y ropa vieja.
- Guarda una muda seca y una bolsa para la ropa con lodo.
- En la casa típica te ofrecerán café, cacao y mamajuana. Probar no te obliga a comprar.

## Lo que no se negocia
Casco puesto y charla de seguridad antes de salir. Para manejar hay que tener 18 años o más. No se recomienda en el embarazo ni con problemas de espalda o corazón. En Macao el oleaje es fuerte: quédate cerca de la orilla.

**Mira las tres rutas en caribepromord.com.**`},
  en:{ t:"Punta Cana buggies from US$35: how the options differ",
       r:"The short route, the one with the cave and the sugarcane one: what sets them apart and what to ask.",
       x:`Hello, travelers! A buggy ride is one of the most affordable adventures in the area. We have three routes, and US$15 separates the cheapest from the most complete.

| Route | From, per person | Length | What you get |
| Punta Cana countryside | US$35 | 3 hours | Mud, a typical house and a swim in a cenote or at Macao |
| Flintstones Cave | US$50 | 5 hours | A cave to swim in, Macao and a typical house |
| La Romana sugarcane fields | US$47 | 3 hours | Cane fields and a rural village |

## Is it worth paying US$15 more?
Yes, if you want both the cave and the beach: you gain about two hours. If you just want to drive and get dirty, the US$35 route does the job. The sugarcane route suits anyone staying in Bayahíbe or Dominicus.

## Ask this before booking
- Is the price per person or per buggy?
- Is the buggy shared? How much is it to ride alone?
- Are goggles and a bandana included?
- Is there a deposit or damage insurance?
- How much are the photos?

## Ways to save
- Bring goggles, a bandana and old clothes from home.
- Pack dry clothes and a bag for the muddy ones.
- At the typical house you will be offered coffee, cocoa and mamajuana. Tasting does not oblige you to buy.

## Not up for negotiation
Helmet on and a safety talk before you leave. You must be 18 or older to drive. It is not recommended during pregnancy or with back or heart problems. The surf at Macao is strong: stay close to shore.

**See all three routes at caribepromord.com.**`}},

{ slug:"isla-catalina-snorkel", fecha:"2026-11-27", cat:"islas", img:"/img/catalina0.webp", act:"2026-12-26", min:2,
  es:{ t:"Catalina, Saona o Bayahíbe: qué excursión de mar te rinde más",
       r:"Tres formas de pasar el día en el mar, con su precio y su duración, para elegir según lo que buscas.",
       x:`¡Hola, viajeros! La excursión más barata no siempre es la que más rinde. Depende de si quieres peces, playa o fiesta.

| Excursión | Desde, por persona | Duración | Para quién |
| Isla Saona | US$49 | 9 a 12 horas | Playa, música y día completo |
| Snorkel en Bayahíbe | US$50 | 2 horas | Arrecife sin ocupar todo el día |
| Isla Catalina | US$65 | 8 a 9 horas | Snorkel y playa el mismo día |

## Elige Catalina si lo tuyo es el snorkel
La excursión combina catamarán, snorkel en el Muro y el Acuario, playa y almuerzo. El Acuario es un jardín de coral poco profundo, apto para empezar. Cuesta US$16 más que Saona, y esa diferencia tiene sentido si vas a aprovechar el agua.

## Elige Bayahíbe si tienes poco tiempo
Son dos horas de lancha a los arrecifes del Parque Nacional Cotubanamá, con guía y equipo de snorkel incluido. Si te alojas en Punta Cana, suma lo que cuesta llegar hasta allí.

## Elige Saona si quieres playa
Es la de menor precio de las tres y la más larga. A cambio, suele ser la más concurrida.

## Para no gastar de más
- Si tienes tu máscara, llévala: te quedará mejor que una prestada.
- Pregunta si la recogida está incluida desde tu hotel.
- No la dejes para el día antes de tu vuelo. Si el mar la cancela, no tendrás margen.
- Usa protector solar que respete el arrecife y no toques el coral.

**Compara las tres en caribepromord.com** y pídenos el precio final para tu fecha.`},
  en:{ t:"Catalina, Saona or Bayahíbe: which sea trip gives you more for your money",
       r:"Three ways to spend a day at sea, with prices and durations, so you can choose by what you want.",
       x:`Hello, travelers! The cheapest trip is not always the best value. It depends on whether you want fish, beach or a party.

| Trip | From, per person | Length | Best for |
| Saona Island | US$49 | 9 to 12 hours | Beach, music and a full day |
| Snorkeling in Bayahíbe | US$50 | 2 hours | The reef without using up the day |
| Catalina Island | US$65 | 8 to 9 hours | Snorkeling and beach on the same day |

## Choose Catalina if snorkeling is your thing
The trip combines a catamaran, snorkeling at The Wall and The Aquarium, beach time and lunch. The Aquarium is a shallow coral garden, good for beginners. It costs US$16 more than Saona, which makes sense if you will make the most of the water.

## Choose Bayahíbe if you are short on time
It is two hours by boat to the reefs of Cotubanamá National Park, with a guide and snorkel gear included. If you are staying in Punta Cana, add the cost of getting there.

## Choose Saona if you want beach
It has the lowest price of the three and lasts the longest. In exchange, it is usually the busiest.

## Avoid overspending
- If you own a mask, bring it: it will fit better than a borrowed one.
- Ask whether pickup is included from your hotel.
- Don't leave it for the day before your flight. If the sea cancels it, you will have no margin.
- Use reef-safe sunscreen and don't touch the coral.

**Compare all three at caribepromord.com** and ask us for the final price on your date.`}},

{ slug:"isla-saona-guia", fecha:"2026-11-25", cat:"islas", img:"/img/saona0.webp", act:"2026-12-26", min:2,
  es:{ t:"Isla Saona desde US$49: qué revisar antes de pagar",
       r:"Dos excursiones a Saona pueden costar distinto y parecer iguales. Estas son las preguntas que evitan sorpresas.",
       x:`¡Hola, viajeros! Saona es la excursión más famosa del país y también una de las que más varía de precio. En Caribe Promo RD la encuentras desde US$49 por persona. Antes de comparar ese número con otro, asegúrate de que incluyen lo mismo.

## Lo básico
- **Duración:** de 9 a 12 horas, según el hotel de salida.
- **Salida:** hoteles de Punta Cana y Bávaro, o muelle de Bayahíbe.
- **Recorrido:** catamarán, lancha rápida, piscina natural y playa.

## Seis preguntas antes de pagar
1. ¿La recogida en mi hotel está incluida o lleva suplemento?
2. ¿Voy en catamarán, en lancha o en los dos?
3. ¿El almuerzo y las bebidas entran en el precio?
4. ¿Hay que pagar aparte la entrada al parque nacional?
5. ¿Cuánto tiempo real paso en la playa?
6. ¿Qué pasa si el mar obliga a cancelar?

## Cómo gastar menos
- Si duermes en Bayahíbe, pregunta por la salida desde el muelle: te ahorras la carretera y quizá el suplemento.
- Lleva protector solar, gorra y una funda para el teléfono desde casa.
- Las fotos y los recuerdos suelen ser extra. Decide antes cuánto quieres gastar.

## Cuándo lo barato sale caro
Desconfía si no te dicen por escrito qué incluye, a qué hora te recogen y cuál es el precio final. En la piscina natural, mira las estrellas de mar sin sacarlas del agua.

**Consulta Saona en caribepromord.com.** Te confirmamos fecha, recogida y precio final antes de que pagues.`},
  en:{ t:"Saona Island from US$49: what to check before you pay",
       r:"Two Saona trips can look identical and cost different amounts. These questions save you from surprises.",
       x:`Hello, travelers! Saona is the country's most famous excursion and one of those whose price varies the most. At Caribe Promo RD it starts at US$49 per person. Before you compare that number with another, make sure both include the same things.

## The basics
- **Length:** 9 to 12 hours, depending on your hotel.
- **Departure:** hotels in Punta Cana and Bávaro, or the Bayahíbe pier.
- **Route:** catamaran, speedboat, natural pool and beach.

## Six questions before you pay
1. Is pickup at my hotel included, or is there a surcharge?
2. Do I travel by catamaran, speedboat or both?
3. Are lunch and drinks part of the price?
4. Is the national park fee charged separately?
5. How much time do I actually get on the beach?
6. What happens if the sea forces a cancellation?

## How to spend less
- Staying in Bayahíbe? Ask about departing from the pier: you skip the drive and maybe the surcharge.
- Bring sunscreen, a cap and a phone pouch from home.
- Photos and souvenirs are usually extra. Decide your limit beforehand.

## When cheap turns out expensive
Be wary if nobody will put in writing what is included, your pickup time and the final price. In the natural pool, look at the starfish without lifting them out of the water.

**Check Saona at caribepromord.com.** We confirm the date, pickup and final price before you pay.`}}

];
