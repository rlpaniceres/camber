const CLASSES=[
 {id:'guardavidas',name:'Camber Guardavidas',icon:'🛟',desc:'Siempre listo para un rescate, incluso sentimental.',skills:{talk:55,looks:60,humor:65,vulture:70,fitness:90,empathy:50,money:40},powers:{rescue:3},tags:['Playa','Aventura'],bonus:8},
 {id:'galan',name:'Camber Galán',icon:'🕶️',desc:'Un traje, perfume y la seguridad de un protagonista.',skills:{talk:70,looks:90,humor:50,vulture:65,fitness:55,empathy:45,money:55},powers:{galan:3},tags:['Estilo','Gastronomía'],bonus:8},
 {id:'chamuyero',name:'Camber Chamuyero',icon:'🎙️',desc:'Puede convertir un mal chiste en una conferencia TED.',skills:{talk:90,looks:45,humor:90,vulture:65,fitness:40,empathy:45,money:35},powers:{legend:4},tags:['Humor','Karaoke','Conversación'],bonus:8},
 {id:'alfa',name:'Camber Buitre Alfa',icon:'🦅',desc:'Detecta una oportunidad romántica a kilómetros.',skills:{talk:65,looks:55,humor:60,vulture:95,fitness:55,empathy:35,money:40},powers:{super:5,signal:2,silent:4},tags:['Truco','Aventura'],bonus:8},
 {id:'intelectual',name:'Camber Intelectual',icon:'📚',desc:'Convierte un café en un debate sobre el sentido de la vida.',skills:{talk:85,looks:45,humor:60,vulture:45,fitness:40,empathy:90,money:45},powers:{ghost:3,legend:3},tags:['Café','Conversación','Música'],bonus:8},
 {id:'barrio',name:'Camber de Barrio',icon:'🧉',desc:'Tiene el mejor mate del Alto Valle y planes sin fundirse.',skills:{talk:60,looks:45,humor:80,vulture:60,fitness:50,empathy:65,money:90},powers:{silent:5},tags:['Mate','Gastronomía','Truco'],bonus:8}
];
const QUIZ=[
 ['¿Tu primera cita ideal?','Una tarde de playa','Restaurante elegante','Karaoke sin vergüenza','Ir donde pinte','Café y charla larga','Asado con amigos'],
 ['¿Cómo te vestís para encarar?','Short deportivo','Camisa impecable','Remera con frase graciosa','Lentes oscuros','Suéter y anteojos','La camiseta de siempre'],
 ['¿Qué hacés si una charla se enfría?','Propongo otro plan deportivo','Cambio el clima con un detalle','Tiro un chiste','Paso a otra posibilidad','Pregunto cómo está','Invito un mate'],
 ['¿En qué gastás tus monedas?','Equipo de aventuras','Perfumes','Micrófono','Super Buitreo','Libros y café','Comida para compartir'],
 ['¿Qué frase te representa?','Yo te rescato… del aburrimiento','La elegancia nunca falla','Tengo un chiste para eso','Activo la Buitreseñal','Todo empieza por escuchar','¿Querés un chori?'],
 ['¿Un sábado a la noche?','Caminata al atardecer','Bar de cócteles','Show de humor','Explorar el multiverso','Cine y charla','Juntada de barrio'],
 ['¿Tu arma secreta?','Resistencia','Presencia','Improvisación','Oportunidad','Empatía','Autenticidad'],
 ['¿Qué te gusta del Alto Valle?','El río','Una cena con vista','Las anécdotas','Las sorpresas','Los cafés tranquilos','Las juntadas'],
 ['¿Cómo resolvés una cita inesperada?','Plan de emergencia','Mantengo la elegancia','Me río de mí mismo','Improviso algo nuevo','Escucho y acuerdo','Lo hacemos simple'],
 ['¿Qué querés mejorar?','Estado físico','Estilo','Chamuyo','Buitreo','Inteligencia emocional','Administración']
];
function recommended(answers){let n=Array(6).fill(0);for(const i of answers||[])if(Number.isInteger(i)&&i>=0&&i<6)n[i]++;return CLASSES[n.indexOf(Math.max(...n))]}
function classOf(p){return CLASSES.find(c=>c.id===p?.classId)||CLASSES[2]}
function venueFor(p){const v={Mate:'parque',Aventura:'parque',Humor:'bar',Gastronomía:'asado',Estilo:'restaurante',Conversación:'cafe',Karaoke:'bar',Playa:'playa',Café:'cafe',Viajes:'playa',Truco:'asado',Música:'bar'};return v[p.h.name]||'cafe'}
const VENUES={parque:['🌳','Parque del Canal','Un paseo bajo los álamos'],bar:['🎤','Bar del Buitre','Luces, música y anécdotas'],asado:['🔥','Patio del Asado','Parrilla, mesa y mate'],restaurante:['🍽️','Restaurante Galáctico','Cena bajo las estrellas'],cafe:['☕','Café del Encuentro','Dos tazas y una conversación'],playa:['🏖️','Playa del Rescate','Atardecer frente al mar']};
