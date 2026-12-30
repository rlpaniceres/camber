'use strict';
const CATEGORIES=[
 {name:'Hegemonía premium',rate:.05,icon:'👑'},
 {name:'Hegemonía clásica',rate:.15,icon:'✨'},
 {name:'Belleza natural',rate:.35,icon:'🌿'},
 {name:'Perfil cotidiano',rate:.65,icon:'☕'},
 {name:'Match inesperado',rate:.90,icon:'🎲'}
];
const NAMES=['Julieta','Valentina','Sofía','Catalina','Agustina','Delfina','Martina','Camila','Renata','Victoria','Lola','Pilar','Clara','Isabella','Antonella','Luciana','Malena','Emma','Florencia','Micaela','Carolina','Melina','Jazmín','Paula','Antonella B.','Mariana','Romina','Carla','Laura','Daniela','Gisela','Cecilia','Belén','Andrea','Verónica','Natalia','Lorena','Candelaria','Violeta','Eugenia','Elena','Luz','Olivia','Mora','Ailén','Lucía','Jorgelina','Marisol','Rocío','Milagros','Ana','Alejandra','Gabriela','Noelia','Soledad','Nadia','María','Silvina','Débora','Jimena','Patricia','Marcela','Mabel','Graciela','Adriana','Sandra','Mónica','Viviana','Susana','Mirta','Roxana','Cristina','Nancy','Liliana','Claudia','Alicia','Estela','Rossana','Beatriz','Gloria','Estefanía','Fernanda','Miriam','Elisa','Inés','Susy','Paz','Carmen','Irma','Norma','Azucena','Nélida','Teresa','Magalí','Lidia','Silvia','Raquel','Maira','Bárbara','Marisa'];
const SKILLS=[['talk','💬','Chamuyo'],['looks','😎','Presencia'],['humor','😂','Humor'],['vulture','🦅','Buitreo'],['fitness','💪','Estado físico'],['empathy','🧠','Inteligencia emocional'],['money','💸','Administración']];
const HOBBIES=[
 {name:'Mate',skill:'empathy',line:'Un mate bien cebado mejora cualquier plan.',q:'¿Dulce o amargo? Es una pregunta seria.',date:'Se acabó la yerba en mitad de la cita.',good:'Voy a buscar más y seguimos la charla.'},
 {name:'Aventura',skill:'fitness',line:'Siempre estoy buscando una escapada.',q:'¿Te animás a una aventura improvisada?',date:'El sendero se cortó y empieza a llover.',good:'Buscamos juntos un lugar seguro y un plan B.'},
 {name:'Humor',skill:'humor',line:'Me río de todo, especialmente de los lunes.',q:'Contame algo que me haga reír.',date:'El mozo confundió nuestro pedido con el de una despedida de soltero.',good:'Nos reímos y pedimos lo que queríamos.'},
 {name:'Gastronomía',skill:'money',line:'Descubro lugares ricos y hago crítica de empanadas.',q:'¿Cuál es tu salida gastronómica ideal?',date:'El restaurante se quedó sin menú.',good:'Buscamos algo que nos guste a los dos.'},
 {name:'Estilo',skill:'looks',line:'Me gusta la moda y la gente con personalidad.',q:'¿Cuál es tu look de primera cita?',date:'Una ráfaga patagónica desordenó nuestras fotos.',good:'Improvisamos y hacemos fotos divertidas.'},
 {name:'Conversación',skill:'talk',line:'Prefiero conversaciones largas a mensajes vacíos.',q:'¿Qué tema podrías charlar durante horas?',date:'Se cruzó un conocido que monopoliza la conversación.',good:'Le saludo y volvemos a nuestra cita.'},
 {name:'Karaoke',skill:'humor',line:'Canto sin vergüenza, incluso cuando desafino.',q:'¿Qué canción cantarías delante del barrio?',date:'Nos anotaron en un concurso de karaoke.',good:'Cantamos a dúo si los dos tenemos ganas.'},
 {name:'Playa',skill:'fitness',line:'El mar es mi lugar favorito.',q:'¿Cuál sería tu plan frente al mar?',date:'El viento se llevó la sombrilla.',good:'La recuperamos sin riesgos y cambiamos de lugar.'},
 {name:'Café',skill:'empathy',line:'El café es mi excusa para conocer gente.',q:'¿Cómo sería una charla ideal?',date:'La cafetera del bar dejó de funcionar.',good:'Pedimos otra cosa y disfrutamos la charla.'},
 {name:'Viajes',skill:'money',line:'Tengo más ganas de viajar que espacio en la valija.',q:'¿Qué lugar te gustaría conocer?',date:'El colectivo de la escapada no pasó.',good:'Armamos un plan alternativo entre los dos.'},
 {name:'Truco',skill:'vulture',line:'Me gusta el truco, sin trampas ni señales raras.',q:'¿Sabés jugar al truco?',date:'Nos invitaron a una partida de truco.',good:'Jugamos por diversión, sin apostar.'},
 {name:'Música',skill:'talk',line:'Hago playlists para cada estado de ánimo.',q:'¿Qué música te pone de buen humor?',date:'La música del bar está demasiado fuerte.',good:'Buscamos una mesa tranquila para conversar.'}
];
const TOWNS=['General Roca','Neuquén','Las Grutas','Bariloche','Cipolletti','Villa Regina','Viedma','Allen','Plottier','San Martín de los Andes'];
const PROFILES=NAMES.map((name,id)=>{let tier=Math.floor(id/20),idx=id%20,h=HOBBIES[(id*7+tier*3)%HOBBIES.length],h2=HOBBIES[(id*5+tier+3)%HOBBIES.length];if(h===h2)h2=HOBBIES[(HOBBIES.indexOf(h)+1)%HOBBIES.length];return {id,name,age:26+(id*11+tier*3)%30,tier,idx,loc:TOWNS[(id*3+tier)%TOWNS.length],h,h2,bio:h.line+' '+['Busco complicidad y charlas sin vueltas.','Me gustan los planes que salen de la rutina.','Valoro el buen humor y el respeto.','Si hay química, mejor que mejor.','No me impresiona el chamuyo de catálogo.'][id%5],goal:['Algo serio','Conocer gente','Una aventura divertida','Buen café y conversación','Ver qué surge'][id%5]}});
const ITEMS=[
 ['perfume','🧴','Perfume premium',65,'looks',15,['Estilo','Café'],'Aroma de galán, sin inundar el ascensor.'],
 ['mate','🧉','Kit matero',35,'empathy',12,['Mate','Conversación'],'Un clásico patagónico.'],
 ['lentes','🕶️','Lentes de galán',45,'looks',10,['Playa','Estilo'],'Mirada misteriosa, incluso de noche.'],
 ['rescue','🛟','Kit exguardavidas',70,'fitness',15,['Aventura','Playa'],'Plan B para toda expedición.'],
 ['rosas','🌹','Ramo de rosas',55,'talk',12,['Conversación','Estilo'],'Un detalle romántico, si le gusta.'],
 ['chori','🌭','Invitación a un choripán',30,'money',10,['Gastronomía','Mate'],'Plan sencillo con mucho sabor.'],
 ['karaoke','🎤','Micrófono de karaoke',45,'humor',14,['Karaoke','Música'],'La afinación es opcional.'],
 ['truco','🃏','Mazo de truco',40,'vulture',12,['Truco','Humor'],'Sin señales secretas ni trampas.'],
 ['mapa','🗺️','Mapa de escapadas',50,'fitness',10,['Viajes','Aventura'],'Siempre con un plan alternativo.'],
 ['cafe','☕','Café de especialidad',40,'empathy',10,['Café','Conversación'],'Dos tazas y tiempo para escuchar.']
].map(([id,icon,name,cost,skill,bonus,tags,desc])=>({id,icon,name,cost,skill,bonus,tags,desc}));
const POWERS=[
 ['super','🦅','Super Buitreo','Duplica el chance normal y agrega 10 puntos.'],
 ['signal','🚨','Buitreseñal','Desbloquea cinco candidatas extra del catálogo.'],
 ['rescue','🛟','Operativo rescate','Permite una segunda oportunidad en una cita fallida.'],
 ['legend','🗣️','Chamuyo legendario','Agrega 15 puntos de conexión a la charla.'],
 ['ghost','👻','Antighosteo','Reabre una conversación cerrada sin presionar a nadie.'],
 ['galan','🔥','Modo galán','Durante tres encares, suma 15 puntos de presencia.'],
 ['silent','🥷','Buitreo silencioso','Revela afinidad y el accesorio recomendado.']
].map(([id,icon,name,desc])=>({id,icon,name,desc}));
const MODES=[
 {id:'partner',name:'Operativo pareja',icon:'💘',desc:'Conseguí una cita exitosa con 80+ de conexión y elegí una compañera. Sin límite de días.'},
 {id:'supreme',name:'Buitre Supremo',icon:'🦅',desc:'Sumá el mayor número de citas exitosas en 30 días virtuales. Cada día tiene cuatro acciones.'},
 {id:'impossible',name:'Misión imposible',icon:'👑',desc:'Conquistá una candidata Hegemonía premium (5% base) y alcanzá 75+ de conexión.'}
];
const EVENTS=[
 ['Aparece una ex','Te saluda mientras estás en pleno operativo.','Saludo con buena onda y sigo con mi plan.','Me escondo detrás de un arbusto.'],
 ['Otro buitre en la zona','Un personaje presume sus 400 matches.','Me río y sigo a mi ritmo.','Lo desafío a un torneo de chamuyo.'],
 ['Sin batería','El teléfono se apagó justo antes de la cita.','Busco un cargador y aviso cuando pueda.','Declaro emergencia nacional.'],
 ['La amiga inesperada','Tu cita llega con una amiga.','Las saludo y dejamos que el plan fluya.','Armo una rueda de prensa.'],
 ['Billetera ausente','No encontrás la billetera cuando vas a pagar.','Lo cuento, propongo un plan y no prometo lo que no tengo.','Presento un cheque imaginario.'],
 ['El exguardavidas','Alguien pregunta por tu época de guardavidas.','Cuento una anécdota breve y divertida.','Doy una conferencia de tres horas.'],
 ['Pregunta incómoda','Te preguntan cuántas citas tuviste esta semana.','Respondo con sinceridad y respeto.','Presento un gráfico de crecimiento interanual.']
];
