
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const quizQuestionsData: QuizQuestion[] = [
  {
    id: 'q1',
    question: '¿Cuál es el anticoagulante de elección para un hemograma completo (CBC) y la evaluación morfológica?',
    options: ['Citrato de Sodio', 'Heparina', 'EDTA', 'Fluoruro de Sodio'],
    correctAnswer: 'EDTA',
    explanation: 'El EDTA (tapa lila) es el anticoagulante ideal para hemogramas porque preserva excelentemente la morfología de las células sanguíneas.'
  },
  {
    id: 'q2',
    question: 'Un Volumen Corpuscular Medio (VCM) por debajo de 80 fL indica que los eritrocitos son:',
    options: ['Macrocíticos', 'Normocíticos', 'Microcíticos', 'Hipocrómicos'],
    correctAnswer: 'Microcíticos',
    explanation: 'Un VCM bajo define la microcitosis (eritrocitos pequeños), comúnmente asociada con anemia ferropénica o talasemias.'
  },
  {
    id: 'q3',
    question: '¿Qué célula es la precursora de los macrófagos tisulares?',
    options: ['Linfocito', 'Neutrófilo', 'Basófilo', 'Monocito'],
    correctAnswer: 'Monocito',
    explanation: 'Los monocitos circulan en la sangre y luego migran a los tejidos, donde se diferencian en macrófagos para realizar la fagocitosis.'
  },
  {
    id: 'q4',
    question: 'La presencia de neutrófilos hipersegmentados (más de 5 lóbulos) es característica de:',
    options: ['Infección bacteriana', 'Anemia aplásica', 'Anemia megaloblástica', 'Leucemia mieloide crónica'],
    correctAnswer: 'Anemia megaloblástica',
    explanation: 'La hipersegmentación de neutrófilos es un hallazgo clásico en la anemia megaloblástica, causada por deficiencia de Vitamina B12 o folato.'
  },
  {
    id: 'q5',
    question: '¿Qué prueba de coagulación evalúa la vía extrínseca y común?',
    options: ['Tiempo de Trombina (TT)', 'Tiempo de Tromboplastina Parcial Activada (TTPa)', 'Tiempo de Protrombina (TP)', 'Dímero-D'],
    correctAnswer: 'Tiempo de Protrombina (TP)',
    explanation: 'El TP mide la integridad de la vía extrínseca (Factor VII) y la vía común. Es sensible a deficiencias de factores vitamina K dependientes.'
  },
  {
    id: 'q6',
    question: '¿Qué inclusión eritrocitaria corresponde a restos de núcleo y se observa en pacientes esplenectomizados?',
    options: ['Cuerpos de Pappenheimer', 'Punteado basófilo', 'Anillos de Cabot', 'Cuerpos de Howell-Jolly'],
    correctAnswer: 'Cuerpos de Howell-Jolly',
    explanation: 'Los Cuerpos de Howell-Jolly son fragmentos de cromatina nuclear que normalmente son eliminados por el bazo. Su presencia indica asplenia funcional o anatómica.'
  },
  {
    id: 'q7',
    question: 'Un aumento de eosinófilos (eosinofilia) se asocia comúnmente con:',
    options: ['Infecciones virales', 'Reacciones alérgicas y parasitosis', 'Infecciones bacterianas agudas', 'Estrés'],
    correctAnswer: 'Reacciones alérgicas y parasitosis',
    explanation: 'Los eosinófilos juegan un papel clave en la defensa contra parásitos y en la modulación de reacciones de hipersensibilidad (alergias).'
  },
  {
    id: 'q8',
    question: 'El parámetro RDW (Amplitud de Distribución Eritrocitaria) mide:',
    options: ['La concentración de hemoglobina', 'La forma promedio de los eritrocitos', 'La variación en el tamaño de los eritrocitos', 'El número de reticulocitos'],
    correctAnswer: 'La variación en el tamaño de los eritrocitos',
    explanation: 'RDW es un índice de anisocitosis. Un RDW elevado indica una gran variabilidad en el tamaño de los glóbulos rojos.'
  },
  {
    id: 'q9',
    question: '¿Cuál de las siguientes células es la más abundante en la sangre periférica de un adulto sano?',
    options: ['Linfocito', 'Monocito', 'Neutrófilo', 'Eosinófilo'],
    correctAnswer: 'Neutrófilo',
    explanation: 'Los neutrófilos segmentados constituyen aproximadamente del 40% al 75% de los leucocitos totales en un adulto sano.'
  },
  {
    id: 'q10',
    question: 'La formación de "Rouleaux" (pilas de monedas) en un frotis sanguíneo se debe a:',
    options: ['Baja concentración de plaquetas', 'Aumento de proteínas plasmáticas (ej. fibrinógeno)', 'Presencia de crioaglutininas', 'Hemoglobina inestable'],
    correctAnswer: 'Aumento de proteínas plasmáticas (ej. fibrinógeno)',
    explanation: 'El aumento de proteínas como el fibrinógeno o las inmunoglobulinas reduce la carga negativa de los eritrocitos, permitiendo que se apilen.'
  },
  {
    id: 'q11',
    question: '¿Qué es un reticulocito?',
    options: ['Un eritrocito viejo a punto de ser eliminado', 'Un leucocito inmaduro', 'Un eritrocito joven que aún contiene ARN ribosomal', 'Una plaqueta gigante'],
    correctAnswer: 'Un eritrocito joven que aún contiene ARN ribosomal',
    explanation: 'Los reticulocitos son el estadio inmediatamente anterior al eritrocito maduro. Su recuento indica la actividad productiva de la médula ósea.'
  },
  {
    id: 'q12',
    question: 'En el método de microhematocrito, ¿qué es la "capa leucoplaquetaria" o "buffy coat"?',
    options: ['El plasma sanguíneo', 'Una capa de lípidos', 'La capa que contiene leucocitos y plaquetas', 'La masilla de sellado'],
    correctAnswer: 'La capa que contiene leucocitos y plaquetas',
    explanation: 'Tras la centrifugación, los leucocitos y plaquetas, de densidad intermedia, forman una fina capa blanquecina entre el plasma y los eritrocitos.'
  },
  {
    id: 'q13',
    question: '¿Para qué se utiliza principalmente el anticoagulante Citrato de Sodio (tapa celeste)?',
    options: ['Estudios de glucosa', 'Hemogramas', 'Pruebas de coagulación', 'Cultivos sanguíneos'],
    correctAnswer: 'Pruebas de coagulación',
    explanation: 'El citrato de sodio quela el calcio de forma reversible, lo que es ideal para pruebas como TP y TTPa, donde se necesita controlar la adición de calcio.'
  },
  {
    id: 'q14',
    question: 'La "desviación a la izquierda" en la fórmula leucocitaria se refiere a:',
    options: ['Un aumento de linfocitos atípicos', 'Un aumento de eosinófilos y basófilos', 'Un aumento de formas inmaduras de neutrófilos (bandas, etc.)', 'La presencia de neutrófilos con más de 5 lóbulos'],
    correctAnswer: 'Un aumento de formas inmaduras de neutrófilos (bandas, etc.)',
    explanation: 'Indica una respuesta medular a una demanda aumentada de neutrófilos, como en una infección bacteriana aguda, liberando precursores a la circulación.'
  },
  {
    id: 'q15',
    question: '¿Qué son los dacriocitos?',
    options: ['Eritrocitos en forma de lágrima', 'Eritrocitos fragmentados', 'Eritrocitos esféricos', 'Eritrocitos con espículas'],
    correctAnswer: 'Eritrocitos en forma de lágrima',
    explanation: 'Los dacriocitos son eritrocitos en forma de lágrima, a menudo asociados con fibrosis de la médula ósea (mielofibrosis).'
  },
  {
    id: 'q16',
    question: 'El principal sitio de hematopoyesis en un adulto sano es:',
    options: ['El hígado', 'El bazo', 'Los ganglios linfáticos', 'La médula ósea'],
    correctAnswer: 'La médula ósea',
    explanation: 'En los adultos, la hematopoyesis ocurre principalmente en la médula ósea de los huesos planos como el esternón, las vértebras, la pelvis y las costillas.'
  },
  {
    id: 'q17',
    question: 'Una CHCM (Concentración de Hemoglobina Corpuscular Media) baja indica:',
    options: ['Hipercromía', 'Normocromía', 'Hipocromía', 'Anisocitosis'],
    correctAnswer: 'Hipocromía',
    explanation: 'Una CHCM baja significa que los eritrocitos tienen una menor concentración de hemoglobina en relación a su tamaño, lo que se conoce como hipocromía.'
  },
  {
    id: 'q18',
    question: '¿Cuál es la función principal de las plaquetas (trombocitos)?',
    options: ['Transportar oxígeno', 'Combatir infecciones virales', 'Iniciar la hemostasia primaria (formación del tapón)', 'Producir anticuerpos'],
    correctAnswer: 'Iniciar la hemostasia primaria (formación del tapón)',
    explanation: 'Las plaquetas se adhieren y agregan en el sitio de una lesión vascular para formar un tapón inicial que detiene el sangrado.'
  },
  {
    id: 'q19',
    question: 'El principio de Coulter, usado en contadores hematológicos, se basa en:',
    options: ['Dispersión de luz láser', 'Tinción con colorantes fluorescentes', 'Cambios en la impedancia eléctrica', 'Reacciones citoquímicas'],
    correctAnswer: 'Cambios en la impedancia eléctrica',
    explanation: 'Se mide el cambio en la resistencia eléctrica que ocurre cuando una célula pasa a través de una pequeña apertura, permitiendo contar y medir su tamaño.'
  },
  {
    id: 'q20',
    question: 'Una pancitopenia se define como la disminución de:',
    options: ['Solo glóbulos rojos', 'Solo glóbulos blancos', 'Solo plaquetas', 'Las tres series celulares (roja, blanca y plaquetaria)'],
    correctAnswer: 'Las tres series celulares (roja, blanca y plaquetaria)',
    explanation: 'Pancitopenia es una condición médica seria caracterizada por la reducción simultánea de eritrocitos, leucocitos y plaquetas en la sangre periférica.'
  },
  {
    id: 'q21',
    question: '¿Qué color de tinción adquieren los gránulos de los basófilos con colorantes de Romanowsky (Wright)?',
    options: ['Rojo-anaranjado brillante', 'Azul oscuro o púrpura intenso', 'Rosa pálido o lila', 'No tienen gránulos visibles'],
    correctAnswer: 'Azul oscuro o púrpura intenso',
    explanation: 'Los basófilos se llaman así por la afinidad de sus grandes gránulos por los colorantes básicos, tiñéndose de un color azul muy intenso que a menudo oculta el núcleo.'
  },
  {
    id: 'q22',
    question: 'Una muestra de sangre para hemograma que presenta hemólisis (eritrocitos rotos) puede causar un resultado falsamente:',
    options: ['Bajo de Hemoglobina y alto de Hematocrito', 'Alto de Hemoglobina y bajo de Hematocrito', 'Bajo de VCM y alto de CHCM', 'Alto de Glóbulos Rojos'],
    correctAnswer: 'Alto de Hemoglobina y bajo de Hematocrito',
    explanation: 'La hemoglobina liberada al plasma se mide correctamente (o incluso puede dar valores más altos si la turbidez interfiere), pero el recuento de glóbulos rojos y el hematocrito serán falsamente bajos porque las células están destruidas.'
  },
  {
    id: 'q23',
    question: 'Los linfocitos atípicos o reactivos se observan con frecuencia en:',
    options: ['Anemia ferropénica', 'Infecciones bacterianas', 'Infecciones virales (ej. Mononucleosis Infecciosa)', 'Reacciones alérgicas'],
    correctAnswer: 'Infecciones virales (ej. Mononucleosis Infecciosa)',
    explanation: 'Los linfocitos reactivos son linfocitos T activados que responden a una infección, típicamente viral. La Mononucleosis Infecciosa causada por el virus de Epstein-Barr es el ejemplo clásico.'
  },
  {
    id: 'q24',
    question: '¿Cuál es el orden correcto de llenado de tubos para evitar contaminación cruzada de aditivos?',
    options: ['EDTA (lila), Citrato (celeste), Heparina (verde)', 'Suero (rojo), Citrato (celeste), EDTA (lila)', 'Citrato (celeste), Heparina (verde), EDTA (lila)', 'EDTA (lila), Suero (rojo), Citrato (celeste)'],
    correctAnswer: 'Suero (rojo), Citrato (celeste), EDTA (lila)',
    explanation: 'El orden estándar busca evitar que los aditivos de un tubo contaminen al siguiente. Generalmente es: Hemocultivo, tubo de suero sin aditivos, tubo de citrato, y luego los tubos con otros aditivos como heparina y EDTA.'
  },
  {
    id: 'q25',
    question: 'Los esferocitos son eritrocitos que han perdido su forma bicóncava. ¿Cómo afecta esto a sus índices?',
    options: ['Tienen un VCM alto', 'Tienen un área de palidez central muy marcada', 'Tienen una CHCM típicamente normal o ligeramente aumentada', 'Son más resistentes a la lisis osmótica'],
    correctAnswer: 'Tienen una CHCM típicamente normal o ligeramente aumentada',
    explanation: 'Al perder superficie sin perder volumen, los esferocitos se vuelven más esféricos. Esto hace que la concentración de hemoglobina por unidad de volumen (CHCM) sea normal o incluso parezca alta, ya que están "repletos" de hemoglobina.'
  }
];
