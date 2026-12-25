export const challenges = [
{type:'choice',question:'¿Cuál es mi grupo musical favorito?',options:['BTS','Arctic Monkeys','ENHYPEN']},
{type:'choice',question:'¿Cuál es el país que más sueño visitar?',options:['Suecia','Japón','Corea del Sur']},
{type:'choice',question:'¿Qué comida podría comer todos los días sin aburrirme?',options:['Tallarines verdes','Carapulcra','Ají de gallina']},
{type:'choice',question:'¿Cuál es mi serie favorita actualmente?',options:['The Body','From','El don']},
{type:'choice',question:'¿Qué canciones me vacilan actualmente?',options:['Cinnamon Girl','I Like It','God Is a Woman','Hooligan','Heaven'],count:2},
{type:'choice',question:'Si pudiera regresar a un día de este año, ¿cuál sería?',options:['10 de octubre','7 de abril','11 de diciembre']},
{type:'memory',question:'Memoria de secuencia',sequence:['😭','🤨','💗','🤡'],preview:5},
{type:'memory',question:'Memoria espacial',sequence:['🎀','😔','🫠','✨','🥹','😂'],preview:5,spatial:true},
{type:'memory',question:'Memoria extrema',sequence:['💗','😂','🤨','🎀','😭','✨','🤡','🥹'],preview:8},
{type:'cinema',question:'🕷️ 🕸️ 🏙️ 🦸'},
{type:'cinema',question:'🏘️ 🧙‍♀️ 📼 😱',hints:['Estrenada en 2021','Estrenada en Netflix','Participa Sadie Sink']},
{type:'cinema',question:'🏚️ 👻 ✝️ 🕯️'}];
export const rounds=[{title:'¿Cuánto conoces a Darlene?',subtitle:'Seis preguntas para empezar.'},{title:'Darlene’s Emoji Memory',subtitle:'Observa bien y confía en tu memoria.'},{title:'Darlene’s Cinema',subtitle:'Descubre las películas detrás de los emojis.'}];
export const roundFor = i => i<6?0:i<9?1:2;
